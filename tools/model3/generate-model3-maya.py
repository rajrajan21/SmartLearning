#!/usr/bin/env python3
"""
Fast parallel Edge Neural TTS (Maya: edge:en-US-AvaMultilingualNeural, speed 0.92) generator
for Model 2.0 / 3.0 textbook lessons.

Calls the local Edge TTS HTTP daemon (http://127.0.0.1:18181/speak) with zero external Python
dependencies, probes exact MP3 duration via ffprobe, and atomically checkpoints into
`/srv/studysmart/audio/foundation-manifest.json` using flock every 40 clips so clips
auto-publish live without colliding with other audio jobs.
"""
from __future__ import annotations

import asyncio
import fcntl
import json
import os
import subprocess
import sys
import tempfile
import time
import urllib.request
from pathlib import Path

AUDIO = Path(os.environ.get("AUDIO_DIR", "/srv/studysmart/audio"))
FILES = AUDIO / "files"
OVERLAY = AUDIO / "foundation-manifest.json"
LOCK_PATH = AUDIO / ".foundation-manifest.lock"
EDGE_TTS_URL = os.environ.get("EDGE_TTS_URL", "http://127.0.0.1:18181/speak")

VOICE_KEY = "edge:en-US-AvaMultilingualNeural"
VOICE_EDGE = "en-US-AvaMultilingualNeural"
SPEED = 0.92


def usable(key: str) -> bool:
    p = FILES / f"{key}.mp3"
    return p.exists() and p.stat().st_size >= 500


def fetch_mp3(text: str) -> bytes:
    payload = json.dumps({"text": text, "voice": VOICE_EDGE, "speed": SPEED}).encode("utf-8")
    req = urllib.request.Request(EDGE_TTS_URL, data=payload, headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=40) as resp:
        data = resp.read()
    if len(data) < 500:
        raise ValueError("Short MP3 from Edge TTS")
    return data


def probe_duration_ms(mp3_path: Path) -> int:
    pr = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", str(mp3_path)],
        capture_output=True, text=True, check=True, timeout=15,
    )
    return max(250, round(float(pr.stdout.strip()) * 1000))


def merge_manifest_atomic(new_entries: dict[str, dict]) -> int:
    if not new_entries:
        return 0
    AUDIO.mkdir(parents=True, exist_ok=True)
    with open(LOCK_PATH, "w") as lock_f:
        fcntl.flock(lock_f, fcntl.LOCK_EX)
        try:
            cur = json.loads(OVERLAY.read_text(encoding="utf-8")) if OVERLAY.exists() else {"version": 1, "entries": {}}
            entries = cur.setdefault("entries", {})
            entries.update(new_entries)
            fd, tmp = tempfile.mkstemp(prefix=".model3-maya-", dir=AUDIO)
            try:
                with os.fdopen(fd, "w", encoding="utf-8") as out:
                    json.dump(cur, out, ensure_ascii=False, separators=(",", ":"))
                os.chmod(tmp, 0o644)
                os.replace(tmp, OVERLAY)
            finally:
                if os.path.exists(tmp):
                    os.unlink(tmp)
            return len(entries)
        finally:
            fcntl.flock(lock_f, fcntl.LOCK_UN)


async def gen_one(sem: asyncio.Semaphore, job: dict):
    async with sem:
        text = job["spoken"]
        key = job["key"]
        if usable(key):
            return key, None, "skip"
        for attempt in range(3):
            try:
                mp3 = await asyncio.to_thread(fetch_mp3, text)
                fd, tmp = tempfile.mkstemp(prefix=f".{key}-", dir=FILES)
                try:
                    with os.fdopen(fd, "wb") as out:
                        out.write(mp3)
                    os.chmod(tmp, 0o644)
                    os.replace(tmp, FILES / f"{key}.mp3")
                finally:
                    if os.path.exists(tmp):
                        os.unlink(tmp)
                dur_ms = await asyncio.to_thread(probe_duration_ms, FILES / f"{key}.mp3")
                entry = {
                    "file": f"{key}.mp3",
                    "durationMs": dur_ms,
                    "bytes": len(mp3),
                    "voice": VOICE_KEY,
                    "lang": "en",
                    "text": text,
                    "words": [],
                }
                return key, entry, "ok"
            except Exception as exc:
                if attempt == 2:
                    return key, f"{type(exc).__name__}: {exc}", "fail"
                await asyncio.sleep(1.5 * (attempt + 1))
    return job["key"], "unreachable", "fail"


async def main():
    jobs_path = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("/tmp/c6_all_maya_jobs.json")
    jobs = json.loads(jobs_path.read_text(encoding="utf-8"))
    FILES.mkdir(parents=True, exist_ok=True)
    existing = {}
    if OVERLAY.exists():
        try:
            existing = json.loads(OVERLAY.read_text(encoding="utf-8")).get("entries", {})
        except Exception:
            existing = {}

    todo = [j for j in jobs if not (usable(j["key"]) and j["key"] in existing)]
    print(f"[maya-c6] total={len(jobs)} todo={len(todo)} concurrency=6", flush=True)
    if not todo:
        print("[maya-c6] All Class 6 Maya clips already published!", flush=True)
        return

    t0 = time.time()
    sem = asyncio.Semaphore(6)
    ok = skip = fail = 0
    checkpoint = 40

    for i in range(0, len(todo), checkpoint):
        chunk = todo[i : i + checkpoint]
        results = await asyncio.gather(*(gen_one(sem, j) for j in chunk))
        batch: dict[str, dict] = {}
        for key, val, status in results:
            if status == "ok" and isinstance(val, dict):
                batch[key] = val
                ok += 1
            elif status == "skip":
                skip += 1
            else:
                fail += 1
                print(f"[maya-c6] FAIL {key}: {val}", flush=True)
        if batch:
            total_manifest = merge_manifest_atomic(batch)
            print(
                f"[maya-c6] published +{len(batch)} clips "
                f"(done={ok + skip}/{len(todo)}, fail={fail}, manifest_total={total_manifest}, {time.time() - t0:.1f}s)",
                flush=True,
            )

    print(f"MAYA_DONE total={len(todo)} ok={ok} skip={skip} fail={fail} elapsed={time.time() - t0:.1f}s", flush=True)


if __name__ == "__main__":
    asyncio.run(main())
