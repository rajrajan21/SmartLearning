import { beat } from "./c6-part1-ch1-ch2.mjs";

export const SCI_CH5 = {
  id: "cbse-6-science-measurement-of-length-and-motion",
  chapter: "measurement-of-length-and-motion",
  title: "Measurement of Length and Motion",
  textbookRef: "NCERT Class 6 Curiosity · Ch. 5 Measurement of Length and Motion",
  levels: {
    "1": [
      {
        id: "sci-c6-ch5-l1-s1",
        section: "5.1",
        sectionTitle: "How Do We Measure? Non-Standard Body Units",
        pill: "1. Non-Standard Body Units",
        kind: "chalkboard",
        visual: {
          kind: "concept-map",
          center: "Body-Part Units",
          items: [
            { label: "Char Angula", detail: "4 finger widths; Indian unit", color: "yellow", beat: 0 },
            { label: "Balisht & Stride", detail: "Handspan, arm length, feet", color: "cyan", beat: 0 },
            { label: "Table 5.1 Clash", detail: "Friends got 13 to 14 spans", color: "pink", beat: 1 },
            { label: "Ancient India", detail: "Angula, dhanusa, Harappa", color: "green", beat: 2 }
          ]
        },
        textbookBox: {
          ref: "Section 5.1 · Table 5.1 & Indian Heritage",
          text: "Every measurement has two parts: a number and a unit. Body-part units like handspan (balisht), arm length, stride, and angula vary from person to person, creating the need for standard units."
        },
        beats: [
          beat(
            "Eleven-year-old Deepa from Haryana visits a cloth shop (metal rod) and a tailor (flexible tape) for her new uniform; her mother asks to lengthen it by 'char angula' (four fingers' width). Around us, grandmothers measure cloth by arm length, and farmers count strides or feet!",
            "Our chapter starts with eleven-year-old Deepa from Haryana getting a new school uniform. The shopkeeper uses a metal rod, the tailor uses a flexible tape, and Deepa's mother asks for char angula—four fingers' width—extra length. Around us, people also use arm length, strides, or feet to measure."
          ),
          beat(
            "In Table 5.1, five friends measure the SAME classroom table using their handspan (balisht): Padma gets 13, Tasneem gets slightly less than 13, Anish gets slightly more than 13, Deepa gets 13–14, and Hardeep gets 14! Every measurement has a number (13) and a unit (handspan), yet differing hand sizes give conflicting answers.",
            "In section five point one, Deepa and her four friends measure their classroom table using a handspan, or balisht, and fill Table five point one. Notice that every measurement has two parts: a number and a unit, such as thirteen handspans. Yet all five friends get slightly different numbers because everyone's handspan is a different size!"
          ),
          beat(
            "Hence we need a standard unit that never changes from person to person! India has a rich measurement heritage: ancient texts mention angula (finger width, still used by carpenters and tailors), dhanusa, and yojana, and ruled scales have been excavated at Harappan Civilisation sites.",
            "That is why the world needed standard units that stay identical for everyone. At the same time, remember India's rich measurement history: ancient literature names units like angula, dhanusa, and yojana, carpenters and tailors still use angula, and archaeologists have excavated ruled scales at Harappan Civilisation sites."
          )
        ],
        cues: [
          { b: 0, text: "Deepa's story: char angula, arm length, strides & feet" },
          { b: 1, text: "Table 5.1: 5 friends get different handspans -> need standard unit" },
          { b: 2, text: "Number + unit; ancient angula, dhanusa, yojana & Harappan scales" }
        ]
      },
      {
        id: "sci-c6-ch5-l1-s2",
        section: "5.2",
        sectionTitle: "Standard Units of Length (SI System)",
        pill: "2. Standard SI Units & Scale",
        kind: "chalkboard",
        visual: {
          kind: "compare-table",
          title: "SI Length Units & Best Use",
          leftHeader: "Unit & Conversion",
          rightHeader: "Best Object to Measure",
          pairs: [
            { left: "1 km = 1000 m (kilometre)", right: "Distance between two cities", beat: 1 },
            { left: "1 m = 100 cm (SI base unit)", right: "Room height, cloth, wall", beat: 1 },
            { left: "1 cm = 10 mm (1 in = 2.54 cm)", right: "Pencil (cm), coin thick (mm)", beat: 2 }
          ]
        },
        textbookBox: {
          ref: "Section 5.2 · Fig. 5.3 (15-cm Scale)",
          text: "The International System of Units (SI) defines the metre (m) as the standard unit of length. 1 m = 100 cm, 1 cm = 10 mm, and 1 km = 1000 m. Pick km, m, cm, or mm according to convenience."
        },
        beats: [
          beat(
            "To prevent trade and science confusion across countries, nations agreed on the International System of Units—known as SI units. The SI unit of length is the metre, written with symbol m.",
            "Section five point two introduces standard units. To prevent confusion in trade, travel, and science, countries worldwide adopted the International System of Units, or SI units. The SI unit of length is the metre, symbol m."
          ),
          beat(
            "One metre is divided into 100 equal centimetres (1 m = 100 cm). For huge distances—like a railway track between two cities—metres give unwieldy numbers, so we use kilometres (1 km = 1000 m).",
            "One metre is split into one hundred equal centimetres. For huge distances—like the railway track between two cities—counting in metres would give gigantic numbers, so we use a larger unit: the kilometre, where one kilometre equals one thousand metres."
          ),
          beat(
            "Look closely at your 15-cm geometry scale (Fig. 5.3): each 1 cm gap has 10 tiny divisions called millimetres (1 cm = 10 mm)—ideal for measuring a coin's or book page's thickness! Some scales also mark inches on the opposite edge (1 inch = 2.54 cm).",
            "Now inspect your fifteen-centimetre geometry scale in Figure five point three. Each one-centimetre section is split into ten tiny millimetres—perfect for measuring the thickness of a coin or a page! Some rulers also show inches on the other side, where one inch equals two point five four centimetres."
          ),
          beat(
            "Sanity check: Match size to unit! Thickness of a page -> mm; length of a pen -> cm; height of a room -> m; distance between Delhi and Jaipur -> km.",
            "Quick sanity check: always pick a convenient unit. A book page's thickness fits millimetres, a pen fits centimetres, a classroom wall fits metres, and the distance between two cities fits kilometres."
          )
        ],
        cues: [
          { b: 0, text: "SI unit of length = metre (m)" },
          { b: 1, text: "1 m = 100 cm; 1 km = 1000 m for city distances" },
          { b: 2, text: "1 cm = 10 mm (tiny objects); 1 inch = 2.54 cm" },
          { b: 3, text: "Pick convenient unit: mm, cm, m, or km" }
        ]
      },
      {
        id: "sci-c6-ch5-l1-s3",
        section: "5.2",
        sectionTitle: "Rules for Writing SI Units Correctly",
        pill: "3. Rules for Writing SI Units",
        kind: "chalkboard",
        visual: {
          kind: "compare-table",
          title: "Correct Way to Write SI Units",
          leftHeader: "Correct (Follows SI Rules)",
          rightHeader: "Wrong (Common Exam Trap)",
          pairs: [
            { left: "metre, km, m, cm (lowercase)", right: "Metre, KM, Cm (capitalised)", beat: 0 },
            { left: "5 cm, 12 m (no 's' plural)", right: "5 cms, 12 ms (never add 's')", beat: 1 },
            { left: "Space, no dot: 15 cm", right: "15cm or 15 cm. (missing/dot)", beat: 2 }
          ]
        },
        textbookBox: {
          ref: "Section 5.2 · SI Unit Notation Box",
          text: "Unit names (metre, kilometre) and symbols (km, m, cm, mm) begin with lowercase letters, never take a plural 's', never take a full stop (unless ending a sentence), and leave a space after the number."
        },
        beats: [
          beat(
            "NCERT gives strict SI writing rules that teachers check in every exam! Rule 1: Unit names (kilometre, metre, centimetre, millimetre) and symbols (km, m, cm, mm) ALWAYS start in lowercase—never write 'KM' or 'Cm'.",
            "Before moving on, master the textbook's SI writing rules, because careless formatting costs marks! Rule one: both full unit names and symbols—km, m, cm, mm—must be written in lowercase letters, never capitalised mid-sentence."
          ),
          beat(
            "Rule 2: Symbols are NEVER followed by 's' for plural. Whether the length is 1 cm or 50 cm, write '50 cm'—NEVER '50 cms' or '12 ms'!",
            "Rule two: never add an s for plural to a symbol. Even if a pencil is fifteen centimetres long, write one five space c m, never c m s."
          ),
          beat(
            "Rule 3: Do NOT put a full stop after a symbol (write '5 m', not '5 m.', unless it ends a sentence), and ALWAYS leave one space between the number and the unit ('15 cm', not '15cm').",
            "Rule three: do not put a full stop after a symbol unless it sits at the end of a sentence, and always leave a clear space between the number and the unit—write fifteen space c m, not fifteen c m joined together."
          )
        ],
        cues: [
          { b: 0, text: "Unit names & symbols (km, m, cm, mm) stay lowercase" },
          { b: 1, text: "Never add plural 's' to symbols (50 cm, not 50 cms)" },
          { b: 2, text: "Leave a space (15 cm) & no full stop after symbol" }
        ]
      },
      {
        id: "sci-c6-ch5-l1-s4",
        section: "5.3",
        sectionTitle: "Correct Way of Measuring Length",
        pill: "4. Correct Scale & Eye Position",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Correct Scale Placement & Eye Position",
          marks: [
            { shape: "label", x: 360, y: 16, text: "Section 5.3: Measuring Accurately with a Scale", color: "yellow", beat: 0 },
            { shape: "rect", x: 110, y: 74, w: 280, h: 20, color: "cyan", beat: 0 },
            { shape: "polygon", points: [[390, 74], [420, 84], [390, 94]], color: "yellow", beat: 0 },
            { shape: "rect", x: 110, y: 98, w: 340, h: 24, color: "white", beat: 1 },
            { shape: "line", x1: 110, y1: 98, x2: 110, y2: 110, color: "pink", beat: 1 },
            { shape: "line", x1: 210, y1: 98, x2: 210, y2: 110, color: "white", beat: 1 },
            { shape: "line", x1: 310, y1: 98, x2: 310, y2: 110, color: "white", beat: 1 },
            { shape: "line", x1: 420, y1: 98, x2: 420, y2: 110, color: "green", beat: 1 },
            { shape: "label", x: 270, y: 140, text: "1. Place scale flush & parallel along pencil", color: "green", beat: 1 },
            { shape: "circle", cx: 420, cy: 48, r: 8, color: "green", beat: 2 },
            { shape: "line", x1: 420, y1: 56, x2: 420, y2: 98, color: "green", beat: 2 },
            { shape: "label", x: 420, y: 34, text: "Correct Eye", color: "green", beat: 2 },
            { shape: "circle", cx: 355, cy: 48, r: 7, color: "pink", beat: 2 },
            { shape: "line", x1: 355, y1: 55, x2: 420, y2: 98, color: "pink", beat: 2 },
            { shape: "circle", cx: 485, cy: 48, r: 7, color: "pink", beat: 2 },
            { shape: "line", x1: 485, y1: 55, x2: 420, y2: 98, color: "pink", beat: 2 },
            { shape: "label", x: 590, y: 52, text: "Slanted = Wrong!", color: "pink", beat: 2 },
            { shape: "rect", x: 35, y: 166, w: 650, h: 32, color: "cyan", beat: 3 },
            { shape: "label", x: 360, y: 186, text: "Flexible tape for chest/tree girth | Raised-mark scales for visually challenged", color: "white", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "Section 5.3 · Fig. 5.5 & Fig. 5.6",
          text: "Choose an appropriate tool (rigid scale or flexible tape), keep the scale in contact along the object's length, and position your eye directly vertically above the mark being read. Visually challenged students use scales with raised markings."
        },
        beats: [
          beat(
            "In section 5.3, first choose the right tool: a 15-cm scale for a pencil or comb, a metre scale for room height, and a flexible tailor's tape for curved girths like your chest or a banyan tree trunk!",
            "Section five point three teaches how to measure accurately without careless errors. First, pick the right tool: a fifteen-centimetre scale for a pencil, a metre scale for a room, and a flexible tailor's tape for round things like your chest or the girth of a tree."
          ),
          beat(
            "Accuracy Rule 1: Lay the scale flat IN CONTACT with the object and strictly parallel to its length (Fig. 5.5)—never tilted diagonally, and align one end cleanly with the zero mark.",
            "Accuracy rule one: place the scale in contact with the object and parallel to its edge, never at a slant, with one end aligned squarely at the zero mark."
          ),
          beat(
            "Accuracy Rule 2: Look with your eye DIRECTLY VERTICALLY ABOVE the mark you are reading (Fig. 5.6)! Looking from the left or right tilts your line of sight and gives a false reading (parallax error).",
            "Accuracy rule two: keep your eye directly vertically above the marking you are reading, as in Figure five point six. Peeking from the left or right bends your view and gives an inaccurate reading."
          ),
          beat(
            "Inclusive science check: How do visually challenged students measure lengths accurately? They use special scales with raised markings that can be felt by touch!",
            "And here is an important question from the textbook: how do visually challenged students measure lengths? They use scales designed with raised markings that they can read accurately by touch."
          )
        ],
        cues: [
          { b: 0, text: "Pick right tool: rigid scale vs flexible tailor's tape" },
          { b: 1, text: "Place scale flush & parallel along object's length" },
          { b: 2, text: "Keep eye vertically above mark to avoid reading error" },
          { b: 3, text: "Raised-marking scales help visually challenged students" }
        ]
      },
      {
        id: "sci-c6-ch5-l1-s5",
        section: "5.3",
        sectionTitle: "Measuring with a Broken-Zero Scale",
        pill: "5. Measuring with Broken Scale",
        kind: "chalkboard",
        visual: {
          kind: "flow-diagram",
          title: "Broken Scale Method (Fig. 5.7 & Activity 5.1)",
          items: [
            { label: "1. Pick Full Mark", detail: "Align object start at clear mark (e.g. 1.0 cm)", beat: 1 },
            { label: "2. Read Other End", detail: "Read vertically above end (e.g. 10.4 cm)", beat: 2 },
            { label: "3. Subtract Start", detail: "True length = 10.4 - 1.0 = 9.4 cm!", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "Section 5.3 · Fig. 5.7 & Activity 5.1 (Table 5.2)",
          text: "If the zero mark or end of a scale is broken, align the object with any full mark (e.g., 1.0 cm) and subtract that starting reading from the reading at the other end to find true length."
        },
        beats: [
          beat(
            "What if the zero edge of your plastic scale is chipped or worn off? Don't throw the scale away! You can still measure exact lengths in Activity 5.1 using three quick steps (Fig. 5.7).",
            "Suppose the zero end of your geometry scale is chipped or worn out—can you still measure accurately? Yes! Figure five point seven shows how to measure cleanly in three steps."
          ),
          beat(
            "Step 1: Place one end of the object—say a pencil—strictly against any clear, undamaged full mark on the scale, such as 1.0 cm (or 2.0 cm).",
            "Step one: align one end of the object cleanly against any undamaged full mark, such as the one point zero centimetre mark."
          ),
          beat(
            "Step 2: Keeping your eye directly above the other end, note the final reading—for example, 10.4 cm.",
            "Step two: place your eye vertically above the other end of the pencil and read the mark—say, ten point four centimetres."
          ),
          beat(
            "Step 3: Subtract the starting mark from the final reading! Here, 10.4 cm − 1.0 cm = 9.4 cm. Exam trap: Never forget to subtract—writing 10.4 cm directly is the #1 broken-scale mistake!",
            "Step three: subtract the starting reading from the final reading! Ten point four minus one point zero equals nine point four centimetres. Never forget to subtract—reading ten point four directly is the number-one mistake in exams!"
          )
        ],
        cues: [
          { b: 0, text: "Chipped zero end still measures accurately if shifted" },
          { b: 1, text: "Step 1: Start object at clear full mark (e.g. 1.0 cm)" },
          { b: 2, text: "Step 2: Read opposite end vertically (e.g. 10.4 cm)" },
          { b: 3, text: "Step 3: Subtract start from end (10.4 - 1.0 = 9.4 cm)" }
        ]
      },
      {
        id: "sci-c6-ch5-l1-s6",
        section: "5.4",
        sectionTitle: "Measuring the Length of a Curved Line",
        pill: "6. Measuring a Curved Line",
        kind: "chalkboard",
        visual: {
          kind: "flow-diagram",
          title: "Thread Method for Curved Lines (Fig. 5.9)",
          items: [
            { label: "1. Knot & Trace", detail: "Hold thread at start; trace curve bit by bit", beat: 1 },
            { label: "2. Mark End Point", detail: "Mark exact finish point on the thread", beat: 2 },
            { label: "3. Measure Flat", detail: "Stretch thread along metre scale & read", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "Section 5.4 · Fig. 5.8 & Fig. 5.9",
          text: "A rigid metre scale cannot bend along curves. Measure curved lines (or festoon arches) using a flexible measuring tape, or trace along the curve with a thread and measure the stretched thread on a scale."
        },
        beats: [
          beat(
            "When Anish and friends decorate their school gate with a curved garland arch (toran, Fig. 5.8), why can't they measure it directly with a straight wooden metre scale? Because a rigid straight scale cannot bend along curves! So we use a flexible measuring tape or a thread (Fig. 5.9).",
            "In section five point four, Anish and his friends want to measure a curved flower garland arch for a school celebration. Why won't a straight wooden metre scale work directly? Because it is rigid and cannot follow a curve! Instead, we use a flexible tape or a piece of thread."
          ),
          beat(
            "Step 1: Tie a small knot (or mark) near one end of a non-stretchy thread, place it at start point A of the curved line, and press small sections of thread carefully along the curve bit by bit with your fingers.",
            "Here is the thread method from Figure five point nine. Step one: mark a starting point near one end of a thread, hold it at the start of the curved line, and gently lay small segments of thread along the curve bit by bit."
          ),
          beat(
            "Step 2: Hold the thread firmly as you reach the other end B of the curve and mark that exact finish spot on the thread with ink or your thumb.",
            "Step two: keep the thread from slipping until you reach the exact end of the curve, and mark that finish spot on the thread."
          ),
          beat(
            "Step 3: Lift the thread, stretch it straight (without over-pulling!) along a metre scale or 15-cm ruler, and read the distance between the two marks—that gives the exact length of the curved line!",
            "Step three: lift the thread, stretch it gently into a straight line alongside a metre scale, and measure the distance between your start and end marks. That gives the true length of the curved line!"
          )
        ],
        cues: [
          { b: 0, text: "Rigid scale fails on curves -> use flexible tape or thread" },
          { b: 1, text: "Step 1: Place start mark at A; trace curve bit by bit" },
          { b: 2, text: "Step 2: Mark exact end point B on the thread" },
          { b: 3, text: "Step 3: Straighten thread along metre scale & read length" }
        ]
      }
    ],
    "2": [
      {
        id: "sci-c6-ch5-l2-s1",
        section: "5.5",
        sectionTitle: "Describing Position & Reference Point",
        pill: "1. Reference Point & Position",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 5.5: Reference Point & Kilometre Stones",
          marks: [
            { shape: "label", x: 360, y: 18, text: "Section 5.5: Describing Position with a Reference Point", color: "yellow", beat: 0 },
            { shape: "line", x1: 55, y1: 118, x2: 655, y2: 118, color: "white", beat: 0 },
            { shape: "rect", x: 560, y: 72, w: 115, h: 42, color: "green", beat: 0 },
            { shape: "label", x: 617, y: 97, text: "DELHI (Ref)", color: "yellow", beat: 0 },
            { shape: "rect", x: 110, y: 76, w: 105, h: 38, color: "cyan", beat: 1 },
            { shape: "label", x: 162, y: 99, text: "Delhi 70 km", color: "white", beat: 1 },
            { shape: "label", x: 162, y: 58, text: "Earlier spot", color: "cyan", beat: 1 },
            { shape: "rect", x: 315, y: 76, w: 105, h: 38, color: "pink", beat: 2 },
            { shape: "label", x: 367, y: 99, text: "Delhi 60 km", color: "white", beat: 2 },
            { shape: "label", x: 367, y: 58, text: "Later spot", color: "pink", beat: 2 },
            { shape: "line", x1: 230, y1: 95, x2: 300, y2: 95, color: "yellow", beat: 2 },
            { shape: "polygon", points: [[308, 95], [295, 88], [295, 102]], color: "yellow", beat: 2 },
            { shape: "rect", x: 35, y: 152, w: 650, h: 44, color: "yellow", beat: 3 },
            { shape: "label", x: 360, y: 170, text: "Decreasing km = getting closer to Reference Point (Delhi)", color: "white", beat: 3 },
            { shape: "label", x: 360, y: 188, text: "Kabaddi court lines too need a fixed Reference Point on the ground!", color: "green", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "Section 5.5 · Fig. 5.10, 5.11, 5.12 & 5.13",
          text: "Distance or position is always stated with respect to a fixed object or point, called the reference point—such as the starting point of a Kabaddi court or 'Delhi' on highway kilometre stones."
        },
        beats: [
          beat(
            "When Deepa and her friends draw a Kabaddi court (Fig. 5.10–5.11), they first pick one fixed spot on the ground to measure every boundary line from. A fixed object or point from which distance/position is measured is called a reference point.",
            "In section five point five, Deepa and her friends want to draw a Kabaddi court on the playground. Before pulling out the measuring tape, they choose one fixed starting corner to measure from—that fixed point is called a reference point."
          ),
          beat(
            "On a bus trip to visit her grandparents in Delhi (Fig. 5.12), Padma spots a roadside milestone reading 'Delhi 70 km'. Here, Delhi is the reference point, and Padma's position is 70 km from Delhi.",
            "Later, Padma takes a bus to visit her grandparents in Delhi. Looking out the window at Figure five point twelve, she sees a milestone reading Delhi seventy kilometres. That means Delhi is the reference point, and Padma's position right now is seventy kilometres from Delhi."
          ),
          beat(
            "Soon the next highway stone reads 'Delhi 60 km' (Fig. 5.13). Because the distance from Delhi shrank from 70 km to 60 km, Padma knows she is getting closer—and her position with respect to Delhi is changing with time!",
            "Soon the next stone reads Delhi sixty kilometres! Because the distance dropped from seventy to sixty kilometres, Padma knows she is getting closer to Delhi—and her position with respect to the reference point is changing with time."
          ),
          beat(
            "Sanity check: Saying 'My school is 2 km' is incomplete! Always specify the reference point: 'My school is 2 km from the railway station.' Without a reference point, position has no clear meaning.",
            "Here is a quick sanity check: if someone says, my school is two kilometres, that is incomplete! You must always include the reference point, such as two kilometres from my house or from the bus stand."
          )
        ],
        cues: [
          { b: 0, text: "Reference point = fixed point for measuring position" },
          { b: 1, text: "Stone 'Delhi 70 km' -> Delhi is reference point" },
          { b: 2, text: "70 km -> 60 km shows Padma's position changing with time" },
          { b: 3, text: "Position statement always needs a reference point" }
        ]
      },
      {
        id: "sci-c6-ch5-l2-s2",
        section: "5.6",
        sectionTitle: "Moving Things: Rest vs Motion",
        pill: "2. Rest vs Motion (Relative!)",
        kind: "chalkboard",
        visual: {
          kind: "compare-table",
          title: "Activity 5.2: Rest vs Motion",
          leftHeader: "At Rest (Same Position)",
          rightHeader: "In Motion (Position Changes)",
          pairs: [
            { left: "Tree, house vs ground", right: "Moving bus, cow vs road", beat: 0 },
            { left: "Seated friend vs bus floor", right: "Same friend vs outside tree", beat: 1 },
            { left: "Position fixed with time", right: "Position changes with time", beat: 2 }
          ]
        },
        textbookBox: {
          ref: "Section 5.6 · Activity 5.2 (Table 5.3) & Think it over!",
          text: "An object is in motion if its position changes with respect to a reference point with time, and at rest if its position does not change. Rest and motion depend on the chosen reference point!"
        },
        beats: [
          beat(
            "In Activity 5.2 (Table 5.3), you observe 5 objects in motion (a walking cow, flying crow, moving bus) and 5 at rest (a tree, house, parked bicycle). How did you decide? An object is in motion if its position changes with respect to a reference point with time; otherwise it is at rest.",
            "Section five point six, Activity five point two asks you to list five moving objects and five objects at rest in Table five point three, along with your reason. The scientific definition is clear: an object is in motion if its position changes with time relative to a reference point; if it stays fixed, it is at rest."
          ),
          beat(
            "Now solve NCERT's 'Think it over!' puzzle: Padma sits inside a moving bus. Relative to the bus floor, her fellow seated passengers stay at the same spot—so they are at REST! Yet relative to a building or tree outside, those same passengers are in MOTION!",
            "Now tackle the textbook's Think it over puzzle! Inside the moving bus, Padma looks at a passenger seated across from her. Relative to the bus itself, that passenger is not changing position—so they are at rest! Yet relative to a building outside on the road, the bus and everyone inside it are in motion!"
          ),
          beat(
            "Deep check: On a windowless ship gliding at constant speed in a straight line over a calm sea, can you tell if you're moving? No—because without an outside reference point, everything inside stays at rest relative to the ship!",
            "Even deeper: imagine riding inside a windowless ship moving smoothly in a straight line on a calm sea. Without an outside reference point to compare against, you cannot tell if the ship is moving or still—proving rest and motion always depend on your reference point!"
          )
        ],
        cues: [
          { b: 0, text: "Activity 5.2: motion = position changes with time vs ref point" },
          { b: 1, text: "Bus passenger: at rest vs bus, in motion vs outside building" },
          { b: 2, text: "Windowless smooth ship shows rest & motion are relative" }
        ]
      },
      {
        id: "sci-c6-ch5-l2-s3",
        section: "5.7",
        sectionTitle: "Types of Motion: Linear Motion",
        pill: "3. Linear Motion",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Activity 5.3: Linear Motion (Straight-Line Path)",
          marks: [
            { shape: "label", x: 360, y: 18, text: "Section 5.7: Linear Motion (Straight-Line Path)", color: "yellow", beat: 0 },
            { shape: "rect", x: 45, y: 40, w: 195, h: 118, color: "cyan", beat: 0 },
            { shape: "rect", x: 128, y: 54, w: 28, h: 14, color: "pink", beat: 0 },
            { shape: "line", x1: 142, y1: 72, x2: 142, y2: 126, color: "yellow", beat: 0 },
            { shape: "polygon", points: [[142, 134], [136, 122], [148, 122]], color: "yellow", beat: 0 },
            { shape: "label", x: 142, y: 148, text: "Dropped eraser/orange", color: "white", beat: 0 },
            { shape: "rect", x: 262, y: 40, w: 195, h: 118, color: "green", beat: 1 },
            { shape: "circle", cx: 315, cy: 82, r: 8, color: "white", beat: 1 },
            { shape: "circle", cx: 358, cy: 82, r: 8, color: "white", beat: 1 },
            { shape: "line", x1: 285, y1: 104, x2: 426, y2: 104, color: "yellow", beat: 1 },
            { shape: "polygon", points: [[436, 104], [423, 97], [423, 111]], color: "yellow", beat: 1 },
            { shape: "label", x: 360, y: 148, text: "Republic Day march-past", color: "white", beat: 1 },
            { shape: "rect", x: 480, y: 40, w: 195, h: 118, color: "pink", beat: 2 },
            { shape: "rect", x: 505, y: 80, w: 42, h: 32, color: "cyan", beat: 2 },
            { shape: "line", x1: 554, y1: 96, x2: 635, y2: 96, color: "yellow", beat: 2 },
            { shape: "polygon", points: [[645, 96], [632, 89], [632, 103]], color: "yellow", beat: 2 },
            { shape: "label", x: 577, y: 148, text: "Pushed box / park slide", color: "white", beat: 2 },
            { shape: "rect", x: 40, y: 170, w: 640, h: 28, color: "yellow", beat: 2 },
            { shape: "label", x: 360, y: 188, text: "Linear motion: an object moves along a straight line (Fig. 5.14)", color: "white", beat: 2 }
          ]
        },
        textbookBox: {
          ref: "Section 5.7 · Activity 5.3 & Fig. 5.14",
          text: "When an object moves along a straight line, its motion is called linear motion—such as a dropped eraser, a falling orange, march-past on Republic Day, or a pushed heavy box."
        },
        beats: [
          beat(
            "In section 5.7 (Activity 5.3), drop an eraser from shoulder height—or watch a ripe orange drop straight down from a tree. It travels straight down along a straight line!",
            "Section five point seven explores different types of motion. In Activity five point three, drop an eraser from a height, or think of an orange falling from a tree—both travel straight down along a straight line."
          ),
          beat(
            "Next recall the march-past of students during the Republic Day parade (Fig. 5.14a): crisp rows marching forward along a straight-line path.",
            "Now picture students marching during the Republic Day parade, as in Figure five point fourteen: row after row moves forward along a clean straight-line path."
          ),
          beat(
            "Push a heavy box across a flat floor, or ride straight down a park slide—these also trace a straight line! Whenever an object moves along a straight line, its motion is called linear motion.",
            "Pushing a heavy box across a floor or sliding straight down a park slide follows a straight path too. Whenever an object moves along a straight line, we call its motion linear motion."
          )
        ],
        cues: [
          { b: 0, text: "Activity 5.3: dropped eraser & falling orange go straight" },
          { b: 1, text: "Republic Day parade march-past follows straight line" },
          { b: 2, text: "Linear motion = motion along a straight-line path" }
        ]
      },
      {
        id: "sci-c6-ch5-l2-s4",
        section: "5.7",
        sectionTitle: "Circular and Oscillatory Motion",
        pill: "4. Circular & Oscillatory Motion",
        kind: "chalkboard",
        visual: {
          kind: "compare-table",
          title: "Circular vs Oscillatory Motion",
          leftHeader: "Circular (Round Path)",
          rightHeader: "Oscillatory (To and Fro)",
          pairs: [
            { left: "Whirling eraser on thread", right: "Hanging eraser pendulum", beat: 0 },
            { left: "Merry-go-round, Ferris wheel", right: "Park swing & temple bell", beat: 1 },
            { left: "Fixed distance from centre", right: "Clamped 50-cm metal strip", beat: 2 }
          ]
        },
        textbookBox: {
          ref: "Section 5.7 · Activities 5.4, 5.5, 5.6 & Figs. 5.15–5.17",
          text: "Moving along a circular path is circular motion (merry-go-round, whirling eraser). Moving to and fro about a fixed position is oscillatory motion (swing, pendulum, vibrating metal strip)."
        },
        beats: [
          beat(
            "Do things always move straight? No! In Activity 5.4 (Fig. 5.15), tie an eraser (or potato) to a thread and whirl it in a loop—it follows a circular path just like a merry-go-round. Motion along a circular path is called circular motion.",
            "Not everything moves in a straight line! In Activity five point four, tie an eraser or a small potato to a thread and whirl it around your hand. Just like a merry-go-round, it traces a circle—so motion along a circular path is called circular motion."
          ),
          beat(
            "Now hold the same thread steady (Activity 5.5, Fig. 5.16), pull the hanging eraser gently to one side, and release: it swings to and fro, just like a park swing or a temple bell! Moving to and fro about a fixed position is oscillatory motion.",
            "Now keep that same thread hanging steady in Activity five point five! Pull the eraser slightly to one side and let go: it swings back and forth, just like a playground swing or a temple bell. When an object moves to and fro about a fixed position, its motion is called oscillatory motion."
          ),
          beat(
            "Fast oscillation check (Activity 5.6, Fig. 5.17): clamp one end of a 50-cm thin metal strip under bricks on a table, press the free end down slightly, and release—it vibrates rapidly up and down about its resting level! That rapid up-and-down vibration is also oscillatory motion.",
            "Try Activity five point six too: hold one end of a fifty-centimetre thin metal strip pressed under bricks on a table, bend the free end down slightly, and release it. It shakes rapidly up and down about its resting position—that rapid vibration is also oscillatory motion!"
          ),
          beat(
            "Quick contrast: In circular motion, the object keeps moving round and round in a circle around a centre; in oscillatory motion, it reverses direction back and forth past a middle resting position.",
            "Keep the difference crystal clear: circular motion goes round and round along a circle, while oscillatory motion goes back and forth—to and fro—past a central resting position."
          )
        ],
        cues: [
          { b: 0, text: "Activity 5.4: whirling eraser / merry-go-round = circular" },
          { b: 1, text: "Activity 5.5: swinging eraser / swing = oscillatory (to & fro)" },
          { b: 2, text: "Activity 5.6: vibrating clamped metal strip = oscillatory" },
          { b: 3, text: "Round-and-round (circular) vs back-and-forth (oscillatory)" }
        ]
      },
      {
        id: "sci-c6-ch5-l2-s5",
        section: "5.7",
        sectionTitle: "Periodic Motion & Multiple Motions Together",
        pill: "5. Periodic & Combined Motions",
        kind: "chalkboard",
        visual: {
          kind: "concept-map",
          center: "Periodic & Combined",
          items: [
            { label: "Periodic Rule", detail: "Repeats after fixed interval", color: "yellow", beat: 0 },
            { label: "Both Periodic!", detail: "Circular & oscillatory repeat", color: "green", beat: 1 },
            { label: "Bicycle Ride", detail: "Wheels circular + bike linear", color: "cyan", beat: 2 },
            { label: "Sewing Machine", detail: "Wheel circular + needle oscil.", color: "pink", beat: 2 }
          ]
        },
        textbookBox: {
          ref: "Section 5.7 · Periodic Motion & Multiple Motions",
          text: "If an object repeats its path after a fixed interval of time, its motion is periodic—so both circular and oscillatory motions are periodic. Many objects show two motions at once (e.g., a rolling bicycle)."
        },
        beats: [
          beat(
            "Look at clock hands, a merry-go-round turning steadily, or a swinging pendulum: each repeats its exact path after a fixed interval of time! Any motion that repeats itself after a regular time interval is called periodic motion.",
            "Watch a clock's second hand or a swinging pendulum closely: after a fixed number of seconds, it passes the exact same spot moving the same way again. Whenever an object repeats its path after a fixed interval of time, its motion is called periodic motion."
          ),
          beat(
            "Exam insight: Both uniform circular motion (like a ceiling fan or Earth orbiting) and oscillatory motion (like a pendulum or swing) repeat after fixed intervals—so BOTH are periodic in nature!",
            "Here is a key NCERT insight: both uniform circular motion—such as a merry-go-round or clock hands—and oscillatory motion—such as a pendulum or swing—repeat regularly in time, so both are periodic motions!"
          ),
          beat(
            "Can one object show TWO motions at the same time? Yes! On a straight road, a bicycle's wheels turn in circular motion while the whole bicycle glides forward in linear motion. Similarly, on a sewing machine, the wheel spins in circular motion while the needle moves up and down in oscillatory motion!",
            "Can a single machine or toy show two types of motion at once? Absolutely! Ride a bicycle down a straight lane: its wheels spin in circular motion while the bicycle itself moves forward in linear motion. On a tailor's sewing machine, the wheel rotates in circular motion while the needle bobs up and down in oscillatory motion."
          )
        ],
        cues: [
          { b: 0, text: "Periodic motion = repeats path after fixed time interval" },
          { b: 1, text: "Circular & oscillatory motions are both periodic" },
          { b: 2, text: "Combined: bicycle (circular + linear); sewing machine" }
        ]
      },
      {
        id: "sci-c6-ch5-l2-s6",
        section: "5.7",
        sectionTitle: "Park Motion Hunt (Activity 5.7)",
        pill: "6. Park Motion Hunt (Activity 5.7)",
        kind: "chalkboard",
        visual: {
          kind: "concept-map",
          center: "Children's Park (5.18)",
          items: [
            { label: "Park Slide", detail: "Straight down -> Linear", color: "cyan", beat: 0 },
            { label: "Park Swing", detail: "To & fro -> Oscillatory/Periodic", color: "pink", beat: 1 },
            { label: "Merry-Go-Round", detail: "Round path -> Circular/Periodic", color: "green", beat: 1 },
            { label: "Seesaw", detail: "Up & down -> Oscillatory", color: "yellow", beat: 2 }
          ]
        },
        textbookBox: {
          ref: "Section 5.7 · Activity 5.7, Fig. 5.18 & Table 5.4",
          text: "Observing a children's park (Fig. 5.18) brings every motion type together: linear on a slide, circular on a merry-go-round, and oscillatory on swings and seesaws."
        },
        beats: [
          beat(
            "In Activity 5.7 (Fig. 5.18 & Table 5.4), step into a children's park with your science notebook! Look at a child zooming down a straight slide: that is pure linear motion along a straight-line path.",
            "To wrap up Chapter five, Activity five point seven takes us to a children's park in Figure five point eighteen to fill Table five point four. Spot a child zipping down a straight slide first—that is clean linear motion."
          ),
          beat(
            "Look over at the swings moving back and forth—oscillatory (and periodic) motion! Next to them, the merry-go-round carries laughing children round and round in circular (and periodic) motion.",
            "Now glance at the swings swaying back and forth—oscillatory and periodic motion! Right beside them, the merry-go-round spins children round and round in circular and periodic motion."
          ),
          beat(
            "Even the seesaw rocks up and down about its middle pivot—another fun example of oscillatory motion! Chapter check: whether measuring char angula, reading a broken scale, or classifying park rides, science starts by observing carefully.",
            "Even a seesaw tipping up and down about its centre pivot shows oscillatory motion! From Deepa's char angula and SI units to broken scales, reference points, and park rides, you now have every tool to measure length and describe motion like a sharp young scientist."
          )
        ],
        cues: [
          { b: 0, text: "Activity 5.7: straight slide in park = linear motion" },
          { b: 1, text: "Swing = oscillatory/periodic; merry-go-round = circular/periodic" },
          { b: 2, text: "Seesaw = oscillatory; full Ch. 5 recap complete" }
        ]
      }
    ]
  }
};