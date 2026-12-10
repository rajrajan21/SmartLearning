import { drawClass5EnglishFollowup } from "./drawClass5EnglishFollowup.js";
import { drawClass5EvsFollowup } from "./drawClass5EvsFollowup.js";
import { drawClass5MathsFollowup } from "./drawClass5MathsFollowup.js";
import { drawCbse10Pe } from "./drawCbse10Pe.js";
import { drawCbse10English } from "./drawCbse10English.js";
import { drawCbse10Science } from "./drawCbse10Science.js";
import { drawCbse10Maths } from "./drawCbse10Maths.js";
import { drawCbse9English } from "./drawCbse9English.js";
import { drawCbse9Social } from "./drawCbse9Social.js";
import { drawCbse9Science } from "./drawCbse9Science.js";
import { drawCbse9Maths } from "./drawCbse9Maths.js";
import { drawClass8Tamil } from "./drawClass8Tamil.js";
import { drawClass8Hindi } from "./drawClass8Hindi.js";
import { drawClass8English } from "./drawClass8English.js";
import { drawClass8Social } from "./drawClass8Social.js";
import { drawClass8Science } from "./drawClass8Science.js";
import { drawClass8Maths } from "./drawClass8Maths.js";
import { drawClass5Pe } from "./drawClass5Pe.js";
import { drawClass5Tamil } from "./drawClass5Tamil.js";
import { drawClass5Hindi } from "./drawClass5Hindi.js";
import { drawClass5English } from "./drawClass5English.js";
import { drawClass5Evs } from "./drawClass5Evs.js";
import { drawClass5Maths } from "./drawClass5Maths.js";
import { drawFractionGroups, drawPaperFolds } from "./drawFairShareExamples.js";
import { drawEvsNature, evsDrawing } from "./drawEvsNature.js";
import { drawEvsPractical } from "./drawEvsPractical.js";
import { drawEvsCommunity } from "./drawEvsCommunity.js";
import { drawEnglishStory } from "./drawEnglishStories.js";
import { drawClass3Tamil } from "./drawClass3Tamil.js";
import { drawClass7Maths } from "./drawClass7Maths.js";
import { drawClass6Tamil } from "./drawClass6Tamil.js";
import { drawClass6Hindi } from "./drawClass6Hindi.js";
import { drawClass6English } from "./drawClass6English.js";
import { drawClass6Social } from "./drawClass6Social.js";
import { drawClass6Science } from "./drawClass6Science.js";
import { drawClass6Maths } from "./drawClass6Maths.js";
import { drawClass10Tamil } from "./drawClass10Tamil.js";
import { drawClass10English } from "./drawClass10English.js";
import { drawClass10Social } from "./drawClass10Social.js";
import { drawClass10Science } from "./drawClass10Science.js";
import { drawClass10Maths } from "./drawClass10Maths.js";
import { drawClass9Tamil } from "./drawClass9Tamil.js";
import { drawClass9English } from "./drawClass9English.js";
import { drawClass9Social } from "./drawClass9Social.js";
import { drawClass9Science } from "./drawClass9Science.js";
import { drawClass9Maths } from "./drawClass9Maths.js";
import { drawClass7Social } from "./drawClass7Social.js";
import { drawClass7Tamil } from "./drawClass7Tamil.js";
import { drawClass7English } from "./drawClass7English.js";
import { drawClass7Hindi } from "./drawClass7Hindi.js";
import { drawClass7Science } from "./drawClass7Science.js";
import { drawClass4Hindi } from "./drawClass4Hindi.js";
import { drawClass4Tamil } from "./drawClass4Tamil.js";
import { drawClass4English } from "./drawClass4English.js";
import { drawClass4Evs } from "./drawClass4Evs.js";
import { drawClass4Maths } from "./drawClass4Maths.js";
import { drawCapacityAndWeight } from "./drawCapacityAndWeight.js";
import { drawClass3MathsExample } from "./drawClass3MathsExamples.js";
import { drawTimeLesson } from "./drawTimeLesson.js";
import { drawNaniNumberStories } from "./drawNaniNumberStories.js";
import { drawToyPlaceValue } from "./drawToyPlaceValue.js";
import { drawFairPatterns } from "./drawFairPatterns.js";
import { drawFlatShapeExample } from "./drawFlatShapeExample.js";
import { drawEverydaySolids } from "./drawEverydaySolids.js";
import { drawRupeePlaceValue } from "./drawRupeePlaceValue.js";
import { drawGroceryChange } from "./drawGroceryChange.js";
import { drawRegroupedSum } from "./drawRegroupedSum.js";
import { drawThreeDigitIntro } from "./drawThreeDigitIntro.js";
import { drawDoubleCenturyChapter } from "./drawDoubleCenturyChapter.js";
import { drawSkipCounting } from "./drawSkipCounting.js";
import { drawDoubleCentury } from "./drawDoubleCentury.js";
import { drawGroupsOfTen } from "./drawGroupsOfTen.js";
import { drawNumberNames } from "./drawNumberNames.js";
import { drawCowMarks } from "./drawCowMarks.js";
import { drawNameCounts } from "./drawNameCounts.js";
import { drawPartyTallies } from "./drawPartyTallies.js";
import { drawLengthComparison } from "./drawLengthComparison.js";
import { drawJuiceChallenge } from "./drawJuiceChallenge.js";
import { drawMilkComparison } from "./drawMilkComparison.js";
import { drawSharedParatha } from "./drawSharedParatha.js";
import type { ClassroomLesson, ClassroomStep, BoardObject, ClassAction } from "./classroom.js";
import type { TopicLesson } from "./lesson.js";
import type { Question } from "./question.js";
import { picturesFor, expressionIn, SECTION_ICON, SHAPES } from "./illustrate.js";
import { smartVisualFor } from "./smartVisuals.js";

/**
 * Builds a whole-lesson board presentation from a lesson that already exists (story, explanation, narration, worked
 * examples, summary) and its practice questions. Pure and fast: no AI, no network. The board keeps a running page
 * that is wiped when it is full or a new part of the lesson starts.
 */
export interface ComposeInput {
  meta: { board: string; classLevel: number; subject: string; chapter: string; topic: string };
  lesson: Pick<TopicLesson, "title" | "blocks">;
  questions?: Question[];
  /** a hand-made picture page (e.g. a 3D solid or a clock) slotted in after the first narration */
  insert?: Pick<ClassroomLesson, "objects" | "steps">;
}

const LEAD_INS = ["Let us try a question.", "Here is another question for you.", "Now you try this one.", "One more question. Take your time."];
const LEAD_INS_TA = ["ஒரு கேள்வியை முயற்சிப்போம்.", "உங்களுக்கான அடுத்த கேள்வி இதோ.", "இப்போது இதை முயற்சிக்கவும்.", "இன்னொரு கேள்வி. நிதானமாகச் சிந்தியுங்கள்."];
const LEAD_INS_HI = ["आइए एक प्रश्न हल करें।", "आपके लिए अगला प्रश्न यह है।", "अब इसे हल करके देखें।", "एक और प्रश्न। सोच-समझकर उत्तर दें।"];
/** story characters: shown for a moment while they are mentioned, then taken away */
const BRIEF = new Set(["grandfather", "grandmother", "mother", "father", "mom", "dad", "baby", "teacher", "doctor", "farmer"]);
const BOARD_TOP = 112, LINE_H = 44, BOARD_BOTTOM = 470;

/** Splits a paragraph into sentences. */
export function sentences(text: string): string[] {
  return text.replace(/\s+/g, " ").trim().split(/(?<=[.!?।])\s+(?=[A-Z0-9"'(\u0900-\u097F\u0B80-\u0BFF])/).map((x) => x.trim()).filter(Boolean);
}
/** Groups sentences into short spoken chunks (at most two sentences and about 260 characters). */
export function chunks(text: string, maxChars = 260): string[] {
  const out: string[] = []; let cur = "";
  for (const s of sentences(text)) {
    if (cur && (cur.length + s.length + 1 > maxChars || cur.split(/(?<=[.!?])\s/).length >= 2)) { out.push(cur); cur = s; } else cur = cur ? `${cur} ${s}` : s;
  }
  if (cur) out.push(cur);
  return out.flatMap((c) => (c.length <= 440 ? [c] : c.match(/.{1,400}(\s|$)/g)!.map((x) => x.trim())));
}
export function wrap(text: string, max: number): string[] {
  const lines: string[] = []; let cur = "";
  for (const w of text.split(/\s+/)) { if (cur && cur.length + w.length + 1 > max) { lines.push(cur); cur = w; } else cur = cur ? `${cur} ${w}` : w; }
  if (cur) lines.push(cur);
  return lines;
}
/** a short topic line for a step: its first clause, at a word boundary */
const topicOf = (t: string) => { const first = t.replace(/[.!?]+$/, "").split(/\s*(?:,|;| and | then )\s*/)[0]!.trim(); return first.length <= 48 ? first : first.slice(0, 48).replace(/\s+\S*$/, ""); };
const short = (t: string, n: number) => (t.length <= n ? t : t.slice(0, n - 1).trimEnd() + "…");

export function composeClassroom(inp: ComposeInput): ClassroomLesson {
  const objects: BoardObject[] = [];
  const steps: ClassroomStep[] = [];
  let page = 0, row = 0, figures = 0, uid = 0, wide = true, lead = 0;
  const id = (p: string) => `${p}${++uid}`;

  const shown = new Set<string>();
  const newPage = (label: string): ClassAction[] => {
    page++; row = 0; figures = 0;
    void label; shown.clear();
    return [{ do: "clear", at: 0 }];
  };
  const capacity = () => Math.floor((BOARD_BOTTOM - BOARD_TOP) / LINE_H) + 1;

  /** Splits bilingual narration cleanly so English, Tamil, and Hindi spoken steps stay under the speech limit. */
  const splitPair = (narration: string | { en: string; ta?: string; hi?: string }): { en: string; ta?: string; hi?: string }[] => {
    const enRaw = typeof narration === "string" ? narration : narration.en;
    const taRaw = typeof narration === "string" ? undefined : narration.ta?.trim();
    const hiRaw = typeof narration === "string" ? undefined : narration.hi?.trim();
    const enParts = enRaw.length > 440 ? chunks(enRaw) : [enRaw];
    if (!taRaw && !hiRaw) return enParts.map((en) => ({ en }));
    const fitSecond = (raw?: string) => {
      if (!raw) return [] as string[];
      const parts = raw.length > 440 ? chunks(raw) : [raw];
      while (parts.length > enParts.length) {
        let merged = false;
        for (let i = 0; i < parts.length - 1; i++) {
          if (parts[i]!.length + 1 + parts[i + 1]!.length <= 440) {
            parts.splice(i, 2, `${parts[i]} ${parts[i + 1]}`);
            merged = true;
            break;
          }
        }
        if (!merged) break;
      }
      return parts;
    };
    const taParts = fitSecond(taRaw);
    const hiParts = fitSecond(hiRaw);
    const n = Math.max(enParts.length, taParts.length, hiParts.length);
    return Array.from({ length: n }, (_, i) => ({
      en: enParts[Math.min(i, enParts.length - 1)]!,
      ...(taParts[i] ? { ta: taParts[i] } : {}),
      ...(hiParts[i] ? { hi: hiParts[i] } : {}),
    }));
  };

  /** One spoken step: what is said, and the lines/shapes written while she says it. */
  const emit = (section: string, label: string, narration: string | { en: string; ta?: string; hi?: string }, lines: { text: string; color?: string; size?: number }[] = [], extra: (a: ClassAction[]) => void = () => {}, o: { fresh?: boolean; check?: ClassroomStep["check"] } = {}) => {
    const actions: ClassAction[] = [];
    const max = wide ? 46 : 28;
    const wrapped = lines.flatMap((l) => wrap(l.text, max).map((t, i) => ({ ...l, text: t, i })));
    const wantsFresh = o.fresh && (extra as { has?: boolean }).has !== false;
    if (page === 0 || wantsFresh || row + wrapped.length > capacity()) actions.push(...newPage(label));
    wrapped.forEach((l, k) => {
      const oid = id("l");
      objects.push({ kind: "text", id: oid, x: wide ? 60 : 40, y: BOARD_TOP + row * LINE_H, text: l.text, size: l.size ?? 30, color: (l.color as never) ?? "ink", anchor: "start" });
      actions.push({ do: "write", target: oid, at: Math.min(0.85, 0.12 + (0.7 * k) / Math.max(1, wrapped.length)) });
      row++;
    });
    extra(actions);
    const spokenParts = splitPair(narration);
    spokenParts.forEach((part, index) => {
      steps.push({
        id: `s${steps.length + 1}`,
        section,
        narration: part,
        actions: index === 0 ? actions : [],
        ...(o.check && index === spokenParts.length - 1 ? { check: o.check } : {}),
      });
    });
  };


  const isTamilSubject = inp.meta.subject.toLowerCase() === "tamil";
  const isHindiSubject = inp.meta.subject.toLowerCase() === "hindi";
  const isLangSubject = isTamilSubject || isHindiSubject;
  const tamilBoardText = (s: string) => {
    if (!isLangSubject) return s;
    const cleaned = s
      .replace(/\s*\([^)]*[A-Za-z][^)]*\)/g, "")
      .replace(/['"‘’“”]?[A-Za-z][A-Za-z0-9'’._-]*['"‘’“”]?/g, "")
      .replace(/\s{2,}/g, " ")
      .replace(/\s+([,.:;!?•—–-])/g, "$1")
      .trim();
    return cleaned || (isHindiSubject ? "हिन्दी" : "தமிழ்");
  };

  /** Structured pedagogical visuals (tables, equations, maths geometry shapes, animated diagrams & concept cards) — never random cartoon emojis. */
  const scene = (text: string, section: string, extraPics: string[] = [], spoken = text, secondText?: string) => {
    const tp = isLangSubject ? undefined : tablePage(spoken);
    if (tp) { const f = tp as ((a: ClassAction[]) => void) & { has?: boolean }; f.has = true; return f; }
    const isMaths = inp.meta.subject.toLowerCase() === "maths";
    // Only allow actual SVG geometric shapes in Maths; never slap random cartoon emojis (e.g. a house for "home") onto lesson boards.
    const pics = isMaths ? picturesFor(text, 2).filter((p) => SHAPES.has(p.word) && !shown.has(p.word)) : [];
    const expr = isLangSubject ? null : expressionIn(text);
    const fn = ((a: ClassAction[]) => {
    const items: { emoji: string; word: string; count: number; at: string }[] = pics.length ? [...pics] : [];
    const hasSimplePic = items.length > 0 || extraPics.length > 0 || Boolean(expr);
    // Rich animated diagrams (percentage bars, layers, comparisons, flow, concept-card)
    if (extraPics.length === 0 && !expr) {
      const boardText = isLangSubject && secondText?.trim() ? tamilBoardText(secondText.trim()) : text;
      const smart = smartVisualFor(boardText, section, hasSimplePic, id, isTamilSubject ? "ta" : isHindiSubject ? "hi" : "en");
      if (smart) {
        for (const o of smart.objects) objects.push(o);
        for (const act of smart.actions) a.push(act);
        return;
      }
    }
    if (!items.length && extraPics.length === 0 && !expr) {
      return;
    }
    for (const e of extraPics) items.push({ emoji: e, word: "", count: 1, at: "" });
    for (const p of pics) shown.add(p.word);
    const n = Math.min(3, items.length), cellW = 800 / Math.max(1, n), size = [0, 120, 120, 100][n] ?? 100, cy = expr ? 215 : 255;
    items.slice(0, n).forEach((it, i) => {
      const cx = 50 + cellW * (i + 0.5); const phrase = it.at && spoken.includes(it.at) ? it.at : undefined;
      const when: Pick<ClassAction, "on" | "at"> = phrase ? { on: phrase } : { at: 0.1 + (0.5 * i) / n };
      const ids: string[] = [];
      if (it.count > 1) {
        const per = Math.min(5, it.count), rows = Math.ceil(it.count / per), sz = Math.min(64, (cellW - 20) / per);
        for (let k = 0; k < it.count; k++) {
          const o = id("p"); ids.push(o);
          objects.push({ kind: "text", id: o, x: cx + ((k % per) - (per - 1) / 2) * sz * 1.05, y: cy - ((rows - 1) / 2) * sz + Math.floor(k / per) * sz * 1.05 + sz * 0.3, text: it.emoji, size: sz, anchor: "middle" } as BoardObject);
        }
      } else if (SHAPES.has(it.word)) {
        const o = id("p"); const y = cy;
        const shape = it.word === "circle" ? { kind: "circle", cx, cy: y, r: 62 } : it.word === "square" ? { kind: "rect", x: cx - 62, y: y - 62, w: 124, h: 124 } : it.word === "rectangle" ? { kind: "rect", x: cx - 90, y: y - 55, w: 180, h: 110 } : it.word === "triangle" ? { kind: "poly", points: [[cx, y - 68], [cx + 72, y + 56], [cx - 72, y + 56]] } : { kind: "poly", points: [[cx, y - 72], [cx + 62, y], [cx, y + 72], [cx - 62, y]] };
        objects.push({ ...shape, id: o, stroke: "ink", fill: "#DDEBFF", width: 6 } as unknown as BoardObject);
        a.push({ do: "draw", target: o, ...(when.on ? { on: when.on } : { at: when.at }), ms: 800 } as ClassAction);
        if (!isTamilSubject) {
          const l = id("c"); objects.push({ kind: "text", id: l, x: cx, y: y + 100, text: it.word, size: 26, color: "soft", anchor: "middle" } as BoardObject); a.push({ do: "write", target: l, ...(when.on ? { on: when.on } : { at: when.at }), ms: 300 } as ClassAction);
        }
        return;
      } else { const o = id("p"); ids.push(o); objects.push({ kind: "text", id: o, x: cx, y: cy + size * 0.35, text: it.emoji === "A B C" && isTamilSubject ? "அ ஆ இ" : it.emoji, size: it.emoji === "A B C" ? 68 : size, anchor: "middle" } as BoardObject); }
      ids.forEach((o, k) => a.push({ do: "write", target: o, ...(when.on ? { on: when.on } : { at: (when.at ?? 0.1) + k * 0.02 }), ms: 350 } as ClassAction));
      let lab = ""; if (it.word && !isTamilSubject) { const l = id("c"); lab = l; objects.push({ kind: "text", id: l, x: cx, y: cy + size * 0.35 + (it.count > 1 ? 70 : 52), text: it.word, size: 26, color: "soft", anchor: "middle" } as BoardObject); a.push({ do: "write", target: l, ...(when.on ? { on: when.on } : { at: when.at }), ms: 300 } as ClassAction); }
      if (BRIEF.has(it.word)) { for (const o of ids) a.push({ do: "hide", target: o, at: 0.62 } as ClassAction); if (lab) a.push({ do: "hide", target: lab, at: 0.62 } as ClassAction); }
      else if (n === 1 && it.count === 1) a.push({ do: "pulse", target: ids[0]!, at: 0.7 });
    });
    if (expr) { const e = id("x"); objects.push({ kind: "text", id: e, x: 450, y: 420, text: expr, size: 64, color: "accent", anchor: "middle" }); a.push({ do: "write", target: e, at: 0.5, ms: 900 }); }
    }) as ((a: ClassAction[]) => void) & { has?: boolean };
    fn.has = true;
    return fn;
  };


  /** "Table of 5: 5, 10, 15 ..." becomes one full page of the table, each line appearing as its number is spoken */
  const tablePage = (text: string): ((a: ClassAction[]) => void) | undefined => {
    const m = text.match(/table of (\d{1,2})\b/i); if (!m) return undefined;
    const n = Number(m[1]); const seq = [...text.matchAll(/\b\d+\b/g)].map((x) => Number(x[0]));
    const tableIdx = [...text.slice(0, (m.index ?? 0) + m[0].length).matchAll(/\b\d+\b/g)].length - 1;
    return (a) => {
      const t = id("tt"); objects.push({ kind: "text", id: t, x: 450, y: 62, text: `Table of ${n}`, size: 46, color: "accent", anchor: "middle" } as BoardObject); a.push({ do: "write", target: t, at: 0.02, ms: 500 });
      let seen = 0;
      for (let j = 1; j <= 10; j++) {
        const o = id("tr"), col = j <= 5 ? 0 : 1, row = (j - 1) % 5;
        objects.push({ kind: "text", id: o, x: 250 + col * 400, y: 150 + row * 66, text: `${j} × ${n} = ${j * n}`, size: 42, color: j % 2 ? "ink" : "good", anchor: "middle" } as BoardObject);
        const p = j * n;
        const at = seq.findIndex((x, i) => i > tableIdx && x === p);
        if (at > 0) a.push({ do: "write", target: o, on: String(p), nth: seq.slice(0, at + 1).filter((x) => x === p).length, ms: 450 } as ClassAction);
        else a.push({ do: "write", target: o, at: Math.min(0.9, 0.2 + (0.6 * seen++) / 10), ms: 450 } as ClassAction);
      }
    };
  };

  const title = inp.lesson.title.en;
  const titleTa = inp.lesson.title.ta?.trim();
  const titleHi = inp.lesson.title.hi?.trim();
  const hasTaContent = Boolean(titleTa || inp.questions?.some((q) => Boolean(q.stem.ta?.trim())));
  const hasHiContent = Boolean(titleHi || inp.questions?.some((q) => Boolean(q.stem.hi?.trim())));
  const boardTitle = isTamilSubject && titleTa ? tamilBoardText(titleTa) : isHindiSubject && titleHi ? tamilBoardText(titleHi) : title;
  emit("Start", "Today's lesson", {
    en: `Hello! Today's lesson is ${title}. Let us begin.`,
    ...(titleTa ? { ta: `வணக்கம்! இன்றைய பாடம் ${titleTa}. தொடங்கலாம்.` } : {}),
    ...(titleHi ? { hi: `नमस्ते! आज का पाठ ${titleHi} है। आइए शुरू करें।` } : {}),
  }, [], (a) => {
    const t = id("t"); objects.push({ kind: "text", id: t, x: 450, y: 270, text: short(boardTitle, 34), size: isLangSubject ? 44 : 56, color: "accent", anchor: "middle" }); a.push({ do: "write", target: t, at: 0.25, ms: 1200 });
  });

  let inserted = false;
  const insertPicture = () => {
    if (inserted || !inp.insert) return; inserted = true;
    const P = (x: string) => `v${x}`.slice(0, 24);
    for (const o of inp.insert.objects) objects.push({ ...o, id: P(o.id) } as BoardObject);
    inp.insert.steps.forEach((st, i) => {
      const actions = st.actions.map((a) => ({ ...a, ...(a.target ? { target: P(a.target) } : {}) }));
      if (i === 0) actions.unshift({ do: "clear", at: 0 });
      steps.push({ ...st, id: `v-${st.id}`.slice(0, 31), section: "Picture it", actions });
    });
    page++; row = 99; // the next part starts on a clean board
  };

  let qn = 0;
  const byKey = new Map((inp.questions ?? []).map((q) => [q.key, q]));
  const hasTa = hasTaContent || inp.lesson.blocks.some((b) =>
    (b.type === "teacher_narration" && b.sentences.some((s) => Boolean(s.spoken?.ta || s.text.ta)))
    || ((b.type === "story" || b.type === "explanation") && Boolean(b.text.ta))
  );
  const hasHi = hasHiContent || inp.lesson.blocks.some((b) =>
    (b.type === "teacher_narration" && b.sentences.some((s) => Boolean(s.spoken?.hi || s.text.hi)))
    || ((b.type === "story" || b.type === "explanation") && Boolean(b.text.hi))
  );
  /** Groups bilingual paragraphs into short paired spoken beats under 440 chars per language. */
  const bilingualChunks = (enText: string, taText?: string, hiText?: string): { en: string; ta?: string; hi?: string }[] => {
    if (!taText?.trim() && hiText?.trim()) {
      return bilingualChunks(enText, hiText.trim()).map(({ en, ta }) => ({ en, ...(ta ? { hi: ta } : {}) }));
    }
    const ta = taText?.trim();
    if (!ta) return chunks(enText).map((en) => ({ en }));
    const enSents = sentences(enText);
    const taSents = sentences(ta);
    if (enSents.length === taSents.length && enSents.length > 0) {
      const out: { en: string; ta: string }[] = [];
      let curEn = "";
      let curTa = "";
      for (let i = 0; i < enSents.length; i++) {
        const es = enSents[i]!;
        const ts = taSents[i]!;
        const nextEn = curEn ? `${curEn} ${es}` : es;
        const nextTa = curTa ? `${curTa} ${ts}` : ts;
        if (curEn && (nextEn.length > 260 || nextTa.length > 340 || curEn.split(/(?<=[.!?])\s/).length >= 2)) {
          out.push({ en: curEn, ta: curTa });
          curEn = es;
          curTa = ts;
        } else {
          curEn = nextEn;
          curTa = nextTa;
        }
      }
      if (curEn) out.push({ en: curEn, ta: curTa });
      return out.flatMap((pair) => (pair.en.length <= 440 && pair.ta.length <= 440 ? [pair] : splitPair(pair)));
    }
    const enC = chunks(enText);
    const taC = chunks(ta);
    while (enC.length > taC.length) {
      let merged = false;
      for (let i = 0; i < enC.length - 1; i++) {
        if (enC[i]!.length + 1 + enC[i + 1]!.length <= 400) {
          enC.splice(i, 2, `${enC[i]} ${enC[i + 1]}`);
          merged = true;
          break;
        }
      }
      if (!merged) break;
    }
    while (taC.length > enC.length) {
      let merged = false;
      for (let i = 0; i < taC.length - 1; i++) {
        if (taC[i]!.length + 1 + taC[i + 1]!.length <= 400) {
          taC.splice(i, 2, `${taC[i]} ${taC[i + 1]}`);
          merged = true;
          break;
        }
      }
      if (!merged) break;
    }
    return enC.map((en, i) => ({ en, ...(taC[i] ? { ta: taC[i] } : {}) }));
  };

  for (const b of inp.lesson.blocks) {
    if (b.type === "story") {
      bilingualChunks(b.text.en, b.text.ta, b.text.hi).forEach((pair) => emit("Story", `Story: ${b.title.en}`, pair, [], scene(pair.en, "Story", [], pair.en, pair.ta ?? pair.hi), { fresh: true }));
    } else if (b.type === "explanation") {
      bilingualChunks(b.text.en, b.text.ta, b.text.hi).forEach((pair) => emit("Learn", "Let us learn", pair, [], scene(pair.en, "Learn", [], pair.en, pair.ta ?? pair.hi), { fresh: true }));
    } else if (b.type === "teacher_narration") {
      wide = !b.sentences.some((s) => s.board.some((x) => x.op === "draw"));
      let first = true, lastShape: string | undefined;
      for (const sen of b.sentences) {
        const lines: { text: string; color?: string }[] = []; let fresh = first; first = false;
        const draws: Extract<ClassroomStep["actions"][number], object>[] = [];
        for (const op of sen.board) if (op.op === "clear") { fresh = true; figures = 0; }
        for (const op of sen.board) if (op.op === "write") {
          const txt = tamilBoardText(op.text);
          if (txt) lines.push({ text: txt, color: "accent" });
        }
        const taText = sen.spoken?.ta?.trim() || sen.text.ta?.trim();
        const hiText = sen.spoken?.hi?.trim() || sen.text.hi?.trim();
        emit("Learn", "Let us learn", { en: sen.spoken?.en ?? sen.text.en, ...(taText ? { ta: taText } : {}), ...(hiText ? { hi: hiText } : {}) }, lines, (acts) => {
          for (const op of sen.board) {
            if (op.op === "draw") {
              const col = figures % 2, rw = Math.floor(figures / 2) % 3, cx = 600 + col * 150, cy = 170 + rw * 135; figures++;
              const sid = id("f"); lastShape = sid;
              const o = op.shape === "circle" ? { kind: "circle", id: sid, cx, cy, r: 50, stroke: "ink", width: 5 } : op.shape === "rect" ? { kind: "rect", id: sid, x: cx - 55, y: cy - 38, w: 110, h: 76, stroke: "ink", width: 5 }
                : op.shape === "triangle" ? { kind: "poly", id: sid, points: [[cx, cy - 50], [cx + 55, cy + 40], [cx - 55, cy + 40]], stroke: "ink", width: 5 }
                : op.shape === "arrow" ? { kind: "arrow", id: sid, x1: cx - 55, y1: cy, x2: cx + 55, y2: cy, stroke: "ink", width: 5 } : { kind: "line", id: sid, x1: cx - 55, y1: cy, x2: cx + 55, y2: cy, stroke: "ink", width: 5 };
              objects.push(o as BoardObject); acts.push({ do: "draw", target: sid, at: 0.1, ms: 900 });
              if (op.label) { const lid = id("c"); objects.push({ kind: "text", id: lid, x: cx, y: cy + 78, text: short(tamilBoardText(op.label), 18), size: 22, color: "warm", anchor: "middle" }); acts.push({ do: "write", target: lid, at: 0.5, ms: 500 }); }
            } else if (op.op === "fraction_groups") {
              drawFractionGroups(op.groups, op.groupSize, objects, acts, id);
            } else if (op.op === "paper_folds") {
              drawPaperFolds(op.stage, objects, acts, id);
            } else if (op.op === "evs_nature") {
              drawEvsNature(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "evs_practical") {
              drawEvsPractical(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "evs_community") {
              drawEvsCommunity(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "english_story") {
              drawEnglishStory(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class3_tamil_scene") {
              drawClass3Tamil(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class7_maths_visual") {
              drawClass7Maths(op.visual, evsDrawing(objects, acts, id));
            } else if (op.op === "class6_tamil_visual") {
              drawClass6Tamil(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class6_hindi_visual") {
              drawClass6Hindi(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class6_english_visual") {
              drawClass6English(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class6_social_visual") {
              drawClass6Social(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class6_science_visual") {
              drawClass6Science(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class5_evs_visual") {
              drawClass5Evs(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class5_english_visual") {
              drawClass5English(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class5_hindi_visual") {
              drawClass5Hindi(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class5_tamil_visual") {
              drawClass5Tamil(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class5_pe_visual") {
              drawClass5Pe(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class8_maths_visual") {
              drawClass8Maths(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class8_science_visual") {
              drawClass8Science(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class8_social_visual") {
              drawClass8Social(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class8_english_visual") {
              drawClass8English(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class8_hindi_visual") {
              drawClass8Hindi(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class8_tamil_visual") {
              drawClass8Tamil(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "cbse9_maths_visual") {
              drawCbse9Maths(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "cbse9_science_visual") {
              drawCbse9Science(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "cbse9_social_visual") {
              drawCbse9Social(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "cbse9_english_visual") {
              drawCbse9English(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "cbse10_maths_visual") {
              drawCbse10Maths(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "cbse10_science_visual") {
              drawCbse10Science(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "cbse10_english_visual") {
              drawCbse10English(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "cbse10_pe_visual") {
              drawCbse10Pe(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class5_maths_followup") {
              drawClass5MathsFollowup(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class5_evs_followup") {
              drawClass5EvsFollowup(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class5_english_followup") {
              drawClass5EnglishFollowup(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class5_maths_visual") {
              drawClass5Maths(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class6_maths_visual") {
              drawClass6Maths(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class10_tamil_visual") {
              drawClass10Tamil(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class10_english_visual") {
              drawClass10English(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class10_social_visual") {
              drawClass10Social(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class10_science_visual") {
              drawClass10Science(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class10_maths_visual") {
              drawClass10Maths(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class9_tamil_visual") {
              drawClass9Tamil(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class9_english_visual") {
              drawClass9English(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class9_social_visual") {
              drawClass9Social(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class9_science_visual") {
              drawClass9Science(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class9_maths_visual") {
              drawClass9Maths(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class7_social_visual") {
              drawClass7Social(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class7_tamil_visual") {
              drawClass7Tamil(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class7_english_visual") {
              drawClass7English(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class7_hindi_visual") {
              drawClass7Hindi(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class7_science_visual") {
              drawClass7Science(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class4_hindi_visual") {
              drawClass4Hindi(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class4_tamil_visual") {
              drawClass4Tamil(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class4_english_visual") {
              drawClass4English(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class4_evs_visual") {
              drawClass4Evs(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "class4_maths_visual") {
              drawClass4Maths(op.scene, evsDrawing(objects, acts, id));
            } else if (op.op === "capacity_weight") {
              drawCapacityAndWeight(op.example, objects, acts, id);
            } else if (op.op === "maths_example") {
              drawClass3MathsExample(op.example, objects, acts, id);
            } else if (op.op === "time_lesson") {
              drawTimeLesson(op.stage, objects, acts, id);
            } else if (op.op === "nani_number_story") {
              drawNaniNumberStories(op.stage, objects, acts, id);
            } else if (op.op === "toy_place_value") {
              drawToyPlaceValue(op.stage, objects, acts, id);
            } else if (op.op === "fair_patterns") {
              drawFairPatterns(op.stage, objects, acts, id);
            } else if (op.op === "flat_shape_example") {
              drawFlatShapeExample(op.stage, objects, acts, id);
            } else if (op.op === "everyday_solids") {
              drawEverydaySolids(op.stage, objects, acts, id);
            } else if (op.op === "rupee_place_value") {
              drawRupeePlaceValue(op.stage, objects, acts, id);
            } else if (op.op === "grocery_change") {
              drawGroceryChange(op.stage, objects, acts, id);
            } else if (op.op === "regrouped_sum") {
              drawRegroupedSum(op.stage, objects, acts, id);
            } else if (op.op === "three_digit_intro") {
              drawThreeDigitIntro(op.stage, objects, acts, id);
            } else if (op.op === "double_century_chapter") {
              drawDoubleCenturyChapter(op.stage, objects, acts, id);
            } else if (op.op === "skip_counting_line") {
              drawSkipCounting(op.stage, objects, acts, id);
            } else if (op.op === "double_century") {
              drawDoubleCentury(op.stage, objects, acts, id);
            } else if (op.op === "groups_of_ten") {
              drawGroupsOfTen(op.stage, objects, acts, id);
            } else if (op.op === "number_name_cards") {
              drawNumberNames(op.stage, objects, acts, id);
            } else if (op.op === "cow_marks") {
              drawCowMarks(op.stage, objects, acts, id);
            } else if (op.op === "name_counts") {
              drawNameCounts(op.stage, objects, acts, id);
            } else if (op.op === "party_tallies") {
              drawPartyTallies(op.stage, objects, acts, id);
            } else if (op.op === "length_comparison") {
              drawLengthComparison(op.stage, objects, acts, id);
            } else if (op.op === "juice_challenge") {
              drawJuiceChallenge(op.stage, objects, acts, id);
            } else if (op.op === "compare_milk") {
              drawMilkComparison(op.stage, objects, acts, id);
            } else if (op.op === "share_paratha") {
              drawSharedParatha(op.stage, objects, acts, id);
            } else if (op.op === "point" && lastShape) acts.push({ do: "pulse", target: lastShape, at: 0.4, color: "accent" });
          }
        }, { fresh });
        void draws;
      }
      wide = true;
      insertPicture();
    } else if (b.type === "worked_example") {
      const probTa = b.problem.ta?.trim();
      const probHi = b.problem.hi?.trim();
      emit("Example", "Worked example", {
        en: `Let us work through an example. ${b.problem.en}`,
        ...(probTa ? { ta: `இப்போது ஒரு எடுத்துக்காட்டைப் பார்ப்போம். ${probTa}` } : {}),
        ...(probHi ? { hi: `आइए एक उदाहरण हल करें। ${probHi}` } : {}),
      }, [], scene(b.problem.en, "Example", [], `Let us work through an example. ${b.problem.en}`, probTa ?? probHi), { fresh: true });
      b.steps.forEach((st, i) => {
        const text = st.text.en.trim();
        const explanation = st.why?.en?.trim();
        const labelOnly = /^step\s+\d+\s*[.!:)]*$/i;
        const hasLabel = /^step\s+\d+\s*[.!:)]/i.test(text);
        const label = `Step ${i + 1}.`;
        const body = [text, explanation && !labelOnly.test(explanation) ? explanation : undefined].filter(Boolean).join(" ");
        const say = hasLabel ? body : `${label} ${body}`;
        const parts = chunks(say);
        // A long first sentence can push the number onto its own slide. Keep it with the instruction.
        if (!hasLabel && parts[0] === label) {
          parts.splice(0, parts.length, ...chunks(body, 250));
          parts[0] = `${label} ${parts[0]}`;
        }
        const taText = st.text.ta?.trim();
        const taWhy = st.why?.ta?.trim();
        const taBody = taText ? [taText, taWhy].filter(Boolean).join(" ") : undefined;
        const hiText = st.text.hi?.trim();
        const hiWhy = st.why?.hi?.trim();
        const hiBody = hiText ? [hiText, hiWhy].filter(Boolean).join(" ") : undefined;
        if (taBody || hiBody) {
          const bodyStr = [text, explanation && !labelOnly.test(explanation) ? explanation : undefined].filter(Boolean).join(" ");
          const pairs = bilingualChunks(bodyStr, taBody, hiBody);
          if (pairs.length > 0) {
            if (!hasLabel) pairs[0]!.en = `${label} ${pairs[0]!.en}`;
            if (pairs[0]!.ta) pairs[0]!.ta = `படி ${i + 1}. ${pairs[0]!.ta}`;
            if (pairs[0]!.hi) pairs[0]!.hi = `चरण ${i + 1}. ${pairs[0]!.hi}`;
          }
          pairs.forEach((pair, k) => {
            const expr = isTamilSubject ? null : expressionIn(pair.en);
            const lineData = k === 0
              ? (isTamilSubject && taText
                ? [{ text: `படி ${i + 1}`, color: "accent", size: 40 }, { text: topicOf(tamilBoardText(taText)), color: "ink", size: 28 }]
                : [{ text: `Step ${i + 1}`, color: "accent", size: 44 }, { text: topicOf(st.text.en), color: "ink", size: 32 }])
              : [];
            emit("Example", "Worked example", pair, lineData, expr ? scene(pair.en, "Example", [], pair.en, pair.ta ?? pair.hi) : undefined, k === 0 ? { fresh: true } : {});
          });
        } else {
          parts.forEach((c, k) => {
            const expr = expressionIn(c);
            const lineData = k === 0 ? [{ text: `Step ${i + 1}`, color: "accent", size: 44 }, { text: topicOf(st.text.en), color: "ink", size: 32 }] : [];
            emit("Example", "Worked example", c, lineData, expr ? scene(c, "Example") : undefined, k === 0 ? { fresh: true } : {});
          });
        }
      });
    } else if (b.type === "teach_back") {
      emit("Think", "Your turn to explain", { en: b.prompt.en, ...(b.prompt.ta?.trim() ? { ta: b.prompt.ta.trim() } : {}), ...(b.prompt.hi?.trim() ? { hi: b.prompt.hi.trim() } : {}) }, [], scene(b.prompt.en, "Think", [], b.prompt.en, b.prompt.ta ?? b.prompt.hi), { fresh: true });
    } else if (b.type === "summary") {
      emit("Remember", "Let us remember", {
        en: "Let us remember what we learned.",
        ...(hasTa ? { ta: "நாம் கற்ற முக்கியக் கருத்துகளை நினைவுகூர்வோம்." } : {}),
        ...(hasHi ? { hi: "आइए मुख्य बिंदुओं को दोहराएँ।" } : {}),
      }, [], (actions) => {
        const heading = `recap${steps.length}`;
        objects.push({ kind: "text", id: heading, x: 450, y: 170, size: 32, anchor: "middle", color: "accent",
          text: isTamilSubject ? "நினைவுகூர்வோம்" : isHindiSubject ? "आइए याद करें" : "Let’s remember" });
        actions.push({ do: "show", target: heading, at: 0 });
        for (const [i, line] of wrap(short(boardTitle, 84), 32).entries()) {
          const oid = `${heading}line${i}`;
          objects.push({ kind: "text", id: oid, x: 450, y: 245 + i * 44, size: 32, anchor: "middle", color: "ink", text: line });
          actions.push({ do: "show", target: oid, at: 0 });
        }
      }, { fresh: true });
      for (const p of b.points) emit("Remember", "Let us remember", { en: p.en, ...(p.ta?.trim() ? { ta: p.ta.trim() } : {}), ...(p.hi?.trim() ? { hi: p.hi.trim() } : {}) }, [], scene(p.en, "Remember", [], p.en, p.ta ?? p.hi), { fresh: true });
    } else if (b.type === "quiz") {
      for (const key of b.questionIds) {
        const q = byKey.get(key);
        if (!q || (q.type !== "mcq" && q.type !== "true_false")) continue;
        qn++;
        const stem = q.stem.en;
        const qTa = Boolean(q.stem.ta?.trim());
        const qHi = Boolean(q.stem.hi?.trim());
        const check: ClassroomStep["check"] = q.type === "mcq"
          ? { stem: q.stem, explanation: q.explanation, options: q.options.map((o) => ({ id: o.id, text: o.text, ...(o.correct ? { correct: true } : { whyWrong: o.whyWrong ?? q.explanation }) })) }
          : { stem: q.stem, explanation: q.explanation, options: [{ id: "t", text: { en: "True", ...(qTa ? { ta: "சரி" } : {}), ...(qHi ? { hi: "सही" } : {}) }, ...(q.answer ? { correct: true } : { whyWrong: q.explanation }) }, { id: "f", text: { en: "False", ...(qTa ? { ta: "தவறு" } : {}), ...(qHi ? { hi: "गलत" } : {}) }, ...(!q.answer ? { correct: true } : { whyWrong: q.explanation }) }] };
        const li = lead++ % LEAD_INS.length;
        emit("Practice", `Question ${qn}`, { en: LEAD_INS[li]!, ...(qTa ? { ta: LEAD_INS_TA[li]! } : {}), ...(qHi ? { hi: LEAD_INS_HI[li]! } : {}) }, [], scene(stem, "Practice", ["❓"], LEAD_INS[lead % LEAD_INS.length]!), { fresh: true, check });
      }
    }
  }
  insertPicture(); // lessons without a narration block still get the picture page
  emit("Done", "Well done", {
    en: "That is the end of this lesson. Well done! You can watch it again, or try the practice questions.",
    ...(hasTa ? { ta: "இந்தப் பாடம் இத்துடன் நிறைவடைந்தது. நன்று! மீண்டும் பார்க்கலாம் அல்லது பயிற்சி வினாக்களை முயற்சிக்கலாம்." } : {}),
    ...(hasHi ? { hi: "यह पाठ यहीं समाप्त होता है। शाबाश! आप इसे फिर से देख सकते हैं या अभ्यास प्रश्न हल कर सकते हैं।" } : {}),
  }, [], (a) => {
    const t = id("t"); objects.push({ kind: "text", id: t, x: 450, y: 270, text: isTamilSubject ? "நன்று! வாழ்த்துகள்!" : isHindiSubject ? "शाबाश! बहुत बढ़िया!" : "Well done!", size: isLangSubject ? 54 : 70, color: "good", anchor: "middle" }); a.push({ do: "write", target: t, at: 0.2, ms: 900 });
  }, { fresh: true });

  return { ...inp.meta, status: "published", title: inp.lesson.title, objects, steps } as ClassroomLesson;
}
