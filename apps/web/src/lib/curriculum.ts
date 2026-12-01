import { useCallback, useEffect, useMemo, useState } from "react";
import { BoardCurriculum, TopicDetail, SearchHit, TopicLesson, catalogKey, catalogIsHidden, catalogVisibilityKey, hiddenCatalogKeys } from "@studysmart/shared";
import { store } from "./storage";
import { useSettings } from "./settings";

import { publicResource, readPublicJson } from "./publicResource";

const boards = publicResource<BoardCurriculum>();
const lessonIds = publicResource<string[]>();
const topics = publicResource<TopicDetail>();

export type Load<T> = { status: "loading" } | { status: "ready"; data: T } | { status: "error" };

function visibleBoard(tree: BoardCurriculum, rules: unknown): BoardCurriculum {
  const hidden = hiddenCatalogKeys(rules);
  if (!hidden.size) return tree;
  const code = tree.boardCode;
  const visible = (...scope: (string | number)[]) => !catalogIsHidden(hidden, catalogKey(code, ...scope));
  return { ...tree, classes: visible() ? tree.classes.filter(cls => visible(cls.classLevel)).map(cls => ({
    ...cls,
    subjects: cls.subjects.filter(sub => visible(cls.classLevel, sub.slug)).map(sub => ({
      ...sub,
      chapters: sub.chapters.filter(ch => visible(cls.classLevel, sub.slug, ch.slug)).map(ch => ({
        ...ch, topics: ch.topics.filter(t => visible(cls.classLevel, sub.slug, ch.slug, t.slug)),
      })),
    })),
  })) : [] };
}

export function readBoard(board: string, retry = false) {
  const key = board.toUpperCase();
  return boards.read(key, () => readPublicJson<unknown>(`/api/v1/curriculum/boards/${encodeURIComponent(board.toLowerCase())}`)
    .then(raw => {
      const tree = BoardCurriculum.parse(raw);
      store.setJson(`ss_tree_${key}`, tree);
      return tree;
    }), retry);
}

/** Use the validated catalogue already on this device while a fresh copy loads. */
export function useBoard(board: string, attempt = 0, enabled = true): Load<BoardCurriculum> {
  const key = board.toUpperCase();
  const rules = useSettings().get(catalogVisibilityKey);
  const saved = useMemo(() => {
    if (!enabled) return undefined;
    const cached = boards.peek(key, true);
    if (cached) return cached;
    const parsed = BoardCurriculum.safeParse(store.getJson<unknown>(`ss_tree_${key}`));
    return parsed.success ? parsed.data : undefined;
  }, [key, enabled]);
  const [response, setResponse] = useState<{ key: string; state: Load<BoardCurriculum> }>();
  useEffect(() => {
    if (!enabled) return;
    if (!enabled) return;
    let alive = true;
    readBoard(board, attempt > 0)
      .then((data) => { if (alive) setResponse({ key, state: { status: "ready", data } }); })
      .catch(() => {
        if (!alive) return;
        const cached = boards.peek(key, true) ?? saved;
        setResponse({ key, state: cached ? { status: "ready", data: cached } : { status: "error" } });
      });
    return () => { alive = false; };
  }, [board, key, attempt, saved, enabled]);
  const state = response?.key === key ? response.state : undefined;
  const source = enabled ? (state?.status === "ready" ? state.data : boards.peek(key, true) ?? saved) : undefined;
  const visible = useMemo(() => source && visibleBoard(source, rules), [source, rules]);
  return visible ? { status: "ready", data: visible } : state ?? { status: "loading" };
}

export function useRetry(): [number, () => void] {
  const [n, setN] = useState(0);
  return [n, useCallback(() => setN((x) => x + 1), [])];
}

const topicUrl = (board: string, scope: readonly (string | number)[]) =>
  `/api/v1/curriculum/boards/${encodeURIComponent(board.toLowerCase())}/topics/${scope.map(encodeURIComponent).join("/")}`;

export function requestTopic(board: string, cls: number, subject: string, chapter: string, topic: string, retry = false) {
  const url = topicUrl(board, [cls, subject, chapter, topic]);
  return topics.read(url, () => readPublicJson<unknown>(url).then(TopicDetail.parse), retry);
}

export function useTopic(board: string, cls: number, subject: string, chapter: string, topic: string, enabled = true, attempt = 0): Load<TopicDetail> {
  const url = topicUrl(board, [cls, subject, chapter, topic]);
  const [response, setResponse] = useState<{ url: string; attempt: number; state: Load<TopicDetail> }>();
  useEffect(() => {
    if (!enabled) return;
    let alive = true;
    requestTopic(board, cls, subject, chapter, topic, attempt > 0)
      .then(data => { if (alive) setResponse({ url, attempt, state: { status: "ready", data } }); })
      .catch(() => { if (alive) setResponse({ url, attempt, state: { status: "error" } }); });
    return () => { alive = false; };
  }, [url, board, cls, subject, chapter, topic, enabled, attempt]);
  if (response?.url === url && (response.attempt === attempt || response.state.status === "ready")) return response.state;
  const cached = topics.peek(url);
  return cached ? { status: "ready", data: cached } : { status: "loading" };
}

export function useSearch(board: string, query: string, limit: number, minChars: number) {
  const [hits, setHits] = useState<SearchHit[]>([]);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const q = query.trim();
    if (q.length < minChars) { setHits([]); setBusy(false); return; }
    setBusy(true);
    const id = setTimeout(() => {
      fetch(`/api/v1/curriculum/boards/${board}/search?q=${encodeURIComponent(q)}&limit=${limit}`)
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error("x"))))
        .then((d: { hits: unknown[] }) => setHits(d.hits.map((h) => SearchHit.parse(h))))
        .catch(() => setHits([]))
        .finally(() => setBusy(false));
    }, 200);
    return () => clearTimeout(id);
  }, [board, query, limit, minChars]);
  return { hits, busy };
}

export async function readLessonJson(url: string, retryTransient = false): Promise<unknown> {
  const fetchLesson = () => fetch(url, { signal: AbortSignal.timeout(12_000) });
  let response = await fetchLesson().catch(error => {
    if (!retryTransient) throw error;
    return null;
  });
  if (retryTransient && (!response || [502, 503, 504].includes(response.status))) {
    response = await fetchLesson();
  }
  if (response?.status === 404) return null;
  if (!response?.ok) throw new Error(String(response?.status));
  return response.json();
}

const readDefaultLesson = (url: string) => readLessonJson(url);

/** Keep a response tied to its request, including route changes and retries. */
export function useLessonRequest<T>(url: string, parse: (raw: unknown) => T, enabled: boolean, attempt = 0, load: (url: string, refresh: boolean) => Promise<unknown> = readDefaultLesson): Load<T | null> {
  const [response, setResponse] = useState<{ url: string; attempt: number; state: Load<T | null> } | null>(null);
  useEffect(() => {
    if (!enabled) { setResponse(null); return; }
    let alive = true;
    load(url, attempt > 0)
      .then((raw) => { if (alive) setResponse({ url, attempt, state: { status: "ready", data: raw === null ? null : parse(raw) } }); })
      .catch(() => { if (alive) setResponse({ url, attempt, state: { status: "error" } }); });
    return () => { alive = false; };
  }, [url, parse, enabled, attempt, load]);
  if (!enabled) return { status: "ready", data: null };
  return response?.url === url && response.attempt === attempt ? response.state : { status: "loading" };
}

/** Published lesson for a topic: null when the topic has none yet. */
export function useLesson(board: string, cls: number, subject: string, chapter: string, topic: string, enabled = true): Load<TopicLesson | null> {
  return useLessonRequest(`/api/v1/lessons/boards/${board}/${cls}/${subject}/${chapter}/${topic}`, TopicLesson.parse, enabled);
}

/** Ids of topics that have a published lesson (cached for offline). */
export function useLessonTopicIds(enabled: boolean): Set<string> {
  const [ids, setIds] = useState<Set<string>>(() => new Set(store.getJson<string[]>("ss_lesson_ids") ?? []));
  useEffect(() => {
    if (!enabled) return;
    let alive = true;
    lessonIds.read("all", () => readPublicJson<{ topicIds: string[] }>("/api/v1/lessons/available")
      .then((d: { topicIds: string[] }) => { store.setJson("ss_lesson_ids", d.topicIds); return d.topicIds; }))
      .then(ids => { if (alive) setIds(new Set(ids)); })
      .catch(() => { /* keep saved list */ });
    return () => { alive = false; };
  }, [enabled]);
  return ids;
}
