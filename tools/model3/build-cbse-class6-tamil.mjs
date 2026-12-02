#!/usr/bin/env node
/**
 * Master Builder — 100% CBSE Class 6 Tamil (Iyal 1–8, Model 2.0 / 3.0)
 * Deep bilingual sub-chapter lessons with built-in ChalkVisual / beat / cue validator.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { TAM_IYAL1 } from "./chapters/c6-tam-iyal1.mjs";
import { TAM_IYAL2 } from "./chapters/c6-tam-iyal2.mjs";
import { TAM_IYAL3 } from "./chapters/c6-tam-iyal3.mjs";
import { TAM_IYAL4 } from "./chapters/c6-tam-iyal4.mjs";
import { TAM_IYAL5 } from "./chapters/c6-tam-iyal5.mjs";
import { TAM_IYAL6 } from "./chapters/c6-tam-iyal6.mjs";
import { TAM_IYAL7 } from "./chapters/c6-tam-iyal7.mjs";
import { TAM_IYAL8 } from "./chapters/c6-tam-iyal8.mjs";

const ROOT = resolve(fileURLToPath(new URL("../..", import.meta.url)));
const M3_DIR = join(ROOT, "content", "model3");
mkdirSync(M3_DIR, { recursive: true });

const VALID_MARK_COLORS = new Set(["green", "yellow", "cyan", "pink", "white"]);
const RAW_CHAPTERS = [
  TAM_IYAL1,
  TAM_IYAL2,
  TAM_IYAL3,
  TAM_IYAL4,
  TAM_IYAL5,
  TAM_IYAL6,
  TAM_IYAL7,
  TAM_IYAL8,
];

function normalizeVisual(v, fallbackTitle) {
  if (!v) return v;
  const rawKind = v.kind || v.type;
  const kind = rawKind === "chalk-diagram" ? "board-scene" : rawKind;
  if (kind === "board-scene") {
    return {
      kind: "board-scene",
      title: v.title || fallbackTitle || "",
      marks: v.marks || v.shapes || [],
    };
  }
  const out = { ...v, kind };
  delete out.type;
  return out;
}

function normalizeChapter(ch) {
  const l1 = Array.isArray(ch.levels?.["1"]) ? ch.levels["1"] : (ch.levels?.level1?.steps || []);
  const l2 = Array.isArray(ch.levels?.["2"]) ? ch.levels["2"] : (ch.levels?.level2?.steps || []);
  const normStep = (st) => ({ ...st, visual: normalizeVisual(st.visual, st.sectionTitle || st.pill) });
  return {
    ...ch,
    levels: {
      "1": l1.map(normStep),
      "2": l2.map(normStep),
    },
  };
}

const ALL_CHAPTERS = RAW_CHAPTERS.map(normalizeChapter);

let errors = 0;
function check(cond, msg) {
  if (!cond) {
    console.error("VALIDATION ERROR:", msg);
    errors++;
  }
}

for (const ch of ALL_CHAPTERS) {
  for (const lv of ["1", "2"]) {
    const steps = ch.levels[lv] || [];
    check(steps.length >= 4, `${ch.chapter} L${lv} has too few steps (${steps.length})`);
    steps.forEach((st, idx) => {
      check(st.pill.startsWith(`${idx + 1}.`), `${ch.chapter} L${lv} pill numbering mismatch: "${st.pill}" (expected "${idx + 1}.")`);
      const maxBeat = Math.max(0, (st.beats?.length || 1) - 1);
      (st.cues || []).forEach((c) => {
        check(c.b >= 0 && c.b <= maxBeat, `${ch.chapter} ${st.id} cue beat ${c.b} out of range 0..${maxBeat}`);
      });
      if (st.visual?.kind === "board-scene") {
        (st.visual.marks || []).forEach((m, mi) => {
          check(VALID_MARK_COLORS.has(m.color), `${ch.chapter} ${st.id} mark[${mi}] invalid color "${m.color}"`);
          check(m.beat >= 0 && m.beat <= maxBeat, `${ch.chapter} ${st.id} mark[${mi}] beat ${m.beat} out of range 0..${maxBeat}`);
          if (m.shape === "polygon") {
            check(Array.isArray(m.points) && Array.isArray(m.points[0]), `${ch.chapter} ${st.id} mark[${mi}] polygon.points must be [[x,y],...]`);
          }
        });
      }
      if (st.visual?.kind === "flow-diagram") {
        check((st.visual.items?.length || 0) <= 3, `${ch.chapter} ${st.id} flow-diagram has > 3 items`);
      }
      if (st.visual?.kind === "compare-table") {
        check((st.visual.pairs?.length || 0) <= 3, `${ch.chapter} ${st.id} compare-table has > 3 pairs`);
      }
    });
  }
}

if (errors > 0) {
  console.error(`Aborted: ${errors} validation error(s) found.`);
  process.exit(1);
}

let grandSteps = 0;
let grandBeats = 0;
for (const ch of ALL_CHAPTERS) {
  const doc = {
    id: ch.id,
    model: "3.0",
    board: "cbse",
    classLevel: 6,
    subject: "tamil",
    chapter: ch.chapter,
    title: ch.title,
    textbookRef: ch.textbookRef,
    levels: ch.levels,
  };
  const allSteps = [...ch.levels["1"], ...ch.levels["2"]];
  const totalBeats = allSteps.reduce((acc, st) => acc + (st.beats?.length || 0), 0);
  grandSteps += allSteps.length;
  grandBeats += totalBeats;
  const estMin = ((totalBeats * 14.5 + allSteps.length * 2.2) / 60).toFixed(1);
  console.log(`  ✓ ${ch.chapter}: ${allSteps.length} steps, ${totalBeats} beats (~${estMin} min + 2 labs)`);
  writeFileSync(join(M3_DIR, `${ch.id}.json`), JSON.stringify(doc, null, 1) + "\n", "utf8");
}

console.log(`\nBuilt & validated ${ALL_CHAPTERS.length} CBSE Class 6 Tamil chapters (${grandSteps} steps, ${grandBeats} unique beats, 0 errors).`);
