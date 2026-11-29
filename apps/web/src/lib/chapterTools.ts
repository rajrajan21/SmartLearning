import { useEffect, useState } from "react";
import { PublicQuestion } from "@studysmart/shared";
import type { Load } from "./curriculum";
import { store } from "./storage";
import { publicResource } from "./publicResource";

const pools = publicResource<PublicQuestion[]>();
function chapterQuestions(url: string): Promise<PublicQuestion[]> {
  return pools.read(url, async () => {
    const response = await fetch(url, { signal: AbortSignal.timeout(12_000) });
    if (response.status === 404) return [];
    if (!response.ok) throw new Error(String(response.status));
    return PublicQuestion.array().parse((await response.json()).questions);
  });
}

/** Every published practice question in a chapter (all its topics together). */
export function useChapterPool(board: string, cls: string, subject: string, chapter: string, enabled: boolean): Load<PublicQuestion[]> {
  const [result, setResult] = useState<{ url: string; state: Load<PublicQuestion[]> }>();
  const url = `/api/v1/practice/boards/${board}/${cls}/${subject}/${chapter}`;
  useEffect(() => {
    if (!enabled) return;
    let alive = true;
    setResult(undefined);
    chapterQuestions(url)
      .then((questions) => { if (alive) setResult({ url, state: { status: "ready", data: questions } }); })
      .catch(() => { if (alive) setResult({ url, state: { status: "error" } }); });
    return () => { alive = false; };
  }, [url, enabled]);
  if (!enabled) return { status: "ready", data: [] };
  if (result?.url === url) return result.state;
  const cached = pools.peek(url);
  return cached ? { status: "ready", data: cached } : { status: "loading" };
}

export interface BestScore { best: number; last: number; tries: number }
const KEY = "ss_tests_v1";
const read = (): Record<string, BestScore> => store.getJson<Record<string, BestScore>>(KEY) ?? {};
export const scopeKey = (kind: string, board: string, cls: string, subject: string, chapter: string) => `${kind}:${board}/${cls}/${subject}/${chapter}`;
export function saveScore(scope: string, value: number): { best: number; isNewBest: boolean } {
  const all = read(), old = all[scope];
  const best = Math.max(old?.best ?? 0, value);
  all[scope] = { best, last: value, tries: (old?.tries ?? 0) + 1 };
  store.setJson(KEY, all);
  return { best, isNewBest: value > (old?.best ?? -1) && value > 0 };
}
export const getScore = (scope: string): BestScore | undefined => read()[scope];
