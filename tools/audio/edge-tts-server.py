#!/usr/bin/env python3
"""
Lightweight persistent Edge Neural TTS HTTP responder for instant (<0.6s) real-time
E-Book Read Aloud & Virtual Lab narration on SharpStudy (₹0 cost, zero idle CPU).

Endpoints:
  GET  /health -> {"ok": true}
  POST /speak  -> JSON {"text": "...", "voice": "en-US-AvaMultilingualNeural", "rate": "-8%"}
                  Returns raw audio/mpeg MP3 bytes directly (no ffmpeg needed).
"""
import asyncio
import os
import edge_tts
from aiohttp import web

HOST = os.environ.get("EDGE_TTS_HOST", "127.0.0.1")
PORT = int(os.environ.get("EDGE_TTS_PORT", "18181"))
DEFAULT_VOICE = os.environ.get("EDGE_TTS_VOICE", "en-US-AvaMultilingualNeural")
DEFAULT_RATE = os.environ.get("EDGE_TTS_RATE", "-8%")


async def health(_req: web.Request) -> web.Response:
    return web.json_response({"ok": True, "voice": DEFAULT_VOICE, "rate": DEFAULT_RATE})


async def speak(req: web.Request) -> web.Response:
    try:
        body = await req.json()
    except Exception:
        return web.json_response({"error": "invalid_json"}, status=400)
    text = str(body.get("text") or "").strip()[:600]
    if not text:
        return web.json_response({"error": "empty_text"}, status=400)
    voice = str(body.get("voice") or DEFAULT_VOICE).strip()
    rate = str(body.get("rate") or DEFAULT_RATE).strip()
    try:
        comm = edge_tts.Communicate(text, voice=voice, rate=rate)
        chunks = []
        async for chunk in comm.stream():
            if chunk["type"] == "audio":
                chunks.append(chunk["data"])
        mp3 = b"".join(chunks)
        if len(mp3) < 200:
            return web.json_response({"error": "empty_audio"}, status=503)
        return web.Response(body=mp3, content_type="audio/mpeg")
    except Exception as exc:
        return web.json_response({"error": str(exc)}, status=503)


def main():
    app = web.Application()
    app.router.add_get("/health", health)
    app.router.add_post("/speak", speak)
    web.run_app(app, host=HOST, port=PORT, access_log=None)


if __name__ == "__main__":
    main()
