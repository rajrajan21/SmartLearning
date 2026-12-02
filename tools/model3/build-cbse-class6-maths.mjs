#!/usr/bin/env node
/**
 * Master Builder — 100% NCERT Ganita Prakash CBSE Class 6 Maths (Model 2.0 / 3.0)
 * Imports Parts 1–5 (zero boilerplate padding, exact hand-synced beats/marks/cues, built-in validator).
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { CH1_DEEP } from "./chapters/c6-deep-ch1.mjs";
import { CH2_DEEP } from "./chapters/c6-deep-ch2.mjs";
import { CH3_DEEP } from "./chapters/c6-deep-ch3.mjs";
import { CH4_DEEP } from "./chapters/c6-deep-ch4.mjs";
import { CH5_DEEP } from "./chapters/c6-deep-ch5.mjs";
import { CH6_DEEP } from "./chapters/c6-deep-ch6.mjs";
import { CH7_DEEP } from "./chapters/c6-deep-ch7.mjs";
import { CH8_DEEP } from "./chapters/c6-deep-ch8.mjs";
import { CH9_DEEP } from "./chapters/c6-deep-ch9.mjs";
import { CH10_DEEP } from "./chapters/c6-deep-ch10.mjs";

const ROOT = resolve(fileURLToPath(new URL("../..", import.meta.url)));
const M3_DIR = join(ROOT, "content", "model3");
mkdirSync(M3_DIR, { recursive: true });

const VALID_MARK_COLORS = new Set(["green", "yellow", "cyan", "pink", "white"]);
const ALL_CHAPTERS = [
  CH1_DEEP,
  CH2_DEEP,
  CH3_DEEP,
  CH4_DEEP,
  CH5_DEEP,
  CH6_DEEP,
  CH7_DEEP,
  CH8_DEEP,
  CH9_DEEP,
  CH10_DEEP,
];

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
    subject: "maths",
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

console.log(`\nBuilt & validated all ${ALL_CHAPTERS.length} NCERT CBSE Class 6 Maths chapters (${grandSteps} steps, ${grandBeats} unique beats, 0 errors).`);
