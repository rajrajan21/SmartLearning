import { z } from "zod";

export const Model3AudioClip = z.object({
  url: z.string().min(1),
  ms: z.number().optional(),
  teacher: z.enum(["maya", "valluvar", "pallavi"]).optional(),
});

export const Model3Beat = z.object({
  en: z.string().min(1),
  speakEn: z.string().optional(),
  tanglish: z.string().optional(),
  speakTanglish: z.string().optional(),
  ta: z.string().optional(),
  speakTa: z.string().optional(),
  audio: z.object({
    en: Model3AudioClip.optional(),
    ta: Model3AudioClip.optional(),
    bilingual: z.object({
      valluvar: Model3AudioClip.optional(),
      pallavi: Model3AudioClip.optional(),
    }).optional(),
  }).optional(),
});
export type Model3Beat = z.infer<typeof Model3Beat>;

export const Model3Cue = z.object({
  b: z.number().int().min(0),
  at: z.number().min(0).max(1),
  type: z.tuple([z.string().min(1), z.string().min(1), z.number().int().min(100).max(8000)]),
  color: z.enum(["green", "yellow", "cyan", "pink", "red", "white"]).optional(),
});
export type Model3Cue = z.infer<typeof Model3Cue>;

const coord = z.number().min(0).max(720);
const boardMark = z.discriminatedUnion("shape", [
  z.object({ shape: z.literal("rect"), x: coord, y: coord, width: coord, height: coord }),
  z.object({ shape: z.literal("circle"), x: coord, y: coord, r: coord }),
  z.object({ shape: z.literal("line"), x: coord, y: coord, x2: coord, y2: coord }),
  z.object({ shape: z.literal("polygon"), points: z.array(z.tuple([coord, coord])).min(3).max(24) }),
  z.object({ shape: z.literal("label"), x: coord, y: coord, text: z.string().min(1).max(90) }),
]).and(z.object({ beat: z.number().int().nonnegative(), color: z.enum(["green", "yellow", "cyan", "pink", "white"]) }));

export const Model3Visual = z.object({
  kind: z.enum([
    "shapes-gallery",
    "solid-3d",
    "circle-pi",
    "fraction-bar",
    "algebra-balance",
    "area-grid",
    "number-line",
    "circuit",
    "flow-diagram",
    "concept-map",
    "geometry-angles",
    "bar-chart",
    "compare-table",
    "board-scene",
  ]),
  title: z.string().optional(),
  items: z.array(z.string()).optional(),
  highlight: z.string().optional(),
  marks: z.array(boardMark).min(1).max(150).optional(),
  pairs: z.array(z.tuple([z.string(), z.string()])).optional(),
});
export type Model3Visual = z.infer<typeof Model3Visual>;

export const Model3Step = z.object({
  id: z.string().min(1),
  pill: z.string().min(1),
  section: z.string().optional(),
  sectionTitle: z.string().optional(),
  kind: z.enum(["chalkboard", "interactive-lab"]),
  autoStop: z.boolean().optional(),
  confirmPrompt: z.string().optional(),
  labType: z.string().optional(),
  labTitle: z.string().optional(),
  labParams: z.record(z.string(), z.union([z.number(), z.string(), z.boolean()])).optional(),
  visual: Model3Visual.optional(),
  textbookBox: z.object({
    ref: z.string().min(1),
    concept: z.string().min(1),
    example: z.string().optional(),
  }).optional(),
  tip: z.string().optional(),
  beats: z.array(Model3Beat).min(1),
  cues: z.array(Model3Cue).default([]),
});
export type Model3Step = z.infer<typeof Model3Step>;

export const Model3Lesson = z.object({
  id: z.string().min(1),
  model: z.literal("3.0"),
  board: z.string().min(1),
  classLevel: z.number().int().min(1).max(12),
  subject: z.string().min(1),
  chapter: z.string().min(1),
  title: z.string().min(1),
  textbookRef: z.string().min(1),
  levels: z.object({
    "1": z.array(Model3Step).min(1),
    "2": z.array(Model3Step).min(1),
  }),
});
export type Model3Lesson = z.infer<typeof Model3Lesson>;
