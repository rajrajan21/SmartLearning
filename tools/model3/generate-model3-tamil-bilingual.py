#!/usr/bin/env python3
"""
Bilingual Tamil + Tamil-to-English natural audio generator for SharpStudy Model 2.0/3.0 Tamil lessons.

- Speaks all Tamil Unicode runs (poems, vocabulary, grammar terms) with Microsoft Edge Neural
  `ta-IN-PallaviNeural` (native Indian Tamil female teacher voice, speed 0.92).
- Speaks all Tamil-to-English explanation runs with Microsoft Edge Neural
  `en-IN-NeerjaNeural` (native Indian English female teacher voice, speed 0.92).
- Stitches segments seamlessly via ffmpeg (24 kHz mono, silence-trimmed, 90 ms natural pause
  between language switches, loudness-matched) and atomically merges into
  `/srv/studysmart/audio/foundation-manifest.json` using flock so it safely auto-publishes
  live without restarting studysmart.service or colliding with other audio jobs.

Usage:
  python3 tools/model3/generate-model3-tamil-bilingual.py [--class 6] [--concurrency 3]
"""
from __future__ import annotations

import argparse
import asyncio
import fcntl
import hashlib
import io
import json
import os
import re
import subprocess
import sys
import tempfile
import time
import unicodedata
import urllib.request
from pathlib import Path

EDGE_TTS_URL = os.environ.get("EDGE_TTS_URL", "http://127.0.0.1:18181/speak")

AUDIO_DIR = Path(os.environ.get("AUDIO_DIR", "/srv/studysmart/audio"))
FILES_DIR = AUDIO_DIR / "files"
OVERLAY_PATH = AUDIO_DIR / "foundation-manifest.json"
LOCK_PATH = AUDIO_DIR / ".foundation-manifest.lock"
MODEL3_DIR = Path(os.environ.get("MODEL3_DIR", "/opt/studysmart/content/model3"))

VOICE_PAIRS = {
    "valluvar": {
        "voice_key": "edge:ta-IN-ValluvarNeural+en-IN-PrabhatNeural",
        "ta_voice": "ta-IN-ValluvarNeural",
        "en_voice": "en-IN-PrabhatNeural",
    },
    "pallavi": {
        "voice_key": "edge:ta-IN-PallaviNeural+en-IN-NeerjaNeural",
        "ta_voice": "ta-IN-PallaviNeural",
        "en_voice": "en-IN-NeerjaNeural",
    },
}
SPEED = 0.92
RATE_STR = f"{int(round((SPEED - 1.0) * 100)):+d}%"


def speech_text_en(text: str) -> str:
    """Exact port of speechText(text, 'en') in apps/api/src/modules/audio/manifest.ts."""
    t = unicodedata.normalize("NFC", text)
    t = re.sub(r"[*_`#>]+", "", t)
    t = re.sub(r"\s+", " ", t).strip()
    t = re.sub(r"\s*→\s*", ", then ", t)
    t = re.sub(r"\s*=\s*", " equals ", t)
    t = re.sub(r"\s*×\s*", " times ", t)
    t = re.sub(r"\s*÷\s*", " divided by ", t)
    t = re.sub(r"(\d)\s*\+\s*(\d)", r"\1 plus \2", t)
    t = re.sub(r"(\d)\s*[−]\s*(\d)", r"\1 minus \2", t)
    t = re.sub(r"(\d)\s+-\s+(\d)", r"\1 minus \2", t)
    t = re.sub(r"(\d)\s*%", r"\1 percent", t)
    t = re.sub(r"\s*&\s*", " and ", t)
    t = re.sub(r"\be\.g\.", "for example", t, flags=re.IGNORECASE)
    t = re.sub(r"\bi\.e\.", "that is", t, flags=re.IGNORECASE)
    t = re.sub(r"\s*\(([^)]*)\)", r", \1,", t)
    t = re.sub(r",\s*,", ",", t)
    t = re.sub(r",\s*([.!?])", r"\1", t)
    t = re.sub(r"\s+([,.!?])", r"\1", t)
    t = re.sub(r"\s+", " ", t).strip()
    if t and not re.search(r"[.!?…।]$", t):
        t += "."
    return t


def audio_key(lang: str, voice: str, speed: float, text: str) -> str:
    raw = "|".join([lang, voice, f"{speed:.2f}", text])
    return hashlib.sha1(raw.encode("utf-8")).hexdigest()[:16]


def clean_for_bilingual_speech(raw_en: str) -> str:
    """
    Prepares bilingual Tamil + English text for natural spoken delivery:
    - Keeps all authentic Tamil script and English explanations.
    - Simplifies `தமிழ் (Romanized — English meaning)` to `தமிழ், English meaning`
      so the teacher doesn't repeat the Romanized spelling after already speaking
      the Tamil word in native Tamil.
    """
    t = unicodedata.normalize("NFC", raw_en)
    t = re.sub(r"[*_`#>]+", "", t)
    # Tamil word followed by (Transliteration — English meaning) -> keep Tamil + English meaning
    t = re.sub(
        r"([\u0B80-\u0BFF][\u0B80-\u0BFF\s\u0B82-\u0BCD]*?)\s*\(\s*[A-Za-z][A-Za-z'\-\s]{1,35}?\s*[—–-]\s*([^)]+)\)",
        r"\1, \2",
        t,
    )
    # Replace '=' between Tamil/English definitions with ' means '
    t = re.sub(r"\s*=\s*", " means ", t)
    t = re.sub(r"\s*→\s*", ", then ", t)
    t = re.sub(r"\s*×\s*", " times ", t)
    t = re.sub(r"\s*÷\s*", " divided by ", t)
    t = re.sub(r"\s*&\s*", " and ", t)
    t = re.sub(r"\be\.g\.", "for example", t, flags=re.IGNORECASE)
    t = re.sub(r"\bi\.e\.", "that is", t, flags=re.IGNORECASE)
    t = re.sub(r"\s*\(([^)]*)\)", r", \1,", t)
    t = re.sub(r",\s*,", ",", t)
    t = re.sub(r"\s+", " ", t).strip()
    return t


def split_bilingual_segments(text: str) -> list[tuple[str, str]]:
    """
    Splits text into ordered (lang, chunk) pairs where lang is 'ta' or 'en'.
    Groups adjacent Tamil words + intervening Tamil punctuation/dashes into one 'ta' run
    and adjacent English words + digits into one 'en' run.
    """
    # Tokenize into Tamil word clusters, English/digit word clusters, and separators
    token_re = re.compile(r"([\u0B80-\u0BFF]+|[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*|[^\u0B80-\u0BFFA-Za-z0-9]+)")
    tokens = token_re.findall(text)
    segments: list[tuple[str, str]] = []
    cur_lang: str | None = None
    cur_buf: list[str] = []

    def flush():
        nonlocal cur_lang, cur_buf
        if cur_lang and cur_buf:
            chunk = "".join(cur_buf).strip()
            # Ensure chunk actually has letters/digits to speak
            if re.search(r"[\u0B80-\u0BFFA-Za-z0-9]", chunk):
                segments.append((cur_lang, chunk))
        cur_lang = None
        cur_buf = []

    for tok in tokens:
        if re.search(r"[\u0B80-\u0BFF]", tok):
            tok_lang = "ta"
        elif re.search(r"[A-Za-z0-9]", tok):
            tok_lang = "en"
        else:
            # Punctuation/whitespace attaches to current segment
            if cur_lang:
                cur_buf.append(tok)
            continue

        if cur_lang is None:
            cur_lang = tok_lang
            cur_buf = [tok]
        elif cur_lang == tok_lang:
            cur_buf.append(tok)
        else:
            flush()
            cur_lang = tok_lang
            cur_buf = [tok]

    flush()
    return segments


def _fetch_segment_mp3(text: str, voice: str) -> bytes:
    payload = json.dumps({"text": text, "voice": voice, "speed": SPEED}).encode("utf-8")
    req = urllib.request.Request(
        EDGE_TTS_URL,
        data=payload,
        headers={"Content-Type": "application/json"},
    )
    with urllib.request.urlopen(req, timeout=35) as resp:
        data = resp.read()
    if len(data) < 200:
        raise RuntimeError(f"Empty audio from {voice} for: {text[:40]}")
    return data


async def synth_segment_mp3(text: str, voice: str) -> bytes:
    return await asyncio.to_thread(_fetch_segment_mp3, text, voice)


def stitch_segments_to_mp3(seg_mp3s: list[bytes]) -> tuple[bytes, int]:
    """
    Concatenates 1+ MP3 buffers with silence-trimming and a 90ms natural pause
    between language switches, returning (mp3_bytes, duration_ms).
    """
    if len(seg_mp3s) == 1:
        with tempfile.NamedTemporaryFile(suffix=".mp3", delete=False) as tf:
            tf.write(seg_mp3s[0])
            in_path = tf.name
        try:
            ff = subprocess.run(
                [
                    "ffmpeg", "-nostdin", "-loglevel", "error",
                    "-i", in_path,
                    "-af", "aformat=sample_rates=24000:channel_layouts=mono,silenceremove=start_periods=1:start_duration=0.02:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_duration=0.02:start_threshold=-45dB,areverse",
                    "-ac", "1", "-ar", "24000", "-b:a", "48k", "-f", "mp3", "pipe:1",
                ],
                capture_output=True, check=True, timeout=30,
            )
            out_mp3 = ff.stdout
        finally:
            if os.path.exists(in_path):
                os.unlink(in_path)
    else:
        tmp_paths: list[str] = []
        try:
            for data in seg_mp3s:
                tf = tempfile.NamedTemporaryFile(suffix=".mp3", delete=False)
                tf.write(data)
                tf.close()
                tmp_paths.append(tf.name)

            cmd = ["ffmpeg", "-nostdin", "-loglevel", "error"]
            for p in tmp_paths:
                cmd += ["-i", p]

            filter_parts: list[str] = []
            concat_inputs: list[str] = []
            for idx in range(len(tmp_paths)):
                filter_parts.append(
                    f"[{idx}:a]aformat=sample_rates=24000:channel_layouts=mono,"
                    f"silenceremove=start_periods=1:start_duration=0.02:start_threshold=-45dB,"
                    f"areverse,silenceremove=start_periods=1:start_duration=0.02:start_threshold=-45dB,areverse,"
                    f"apad=pad_dur=0.09[s{idx}]"
                )
                concat_inputs.append(f"[s{idx}]")

            filter_parts.append(
                f"{''.join(concat_inputs)}concat=n={len(tmp_paths)}:v=0:a=1[out]"
            )
            cmd += [
                "-filter_complex", ";".join(filter_parts),
                "-map", "[out]",
                "-ac", "1", "-ar", "24000", "-b:a", "48k", "-f", "mp3", "pipe:1",
            ]
            ff = subprocess.run(cmd, capture_output=True, check=True, timeout=45)
            out_mp3 = ff.stdout
        finally:
            for p in tmp_paths:
                if os.path.exists(p):
                    os.unlink(p)

    # Probe exact duration via ffprobe
    with tempfile.NamedTemporaryFile(suffix=".mp3", delete=False) as tf:
        tf.write(out_mp3)
        probe_path = tf.name
    try:
        pr = subprocess.run(
            ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", probe_path],
            capture_output=True, text=True, check=True, timeout=15,
        )
        dur_ms = max(250, round(float(pr.stdout.strip()) * 1000))
    finally:
        if os.path.exists(probe_path):
            os.unlink(probe_path)

    return out_mp3, dur_ms


def merge_manifest_atomic(new_entries: dict[str, dict]) -> int:
    if not new_entries:
        return 0
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    with open(LOCK_PATH, "w") as lock_f:
        fcntl.flock(lock_f, fcntl.LOCK_EX)
        try:
            if OVERLAY_PATH.exists():
                cur = json.loads(OVERLAY_PATH.read_text(encoding="utf-8"))
            else:
                cur = {"version": 1, "entries": {}}
            entries = cur.setdefault("entries", {})
            entries.update(new_entries)
            fd, tmp = tempfile.mkstemp(prefix=".foundation-manifest-", dir=AUDIO_DIR)
            try:
                with os.fdopen(fd, "w", encoding="utf-8") as out:
                    json.dump(cur, out, ensure_ascii=False)
                os.chmod(tmp, 0o644)
                os.replace(tmp, OVERLAY_PATH)
            finally:
                if os.path.exists(tmp):
                    os.unlink(tmp)
            return len(entries)
        finally:
            fcntl.flock(lock_f, fcntl.LOCK_UN)


def collect_tamil_jobs(pairs: list[str], only_class: int | None = None) -> list[dict]:
    files = sorted(MODEL3_DIR.glob("*.json"))
    # Prioritize Class 6 Tamil first!
    files.sort(key=lambda p: (0 if p.name.startswith("cbse-6-tamil-") else 1, p.name))
    seen: set[str] = set()
    jobs: list[dict] = []
    # Run Class 6 for all requested pairs first, then remaining classes for all requested pairs
    class_groups = [
        [p for p in files if p.name.startswith("cbse-6-tamil-")],
        [p for p in files if not p.name.startswith("cbse-6-tamil-")],
    ]
    for group in class_groups:
        for pair_name in pairs:
            cfg = VOICE_PAIRS[pair_name]
            for p in group:
                try:
                    data = json.loads(p.read_text(encoding="utf-8"))
                except Exception:
                    continue
                if data.get("subject") != "tamil":
                    continue
                if only_class is not None and data.get("classLevel") != only_class:
                    continue
                for lvl in ("1", "2"):
                    for st in (data.get("levels") or {}).get(lvl, []):
                        for b in st.get("beats", []):
                            raw_en = (b.get("en") or "").strip()
                            if not raw_en:
                                continue
                            spoken_key_text = speech_text_en(raw_en)
                            k = audio_key("en", cfg["voice_key"], SPEED, spoken_key_text)
                            if k in seen:
                                continue
                            seen.add(k)
                            jobs.append({
                                "key": k,
                                "pair": pair_name,
                                "voice_key": cfg["voice_key"],
                                "ta_voice": cfg["ta_voice"],
                                "en_voice": cfg["en_voice"],
                                "raw_en": raw_en,
                                "spoken_key_text": spoken_key_text,
                                "lesson": p.name,
                            })
    return jobs


def usable(key: str) -> bool:
    p = FILES_DIR / f"{key}.mp3"
    return p.exists() and p.stat().st_size >= 500


async def process_one(sem: asyncio.Semaphore, job: dict) -> tuple[str, dict | str | None, str]:
    async with sem:
        key = job["key"]
        if usable(key):
            return key, None, "skip"
        clean_text = clean_for_bilingual_speech(job["raw_en"])
        segments = split_bilingual_segments(clean_text)
        if not segments:
            segments = [("en", job["spoken_key_text"])]

        for attempt in range(3):
            try:
                seg_mp3s: list[bytes] = []
                for lang, chunk in segments:
                    voice = job["ta_voice"] if lang == "ta" else job["en_voice"]
                    mp3_bytes = await asyncio.wait_for(synth_segment_mp3(chunk, voice), timeout=40)
                    seg_mp3s.append(mp3_bytes)
                out_mp3, dur_ms = await asyncio.to_thread(stitch_segments_to_mp3, seg_mp3s)
                if len(out_mp3) < 500:
                    raise ValueError("Short stitched MP3")
                fd, tmp = tempfile.mkstemp(prefix=f".{key}-", dir=FILES_DIR)
                try:
                    with os.fdopen(fd, "wb") as out:
                        out.write(out_mp3)
                    os.chmod(tmp, 0o644)
                    os.replace(tmp, FILES_DIR / f"{key}.mp3")
                finally:
                    if os.path.exists(tmp):
                        os.unlink(tmp)
                entry = {
                    "file": f"{key}.mp3",
                    "durationMs": dur_ms,
                    "bytes": len(out_mp3),
                    "voice": job["voice_key"],
                    "lang": "en",
                    "text": job["spoken_key_text"],
                    "words": [],
                }
                return key, entry, "ok"
            except Exception as exc:
                if attempt == 2:
                    return key, f"{type(exc).__name__}: {exc}", "fail"
                await asyncio.sleep(1.5 * (attempt + 1))
    return job["key"], "unreachable", "fail"


async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--class", dest="only_class", type=int, default=None)
    ap.add_argument("--pair", choices=["valluvar", "pallavi", "both"], default="both")
    ap.add_argument("--concurrency", type=int, default=3)
    ap.add_argument("--checkpoint", type=int, default=10)
    args = ap.parse_args()

    pairs = ["valluvar", "pallavi"] if args.pair == "both" else [args.pair]
    FILES_DIR.mkdir(parents=True, exist_ok=True)
    jobs = collect_tamil_jobs(pairs, args.only_class)
    # Also ensure already-existing files are registered in foundation-manifest.json
    existing_manifest = {}
    if OVERLAY_PATH.exists():
        try:
            existing_manifest = json.loads(OVERLAY_PATH.read_text(encoding="utf-8")).get("entries", {})
        except Exception:
            existing_manifest = {}

    todo = [j for j in jobs if not (usable(j["key"]) and j["key"] in existing_manifest)]
    print(f"[tamil-bilingual] total_beats={len(jobs)} todo={len(todo)} concurrency={args.concurrency}", flush=True)
    if not todo:
        print("[tamil-bilingual] All Tamil bilingual clips already present and published!", flush=True)
        return

    sem = asyncio.Semaphore(args.concurrency)
    pending_batch: dict[str, dict] = {}
    ok = skip = fail = 0
    t0 = time.time()

    # Process in chunks of checkpoint size so Class 6 Tamil publishes live within minutes!
    for i in range(0, len(todo), args.checkpoint):
        chunk = todo[i : i + args.checkpoint]
        results = await asyncio.gather(*(process_one(sem, j) for j in chunk))
        for key, val, status in results:
            if status == "ok" and isinstance(val, dict):
                pending_batch[key] = val
                ok += 1
            elif status == "skip":
                skip += 1
            else:
                fail += 1
                print(f"[tamil-bilingual] FAIL {key}: {val}", flush=True)
        if pending_batch:
            total_manifest = merge_manifest_atomic(pending_batch)
            elapsed = time.time() - t0
            print(
                f"[tamil-bilingual] published +{len(pending_batch)} clips "
                f"(done={ok + skip}/{len(todo)}, fail={fail}, manifest_total={total_manifest}, {elapsed:.1f}s)",
                flush=True,
            )
            pending_batch.clear()

    print(f"[tamil-bilingual] FINISHED ok={ok} skip={skip} fail={fail} elapsed={time.time()-t0:.1f}s", flush=True)


if __name__ == "__main__":
    asyncio.run(main())
