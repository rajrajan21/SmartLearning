// tools/model3/chapters/c6-deep-ch3.mjs
// Full Textbook-Depth Sub-Chapter Module — NCERT Class 6 Ganita Prakash
// Chapter 3: Number Play (ALL Sections 3.1 through 3.10, pp. 55–73)
// Strictly validated against ChalkVisual.tsx (720x210, green|yellow|cyan|pink|white, polygon [[x,y]], flow<=3, compare<=34ch)

import { beat } from "./c6-part1-ch1-ch2.mjs";

export const CH3_DEEP = {
  id: "cbse-6-maths-number-play",
  chapter: "number-play",
  title: "Number Play",
  textbookRef: "NCERT Class 6 Ganita Prakash · Ch. 3 Number Play (Sections 3.1–3.10)",
  levels: {
    "1": [
      // -------------------------------------------------------------------
      // 3.1 NUMBERS CAN TELL US THINGS
      // -------------------------------------------------------------------
      {
        id: "l1-sec-3-1-numbers-tell",
        section: "3.1",
        sectionTitle: "3.1 Numbers can Tell us Things",
        pill: "1. 3.1 Numbers Tell Things",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 3.1: Taller-Neighbours Puzzle (Call Out 0, 1, or 2!)",
          marks: [
            { shape: "rect", x: 65, y: 86, width: 56, height: 84, beat: 0, color: "cyan" },
            { shape: "label", x: 76, y: 74, text: "140", beat: 0, color: "cyan" },
            { shape: "rect", x: 165, y: 42, width: 56, height: 128, beat: 0, color: "green" },
            { shape: "label", x: 175, y: 32, text: "160", beat: 0, color: "green" },
            { shape: "rect", x: 265, y: 106, width: 56, height: 64, beat: 1, color: "pink" },
            { shape: "label", x: 276, y: 94, text: "130", beat: 1, color: "pink" },
            { shape: "rect", x: 365, y: 66, width: 56, height: 104, beat: 1, color: "yellow" },
            { shape: "label", x: 375, y: 54, text: "150", beat: 1, color: "yellow" },
            { shape: "label", x: 465, y: 66, text: "160 (tallest) → calls '0'", beat: 2, color: "green" },
            { shape: "label", x: 465, y: 106, text: "130 (dip) → calls '2'", beat: 2, color: "pink" },
            { shape: "label", x: 465, y: 146, text: "140 (left end) → calls '1'", beat: 3, color: "cyan" },
            { shape: "label", x: 465, y: 184, text: "150 (right end) → calls '0'", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 3 · Section 3.1 Numbers can Tell us Things (pp. 55–56)",
          concept: "Numbers carry hidden information about position and comparison! In the Taller-Neighbours game, each child calls out how many IMMEDIATE neighbours (left/right) are taller than them.",
          example: "Heights [140, 160, 130, 150] call out [1, 0, 2, 0]. A person at an end can NEVER call '2'!",
        },
        tip: "Only check immediate left and right neighbours — never someone two places away!",
        beats: [
          beat("Welcome to Chapter 3: Number Play! Numbers do much more than count objects — they encode clues about order and position. Imagine four children lined up with heights 140, 160, 130, and 150 centimetres."),
          beat("Each child plays NCERT's Taller-Neighbours game: count ONLY your immediate left and right neighbours who are taller than you, and call out 0, 1, or 2!"),
          beat("Look at 160 (the tallest): nobody beside them is taller, so 160 calls '0'! Look at 130 standing between 160 and 150: BOTH neighbours are taller, so 130 calls '2'!"),
          beat("Now check both ends: 140 only stands next to taller 160, so 140 calls '1'; 150 only stands next to shorter 130, so 150 calls '0'! Anyone standing at either end has only 1 neighbour, so an end person can NEVER call '2'!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["c3-31-1", "160 (tallest) → '0'  |  130 (between taller) → '2'", 1200], color: "green" },
          { b: 3, at: 0.2, type: ["c3-31-2", "Figure it Out: End person has 1 neighbour → can NEVER say '2'!", 1200], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // 3.2 SUPERCELLS
      // -------------------------------------------------------------------
      {
        id: "l1-sec-3-2-supercells",
        section: "3.2",
        sectionTitle: "3.2 Supercells",
        pill: "2. 3.2 Supercells",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 3.2: Supercells (Strictly Greater Than ALL Side Neighbours!)",
          marks: [
            { shape: "rect", x: 56, y: 34, width: 92, height: 50, beat: 0, color: "cyan" },
            { shape: "label", x: 82, y: 65, text: "240", beat: 0, color: "white" },
            { shape: "rect", x: 154, y: 34, width: 92, height: 50, beat: 0, color: "green" },
            { shape: "label", x: 172, y: 65, text: "815 ★", beat: 0, color: "green" },
            { shape: "rect", x: 252, y: 34, width: 92, height: 50, beat: 0, color: "cyan" },
            { shape: "label", x: 278, y: 65, text: "590", beat: 0, color: "white" },
            { shape: "rect", x: 56, y: 90, width: 92, height: 50, beat: 1, color: "cyan" },
            { shape: "label", x: 82, y: 121, text: "410", beat: 1, color: "white" },
            { shape: "rect", x: 154, y: 90, width: 92, height: 50, beat: 1, color: "cyan" },
            { shape: "label", x: 180, y: 121, text: "600", beat: 1, color: "white" },
            { shape: "rect", x: 252, y: 90, width: 92, height: 50, beat: 1, color: "green" },
            { shape: "label", x: 270, y: 121, text: "740 ★", beat: 1, color: "green" },
            { shape: "label", x: 382, y: 62, text: "815 > 240, 590, 600 ✓", beat: 2, color: "green" },
            { shape: "label", x: 382, y: 102, text: "740 > 590, 600 ✓ (diags ok!)", beat: 2, color: "cyan" },
            { shape: "label", x: 382, y: 142, text: "5-cell row max = 3 (S _ S _ S)", beat: 3, color: "pink" },
            { shape: "label", x: 74, y: 184, text: "Rule: Two side-by-side cells can NEVER both be supercells!", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 3 · Section 3.2 Supercells (pp. 57–58)",
          concept: "A cell in a 1D strip or 2D grid is a Supercell if its value is strictly greater than EVERY adjacent cell sharing a side (up, down, left, right — NOT diagonals).",
          example: "In our 2×3 grid, BOTH 815 and 740 are supercells! Max supercells in a 5-cell row is 3 (at positions 1, 3, 5).",
        },
        beats: [
          beat("In Section 3.2, we hunt for Supercells in number tables! A cell wins the Supercell star if its number is strictly bigger than every neighbour touching its sides."),
          beat("Look at our 2 by 3 grid: 815 touches 240 on the left, 590 on the right, and 600 below. Since 815 beats all three, 815 is a Supercell!"),
          beat("Now check 740 in the bottom-right corner: its ONLY side neighbours are 590 above and 600 to the left (diagonal 815 does NOT share a side!). Since 740 beats both, 740 is ALSO a Supercell!"),
          beat("Two Figure it Out theorems: first, two side-by-side cells can NEVER both be supercells; second, the single largest number in any grid (with distinct entries) is ALWAYS a supercell!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["c3-32-1", "815 & 740 are BOTH supercells (diagonals don't block!)", 1200], color: "green" },
          { b: 3, at: 0.2, type: ["c3-32-2", "Largest number = Always Supercell · Adjacent ≠ Both!", 1200], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // 3.3 PATTERNS OF NUMBERS ON THE NUMBER LINE
      // -------------------------------------------------------------------
      {
        id: "l1-sec-3-3-number-line",
        section: "3.3",
        sectionTitle: "3.3 Patterns of Numbers on the Number Line",
        pill: "3. 3.3 Number Line",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 3.3: Locate Big Numbers Using Midpoints & Quarters!",
          marks: [
            { shape: "line", x: 55, y: 108, x2: 665, y2: 108, beat: 0, color: "cyan" },
            { shape: "line", x: 95, y: 92, x2: 95, y2: 124, beat: 0, color: "white" },
            { shape: "label", x: 72, y: 148, text: "2,000", beat: 0, color: "white" },
            { shape: "line", x: 625, y: 92, x2: 625, y2: 124, beat: 0, color: "white" },
            { shape: "label", x: 602, y: 148, text: "3,000", beat: 0, color: "white" },
            { shape: "line", x: 360, y: 92, x2: 360, y2: 124, beat: 1, color: "yellow" },
            { shape: "label", x: 336, y: 148, text: "2,500", beat: 1, color: "yellow" },
            { shape: "circle", x: 190, y: 108, r: 7, beat: 2, color: "green" },
            { shape: "label", x: 162, y: 78, text: "2,180", beat: 2, color: "green" },
            { shape: "circle", x: 494, y: 108, r: 7, beat: 2, color: "pink" },
            { shape: "label", x: 466, y: 78, text: "2,754", beat: 2, color: "pink" },
            { shape: "label", x: 115, y: 188, text: "Figure it Out: Midpoint of 9,900 & 10,000 = 9,950!", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 3 · Section 3.3 Patterns on the Number Line (p. 59)",
          concept: "To place any large 4- or 5-digit number accurately between two benchmarks, ALWAYS find the exact MIDPOINT first, then estimate quarters!",
          example: "Between 2,000 and 3,000: midpoint = 2,500; quarters = 2,250 & 2,750 → 2,754 sits just right of ¾!",
        },
        beats: [
          beat("Section 3.3 builds strong number sense on the Number Line! Look at our chalkboard line running from 2,000 on the left to 3,000 on the right — a span of 1,000."),
          beat("Always mark the exact MIDPOINT first: halfway between 2,000 and 3,000 is 2,500. That splits the line into two clean halves of 500 each!"),
          beat("Now place NCERT's numbers 2,180 and 2,754! Notice quarters sit at 2,250 and 2,750 — so 2,180 sits just left of the first quarter, while 2,754 lands right beside the three-quarter mark!"),
          beat("Check another Figure it Out stretch: between 9,900 and 10,000 (a gap of 100), the exact midpoint is 9,950 — and 9,995 hugs right up against 10,000!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c3-33-1", "Step 1: Mark Midpoint (2,500) & Quarters (2,250 · 2,750)", 1200], color: "yellow" },
          { b: 3, at: 0.2, type: ["c3-33-2", "Between 9,900 & 10,000 → Midpoint = 9,950 ✓", 1100], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 3.4 PLAYING WITH DIGITS
      // -------------------------------------------------------------------
      {
        id: "l1-sec-3-4-playing-digits",
        section: "3.4",
        sectionTitle: "3.4 Playing with Digits",
        pill: "4. 3.4 Playing with Digits",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 3.4: Digit-Sum Extremes & Counting Digit '7' in 1–100!",
          marks: [
            { shape: "rect", x: 46, y: 36, width: 62, height: 50, beat: 0, color: "yellow" },
            { shape: "label", x: 70, y: 69, text: "1", beat: 0, color: "yellow" },
            { shape: "rect", x: 116, y: 36, width: 62, height: 50, beat: 0, color: "cyan" },
            { shape: "label", x: 140, y: 69, text: "4", beat: 0, color: "cyan" },
            { shape: "rect", x: 186, y: 36, width: 62, height: 50, beat: 0, color: "green" },
            { shape: "label", x: 210, y: 69, text: "9", beat: 0, color: "green" },
            { shape: "label", x: 46, y: 112, text: "Smallest (sum 14) = 149", beat: 0, color: "green" },
            { shape: "label", x: 350, y: 66, text: "Largest (sum 14) = 950", beat: 1, color: "pink" },
            { shape: "label", x: 350, y: 108, text: "4-digit smallest = 1,049!", beat: 2, color: "cyan" },
            { shape: "label", x: 46, y: 156, text: "Digit '7' in 1–100:  Ones (7,17...97 = 10) + Tens (70...79 = 10)", beat: 3, color: "yellow" },
            { shape: "label", x: 46, y: 192, text: "Total 7s written from 1 to 100 = 10 + 10 = 20 times! (77 has TWO 7s!)", beat: 3, color: "green" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 3 · Section 3.4 Playing with Digits (pp. 60–61)",
          concept: "To build the SMALLEST number with a target digit sum, pack 9s on the RIGHT and keep the leftmost digit tiny (≥ 1). For the LARGEST, pack 9s on the LEFT! Count repeated digits like 77 twice!",
          example: "Digit sum 14: 3-digit smallest = 149, largest = 950 · Digit '7' appears 20 times in 1–100.",
        },
        beats: [
          beat("Let us solve NCERT's favourite digit puzzles from Section 3.4! First: what is the SMALLEST 3-digit number whose digits add up to 14? Pack 9 on the right (ones), put 1 in hundreds, and 4 in tens → 149!"),
          beat("Flip the logic for the LARGEST 3-digit number with sum 14: put 9 on the left in hundreds, 5 in tens, and 0 in ones → 950!"),
          beat("Stretch it to 4 digits with sum 14: keep 1 in thousands, drop a 0 in hundreds, 4 in tens, and 9 in ones → 1,049! Notice how 0 helps keep the left side tiny without ever leading!"),
          beat("Now solve NCERT's famous counting question: how many times do you write the digit '7' from 1 to 100? Ten times in the ones place PLUS ten times in the tens place equals 20 times — because 77 uses TWO 7s!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c3-34-1", "Sum = 14: Smallest = 149 (4-digit: 1,049) | Largest = 950", 1200], color: "green" },
          { b: 3, at: 0.2, type: ["c3-34-2", "Digit '7' in 1–100 = 10 + 10 = 20 times ✓", 1100], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // 3.5 PRETTY PALINDROMIC PATTERNS
      // -------------------------------------------------------------------
      {
        id: "l1-sec-3-5-palindromes",
        section: "3.5",
        sectionTitle: "3.5 Pretty Palindromic Patterns",
        pill: "5. 3.5 Palindromes",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 3.5: Symmetric Numbers & Reverse-and-Add Palindromes!",
          marks: [
            { shape: "label", x: 36, y: 38, text: "3-digit Palindromes using {1, 2, 3}: 3 × 3 = 9 palindromes!", beat: 0, color: "cyan" },
            { shape: "label", x: 36, y: 74, text: "111, 121, 131 · 212, 222, 232 · 313, 323, 333", beat: 0, color: "white" },
            { shape: "label", x: 36, y: 118, text: "Reverse & Add (Start 48):  48 + 84 = 132  →  132 + 231 = 363 ✓", beat: 1, color: "green" },
            { shape: "label", x: 36, y: 156, text: "3-step Example (Start 59): 59+95=154 → +451=605 → +506=1,111 ✓", beat: 2, color: "yellow" },
            { shape: "label", x: 36, y: 192, text: "Fun Fact: 11 × 11 = 121 · 111 × 111 = 12,321 (Palindromes!)", beat: 3, color: "pink" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 3 · Section 3.5 Pretty Palindromic Patterns (pp. 61–62)",
          concept: "A palindrome reads identically forwards and backwards (first digit = last digit!). Repeatedly reversing digits and adding almost always builds a palindrome!",
          example: "48 → 132 → 363 (2 steps) · 59 → 154 → 605 → 1,111 (3 steps).",
        },
        beats: [
          beat("In Section 3.5, meet Palindromes — numbers that mirror themselves front-to-back! How many 3-digit palindromes can you build using only digits 1, 2, and 3? Pick the outer digit (3 choices) and middle digit (3 choices): 3 × 3 = 9 palindromes!"),
          beat("Now try NCERT's Reverse-and-Add game starting with 48: 48 plus 84 equals 132. Reverse 132 to 231 and add: 132 plus 231 equals 363 — a palindrome in 2 steps!"),
          beat("Try a slightly trickier start — 59! Step 1: 59 + 95 = 154. Step 2: 154 + 451 = 605. Step 3: 605 + 506 = 1,111 — a 4-digit palindrome!"),
          beat("And look at one more pretty pattern: 11 × 11 = 121, and 111 × 111 = 12,321 — multiplying strings of 1s builds mountain palindromes!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c3-35-1", "48 + 84 = 132 → 132 + 231 = 363 (Palindrome!)", 1100], color: "green" },
          { b: 2, at: 0.2, type: ["c3-35-2", "59 → 154 → 605 → 1,111 (Palindrome in 3 steps!)", 1200], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // 3.6 THE MAGIC NUMBER OF KAPREKAR (6174)
      // -------------------------------------------------------------------
      {
        id: "l1-sec-3-6-kaprekar",
        section: "3.6",
        sectionTitle: "3.6 The Magic Number of Kaprekar (6174)",
        pill: "6. 3.6 Kaprekar 6174",
        kind: "chalkboard",
        visual: {
          kind: "flow-diagram",
          title: "Section 3.6: Kaprekar's Constant 6174 (Starting at 3524)",
          items: ["5432 − 2345 = 3087", "8730 − 0378 = 8352", "8532 − 2358 = 6174!"],
        },
        textbookBox: {
          ref: "NCERT Ch. 3 · Section 3.6 The Magic Number of Kaprekar (pp. 63–64)",
          concept: "Discovered in 1949 by Indian teacher D. R. Kaprekar: pick ANY 4-digit number (not all 4 digits identical), compute (Largest − Smallest) repeatedly — within at most 7 steps you ALWAYS hit 6174!",
          example: "3524 → 3087 → 8352 → 6174 (and 7641 − 1467 = 6174 forever!).",
        },
        beats: [
          beat("Section 3.6 celebrates Indian schoolteacher and mathematician D. R. Kaprekar, who discovered the magical constant 6174 in 1949! Let us trace 3524 together."),
          beat("Step 1: Arrange the digits of 3524 from largest to smallest (5432) and smallest to largest (2345). Subtract: 5432 minus 2345 equals 3087!"),
          beat("Step 2: Take the digits of 3087! Largest is 8730, smallest is 0378 (keep the leading zero as a placeholder!). Subtract: 8730 minus 0378 equals 8352."),
          beat("Step 3: Take 8352! Largest is 8532, smallest is 2358. Subtract: 8532 minus 2358 equals 6174 — and 7641 minus 1467 stays trapped at 6174 forever!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c3-36a-1", "Step 1: 5432 − 2345 = 3087", 1000], color: "yellow" },
          { b: 3, at: 0.2, type: ["c3-36a-2", "Step 3: 8532 − 2358 = 6174 (Kaprekar Constant! ✓)", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 3.6 WORKED FIGURE IT OUT (SECOND KAPREKAR PATH)
      // -------------------------------------------------------------------
      {
        id: "l1-sec-3-6-kaprekar-ex2",
        section: "3.6",
        sectionTitle: "3.6 Kaprekar Worked Example (6382)",
        pill: "7. 3.6 Kaprekar Ex 2",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "NCERT Figure it Out: Proving 6382 Also Lands on 6174!",
          marks: [
            { shape: "label", x: 42, y: 40, text: "Start: 6382  →  Digits {8, 6, 3, 2}", beat: 0, color: "yellow" },
            { shape: "label", x: 42, y: 86, text: "Round 1:  8632 − 2368  =  6264", beat: 1, color: "cyan" },
            { shape: "label", x: 42, y: 132, text: "Round 2:  6642 − 2466  =  4176", beat: 2, color: "pink" },
            { shape: "label", x: 42, y: 178, text: "Round 3:  7641 − 1467  =  6174!  (Always ≤ 7 rounds!)", beat: 3, color: "green" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 3 · Figure it Out (p. 64)",
          concept: "Every valid 4-digit number (with at least 2 distinct digits) converges to 6174 in 7 or fewer rounds! If a difference has 3 digits (like 999), pad it as 0999.",
          example: "6382 → 6264 → 4176 → 6174 (3 rounds!).",
        },
        beats: [
          beat("Does Kaprekar's magic really work on a completely different 4-digit number? Let us test NCERT's Figure it Out example: start with 6382!"),
          beat("Round 1: Sort digits descending (8632) and ascending (2368), then subtract carefully: 8632 minus 2368 equals 6264."),
          beat("Round 2: Sort 6264 into 6642 minus 2466 — that gives 4176! Look closely at those four digits: 4, 1, 7, 6 — the exact digits of 6174!"),
          beat("Round 3: Sort 4176 into 7641 minus 1467 — boom, 6174! Notice a neat bonus: for 3-digit numbers, the same routine always lands on 495!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c3-36b-1", "6382 → 8632 − 2368 = 6264 → 6642 − 2466 = 4176", 1200], color: "cyan" },
          { b: 3, at: 0.2, type: ["c3-36b-2", "7641 − 1467 = 6174 ✓  (3-digit Kaprekar = 495!)", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // LEVEL 1 INTERACTIVE LAB
      // -------------------------------------------------------------------
      {
        id: "l1-lab-number-play",
        section: "3.6",
        sectionTitle: "3.6 Level 1 Interactive Number Lab",
        pill: "8. Level 1 Lab",
        kind: "interactive-lab",
        autoStop: true,
        confirmPrompt: "Done exploring Level 1 (Sections 3.1–3.6)? Move to Level 2 (Clocks, Mental Math, Patterns & Collatz)!",
        labType: "concept-explorer",
        labTitle: "Number Play · Palindrome & Digit Product Lab",
        labParams: { defaultA: 11, defaultB: 11 },
        beats: [
          beat("Explore fun number products in this Level 1 Lab! Check 11×11 = 121 (a palindrome!), 9×11 = 99, and 12×11 = 132 (whose reverse 231 adds to 363!)."),
          beat("Click Done whenever you are ready to enter Level 2: Sections 3.7 through 3.10!"),
        ],
        cues: [{ b: 0, at: 0.1, type: ["c3-l1-lab", "Interactive Lab: 11×11 = 121 (Palindrome Product!)", 900], color: "pink" }],
      },
    ],

    "2": [
      // -------------------------------------------------------------------
      // 3.7 CLOCK AND CALENDAR NUMBERS
      // -------------------------------------------------------------------
      {
        id: "l2-sec-3-7-clock-calendar",
        section: "3.7",
        sectionTitle: "3.7 Clock and Calendar Numbers",
        pill: "1. 3.7 Clocks & Calendars",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 3.7: Digital Clock Patterns & Palindrome Calendar Dates!",
          marks: [
            { shape: "rect", x: 40, y: 34, width: 300, height: 144, beat: 0, color: "cyan" },
            { shape: "label", x: 60, y: 64, text: "12-Hour Digital Clock:", beat: 0, color: "cyan" },
            { shape: "label", x: 60, y: 100, text: "Same digits: 1:11, 2:22, 4:44", beat: 1, color: "white" },
            { shape: "label", x: 60, y: 132, text: "Palindromes: 10:01, 12:21", beat: 1, color: "green" },
            { shape: "label", x: 60, y: 162, text: "Sequential: 1:23, 12:34", beat: 1, color: "yellow" },
            { shape: "rect", x: 375, y: 34, width: 310, height: 144, beat: 2, color: "pink" },
            { shape: "label", x: 394, y: 64, text: "Indian Calendar (DD/MM/YYYY):", beat: 2, color: "pink" },
            { shape: "label", x: 394, y: 102, text: "11 / 02 / 2011  (Palindrome!)", beat: 2, color: "white" },
            { shape: "label", x: 394, y: 134, text: "20 / 02 / 2020  (Palindrome!)", beat: 3, color: "yellow" },
            { shape: "label", x: 394, y: 164, text: "22 / 02 / 2022  (Twosday! ✓)", beat: 3, color: "green" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 3 · Section 3.7 Clock and Calendar Numbers (pp. 65–66)",
          concept: "Digital clocks (12-hour) and Indian calendar dates (DD/MM/YYYY) produce rare palindromic and sequential number patterns constrained by valid minutes (00–59), months (01–12), and days (01–31)!",
          example: "Why is 15:51 NOT a 12-hour clock time (hours ≤ 12), and why is 39/03/3093 impossible (days ≤ 31)?",
        },
        beats: [
          beat("Welcome to Level 2 — Sections 3.7 through 3.10! Look at a 12-hour digital clock in Section 3.7: hours run 1 to 12 and minutes run 00 to 59."),
          beat("Notice the special clock times NCERT explores: repeating digits like 4:44, sequential digits like 1:23 and 12:34, and palindromes like 10:01, 11:11, and 12:21! Note that 6:66 can NEVER appear because minutes stop at 59!"),
          beat("Now look at Indian calendar dates written DD/MM/YYYY! Flip 11/02/2011 backwards digit-by-digit — it reads 11/02/2011 again!"),
          beat("Check two more famous recent palindromic dates: 20/02/2020 and 22/02/2022! Always remember: valid months must be 01 to 12, and valid days must be 01 to 31!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c3-37-1", "Clock Palindromes: 10:01, 11:11, 12:21 (mins ≤ 59!)", 1100], color: "cyan" },
          { b: 3, at: 0.2, type: ["c3-37-2", "Date Palindromes: 11/02/2011 · 20/02/2020 · 22/02/2022 ✓", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 3.8 MENTAL MATH
      // -------------------------------------------------------------------
      {
        id: "l2-sec-3-8-mental-math",
        section: "3.8",
        sectionTitle: "3.8 Mental Math",
        pill: "2. 3.8 Mental Math",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 3.8: Making Friendly 100s & 1,000s (NCERT Cloud Sums!)",
          marks: [
            { shape: "label", x: 36, y: 38, text: "NCERT Cloud Trick: Pair friendly numbers that make 1,000s!", beat: 0, color: "yellow" },
            { shape: "label", x: 36, y: 82, text: "38,800 + 1,200 = 40,000   (800 + 200 = 1,000!)", beat: 1, color: "green" },
            { shape: "label", x: 36, y: 126, text: "Shop Bill: ₹198 + ₹305 = (200 − 2) + (300 + 5) = ₹503 ✓", beat: 2, color: "cyan" },
            { shape: "label", x: 36, y: 170, text: "Fast Subtract: 50,000 − 12,500 = 37,500 (500 − 125 = 375!)", beat: 3, color: "pink" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 3 · Section 3.8 Mental Math (pp. 66–68)",
          concept: "Break big numbers into friendly hundreds and thousands, pair complements (like 800 + 200 = 1,000), or round-and-adjust to compute accurately in your head!",
          example: "38,800 + 1,200 = 40,000 · ₹198 + ₹305 = 500 + 3 = ₹503.",
        },
        beats: [
          beat("Section 3.8 trains your brain to add and subtract huge numbers mentally without writing tall vertical columns! The secret is hunting for friendly 100s and 1,000s."),
          beat("Look at NCERT's number-cloud example: 38,800 plus 1,200! Spot that 800 plus 200 makes 1,000 — so 38,000 + 1,000 + 1,000 equals 40,000 in one heartbeat!"),
          beat("At a stationery shop, suppose your bill is ₹198 + ₹305. Think (200 − 2) + (300 + 5): 200 + 300 is 500, and −2 + 5 is +3, giving ₹503 immediately!"),
          beat("For subtraction like 50,000 minus 12,500, temporarily drop two zeros: 500 minus 125 equals 375, attach the two zeros back → 37,500!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c3-38-1", "Pair friendly complements: 38,800 + 1,200 = 40,000 ✓", 1100], color: "green" },
          { b: 2, at: 0.2, type: ["c3-38-2", "Round & adjust: ₹198 + ₹305 = 500 − 2 + 5 = ₹503 ✓", 1100], color: "cyan" },
        ],
      },

      // -------------------------------------------------------------------
      // 3.9 PLAYING WITH NUMBER PATTERNS (PARITY & GRID DECOMPOSITION)
      // -------------------------------------------------------------------
      {
        id: "l2-sec-3-9-number-patterns",
        section: "3.9",
        sectionTitle: "3.9 Playing with Number Patterns",
        pill: "3. 3.9 Number Patterns",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 3.9: Smart Grid Totals & Even/Odd Parity Checks!",
          marks: [
            { shape: "rect", x: 42, y: 34, width: 250, height: 146, beat: 0, color: "cyan" },
            { shape: "label", x: 64, y: 66, text: "40  40  40  40  40", beat: 0, color: "yellow" },
            { shape: "label", x: 64, y: 100, text: "40  32  32  32  40", beat: 1, color: "green" },
            { shape: "label", x: 64, y: 134, text: "40  40  40  40  40", beat: 0, color: "yellow" },
            { shape: "label", x: 58, y: 168, text: "12×40 + 3×32 = 576!", beat: 1, color: "pink" },
            { shape: "label", x: 332, y: 54, text: "Parity Rules (Instant Error Check!):", beat: 2, color: "yellow" },
            { shape: "label", x: 332, y: 94, text: "• Even + Even = EVEN", beat: 2, color: "green" },
            { shape: "label", x: 332, y: 130, text: "• Odd  + Odd  = EVEN!", beat: 2, color: "cyan" },
            { shape: "label", x: 332, y: 166, text: "• Even + Odd  = ODD", beat: 3, color: "pink" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 3 · Section 3.9 Playing with Number Patterns (pp. 68–70)",
          concept: "Count repeated numbers in patterned grids by grouping instead of adding one-by-one! Use Parity (Even + Even = Even, Odd + Odd = Even, Even + Odd = Odd) to catch calculation mistakes instantly!",
          example: "12 forties (480) + 3 thirty-twos (96) = 576 · 247 + 389 (Odd + Odd) MUST be Even!",
        },
        beats: [
          beat("Look at NCERT's patterned number grid on page 68! Instead of adding fifteen numbers one by one, group identical numbers! Here twelve border cells hold 40: 12 × 40 = 480."),
          beat("Inside the middle sit three 32s: 3 × 32 = 96. Add cleanly: 480 + 96 = 576 — five times faster and far fewer errors!"),
          beat("Now learn NCERT's Parity Rules on the right! Adding two Even numbers gives Even; adding two Odd numbers ALSO gives Even (two leftover 1s pair up into 2!)!"),
          beat("Only Even + Odd gives an Odd result! So if someone claims 247 + 389 = 635, you spot the mistake in 1 second — Odd + Odd can NEVER be odd (exact answer is 636)!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c3-39-1", "Group repeats: (12 × 40) + (3 × 32) = 480 + 96 = 576 ✓", 1200], color: "pink" },
          { b: 3, at: 0.2, type: ["c3-39-2", "Parity Check: Odd(247) + Odd(389) = Even(636), NEVER 635!", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 3.10 AN UNSOLVED MYSTERY — THE COLLATZ CONJECTURE & GAME OF 21
      // -------------------------------------------------------------------
      {
        id: "l2-sec-3-10-collatz",
        section: "3.10",
        sectionTitle: "3.10 An Unsolved Mystery — the Collatz Conjecture!",
        pill: "4. 3.10 Collatz Mystery",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 3.10: Collatz Rule (Even ÷ 2, Odd × 3 + 1) & Game of 21",
          marks: [
            { shape: "label", x: 32, y: 36, text: "Collatz Rule:  EVEN → n ÷ 2    |    ODD → 3n + 1", beat: 0, color: "yellow" },
            { shape: "label", x: 32, y: 78, text: "Start 6: 6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1!", beat: 1, color: "green" },
            { shape: "label", x: 32, y: 118, text: "Start 7: 7→22→11→34→17→52→26→13→40→20→10→5→16→8→4→2→1", beat: 2, color: "cyan" },
            { shape: "label", x: 32, y: 162, text: "NCERT Game of 21 (add 1, 2, or 3): Hit 1, 5, 9, 13, 17, 21!", beat: 3, color: "pink" },
            { shape: "label", x: 32, y: 194, text: "Conjecture = Tested true for trillions, NOT yet proved for all!", beat: 2, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 3 · Section 3.10 The Collatz Conjecture & Games (pp. 70–73)",
          concept: "Start with any whole number: halve if even (n ÷ 2), or triple and add 1 if odd (3n + 1). Every tested number eventually lands on 1 — yet no mathematician has proved WHY! In the Game of 21, land on 1, 5, 9, 13, 17 to guarantee hitting 21!",
          example: "6 reaches 1 in 8 steps · 7 climbs up to 52 before dropping to 1 in 16 steps!",
        },
        beats: [
          beat("Section 3.10 introduces one of the world's most famous unsolved math mysteries: the Collatz Conjecture! Pick any whole number: if it is even, divide by 2; if it is odd, multiply by 3 and add 1."),
          beat("Trace 6: halve to 3, triple-plus-1 to 10, halve to 5, triple-plus-1 to 16 — and once you hit a power of 2 like 16, it plunges straight down: 8, 4, 2, 1!"),
          beat("Start at 7 and watch it soar up and down like a hailstone — reaching 52 before tumbling all the way down to 1! Because computers have checked trillions of numbers with zero exceptions yet nobody has proved it for ALL numbers, it is called a Conjecture!"),
          beat("Bonus NCERT Game of 21 (add 1, 2, or 3 per turn): work backwards from 21 in steps of 4! Start at 1, then always add (4 minus your opponent's move) to land on 5, 9, 13, 17, and 21 every time!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c3-310-1", "6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1 ✓", 1100], color: "green" },
          { b: 3, at: 0.2, type: ["c3-310-2", "Game of 21 Checkpoints: 1, 5, 9, 13, 17, 21 (+4 steps!)", 1200], color: "pink" },
        ],
      },

      // -------------------------------------------------------------------
      // 3.10 WORKED FIGURE IT OUT (MENTAL ESTIMATION, PARITY & STRATEGY)
      // -------------------------------------------------------------------
      {
        id: "l2-sec-3-10-figure-it-out",
        section: "3.10",
        sectionTitle: "3.10 Worked Figure it Out Review",
        pill: "5. 3.10 Figure it Out",
        kind: "chalkboard",
        visual: {
          kind: "flow-diagram",
          title: "NCERT Ch. 3 Review: Parity, Estimation & Strategy!",
          items: ["247+389 → Even (636)", "498 + 504 ≈ 1,000", "Game 21: Add (4 − x)"],
        },
        textbookBox: {
          ref: "NCERT Ch. 3 · Chapter Review & Figure it Out (pp. 68–73)",
          concept: "Combine parity checks, friendly rounding, and backward working to solve multi-step reasoning problems swiftly!",
          example: "498 + 504 = (500 − 2) + (500 + 4) = 1,002.",
        },
        beats: [
          beat("Let us tie together three smart Chapter 3 reasoning tricks from NCERT's Figure it Out pages!"),
          beat("Check 1 (Parity): Compute 247 + 389. Before adding, notice BOTH are odd, so the sum MUST be even! Exact sum: 247 + 389 = 636 (even ✓)."),
          beat("Check 2 (Estimation): A school prints 498 junior passes and 504 senior passes. Mentally think (500 − 2) + (500 + 4) = 1,000 + 2 = 1,002 passes!"),
          beat("Check 3 (Strategy): Playing the Game of 21, you landed on 17 and your opponent adds 2 to reach 19. Simply add 4 − 2 = 2 to hit 21 and win!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c3-310ex-1", "Parity: Odd(247) + Odd(389) = Even(636) ✓", 1100], color: "green" },
          { b: 2, at: 0.2, type: ["c3-310ex-2", "Estimate: 498 + 504 = 1,000 − 2 + 4 = 1,002 ✓", 1100], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // 3.10 COMMON EXAM TRAPS
      // -------------------------------------------------------------------
      {
        id: "l2-sec-3-10-traps",
        section: "3.10",
        sectionTitle: "3.10 Common Exam Traps",
        pill: "6. 3.10 Exam Traps",
        kind: "chalkboard",
        visual: {
          kind: "compare-table",
          title: "Chapter 3 Exam Traps vs Right Rule",
          pairs: [
            ["Starting 4-digit number with 0", "Keep leading digit ≥ 1 (1023!)"],
            ["Counting '7' in 1–100 as 19", "77 has TWO 7s → total is 20!"],
            ["Using 5555 in Kaprekar 6174", "Needs ≥ 2 distinct digits!"],
          ],
        },
        textbookBox: {
          ref: "Exam Trap Check · Ch. 3 (Sections 3.1–3.10)",
          concept: "Watch leading zeros, double-digit numbers like 77, valid clock/calendar bounds, and Kaprekar's distinct-digit requirement!",
        },
        beats: [
          beat("Before starting your Chapter 3 Test, review these three exam traps! First, the smallest 4-digit number formed from 0, 1, 2, 3 is 1023 — never 0123!"),
          beat("Second, when counting how many times digit 7 is written from 1 to 100, count 77 as TWO sevens so you get 20, not 19!"),
          beat("Third, Kaprekar's 6174 routine requires at least two different digits (all-same digits like 5555 immediately give 0), and remember minutes on a clock never exceed 59!"),
        ],
        cues: [
          { b: 0, at: 0.2, type: ["c3-trap-1", "Smallest 4-digit from 0,1,2,3 = 1023 (NOT 0123!)", 1100], color: "pink" },
          { b: 1, at: 0.2, type: ["c3-trap-2", "Digit '7' in 1–100 = 20 times · Kaprekar needs ≥2 digits ✓", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // LEVEL 2 INTERACTIVE LAB
      // -------------------------------------------------------------------
      {
        id: "l2-lab-number-play",
        section: "3.10",
        sectionTitle: "3.10 Level 2 Interactive Number Lab",
        pill: "7. Level 2 Lab",
        kind: "interactive-lab",
        autoStop: true,
        confirmPrompt: "Done with Chapter 3 (Sections 3.1–3.10)? Ready for Practice & Chapter Test!",
        labType: "concept-explorer",
        labTitle: "Level 2 · Game of 21 & Grid Grouping Lab",
        labParams: { defaultA: 4, defaultB: 5 },
        beats: [
          beat("Test our Game of 21 math in this Level 2 Lab! Notice 4 × 5 = 20 (five pairs of 4-step turns!), so starting at 1 and adding 4 five times lands right on 21!"),
          beat("Also test NCERT grid groupings like 12×4 = 48 (×10 = 480), then click Done to move on to Chapter 3 Practice and Test!"),
        ],
        cues: [{ b: 0, at: 0.1, type: ["c3-l2-lab", "Level 2 Lab: 1 + (4 × 5) = 21 Winning Strategy!", 900], color: "cyan" }],
      },
    ],
  },
};