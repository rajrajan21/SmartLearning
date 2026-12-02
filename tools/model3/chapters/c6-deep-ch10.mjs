// tools/model3/chapters/c6-deep-ch10.mjs
// Full Textbook-Depth Sub-Chapter Module — NCERT Class 6 Ganita Prakash
// Chapter 10: The Other Side of Zero (ALL Sections 10.1 through 10.6, pp. 241–272)
// Strictly validated against ChalkVisual.tsx (720x210, green|yellow|cyan|pink|white, polygon [[x,y]], flow<=3, compare<=34ch)

import { beat } from "./c6-part1-ch1-ch2.mjs";

export const CH10_DEEP = {
  id: "cbse-6-maths-the-other-side-of-zero",
  chapter: "the-other-side-of-zero",
  title: "The Other Side of Zero",
  textbookRef: "NCERT Class 6 Ganita Prakash · Ch. 10 The Other Side of Zero (Sections 10.1–10.6)",
  levels: {
    "1": [
      // -------------------------------------------------------------------
      // 10.1 BELA'S BUILDING OF FUN
      // -------------------------------------------------------------------
      {
        id: "l1-sec-10-1-belas-building",
        section: "10.1",
        sectionTitle: "10.1 Bela's Building of Fun",
        pill: "1. 10.1 Bela's Building",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 10.1: Bela's Lift — Start Floor + Movement = Target Floor!",
          marks: [
            { shape: "rect", x: 95, y: 18, width: 145, height: 178, beat: 0, color: "cyan" },
            { shape: "label", x: 132, y: 44, text: "+2 (Toys)", beat: 0, color: "green" },
            { shape: "label", x: 132, y: 76, text: "+1 (Books)", beat: 0, color: "green" },
            { shape: "label", x: 118, y: 108, text: "0 (Ground)", beat: 0, color: "yellow" },
            { shape: "label", x: 132, y: 140, text: "−1 (Art)", beat: 1, color: "pink" },
            { shape: "label", x: 132, y: 172, text: "−2 (Food)", beat: 1, color: "pink" },
            { shape: "label", x: 280, y: 54, text: "Start (+2) + Move (−4) = Target (−2)!", beat: 2, color: "pink" },
            { shape: "label", x: 280, y: 98, text: "Start (−3) + Move (+5) = Target (+2)!", beat: 2, color: "green" },
            { shape: "label", x: 280, y: 142, text: "Inverse: (+3) + (−3) = 0 (Back to Ground!)", beat: 3, color: "yellow" },
            { shape: "label", x: 280, y: 182, text: "Integers: ... −3, −2, −1, 0, +1, +2, +3 ...", beat: 3, color: "cyan" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 10 · Section 10.1 Bela's Building of Fun (pp. 242–249)",
          concept: "Floors above Ground (0) are Positive (+1, +2 …); basement floors below Ground are Negative (−1, −2 …). Together with 0 they form Integers! Rule: Starting Floor + Movement = Target Floor.",
          example: "(+2) + (−4) = −2 · (−3) + (+5) = +2 · Opposites cancel: (+3) + (−3) = 0!",
        },
        tip: "Pressing '+' rides UP the lift; pressing '−' rides DOWN into the basement!",
        beats: [
          beat("Hello everyone, and welcome to Chapter 10: The Other Side of Zero! Step inside Bela's Building of Fun: Ground Floor is 0, while upper floors are +1 (Books) and +2 (Toys)."),
          beat("Wait — there are floors BELOW the ground too! Basement 1 is −1 (Art Studio) and Basement 2 is −2 (Food Court). Numbers below zero carry a minus sign!"),
          beat("Watch how lift rides work: Start + Movement = Target! Start at +2 and press −4 (4 floors down): you pass +1, 0, −1, and land at −2! Start at −3 and press +5 (5 floors up): you climb past 0 and land at +2!"),
          beat("Notice Opposites (Additive Inverses): riding +3 up then −3 down brings you right back to 0! All negatives, zero, and positives together form the Integers!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["c10-101a-1", "(+2) + (−4) = −2   |   (−3) + (+5) = +2 ✓", 1100], color: "green" },
          { b: 3, at: 0.2, type: ["c10-101a-2", "Additive Inverse: (+a) + (−a) = 0 (Exact opposites!)", 1100], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // 10.1 COMPARING & ORDERING INTEGERS ON THE NUMBER LINE
      // -------------------------------------------------------------------
      {
        id: "l1-sec-10-1-comparing",
        section: "10.1",
        sectionTitle: "10.1 Comparing & Ordering Integers",
        pill: "2. 10.1 Comparing Integers",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 10.1 (pp. 250–252): Higher Floor / Further RIGHT = ALWAYS Greater!",
          marks: [
            { shape: "line", x: 52, y: 108, x2: 668, y2: 108, beat: 0, color: "cyan" },
            { shape: "circle", x: 108, y: 108, r: 6, beat: 0, color: "pink" },
            { shape: "label", x: 92, y: 142, text: "−10", beat: 0, color: "pink" },
            { shape: "circle", x: 258, y: 108, r: 6, beat: 1, color: "pink" },
            { shape: "label", x: 245, y: 142, text: "−2", beat: 1, color: "pink" },
            { shape: "circle", x: 368, y: 108, r: 7, beat: 1, color: "yellow" },
            { shape: "label", x: 362, y: 142, text: "0", beat: 1, color: "yellow" },
            { shape: "circle", x: 478, y: 108, r: 6, beat: 2, color: "green" },
            { shape: "label", x: 465, y: 142, text: "+2", beat: 2, color: "green" },
            { shape: "circle", x: 618, y: 108, r: 6, beat: 2, color: "green" },
            { shape: "label", x: 600, y: 142, text: "+10", beat: 2, color: "green" },
            { shape: "label", x: 132, y: 52, text: "Smaller ←   (−10 < −2 < 0 < +2 < +10)   → Greater", beat: 3, color: "yellow" },
            { shape: "label", x: 148, y: 188, text: "Every positive > 0 · 0 > EVERY negative!", beat: 3, color: "green" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 10 · Comparing & Ordering Integers (pp. 250–252)",
          concept: "Turn Bela's vertical lift sideways to get the Horizontal Number Line! Numbers ALWAYS increase moving RIGHT (or UP), so −2 > −10 and 0 > −1!",
          example: "Ascending order of {+4, −7, 0, −2, +1}: −7 < −2 < 0 < +1 < +4.",
        },
        beats: [
          beat("Turn Bela's vertical building sideways and you get the classic Horizontal Number Line! Zero sits at the centre, positives march right, and negatives stretch to the left."),
          beat("Compare −10 and −2! Think of Bela's lift: Floor −2 is much HIGHER than deep Basement −10 — and on the line, −2 sits far to the RIGHT of −10, so −2 > −10!"),
          beat("Now compare 0 with −2 and +2: zero sits to the right of EVERY negative number (0 > −1 > −2 > −10), while every positive sits to the right of zero!"),
          beat("Quick Figure it Out check: sort +4, −7, 0, −2, +1 from smallest to largest (left to right on the line): −7, −2, 0, +1, +4!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c10-101b-1", "−2 > −10  (Further RIGHT = Greater!)", 1000], color: "yellow" },
          { b: 3, at: 0.2, type: ["c10-101b-2", "Ascending: −7 < −2 < 0 < +1 < +4 ✓", 1100], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 10.2 THE TOKEN MODEL (ZERO PAIRS & ADDITION)
      // -------------------------------------------------------------------
      {
        id: "l1-sec-10-2-token-add",
        section: "10.2",
        sectionTitle: "10.2 The Token Model (Addition & Zero Pairs)",
        pill: "3. 10.2 Token Addition",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 10.2: Positive (+) & Negative (−) Tokens → Zero Pairs Cancel!",
          marks: [
            { shape: "circle", x: 102, y: 58, r: 22, beat: 0, color: "green" },
            { shape: "label", x: 94, y: 65, text: "+", beat: 0, color: "green" },
            { shape: "circle", x: 164, y: 58, r: 22, beat: 0, color: "pink" },
            { shape: "label", x: 157, y: 65, text: "−", beat: 0, color: "pink" },
            { shape: "label", x: 208, y: 65, text: "= 0   (1 Zero Pair vanishes!)", beat: 0, color: "yellow" },
            { shape: "label", x: 64, y: 116, text: "Same Signs Combine: (−3) + (−5) = −8  (8 pink tokens!)", beat: 1, color: "pink" },
            { shape: "label", x: 64, y: 154, text: "Opposite Signs Cancel: (+4) + (−7) → 4 zero pairs cancel", beat: 2, color: "cyan" },
            { shape: "label", x: 64, y: 190, text: "Leftover = 3 pink tokens → (+4) + (−7) = −3 ✓", beat: 3, color: "green" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 10 · Section 10.2 The Token Model (pp. 253–257)",
          concept: "One green positive token (+1) and one pink negative token (−1) cancel to 0 (a Zero Pair). Same signs combine; opposite signs cancel zero pairs and keep the stronger group's sign!",
          example: "(−3) + (−5) = −8 · (+4) + (−7) = −3.",
        },
        beats: [
          beat("Section 10.2 introduces NCERT's Token Model — making integer arithmetic hands-on and crystal clear! Put one green +1 token beside one pink −1 token: they cancel into a Zero Pair (= 0)!"),
          beat("Case 1 (Same Signs): Add (−3) + (−5). Put 3 pink tokens and 5 more pink tokens on the table. Zero cancellations happen — you simply have 8 pink tokens, so the sum is −8!"),
          beat("Case 2 (Opposite Signs): Add (+4) + (−7). Put 4 green tokens and 7 pink tokens together — 4 green tokens pair up with 4 pink tokens and vanish as 4 Zero Pairs!"),
          beat("Count what survives on the table: 7 − 4 = 3 pink negative tokens → (+4) + (−7) = −3!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c10-102a-1", "Same Signs: (−3) + (−5) = −8 (combine & keep sign)", 1100], color: "pink" },
          { b: 3, at: 0.2, type: ["c10-102a-2", "Opposite Signs: (+4) + (−7) = −3 (4 zero pairs cancel ✓)", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 10.2 SUBTRACTING WITH TOKENS (ADDING ZERO PAIRS TO BORROW!)
      // -------------------------------------------------------------------
      {
        id: "l1-sec-10-2-token-sub",
        section: "10.2",
        sectionTitle: "10.2 Subtracting Integers With Tokens",
        pill: "4. 10.2 Token Subtraction",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 10.2 (pp. 257–260): Adding Zero Pairs Proves (+2) − (−4) = +6!",
          marks: [
            { shape: "label", x: 38, y: 36, text: "Problem: Compute  (+2) − (−4)   (Remove 4 pink tokens from +2!)", beat: 0, color: "yellow" },
            { shape: "label", x: 38, y: 78, text: "Step 1: Start with 2 green (+ +). Uh-oh — zero pink tokens!", beat: 1, color: "cyan" },
            { shape: "label", x: 38, y: 120, text: "Step 2: Add 4 Zero Pairs (+4 & −4) → Value is STILL +2!", beat: 2, color: "pink" },
            { shape: "label", x: 38, y: 162, text: "Step 3: Take away the 4 pink (−) → Left with 2 + 4 = +6 green!", beat: 3, color: "green" },
            { shape: "label", x: 38, y: 196, text: "Golden Rule Proved:  a − (−b) = a + b ✓", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 10 · Token Subtraction (pp. 257–260)",
          concept: "Adding Zero Pairs NEVER changes a table's value! To subtract (−4) from (+2), drop 4 Zero Pairs onto the table, then remove the 4 negative tokens — leaving 2 + 4 = +6 positive tokens!",
          example: "(+2) − (−4) = 2 + 4 = +6 · (+3) − (+5) = 3 + (−5) = −2.",
        },
        beats: [
          beat("Why does subtracting a negative number turn into addition? NCERT's Token Model proves it visually! Try (+2) minus (−4): we want to remove 4 pink negative tokens from 2 green positive tokens."),
          beat("Step 1: Look at our table — it holds only 2 green tokens and ZERO pink tokens! How can we remove 4 pink tokens that are not there?"),
          beat("Step 2 (Zero-Pair Magic): Add 4 Zero Pairs (+4 green AND −4 pink together)! Because each Zero Pair equals 0, the table's value is STILL +2 — now we have 6 green and 4 pink tokens!"),
          beat("Step 3: Pick up and remove those 4 pink negative tokens! Count what stays behind: 2 + 4 = +6 green tokens! That proves WHY a − (−b) ALWAYS equals a + b!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["c10-102b-1", "Add 4 Zero Pairs (+4 & −4) → remove −4 → +6 left!", 1200], color: "pink" },
          { b: 3, at: 0.2, type: ["c10-102b-2", "Visual Proof: a − (−b) = a + b  |  (+2) − (−4) = +6 ✓", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 10.3 INTEGERS IN OTHER PLACES: BANKS & SEA-LEVEL ELEVATION
      // -------------------------------------------------------------------
      {
        id: "l1-sec-10-3-banks-elevation",
        section: "10.3",
        sectionTitle: "10.3 Integers in Other Places (Banks & Elevation)",
        pill: "5. 10.3 Banks & Sea Level",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 10.3 (pp. 260–263): Bank Credits/Debits & Sea-Level Elevation!",
          marks: [
            { shape: "rect", x: 34, y: 34, width: 315, height: 152, beat: 0, color: "green" },
            { shape: "label", x: 52, y: 64, text: "Bank Account Balance:", beat: 0, color: "green" },
            { shape: "label", x: 52, y: 98, text: "Credit (Deposit) = +₹500", beat: 0, color: "white" },
            { shape: "label", x: 52, y: 130, text: "Debit (Withdraw) = −₹700", beat: 1, color: "pink" },
            { shape: "label", x: 52, y: 164, text: "Net = +500 + (−700) = −₹200!", beat: 1, color: "yellow" },
            { shape: "rect", x: 372, y: 34, width: 315, height: 152, beat: 2, color: "cyan" },
            { shape: "label", x: 390, y: 64, text: "Geographical Elevation (0 m):", beat: 2, color: "cyan" },
            { shape: "label", x: 390, y: 98, text: "Hill Peak = +500 m", beat: 2, color: "green" },
            { shape: "label", x: 390, y: 130, text: "Submarine = −200 m", beat: 2, color: "pink" },
            { shape: "label", x: 390, y: 164, text: "Gap = (+500)−(−200) = 700 m ✓", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 10 · Section 10.3 Banks & Geographical Elevation (pp. 260–263)",
          concept: "Bank Credits are positive (+) and Debits are negative (−); a negative balance means you owe the bank! In geography, Sea Level is 0 m: hills are +m, ocean depths are −m!",
          example: "Vertical distance between a +500 m hill and a −200 m submarine = (+500) − (−200) = 700 m!",
        },
        beats: [
          beat("In Section 10.3, integers step straight into real life! First, look at Bank Accounts: depositing money is a Credit (+₹500), while withdrawing or spending is a Debit (−)."),
          beat("If your account holds +₹500 and you spend ₹700 (−₹700), your net balance becomes +500 + (−700) = −₹200 — an overdraft showing you owe the bank ₹200!"),
          beat("Second, look at Geographical Elevation where Sea Level is 0 metres! A coastal hill rises to +500 m (Mt. Everest reaches +8,849 m!), while a submarine dives to −200 m!"),
          beat("Watch this favourite Figure it Out question: what is the total vertical distance from the submarine (−200 m) up to the hilltop (+500 m)? Subtract: (+500) − (−200) = 500 + 200 = 700 metres!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c10-103a-1", "Bank Net: Credit (+₹500) + Debit (−₹700) = −₹200", 1100], color: "yellow" },
          { b: 3, at: 0.2, type: ["c10-103a-2", "Vertical Distance = (+500) − (−200) = 700 m ✓", 1100], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 10.3 TEMPERATURE & WORKED FIGURE IT OUT
      // -------------------------------------------------------------------
      {
        id: "l1-sec-10-3-temperature",
        section: "10.3",
        sectionTitle: "10.3 Temperature & Worked Figure it Out",
        pill: "6. 10.3 Thermometers",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 10.3 (p. 263–264): Winter Thermometers (0°C Freezing Point!)",
          marks: [
            { shape: "rect", x: 75, y: 24, width: 46, height: 162, beat: 0, color: "cyan" },
            { shape: "label", x: 132, y: 50, text: "+4°C (Shimla Noon)", beat: 1, color: "green" },
            { shape: "label", x: 132, y: 92, text: "0°C  (Water Freezes!)", beat: 0, color: "yellow" },
            { shape: "label", x: 132, y: 126, text: "−2°C (Shimla Morning)", beat: 0, color: "pink" },
            { shape: "label", x: 132, y: 170, text: "−8°C (Leh Morning)", beat: 2, color: "pink" },
            { shape: "label", x: 375, y: 60, text: "Q1: Shimla warms +6°C from −2°C:", beat: 1, color: "yellow" },
            { shape: "label", x: 375, y: 96, text: "   (−2) + (+6) = +4°C ✓", beat: 1, color: "green" },
            { shape: "label", x: 375, y: 140, text: "Q2: Shimla (−2°C) vs Leh (−8°C):", beat: 2, color: "cyan" },
            { shape: "label", x: 375, y: 176, text: "   (−2) − (−8) = +6°C warmer! ✓", beat: 3, color: "green" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 10 · Temperature Figure it Out (pp. 263–264)",
          concept: "Thermometers use water's freezing point as 0°C: warmer temperatures rise above (+°C) and freezing winter temperatures drop below (−°C)!",
          example: "Shimla (−2°C) + 6°C rise = +4°C · Shimla (−2°C) is 6°C warmer than Leh (−8°C)!",
        },
        beats: [
          beat("A winter thermometer is a real-life vertical integer number line with 0°C where water freezes into ice! On a chilly winter morning, Shimla is at −2°C."),
          beat("By noon, sunshine warms Shimla up by +6°C! Move 6 steps up from −2°C: 2 steps reach 0°C, and 4 more steps reach +4°C!"),
          beat("Now compare two Himalayan cities from NCERT Figure it Out: Shimla is at −2°C and Leh is at −8°C. Which city is warmer? −2°C sits HIGHER on the thermometer, so Shimla is warmer!"),
          beat("How many degrees warmer is Shimla than Leh? Subtract: (−2) − (−8) = −2 + 8 = 6 degrees Celsius warmer!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c10-103b-1", "Shimla Rise: (−2°C) + (+6°C) = +4°C ✓", 1100], color: "green" },
          { b: 3, at: 0.2, type: ["c10-103b-2", "Shimla vs Leh: (−2) − (−8) = +6°C warmer ✓", 1100], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // LEVEL 1 INTERACTIVE LAB
      // -------------------------------------------------------------------
      {
        id: "l1-lab-integers",
        section: "10.3",
        sectionTitle: "10.3 Level 1 Interactive Integer Lab",
        pill: "7. Level 1 Lab",
        kind: "interactive-lab",
        autoStop: true,
        confirmPrompt: "Done exploring Level 1 (Sections 10.1–10.3)? Move to Level 2 (Grid Puzzles, Brahmagupta History & Mastery)!",
        labType: "concept-explorer",
        labTitle: "The Other Side of Zero · Lift Steps & Elevation Lab",
        labParams: { defaultA: 4, defaultB: 2 },
        beats: [
          beat("Explore repeated integer steps in this Level 1 Lab! Imagine riding down 2 basement floors 4 times (−2 × 4 = −8), or climbing up 3 floors 5 times (+15)!"),
          beat("Click Done whenever you are ready to enter Level 2: Integer Grid Puzzles (10.4), Brahmagupta's History (10.5), and Mastery (10.6)!"),
        ],
        cues: [{ b: 0, at: 0.1, type: ["c10-l1-lab", "Interactive Lab: Multi-Step Lift & Elevation Hops!", 900], color: "pink" }],
      },
    ],

    "2": [
      // -------------------------------------------------------------------
      // 10.4 EXPLORATIONS WITH INTEGERS (HOLLOW GRID PUZZLES)
      // -------------------------------------------------------------------
      {
        id: "l2-sec-10-4-grid-puzzles",
        section: "10.4",
        sectionTitle: "10.4 Explorations with Integers (Grid Puzzles)",
        pill: "1. 10.4 Grid Puzzles",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 10.4 (pp. 265–267): Hollow Integer Grid Puzzle (Target Sum = −4!)",
          marks: [
            { shape: "rect", x: 64, y: 38, width: 105, height: 64, beat: 0, color: "green" },
            { shape: "label", x: 102, y: 78, text: "+3", beat: 0, color: "green" },
            { shape: "rect", x: 180, y: 38, width: 105, height: 64, beat: 0, color: "pink" },
            { shape: "label", x: 218, y: 78, text: "−5", beat: 0, color: "pink" },
            { shape: "rect", x: 296, y: 38, width: 105, height: 64, beat: 0, color: "yellow" },
            { shape: "label", x: 338, y: 78, text: "?", beat: 0, color: "yellow" },
            { shape: "label", x: 432, y: 78, text: "Row Target = −4", beat: 0, color: "cyan" },
            { shape: "label", x: 64, y: 138, text: "Step 1: Add the known cells → (+3) + (−5) = −2", beat: 1, color: "cyan" },
            { shape: "label", x: 64, y: 178, text: "Step 2: Missing = (−4) − (−2) = −4 + 2 = −2 ✓", beat: 2, color: "green" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 10 · Section 10.4 Explorations with Integers (pp. 265–267)",
          concept: "In NCERT's Hollow Integer Grid puzzles, every border row and column must add up to the same target integer! First sum the known cells, then compute (Target − Known Sum) for the missing cell!",
          example: "Target = −4, known (+3) + (−5) = −2 → Missing = (−4) − (−2) = −2 (Check: 3 − 5 − 2 = −4 ✓!).",
        },
        beats: [
          beat("Welcome to Level 2 — Sections 10.4 through 10.6! Let us crack NCERT's Hollow Integer Grid Puzzle: every row of three cells must sum to −4. Two cells already hold +3 and −5 — find the missing yellow box!"),
          beat("Step 1: Combine the two known cells first! (+3) plus (−5) cancels 3 zero pairs, leaving −2."),
          beat("Step 2: Ask what must be added to −2 to reach −4! Compute (−4) − (−2) = −4 + 2 = −2! Double-check: +3 + (−5) + (−2) = −4 — bullseye!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c10-104a-1", "Step 1: Known Sum = (+3) + (−5) = −2", 1000], color: "cyan" },
          { b: 2, at: 0.2, type: ["c10-104a-2", "Step 2: Missing = (−4) − (−2) = −2 (Check: 3−5−2 = −4 ✓)", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 10.4 FINDING MOVEMENT BY SUBTRACTION (4-BEAT FLOW DIAGRAM)
      // -------------------------------------------------------------------
      {
        id: "l2-sec-10-4-movement-sub",
        section: "10.4",
        sectionTitle: "10.4 Movement Subtraction (Target − Start)",
        pill: "2. 10.4 Target − Start",
        kind: "chalkboard",
        visual: {
          kind: "flow-diagram",
          title: "Section 10.4: Lift Movement Rule (Target − Start = Movement!)",
          items: ["From −5 up to +3", "(+3) − (−5) = 3 + 5", "Climb +8 Floors ✓"],
        },
        textbookBox: {
          ref: "NCERT Ch. 10 · Subtraction & Inverse Explorations (pp. 247, 265–266)",
          concept: "To find the exact movement needed to go from Start to Target, compute Target − Start! Going UP gives a positive movement; going DOWN gives a negative movement!",
          example: "From −5 to +3 → (+3) − (−5) = +8 · From +2 down to −6 → (−6) − (+2) = −8!",
        },
        beats: [
          beat("Let us master integer subtraction using Bela's Lift Movement Rule: Target Floor MINUS Starting Floor ALWAYS equals the Movement button you press!"),
          beat("Step 1: Suppose you are waiting at Basement Floor −5 and want to reach Floor +3 (Target = +3, Start = −5)."),
          beat("Step 2: Write Target − Start = (+3) − (−5). Flip subtracting a negative into adding its positive inverse: 3 + 5!"),
          beat("Step 3: 3 + 5 = +8 (press +8 to climb 8 floors UP!). And going the opposite way from +2 down to −6 gives (−6) − (+2) = −8 (8 floors DOWN)!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["c10-104b-1", "Target (+3) − Start (−5) = 3 + 5 = +8 floors UP ✓", 1200], color: "yellow" },
          { b: 3, at: 0.2, type: ["c10-104b-2", "Reverse: (−6) − (+2) = −8 floors DOWN ✓", 1100], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 10.5 A PINCH OF HISTORY (BRAHMAGUPTA 628 CE!)
      // -------------------------------------------------------------------
      {
        id: "l2-sec-10-5-history",
        section: "10.5",
        sectionTitle: "10.5 A Pinch of History (Brahmagupta, 628 CE)",
        pill: "3. 10.5 Brahmagupta History",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 10.5 (pp. 267–268): Brahmagupta's Laws of Zero & Negatives (628 CE!)",
          marks: [
            { shape: "label", x: 34, y: 36, text: "India, 628 CE · Brahmagupta's Brahmasphutasiddhanta:", beat: 0, color: "yellow" },
            { shape: "label", x: 34, y: 78, text: "• Positive = Fortune (Dhana)  ·  Negative = Debt (Rina)", beat: 1, color: "cyan" },
            { shape: "label", x: 34, y: 118, text: "• Fortune (+80) + Debt (−50) = +30  |  (+50) + (−50) = 0!", beat: 2, color: "green" },
            { shape: "label", x: 34, y: 158, text: "• Debt (−40) + Debt (−25) = −65  |  0 − (−5) = +5 (Fortune!)", beat: 3, color: "pink" },
            { shape: "label", x: 34, y: 192, text: "Also: Ancient China (~200 BCE) used Red (+) & Black (−) rods!", beat: 3, color: "white" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 10 · Section 10.5 A Pinch of History (pp. 267–268)",
          concept: "Indian mathematician Brahmagupta (628 CE) was the FIRST person in history to write complete arithmetic laws for zero and negative numbers — calling positives 'Fortunes' and negatives 'Debts'!",
          example: "0 − Fortune (+5) = Debt (−5) · 0 − Debt (−5) = Fortune (+5) · Debt + Debt = Debt!",
        },
        beats: [
          beat("Section 10.5 shares a proud chapter of Indian mathematics! In 628 CE, Indian scholar Brahmagupta wrote the Brahmasphutasiddhanta — the FIRST book in world history to give complete rules for zero and negative numbers!"),
          beat("To make negatives intuitive for everyday traders, Brahmagupta called positive numbers Fortunes (dhana) and negative numbers Debts (rina)!"),
          beat("Check Brahmagupta's crystal-clear rules: a ₹80 Fortune plus a ₹50 Debt leaves a +₹30 Fortune — and an equal Fortune plus Debt (+50 + −50) ALWAYS equals ZERO!"),
          beat("Two Debts (−40 and −25) add to a bigger Debt (−65), subtracting a Debt from zero turns into a Fortune (0 − (−5) = +5), and centuries earlier China also represented positives and negatives using red and black counting rods!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c10-105-1", "Brahmagupta (628 CE): Positive = Fortune · Negative = Debt", 1200], color: "yellow" },
          { b: 3, at: 0.2, type: ["c10-105-2", "0 − (+5) = −5  |  0 − (−5) = +5  |  (−40)+(−25) = −65 ✓", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 10.6 MULTI-STEP FIGURE IT OUT MASTERY
      // -------------------------------------------------------------------
      {
        id: "l2-sec-10-6-mastery",
        section: "10.6",
        sectionTitle: "10.6 Multi-Step Integer Problems",
        pill: "4. 10.6 Figure it Out",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 10.6 Mastery: Group All Positives & All Negatives First!",
          marks: [
            { shape: "label", x: 34, y: 38, text: "Ex 1:  (+12) + (−18) + (+9) + (−5)", beat: 0, color: "yellow" },
            { shape: "label", x: 34, y: 78, text: "   Group (+): 12 + 9 = +21   ·   Group (−): −18 − 5 = −23", beat: 1, color: "cyan" },
            { shape: "label", x: 34, y: 114, text: "   Combine: (+21) + (−23) = −2 ✓", beat: 1, color: "green" },
            { shape: "label", x: 34, y: 158, text: "Ex 2:  (−15) − (−10) + (−4) = −15 + 10 − 4 = −19 + 10 = −9 ✓", beat: 2, color: "pink" },
            { shape: "label", x: 34, y: 194, text: "Smart Habit: Convert every −(−b) to +b FIRST, then group signs!", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 10 · Section 10.6 Chapter Review & Figure it Out (pp. 269–272)",
          concept: "For long integer expressions: (1) Flip every −(−b) into +b; (2) Group and sum all positives together and all negatives together; (3) Cancel once at the end!",
          example: "(+12) + (−18) + (+9) + (−5) = (+21) + (−23) = −2.",
        },
        beats: [
          beat("Let us master multi-step NCERT Chapter 10 expressions using the fastest, cleanest exam strategy! Look at Example 1: (+12) + (−18) + (+9) + (−5)."),
          beat("Instead of zig-zagging left to right, group ALL positives together (12 + 9 = +21) and ALL negatives together (−18 + −5 = −23). One single cancellation gives (+21) + (−23) = −2!"),
          beat("Now solve Example 2: (−15) − (−10) + (−4). First flip −(−10) cleanly to +10 → −15 + 10 − 4. Group negatives (−15 − 4 = −19), then combine −19 + 10 = −9!"),
          beat("Remember this two-step habit for EVERY exam problem: flip double-negatives first, then group positives vs negatives!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c10-106-1", "Group signs: (+12+9) + (−18−5) = (+21) + (−23) = −2 ✓", 1200], color: "green" },
          { b: 2, at: 0.2, type: ["c10-106-2", "(−15) − (−10) + (−4) = −15 + 10 − 4 = −9 ✓", 1200], color: "pink" },
        ],
      },

      // -------------------------------------------------------------------
      // 10.6 COMMON EXAM TRAPS
      // -------------------------------------------------------------------
      {
        id: "l2-sec-10-6-traps",
        section: "10.6",
        sectionTitle: "10.6 Common Exam Traps",
        pill: "5. 10.6 Exam Traps",
        kind: "chalkboard",
        visual: {
          kind: "compare-table",
          title: "Chapter 10 Exam Traps vs Number Line Truth",
          pairs: [
            ["Thinking −10 is bigger than −2", "−2 is further RIGHT → −2 > −10!"],
            ["Thinking 0 is smaller than −1", "0 is GREATER than all negatives!"],
            ["Computing (+3) − (−5) = −2", "Flip −(−5) to +5 → 3 + 5 = +8!"],
          ],
        },
        textbookBox: {
          ref: "Exam Trap Check · Ch. 10 (Sections 10.1–10.6)",
          concept: "Always picture the number line for comparisons, remember 0 beats every negative, and ALWAYS rewrite a − (−b) as a + b!",
        },
        beats: [
          beat("Before starting your Chapter 10 Test, double-check these three classic integer traps! First, −2 is GREATER than −10 because −2 lies further right on the number line."),
          beat("Second, 0 is greater than EVERY negative number — being at Ground Floor 0 is higher than any basement!"),
          beat("Third, never compute (+3) − (−5) as −2! Always flip subtracting a negative to addition: 3 + 5 = +8!"),
        ],
        cues: [
          { b: 0, at: 0.2, type: ["c10-trap-1", "Number Line Truth: 0 > −1 > −2 > −10 ✓", 1100], color: "pink" },
          { b: 2, at: 0.2, type: ["c10-trap-2", "Double-Negative Rule: a − (−b) = a + b ✓", 1100], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // LEVEL 2 INTERACTIVE LAB
      // -------------------------------------------------------------------
      {
        id: "l2-lab-integers",
        section: "10.6",
        sectionTitle: "10.6 Level 2 Interactive Integer Lab",
        pill: "6. Level 2 Lab",
        kind: "interactive-lab",
        autoStop: true,
        confirmPrompt: "Congratulations! Done with Chapter 10 (and ALL 10 Class 6 Maths chapters)? Ready for Practice & Test!",
        labType: "concept-explorer",
        labTitle: "Level 2 · Integer Mastery & Multi-Step Sandbox",
        labParams: { defaultA: 5, defaultB: 3 },
        beats: [
          beat("Celebrate finishing ALL 10 chapters of NCERT Class 6 Ganita Prakash! Test final integer multiples in this sandbox — picture +5 × 3 = +15 floors up, or −5 × 3 = −15 deep in the basement!"),
          beat("Click Done whenever you are ready to ace the Chapter 10 Practice, Printable Worksheet, and Chapter Test!"),
        ],
        cues: [{ b: 0, at: 0.1, type: ["c10-l2-lab", "Level 2 Lab: All 10 Class 6 Maths Chapters Complete! ✓", 900], color: "cyan" }],
      },
    ],
  },
};