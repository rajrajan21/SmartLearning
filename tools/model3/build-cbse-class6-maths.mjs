#!/usr/bin/env node
/**
 * Gold-Standard CBSE Class 6 Maths (NCERT Ganita Prakash) Model 2.0 Builder
 * Reference: lesson 3.2.html (calm 0.8x pace, beat-synced board-scene SVG drawings,
 * textbook boxes, crisp definitions, textbook + extra worked examples, common traps, and interactive labs).
 */
import { writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(fileURLToPath(new URL("../..", import.meta.url)));
const M3_DIR = join(ROOT, "content", "model3");

const sp = (s) => String(s)
  .replace(/\bsq\.?\s*cm\b/gi, "square centimetres")
  .replace(/\bsq\.?\s*m\b/gi, "square metres")
  .replace(/\b(\d+)\s*cm\b/gi, "$1 centimetres")
  .replace(/\b(\d+)\s*m\b/gi, "$1 metres")
  .replace(/₹\s*(\d[\d,]*)/g, "$1 rupees")
  .replace(/°/g, " degrees")
  .replace(/π/g, "pi")
  .replace(/²/g, " squared")
  .replace(/½/g, "one half")
  .replace(/≠/g, " is not equal to ")
  .replace(/÷/g, " divided by ")
  .replace(/×/g, " times ")
  .replace(/−/g, " minus ")
  .replace(/=/g, " equals ")
  .replace(/→/g, " gives ");

const beat = (en, speakEn) => ({ en, speakEn: speakEn || sp(en) });

const CHAPTERS = [
  // 1. Patterns in Mathematics
  {
    id: "cbse-6-maths-patterns-in-mathematics",
    chapter: "patterns-in-mathematics",
    title: "Patterns in Mathematics",
    textbookRef: "NCERT Class 6 Ganita Prakash · Ch. 1 Patterns in Mathematics",
    labType: "concept-explorer",
    levels: {
      "1": [
        {
          id: "l1-what-is-pattern",
          pill: "1. Number Patterns",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Classic Number Sequences",
            marks: [
              { shape: "label", x: 40, y: 42, text: "Counting:  1,  2,  3,  4,  5,  6 ...", beat: 0, color: "green" },
              { shape: "label", x: 40, y: 88, text: "Odd:       1,  3,  5,  7,  9, 11 ...", beat: 0, color: "yellow" },
              { shape: "label", x: 40, y: 134, text: "Even:      2,  4,  6,  8, 10, 12 ...", beat: 1, color: "cyan" },
              { shape: "label", x: 40, y: 180, text: "Squares:   1,  4,  9, 16, 25, 36 ...", beat: 1, color: "pink" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 1 · What is Mathematics?",
            concept: "Mathematics is the search for patterns and the reasons why those patterns always work.",
            example: "Odd numbers: 1, 3, 5, 7 … · Square numbers: 1, 4, 9, 16 …",
          },
          tip: "Always look at the jump (difference) between neighbouring numbers to spot the hidden rule!",
          beats: [
            beat("Welcome to Patterns in Mathematics! Mathematics is all about spotting patterns in numbers and shapes, and discovering why they work."),
            beat("Look at these famous sequences on the board: counting numbers, odd numbers, even numbers, and square numbers like 1, 4, 9, 16, and 25."),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["p1-h", "Pattern = A predictable rule that repeats or grows", 900], color: "yellow" },
            { b: 1, at: 0.2, type: ["p1-eq", "1² = 1,  2² = 4,  3² = 9,  4² = 16,  5² = 25", 1300], color: "green" },
          ],
        },
        {
          id: "l1-odd-makes-squares",
          pill: "2. Odd → Squares",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Adding Odd Numbers Builds Perfect Squares!",
            marks: [
              { shape: "rect", x: 60, y: 55, width: 40, height: 40, beat: 0, color: "yellow" },
              { shape: "label", x: 65, y: 120, text: "1 = 1²", beat: 0, color: "yellow" },
              { shape: "rect", x: 190, y: 55, width: 80, height: 80, beat: 0, color: "green" },
              { shape: "label", x: 190, y: 162, text: "1 + 3 = 4 = 2²", beat: 0, color: "green" },
              { shape: "rect", x: 380, y: 35, width: 120, height: 120, beat: 1, color: "cyan" },
              { shape: "label", x: 375, y: 182, text: "1 + 3 + 5 = 9 = 3²", beat: 1, color: "cyan" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 1 · Visualising Number Sequences",
            concept: "Adding consecutive odd numbers starting from 1 always builds a perfect square: sum of first n odd numbers = n².",
            example: "1 + 3 + 5 + 7 = 16 = 4².",
          },
          tip: "Each new odd number wraps neatly around the previous square like an L-shaped border!",
          beats: [
            beat("Watch this magic connection! Start with 1 square tile, then add 3 tiles around it to build a 2 by 2 square of 4 tiles."),
            beat("Add the next odd number, 5 tiles, and you get a 3 by 3 square of 9 tiles. So the sum of the first n odd numbers is always n squared!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["p2-1", "1 + 3 = 4 = 2 × 2 = 2²", 1100], color: "green" },
            { b: 1, at: 0.2, type: ["p2-2", "Formula: Sum of first n odd numbers = n²", 1300], color: "yellow" },
          ],
        },
        {
          id: "l1-triangular",
          pill: "3. Triangular & Virahanka",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Triangular Numbers (1, 3, 6, 10)",
            marks: [
              { shape: "circle", x: 90, y: 130, r: 10, beat: 0, color: "yellow" },
              { shape: "label", x: 84, y: 170, text: "1", beat: 0, color: "yellow" },
              { shape: "circle", x: 210, y: 95, r: 10, beat: 0, color: "green" },
              { shape: "circle", x: 190, y: 130, r: 10, beat: 0, color: "green" },
              { shape: "circle", x: 230, y: 130, r: 10, beat: 0, color: "green" },
              { shape: "label", x: 204, y: 170, text: "3", beat: 0, color: "green" },
              { shape: "circle", x: 370, y: 60, r: 10, beat: 1, color: "cyan" },
              { shape: "circle", x: 350, y: 95, r: 10, beat: 1, color: "cyan" },
              { shape: "circle", x: 390, y: 95, r: 10, beat: 1, color: "cyan" },
              { shape: "circle", x: 330, y: 130, r: 10, beat: 1, color: "cyan" },
              { shape: "circle", x: 370, y: 130, r: 10, beat: 1, color: "cyan" },
              { shape: "circle", x: 410, y: 130, r: 10, beat: 1, color: "cyan" },
              { shape: "label", x: 364, y: 170, text: "6", beat: 1, color: "cyan" },
              { shape: "label", x: 495, y: 95, text: "Next: 6 + 4 = 10", beat: 1, color: "pink" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 1 · Triangular & Virahanka Numbers",
            concept: "Triangular numbers (1, 3, 6, 10, 15 …) add 1, then 2, then 3, then 4 dots in rows. In Virahanka numbers (1, 2, 3, 5, 8, 13 …), each term is the sum of the previous two.",
            example: "Next Virahanka term after 8 and 13 is 8 + 13 = 21.",
          },
          beats: [
            beat("Stack dots into neat triangles: 1 dot, then 3 dots, then 6 dots, then 10 dots. Each new row simply adds one more dot than the row above it."),
            beat("Another famous Indian pattern is the Virahanka sequence: 1, 2, 3, 5, 8, 13 — where every number equals the sum of the two numbers right before it!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["p3-1", "Triangular: 1,  1+2=3,  3+3=6,  6+4=10", 1200], color: "cyan" },
            { b: 1, at: 0.2, type: ["p3-2", "Virahanka: 1, 2, 3, 5, 8, 13, 21 (add previous 2)", 1200], color: "pink" },
          ],
        },
        {
          id: "l1-ex1",
          pill: "4. Worked Example 1",
          kind: "chalkboard",
          visual: { kind: "flow-diagram", title: "Fast Sum of Odd Numbers", items: ["Count Odd Terms (n)", "Square n (n × n)", "Verify by Adding"] },
          textbookBox: {
            ref: "NCERT Ch. 1 · Textbook Example",
            concept: "Find the sum of the first 6 odd numbers: 1 + 3 + 5 + 7 + 9 + 11 without adding one by one.",
            example: "6 odd numbers → 6² = 36.",
          },
          beats: [
            beat("Let us solve Textbook Example 1: Find the sum 1 plus 3 plus 5 plus 7 plus 9 plus 11 quickly without long addition."),
            beat("Step 1: Count how many odd numbers start from 1. There are 6 odd numbers. Step 2: Square 6. Six times six equals 36!"),
          ],
          cues: [
            { b: 0, at: 0.12, type: ["pe1-q", "Find: 1 + 3 + 5 + 7 + 9 + 11", 1000], color: "yellow" },
            { b: 1, at: 0.18, type: ["pe1-s1", "Step 1: Count terms → n = 6 odd numbers", 1100], color: "cyan" },
            { b: 1, at: 0.55, type: ["pe1-s2", "Step 2: Sum = n² = 6 × 6 = 36", 1100], color: "green" },
          ],
        },
        {
          id: "l1-ex2",
          pill: "5. Extra Example 2",
          kind: "chalkboard",
          visual: { kind: "concept-map", title: "Two Triangles = One Square", items: ["T3 = 6", "T4 = 10", "6 + 10 = 16", "16 = 4²"] },
          textbookBox: {
            ref: "Extra Practice · Combining Patterns",
            concept: "Adding two consecutive triangular numbers always creates a square number!",
            example: "6 + 10 = 16 = 4² · 10 + 15 = 25 = 5².",
          },
          beats: [
            beat("Here is a new example to try together: What happens when we add two neighbouring triangular numbers, 6 and 10?"),
            beat("Six plus 10 equals 16, which is 4 squared! Try the next pair too: 10 plus 15 equals 25, which is 5 squared!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["pe2-q", "Add consecutive triangular numbers: 6 + 10", 1000], color: "yellow" },
            { b: 1, at: 0.2, type: ["pe2-s", "6 + 10 = 16 = 4²   and   10 + 15 = 25 = 5²", 1200], color: "green" },
          ],
        },
        {
          id: "l1-lab",
          pill: "6. Interactive Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done exploring Level 1 Pattern Rules?",
          labType: "concept-explorer",
          labTitle: "Patterns in Mathematics · Multiplier & Sequence Explorer",
          labParams: { defaultA: 5, defaultB: 5 },
          beats: [beat("Now explore the interactive lab! Try setting both sliders to the same number to build square numbers, then click Done.")],
          cues: [{ b: 0, at: 0.1, type: ["pl1-h", "🧪 Interactive Lab: Build Square & Pattern Numbers", 900], color: "pink" }],
        },
      ],
      "2": [
        {
          id: "l2-updown",
          pill: "1. Up-and-Down Sums",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Mountain Sums Always Equal the Peak Squared!",
            marks: [
              { shape: "label", x: 70, y: 55, text: "1 + 2 + 1  =  4  =  2²", beat: 0, color: "green" },
              { shape: "label", x: 70, y: 105, text: "1 + 2 + 3 + 2 + 1  =  9  =  3²", beat: 0, color: "yellow" },
              { shape: "label", x: 70, y: 155, text: "1 + 2 + 3 + 4 + 5 + 4 + 3 + 2 + 1  =  25  =  5²", beat: 1, color: "cyan" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 1 · Level 2 Pattern Discovery",
            concept: "Adding up from 1 to a peak number n and back down to 1 always equals n².",
            example: "Peak = 5 → Total = 5² = 25.",
          },
          beats: [
            beat("Welcome to Level 2! Look at mountain sums that climb up to a peak and walk back down: 1 plus 2 plus 1 is 4, and 1 plus 2 plus 3 plus 2 plus 1 is 9."),
            beat("Because the two sides are consecutive triangular numbers, any mountain sum with peak n always equals n squared. Peak 5 gives 25 immediately!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["pl2-1", "1 + 2 + 3 + 2 + 1 = 3² = 9", 1100], color: "yellow" },
            { b: 1, at: 0.2, type: ["pl2-2", "Peak = 10  →  Sum = 10² = 100", 1200], color: "green" },
          ],
        },
        {
          id: "l2-powers",
          pill: "2. Powers of 2 & Shapes",
          kind: "chalkboard",
          visual: { kind: "flow-diagram", title: "Doubling Pattern (Powers of 2)", items: ["1 → 2 → 4", "8 → 16 → 32", "64 → 128"] },
          textbookBox: {
            ref: "NCERT Ch. 1 · Powers of 2",
            concept: "In powers of 2 (1, 2, 4, 8, 16, 32 …), each term doubles the previous term.",
            example: "After 32 comes 32 × 2 = 64, then 128.",
          },
          beats: [
            beat("Not every pattern grows by adding! In powers of 2 — 1, 2, 4, 8, 16, 32 — every step multiplies by 2."),
            beat("Notice a cool trick: add 1 plus 2 plus 4 plus 8 plus 16. You get 31 — which is always 1 less than the next power of 2, which is 32!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["pl2-p1", "1, 2, 4, 8, 16, 32, 64 (× 2 each step)", 1100], color: "cyan" },
            { b: 1, at: 0.2, type: ["pl2-p2", "1 + 2 + 4 + 8 + 16 = 31 = 32 − 1", 1200], color: "green" },
          ],
        },
        {
          id: "l2-traps",
          pill: "3. Common Traps",
          kind: "chalkboard",
          visual: {
            kind: "compare-table",
            title: "Pattern Mistakes vs Right Way",
            pairs: [
              ["Checking only the first 2 terms", "Check at least 3–4 terms for the rule"],
              ["Using n² when odd sum skips 1", "Sum = n² only starts from 1"],
            ],
          },
          textbookBox: {
            ref: "Exam Trap Check · Ch. 1",
            concept: "Always verify that a pattern rule works for ALL given terms, and check whether an odd-number sum starts at 1.",
          },
          beats: [
            beat("Watch out for two common traps: never guess a rule from just two numbers — 1, 2 could be counting or powers of 2! Always check 3 or 4 terms."),
            beat("And remember: the n squared shortcut for odd numbers ONLY works when the sum starts at 1."),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["pl2-t1", "Trap: 1, 2, 4... is ×2, NOT +1!", 1000], color: "red" },
            { b: 1, at: 0.2, type: ["pl2-t2", "Rule: Always verify with 3+ terms", 1000], color: "green" },
          ],
        },
        {
          id: "l2-lab",
          pill: "4. Level 2 Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done with Level 2 Patterns? Ready for Practice!",
          labType: "concept-explorer",
          labTitle: "Level 2 · Pattern Growth Sandbox",
          labParams: { defaultA: 8, defaultB: 8 },
          beats: [beat("Test your mastery in this Level 2 Sandbox, then click Done to move on to Practice and the Chapter Test.")],
          cues: [{ b: 0, at: 0.1, type: ["pl2-l", "🧪 Level 2 Sandbox: Patterns in Mathematics", 900], color: "cyan" }],
        },
      ],
    },
  },

  // 2. Lines and Angles
  {
    id: "cbse-6-maths-lines-and-angles",
    chapter: "lines-and-angles",
    title: "Lines and Angles",
    textbookRef: "NCERT Class 6 Ganita Prakash · Ch. 2 Lines and Angles",
    labType: "concept-explorer",
    levels: {
      "1": [
        {
          id: "l1-point-line-ray",
          pill: "1. Point, Segment, Ray & Line",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Building Blocks of Geometry",
            marks: [
              { shape: "circle", x: 95, y: 65, r: 6, beat: 0, color: "yellow" },
              { shape: "label", x: 75, y: 105, text: "Point A", beat: 0, color: "yellow" },
              { shape: "line", x: 200, y: 65, x2: 330, y2: 65, beat: 0, color: "green" },
              { shape: "circle", x: 200, y: 65, r: 5, beat: 0, color: "green" },
              { shape: "circle", x: 330, y: 65, r: 5, beat: 0, color: "green" },
              { shape: "label", x: 215, y: 105, text: "Segment AB", beat: 0, color: "green" },
              { shape: "line", x: 420, y: 65, x2: 560, y2: 65, beat: 1, color: "cyan" },
              { shape: "circle", x: 420, y: 65, r: 5, beat: 1, color: "cyan" },
              { shape: "label", x: 435, y: 105, text: "Ray AB →", beat: 1, color: "cyan" },
              { shape: "line", x: 180, y: 160, x2: 520, y2: 160, beat: 1, color: "pink" },
              { shape: "label", x: 265, y: 192, text: "← Line AB (endless both ways) →", beat: 1, color: "pink" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 2 · Point, Line Segment, Ray, Line",
            concept: "A point marks an exact location. A line segment has 2 endpoints; a ray starts at 1 point and goes endlessly one way; a line goes endlessly both ways.",
            example: "Sunbeam = Ray · Ruler edge = Line segment.",
          },
          beats: [
            beat("Welcome to Lines and Angles! A point marks an exact spot with no size. Joining two points A and B gives a line segment with a fixed length."),
            beat("A ray starts at one point like a torch beam and goes on forever in one direction. A straight line extends endlessly in both directions!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["la1-1", "Line Segment AB = 2 fixed endpoints", 1000], color: "green" },
            { b: 1, at: 0.2, type: ["la1-2", "Ray = 1 endpoint · Line = 0 endpoints (endless)", 1100], color: "cyan" },
          ],
        },
        {
          id: "l1-angle-types",
          pill: "2. Types of Angles",
          kind: "chalkboard",
          visual: { kind: "geometry-angles", title: "Acute, Right (90°), and Obtuse Angles" },
          textbookBox: {
            ref: "NCERT Ch. 2 · Comparing & Classifying Angles",
            concept: "An angle is formed by two rays meeting at a vertex. Acute < 90°, Right = 90°, Obtuse is between 90° and 180°, Straight = 180°.",
            example: "Corner of a book = 90° (Right angle).",
          },
          tip: "Remember: the size of an angle depends ONLY on how wide the arms open — NOT on how long the arms are drawn!",
          beats: [
            beat("When two rays meet at a corner called the vertex, they form an angle. Look at the three main angles on the board."),
            beat("An acute angle is sharp and smaller than 90 degrees. A right angle is an exact square corner of 90 degrees, and an obtuse angle opens wider than 90 degrees but less than 180 degrees!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["la2-1", "Acute < 90°  ·  Right = 90°  ·  Obtuse: 90° to 180°", 1200], color: "yellow" },
            { b: 1, at: 0.2, type: ["la2-2", "Straight Angle = 180°  ·  Full Turn = 360°", 1200], color: "green" },
          ],
        },
        {
          id: "l1-ex1",
          pill: "3. Worked Example 1",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Clock Hands & Angles",
            marks: [
              { shape: "circle", x: 180, y: 105, r: 68, beat: 0, color: "cyan" },
              { shape: "line", x: 180, y: 105, x2: 180, y2: 50, beat: 0, color: "yellow" },
              { shape: "line", x: 180, y: 105, x2: 235, y2: 105, beat: 0, color: "green" },
              { shape: "label", x: 145, y: 194, text: "3:00 = 90° (Right)", beat: 0, color: "green" },
              { shape: "circle", x: 510, y: 105, r: 68, beat: 1, color: "pink" },
              { shape: "line", x: 510, y: 105, x2: 510, y2: 45, beat: 1, color: "yellow" },
              { shape: "line", x: 510, y: 105, x2: 510, y2: 165, beat: 1, color: "pink" },
              { shape: "label", x: 455, y: 194, text: "6:00 = 180° (Straight)", beat: 1, color: "pink" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 2 · Clock Angle Example",
            concept: "Each hour mark on a clock is 360° ÷ 12 = 30° apart.",
            example: "3:00 → 3 × 30° = 90° (Right) · 6:00 → 6 × 30° = 180° (Straight).",
          },
          beats: [
            beat("Let us solve Textbook Example 1: What angle do the hands of a clock make at 3 o'clock and at 6 o'clock?"),
            beat("A full clock circle is 360 degrees divided into 12 hours, so each hour is 30 degrees. At 3 o'clock, 3 times 30 equals 90 degrees, a right angle. At 6 o'clock, 6 times 30 equals 180 degrees, a straight angle!"),
          ],
          cues: [
            { b: 0, at: 0.12, type: ["lae1-1", "1 hour gap = 360° ÷ 12 = 30°", 1100], color: "yellow" },
            { b: 1, at: 0.2, type: ["lae1-2", "3:00 → 3 × 30° = 90°   |   6:00 → 6 × 30° = 180°", 1200], color: "green" },
          ],
        },
        {
          id: "l1-ex2",
          pill: "4. Extra Example 2",
          kind: "chalkboard",
          visual: { kind: "flow-diagram", title: "Measuring With a Protractor", items: ["Centre on Vertex", "Align 0° Baseline", "Read Matching Scale"] },
          textbookBox: {
            ref: "Extra Practice · Reading a Protractor",
            concept: "Always start counting from the 0° mark that lies on your base ray!",
            example: "An acute angle opening to the right reads 65° on the inner scale (not 115°).",
          },
          beats: [
            beat("Here is a practical example: Place the protractor centre right on the vertex and line up the base ray with zero degrees."),
            beat("If the angle looks sharper than a square corner, it is acute — so choose 65 degrees on the scale starting from zero, not 115 degrees!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["lae2-1", "Step 1: Place centre on vertex & align 0°", 1000], color: "cyan" },
            { b: 1, at: 0.2, type: ["lae2-2", "Step 2: Sharp corner → Acute = 65° (not 115°)", 1100], color: "green" },
          ],
        },
        {
          id: "l1-lab",
          pill: "5. Interactive Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done exploring Level 1 Lines & Angles?",
          labType: "concept-explorer",
          labTitle: "Lines & Angles · Clock Degree Calculator (30° per hour)",
          labParams: { defaultA: 3, defaultB: 30 },
          beats: [beat("Try multiplying hour gaps by 30 degrees in the lab to find clock angles, then click Done.")],
          cues: [{ b: 0, at: 0.1, type: ["lal1-h", "🧪 Interactive Lab: Hours × 30° = Angle", 900], color: "pink" }],
        },
      ],
      "2": [
        {
          id: "l2-reflex",
          pill: "1. Reflex & Straight Line",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Angles on a Straight Line Sum to 180°",
            marks: [
              { shape: "line", x: 100, y: 145, x2: 620, y2: 145, beat: 0, color: "cyan" },
              { shape: "line", x: 360, y: 145, x2: 470, y2: 48, beat: 0, color: "yellow" },
              { shape: "label", x: 215, y: 118, text: "115°", beat: 0, color: "pink" },
              { shape: "label", x: 430, y: 118, text: "x = ?", beat: 0, color: "green" },
              { shape: "label", x: 200, y: 185, text: "x = 180° − 115° = 65°", beat: 1, color: "green" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 2 · Level 2 Angle Reasoning",
            concept: "Two angles forming a straight line add up to 180°. A reflex angle is between 180° and 360° (360° − inner angle).",
            example: "Inner angle 60° → Reflex angle = 360° − 60° = 300°.",
          },
          beats: [
            beat("In Level 2, we solve missing angles without a protractor! Look at the straight line on the board: one side is 115 degrees."),
            beat("Because a straight line is always 180 degrees, the missing angle x equals 180 minus 115, which is 65 degrees!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["lal2-1", "115° + x = 180° (Straight line)", 1100], color: "yellow" },
            { b: 1, at: 0.2, type: ["lal2-2", "x = 180° − 115° = 65°", 1100], color: "green" },
          ],
        },
        {
          id: "l2-traps",
          pill: "2. Common Traps",
          kind: "chalkboard",
          visual: {
            kind: "compare-table",
            title: "Angle Mistakes vs Right Rule",
            pairs: [
              ["Longer arms mean a bigger angle", "Only the opening between arms matters"],
              ["Reading wrong protractor scale", "Always start from 0° on the base ray"],
            ],
          },
          textbookBox: {
            ref: "Exam Trap Check · Ch. 2",
            concept: "Extending the rays of an angle never changes its degree measure.",
          },
          beats: [
            beat("Big exam trap: drawing longer arms does NOT make an angle bigger — only the amount of turn between the two rays changes the angle!"),
            beat("And always double-check whether your angle is acute or obtuse before reading the protractor scale."),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["lal2-t1", "Trap: Longer rays ≠ bigger angle!", 1000], color: "red" },
            { b: 1, at: 0.2, type: ["lal2-t2", "Check: Acute < 90° < Obtuse < 180°", 1000], color: "green" },
          ],
        },
        {
          id: "l2-lab",
          pill: "3. Level 2 Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done with Level 2 Angles? Ready for Practice!",
          labType: "concept-explorer",
          labTitle: "Level 2 · Angle Explorer",
          labParams: { defaultA: 5, defaultB: 30 },
          beats: [beat("Explore Level 2 angle multiples, then click Done to start Practice and the Chapter Test.")],
          cues: [{ b: 0, at: 0.1, type: ["lal2-l", "🧪 Level 2 Sandbox: Lines and Angles", 900], color: "cyan" }],
        },
      ],
    },
  },

  // 3. Number Play
  {
    id: "cbse-6-maths-number-play",
    chapter: "number-play",
    title: "Number Play",
    textbookRef: "NCERT Class 6 Ganita Prakash · Ch. 3 Number Play",
    labType: "concept-explorer",
    levels: {
      "1": [
        {
          id: "l1-supercells",
          pill: "1. Supercells in Grids",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Spot the Supercell (Larger Than All Neighbours)",
            marks: [
              { shape: "rect", x: 160, y: 55, width: 110, height: 85, beat: 0, color: "cyan" },
              { shape: "label", x: 195, y: 105, text: "240", beat: 0, color: "white" },
              { shape: "rect", x: 295, y: 55, width: 110, height: 85, beat: 0, color: "green" },
              { shape: "label", x: 328, y: 105, text: "815 ★", beat: 0, color: "green" },
              { shape: "rect", x: 430, y: 55, width: 110, height: 85, beat: 0, color: "cyan" },
              { shape: "label", x: 465, y: 105, text: "590", beat: 0, color: "white" },
              { shape: "label", x: 185, y: 175, text: "815 > 240  and  815 > 590  →  Supercell!", beat: 1, color: "yellow" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 3 · Supercells",
            concept: "A cell in a number grid is a Supercell if its number is strictly greater than EVERY adjacent cell (left, right, up, down).",
            example: "In [240, 815, 590], 815 is a supercell.",
          },
          beats: [
            beat("Welcome to Number Play! A supercell is a number in a grid that is strictly bigger than every neighbour touching its sides."),
            beat("Look at the row 240, 815, 590. Since 815 is greater than both 240 and 590, 815 is a supercell! Notice that two neighbouring cells can never both be supercells."),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["np1-1", "Supercell = strictly greater than all side neighbours", 1000], color: "yellow" },
            { b: 1, at: 0.2, type: ["np1-2", "815 > 240  and  815 > 590  →  815 is a Supercell!", 1100], color: "green" },
          ],
        },
        {
          id: "l1-palindromes",
          pill: "2. Palindromes",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Reverse-and-Add Makes Palindromes!",
            marks: [
              { shape: "label", x: 120, y: 55, text: "Start:  48", beat: 0, color: "yellow" },
              { shape: "label", x: 120, y: 100, text: "Step 1:  48 + 84  =  132", beat: 0, color: "cyan" },
              { shape: "label", x: 120, y: 145, text: "Step 2: 132 + 231  =  363  ✓ Palindrome!", beat: 1, color: "green" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 3 · Palindromic Numbers",
            concept: "A palindrome reads the exact same forwards and backwards (like 121, 363, 4554). Reversing digits and adding often creates one!",
            example: "48 + 84 = 132 → 132 + 231 = 363.",
          },
          beats: [
            beat("A palindromic number reads the exact same left-to-right and right-to-left, like 363 or 1221."),
            beat("Try reverse-and-add starting with 48: 48 plus 84 equals 132. Reverse 132 to 231 and add: 132 plus 231 equals 363 — a palindrome in just two steps!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["np2-1", "Step 1: 48 + 84 = 132", 1000], color: "cyan" },
            { b: 1, at: 0.2, type: ["np2-2", "Step 2: 132 + 231 = 363 (reads same both ways!)", 1200], color: "green" },
          ],
        },
        {
          id: "l1-kaprekar",
          pill: "3. Worked Example: 6174",
          kind: "chalkboard",
          visual: { kind: "flow-diagram", title: "Kaprekar's Constant 6174", items: ["5432 − 2345 = 3087", "8730 − 0378 = 8352", "8532 − 2358 = 6174!"] },
          textbookBox: {
            ref: "NCERT Ch. 3 · Kaprekar's Magic Number 6174",
            concept: "Take any 4-digit number (not all same digits). Subtract Smallest arrangement from Largest arrangement. Repeat — you ALWAYS reach 6174!",
            example: "3524 → 3087 → 8352 → 6174.",
          },
          beats: [
            beat("Discover Indian mathematician D. R. Kaprekar's magic constant, 6174! Start with 3524. Make the largest number 5432 and smallest 2345, then subtract to get 3087."),
            beat("Repeat: 8730 minus 0378 gives 8352. One more step: 8532 minus 2358 equals 6174 — and 7641 minus 1467 stays at 6174 forever!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["np3-1", "Step 1: 5432 − 2345 = 3087", 1100], color: "yellow" },
            { b: 1, at: 0.18, type: ["np3-2", "Step 2: 8730 − 0378 = 8352", 1100], color: "cyan" },
            { b: 1, at: 0.55, type: ["np3-3", "Step 3: 8532 − 2358 = 6174 (Kaprekar Constant!)", 1100], color: "green" },
          ],
        },
        {
          id: "l1-collatz",
          pill: "4. Extra Example: Collatz",
          kind: "chalkboard",
          visual: { kind: "number-line", title: "Collatz Hailstone Rule: Even ÷ 2, Odd × 3 + 1" },
          textbookBox: {
            ref: "NCERT Ch. 3 · The Collatz Conjecture",
            concept: "If a number is even, halve it (n ÷ 2). If it is odd, triple it and add 1 (3n + 1). Every tested number eventually lands on 1!",
            example: "6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1.",
          },
          beats: [
            beat("Here is another exciting number game called the Collatz journey! Start at 6. Since 6 is even, divide by 2 to get 3."),
            beat("3 is odd, so compute 3 times 3 plus 1 equals 10. Then halve to 5, triple-plus-1 to 16, and halve down: 8, 4, 2, 1!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["np4-1", "Even: ÷ 2   |   Odd: × 3 + 1", 1000], color: "yellow" },
            { b: 1, at: 0.2, type: ["np4-2", "6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1", 1200], color: "green" },
          ],
        },
        {
          id: "l1-lab",
          pill: "5. Interactive Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done exploring Level 1 Number Play?",
          labType: "concept-explorer",
          labTitle: "Number Play · Mental Multiplication & Estimation",
          labParams: { defaultA: 12, defaultB: 6 },
          beats: [beat("Test quick mental products in the interactive lab, then click Done.")],
          cues: [{ b: 0, at: 0.1, type: ["npl1-h", "🧪 Interactive Lab: Number Play Explorer", 900], color: "pink" }],
        },
      ],
      "2": [
        {
          id: "l2-digitsum",
          pill: "1. Digit-Sum Puzzles",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Smallest 3-Digit Number With Digit Sum = 14",
            marks: [
              { shape: "rect", x: 145, y: 55, width: 105, height: 75, beat: 0, color: "yellow" },
              { shape: "label", x: 188, y: 102, text: "1", beat: 0, color: "yellow" },
              { shape: "rect", x: 295, y: 55, width: 105, height: 75, beat: 1, color: "cyan" },
              { shape: "label", x: 338, y: 102, text: "4", beat: 1, color: "cyan" },
              { shape: "rect", x: 445, y: 55, width: 105, height: 75, beat: 1, color: "green" },
              { shape: "label", x: 488, y: 102, text: "9", beat: 1, color: "green" },
              { shape: "label", x: 170, y: 170, text: "1 + 4 + 9 = 14  →  Smallest = 149!", beat: 1, color: "green" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 3 · Level 2 Digit-Sum Strategy",
            concept: "To make the SMALLEST number with a target digit sum, put the largest digits (9) on the RIGHT and the smallest non-zero digit on the LEFT!",
            example: "Digit sum 14 (3 digits) → put 9 in ones, 1 in hundreds, 4 in tens → 149.",
          },
          beats: [
            beat("Level 2 puzzle: What is the smallest 3-digit number whose digits add up to 14?"),
            beat("Put 9 in the ones place to use up as much sum as possible on the right, keep 1 in the hundreds place, and the remaining 4 goes in the tens place — giving 149!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["npl2-1", "Target: Smallest 3-digit number with sum = 14", 1000], color: "yellow" },
            { b: 1, at: 0.2, type: ["npl2-2", "1 + 4 + 9 = 14  →  Answer = 149", 1100], color: "green" },
          ],
        },
        {
          id: "l2-traps",
          pill: "2. Common Traps",
          kind: "chalkboard",
          visual: {
            kind: "compare-table",
            title: "Number Play Traps vs Right Method",
            pairs: [
              ["Starting a 4-digit number with 0", "Keep leading digit ≥ 1 (e.g. 1023)"],
              ["Using 4 identical digits in Kaprekar", "All 4 digits cannot be identical (5555→0)"],
            ],
          },
          textbookBox: { ref: "Exam Trap Check · Ch. 3", concept: "A 4-digit number cannot start with 0, and Kaprekar's 6174 rule requires at least two different digits." },
          beats: [
            beat("Remember two key exam rules: the smallest 4-digit number from 0, 1, 2, 3 is 1023 — never 0123 — because zero cannot lead!"),
            beat("And in Kaprekar's routine, avoid 4 identical digits like 5555, which immediately drops to zero."),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["npl2-t1", "Smallest 4-digit from 0,1,2,3 = 1023 (not 0123)", 1100], color: "red" },
            { b: 1, at: 0.2, type: ["npl2-t2", "Kaprekar 6174 needs ≥ 2 distinct digits", 1000], color: "green" },
          ],
        },
        {
          id: "l2-lab",
          pill: "3. Level 2 Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done with Level 2 Number Play?",
          labType: "concept-explorer",
          labTitle: "Level 2 · Number Play Sandbox",
          labParams: { defaultA: 9, defaultB: 7 },
          beats: [beat("Explore Level 2 number patterns, then click Done to start Practice.")],
          cues: [{ b: 0, at: 0.1, type: ["npl2-l", "🧪 Level 2 Sandbox: Number Play", 900], color: "cyan" }],
        },
      ],
    },
  },

  // 4. Data Handling and Presentation
  {
    id: "cbse-6-maths-data-handling-and-presentation",
    chapter: "data-handling-and-presentation",
    title: "Data Handling and Presentation",
    textbookRef: "NCERT Class 6 Ganita Prakash · Ch. 4 Data Handling and Presentation",
    labType: "concept-explorer",
    levels: {
      "1": [
        {
          id: "l1-tally",
          pill: "1. Tally Marks",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Tally Marks Bundle in Groups of 5",
            marks: [
              { shape: "line", x: 110, y: 60, x2: 110, y2: 130, beat: 0, color: "green" },
              { shape: "line", x: 130, y: 60, x2: 130, y2: 130, beat: 0, color: "green" },
              { shape: "line", x: 150, y: 60, x2: 150, y2: 130, beat: 0, color: "green" },
              { shape: "line", x: 170, y: 60, x2: 170, y2: 130, beat: 0, color: "green" },
              { shape: "line", x: 98, y: 120, x2: 182, y2: 70, beat: 0, color: "yellow" },
              { shape: "label", x: 120, y: 165, text: "1 Bundle = 5", beat: 0, color: "yellow" },
              { shape: "label", x: 340, y: 105, text: "||||/  ||||/  |||  =  5 + 5 + 3  =  13", beat: 1, color: "cyan" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 4 · Collecting & Organising Data",
            concept: "Tally marks group counts in neat bundles of 5 (4 vertical strokes + 1 diagonal cross stroke) so we can count fast without errors.",
            example: "2 bundles + 3 strokes = 5 + 5 + 3 = 13.",
          },
          beats: [
            beat("Welcome to Data Handling! When we survey a class, raw lists are messy. Tally marks organize counts into clean bundles of 5: four standing lines crossed by a fifth diagonal line."),
            beat("Two full bundles plus 3 extra strokes immediately tell us 5 plus 5 plus 3 equals 13!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["dh1-1", "1 Tally Bundle = 4 vertical + 1 diagonal = 5", 1100], color: "yellow" },
            { b: 1, at: 0.2, type: ["dh1-2", "2 bundles + 3 = 5 + 5 + 3 = 13", 1100], color: "green" },
          ],
        },
        {
          id: "l1-bargraph",
          pill: "2. Pictographs & Bar Graphs",
          kind: "chalkboard",
          visual: { kind: "bar-chart", title: "Favourite Fruit Survey (Bar Graph)", items: ["Mango", "Apple", "Banana", "Orange"] },
          textbookBox: {
            ref: "NCERT Ch. 4 · Pictographs & Bar Graphs",
            concept: "A pictograph uses a picture key (e.g., 1 icon = 10 students). A bar graph uses equal-width bars whose heights match the frequency.",
            example: "Tallest bar = Most popular choice.",
          },
          beats: [
            beat("Once data is counted, we present it visually! A pictograph uses a picture key, while a bar graph uses clean bars of equal width and equal spacing."),
            beat("Just one glance at a bar graph tells you the highest value, the lowest value, and how far apart they are!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["dh2-1", "Bar Graph: Equal bar widths + equal gaps + clear scale", 1100], color: "cyan" },
            { b: 1, at: 0.2, type: ["dh2-2", "Height of bar = Frequency (count)", 1000], color: "green" },
          ],
        },
        {
          id: "l1-ex1",
          pill: "3. Worked Example 1",
          kind: "chalkboard",
          visual: { kind: "bar-chart", title: "Books Read: 15, 25, 40, 30 (Scale: 1 unit = 5)", items: ["Mon (15)", "Tue (25)", "Wed (40)", "Thu (30)"] },
          textbookBox: {
            ref: "NCERT Ch. 4 · Choosing a Scale",
            concept: "When frequencies are multiples of 5 (15, 25, 40, 30), pick Scale: 1 unit = 5 books.",
            example: "Difference between highest (40) and lowest (15) = 40 − 15 = 25 books.",
          },
          beats: [
            beat("Let us solve Worked Example 1: A library lent 15 books on Monday, 25 on Tuesday, 40 on Wednesday, and 30 on Thursday."),
            beat("Step 1: Since every number is a multiple of 5, choose 1 unit equals 5 books. Step 2: Total books lent equals 15 plus 25 plus 40 plus 30 equals 110. Difference between Wednesday and Monday is 40 minus 15 equals 25 books!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["dhe1-1", "Scale: 1 unit = 5 books  →  Heights: 3, 5, 8, 6 units", 1100], color: "yellow" },
            { b: 1, at: 0.2, type: ["dhe1-2", "Total = 15 + 25 + 40 + 30 = 110  |  Diff = 40 − 15 = 25", 1200], color: "green" },
          ],
        },
        {
          id: "l1-lab",
          pill: "4. Interactive Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done exploring Level 1 Data Handling?",
          labType: "concept-explorer",
          labTitle: "Data Handling · Pictograph Scale Calculator (Icons × Scale)",
          labParams: { defaultA: 6, defaultB: 10 },
          beats: [beat("Try multiplying pictograph icons by the scale key in the lab, then click Done.")],
          cues: [{ b: 0, at: 0.1, type: ["dhl1-h", "🧪 Interactive Lab: Icons × Scale = Total", 900], color: "pink" }],
        },
      ],
      "2": [
        {
          id: "l2-half-icon",
          pill: "1. Half-Icons & Big Scales",
          kind: "chalkboard",
          visual: { kind: "flow-diagram", title: "Reading Half-Symbols in Pictographs", items: ["Key: 1 Icon = 10", "Half Icon = 5", "3.5 Icons = 35"] },
          textbookBox: {
            ref: "NCERT Ch. 4 · Level 2 Pictograph Precision",
            concept: "If 1 full symbol represents 10 items, then half a symbol represents 10 ÷ 2 = 5 items.",
            example: "3 full icons + 1 half icon = 30 + 5 = 35.",
          },
          beats: [
            beat("In Level 2, pictographs use half-symbols for values between multiples! If 1 full smiley equals 10 students, half a smiley equals 5 students."),
            beat("So 3 full icons plus 1 half icon equals 30 plus 5, which is 35 students!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["dhl2-1", "Key: 1 icon = 10  →  ½ icon = 5", 1100], color: "yellow" },
            { b: 1, at: 0.2, type: ["dhl2-2", "3 full + 1 half = 30 + 5 = 35 students", 1100], color: "green" },
          ],
        },
        {
          id: "l2-traps",
          pill: "2. Common Graph Traps",
          kind: "chalkboard",
          visual: {
            kind: "compare-table",
            title: "Bar Graph Mistakes vs Best Practice",
            pairs: [
              ["Forgetting to write the scale key", "Always label Scale (e.g. 1 unit = 10)"],
              ["Making bars different widths", "Keep all bar widths & gaps identical"],
            ],
          },
          textbookBox: { ref: "Exam Trap Check · Ch. 4", concept: "Always start the frequency axis at 0, label both axes, and state the scale clearly." },
          beats: [
            beat("Never forget to write the scale key and start your axis at zero — otherwise a bar graph can mislead the reader!"),
            beat("Keep every bar the exact same width with equal gaps between them for full marks."),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["dhl2-t1", "Always start Y-axis at 0 & write Scale", 1000], color: "red" },
            { b: 1, at: 0.2, type: ["dhl2-t2", "Equal bar widths + clear axis titles = Full marks!", 1000], color: "green" },
          ],
        },
        {
          id: "l2-lab",
          pill: "3. Level 2 Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done with Level 2 Data Handling?",
          labType: "concept-explorer",
          labTitle: "Level 2 · Scale Multiplier Sandbox",
          labParams: { defaultA: 8, defaultB: 5 },
          beats: [beat("Test larger bar-graph scales in the sandbox, then click Done.")],
          cues: [{ b: 0, at: 0.1, type: ["dhl2-l", "🧪 Level 2 Sandbox: Data Handling", 900], color: "cyan" }],
        },
      ],
    },
  },

  // 5. Prime Time
  {
    id: "cbse-6-maths-prime-time",
    chapter: "prime-time",
    title: "Prime Time",
    textbookRef: "NCERT Class 6 Ganita Prakash · Ch. 5 Prime Time",
    labType: "concept-explorer",
    levels: {
      "1": [
        {
          id: "l1-factors-multiples",
          pill: "1. Factors & Multiples",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Factor Pairs of 12",
            marks: [
              { shape: "rect", x: 55, y: 55, width: 160, height: 32, beat: 0, color: "green" },
              { shape: "label", x: 95, y: 112, text: "1 × 12 = 12", beat: 0, color: "green" },
              { shape: "rect", x: 270, y: 48, width: 130, height: 55, beat: 0, color: "yellow" },
              { shape: "label", x: 295, y: 125, text: "2 × 6 = 12", beat: 0, color: "yellow" },
              { shape: "rect", x: 465, y: 40, width: 110, height: 80, beat: 1, color: "cyan" },
              { shape: "label", x: 480, y: 145, text: "3 × 4 = 12", beat: 1, color: "cyan" },
              { shape: "label", x: 155, y: 185, text: "All factors of 12:  1,  2,  3,  4,  6,  12", beat: 1, color: "pink" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 5 · Factors & Multiples",
            concept: "A factor divides a number exactly with zero remainder. A multiple is obtained by multiplying a number by 1, 2, 3 …",
            example: "Factors of 12 = 1, 2, 3, 4, 6, 12 · Multiples of 12 = 12, 24, 36 …",
          },
          beats: [
            beat("Welcome to Prime Time! Factors of a number divide it evenly with no remainder. Look at the rectangle pairs for 12: 1 times 12, 2 times 6, and 3 times 4."),
            beat("So 12 has 6 factors: 1, 2, 3, 4, 6, and 12. Multiples go the other way — skip-counting by 12 gives 12, 24, 36, 48 endlessly!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["pt1-1", "Factors of 12: 1, 2, 3, 4, 6, 12 (finite)", 1100], color: "yellow" },
            { b: 1, at: 0.2, type: ["pt1-2", "Multiples of 12: 12, 24, 36, 48 ... (infinite)", 1100], color: "green" },
          ],
        },
        {
          id: "l1-primes",
          pill: "2. Prime vs Composite",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Prime Numbers Have Exactly 2 Factors (1 and Itself)",
            marks: [
              { shape: "circle", x: 100, y: 90, r: 30, beat: 0, color: "green" },
              { shape: "label", x: 92, y: 97, text: "2", beat: 0, color: "green" },
              { shape: "circle", x: 195, y: 90, r: 30, beat: 0, color: "green" },
              { shape: "label", x: 187, y: 97, text: "3", beat: 0, color: "green" },
              { shape: "circle", x: 290, y: 90, r: 30, beat: 0, color: "green" },
              { shape: "label", x: 282, y: 97, text: "5", beat: 0, color: "green" },
              { shape: "circle", x: 385, y: 90, r: 30, beat: 1, color: "green" },
              { shape: "label", x: 377, y: 97, text: "7", beat: 1, color: "green" },
              { shape: "circle", x: 480, y: 90, r: 30, beat: 1, color: "green" },
              { shape: "label", x: 468, y: 97, text: "11", beat: 1, color: "green" },
              { shape: "circle", x: 575, y: 90, r: 30, beat: 1, color: "green" },
              { shape: "label", x: 563, y: 97, text: "13", beat: 1, color: "green" },
              { shape: "label", x: 145, y: 165, text: "2 is the ONLY even prime!  1 is neither.", beat: 1, color: "yellow" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 5 · Prime & Composite Numbers",
            concept: "A prime number has EXACTLY 2 factors: 1 and itself (2, 3, 5, 7, 11, 13 …). A composite number has more than 2 factors (4, 6, 8, 9 …).",
            example: "1 has only 1 factor, so 1 is NEITHER prime nor composite!",
          },
          beats: [
            beat("A prime number has exactly two factors: 1 and itself — like 2, 3, 5, 7, 11, and 13. Composite numbers have three or more factors, like 4, 6, 8, and 9."),
            beat("Remember two golden facts: 2 is the ONLY even prime number, and 1 is NEITHER prime nor composite!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["pt2-1", "Primes: 2, 3, 5, 7, 11, 13, 17, 19, 23 ...", 1100], color: "green" },
            { b: 1, at: 0.2, type: ["pt2-2", "1 = neither prime nor composite · 2 = only even prime", 1100], color: "yellow" },
          ],
        },
        {
          id: "l1-factor-tree",
          pill: "3. Worked Example: Factor Tree",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Prime Factor Tree of 36",
            marks: [
              { shape: "circle", x: 360, y: 36, r: 22, beat: 0, color: "yellow" },
              { shape: "label", x: 348, y: 42, text: "36", beat: 0, color: "yellow" },
              { shape: "line", x: 342, y: 54, x2: 260, y2: 92, beat: 0, color: "cyan" },
              { shape: "line", x: 378, y: 54, x2: 460, y2: 92, beat: 0, color: "cyan" },
              { shape: "circle", x: 250, y: 102, r: 20, beat: 0, color: "cyan" },
              { shape: "label", x: 243, y: 108, text: "4", beat: 0, color: "cyan" },
              { shape: "circle", x: 470, y: 102, r: 20, beat: 0, color: "cyan" },
              { shape: "label", x: 463, y: 108, text: "9", beat: 0, color: "cyan" },
              { shape: "line", x: 238, y: 120, x2: 195, y2: 158, beat: 1, color: "green" },
              { shape: "line", x: 262, y: 120, x2: 305, y2: 158, beat: 1, color: "green" },
              { shape: "line", x: 458, y: 120, x2: 415, y2: 158, beat: 1, color: "green" },
              { shape: "line", x: 482, y: 120, x2: 525, y2: 158, beat: 1, color: "green" },
              { shape: "label", x: 188, y: 180, text: "2", beat: 1, color: "green" },
              { shape: "label", x: 298, y: 180, text: "2", beat: 1, color: "green" },
              { shape: "label", x: 408, y: 180, text: "3", beat: 1, color: "green" },
              { shape: "label", x: 518, y: 180, text: "3", beat: 1, color: "green" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 5 · Prime Factorisation",
            concept: "Every composite number can be broken down into a unique product of prime numbers!",
            example: "36 = 4 × 9 = 2 × 2 × 3 × 3.",
          },
          beats: [
            beat("Let us build a prime factor tree for 36! Split 36 into any two factors, say 4 times 9."),
            beat("Neither 4 nor 9 is prime yet, so split 4 into 2 times 2 and split 9 into 3 times 3. Every leaf is prime: 36 equals 2 times 2 times 3 times 3!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["pt3-1", "Step 1: 36 = 4 × 9", 1000], color: "yellow" },
            { b: 1, at: 0.2, type: ["pt3-2", "Step 2: 36 = 2 × 2 × 3 × 3 (all prime!)", 1200], color: "green" },
          ],
        },
        {
          id: "l1-divisibility",
          pill: "4. Extra Example: Divisibility",
          kind: "chalkboard",
          visual: { kind: "flow-diagram", title: "Fast Divisibility Tests", items: ["By 2: Even end", "By 5: Ends 0 or 5", "By 3 or 9: Sum digits"] },
          textbookBox: {
            ref: "NCERT Ch. 5 · Divisibility Rules",
            concept: "Test 4,725: ends in 5 (divisible by 5); digit sum 4+7+2+5 = 18 (divisible by both 3 and 9!).",
          },
          beats: [
            beat("Let us test 4,725 without doing long division! It ends in 5, so it is divisible by 5, and not by 2 or 10."),
            beat("Now add its digits: 4 plus 7 plus 2 plus 5 equals 18. Since 18 is divisible by 3 and by 9, 4,725 is divisible by 3, 5, and 9!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["pt4-1", "4,725 ends in 5 → Divisible by 5", 1000], color: "cyan" },
            { b: 1, at: 0.2, type: ["pt4-2", "4 + 7 + 2 + 5 = 18 → Divisible by 3 and 9!", 1200], color: "green" },
          ],
        },
        {
          id: "l1-lab",
          pill: "5. Interactive Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done exploring Level 1 Prime Time?",
          labType: "concept-explorer",
          labTitle: "Prime Time · Factor Pair Builder",
          labParams: { defaultA: 6, defaultB: 6 },
          beats: [beat("Build composite products from factor pairs in the lab, then click Done.")],
          cues: [{ b: 0, at: 0.1, type: ["ptl1-h", "🧪 Interactive Lab: Factor Pair Explorer", 900], color: "pink" }],
        },
      ],
      "2": [
        {
          id: "l2-coprime",
          pill: "1. Co-Primes & Prime Checks",
          kind: "chalkboard",
          visual: { kind: "concept-map", title: "Co-Prime Pair: 8 and 15", items: ["8 = 2 × 2 × 2", "15 = 3 × 5", "No common prime!", "Common factor = 1"] },
          textbookBox: {
            ref: "NCERT Ch. 5 · Level 2 Co-Prime Numbers",
            concept: "Two numbers are co-prime if their ONLY common factor is 1 — even if neither number is prime itself!",
            example: "8 (composite) and 15 (composite) are co-prime!",
          },
          beats: [
            beat("In Level 2, meet co-prime numbers! Look at 8 and 15. Neither 8 nor 15 is prime."),
            beat("Yet 8 equals 2 times 2 times 2, and 15 equals 3 times 5. They share zero prime factors, so their only common factor is 1 — making 8 and 15 co-prime!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["ptl2-1", "8 = 2 × 2 × 2   |   15 = 3 × 5", 1100], color: "yellow" },
            { b: 1, at: 0.2, type: ["ptl2-2", "Only common factor = 1  →  8 and 15 are Co-Prime!", 1200], color: "green" },
          ],
        },
        {
          id: "l2-traps",
          pill: "2. Common Prime Traps",
          kind: "chalkboard",
          visual: {
            kind: "compare-table",
            title: "Prime Time Traps vs Right Rule",
            pairs: [
              ["Thinking 1 is a prime number", "1 has only 1 factor (needs 2!)"],
              ["Thinking all odd numbers are prime", "9, 15, 21, 25, 27 are odd composites"],
            ],
          },
          textbookBox: { ref: "Exam Trap Check · Ch. 5", concept: "Never list 1 as a prime, and always check odd numbers like 9, 15, 21, 27, 51 (= 3 × 17) before calling them prime!" },
          beats: [
            beat("Watch out for sneaky composite odd numbers like 27, 51, and 91! 51 is 3 times 17, and 91 is 7 times 13."),
            beat("Always test divisibility by 2, 3, 5, and 7 before declaring a number under 100 prime!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["ptl2-t1", "Sneaky Composites: 51 = 3 × 17 · 91 = 7 × 13", 1100], color: "red" },
            { b: 1, at: 0.2, type: ["ptl2-t2", "Test primes 2, 3, 5, 7 for any number < 100", 1100], color: "green" },
          ],
        },
        {
          id: "l2-lab",
          pill: "3. Level 2 Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done with Level 2 Prime Time?",
          labType: "concept-explorer",
          labTitle: "Level 2 · Prime Product Sandbox",
          labParams: { defaultA: 7, defaultB: 13 },
          beats: [beat("Test products of primes like 7 times 13 in the sandbox, then click Done.")],
          cues: [{ b: 0, at: 0.1, type: ["ptl2-l", "🧪 Level 2 Sandbox: Prime Time", 900], color: "cyan" }],
        },
      ],
    },
  },

  // 6. Perimeter and Area
  {
    id: "cbse-6-maths-perimeter-and-area",
    chapter: "perimeter-and-area",
    title: "Perimeter and Area",
    textbookRef: "NCERT Class 6 Ganita Prakash · Ch. 6 Perimeter and Area (pp. 129–150)",
    labType: "area-perimeter-grid",
    levels: {
      "1": [
        {
          id: "l1-perimeter",
          pill: "1. Perimeter Walk",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Walk All Around the Boundary (12 cm × 8 cm)",
            marks: [
              { shape: "rect", x: 145, y: 48, width: 250, height: 115, beat: 0, color: "yellow" },
              { shape: "label", x: 245, y: 38, text: "l = 12 cm", beat: 0, color: "yellow" },
              { shape: "label", x: 408, y: 110, text: "b = 8 cm", beat: 0, color: "pink" },
              { shape: "label", x: 245, y: 186, text: "12 cm", beat: 1, color: "yellow" },
              { shape: "label", x: 65, y: 110, text: "8 cm", beat: 1, color: "pink" },
              { shape: "label", x: 495, y: 95, text: "P = 2 × (12 + 8)", beat: 1, color: "green" },
              { shape: "label", x: 495, y: 130, text: "P = 40 cm", beat: 1, color: "green" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 6 pp. 129–130 · Perimeter of Rectangle & Square",
            concept: "Perimeter is the total distance around the outer boundary. Rectangle: P = 2 × (l + b). Square: P = 4 × side.",
            example: "l = 12 cm, b = 8 cm → P = 2 × (12 + 8) = 40 cm.",
          },
          beats: [
            beat("Welcome to Perimeter and Area! Perimeter means walking all the way around the outside edge of a closed shape."),
            beat("For a 12 centimetre by 8 centimetre rectangle, one half-walk is 12 plus 8 equals 20 centimetres. Double it for both halves: Perimeter equals 2 times 20, which is 40 centimetres!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["pa1-1", "Perimeter = Total boundary distance", 1000], color: "yellow" },
            { b: 1, at: 0.2, type: ["pa1-2", "P = 2 × (l + b) = 2 × (12 + 8) = 40 cm", 1200], color: "green" },
          ],
        },
        {
          id: "l1-area-grid",
          pill: "2. Area = Unit Squares",
          kind: "chalkboard",
          visual: { kind: "area-grid", title: "Area Counts Every Unit Square Inside!" },
          textbookBox: {
            ref: "NCERT Ch. 6 pp. 134–136 · Area of Rectangle & Square",
            concept: "Area measures the flat surface covered INSIDE a shape in square units (sq cm or sq m). Rectangle: Area = l × b. Square: Area = side × side.",
            example: "6 cm × 4 cm → Area = 24 sq cm.",
          },
          beats: [
            beat("While perimeter is the fence around the outside, Area is the floor space inside — counted in unit squares!"),
            beat("A rectangle with 6 squares across and 4 rows down holds 6 times 4 equals 24 square units. Always write square centimetres or square metres for area!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["pa2-1", "Area of Rectangle = Length × Breadth (l × b)", 1100], color: "cyan" },
            { b: 1, at: 0.2, type: ["pa2-2", "Area = 6 × 4 = 24 sq cm  (Area of Square = side²)", 1200], color: "green" },
          ],
        },
        {
          id: "l1-fencing-ex",
          pill: "3. Worked Example 1 (Fencing)",
          kind: "chalkboard",
          visual: { kind: "flow-diagram", title: "NCERT p. 132 Q4 · Park Fencing Cost", items: ["l=150m, b=120m", "P = 2×270 = 540 m", "540 × ₹40 = ₹21,600"] },
          textbookBox: {
            ref: "NCERT Ch. 6 p. 132 Q4 · Park Fencing",
            concept: "Find the cost of fencing a rectangular park of length 150 m and breadth 120 m at ₹40 per metre.",
            example: "P = 540 m → Cost = 540 × ₹40 = ₹21,600.",
          },
          beats: [
            beat("Let us solve Textbook Example 1: A rectangular park is 150 metres long and 120 metres wide. Find the cost of fencing it at 40 rupees per metre."),
            beat("Step 1: Fencing goes along the boundary, so find Perimeter: 2 times 150 plus 120 equals 2 times 270 equals 540 metres. Step 2: Multiply 540 by 40 rupees — 54 times 4 is 216, add two zeros: 21,600 rupees!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["pae1-1", "Step 1: P = 2 × (150 + 120) = 540 m", 1100], color: "yellow" },
            { b: 1, at: 0.2, type: ["pae1-2", "Step 2: Cost = 540 × ₹40 = ₹21,600", 1200], color: "green" },
          ],
        },
        {
          id: "l1-triangle-cut",
          pill: "4. Extra Example: Triangle Area",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Diagonal Sandwich Cut: Triangle = ½ Rectangle!",
            marks: [
              { shape: "rect", x: 165, y: 42, width: 220, height: 120, beat: 0, color: "cyan" },
              { shape: "line", x: 165, y: 162, x2: 385, y2: 42, beat: 1, color: "yellow" },
              { shape: "label", x: 255, y: 188, text: "base = 6 cm", beat: 0, color: "cyan" },
              { shape: "label", x: 95, y: 108, text: "4 cm", beat: 0, color: "pink" },
              { shape: "label", x: 430, y: 85, text: "Rectangle = 6 × 4 = 24", beat: 0, color: "cyan" },
              { shape: "label", x: 430, y: 125, text: "Triangle = ½ × 24 = 12 sq cm", beat: 1, color: "green" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 6 p. 142 · Area of a Triangle",
            concept: "Cutting any rectangle along its diagonal produces two equal triangles, so each triangle has Area = ½ × (base × height).",
            example: "6 cm × 4 cm rectangle → Triangle area = ½ × 24 = 12 sq cm.",
          },
          beats: [
            beat("Look at NCERT page 142: slice a 6 centimetre by 4 centimetre rectangle diagonally like a sandwich!"),
            beat("The full rectangle has area 24 square centimetres. Since both triangles are identical halves, each triangle has area half of 24, which is 12 square centimetres!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["pae2-1", "Full Rectangle = 6 × 4 = 24 sq cm", 1000], color: "cyan" },
            { b: 1, at: 0.2, type: ["pae2-2", "Triangle Area = ½ × 24 = 12 sq cm", 1100], color: "green" },
          ],
        },
        {
          id: "l1-lab",
          pill: "5. Interactive Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done exploring the Area & Perimeter Grid Lab?",
          labType: "area-perimeter-grid",
          labTitle: "Perimeter & Area · Live Rectangle Builder",
          labParams: { defaultA: 6, defaultB: 4 },
          beats: [beat("Adjust Length and Breadth in the Interactive Grid Lab to see how shapes with the same perimeter can have different areas, then click Done!")],
          cues: [{ b: 0, at: 0.1, type: ["pal1-h", "🧪 Interactive Lab: Perimeter vs Area Explorer", 900], color: "pink" }],
        },
      ],
      "2": [
        {
          id: "l2-missing-side",
          pill: "1. Missing Side Detective",
          kind: "chalkboard",
          visual: { kind: "flow-diagram", title: "Half-Perimeter Shortcut (NCERT p. 132 Q1)", items: ["P = 36 cm, b = 7 cm", "Half P = 36 ÷ 2 = 18", "l = 18 − 7 = 11 cm"] },
          textbookBox: {
            ref: "NCERT Ch. 6 p. 132 · Reverse Perimeter Problem",
            concept: "If Perimeter P and breadth b are given, use Half-Perimeter: l + b = P ÷ 2, so l = (P ÷ 2) − b.",
            example: "P = 36 cm, b = 7 cm → l = 18 − 7 = 11 cm.",
          },
          beats: [
            beat("Level 2 reverse challenge! A rectangle has perimeter 36 centimetres and breadth 7 centimetres. What is its length?"),
            beat("Use the half-perimeter shortcut: half of 36 is 18 centimetres, which equals length plus breadth. Subtract 7 from 18 to get length equals 11 centimetres!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["pal2-1", "Step 1: l + b = P ÷ 2 = 36 ÷ 2 = 18 cm", 1100], color: "yellow" },
            { b: 1, at: 0.2, type: ["pal2-2", "Step 2: l = 18 − 7 = 11 cm", 1100], color: "green" },
          ],
        },
        {
          id: "l2-traps",
          pill: "2. The Unit Trap",
          kind: "chalkboard",
          visual: {
            kind: "compare-table",
            title: "Perimeter vs Area Traps",
            pairs: [
              ["Writing cm for Area", "Area is ALWAYS sq cm or sq m"],
              ["Same perimeter = same area", "5×3 has Area 15, 4×4 has Area 16!"],
            ],
          },
          textbookBox: { ref: "Exam Trap Check · Ch. 6", concept: "Same perimeter does NOT guarantee the same area! A square always encloses the maximum area for a fixed perimeter." },
          beats: [
            beat("Watch out for the two biggest Chapter 6 traps: never mix up centimetres for perimeter with square centimetres for area!"),
            beat("And remember the wire mystery: a 5 by 3 rectangle and a 4 by 4 square both have perimeter 16, yet the square gives 16 square units instead of 15!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["pal2-t1", "Perimeter → cm / m   |   Area → sq cm / sq m", 1100], color: "red" },
            { b: 1, at: 0.2, type: ["pal2-t2", "Fixed wire → Square gives MAXIMUM area!", 1100], color: "green" },
          ],
        },
        {
          id: "l2-lab",
          pill: "3. Level 2 Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done with Level 2 Area & Perimeter Lab?",
          labType: "area-perimeter-grid",
          labTitle: "Level 2 · Fixed Perimeter Max-Area Sandbox",
          labParams: { defaultA: 4, defaultB: 4 },
          beats: [beat("Compare 5×3 against 4×4 in the Level 2 Grid Lab, then click Done to unlock Practice and the Chapter Test!")],
          cues: [{ b: 0, at: 0.1, type: ["pal2-l", "🧪 Level 2 Sandbox: Perimeter & Area", 900], color: "cyan" }],
        },
      ],
    },
  },

  // 7. Fractions
  {
    id: "cbse-6-maths-fractions",
    chapter: "fractions",
    title: "Fractions",
    textbookRef: "NCERT Class 6 Ganita Prakash · Ch. 7 Fractions",
    labType: "fraction-explorer",
    levels: {
      "1": [
        {
          id: "l1-meaning",
          pill: "1. Equal Parts & Fractions",
          kind: "chalkboard",
          visual: { kind: "fraction-bar", title: "Fraction = Equal Parts Shaded ÷ Total Equal Parts" },
          textbookBox: {
            ref: "NCERT Ch. 7 · Fractional Units & Equal Shares",
            concept: "In a fraction a/b, the denominator (bottom) tells how many EQUAL parts make 1 whole, and the numerator (top) counts how many parts we take.",
            example: "3/5 means 3 equal parts out of 5.",
          },
          beats: [
            beat("Welcome to Fractions! When 1 whole roti or chocolate bar is cut into equal pieces, each piece is a fractional unit."),
            beat("In 3 over 5, the bottom number 5 is the denominator — total equal parts in one whole. The top number 3 is the numerator — how many parts are shaded!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["fr1-1", "Fraction = Numerator (parts taken) / Denominator (equal parts)", 1100], color: "yellow" },
            { b: 1, at: 0.2, type: ["fr1-2", "3/5 = 3 equal parts out of 5  (= 60%)", 1100], color: "green" },
          ],
        },
        {
          id: "l1-equiv",
          pill: "2. Equivalent Fractions",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Same Amount, Different Cuts: 1/2 = 2/4 = 3/6",
            marks: [
              { shape: "rect", x: 100, y: 38, width: 220, height: 32, beat: 0, color: "green" },
              { shape: "rect", x: 320, y: 38, width: 220, height: 32, beat: 0, color: "white" },
              { shape: "label", x: 565, y: 60, text: "1/2", beat: 0, color: "green" },
              { shape: "rect", x: 100, y: 88, width: 110, height: 32, beat: 0, color: "yellow" },
              { shape: "rect", x: 210, y: 88, width: 110, height: 32, beat: 0, color: "yellow" },
              { shape: "rect", x: 320, y: 88, width: 220, height: 32, beat: 0, color: "white" },
              { shape: "label", x: 565, y: 110, text: "2/4", beat: 0, color: "yellow" },
              { shape: "rect", x: 100, y: 138, width: 220, height: 32, beat: 1, color: "cyan" },
              { shape: "rect", x: 320, y: 138, width: 220, height: 32, beat: 1, color: "white" },
              { shape: "label", x: 565, y: 160, text: "3/6", beat: 1, color: "cyan" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 7 · Equivalent Fractions & Simplest Form",
            concept: "Multiplying or dividing BOTH numerator and denominator by the same non-zero number keeps the fraction's value unchanged.",
            example: "1/2 = 2/4 = 3/6 = 4/8.",
          },
          beats: [
            beat("Look at the three bars on the board: 1/2, 2/4, and 3/6 all cover the exact same half of the bar!"),
            beat("That is why multiplying top and bottom by the same number gives an equivalent fraction — and dividing by their common factor brings a fraction to simplest form."),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["fr2-1", "1/2 = (1×2)/(2×2) = 2/4 = 3/6", 1100], color: "yellow" },
            { b: 1, at: 0.2, type: ["fr2-2", "Simplest form: 12/18 ÷ 6 = 2/3", 1100], color: "green" },
          ],
        },
        {
          id: "l1-add-ex",
          pill: "3. Worked Example: Addition",
          kind: "chalkboard",
          visual: { kind: "flow-diagram", title: "Brahmagupta's Fraction Addition", items: ["2/3 + 1/4", "Common Denom = 12", "8/12 + 3/12 = 11/12"] },
          textbookBox: {
            ref: "NCERT Ch. 7 · Brahmagupta's Method",
            concept: "To add or subtract unlike fractions, first convert both into equivalent fractions with the SAME denominator!",
            example: "2/3 + 1/4 = 8/12 + 3/12 = 11/12.",
          },
          beats: [
            beat("Let us solve Worked Example 1 using Brahmagupta's method: Add 2 over 3 plus 1 over 4."),
            beat("Step 1: Make both denominators 12. Two-thirds becomes 8 over 12, and one-fourth becomes 3 over 12. Step 2: Add the numerators: 8 plus 3 equals 11 over 12!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["fre1-1", "Step 1: 2/3 = 8/12   and   1/4 = 3/12", 1100], color: "yellow" },
            { b: 1, at: 0.2, type: ["fre1-2", "Step 2: 8/12 + 3/12 = 11/12", 1100], color: "green" },
          ],
        },
        {
          id: "l1-lab",
          pill: "4. Interactive Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done exploring the Fraction Bar Lab?",
          labType: "fraction-explorer",
          labTitle: "Fractions · Live Equal-Parts Explorer",
          labParams: { defaultA: 3, defaultB: 6 },
          beats: [beat("Test equivalent fractions like 1/2, 2/4, and 3/6 in the Fraction Explorer, then click Done!")],
          cues: [{ b: 0, at: 0.1, type: ["frl1-h", "🧪 Interactive Lab: Fraction Bar Explorer", 900], color: "pink" }],
        },
      ],
      "2": [
        {
          id: "l2-mixed",
          pill: "1. Mixed ↔ Improper",
          kind: "chalkboard",
          visual: { kind: "flow-diagram", title: "Converting Mixed Numbers", items: ["2 whole = 8/4", "Add 3/4", "2¾ = 11/4"] },
          textbookBox: {
            ref: "NCERT Ch. 7 · Level 2 Mixed Fractions",
            concept: "To convert a mixed fraction to improper: (Whole × Denominator + Numerator) / Denominator.",
            example: "2¾ = (2 × 4 + 3) / 4 = 11/4.",
          },
          beats: [
            beat("In Level 2, convert cleanly between mixed and improper fractions! How many quarters are in 2 and 3 quarters?"),
            beat("Two whole cakes make 2 times 4 equals 8 quarters. Add the 3 extra quarters: 8 plus 3 equals 11 quarters, or 11 over 4!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["frl2-1", "2¾ = (2 × 4 + 3) / 4", 1100], color: "yellow" },
            { b: 1, at: 0.2, type: ["frl2-2", "2¾ = 11/4   (and 11 ÷ 4 = 2 remainder 3)", 1200], color: "green" },
          ],
        },
        {
          id: "l2-traps",
          pill: "2. Fraction Traps",
          kind: "chalkboard",
          visual: {
            kind: "compare-table",
            title: "Fraction Mistakes vs Right Rule",
            pairs: [
              ["Adding denominators: 1/2 + 1/3 = 2/5", "Use common denominator: 3/6 + 2/6 = 5/6"],
              ["Bigger denominator = bigger piece", "1/8 is SMALLER than 1/4!"],
            ],
          },
          textbookBox: { ref: "Exam Trap Check · Ch. 7", concept: "Never add denominators directly, and remember that cutting a cake into MORE pieces makes each piece SMALLER!" },
          beats: [
            beat("Huge exam trap: NEVER add denominators! One-half plus one-third is NOT two-fifths — convert to sixths: 3/6 plus 2/6 equals 5/6!"),
            beat("And remember: 1/8 is smaller than 1/4 because sharing 1 pizza among 8 friends gives smaller slices than sharing among 4!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["frl2-t1", "Trap: 1/2 + 1/3 ≠ 2/5  →  Correct = 5/6", 1100], color: "red" },
            { b: 1, at: 0.2, type: ["frl2-t2", "Compare unit fractions: 1/4 > 1/8", 1000], color: "green" },
          ],
        },
        {
          id: "l2-lab",
          pill: "3. Level 2 Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done with Level 2 Fractions?",
          labType: "fraction-explorer",
          labTitle: "Level 2 · Fraction Comparison Sandbox",
          labParams: { defaultA: 5, defaultB: 8 },
          beats: [beat("Compare 1/4 vs 1/8 and 5/8 in the Fraction Explorer, then click Done!")],
          cues: [{ b: 0, at: 0.1, type: ["frl2-l", "🧪 Level 2 Sandbox: Fractions", 900], color: "cyan" }],
        },
      ],
    },
  },

  // 8. Playing with Constructions
  {
    id: "cbse-6-maths-playing-with-constructions",
    chapter: "playing-with-constructions",
    title: "Playing with Constructions",
    textbookRef: "NCERT Class 6 Ganita Prakash · Ch. 8 Playing with Constructions",
    labType: "circle-radius-slider",
    levels: {
      "1": [
        {
          id: "l1-compass-circle",
          pill: "1. Compass & Circles",
          kind: "chalkboard",
          visual: { kind: "circle-pi", title: "Drawing Exact Circles With a Compass" },
          textbookBox: {
            ref: "NCERT Ch. 8 · Artwork With Compass & Ruler",
            concept: "A compass keeps the distance between its metal tip (centre) and pencil tip fixed at the exact radius r.",
            example: "Radius = 4 cm → Diameter = 8 cm.",
          },
          beats: [
            beat("Welcome to Playing with Constructions! A compass is our precision tool for drawing perfect circles and equal-distance arcs."),
            beat("Place the metal tip firmly at the centre dot and open the pencil to the exact radius — say 4 centimetres — then spin smoothly without letting the hinge slip!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["pc1-1", "Compass opening = Radius (r) from centre to edge", 1100], color: "yellow" },
            { b: 1, at: 0.2, type: ["pc1-2", "r = 4 cm  →  Diameter d = 2 × 4 = 8 cm", 1100], color: "green" },
          ],
        },
        {
          id: "l1-rect-construct",
          pill: "2. Constructing a Rectangle",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Constructing Rectangle ABCD (6 cm × 4 cm)",
            marks: [
              { shape: "line", x: 160, y: 155, x2: 460, y2: 155, beat: 0, color: "yellow" },
              { shape: "label", x: 285, y: 185, text: "Step 1: Base AB = 6 cm", beat: 0, color: "yellow" },
              { shape: "line", x: 160, y: 155, x2: 160, y2: 45, beat: 0, color: "cyan" },
              { shape: "line", x: 460, y: 155, x2: 460, y2: 45, beat: 0, color: "cyan" },
              { shape: "label", x: 475, y: 105, text: "90° (4 cm)", beat: 0, color: "cyan" },
              { shape: "line", x: 160, y: 45, x2: 460, y2: 45, beat: 1, color: "green" },
              { shape: "line", x: 160, y: 155, x2: 460, y2: 45, beat: 1, color: "pink" },
              { shape: "label", x: 240, y: 32, text: "Step 3: Join CD = 6 cm", beat: 1, color: "green" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 8 · Constructing Squares & Rectangles",
            concept: "A rectangle has opposite sides equal AND all four corners equal to 90°. Its two diagonals are ALWAYS equal in length!",
            example: "Base AB = 6 cm, perpendiculars AD = BC = 4 cm, join CD.",
          },
          beats: [
            beat("Let us construct a 6 centimetre by 4 centimetre rectangle cleanly! Step 1: Draw base AB equals 6 centimetres with a ruler. Step 2: Erect exact 90 degree perpendiculars at A and B and mark 4 centimetres with your compass."),
            beat("Step 3: Join the top points C and D. Bonus check: measure both diagonals AC and BD with your compass — in a true rectangle, they are always equal!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["pc2-1", "Step 1: Base AB = 6 cm  |  Step 2: 90° sides = 4 cm", 1100], color: "cyan" },
            { b: 1, at: 0.2, type: ["pc2-2", "Step 3: Join CD  →  Check: Diagonal AC = Diagonal BD!", 1200], color: "green" },
          ],
        },
        {
          id: "l1-lab",
          pill: "3. Interactive Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done exploring the Compass Circle Lab?",
          labType: "circle-radius-slider",
          labTitle: "Playing with Constructions · Compass Radius Explorer",
          labParams: { defaultA: 5, defaultB: 2 },
          beats: [beat("Adjust the compass radius slider to see how radius controls diameter and circumference, then click Done!")],
          cues: [{ b: 0, at: 0.1, type: ["pcl1-h", "🧪 Interactive Lab: Compass Circle Explorer", 900], color: "pink" }],
        },
      ],
      "2": [
        {
          id: "l2-equidistant",
          pill: "1. Equal-Distance Arcs",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Finding a Point Equidistant from A and B",
            marks: [
              { shape: "line", x: 180, y: 145, x2: 500, y2: 145, beat: 0, color: "cyan" },
              { shape: "circle", x: 180, y: 145, r: 6, beat: 0, color: "yellow" },
              { shape: "circle", x: 500, y: 145, r: 6, beat: 0, color: "yellow" },
              { shape: "label", x: 170, y: 175, text: "A", beat: 0, color: "yellow" },
              { shape: "label", x: 495, y: 175, text: "B", beat: 0, color: "yellow" },
              { shape: "line", x: 180, y: 145, x2: 340, y2: 45, beat: 1, color: "green" },
              { shape: "line", x: 500, y: 145, x2: 340, y2: 45, beat: 1, color: "green" },
              { shape: "circle", x: 340, y: 45, r: 7, beat: 1, color: "pink" },
              { shape: "label", x: 355, y: 50, text: "P (PA = PB!)", beat: 1, color: "pink" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 8 · Level 2 Intersecting Arcs",
            concept: "Using the SAME compass radius from A and from B creates an intersection point P at equal distance from both (PA = PB).",
            example: "This constructs an exact isosceles or equilateral triangle!",
          },
          beats: [
            beat("In Level 2, see how compass arcs build roof peaks and equilateral triangles! Open your compass to the exact same radius from A and from B."),
            beat("Where the two arcs cross at point P, distance PA equals distance PB — guaranteeing perfect symmetry without guessing!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["pcl2-1", "Arc from A (radius r) + Arc from B (same radius r)", 1100], color: "yellow" },
            { b: 1, at: 0.2, type: ["pcl2-2", "Intersection P satisfies PA = PB = r!", 1100], color: "green" },
          ],
        },
        {
          id: "l2-lab",
          pill: "2. Level 2 Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done with Level 2 Constructions?",
          labType: "circle-radius-slider",
          labTitle: "Level 2 · Precision Compass Sandbox",
          labParams: { defaultA: 8, defaultB: 2 },
          beats: [beat("Test larger compass radii in the Level 2 sandbox, then click Done!")],
          cues: [{ b: 0, at: 0.1, type: ["pcl2-l", "🧪 Level 2 Sandbox: Constructions", 900], color: "cyan" }],
        },
      ],
    },
  },

  // 9. Symmetry
  {
    id: "cbse-6-maths-symmetry",
    chapter: "symmetry",
    title: "Symmetry",
    textbookRef: "NCERT Class 6 Ganita Prakash · Ch. 9 Symmetry",
    labType: "concept-explorer",
    levels: {
      "1": [
        {
          id: "l1-line-sym",
          pill: "1. Line Symmetry",
          kind: "chalkboard",
          visual: { kind: "shapes-gallery", title: "Lines of Symmetry in Flat Shapes" },
          textbookBox: {
            ref: "NCERT Ch. 9 · Line (Reflection) Symmetry",
            concept: "A line of symmetry folds a shape into two EXACT matching halves. Rectangle = 2, Equilateral Triangle = 3, Square = 4, Circle = infinitely many!",
            example: "Capital letters A, M, T, U, V have 1 vertical line of symmetry.",
          },
          beats: [
            beat("Welcome to Symmetry! If you can fold a figure along a line so both halves match edge-for-edge like a mirror, that fold is a line of symmetry."),
            beat("Count them carefully: a rectangle has 2 lines of symmetry, an equilateral triangle has 3, a square has 4, and a circle has infinitely many!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["sy1-1", "Line of Symmetry = Mirror fold matching both halves", 1100], color: "yellow" },
            { b: 1, at: 0.2, type: ["sy1-2", "Rectangle = 2 · Eq. Triangle = 3 · Square = 4 · Circle = ∞", 1200], color: "green" },
          ],
        },
        {
          id: "l1-rot-sym",
          pill: "2. Rotational Symmetry",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Rotational Symmetry: Order & Angle of Rotation",
            marks: [
              { shape: "rect", x: 150, y: 50, width: 100, height: 100, beat: 0, color: "green" },
              { shape: "circle", x: 200, y: 100, r: 5, beat: 0, color: "yellow" },
              { shape: "label", x: 120, y: 182, text: "Square: Order = 4 (90°)", beat: 0, color: "green" },
              { shape: "label", x: 355, y: 78, text: "Angle of Rotation = 360° ÷ Order", beat: 1, color: "yellow" },
              { shape: "label", x: 355, y: 125, text: "Hexagon (Order 6) → 360° ÷ 6 = 60°", beat: 1, color: "cyan" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 9 · Rotational Symmetry",
            concept: "If a shape looks identical after turning by less than 360°, it has rotational symmetry. Angle of Rotation = 360° ÷ Order.",
            example: "Square: Order 4, Angle 90° · Regular Hexagon: Order 6, Angle 60°.",
          },
          beats: [
            beat("Spin a pinwheel or a square around its centre! A square matches itself 4 times in one full 360 degree turn — at 90, 180, 270, and 360 degrees."),
            beat("Use the clean formula: Angle of rotation equals 360 degrees divided by the order. For a regular hexagon of order 6, 360 divided by 6 equals 60 degrees!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["sy2-1", "Formula: Angle of Rotation = 360° ÷ Order", 1100], color: "yellow" },
            { b: 1, at: 0.2, type: ["sy2-2", "Square: 360° ÷ 4 = 90°  |  Hexagon: 360° ÷ 6 = 60°", 1200], color: "green" },
          ],
        },
        {
          id: "l1-lab",
          pill: "3. Interactive Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done exploring Level 1 Symmetry?",
          labType: "concept-explorer",
          labTitle: "Symmetry · Rotation Turns Explorer",
          labParams: { defaultA: 4, defaultB: 90 },
          beats: [beat("Check that Order × Angle always equals 360 degrees in the lab, then click Done!")],
          cues: [{ b: 0, at: 0.1, type: ["syl1-h", "🧪 Interactive Lab: Order × Angle = 360°", 900], color: "pink" }],
        },
      ],
      "2": [
        {
          id: "l2-traps",
          pill: "1. Rectangle Diagonal Trap",
          kind: "chalkboard",
          visual: {
            kind: "compare-table",
            title: "Symmetry Traps vs True Rule",
            pairs: [
              ["Rectangle diagonal is a symmetry line", "Fold a sheet diagonally — corners miss!"],
              ["Letter Z has line symmetry", "Z has 0 lines, but Order 2 rotation (180°)"],
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 9 · Level 2 Classic Exam Trap",
            concept: "A non-square rectangle has ONLY 2 lines of symmetry (horizontal & vertical) — NOT its diagonals! Letters S and Z have rotational symmetry of order 2 but 0 lines of symmetry.",
          },
          beats: [
            beat("Watch out for the most famous Class 6 Symmetry trap: if you fold a rectangular notebook page along its diagonal, the corners do NOT match! So a rectangle has only 2 lines of symmetry, not 4."),
            beat("And letters like S and Z have zero lines of symmetry, yet turning them 180 degrees upside down gives the exact same letter — rotational order 2!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["syl2-1", "Trap: Rectangle diagonal is NOT a line of symmetry!", 1100], color: "red" },
            { b: 1, at: 0.2, type: ["syl2-2", "Letters S, Z, Parallelogram → 0 lines, Order 2 rotation", 1100], color: "green" },
          ],
        },
        {
          id: "l2-lab",
          pill: "2. Level 2 Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done with Level 2 Symmetry?",
          labType: "concept-explorer",
          labTitle: "Level 2 · Symmetry Angle Sandbox",
          labParams: { defaultA: 6, defaultB: 60 },
          beats: [beat("Test regular polygon rotation angles in the sandbox, then click Done!")],
          cues: [{ b: 0, at: 0.1, type: ["syl2-l", "🧪 Level 2 Sandbox: Symmetry", 900], color: "cyan" }],
        },
      ],
    },
  },

  // 10. The Other Side of Zero
  {
    id: "cbse-6-maths-the-other-side-of-zero",
    chapter: "the-other-side-of-zero",
    title: "The Other Side of Zero",
    textbookRef: "NCERT Class 6 Ganita Prakash · Ch. 10 The Other Side of Zero",
    labType: "concept-explorer",
    levels: {
      "1": [
        {
          id: "l1-belas-lift",
          pill: "1. Bela's Lift & Negatives",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Bela's Building: Floors Above & Below Ground (0)",
            marks: [
              { shape: "rect", x: 165, y: 22, width: 110, height: 168, beat: 0, color: "cyan" },
              { shape: "label", x: 202, y: 48, text: "+2", beat: 0, color: "green" },
              { shape: "label", x: 202, y: 80, text: "+1", beat: 0, color: "green" },
              { shape: "label", x: 192, y: 112, text: "0 (Ground)", beat: 0, color: "yellow" },
              { shape: "label", x: 202, y: 144, text: "−1", beat: 1, color: "pink" },
              { shape: "label", x: 202, y: 176, text: "−2", beat: 1, color: "pink" },
              { shape: "label", x: 335, y: 85, text: "Start at +2, go down 4 floors:", beat: 1, color: "yellow" },
              { shape: "label", x: 335, y: 125, text: "(+2) + (−4) = −2", beat: 1, color: "pink" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 10 · Bela's Building of Fun",
            concept: "Integers include positive numbers (+1, +2 …), zero (0), and negative numbers (−1, −2 …) below zero.",
            example: "Start at +2, press −4 → land at −2.",
          },
          beats: [
            beat("Welcome to The Other Side of Zero! Think of Bela's building: ground floor is 0, floors above are +1 and +2, and basement floors below ground are −1 and −2."),
            beat("If you start at floor +2 and ride down 4 floors, you pass +1, 0, −1, and land at floor −2. That means +2 plus −4 equals −2!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["oz1-1", "Integers: ... −3, −2, −1, 0, +1, +2, +3 ...", 1100], color: "yellow" },
            { b: 1, at: 0.2, type: ["oz1-2", "(+2) + (−4) = −2  (2 floors below ground)", 1100], color: "green" },
          ],
        },
        {
          id: "l1-tokens",
          pill: "2. Token Zero Pairs",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Zero Pairs: (+1) + (−1) = 0",
            marks: [
              { shape: "circle", x: 130, y: 85, r: 22, beat: 0, color: "green" },
              { shape: "label", x: 121, y: 92, text: "+", beat: 0, color: "green" },
              { shape: "circle", x: 195, y: 85, r: 22, beat: 0, color: "pink" },
              { shape: "label", x: 188, y: 92, text: "−", beat: 0, color: "pink" },
              { shape: "label", x: 245, y: 92, text: "= 0  (Zero Pair!)", beat: 0, color: "yellow" },
              { shape: "label", x: 115, y: 158, text: "Example: (+4) + (−7) → 4 zero pairs cancel → −3 left!", beat: 1, color: "cyan" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 10 · Token Model for Adding Integers",
            concept: "One positive token (+) and one negative token (−) cancel each other to make 0 (a zero pair).",
            example: "(+4) + (−7) = −3.",
          },
          beats: [
            beat("The token model makes integer addition effortless! One positive green token and one negative pink token cancel out to make zero."),
            beat("So for +4 plus −7, four positive tokens cancel four negative tokens, leaving exactly 3 negative tokens: the answer is −3!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["oz2-1", "(+1) + (−1) = 0  (Zero Pair cancels!)", 1100], color: "yellow" },
            { b: 1, at: 0.2, type: ["oz2-2", "(+4) + (−7) = −3", 1000], color: "green" },
          ],
        },
        {
          id: "l1-lab",
          pill: "3. Interactive Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done exploring Level 1 Integers?",
          labType: "concept-explorer",
          labTitle: "The Other Side of Zero · Integer Steps Explorer",
          labParams: { defaultA: 4, defaultB: 2 },
          beats: [beat("Practice integer step sizes in the lab, then click Done!")],
          cues: [{ b: 0, at: 0.1, type: ["ozl1-h", "🧪 Interactive Lab: Integers Explorer", 900], color: "pink" }],
        },
      ],
      "2": [
        {
          id: "l2-sub",
          pill: "1. Subtracting Negatives",
          kind: "chalkboard",
          visual: { kind: "flow-diagram", title: "Subtracting an Integer = Adding Its Opposite", items: ["(+3) − (−5)", "Flip −(−5) to +5", "3 + 5 = +8!"] },
          textbookBox: {
            ref: "NCERT Ch. 10 · Level 2 Integer Subtraction",
            concept: "Subtracting a negative number moves UP the lift (same as adding a positive): a − (−b) = a + b.",
            example: "(+3) − (−5) = 3 + 5 = +8.",
          },
          beats: [
            beat("Level 2 mastery: How do we compute +3 minus −5? Think of Bela's lift: how many floors UP do you climb to go from −5 to +3?"),
            beat("5 floors up to reach 0, plus 3 more to reach +3 equals 8 floors! So subtracting −5 is the exact same as adding +5: 3 plus 5 equals +8!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["ozl2-1", "Rule: a − (−b) = a + b", 1000], color: "yellow" },
            { b: 1, at: 0.2, type: ["ozl2-2", "(+3) − (−5) = 3 + 5 = +8", 1100], color: "green" },
          ],
        },
        {
          id: "l2-traps",
          pill: "2. Negative Comparison Trap",
          kind: "chalkboard",
          visual: {
            kind: "compare-table",
            title: "Integer Traps vs Number Line Rule",
            pairs: [
              ["Thinking −10 is bigger than −2", "−2 is to the RIGHT of −10, so −2 > −10!"],
              ["Thinking 0 is smaller than −1", "0 is GREATER than every negative number!"],
            ],
          },
          textbookBox: { ref: "Exam Trap Check · Ch. 10", concept: "On the number line, numbers ALWAYS increase as you move RIGHT: −10 < −2 < 0 < +2." },
          beats: [
            beat("Watch out for the #1 integer trap: −2 is GREATER than −10! Think of temperature: −2 degrees is warmer than −10 degrees!"),
            beat("And zero is always greater than every negative number."),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["ozl2-t1", "Trap: −10 < −2 < 0  (Further right = Greater!)", 1100], color: "red" },
            { b: 1, at: 0.2, type: ["ozl2-t2", "0 > −1 > −2 > −10", 1000], color: "green" },
          ],
        },
        {
          id: "l2-lab",
          pill: "3. Level 2 Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done with Level 2 Integers?",
          labType: "concept-explorer",
          labTitle: "Level 2 · Integer Mastery Sandbox",
          labParams: { defaultA: 5, defaultB: 3 },
          beats: [beat("Test Level 2 integer combinations, then click Done to unlock Practice and the Chapter Test!")],
          cues: [{ b: 0, at: 0.1, type: ["ozl2-l", "🧪 Level 2 Sandbox: Integers", 900], color: "cyan" }],
        },
      ],
    },
  },
];

// Chapter-specific NCERT Textbook Extra Worked Examples & Real-Life Applications (for full 12-18 min real-teacher pacing)
const EXTRA_STEPS = {
  "patterns-in-mathematics": {
    exTitle: "Extra Worked Example · Square & Triangular Patterns",
    exRef: "NCERT Ch. 1 · Ganita Prakash Practice",
    exVisual: {
      kind: "board-scene",
      title: "Step-by-Step: Find the 7th Square & 5th Triangular Number",
      marks: [
        { shape: "label", x: 36, y: 40, text: "Question: Find 1 + 3 + 5 + 7 + 9 + 11 + 13 without adding one by one!", beat: 0, color: "yellow" },
        { shape: "label", x: 36, y: 84, text: "Step 1: Count how many odd numbers -> 7 odd numbers", beat: 1, color: "cyan" },
        { shape: "label", x: 36, y: 128, text: "Step 2: Apply the Square Rule -> 7 × 7 = 49", beat: 2, color: "green" },
        { shape: "label", x: 36, y: 172, text: "Bonus: 5th Triangular Number = 1 + 2 + 3 + 4 + 5 = 15", beat: 3, color: "pink" },
      ],
    },
    exBeats: [
      beat("Let us now work through a classic NCERT exam problem together, slowly and carefully. Suppose you are asked to find the sum of 1 plus 3 plus 5 plus 7 plus 9 plus 11 plus 13, without adding them one by one."),
      beat("Take a calm breath and look at the pattern first. Every single number here is a consecutive odd number starting from 1. Let us count how many odd numbers we have: 1, 2, 3, 4, 5, 6, and 7 odd numbers in total."),
      beat("Now apply the rule we proved visually on the chalkboard earlier. The sum of the first 7 odd numbers is simply 7 squared, which is 7 times 7, equal to 49. You did not even need to add seven numbers!"),
      beat("Let us also check a second quick example: what is the 5th triangular number? Just add the first 5 counting numbers: 1 plus 2 plus 3 plus 4 plus 5, which gives 15 dots arranged in a neat triangle."),
    ],
    summaryTitle: "Chapter 1 Summary & Teacher Checkpoint",
    summaryBeats: [
      beat("Before we finish this chapter, let us pause and review the big ideas we learned in Patterns in Mathematics, just like we do at the end of a real class."),
      beat("First, always look at the jump between neighbouring numbers to discover the rule behind counting, odd, even, square, triangular, and Virahanka numbers."),
      beat("Second, remember the two visual miracles: adding consecutive odd numbers always builds a perfect square, and adding two neighbouring triangular numbers also builds a square."),
      beat("Take your time to replay any step if you want to watch the drawing again, and then try the practice questions with full confidence!"),
    ],
  },
  "lines-and-angles": {
    exTitle: "Extra Worked Example · Clock Hands & Angle Types",
    exRef: "NCERT Ch. 2 · Ganita Prakash Practice",
    exVisual: {
      kind: "board-scene",
      title: "Clock Hands: Finding Angles at 3:00, 4:00, and 6:00",
      marks: [
        { shape: "circle", x: 130, y: 105, r: 62, beat: 0, color: "cyan" },
        { shape: "line", x: 130, y: 105, x2: 130, y2: 52, beat: 0, color: "yellow" },
        { shape: "line", x: 130, y: 105, x2: 182, y2: 105, beat: 1, color: "green" },
        { shape: "label", x: 230, y: 65, text: "3:00 -> Quarter turn = 90° (Right Angle)", beat: 1, color: "green" },
        { shape: "label", x: 230, y: 112, text: "4:00 -> 4 × 30° = 120° (Obtuse Angle)", beat: 2, color: "pink" },
        { shape: "label", x: 230, y: 158, text: "6:00 -> Half turn = 180° (Straight Angle)", beat: 3, color: "yellow" },
      ],
    },
    exBeats: [
      beat("Let us solve a favourite NCERT textbook question using a real wall clock. A full circle around the clock is 360 degrees, and it is divided equally into 12 hours."),
      beat("That means each hour step on the clock is 360 divided by 12, which is 30 degrees. At 3 o'clock, the hands are 3 hours apart, so 3 times 30 equals 90 degrees, a perfect right angle."),
      beat("Now let the clock move to 4 o'clock. The hands are 4 hours apart: 4 times 30 equals 120 degrees. Because 120 degrees is more than 90 and less than 180, it is an obtuse angle."),
      beat("Finally, at 6 o'clock, the two hands point in exact opposite directions, forming a straight line of 180 degrees. Always check the turn of the rays, not the length of the clock hands!"),
    ],
    summaryTitle: "Chapter 2 Summary & Teacher Checkpoint",
    summaryBeats: [
      beat("Let us take a calm moment to revise everything we mastered in Lines and Angles."),
      beat("A point has an exact location, a line segment has two fixed endpoints, a ray starts at one point and goes forever one way, and a line extends forever in both directions."),
      beat("Angles measure the amount of turn between two rays: acute is less than 90 degrees, right is exactly 90 degrees, obtuse is between 90 and 180 degrees, straight is 180 degrees, and reflex is more than 180 degrees."),
      beat("When using a protractor, always place the centre on the vertex, align zero on one ray, and read the scale that starts at zero. Great work!"),
    ],
  },
  "number-play": {
    exTitle: "Extra Worked Example · Palindromes & Supercells",
    exRef: "NCERT Ch. 3 · Ganita Prakash Practice",
    exVisual: {
      kind: "board-scene",
      title: "Reverse-and-Add Palindrome Builder",
      marks: [
        { shape: "label", x: 40, y: 42, text: "Start with 48  ->  Reverse is 84", beat: 0, color: "yellow" },
        { shape: "label", x: 40, y: 88, text: "Step 1: 48 + 84 = 132  (Not a palindrome yet)", beat: 1, color: "cyan" },
        { shape: "label", x: 40, y: 134, text: "Step 2: 132 + 231 = 363  (Reads same both ways!)", beat: 2, color: "green" },
        { shape: "label", x: 40, y: 178, text: "Supercell rule: Greater than ALL its immediate neighbours!", beat: 3, color: "pink" },
      ],
    },
    exBeats: [
      beat("Let us play with one of the most enjoyable puzzles from NCERT Chapter 3: building a palindrome number using the reverse-and-add method. Let us start with the number 48."),
      beat("First, reverse the digits of 48 to get 84. Now add them carefully: 48 plus 84 equals 132. Read 132 backwards: it is 231, so it is not a palindrome yet."),
      beat("No problem! Let us repeat the exact same step with 132. Reverse 132 to get 231, and add them: 132 plus 231 equals 363. Read 363 forward and backward — it is 363 both ways!"),
      beat("Remember our Supercell rule too: a cell in a grid is a supercell only if it is strictly greater than every single neighbour touching it. Take your time checking all sides!"),
    ],
    summaryTitle: "Chapter 3 Summary & Teacher Checkpoint",
    summaryBeats: [
      beat("Let us pause and review the exciting ideas from Number Play."),
      beat("Numbers tell stories when we compare neighbours in supercells, spot digit sums, and read palindromes forward and backward."),
      beat("We also explored Kaprekar's magic constant 6174 for 4-digit numbers and Collatz sequences where even numbers halve and odd numbers become 3n plus 1."),
      beat("In maths, curiosity and careful checking go hand in hand. Replay any step whenever you like, then try the practice questions!"),
    ],
  },
  "data-handling-and-presentation": {
    exTitle: "Extra Worked Example · Reading a Bar Graph Scale",
    exRef: "NCERT Ch. 4 · Ganita Prakash Practice",
    exVisual: {
      kind: "board-scene",
      title: "School Library Books Borrowed (Scale: 1 unit = 5 books)",
      marks: [
        { shape: "label", x: 36, y: 38, text: "Scale: 1 unit height = 5 books", beat: 0, color: "yellow" },
        { shape: "label", x: 36, y: 82, text: "Monday bar = 6 units -> 6 × 5 = 30 books", beat: 1, color: "green" },
        { shape: "label", x: 36, y: 126, text: "Tuesday bar = 4 units -> 4 × 5 = 20 books", beat: 2, color: "cyan" },
        { shape: "label", x: 36, y: 170, text: "Difference = 30 − 20 = 10 more books on Monday!", beat: 3, color: "pink" },
      ],
    },
    exBeats: [
      beat("Let us walk through a real NCERT bar graph question step by step. Suppose a school library draws a bar graph where 1 unit on the vertical axis represents 5 books."),
      beat("Look carefully at the Monday bar: it reaches 6 units high. Do not just say 6 books! Always multiply by the scale: 6 times 5 equals 30 books borrowed on Monday."),
      beat("Next, look at the Tuesday bar: it reaches 4 units high. Multiply by the scale again: 4 times 5 equals 20 books borrowed on Tuesday."),
      beat("Now if the question asks how many more books were borrowed on Monday than Tuesday, we simply subtract: 30 minus 20 equals 10 more books. Reading the scale first prevents every mistake!"),
    ],
    summaryTitle: "Chapter 4 Summary & Teacher Checkpoint",
    summaryBeats: [
      beat("Let us review the three powerful tools from Data Handling and Presentation."),
      beat("First, tally marks group counts into neat bundles of five so we never lose track while collecting raw data."),
      beat("Second, pictographs use picture symbols with a key, and bar graphs use equal-width bars with equal gaps and a clear numerical scale."),
      beat("Always check the key or scale before answering any data question. You are ready for the practice quiz!"),
    ],
  },
  "prime-time": {
    exTitle: "Extra Worked Example · Prime Factorisation & Co-Primes",
    exRef: "NCERT Ch. 5 · Ganita Prakash Practice",
    exVisual: {
      kind: "board-scene",
      title: "Factor Tree of 60 -> Unique Prime DNA",
      marks: [
        { shape: "label", x: 40, y: 40, text: "Split 60 = 6 × 10", beat: 0, color: "yellow" },
        { shape: "label", x: 40, y: 86, text: "Split 6 = 2 × 3  and  10 = 2 × 5", beat: 1, color: "cyan" },
        { shape: "label", x: 40, y: 132, text: "Prime Factorisation: 60 = 2 × 2 × 3 × 5", beat: 2, color: "green" },
        { shape: "label", x: 40, y: 176, text: "Check: 2 × 2 = 4,  4 × 3 = 12,  12 × 5 = 60 ✓", beat: 3, color: "pink" },
      ],
    },
    exBeats: [
      beat("Let us build a factor tree together for the number 60, taking each split calmly one step at a time. We can split 60 into 6 times 10."),
      beat("Are 6 and 10 prime numbers? Not yet! So we split both of them further: 6 splits into 2 times 3, and 10 splits into 2 times 5."),
      beat("Now check every leaf at the bottom: 2, 3, 2, and 5 are all prime numbers. Writing them in order gives 60 equals 2 times 2 times 3 times 5."),
      beat("Always do a quick multiplication check at the end: 2 times 2 is 4, 4 times 3 is 12, and 12 times 5 is 60! Even if you started with 4 times 15, you would get the exact same prime factors."),
    ],
    summaryTitle: "Chapter 5 Summary & Teacher Checkpoint",
    summaryBeats: [
      beat("Let us pause and revise the key ideas of Prime Time."),
      beat("Factors divide a number exactly with zero remainder, while multiples are made by multiplying the number by 1, 2, 3, and so on."),
      beat("A prime number has exactly two factors: 1 and itself. Remember that 1 is neither prime nor composite, and 2 is the only even prime number!"),
      beat("Every composite number has a unique prime factorisation, and two numbers are co-prime when their only common factor is 1."),
    ],
  },
  "perimeter-and-area": {
    exTitle: "Extra Worked Example · Fencing Cost vs Grass Turf Cost",
    exRef: "NCERT Ch. 6 · Ganita Prakash Practice",
    exVisual: {
      kind: "board-scene",
      title: "School Garden: 12 m × 8 m (Fence vs Grass)",
      marks: [
        { shape: "rect", x: 46, y: 38, width: 170, height: 110, beat: 0, color: "green" },
        { shape: "label", x: 105, y: 30, text: "12 m", beat: 0, color: "yellow" },
        { shape: "label", x: 226, y: 98, text: "8 m", beat: 0, color: "yellow" },
        { shape: "label", x: 280, y: 62, text: "Fence = Perimeter = 2 × (12 + 8) = 40 m", beat: 1, color: "cyan" },
        { shape: "label", x: 280, y: 108, text: "Grass = Area = 12 × 8 = 96 sq. m", beat: 2, color: "green" },
        { shape: "label", x: 280, y: 154, text: "Cost: Fence @ ₹25/m = ₹1,000 | Grass @ ₹10/sq.m = ₹960", beat: 3, color: "pink" },
      ],
    },
    exBeats: [
      beat("Let us solve a real-life school garden problem that combines both perimeter and area. Imagine a rectangular garden that is 12 metres long and 8 metres wide."),
      beat("First, we want to put a wire fence all around the boundary. Boundary always means perimeter: 2 times 12 plus 8, which is 2 times 20, equal to 40 metres of fencing."),
      beat("Second, we want to lay green grass over the entire inside surface. Inside surface always means area: length times breadth, which is 12 times 8, equal to 96 square metres."),
      beat("Now notice the cost calculation: fencing at 25 rupees per metre costs 40 times 25, or 1000 rupees, while grass at 10 rupees per square metre costs 96 times 10, or 960 rupees. Always match metres to perimeter and square metres to area!"),
    ],
    summaryTitle: "Chapter 6 Summary & Teacher Checkpoint",
    summaryBeats: [
      beat("Let us take a moment to review Perimeter and Area before moving to practice."),
      beat("Perimeter is the total distance around the outer boundary of a closed shape: 2 times length plus breadth for a rectangle, and 4 times side for a square."),
      beat("Area is the amount of flat surface inside the shape: length times breadth for a rectangle, side times side for a square, and half of the enclosing rectangle for a triangle."),
      beat("Remember that two shapes can have the exact same perimeter and still have completely different areas!"),
    ],
  },
  "fractions": {
    exTitle: "Extra Worked Example · Adding Unlike Fractions (Brahmagupta Method)",
    exRef: "NCERT Ch. 7 · Ganita Prakash Practice",
    exVisual: {
      kind: "board-scene",
      title: "Adding 1/3 + 1/4 Step by Step",
      marks: [
        { shape: "label", x: 40, y: 40, text: "Problem: Add  1/3 + 1/4", beat: 0, color: "yellow" },
        { shape: "label", x: 40, y: 86, text: "Step 1: Common denominator of 3 and 4 is 12", beat: 1, color: "cyan" },
        { shape: "label", x: 40, y: 132, text: "Step 2: 1/3 = 4/12   and   1/4 = 3/12", beat: 2, color: "green" },
        { shape: "label", x: 40, y: 176, text: "Step 3: 4/12 + 3/12 = 7/12  (Never add denominators!)", beat: 3, color: "pink" },
      ],
    },
    exBeats: [
      beat("Let us carefully add two fractions with different denominators: one-third plus one-fourth. Never add the bottom numbers directly, because thirds and fourths are different-sized pieces!"),
      beat("Step 1 is to find a common denominator so both fractions use the exact same slice size. The smallest common multiple of 3 and 4 is 12."),
      beat("Step 2: convert both fractions to twelfths. Multiply top and bottom of one-third by 4 to get 4 twelfths. Multiply top and bottom of one-fourth by 3 to get 3 twelfths."),
      beat("Step 3: now that the slice sizes match, simply add the numerators! 4 twelfths plus 3 twelfths equals 7 twelfths. Clean, exact, and easy to check!"),
    ],
    summaryTitle: "Chapter 7 Summary & Teacher Checkpoint",
    summaryBeats: [
      beat("Let us pause and review the big ideas we learned in Fractions."),
      beat("A fraction represents equal parts of a whole: the denominator tells the total equal parts, and the numerator tells how many parts we take."),
      beat("Equivalent fractions look different but hold the exact same value when we multiply or divide both numerator and denominator by the same non-zero number."),
      beat("When adding or subtracting unlike fractions, always convert them to a common denominator first using Brahmagupta's method."),
    ],
  },
  "playing-with-constructions": {
    exTitle: "Extra Worked Example · Constructing a 6 cm × 4 cm Rectangle",
    exRef: "NCERT Ch. 8 · Ganita Prakash Practice",
    exVisual: {
      kind: "board-scene",
      title: "Compass & Ruler Construction: Rectangle ABCD",
      marks: [
        { shape: "line", x: 80, y: 148, x2: 280, y2: 148, beat: 0, color: "yellow" },
        { shape: "label", x: 165, y: 170, text: "AB = 6 cm", beat: 0, color: "yellow" },
        { shape: "line", x: 80, y: 148, x2: 80, y2: 52, beat: 1, color: "cyan" },
        { shape: "line", x: 280, y: 148, x2: 280, y2: 52, beat: 2, color: "cyan" },
        { shape: "line", x: 80, y: 52, x2: 280, y2: 52, beat: 3, color: "green" },
        { shape: "label", x: 340, y: 95, text: "Check: All 4 angles = 90° & Diagonals AC = BD ✓", beat: 3, color: "pink" },
      ],
    },
    exBeats: [
      beat("Let us walk calmly through constructing a neat 6 centimetre by 4 centimetre rectangle using a ruler, compass, and protractor. First, draw the base segment AB of exact length 6 centimetres."),
      beat("Second, place your protractor at point A and mark a 90 degree right angle straight up. Use your compass opened to 4 centimetres to mark point D on that upright line."),
      beat("Third, repeat the exact same step at point B: draw a 90 degree upright line and mark point C at 4 centimetres with your compass."),
      beat("Finally, join C to D with your ruler! Do the smart carpenter's check: measure both diagonals AC and BD — if they are equal, your rectangle is perfectly square-cornered!"),
    ],
    summaryTitle: "Chapter 8 Summary & Teacher Checkpoint",
    summaryBeats: [
      beat("Let us review our geometry toolbox from Playing with Constructions."),
      beat("A compass keeps a fixed radius from the centre, which is why every point on a circle is at the exact same distance from the centre."),
      beat("To construct accurate squares and rectangles, we combine exact side lengths with 90 degree right angles and check that the opposite sides and diagonals are equal."),
      beat("Keep your pencil sharp and your compass screw tight for neat, crystal-clear geometric drawings!"),
    ],
  },
  "symmetry": {
    exTitle: "Extra Worked Example · Lines of Symmetry vs Rotational Order",
    exRef: "NCERT Ch. 9 · Ganita Prakash Practice",
    exVisual: {
      kind: "board-scene",
      title: "Comparing Square, Rectangle & Equilateral Triangle",
      marks: [
        { shape: "label", x: 36, y: 42, text: "Square:  4 lines of symmetry  |  Rotational order = 4 (90°)", beat: 0, color: "green" },
        { shape: "label", x: 36, y: 88, text: "Rectangle:  2 lines of symmetry  |  Rotational order = 2 (180°)", beat: 1, color: "cyan" },
        { shape: "label", x: 36, y: 134, text: "Equilateral Triangle:  3 lines  |  Rotational order = 3 (120°)", beat: 2, color: "yellow" },
        { shape: "label", x: 36, y: 178, text: "Rule: Smallest Angle of Rotation = 360° ÷ Order", beat: 3, color: "pink" },
      ],
    },
    exBeats: [
      beat("Let us compare three classic shapes side by side so you never mix them up in exams. First, look at a square: it has 4 lines of symmetry and rotational symmetry of order 4, matching itself every 90 degrees."),
      beat("Second, look at a rectangle whose sides are unequal: it has only 2 lines of symmetry — vertical and horizontal, NOT the diagonals — and rotational symmetry of order 2, matching every 180 degrees."),
      beat("Third, look at an equilateral triangle with all three sides equal: it has 3 lines of symmetry and rotational symmetry of order 3, matching every 120 degrees."),
      beat("Notice the golden formula at the bottom: the smallest angle of rotation is always 360 degrees divided by the order of symmetry. Check it: 360 divided by 3 is 120, and 360 divided by 4 is 90!"),
    ],
    summaryTitle: "Chapter 9 Summary & Teacher Checkpoint",
    summaryBeats: [
      beat("Let us review the two kinds of symmetry we explored in Chapter 9."),
      beat("Reflection symmetry happens when a fold line divides a figure into two exact mirror halves that overlap perfectly."),
      beat("Rotational symmetry happens when turning a figure around its centre makes it look identical more than once during a full 360 degree turn."),
      beat("Look around you at rangoli patterns, flowers, and ceiling fans — symmetry is everywhere in everyday life!"),
    ],
  },
  "the-other-side-of-zero": {
    exTitle: "Extra Worked Example · Elevator Floors & Temperature Changes",
    exRef: "NCERT Ch. 10 · Ganita Prakash Practice",
    exVisual: {
      kind: "board-scene",
      title: "Real-Life Integers: Building Lift & Winter Temperature",
      marks: [
        { shape: "label", x: 36, y: 42, text: "Lift Problem: Start at Floor +4, go down 7 floors", beat: 0, color: "yellow" },
        { shape: "label", x: 36, y: 88, text: "Calculation: (+4) + (−7) = −3  (Basement Level 3!)", beat: 1, color: "cyan" },
        { shape: "label", x: 36, y: 134, text: "Temperature: Shimla is −2°C, rises by +6°C", beat: 2, color: "green" },
        { shape: "label", x: 36, y: 178, text: "New Temperature: (−2) + (+6) = +4°C ✓", beat: 3, color: "pink" },
      ],
    },
    exBeats: [
      beat("Let us solve two everyday integer problems using Bela's Building of Fun from NCERT Chapter 10. Suppose you get into a lift at Floor plus 4, and you press the button to go down 7 floors."),
      beat("Going down 4 floors brings you to the ground floor, zero. You still have 3 more floors to go down below zero, so plus 4 plus minus 7 lands you on Basement Floor minus 3!"),
      beat("Now let us try a winter temperature problem. Suppose the morning temperature in Shimla is minus 2 degrees Celsius, and by afternoon it warms up by 6 degrees."),
      beat("Start at minus 2 on the thermometer and move 6 steps upward: 2 steps bring you to zero, and 4 more steps bring you to plus 4 degrees Celsius. Visualizing the number line makes integers effortless!"),
    ],
    summaryTitle: "Chapter 10 Summary & Teacher Checkpoint",
    summaryBeats: [
      beat("Let us pause and review everything we discovered in The Other Side of Zero."),
      beat("Integers include all positive numbers, zero, and all negative numbers. Positive and negative numbers are exact opposites: plus 5 plus minus 5 always equals zero."),
      beat("On the number line, numbers always increase as you move right, so minus 2 is greater than minus 10, and zero is greater than every negative number."),
      beat("Remember that subtracting a negative number is the same as adding its positive inverse. You are ready for the practice quiz!"),
    ],
  },
};

function expandStepForRealTeacherPacing(step, chTitle) {
  if (step.kind === "interactive-lab") {
    const existing = step.beats || [];
    if (existing.length >= 3) return step;
    return {
      ...step,
      beats: [
        ...existing,
        beat(`Take your time experimenting in this interactive ${chTitle} lab. Try changing the values slowly and notice how the result responds on the screen.`),
        beat("Whenever you feel comfortable with what you observed, click the Done button below to continue to the next part of our lesson."),
      ],
    };
  }
  const origBeats = step.beats || [];
  if (origBeats.length >= 4) return step;

  const b0 = origBeats[0] || beat(`Let us explore ${step.pill} carefully step by step.`);
  const b1 = origBeats[1];
  const tbConcept = step.textbookBox?.concept;
  const tbExample = step.textbookBox?.example;
  const tipText = step.tip;

  const newBeats = [b0];
  if (tbConcept) {
    newBeats.push(beat(`Let us read the NCERT textbook idea slowly so it sinks in clearly: ${tbConcept}`));
  } else {
    newBeats.push(beat(`Look closely at the chalkboard diagram and take a moment to notice how each step connects cleanly to the next.`));
  }
  if (b1) {
    newBeats.push(b1);
  }
  if (tbExample && tipText) {
    newBeats.push(beat(`Check this textbook example: ${tbExample} And remember this teacher tip: ${tipText}`));
  } else if (tbExample) {
    newBeats.push(beat(`Let us verify this with the textbook example on our board: ${tbExample}`));
  } else if (tipText) {
    newBeats.push(beat(`Here is an important teacher tip to keep in mind for your exams: ${tipText}`));
  } else {
    newBeats.push(beat(`Pause for a second, read the equation written on the board, and make sure every single step makes sense before we move ahead.`));
  }

  // Spread board-scene marks evenly across the expanded beats (0..newBeats.length-1) so drawings unfold calmly
  let visual = step.visual;
  if (visual && visual.kind === "board-scene" && Array.isArray(visual.marks) && visual.marks.length > 0) {
    const n = visual.marks.length;
    const totalB = newBeats.length;
    visual = {
      ...visual,
      marks: visual.marks.map((m, idx) => ({
        ...m,
        beat: Math.min(totalB - 1, Math.floor((idx * totalB) / n)),
      })),
    };
  }

  // Remap cue beat indices cleanly
  const cues = (step.cues || []).map((c, idx) => ({
    ...c,
    b: Math.min(newBeats.length - 1, idx === 0 ? 0 : Math.min(newBeats.length - 1, c.b + 1)),
  }));

  return { ...step, visual, beats: newBeats, cues };
}

for (const ch of CHAPTERS) {
  const extra = EXTRA_STEPS[ch.chapter];
  const l1Expanded = ch.levels["1"].map((st) => expandStepForRealTeacherPacing(st, ch.title));
  if (extra) {
    const labIdx = l1Expanded.findIndex((st) => st.kind === "interactive-lab");
    const extraStep = {
      id: "l1-extra-worked-example",
      pill: `${labIdx > 0 ? labIdx + 1 : l1Expanded.length + 1}. Extra Worked Example`,
      kind: "chalkboard",
      visual: extra.exVisual,
      textbookBox: {
        ref: extra.exRef,
        concept: "Read the question calmly, identify the right rule, solve step by step, and always verify your final answer.",
      },
      beats: extra.exBeats,
      cues: [
        { b: 0, at: 0.15, type: ["ex-1", "Step 1: Read & identify the rule", 1100], color: "yellow" },
        { b: 2, at: 0.2, type: ["ex-2", "Step 2: Calculate & verify the answer ✓", 1200], color: "green" },
      ],
    };
    if (labIdx >= 0) l1Expanded.splice(labIdx, 0, extraStep);
    else l1Expanded.push(extraStep);
  }

  const l2Expanded = ch.levels["2"].map((st) => expandStepForRealTeacherPacing(st, ch.title));
  if (extra) {
    l2Expanded.push({
      id: "l2-teacher-summary",
      pill: `${l2Expanded.length + 1}. Chapter Summary`,
      kind: "chalkboard",
      visual: {
        kind: "concept-map",
        title: extra.summaryTitle,
        items: ["Core Definitions", "Visual Proofs", "Worked Examples", "Exam Traps"],
      },
      textbookBox: {
        ref: ch.textbookRef,
        concept: "Review every key rule calmly before starting your practice questions.",
      },
      beats: extra.summaryBeats,
      cues: [
        { b: 0, at: 0.15, type: ["sum-1", `✓ Completed: ${ch.title}`, 1100], color: "green" },
        { b: 3, at: 0.2, type: ["sum-2", "Ready for Practice & Chapter Test!", 1100], color: "yellow" },
      ],
    });
  }

  const doc = {
    id: ch.id,
    model: "3.0",
    board: "cbse",
    classLevel: 6,
    subject: "maths",
    chapter: ch.chapter,
    title: ch.title,
    textbookRef: ch.textbookRef,
    levels: { "1": l1Expanded, "2": l2Expanded },
  };
  const totalBeats = [...l1Expanded, ...l2Expanded].reduce((acc, st) => acc + (st.beats?.length || 0), 0);
  const estMin = ((totalBeats * 14.5 + (l1Expanded.length + l2Expanded.length) * 2.2) / 60).toFixed(1);
  console.log(`  ${ch.chapter}: ${l1Expanded.length + l2Expanded.length} steps, ${totalBeats} beats (~${estMin} min + lab time)`);
  writeFileSync(join(M3_DIR, `${ch.id}.json`), JSON.stringify(doc, null, 1) + "\n", "utf8");
}
console.log("Generated", CHAPTERS.length, "real-teacher-paced (10-20 min) CBSE Class 6 Maths Model 2.0 chapters.");
