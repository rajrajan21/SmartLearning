#!/usr/bin/env node
/**
 * Audits, cleans, and validates EVERY stored question paper (.json.gz) in PAPERS_DIR:
 * - Strips non-question general instructions, watermarks, URLs, and garbled OCR fragments.
 * - Splits inline "SECTION - A" markers glued to the end of instruction lines so real questions stay intact.
 * - Deduplicates identical questions and renumbers cleanly per section.
 * - Quarantines any paper with < 3 meaningful validated questions (moves to _quarantine/) so zero junk papers appear on the site.
 * - Rebuilds index.json atomically with exact updated question/MCQ counts.
 *
 * Usage:
 *   PAPERS_DIR=/srv/studysmart/papers node tools/papers/audit-and-clean-papers.mjs [--dry-run]
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { gunzipSync, gzipSync } from "node:zlib";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { isGarbledOcr, isInstructionOrJunk, scrubQuestionText } from "./lib/parse.mjs";

const HERE = resolve(fileURLToPath(new URL(".", import.meta.url)));
const ROOT = resolve(HERE, "../..");
const PAPERS_DIR = process.env.PAPERS_DIR || join(ROOT, "content", "papers");
const DRY_RUN = process.argv.includes("--dry-run");
const MIN_VALID_QUESTIONS = 4;

/** Detects true subject when an "English Medium" Maths/Science/SST paper was mislabeled as "English". */
function detectTrueSubject(paper, sections) {
  const subj = String(paper.subject || "").toLowerCase();
  if (subj !== "english") return null;
  const body = sections.flatMap((s) => s.questions.map((q) => q.text)).join(" ").toLowerCase();
  if (!body) return null;
  const mathHits = (body.match(/\b(bijective|euclid|polynomial|quadratic|trigonometry|hypotenuse|theorem|perimeter|algebra|equation|fraction|denominator|numerator|factorise|factorize|lcm|hcf|radius|diameter|parallelogram|isosceles|equilateral|rational\s+number|integer|decimal|tangent|chord|secant|probability|median|mode|arithmetic\s+progression|matrix|matrices|derivative|integral|find\s+the\s+value\s+of|solve\s+for)\b/g) || []).length;
  const sciHits = (body.match(/\b(electricity|circuit|magnet|photosynthesis|molecule|chlorophyll|reversible|irreversible|thermometer|conductor|insulator|evaporation|condensation|newton|joule|volt|battery|respiration|digestion|habitat|herbivore|carnivore|atom|electron|proton|nucleus|refraction|reflection|concave|convex|enzyme|mitochondria|ecosystem|acid|alkali|valency)\b/g) || []).length;
  const sstHits = (body.match(/\b(conventional\s+symbols|delta|harappan|constitution|democracy|panchayat|latitude|longitude|plateau|continent|dynasty|maurya|mughal|parliament|governor|monsoon|glacier|volcano|earthquake|peninsula|archipelago|colonial|independence|fundamental\s+rights|judiciary|legislature|executive|municipality|civilisation|civilization|aryans?|buddhist|vedic|mahajanapadas?|ashoka|chola|pandya|pallava|indus|mesopotamia|empire|emperor|kingdom)\b/g) || []).length;
  const best = Math.max(mathHits, sciHits, sstHits);
  if (best < 4) return null;
  if (mathHits === best) return "Mathematics";
  if (sciHits === best) return "Science";
  return "Social Science";
}

/** Splits inline "a) ... b) ... c) ... d) ..." options out of a question stem into structured MCQ choices. */
function extractInlineOptions(q) {
  if (Array.isArray(q.options) && q.options.length >= 2) return q;
  const m = q.text.match(/^(.*?)\s+(?:a\)|\(a\)|A\)|\(A\))\s+(.+?)\s+(?:b\)|\(b\)|B\)|\(B\))\s+(.+?)(?:\s+(?:c\)|\(c\)|C\)|\(C\))\s+(.+?))?(?:\s+(?:d\)|\(d\)|D\)|\(D\))\s+(.+))?$/);
  if (!m) return q;
  const stem = m[1].trim();
  const opts = [m[2], m[3], m[4], m[5]].filter(Boolean).map((o) => scrubQuestionText(o)).filter((o) => o && !isGarbledOcr(o));
  if (stem.length >= 8 && opts.length >= 2) {
    return { ...q, text: stem, type: "mcq", options: opts };
  }
  return q;
}

function cleanSectionQuestions(sec) {
  const kept = [];
  const movedInstructions = [];
  const seen = new Set();
  let dropped = 0;

  for (const q of sec.questions || []) {
    let text = scrubQuestionText(q.text || "");
    // If an instruction got glued right before "SECTION - A ...", split off the instruction prefix
    const gluedSec = text.match(/^(.*?(?:steps|necessary|compulsory|questions|choice)\.?)\s+(SECTION\s*[-–:]?\s*[A-E]\b.*)$/i);
    if (gluedSec) {
      movedInstructions.push(gluedSec[1].trim());
      text = gluedSec[2].trim();
    }
    // Strip leading "SECTION – A 20 × 1 = 20 Choose the correct answer... 1." banner glued onto Q1
    const leadSec = text.match(/^(SECTION\s*[-–:]?\s*[A-E]\b.*?\b(?:answer|letter|option|following|questions|marks?)[^.?!]{0,40}[.:]?)\s+\d{1,2}\s*[.)]\s+(.+)$/i);
    if (leadSec) {
      movedInstructions.push(leadSec[1].trim());
      text = leadSec[2].trim();
    }
    if (isInstructionOrJunk(text)) {
      if (text.length >= 15 && text.length <= 260 && !/padasalai|kalvikavi|educationobserver|http|www\./i.test(text)) {
        movedInstructions.push(text);
      }
      dropped++;
      continue;
    }
    const dedupKey = text.toLowerCase().replace(/\s+/g, " ").slice(0, 140);
    if (seen.has(dedupKey)) {
      dropped++;
      continue;
    }
    seen.add(dedupKey);
    const cleaned = extractInlineOptions({ ...q, text });
    if (Array.isArray(cleaned.options)) {
      cleaned.options = cleaned.options.map((o) => scrubQuestionText(o)).filter((o) => o && !isGarbledOcr(o));
      if (cleaned.options.length < 2) {
        delete cleaned.options;
        if (cleaned.type === "mcq") cleaned.type = "short";
      }
    }
    kept.push(cleaned);
  }

  // Renumber cleanly 1..N inside this section
  kept.forEach((q, idx) => { q.n = String(idx + 1); });

  const nextSec = { ...sec, questions: kept };
  const cleanInst = sec.instructions && !isGarbledOcr(sec.instructions) ? [scrubQuestionText(sec.instructions)] : [];
  if (movedInstructions.length) {
    nextSec.instructions = [...cleanInst, ...movedInstructions].join(" ").replace(/\s+/g, " ").slice(0, 1200);
  } else if (cleanInst.length) {
    nextSec.instructions = cleanInst[0];
  } else {
    delete nextSec.instructions;
  }
  return { section: nextSec, dropped };
}

function main() {
  if (!existsSync(PAPERS_DIR)) {
    console.error(`[audit-papers] Directory not found: ${PAPERS_DIR}`);
    process.exit(1);
  }
  const indexPath = join(PAPERS_DIR, "index.json");
  const oldIndex = existsSync(indexPath) ? JSON.parse(readFileSync(indexPath, "utf8")) : { v: 1, papers: [] };
  const oldById = new Map((oldIndex.papers || []).map((e) => [e.id, e]));

  const files = readdirSync(PAPERS_DIR).filter((f) => f.endsWith(".json.gz")).sort();
  const quarantineDir = join(PAPERS_DIR, "_quarantine");

  let totalPapers = files.length;
  let keptPapers = 0;
  let quarantinedPapers = 0;
  let modifiedPapers = 0;
  let totalDroppedQs = 0;
  let totalKeptQs = 0;
  const newIndexEntries = [];

  for (const file of files) {
    const fullPath = join(PAPERS_DIR, file);
    let paper;
    try {
      paper = JSON.parse(gunzipSync(readFileSync(fullPath)).toString("utf8"));
    } catch {
      quarantinedPapers++;
      continue;
    }

    let paperDropped = 0;
    const newSections = [];
    for (const sec of paper.sections || []) {
      const { section, dropped } = cleanSectionQuestions(sec);
      paperDropped += dropped;
      if (section.questions.length > 0) newSections.push(section);
    }

    const origQCount = (paper.sections || []).reduce((acc, s) => acc + (s.questions || []).length, 0);
    const qCount = newSections.reduce((acc, s) => acc + s.questions.length, 0);
    const mcqCount = newSections.reduce((acc, s) => acc + s.questions.filter((q) => q.type === "mcq").length, 0);
    totalDroppedQs += paperDropped;

    // Quarantine if < MIN_VALID_QUESTIONS, OR if >20% of the paper's questions were garbled OCR/junk (whole scan is bad), OR Padasalai watermarked scan with any OCR corruption
    const isPadasalai = /padasalai/i.test(paper.source?.site || "");
    const highCorruption = origQCount >= 4 && paperDropped / origQCount > (isPadasalai ? 0.12 : 0.25);
    if (qCount < MIN_VALID_QUESTIONS || highCorruption) {
      quarantinedPapers++;
      if (!DRY_RUN) {
        mkdirSync(quarantineDir, { recursive: true });
        renameSync(fullPath, join(quarantineDir, file));
      }
      continue;
    }

    // Reclassify "English Medium" Maths/Science/Social Science papers to their true subject
    const trueSubj = detectTrueSubject(paper, newSections);
    let subjectChanged = false;
    if (trueSubj && trueSubj !== paper.subject) {
      paper.subject = trueSubj;
      if (/\bEnglish\b/i.test(paper.title)) {
        paper.title = paper.title.replace(/\bEnglish\b/i, trueSubj);
      }
      subjectChanged = true;
    }

    keptPapers++;
    totalKeptQs += qCount;
    const inlineFixed = JSON.stringify(paper.sections) !== JSON.stringify(newSections);
    if (paperDropped > 0 || subjectChanged || inlineFixed) {
      modifiedPapers++;
      paper.sections = newSections;
      if (!DRY_RUN) {
        writeFileSync(fullPath, gzipSync(Buffer.from(JSON.stringify(paper))));
      }
    }

    const prev = oldById.get(paper.id);
    newIndexEntries.push({
      id: paper.id,
      title: paper.title,
      board: paper.board,
      cls: paper.cls,
      subject: paper.subject,
      ...(paper.year ? { year: paper.year } : {}),
      kind: paper.kind,
      ...(paper.lang || prev?.lang ? { lang: paper.lang || prev?.lang } : {}),
      questions: qCount,
      mcq: mcqCount,
      ...(paper.maxMarks ? { maxMarks: paper.maxMarks } : {}),
      chapters: prev?.chapters || [],
      source: { site: paper.source?.site || prev?.source?.site || "", url: paper.source?.url || prev?.source?.url || "" },
      added: prev?.added || new Date().toISOString().slice(0, 10),
    });
  }

  if (!DRY_RUN) {
    const tmp = `${indexPath}.tmp-${process.pid}`;
    writeFileSync(tmp, JSON.stringify({ v: 1, updated: new Date().toISOString(), papers: newIndexEntries }, null, 1) + "\n", "utf8");
    renameSync(tmp, indexPath);
  }

  console.log(JSON.stringify({
    dryRun: DRY_RUN,
    papersDir: PAPERS_DIR,
    totalPapers,
    keptPapers,
    quarantinedPapers,
    modifiedPapers,
    totalDroppedJunkQuestions: totalDroppedQs,
    totalValidatedQuestions: totalKeptQs,
  }, null, 2));
}

main();
