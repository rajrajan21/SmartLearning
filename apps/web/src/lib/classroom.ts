import { useEffect, useMemo, useState } from "react";
import { classroomDefaultModelKey, ClassroomIndex, PublicClassroom, catalogIsHidden, catalogKey, catalogVisibilityKey, hiddenCatalogKeys, teachingModels, type Model3Lesson } from "@studysmart/shared";
import { readLessonJson, useLessonRequest, type Load } from "./curriculum";
import { publicResource, readPublicJson } from "./publicResource";

import { store } from "./storage";
import { useSettings } from "./settings";

export const isCbseClassSix = (board: string, classLevel: string | number) => board.toLowerCase() === "cbse" && Number(classLevel) === 6;

export function prefersTextbook(get: (key: string) => unknown, board: string, classLevel: string, subject: string) {
  const perClass = get(classroomDefaultModelKey(board, classLevel));
  if (perClass === "model3" || perClass === "model1") return perClass === "model3";
  return subject !== "tamil" && !subject.startsWith("tamil-") && get("classroom.model3.defaultMode") !== "model1";
}

const index = publicResource<ClassroomIndex>();
const modelLessons = publicResource<unknown>();
const readClassroomLesson = (url: string) => readLessonJson(url, true);
const readModelLesson = (url: string, refresh = false) => modelLessons.read(url, () => readClassroomLesson(url), refresh);
const modelUrl = (board: string, cls: string, subject: string, chapter: string, topic: string) =>
  `/api/v1/classroom/textbook/${[board, cls, subject, chapter].map(encodeURIComponent).join("/")}?topic=${encodeURIComponent(topic)}`;
const parseModelLesson = (raw: unknown) => {
  const lesson = raw as Model3Lesson;
  if (lesson?.model !== "3.0") throw new Error("Invalid classroom model");
  return lesson;
};

export function preloadModelLesson(board: string, cls: string, subject: string, chapter: string, topic: string) {
  return readModelLesson(modelUrl(board, cls, subject, chapter, topic));
}

export function useModelLesson(board: string, cls: string, subject: string, chapter: string, topic: string, enabled: boolean, attempt: number) {
  return useLessonRequest(modelUrl(board, cls, subject, chapter, topic), parseModelLesson, enabled, attempt, readModelLesson);
}
const catalogCacheKey = "ss_classroom_catalog_v1";
const requestUrl = (catalogOnly: boolean) => "/api/v1/classroom/index" + (catalogOnly ? "?catalog=1" : "");
export function readClassroomIndex(retry = false, catalogOnly = true) {
  const url = requestUrl(catalogOnly);
  return index.read(url, () => readPublicJson<unknown>(url).then(raw => {
    const data = ClassroomIndex.parse(raw);
    if (catalogOnly) store.setJson(catalogCacheKey, data);
    return data;
  }), retry);
}

export function useClassroom(board: string, cls: string, subject: string, chapter: string, topic: string, enabled: boolean, attempt = 0, voice = ""): Load<PublicClassroom | null> {
  const url = `/api/v1/classroom/${board}/${cls}/${subject}/${chapter}/${topic}${voice ? `?voice=${encodeURIComponent(voice)}` : ""}`;
  return useLessonRequest(url, PublicClassroom.parse, enabled, attempt, readClassroomLesson);
}

export function useClassroomIndex(enabled: boolean, attempt = 0, catalogOnly = true): Load<ClassroomIndex> {
  const rules = useSettings().get(catalogVisibilityKey);
  const url = requestUrl(catalogOnly);
  const [state, setState] = useState<Load<ClassroomIndex>>(() => {
    const cached = enabled ? index.peek(url, true) : undefined;
    if (cached) return { status: "ready", data: cached };
    const saved = enabled && catalogOnly && ClassroomIndex.safeParse(store.getJson(catalogCacheKey));
    return saved && saved.success ? { status: "ready", data: saved.data } : { status: "loading" };
  });
  useEffect(() => {
    if (!enabled) return;
    let alive = true;
    readClassroomIndex(attempt > 0, catalogOnly)
      .then((data) => { if (alive) setState({ status: "ready", data }); })
      .catch(() => {
        if (!alive) return;
        const cached = index.peek(url, true);
        setState(previous => cached ? { status: "ready", data: cached } : previous.status === "ready" ? previous : { status: "error" });
      });
    return () => { alive = false; };
  }, [enabled, attempt, catalogOnly, url]);
  return useMemo(() => {
    if (state.status !== "ready") return state;
    const hidden = hiddenCatalogKeys(rules);
    if (!hidden.size) return state;
    const items = state.data.items.filter(item => {
      const key = catalogKey(item.board, item.classLevel, item.subject, item.chapter, item.topic);
      return teachingModels.some(model => !catalogIsHidden(hidden, key, model));
    });
    return { status: "ready", data: { ...state.data, items } };
  }, [state, rules]);
}
