// tools/model3/chapters/c6-deep-ch7.mjs
// Full Textbook-Depth Sub-Chapter Module — NCERT Class 6 Ganita Prakash
// Chapter 7: Fractions (ALL Sections 7.1 through 7.9, pp. 151–186)
// Strictly validated against ChalkVisual.tsx (720x210, green|yellow|cyan|pink|white, polygon [[x,y]], flow<=3, compare<=34ch)

import { beat } from "./c6-part1-ch1-ch2.mjs";

export const CH7_DEEP = {
  id: "cbse-6-maths-fractions",
  chapter: "fractions",
  title: "Fractions",
  textbookRef: "NCERT Class 6 Ganita Prakash · Ch. 7 Fractions (Sections 7.1–7.9)",
  levels: {
    "1": [
      // -------------------------------------------------------------------
      // 7.1 FRACTIONAL UNITS AND EQUAL SHARES
      // -------------------------------------------------------------------
      {
        id: "l1-sec-7-1-equal-shares",
        section: "7.1",
        sectionTitle: "7.1 Fractional Units and Equal Shares",
        pill: "1. 7.1 Equal Shares",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 7.1: Sharing Rotis & Chikkis Fairly → Unit Fractions (1/n)",
          marks: [
            { shape: "circle", x: 115, y: 88, r: 52, beat: 0, color: "yellow" },
            { shape: "line", x: 115, y: 36, x2: 115, y2: 140, beat: 0, color: "cyan" },
            { shape: "line", x: 63, y: 88, x2: 167, y2: 88, beat: 0, color: "cyan" },
            { shape: "label", x: 52, y: 168, text: "1 roti ÷ 4 = 1/4", beat: 0, color: "yellow" },
            { shape: "rect", x: 245, y: 36, width: 435, height: 144, beat: 1, color: "green" },
            { shape: "label", x: 268, y: 68, text: "Unit Fraction (1/n): 1/2, 1/3, 1/4, 1/5 ...", beat: 1, color: "green" },
            { shape: "label", x: 268, y: 104, text: "3 rotis shared by 4 friends = 3 × (1/4) = 3/4!", beat: 2, color: "cyan" },
            { shape: "label", x: 268, y: 140, text: "Top = Numerator (parts) · Bottom = Denominator (cuts)", beat: 3, color: "pink" },
            { shape: "label", x: 268, y: 168, text: "Rigveda: ½ (ardha), ¾ (tripada) · Brahmagupta (628 CE)", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 7 · Section 7.1 Fractional Units & Equal Shares (pp. 151–155)",
          concept: "Sharing 1 whole equally into n parts gives a Fractional Unit (1/n). The Denominator (bottom) shows total EQUAL parts in 1 whole; the Numerator (top) counts how many parts we take!",
          example: "1 chikki ÷ 4 children = 1/4 each · 3 rotis ÷ 4 children = 3/4 each!",
        },
        tip: "Parts MUST be identical in size — unequal cuts do NOT make valid fractions!",
        beats: [
          beat("Hello everyone, and welcome to Chapter 7: Fractions! Imagine 4 friends sharing 1 round roti or 1 rectangular chikki equally — cut it into 4 identical quarters, and each friend gets 1/4!"),
          beat("Because 1/2, 1/3, 1/4, and 1/5 represent ONE equal piece of a whole, we call them Fractional Units (or unit fractions)!"),
          beat("Now suppose 4 friends share 3 rotis equally! Taking 1 quarter from each of the 3 rotis gives every friend 3 copies of 1/4 — written 3/4!"),
          beat("In 3/4, the bottom number 4 is the Denominator (total equal cuts in 1 whole), and the top number 3 is the Numerator (pieces taken). India used fractions over 3,000 years ago in the Rigveda, and Brahmagupta stacked them in 628 CE!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["c7-71-1", "3 rotis ÷ 4 friends = 3 × (1/4) = 3/4 each ✓", 1100], color: "cyan" },
          { b: 3, at: 0.2, type: ["c7-71-2", "Numerator (top) = pieces taken · Denominator (bottom) = equal cuts", 1200], color: "pink" },
        ],
      },

      // -------------------------------------------------------------------
      // 7.2 FRACTIONAL UNITS AS PARTS OF A WHOLE
      // -------------------------------------------------------------------
      {
        id: "l1-sec-7-2-parts-of-whole",
        section: "7.2",
        sectionTitle: "7.2 Fractional Units as Parts of a Whole",
        pill: "2. 7.2 Parts of a Whole",
        kind: "chalkboard",
        visual: { kind: "fraction-bar", title: "Section 7.2: Counting Equal Unit Fractions (3/5 + 2/5 = 5/5 = 1 Whole!)" },
        textbookBox: {
          ref: "NCERT Ch. 7 · Section 7.2 Fractional Units as Parts of a Whole (pp. 155–157)",
          concept: "Every fraction a/b is simply 'a' copies of the unit fraction 1/b! Shaded parts + Unshaded parts always complete 1 whole (b/b = 1).",
          example: "3/5 = 1/5 + 1/5 + 1/5 (shaded) · Unshaded = 2/5 · Together 3/5 + 2/5 = 5/5 = 1!",
        },
        beats: [
          beat("Look at the bar divided into 5 equal rectangular pieces on our chalkboard! Every single piece is the fractional unit 1/5 (one fifth)."),
          beat("Count the green shaded pieces one by one: 1/5, 2/5, 3/5! So 3/5 simply means three copies of the unit fraction 1/5 added together!"),
          beat("How much of the bar is left unshaded? Count the remaining 2 equal pieces: 2/5!"),
          beat("Put shaded and unshaded parts back together: 3/5 plus 2/5 equals 5/5 — which equals 1 complete whole! Remember: whenever numerator equals denominator (like 4/4 or 5/5), the fraction equals 1!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c7-72-1", "3/5 = 1/5 + 1/5 + 1/5 (3 copies of 1/5)", 1100], color: "green" },
          { b: 3, at: 0.2, type: ["c7-72-2", "Shaded (3/5) + Unshaded (2/5) = 5/5 = 1 Whole ✓", 1100], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // 7.3 MEASURING USING FRACTIONAL UNITS (FRACTION WALL)
      // -------------------------------------------------------------------
      {
        id: "l1-sec-7-3-fraction-wall",
        section: "7.3",
        sectionTitle: "7.3 Measuring Using Fractional Units",
        pill: "3. 7.3 Fraction Wall",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 7.3: Fraction Wall — Measuring Lengths Between Whole Numbers!",
          marks: [
            { shape: "rect", x: 60, y: 26, width: 480, height: 28, beat: 0, color: "white" },
            { shape: "label", x: 560, y: 46, text: "1 Whole", beat: 0, color: "white" },
            { shape: "rect", x: 60, y: 60, width: 240, height: 28, beat: 1, color: "green" },
            { shape: "rect", x: 300, y: 60, width: 240, height: 28, beat: 1, color: "green" },
            { shape: "label", x: 560, y: 80, text: "2 Halves (½)", beat: 1, color: "green" },
            { shape: "rect", x: 60, y: 94, width: 160, height: 28, beat: 2, color: "yellow" },
            { shape: "rect", x: 220, y: 94, width: 160, height: 28, beat: 2, color: "yellow" },
            { shape: "rect", x: 380, y: 94, width: 160, height: 28, beat: 2, color: "yellow" },
            { shape: "label", x: 560, y: 114, text: "3 Thirds (⅓)", beat: 2, color: "yellow" },
            { shape: "rect", x: 60, y: 128, width: 120, height: 28, beat: 2, color: "cyan" },
            { shape: "rect", x: 180, y: 128, width: 120, height: 28, beat: 2, color: "cyan" },
            { shape: "rect", x: 300, y: 128, width: 120, height: 28, beat: 2, color: "cyan" },
            { shape: "rect", x: 420, y: 128, width: 120, height: 28, beat: 2, color: "cyan" },
            { shape: "label", x: 560, y: 148, text: "4 Quarters (¼)", beat: 2, color: "cyan" },
            { shape: "label", x: 60, y: 190, text: "Look down the wall: 1/2 = 2/4  ·  1/3 > 1/4  ·  4 + 1/2 = 4½ units!", beat: 3, color: "pink" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 7 · Section 7.3 Measuring Using Fractional Units (pp. 158–160)",
          concept: "A Fraction Wall stacks 1 whole strip above halves, thirds, quarters, and sixths of the exact same total length — letting us measure lengths falling BETWEEN whole numbers!",
          example: "A pencil longer than 4 units but shorter than 5 units measures 4 + ½ = 4½ units.",
        },
        beats: [
          beat("In Section 7.3, we measure real objects whose lengths fall BETWEEN whole numbers! Start with 1 white whole-unit measuring strip at the top."),
          beat("Fold an identical strip in half to get two green 1/2 strips — two halves fit seamlessly underneath 1 whole!"),
          beat("Fold identical strips into 3 yellow thirds (1/3) and 4 cyan quarters (1/4)! Look at the strip widths right on our Fraction Wall: 1/2 is wider than 1/3, and 1/3 is wider than 1/4!"),
          beat("Now measure a pencil: if it spans 4 whole strips plus 1 green half-strip, its exact length is 4½ units — and notice right on the wall that 1 green half lines up perfectly with 2 cyan quarters!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["c7-73-1", "Fraction Wall: 1/2 > 1/3 > 1/4 (more cuts = shorter strip!)", 1200], color: "yellow" },
          { b: 3, at: 0.2, type: ["c7-73-2", "Exact lining up: 1/2 = 2/4 · Length 4 + ½ = 4½ units ✓", 1200], color: "pink" },
        ],
      },

      // -------------------------------------------------------------------
      // 7.4 MARKING FRACTION LENGTHS ON THE NUMBER LINE
      // -------------------------------------------------------------------
      {
        id: "l1-sec-7-4-number-line",
        section: "7.4",
        sectionTitle: "7.4 Marking Fraction Lengths on the Number Line",
        pill: "4. 7.4 Number Line",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 7.4: Partitioning [0, 1] Into Quarters (3/4) & [0, 2] Into Thirds (5/3)!",
          marks: [
            { shape: "line", x: 55, y: 66, x2: 515, y2: 66, beat: 0, color: "cyan" },
            { shape: "label", x: 50, y: 94, text: "0", beat: 0, color: "white" },
            { shape: "label", x: 506, y: 94, text: "1 (4/4)", beat: 0, color: "white" },
            { shape: "circle", x: 170, y: 66, r: 5, beat: 1, color: "yellow" },
            { shape: "label", x: 156, y: 48, text: "1/4", beat: 1, color: "yellow" },
            { shape: "circle", x: 285, y: 66, r: 5, beat: 1, color: "green" },
            { shape: "label", x: 266, y: 48, text: "2/4=½", beat: 1, color: "green" },
            { shape: "circle", x: 400, y: 66, r: 7, beat: 1, color: "pink" },
            { shape: "label", x: 386, y: 48, text: "3/4 ★", beat: 1, color: "pink" },
            { shape: "line", x: 55, y: 154, x2: 655, y2: 154, beat: 2, color: "yellow" },
            { shape: "label", x: 50, y: 184, text: "0", beat: 2, color: "white" },
            { shape: "label", x: 345, y: 184, text: "1 (3/3)", beat: 2, color: "white" },
            { shape: "label", x: 642, y: 184, text: "2 (6/3)", beat: 2, color: "white" },
            { shape: "circle", x: 455, y: 154, r: 5, beat: 3, color: "cyan" },
            { shape: "label", x: 440, y: 136, text: "4/3", beat: 3, color: "cyan" },
            { shape: "circle", x: 555, y: 154, r: 7, beat: 3, color: "green" },
            { shape: "label", x: 525, y: 136, text: "5/3 = 1⅔ ★", beat: 3, color: "green" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 7 · Section 7.4 Marking Fractions on the Number Line (pp. 160–162)",
          concept: "To mark a/b on the number line, partition every whole-number gap (0 to 1, 1 to 2 …) into b equal sub-parts, then count 'a' hops right from 0!",
          example: "3/4 = 3 quarter-hops from 0 (between 0 & 1) · 5/3 = 5 third-hops from 0 (= 1⅔, between 1 & 2)!",
        },
        beats: [
          beat("In Section 7.4, we give every fraction an exact home on the Number Line! To mark 3/4, look at the denominator 4: divide the gap between 0 and 1 into 4 equal jumps."),
          beat("Hop right from 0: 1st hop is 1/4, 2nd hop is 2/4 (right at 1/2), and 3rd hop lands squarely at 3/4!"),
          beat("Now look at the yellow line below to place 5/3 (which is greater than 1!): because the denominator is 3, split [0, 1] into 3 thirds AND split [1, 2] into 3 more thirds!"),
          beat("Count 5 third-hops from 0: 1/3, 2/3, 3/3 (= 1), 4/3, and 5/3! Notice 5/3 sits two-thirds past 1 — right at 1⅔!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c7-74-1", "3/4 → split [0,1] into 4 equal parts, count 3 hops ✓", 1100], color: "pink" },
          { b: 3, at: 0.2, type: ["c7-74-2", "5/3 → split units into 3rds, count 5 hops (= 1⅔) ✓", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 7.5 MIXED FRACTIONS (IMPROPER <-> MIXED)
      // -------------------------------------------------------------------
      {
        id: "l1-sec-7-5-mixed-fractions",
        section: "7.5",
        sectionTitle: "7.5 Mixed Fractions",
        pill: "5. 7.5 Mixed Fractions",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 7.5: Converting Both Ways — 7/4 ↔ 1¾  and  2 3/5 ↔ 13/5!",
          marks: [
            { shape: "label", x: 36, y: 38, text: "Improper Fraction: Numerator ≥ Denominator (Value ≥ 1!)", beat: 0, color: "yellow" },
            { shape: "label", x: 36, y: 80, text: "Improper → Mixed:  7/4 → 7 ÷ 4 = 1 remainder 3 → 1¾ ✓", beat: 1, color: "green" },
            { shape: "label", x: 36, y: 124, text: "Mixed → Improper:  2 and 3/5 = (2 × 5 + 3) / 5 = 13/5 ✓", beat: 2, color: "cyan" },
            { shape: "label", x: 36, y: 168, text: "Why? 2 wholes = 10 fifths + 3 extra fifths = 13 fifths!", beat: 3, color: "pink" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 7 · Section 7.5 Mixed Fractions (pp. 162–164)",
          concept: "A Mixed Fraction combines a whole number and a proper fraction (like 1¾). Improper → Mixed: divide top by bottom (Quotient & Remainder/Denominator). Mixed → Improper: (Whole × Denominator + Numerator) / Denominator.",
          example: "7/4 = 1¾ · 2 and 3/5 = (2×5 + 3)/5 = 13/5.",
        },
        beats: [
          beat("When a fraction is bigger than 1 whole — like 7/4 or 13/5 — its numerator is larger than its denominator, so we call it an Improper Fraction. We can rewrite it cleanly as a Mixed Fraction!"),
          beat("Improper to Mixed (7/4): ask how many full groups of 4 fit inside 7? Divide 7 by 4: you get 1 full whole with remainder 3 quarters left over → 7/4 = 1¾!"),
          beat("Now go backwards — Mixed to Improper (2 and 3/5): multiply the whole by the denominator and add the numerator: (2 × 5 + 3) over 5 equals 13/5!"),
          beat("Always picture WHY that works: 2 full cakes cut into fifths give 2 × 5 = 10 fifths, plus the 3 extra fifths makes 13 fifths (13/5)!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c7-75-1", "7/4 → 7 ÷ 4 = 1 R 3 → 1¾ ✓", 1000], color: "green" },
          { b: 2, at: 0.2, type: ["c7-75-2", "2 and 3/5 = (2 × 5 + 3) / 5 = 13/5 ✓", 1100], color: "cyan" },
        ],
      },

      // -------------------------------------------------------------------
      // LEVEL 1 INTERACTIVE LAB
      // -------------------------------------------------------------------
      {
        id: "l1-lab-fractions",
        section: "7.5",
        sectionTitle: "7.5 Level 1 Interactive Fraction Bar Lab",
        pill: "6. Level 1 Lab",
        kind: "interactive-lab",
        autoStop: true,
        confirmPrompt: "Done exploring Level 1 (Sections 7.1–7.5)? Move to Level 2 (Equivalent, Comparing, Addition & Word Problems)!",
        labType: "fraction-explorer",
        labTitle: "Fractions · Live Equal-Parts & Unit Fraction Lab",
        labParams: { defaultA: 3, defaultB: 5 },
        beats: [
          beat("Play with the Fraction Bar Lab! Dial in 3/5 (60%), 3/4 (75%), and 1/2 (50%), and notice how increasing the bottom denominator shrinks each equal slice!"),
          beat("Click Done whenever you are ready to unlock Level 2: Equivalent Fractions, Comparing, Brahmagupta Addition/Subtraction & Word Problems!"),
        ],
        cues: [{ b: 0, at: 0.1, type: ["c7-l1-lab", "Interactive Lab: Explore Shaded Parts & Percentages!", 900], color: "pink" }],
      },
    ],

    "2": [
      // -------------------------------------------------------------------
      // 7.6 EQUIVALENT FRACTIONS & SIMPLEST FORM
      // -------------------------------------------------------------------
      {
        id: "l2-sec-7-6-equivalent",
        section: "7.6",
        sectionTitle: "7.6 Equivalent Fractions & Lowest Terms",
        pill: "1. 7.6 Equivalent & Lowest",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 7.6: Same Value, Different Cuts → 1/2 = 2/4 = 3/6 = 4/8!",
          marks: [
            { shape: "rect", x: 64, y: 28, width: 220, height: 28, beat: 0, color: "green" },
            { shape: "rect", x: 284, y: 28, width: 220, height: 28, beat: 0, color: "white" },
            { shape: "label", x: 525, y: 48, text: "1/2", beat: 0, color: "green" },
            { shape: "rect", x: 64, y: 68, width: 110, height: 28, beat: 1, color: "yellow" },
            { shape: "rect", x: 174, y: 68, width: 110, height: 28, beat: 1, color: "yellow" },
            { shape: "rect", x: 284, y: 68, width: 220, height: 28, beat: 1, color: "white" },
            { shape: "label", x: 525, y: 88, text: "2/4  (×2)", beat: 1, color: "yellow" },
            { shape: "rect", x: 64, y: 108, width: 220, height: 28, beat: 1, color: "cyan" },
            { shape: "rect", x: 284, y: 108, width: 220, height: 28, beat: 1, color: "white" },
            { shape: "label", x: 525, y: 128, text: "3/6  (×3)", beat: 1, color: "cyan" },
            { shape: "label", x: 64, y: 164, text: "Simplest Form (Lowest Terms): Divide by GCF!", beat: 2, color: "pink" },
            { shape: "label", x: 64, y: 194, text: "12/18 ÷ 6 = 2/3 ✓   |   15/25 ÷ 5 = 3/5 ✓ (Co-prime!)", beat: 3, color: "green" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 7 · Section 7.6 Equivalent Fractions & Lowest Terms (pp. 164–171)",
          concept: "Multiplying or dividing BOTH numerator and denominator by the SAME non-zero number produces an Equivalent Fraction with the exact same value! A fraction is in Simplest Form (Lowest Terms) when top & bottom are Co-Prime (only common factor is 1)!",
          example: "1/2 = 2/4 = 3/6 = 4/8 · 12/18 ÷ 6 = 2/3 · 15/25 ÷ 5 = 3/5.",
        },
        beats: [
          beat("Welcome to Level 2 — Sections 7.6 through 7.9! Look at the green bar showing 1/2 of a chocolate bar."),
          beat("Multiply top and bottom by 2 to get 2/4, or by 3 to get 3/6, or by 4 to get 4/8 — every single bar covers the EXACT same half! These are Equivalent Fractions."),
          beat("Now go the opposite way to simplify big fractions to Lowest Terms (Simplest Form): divide BOTH top and bottom by their Greatest Common Factor!"),
          beat("Check two NCERT examples: for 12/18, divide top and bottom by 6 to get 2/3; for 15/25, divide top and bottom by 5 to get 3/5! Because 2 & 3 (and 3 & 5) are co-prime, they cannot simplify further!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c7-76-1", "Equivalent Rule: (a × k) / (b × k) = a / b", 1100], color: "yellow" },
          { b: 3, at: 0.2, type: ["c7-76-2", "Lowest Terms: 12/18 → 2/3  |  15/25 → 3/5 ✓", 1100], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 7.7 COMPARING FRACTIONS
      // -------------------------------------------------------------------
      {
        id: "l2-sec-7-7-comparing",
        section: "7.7",
        sectionTitle: "7.7 Comparing Fractions",
        pill: "2. 7.7 Comparing Fractions",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 7.7: All 4 Tools to Compare ANY Two Fractions!",
          marks: [
            { shape: "label", x: 32, y: 36, text: "1) Same Bottom: Bigger top wins → 5/7 > 3/7", beat: 0, color: "green" },
            { shape: "label", x: 32, y: 78, text: "2) Same Top: Smaller bottom = BIGGER slice → 3/5 > 3/8", beat: 1, color: "yellow" },
            { shape: "label", x: 32, y: 120, text: "3) Benchmark ½: 5/8 (> ½)  vs  2/5 (< ½)  →  5/8 > 2/5!", beat: 2, color: "cyan" },
            { shape: "label", x: 32, y: 162, text: "4) Common Bottom (3/4 vs 5/6):  9/12 < 10/12  →  3/4 < 5/6 ✓", beat: 3, color: "pink" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 7 · Section 7.7 Comparing Fractions (pp. 172–175)",
          concept: "Compare fast: (1) Same denominator → compare tops; (2) Same numerator → smaller bottom wins; (3) Benchmark ½; (4) Common denominator (convert both to equivalent fractions with the same bottom!).",
          example: "Compare 3/4 and 5/6 → common bottom 12 → 9/12 < 10/12 → 3/4 < 5/6!",
        },
        beats: [
          beat("Section 7.7 gives us 4 crystal-clear tools to compare ANY pair of fractions! Tool 1: When denominators match (like 5/7 vs 3/7), slice sizes match — so bigger numerator wins: 5/7 > 3/7!"),
          beat("Tool 2: When numerators match (like 3/5 vs 3/8), cutting into 5 slices makes BIGGER slices than cutting into 8 slices — so 3/5 > 3/8!"),
          beat("Tool 3 (Benchmark ½ Shortcut): Compare 5/8 vs 2/5! Half of 8 is 4, so 5/8 > ½; half of 5 is 2.5, so 2/5 < ½ — immediately 5/8 > 2/5 without multiplying!"),
          beat("Tool 4 (Common Denominator — works on EVERY pair!): Compare 3/4 and 5/6 (both > ½!). Convert to twelfths: 3/4 = 9/12 and 5/6 = 10/12. Since 9 < 10, 3/4 < 5/6!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["c7-77-1", "Benchmark ½: 5/8 > ½ > 2/5 → 5/8 > 2/5 ✓", 1100], color: "cyan" },
          { b: 3, at: 0.2, type: ["c7-77-2", "Common Denom (12): 3/4 (9/12) < 5/6 (10/12) ✓", 1100], color: "pink" },
        ],
      },

      // -------------------------------------------------------------------
      // 7.8 ADDITION OF FRACTIONS (LIKE & BRAHMAGUPTA'S METHOD — 4-BEAT FLOW)
      // -------------------------------------------------------------------
      {
        id: "l2-sec-7-8-addition",
        section: "7.8",
        sectionTitle: "7.8 Addition of Fractions (Brahmagupta's Method)",
        pill: "3. 7.8 Adding Fractions",
        kind: "chalkboard",
        visual: {
          kind: "flow-diagram",
          title: "Section 7.8: Brahmagupta's Addition (2/3 + 1/4)",
          items: ["LCD of 3 & 4 = 12", "2/3=8/12 · 1/4=3/12", "8/12 + 3/12 = 11/12"],
        },
        textbookBox: {
          ref: "NCERT Ch. 7 · Section 7.8 Addition via Brahmagupta's Method (pp. 176–179)",
          concept: "Like denominators add tops directly (2/7 + 3/7 = 5/7). For unlike denominators, Brahmagupta's method converts both into equivalent fractions with the SAME common denominator first!",
          example: "2/3 + 1/4 = 8/12 + 3/12 = 11/12.",
        },
        beats: [
          beat("In Section 7.8, adding like fractions is instant: 2/7 + 3/7 = 5/7 (same slice size!). Now let us add UNLIKE fractions (2/3 + 1/4) using Brahmagupta's classic method!"),
          beat("Step 1: Thirds and quarters are different-sized pieces, so find their smallest common denominator! The smallest common multiple of 3 and 4 is 12."),
          beat("Step 2: Convert both fractions into equivalent twelfths: 2/3 × 4/4 = 8/12, and 1/4 × 3/3 = 3/12."),
          beat("Step 3: Now that both use twelfths, add ONLY the numerators: 8 + 3 = 11 over 12! Never touch the common denominator once it matches!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["c7-78a-1", "Equivalent twelfths: 2/3 = 8/12  &  1/4 = 3/12", 1100], color: "yellow" },
          { b: 3, at: 0.2, type: ["c7-78a-2", "8/12 + 3/12 = 11/12 ✓  (Like: 2/7 + 3/7 = 5/7)", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 7.8 SUBTRACTION & MIXED-FRACTION OPERATIONS
      // -------------------------------------------------------------------
      {
        id: "l2-sec-7-8-sub-mixed",
        section: "7.8",
        sectionTitle: "7.8 Subtraction & Mixed Fractions",
        pill: "4. 7.8 Subtract & Mixed",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 7.8: Subtracting Unlike Fractions & Mixed-Number Operations!",
          marks: [
            { shape: "label", x: 34, y: 38, text: "1) Unlike Subtract: 5/6 − 1/4  (LCD of 6 & 4 = 12)", beat: 0, color: "yellow" },
            { shape: "label", x: 34, y: 76, text: "   = 10/12 − 3/12 = 7/12 ✓", beat: 1, color: "green" },
            { shape: "label", x: 34, y: 122, text: "2) Add Mixed: 2½ + 1¾ = (2+1) + (2/4+3/4) = 3 + 5/4 = 4¼ ✓", beat: 2, color: "cyan" },
            { shape: "label", x: 34, y: 168, text: "3) Borrow Whole: 3 − 1¼ = (2 + 4/4) − 1¼ = 1¾ ✓", beat: 3, color: "pink" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 7 · Subtracting & Mixed Operations (pp. 180–185)",
          concept: "Subtraction uses the exact same common-denominator rule! For mixed numbers, add/subtract wholes and fractions separately — borrowing 1 whole (= b/b) whenever needed!",
          example: "5/6 − 1/4 = 7/12 · 2½ + 1¾ = 4¼ · 3 − 1¼ = 1¾.",
        },
        beats: [
          beat("Subtracting unlike fractions works the exact same way! Take 5/6 minus 1/4: the smallest common multiple of 6 and 4 is 12 (much cleaner than 24!)."),
          beat("Rewrite both in twelfths: 5/6 = 10/12 and 1/4 = 3/12. Subtract the tops: 10 minus 3 equals 7/12!"),
          beat("Now add mixed numbers: 2½ + 1¾! Add wholes (2 + 1 = 3) and add fractions (2/4 + 3/4 = 5/4 = 1¼). Together 3 + 1¼ equals 4¼!"),
          beat("And to subtract 1¼ from whole number 3, borrow 1 whole as 4/4 so 3 becomes 2 and 4/4! Now subtract cleanly: (2 − 1) = 1 and (4/4 − 1/4) = 3/4 → 1¾!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c7-78b-1", "5/6 − 1/4 = 10/12 − 3/12 = 7/12 ✓", 1000], color: "green" },
          { b: 3, at: 0.2, type: ["c7-78b-2", "2½ + 1¾ = 4¼  |  3 − 1¼ = 1¾ ✓", 1100], color: "pink" },
        ],
      },

      // -------------------------------------------------------------------
      // 7.9 WORD PROBLEMS & FIGURE-IT-OUT EXERCISES
      // -------------------------------------------------------------------
      {
        id: "l2-sec-7-9-word-problems",
        section: "7.9",
        sectionTitle: "7.9 Word Problems & Figure it Out",
        pill: "5. 7.9 Word Problems",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 7.9 Figure it Out: Real-Life Indian Fraction Word Problems!",
          marks: [
            { shape: "label", x: 34, y: 38, text: "Q1 (Juice): Bottle has 3/4 L, Aarav drinks 1/3 L. Left?", beat: 0, color: "yellow" },
            { shape: "label", x: 34, y: 74, text: "   → 3/4 − 1/3 = 9/12 − 4/12 = 5/12 L left ✓", beat: 1, color: "green" },
            { shape: "label", x: 34, y: 122, text: "Q2 (School): Kavya walks 1½ km + cycles 2¼ km → 3¾ km ✓", beat: 2, color: "cyan" },
            { shape: "label", x: 34, y: 168, text: "Q3 (Ribbon): 5 m ribbon cut into 4 equal pieces = 5/4 = 1¼ m ✓", beat: 3, color: "pink" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 7 · Section 7.9 Word Problems & Figure it Out (pp. 184–186)",
          concept: "Translate clue words into operations: 'left / remaining / how much more' → Subtract; 'altogether / total' → Add; 'shared equally into n pieces' → Divide (a/n)!",
          example: "3/4 − 1/3 = 5/12 L · 1½ + 2¼ = 3¾ km · 5 m ÷ 4 = 1¼ m.",
        },
        beats: [
          beat("Let us solve three real-life NCERT Figure it Out word problems calmly! Q1: A bottle holds 3/4 litre of mango juice, and Aarav drinks 1/3 litre. How much juice is left?"),
          beat("'Left' tells us to subtract! Convert 3/4 and 1/3 to twelfths: 9/12 minus 4/12 equals 5/12 litre remaining!"),
          beat("Q2: On her way to school, Kavya walks 1½ km and cycles 2¼ km. 'Total distance' means add: (1 + 2) = 3 km and (2/4 + 1/4) = 3/4 km → 3¾ km total!"),
          beat("Q3: A 5 metre festival ribbon is cut into 4 equal pieces. Each piece is 5 divided by 4 = 5/4 metres = 1¼ metres long!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c7-79a-1", "Q1: 3/4 − 1/3 = 9/12 − 4/12 = 5/12 L left ✓", 1100], color: "green" },
          { b: 3, at: 0.2, type: ["c7-79a-2", "Q2: 1½ + 2¼ = 3¾ km  |  Q3: 5 ÷ 4 = 1¼ m ✓", 1100], color: "pink" },
        ],
      },

      // -------------------------------------------------------------------
      // 7.9 COMMON EXAM TRAPS
      // -------------------------------------------------------------------
      {
        id: "l2-sec-7-9-traps",
        section: "7.9",
        sectionTitle: "7.9 Common Exam Traps",
        pill: "6. 7.9 Exam Traps",
        kind: "chalkboard",
        visual: {
          kind: "compare-table",
          title: "Chapter 7 Exam Traps vs Right Rule",
          pairs: [
            ["Adding bottoms: 1/2 + 1/3 = 2/5", "Use LCD 6: 3/6 + 2/6 = 5/6!"],
            ["Bigger bottom = bigger slice", "1/8 is SMALLER than 1/4!"],
            ["Leaving answer unsimplified 4/6", "Reduce to lowest terms: 2/3!"],
          ],
        },
        textbookBox: {
          ref: "Exam Trap Check · Ch. 7 (Sections 7.1–7.9)",
          concept: "NEVER add or subtract denominators! Always convert to a common denominator first, and simplify final answers to lowest terms!",
        },
        beats: [
          beat("Before starting your Chapter 7 Test, guard against these three classic traps! First, NEVER add denominators: 1/2 + 1/3 is NOT 2/5 — convert to sixths for 5/6!"),
          beat("Second, remember that a bigger denominator means MORE cuts and SMALLER slices — so 1/8 is smaller than 1/4!"),
          beat("Third, always check if your final fraction can be simplified: 4/6 divides top and bottom by 2 to give 2/3 in lowest terms!"),
        ],
        cues: [
          { b: 0, at: 0.2, type: ["c7-trap-1", "NEVER add denominators! 1/2 + 1/3 = 3/6 + 2/6 = 5/6", 1200], color: "pink" },
          { b: 2, at: 0.2, type: ["c7-trap-2", "Always simplify final answers to lowest terms (4/6 → 2/3) ✓", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // LEVEL 2 INTERACTIVE LAB
      // -------------------------------------------------------------------
      {
        id: "l2-lab-fractions",
        section: "7.9",
        sectionTitle: "7.9 Level 2 Interactive Fraction Lab",
        pill: "7. Level 2 Lab",
        kind: "interactive-lab",
        autoStop: true,
        confirmPrompt: "Done with Chapter 7 (Sections 7.1–7.9)? Ready for Practice & Chapter Test!",
        labType: "fraction-explorer",
        labTitle: "Level 2 · Equivalence & Benchmark ½ Comparison Lab",
        labParams: { defaultA: 5, defaultB: 8 },
        beats: [
          beat("Verify our Benchmark ½ comparisons in this Level 2 Lab! Compare 5/8 (62.5% — above 50%) against 2/5 (40% — below 50%), and check that 2/3 equals 4/6 equals 6/9 (66.7%)!"),
          beat("Click Done whenever you are ready to tackle the full Chapter 7 Practice, Printable Worksheet, and Chapter Test!"),
        ],
        cues: [{ b: 0, at: 0.1, type: ["c7-l2-lab", "Level 2 Lab: Compare Against 50% (½) & Test Equivalence!", 900], color: "cyan" }],
      },
    ],
  },
};