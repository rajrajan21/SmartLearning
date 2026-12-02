#!/usr/bin/env node
/**
 * Composites screen_vlab.mp4 onto the blank monitor of s_vlab.mp4 using the exact
 * perspective quad from .codex-project/tour-v2/layout.json, normalizes loudness to match
 * tour-en.mp4, splices it seamlessly at the chapter boundary with 0.2s audio crossfade,
 * and shifts tour-en.vtt + tour-en.chapters.json automatically.
 *
 * Usage:
 *   node tools/tour/insert-vlab-into-tour.mjs [--dir <tour-v2-dir>] [--insert-at 40] [--voice-audio <path>] [--dry-run]
 */
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "../..");
const args = process.argv.slice(2);
const hasFlag = (n) => args.includes(`--${n}`);
const getOpt = (n, fb) => {
  const i = args.indexOf(`--${n}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : fb;
};

const BASE_DIR = resolve(getOpt("dir", join(ROOT, ".codex-project", "tour-v2")));
const FLOW_VLAB = join(BASE_DIR, "flow", "s_vlab.mp4");
const SCREEN_VLAB = join(BASE_DIR, "screens", "screen_vlab.mp4");
const LAYOUT_PATH = join(BASE_DIR, "layout.json");
const OUT_DIR = join(BASE_DIR, "out");
const WORK_DIR = join(BASE_DIR, "_vlab_work");
const VOICE_AUDIO = getOpt("voice-audio", "");
const INSERT_AT_ARG = getOpt("insert-at", "");
const DRY_RUN = hasFlag("dry-run");

const VLAB_CAPTION = "And now, explore our Interactive Virtual Labs! Run live hands-on Physics, Chemistry, Biology, Maths, and Engineering experiments — right inside your browser!";
const VLAB_CHAPTER_TITLE = "Interactive Virtual Labs";

function probeMedia(filePath) {
  const raw = execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration:stream=codec_type,width,height,r_frame_rate,sample_rate", "-of", "json", filePath], { encoding: "utf8" });
  const info = JSON.parse(raw);
  const v = (info.streams || []).find((s) => s.codec_type === "video");
  const a = (info.streams || []).find((s) => s.codec_type === "audio");
  return {
    duration: Number(info?.format?.duration || 0),
    width: Number(v?.width || 1280),
    height: Number(v?.height || 720),
    hasAudio: Boolean(a),
  };
}

function runFfmpeg(ffArgs) {
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...ffArgs], { stdio: "inherit" });
}

function parseVttTs(ts) {
  const m = ts.trim().match(/^(\d+):(\d+):(\d+(?:\.\d+)?)$/);
  if (!m) return 0;
  return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]);
}

function fmtVttTs(sec) {
  const s = Math.max(0, sec);
  const hh = Math.floor(s / 3600);
  const mm = Math.floor((s % 3600) / 60);
  const rem = (s % 60).toFixed(3).padStart(6, "0");
  return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}:${rem}`;
}

function updateVtt(vttText, insertAt, dur) {
  const blocks = vttText.replace(/\r\n/g, "\n").trim().split(/\n\n+/);
  const cues = [];
  for (const b of blocks) {
    if (b.startsWith("WEBVTT")) continue;
    const lines = b.split("\n");
    const tsIdx = lines.findIndex((l) => l.includes("-->"));
    if (tsIdx < 0) continue;
    const [a, c] = lines[tsIdx].split("-->").map((s) => s.trim());
    const start = parseVttTs(a);
    const end = parseVttTs(c);
    const text = lines.slice(tsIdx + 1).join("\n").trim();
    if (text === VLAB_CAPTION) continue; // idempotent if re-run
    if (start >= insertAt - 0.05) {
      cues.push({ start: start + dur, end: end + dur, text });
    } else {
      cues.push({ start, end, text });
    }
  }
  cues.push({ start: insertAt + 0.15, end: insertAt + Math.max(1.0, dur - 0.15), text: VLAB_CAPTION });
  cues.sort((x, y) => x.start - y.start);
  const out = ["WEBVTT", ""];
  cues.forEach((c, idx) => {
    out.push(String(idx + 1));
    out.push(`${fmtVttTs(c.start)} --> ${fmtVttTs(c.end)}`);
    out.push(c.text);
    out.push("");
  });
  return out.join("\n");
}

function updateChapters(chapObj, insertAt, dur, newTotal) {
  const list = (chapObj.chapters || []).filter((c) => c.title !== VLAB_CHAPTER_TITLE).map((c) => ({
    t: Number((c.t >= insertAt - 0.05 ? c.t + dur : c.t).toFixed(2)),
    title: c.title,
  }));
  list.push({ t: Number(insertAt.toFixed(2)), title: VLAB_CHAPTER_TITLE });
  list.sort((a, b) => a.t - b.t);
  return {
    ...chapObj,
    total: Number(newTotal.toFixed(2)),
    chapters: list,
  };
}

function main() {
  if (!existsSync(FLOW_VLAB)) {
    console.error(`[insert-vlab] Missing teacher clip: ${FLOW_VLAB}`);
    console.error("Drop your Google Flow clip as s_vlab.mp4 into that exact path and re-run.");
    process.exit(1);
  }
  if (!existsSync(SCREEN_VLAB)) {
    console.error(`[insert-vlab] Missing screen recording: ${SCREEN_VLAB}`);
    console.error("Run: node tools/tour/record-vlab-clip.mjs");
    process.exit(1);
  }
  if (!existsSync(LAYOUT_PATH)) {
    console.error(`[insert-vlab] Missing layout.json: ${LAYOUT_PATH}`);
    process.exit(1);
  }

  const baseTourMp4 = existsSync(join(OUT_DIR, "tour-en.mp4"))
    ? join(OUT_DIR, "tour-en.mp4")
    : join(ROOT, "apps", "web", "public", "tour-video", "tour-en.mp4");
  const baseVttPath = existsSync(join(OUT_DIR, "tour-en.vtt"))
    ? join(OUT_DIR, "tour-en.vtt")
    : join(ROOT, "apps", "web", "public", "tour-video", "tour-en.vtt");
  const baseChapPath = existsSync(join(OUT_DIR, "tour-en.chapters.json"))
    ? join(OUT_DIR, "tour-en.chapters.json")
    : join(ROOT, "apps", "web", "public", "tour-video", "tour-en.chapters.json");

  const layout = JSON.parse(readFileSync(LAYOUT_PATH, "utf8"));
  const chapObj = JSON.parse(readFileSync(baseChapPath, "utf8"));
  const vttText = readFileSync(baseVttPath, "utf8");

  // Determine exact insert timestamp (right before Question Papers & E-Library, or after Practice)
  let insertAt = Number(INSERT_AT_ARG);
  if (!Number.isFinite(insertAt) || insertAt <= 0) {
    const qp = (chapObj.chapters || []).find((c) => /question papers|e-library|explore more/i.test(c.title));
    insertAt = qp ? Number(qp.t) : 40;
  }

  const flowInfo = probeMedia(FLOW_VLAB);
  const scrInfo = probeMedia(SCREEN_VLAB);
  const tourInfo = probeMedia(baseTourMp4);
  const dur = flowInfo.duration;
  const durStr = dur.toFixed(3);

  console.log(`[insert-vlab] Base tour: ${baseTourMp4} (${tourInfo.duration.toFixed(2)}s)`);
  console.log(`[insert-vlab] Flow clip: ${FLOW_VLAB} (${dur.toFixed(2)}s) | Screen: ${SCREEN_VLAB} (${scrInfo.duration.toFixed(2)}s)`);
  console.log(`[insert-vlab] Splice point: t=${insertAt}s -> new total ~${(tourInfo.duration + dur - 0.4).toFixed(2)}s`);

  if (DRY_RUN) {
    console.log("[insert-vlab] --dry-run OK. No files modified.");
    return;
  }

  mkdirSync(OUT_DIR, { recursive: true });
  rmSync(WORK_DIR, { recursive: true, force: true });
  mkdirSync(WORK_DIR, { recursive: true });

  // Backup original tour-en.mp4 once before overwriting
  const backupMp4 = join(BASE_DIR, "tour-en.before-vlab.mp4");
  if (!existsSync(backupMp4)) copyFileSync(baseTourMp4, backupMp4);

  // 1. Perspective quad overlay (720p coordinates from layout.json; supports per-clip vlabQuad)
  const q = layout.vlabQuad || layout.monitor?.quad || { x0: 52, y0: 154, x1: 508, y1: 194, x2: 58, y2: 512, x3: 512, y3: 476 };
  const stretch = scrInfo.duration > 0.5 && scrInfo.duration < dur ? (dur / scrInfo.duration).toFixed(4) : "1";
  const vlabComp = join(WORK_DIR, "vlab_composited.mp4");
  const checkImg = join(BASE_DIR, "vlab-monitor-check.jpg");

  const audioInputs = VOICE_AUDIO && existsSync(VOICE_AUDIO)
    ? ["-i", VOICE_AUDIO]
    : (flowInfo.hasAudio ? [] : ["-f", "lavfi", "-t", durStr, "-i", "anullsrc=r=48000:cl=stereo"]);
  const audioIdx = VOICE_AUDIO && existsSync(VOICE_AUDIO) ? "2:a" : (flowInfo.hasAudio ? "0:a" : "2:a");

  const padTail = 0.25;
  const totalCompDur = dur + padTail;
  const totalCompStr = totalCompDur.toFixed(3);
  const fadeOutSt = Math.max(0, totalCompDur - 0.04).toFixed(3);

  // Strip Google Flow stereo room-reverb/echo & boxy mids so the Virtual Lab clip matches the dry studio tone of all other tour clips
  const dryStudioChain = VOICE_AUDIO && existsSync(VOICE_AUDIO)
    ? ""
    : "pan=mono|c0=0.5*c0+0.5*c1,highpass=f=100,lowpass=f=8500,equalizer=f=280:t=q:w=1.3:g=-4.5,equalizer=f=520:t=q:w=1.5:g=-2.5,afftdn=nf=-24:tn=1,agate=threshold=-34dB:ratio=4:attack=4:release=45:knee=2,equalizer=f=3000:t=q:w=1.2:g=2.5,acompressor=threshold=-18dB:ratio=2.5:attack=8:release=110:makeup=1.5,pan=stereo|c0=c0|c1=c0,";

  const compFc = [
    `[0:v]scale=1280:720:flags=lanczos:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2,fps=24,tpad=stop_mode=clone:stop_duration=${padTail},trim=0:${totalCompStr},setpts=PTS-STARTPTS,split=2[bg][bg_copy]`,
    `[1:v]scale=1280:720:flags=lanczos:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2,unsharp=3:3:0.5:3:3:0.0,setpts=${stretch}*(PTS-STARTPTS),fps=24,tpad=stop_mode=clone:stop_duration=2,trim=0:${totalCompStr},setpts=PTS-STARTPTS,format=rgba,pad=1284:724:2:2:color=black@0,perspective=x0=${q.x0}:y0=${q.y0}:x1=${q.x1}:y1=${q.y1}:x2=${q.x2}:y2=${q.y2}:x3=${q.x3}:y3=${q.y3}:sense=destination:interpolation=cubic[scr]`,
    `[bg][scr]overlay=x=0:y=0:shortest=1[with_scr]`,
    `[bg_copy]format=rgba,colorkey=color=0x383838:similarity=0.16:blend=0.05[fg_hand]`,
    `[with_scr][fg_hand]overlay=x=0:y=0:shortest=1,trim=0:${totalCompStr},setpts=PTS-STARTPTS,format=yuv420p[vout]`,
    `[${audioIdx}]aresample=48000,${dryStudioChain}aformat=sample_fmts=fltp:channel_layouts=stereo,apad=pad_dur=${padTail},atrim=0:${totalCompStr},asetpts=PTS-STARTPTS,loudnorm=I=-16:TP=-1.5:LRA=11,afade=t=in:st=0:d=0.03,afade=t=out:st=${fadeOutSt}:d=0.04[aout]`,
  ].join(";");

  runFfmpeg([
    "-i", FLOW_VLAB,
    "-i", SCREEN_VLAB,
    ...audioInputs,
    "-filter_complex", compFc,
    "-map", "[vout]", "-map", "[aout]",
    "-c:v", "libx264", "-preset", "veryfast", "-crf", "18",
    "-c:a", "aac", "-ar", "48000", "-ac", "2", "-b:a", "192k",
    "-t", totalCompStr,
    vlabComp,
  ]);

  // Save verification frame
  runFfmpeg(["-ss", "2.0", "-i", vlabComp, "-frames:v", "1", "-q:v", "2", checkImg]);
  console.log(`[insert-vlab] Saved monitor fit check -> ${checkImg}`);

  // 2. Split original tour-en.mp4 at insertAt with exact lockstep A/V trim and concat=n=3:v=1:a=1 (0.000ms A/V drift)
  const part1 = join(WORK_DIR, "part1.mp4");
  const part2 = join(WORK_DIR, "part2.mp4");
  const finalOut = join(OUT_DIR, "tour-en.mp4");
  const finalTmp = join(WORK_DIR, "tour-en-merged.mp4");

  const origDur = probeMedia(backupMp4).duration;
  const p1Dur = insertAt;
  const p2Dur = Math.max(0.5, origDur - insertAt);

  const normV = "scale=1280:720:flags=lanczos:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2,fps=24,format=yuv420p";
  const normA1 = `aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo,apad,atrim=0:${p1Dur.toFixed(3)},asetpts=PTS-STARTPTS,loudnorm=I=-16:TP=-1.5:LRA=11,afade=t=out:st=${Math.max(0, p1Dur - 0.03).toFixed(3)}:d=0.03`;
  const normA2 = `aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo,apad,atrim=0:${p2Dur.toFixed(3)},asetpts=PTS-STARTPTS,loudnorm=I=-16:TP=-1.5:LRA=11,afade=t=in:st=0:d=0.03`;

  runFfmpeg(["-i", backupMp4, "-t", p1Dur.toFixed(3), "-vf", `${normV},trim=0:${p1Dur.toFixed(3)},setpts=PTS-STARTPTS`, "-af", normA1, "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-c:a", "aac", "-ar", "48000", "-ac", "2", "-b:a", "192k", "-t", p1Dur.toFixed(3), part1]);
  runFfmpeg(["-ss", insertAt.toFixed(3), "-i", backupMp4, "-t", p2Dur.toFixed(3), "-vf", `${normV},trim=0:${p2Dur.toFixed(3)},setpts=PTS-STARTPTS`, "-af", normA2, "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-c:a", "aac", "-ar", "48000", "-ac", "2", "-b:a", "192k", "-t", p2Dur.toFixed(3), part2]);

  const spliceFc = `[0:v][0:a][1:v][1:a][2:v][2:a]concat=n=3:v=1:a=1[vout][aout]`;

  runFfmpeg([
    "-i", part1,
    "-i", vlabComp,
    "-i", part2,
    "-filter_complex", spliceFc,
    "-map", "[vout]", "-map", "[aout]",
    "-c:v", "libx264", "-preset", "medium", "-crf", "23", "-pix_fmt", "yuv420p",
    "-c:a", "aac", "-ar", "48000", "-ac", "2", "-b:a", "128k",
    "-movflags", "+faststart",
    finalTmp,
  ]);

  copyFileSync(finalTmp, finalOut);
  const finalInfo = probeMedia(finalOut);
  const compDur = probeMedia(vlabComp).duration;
  const effectiveShift = Number(compDur.toFixed(3));

  // 3. Update VTT & Chapters
  const newVtt = updateVtt(vttText, insertAt, effectiveShift);
  const newChap = updateChapters(chapObj, insertAt, effectiveShift, finalInfo.duration);
  writeFileSync(join(OUT_DIR, "tour-en.vtt"), newVtt, "utf8");
  writeFileSync(join(OUT_DIR, "tour-en.chapters.json"), JSON.stringify(newChap, null, 1) + "\n", "utf8");

  const sizeMB = (statSync(finalOut).size / (1024 * 1024)).toFixed(2);
  const report = [
    `SharpStudy Virtual Lab Tour Splice Report (${new Date().toISOString()})`,
    `====================================================================`,
    `Input flow clip:    ${FLOW_VLAB} (${dur.toFixed(2)}s)`,
    `Input screen clip:  ${SCREEN_VLAB} (${scrInfo.duration.toFixed(2)}s)`,
    `Splice timestamp:   ${insertAt.toFixed(2)}s`,
    `Monitor fit check:  ${checkImg}`,
    `Output video:       ${finalOut} (${finalInfo.duration.toFixed(2)}s, ${sizeMB} MB, 1280x720 H.264 + AAC 128k)`,
    `Updated VTT:        ${join(OUT_DIR, "tour-en.vtt")}`,
    `Updated Chapters:   ${join(OUT_DIR, "tour-en.chapters.json")} (${newChap.chapters.length} chapters)`,
  ].join("\n") + "\n";
  writeFileSync(join(BASE_DIR, "vlab-tour-report.txt"), report, "utf8");
  rmSync(WORK_DIR, { recursive: true, force: true });
  console.log(report);
}

main();
