#!/usr/bin/env node
/**
 * Normalizes and strictly validates all 64 CBSE Class 6 Model 2.0/3.0 JSON lessons
 * against the exact Model3Lesson Zod schema in packages/shared/src/model3.ts.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { Model3Lesson } from "../../packages/shared/src/model3.ts";

const ROOT = resolve(fileURLToPath(new URL("../..", import.meta.url)));
const M3_DIR = join(ROOT, "content", "model3");
const VALID_COLORS = new Set(["green", "yellow", "cyan", "pink", "white"]);
const CUE_COLORS = new Set(["green", "yellow", "cyan", "pink", "red", "white"]);
const clamp = (n, lo = 0, hi = 720) => Math.max(lo, Math.min(hi, Number.isFinite(Number(n)) ? Number(n) : 0));

function mapColor(c) {
  if (VALID_COLORS.has(c)) return c;
  const s = String(c || "").toLowerCase();
  if (s.includes("4ade80") || s.includes("22c55e") || s.includes("10b981") || s.includes("green")) return "green";
  if (s.includes("38bdf8") || s.includes("0ea5e9") || s.includes("06b6d4") || s.includes("60a5fa") || s.includes("cyan") || s.includes("blue")) return "cyan";
  if (s.includes("fb7185") || s.includes("f472b6") || s.includes("c084fc") || s.includes("ef4444") || s.includes("pink") || s.includes("purple") || s.includes("red")) return "pink";
  if (s.includes("f8fafc") || s.includes("ffffff") || s.includes("e2e8f0") || s.includes("white")) return "white";
  return "yellow";
}

function parsePoints(raw) {
  if (Array.isArray(raw)) {
    return raw.map((p) => Array.isArray(p) ? [clamp(p[0]), clamp(p[1])] : [clamp(p?.x), clamp(p?.y)]).filter((p) => Number.isFinite(p[0]) && Number.isFinite(p[1]));
  }
  if (typeof raw === "string") {
    const nums = raw.match(/-?\d+(?:\.\d+)?/g)?.map(Number) || [];
    const pts = [];
    for (let i = 0; i + 1 < nums.length; i += 2) pts.push([clamp(nums[i]), clamp(nums[i + 1])]);
    return pts;
  }
  return [];
}

function normalizeMark(m, maxBeat) {
  const color = mapColor(m.color);
  const beat = Math.max(0, Math.min(maxBeat, Math.round(Number(m.beat ?? m.at) || 0)));
  const sh = String(m.shape || m.type || "").toLowerCase();
  if (sh === "rect") {
    return [{
      shape: "rect",
      x: clamp(m.x ?? m.x1 ?? 0),
      y: clamp(m.y ?? m.y1 ?? 0),
      width: clamp(m.width ?? m.w ?? 60),
      height: clamp(m.height ?? m.h ?? 40),
      beat,
      color,
    }];
  }
  if (sh === "circle") {
    return [{
      shape: "circle",
      x: clamp(m.x ?? m.cx ?? 100),
      y: clamp(m.y ?? m.cy ?? 100),
      r: clamp(m.r ?? 24, 1, 720),
      beat,
      color,
    }];
  }
  if (sh === "ellipse") {
    const cx = clamp(m.cx ?? m.x ?? 100);
    const cy = clamp(m.cy ?? m.y ?? 100);
    const rx = clamp(m.rx ?? m.r ?? 30, 2, 360);
    const ry = clamp(m.ry ?? m.r ?? 18, 2, 360);
    const pts = [];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      pts.push([Math.round(clamp(cx + rx * Math.cos(a))), Math.round(clamp(cy + ry * Math.sin(a)))]);
    }
    return [{ shape: "polygon", points: pts, beat, color }];
  }
  if (sh === "line") {
    return [{
      shape: "line",
      x: clamp(m.x ?? m.x1 ?? 0),
      y: clamp(m.y ?? m.y1 ?? 0),
      x2: clamp(m.x2 ?? (Number(m.x ?? m.x1 ?? 0) + 60)),
      y2: clamp(m.y2 ?? (Number(m.y ?? m.y1 ?? 0))),
      beat,
      color,
    }];
  }
  if (sh === "arrow") {
    const x = clamp(m.x ?? m.x1 ?? 0);
    const y = clamp(m.y ?? m.y1 ?? 0);
    const x2 = clamp(m.x2 ?? (x + 60));
    const y2 = clamp(m.y2 ?? y);
    const ang = Math.atan2(y2 - y, x2 - x);
    const headLen = 10;
    const spread = Math.PI / 6;
    const ax1 = Math.round(clamp(x2 - headLen * Math.cos(ang - spread)));
    const ay1 = Math.round(clamp(y2 - headLen * Math.sin(ang - spread)));
    const ax2 = Math.round(clamp(x2 - headLen * Math.cos(ang + spread)));
    const ay2 = Math.round(clamp(y2 - headLen * Math.sin(ang + spread)));
    return [
      { shape: "line", x, y, x2, y2, beat, color },
      { shape: "polygon", points: [[Math.round(x2), Math.round(y2)], [ax1, ay1], [ax2, ay2]], beat, color },
    ];
  }
  if (sh === "polyline" || sh === "path") {
    const pts = sh === "polyline" ? parsePoints(m.points) : parsePoints(m.d || m.points);
    if (pts.length >= 2) {
      const segs = [];
      const limit = Math.min(pts.length - 1, 10);
      for (let i = 0; i < limit; i++) {
        segs.push({ shape: "line", x: pts[i][0], y: pts[i][1], x2: pts[i + 1][0], y2: pts[i + 1][1], beat, color });
      }
      return segs;
    }
    return [];
  }
  if (sh === "polygon") {
    const pts = parsePoints(m.points).slice(0, 24);
    if (pts.length === 0) pts.push([10, 10], [60, 10], [35, 50]);
    while (pts.length < 3) pts.push([clamp(pts[0]?.[0] ?? 10), clamp(pts[0]?.[1] ?? 10)]);
    return [{ shape: "polygon", points: pts, beat, color }];
  }
  const text = String(m.text ?? "Note").trim().slice(0, 90) || "Note";
  return [{
    shape: "label",
    x: clamp(m.x ?? 20),
    y: clamp(m.y ?? 30),
    text,
    beat,
    color,
  }];
}

function normalizeCue(c, idx, maxBeat) {
  const b = Math.max(0, Math.min(maxBeat, Math.round(Number(c.b) || 0)));
  const at = typeof c.at === "number" && c.at >= 0 && c.at <= 1 ? c.at : 0.14;
  let type = c.type;
  if (!Array.isArray(type) || type.length !== 3 || typeof type[0] !== "string" || typeof type[1] !== "string" || typeof type[2] !== "number") {
    const label = String(c.text || c.label || `Key point ${idx + 1}`).trim() || `Key point ${idx + 1}`;
    type = [label, label, 1400];
  } else {
    type = [
      String(type[0]).trim() || "Note",
      String(type[1]).trim() || String(type[0]).trim() || "Note",
      Math.max(100, Math.min(8000, Math.round(type[2]))),
    ];
  }
  const out = { b, at, type };
  if (c.color && CUE_COLORS.has(c.color)) out.color = c.color;
  return out;
}

function normalizeStep(st) {
  const maxBeat = Math.max(0, (st.beats?.length || 1) - 1);
  const out = { ...st };
  if (out.kind !== "chalkboard" && out.kind !== "interactive-lab") {
    out.kind = "chalkboard";
  }
  if (out.textbookBox) {
    const tb = out.textbookBox;
    const concept = String(tb.concept || tb.text || st.sectionTitle || st.pill || "Concept").trim();
    out.textbookBox = {
      ref: String(tb.ref || "NCERT Class 6").trim(),
      concept,
      ...(tb.example ? { example: String(tb.example).trim() } : {}),
    };
  }
  if (out.visual) {
    const v = { ...out.visual };
    const rawKind = v.kind || v.type;
    v.kind = rawKind === "chalk-diagram" ? "board-scene" : rawKind;
    delete v.type;
    if (v.kind === "board-scene") {
      const rawMarks = v.marks || v.shapes || [];
      v.marks = rawMarks.slice(0, 150).flatMap((m) => normalizeMark(m, maxBeat));
      if (v.marks.length === 0) {
        v.kind = "concept-map";
        delete v.marks;
        v.items = Array.isArray(v.items) && v.items.length > 0 ? v.items : [out.sectionTitle || out.pill || v.title || "Key Concept"];
      }
      delete v.shapes;
    }
    if (Array.isArray(v.items)) {
      v.items = v.items.map((it) => {
        if (typeof it === "string") return it;
        if (it && typeof it === "object") {
          const vals = Object.values(it).filter((x) => typeof x === "string" && x.trim()).map((x) => x.trim());
          return vals.slice(0, 2).join(" — ") || JSON.stringify(it);
        }
        return String(it ?? "");
      });
    }
    if (v.kind === "compare-table" && Array.isArray(v.pairs)) {
      v.pairs = v.pairs.map((p) => {
        if (Array.isArray(p)) return [String(p[0] ?? ""), String(p[1] ?? "")];
        if (p && typeof p === "object") {
          const vals = Object.values(p).map((x) => String(x ?? ""));
          return [vals[0] ?? "", vals[1] ?? ""];
        }
        return [String(p ?? ""), ""];
      });
    }
    if (Array.isArray(v.marks) && v.marks.length === 0) delete v.marks;
    out.visual = v;
  }
  out.cues = (out.cues || []).map((c, i) => normalizeCue(c, i, maxBeat));
  return out;
}

const files = readdirSync(M3_DIR).filter((f) => f.startsWith(process.env.M3_PREFIX || "cbse-6-") && f.endsWith(".json")).sort();
let passed = 0;
let updated = 0;
let failed = 0;

for (const f of files) {
  const p = join(M3_DIR, f);
  const raw = readFileSync(p, "utf8");
  const doc = JSON.parse(raw);
  const check0 = Model3Lesson.safeParse(doc);
  if (check0.success) {
    passed++;
    continue;
  }
  doc.levels["1"] = (doc.levels["1"] || []).map(normalizeStep);
  doc.levels["2"] = (doc.levels["2"] || []).map(normalizeStep);
  const check1 = Model3Lesson.safeParse(doc);
  if (check1.success) {
    writeFileSync(p, JSON.stringify(doc, null, 1) + "\n", "utf8");
    passed++;
    updated++;
  } else {
    failed++;
    console.error("ZOD FAIL:", f, check1.error.issues.slice(0, 3));
  }
}

console.log(`Strict Model3Lesson Zod check: ${passed}/${files.length} passed (${updated} normalized, ${failed} failed).`);
if (failed > 0) process.exit(1);
