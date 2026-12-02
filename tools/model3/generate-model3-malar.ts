#!/usr/bin/env npx tsx
/**
 * Targeted Malar (af_heart, 0.92) audio generator for Model 2.0 / 3.0 textbook lessons.
 * - Uses the exact speechText() + audioKey() from apps/api/src/modules/audio/manifest.ts.
 * - Skips any beat already present in manifest.json or foundation-manifest.json with a valid MP3 on disk.
 * - Calls local Oracle Kokoro (http://127.0.0.1:18180/api/speak) and encodes 48kbps mono MP3 via ffmpeg.
 * - Atomically merges new entries into ${AUDIO_DIR}/foundation-manifest.json every 10 clips so studysmart.service picks them up live.
 *
 * Usage:
 *   npx --prefix apps/api tsx tools/model3/generate-model3-malar.ts --prefix cbse-6-maths-
 *   npx --prefix apps/api tsx tools/model3/generate-model3-malar.ts --prefix cbse-6-maths- --dry-run
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, statSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { join } from "node:path";
import { audioKey, speechText } from "../../apps/api/src/modules/audio/manifest.js";

const MODEL3_DIR = process.env.MODEL3_DIR || "content/model3";
const AUDIO_DIR = process.env.AUDIO_DIR || "/srv/studysmart/audio";
const FILES_DIR = join(AUDIO_DIR, "files");
const BASE_MANIFEST = join(AUDIO_DIR, "manifest.json");
const OVERLAY_MANIFEST = join(AUDIO_DIR, "foundation-manifest.json");
const KOKORO_URL = process.env.KOKORO_SPEAK_URL || "http://127.0.0.1:18180/api/speak";
const VOICE = "af_heart";
const SPEED = 0.92;

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const exportIdx = args.indexOf("--export-jobs");
const exportPath = exportIdx >= 0 && args[exportIdx + 1] ? args[exportIdx + 1] : null;
const voiceIdx = args.indexOf("--voice");
const activeVoice = voiceIdx >= 0 && args[voiceIdx + 1] ? args[voiceIdx + 1] : VOICE;
const prefixIdx = args.indexOf("--prefix");
const prefix = prefixIdx >= 0 && args[prefixIdx + 1] ? args[prefixIdx + 1] : "cbse-6-maths-";

function readJsonSafe(path: string): any {
  if (!existsSync(path)) return null;
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch {
    return null;
  }
}

function wavDurationMs(wav: Buffer): number {
  // Parse RIFF/WAVE fmt + data chunks accurately
  if (wav.length < 44 || wav.toString("ascii", 0, 4) !== "RIFF") return 1000;
  let byteRate = 48000; // 24000 Hz * 2 bytes * 1 ch default
  let dataSize = wav.length - 44;
  let off = 12;
  while (off + 8 <= wav.length) {
    const id = wav.toString("ascii", off, off + 4);
    const sz = wav.readUInt32LE(off + 4);
    if (id === "fmt " && off + 8 + 16 <= wav.length) {
      byteRate = wav.readUInt32LE(off + 16) || byteRate;
    } else if (id === "data") {
      dataSize = sz;
      break;
    }
    off += 8 + sz + (sz % 2);
  }
  return Math.max(200, Math.round((dataSize / byteRate) * 1000));
}

function hasUsableMp3(key: string): boolean {
  const p = join(FILES_DIR, `${key}.mp3`);
  try {
    return statSync(p).size >= 500;
  } catch {
    return false;
  }
}

function flushOverlay(pendingEntries: Record<string, any>) {
  const keys = Object.keys(pendingEntries);
  if (keys.length === 0) return;
  const current = readJsonSafe(OVERLAY_MANIFEST) || { version: 1, entries: {} };
  if (!current.entries || typeof current.entries !== "object") current.entries = {};
  for (const k of keys) {
    current.entries[k] = pendingEntries[k];
    delete pendingEntries[k];
  }
  const tmp = join(AUDIO_DIR, `.model3-malar-manifest-${process.pid}-${Date.now()}.tmp`);
  writeFileSync(tmp, JSON.stringify(current), { mode: 0o644 });
  renameSync(tmp, OVERLAY_MANIFEST);
}

async function synthesizeOne(spoken: string): Promise<{ mp3: Buffer; durationMs: number; words: { w: string; t: number; d: number }[] }> {
  const resp = await fetch(KOKORO_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: spoken, voice: VOICE, speed: SPEED, priority: "high" }),
  });
  if (!resp.ok) throw new Error(`Kokoro HTTP ${resp.status}`);
  const ans = (await resp.json()) as { audio?: string; words?: string[]; wtimes?: number[]; wdurations?: number[] };
  if (!ans.audio) throw new Error("Kokoro returned no audio");
  const wav = Buffer.from(ans.audio, "base64");
  const durationMs = wavDurationMs(wav);
  const ff = spawnSync("ffmpeg", ["-nostdin", "-loglevel", "error", "-i", "pipe:0", "-ac", "1", "-ar", "24000", "-b:a", "48k", "-f", "mp3", "pipe:1"], {
    input: wav,
    maxBuffer: 12 * 1024 * 1024,
  });
  if (ff.status !== 0 || !ff.stdout || ff.stdout.length < 500) {
    throw new Error(`ffmpeg failed (status=${ff.status}, bytes=${ff.stdout?.length ?? 0})`);
  }
  const words: { w: string; t: number; d: number }[] = [];
  if (Array.isArray(ans.words) && Array.isArray(ans.wtimes) && Array.isArray(ans.wdurations)) {
    for (let i = 0; i < ans.words.length; i++) {
      words.push({ w: ans.words[i], t: ans.wtimes[i] ?? 0, d: ans.wdurations[i] ?? 0 });
    }
  }
  return { mp3: ff.stdout, durationMs, words };
}

async function main() {
  const files = readdirSync(MODEL3_DIR)
    .filter((f) => f.startsWith(prefix) && f.endsWith(".json"))
    .sort();
  if (files.length === 0) {
    console.error(`No files in ${MODEL3_DIR} matching prefix "${prefix}"`);
    process.exit(1);
  }

  const baseEntries = readJsonSafe(BASE_MANIFEST)?.entries || {};
  const overlayEntries = readJsonSafe(OVERLAY_MANIFEST)?.entries || {};

  const jobs: { key: string; spoken: string; chapter: string }[] = [];
  const seen = new Set<string>();
  let totalBeats = 0;
  let alreadyHave = 0;

  for (const f of files) {
    const j = JSON.parse(readFileSync(join(MODEL3_DIR, f), "utf8"));
    for (const lvl of ["1", "2"]) {
      for (const st of j.levels?.[lvl] || []) {
        for (const b of st.beats || []) {
          const raw = b.speakEn ?? b.en;
          if (!raw) continue;
          const spoken = speechText(raw, "en");
          if (!spoken) continue;
          const key = audioKey({ lang: "en", voice: activeVoice, speed: SPEED, text: spoken });
          if (seen.has(key)) continue;
          seen.add(key);
          totalBeats++;
          if ((overlayEntries[key] || baseEntries[key]) && hasUsableMp3(key)) {
            alreadyHave++;
          } else {
            jobs.push({ key, spoken, chapter: j.chapter || f });
          }
        }
      }
    }
  }

  console.log(JSON.stringify({ prefix, voice: activeVoice, chapters: files.length, uniqueBeats: totalBeats, alreadyHave, missing: jobs.length, dryRun }));
  if (exportPath) {
    writeFileSync(exportPath, JSON.stringify(jobs));
    console.log(`Exported ${jobs.length} jobs to ${exportPath}`);
    return;
  }
  if (dryRun || jobs.length === 0) return;

  mkdirSync(FILES_DIR, { recursive: true });
  const pendingOverlay: Record<string, any> = {};
  let ok = 0;
  let failed = 0;
  const tStart = Date.now();

  for (let i = 0; i < jobs.length; i++) {
    const job = jobs[i];
    const t0 = Date.now();
    try {
      const { mp3, durationMs, words } = await synthesizeOne(job.spoken);
      const tmpMp3 = join(FILES_DIR, `.${job.key}-${process.pid}.tmp`);
      writeFileSync(tmpMp3, mp3, { mode: 0o644 });
      renameSync(tmpMp3, join(FILES_DIR, `${job.key}.mp3`));
      pendingOverlay[job.key] = {
        file: `${job.key}.mp3`,
        durationMs,
        bytes: mp3.length,
        voice: VOICE,
        lang: "en",
        text: job.spoken,
        words,
      };
      ok++;
      if (ok % 10 === 0 || i === jobs.length - 1) {
        flushOverlay(pendingOverlay);
        const elapsedS = ((Date.now() - tStart) / 1000).toFixed(1);
        console.log(`[${i + 1}/${jobs.length}] ${job.chapter}: ${job.key} (${durationMs}ms, ${((Date.now() - t0) / 1000).toFixed(1)}s | total ${elapsedS}s, ok=${ok}, fail=${failed})`);
      }
    } catch (err) {
      failed++;
      console.error(`[${i + 1}/${jobs.length}] FAIL ${job.chapter} ${job.key}:`, (err as Error).message);
    }
  }

  flushOverlay(pendingOverlay);
  const totalS = ((Date.now() - tStart) / 1000).toFixed(1);
  console.log(`DONE: generated=${ok}, failed=${failed}, totalSec=${totalS}`);
  if (failed > 0) process.exit(2);
}

main().catch((err) => {
  console.error("Fatal:", err);
  process.exit(1);
});
