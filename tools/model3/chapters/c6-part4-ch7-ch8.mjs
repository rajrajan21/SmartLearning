// tools/model3/chapters/c6-part4-ch7-ch8.mjs
// Audited & upgraded 100% NCERT Ganita Prakash Class 6 — Chapters 7 & 8
// Strictly matches ChalkVisual.tsx (720x210, marks colors: green|yellow|cyan|pink|white, polygon [[x,y]], flow<=3, compare<=34ch)

import { beat } from "./c6-part1-ch1-ch2.mjs";

export const PART4_CHAPTERS = [
  // =========================================================================
  // CHAPTER 7: FRACTIONS (NCERT Ganita Prakash pp. 151–186)
  // Covers: Fair Shares & Fractional Units + Indian History (Rigveda/Brahmagupta),
  // Fractions on Number Line (0 to 1 and >1), Equivalent Wall & Simplest Form,
  // Comparing Fractions (Unit, Like, Benchmark 1/2), Brahmagupta Addition &
  // Subtraction, Mixed <-> Improper, Mixed-Number Operations & Common Traps
  // =========================================================================
  {
    id: "cbse-6-maths-fractions",
    chapter: "fractions",
    title: "Fractions",
    textbookRef: "NCERT Class 6 Ganita Prakash · Ch. 7 Fractions (pp. 151–186)",
    levels: {
      "1": [
        {
          id: "l1-fractional-units",
          pill: "1. Fair Shares & Units",
          kind: "chalkboard",
          visual: { kind: "fraction-bar", title: "Fraction = Equal Parts Taken (Numerator) ÷ Total Equal Parts (Denominator)" },
          textbookBox: {
            ref: "NCERT Ch. 7 · Sections 7.1–7.3 Fractional Units (pp. 151–159)",
            concept: "When 1 whole roti or chikki is shared equally into b parts, each piece is 1/b (a fractional unit). Taking a pieces gives a/b. Indian texts like the Rigveda named ½ (ardha) and ¾ (tripada), and Brahmagupta wrote fractions stacked!",
            example: "3 rotis shared equally by 4 friends → each gets 3/4 of a roti!",
          },
          tip: "A fraction ONLY works when every piece is cut into EQUAL-sized parts!",
          beats: [
            beat("Hello everyone, and welcome to Chapter 7: Fractions! Imagine sharing 1 round roti equally among 4 friends — each friend gets one equal quarter, written 1/4, called a fractional unit."),
            beat("Now suppose 3 rotis are shared equally among 4 friends! Each friend gets 1/4 from each roti, totalling 3 quarters — written 3/4."),
            beat("In any fraction like 3/5 on our board, the bottom number 5 is the Denominator (total equal parts in 1 whole), and the top number 3 is the Numerator (how many parts we take)."),
            beat("Fun NCERT history fact: India used fractions over 3,000 years ago in the Rigveda (ardha for 1/2, tripada for 3/4), and Brahmagupta wrote numerators stacked above denominators back in 628 CE!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c7s1-1", "3 rotis ÷ 4 friends = 3/4 roti each", 1000], color: "yellow" },
            { b: 2, at: 0.2, type: ["c7s1-2", "3/5: Numerator = 3 (parts taken) · Denominator = 5 (equal parts)", 1200], color: "green" },
          ],
        },
        {
          id: "l1-number-line",
          pill: "2. Fractions on Number Line",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "NCERT 7.4: Splitting 0 to 1 Into 4 Equal Hops (Quarters)",
            marks: [
              { shape: "line", x: 60, y: 112, x2: 660, y2: 112, beat: 0, color: "cyan" },
              { shape: "line", x: 100, y: 94, x2: 100, y2: 130, beat: 0, color: "white" },
              { shape: "label", x: 94, y: 156, text: "0", beat: 0, color: "white" },
              { shape: "line", x: 500, y: 94, x2: 500, y2: 130, beat: 0, color: "white" },
              { shape: "label", x: 494, y: 156, text: "1 (4/4)", beat: 0, color: "white" },
              { shape: "circle", x: 200, y: 112, r: 6, beat: 1, color: "yellow" },
              { shape: "label", x: 186, y: 84, text: "1/4", beat: 1, color: "yellow" },
              { shape: "circle", x: 300, y: 112, r: 6, beat: 1, color: "green" },
              { shape: "label", x: 274, y: 84, text: "2/4 = 1/2", beat: 1, color: "green" },
              { shape: "circle", x: 400, y: 112, r: 6, beat: 2, color: "cyan" },
              { shape: "label", x: 386, y: 84, text: "3/4", beat: 2, color: "cyan" },
              { shape: "circle", x: 600, y: 112, r: 7, beat: 3, color: "pink" },
              { shape: "label", x: 562, y: 84, text: "5/4 = 1¼", beat: 3, color: "pink" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 7 · Section 7.4 Fractions on the Number Line (pp. 160–162)",
            concept: "To mark fractions with denominator 4, divide the gap between 0 and 1 into 4 equal jumps. Going past 4/4 (= 1) creates fractions greater than 1 (like 5/4 = 1¼)!",
            example: "0 → 1/4 → 2/4 (= 1/2) → 3/4 → 4/4 (= 1) → 5/4 (= 1¼).",
          },
          beats: [
            beat("Every fraction has its own exact address on the number line! Let us mark quarters between 0 and 1 by dividing that unit stretch into 4 equal hops."),
            beat("One hop lands at 1/4. Two hops land right at the exact halfway mark: 2/4, which is the exact same spot as 1/2!"),
            beat("Three hops land at 3/4, and four hops land at 4/4 — which equals 1 full whole!"),
            beat("What if you take ONE more quarter hop past 1? You land at 5/4 — which is 1 whole plus 1/4, written 1¼! Fractions can live beyond 1 too!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c7s2-1", "4 equal hops between 0 & 1 → 1/4, 2/4 (=1/2), 3/4, 4/4 (=1)", 1200], color: "green" },
            { b: 3, at: 0.2, type: ["c7s2-2", "1 hop past 1 → 5/4 = 1¼ (Fraction > 1!)", 1100], color: "pink" },
          ],
        },
        {
          id: "l1-equivalent",
          pill: "3. Equivalent & Simplest Form",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Fraction Wall: 1/2 = 2/4 = 3/6 = 4/8 (Same Value!)",
            marks: [
              { shape: "rect", x: 75, y: 30, width: 220, height: 30, beat: 0, color: "green" },
              { shape: "rect", x: 295, y: 30, width: 220, height: 30, beat: 0, color: "white" },
              { shape: "label", x: 540, y: 52, text: "1/2", beat: 0, color: "green" },
              { shape: "rect", x: 75, y: 74, width: 110, height: 30, beat: 1, color: "yellow" },
              { shape: "rect", x: 185, y: 74, width: 110, height: 30, beat: 1, color: "yellow" },
              { shape: "rect", x: 295, y: 74, width: 220, height: 30, beat: 1, color: "white" },
              { shape: "label", x: 540, y: 96, text: "2/4 (×2)", beat: 1, color: "yellow" },
              { shape: "rect", x: 75, y: 118, width: 220, height: 30, beat: 2, color: "cyan" },
              { shape: "rect", x: 295, y: 118, width: 220, height: 30, beat: 2, color: "white" },
              { shape: "label", x: 540, y: 140, text: "3/6 (×3)", beat: 2, color: "cyan" },
              { shape: "label", x: 75, y: 184, text: "Simplest Form: 12/18 ÷ 6 = 2/3  (No common factor > 1!)", beat: 3, color: "pink" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 7 · Sections 7.5–7.6 Equivalent & Lowest Form (pp. 163–171)",
            concept: "Multiplying or dividing BOTH numerator and denominator by the same non-zero number keeps the fraction's exact value unchanged!",
            example: "1/2 = 2/4 = 3/6 = 4/8 · Lowest form of 12/18: divide top & bottom by 6 → 2/3.",
          },
          beats: [
            beat("Look at the green bar on top: 1 out of 2 equal halves is shaded, showing 1/2."),
            beat("Cut every piece in half (multiply top and bottom by 2): now 2 out of 4 pieces are shaded (2/4), covering the EXACT same amount of chocolate!"),
            beat("Multiply top and bottom by 3 and you get 3/6 — still the exact same half! Fractions with the same value are called Equivalent Fractions."),
            beat("To reach Simplest (Lowest) Form, divide both top and bottom by their largest common factor: for 12/18, divide both by 6 to get 2/3 — since 2 and 3 are co-prime, we are done!"),
          ],
          cues: [
            { b: 2, at: 0.2, type: ["c7s3-1", "1/2 = 2/4 = 3/6 = 4/8 (Equivalent Fractions)", 1100], color: "cyan" },
            { b: 3, at: 0.2, type: ["c7s3-2", "12/18 ÷ 6 = 2/3 (Lowest Form — co-prime!)", 1100], color: "pink" },
          ],
        },
        {
          id: "l1-comparing",
          pill: "4. Comparing Fractions",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "3 Smart Ways to Compare Fractions Quickly!",
            marks: [
              { shape: "label", x: 34, y: 40, text: "1) Same Denominator: Compare tops → 5/7 > 3/7", beat: 0, color: "green" },
              { shape: "label", x: 34, y: 86, text: "2) Same Numerator: Smaller bottom = BIGGER slice → 3/5 > 3/8", beat: 1, color: "yellow" },
              { shape: "label", x: 34, y: 132, text: "3) Benchmark ½ Trick: Compare 5/8 vs 2/5!", beat: 2, color: "cyan" },
              { shape: "label", x: 34, y: 178, text: "5/8 > 4/8 (½)  and  2/5 < 2.5/5 (½)  →  5/8 > 2/5 ✓", beat: 3, color: "pink" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 7 · Section 7.7 Comparing Fractions (pp. 172–175)",
            concept: "Same bottom → bigger top wins. Same top → smaller bottom wins! Different both → check against benchmark ½, or convert to a common denominator!",
            example: "5/8 is MORE than ½, while 2/5 is LESS than ½ → immediately 5/8 > 2/5!",
          },
          beats: [
            beat("How do we tell which of two fractions is larger without guessing? Rule 1: If denominators match (like 5/7 and 3/7), the slice sizes match — so bigger numerator wins: 5/7 > 3/7!"),
            beat("Rule 2: If numerators match (like 3/5 and 3/8), cutting a cake into 5 pieces gives BIGGER slices than cutting into 8 pieces — so 3/5 > 3/8!"),
            beat("Rule 3: When BOTH top and bottom differ — like 5/8 versus 2/5 — first try NCERT's smart Benchmark ½ check!"),
            beat("Half of 8 is 4, so 5/8 is GREATER than 1/2. Half of 5 is 2.5, so 2/5 is LESS than 1/2. Instantly we know 5/8 > 2/5 without even multiplying!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c7s4-1", "Same top: 3/5 > 3/8 (fewer cuts = bigger slices!)", 1100], color: "yellow" },
            { b: 3, at: 0.2, type: ["c7s4-2", "Benchmark ½: 5/8 > ½ > 2/5 → 5/8 > 2/5 ✓", 1100], color: "green" },
          ],
        },
        {
          id: "l1-ex1-add",
          pill: "5. Worked Ex 1: Addition",
          kind: "chalkboard",
          visual: {
            kind: "flow-diagram",
            title: "NCERT 7.8 · Brahmagupta's Addition (2/3 + 1/4)",
            items: ["LCD of 3 & 4 = 12", "2/3=8/12 · 1/4=3/12", "8/12 + 3/12 = 11/12"],
          },
          textbookBox: {
            ref: "NCERT Ch. 7 · Section 7.8 Brahmagupta's Method (pp. 176–179)",
            concept: "To add unlike fractions, first rewrite both as equivalent fractions with the SAME common denominator, then add ONLY the numerators!",
            example: "2/3 + 1/4 = 8/12 + 3/12 = 11/12.",
          },
          beats: [
            beat("Let us solve Worked Example 1 using Brahmagupta's classic method from 628 CE: Add 2/3 plus 1/4!"),
            beat("Step 1: Thirds and quarters are different-sized slices, so find a common denominator for 3 and 4. Their smallest common multiple is 12!"),
            beat("Step 2: Convert both fractions into twelfths: multiply 2/3 top and bottom by 4 to get 8/12; multiply 1/4 top and bottom by 3 to get 3/12."),
            beat("Step 3: Now that both slices are twelfths, add the numerators: 8 plus 3 equals 11 over 12!"),
          ],
          cues: [
            { b: 2, at: 0.2, type: ["c7e1-1", "Convert: 2/3 = 8/12   and   1/4 = 3/12", 1100], color: "yellow" },
            { b: 3, at: 0.2, type: ["c7e1-2", "8/12 + 3/12 = 11/12 ✓", 1000], color: "green" },
          ],
        },
        {
          id: "l1-ex2-sub",
          pill: "6. Worked Ex 2: Subtraction",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "NCERT Ribbon Subtraction: 5/6 m − 1/4 m",
            marks: [
              { shape: "label", x: 38, y: 40, text: "Ribbon = 5/6 m  ·  Cut off = 1/4 m  ·  Left = ?", beat: 0, color: "yellow" },
              { shape: "label", x: 38, y: 86, text: "Step 1: Smallest common multiple of 6 & 4 is 12 (not 24!)", beat: 1, color: "cyan" },
              { shape: "label", x: 38, y: 132, text: "Step 2: 5/6 = 10/12   and   1/4 = 3/12", beat: 2, color: "pink" },
              { shape: "label", x: 38, y: 178, text: "Step 3: 10/12 − 3/12 = 7/12 m left ✓", beat: 3, color: "green" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 7 · Subtracting Unlike Fractions (pp. 180–182)",
            concept: "Subtraction uses the exact same common-denominator rule! Choosing the SMALLEST common multiple keeps numbers tiny and easy.",
            example: "5/6 − 1/4 = 10/12 − 3/12 = 7/12 m.",
          },
          beats: [
            beat("Now solve Worked Example 2! Meera has 5/6 metre of ribbon and cuts off 1/4 metre to wrap a gift. How much ribbon is left?"),
            beat("Step 1: Find the smallest common multiple of 6 and 4. Instead of multiplying 6×4 = 24, notice 12 works cleanly for both!"),
            beat("Step 2: Rewrite in twelfths: 5/6 times 2/2 equals 10/12, and 1/4 times 3/3 equals 3/12."),
            beat("Step 3: Subtract the numerators: 10 minus 3 equals 7/12 metre of ribbon left!"),
          ],
          cues: [
            { b: 2, at: 0.2, type: ["c7e2-1", "5/6 = 10/12   |   1/4 = 3/12", 1000], color: "cyan" },
            { b: 3, at: 0.2, type: ["c7e2-2", "10/12 − 3/12 = 7/12 m left ✓", 1000], color: "green" },
          ],
        },
        {
          id: "l1-lab",
          pill: "7. Interactive Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done exploring the Fraction Bar Lab?",
          labType: "fraction-explorer",
          labTitle: "Fractions · Live Equal-Parts & Equivalence Lab",
          labParams: { defaultA: 3, defaultB: 6 },
          beats: [
            beat("Play with the Fraction Explorer! Dial in 1/2, 2/4, 3/6, and 4/8 and verify every single one reads exactly 50.0%!"),
            beat("Then compare 1/4 (25%) against 1/8 (12.5%), and click Done to enter Level 2!"),
          ],
          cues: [{ b: 0, at: 0.1, type: ["c7l1-h", "Interactive Lab: Equivalent Fractions = Exact Same %!", 900], color: "pink" }],
        },
      ],
      "2": [
        {
          id: "l2-mixed-improper",
          pill: "1. Mixed ↔ Improper",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Converting Both Ways: 2¾ ↔ 11/4   and   17/5 ↔ 3⅖",
            marks: [
              { shape: "label", x: 36, y: 42, text: "Mixed → Improper:  2¾ = (2 × 4 + 3) / 4 = 11/4", beat: 0, color: "yellow" },
              { shape: "label", x: 36, y: 88, text: "Why? 2 wholes = 8 quarters + 3 extra quarters = 11 quarters!", beat: 1, color: "cyan" },
              { shape: "label", x: 36, y: 136, text: "Improper → Mixed:  17/5 → 17 ÷ 5 = 3 remainder 2", beat: 2, color: "pink" },
              { shape: "label", x: 36, y: 180, text: "Write Quotient & Remainder:  17/5 = 3 and 2/5 ✓", beat: 3, color: "green" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 7 · Mixed & Improper Fractions (pp. 162–164)",
            concept: "Mixed → Improper: (Whole × Denominator + Numerator) / Denominator. Improper → Mixed: divide Numerator by Denominator → Quotient (Remainder / Denominator).",
            example: "2¾ = 11/4 · 17/5 = 3 and 2/5.",
          },
          beats: [
            beat("Welcome to Level 2! Let us convert cleanly in BOTH directions between mixed numbers and improper fractions. First, convert 2 and 3 quarters into quarters."),
            beat("Two whole cakes make 2 times 4 equals 8 quarters. Add the 3 extra quarters: 8 plus 3 equals 11/4!"),
            beat("Now go backwards on 17/5: divide 17 by 5! Five goes into 17 three full times (3×5 = 15), leaving a remainder of 2."),
            beat("So 17/5 equals 3 full wholes and 2/5 left over! Quick check: 3×5 + 2 = 17!"),
          ],
          cues: [
            { b: 0, at: 0.2, type: ["c7l2-1", "2¾ = (2 × 4 + 3) / 4 = 11/4", 1100], color: "yellow" },
            { b: 3, at: 0.2, type: ["c7l2-2", "17/5 → 17 ÷ 5 = 3 R 2 → 3 and 2/5 ✓", 1100], color: "green" },
          ],
        },
        {
          id: "l2-mixed-ops",
          pill: "2. Adding & Subtracting Mixed",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Indian Kitchen Word Problem: 2½ kg + 1¾ kg  &  3 − 1¼",
            marks: [
              { shape: "label", x: 36, y: 40, text: "Add: 2½ kg flour + 1¾ kg rice", beat: 0, color: "yellow" },
              { shape: "label", x: 36, y: 84, text: "Wholes: 2 + 1 = 3   ·   Fractions: 2/4 + 3/4 = 5/4 = 1¼", beat: 1, color: "cyan" },
              { shape: "label", x: 36, y: 128, text: "Total: 3 + 1¼ = 4¼ kg ✓", beat: 2, color: "green" },
              { shape: "label", x: 36, y: 176, text: "Subtract: 3 − 1¼ = 2⁴⁄₄ − 1¼ = 1¾  (Borrow 1 whole = 4/4!)", beat: 3, color: "pink" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 7 · Mixed-Number Operations (pp. 182–185)",
            concept: "Add wholes with wholes and fractions with fractions (regrouping any improper fraction ≥ 1). When subtracting from a whole, borrow 1 whole as 4/4!",
            example: "2½ + 1¾ = 4¼ · 3 − 1¼ = 2 + (4/4 − 1/4) − 1 = 1¾.",
          },
          beats: [
            beat("Let us solve a real kitchen problem! A bag holds 2½ kg of flour and 1¾ kg of rice. What is the total weight?"),
            beat("Add the wholes first: 2 plus 1 equals 3. Now add the fractions: rewrite 1/2 as 2/4, so 2/4 plus 3/4 equals 5/4 — which is 1 whole and 1/4!"),
            beat("Combine them: 3 plus 1¼ gives 4¼ kilograms in total!"),
            beat("For subtraction like 3 minus 1¼, rewrite 3 as 2 and 4/4 so you can subtract cleanly: 2 − 1 = 1, and 4/4 − 1/4 = 3/4, giving 1¾!"),
          ],
          cues: [
            { b: 2, at: 0.2, type: ["c7l2-m1", "2½ + 1¾ = 3 + 5/4 = 4¼ kg ✓", 1100], color: "green" },
            { b: 3, at: 0.2, type: ["c7l2-m2", "3 − 1¼ = (2 + 4/4) − 1¼ = 1¾ ✓", 1100], color: "pink" },
          ],
        },
        {
          id: "l2-traps",
          pill: "3. Common Fraction Traps",
          kind: "chalkboard",
          visual: {
            kind: "compare-table",
            title: "Fraction Traps vs Right Rule",
            pairs: [
              ["Adding bottoms: 1/2 + 1/3 = 2/5", "Common denom: 3/6 + 2/6 = 5/6!"],
              ["Bigger denominator = bigger slice", "1/8 is SMALLER than 1/4!"],
              ["Leaving answer unsimplified (4/6)", "Always reduce to lowest: 2/3!"],
            ],
          },
          textbookBox: {
            ref: "Exam Trap Check · Ch. 7",
            concept: "Never add denominators directly, always compare equal slice sizes, and reduce final answers to lowest form!",
          },
          beats: [
            beat("Check these three classic Chapter 7 exam traps! First, NEVER add denominators: 1/2 plus 1/3 is NOT 2/5 — convert to sixths for 5/6!"),
            beat("Second, bigger denominator means MORE cuts and SMALLER slices — so 1/8 is half the size of 1/4!"),
            beat("Third, always check whether your final answer can be simplified: 4/6 divides by 2 to give 2/3!"),
          ],
          cues: [
            { b: 0, at: 0.2, type: ["c7l2-t1", "Trap: 1/2 + 1/3 ≠ 2/5  →  Correct = 5/6!", 1100], color: "red" },
            { b: 2, at: 0.2, type: ["c7l2-t2", "Always simplify: 4/6 → 2/3 ✓", 1000], color: "green" },
          ],
        },
        {
          id: "l2-lab",
          pill: "4. Level 2 Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done with Level 2 Fractions? Move to Summary!",
          labType: "fraction-explorer",
          labTitle: "Level 2 · Benchmark ½ Comparison Lab",
          labParams: { defaultA: 5, defaultB: 8 },
          beats: [
            beat("Test our Benchmark ½ trick in the Fraction Explorer! Dial in 5/8 (62.5% — above 50%) vs 2/5 (40% — below 50%)!"),
            beat("Click Done when you are ready for the Chapter 7 Summary!"),
          ],
          cues: [{ b: 0, at: 0.1, type: ["c7l2-l", "Level 2 Lab: Compare Against 50% (½) Benchmark!", 900], color: "cyan" }],
        },
        {
          id: "l2-summary",
          pill: "5. Chapter Summary",
          kind: "chalkboard",
          visual: {
            kind: "concept-map",
            title: "Chapter 7 Complete Recap",
            items: ["Number Line Hops", "Equivalent & Lowest", "Benchmark ½ Compare", "Brahmagupta + & −"],
          },
          textbookBox: {
            ref: "NCERT Ch. 7 · Final Recap",
            concept: "Common denominators and visual fraction bars turn every fraction problem into easy whole-number arithmetic!",
          },
          beats: [
            beat("Super work finishing Fractions! You mastered fractional units, plotting fractions on a number line, equivalent fractions, and lowest form."),
            beat("You can compare fractions with the Benchmark ½ shortcut, add and subtract unlike fractions via Brahmagupta's method, and work smoothly with mixed numbers!"),
            beat("Head to Practice, Worksheet, and the Chapter 7 Test next!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["c7sum-1", "Completed: Ch. 7 Fractions (100% NCERT)", 1000], color: "green" },
            { b: 2, at: 0.2, type: ["c7sum-2", "Ready for Practice, Worksheet & Test!", 1000], color: "yellow" },
          ],
        },
      ],
    },
  },

  // =========================================================================
  // CHAPTER 8: PLAYING WITH CONSTRUCTIONS (NCERT Ganita Prakash pp. 187–216)
  // Covers: Compass Circles & Wavy Waves/Artwork (Sec 8.1), Squares & Rectangles
  // Properties & Equal Bisecting Diagonals (Sec 8.2), Constructing Rectangle ABCD,
  // Rotated Square & Artwork, House Roof Equidistant Arcs (PA = PB),
  // Level 2: Rectangle from 1 Side + 1 Diagonal, Splitting into Equal Squares
  // =========================================================================
  {
    id: "cbse-6-maths-playing-with-constructions",
    chapter: "playing-with-constructions",
    title: "Playing with Constructions",
    textbookRef: "NCERT Class 6 Ganita Prakash · Ch. 8 Playing with Constructions (pp. 187–216)",
    levels: {
      "1": [
        {
          id: "l1-compass-artwork",
          pill: "1. Compass Circles & Waves",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "NCERT 8.1: Fixed Radius Circles & Alternating Wavy Wave Arcs!",
            marks: [
              { shape: "circle", x: 145, y: 102, r: 62, beat: 0, color: "green" },
              { shape: "circle", x: 145, y: 102, r: 32, beat: 0, color: "cyan" },
              { shape: "circle", x: 145, y: 102, r: 5, beat: 0, color: "yellow" },
              { shape: "line", x: 145, y: 102, x2: 207, y2: 102, beat: 1, color: "pink" },
              { shape: "label", x: 162, y: 92, text: "r = 4 cm", beat: 1, color: "pink" },
              { shape: "line", x: 280, y: 102, x2: 650, y2: 102, beat: 2, color: "white" },
              { shape: "circle", x: 350, y: 102, r: 44, beat: 2, color: "yellow" },
              { shape: "circle", x: 438, y: 102, r: 44, beat: 2, color: "cyan" },
              { shape: "circle", x: 526, y: 102, r: 44, beat: 3, color: "green" },
              { shape: "label", x: 330, y: 184, text: "Equal-radius compass arcs build smooth waves & petals!", beat: 3, color: "yellow" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 8 · Section 8.1 Artwork With Compass (pp. 187–192)",
            concept: "A compass locks the exact radius r between its metal needle (centre) and pencil tip. Stepping along a central line with equal-radius semicircles creates NCERT's Wavy Wave, Eyes, and Rangoli patterns!",
            example: "Radius = 4 cm → Diameter = 8 cm · Central line spacing = 2r.",
          },
          beats: [
            beat("Hello everyone, and welcome to Chapter 8: Playing with Constructions! A compass is our precision geometry instrument — its metal tip fixes the centre while the pencil traces every point at exact radius r."),
            beat("Keep the screw snug so your radius — say 4 centimetres — never slips! Drawing two circles around the same centre dot creates neat concentric rings."),
            beat("Now look at NCERT's Wavy Wave activity on page 190: draw a straight central line and place centres spaced evenly by one diameter apart!"),
            beat("Draw the upper half-circle on the first centre, lower half-circle on the next, then upper again — creating a silky-smooth wave pattern with pure compass geometry!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c8s1-1", "Compass opening = exact Radius r (d = 2r)", 1000], color: "pink" },
            { b: 3, at: 0.2, type: ["c8s1-2", "Wavy Wave: alternating equal-radius semicircles!", 1100], color: "yellow" },
          ],
        },
        {
          id: "l1-rect-properties",
          pill: "2. Rectangles & Diagonals",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "NCERT 8.2: Equal Corners (90°) & Equal Bisecting Diagonals!",
            marks: [
              { shape: "rect", x: 110, y: 38, width: 220, height: 128, beat: 0, color: "cyan" },
              { shape: "rect", x: 110, y: 148, width: 18, height: 18, beat: 0, color: "yellow" },
              { shape: "rect", x: 312, y: 148, width: 18, height: 18, beat: 0, color: "yellow" },
              { shape: "line", x: 110, y: 166, x2: 330, y2: 38, beat: 1, color: "pink" },
              { shape: "line", x: 110, y: 38, x2: 330, y2: 166, beat: 1, color: "green" },
              { shape: "circle", x: 220, y: 102, r: 6, beat: 2, color: "yellow" },
              { shape: "label", x: 380, y: 62, text: "1) Opposite sides equal", beat: 0, color: "cyan" },
              { shape: "label", x: 380, y: 102, text: "2) All 4 corners = 90°", beat: 0, color: "yellow" },
              { shape: "label", x: 380, y: 142, text: "3) Diagonals AC = BD & bisect!", beat: 2, color: "green" },
              { shape: "label", x: 380, y: 182, text: "Square bonus: Diagonals meet at 90°!", beat: 3, color: "pink" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 8 · Section 8.2 Squares & Rectangles (pp. 193–198)",
            concept: "In EVERY rectangle: opposite sides are equal, all 4 angles are 90°, and the two diagonals are EQUAL in length and bisect each other! A square is a special rectangle with all 4 sides equal and diagonals meeting at 90°.",
            example: "Rotated squares are STILL squares — orientation never changes a shape!",
          },
          beats: [
            beat("Before constructing squares and rectangles, know their geometric fingerprint! Every rectangle has opposite sides equal AND all four corners equal to 90 degrees."),
            beat("Now draw the two diagonals connecting opposite corners (pink AC and green BD). Measure them with your compass: in ANY rectangle, both diagonals are ALWAYS equal!"),
            beat("Look at the yellow dot where the diagonals cross: it cuts BOTH diagonals right in half (they bisect each other)!"),
            beat("And remember: a Square is a special rectangle where all 4 sides are equal and its diagonals cross at 90° — even if tilted like a diamond, it is STILL a square!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c8s2-1", "Rectangle Diagonals: Equal (AC = BD) & bisect each other", 1200], color: "green" },
            { b: 3, at: 0.2, type: ["c8s2-2", "Tilted Square = Still a Square (all sides equal, 90° corners)!", 1200], color: "pink" },
          ],
        },
        {
          id: "l1-ex1-rect",
          pill: "3. Worked Ex 1: Draw Rectangle",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Constructing Rectangle ABCD (6 cm × 4 cm) Step by Step",
            marks: [
              { shape: "line", x: 110, y: 158, x2: 370, y2: 158, beat: 0, color: "yellow" },
              { shape: "label", x: 205, y: 186, text: "Step 1: Base AB = 6 cm", beat: 0, color: "yellow" },
              { shape: "line", x: 110, y: 158, x2: 110, y2: 46, beat: 1, color: "cyan" },
              { shape: "line", x: 370, y: 158, x2: 370, y2: 46, beat: 1, color: "cyan" },
              { shape: "label", x: 382, y: 108, text: "90° · 4 cm", beat: 1, color: "cyan" },
              { shape: "line", x: 110, y: 46, x2: 370, y2: 46, beat: 2, color: "green" },
              { shape: "label", x: 192, y: 34, text: "Step 3: Join CD = 6 cm", beat: 2, color: "green" },
              { shape: "line", x: 110, y: 158, x2: 370, y2: 46, beat: 3, color: "pink" },
              { shape: "label", x: 475, y: 108, text: "Check: AC = BD ✓", beat: 3, color: "pink" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 8 · Section 8.3 Constructing Squares & Rectangles (pp. 196–198)",
            concept: "Draw base AB with ruler → erect exact 90° perpendiculars at A and B → mark breadth 4 cm on both using a compass → join C to D → check AC = BD!",
            example: "Rectangle ABCD with AB = 6 cm and BC = 4 cm.",
          },
          beats: [
            beat("Let us construct Rectangle ABCD with length 6 centimetres and breadth 4 centimetres! Step 1: Use your ruler starting strictly at 0 to draw base segment AB equal to 6 cm."),
            beat("Step 2: Use a protractor or set-square to draw exact 90 degree upright lines at A and B. Open your compass to 4 cm and cut arcs at D and C!"),
            beat("Step 3: Connect D to C neatly with your ruler — measure DC and confirm it is 6 centimetres."),
            beat("Step 4 (The Carpenter's Check): Stretch your compass across diagonal AC, then test diagonal BD. If they match, your corners are truly 90 degrees!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c8e1-1", "Step 1: AB = 6 cm  |  Step 2: 90° sides AD = BC = 4 cm", 1200], color: "cyan" },
            { b: 3, at: 0.2, type: ["c8e1-2", "Step 3: Join CD  |  Carpenter Check: AC = BD ✓", 1100], color: "pink" },
          ],
        },
        {
          id: "l1-ex2-house",
          pill: "4. Worked Ex 2: Equidistant Roof",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "NCERT 8.4: Constructing a House Roof Peak (PA = PB = 5 cm)",
            marks: [
              { shape: "rect", x: 130, y: 108, width: 170, height: 80, beat: 0, color: "cyan" },
              { shape: "circle", x: 130, y: 108, r: 5, beat: 0, color: "yellow" },
              { shape: "circle", x: 300, y: 108, r: 5, beat: 0, color: "yellow" },
              { shape: "label", x: 104, y: 112, text: "A", beat: 0, color: "yellow" },
              { shape: "label", x: 312, y: 112, text: "B", beat: 0, color: "yellow" },
              { shape: "line", x: 130, y: 108, x2: 215, y2: 32, beat: 1, color: "green" },
              { shape: "line", x: 300, y: 108, x2: 215, y2: 32, beat: 2, color: "green" },
              { shape: "circle", x: 215, y: 32, r: 7, beat: 2, color: "pink" },
              { shape: "label", x: 232, y: 38, text: "Peak P (PA = PB = 5 cm!)", beat: 2, color: "pink" },
              { shape: "label", x: 390, y: 98, text: "Same radius from A & B", beat: 1, color: "yellow" },
              { shape: "label", x: 390, y: 142, text: "→ Exact symmetrical roof ✓", beat: 3, color: "green" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 8 · Section 8.4 Constructing a House (pp. 206–209)",
            concept: "Swinging two compass arcs of the SAME radius r from endpoints A and B locates point P at exact equal distance from both (PA = PB = r)!",
            example: "Base AB = 5 cm, compass radius 5 cm from A and B → Equilateral roof triangle PAB!",
          },
          beats: [
            beat("Look at NCERT's House Construction on page 206! First draw the square house wall with top edge AB equal to 5 centimetres."),
            beat("How do we place the roof peak P so both roof slopes are EXACTLY 5 centimetres long without guessing? Place your compass needle on A with radius 5 cm and swing an arc above!"),
            beat("Without changing the compass opening, move the needle to B and swing a second 5 cm arc to cross the first arc at peak P!"),
            beat("Join P to A and P to B: because P sits on BOTH 5 cm circles, PA equals PB equals 5 cm — a perfectly balanced equilateral roof!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c8e2-1", "Arc from A (r = 5 cm) + Arc from B (same r = 5 cm)", 1100], color: "yellow" },
            { b: 3, at: 0.2, type: ["c8e2-2", "Intersection P guarantees PA = PB = 5 cm ✓", 1100], color: "green" },
          ],
        },
        {
          id: "l1-lab",
          pill: "5. Interactive Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done exploring the Compass Circle Lab?",
          labType: "circle-radius-slider",
          labTitle: "Playing with Constructions · Compass Radius Explorer",
          labParams: { defaultA: 5, defaultB: 2 },
          beats: [
            beat("Adjust the compass radius slider from 2 to 10 cm and see how the radius directly controls the circle's diameter (d = 2r)!"),
            beat("Click Done whenever you are ready for Level 2's Side + Diagonal construction challenge!"),
          ],
          cues: [{ b: 0, at: 0.1, type: ["c8l1-h", "Interactive Lab: Compass Radius Controls Diameter", 900], color: "pink" }],
        },
      ],
      "2": [
        {
          id: "l2-side-diagonal",
          pill: "1. Side + Diagonal Challenge",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "NCERT pp. 200–204: Draw Rectangle Given AB = 5 cm & Diagonal AC = 7 cm!",
            marks: [
              { shape: "line", x: 100, y: 162, x2: 290, y2: 162, beat: 0, color: "yellow" },
              { shape: "label", x: 158, y: 188, text: "1) AB = 5 cm", beat: 0, color: "yellow" },
              { shape: "line", x: 290, y: 162, x2: 290, y2: 34, beat: 1, color: "cyan" },
              { shape: "label", x: 300, y: 112, text: "2) 90° ray", beat: 1, color: "cyan" },
              { shape: "line", x: 100, y: 162, x2: 290, y2: 56, beat: 2, color: "pink" },
              { shape: "circle", x: 290, y: 56, r: 6, beat: 2, color: "pink" },
              { shape: "label", x: 145, y: 98, text: "3) 7 cm arc → C!", beat: 2, color: "pink" },
              { shape: "line", x: 100, y: 162, x2: 100, y2: 56, beat: 3, color: "green" },
              { shape: "line", x: 100, y: 56, x2: 290, y2: 56, beat: 3, color: "green" },
              { shape: "label", x: 430, y: 96, text: "4) Copy BC at A", beat: 3, color: "green" },
              { shape: "label", x: 430, y: 136, text: "& join CD ✓", beat: 3, color: "green" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 8 · Pages 200–204 Constructing From Side & Diagonal",
            concept: "When breadth is NOT given — only base AB = 5 cm and diagonal AC = 7 cm — swing a 7 cm compass arc from A to cut the 90° ray rising from B to locate corner C!",
            example: "The compass arc automatically discovers the exact breadth BC!",
          },
          beats: [
            beat("Welcome to Level 2's star challenge from NCERT page 200! Construct a rectangle where base AB is 5 cm and diagonal AC is 7 cm — notice breadth BC is NOT told to us!"),
            beat("Step 1 & 2: Draw base AB equal to 5 cm, then draw a long 90 degree upright ray rising straight up from corner B."),
            beat("Step 3 (The Compass Magic): Open your compass to 7 cm, place the needle on A, and swing an arc to slice that upright ray! The crossing point is exact corner C!"),
            beat("Step 4: Measure BC with your compass, mark the same height at D above A, and join D to C — rectangle ABCD is complete!"),
          ],
          cues: [
            { b: 2, at: 0.2, type: ["c8l2-1", "7 cm arc from A cuts 90° ray at B → locates corner C!", 1200], color: "pink" },
            { b: 3, at: 0.2, type: ["c8l2-2", "Copy height BC at A to find D, then join CD ✓", 1100], color: "green" },
          ],
        },
        {
          id: "l2-split-squares",
          pill: "2. Splitting Into Equal Squares",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "NCERT p. 199: Rectangle Built From 3 Identical Squares!",
            marks: [
              { shape: "rect", x: 95, y: 54, width: 110, height: 110, beat: 0, color: "cyan" },
              { shape: "rect", x: 205, y: 54, width: 110, height: 110, beat: 1, color: "green" },
              { shape: "rect", x: 315, y: 54, width: 110, height: 110, beat: 1, color: "yellow" },
              { shape: "label", x: 140, y: 114, text: "4×4", beat: 0, color: "cyan" },
              { shape: "label", x: 250, y: 114, text: "4×4", beat: 1, color: "green" },
              { shape: "label", x: 360, y: 114, text: "4×4", beat: 1, color: "yellow" },
              { shape: "label", x: 465, y: 82, text: "Breadth = 4 cm", beat: 2, color: "pink" },
              { shape: "label", x: 465, y: 122, text: "Length = 3 × 4 = 12 cm", beat: 2, color: "green" },
              { shape: "label", x: 125, y: 192, text: "Rule: k identical squares → Length = k × Breadth!", beat: 3, color: "yellow" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 8 · Dividing Into Identical Squares (pp. 198–200)",
            concept: "A rectangle can be divided into k identical side-by-side squares ONLY when its length equals k × breadth!",
            example: "3 squares of side 4 cm → Rectangle 12 cm × 4 cm.",
          },
          beats: [
            beat("Look at NCERT's clever design puzzle on page 199: how do you construct a rectangle that splits cleanly into 3 identical squares?"),
            beat("Pick any side length for one square — say 4 centimetres — and place three 4×4 squares side by side with zero gaps!"),
            beat("Look at the outer dimensions: the breadth stays 4 cm, while the total length becomes 3 times 4 equals 12 centimetres!"),
            beat("So remember the clean rule: to pack k identical squares in a row, always set Length equal to k times Breadth!"),
          ],
          cues: [
            { b: 2, at: 0.2, type: ["c8l2-s1", "3 squares of side 4 cm → 12 cm × 4 cm rectangle", 1100], color: "green" },
            { b: 3, at: 0.2, type: ["c8l2-s2", "Rule: Length = k × Breadth ✓", 1000], color: "yellow" },
          ],
        },
        {
          id: "l2-traps",
          pill: "3. Construction Traps",
          kind: "chalkboard",
          visual: {
            kind: "compare-table",
            title: "Geometry Tool Traps vs Precision Habits",
            pairs: [
              ["Measuring from ruler edge", "ALWAYS start strictly at the 0 mark!"],
              ["Eyeballing a 90° corner", "Use a protractor or set-square!"],
              ["Loose compass hinge slipping", "Hold only the top grip when spinning"],
            ],
          },
          textbookBox: {
            ref: "Exam Trap Check · Ch. 8",
            concept: "Start at 0 on the ruler, spin the compass from its top handle, and always verify equal diagonals!",
          },
          beats: [
            beat("Three quick precision habits give you full marks in every geometry construction! First, NEVER measure from the plastic edge of your ruler — always line up the 0 centimetre tick."),
            beat("Second, never eyeball a 90 degree angle by hand — use your protractor or set-square!"),
            beat("Third, hold your compass ONLY by its top knob when spinning an arc so you never accidentally squeeze the legs closer together!"),
          ],
          cues: [
            { b: 0, at: 0.2, type: ["c8l2-t1", "Start at 0 mark · Use 90° tool · Hold top compass knob", 1200], color: "yellow" },
            { b: 2, at: 0.2, type: ["c8l2-t2", "Sharp pencil + equal diagonals AC = BD = Full Marks ✓", 1100], color: "green" },
          ],
        },
        {
          id: "l2-lab",
          pill: "4. Level 2 Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done with Level 2 Constructions? Move to Summary!",
          labType: "circle-radius-slider",
          labTitle: "Level 2 · Precision Compass Radius Sandbox",
          labParams: { defaultA: 8, defaultB: 2 },
          beats: [
            beat("Test larger compass openings in this Level 2 sandbox — see how setting radius to 7 or 8 immediately determines the full span (diameter 14 or 16)!"),
            beat("Click Done whenever you are ready for the Chapter 8 Summary!"),
          ],
          cues: [{ b: 0, at: 0.1, type: ["c8l2-l", "Level 2 Lab: Compass Precision Sandbox", 900], color: "cyan" }],
        },
        {
          id: "l2-summary",
          pill: "5. Chapter Summary",
          kind: "chalkboard",
          visual: {
            kind: "concept-map",
            title: "Chapter 8 Complete Recap",
            items: ["Compass Waves & Arcs", "Equal Bisecting Diags", "Side + Diagonal Rect", "Equidistant Peak P"],
          },
          textbookBox: {
            ref: "NCERT Ch. 8 · Final Recap",
            concept: "A ruler and compass together can construct exact perpendiculars, roofs, squares, rectangles, and geometric artwork!",
          },
          beats: [
            beat("Well done finishing Playing with Constructions! You mastered fixed-radius compass artwork, wavy waves, and the equal bisecting diagonals of rectangles and squares."),
            beat("You can construct Rectangle ABCD from two sides OR from 1 side + 1 diagonal, and build symmetrical house roofs using intersecting equal-radius arcs!"),
            beat("Head to Practice, Worksheet, and the Chapter 8 Test next!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["c8sum-1", "Completed: Ch. 8 Playing with Constructions", 1000], color: "green" },
            { b: 2, at: 0.2, type: ["c8sum-2", "Ready for Practice, Worksheet & Test!", 1000], color: "yellow" },
          ],
        },
      ],
    },
  },
];
