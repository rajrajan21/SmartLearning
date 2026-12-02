// tools/model3/chapters/c6-deep-ch4.mjs
// Full Textbook-Depth Sub-Chapter Module — NCERT Class 6 Ganita Prakash
// Chapter 4: Data Handling and Presentation (ALL Sections 4.1 through 4.5, pp. 74–106)
// Strictly validated against ChalkVisual.tsx (720x210, green|yellow|cyan|pink|white, polygon [[x,y]], flow<=3, compare<=34ch)

import { beat } from "./c6-part1-ch1-ch2.mjs";

export const CH4_DEEP = {
  id: "cbse-6-maths-data-handling-and-presentation",
  chapter: "data-handling-and-presentation",
  title: "Data Handling and Presentation",
  textbookRef: "NCERT Class 6 Ganita Prakash · Ch. 4 Data Handling and Presentation (Sections 4.1–4.5)",
  levels: {
    "1": [
      // -------------------------------------------------------------------
      // 4.1 COLLECTING AND ORGANISING DATA
      // -------------------------------------------------------------------
      {
        id: "l1-sec-4-1-collecting-data",
        section: "4.1",
        sectionTitle: "4.1 Collecting and Organising Data",
        pill: "1. 4.1 Collecting Data",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 4.1: Turning a Messy Survey List Into a Frequency Table",
          marks: [
            { shape: "label", x: 32, y: 34, text: "Raw List: Jalebi, Ladoo, Jalebi, Barfi, Gulab Jamun, Ladoo...", beat: 0, color: "pink" },
            { shape: "rect", x: 52, y: 54, width: 616, height: 132, beat: 1, color: "cyan" },
            { shape: "line", x: 52, y: 88, x2: 668, y2: 88, beat: 1, color: "cyan" },
            { shape: "label", x: 78, y: 78, text: "Favourite Sweet", beat: 1, color: "yellow" },
            { shape: "label", x: 382, y: 78, text: "Frequency (Students)", beat: 1, color: "yellow" },
            { shape: "label", x: 78, y: 118, text: "Jalebi: 6    |    Gulab Jamun: 9 (Most!)", beat: 2, color: "green" },
            { shape: "label", x: 78, y: 152, text: "Ladoo: 5     |    Barfi: 3 (Least!)    → Total = 23 ✓", beat: 3, color: "cyan" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 4 · Section 4.1 Collecting & Organising Data (pp. 74–76)",
          concept: "Data is a collection of facts, numbers, or observations gathered to answer a question. Frequency is the count of how many times each item occurs. A Frequency Table organises raw data cleanly!",
          example: "Sweets Survey: Gulab Jamun (9) is most popular, Barfi (3) is least popular, Total = 23 students.",
        },
        tip: "Always add all frequencies at the bottom to verify you did not miss a single response!",
        beats: [
          beat("Hello everyone, and welcome to Chapter 4: Data Handling and Presentation! Imagine your teacher asks every student their favourite sweet for a class celebration and writes down a long jumbled list — that unorganised list is called Raw Data."),
          beat("Trying to answer 'Which sweet won?' from raw data is slow and easy to miscount! So we organise it into a neat Frequency Table — where Frequency means how many times each choice appears."),
          beat("Immediately our table speaks clearly: Jalebi received 6 votes, and Gulab Jamun topped the class with 9 votes!"),
          beat("Ladoo received 5 votes and Barfi received 3 votes. Always run the golden total check: 6 + 9 + 5 + 3 equals 23 students — confirming nobody was skipped!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c4-41a-1", "Frequency = Number of times an item occurs in the data", 1100], color: "yellow" },
          { b: 3, at: 0.2, type: ["c4-41a-2", "Total Check: 6 + 9 + 5 + 3 = 23 students ✓", 1100], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 4.1 TALLY MARKS (BUNDLES OF 5 & SHOE SIZES FIGURE IT OUT)
      // -------------------------------------------------------------------
      {
        id: "l1-sec-4-1-tally-marks",
        section: "4.1",
        sectionTitle: "4.1 Tally Marks & Shoe Sizes",
        pill: "2. 4.1 Tally Marks",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 4.1: Tally Bundles of 5 (4 Vertical + 1 Diagonal Cross)",
          marks: [
            { shape: "line", x: 75, y: 44, x2: 75, y2: 112, beat: 0, color: "green" },
            { shape: "line", x: 97, y: 44, x2: 97, y2: 112, beat: 0, color: "green" },
            { shape: "line", x: 119, y: 44, x2: 119, y2: 112, beat: 0, color: "green" },
            { shape: "line", x: 141, y: 44, x2: 141, y2: 112, beat: 0, color: "green" },
            { shape: "line", x: 63, y: 102, x2: 153, y2: 54, beat: 1, color: "yellow" },
            { shape: "label", x: 64, y: 142, text: "1 Bundle = 5", beat: 1, color: "yellow" },
            { shape: "line", x: 225, y: 44, x2: 225, y2: 112, beat: 2, color: "cyan" },
            { shape: "line", x: 247, y: 44, x2: 247, y2: 112, beat: 2, color: "cyan" },
            { shape: "line", x: 269, y: 44, x2: 269, y2: 112, beat: 2, color: "cyan" },
            { shape: "line", x: 291, y: 44, x2: 291, y2: 112, beat: 2, color: "cyan" },
            { shape: "line", x: 213, y: 102, x2: 303, y2: 54, beat: 2, color: "yellow" },
            { shape: "line", x: 350, y: 44, x2: 350, y2: 112, beat: 2, color: "pink" },
            { shape: "line", x: 372, y: 44, x2: 372, y2: 112, beat: 2, color: "pink" },
            { shape: "line", x: 394, y: 44, x2: 394, y2: 112, beat: 2, color: "pink" },
            { shape: "label", x: 436, y: 86, text: "= 5 + 5 + 3 = 13!", beat: 2, color: "green" },
            { shape: "label", x: 64, y: 186, text: "NCERT Shoe Sizes: Size 4 (5) · Size 5 (13 — Most!) · Size 6 (7)", beat: 3, color: "cyan" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 4 · Tally Marks & Shoe Sizes (pp. 76–78)",
          concept: "As you scan raw data one entry at a time, mark one vertical tally stroke per entry. Every 5th stroke slashes diagonally across the first 4 to form a fast-counting bundle of 5!",
          example: "2 full bundles + 3 extra strokes = 5 + 5 + 3 = 13 students wearing Size 5 shoes.",
        },
        beats: [
          beat("When sorting a class list of 25 shoe sizes, how do you avoid losing your place? Use Tally Marks! Draw one standing line for each student: 1, 2, 3, 4."),
          beat("When the 5th student arrives, draw a bright yellow diagonal slash across all four standing lines — locking them into one neat bundle of 5!"),
          beat("Look how fast counting becomes: two full bundles plus three single pink strokes instantly read 5 plus 5 plus 3 equals 13!"),
          beat("In NCERT's Shoe Size survey, tallying shows Size 4 has 5 students, Size 5 leads with 13 students, and Size 6 has 7 students — helping the sports coach order the exact right shoes!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c4-41b-1", "1 Tally Bundle = 4 standing + 1 diagonal cross = 5", 1100], color: "yellow" },
          { b: 2, at: 0.2, type: ["c4-41b-2", "2 bundles + 3 strokes = 5 + 5 + 3 = 13 ✓", 1100], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 4.2 PICTOGRAPHS (FULL & HALF ICONS)
      // -------------------------------------------------------------------
      {
        id: "l1-sec-4-2-pictographs",
        section: "4.2",
        sectionTitle: "4.2 Pictographs",
        pill: "3. 4.2 Pictographs",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 4.2: Modes of Travel Pictograph (Key: 1 ● = 10 Students)",
          marks: [
            { shape: "label", x: 34, y: 34, text: "Key:  ● = 10 students    |    Half-icon = 5 students", beat: 0, color: "yellow" },
            { shape: "label", x: 34, y: 80, text: "Walk:", beat: 1, color: "green" },
            { shape: "circle", x: 145, y: 74, r: 13, beat: 1, color: "green" },
            { shape: "circle", x: 185, y: 74, r: 13, beat: 1, color: "green" },
            { shape: "circle", x: 225, y: 74, r: 13, beat: 1, color: "green" },
            { shape: "circle", x: 265, y: 74, r: 13, beat: 1, color: "green" },
            { shape: "label", x: 320, y: 80, text: "4 × 10 = 40 students", beat: 1, color: "green" },
            { shape: "label", x: 34, y: 128, text: "Cycle:", beat: 2, color: "cyan" },
            { shape: "circle", x: 145, y: 122, r: 13, beat: 2, color: "cyan" },
            { shape: "circle", x: 185, y: 122, r: 13, beat: 2, color: "cyan" },
            { shape: "circle", x: 225, y: 122, r: 13, beat: 2, color: "cyan" },
            { shape: "rect", x: 252, y: 109, width: 13, height: 26, beat: 2, color: "pink" },
            { shape: "label", x: 320, y: 128, text: "30 + 5 = 35 students", beat: 2, color: "pink" },
            { shape: "label", x: 34, y: 176, text: "Bus:", beat: 3, color: "yellow" },
            { shape: "circle", x: 145, y: 170, r: 13, beat: 3, color: "yellow" },
            { shape: "circle", x: 185, y: 170, r: 13, beat: 3, color: "yellow" },
            { shape: "circle", x: 225, y: 170, r: 13, beat: 3, color: "yellow" },
            { shape: "circle", x: 265, y: 170, r: 13, beat: 3, color: "yellow" },
            { shape: "circle", x: 305, y: 170, r: 13, beat: 3, color: "yellow" },
            { shape: "label", x: 342, y: 176, text: "5 × 10 = 50 (Most!)", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 4 · Section 4.2 Pictographs (pp. 79–82)",
          concept: "A Pictograph uses repeating picture symbols and a Key to display data visually. When a single icon stands for 10 items, half an icon stands for 10 ÷ 2 = 5 items!",
          example: "Walk: 4 × 10 = 40 · Cycle: (3 × 10) + 5 = 35 · Bus: 5 × 10 = 50.",
        },
        tip: "NEVER skip the Key at the top of a pictograph — without the Key, 4 icons could mean 4, 20, or 400!",
        beats: [
          beat("In Section 4.2, we turn frequency tables into eye-catching Pictographs! Always read the Key at the top FIRST: here, 1 full circle stands for 10 students."),
          beat("Look at the Walk row: 4 full green circles times 10 students each equals 40 students walking to school."),
          beat("Look at the Cycle row: 3 full cyan circles give 30 students, PLUS 1 pink half-icon worth half of 10 (5 students) — totalling 30 plus 5 equals 35 students!"),
          beat("Finally, the School Bus row shows 5 full yellow circles: 5 times 10 equals 50 students — the most popular way to travel!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c4-42a-1", "Walk = 4 × 10 = 40  |  Bus = 5 × 10 = 50", 1100], color: "green" },
          { b: 2, at: 0.2, type: ["c4-42a-2", "Cycle = (3 × 10) + (½ × 10) = 30 + 5 = 35 ✓", 1100], color: "pink" },
        ],
      },

      // -------------------------------------------------------------------
      // 4.2 PICTOGRAPH WORKED FIGURE IT OUT & LIMITATION
      // -------------------------------------------------------------------
      {
        id: "l1-sec-4-2-figure-it-out",
        section: "4.2",
        sectionTitle: "4.2 Pictograph Worked Figure it Out",
        pill: "4. 4.2 Figure it Out",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "NCERT Figure it Out: Tree Plantation Drive (Key: 1 Icon = 5 Saplings)",
          marks: [
            { shape: "label", x: 34, y: 36, text: "Key: 1 Sapling Icon = 5 Trees Planted", beat: 0, color: "yellow" },
            { shape: "label", x: 34, y: 78, text: "Class 6A: 6 icons  →  6 × 5 = 30 trees", beat: 1, color: "green" },
            { shape: "label", x: 34, y: 118, text: "Class 6B: 9 icons  →  9 × 5 = 45 trees  (Most!)", beat: 1, color: "cyan" },
            { shape: "label", x: 34, y: 158, text: "Total = 30 + 45 = 75 trees  |  Diff = 45 − 30 = 15 more!", beat: 2, color: "pink" },
            { shape: "label", x: 34, y: 194, text: "Limitation: How do you draw 27 or 43 when Key = 10? Hard!", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 4 · Figure it Out Pictographs (pp. 82–84)",
          concept: "Choose a Key that divides your counts cleanly (e.g., multiples of 5 → Key = 5). Pictographs become awkward for uneven numbers like 27 or 43 — which is why we need Bar Graphs!",
          example: "6 icons × 5 = 30 trees · 9 icons × 5 = 45 trees · Difference = 15 trees.",
        },
        beats: [
          beat("Let us solve an NCERT Figure it Out pictograph problem! During a Van Mahotsav plantation drive, a pictograph uses the Key: 1 sapling icon equals 5 trees."),
          beat("Class 6A shows 6 icons: 6 times 5 equals 30 trees. Class 6B shows 9 icons: 9 times 5 equals 45 trees!"),
          beat("Together both classes planted 30 plus 45 equals 75 trees — and Class 6B planted 45 minus 30 equals 15 MORE trees (which is 3 extra icons × 5)!"),
          beat("Now spot the limitation NCERT highlights on page 84: what if Class 6C planted 27 trees and our Key is 10? Drawing 'seven-tenths of a tree' accurately by hand is messy — leading us straight to Section 4.3: Bar Graphs!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["c4-42b-1", "Total = 30 + 45 = 75 trees  |  Diff = 15 trees ✓", 1100], color: "green" },
          { b: 3, at: 0.2, type: ["c4-42b-2", "Uneven counts (27, 43) → Switch to a Bar Graph!", 1100], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // 4.3 BAR GRAPHS (VERTICAL)
      // -------------------------------------------------------------------
      {
        id: "l1-sec-4-3-bar-graphs",
        section: "4.3",
        sectionTitle: "4.3 Bar Graphs",
        pill: "5. 4.3 Bar Graphs",
        kind: "chalkboard",
        visual: { kind: "bar-chart", title: "Section 4.3: Vertical Bar Graph (Equal Widths & Equal Gaps!)", items: ["Mon (15)", "Tue (25)", "Wed (40)", "Thu (30)"] },
        textbookBox: {
          ref: "NCERT Ch. 4 · Section 4.3 Bar Graphs (pp. 85–90)",
          concept: "A Bar Graph displays data with uniform-width rectangular bars separated by equal gaps along a baseline starting at 0. Bar height (or length) shows the exact numerical value cleanly!",
          example: "Library Books (1 unit = 5): Mon 15 (3u), Tue 25 (5u), Wed 40 (8u), Thu 30 (6u) → Total = 110.",
        },
        beats: [
          beat("Welcome to Section 4.3: Bar Graphs! Instead of sketching dozens of tiny pictures, each category gets one clean rectangular bar whose height represents its exact count."),
          beat("Check the four essential rules of every Bar Graph: (1) all bars have the EXACT same width, (2) equal gaps separate the bars, (3) the numerical axis starts at 0, and (4) the Scale is clearly stated!"),
          beat("Read our School Library bar graph (Scale: 1 unit = 5 books): Monday stands 3 units tall (15 books), Tuesday 5 units (25), Wednesday peaks at 8 units (40), and Thursday stands 6 units (30)."),
          beat("Check totals and differences effortlessly: total books lent is 15 + 25 + 40 + 30 = 110 books, and Wednesday beat Monday by 40 − 15 = 25 books!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c4-43a-1", "Rules: Equal bar widths · Equal gaps · Start axis at 0", 1200], color: "yellow" },
          { b: 3, at: 0.2, type: ["c4-43a-2", "Total = 15+25+40+30 = 110  |  Wed − Mon = 25 ✓", 1100], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 4.3 HORIZONTAL BAR GRAPHS (NCERT TRAFFIC CROSSING)
      // -------------------------------------------------------------------
      {
        id: "l1-sec-4-3-horizontal",
        section: "4.3",
        sectionTitle: "4.3 Horizontal Bar Graphs (Traffic Crossing)",
        pill: "6. 4.3 Horizontal Bars",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "NCERT Traffic Crossing · Horizontal Bar Graph (1 unit = 100 vehicles)",
          marks: [
            { shape: "line", x: 138, y: 26, x2: 138, y2: 184, beat: 0, color: "white" },
            { shape: "line", x: 138, y: 184, x2: 665, y2: 184, beat: 0, color: "white" },
            { shape: "label", x: 28, y: 56, text: "7–8 AM", beat: 1, color: "cyan" },
            { shape: "rect", x: 141, y: 38, width: 210, height: 24, beat: 1, color: "cyan" },
            { shape: "label", x: 362, y: 56, text: "600", beat: 1, color: "cyan" },
            { shape: "label", x: 28, y: 96, text: "8–9 AM", beat: 2, color: "green" },
            { shape: "rect", x: 141, y: 78, width: 420, height: 24, beat: 2, color: "green" },
            { shape: "label", x: 572, y: 96, text: "1,200 ★", beat: 2, color: "green" },
            { shape: "label", x: 28, y: 136, text: "9–10 AM", beat: 3, color: "yellow" },
            { shape: "rect", x: 141, y: 118, width: 315, height: 24, beat: 3, color: "yellow" },
            { shape: "label", x: 468, y: 136, text: "900", beat: 3, color: "yellow" },
            { shape: "label", x: 28, y: 174, text: "10–11 AM", beat: 3, color: "pink" },
            { shape: "rect", x: 141, y: 156, width: 245, height: 24, beat: 3, color: "pink" },
            { shape: "label", x: 398, y: 174, text: "700  (Total = 3,400)", beat: 3, color: "pink" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 4 · Traffic Crossing Bar Graph (pp. 90–92)",
          concept: "Bar graphs can ALSO be drawn horizontally — ideal when category labels (like time intervals or city names) are long! Length along the horizontal axis shows each value.",
          example: "8–9 AM rush hour = 1,200 vehicles (exactly double 7–8 AM's 600!) · Total = 3,400 vehicles.",
        },
        beats: [
          beat("Look at NCERT's famous Traffic Crossing survey on page 90! Because time labels like '8–9 AM' and '10–11 AM' are wide, drawing a Horizontal Bar Graph keeps every label crisp and readable."),
          beat("With Scale: 1 unit equals 100 vehicles, the 7–8 AM cyan bar stretches 6 units long, representing 600 vehicles."),
          beat("Between 8 and 9 AM — peak school and office rush hour — traffic DOUBLES to 1,200 vehicles (the longest green bar)!"),
          beat("Then traffic drops to 900 vehicles (9–10 AM) and 700 vehicles (10–11 AM). Sum all four hours: 600 + 1,200 + 900 + 700 = 3,400 vehicles passing the junction!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["c4-43b-1", "Peak Rush Hour: 8–9 AM = 1,200 vehicles (2 × 600!)", 1100], color: "green" },
          { b: 3, at: 0.2, type: ["c4-43b-2", "Total Morning Traffic = 600+1200+900+700 = 3,400 ✓", 1200], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // 4.3 READING GRAPHS CHECKLIST (4-BEAT FLOW DIAGRAM)
      // -------------------------------------------------------------------
      {
        id: "l1-sec-4-3-reading-flow",
        section: "4.3",
        sectionTitle: "4.3 Reading Any Bar Graph",
        pill: "7. 4.3 Graph Checklist",
        kind: "chalkboard",
        visual: {
          kind: "flow-diagram",
          title: "3-Step Formula to Read Any Bar Graph Without Mistakes",
          items: ["1. Read Title & Scale", "2. Units × Scale", "3. Compare / Sum All"],
        },
        textbookBox: {
          ref: "NCERT Ch. 4 · Reading & Interpreting Bar Graphs (pp. 88–92)",
          concept: "Always follow the 3-step graph-reading habit: read the Scale first, convert bar heights into real numbers (Units × Scale), then answer comparison or total questions!",
          example: "Bar height = 7 units, Scale = 1 unit = 20 students → Actual value = 7 × 20 = 140 students.",
        },
        beats: [
          beat("Whenever you see a Bar Graph in an exam, never rush! Follow this foolproof 3-step reading habit every single time."),
          beat("Step 1: Read the Title, both Axis Labels, and the Scale Key first (for example, 1 unit equals 20 students)."),
          beat("Step 2: Multiply each bar's grid height by the Scale! If a bar reaches 7 units high at scale 20, its real count is 7 times 20 equals 140 — never write just '7'!"),
          beat("Step 3: Now answer totals, differences, or 'how many times more' questions using those verified numbers — zero silly errors!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["c4-43f-1", "Actual Count = Bar Height (units) × Scale", 1100], color: "yellow" },
          { b: 3, at: 0.2, type: ["c4-43f-2", "Example: 7 units × 20 = 140 students ✓", 1000], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // LEVEL 1 INTERACTIVE LAB
      // -------------------------------------------------------------------
      {
        id: "l1-lab-data",
        section: "4.3",
        sectionTitle: "4.3 Level 1 Interactive Scale Lab",
        pill: "8. Level 1 Lab",
        kind: "interactive-lab",
        autoStop: true,
        confirmPrompt: "Done exploring Level 1 (Sections 4.1–4.3)? Move to Level 2 (Drawing Graphs & Misleading Infographics)!",
        labType: "concept-explorer",
        labTitle: "Data Handling · Pictograph & Bar Scale Lab (Units × Scale)",
        labParams: { defaultA: 6, defaultB: 10 },
        beats: [
          beat("Practise converting graph units into real counts! Keep the second slider as your Scale (try 5, 10, or 20) and slide the first bar height from 1 to 10."),
          beat("Check 6 × 10 = 60 and 8 × 5 = 40, then click Done to enter Level 2: Drawing Bar Graphs & Spotting Misleading Infographics!"),
        ],
        cues: [{ b: 0, at: 0.1, type: ["c4-l1-lab", "Interactive Lab: Bar Height × Scale = Exact Frequency!", 900], color: "pink" }],
      },
    ],

    "2": [
      // -------------------------------------------------------------------
      // 4.4 CHOOSING SMART SCALES (4-BEAT FLOW DIAGRAM)
      // -------------------------------------------------------------------
      {
        id: "l2-sec-4-4-smart-scales",
        section: "4.4",
        sectionTitle: "4.4 Choosing a Smart Scale",
        pill: "1. 4.4 Smart Scales",
        kind: "chalkboard",
        visual: {
          kind: "flow-diagram",
          title: "Section 4.4: Pick Scale So Tallest Bar Is 6–12 Grid Units!",
          items: ["Data 10–50 → 1u = 5", "Data 100–900 → 1u=100", "Data 4k–9k → 1u=1000"],
        },
        textbookBox: {
          ref: "NCERT Ch. 4 · Section 4.4 Drawing a Bar Graph (pp. 93–96)",
          concept: "Pick a friendly Scale (1, 2, 5, 10, 50, 100, or 1,000) so the largest value fits cleanly in roughly 6 to 12 grid squares — neither squashed too tiny nor shooting off the page!",
          example: "Town populations 4,000 to 9,000 → Scale: 1 unit = 1,000 people (4 to 9 units tall!).",
        },
        beats: [
          beat("Welcome to Level 2 — Sections 4.4 and 4.5! Before drawing a Bar Graph on squared paper, your single most important decision is choosing the right Scale."),
          beat("Rule 1 (Small counts 10 to 50): pick Scale 1 unit = 5! Then 40 sits cleanly at 8 units tall, and 25 sits at 5 units tall."),
          beat("Rule 2 (Medium counts 100 to 900): pick Scale 1 unit = 100! Then 600 stands 6 units tall and 900 stands 9 units tall."),
          beat("Rule 3 (Large counts 4,000 to 9,000, like city populations on page 96): pick Scale 1 unit = 1,000! Aiming for 6 to 12 squares tall ALWAYS gives a balanced, neat graph!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c4-44a-1", "Golden Target: Tallest bar = 6 to 12 grid squares high!", 1100], color: "yellow" },
          { b: 3, at: 0.2, type: ["c4-44a-2", "Use friendly scales: 1, 2, 5, 10, 50, 100, or 1,000 ✓", 1100], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 4.4 DRAWING A BAR GRAPH STEP-BY-STEP (WORKED FIGURE IT OUT)
      // -------------------------------------------------------------------
      {
        id: "l2-sec-4-4-drawing-steps",
        section: "4.4",
        sectionTitle: "4.4 Drawing a Bar Graph Step-by-Step",
        pill: "2. 4.4 Draw Bar Graph",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "NCERT Figure it Out: Plotting Absent Students (Scale: 1 unit = 5)",
          marks: [
            { shape: "line", x: 90, y: 30, x2: 90, y2: 168, beat: 0, color: "white" },
            { shape: "line", x: 90, y: 168, x2: 455, y2: 168, beat: 0, color: "white" },
            { shape: "label", x: 64, y: 172, text: "0", beat: 0, color: "white" },
            { shape: "label", x: 54, y: 126, text: "10", beat: 0, color: "cyan" },
            { shape: "label", x: 54, y: 84, text: "20", beat: 0, color: "cyan" },
            { shape: "label", x: 54, y: 42, text: "30", beat: 0, color: "cyan" },
            { shape: "rect", x: 118, y: 126, width: 52, height: 42, beat: 1, color: "cyan" },
            { shape: "label", x: 126, y: 188, text: "Mon", beat: 1, color: "cyan" },
            { shape: "rect", x: 202, y: 63, width: 52, height: 105, beat: 2, color: "yellow" },
            { shape: "label", x: 210, y: 188, text: "Tue", beat: 2, color: "yellow" },
            { shape: "rect", x: 286, y: 105, width: 52, height: 63, beat: 2, color: "pink" },
            { shape: "label", x: 292, y: 188, text: "Wed", beat: 2, color: "pink" },
            { shape: "rect", x: 370, y: 42, width: 52, height: 126, beat: 3, color: "green" },
            { shape: "label", x: 378, y: 188, text: "Thu", beat: 3, color: "green" },
            { shape: "label", x: 482, y: 64, text: "Heights (÷5):", beat: 1, color: "yellow" },
            { shape: "label", x: 482, y: 98, text: "Mon 10 → 2 units", beat: 1, color: "cyan" },
            { shape: "label", x: 482, y: 128, text: "Tue 25 → 5 units", beat: 2, color: "yellow" },
            { shape: "label", x: 482, y: 158, text: "Wed 15→3 · Thu 30→6", beat: 3, color: "green" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 4 · Drawing Bar Graphs (pp. 94–97)",
          concept: "Divide each data value by the Scale to find exact bar height in grid squares: Height = Value ÷ Scale. Draw axes starting at 0, keep bar widths & gaps equal, and add Title + Scale!",
          example: "Mon 10 (2u), Tue 25 (5u), Wed 15 (3u), Thu 30 (6u) at Scale 1 unit = 5.",
        },
        beats: [
          beat("Let us construct an NCERT Bar Graph step by step! Suppose absentees across four days are Monday 10, Tuesday 25, Wednesday 15, and Thursday 30. First draw perpendicular axes meeting at 0 and mark 0, 5, 10, 15, 20, 25, 30 along the Y-axis."),
          beat("Divide each value by our Scale (5) to get exact bar heights! Monday is 10 ÷ 5 = 2 units tall — draw our first equal-width cyan bar."),
          beat("Leave an equal gap, then draw Tuesday at 25 ÷ 5 = 5 units tall (yellow), leave the same gap, and draw Wednesday at 15 ÷ 5 = 3 units tall (pink)!"),
          beat("Finally draw Thursday at 30 ÷ 5 = 6 units tall (green). Add your Chart Title, Axis Labels, and Scale key — guaranteed full marks!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c4-44b-1", "Bar Height (units) = Data Value ÷ Scale", 1100], color: "yellow" },
          { b: 3, at: 0.2, type: ["c4-44b-2", "10→2u · 25→5u · 15→3u · 30→6u (Equal widths & gaps!) ✓", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 4.4 PLOTTING HALF-UNITS / IN-BETWEEN VALUES
      // -------------------------------------------------------------------
      {
        id: "l2-sec-4-4-half-units",
        section: "4.4",
        sectionTitle: "4.4 Plotting In-Between Values",
        pill: "3. 4.4 Half-Units",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "NCERT Figure it Out: Plotting 35 (at Scale 10) & 450 (at Scale 100)!",
          marks: [
            { shape: "label", x: 36, y: 40, text: "Scale: 1 unit = 10  →  Half a unit = 5!", beat: 0, color: "yellow" },
            { shape: "label", x: 36, y: 84, text: "Plot 35:  35 ÷ 10 = 3.5 units  (Halfway between 30 & 40!)", beat: 1, color: "green" },
            { shape: "label", x: 36, y: 132, text: "Scale: 1 unit = 100 →  Half a unit = 50!", beat: 2, color: "cyan" },
            { shape: "label", x: 36, y: 176, text: "Plot 450: 450 ÷ 100 = 4.5 units (Halfway between 400 & 500! ✓)", beat: 3, color: "pink" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 4 · Plotting Non-Multiple Values (pp. 96–98)",
          concept: "When a value falls neatly halfway between two scale marks, draw the top edge of the bar halfway across that grid square (e.g., 35 = 3.5 units at scale 10; 450 = 4.5 units at scale 100)!",
          example: "At Scale 1 unit = 100: 450 sits at 4.5 grid squares; 225 sits at 2¼ grid squares.",
        },
        beats: [
          beat("What if most of your data are multiples of 10 (like 20, 40, 60), but one category is 35? Do NOT throw away Scale 1 unit = 10!"),
          beat("Simply notice that half of 10 is 5 — so 35 divided by 10 equals 3.5 units! Draw that bar cleanly halfway between the 30 line and the 40 line!"),
          beat("The exact same idea works at Scale 1 unit = 100: half a grid square represents 50!"),
          beat("So 450 vehicles sit cleanly at 4.5 units — right in the middle between 400 and 500! Always write the exact number on top of half-unit bars so readers can read it instantly."),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c4-44c-1", "Scale 10 → 35 = 3.5 units (halfway between 30 & 40)", 1100], color: "green" },
          { b: 3, at: 0.2, type: ["c4-44c-2", "Scale 100 → 450 = 4.5 units (halfway between 400 & 500) ✓", 1200], color: "pink" },
        ],
      },

      // -------------------------------------------------------------------
      // 4.5 ARTISTIC AND AESTHETIC CONSIDERATIONS
      // -------------------------------------------------------------------
      {
        id: "l2-sec-4-5-artistic",
        section: "4.5",
        sectionTitle: "4.5 Artistic and Aesthetic Considerations",
        pill: "4. 4.5 Clean Infographics",
        kind: "chalkboard",
        visual: {
          kind: "concept-map",
          title: "Section 4.5: Great Infographics",
          items: ["Clear Title & Units", "Honest 0-Baseline", "Equal Bar Widths", "Uncluttered Design"],
        },
        textbookBox: {
          ref: "NCERT Ch. 4 · Section 4.5 Artistic & Aesthetic Considerations (pp. 98–103)",
          concept: "An Infographic blends data with visual art to tell a story fast — but great design NEVER sacrifices mathematical honesty for decoration!",
          example: "Clean horizontal bars for long names, clear font sizes, consistent colours, and honest proportions.",
        },
        beats: [
          beat("Section 4.5 teaches a real-world designer's skill: Artistic and Aesthetic Considerations in presenting data! Newspapers, sports broadcasts, and science posters use Infographics every day."),
          beat("Good infographics make information effortless to absorb: give a crystal-clear title with units, pick horizontal bars if labels are long, and avoid messy 3D clutter."),
          beat("Use colour thoughtfully — for example, highlight the highest bar or your focus category in green while keeping other bars calm and consistent."),
          beat("Most importantly, remember NCERT's golden design ethics rule: NEVER let fancy art distort the true proportions of the data!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c4-45a-1", "Infographic = Clear Story + Honest Mathematical Proportions", 1200], color: "cyan" },
          { b: 3, at: 0.2, type: ["c4-45a-2", "Clarity & honesty ALWAYS beat flashy 3D clutter ✓", 1100], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 4.5 SPOTTING MISLEADING VISUALS (2D STRETCH & BROKEN Y-AXIS!)
      // -------------------------------------------------------------------
      {
        id: "l2-sec-4-5-misleading",
        section: "4.5",
        sectionTitle: "4.5 Spotting Misleading Infographics",
        pill: "5. 4.5 Misleading Charts",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 4.5 (pp. 101–103): Why Stretched 2D Icons Trick Your Eyes!",
          marks: [
            { shape: "rect", x: 75, y: 110, width: 54, height: 54, beat: 0, color: "green" },
            { shape: "label", x: 64, y: 186, text: "Shop A = 10", beat: 0, color: "green" },
            { shape: "rect", x: 225, y: 56, width: 54, height: 108, beat: 1, color: "cyan" },
            { shape: "label", x: 186, y: 186, text: "Fair 20 (Same width!)", beat: 1, color: "cyan" },
            { shape: "rect", x: 430, y: 56, width: 108, height: 108, beat: 2, color: "pink" },
            { shape: "label", x: 392, y: 186, text: "Misleading! Looks 4× bigger!", beat: 2, color: "pink" },
            { shape: "label", x: 565, y: 84, text: "2× height", beat: 2, color: "yellow" },
            { shape: "label", x: 565, y: 114, text: "× 2× width", beat: 2, color: "yellow" },
            { shape: "label", x: 565, y: 146, text: "= 4× Area!", beat: 2, color: "pink" },
            { shape: "label", x: 155, y: 32, text: "Honest Graphs: Keep widths EQUAL & start Y-axis at 0!", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 4 · Misleading Pictures & Axes (pp. 101–104)",
          concept: "Two famous visual tricks mislead readers: (1) Scaling an icon in BOTH width & height turns a 2× value into 4× visual area! (2) Starting the Y-axis above 0 exaggerates small differences!",
          example: "Shop A = 10, Shop B = 20 → Fair bar doubles ONLY height; stretched 2D square looks 4× larger!",
        },
        beats: [
          beat("Look at NCERT's eye-opening example from pages 101–103! Suppose Shop A sells 10 bottles (green square) and Shop B sells 20 bottles — exactly double."),
          beat("A FAIR bar graph (cyan) doubles ONLY the height while keeping the exact same width — so your eyes accurately see 2×!"),
          beat("Look at the pink icon on the right: if an advertiser stretches BOTH height AND width by 2, its visual area jumps to 2 × 2 = 4 times larger — tricking people into thinking Shop B is 4 times bigger!"),
          beat("Also check the bottom of every Y-axis in news charts: starting an axis at 50 instead of 0 makes 60 look wildly taller than 55! Always check the 0-baseline and equal widths!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["c4-45b-1", "Trap: 2× height AND 2× width = 4× visual area!", 1100], color: "pink" },
          { b: 3, at: 0.2, type: ["c4-45b-2", "Honest Chart = Equal widths + Axis starting at 0 ✓", 1100], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 4.5 COMMON EXAM TRAPS
      // -------------------------------------------------------------------
      {
        id: "l2-sec-4-5-traps",
        section: "4.5",
        sectionTitle: "4.5 Common Exam Traps",
        pill: "6. 4.5 Exam Traps",
        kind: "chalkboard",
        visual: {
          kind: "compare-table",
          title: "Chapter 4 Exam Traps vs Right Rule",
          pairs: [
            ["Forgetting to write Scale / Key", "ALWAYS state Scale (1 unit = 5)!"],
            ["Reporting raw grid units as count", "Multiply grid units × Scale first!"],
            ["Drawing unequal bar widths / no 0", "Equal widths + gaps + start at 0!"],
          ],
        },
        textbookBox: {
          ref: "Exam Trap Check · Ch. 4 (Sections 4.1–4.5)",
          concept: "Before submitting any Data Handling question, check: Title, Axis Labels, Scale/Key, 0-baseline, and Units × Scale multiplication!",
        },
        beats: [
          beat("Before starting your Chapter 4 Test, check these three exam traps! First, NEVER hand in a pictograph or bar graph without writing the Key or Scale clearly at the top."),
          beat("Second, when reading a graph, always multiply bar units by the Scale — never report raw grid squares!"),
          beat("Third, keep every bar identical in width with equal gaps and start the numerical axis cleanly at 0!"),
        ],
        cues: [
          { b: 0, at: 0.2, type: ["c4-trap-1", "Must-Have Checklist: Title + Labels + Scale + Start at 0", 1200], color: "yellow" },
          { b: 1, at: 0.2, type: ["c4-trap-2", "Value = Grid Units × Scale  |  Height = Value ÷ Scale ✓", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // LEVEL 2 INTERACTIVE LAB
      // -------------------------------------------------------------------
      {
        id: "l2-lab-data",
        section: "4.5",
        sectionTitle: "4.5 Level 2 Interactive Scale Lab",
        pill: "7. Level 2 Lab",
        kind: "interactive-lab",
        autoStop: true,
        confirmPrompt: "Done with Chapter 4 (Sections 4.1–4.5)? Ready for Practice & Chapter Test!",
        labType: "concept-explorer",
        labTitle: "Level 2 · Bar Height & Scale Verification Lab",
        labParams: { defaultA: 8, defaultB: 10 },
        beats: [
          beat("Test your scale instincts in this Level 2 Lab! Try 8 units × 10 = 80, 9 units × 5 = 45, and 6 units × 10 = 60 to verify bar-height conversions instantly!"),
          beat("Click Done whenever you are ready to tackle the full Chapter 4 Practice, Printable Worksheet, and Chapter Test!"),
        ],
        cues: [{ b: 0, at: 0.1, type: ["c4-l2-lab", "Level 2 Lab: Master Bar Height ↔ Scale Conversions!", 900], color: "cyan" }],
      },
    ],
  },
};