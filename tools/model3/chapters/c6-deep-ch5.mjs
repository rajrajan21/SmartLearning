// tools/model3/chapters/c6-deep-ch5.mjs
// Full Textbook-Depth Sub-Chapter Module — NCERT Class 6 Ganita Prakash
// Chapter 5: Prime Time (ALL Sections 5.1 through 5.5, pp. 107–128)
// Strictly validated against ChalkVisual.tsx (720x210, green|yellow|cyan|pink|white, polygon [[x,y]], flow<=3, compare<=34ch)

import { beat } from "./c6-part1-ch1-ch2.mjs";

export const CH5_DEEP = {
  id: "cbse-6-maths-prime-time",
  chapter: "prime-time",
  title: "Prime Time",
  textbookRef: "NCERT Class 6 Ganita Prakash · Ch. 5 Prime Time (Sections 5.1–5.5)",
  levels: {
    "1": [
      // -------------------------------------------------------------------
      // 5.1 FACTORS AND MULTIPLES
      // -------------------------------------------------------------------
      {
        id: "l1-sec-5-1-factors-multiples",
        section: "5.1",
        sectionTitle: "5.1 Common Multiples and Common Factors (Basics)",
        pill: "1. 5.1 Factors & Multiples",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 5.1: Factor Pairs of 12 (Finite) vs Multiples (Infinite)",
          marks: [
            { shape: "rect", x: 42, y: 48, width: 162, height: 30, beat: 0, color: "green" },
            { shape: "label", x: 78, y: 102, text: "1 × 12 = 12", beat: 0, color: "green" },
            { shape: "rect", x: 248, y: 40, width: 132, height: 50, beat: 1, color: "yellow" },
            { shape: "label", x: 274, y: 114, text: "2 × 6 = 12", beat: 1, color: "yellow" },
            { shape: "rect", x: 432, y: 32, width: 112, height: 74, beat: 1, color: "cyan" },
            { shape: "label", x: 448, y: 128, text: "3 × 4 = 12", beat: 1, color: "cyan" },
            { shape: "label", x: 42, y: 162, text: "Factors of 12: 1, 2, 3, 4, 6, 12  (6 factors — finite!)", beat: 2, color: "pink" },
            { shape: "label", x: 42, y: 192, text: "Multiples of 12: 12, 24, 36, 48, 60 ... (endless!)", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 5 · Section 5.1 Multiples & Factors (pp. 107–109)",
          concept: "A Factor divides a number evenly with remainder 0. A Multiple is found by multiplying a number by 1, 2, 3 … Every number has 1 and itself as factors!",
          example: "Factors of 12: 1, 2, 3, 4, 6, 12 (finite) · Multiples of 12: 12, 24, 36, 48 … (infinite).",
        },
        tip: "Factors are always ≤ the number (finite list); Multiples are always ≥ the number (infinite list)!",
        beats: [
          beat("Hello everyone, and welcome to Chapter 5: Prime Time! Suppose you have 12 square tiles and arrange them into neat rectangles with zero leftover tiles. First, you can lay 1 long row of 12."),
          beat("Next, arrange them as 2 rows of 6, or 3 rows of 4! Once you reach 4, you repeat 4 times 3 — proving you have caught EVERY factor pair of 12."),
          beat("List every side length in order: 1, 2, 3, 4, 6, and 12 are all 6 Factors of 12! Every factor divides 12 cleanly with zero remainder."),
          beat("Multiples go the other direction: skip-count by 12 to get 12, 24, 36, 48, 60 — multiples keep climbing forever!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["c5-51a-1", "Factors of 12 = 1, 2, 3, 4, 6, 12 (finite, ≤ 12)", 1100], color: "pink" },
          { b: 3, at: 0.2, type: ["c5-51a-2", "Multiples of 12 = 12, 24, 36, 48 ... (infinite, ≥ 12)", 1100], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // 5.1 IDLI-VADA GAME: COMMON MULTIPLES & COMMON FACTORS
      // -------------------------------------------------------------------
      {
        id: "l1-sec-5-1-idli-vada",
        section: "5.1",
        sectionTitle: "5.1 Common Multiples (Idli-Vada) & Common Factors",
        pill: "2. 5.1 Idli-Vada Game",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 5.1: Idli-Vada Common Multiples & Common Factors!",
          marks: [
            { shape: "label", x: 32, y: 36, text: "Idli (×3):  3, 6, 9, 12, [15], 18, 21, 24, 27, [30]", beat: 0, color: "cyan" },
            { shape: "label", x: 32, y: 76, text: "Vada (×5):  5, 10, [15], 20, 25, [30], 35, 40, [45]", beat: 1, color: "yellow" },
            { shape: "rect", x: 36, y: 96, width: 648, height: 40, beat: 2, color: "green" },
            { shape: "label", x: 56, y: 122, text: "Idli-Vada! (Common Multiples): 15, 30, 45, 60 ... (LCM = 15)", beat: 2, color: "green" },
            { shape: "label", x: 32, y: 164, text: "Factors of 12: {1, 2, 3, 4, 6, 12}  ·  of 18: {1, 2, 3, 6, 9, 18}", beat: 3, color: "pink" },
            { shape: "label", x: 32, y: 194, text: "Common Factors of 12 & 18: 1, 2, 3, 6  (Greatest = 6! ✓)", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 5 · Section 5.1 Idli-Vada & Figure it Out (pp. 107–111)",
          concept: "Common Multiples belong to BOTH multiplication tables (3 & 5 meet at 15, 30, 45 …). Common Factors divide BOTH numbers evenly (12 & 18 share 1, 2, 3, 6)!",
          example: "Idli-Vada on 3 & 5 → 15, 30, 45 · Common factors of 12 & 18 → 1, 2, 3, 6.",
        },
        beats: [
          beat("Let us play NCERT's famous Idli-Vada game from page 107! Count 1, 2, 3, 4, 5… around the room: whenever you land on a multiple of 3 (3, 6, 9, 12, 15…), shout 'Idli!'"),
          beat("Whenever you land on a multiple of 5 (5, 10, 15, 20, 25, 30…), shout 'Vada!'"),
          beat("What happens at 15, 30, 45, and 60? Those numbers belong to BOTH tables, so you shout 'Idli-Vada!' — they are the Common Multiples of 3 and 5, with 15 as the smallest (LCM)!"),
          beat("Now check Common Factors in Figure it Out: factors of 12 are 1, 2, 3, 4, 6, 12 and factors of 18 are 1, 2, 3, 6, 9, 18. The numbers appearing in BOTH lists are 1, 2, 3, and 6!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["c5-51b-1", "Idli-Vada (3 & 5): 15, 30, 45, 60 ... (Smallest = 15)", 1200], color: "green" },
          { b: 3, at: 0.2, type: ["c5-51b-2", "Common Factors of 12 & 18 = 1, 2, 3, 6 (Greatest = 6)", 1200], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // 5.2 PRIME VS COMPOSITE NUMBERS
      // -------------------------------------------------------------------
      {
        id: "l1-sec-5-2-prime-composite",
        section: "5.2",
        sectionTitle: "5.2 Prime Numbers (Prime vs Composite)",
        pill: "3. 5.2 Prime vs Composite",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 5.2: Prime Numbers Have EXACTLY 2 Factors (1 and Itself!)",
          marks: [
            { shape: "circle", x: 92, y: 74, r: 28, beat: 0, color: "green" },
            { shape: "label", x: 85, y: 81, text: "2", beat: 0, color: "green" },
            { shape: "circle", x: 185, y: 74, r: 28, beat: 0, color: "green" },
            { shape: "label", x: 178, y: 81, text: "3", beat: 0, color: "green" },
            { shape: "circle", x: 278, y: 74, r: 28, beat: 0, color: "green" },
            { shape: "label", x: 271, y: 81, text: "5", beat: 0, color: "green" },
            { shape: "circle", x: 371, y: 74, r: 28, beat: 1, color: "green" },
            { shape: "label", x: 364, y: 81, text: "7", beat: 1, color: "green" },
            { shape: "circle", x: 464, y: 74, r: 28, beat: 1, color: "green" },
            { shape: "label", x: 452, y: 81, text: "11", beat: 1, color: "green" },
            { shape: "circle", x: 557, y: 74, r: 28, beat: 1, color: "green" },
            { shape: "label", x: 545, y: 81, text: "13", beat: 1, color: "green" },
            { shape: "label", x: 52, y: 142, text: "Composite (> 2 factors): 4, 6, 8, 9, 10, 12, 14, 15, 16 ...", beat: 2, color: "cyan" },
            { shape: "label", x: 52, y: 182, text: "Golden Rules: 1 is NEITHER! · 2 is the ONLY even prime!", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 5 · Section 5.2 Prime Numbers (pp. 112–113)",
          concept: "A Prime number has EXACTLY 2 factors: 1 and itself. A Composite number has MORE than 2 factors. Number 1 has only 1 factor, so 1 is NEITHER prime nor composite!",
          example: "Primes: 2, 3, 5, 7, 11, 13, 17, 19 · Composites: 4, 6, 8, 9, 10, 12.",
        },
        tip: "Never call 1 a prime number, and remember 2 is the ONLY even prime!",
        beats: [
          beat("Some numbers can ONLY be arranged in a single 1-by-n row! Numbers with EXACTLY two factors — 1 and themselves — are called Prime Numbers, starting with 2, 3, and 5."),
          beat("Continuing up gives 7, 11, 13, 17, 19, 23, and 29 — primes are the unbreakable building blocks of all whole numbers!"),
          beat("Numbers with THREE or more factors — like 4 (1, 2, 4), 6 (1, 2, 3, 6), 8, 9, 10, and 12 — are called Composite Numbers."),
          beat("Lock in two golden facts: 1 has only ONE factor, so 1 is NEITHER prime nor composite! And 2 is the smallest and ONLY even prime number!"),
        ],
        cues: [
          { b: 0, at: 0.2, type: ["c5-52a-1", "Prime = Exactly 2 factors (1 & itself): 2, 3, 5, 7, 11, 13...", 1200], color: "green" },
          { b: 3, at: 0.2, type: ["c5-52a-2", "1 = Neither prime nor composite · 2 = ONLY even prime!", 1200], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // 5.2 SIEVE OF ERATOSTHENES (1–100) (4-BEAT FLOW DIAGRAM)
      // -------------------------------------------------------------------
      {
        id: "l1-sec-5-2-sieve",
        section: "5.2",
        sectionTitle: "5.2 Sieve of Eratosthenes (1–100)",
        pill: "4. 5.2 Sieve (1–100)",
        kind: "chalkboard",
        visual: {
          kind: "flow-diagram",
          title: "Section 5.2: Sieve of Eratosthenes (All 25 Primes 1–100)",
          items: ["Cross 1 · Keep 2 (×2)", "Keep 3 (×3) & 5 (×5)", "Keep 7 (×7) → 25 Primes"],
        },
        textbookBox: {
          ref: "NCERT Ch. 5 · Sieve of Eratosthenes (pp. 114–115)",
          concept: "Write 1 to 100 in a grid. Cross out 1. Circle 2 and cross all multiples of 2; repeat for 3, 5, and 7. Every uncrossed number left is PRIME — giving exactly 25 primes up to 100!",
          example: "Smallest prime = 2 · Largest prime under 100 = 97 · Total primes 1–100 = 25!",
        },
        beats: [
          beat("Over 2,200 years ago, Greek mathematician Eratosthenes invented a clever grid sieve to catch ALL prime numbers from 1 to 100 in just four quick passes!"),
          beat("Step 1: Cross out 1 (neither prime nor composite). Circle 2, then cross out every multiple of 2 (4, 6, 8, …, 100) — instantly clearing half the entire grid!"),
          beat("Step 2: Circle the next open number, 3, and cross out its multiples (9, 15, 21…). Then circle 5 and cross out all remaining numbers ending in 5 (25, 35, 55, 65, 85, 95)!"),
          beat("Step 3: Circle 7 and cross out its last three uncrossed multiples — 49, 77, and 91! Now STOP: every single remaining uncrossed number (all 25 of them up to 97) is guaranteed PRIME!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c5-52b-1", "Cross 1, then cross multiples of 2, 3, 5, and 7", 1100], color: "cyan" },
          { b: 3, at: 0.2, type: ["c5-52b-2", "Exactly 25 Primes from 1 to 100 (2 up to 97) ✓", 1100], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 5.2 TWIN PRIMES & PRIME SUMS
      // -------------------------------------------------------------------
      {
        id: "l1-sec-5-2-twin-primes",
        section: "5.2",
        sectionTitle: "5.2 Twin Primes & Prime Sums",
        pill: "5. 5.2 Twin Primes",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 5.2 Explorations: Twin Primes & Sums of Primes!",
          marks: [
            { shape: "label", x: 34, y: 38, text: "Twin Primes (differ by 2): (3,5) (5,7) (11,13) (17,19) (29,31)", beat: 0, color: "yellow" },
            { shape: "label", x: 34, y: 80, text: "More under 100: (41,43)  (59,61)  (71,73)  → 8 twin pairs!", beat: 1, color: "cyan" },
            { shape: "label", x: 34, y: 126, text: "Even > 4 as 2 Primes: 10=3+7 · 16=5+11 · 24=11+13 · 36=17+19", beat: 2, color: "green" },
            { shape: "label", x: 34, y: 172, text: "Odd as 3 Primes: 15 = 3 + 5 + 7   |   21 = 3 + 7 + 11 ✓", beat: 3, color: "pink" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 5 · Figure it Out Prime Patterns (pp. 115–116)",
          concept: "Twin Primes are prime pairs separated by a gap of 2 (there are 8 pairs below 100). Every even number > 4 can be written as the sum of two odd primes!",
          example: "Twin primes: (11, 13), (71, 73) · Sum of 2 primes: 24 = 11 + 13 = 7 + 17.",
        },
        beats: [
          beat("Look closely at the 25 primes from our Sieve! Notice how some primes live almost next door separated by just 2: (3, 5), (5, 7), (11, 13), (17, 19), and (29, 31) — called Twin Primes!"),
          beat("Check the rest of the grid up to 100: we also find (41, 43), (59, 61), and (71, 73) — making 8 twin prime pairs below 100!"),
          beat("Now try NCERT's Figure it Out puzzle: write even numbers as a sum of TWO primes! 10 = 3 + 7, 16 = 5 + 11, 24 = 11 + 13, and 36 = 17 + 19!"),
          beat("You can even write odd numbers like 15 and 21 as a sum of THREE primes: 15 = 3 + 5 + 7, and 21 = 3 + 7 + 11!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c5-52c-1", "8 Twin Prime pairs under 100: (3,5) ... up to (71,73)", 1200], color: "yellow" },
          { b: 2, at: 0.2, type: ["c5-52c-2", "24 = 11 + 13  |  36 = 17 + 19  |  15 = 3 + 5 + 7 ✓", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 5.3 CO-PRIME NUMBERS FOR SAFEST TREASURES
      // -------------------------------------------------------------------
      {
        id: "l1-sec-5-3-safest-treasures",
        section: "5.3",
        sectionTitle: "5.3 Co-prime Numbers for Safest Treasures",
        pill: "6. 5.3 Safest Treasures",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 5.3: Treasure Hunt Jumps — Why Co-Primes Have GCD = 1!",
          marks: [
            { shape: "line", x: 55, y: 74, x2: 665, y2: 74, beat: 0, color: "cyan" },
            { shape: "circle", x: 255, y: 74, r: 10, beat: 0, color: "pink" },
            { shape: "label", x: 214, y: 46, text: "Trap at 12!", beat: 0, color: "pink" },
            { shape: "circle", x: 525, y: 74, r: 12, beat: 1, color: "yellow" },
            { shape: "label", x: 472, y: 46, text: "Treasure at 25 ★", beat: 1, color: "yellow" },
            { shape: "label", x: 42, y: 120, text: "Jump 4 lands: 4, 8, [12 TRAP!] → 4 & 12 share factor 4!", beat: 1, color: "pink" },
            { shape: "label", x: 42, y: 156, text: "Jump 5 lands: 5, 10, 15, 20, [25 ★] → 5 & 12 share ONLY 1!", beat: 2, color: "green" },
            { shape: "label", x: 42, y: 192, text: "Co-Prime Pair = ONLY common factor is 1 (GCD = 1)!", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 5 · Section 5.3 Co-prime Numbers for Safest Treasures (pp. 116–118)",
          concept: "In NCERT's Treasure Hunt, if a trap sits at 12 and your jump size is 5, you jump right OVER 12 safely (5, 10, 15, 20, 25) because 5 and 12 share ONLY the common factor 1 — they are Co-Prime!",
          example: "4 & 12 share factor 4 (hit trap!) · 5 & 12 share ONLY 1 (Co-Prime — safe!).",
        },
        beats: [
          beat("Section 5.3 tells a thrilling Treasure Hunt story! Imagine stepping stones numbered 1, 2, 3… with a dangerous trap at stone 12 and a golden treasure chest at stone 25!"),
          beat("If you pick jump size 4 (landing on 4, 8, 12…), you fall straight into the trap at 12 because 4 and 12 share a common factor bigger than 1!"),
          beat("Now pick jump size 5 (landing on 5, 10, 15, 20, 25): you leap cleanly OVER 12 and land right on the treasure! Why? Because 5 and 12 share NO common factor greater than 1!"),
          beat("Two numbers whose ONLY common factor is 1 (Greatest Common Divisor = 1) are called Co-Prime Numbers!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["c5-53a-1", "5 & 12 share only factor 1 → Jump 5 clears Trap 12 safely!", 1200], color: "green" },
          { b: 3, at: 0.2, type: ["c5-53a-2", "Co-Prime Numbers: Only common factor = 1 (GCD = 1)", 1100], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // 5.3 TESTING CO-PRIMALITY (WORKED FIGURE IT OUT)
      // -------------------------------------------------------------------
      {
        id: "l1-sec-5-3-testing-coprimes",
        section: "5.3",
        sectionTitle: "5.3 Testing Co-Prime Pairs (Figure it Out)",
        pill: "7. 5.3 Testing Co-Primes",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 5.3 Figure it Out: Can Two Composite Numbers Be Co-Prime?",
          marks: [
            { shape: "label", x: 36, y: 38, text: "Test (8, 15): Both are COMPOSITE — are they Co-Prime?", beat: 0, color: "yellow" },
            { shape: "label", x: 36, y: 78, text: "Factors of 8: {1, 2, 4, 8}   |   of 15: {1, 3, 5, 15}", beat: 1, color: "cyan" },
            { shape: "label", x: 36, y: 118, text: "Common Factor = ONLY {1}  →  YES! 8 & 15 are Co-Prime ✓", beat: 2, color: "green" },
            { shape: "label", x: 36, y: 158, text: "Test (12, 18): Share {1, 2, 3, 6}  →  NOT Co-Prime ✗", beat: 2, color: "pink" },
            { shape: "label", x: 36, y: 194, text: "Shortcuts: ANY 2 consecutive numbers (14,15) or 2 primes → Co-Prime!", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 5 · Testing Co-Primality (pp. 117–118)",
          concept: "Co-prime numbers do NOT have to be prime themselves! As long as their ONLY common factor is 1, even two composite numbers (like 8 & 15, or 9 & 16) are co-prime!",
          example: "(8, 15) → Co-prime ✓ · (14, 15) → Co-prime ✓ · (12, 18) → share 6 → NOT co-prime.",
        },
        beats: [
          beat("Here is a classic NCERT Figure it Out question: can two COMPOSITE numbers be co-prime? Let us test 8 and 15!"),
          beat("List all factors of 8: 1, 2, 4, 8. List all factors of 15: 1, 3, 5, 15."),
          beat("Compare both lists: the ONLY number they share is 1 — so YES, 8 and 15 are Co-Prime! Meanwhile, 12 and 18 share 2, 3, and 6, so they are NOT co-prime."),
          beat("Two awesome shortcuts to remember: ANY two consecutive numbers (like 14 and 15, or 99 and 100) are ALWAYS co-prime, and ANY two distinct primes (like 7 and 11) are ALWAYS co-prime!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["c5-53b-1", "(8, 15): Both composite, share ONLY 1 → Co-Prime ✓", 1200], color: "green" },
          { b: 3, at: 0.2, type: ["c5-53b-2", "Any 2 consecutive numbers (14, 15) are ALWAYS Co-Prime!", 1200], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // LEVEL 1 INTERACTIVE LAB
      // -------------------------------------------------------------------
      {
        id: "l1-lab-prime-time",
        section: "5.3",
        sectionTitle: "5.3 Level 1 Interactive Factor Lab",
        pill: "8. Level 1 Lab",
        kind: "interactive-lab",
        autoStop: true,
        confirmPrompt: "Done exploring Level 1 (Sections 5.1–5.3)? Move to Level 2 (Prime Factorisation & Divisibility Tests)!",
        labType: "concept-explorer",
        labTitle: "Prime Time · Factor Pairs & Idli-Vada Multiples Lab",
        labParams: { defaultA: 3, defaultB: 5 },
        beats: [
          beat("Explore products in this Level 1 Lab! Check 3 × 5 = 15 (first Idli-Vada common multiple!), 4 × 9 = 36, and 8 × 15 = 120 (co-prime product!)."),
          beat("Click Done whenever you are ready to enter Level 2: Prime Factorisation (5.4) and Divisibility Tests (5.5)!"),
        ],
        cues: [{ b: 0, at: 0.1, type: ["c5-l1-lab", "Interactive Lab: 3 × 5 = 15 (Co-Prime First Common Multiple!)", 900], color: "pink" }],
      },
    ],

    "2": [
      // -------------------------------------------------------------------
      // 5.4 PRIME FACTORISATION (FACTOR TREES & UNIQUENESS)
      // -------------------------------------------------------------------
      {
        id: "l2-sec-5-4-factor-trees",
        section: "5.4",
        sectionTitle: "5.4 Prime Factorisation (Factor Trees)",
        pill: "1. 5.4 Factor Trees",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 5.4: Two Different Trees for 60 → EXACT Same Prime DNA!",
          marks: [
            { shape: "circle", x: 185, y: 34, r: 21, beat: 0, color: "yellow" },
            { shape: "label", x: 173, y: 40, text: "60", beat: 0, color: "yellow" },
            { shape: "line", x: 170, y: 50, x2: 118, y2: 88, beat: 1, color: "cyan" },
            { shape: "line", x: 200, y: 50, x2: 252, y2: 88, beat: 1, color: "cyan" },
            { shape: "label", x: 108, y: 108, text: "6", beat: 1, color: "cyan" },
            { shape: "label", x: 242, y: 108, text: "10", beat: 1, color: "cyan" },
            { shape: "line", x: 112, y: 116, x2: 84, y2: 150, beat: 2, color: "green" },
            { shape: "line", x: 118, y: 116, x2: 146, y2: 150, beat: 2, color: "green" },
            { shape: "line", x: 246, y: 116, x2: 218, y2: 150, beat: 2, color: "green" },
            { shape: "line", x: 256, y: 116, x2: 284, y2: 150, beat: 2, color: "green" },
            { shape: "label", x: 76, y: 172, text: "2 · 3 · 2 · 5", beat: 2, color: "green" },
            { shape: "circle", x: 520, y: 34, r: 21, beat: 2, color: "yellow" },
            { shape: "label", x: 508, y: 40, text: "60", beat: 2, color: "yellow" },
            { shape: "line", x: 505, y: 50, x2: 455, y2: 88, beat: 2, color: "pink" },
            { shape: "line", x: 535, y: 50, x2: 585, y2: 88, beat: 2, color: "pink" },
            { shape: "label", x: 446, y: 108, text: "4", beat: 2, color: "pink" },
            { shape: "label", x: 575, y: 108, text: "15", beat: 2, color: "pink" },
            { shape: "label", x: 422, y: 162, text: "2·2  ×  3·5 = SAME!", beat: 3, color: "yellow" },
            { shape: "label", x: 170, y: 202, text: "Unique Prime Factorisation: 60 = 2 × 2 × 3 × 5 ✓", beat: 3, color: "green" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 5 · Section 5.4 Prime Factorisation (pp. 119–121)",
          concept: "Breaking any composite number down until every branch ends in a prime gives its Prime Factorisation. Regardless of how you split it, the final prime factors are ALWAYS UNIQUE (up to order)!",
          example: "60 = 6×10 = 2×3×2×5 · 60 = 4×15 = 2×2×3×5 → Exact same primes: 2 × 2 × 3 × 5!",
        },
        beats: [
          beat("Welcome to Level 2 — Sections 5.4 and 5.5! Let us discover the Fundamental Theorem of Arithmetic using Factor Trees for 60."),
          beat("Tree 1 (left): Split 60 into 6 times 10. Neither is prime yet, so split 6 into 2 times 3, and split 10 into 2 times 5 — every leaf is now prime!"),
          beat("Tree 2 (right): Suppose your friend starts differently by splitting 60 into 4 times 15! Split 4 into 2 times 2, and split 15 into 3 times 5."),
          beat("Compare the sorted prime leaves of BOTH trees: 2 × 2 × 3 × 5! No matter which route you take, every number has ONE unique 'Prime DNA'!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c5-54a-1", "Tree 1: 60 = 6 × 10 = (2 × 3) × (2 × 5)", 1100], color: "cyan" },
          { b: 3, at: 0.2, type: ["c5-54a-2", "Tree 2: 60 = 4 × 15 = 2 × 2 × 3 × 5 (ALWAYS UNIQUE! ✓)", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 5.4 REPEATED DIVISION METHOD (4-BEAT FLOW DIAGRAM)
      // -------------------------------------------------------------------
      {
        id: "l2-sec-5-4-repeated-division",
        section: "5.4",
        sectionTitle: "5.4 Repeated Prime Division",
        pill: "2. 5.4 Repeated Division",
        kind: "chalkboard",
        visual: {
          kind: "flow-diagram",
          title: "Section 5.4: Systematic Prime Division of 72 & 140",
          items: ["72 ÷ 2→36 ÷ 2→18 ÷ 2→9", "9 ÷ 3 → 3 ÷ 3 → 1", "72 = 2×2×2×3×3 ✓"],
        },
        textbookBox: {
          ref: "NCERT Ch. 5 · Systematic Prime Factorisation (pp. 121–122)",
          concept: "For bigger numbers, divide repeatedly by the smallest prime that fits (2, then 3, then 5, then 7…) until you reach 1!",
          example: "72 = 2 × 2 × 2 × 3 × 3 · 140 = 2 × 2 × 5 × 7.",
        },
        beats: [
          beat("When a number is larger — like 72 or 140 — drawing a neat Repeated Division ladder keeps your work super organised! Always start dividing by the smallest prime, 2."),
          beat("Step 1 (Divide by 2s): 72 ÷ 2 = 36; 36 ÷ 2 = 18; 18 ÷ 2 = 9. Now 9 is odd, so 2 no longer divides it!"),
          beat("Step 2 (Move up to 3): 9 ÷ 3 = 3; and 3 ÷ 3 = 1! Reaching 1 means we are completely finished!"),
          beat("Step 3: Multiply all the prime divisors down the ladder: 72 = 2 × 2 × 2 × 3 × 3! Check 140 the same way: 140 ÷ 2 = 70 ÷ 2 = 35 ÷ 5 = 7 ÷ 7 = 1 → 140 = 2 × 2 × 5 × 7!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c5-54b-1", "72 → ÷2 (36) → ÷2 (18) → ÷2 (9) → ÷3 (3) → ÷3 (1)", 1200], color: "cyan" },
          { b: 3, at: 0.2, type: ["c5-54b-2", "72 = 2×2×2×3×3   |   140 = 2×2×5×7 ✓", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 5.4 CHECKING DIVISIBILITY, COMMON FACTORS & MULTIPLES VIA PRIMES
      // -------------------------------------------------------------------
      {
        id: "l2-sec-5-4-prime-applications",
        section: "5.4",
        sectionTitle: "5.4 Divisibility & Common Factors via Primes",
        pill: "3. 5.4 Prime Applications",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 5.4 (pp. 122–124): Unlocking Divisibility, GCF & LCM With Primes!",
          marks: [
            { shape: "label", x: 34, y: 36, text: "Check: Does 15 (= 3 × 5) divide 360 (= 2×2×2×3×3×5)?", beat: 0, color: "yellow" },
            { shape: "label", x: 34, y: 74, text: "Both 3 and 5 sit inside 360 → YES! (360 ÷ 15 = 24 ✓)", beat: 1, color: "green" },
            { shape: "label", x: 34, y: 116, text: "Does 18 (= 2×3×3) divide 60 (= 2×2×3×5)? NO (only one 3!)", beat: 2, color: "pink" },
            { shape: "label", x: 34, y: 158, text: "36 = [2×2×3] × 3   &   60 = [2×2×3] × 5", beat: 3, color: "cyan" },
            { shape: "label", x: 34, y: 192, text: "Shared primes = GCF: 2×2×3 = 12  |  LCM: 12×3×5 = 180 ✓", beat: 3, color: "green" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 5 · Checking Divisibility via Prime Factorisation (pp. 122–124)",
          concept: "Number A divides Number B iff EVERY prime factor of A appears (with at least the same count!) inside B's prime factorisation. Shared primes multiply to give the Greatest Common Factor!",
          example: "36 = 2×2×3×3 & 60 = 2×2×3×5 → Shared = 2×2×3 = 12 (GCF) · LCM = 180!",
        },
        beats: [
          beat("Why is Prime Factorisation so powerful? Look at NCERT page 122: without doing long division, check if 15 divides 360! Write 15 as 3 × 5, and 360 as 2×2×2×3×3×5."),
          beat("Since BOTH 3 and 5 appear inside 360, 15 MUST divide 360 cleanly! Cross out 3×5 and the leftover primes (2×2×2×3 = 24) even tell you the exact quotient: 360 ÷ 15 = 24!"),
          beat("Now test: does 18 (= 2×3×3) divide 60 (= 2×2×3×5)? Notice 18 needs TWO 3s, while 60 only has ONE 3 — so NO, 18 does NOT divide 60!"),
          beat("Better yet, compare 36 (2×2×3×3) and 60 (2×2×3×5): their shared primes 2×2×3 = 12 give the Greatest Common Factor, and multiplying by the leftover 3 and 5 gives LCM = 12×3×5 = 180!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c5-54c-1", "360 contains (3 × 5) → 15 divides 360 (quotient = 24 ✓)", 1200], color: "green" },
          { b: 3, at: 0.2, type: ["c5-54c-2", "GCF(36,60) = 2×2×3 = 12  |  LCM(36,60) = 180 ✓", 1200], color: "cyan" },
        ],
      },

      // -------------------------------------------------------------------
      // 5.5 DIVISIBILITY TESTS BY 10, 5 AND 2
      // -------------------------------------------------------------------
      {
        id: "l2-sec-5-5-div-10-5-2",
        section: "5.5",
        sectionTitle: "5.5 Divisibility Tests (10, 5 and 2)",
        pill: "4. 5.5 Rules: 10, 5, 2",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 5.5: Why ONLY the Ones Digit Matters for 10, 5 & 2!",
          marks: [
            { shape: "label", x: 36, y: 36, text: "Why? Any number like 4,736 = 4,730 (multiple of 10!) + 6", beat: 0, color: "yellow" },
            { shape: "label", x: 36, y: 80, text: "• Divisible by 10: Ones digit MUST be 0  (e.g. 540, 8,900)", beat: 1, color: "cyan" },
            { shape: "label", x: 36, y: 124, text: "• Divisible by 5:  Ones digit is 0 or 5  (e.g. 475, 540)", beat: 2, color: "green" },
            { shape: "label", x: 36, y: 168, text: "• Divisible by 2:  Ones digit is EVEN: 0, 2, 4, 6, or 8!", beat: 3, color: "pink" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 5 · Section 5.5 Divisibility by 10, 5, 2 (pp. 124–125)",
          concept: "Because every multiple of 10 (10, 20, 30 …) already divides evenly by 10, 5, AND 2, we ONLY ever need to check the last (ones) digit!",
          example: "540 divides by 10, 5, and 2 · 475 divides by 5 only · 4,736 divides by 2 only.",
        },
        beats: [
          beat("In Section 5.5, NCERT explains not just WHAT the divisibility rules are, but WHY they work! Split any number like 4,736 into 4,730 + 6. Since 4,730 is a multiple of 10, it ALREADY divides evenly by 10, 5, and 2 — so ONLY the ones digit (6) decides!"),
          beat("Rule for 10: a number is divisible by 10 ONLY if its ones digit is 0 (like 540 or 8,900)."),
          beat("Rule for 5: a number is divisible by 5 ONLY if its ones digit is 0 or 5 (like 475 or 540). Notice every multiple of 10 is automatically a multiple of 5!"),
          beat("Rule for 2: a number is divisible by 2 ONLY if its ones digit is even — 0, 2, 4, 6, or 8 (like 4,736)!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c5-55a-1", "By 10 → ends 0  |  By 5 → ends 0 or 5", 1100], color: "cyan" },
          { b: 3, at: 0.2, type: ["c5-55a-2", "By 2 → ends 0, 2, 4, 6, or 8 (even!)", 1100], color: "pink" },
        ],
      },

      // -------------------------------------------------------------------
      // 5.5 DIVISIBILITY TESTS BY 4 AND 8
      // -------------------------------------------------------------------
      {
        id: "l2-sec-5-5-div-4-8",
        section: "5.5",
        sectionTitle: "5.5 Divisibility Tests (4 and 8)",
        pill: "5. 5.5 Rules: 4 & 8",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 5.5: Why Last 2 Digits Decide 4 & Last 3 Digits Decide 8!",
          marks: [
            { shape: "label", x: 34, y: 36, text: "Since 100 = 4 × 25 → Every hundred divides by 4!", beat: 0, color: "yellow" },
            { shape: "label", x: 34, y: 74, text: "Rule for 4: Check LAST 2 digits → 3,216 (16 ÷ 4 = 4 ✓)", beat: 1, color: "green" },
            { shape: "label", x: 34, y: 118, text: "Since 1,000 = 8 × 125 → Every thousand divides by 8!", beat: 2, color: "cyan" },
            { shape: "label", x: 34, y: 156, text: "Rule for 8: Check LAST 3 digits → 7,216 (216 ÷ 8 = 27 ✓)", beat: 3, color: "green" },
            { shape: "label", x: 34, y: 192, text: "Counterexample: 4,124 → 24÷4 ✓ (div by 4), 124÷8 = 15 R4 ✗", beat: 3, color: "pink" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 5 · Section 5.5 Divisibility by 4 & 8 (pp. 125–127)",
          concept: "100 ÷ 4 = 25, so ONLY the last 2 digits decide divisibility by 4! 1,000 ÷ 8 = 125, so ONLY the last 3 digits decide divisibility by 8!",
          example: "7,216 divides by BOTH 4 (16÷4) and 8 (216÷8 = 27) · 4,124 divides by 4 only!",
        },
        beats: [
          beat("Why can't we use just the last digit for 4? Because 10 does NOT divide by 4! However, 100 equals 4 times 25 — so EVERY hundred (100, 200, 3,200…) divides evenly by 4!"),
          beat("Therefore, to test divisibility by 4 on a huge number like 3,216, ignore 3,200 and check ONLY the last 2 digits: 16 ÷ 4 = 4 → YES, 3,216 is divisible by 4!"),
          beat("What about 8? Notice 100 does NOT divide by 8 (100 = 8×12 R4), but 1,000 equals 8 times 125 — so EVERY thousand divides evenly by 8!"),
          beat("Therefore, check ONLY the last 3 digits for 8! In 7,216, 216 ÷ 8 = 27 (YES ✓). In 4,124, 24 divides by 4 (YES ✓), yet 124 ÷ 8 leaves remainder 4 (NOT divisible by 8 ✗)!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c5-55b-1", "By 4: Last 2 digits ÷ 4 (since 100 = 4 × 25)", 1100], color: "yellow" },
          { b: 3, at: 0.2, type: ["c5-55b-2", "By 8: Last 3 digits ÷ 8 (since 1,000 = 8 × 125) ✓", 1100], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 5.5 WORKED FIGURE IT OUT (MISSING DIGITS & COMBINED TESTS)
      // -------------------------------------------------------------------
      {
        id: "l2-sec-5-5-figure-it-out",
        section: "5.5",
        sectionTitle: "5.5 Figure it Out Divisibility Puzzles",
        pill: "6. 5.5 Figure it Out",
        kind: "chalkboard",
        visual: {
          kind: "flow-diagram",
          title: "NCERT Ch. 5 Figure it Out: Missing Digits & Logic Checks!",
          items: ["4,3*2 ÷ 4 → * = 1,3,5,7,9", "Div by 8 → Auto ÷ 4 & 2", "4,725 → ÷5, ÷3 & ÷9 ✓"],
        },
        textbookBox: {
          ref: "NCERT Ch. 5 · Figure it Out Divisibility (pp. 126–128)",
          concept: "Solve missing-digit puzzles using exact last-digit rules! Remember: divisible by 8 ALWAYS implies divisible by 4 and 2, AND divisible by 10 ALWAYS implies divisible by 5 and 2!",
          example: "Make 4,3*2 divisible by 4 → last 2 digits (*2) must be 12, 32, 52, 72, or 92 → * = 1, 3, 5, 7, 9!",
        },
        beats: [
          beat("Let us solve three classic NCERT Figure it Out divisibility puzzles cleanly!"),
          beat("Puzzle 1: Which digits can replace the star in 4,3*2 so the number is divisible by 4? Only the last two digits (*2) matter! Test multiples of 4 ending in 2: 12, 32, 52, 72, and 92 — so the star can be 1, 3, 5, 7, or 9!"),
          beat("Puzzle 2 (True or False): 'Every number divisible by 8 is also divisible by 4 and 2.' TRUE! Because 8 = 4×2 = 2×2×2! Reverse statement 'divisible by 4 implies by 8' is FALSE (check 12)!"),
          beat("Puzzle 3 (Multi-rule check): Test 4,725 — ends in 5 (divisible by 5, NOT 2 or 10), and digit sum 4+7+2+5 = 18 (divisible by BOTH 3 and 9)!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c5-55ex-1", "4,3*2 ÷ 4 → *2 ∈ {12, 32, 52, 72, 92} → * = 1,3,5,7,9 ✓", 1200], color: "yellow" },
          { b: 2, at: 0.2, type: ["c5-55ex-2", "Div by 8 ⇒ Div by 4 & 2 ✓  (Converse is FALSE!)", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 5.5 COMMON EXAM TRAPS
      // -------------------------------------------------------------------
      {
        id: "l2-sec-5-5-traps",
        section: "5.5",
        sectionTitle: "5.5 Common Exam Traps",
        pill: "7. 5.5 Exam Traps",
        kind: "chalkboard",
        visual: {
          kind: "compare-table",
          title: "Chapter 5 Exam Traps vs Right Rule",
          pairs: [
            ["Thinking 1 is a prime number", "1 has only 1 factor (needs 2!)"],
            ["Thinking 51, 87, 91 are prime", "51=3×17 · 87=3×29 · 91=7×13!"],
            ["Thinking div by 4 → div by 8", "12, 20, 28 divide by 4, NOT 8!"],
          ],
        },
        textbookBox: {
          ref: "Exam Trap Check · Ch. 5 (Sections 5.1–5.5)",
          concept: "Watch out for 1, sneaky odd composites (51, 87, 91), and remember that divisibility by 4 does NOT guarantee divisibility by 8!",
        },
        beats: [
          beat("Check these three classic Chapter 5 exam traps! First, 1 is NEVER prime (it has only 1 factor, not 2), and 2 is the ONLY even prime."),
          beat("Second, always test divisibility by 3 and 7 on sneaky odd composites: 51 = 3×17, 87 = 3×29, and 91 = 7×13!"),
          beat("Third, divisible by 8 ALWAYS guarantees divisible by 4, but NOT the other way around — 12, 20, and 28 divide by 4 yet leave remainder 4 when divided by 8!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c5-trap-1", "Sneaky Composites: 51=3×17 · 87=3×29 · 91=7×13!", 1200], color: "pink" },
          { b: 2, at: 0.2, type: ["c5-trap-2", "12 ÷ 4 = 3 ✓, but 12 ÷ 8 = 1 R 4 ✗", 1100], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // LEVEL 2 INTERACTIVE LAB
      // -------------------------------------------------------------------
      {
        id: "l2-lab-prime-time",
        section: "5.5",
        sectionTitle: "5.5 Level 2 Interactive Prime Lab",
        pill: "8. Level 2 Lab",
        kind: "interactive-lab",
        autoStop: true,
        confirmPrompt: "Done with Chapter 5 (Sections 5.1–5.5)? Ready for Practice & Chapter Test!",
        labType: "concept-explorer",
        labTitle: "Level 2 · Prime Product & Divisibility Lab",
        labParams: { defaultA: 7, defaultB: 13 },
        beats: [
          beat("Test products of primes in this Level 2 Lab! Check 7 × 13 = 91 (the sneakiest composite under 100!), 3 × 17 = 51, and 8 × 15 = 120 (divisible by 2, 3, 4, 5, 8, and 10!)."),
          beat("Click Done whenever you are ready to tackle the full Chapter 5 Practice, Printable Worksheet, and Chapter Test!"),
        ],
        cues: [{ b: 0, at: 0.1, type: ["c5-l2-lab", "Level 2 Lab: 7 × 13 = 91 (Verify Prime DNA!)", 900], color: "cyan" }],
      },
    ],
  },
};