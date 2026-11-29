import { PublicQuestion } from "@studysmart/shared";
import { publicResource } from "./publicResource";
import { dueIds, readAllRevision } from "./revision";

const questions = publicResource<PublicQuestion[]>();
const queueKey = (ids: string[]) => ids.join(",");
export const peekRevisionQuestions = (ids: string[]) => questions.peek(queueKey(ids));

export function readRevisionQuestions(ids: string[], retry = false) {
  if (!ids.length) return Promise.resolve([]);
  return questions.read(queueKey(ids), async () => {
    const response = await fetch("/api/v1/practice/by-ids", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ids }),
      signal: AbortSignal.timeout(12_000),
    });
    if (!response.ok) throw new Error(String(response.status));
    return PublicQuestion.array().parse((await response.json()).questions);
  }, retry);
}

export function preloadRevisionQuestions(limit: number) {
  return readRevisionQuestions(dueIds(readAllRevision(), limit));
}
