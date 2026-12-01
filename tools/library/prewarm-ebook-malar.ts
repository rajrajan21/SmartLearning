#!/usr/bin/env npx tsx
/**
 * Low-priority background pre-generator for E-Library Malar (af_heart) Read Aloud audio.
 * - Yields automatically if system load is high (> 2.2) or another audio backfill job is active.
 * - Uses priority: "low" on local Oracle Kokoro (127.0.0.1:18180) so live students & lesson jobs always go first.
 * - Generates at most MAX_PER_RUN (default 25) new clips per gentle run, sleeping 1.5s between clips.
 * - Writes MP3s into ${AUDIO_DIR}/ebook-malar/<key>.mp3 using the exact audioKey + speechText as /api/v1/audio/speak-malar.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { loadavg } from "node:os";
import { join } from "node:path";
import { audioKey, speechText } from "../../apps/api/src/modules/audio/manifest.js";

const LIBRARY_PDF_DIR = process.env.LIBRARY_PDF_DIR || "/opt/studysmart/data/library/pdf";
const AUDIO_DIR = process.env.AUDIO_DIR || "/srv/studysmart/audio";
const CACHE_DIR = join(AUDIO_DIR, "ebook-malar");
const KOKORO_URL = process.env.KOKORO_SPEAK_URL || "http://127.0.0.1:18180/api/speak";
const MAX_PER_RUN = Number(process.env.EBOOK_AUDIO_MAX_PER_RUN || 25);
const SLEEP_MS = Number(process.env.EBOOK_AUDIO_SLEEP_MS || 1500);

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function busyWithOtherAudioJob(): boolean {
  const chk = spawnSync("systemctl", ["is-active", "--quiet", "sharpstudy-foundation-audio-backfill.service"]);
  return chk.status === 0;
}

function splitSentences(raw: string): string[] {
  const clean = raw.replace(/\s+/g, " ").trim();
  if (!clean) return [];
  return clean
    .split(/(?<=[.!?…])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 4 && /[A-Za-z]/.test(s));
}

async function extractPdfSentences(pdfPath: string): Promise<string[]> {
  // Prefer pdftotext (fast, low RAM) with pdfjs-dist fallback
  const pt = spawnSync("pdftotext", ["-layout", pdfPath, "-"], { encoding: "utf8", maxBuffer: 8 * 1024 * 1024 });
  if (pt.status === 0 && pt.stdout) {
    const pages = pt.stdout.split("\f");
    const out: string[] = [];
    for (const pg of pages) {
      for (const s of splitSentences(pg)) out.push(s.slice(0, 600));
    }
    return out;
  }
  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
  const doc = await pdfjs.getDocument({ data: new Uint8Array(readFileSync(pdfPath)), verbosity: 0 }).promise;
  const out: string[] = [];
  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p);
    const tc = await page.getTextContent();
    const txt = tc.items.map((it: any) => ("str" in it ? it.str : "")).join(" ");
    for (const s of splitSentences(txt)) out.push(s.slice(0, 600));
  }
  return out;
}

async function main() {
  const [load1] = loadavg();
  if (load1 > 2.2) {
    console.log(`[ebook-audio] System load ${load1.toFixed(2)} > 2.2 — deferring low-priority run.`);
    return;
  }
  if (busyWithOtherAudioJob()) {
    console.log("[ebook-audio] Higher-priority audio backfill is active — deferring.");
    return;
  }
  if (!existsSync(LIBRARY_PDF_DIR)) {
    console.log(`[ebook-audio] PDF dir not found: ${LIBRARY_PDF_DIR}`);
    return;
  }
  mkdirSync(CACHE_DIR, { recursive: true });
  const pdfs = readdirSync(LIBRARY_PDF_DIR).filter((f) => f.endsWith(".pdf")).sort();
  let generated = 0;
  let skipped = 0;

  for (const file of pdfs) {
    if (generated >= MAX_PER_RUN) break;
    const sentences = await extractPdfSentences(join(LIBRARY_PDF_DIR, file));
    for (const raw of sentences) {
      if (generated >= MAX_PER_RUN) break;
      const [curLoad] = loadavg();
      if (curLoad > 2.6 || busyWithOtherAudioJob()) {
        console.log(`[ebook-audio] Yielding mid-run (load=${curLoad.toFixed(2)}). Generated ${generated}, skipped ${skipped}.`);
        return;
      }
      const spoken = speechText(raw, "en");
      if (!spoken) continue;
      const key = audioKey({ lang: "en", voice: "af_heart", speed: 0.92, text: spoken });
      const outPath = join(CACHE_DIR, `${key}.mp3`);
      if (existsSync(outPath)) {
        skipped++;
        continue;
      }
      try {
        const resp = await fetch(KOKORO_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: spoken, voice: "af_heart", speed: 0.92, priority: "low" }),
        });
        if (!resp.ok) continue;
        const ans = (await resp.json()) as { audio?: string };
        if (!ans.audio) continue;
        const wavBuf = Buffer.from(ans.audio, "base64");
        const ff = spawnSync("ffmpeg", ["-loglevel", "error", "-i", "pipe:0", "-b:a", "48k", "-ar", "24000", "-ac", "1", "-f", "mp3", "pipe:1"], {
          input: wavBuf,
          maxBuffer: 8 * 1024 * 1024,
        });
        if (ff.status === 0 && ff.stdout && ff.stdout.length >= 200) {
          writeFileSync(outPath, ff.stdout);
          generated++;
        }
      } catch {
        /* ignore transient Kokoro busy */
      }
      await sleep(SLEEP_MS);
    }
  }
  console.log(`[ebook-audio] Done. Books=${pdfs.length}, generated=${generated}, already_cached=${skipped}.`);
}

main().catch((err) => {
  console.error("[ebook-audio] Error:", err);
  process.exit(1);
});
