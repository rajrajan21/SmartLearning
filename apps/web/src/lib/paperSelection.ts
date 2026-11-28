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
