#!/usr/bin/env python3
"""
Fast parallel Edge Neural TTS (Maya: edge:en-US-AvaMultilingualNeural, speed 0.92) generator
for Model 2.0 / 3.0 textbook lessons. Uses exact (key, spoken) pairs exported by
tools/model3/generate-model3-malar.ts --export-maya-jobs so keys match manifest.ts 100%.
"""
import asyncio
import base64
import io
import json
import os
import subprocess
import sys
import tempfile
import time
import wave
from pathlib import Path

sys.path.insert(0, "/opt/studysmart/tools/edge")
from edge_speak import speak

AUDIO = Path(os.environ.get("AUDIO_DIR", "/srv/studysmart/audio"))
FILES = AUDIO / "files"
OVERLAY = AUDIO / "foundation-manifest.json"
VOICE_KEY = "edge:en-US-AvaMultilingualNeural"
VOICE_EDGE = "en-US-AvaMultilingualNeural"
SPEED = 0.92


def usable(key: str) -> bool:
    p = FILES / f"{key}.mp3"
    return p.exists() and p.stat().st_size >= 500


async def gen_one(sem: asyncio.Semaphore, job: dict):
    async with sem:
        text = job["spoken"]
        key = job["key"]
        if usable(key):
            return key, None, "skip"
        for attempt in range(3):
            try:
                res = await asyncio.wait_for(speak(text, VOICE_EDGE, SPEED), timeout=45)
                wav_bytes = base64.b64decode(res["audio"])
                with wave.open(io.BytesIO(wav_bytes), "rb") as src:
                    frames = src.getnframes()
                    rate = src.getframerate() or 24000
                dur_ms = max(200, round(frames * 1000 / rate))
                ff = subprocess.run(
                    ["ffmpeg", "-nostdin", "-loglevel", "error", "-i", "pipe:0", "-ac", "1", "-ar", "24000", "-b:a", "48k", "-f", "mp3", "pipe:1"],
                    input=wav_bytes,
                    capture_output=True,
                    check=True,
                    timeout=30,
                )
                mp3 = ff.stdout
                if len(mp3) < 500:
                    raise ValueError("Short MP3")
                fd, tmp = tempfile.mkstemp(prefix=f".{key}-", dir=FILES)
                try:
                    with os.fdopen(fd, "wb") as out:
                        out.write(mp3)
                    os.chmod(tmp, 0o644)
                    os.replace(tmp, FILES / f"{key}.mp3")
                finally:
                    if os.path.exists(tmp):
                        os.unlink(tmp)
                words = [
                    {"w": w, "t": t, "d": d}
                    for w, t, d in zip(res.get("words", []), res.get("wtimes", []), res.get("wdurations", []))
                ]
                entry = {
                    "file": f"{key}.mp3",
                    "durationMs": dur_ms,
                    "bytes": len(mp3),
                    "voice": VOICE_KEY,
                    "lang": "en",
                    "text": text,
                    "words": words,
                }
                return key, entry, "ok"
            except Exception as exc:
                if attempt == 2:
                    return key, str(exc), "fail"
                await asyncio.sleep(1.5 * (attempt + 1))


async def main():
    jobs_path = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("/tmp/model3_maya_jobs.json")
    jobs = json.loads(jobs_path.read_text(encoding="utf-8"))
    FILES.mkdir(parents=True, exist_ok=True)
    t0 = time.time()
    sem = asyncio.Semaphore(6)
    results = await asyncio.gather(*(gen_one(sem, j) for j in jobs))
    new_entries = {}
    ok = skip = fail = 0
    for key, val, status in results:
        if status == "ok":
            new_entries[key] = val
            ok += 1
        elif status == "skip":
            skip += 1
        else:
            fail += 1
            print(f"FAIL {key}: {val}", flush=True)
    if new_entries:
        cur = json.loads(OVERLAY.read_text(encoding="utf-8")) if OVERLAY.exists() else {"version": 1, "entries": {}}
        cur.setdefault("entries", {}).update(new_entries)
        fd, tmp = tempfile.mkstemp(prefix=".model3-maya-", dir=AUDIO)
        try:
            with os.fdopen(fd, "wb") as out:
                out.write(json.dumps(cur, ensure_ascii=False, separators=(",", ":")).encode("utf-8"))
            os.chmod(tmp, 0o644)
            os.replace(tmp, OVERLAY)
        finally:
            if os.path.exists(tmp):
                os.unlink(tmp)
    print(f"MAYA_DONE total={len(jobs)} ok={ok} skip={skip} fail={fail} elapsed={time.time() - t0:.1f}s", flush=True)


if __name__ == "__main__":
    asyncio.run(main())
