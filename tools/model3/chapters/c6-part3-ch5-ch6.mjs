// tools/model3/chapters/c6-part3-ch5-ch6.mjs
// Audited & upgraded 100% NCERT Ganita Prakash Class 6 — Chapters 5 & 6
// Strictly matches ChalkVisual.tsx (720x210, marks colors: green|yellow|cyan|pink|white, polygon [[x,y]], flow<=3, compare<=34ch)

import { beat } from "./c6-part1-ch1-ch2.mjs";

export const PART3_CHAPTERS = [
  // =========================================================================
  // CHAPTER 5: PRIME TIME (NCERT Ganita Prakash pp. 107–128)
  // Covers: Factors & Multiples, Idli-Vada Common Multiples & Common Factors,
  // Prime vs Composite (1 neither, 2 only even), Sieve of Eratosthenes (1-100),
  // Prime Factor Trees (36 & 60), Divisibility (2,3,4,5,8,9,10),
  // Co-Primes & Prime-Factor Divisibility, Twin Primes & Goldbach Sums
  // =========================================================================
  {
    id: "cbse-6-maths-prime-time",
    chapter: "prime-time",
    title: "Prime Time",
    textbookRef: "NCERT Class 6 Ganita Prakash · Ch. 5 Prime Time (pp. 107–128)",
    levels: {
      "1": [
        {
          id: "l1-factors-multiples",
          pill: "1. Factors & Multiples",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "All Rectangle Factor Pairs of 12 (Finite Factors vs Infinite Multiples)",
            marks: [
              { shape: "rect", x: 45, y: 52, width: 165, height: 30, beat: 0, color: "green" },
              { shape: "label", x: 82, y: 108, text: "1 × 12 = 12", beat: 0, color: "green" },
              { shape: "rect", x: 255, y: 44, width: 135, height: 52, beat: 1, color: "yellow" },
              { shape: "label", x: 280, y: 120, text: "2 × 6 = 12", beat: 1, color: "yellow" },
              { shape: "rect", x: 445, y: 36, width: 115, height: 76, beat: 1, color: "cyan" },
              { shape: "label", x: 462, y: 136, text: "3 × 4 = 12", beat: 1, color: "cyan" },
              { shape: "label", x: 45, y: 168, text: "Factors of 12: 1, 2, 3, 4, 6, 12  (6 factors — finite!)", beat: 2, color: "pink" },
              { shape: "label", x: 45, y: 196, text: "Multiples of 12: 12, 24, 36, 48, 60 ... (endless!)", beat: 3, color: "yellow" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 5 · Section 5.1 Factors & Multiples (pp. 107–109)",
            concept: "A factor divides a number evenly with remainder 0. A multiple is obtained by multiplying the number by 1, 2, 3 … Every number has 1 and itself as factors.",
            example: "Factors of 12: 1, 2, 3, 4, 6, 12 · Multiples of 12: 12, 24, 36, 48 …",
          },
          tip: "Factors are ≤ the number (finite); Multiples are ≥ the number (infinite)!",
          beats: [
            beat("Hello everyone, and welcome to Chapter 5: Prime Time! Suppose you have 12 square tiles and want to arrange them into neat rectangles with zero leftover tiles. First, you can lay 1 long row of 12."),
            beat("You can also build 2 rows of 6, or 3 rows of 4! Once you check 4, you repeat 4 times 3 — so you have found EVERY factor pair of 12."),
            beat("Listing every side length in order gives all 6 factors of 12: 1, 2, 3, 4, 6, and 12. Notice every factor is smaller than or equal to 12!"),
            beat("Multiples go the opposite way: skip-count by 12 to get 12, 24, 36, 48, 60 — multiples keep growing forever!"),
          ],
          cues: [
            { b: 2, at: 0.2, type: ["c5s1-1", "Factors of 12 = 1, 2, 3, 4, 6, 12 (finite)", 1100], color: "pink" },
            { b: 3, at: 0.2, type: ["c5s1-2", "Multiples of 12 = 12, 24, 36, 48 ... (infinite)", 1100], color: "yellow" },
          ],
        },
        {
          id: "l1-idli-vada",
          pill: "2. Idli-Vada Common Multiples",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "NCERT Idli-Vada Game: Multiples of 3 & 5 Meet at 15, 30, 45!",
            marks: [
              { shape: "label", x: 34, y: 40, text: "Idli (×3):  3,  6,  9, 12, [15], 18, 21, 24, 27, [30]", beat: 0, color: "cyan" },
              { shape: "label", x: 34, y: 84, text: "Vada (×5):  5, 10, [15], 20, 25, [30], 35, 40, [45]", beat: 1, color: "yellow" },
              { shape: "rect", x: 42, y: 106, width: 635, height: 42, beat: 2, color: "green" },
              { shape: "label", x: 70, y: 134, text: "Idli-Vada! (Common Multiples): 15, 30, 45, 60 ...", beat: 2, color: "green" },
              { shape: "label", x: 34, y: 184, text: "Common Factors of 12 & 18:  1,  2,  3,  6  (Largest = 6!)", beat: 3, color: "pink" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 5 · Idli-Vada Game & Common Factors (pp. 107–111)",
            concept: "Common multiples belong to BOTH skip-counting tables (multiples of 3 & 5 meet at 15, 30, 45 …). Common factors divide BOTH numbers evenly.",
            example: "Common multiples of 3 & 5: 15, 30, 45 · Common factors of 12 & 18: 1, 2, 3, 6.",
          },
          beats: [
            beat("Let us play NCERT's famous Idli-Vada game! Count 1, 2, 3, 4, 5… around the class: on every multiple of 3 (3, 6, 9, 12, 15…) you shout 'Idli!'"),
            beat("On every multiple of 5 (5, 10, 15, 20, 25, 30…) you shout 'Vada!'"),
            beat("What happens when you land on 15, 30, or 45? Those numbers belong to BOTH tables, so you shout 'Idli-Vada!' — they are the Common Multiples of 3 and 5!"),
            beat("Similarly, Common Factors divide two numbers together: factors of 12 are 1, 2, 3, 4, 6, 12 and factors of 18 are 1, 2, 3, 6, 9, 18 — their common factors are 1, 2, 3, and 6!"),
          ],
          cues: [
            { b: 2, at: 0.2, type: ["c5s2-1", "Common Multiples of 3 & 5 = 15, 30, 45, 60 ...", 1100], color: "green" },
            { b: 3, at: 0.2, type: ["c5s2-2", "Common Factors of 12 & 18 = 1, 2, 3, 6", 1100], color: "pink" },
          ],
        },
        {
          id: "l1-primes",
          pill: "3. Prime vs Composite",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Prime Numbers Have Exactly 2 Factors (1 and Itself)",
            marks: [
              { shape: "circle", x: 92, y: 78, r: 28, beat: 0, color: "green" },
              { shape: "label", x: 85, y: 85, text: "2", beat: 0, color: "green" },
              { shape: "circle", x: 185, y: 78, r: 28, beat: 0, color: "green" },
              { shape: "label", x: 178, y: 85, text: "3", beat: 0, color: "green" },
              { shape: "circle", x: 278, y: 78, r: 28, beat: 0, color: "green" },
              { shape: "label", x: 271, y: 85, text: "5", beat: 0, color: "green" },
              { shape: "circle", x: 371, y: 78, r: 28, beat: 1, color: "green" },
              { shape: "label", x: 364, y: 85, text: "7", beat: 1, color: "green" },
              { shape: "circle", x: 464, y: 78, r: 28, beat: 1, color: "green" },
              { shape: "label", x: 452, y: 85, text: "11", beat: 1, color: "green" },
              { shape: "circle", x: 557, y: 78, r: 28, beat: 1, color: "green" },
              { shape: "label", x: 545, y: 85, text: "13", beat: 1, color: "green" },
              { shape: "label", x: 64, y: 146, text: "Composites (> 2 factors): 4, 6, 8, 9, 10, 12, 14, 15 ...", beat: 2, color: "cyan" },
              { shape: "label", x: 64, y: 184, text: "Golden Rules: 2 is ONLY even prime · 1 is NEITHER!", beat: 3, color: "yellow" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 5 · Section 5.2 Prime Numbers (pp. 112–115)",
            concept: "A Prime number has EXACTLY 2 factors (1 and itself). A Composite number has MORE than 2 factors. Number 1 has only 1 factor, so it is NEITHER prime nor composite!",
            example: "Primes: 2, 3, 5, 7, 11, 13 · Composites: 4, 6, 8, 9, 10, 12.",
          },
          beats: [
            beat("Some numbers can ONLY form a single flat 1-by-n rectangle! Numbers with EXACTLY two factors — 1 and themselves — are called Prime Numbers: 2, 3, 5…"),
            beat("Continuing up gives 7, 11, 13, 17, 19, 23, and 29 — primes are the indestructible atoms of arithmetic!"),
            beat("Numbers with three or more factors (like 4, 6, 8, 9, 10, and 12) can be broken into smaller factor pairs, so we call them Composite Numbers."),
            beat("Memorise two golden exam facts: 2 is the ONLY even prime number (every bigger even number divides by 2), and 1 is NEITHER prime nor composite!"),
          ],
          cues: [
            { b: 0, at: 0.2, type: ["c5s3-1", "Prime = Exactly 2 factors (1 and itself)", 1000], color: "green" },
            { b: 3, at: 0.2, type: ["c5s3-2", "1 = Neither  |  2 = Smallest & ONLY even prime!", 1100], color: "yellow" },
          ],
        },
        {
          id: "l1-sieve",
          pill: "4. Sieve of Eratosthenes",
          kind: "chalkboard",
          visual: {
            kind: "flow-diagram",
            title: "Eratosthenes' Sieve (Finding All 25 Primes 1–100)",
            items: ["Cross 1 · Keep 2 (×2)", "Keep 3 (×3) · 5 (×5)", "Keep 7 (×7) → 25 Primes!"],
          },
          textbookBox: {
            ref: "NCERT Ch. 5 · Sieve of Eratosthenes (pp. 114–115)",
            concept: "To sift out all 25 primes from 1 to 100: cross out 1, circle 2 and cross its multiples, then repeat for 3, 5, and 7. Every uncrossed number left is PRIME!",
            example: "25 primes under 100: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97.",
          },
          beats: [
            beat("Over 2,200 years ago, Greek mathematician Eratosthenes invented a clever sieve to filter out EVERY prime number from 1 to 100 in just four quick passes!"),
            beat("Pass 1: Cross out 1 (neither prime nor composite), circle 2, and cross out every even number after 2 — instantly eliminating half the grid!"),
            beat("Pass 2 & 3: Circle 3 and cross out all remaining multiples of 3 (like 9, 15, 21…). Circle 5 and cross out numbers ending in 5 (like 25, 35, 55…)."),
            beat("Pass 4: Circle 7 and cross out its remaining multiples — 49, 77, and 91! Amazingly, you can STOP right there: all 25 remaining uncrossed numbers up to 97 are guaranteed prime!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c5s4-1", "Sieve: Cross 1, then cross multiples of 2, 3, 5, 7", 1100], color: "cyan" },
            { b: 3, at: 0.2, type: ["c5s4-2", "Result: Exactly 25 prime numbers from 1 to 100 (last is 97)!", 1200], color: "green" },
          ],
        },
        {
          id: "l1-factor-tree",
          pill: "5. Worked Ex 1: Factor Tree",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Prime Factorisation Tree of 60 (Unique Prime DNA!)",
            marks: [
              { shape: "circle", x: 350, y: 34, r: 22, beat: 0, color: "yellow" },
              { shape: "label", x: 338, y: 40, text: "60", beat: 0, color: "yellow" },
              { shape: "line", x: 332, y: 50, x2: 248, y2: 88, beat: 1, color: "cyan" },
              { shape: "line", x: 368, y: 50, x2: 452, y2: 88, beat: 1, color: "cyan" },
              { shape: "circle", x: 240, y: 98, r: 20, beat: 1, color: "cyan" },
              { shape: "label", x: 233, y: 104, text: "6", beat: 1, color: "cyan" },
              { shape: "circle", x: 460, y: 98, r: 20, beat: 1, color: "cyan" },
              { shape: "label", x: 448, y: 104, text: "10", beat: 1, color: "cyan" },
              { shape: "line", x: 228, y: 116, x2: 184, y2: 152, beat: 2, color: "green" },
              { shape: "line", x: 252, y: 116, x2: 296, y2: 152, beat: 2, color: "green" },
              { shape: "line", x: 448, y: 116, x2: 404, y2: 152, beat: 2, color: "green" },
              { shape: "line", x: 472, y: 116, x2: 516, y2: 152, beat: 2, color: "green" },
              { shape: "label", x: 178, y: 174, text: "2", beat: 2, color: "green" },
              { shape: "label", x: 290, y: 174, text: "3", beat: 2, color: "green" },
              { shape: "label", x: 398, y: 174, text: "2", beat: 2, color: "green" },
              { shape: "label", x: 510, y: 174, text: "5", beat: 2, color: "green" },
              { shape: "label", x: 175, y: 202, text: "60 = 2 × 2 × 3 × 5   (Same even if 4 × 15!)", beat: 3, color: "pink" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 5 · Section 5.4 Prime Factorisation (pp. 119–122)",
            concept: "Every composite number breaks down into a UNIQUE product of prime numbers — regardless of which factor pair you start with!",
            example: "60 = 6 × 10 = 2 × 2 × 3 × 5 · 36 = 4 × 9 = 2 × 2 × 3 × 3.",
          },
          beats: [
            beat("Let us build a prime factor tree for 60! Think of prime factorisation as discovering a number's unique Prime DNA."),
            beat("Step 1: Split 60 into any two factors greater than 1 — let us pick 6 times 10."),
            beat("Step 2: Neither 6 nor 10 is prime yet, so split 6 into 2 times 3, and split 10 into 2 times 5. Now every bottom leaf (2, 3, 2, 5) is prime!"),
            beat("Write the leaves in order: 60 equals 2 times 2 times 3 times 5! Even if your friend started with 4 times 15 or 3 times 20, they will ALWAYS end with the exact same prime factors!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c5e1-1", "Step 1: 60 = 6 × 10", 900], color: "cyan" },
            { b: 2, at: 0.2, type: ["c5e1-2", "Step 2: 60 = 2 × 2 × 3 × 5  (Check: 4 × 15 = 60 ✓)", 1200], color: "green" },
          ],
        },
        {
          id: "l1-divisibility",
          pill: "6. Worked Ex 2: Divisibility",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "NCERT 5.5: All Fast Divisibility Rules (2, 5, 10, 3, 9, 4, 8)",
            marks: [
              { shape: "label", x: 30, y: 36, text: "By 2: Even end  ·  By 5: Ends 0/5  ·  By 10: Ends 0", beat: 0, color: "cyan" },
              { shape: "label", x: 30, y: 78, text: "By 4: Last 2 digits ÷ 4   |   By 8: Last 3 digits ÷ 8", beat: 1, color: "yellow" },
              { shape: "label", x: 30, y: 120, text: "Test 3,216 → Last 2 (16 ÷ 4 ✓) & Last 3 (216 ÷ 8 = 27 ✓)", beat: 2, color: "green" },
              { shape: "label", x: 30, y: 162, text: "By 3 or 9: Add digits!  4,725 → 4+7+2+5 = 18 (÷3 & ÷9 ✓)", beat: 3, color: "pink" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 5 · Section 5.5 Divisibility Tests (pp. 124–127)",
            concept: "Check last digit for 2, 5, 10; last 2 digits for 4 (since 100 ÷ 4 = 25); last 3 digits for 8 (since 1,000 ÷ 8 = 125); digit sum for 3 and 9!",
            example: "3,216 divides by 2, 3, 4, and 8 · 4,725 divides by 3, 5, and 9.",
          },
          beats: [
            beat("Section 5.5 gives us lightning-fast divisibility tests without long division! Look at the last digit: even means divisible by 2, ending in 0 or 5 means divisible by 5, and ending in 0 means divisible by 10."),
            beat("Now check NCERT's rules for 4 and 8! Since 100 divides evenly by 4, ONLY the last 2 digits matter for 4! And since 1,000 divides evenly by 8, ONLY the last 3 digits matter for 8!"),
            beat("Test 3,216: its last two digits 16 divide by 4, AND its last three digits 216 divide by 8 (216 divided by 8 equals 27) — so 3,216 is divisible by both 4 and 8!"),
            beat("For 3 and 9, add all digits: in 4,725, 4 plus 7 plus 2 plus 5 equals 18. Since 18 divides by both 3 and 9, 4,725 is divisible by 3, 5, and 9!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c5e2-1", "Divisible by 4 → check last 2 digits | by 8 → last 3 digits", 1200], color: "yellow" },
            { b: 3, at: 0.2, type: ["c5e2-2", "4,725: ends 5 (÷5) & sum = 18 (÷3 & ÷9) ✓", 1200], color: "green" },
          ],
        },
        {
          id: "l1-lab",
          pill: "7. Interactive Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done exploring Level 1 Prime Time?",
          labType: "concept-explorer",
          labTitle: "Prime Time · Factor Pair & Multiple Lab",
          labParams: { defaultA: 6, defaultB: 10 },
          beats: [
            beat("Experiment with factor pairs in the lab! Try 6×10 = 60, 4×15 = 60, and 5×12 = 60 to see different trees leading to the same number."),
            beat("Click Done whenever you are ready for Level 2 Co-Primes and Twin Primes!"),
          ],
          cues: [{ b: 0, at: 0.1, type: ["c5l1-h", "Interactive Lab: Factor Pairs of Composite Numbers", 900], color: "pink" }],
        },
      ],
      "2": [
        {
          id: "l2-coprime-primecheck",
          pill: "1. Co-Primes & Prime Checks",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Co-Prime Pairs (No Shared Prime!) & Checking Divisibility",
            marks: [
              { shape: "rect", x: 45, y: 34, width: 280, height: 68, beat: 0, color: "cyan" },
              { shape: "label", x: 64, y: 64, text: "8 = 2 × 2 × 2", beat: 0, color: "cyan" },
              { shape: "label", x: 64, y: 92, text: "15 = 3 × 5  (No overlap!)", beat: 0, color: "yellow" },
              { shape: "label", x: 355, y: 74, text: "→ 8 & 15 are Co-Prime!", beat: 1, color: "green" },
              { shape: "label", x: 45, y: 142, text: "Check: Does 15 divide 360?  15 = 3 × 5", beat: 2, color: "pink" },
              { shape: "label", x: 45, y: 180, text: "360 = 2×2×2 × [3 × 5] × 3  → Contains 3×5 → YES! ✓", beat: 3, color: "green" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 5 · Sections 5.3 & 5.4 Co-Primes & Divisibility (pp. 116–123)",
            concept: "Two numbers are Co-Prime if their ONLY common factor is 1 (zero shared prime factors). A number divides another iff ALL its prime factors appear inside the bigger number's prime factorisation!",
            example: "8 and 15 are co-prime · 360 contains 3×5, so 15 divides 360!",
          },
          beats: [
            beat("Welcome to Level 2! Look at 8 and 15: neither number is prime, yet 8 is 2×2×2 and 15 is 3×5 — they share ZERO prime factors!"),
            beat("Because their only common factor is 1, we call 8 and 15 Co-Prime! Note that any two consecutive numbers (like 14 and 15) are ALWAYS co-prime!"),
            beat("Now see NCERT's prime-factor superpower: Is 360 divisible by 15? Write 15 as 3 times 5."),
            beat("Since 360 equals 2×2×2 × 3 × 3 × 5, both 3 and 5 sit right inside 360 — proving 15 divides 360 cleanly without doing division!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c5l2-1", "Co-Prime = Only common factor is 1 (e.g. 8 & 15)", 1100], color: "green" },
            { b: 3, at: 0.2, type: ["c5l2-2", "360 contains (3 × 5) → 360 is divisible by 15 ✓", 1200], color: "yellow" },
          ],
        },
        {
          id: "l2-twin-goldbach",
          pill: "2. Twin Primes & Even Sums",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "NCERT Explorations: Twin Primes & Sums of Two Primes",
            marks: [
              { shape: "label", x: 38, y: 42, text: "Twin Primes (gap = 2):  (3,5)  (5,7)  (11,13)  (17,19)  (29,31)", beat: 0, color: "yellow" },
              { shape: "label", x: 38, y: 92, text: "Even Numbers as Sum of Two Primes:", beat: 1, color: "cyan" },
              { shape: "label", x: 38, y: 134, text: "10 = 3 + 7    |    16 = 5 + 11    |    24 = 11 + 13", beat: 2, color: "green" },
              { shape: "label", x: 38, y: 178, text: "36 = 17 + 19 (or 7 + 29)  — Often multiple prime pairs!", beat: 3, color: "pink" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 5 · Prime Explorations (pp. 115–116)",
            concept: "Twin primes are prime pairs separated by 2 (like 11 & 13, 17 & 19). Every even number greater than 4 can be written as the sum of two odd primes!",
            example: "24 = 11 + 13 = 7 + 17 = 5 + 19.",
          },
          beats: [
            beat("Your NCERT book highlights two fascinating prime puzzles! First, Twin Primes are pairs of primes with a gap of exactly 2: 3 and 5, 5 and 7, 11 and 13, 17 and 19, and 29 and 31!"),
            beat("Second, try writing any even number bigger than 4 as the sum of two prime numbers!"),
            beat("Check these: 10 equals 3 plus 7, 16 equals 5 plus 11, and 24 equals 11 plus 13!"),
            beat("For 36, you can write 17 plus 19, or 7 plus 29, or 5 plus 31 — big even numbers often have several prime pairs!"),
          ],
          cues: [
            { b: 0, at: 0.2, type: ["c5l2-g1", "Twin Primes: (3,5), (5,7), (11,13), (17,19), (29,31)", 1200], color: "yellow" },
            { b: 2, at: 0.2, type: ["c5l2-g2", "Even = Prime + Prime: 10=3+7 · 24=11+13 · 36=17+19", 1200], color: "green" },
          ],
        },
        {
          id: "l2-traps",
          pill: "3. Common Prime Traps",
          kind: "chalkboard",
          visual: {
            kind: "compare-table",
            title: "Prime Time Traps vs Right Rule",
            pairs: [
              ["Thinking 1 is a prime number", "1 has only 1 factor (needs 2!)"],
              ["Thinking 51, 87, 91 are prime", "51=3×17 · 87=3×29 · 91=7×13!"],
              ["Mixing up factors & multiples", "Factors ≤ n  |  Multiples ≥ n"],
            ],
          },
          textbookBox: {
            ref: "Exam Trap Check · Ch. 5",
            concept: "Always test divisibility by 3 and 7 on tricky odd numbers like 51, 57, 87, and 91!",
          },
          beats: [
            beat("Watch out for three sneaky exam traps! First, never write 1 as a prime number — it only has one factor, not two."),
            beat("Second, watch out for famous 'fake primes' under 100: 51 is 3 times 17, 87 is 3 times 29, and 91 is 7 times 13!"),
            beat("Third, never swap factors and multiples: factors of 10 are 1, 2, 5, 10; multiples of 10 are 10, 20, 30, 40…"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c5l2-t1", "Tricky Composites: 51=3×17 · 87=3×29 · 91=7×13", 1200], color: "red" },
            { b: 2, at: 0.2, type: ["c5l2-t2", "Test primes 2, 3, 5, 7 for any number < 100 ✓", 1100], color: "green" },
          ],
        },
        {
          id: "l2-lab",
          pill: "4. Level 2 Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done with Level 2 Prime Time? Move to Summary!",
          labType: "concept-explorer",
          labTitle: "Level 2 · Sneaky Semiprime Builder (Prime × Prime)",
          labParams: { defaultA: 7, defaultB: 13 },
          beats: [
            beat("Test products of two primes in the sandbox — like 7×13 = 91 or 3×17 = 51 — to see how sneaky odd composites are built!"),
            beat("Click Done whenever you are ready for the Chapter 5 Summary!"),
          ],
          cues: [{ b: 0, at: 0.1, type: ["c5l2-l", "Level 2 Lab: Prime × Prime = Sneaky Composite!", 900], color: "cyan" }],
        },
        {
          id: "l2-summary",
          pill: "5. Chapter Summary",
          kind: "chalkboard",
          visual: {
            kind: "concept-map",
            title: "Chapter 5 Complete Recap",
            items: ["Factors vs Multiples", "Sieve: 25 Primes", "Unique Factor Tree", "Divisibility & Co-Prime"],
          },
          textbookBox: {
            ref: "NCERT Ch. 5 · Final Recap",
            concept: "Prime numbers are the building blocks of all whole numbers!",
          },
          beats: [
            beat("Super job completing Prime Time! You mastered factors, multiples, the Idli-Vada common-multiples game, and the Sieve of Eratosthenes for all 25 primes under 100."),
            beat("You can build unique prime factor trees, apply fast divisibility tests for 2, 3, 4, 5, 8, 9, and 10, and spot co-prime pairs effortlessly!"),
            beat("Jump into Practice, Worksheet, and the Chapter 5 Test next!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["c5sum-1", "Completed: Ch. 5 Prime Time", 1000], color: "green" },
            { b: 2, at: 0.2, type: ["c5sum-2", "Ready for Practice, Worksheet & Test!", 1000], color: "yellow" },
          ],
        },
      ],
    },
  },

  // =========================================================================
  // CHAPTER 6: PERIMETER AND AREA (NCERT Ganita Prakash pp. 129–150 — 100% COMPLETE!)
  // Covers: Polygon/Triangle/Rectangle/Square Perimeter & Debojeet's Frame,
  // Wire Mystery (5x3 -> 4x4), 3-Round Rope (230x160), Park Fencing Cost (150x120),
  // Area Grid + Unit Trap, Irregular Grid Shapes Rule (p. 144),
  // Diagonal Triangle Cut (p. 142) & House Floor Plans (p. 146),
  // Level 2: Half-Perimeter & 36cm Polygons, Akshi vs Toshi Tracks (p. 133),
  // L-Shapes Two Ways (p. 138) & Tangrams, NCERT Area Mazes (p. 148)
  // =========================================================================
  {
    id: "cbse-6-maths-perimeter-and-area",
    chapter: "perimeter-and-area",
    title: "Perimeter and Area",
    textbookRef: "NCERT Class 6 Ganita Prakash · Ch. 6 Perimeter and Area (pp. 129–150)",
    levels: {
      "1": [
        {
          id: "l1-perimeter-basics",
          pill: "1. Perimeter (Polygons & Frames)",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "NCERT pp. 129–131: Perimeter = Walk Around the Entire Boundary",
            marks: [
              { shape: "rect", x: 55, y: 42, width: 220, height: 110, beat: 0, color: "yellow" },
              { shape: "label", x: 132, y: 32, text: "l = 12 cm", beat: 0, color: "yellow" },
              { shape: "label", x: 285, y: 102, text: "b = 8 cm", beat: 0, color: "pink" },
              { shape: "label", x: 64, y: 178, text: "P = 2×(12+8) = 40 cm", beat: 1, color: "green" },
              { shape: "polygon", points: [[435, 42], [535, 152], [385, 152]], beat: 2, color: "cyan" },
              { shape: "label", x: 382, y: 178, text: "Triangle: a + b + c", beat: 2, color: "cyan" },
              { shape: "rect", x: 585, y: 58, width: 90, height: 90, beat: 3, color: "green" },
              { shape: "label", x: 572, y: 178, text: "Frame: 4×1m=4m", beat: 3, color: "green" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 6 · Section 6.1 (pp. 129–131)",
            concept: "Perimeter is the total distance along the outer boundary of ANY closed figure. Triangle: a + b + c · Rectangle: 2 × (l + b) · Square: 4 × side.",
            example: "12 cm × 8 cm rectangle → 40 cm · Debojeet's 1 m square frame → 4 × 1 m = 4 m of wood.",
          },
          beats: [
            beat("Hello everyone, and welcome to Chapter 6: Perimeter and Area! Perimeter simply means walking all the way around the outside edge of any closed shape and adding every side."),
            beat("Look at NCERT page 130: a 12 centimetre by 8 centimetre rectangle has two halves of 12 plus 8 equals 20 centimetres — doubling gives Perimeter equals 40 centimetres!"),
            beat("For ANY triangle or irregular polygon, just add all outer sides together: a plus b plus c!"),
            beat("And for a Square with 4 equal sides — like Debojeet's 1 metre square photo frame on page 131 — simply multiply 4 times 1 metre to get 4 metres of wooden strip!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c6s1-1", "Rectangle: P = 2 × (12 + 8) = 40 cm", 1100], color: "yellow" },
            { b: 3, at: 0.2, type: ["c6s1-2", "Triangle: a + b + c  |  Square: 4 × side", 1100], color: "green" },
          ],
        },
        {
          id: "l1-wire-mystery",
          pill: "2. Wire Mystery (5×3 → 4×4)",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "NCERT p. 132 Q2: Reshaping a 16 cm Wire Into a Square!",
            marks: [
              { shape: "rect", x: 52, y: 52, width: 160, height: 96, beat: 0, color: "cyan" },
              { shape: "label", x: 86, y: 104, text: "5 × 3 (15)", beat: 0, color: "cyan" },
              { shape: "label", x: 64, y: 176, text: "Wire = 16 cm", beat: 0, color: "yellow" },
              { shape: "line", x: 255, y: 100, x2: 415, y2: 100, beat: 1, color: "yellow" },
              { shape: "label", x: 262, y: 84, text: "16 ÷ 4 = 4 cm", beat: 1, color: "yellow" },
              { shape: "rect", x: 470, y: 38, width: 128, height: 128, beat: 2, color: "green" },
              { shape: "label", x: 492, y: 108, text: "4 × 4 (16!)", beat: 2, color: "green" },
              { shape: "label", x: 438, y: 192, text: "Same wire, +1 extra sq cm!", beat: 3, color: "pink" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 6 · Page 132 Figure it Out Q2",
            concept: "Straightening a wire and bending it into a new shape ALWAYS keeps the Perimeter identical, even though the Area inside can change!",
            example: "5 cm × 3 cm wire (P = 16 cm, Area = 15) → Square 4 cm × 4 cm (P = 16 cm, Area = 16!).",
          },
          beats: [
            beat("Look at NCERT page 132 Question 2: a wire forms a 5 centimetre by 3 centimetre rectangle. Add its four sides: 2 times 5 plus 3 equals 16 centimetres of wire!"),
            beat("Now straighten that exact 16 centimetre wire and fold it into 4 equal sides to form a square: 16 divided by 4 gives 4 centimetres on every side!"),
            beat("Count the square tiles inside both shapes: the 5 by 3 rectangle fits 15 tiles, while the 4 by 4 square fits 16 tiles!"),
            beat("That proves a huge geometric truth: two shapes with the EXACT same perimeter can hold different areas — and the square packs the most space!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c6s2-1", "Total wire = 16 cm  →  Square side = 16 ÷ 4 = 4 cm", 1100], color: "yellow" },
            { b: 3, at: 0.2, type: ["c6s2-2", "Same Perimeter (16 cm), Area grows 15 → 16 sq cm!", 1200], color: "green" },
          ],
        },
        {
          id: "l1-rope-3rounds",
          pill: "3. Worked Ex 1: 3-Round Rope",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "NCERT p. 132 Q6: Wrapping 3 Rounds of Rope Around a Farm",
            marks: [
              { shape: "rect", x: 75, y: 46, width: 220, height: 118, beat: 0, color: "green" },
              { shape: "label", x: 120, y: 102, text: "Farm: 230m × 160m", beat: 0, color: "white" },
              { shape: "rect", x: 67, y: 38, width: 236, height: 134, beat: 1, color: "yellow" },
              { shape: "rect", x: 59, y: 30, width: 252, height: 150, beat: 2, color: "cyan" },
              { shape: "label", x: 350, y: 56, text: "Round 1: 2×(230+160) = 780 m", beat: 1, color: "green" },
              { shape: "label", x: 350, y: 102, text: "Round 2: 2 × 780 = 1,560 m", beat: 2, color: "yellow" },
              { shape: "label", x: 350, y: 148, text: "Round 3: 3 × 780 = 2,340 m ✓", beat: 3, color: "cyan" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 6 · Page 132 Figure it Out Q6",
            concept: "When rope or wire goes multiple rounds around a field: Total Length = Number of Rounds × Perimeter of 1 Round.",
            example: "230 m × 160 m → 1 Round = 780 m → 3 Rounds = 3 × 780 = 2,340 m.",
          },
          beats: [
            beat("Let us solve NCERT page 132 Question 6 calmly on its own slide! A farmer has a rectangular field 230 metres long and 160 metres wide, and wraps 3 rounds of rope around it."),
            beat("Step 1: Find 1 single round (the Perimeter): 230 plus 160 equals 390, and double 390 equals 780 metres for Round 1."),
            beat("Step 2: Wrap a second yellow loop around the field to reach 1,560 metres, then a third cyan loop!"),
            beat("Multiply cleanly: 3 times 780 equals 2,340 metres of rope needed in total! Always check how many rounds the question asks for."),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c6e1-1", "1 Round = 2 × (230 + 160) = 780 m", 1100], color: "green" },
            { b: 3, at: 0.2, type: ["c6e1-2", "3 Rounds = 3 × 780 = 2,340 m ✓", 1100], color: "cyan" },
          ],
        },
        {
          id: "l1-fence-cost",
          pill: "4. Worked Ex 2: Fencing Cost",
          kind: "chalkboard",
          visual: {
            kind: "flow-diagram",
            title: "NCERT p. 132 Q4 · Park 150 m × 120 m at ₹40/m",
            items: ["P = 2×(150+120)=540m", "Mental: 54 × 4 = 216", "Cost = ₹21,600 ✓"],
          },
          textbookBox: {
            ref: "NCERT Ch. 6 · Page 132 Figure it Out Q4",
            concept: "Fencing goes along the boundary → Find Perimeter first, then multiply by Rate per metre.",
            example: "540 m × ₹40/m → 54 × 4 = 216, add two zeros → ₹21,600.",
          },
          beats: [
            beat("Now let us solve NCERT page 132 Question 4! A rectangular city park is 150 metres long and 120 metres wide, and fencing costs 40 rupees per metre."),
            beat("Step 1: Since a fence goes around the boundary, find the Perimeter: 150 plus 120 is 270, and twice 270 equals 540 metres."),
            beat("Step 2: Multiply 540 metres by 40 rupees using a smart mental-math trick: ignore the two zeros first and multiply 54 times 4 to get 216."),
            beat("Now attach the two zeros right back on the end: 21,600 rupees! Clean, fast, and zero silly mistakes!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c6e2-1", "Step 1: Perimeter = 2 × (150 + 120) = 540 m", 1100], color: "yellow" },
            { b: 3, at: 0.2, type: ["c6e2-2", "Step 2: 540 × ₹40 = ₹21,600 ✓", 1100], color: "green" },
          ],
        },
        {
          id: "l1-area-grid",
          pill: "5. Area & Unit Rule",
          kind: "chalkboard",
          visual: { kind: "area-grid", title: "Area = Counting 1×1 Unit Squares Inside (sq cm / sq m)" },
          textbookBox: {
            ref: "NCERT Ch. 6 · Section 6.2 Area (pp. 134–136)",
            concept: "Area measures the flat surface covered INSIDE a closed shape in square units (sq cm or sq m). Rectangle Area = l × b · Square Area = side × side.",
            example: "6 cm × 4 cm rectangle → 24 sq cm · 5 cm square → 25 sq cm.",
          },
          tip: "Golden Unit Rule: Lines/Fences use cm or m; Flat Surfaces/Tiles/Grass ALWAYS use sq cm or sq m!",
          beats: [
            beat("While perimeter walks the outer border, Area measures the flat surface covered INSIDE — counted in 1-by-1 unit squares!"),
            beat("Look at the grid: 6 squares across and 4 neat rows down hold 6 times 4 equals 24 square units — proving Area of a Rectangle equals length times breadth!"),
            beat("For a Square whose sides are equal (like 5 cm by 5 cm), Area equals side times side: 5 times 5 equals 25 square centimetres."),
            beat("Never lose easy exam marks on units: plain centimetres or metres for Perimeter, and square centimetres or square metres for Area!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c6s5-1", "Rectangle Area = l × b  |  Square Area = side × side", 1100], color: "green" },
            { b: 3, at: 0.2, type: ["c6s5-2", "Units: Perimeter → cm/m   |   Area → sq cm / sq m", 1100], color: "yellow" },
          ],
        },
        {
          id: "l1-irregular-grid",
          pill: "6. Irregular Grid Shapes",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "NCERT p. 144: Estimating Area of Leaves & Curved Shapes on a Grid",
            marks: [
              { shape: "rect", x: 55, y: 40, width: 46, height: 46, beat: 0, color: "green" },
              { shape: "label", x: 118, y: 70, text: "Full square → Count as 1", beat: 0, color: "green" },
              { shape: "rect", x: 55, y: 102, width: 46, height: 46, beat: 1, color: "cyan" },
              { shape: "label", x: 118, y: 132, text: "More than half → Count as 1", beat: 1, color: "cyan" },
              { shape: "polygon", points: [[425, 86], [471, 86], [425, 40]], beat: 2, color: "yellow" },
              { shape: "label", x: 486, y: 70, text: "Exact half → Count ½", beat: 2, color: "yellow" },
              { shape: "polygon", points: [[425, 148], [448, 148], [425, 128]], beat: 2, color: "pink" },
              { shape: "label", x: 486, y: 136, text: "Less than half → Ignore (0)", beat: 2, color: "pink" },
              { shape: "label", x: 82, y: 186, text: "Example: 6 full + 3 (>half) + 4 (half) = 6 + 3 + 2 = 11 sq u!", beat: 3, color: "green" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 6 · Page 144 Irregular Shapes on Squared Paper",
            concept: "Official NCERT grid estimation rule: Full square = 1 · More than half = 1 · Exact half = ½ · Less than half = 0 (ignore).",
            example: "6 full + 3 more-than-half + 4 halves = 6 + 3 + 2 = 11 sq units.",
          },
          beats: [
            beat("How do we find the area of a curved leaf or puddle on squared paper? Follow NCERT's official four-part counting rule!"),
            beat("First, count every completely FULL square inside the shape as 1. Second, count every square that is MORE than half covered as 1 as well."),
            beat("Third, count every EXACT half square as one-half (so two halves make 1 full square). Fourth, completely IGNORE tiny slivers that cover LESS than half a square!"),
            beat("Try an example: 6 full squares, 3 more-than-half squares, and 4 exact halves give 6 plus 3 plus 2 equals 11 square units!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c6s6-1", "Full = 1  ·  > Half = 1  ·  Half = ½  ·  < Half = 0", 1200], color: "yellow" },
            { b: 3, at: 0.2, type: ["c6s6-2", "6 + 3 + (4 × ½) = 11 sq units ✓", 1000], color: "green" },
          ],
        },
        {
          id: "l1-triangles-floorplan",
          pill: "7. Triangles & Floor Plans",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "NCERT p. 142 (Triangle = ½ Rectangle) & p. 146 (House Plan)",
            marks: [
              { shape: "rect", x: 50, y: 38, width: 190, height: 110, beat: 0, color: "cyan" },
              { shape: "line", x: 50, y: 148, x2: 240, y2: 38, beat: 1, color: "yellow" },
              { shape: "label", x: 52, y: 176, text: "6×4=24 → △ = 12 sq cm", beat: 1, color: "green" },
              { shape: "rect", x: 355, y: 38, width: 155, height: 110, beat: 2, color: "green" },
              { shape: "label", x: 375, y: 98, text: "Hall 5×4=20", beat: 2, color: "green" },
              { shape: "rect", x: 510, y: 38, width: 145, height: 110, beat: 3, color: "pink" },
              { shape: "label", x: 522, y: 98, text: "Room 4×4=16", beat: 3, color: "pink" },
              { shape: "label", x: 365, y: 176, text: "Floor Plan Total = 20 + 16 = 36 sq m!", beat: 3, color: "yellow" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 6 · p. 142 Triangles & pp. 146–147 House Plans",
            concept: "A diagonal cuts a rectangle into two equal triangles (Area = ½ × Rectangle). For house floor plans (Charan's & Sharan's plans), find each room's area and add!",
            example: "6×4 rectangle → Triangle = 12 sq cm · Hall (20) + Room (16) = 36 sq m.",
          },
          beats: [
            beat("Look at NCERT page 142 on the left: draw a 6 centimetre by 4 centimetre rectangle — its full area is 24 square centimetres."),
            beat("Slice straight along the diagonal like cutting a sandwich! Both triangles are identical halves, so each triangle has area half of 24, which is 12 square centimetres!"),
            beat("Now look at NCERT pages 146–147 on the right: real architects compute house floor plans room by room! Here the Hall is 5 m by 4 m equals 20 square metres."),
            beat("Next to it, the Bedroom is 4 m by 4 m equals 16 square metres. Add both rooms cleanly: 20 plus 16 equals 36 square metres total floor area!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c6s7-1", "Triangle = ½ × enclosing rectangle = ½ × 24 = 12 sq cm", 1200], color: "green" },
            { b: 3, at: 0.2, type: ["c6s7-2", "Floor Plan = Hall (20) + Room (16) = 36 sq m ✓", 1100], color: "yellow" },
          ],
        },
        {
          id: "l1-lab",
          pill: "8. Interactive Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done exploring the Area & Perimeter Grid Lab?",
          labType: "area-perimeter-grid",
          labTitle: "Perimeter & Area · Live Rectangle Builder",
          labParams: { defaultA: 6, defaultB: 4 },
          beats: [
            beat("Now explore the Interactive Grid Lab! Compare 6×2 (P = 16, Area = 12), 5×3 (P = 16, Area = 15), and 4×4 (P = 16, Area = 16)."),
            beat("Click Done whenever you are ready for Level 2 Akshi & Toshi Tracks, L-Shapes, and Area Mazes!"),
          ],
          cues: [{ b: 0, at: 0.1, type: ["c6l1-h", "Interactive Lab: Compare Perimeter & Area Live!", 900], color: "pink" }],
        },
      ],
      "2": [
        {
          id: "l2-reverse-poly36",
          pill: "1. Missing Side & 36 cm String",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "NCERT p. 132 Q1 (Half-Perimeter) & Q5 (36 cm Regular Polygons)",
            marks: [
              { shape: "label", x: 34, y: 38, text: "Q1: P = 36 cm, b = 7 cm → Half-P = 18 → l = 18 − 7 = 11 cm", beat: 0, color: "yellow" },
              { shape: "rect", x: 75, y: 74, width: 92, height: 92, beat: 1, color: "cyan" },
              { shape: "label", x: 72, y: 192, text: "Square: 36÷4=9", beat: 1, color: "cyan" },
              { shape: "polygon", points: [[340, 72], [405, 166], [275, 166]], beat: 2, color: "green" },
              { shape: "label", x: 266, y: 192, text: "Triangle: 36÷3=12", beat: 2, color: "green" },
              { shape: "polygon", points: [[535, 76], [590, 76], [618, 120], [590, 164], [535, 164], [507, 120]], beat: 3, color: "pink" },
              { shape: "label", x: 486, y: 192, text: "Hexagon: 36÷6=6", beat: 3, color: "pink" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 6 · Page 132 Q1 & Q5",
            concept: "Reverse Rectangle: l = (P ÷ 2) − b. Regular Polygon with n equal sides: Side = Perimeter ÷ n.",
            example: "36 cm string → Square (9 cm), Equilateral Triangle (12 cm), Regular Hexagon (6 cm).",
          },
          beats: [
            beat("Welcome to Level 2! First, master the Half-Perimeter shortcut for NCERT Q1: if Perimeter is 36 cm and breadth is 7 cm, cut 36 in half to get 18 (= l + b), then subtract 7 to get length equals 11 cm!"),
            beat("Now solve NCERT Q5 with a 36 centimetre string! Bend it into a Square with 4 equal sides: 36 divided by 4 equals 9 centimetres per side."),
            beat("Re-bend the exact same 36 cm string into an Equilateral Triangle with 3 equal sides: 36 divided by 3 equals 12 centimetres per side!"),
            beat("Finally, bend it into a Regular Hexagon with 6 equal sides: 36 divided by 6 equals 6 centimetres per side!"),
          ],
          cues: [
            { b: 0, at: 0.2, type: ["c6l2-1", "Half-P Shortcut: l = (36 ÷ 2) − 7 = 11 cm ✓", 1100], color: "yellow" },
            { b: 3, at: 0.2, type: ["c6l2-2", "36 cm String: Square 9 · Triangle 12 · Hexagon 6 cm", 1200], color: "green" },
          ],
        },
        {
          id: "l2-akshi-toshi",
          pill: "2. Akshi vs Toshi Tracks",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "NCERT p. 133: Outer Track (5 Laps) vs Inner Track (7 Laps)",
            marks: [
              { shape: "rect", x: 45, y: 34, width: 240, height: 138, beat: 0, color: "cyan" },
              { shape: "rect", x: 85, y: 62, width: 160, height: 82, beat: 0, color: "green" },
              { shape: "label", x: 96, y: 54, text: "Akshi 70×40 (220m)", beat: 0, color: "cyan" },
              { shape: "label", x: 96, y: 108, text: "Toshi 60×30 (180m)", beat: 0, color: "green" },
              { shape: "label", x: 325, y: 56, text: "Akshi: 5 × 220 m = 1,100 m", beat: 1, color: "cyan" },
              { shape: "label", x: 325, y: 98, text: "Toshi: 7 × 180 m = 1,260 m ★", beat: 2, color: "green" },
              { shape: "label", x: 325, y: 142, text: "Toshi wins by 160 m!", beat: 2, color: "yellow" },
              { shape: "label", x: 325, y: 184, text: "1,000m on Akshi = 4 laps + 120m", beat: 3, color: "pink" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 6 · Page 133 Akshi & Toshi Running Tracks",
            concept: "Total Distance = Laps × Perimeter of 1 Lap. More laps on a smaller inner track can easily beat fewer laps on a bigger outer track!",
            example: "Akshi: 5×220 = 1,100 m vs Toshi: 7×180 = 1,260 m (Toshi leads by 160 m!).",
          },
          beats: [
            beat("Here is the famous NCERT page 133 race puzzle! Akshi runs on the outer 70 m by 40 m track (1 lap = 220 m), while Toshi runs on the inner 60 m by 30 m track (1 lap = 180 m)."),
            beat("Akshi runs 5 rounds: 5 times 220 equals 1,100 metres."),
            beat("Toshi runs 7 rounds: 7 times 180 equals 1,260 metres! Surprise — even on the smaller inner track, Toshi ran 160 metres FARTHER than Akshi!"),
            beat("Bonus NCERT check: where is Akshi after running 1,000 metres? Four full laps take 880 metres, leaving 1,000 minus 880 equals 120 metres into her fifth lap!"),
          ],
          cues: [
            { b: 2, at: 0.2, type: ["c6l2-a1", "Akshi 1,100 m vs Toshi 1,260 m → Toshi +160 m!", 1200], color: "green" },
            { b: 3, at: 0.2, type: ["c6l2-a2", "1,000 m = 4 full laps (880 m) + 120 m ✓", 1100], color: "pink" },
          ],
        },
        {
          id: "l2-lshape-tangram",
          pill: "3. L-Shapes (2 Ways) & Tangram",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "NCERT p. 138: Solve Any L-Shape by Splitting OR Big Box − Cutout!",
            marks: [
              { shape: "polygon", points: [[70, 34], [190, 34], [190, 106], [280, 106], [280, 174], [70, 174]], beat: 0, color: "cyan" },
              { shape: "line", x: 70, y: 106, x2: 190, y2: 106, beat: 1, color: "yellow" },
              { shape: "label", x: 96, y: 78, text: "A: 6×4=24", beat: 1, color: "yellow" },
              { shape: "label", x: 135, y: 148, text: "B: 10×3=30", beat: 1, color: "cyan" },
              { shape: "label", x: 335, y: 66, text: "Method 1 (Split): 24 + 30 = 54 sq m", beat: 1, color: "green" },
              { shape: "label", x: 335, y: 112, text: "Method 2 (Cutout): (10×7) − (4×4) = 54", beat: 2, color: "pink" },
              { shape: "label", x: 335, y: 162, text: "Tangram Law: Rearranging keeps AREA fixed!", beat: 3, color: "yellow" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 6 · p. 138 Composite L-Shapes & p. 135 Tangrams",
            concept: "Solve L-shapes two ways: (1) Split into two rectangles & ADD, or (2) Full outer bounding box MINUS missing corner! Rearranging Tangram pieces keeps Area constant.",
            example: "Split: 24 + 30 = 54 sq m · Cutout: 70 − 16 = 54 sq m.",
          },
          beats: [
            beat("Never panic when you see an L-shaped courtyard on page 138! Smart students know TWO completely different ways to find its area — and use Method 2 to double-check Method 1!"),
            beat("Method 1 (Split & Add): draw one horizontal dotted cut to form Box A (6×4 = 24) and Box B (10×3 = 30). Add them: 24 plus 30 equals 54 square metres!"),
            beat("Method 2 (Big Box Minus Cutout): imagine the full 10×7 outer rectangle (70 sq m) and subtract the missing 4×4 corner (16 sq m): 70 minus 16 ALSO equals 54 square metres!"),
            beat("And remember NCERT's Tangram discovery (p. 135): cutting and rearranging pieces into a new figure ALWAYS keeps the total Area identical, even when the Perimeter changes!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c6l2-ls1", "Method 1: 24 + 30 = 54 sq m", 1000], color: "green" },
            { b: 2, at: 0.2, type: ["c6l2-ls2", "Method 2: 70 − 16 = 54 sq m (Exact match! ✓)", 1100], color: "pink" },
          ],
        },
        {
          id: "l2-area-maze",
          pill: "4. NCERT Area Maze Puzzle",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "NCERT pp. 148–149: Deduce Missing Area Without Fractions!",
            marks: [
              { shape: "rect", x: 70, y: 48, width: 140, height: 112, beat: 0, color: "cyan" },
              { shape: "rect", x: 210, y: 48, width: 196, height: 112, beat: 0, color: "green" },
              { shape: "label", x: 100, y: 108, text: "Area = 20", beat: 0, color: "cyan" },
              { shape: "label", x: 120, y: 38, text: "5 cm", beat: 0, color: "yellow" },
              { shape: "label", x: 288, y: 38, text: "7 cm", beat: 0, color: "yellow" },
              { shape: "label", x: 274, y: 108, text: "Area = ?", beat: 0, color: "pink" },
              { shape: "label", x: 445, y: 74, text: "Step 1: Height = 20 ÷ 5 = 4 cm", beat: 1, color: "yellow" },
              { shape: "label", x: 445, y: 118, text: "Step 2: Shared height = 4 cm!", beat: 2, color: "cyan" },
              { shape: "label", x: 445, y: 162, text: "Step 3: Area = 7 × 4 = 28 sq cm ✓", beat: 3, color: "green" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 6 · Pages 148–149 Area Maze Puzzles",
            concept: "When two rectangles sit side-by-side sharing an edge, they have the EXACT same height! Use the known box to unlock the shared edge first.",
            example: "Left box (width 5, Area 20) → Height = 4 cm → Right box (width 7) → Area = 7 × 4 = 28 sq cm!",
          },
          beats: [
            beat("Ready for NCERT's famous Area Maze brain-teaser from page 148? Two rectangles sit side by side: the left box has width 5 cm and area 20 sq cm; the right box has width 7 cm — find its area!"),
            beat("Step 1: Unlock the hidden height from the left rectangle! Since Area = width × height, divide: 20 divided by 5 equals 4 centimetres!"),
            beat("Step 2: Look at the shared middle wall — the right rectangle has the EXACT same height of 4 centimetres!"),
            beat("Step 3: Multiply the right rectangle's width by its shared height: 7 times 4 equals 28 square centimetres! Pure logic!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c6l2-m1", "Shared Height = 20 ÷ 5 = 4 cm", 1000], color: "yellow" },
            { b: 3, at: 0.2, type: ["c6l2-m2", "Right Box Area = 7 × 4 = 28 sq cm ✓", 1100], color: "green" },
          ],
        },
        {
          id: "l2-traps",
          pill: "5. Common Exam Traps",
          kind: "chalkboard",
          visual: {
            kind: "compare-table",
            title: "Perimeter & Area Traps vs Right Rule",
            pairs: [
              ["Writing cm for Area", "Area is ALWAYS sq cm or sq m!"],
              ["Same perimeter = same area", "Square maximizes area for fixed P!"],
              ["Forgetting ÷ 2 on triangles", "Triangle = ½ × enclosing rectangle"],
            ],
          },
          textbookBox: {
            ref: "Exam Trap Check · Ch. 6",
            concept: "Double-check units, number of rope/track rounds, and the ½ factor for triangles!",
          },
          beats: [
            beat("Before your Chapter 6 Test, check these three exam traps! First, ALWAYS write sq cm or sq m for Area, and plain cm or m for Perimeter."),
            beat("Second, never assume equal perimeters give equal areas — a square always traps the maximum area for a fixed fence!"),
            beat("Third, never forget to divide by 2 when finding a triangle's area from its enclosing rectangle!"),
          ],
          cues: [
            { b: 0, at: 0.2, type: ["c6l2-t1", "Perimeter → cm/m  |  Area → sq cm / sq m", 1100], color: "red" },
            { b: 2, at: 0.2, type: ["c6l2-t2", "Triangle = ½ × (base × height) ✓", 1000], color: "green" },
          ],
        },
        {
          id: "l2-lab",
          pill: "6. Level 2 Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done with Level 2 Perimeter & Area? Move to Summary!",
          labType: "area-perimeter-grid",
          labTitle: "Level 2 · Fixed Perimeter Max-Area Lab",
          labParams: { defaultA: 4, defaultB: 4 },
          beats: [
            beat("Compare 7×1, 6×2, 5×3, and 4×4 in this Level 2 Grid Lab — all share Perimeter 16, yet 4×4 reaches the peak Area of 16!"),
            beat("Click Done whenever you are ready for the Chapter 6 Summary!"),
          ],
          cues: [{ b: 0, at: 0.1, type: ["c6l2-l", "Level 2 Lab: Fixed Perimeter → Peak Area at Square!", 900], color: "cyan" }],
        },
        {
          id: "l2-summary",
          pill: "7. Chapter Summary",
          kind: "chalkboard",
          visual: {
            kind: "concept-map",
            title: "Chapter 6 Complete Recap",
            items: ["Perimeter (2(l+b))", "Area (l×b & Grid)", "Triangles & L-Shapes", "Tracks & Area Mazes"],
          },
          textbookBox: {
            ref: "NCERT Ch. 6 · Final Recap",
            concept: "You now have 100% mastery of every NCERT Ganita Prakash Chapter 6 concept!",
          },
          beats: [
            beat("Incredible work finishing all of Chapter 6! You mastered Perimeter of polygons, rectangles, squares, fencing costs, multi-round ropes, and Akshi & Toshi tracks."),
            beat("You also mastered Area by unit squares, irregular grid estimation, diagonal triangles, house floor plans, two-method L-shapes, and Area Mazes!"),
            beat("Jump into Practice, Printable Worksheet, and the Chapter 6 Test now!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["c6sum-1", "Completed: Ch. 6 Perimeter and Area (100% NCERT)", 1100], color: "green" },
            { b: 2, at: 0.2, type: ["c6sum-2", "Ready for Practice, Worksheet & Test!", 1000], color: "yellow" },
          ],
        },
      ],
    },
  },
];
