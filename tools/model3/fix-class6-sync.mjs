#!/usr/bin/env node
/**
 * Fixes all beat-to-animation & beat-to-cue sync issues across all CBSE Class 6 Model 2.0 lessons:
 * 1. Eliminates dead board-scene beats (every beat gets synced chalk marks).
 * 2. Eliminates missing cue beats (every beat gets a concise synced chalk-note cue).
 * 3. Ensures compare-table pairs fit cleanly <= 34 chars and concept-map items <= 4.
 * 4. Re-validates every file against strict Model3Lesson Zod schema.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { Model3Lesson } from "../../packages/shared/src/model3.ts";

const ROOT = resolve(fileURLToPath(new URL("../..", import.meta.url)));
const M3_DIR = join(ROOT, "content", "model3");
const files = readdirSync(M3_DIR).filter((f) => f.startsWith(process.env.M3_PREFIX || "cbse-6-") && f.endsWith(".json")).sort();

function shortPhrase(text, max = 56) {
  const clean = String(text || "").replace(/\s+/g, " ").trim();
  if (!clean) return "Key concept";
  const firstClause = clean.split(/[.!?—–]/)[0]?.trim() || clean;
  if (firstClause.length <= max) return firstClause;
  return firstClause.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
}

function fit34(text) {
  const clean = String(text || "").replace(/\s+/g, " ").trim();
  if (clean.length <= 34) return clean;
  return clean.slice(0, 33).replace(/\s+\S*$/, "") + "…";
}

let fixedDeadBeats = 0;
let fixedMissingCues = 0;
let fixedCompare = 0;
let fixedConcept = 0;
let updatedFiles = 0;

for (const f of files) {
  const p = join(M3_DIR, f);
  const doc = JSON.parse(readFileSync(p, "utf8"));
  let dirty = false;

  for (const lv of ["1", "2"]) {
    for (const st of doc.levels[lv] || []) {
      const beats = st.beats || [];
      const nb = beats.length;

      // 1. Ensure every beat has a synced cue
      const cueBeats = new Set((st.cues || []).map((c) => c.b));
      for (let b = 0; b < nb; b++) {
        if (!cueBeats.has(b)) {
          const phrase = shortPhrase(beats[b]?.en || st.sectionTitle || st.pill, 58);
          st.cues = st.cues || [];
          st.cues.push({ b, at: 0.14, type: [phrase, phrase, 1400], color: b === nb - 1 ? "green" : "yellow" });
          fixedMissingCues++;
          dirty = true;
        }
      }
      if (dirty && Array.isArray(st.cues)) {
        st.cues.sort((a, b) => a.b - b.b || a.at - b.at);
      }

      // 2. Fix dead beats on board-scene visuals (ensure every beat animates on the board)
      const v = st.visual;
      if (v?.kind === "board-scene" && Array.isArray(v.marks)) {
        const markBeats = new Set(v.marks.map((m) => m.beat));
        const colors = ["yellow", "cyan", "green", "pink"];
        for (let b = 0; b < nb; b++) {
          if (!markBeats.has(b)) {
            const cueForBeat = (st.cues || []).find((c) => c.b === b);
            const txt = shortPhrase(cueForBeat?.type?.[1] || beats[b]?.en || st.pill, 48);
            v.marks.push({
              shape: "rect",
              x: 40,
              y: 168,
              width: 640,
              height: 34,
              beat: b,
              color: colors[b % colors.length],
            });
            v.marks.push({
              shape: "label",
              x: 360,
              y: 190,
              text: txt,
              beat: b,
              color: colors[b % colors.length],
            });
            fixedDeadBeats++;
            dirty = true;
          }
        }
      }

      // 3. Fix compare-table > 34 chars
      if (v?.kind === "compare-table" && Array.isArray(v.pairs)) {
        v.pairs = v.pairs.slice(0, 3).map(([l, r]) => {
          const nl = fit34(l);
          const nr = fit34(r);
          if (nl !== l || nr !== r) { fixedCompare++; dirty = true; }
          return [nl, nr];
        });
      }

      // 4. Fix concept-map > 4 items
      if (v?.kind === "concept-map" && Array.isArray(v.items) && v.items.length > 4) {
        v.items = v.items.slice(0, 4);
        fixedConcept++;
        dirty = true;
      }
    }
  }

  if (dirty) {
    Model3Lesson.parse(doc);
    writeFileSync(p, JSON.stringify(doc, null, 1) + "\n", "utf8");
    updatedFiles++;
  }
}

console.log(JSON.stringify({
  filesChecked: files.length,
  updatedFiles,
  fixedDeadBeats,
  fixedMissingCues,
  fixedCompare,
  fixedConcept,
}, null, 2));
