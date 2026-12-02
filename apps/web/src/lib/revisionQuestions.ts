import { PublicQuestion } from "@studysmart/shared";
import { publicResource } from "./publicResource";
import { dueIds, readAllRevision } from "./revision";

const SESSION_KEY = "ss_revise_qs_v1";
const questions = publicResource<PublicQuestion[]>();
const queueKey = (ids: string[]) => ids.slice(0, 100).join(",");

function peekSession(key: string): PublicQuestion[] | undefined {
  try {
    const raw = typeof sessionStorage !== "undefined" ? sessionStorage.getItem(SESSION_KEY) : null;
    if (!raw) return undefined;
    const parsed = JSON.parse(raw) as { key: string; data: PublicQuestion[] };
    return parsed.key === key && Array.isArray(parsed.data) ? parsed.data : undefined;
  } catch { return undefined; }
}

export const peekRevisionQuestions = (ids: string[]) => {
  const k = queueKey(ids);
  return questions.peek(k) ?? peekSession(k);
};

export function readRevisionQuestions(ids: string[], retry = false) {
  const safeIds = ids.slice(0, 100);
  if (!safeIds.length) return Promise.resolve([]);
  const k = queueKey(safeIds);
  return questions.read(k, async () => {
    const response = await fetch("/api/v1/practice/by-ids", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ids: safeIds }),
      signal: AbortSignal.timeout(12_000),
    });
    if (!response.ok) throw new Error(String(response.status));
    const data = PublicQuestion.array().parse((await response.json()).questions);
    try { sessionStorage.setItem(SESSION_KEY, JSON.stringify({ key: k, data })); } catch { /* ignore quota */ }
    return data;
  }, retry);
}

export function preloadRevisionQuestions(limit: number) {
  return readRevisionQuestions(dueIds(readAllRevision(), limit));
}
