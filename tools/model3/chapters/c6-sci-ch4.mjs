import { beat } from "./c6-part1-ch1-ch2.mjs";

export const SCI_CH4 = {
  id: "cbse-6-science-exploring-magnets",
  chapter: "exploring-magnets",
  title: "Exploring Magnets",
  textbookRef: "NCERT Class 6 Curiosity · Ch. 4 Exploring Magnets",
  levels: {
    "1": [
      {
        id: "sci-c6-ch4-l1-s1",
        section: "4.1",
        sectionTitle: "Natural, Artificial & Shaped Magnets",
        pill: "1. Natural & Artificial Magnets",
        kind: "chalkboard",
        visual: {
          kind: "concept-map",
          center: "Magnets Around Us",
          items: [
            { label: "Lodestones", detail: "Natural magnetic rocks", color: "yellow", beat: 0 },
            { label: "Artificial", detail: "Made from iron & alloys", color: "cyan", beat: 1 },
            { label: "Shapes (Fig 4.2)", detail: "Bar, U-shaped, ring, disc", color: "green", beat: 1 },
            { label: "Daily Uses", detail: "Pencil box, purse, duster", color: "pink", beat: 2 }
          ]
        },
        textbookBox: {
          ref: "Chapter 4 Intro · Fig. 4.1 & Fig. 4.2",
          text: "Sailors used magnetic compasses built from natural lodestones. Today, artificial magnets come in bar, U-shaped, and ring forms inside everyday objects like pencil boxes, purses, and board dusters."
        },
        beats: [
          beat(
            "In Kerala, Reshma writes a birthday story for her grandmother about ancient spice-trading ships caught in an overcast storm with no stars visible. Sailors found directions using a magnetic compass—first built from naturally occurring magnetic rocks called lodestones.",
            "Our chapter opens with Reshma from a coastal town in Kerala, writing a story about spice-trading sailors caught in a cloudy storm where no stars could guide them. How did sailors navigate? They relied on a magnetic compass, inspired by naturally occurring magnetic rocks discovered in ancient times called lodestones."
          ),
          beat(
            "Later, people learned to make artificial magnets from pieces of iron and special alloys. Today's lab and household magnets come in varied shapes (Fig. 4.2)—bar magnets, U-shaped (horseshoe) magnets, and flat ring magnets.",
            "Later, humans discovered how to make artificial magnets out of iron and other metals. In your school lab and at home, you will spot magnets in several shapes shown in Figure four point two: long bar magnets, U-shaped magnets, and circular ring magnets."
          ),
          beat(
            "Look around your classroom and home (Fig. 4.1): magnets snap pencil boxes and purses shut, hold whiteboard dusters to metal boards, stick fridge notes, and power door latches and toys.",
            "Look carefully around your desk and home, just as Reshma did in Figure four point one. Magnets snap pencil box lids and handbag clasps shut, stick whiteboard dusters onto metal boards, and hold colourful fridge stickers."
          )
        ],
        cues: [
          { b: 0, text: "Reshma's spice-ship story & natural lodestones" },
          { b: 1, text: "Artificial magnets: bar, U-shaped & ring shapes" },
          { b: 2, text: "Everyday magnets in pencil boxes, purses & dusters" }
        ]
      },
      {
        id: "sci-c6-ch4-l1-s2",
        section: "4.1",
        sectionTitle: "Magnetic and Non-magnetic Materials",
        pill: "2. Magnetic vs Non-Magnetic",
        kind: "chalkboard",
        visual: {
          kind: "compare-table",
          title: "Activity 4.1: Magnetic vs Non-Magnetic",
          leftHeader: "Magnetic (Sticks)",
          rightHeader: "Non-Magnetic (No Stick)",
          pairs: [
            { left: "Iron nail, steel U-clip, spoon", right: "Wood pencil, rubber, glass", beat: 0 },
            { left: "Nickel & cobalt metals", right: "Aluminium, copper, brass, gold", beat: 1 },
            { left: "Steel = iron alloy -> sticks", right: "Trap: Not all metals stick!", beat: 2 }
          ]
        },
        textbookBox: {
          ref: "Section 4.1 · Activity 4.1 & Table 4.1",
          text: "Materials attracted towards a magnet are magnetic materials (iron, nickel, cobalt, and steel). Materials not attracted by a magnet are non-magnetic materials (wood, plastic, glass, rubber, copper, aluminium)."
        },
        beats: [
          beat(
            "In Activity 4.1, you first predict and then touch a magnet to objects made of different materials (Table 4.1). Objects like an iron nail or steel paper clip jump and stick—these are magnetic materials; wood, rubber erasers, plastic rulers, and glass marbles do not stick—these are non-magnetic materials.",
            "Section four point one invites us to think like scientists: first predict, then test! In Activity four point one, bring a magnet near everyday items and fill Table four point one. Iron nails and steel paper clips stick—they are magnetic materials. Wood, rubber erasers, plastic, and glass do not stick—they are non-magnetic materials."
          ),
          beat(
            "Only a few metals are magnetic: iron is the most common, along with nickel and cobalt. Steel sticks because steel is mostly iron! Non-magnetic metals like aluminium foil, copper wire, brass keys, and gold rings do NOT stick.",
            "Which metals are magnetic? Mainly iron, plus nickel and cobalt. A steel spoon or U-clip sticks because steel is made largely of iron. Meanwhile, aluminium, copper, brass, and gold do not stick to a magnet at all."
          ),
          beat(
            "Exam trap! Many students assume 'every metal is magnetic.' False—copper, aluminium, silver, and gold are metals yet completely non-magnetic. Always test the material, not just whether it looks shiny!",
            "Here is a classic exam trap to watch out for: many students guess that every metal sticks to a magnet. That is false! Copper, aluminium, brass, silver, and gold are metals, yet they are completely non-magnetic."
          )
        ],
        cues: [
          { b: 0, text: "Predict first in Table 4.1; magnetic vs non-magnetic" },
          { b: 1, text: "Magnetic metals: iron, nickel, cobalt (and steel)" },
          { b: 2, text: "Trap: aluminium, copper, brass & gold are non-magnetic" }
        ]
      },
      {
        id: "sci-c6-ch4-l1-s3",
        section: "4.2",
        sectionTitle: "Poles of a Magnet",
        pill: "3. Poles & Iron Filings",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Activity 4.2: Poles & Breaking a Magnet",
          marks: [
            { shape: "label", x: 360, y: 22, text: "Activity 4.2: Iron Filings Cling to Poles", color: "yellow", beat: 0 },
            { shape: "rect", x: 160, y: 56, w: 400, h: 42, color: "white", beat: 0 },
            { shape: "line", x1: 360, y1: 56, x2: 360, y2: 98, color: "white", beat: 0 },
            { shape: "label", x: 190, y: 82, text: "N", color: "pink", beat: 0 },
            { shape: "label", x: 530, y: 82, text: "S", color: "cyan", beat: 0 },
            { shape: "circle", cx: 152, cy: 62, r: 5, color: "yellow", beat: 1 },
            { shape: "circle", cx: 162, cy: 48, r: 5, color: "yellow", beat: 1 },
            { shape: "circle", cx: 155, cy: 96, r: 5, color: "yellow", beat: 1 },
            { shape: "circle", cx: 568, cy: 62, r: 5, color: "yellow", beat: 1 },
            { shape: "circle", cx: 558, cy: 48, r: 5, color: "yellow", beat: 1 },
            { shape: "circle", cx: 565, cy: 96, r: 5, color: "yellow", beat: 1 },
            { shape: "label", x: 360, y: 118, text: "Maximum filings at BOTH ends (Poles); weakest at centre", color: "cyan", beat: 1 },
            { shape: "rect", x: 160, y: 134, w: 175, h: 28, color: "green", beat: 2 },
            { shape: "rect", x: 385, y: 134, w: 175, h: 28, color: "green", beat: 2 },
            { shape: "label", x: 182, y: 153, text: "N", color: "white", beat: 2 },
            { shape: "label", x: 313, y: 153, text: "S", color: "white", beat: 2 },
            { shape: "label", x: 407, y: 153, text: "N", color: "white", beat: 2 },
            { shape: "label", x: 538, y: 153, text: "S", color: "white", beat: 2 },
            { shape: "rect", x: 45, y: 172, w: 630, h: 28, color: "pink", beat: 3 },
            { shape: "label", x: 360, y: 190, text: "Poles ALWAYS exist in pairs — a single isolated pole cannot exist!", color: "yellow", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "Section 4.2 · Activity 4.2 & Fig. 4.4",
          text: "Maximum iron filings stick near the two ends of a bar magnet, called its North and South poles. Even if a magnet is broken into smaller pieces, every piece still has both North and South poles."
        },
        beats: [
          beat(
            "Are all parts of a magnet equally strong? In Activity 4.2, spread fine iron filings on a sheet of paper, lay a bar magnet over them (tip: slip the magnet inside a thin plastic bag for easy cleanup!), and tap the paper gently.",
            "Is every part of a magnet equally strong? Let us check in section four point two, Activity four point two. Spread tiny iron filings thinly on a sheet of paper, place a bar magnet over them, and tap the paper gently."
          ),
          beat(
            "Lift the magnet: iron filings crowd heavily at the TWO ends and barely stick in the middle! The regions where magnetic strength is concentrated are called the poles of the magnet—a North pole (N) and a South pole (S).",
            "When you lift the magnet, look at the pattern! Almost all the iron filings bunch thickly at the two ends, leaving the middle nearly bare. These two ends with the strongest pull are called the poles of the magnet: the North pole and the South pole."
          ),
          beat(
            "What if you accidentally drop and break a bar magnet into two—or ten—tiny pieces? Do you get an isolated North pole in one hand and a lone South pole in the other? Never! Each broken piece instantly has its own North AND South pole.",
            "Now imagine a puzzle: suppose a bar magnet breaks in half. Do you get one piece with only a North pole and another with only a South pole? Not at all! Every single broken piece becomes a complete magnet with both a North pole and a South pole."
          ),
          beat(
            "Sanity check for exams: Magnetic poles ALWAYS exist in pairs. Whether a magnet is bar-shaped, U-shaped, ring-shaped, or broken into crumbs, it is impossible to obtain a magnet with a single pole!",
            "Remember this golden rule: magnetic poles always exist in pairs. Whether a magnet is a bar, a U-shape, a ring, or a tiny broken chip, it is impossible to isolate a single magnetic pole."
          )
        ],
        cues: [
          { b: 0, text: "Activity 4.2: tap iron filings under a bar magnet" },
          { b: 1, text: "Max filings stick at ends = North & South poles" },
          { b: 2, text: "Breaking a magnet creates two full N-S magnets" },
          { b: 3, text: "Poles always exist in pairs; no single pole exists" }
        ]
      },
      {
        id: "sci-c6-ch4-l1-s4",
        section: "4.3",
        sectionTitle: "Finding Directions with a Suspended Magnet",
        pill: "4. Freely Suspended Magnet",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Activity 4.3: Freely Suspended Bar Magnet",
          marks: [
            { shape: "label", x: 360, y: 20, text: "Activity 4.3: A Freely Suspended Magnet Settles North-South", color: "yellow", beat: 0 },
            { shape: "line", x1: 85, y1: 158, x2: 245, y2: 158, color: "white", beat: 0 },
            { shape: "line", x1: 125, y1: 40, x2: 125, y2: 158, color: "white", beat: 0 },
            { shape: "line", x1: 125, y1: 40, x2: 235, y2: 40, color: "white", beat: 0 },
            { shape: "line", x1: 235, y1: 40, x2: 235, y2: 90, color: "cyan", beat: 0 },
            { shape: "rect", x: 170, y: 90, w: 130, h: 24, color: "pink", beat: 0 },
            { shape: "label", x: 186, y: 107, text: "N", color: "white", beat: 0 },
            { shape: "label", x: 284, y: 107, text: "S", color: "white", beat: 0 },
            { shape: "line", x1: 150, y1: 138, x2: 320, y2: 138, color: "green", beat: 1 },
            { shape: "label", x: 125, y: 142, text: "North", color: "green", beat: 1 },
            { shape: "label", x: 345, y: 142, text: "South", color: "green", beat: 1 },
            { shape: "circle", cx: 545, cy: 96, r: 42, color: "cyan", beat: 2 },
            { shape: "line", x1: 545, y1: 44, x2: 545, y2: 148, color: "yellow", beat: 2 },
            { shape: "label", x: 545, y: 38, text: "Geog. North", color: "white", beat: 2 },
            { shape: "label", x: 545, y: 162, text: "Geog. South", color: "white", beat: 2 },
            { shape: "label", x: 545, y: 96, text: "Earth = Magnet", color: "yellow", beat: 2 },
            { shape: "rect", x: 40, y: 176, w: 640, h: 26, color: "green", beat: 3 },
            { shape: "label", x: 360, y: 193, text: "Keep away from steel almirahs & other magnets; sunrise = East -> check N-S", color: "white", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "Section 4.3 · Activity 4.3 & Fig. 4.6",
          text: "A freely suspended bar magnet always comes to rest along the north–south direction because Earth itself behaves like a giant magnet. The north-seeking end is the North pole; the south-seeking end is the South pole."
        },
        beats: [
          beat(
            "In Activity 4.3, tie a thread around the exact middle of a bar magnet so it balances horizontally, and hang it from a wooden stand—well away from steel almirahs, iron gates, and other magnets.",
            "In section four point three, Activity four point three shows how magnets help us find directions. Tie a thread around the middle of a bar magnet so it hangs level from a wooden stand, making sure there are no iron gates, steel almirahs, or other magnets nearby."
          ),
          beat(
            "Gently rotate the magnet and let it stop; mark both ends on the floor. Rotate it again—every single time, it settles along the SAME line: the geographic north–south direction!",
            "Give the magnet a gentle twist and wait until it comes completely to rest. Mark the line underneath on the ground. Spin it again, and watch: no matter how you turn it, it swings back to rest along the exact same north-south line."
          ),
          beat(
            "Why does this happen? Because our Earth itself behaves like a giant magnet! The end pointing towards north is the North-seeking pole (North pole), and the end pointing towards south is the South-seeking pole (South pole).",
            "Why does every freely suspended magnet line up north-south? Because the Earth itself behaves like a giant magnet! The end of the magnet that points towards geographic north is called its North-seeking pole, or North pole, and the other end is its South pole."
          ),
          beat(
            "Sanity check: How do you name N and S without a compass? Face the rising Sun in the morning (roughly East); your left hand points North and your right hand points South. Notice non-magnetic items like a wooden ruler settle in any random direction!",
            "Here is a neat outdoor check: look towards the rising Sun in the morning, which is roughly east. Facing east, your left hand points north and your right hand points south. Try hanging a wooden pencil instead of a magnet—it stops at random angles because only magnets align north-south."
          )
        ],
        cues: [
          { b: 0, text: "Activity 4.3: suspend bar magnet horizontally on wooden stand" },
          { b: 1, text: "Always settles along the same north-south line" },
          { b: 2, text: "Earth acts like a giant magnet -> N & S seeking poles" },
          { b: 3, text: "Verify N-S using sunrise (East); non-magnets settle randomly" }
        ]
      },
      {
        id: "sci-c6-ch4-l1-s5",
        section: "4.3",
        sectionTitle: "The Magnetic Compass & Matsya-yantra",
        pill: "5. Compass & Matsya-yantra",
        kind: "chalkboard",
        visual: {
          kind: "concept-map",
          center: "Magnetic Compass",
          items: [
            { label: "Needle Magnet", detail: "Rotates freely on a pivot", color: "yellow", beat: 0 },
            { label: "Marked Dial", detail: "Align N with red/marked tip", color: "cyan", beat: 1 },
            { label: "Matsya-yantra", detail: "Indian magnetised oil fish", color: "green", beat: 1 },
            { label: "Why Better?", detail: "Portable & works in storms", color: "pink", beat: 2 }
          ]
        },
        textbookBox: {
          ref: "Section 4.3 · Fig. 4.7 & More to Know (Matsya-yantra)",
          text: "A magnetic compass has a freely rotating magnetised needle in a glass-covered dial. Long before modern compasses, Indian navigators used the matsya-yantra—a magnetised iron fish floating in oil."
        },
        beats: [
          beat(
            "Carrying a wooden stand and thread onto a tossing ship isn't practical! Instead, travellers use a magnetic compass (Fig. 4.7): a small, light, needle-shaped magnet mounted on a sharp pivot inside a circular box with a transparent glass cover.",
            "Hanging a magnet on a thread works in a quiet room, not on a rocking ship! That is why travellers use a magnetic compass, shown in Figure four point seven. Inside a small round case with a glass cover sits a tiny needle-shaped magnet balanced on a pivot so it can spin freely."
          ),
          beat(
            "Let the needle settle north–south, then slowly rotate the outer dial until 'N' aligns right beneath the painted (usually red) North end of the needle—now all directions (N, S, E, W) are readable! Long before modern compasses, Indian sea navigators used the matsya-yantra (machchh-yantra): a magnetised fish-shaped iron piece floating in a vessel of oil.",
            "Once the compass rests on a flat surface, rotate the case gently until the letter N on the dial sits right under the painted North tip of the needle—instantly you can read north, south, east, and west! And remember India's maritime heritage: long before modern compasses, Indian sailors used the matsya-yantra, a magnetised fish-shaped piece of iron floating in oil."
          ),
          beat(
            "Back to Reshma's story: even under thick storm clouds with zero stars in sight, a compass needle still senses Earth's magnetism and points north–south—guiding spice ships safely home!",
            "That solves Reshma's story dilemma too! Even when thick storm clouds hide the Sun and stars, a magnetic compass needle still responds to Earth's magnetism and shows the sailors the true direction home."
          )
        ],
        cues: [
          { b: 0, text: "Compass = freely rotating magnet needle in glass-top box" },
          { b: 1, text: "Align dial 'N' with needle tip; Indian matsya-yantra" },
          { b: 2, text: "Compass works reliably even under cloudy storm skies" }
        ]
      },
      {
        id: "sci-c6-ch4-l1-s6",
        section: "4.3",
        sectionTitle: "Making Your Own Magnetic Compass",
        pill: "6. DIY Water Compass",
        kind: "chalkboard",
        visual: {
          kind: "flow-diagram",
          title: "Activity 4.4: Build Your Own Compass",
          items: [
            { label: "1. Stroke Needle", detail: "Rub one pole one way 30-40 times", beat: 1 },
            { label: "2. Mount on Cork", detail: "Push needle horizontally through cork", beat: 2 },
            { label: "3. Float in Water", detail: "Use plastic/glass bowl; settles N-S", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "Section 4.3 · Activity 4.4 & Fig. 4.8",
          text: "Stroke an iron sewing needle repeatedly in one direction with one pole of a bar magnet, pass it through a cork piece, and float it in a wide plastic or glass bowl of water to make a working compass."
        },
        beats: [
          beat(
            "Can you build a working compass at home using a sewing needle, a bar magnet, a thin cork slice, and a bowl of water? Yes—that is Activity 4.4! Let us follow the three exact steps.",
            "Can you turn an ordinary sewing needle into a working compass right at your study table? Yes! Activity four point four shows you how, in three simple steps using a needle, a bar magnet, a slice of cork, and a bowl of water."
          ),
          beat(
            "Step 1: Place the sewing needle flat on a table. Hold ONE pole of a bar magnet and stroke along the needle from end to end in ONE direction only—lift cleanly and repeat 30–40 times (do not scrub back and forth!). Test by lifting a steel pin.",
            "Step one: lay the steel sewing needle on a table. Touch one pole of a bar magnet to one end and stroke smoothly to the other end, always in the same direction. Lift the magnet back in the air and repeat thirty to forty times—never rub back and forth. Test it with a tiny pin to confirm it is magnetised."
          ),
          beat(
            "Step 2: Carefully pass the magnetised needle horizontally through a small, thin piece of cork (or foam) so the needle stays level when floating.",
            "Step two: carefully push the magnetised needle horizontally through a thin slice of cork so it stays balanced flat."
          ),
          beat(
            "Step 3: Float the cork in a wide plastic or glass bowl of water (trap: NEVER use a steel or iron bowl—it pulls the needle!). Wait until it stops; gently nudge it and watch it always return to the same north–south line!",
            "Step three: float the cork gently in a wide plastic or glass bowl filled with water. Here is a smart check: never use a steel or iron bowl, because the metal bowl will attract your needle and ruin the compass! Notice how after every gentle spin, the needle settles right back north-south."
          )
        ],
        cues: [
          { b: 0, text: "Activity 4.4: DIY water compass in 3 steps" },
          { b: 1, text: "Step 1: Stroke needle one-way 30-40 times with one pole" },
          { b: 2, text: "Step 2: Push needle horizontally through cork slice" },
          { b: 3, text: "Step 3: Float in glass/plastic bowl (never iron/steel!)" }
        ]
      }
    ],
    "2": [
      {
        id: "sci-c6-ch4-l2-s1",
        section: "4.4",
        sectionTitle: "Attraction and Repulsion Between Magnets",
        pill: "1. Like Repel, Unlike Attract",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Activity 4.5: Two Bar Magnets on Round Pencils",
          marks: [
            { shape: "label", x: 360, y: 20, text: "Activity 4.5: Like Poles Repel, Unlike Poles Attract", color: "yellow", beat: 0 },
            { shape: "rect", x: 100, y: 72, w: 175, h: 28, color: "cyan", beat: 0 },
            { shape: "label", x: 122, y: 91, text: "S", color: "white", beat: 0 },
            { shape: "label", x: 252, y: 91, text: "N", color: "white", beat: 0 },
            { shape: "circle", cx: 120, cy: 110, r: 8, color: "white", beat: 0 },
            { shape: "circle", cx: 165, cy: 110, r: 8, color: "white", beat: 0 },
            { shape: "circle", cx: 210, cy: 110, r: 8, color: "white", beat: 0 },
            { shape: "circle", cx: 255, cy: 110, r: 8, color: "white", beat: 0 },
            { shape: "rect", x: 320, y: 72, w: 175, h: 28, color: "pink", beat: 1 },
            { shape: "label", x: 342, y: 91, text: "N", color: "white", beat: 1 },
            { shape: "label", x: 472, y: 91, text: "S", color: "white", beat: 1 },
            { shape: "polygon", points: [[282, 86], [295, 79], [295, 93]], color: "yellow", beat: 1 },
            { shape: "polygon", points: [[312, 86], [299, 79], [299, 93]], color: "yellow", beat: 1 },
            { shape: "label", x: 598, y: 90, text: "N <-> N : REPEL!", color: "pink", beat: 1 },
            { shape: "rect", x: 100, y: 132, w: 175, h: 28, color: "cyan", beat: 2 },
            { shape: "label", x: 122, y: 151, text: "S", color: "white", beat: 2 },
            { shape: "label", x: 252, y: 151, text: "N", color: "white", beat: 2 },
            { shape: "rect", x: 320, y: 132, w: 175, h: 28, color: "green", beat: 2 },
            { shape: "label", x: 342, y: 151, text: "S", color: "white", beat: 2 },
            { shape: "label", x: 472, y: 151, text: "N", color: "white", beat: 2 },
            { shape: "label", x: 598, y: 150, text: "N <-> S : ATTRACT!", color: "green", beat: 2 },
            { shape: "rect", x: 40, y: 172, w: 640, h: 28, color: "yellow", beat: 3 },
            { shape: "label", x: 360, y: 190, text: "Pole marks: N/S letters, white dot on North, or Red = North & Blue = South", color: "white", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "Section 4.4 · Activity 4.5 & Pole Markings",
          text: "Unlike poles (North–South) of two magnets attract each other, while like poles (North–North or South–South) repel each other. Poles may be marked N/S, with a white dot on North, or painted red (N) and blue (S)."
        },
        beats: [
          beat(
            "In Activity 4.5, place bar magnet A on 5–6 round pencils so it can roll freely with minimal friction. Now hold bar magnet B close to one end of magnet A without letting them touch.",
            "Section four point four explores what happens when two magnets meet. In Activity four point five, lay bar magnet A across five or six round pencils so it can roll easily. Now bring bar magnet B near one end of magnet A without touching."
          ),
          beat(
            "Bring the North pole of magnet B near the North pole of magnet A (or South near South): magnet A rolls AWAY! Like poles (N–N or S–S) always REPEL each other.",
            "Watch what happens when you bring the North pole of magnet B close to the North pole of magnet A, or South near South: magnet A rolls away! Like poles always repel each other."
          ),
          beat(
            "Now flip magnet B so its South pole faces magnet A's North pole: magnet A rolls TOWARDS it and snaps close! Unlike poles (N–S) always ATTRACT each other.",
            "Now flip magnet B around so its South pole faces magnet A's North pole: magnet A rolls straight towards it! Unlike poles always attract each other."
          ),
          beat(
            "Check how school magnets mark poles: letters 'N' and 'S', a small white dot indicating the North pole, or North painted red and South painted blue. Use this to predict N–S attraction vs N–N repulsion instantly!",
            "Notice how lab magnets show their poles: some stamp N and S, some put a white dot on the North pole, and many paint the North half red and the South half blue. Knowing the markings lets you predict attraction or repulsion at a glance."
          )
        ],
        cues: [
          { b: 0, text: "Activity 4.5: round pencils let Magnet A roll freely" },
          { b: 1, text: "Like poles (N-N or S-S) push away = Repulsion" },
          { b: 2, text: "Unlike poles (N-S) pull together = Attraction" },
          { b: 3, text: "Pole markers: N/S, white dot (N), or red (N) & blue (S)" }
        ]
      },
      {
        id: "sci-c6-ch4-l2-s2",
        section: "4.4",
        sectionTitle: "Surest Test of a Magnet: Repulsion",
        pill: "2. Surest Test: Repulsion",
        kind: "chalkboard",
        visual: {
          kind: "compare-table",
          title: "Activity 4.5: Magnet vs Unmarked Iron Bar",
          leftHeader: "Bar Magnet (Both Poles)",
          rightHeader: "Unmarked Iron Bar",
          pairs: [
            { left: "Unlike poles (N-S) attract", right: "Both ends attracted by N", beat: 0 },
            { left: "Like poles (N-N, S-S) repel", right: "Both ends attracted by S", beat: 1 },
            { left: "Repulsion PROVES it is magnet", right: "Never repels; only attracts", beat: 2 }
          ]
        },
        textbookBox: {
          ref: "Section 4.4 · Activity 4.5 (Part 2)",
          text: "Both ends of an ordinary iron bar are attracted by both poles of a magnet. Only another magnet can show repulsion—therefore, repulsion is the surest test to identify a magnet."
        },
        beats: [
          beat(
            "Now repeat Activity 4.5 by replacing magnet B with a plain unmarked iron bar. Bring one end of the iron bar near the North pole of magnet A—it attracts. Flip to the other end of the iron bar—it STILL attracts!",
            "Now try a clever twist from Activity four point five: replace magnet B with a plain unmarked iron bar. Bring either end of the iron bar near magnet A's North pole—both ends attract! Even if you test against magnet A's South pole, both ends of the iron bar attract again."
          ),
          beat(
            "Suppose a friend hands you an unmarked metallic bar that gets attracted by your magnet's North pole. Does that prove the bar is a magnet? NO—it could just be ordinary iron, nickel, or cobalt!",
            "Here is a favourite exam question: if an unknown metal bar is pulled towards your magnet's North pole, does that prove the bar is a magnet? No! Attraction happens both with another magnet's opposite pole and with an ordinary piece of iron."
          ),
          beat(
            "Golden law: If at least one end REPELS a pole of a known magnet, the unknown bar MUST be a magnet (and that repelling end has the same pole!). Repulsion is the surest test of magnetism.",
            "That is why repulsion is called the surest test of magnetism. Bring both ends of the unknown bar near one pole of a known magnet: if one end repels, the unknown object is definitely a magnet—and the repelling end has the exact same pole!"
          )
        ],
        cues: [
          { b: 0, text: "Iron bar ends attract BOTH N & S poles of a magnet" },
          { b: 1, text: "Attraction alone cannot distinguish iron from a magnet" },
          { b: 2, text: "Repulsion proves both objects are magnets (surest test)" }
        ]
      },
      {
        id: "sci-c6-ch4-l2-s3",
        section: "4.4",
        sectionTitle: "Compass Needle & Magnet Interaction",
        pill: "3. Compass Needle & Magnet",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Activity 4.6: Bar Magnet & Magnetic Compass",
          marks: [
            { shape: "label", x: 360, y: 20, text: "Activity 4.6: Compass Needle Is Also a Magnet", color: "yellow", beat: 0 },
            { shape: "rect", x: 35, y: 40, w: 315, h: 122, color: "pink", beat: 0 },
            { shape: "circle", cx: 125, cy: 96, r: 34, color: "white", beat: 0 },
            { shape: "polygon", points: [[106, 78], [144, 112], [122, 102]], color: "pink", beat: 0 },
            { shape: "rect", x: 205, y: 82, w: 120, h: 28, color: "cyan", beat: 0 },
            { shape: "label", x: 224, y: 101, text: "N", color: "white", beat: 0 },
            { shape: "label", x: 304, y: 101, text: "S", color: "white", beat: 0 },
            { shape: "label", x: 192, y: 146, text: "Bar N near Compass N -> Moves AWAY", color: "pink", beat: 0 },
            { shape: "rect", x: 370, y: 40, w: 315, h: 122, color: "green", beat: 1 },
            { shape: "circle", cx: 460, cy: 96, r: 34, color: "white", beat: 1 },
            { shape: "polygon", points: [[434, 96], [490, 96], [460, 88]], color: "green", beat: 1 },
            { shape: "rect", x: 540, y: 82, w: 120, h: 28, color: "cyan", beat: 1 },
            { shape: "label", x: 559, y: 101, text: "S", color: "white", beat: 1 },
            { shape: "label", x: 639, y: 101, text: "N", color: "white", beat: 1 },
            { shape: "label", x: 527, y: 146, text: "Bar S near Compass N -> Moves CLOSER", color: "green", beat: 1 },
            { shape: "rect", x: 40, y: 172, w: 640, h: 28, color: "yellow", beat: 2 },
            { shape: "label", x: 360, y: 190, text: "Never keep magnets near a compass when finding true geographic directions!", color: "white", beat: 2 }
          ]
        },
        textbookBox: {
          ref: "Section 4.4 · Activity 4.6 & Fig. 4.9",
          text: "A compass needle is itself a small magnet. Bringing the North pole of a bar magnet near the needle's North pole deflects it away (repulsion); bringing the South pole pulls it closer (attraction)."
        },
        beats: [
          beat(
            "In Activity 4.6, place a magnetic compass flat on a table and let its needle settle. Now slowly bring the North pole of a bar magnet close to the North pole of the compass needle (Fig. 4.9a): the needle's North end swings AWAY!",
            "In Activity four point six, place a magnetic compass on a flat table and wait for its needle to stop. Now slowly bring the North pole of a bar magnet near the North tip of the compass needle, as in Figure four point nine a. Watch it swing away!"
          ),
          beat(
            "Now bring the South pole of the bar magnet close to the North pole of the compass needle (Fig. 4.9b): the needle's North end swings TOWARDS the South pole! Why? Because the compass needle itself is a magnet, obeying like-repel, unlike-attract.",
            "Next, flip the bar magnet and bring its South pole near the North tip of the compass needle: it immediately swings closer! That proves the compass needle is itself a tiny magnet obeying the exact same law of attraction and repulsion."
          ),
          beat(
            "Practical warning: Never read a compass right next to a magnet, steel watch, or mobile phone speaker—nearby magnetic fields deflect the needle and give false directions!",
            "Here is a practical tip for hikers and students: never try to read a magnetic compass next to a bar magnet, an iron railing, or a phone speaker, because nearby magnets pull the needle off true north."
          )
        ],
        cues: [
          { b: 0, text: "Activity 4.6: Bar N repels compass needle's N away" },
          { b: 1, text: "Bar S attracts compass needle's N closer" },
          { b: 2, text: "Keep magnets away when taking true compass bearings" }
        ]
      },
      {
        id: "sci-c6-ch4-l2-s4",
        section: "4.4",
        sectionTitle: "Magnetic Effect Through Non-Magnetic Materials",
        pill: "4. Through Non-Magnetic Barriers",
        kind: "chalkboard",
        visual: {
          kind: "compare-table",
          title: "Activity 4.7: Sheet Between Magnet & Compass",
          leftHeader: "Sheet Placed in Between",
          rightHeader: "Compass Needle Behaviour",
          pairs: [
            { left: "Wood or cardboard sheet", right: "Still deflects normally", beat: 0 },
            { left: "Thin plastic or glass sheet", right: "Still deflects normally", beat: 1 },
            { left: "Non-magnetic sheet (Air too)", right: "Does NOT block magnetic effect", beat: 2 }
          ]
        },
        textbookBox: {
          ref: "Section 4.4 · Activity 4.7, Fig. 4.10 & Table 4.2",
          text: "Placing wood, cardboard, thin plastic, or thin glass between a bar magnet and a compass needle causes no noticeable change in deflection—magnetic effects pass cleanly through non-magnetic materials."
        },
        beats: [
          beat(
            "In Activity 4.7, repeat Activity 4.6 without moving the bar magnet or compass, and slide a piece of wood upright between them (Fig. 4.10). Does the wood block the magnet? No—the compass needle stays deflected by nearly the exact same amount!",
            "Suppose we slip a solid wall between a magnet and a compass—will that block the pull? Activity four point seven tests this! Keeping the bar magnet and compass in place, slide a piece of wood upright between them. Surprisingly, the needle stays deflected!"
          ),
          beat(
            "Replace the wood with a cardboard sheet, a thin plastic sheet, and a thin glass sheet, recording each result in Table 4.2. Every time, the compass needle continues to deflect cleanly.",
            "Now test a cardboard sheet, a thin plastic sheet, and a thin glass sheet, recording each in Table four point two. Every single time, the needle still responds to the magnet right through the sheet."
          ),
          beat(
            "Conclusion: Magnetic effects pass right through non-magnetic materials like air, wood, cardboard, plastic, glass, and water! (And that is why a compass works inside a glass-covered dial and through a plastic bowl in Activity 4.4!)",
            "What do we conclude? Magnetic effects pass right through non-magnetic materials—air, wood, cardboard, plastic, glass, and water. That is why a compass needle responds through its glass cover, and why a magnet can guide things even through a desk or beaker."
          )
        ],
        cues: [
          { b: 0, text: "Activity 4.7: wood barrier does not stop needle deflection" },
          { b: 1, text: "Cardboard, plastic & glass allow magnetic effect through" },
          { b: 2, text: "Magnetic force acts across non-magnetic materials" }
        ]
      },
      {
        id: "sci-c6-ch4-l2-s5",
        section: "4.5",
        sectionTitle: "Fun with Magnets",
        pill: "5. Fun with Magnets",
        kind: "chalkboard",
        visual: {
          kind: "concept-map",
          center: "Reshma's Fair Games",
          items: [
            { label: "Garland (Fig 4.11)", detail: "Chain of steel U-clips", color: "yellow", beat: 0 },
            { label: "Maze (Fig 4.12)", detail: "Move steel balls via card", color: "cyan", beat: 1 },
            { label: "Dry Rescue (4.13)", detail: "Lift clip out of water", color: "green", beat: 2 },
            { label: "Cars (Fig 4.14)", detail: "Like repel; unlike chase", color: "pink", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "Section 4.5 · Fig. 4.11, 4.12, 4.13 & 4.14",
          text: "Magnets move objects without touching them: creating a steel U-clip garland, guiding steel balls through a cardboard maze, lifting a paper clip from water without wetting fingers, and racing matchbox-magnet cars."
        },
        beats: [
          beat(
            "Excited by what she learned, Reshma sets up four science-fair games! First (Fig. 4.11): hang a steel U-clip from a bar magnet, then touch a second clip below it, then a third—attraction lets you dangle a whole magnetic garland!",
            "In section four point five, Reshma brings science to life with four clever games at her school fair. First, a magnetic garland in Figure four point eleven: touch a steel U-clip to a bar magnet, then link another clip below it, building a hanging chain!"
          ),
          beat(
            "Second (Fig. 4.12): guide steel balls out of a cardboard maze by sliding a magnet underneath the cardboard tray—magnetic attraction passes right through the non-magnetic cardboard!",
            "Second, a cardboard maze in Figure four point twelve: place small steel balls inside a cardboard maze and steer them smoothly to the exit by moving a magnet underneath the tray—thanks to magnetic effects passing through cardboard."
          ),
          beat(
            "Third (Fig. 4.13): rescue a steel paper clip dropped inside a glass beaker of water without wetting your fingers or the magnet—slide a magnet up along the outer glass wall!",
            "Third, in Figure four point thirteen, how can you fish out a steel paper clip from a glass of water without wetting your fingers or the magnet? Simply hold a magnet against the outside of the glass and slide the clip right up to the rim!"
          ),
          beat(
            "Fourth (Fig. 4.14): tape bar magnets onto two toy matchbox cars. If LIKE poles face each other (N–N or S–S), the cars speed AWAY from each other (repulsion); flip one car so UNLIKE poles face (N–S), and they zoom together!",
            "Fourth, matchbox-magnet cars in Figure four point fourteen! Tape bar magnets onto two small matchbox cars. When like poles face each other, the cars shoot apart by repulsion; flip one car so unlike poles face, and they zoom straight together!"
          )
        ],
        cues: [
          { b: 0, text: "Fig. 4.11: magnetic garland of hanging steel U-clips" },
          { b: 1, text: "Fig. 4.12: steel balls steered through cardboard maze" },
          { b: 2, text: "Fig. 4.13: lift paper clip via glass without wetting hand" },
          { b: 3, text: "Fig. 4.14: matchbox cars repel (like) or attract (unlike)" }
        ]
      },
      {
        id: "sci-c6-ch4-l2-s6",
        section: "4.5",
        sectionTitle: "How to Keep Magnets Safe",
        pill: "6. Care & Safe Storage",
        kind: "chalkboard",
        visual: {
          kind: "flow-diagram",
          title: "Care & Safe Storage of Magnets (Fig. 4.15)",
          items: [
            { label: "1. Pair Unlike Poles", detail: "Bar pairs N-S same side + wood inside", beat: 1 },
            { label: "2. Soft Iron Keepers", detail: "Place soft iron across ends or U-poles", beat: 2 },
            { label: "3. Handle Gently", detail: "No heat, drops, hammer; away from gadgets", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "Section 4.5 · How to Keep Magnets Safe?",
          text: "Store bar magnets in pairs with unlike poles on the same side, separated by wood, with soft iron pieces across the ends (one iron piece across a U-magnet's poles). Never heat, drop, or hammer magnets, and keep them away from phones and remotes."
        },
        beats: [
          beat(
            "Magnets are strong yet surprisingly easy to damage if stored carelessly. If left lying randomly, magnets gradually lose their magnetic strength—so NCERT gives three strict care rules.",
            "To wrap up Chapter four, let us learn how to keep magnets safe and strong for years. Left loose or mistreated, magnets gradually weaken—so follow three simple care rules."
          ),
          beat(
            "Rule 1: Always store bar magnets in PAIRS with UNLIKE poles on the same side (N beside S), separated along the middle by a piece of non-magnetic wood.",
            "Rule one: store bar magnets in pairs with their unlike poles on the same side—North next to South—and place a piece of wood between the two bars."
          ),
          beat(
            "Rule 2: Place two pieces of soft iron across both ends of the paired bar magnets (for a U-shaped or horseshoe magnet, keep one piece of soft iron across its two poles).",
            "Rule two: place two pieces of soft iron across the ends of the paired bar magnets. For a U-shaped magnet, a single piece of soft iron across its poles keeps it protected."
          ),
          beat(
            "Rule 3: NEVER heat, drop, or hammer a magnet—rough shock or heat destroys its magnetism! Also keep strong magnets well away from mobile phones, remote controls, TVs, and magnetic-strip cards.",
            "Rule three: never heat, drop, or hammer a magnet, because heat and sharp knocks weaken its magnetism. And always keep magnets away from mobile phones, remote controls, and cards with magnetic strips so nothing gets damaged."
          )
        ],
        cues: [
          { b: 0, text: "Proper care prevents magnets from losing strength" },
          { b: 1, text: "Rule 1: Pair bars with unlike poles same side + wood spacer" },
          { b: 2, text: "Rule 2: Soft iron keepers across ends (or U-magnet poles)" },
          { b: 3, text: "Rule 3: Avoid heat, drops, hammer & electronic gadgets" }
        ]
      }
    ]
  }
};