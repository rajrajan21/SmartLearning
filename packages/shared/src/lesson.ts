import { class5EnglishFollowupScenes } from "./drawClass5EnglishFollowup.js";
import { class5EvsFollowupScenes } from "./drawClass5EvsFollowup.js";
import { class5MathsFollowupScenes } from "./drawClass5MathsFollowup.js";
import { cbse10PeScenes } from "./drawCbse10Pe.js";
import { cbse10EnglishScenes } from "./drawCbse10English.js";
import { cbse10ScienceScenes } from "./drawCbse10Science.js";
import { cbse10MathsScenes } from "./drawCbse10Maths.js";
import { cbse9EnglishScenes } from "./drawCbse9English.js";
import { cbse9SocialScenes } from "./drawCbse9Social.js";
import { cbse9ScienceScenes } from "./drawCbse9Science.js";
import { cbse9MathsScenes } from "./drawCbse9Maths.js";
import { class8TamilScenes } from "./drawClass8Tamil.js";
import { class8HindiScenes } from "./drawClass8Hindi.js";
import { class8EnglishScenes } from "./drawClass8English.js";
import { class8SocialScenes } from "./drawClass8Social.js";
import { class8ScienceScenes } from "./drawClass8Science.js";
import { class8MathsScenes } from "./drawClass8Maths.js";
import { class5PeScenes } from "./drawClass5Pe.js";
import { class5TamilScenes } from "./drawClass5Tamil.js";
import { class5HindiScenes } from "./drawClass5Hindi.js";
import { class5EnglishScenes } from "./drawClass5English.js";
import { class5EvsScenes } from "./drawClass5Evs.js";
import { class5MathsScenes } from "./drawClass5Maths.js";
import { z } from "zod";
import { LocalizedText } from "./curriculum.js";
import { natureScenes } from "./drawEvsNature.js";
import { practicalScenes } from "./drawEvsPractical.js";
import { communityScenes } from "./drawEvsCommunity.js";
import { englishStoryScenes } from "./drawEnglishStories.js";
import { class3TamilScenes } from "./drawClass3Tamil.js";
import { class7MathsVisual } from "./drawClass7Maths.js";
import { class6TamilScenes } from "./drawClass6Tamil.js";
import { class6HindiScenes } from "./drawClass6Hindi.js";
import { class6EnglishScenes } from "./drawClass6English.js";
import { class6SocialScenes } from "./drawClass6Social.js";
import { class6ScienceScenes } from "./drawClass6Science.js";
import { class6MathsScenes } from "./drawClass6Maths.js";
import { class10TamilScenes } from "./drawClass10Tamil.js";
import { class10EnglishScenes } from "./drawClass10English.js";
import { class10SocialScenes } from "./drawClass10Social.js";
import { class10ScienceScenes } from "./drawClass10Science.js";
import { class10MathsScenes } from "./drawClass10Maths.js";
import { class9TamilScenes } from "./drawClass9Tamil.js";
import { class9EnglishScenes } from "./drawClass9English.js";
import { class9SocialScenes } from "./drawClass9Social.js";
import { class9ScienceScenes } from "./drawClass9Science.js";
import { class9MathsScenes } from "./drawClass9Maths.js";
import { class7SocialScenes } from "./drawClass7Social.js";
import { class7TamilScenes } from "./drawClass7Tamil.js";
import { class7EnglishScenes } from "./drawClass7English.js";
import { class7HindiScenes } from "./drawClass7Hindi.js";
import { class7ScienceScenes } from "./drawClass7Science.js";
import { class4HindiScenes } from "./drawClass4Hindi.js";
import { class4TamilScenes } from "./drawClass4Tamil.js";
import { class4EnglishScenes } from "./drawClass4English.js";
import { class4EvsScenes } from "./drawClass4Evs.js";
import { class4MathsScenes } from "./drawClass4Maths.js";

export const Provenance = z.enum([
  "original",
  "ai_drafted_reviewed",
  "licensed",
  "govt_open",
]);
export type Provenance = z.infer<typeof Provenance>;

const base = {
  id: z.string().min(1),
  provenance: Provenance,
  objectiveIds: z.array(z.string()).optional(),
};

export const BoardAction = z.discriminatedUnion("op", [
  z.object({ op: z.literal("class7_maths_visual"), visual: class7MathsVisual }),
  z.object({ op: z.literal("class9_tamil_visual"), scene: z.enum(class9TamilScenes) }),
  z.object({ op: z.literal("class10_maths_visual"), scene: z.enum(class10MathsScenes) }),
  z.object({ op: z.literal("class10_science_visual"), scene: z.enum(class10ScienceScenes) }),
  z.object({ op: z.literal("class10_social_visual"), scene: z.enum(class10SocialScenes) }),
  z.object({ op: z.literal("class10_english_visual"), scene: z.enum(class10EnglishScenes) }),
  z.object({ op: z.literal("class10_tamil_visual"), scene: z.enum(class10TamilScenes) }),
  z.object({ op: z.literal("class6_tamil_visual"), scene: z.enum(class6TamilScenes) }),
  z.object({ op: z.literal("class6_hindi_visual"), scene: z.enum(class6HindiScenes) }),
  z.object({ op: z.literal("class6_english_visual"), scene: z.enum(class6EnglishScenes) }),
  z.object({ op: z.literal("class6_social_visual"), scene: z.enum(class6SocialScenes) }),
  z.object({ op: z.literal("class5_evs_visual"), scene: z.enum(class5EvsScenes) }),
  z.object({ op: z.literal("class5_english_visual"), scene: z.enum(class5EnglishScenes) }),
  z.object({ op: z.literal("class5_hindi_visual"), scene: z.enum(class5HindiScenes) }),
  z.object({ op: z.literal("class5_tamil_visual"), scene: z.enum(class5TamilScenes) }),
  z.object({ op: z.literal("class5_pe_visual"), scene: z.enum(class5PeScenes) }),
  z.object({ op: z.literal("class8_maths_visual"), scene: z.enum(class8MathsScenes) }),
  z.object({ op: z.literal("class8_science_visual"), scene: z.enum(class8ScienceScenes) }),
  z.object({ op: z.literal("class8_social_visual"), scene: z.enum(class8SocialScenes) }),
  z.object({ op: z.literal("class8_english_visual"), scene: z.enum(class8EnglishScenes) }),
  z.object({ op: z.literal("class8_hindi_visual"), scene: z.enum(class8HindiScenes) }),
  z.object({ op: z.literal("class8_tamil_visual"), scene: z.enum(class8TamilScenes) }),
  z.object({ op: z.literal("cbse9_maths_visual"), scene: z.enum(cbse9MathsScenes) }),
  z.object({ op: z.literal("cbse9_science_visual"), scene: z.enum(cbse9ScienceScenes) }),
  z.object({ op: z.literal("cbse9_social_visual"), scene: z.enum(cbse9SocialScenes) }),
  z.object({ op: z.literal("cbse9_english_visual"), scene: z.enum(cbse9EnglishScenes) }),
  z.object({ op: z.literal("cbse10_maths_visual"), scene: z.enum(cbse10MathsScenes) }),
  z.object({ op: z.literal("cbse10_science_visual"), scene: z.enum(cbse10ScienceScenes) }),
  z.object({ op: z.literal("cbse10_english_visual"), scene: z.enum(cbse10EnglishScenes) }),
  z.object({ op: z.literal("cbse10_pe_visual"), scene: z.enum(cbse10PeScenes) }),
  z.object({ op: z.literal("class5_maths_followup"), scene: z.enum(class5MathsFollowupScenes) }),
  z.object({ op: z.literal("class5_evs_followup"), scene: z.enum(class5EvsFollowupScenes) }),
  z.object({ op: z.literal("class5_english_followup"), scene: z.enum(class5EnglishFollowupScenes) }),
  z.object({ op: z.literal("class5_maths_visual"), scene: z.enum(class5MathsScenes) }),
  z.object({ op: z.literal("class6_maths_visual"), scene: z.enum(class6MathsScenes) }),
  z.object({ op: z.literal("class6_science_visual"), scene: z.enum(class6ScienceScenes) }),
  z.object({ op: z.literal("class9_english_visual"), scene: z.enum(class9EnglishScenes) }),
  z.object({ op: z.literal("class9_social_visual"), scene: z.enum(class9SocialScenes) }),
  z.object({ op: z.literal("class9_science_visual"), scene: z.enum(class9ScienceScenes) }),
  z.object({ op: z.literal("class9_maths_visual"), scene: z.enum(class9MathsScenes) }),
  z.object({ op: z.literal("class7_social_visual"), scene: z.enum(class7SocialScenes) }),
  z.object({ op: z.literal("class7_tamil_visual"), scene: z.enum(class7TamilScenes) }),
  z.object({ op: z.literal("class7_english_visual"), scene: z.enum(class7EnglishScenes) }),
  z.object({ op: z.literal("class7_hindi_visual"), scene: z.enum(class7HindiScenes) }),
  z.object({ op: z.literal("class7_science_visual"), scene: z.enum(class7ScienceScenes) }),
  z.object({ op: z.literal("class4_hindi_visual"), scene: z.enum(class4HindiScenes) }),
  z.object({ op: z.literal("class4_tamil_visual"), scene: z.enum(class4TamilScenes) }),
  z.object({ op: z.literal("class4_english_visual"), scene: z.enum(class4EnglishScenes) }),
  z.object({ op: z.literal("class4_evs_visual"), scene: z.enum(class4EvsScenes) }),
  z.object({ op: z.literal("class4_maths_visual"), scene: z.enum(class4MathsScenes) }),
  z.object({ op: z.literal("class3_tamil_scene"), scene: z.enum(class3TamilScenes) }),
  z.object({ op: z.literal("english_story"), scene: z.enum(englishStoryScenes) }),
  z.object({ op: z.literal("evs_nature"), scene: z.enum(natureScenes) }),
  z.object({ op: z.literal("evs_practical"), scene: z.enum(practicalScenes) }),
  z.object({ op: z.literal("evs_community"), scene: z.enum(communityScenes) }),
  z.object({ op: z.literal("write"), text: z.string() }),
  z.object({
    op: z.literal("draw"),
    shape: z.enum(["circle", "rect", "line", "triangle", "arrow"]),
    label: z.string().optional(),
  }),
  z.object({ op: z.literal("fraction_groups"), groups: z.union([z.literal(2), z.literal(4)]), groupSize: z.number().int().min(1).max(8) }),
  z.object({ op: z.literal("paper_folds"), stage: z.enum(["whole", "middle", "square", "diagonal", "quarters"]) }),
  z.object({ op: z.literal("capacity_weight"), example: z.enum(["jug", "two_jugs", "space_left", "check_bags", "half_kg", "litre"]) }),
  z.object({ op: z.literal("maths_example"), example: z.discriminatedUnion("kind", [
    z.object({ kind: z.literal("measure"), scale: z.union([z.literal(10), z.literal(100)]), unit: z.literal("cm"), value: z.number().int().min(1).max(100) }),
    z.object({ kind: z.literal("jumps"), values: z.array(z.number().int()).min(2).max(11) }),
    z.object({ kind: z.literal("places"), value: z.number().int().min(100).max(999) }),
    z.object({ kind: z.literal("array"), groups: z.number().int().min(2).max(9), items: z.number().int().min(1).max(8), division: z.boolean() }),
    z.object({ kind: z.literal("beads"), colors: z.string().regex(/^[rb]{8}$/), mirror: z.boolean() }),
    z.object({ kind: z.literal("mirror"), line: z.boolean() }),
    z.object({ kind: z.literal("shape"), shape: z.enum(["circle", "square", "rectangle", "triangle", "circle_fold", "circle_centre"]) }),
    z.object({ kind: z.literal("fair_route") }),
    z.object({ kind: z.literal("toy_engine"), tally: z.boolean() }),
  ]) }),
  z.object({ op: z.literal("time_lesson"), stage: z.enum(["hands", "analogue", "digital", "three", "five", "sixty", "half", "quarter", "before", "breakfast", "halfEight", "game", "week", "year", "july", "july_walk", "july_reopens"]) }),
  z.object({ op: z.literal("nani_number_story"), stage: z.enum(["visit", "marbles", "hidden", "sweet_parts", "sweet_total", "sweet_left", "cards", "card_fact", "word_story", "read_twice"]) }),
  z.object({ op: z.literal("toy_place_value"), stage: z.enum(["collection", "one_ten", "bundle", "34", "compare", "45", "54_45", "63_61"]) }),
  z.object({ op: z.literal("fair_patterns"), stage: z.enum(["fair", "look", "match", "symmetry", "tiles", "repeat", "examples"]) }),
  z.object({ op: z.literal("flat_shape_example"), stage: z.enum(["box", "open", "net", "count_net", "face", "common", "rectangle", "sides", "symmetry", "rangoli", "join", "corners"]) }),
  z.object({ op: z.literal("everyday_solids"), stage: z.enum(["intro", "cuboid", "cube", "cylinder", "cone", "sphere", "combined", "rocket", "edge", "flat", "mixed", "square_faces", "cuboid_faces", "cylinder_faces", "cone_faces", "sphere_surface", "face_edge_corner", "straight_and_curved"]) }),
  z.object({ op: z.literal("rupee_place_value"), stage: z.enum(["intro", "saplings", "parts", "jump", "money", "exchange"]) }),
  z.object({ op: z.literal("grocery_change"), stage: z.enum(["shop", "paid", "change", "subtract", "answer", "returned", "check", "count_up"]) }),
  z.object({ op: z.literal("regrouped_sum"), stage: z.enum(["order", "regroup", "ones", "tens", "hundreds", "answer"]) }),
  z.object({ op: z.literal("three_digit_intro"), stage: z.enum(["intro", "garden", "claim", "places", "tiles"]) }),
  z.object({ op: z.literal("double_century_chapter"), stage: z.enum(["37", "pot", "pairs", "35_more", "place_values", "to_200", "neighbours"]) }),
  z.object({ op: z.literal("skip_counting_line"), stage: z.enum(["intro", "sizes", "tens", "fives", "line", "back"]) }),
  z.object({ op: z.literal("double_century"), stage: z.enum(["intro", "centuries", "old_marks", "group_marks", "pot", "pot_42", "pot_99", "more", "summary"]) }),
  z.object({ op: z.literal("groups_of_ten"), stage: z.enum(["estimate", "objects", "groups", "hundred", "places", "145", "sticks", "bundles"]) }),
  z.object({ op: z.literal("number_name_cards"), stage: z.enum(["intro", "pair", "build43", "count43", "build17", "count17", "try", "show56", "count56"]) }),
  z.object({ op: z.literal("cow_marks"), stage: z.enum(["welcome", "herd", "leave", "return", "all", "missing", "found", "match", "groups"]) }),
  z.object({ op: z.literal("name_counts"), stage: z.number().int().min(0).max(9) }),
  z.object({ op: z.literal("party_tallies"), stage: z.enum(["survey", "tally", "strokes", "five", "count", "table", "pictures", "longest"]) }),
  z.object({ op: z.literal("length_comparison"), stage: z.enum(["party", "tools", "door", "choices", "spans", "compare", "standard"]) }),
  z.object({ op: z.literal("juice_challenge"), stage: z.enum(["intro", "large", "two", "four"]) }),
  z.object({ op: z.literal("compare_milk"), stage: z.enum(["visit", "different", "wonder", "compare", "pour", "method"]) }),
  z.object({ op: z.literal("share_paratha"), stage: z.enum(["whole", "equal", "unequal", "fold", "matched"]) }),
  z.object({ op: z.literal("point"), target: z.string() }),
  z.object({ op: z.literal("clear") }),
]);

/** Recorded speech for one sentence in one language (filled in by the server from the audio manifest). */
export const AudioRef = z.object({
  url: z.string(),
  durationMs: z.number().int().positive(),
  /** word timings in ms from the start of the clip, for highlighting */
  words: z.array(z.object({ w: z.string(), t: z.number(), d: z.number() })).default([]),
});
export type AudioRef = z.infer<typeof AudioRef>;

export const LangAudio = z.object({ en: AudioRef.optional(), ta: AudioRef.optional(), hi: AudioRef.optional() });
export type LangAudio = z.infer<typeof LangAudio>;

export const NarrationSentence = z.object({
  id: z.string(),
  text: LocalizedText,
  /** How it is SPOKEN when that differs from how it is written (numbers, symbols, hard words). Defaults to `text`. */
  spoken: z.object({ en: z.string().optional(), ta: z.string().optional(), hi: z.string().optional() }).optional(),
  /** Pause after this sentence (ms) to let the student act; overrides the site-wide gap. */
  pauseAfterMs: z.number().int().min(0).max(15000).optional(),
  audioKey: z.string().nullable().default(null),
  audio: LangAudio.default({}),
  videoKey: z.string().nullable().default(null), // reserved for later lip-sync clips
  board: z.array(BoardAction).default([]),
  checkpointQuestionId: z.string().nullable().default(null),
});

export type NarrationSentence = z.infer<typeof NarrationSentence>;

export const ExplanationBlock = z.object({
  ...base,
  type: z.literal("explanation"),
  text: LocalizedText,
  keepEnglishTerms: z.array(z.string()).default([]),
});
export const StoryBlock = z.object({
  ...base,
  type: z.literal("story"),
  title: LocalizedText,
  text: LocalizedText,
});
export const WorkedExampleBlock = z.object({
  ...base,
  type: z.literal("worked_example"),
  problem: LocalizedText,
  steps: z.array(z.object({ text: LocalizedText, why: LocalizedText.optional() })).min(1),
});
export const DiagramBlock = z.object({
  ...base,
  type: z.enum(["image", "diagram"]),
  assetKey: z.string(),
  altText: LocalizedText, // mandatory for accessibility
  caption: LocalizedText.optional(),
});
export const TeacherNarrationBlock = z.object({
  ...base,
  type: z.literal("teacher_narration"),
  teacher: z.string(),
  sentences: z.array(NarrationSentence).min(1),
});
export const QuizBlock = z.object({
  ...base,
  type: z.literal("quiz"),
  questionIds: z.array(z.string()).min(1),
});
export const TeachBackBlock = z.object({
  ...base,
  type: z.literal("teach_back"),
  prompt: LocalizedText,
  requiredIdeas: z.array(LocalizedText).min(1),
  commonMisconceptions: z.array(LocalizedText).default([]),
});
export const SummaryBlock = z.object({
  ...base,
  type: z.literal("summary"),
  points: z.array(LocalizedText).min(1),
  formulas: z.array(z.string()).default([]),
});

export const ContentBlock = z.discriminatedUnion("type", [
  ExplanationBlock,
  StoryBlock,
  WorkedExampleBlock,
  DiagramBlock,
  TeacherNarrationBlock,
  QuizBlock,
  TeachBackBlock,
  SummaryBlock,
]);
export type ContentBlock = z.infer<typeof ContentBlock>;

export const ContentStatus = z.enum(["draft", "review", "approved", "published", "archived"]);

export const TopicLesson = z.object({
  topicId: z.string(),
  version: z.number().int().positive(),
  status: ContentStatus,
  title: LocalizedText,
  blocks: z.array(ContentBlock).min(1),
});
export type TopicLesson = z.infer<typeof TopicLesson>;

// ================= Lesson import files (content/lessons/*.json) =================
const slugRe = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
/** Authors write the lesson without topicId/version: the server finds the topic by its path and numbers versions itself. */
export const LessonBody = TopicLesson.omit({ topicId: true, version: true });
export const LessonImport = z
  .object({
    board: z.string().regex(/^[A-Za-z0-9_-]{1,20}$/),
    classLevel: z.number().int().min(1).max(12),
    subject: z.string().regex(slugRe),
    chapter: z.string().regex(slugRe),
    topic: z.string().regex(slugRe),
    lesson: LessonBody,
  })
  .superRefine((d, ctx) => {
    const seen = new Set<string>();
    d.lesson.blocks.forEach((b, i) => {
      if (seen.has(b.id)) ctx.addIssue({ code: "custom", path: ["lesson", "blocks", i, "id"], message: `Duplicate block id "${b.id}"` });
      seen.add(b.id);
      if (b.type === "teacher_narration") {
        const ids = new Set<string>();
        b.sentences.forEach((s, j) => {
          if (ids.has(s.id)) ctx.addIssue({ code: "custom", path: ["lesson", "blocks", i, "sentences", j, "id"], message: `Duplicate sentence id "${s.id}"` });
          ids.add(s.id);
        });
      }
    });
  });
export type LessonImport = z.infer<typeof LessonImport>;
export const lessonPath = (d: Pick<LessonImport, "classLevel" | "subject" | "chapter" | "topic">) => `${d.classLevel}/${d.subject}/${d.chapter}/${d.topic}`;
