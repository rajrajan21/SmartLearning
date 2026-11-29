import type { PublicQuestion } from "@studysmart/shared";
import { shuffled } from "./practice";

/** Balanced: an equal share from every round/tier (easy to hard), like a real paper. */
export function chooseQuestions(all: PublicQuestion[], n: number, balanced: boolean): PublicQuestion[] {
  if (!balanced) return shuffled(all).slice(0, n);
  const hasTiers = all.some((q) => q.tier);
  if (hasTiers) {
    const groups: PublicQuestion[][] = [
      shuffled(all.filter((q) => (q.tier ?? "textbook") === "textbook")),
      shuffled(all.filter((q) => q.tier === "exam")),
      shuffled(all.filter((q) => q.tier === "advanced")),
    ];
    const out: PublicQuestion[] = [];
    while (out.length < Math.min(n, all.length)) {
      let moved = false;
      for (const g of groups) {
        const q = g.shift();
        if (q && out.length < n) { out.push(q); moved = true; }
      }
      if (!moved) break;
    }
    const order: Record<string, number> = { textbook: 0, exam: 1, advanced: 2 };
    return out.sort((a, b) => (order[a.tier ?? "textbook"] ?? 0) - (order[b.tier ?? "textbook"] ?? 0) || a.round - b.round);
  }
  const by = [1, 2, 3, 4].map((r) => shuffled(all.filter((q) => q.round === r)));
  const out: PublicQuestion[] = [];
  while (out.length < Math.min(n, all.length)) { let moved = false; for (const g of by) { const q = g.shift(); if (q && out.length < n) { out.push(q); moved = true; } } if (!moved) break; }
  return out.sort((a, b) => a.round - b.round);
}

export const TIER_ORDER: Record<string, number> = { textbook: 0, exam: 1, advanced: 2 };

export function pickWorksheetQuestions(all: PublicQuestion[], n: number, previousPaper: PublicQuestion[] = []): PublicQuestion[] {
  const previous = new Set(previousPaper.map((q) => q.id));
  const freshFirst = (questions: PublicQuestion[]) => [
    ...shuffled(questions.filter((q) => !previous.has(q.id))),
    ...shuffled(questions.filter((q) => previous.has(q.id))),
  ];
  const hasTiers = all.some((q) => q.tier);
  let picked: PublicQuestion[];
  if (hasTiers) {
    const tb = freshFirst(all.filter((q) => (q.tier ?? "textbook") === "textbook"));
    const ex = freshFirst(all.filter((q) => q.tier === "exam"));
    const adv = freshFirst(all.filter((q) => q.tier === "advanced"));
    const wantTb = Math.min(tb.length, Math.max(2, Math.ceil(n * 0.45)));
    const wantEx = Math.min(ex.length, Math.max(1, Math.ceil(n * 0.35)));
    const wantAdv = Math.min(adv.length, Math.max(1, n - wantTb - wantEx));
    picked = [...tb.slice(0, wantTb), ...ex.slice(0, wantEx), ...adv.slice(0, wantAdv)];
    if (picked.length < Math.min(n, all.length)) {
      const used = new Set(picked.map((q) => q.id));
      picked = [...picked, ...freshFirst(all.filter((q) => !used.has(q.id))).slice(0, n - picked.length)];
    }
    picked.sort((a, b) => (TIER_ORDER[a.tier ?? "textbook"] ?? 0) - (TIER_ORDER[b.tier ?? "textbook"] ?? 0));
  } else {
    picked = freshFirst(all).slice(0, n);
  }
  picked = picked.slice(0, n);
  if (picked.length === previous.size && picked.every((q) => previous.has(q.id))) {
    const unused = shuffled(all.filter((q) => !previous.has(q.id)))[0];
    if (unused) {
      picked[picked.length - 1] = unused;
      picked.sort((a, b) => (TIER_ORDER[a.tier ?? "textbook"] ?? 0) - (TIER_ORDER[b.tier ?? "textbook"] ?? 0));
    }
  }
  return picked;
}
