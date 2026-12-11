import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import type { ClassroomIndex, ClassroomLesson, Model3Lesson, PublicClassroom } from "@studysmart/shared";
import type { AudioStore } from "../audio/manifest.js";
import { perf } from "../perf/config.js";
import { throttled } from "../perf/throttle.js";
import { composeAll, composeIncremental, emptyComposeCache, type ComposeCache } from "./compose-all.js";

export interface ClassroomService {
  index(catalogOnly?: boolean): ClassroomIndex;
  get(board: string, classLevel: number, subject: string, chapter: string, topic: string, voice?: string): PublicClassroom | null;
  attachModel3Audio?(lesson: Model3Lesson, voice?: string): Model3Lesson;
  /** build everything now (called shortly after start so the first visitor does not wait) */
  warm?(): { lessons: number; ms: number; reused: number; built: number };
  /** forget what was built and build again from the files (Admin > Site and performance > rebuild) */
  rebuild?(): { lessons: number; ms: number };
  status?(): { lessons: number; builtAt: string | null; lastBuildMs: number; fromDiskCache: boolean; incremental: boolean };
}
export interface ClassroomDirs {
  lessonsDir: string; questionsDir?: string; classroomDir?: string;
  /** where to keep the built lessons between starts (omit = keep in memory only) */
  cacheFile?: string;
  /** source folder whose change should discard the saved build (the shared package: it contains the board composer) */
  codeDir?: string;
}

const DEFAULT_VOICE = "malar";
const FOUNDATION_ENGLISH = ["kani", "maya", "ravi2", "arul"] as const;
const FOUNDATION_FALLBACK = "kani";
const names = (d?: string) => (d && existsSync(d) ? readdirSync(d).filter((f) => f.endsWith(".json")) : []);
/** cheap "did anything change?" mark: file names with size and time, for the three content folders */
const mtimeOf = (p: string) => { try { const st = statSync(p); return `${st.size}:${Math.floor(st.mtimeMs)}`; } catch { return "gone"; } };
const stampOf = (dirs: ClassroomDirs) => [dirs.lessonsDir, dirs.questionsDir, dirs.classroomDir].map((d) => (d ? names(d).sort().map((f) => `${f}:${mtimeOf(join(d, f))}`).join("|") : "")).join("#");
const walk = (dir: string, out: string[] = []): string[] => { for (const e of readdirSync(dir, { withFileTypes: true })) { const p = join(dir, e.name); if (e.isDirectory()) walk(p, out); else if (/\.(ts|json)$/.test(e.name)) out.push(p); } return out; };
/** a short mark of the source folder: file count, total size and newest time. Any edit to the board composer changes it. */
const codeSig = (dir?: string): string => {
  try {
    if (!dir || !existsSync(dir)) return "";
    let n = 0, size = 0, newest = 0;
    for (const p of walk(dir)) { const st = statSync(p); n++; size += st.size; newest = Math.max(newest, Math.floor(st.mtimeMs)); }
    return `${n}:${size}:${newest}`;
  } catch { return ""; }
};
const CACHE_VERSION = 1;

/** Whole-lesson classroom boards, built from the lessons (only changed lessons are built again), with the recorded voice added for the chosen teacher. */
export function createClassroomService(dirs: ClassroomDirs, audio?: AudioStore): ClassroomService {
  let stamp = "", cache: ClassroomLesson[] = [], byKey = new Map<string, ClassroomLesson>();
  let builtAt: string | null = null, lastBuildMs = 0, fromDisk = false;
  let items: ClassroomIndex["items"] = [];
  let voicesKey = "", voices: ClassroomIndex["voices"] = [];
  let compose: ComposeCache = emptyComposeCache();
  let loadedDisk = false;
  const key = (l: { board: string; classLevel: number; subject: string; chapter: string; topic: string }) => `${l.board.toLowerCase()}|${l.classLevel}|${l.subject}|${l.chapter}|${l.topic}`;
  const words = (l: ClassroomLesson) => l.steps.reduce((n, s) => n + s.narration.en.split(/\s+/).length + (s.check ? s.check.stem.en.split(/\s+/).length : 0), 0);

  const readDisk = () => {
    loadedDisk = true;
    if (!dirs.cacheFile || !existsSync(dirs.cacheFile)) return;
    try {
      const j = JSON.parse(readFileSync(dirs.cacheFile, "utf8")) as { v: number; code: string; compose: ComposeCache };
      if (j.v === CACHE_VERSION && j.code === codeSig(dirs.codeDir) && j.code !== "") { compose = j.compose; fromDisk = true; }
    } catch { /* a damaged cache is simply rebuilt */ }
  };
  const writeDisk = () => {
    if (!dirs.cacheFile) return;
    const code = codeSig(dirs.codeDir);
    if (!code) return;
    try { mkdirSync(dirname(dirs.cacheFile), { recursive: true }); writeFileSync(`${dirs.cacheFile}.tmp`, JSON.stringify({ v: CACHE_VERSION, code, compose })); renameSync(`${dirs.cacheFile}.tmp`, dirs.cacheFile); } catch (e) { console.warn("classroom: could not save the build:", (e as Error).message); }
  };
  const build = (s: string) => {
    const t0 = Date.now();
    if (!perf().classroomLazy) { cache = composeAll(dirs); compose = emptyComposeCache(); }
    else {
      if (!loadedDisk) readDisk();
      const r = composeIncremental(dirs, compose);
      cache = r.lessons;
      if (r.changed) writeDisk();
      lastBuildMs = Date.now() - t0;
    }
    if (!perf().classroomLazy) lastBuildMs = Date.now() - t0;
    stamp = s; builtAt = new Date().toISOString();
    byKey = new Map(); for (const l of cache) if (!byKey.has(key(l))) byKey.set(key(l), l);
    items = cache.map((l) => ({ board: l.board, classLevel: l.classLevel, subject: l.subject, chapter: l.chapter, topic: l.topic, title: l.title, steps: l.steps.length, minutes: Math.max(1, Math.round((words(l) * 0.43) / 60)) }));
    voicesKey = "";
  };
  const currentStamp = throttled(() => stampOf(dirs));
  const load = () => { const s = currentStamp(); if (s !== stamp) build(s); return cache; };
  const pairedAudio = (voice: string, text: { en?: string; ta?: string; hi?: string } | undefined, foundationEnglish?: string): ReturnType<AudioStore["refs"]> => {
    if (!audio || !text) return undefined;
    const direct = audio.refs(voice, text);
    // Pair natural Tamil/Hindi voices (valluvar/divya/swara/madhur) with natural English counterparts (arul/kani) so bilingual translation works seamlessly.
    const enPref = (voice === "valluvar" || voice === "madhur") ? "arul" : (voice === "divya" || voice === "swara") ? "kani" : voice;
    const taPref = voice === "arul" ? "valluvar" : voice === "kani" ? (perf().defaultTamilVoice || "divya") : (perf().defaultTamilVoice || "valluvar");
    const hiPref = voice === "arul" ? "madhur" : voice === "kani" ? (perf().defaultHindiVoice || "swara") : (perf().defaultHindiVoice || "swara");
    const en = foundationEnglish
      ? audio.ref(foundationEnglish, "en", text.en) ?? audio.ref("kani", "en", text.en) ?? audio.ref("maya", "en", text.en)
      : direct?.en ?? audio.refs(enPref, { en: text.en })?.en ?? audio.refsPreferred?.(enPref, { en: text.en })?.en;
    const ta = direct?.ta ?? audio.refs(taPref, { ta: text.ta })?.ta ?? audio.refsPreferred?.(taPref, { ta: text.ta })?.ta;
    const hi = direct?.hi ?? audio.refs(hiPref, { hi: text.hi })?.hi ?? audio.refsPreferred?.(hiPref, { hi: text.hi })?.hi;
    return en || ta || hi ? { ...(en ? { en } : {}), ...(ta ? { ta } : {}), ...(hi ? { hi } : {}) } : undefined;
  };
  const withAudio = (l: ClassroomLesson, voice: string, english: string): PublicClassroom => ({
    ...l,
    steps: l.steps.map((st) => ({
      ...st,
      audio: pairedAudio(voice, st.narration, english),
      checkAudio: st.check ? { stem: pairedAudio(voice, st.check.stem, english), explanation: pairedAudio(voice, st.check.explanation, english) } : undefined,
    })),
  });
  return {
    index(catalogOnly = false) {
      const all = load();
      // Catalogue browsing does not need to load or revalidate audio manifests.
      if (catalogOnly) return { items, voices: [], defaultVoice: DEFAULT_VOICE };
      // a voice is "ready" when it has been recorded for at least one lesson (checking either English or Tamil tracks); worked out again only when the lessons or the recordings change
      const vk = `${stamp}#${audio?.version?.() ?? Date.now()}`;
      if (vk !== voicesKey) { voices = (audio?.teachers() ?? []).map((t) => ({ ...t, ready: audio?.hasVoice ? audio.hasVoice(t.id) : all.some((l) => l.steps.some((st) => !!audio?.refs(t.id, st.narration))) })); voicesKey = vk; }
      const pref = perf().defaultAudioVoice || "maya";
      return { voices, defaultVoice: voices.some((v) => v.id === pref) ? pref : DEFAULT_VOICE, items };
    },
    get(board, classLevel, subject, chapter, topic, voice) {
      load();
      const l = byKey.get(key({ board, classLevel, subject, chapter, topic }));
      if (!l) return null;
      const voicesReadyByLanguage = { en: [] as string[], ta: [] as string[], hi: [] as string[] };
      const englishSteps = l.steps.filter(step => step.narration.en.trim());
      for (const teacher of FOUNDATION_ENGLISH) {
        if (englishSteps.length && englishSteps.every(step => audio?.ref(teacher, "en", step.narration.en))) {
          voicesReadyByLanguage.en.push(teacher);
        }
      }
      for (const teacher of audio?.teachers() ?? []) {
        for (const lang of teacher.langs) {
          if (lang === "en") continue;
          if (l.steps.some(step => audio?.ref(teacher.id, lang, step.narration[lang]))) voicesReadyByLanguage[lang].push(teacher.id);
        }
      }
      const englishDefault = voicesReadyByLanguage.en.includes("maya") ? "maya" : FOUNDATION_FALLBACK;
      const english = voice && voicesReadyByLanguage.en.includes(voice) ? voice : englishDefault;
      const use = voice && (voicesReadyByLanguage.ta.includes(voice) || voicesReadyByLanguage.hi.includes(voice)) ? voice : english;
      const voicesReady = [...new Set(Object.values(voicesReadyByLanguage).flat())];
      return { ...withAudio(l, use, english), voicesReady, voicesReadyByLanguage, voiceUsed: use };
    },
    attachModel3Audio(lesson: Model3Lesson, voice?: string): Model3Lesson {
      if (!audio) return lesson;
      const use = voice || "malar";
      const isTamilSubject = lesson.subject === "tamil";
      const maleVoices = new Set(["valluvar", "arul", "arun", "kumar", "ravi2", "kiran", "murali", "madhur"]);
      const preferValluvar = voice ? maleVoices.has(voice) : (perf().defaultTamilVoice || "valluvar") === "valluvar";
      const tamilVoiceOrder = preferValluvar ? ["valluvar", "pallavi"] as const : ["pallavi", "valluvar"] as const;
      const classThreeTextbook = lesson.classLevel === 3 && lesson.board.toLowerCase() === "cbse";
      const classSixTextbook = lesson.classLevel === 6 && lesson.board.toLowerCase() === "cbse";
      const mapSteps = (steps: Model3Lesson["levels"]["1"]) =>
        steps.map((st) => ({
          ...st,
          beats: st.beats.map((b, i) => {
            if (isTamilSubject) {
              if (classThreeTextbook) {
                const bilingual: NonNullable<NonNullable<typeof b.audio>["bilingual"]> = {};
                for (const teacher of tamilVoiceOrder) {
                  const clip = audio.ref(teacher, "en", b.en);
                  if (clip) bilingual[teacher] = { url: clip.url, ms: clip.durationMs, teacher };
                }
                const selected = bilingual[tamilVoiceOrder[0]] ?? bilingual[tamilVoiceOrder[1]];
                if (selected) return { ...b, audio: { en: selected, ta: selected, bilingual } };
              }
              for (const tv of tamilVoiceOrder) {
                const bilingual = audio.refs(tv, { en: b.en, ta: b.ta ?? b.en });
                const enClip = bilingual?.en;
                const taClip = bilingual?.ta ?? bilingual?.en;
                if (enClip || taClip) {
                  return {
                    ...b,
                    audio: {
                      ...(enClip ? { en: { url: enClip.url, ms: enClip.durationMs } } : {}),
                      ...(taClip ? { ta: { url: taClip.url, ms: taClip.durationMs, ...(classSixTextbook ? { teacher: tv } : {}) } } : {}),
                    },
                  };
                }
              }
            }
            const enText = b.speakEn ?? b.en;
            const classThreeMaya = classThreeTextbook && !isTamilSubject && (!voice || voice === "maya");
            const maya = classThreeMaya
              ? audio.model3MayaRef?.(lesson.id, st.id, i, enText) ?? audio.ref("maya", "en", enText)
              : classSixTextbook && !isTamilSubject && !voice ? audio.ref("maya", "en", enText) : undefined;
            const refs = pairedAudio(use, { en: maya ? undefined : enText, ta: b.speakTa ?? b.ta });
            const enClip = maya ?? refs?.en;
            if (!enClip && !refs?.ta) return b;
            return {
              ...b,
              audio: {
                ...(enClip ? { en: { url: enClip.url, ms: enClip.durationMs, ...(maya ? { teacher: "maya" as const } : {}) } } : {}),
                ...(refs?.ta ? { ta: { url: refs.ta.url, ms: refs.ta.durationMs } } : {}),
              },
            };
          }),
        }));
      return {
        ...lesson,
        levels: {
          "1": mapSteps(lesson.levels["1"]),
          "2": mapSteps(lesson.levels["2"]),
        },
      };
    },
    warm() {
      const t0 = Date.now(); stamp = ""; const before = Object.keys(compose.lessons).length; load();
      return { lessons: cache.length, ms: Date.now() - t0, reused: before, built: Math.max(0, cache.length - before) };
    },
    rebuild() { const t0 = Date.now(); compose = emptyComposeCache(); loadedDisk = true; stamp = ""; fromDisk = false; load(); return { lessons: cache.length, ms: Date.now() - t0 }; },
    status() { return { lessons: cache.length, builtAt, lastBuildMs, fromDiskCache: fromDisk, incremental: perf().classroomLazy }; },
  };
}
