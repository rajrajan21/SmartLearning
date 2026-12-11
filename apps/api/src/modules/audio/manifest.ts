import { createHash } from "node:crypto";
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { z } from "zod";
import { perf } from "../perf/config.js";
import { PhraseSet, type AudioRef, type LangAudio, type TopicLesson } from "@studysmart/shared";

export type Lang = "en" | "ta" | "hi";
export const LANGS: Lang[] = ["en", "ta", "hi"];

/** Teacher id (used in lesson files) -> the speech-engine voice per language. Edit content/audio/voices.json to add teachers. */
export const VoiceMap = z.record(z.string(), z.object({ label: z.string().optional(), gender: z.enum(["female", "male"]).optional(), accent: z.enum(["us", "uk", "in"]).optional(), en: z.object({ voice: z.string(), speed: z.number().default(1) }).optional(), ta: z.object({ voice: z.string(), speed: z.number().default(1) }).optional(), hi: z.object({ voice: z.string(), speed: z.number().default(1) }).optional() }));
export type VoiceMap = z.infer<typeof VoiceMap>;

export const ManifestEntry = z.object({
  file: z.string().regex(/^[a-f0-9]{16}\.mp3$/),
  durationMs: z.number().int().positive(),
  bytes: z.number().int().nonnegative(),
  voice: z.string(),
  lang: z.enum(["en", "ta", "hi"]),
  text: z.string(), // kept so a person can see what each clip says
  words: z.array(z.object({ w: z.string(), t: z.number(), d: z.number() })).default([]),
});
export const Manifest = z.object({ version: z.literal(1), entries: z.record(z.string(), ManifestEntry) });
export type Manifest = z.infer<typeof Manifest>;
export const emptyManifest = (): Manifest => ({ version: 1, entries: {} });
const classThreeBeatFile = /^m3:cbse-3-(?:maths|evs|english)-[a-z0-9-]+:[a-z0-9-]+:[0-9]+:en\.mp3$/;
const hashedClipFile = /^[a-f0-9]{16}\.mp3$/;
const classThreeBeatEntry = ManifestEntry.extend({ file: z.union([z.string().regex(hashedClipFile), z.string().regex(classThreeBeatFile)]) });

// Keep the runtime index in its original JSON representation. Parsing the full
// schema would copy every word-timing array before the first clip could play.
const runtimeManifest = z.object({ version: z.literal(1), entries: z.custom<Record<string, unknown>>(
  value => typeof value === "object" && value !== null && !Array.isArray(value),
) });

function readRuntimeEntries(path: string): Record<string, unknown> | undefined {
  try {
    const parsed = runtimeManifest.safeParse(JSON.parse(readFileSync(path, "utf8")));
    if (parsed.success) return parsed.data.entries;
  } catch { /* Keep serving the last readable index while generation publishes a new copy. */ }
  console.error("invalid_audio_manifest", path);
}

/** Same sentence + voice + speed + language always gives the same key, so unchanged sentences are never regenerated. */
export const audioKey = (p: { lang: Lang; voice: string; speed: number; text: string }): string =>
  createHash("sha1").update([p.lang, p.voice, p.speed.toFixed(2), p.text].join("|")).digest("hex").slice(0, 16);

/**
 * Turns written text into text that is read well: symbols and arrows become words, brackets become pauses,
 * and every sentence ends with punctuation so the voice finishes it naturally. Used for the audio key AND for what is spoken,
 * so a lesson's written text can differ from its spoken text without regenerating audio by mistake.
 */
export function speechText(text: string, lang: Lang = "en"): string {
  let t = text.normalize("NFC").replace(/[*_`#>]+/g, "").replace(/\s+/g, " ").trim();
  if (lang === "en") {
    t = t
      .replace(/\s*→\s*/g, ", then ").replace(/\s*=\s*/g, " equals ").replace(/\s*×\s*/g, " times ").replace(/\s*÷\s*/g, " divided by ")
      .replace(/(\d)\s*\+\s*(\d)/g, "$1 plus $2").replace(/(\d)\s*[−]\s*(\d)/g, "$1 minus $2").replace(/(\d)\s+-\s+(\d)/g, "$1 minus $2")
      .replace(/(\d)\s*%/g, "$1 percent").replace(/\s*&\s*/g, " and ").replace(/\be\.g\./gi, "for example").replace(/\bi\.e\./gi, "that is");
  }
  t = t.replace(/\s*\(([^)]*)\)/g, ", $1,").replace(/,\s*,/g, ",").replace(/,\s*([.!?])/g, "$1").replace(/\s+([,.!?])/g, "$1").replace(/\s+/g, " ").trim();
  if (t && !/[.!?…।]$/u.test(t)) t += ".";
  return t;
}

export interface AudioStore {
  /** Recording for any one piece of text (question stems, explanations, phrases); undefined when none exists yet. */
  ref(teacher: string, lang: Lang, text: string | undefined): AudioRef | undefined;
  model3MayaRef?(lessonId: string, stepId: string, beatIndex: number, text: string): AudioRef | undefined;
  refs(teacher: string, text: { en?: string; ta?: string; hi?: string } | undefined): LangAudio | undefined;
  /** Checks the Admin default natural voice first, then fallback teachers, returning the best recorded clip per language. */
  refsPreferred?(fallbackTeacher: string, text: { en?: string; ta?: string; hi?: string } | undefined): LangAudio | undefined;
  phrases(): PhraseSet;
  /** The teacher voices that can be chosen (from voices.json). */
  teachers(): { id: string; label: string; gender: "female" | "male"; accent: "us" | "uk" | "in"; langs: Lang[] }[];
  /** True if at least one clip for any language of this teacher exists in the manifest. */
  hasVoice?(teacher: string): boolean;
  /** changes whenever the recordings list or the teacher list changes (used to cache things built from them) */
  version?(): string;
  /** Adds `audio` to every narration sentence that has a recording. Never changes the stored lesson. */
  enrich(lesson: TopicLesson): TopicLesson;
  filePath(file: string): string | null;
}

export function createAudioStore(opts: { manifestPath: string; voicesPath: string; phrasesPath: string; filesDir: string; urlBase?: string }): AudioStore {
  const base = opts.urlBase ?? "/api/v1/audio";
  const supplementalPath = join(dirname(opts.manifestPath), "foundation-manifest.json");
  let manifest: Record<string, unknown> = {}, supplemental: Record<string, unknown> = {}, voices: VoiceMap = {};
  let mTime = -1, fTime = -1, vTime = -1;
  let lastCheck = 0;
  const fresh = () => {
    // Pick up newly generated audio without restarting the server. The files are looked at most once per "file check" interval (Admin > Site and performance).
    const every = perf().fileCheckSeconds * 1000, now = Date.now();
    if (every > 0 && now - lastCheck < every) return;
    lastCheck = now;
    if (existsSync(opts.manifestPath)) {
      const t = statSync(opts.manifestPath).mtimeMs;
      if (t !== mTime) {
        const entries = readRuntimeEntries(opts.manifestPath);
        if (entries) { manifest = entries; mTime = t; }
      }
    }
    if (existsSync(supplementalPath)) {
      const t = statSync(supplementalPath).mtimeMs;
      if (t !== fTime) {
        const entries = readRuntimeEntries(supplementalPath);
        if (entries) { supplemental = entries; fTime = t; }
      }
    } else if (fTime !== -1) {
      supplemental = {};
      fTime = -1;
    }
    if (existsSync(opts.voicesPath)) {
      const t = statSync(opts.voicesPath).mtimeMs;
      if (t !== vTime) { const r = VoiceMap.safeParse(JSON.parse(readFileSync(opts.voicesPath, "utf8"))); if (r.success) { voices = r.data; vTime = t; } }
    }
  };
  const present = new Set<string>(); // a recording that was seen once stays on the list (files are only ever added)
  const hasFile = (file: string) => present.has(file) || (existsSync(join(opts.filesDir, file)) && (present.add(file), true));
  const classThreeEntry = (file: string) => {
    if (!classThreeBeatFile.test(file)) return undefined;
    const entry = classThreeBeatEntry.safeParse(supplemental[file.slice(0, -4)]).data;
    if (!entry || entry.lang !== "en" || entry.voice !== voices.maya?.en?.voice) return undefined;
    return entry.file === file || hashedClipFile.test(entry.file) ? entry : undefined;
  };
  const lookup = (teacher: string, lang: Lang, text: string | undefined): AudioRef | undefined => {
    fresh();
    const cfg = voices[teacher]?.[lang];
    if (!cfg || !text?.trim()) return undefined;
    const key = audioKey({ lang, voice: cfg.voice, speed: cfg.speed, text: speechText(text, lang) });
    const extra = supplemental[key];
    const baseEntry = manifest[key];
    if (!extra && !baseEntry) return undefined;
    // A bad supplemental entry must not mask a usable clip from the base manifest.
    const supplementalEntry = extra ? ManifestEntry.safeParse(extra).data : undefined;
    const entry = supplementalEntry ?? (baseEntry ? ManifestEntry.safeParse(baseEntry).data : undefined);
    return entry && hasFile(entry.file) ? { url: `${base}/${entry.file}`, durationMs: entry.durationMs, words: entry.words } : undefined;
  };
  const refs = (teacher: string, text: { en?: string; ta?: string; hi?: string } | undefined): LangAudio | undefined => {
    if (!text) return undefined;
    const out: LangAudio = {};
    for (const lang of LANGS) { const r = lookup(teacher, lang, text[lang]); if (r) out[lang] = r; }
    return out.en || out.ta || out.hi ? out : undefined;
  };
  const candidates = (fallbackTeacher: string, lang: Lang = "en"): string[] => {
    if (lang === "ta") {
      const defTa = perf().defaultTamilVoice || "valluvar";
      const list = fallbackTeacher === "malar" || fallbackTeacher === "kani"
        ? [defTa, "valluvar", "divya", "jaya", "murali"]
        : [fallbackTeacher, defTa, "valluvar", "divya", "jaya", "murali"];
      return [...new Set(list)];
    }
    if (lang === "hi") {
      const defHi = perf().defaultHindiVoice || "swara";
      const list = fallbackTeacher === "malar" || fallbackTeacher === "kani"
        ? [defHi, "swara", "madhur"]
        : [fallbackTeacher, defHi, "swara", "madhur"];
      return [...new Set(list)];
    }
    const def = perf().defaultAudioVoice || "maya";
    const list = fallbackTeacher === "malar"
      ? [def, "maya", "kani", "priya2", "malar", "ravi2"]
      : [fallbackTeacher, def, "maya", "kani", "malar"];
    return [...new Set(list)];
  };
  const refsPreferred = (fallbackTeacher: string, text: { en?: string; ta?: string; hi?: string } | undefined): LangAudio | undefined => {
    if (!text) return undefined;
    const out: LangAudio = {};
    for (const lang of LANGS) {
      for (const t of candidates(fallbackTeacher, lang)) { const r = lookup(t, lang, text[lang]); if (r) { out[lang] = r; break; } }
    }
    return out.en || out.ta || out.hi ? out : undefined;
  };
  let voiceSetStamp = "";
  let voiceSet = new Set<string>();
  const activeVoices = () => {
    fresh();
    const s = `${mTime}:${fTime}:${vTime}`;
    if (s !== voiceSetStamp) {
      voiceSet = new Set();
      for (const entries of [manifest, supplemental]) {
        for (const key in entries) {
          const entry = entries[key];
          if (entry && typeof entry === "object" && "voice" in entry && typeof entry.voice === "string") {
            voiceSet.add(entry.voice);
          }
        }
      }
      voiceSetStamp = s;
    }
    return voiceSet;
  };
  return {
    version() { fresh(); return `${mTime}:${fTime}:${vTime}`; },
    ref: lookup,
    model3MayaRef(lessonId, stepId, beatIndex, text) {
      fresh();
      const entry = classThreeEntry(`m3:${lessonId}:${stepId}:${beatIndex}:en.mp3`);
      if (!entry || speechText(entry.text, "en") !== speechText(text, "en") || !hasFile(entry.file)) return undefined;
      return { url: `${base}/${encodeURIComponent(entry.file)}`, durationMs: entry.durationMs, words: entry.words };
    },
    refs,
    refsPreferred,
    hasVoice(teacher: string) {
      fresh();
      const v = voices[teacher];
      if (!v) return false;
      const set = activeVoices();
      return LANGS.some((l) => v[l]?.voice && set.has(v[l]!.voice));
    },
    teachers() { fresh(); return Object.entries(voices).map(([id, v]) => ({ id, label: v.label ?? id, gender: v.gender ?? "female", accent: v.accent ?? "us", langs: LANGS.filter((l) => v[l]) })); },
    phrases() {
      fresh();
      if (!existsSync(opts.phrasesPath)) return {};
      const r = PhraseSet.safeParse(JSON.parse(readFileSync(opts.phrasesPath, "utf8")));
      if (!r.success) return {};
      return Object.fromEntries(Object.entries(r.data).map(([k, list]) => [k, list.map((p) => { const a = refsPreferred("malar", p.text); return { text: p.text, ...(a ? { audio: a } : {}) }; })]));
    },
    enrich(lesson) {
      fresh();
      return {
        ...lesson,
        blocks: lesson.blocks.map((b) => {
          if (b.type !== "teacher_narration") return b;
          const enOrder = candidates(b.teacher, "en"), taOrder = candidates(b.teacher, "ta"), hiOrder = candidates(b.teacher, "hi");
          if (!enOrder.some((t) => voices[t]) && !taOrder.some((t) => voices[t]) && !hiOrder.some((t) => voices[t])) return b;
          return {
            ...b,
            sentences: b.sentences.map((sen) => {
              const audio: { en?: AudioRef; ta?: AudioRef; hi?: AudioRef } = {};
              for (const lang of LANGS) {
                const spoken = sen.spoken?.[lang] ?? sen.text[lang];
                const order = lang === "ta" ? taOrder : lang === "hi" ? hiOrder : enOrder;
                for (const t of order) { const r = lookup(t, lang, spoken); if (r) { audio[lang] = r; break; } }
              }
              return { ...sen, audio };
            }),
          };
        }),
      };
    },
    filePath(file) {
      if (!hashedClipFile.test(file)) {
        if (!classThreeBeatFile.test(file)) return null;
        fresh();
        if (classThreeEntry(file)?.file !== file) return null;
      }
      const p = join(opts.filesDir, file);
      return existsSync(p) ? p : null;
    },
  };
}
