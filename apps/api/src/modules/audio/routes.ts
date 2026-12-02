import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { Router } from "express";
import { rateLimit } from "../../http/rate-limit.js";
import { audioKey, speechText, type AudioStore } from "./manifest.js";

const KOKORO_URL = process.env.KOKORO_SPEAK_URL || "http://127.0.0.1:18180/api/speak";
const EDGE_TTS_URL = process.env.EDGE_TTS_URL || "http://127.0.0.1:18181/speak";

/** Recorded teacher speech. File names are content hashes, so they can be cached for a year. */
export function audioRoutes(store: AudioStore): Router {
  const r = Router();
  const speakLimiter = rateLimit({ windowMs: 60_000, max: 120, message: "Too many speech requests. Please wait a moment." });

  r.get("/phrases", (_req, res) => void res.set("Cache-Control", "public, max-age=300").json(store.phrases()));

  // Instant real-time natural TTS for E-Library Read Aloud & Virtual Labs (warm Edge Neural TTS ~0.5s, cached on disk, Kokoro fallback).
  r.get("/speak-malar", speakLimiter, async (req, res) => {
    const raw = String(req.query.text ?? "").trim().slice(0, 600);
    if (!raw) return void res.status(400).json({ error: { code: "bad_request", message: "Missing text" } });
    const spoken = speechText(raw, "en");
    if (!spoken) return void res.status(400).json({ error: { code: "bad_request", message: "Empty text" } });
    const key = audioKey({ lang: "en", voice: "af_heart", speed: 0.92, text: spoken });

    // 1. Reuse existing clip if already recorded in main audio files
    const existing = store.filePath(`${key}.mp3`);
    if (existing) {
      return void res.set("Cache-Control", "public, max-age=31536000, immutable").type("audio/mpeg").sendFile(existing);
    }

    const cacheDir = join(process.env.AUDIO_DIR || join(process.cwd(), "content", "audio"), "ebook-malar");
    const cached = join(cacheDir, `${key}.mp3`);
    if (existsSync(cached)) {
      return void res.set("Cache-Control", "public, max-age=31536000, immutable").type("audio/mpeg").sendFile(cached);
    }

    // 2. Fast real-time Edge Neural TTS (~0.4-0.7s, natural voice, zero pre-generation needed)
    try {
      const ac = new AbortController();
      const timer = setTimeout(() => ac.abort(), 5000);
      const edgeResp = await fetch(EDGE_TTS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: spoken, voice: "en-US-AvaMultilingualNeural", rate: "-8%" }),
        signal: ac.signal,
      }).finally(() => clearTimeout(timer));
      if (edgeResp.ok) {
        const mp3Buf = Buffer.from(await edgeResp.arrayBuffer());
        if (mp3Buf.length >= 200) {
          mkdirSync(dirname(cached), { recursive: true });
          writeFileSync(cached, mp3Buf);
          return void res.set("Cache-Control", "public, max-age=31536000, immutable").type("audio/mpeg").send(mp3Buf);
        }
      }
    } catch {
      /* fall through to local Kokoro */
    }

    // 3. Fallback: local Oracle Kokoro TTS
    try {
      const resp = await fetch(KOKORO_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: spoken, voice: "af_heart", speed: 0.92, priority: "high" }),
      });
      if (!resp.ok) return void res.status(503).json({ error: { code: "unavailable", message: "Malar voice engine busy" } });
      const ans = await resp.json() as { audio?: string };
      if (!ans.audio) return void res.status(503).json({ error: { code: "unavailable", message: "Empty voice response" } });
      const wavBuf = Buffer.from(ans.audio, "base64");
      const ff = spawnSync("ffmpeg", ["-loglevel", "error", "-i", "pipe:0", "-b:a", "48k", "-ar", "24000", "-ac", "1", "-f", "mp3", "pipe:1"], {
        input: wavBuf,
        maxBuffer: 8 * 1024 * 1024,
      });
      if (ff.status !== 0 || !ff.stdout || ff.stdout.length < 200) {
        return void res.status(503).json({ error: { code: "unavailable", message: "Audio encode failed" } });
      }
      mkdirSync(dirname(cached), { recursive: true });
      writeFileSync(cached, ff.stdout);
      res.set("Cache-Control", "public, max-age=31536000, immutable").type("audio/mpeg").send(ff.stdout);
    } catch {
      res.status(503).json({ error: { code: "unavailable", message: "Malar voice engine unavailable" } });
    }
  });

  r.get("/:file", (req, res) => {
    const p = store.filePath(String(req.params.file));
    if (!p) return void res.status(404).json({ error: { code: "not_found", message: "Audio not found" } });
    res.set("Cache-Control", "public, max-age=31536000, immutable").type("audio/mpeg").sendFile(p); // sendFile handles Range requests (needed for seeking and Safari)
  });
  return r;
}
