#!/usr/bin/env node
/**
 * Automated ~10s (or exact s_vlab.mp4 duration) Virtual Lab Screen-Flow Recorder.
 * Records a clean 1280x720 30fps Playwright/Chromium screen clip of SharpStudy Virtual Labs
 * saved to .codex-project/tour-v2/screens/screen_vlab.mp4.
 *
 * Usage:
 *   node tools/tour/record-vlab-clip.mjs [--url https://sharpstudy.in] [--dir <tour-v2-dir>] [--duration 10] [--dry-run]
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, rmSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "../..");
const args = process.argv.slice(2);
const hasFlag = (n) => args.includes(`--${n}`);
const getOpt = (n, fb) => {
  const i = args.indexOf(`--${n}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : fb;
};

const BASE_DIR = resolve(getOpt("dir", join(ROOT, ".codex-project", "tour-v2")));
const SCREENS_DIR = join(BASE_DIR, "screens");
const FLOW_VLAB = join(BASE_DIR, "flow", "s_vlab.mp4");
const OUT_MP4 = join(SCREENS_DIR, "screen_vlab.mp4");
const SITE_URL = (getOpt("url", process.env.SITE_URL || "https://sharpstudy.in") || "").replace(/\/+$/, "");
const INVITE_CODE = process.env.INVITE_CODE || "";
const DRY_RUN = hasFlag("dry-run");
const VIEWPORT = { width: 1280, height: 720 };

function probeDuration(filePath) {
  if (!existsSync(filePath)) return 0;
  try {
    const out = execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", filePath], { encoding: "utf8" }).trim();
    return Number(out) || 0;
  } catch {
    return 0;
  }
}

function findBrowserExecutable() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  ].filter(Boolean);
  for (const p of candidates) {
    if (existsSync(p)) return p;
  }
  return undefined;
}

async function loadPlaywright() {
  const candidates = [
    "playwright",
    "playwright-core",
    pathToFileURL(join(BASE_DIR, "node_modules", "playwright-core", "index.mjs")).href,
    pathToFileURL(join(BASE_DIR, "node_modules", "playwright-core", "index.js")).href,
    pathToFileURL(join(ROOT, ".codex-project", "tour-v2", "node_modules", "playwright-core", "index.mjs")).href,
  ];
  for (const mod of candidates) {
    try {
      const m = await import(mod);
      const pw = m?.chromium ? m : m?.default;
      if (pw?.chromium) return pw;
    } catch { /* try next */ }
  }
  throw new Error("Playwright not found. Install via: npm i --no-save playwright && npx playwright install chromium");
}

async function dismissConceptModalInFrames(page) {
  for (const f of page.frames()) {
    try {
      const skipBtn = f.locator("button:has-text('Skip'), button:has-text('Start Experiment')").first();
      if (await skipBtn.isVisible({ timeout: 600 })) {
        await skipBtn.click();
        return f;
      }
    } catch { /* ignore */ }
  }
  return page.frames().find((f) => f !== page.mainFrame()) || page.mainFrame();
}

async function main() {
  const flowDur = probeDuration(FLOW_VLAB);
  const requested = Number(getOpt("duration", "")) || 0;
  const targetSec = requested > 0 ? Math.max(5, Math.min(14, requested)) : (flowDur > 3 ? Math.max(6, Math.min(14, flowDur)) : 10);

  console.log(`[record-vlab] SITE_URL=${SITE_URL} | targetSec=${targetSec.toFixed(2)}s (flow=${flowDur ? flowDur.toFixed(2) + "s" : "not found"}) | out=${OUT_MP4}`);
  if (DRY_RUN) {
    console.log("[record-vlab] --dry-run complete.");
    return;
  }

  mkdirSync(SCREENS_DIR, { recursive: true });
  const tmpDir = join(BASE_DIR, "_vlab_rec_tmp");
  rmSync(tmpDir, { recursive: true, force: true });
  mkdirSync(tmpDir, { recursive: true });

  const pw = await loadPlaywright();
  const exe = findBrowserExecutable();
  const browser = await pw.chromium.launch({
    headless: true,
    ...(exe ? { executablePath: exe } : {}),
    args: ["--disable-blink-features=AutomationControlled", "--autoplay-policy=no-user-gesture-required"],
  });

  try {
    const ctx = await browser.newContext({
      viewport: VIEWPORT,
      deviceScaleFactor: 1,
      recordVideo: { dir: tmpDir, size: VIEWPORT },
    });
    const page = await ctx.newPage();

    // Optional invite unlock if INVITE_CODE is provided
    if (INVITE_CODE) {
      await page.goto(SITE_URL, { waitUntil: "domcontentloaded", timeout: 25000 });
      const inp = page.locator("input[name='code'], input[placeholder*='invite' i]").first();
      if (await inp.isVisible({ timeout: 2000 }).catch(() => false)) {
        await inp.fill(INVITE_CODE);
        await page.locator("button[type='submit']").first().click();
        await page.waitForTimeout(1200);
      }
    }

    // Check if /virtual-lab is accessible on SITE_URL; otherwise fall back to local engineering lab HTML
    let useLocalFallback = false;
    await page.goto(`${SITE_URL}/virtual-lab`, { waitUntil: "networkidle", timeout: 25000 }).catch(() => {});
    const isHub = await page.locator(".vl-hub-layout, .vl-cards, .vl-sidebar").first().isVisible({ timeout: 3500 }).catch(() => false);
    if (!isHub) {
      console.log("[record-vlab] /virtual-lab not directly visible (possibly invite-gated); using direct engineering lab HTML for crisp 60fps capture.");
      useLocalFallback = true;
    }

    const t1 = Math.round(targetSec * 0.28 * 1000);
    const t2 = Math.round(targetSec * 0.40 * 1000);
    const t3 = Math.round(targetSec * 0.32 * 1000);

    if (!useLocalFallback) {
      // Beat 1 (0.0s - 2.8s): Virtual Lab Hub — highlight left rail & pan over cards
      await page.evaluate(() => {
        const rail = document.querySelector(".vl-sidebar");
        if (rail) rail.setAttribute("style", "outline:3px solid #2d5a3c; box-shadow:0 0 24px rgba(45,90,60,0.22);");
      }).catch(() => {});
      await page.waitForTimeout(Math.round(t1 * 0.45));
      await page.mouse.wheel(0, 260);
      await page.waitForTimeout(Math.round(t1 * 0.55));

      // Beat 2 (2.8s - 6.8s): Truss Bridge Structural Lab — trigger Auto-Solve live simulation
      await page.goto(`${SITE_URL}/virtual-lab/eng-bridge-truss`, { waitUntil: "domcontentloaded", timeout: 25000 }).catch(() => {});
      await page.waitForTimeout(900);
      const frame1 = await dismissConceptModalInFrames(page);
      try {
        await frame1.locator("#solveBtn, button:has-text('Show Me How')").first().click({ timeout: 2000 });
      } catch { /* ok */ }
      await page.waitForTimeout(Math.max(1200, t2 - 900));

      // Beat 3 (6.8s - 10.0s): 2-Link Robotic Arm Lab — trigger live inverse kinematics
      await page.goto(`${SITE_URL}/virtual-lab/eng-robotic-arm`, { waitUntil: "domcontentloaded", timeout: 25000 }).catch(() => {});
      await page.waitForTimeout(900);
      const frame2 = await dismissConceptModalInFrames(page);
      try {
        await frame2.locator("#solveBtn, button:has-text('Show Me How')").first().click({ timeout: 2000 });
      } catch { /* ok */ }
      await page.waitForTimeout(Math.max(1000, t3 - 900));
    } else {
      const localHtml = pathToFileURL(join(ROOT, "apps", "web", "public", "virtual-lab-files", "sharpstudy-engineering-labs.html")).href;
      // Beat 1: Show Bridge lab overview + Learn Concepts modal briefly
      await page.goto(`${localHtml}?lab=bridge&audio=0`, { waitUntil: "domcontentloaded" });
      await page.waitForTimeout(t1);
      // Beat 2: Dismiss Learn Concepts, run Bridge Auto-Solve live 60fps simulation
      await page.evaluate(() => {
        if (typeof window.closeConceptModal === "function") window.closeConceptModal(false);
        if (typeof window.runAutoSolve === "function") window.runAutoSolve();
      }).catch(() => {});
      await page.waitForTimeout(t2);
      // Beat 3: Switch to 2-Link Robotic Arm & run live inverse kinematics
      await page.evaluate(() => {
        if (typeof window.loadLab === "function") window.loadLab("robot");
        if (typeof window.runAutoSolve === "function") window.runAutoSolve();
      }).catch(() => {});
      await page.waitForTimeout(t3);
    }

    await ctx.close();
  } finally {
    await browser.close();
  }

  const webms = readdirSync(tmpDir).filter((f) => f.endsWith(".webm"));
  if (webms.length === 0) throw new Error("Playwright did not produce a .webm recording.");
  const rawWebm = join(tmpDir, webms[0]);
  const rawDur = probeDuration(rawWebm);
  const startTrim = rawDur > targetSec + 1.0 ? (rawDur - targetSec - 0.3).toFixed(2) : "0";
  const durStr = targetSec.toFixed(3);

  execFileSync("ffmpeg", [
    "-y", "-loglevel", "error",
    "-ss", startTrim,
    "-i", rawWebm,
    "-t", durStr,
    "-vf", "scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2,fps=30,format=yuv420p",
    "-an",
    "-c:v", "libx264", "-preset", "veryfast", "-crf", "18",
    "-movflags", "+faststart",
    OUT_MP4,
  ], { stdio: "inherit" });

  rmSync(tmpDir, { recursive: true, force: true });
  const finalDur = probeDuration(OUT_MP4);
  const sizeKB = Math.round(statSync(OUT_MP4).size / 1024);
  console.log(`[record-vlab] OK -> ${OUT_MP4} (${finalDur.toFixed(2)}s, ${sizeKB} KB, 1280x720 @ 30fps)`);
}

main().catch((err) => {
  console.error("[record-vlab] ERROR:", err.message || err);
  process.exit(1);
});
