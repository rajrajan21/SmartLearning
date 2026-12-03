import type { Model3Lesson } from "@studysmart/shared";

export type MotionScene =
  | "evaporation" | "boiling" | "cold-glass"
  | "vapour-rises" | "cloud-forms" | "rain-falls" | "runoff" | "first-drop"
  | "magnetic-test" | "repel" | "attract"
  | "sprout" | "flower" | "pods" | "sieving" | "orbits" | "kites"
  | "fraction-pieces" | "fraction-twelfths" | "fraction-sum" | "floor-tiles";

type BeatScene = readonly [scene: MotionScene, label: string];
type ChapterScenes = Readonly<Record<string, Readonly<Record<number, BeatScene>>>>;

// The keys identify the exact textbook step and narration beat. Unlisted beats
// use the authored chalkboard visual, including summaries and comparisons.
const chapters: Readonly<Record<string, ChapterScenes>> = {
  "science/a-journey-through-states-of-water": {
    "l1-evaporation-disappearing": {
      1: ["evaporation", "Water evaporates from the surface of a steel plate"],
      2: ["evaporation", "Liquid water changes into invisible water vapour"],
    },
    "l1-evaporation-vs-boiling": {
      1: ["evaporation", "Evaporation happens only at the exposed surface"],
      2: ["boiling", "During boiling, vapour bubbles form throughout the water"],
    },
    "l1-condensation-cold-glass": {
      3: ["cold-glass", "Water vapour in the air forms droplets outside the cold glass"],
    },
    "l2-cloud-formation-dust": {
      1: ["vapour-rises", "Warm air carrying water vapour rises"],
      2: ["cloud-forms", "Cooling water vapour condenses around dust particles"],
      3: ["rain-falls", "Cloud droplets join into larger drops that fall as rain"],
    },
    "l2-water-cycle": {
      1: ["cloud-forms", "The Sun warms the water. Rising water vapour cools and forms clouds"],
      2: ["runoff", "Rain collects in rivers and lakes, seeps into the ground, and returns to the ocean"],
    },
  },
  "science/exploring-magnets": {
    "sci-c6-ch4-l1-s2": {
      0: ["magnetic-test", "An iron nail is attracted to a magnet. A wooden block stays in place"],
    },
    "sci-c6-ch4-l2-s1": {
      1: ["repel", "Like poles repel. The free magnet rolls away"],
      2: ["attract", "Unlike poles attract. The free magnet rolls closer"],
    },
  },
  "science/living-creatures-exploring-their-characteristics": {
    "l1-life-cycle-of-plant": {
      1: ["sprout", "A germinating bean grows roots down and its shoot up"],
      2: ["flower", "The bean plant grows taller and its flower buds open"],
      3: ["pods", "Flowers become pods containing the next generation of seeds"],
    },
  },
  "science/methods-of-separation-in-everyday-life": {
    "l1-sieving-flour-sand": {
      1: ["sieving", "Fine flour passes through the mesh. Larger bran stays in the sieve"],
    },
  },
  "science/beyond-earth": {
    "sci-ch12-l1-solar-system-order": {
      0: ["orbits", "Eight planets orbit the Sun in order from Mercury to Neptune"],
    },
  },
  "social-science/oceans-and-continents": {
    "sst-ch2-l2-monsoons-water-cycle": {
      1: ["vapour-rises", "Sunlight drives evaporation from the ocean, leaving salt behind"],
      2: ["rain-falls", "Monsoon clouds move from the ocean over land and bring rain"],
      3: ["runoff", "Monsoon rain replenishes rivers, ponds and groundwater"],
    },
  },
  "maths/fractions": {
    "l2-sec-7-8-addition": {
      1: ["fraction-pieces", "Thirds and quarters have different sizes"],
      2: ["fraction-twelfths", "Two thirds and one quarter become eight twelfths and three twelfths"],
      3: ["fraction-sum", "Eight twelfths plus three twelfths equals eleven twelfths"],
    },
  },
  "maths/perimeter-and-area": {
    "l1-sec-6-2-tiling-units": {
      3: ["floor-tiles", "Twelve columns and eight rows of half-metre tiles cover the floor"],
    },
  },
  "english/the-kites": {
    "eng14-l1-s1": {
      0: ["kites", "A child watches colourful kites dance in the breeze"],
    },
    "eng14-l2-s1": {
      0: ["kites", "The wind lifts the kites and moves their ribbon tails"],
    },
  },
  "hindi/ch03-pehli-boond": {
    "l1-core-2": {
      1: ["first-drop", "पहली बूँद सूखी धरती पर गिरती है"],
    },
  },
};

export function lessonMotion(lesson: Model3Lesson, stepId: string, beatIdx: number): BeatScene | undefined {
  if (lesson.board.toLowerCase() !== "cbse" || lesson.classLevel !== 6) return;
  return chapters[`${lesson.subject}/${lesson.chapter}`]?.[stepId]?.[beatIdx];
}
