import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import request from "supertest";
import { ClassroomLesson, Model3Lesson } from "@studysmart/shared";
import { classroomDir, curriculumDir } from "../src/server-paths.js";
import { createClassroomService } from "../src/modules/classroom/service.js";
import { collectJobs } from "../src/modules/audio/build.js";
import { createApp } from "../src/app.js";
import { makeRepo, seedFile } from "./helpers.js";
import { lessonsDir, questionsDir } from "../src/server-paths.js";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
const audioDir = mkdtempSync(join(tmpdir(), "aud-")); // no phrases file: only the lesson narration is counted

const files = readdirSync(classroomDir).filter((f) => f.endsWith(".json"));
const load = (f: string) => JSON.parse(readFileSync(join(classroomDir, f), "utf8"));

describe("shipped classroom lessons", () => {
  it("has the review samples and all of them are valid", () => {
    expect(files.length).toBeGreaterThanOrEqual(4);
    for (const f of files) { const r = ClassroomLesson.safeParse(load(f)); expect(r.success, `${f}: ${r.success ? "" : JSON.stringify(r.error.issues[0])}`).toBe(true); }
  });
  it("belongs to topics that exist in the curriculum", () => {
    const cur = JSON.parse(readFileSync(join(curriculumDir, "cbse-2026-27.json"), "utf8"));
    // auto-* pages are generated from the shipped lessons (all boards), so the lesson set itself is the check for them
    for (const f of files.filter((x) => !x.startsWith("auto-"))) {
      const l = load(f), ch = cur.classes.find((c: { classLevel: number }) => c.classLevel === l.classLevel)?.subjects.find((s: { slug: string }) => s.slug === l.subject)?.chapters.find((c: { slug: string }) => c.slug === l.chapter);
      expect(ch, f).toBeTruthy();
      expect(ch.topics.some((t: { slug: string }) => t.slug === l.topic), `${f} topic`).toBe(true);
    }
  });
  it("keeps every spoken sentence short enough to record", () => {
    for (const j of collectJobs({ lessonsDir, classroomDir, audioDir }, ["en"]).filter((x) => x.where.includes("cbse-") && files.some((f) => x.where.startsWith(f)))) expect(j.text.length, j.where).toBeLessThanOrEqual(300);
  });
  it("adds the classroom narration to the audio jobs", () => {
    const jobs = collectJobs({ lessonsDir, classroomDir, audioDir }, ["en"]);
    expect(jobs.some((j) => j.where.startsWith("classroom-3-maths-halves") || j.where.includes("halves-and-quarters"))).toBe(true);
    expect(jobs.some((j) => j.where.endsWith("question"))).toBe(true);
    expect(jobs.some((j) => j.where.includes("explanation"))).toBe(true);
  });
});

describe("classroom API", () => {
  const svc = createClassroomService({ lessonsDir, questionsDir, classroomDir });
  it("lists and fetches lessons (board name in any case)", () => {
    expect(svc.index().items.length).toBeGreaterThanOrEqual(13);
    const l = svc.get("cbse", 3, "maths", "fair-share", "halves-and-quarters");
    expect(l?.steps.length).toBeGreaterThan(20);
    expect(l?.steps.some((s) => s.section === "Picture it")).toBe(true); // the hand-made picture page is included
    expect(svc.get("CBSE", 3, "maths", "fair-share", "nope")).toBeNull();
  });
  it("is served over HTTP and can be switched off", async () => {
    const m = await makeRepo(seedFile());
    const settings = m.settings;
    const app = createApp({ curriculum: m.repo, settings, lessons: m.lessons, practice: m.practice, classroom: svc, adminKey: null });
    expect((await request(app).get("/api/v1/classroom/index")).body.items.length).toBeGreaterThanOrEqual(13);
    expect((await request(app).get("/api/v1/classroom/CBSE/3/maths/fair-share/halves-and-quarters")).status).toBe(200);
    expect((await request(app).get("/api/v1/classroom/CBSE/3/maths/fair-share/zzz")).status).toBe(404);
    expect((await request(app).get("/api/v1/classroom/CBSE/x/maths/a/b")).status).toBe(400);
    await settings.update({ "feature.classroom": false }, "test");
    expect((await request(app).get("/api/v1/classroom/index")).status).toBe(404);
  });
});

describe("Foundation English teacher choices", () => {
  it("uses complete voices only, prefers Maya when ready and keeps complete Ram and Arul recordings", () => {
    const dirs = { lessonsDir, questionsDir, classroomDir };
    const lessonKey = ["cbse", 3, "maths", "fair-share", "halves-and-quarters"] as const;
    const plain = createClassroomService(dirs).get(...lessonKey)!;
    const firstLine = plain.steps[0]!.narration.en;
    const complete = new Set(["kani", "ravi2", "arul"]);
    const ref = (voice: string, lang: string, text?: string) => {
      if (!text) return undefined;
      const known = lang === "en" ? complete.has(voice) || (voice === "maya" && text === firstLine) || voice === "malar" : lang === "ta" && voice === "valluvar";
      return known ? { url: "/audio/" + voice, durationMs: 800 } : undefined;
    };
    const audio = {
      ref, refs: (id: string, text: { en?: string; ta?: string; hi?: string }) =>
        ({ en: ref(id, "en", text.en), ta: ref(id, "ta", text.ta), hi: ref(id, "hi", text.hi) }),
      teachers: () => [{ id: "valluvar", langs: ["ta"] }],
    };
    const svc = createClassroomService(dirs, audio as never);
    const partial = svc.get(...lessonKey, "maya")!;
    expect(partial.voicesReadyByLanguage?.en).toEqual(["kani", "ravi2", "arul"]);
    expect(partial.voiceUsed).toBe("kani");
    expect(partial.steps[0]!.audio?.en?.url).toBe("/audio/kani");
    expect(svc.get(...lessonKey, "malar")?.voiceUsed).toBe("kani");
    expect(svc.get(...lessonKey, "ravi2")?.steps[0]!.audio?.en?.url).toBe("/audio/ravi2");
    expect(svc.get(...lessonKey, "arul")?.voiceUsed).toBe("arul");

    complete.add("maya");
    const ready = svc.get(...lessonKey)!;
    expect(ready.voicesReadyByLanguage?.en).toEqual(["kani", "maya", "ravi2", "arul"]);
    expect(ready.voiceUsed).toBe("maya");
    expect(ready.steps[0]!.audio?.en?.url).toBe("/audio/maya");
    expect(svc.get(...lessonKey, "kani")?.voiceUsed).toBe("kani");
  });
});

describe("the real phrases file", () => {
  it("is readable by the audio builder (it crashed on this once)", async () => {
    const { audioDir: real } = await import("../src/server-paths.js");
    const jobs = collectJobs({ lessonsDir, classroomDir, audioDir: real }, ["en"]);
    expect(jobs.some((j) => j.where.startsWith("phrases praise"))).toBe(true);
  });
});

describe("voice list 'recorded' flag", () => {
  it("returns the same catalogue without reading audio metadata", () => {
    const fake = { version: () => { throw Error("The catalogue must not read audio metadata"); } };
    const dirs = { lessonsDir, questionsDir, classroomDir };
    const full = createClassroomService(dirs).index();
    const catalogue = createClassroomService(dirs, fake as never).index(true);
    expect(catalogue.items.length).toBeGreaterThan(0);
    expect(catalogue.items).toEqual(full.items);
    expect(catalogue.voices).toEqual([]);
  });

  it("marks a voice ready when ANY lesson has it, not only the first lesson", () => {
    const plain = createClassroomService({ lessonsDir, questionsDir, classroomDir });
    const items = plain.index().items;
    const last = items[items.length - 1]!;
    const target = plain.get(last.board, last.classLevel, last.subject, last.chapter, last.topic)!.steps[0]!.narration.en;
    const fake = { teachers: () => [{ id: "priya", label: "Priya" }, { id: "ghost", label: "Ghost" }], refs: (t: string, text: { en?: string } | undefined) => (t === "priya" && text?.en === target ? { en: { url: "x", durationMs: 1 } } : undefined) };
    const v = createClassroomService({ lessonsDir, questionsDir, classroomDir }, fake as never).index().voices;
    expect(v.find((x) => x.id === "priya")!.ready).toBe(true);
    expect(v.find((x) => x.id === "ghost")!.ready).toBe(false);
  });
});

it("uses Maya for CBSE Class 6 textbooks and identifies the Tamil recordings actually attached", () => {
  const modelDir = join(classroomDir, "..", "model3");
  const loadModel = (file: string) => Model3Lesson.parse(JSON.parse(readFileSync(join(modelDir, file), "utf8")));
  const ref = (teacher: string) => ({ url: "/audio/" + teacher, durationMs: 800 });
  const audio = {
    ref: (teacher: string) => teacher === "maya" ? ref(teacher) : undefined,
    refs: (teacher: string, words: { en?: string }) => words.en ? { en: ref(teacher) } : undefined,
  };
  const svc = createClassroomService({ lessonsDir }, audio as never);
  const physics = loadModel("cbse-6-science-a-journey-through-states-of-water.json");
  const tamil = loadModel("cbse-6-tamil-iyal-2.json");
  const audioFor = (model: Model3Lesson, teacher?: string) => svc.attachModel3Audio!(model, teacher).levels["1"][0]!.beats[0]!.audio;
  expect(audioFor(physics)?.en).toEqual({ url: "/audio/maya", ms: 800, teacher: "maya" });
  expect(audioFor(physics, "malar")?.en?.url).toBe("/audio/malar");
  expect(audioFor({ ...physics, classLevel: 7 })?.en?.url).toBe("/audio/malar");
  expect(audioFor(tamil, "valluvar")?.ta).toEqual({ url: "/audio/valluvar", ms: 800, teacher: "valluvar" });
  expect(audioFor(tamil, "pallavi")?.ta?.teacher).toBe("pallavi");
});
