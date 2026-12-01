import type { Question, TopicLesson } from "@studysmart/shared";

type L = { en: string; ta?: string };
const pick = (t: L | undefined, lang: "en" | "ta") => (t ? (lang === "ta" ? t.ta ?? t.en : t.en) : "");
export type PassageKind = "explanation" | "story" | "example" | "summary" | "narration" | "teach_back";
export interface Passage { id: string; kind: PassageKind; text: string }

function splitChunks(raw: string): string[] {
  const clean = raw.replace(/\r\n/g, "\n").trim();
  if (!clean) return [];
  const paras = clean.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  const out: string[] = [];
  for (const p of paras) {
    if (p.length <= 420) { out.push(p); continue; }
    const sents = p.match(/[^.!?।]+[.!?।]*/gu)?.map((s) => s.trim()).filter(Boolean) ?? [p];
    let buf = "";
    for (const sent of sents) {
      if (buf && (buf.length + sent.length + 1) > 380) { out.push(buf); buf = sent; }
      else buf = buf ? `${buf} ${sent}` : sent;
    }
    if (buf) out.push(buf);
  }
  return out;
}

/** The lesson as small typed passages the helper may use: everything it says comes from here. */
export function passagesOf(lesson: TopicLesson, lang: "en" | "ta", extraQuestions: Question[] = []): Passage[] {
  const out: Passage[] = [];
  for (const b of lesson.blocks) {
    if (b.type === "explanation" || b.type === "story") {
      const chunks = splitChunks(pick(b.text, lang));
      chunks.forEach((chunk, idx) => out.push({ id: `${b.id}#${idx}`, kind: b.type, text: chunk }));
    } else if (b.type === "worked_example") {
      out.push({
        id: b.id,
        kind: "example",
        text: [`Worked Example: ${pick(b.problem, lang)}`, ...b.steps.map((s, i) => `Step ${i + 1}: ${pick(s.text, lang)}${s.why ? ` (Why: ${pick(s.why, lang)})` : ""}`)].join("\n"),
      });
    } else if (b.type === "teacher_narration") {
      const lines = b.sentences.map((x) => pick(x.spoken ? { en: x.spoken.en ?? x.text.en, ta: x.spoken.ta ?? x.text.ta } : x.text, lang)).filter(Boolean);
      for (let i = 0; i < lines.length; i += 2) {
        out.push({ id: `${b.id}#${i / 2}`, kind: "narration", text: lines.slice(i, i + 2).join(" ") });
      }
    } else if (b.type === "summary") {
      const pts = b.points.map((p) => pick(p, lang)).filter(Boolean);
      const formulas = b.formulas.filter(Boolean);
      if (pts.length || formulas.length) {
        out.push({ id: b.id, kind: "summary", text: [...pts.map((p) => `• ${p}`), ...(formulas.length ? [`Key formulas: ${formulas.join(" · ")}`] : [])].join("\n") });
      }
    } else if (b.type === "teach_back") {
      const ideas = b.requiredIdeas.map((x) => pick(x, lang)).filter(Boolean);
      out.push({ id: b.id, kind: "teach_back", text: [pick(b.prompt, lang), ...ideas.map((x) => `• ${x}`)].filter(Boolean).join("\n") });
    }
  }
  // Turn published topic practice questions + authored explanations into extra real worked examples!
  for (let i = 0; i < extraQuestions.length; i++) {
    const q = extraQuestions[i]!;
    const stem = pick(q.stem, lang).trim();
    const expl = pick(q.explanation, lang).trim();
    if (!stem || !expl) continue;
    out.push({
      id: `qex#${i}`,
      kind: "example",
      text: `Example Question: ${stem}\nSolution: ${expl}`,
    });
  }
  return out.filter((p) => p.text.trim().length > 0);
}

const STOP = new Set("a an the is are was were am be been do does did of to in on at for and or but if it its this that these those what why how when which who whom can could will would should i you we they he she me my your our us with as by from about not no yes please tell explain give example again more another different".split(" "));
export const tokens = (t: string) => (t.toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu) ?? []).map((w) => (w.length > 3 && w.endsWith("s") ? w.slice(0, -1) : w)).filter((w) => w.length > 1 && !STOP.has(w));

/** Best matching passages for a question (simple word overlap: free, instant, works for Tamil too). */
export function retrieve(passages: Passage[], query: string, k: number): { passage: Passage; score: number }[] {
  const q = new Set(tokens(query));
  if (q.size === 0) return [];
  return passages
    .map((p) => { const pt = new Set(tokens(p.text)); let score = 0; for (const w of q) if (pt.has(w)) score += Math.min(3, 1 + w.length / 5); return { passage: p, score }; })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
}
