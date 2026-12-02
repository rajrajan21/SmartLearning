import { beat } from "./c6-part1-ch1-ch2.mjs";

export const SCI_CH12 = {
  id: "cbse-6-science-beyond-earth",
  chapter: "beyond-earth",
  title: "Beyond Earth",
  textbookRef: "NCERT Class 6 Curiosity · Ch. 12 Beyond Earth",
  levels: {
    "1": [
      {
        id: "sci-ch12-l1-stars-constellations",
        section: "12.1",
        sectionTitle: "Stars and Constellations",
        pill: "1. Stars & Constellations",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Orion (Hunter) and Sirius in the Night Sky",
          marks: [
            { shape: "rect", x: 30, y: 16, w: 660, h: 178, color: "cyan", beat: 0 },
            { shape: "label", x: 195, y: 38, text: "Connecting Stars into Constellations", color: "white", beat: 0 },
            { shape: "circle", cx: 190, cy: 62, r: 5, color: "pink", beat: 1 },
            { shape: "circle", cx: 270, cy: 68, r: 4, color: "cyan", beat: 1 },
            { shape: "circle", cx: 210, cy: 108, r: 4, color: "yellow", beat: 1 },
            { shape: "circle", cx: 230, cy: 105, r: 4, color: "yellow", beat: 1 },
            { shape: "circle", cx: 250, cy: 102, r: 4, color: "yellow", beat: 1 },
            { shape: "circle", cx: 195, cy: 152, r: 4, color: "cyan", beat: 1 },
            { shape: "circle", cx: 265, cy: 148, r: 4, color: "cyan", beat: 1 },
            { shape: "line", x1: 190, y1: 62, x2: 270, y2: 68, color: "yellow", beat: 1 },
            { shape: "line", x1: 190, y1: 62, x2: 210, y2: 108, color: "yellow", beat: 1 },
            { shape: "line", x1: 270, y1: 68, x2: 250, y2: 102, color: "yellow", beat: 1 },
            { shape: "line", x1: 210, y1: 108, x2: 250, y2: 102, color: "yellow", beat: 1 },
            { shape: "line", x1: 210, y1: 108, x2: 195, y2: 152, color: "yellow", beat: 1 },
            { shape: "line", x1: 250, y1: 102, x2: 265, y2: 148, color: "yellow", beat: 1 },
            { shape: "line", x1: 195, y1: 152, x2: 265, y2: 148, color: "yellow", beat: 1 },
            { shape: "label", x: 92, y: 66, text: "Betelgeuse", color: "pink", beat: 1 },
            { shape: "label", x: 95, y: 112, text: "Orion Belt", color: "yellow", beat: 1 },
            { shape: "line", x1: 250, y1: 102, x2: 430, y2: 146, color: "green", beat: 2 },
            { shape: "circle", cx: 430, cy: 146, r: 7, color: "cyan", beat: 2 },
            { shape: "label", x: 446, y: 150, text: "Sirius (Brightest Night Star)", color: "cyan", beat: 2 },
            { shape: "label", x: 395, y: 82, text: "Canis Major (Dog) & Taurus (Bull)", color: "white", beat: 3 },
            { shape: "label", x: 395, y: 108, text: "88 Official Sky Constellations", color: "green", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Sec. 12.1 & Activity 12.1",
          text: "Stars shine with their own light. Groups of stars forming recognisable patterns—and their surrounding sky regions—are called constellations. Today, the sky is divided into 88 official constellations."
        },
        beats: [
          beat(
            "In Nubra, Ladakh, twin siblings Yangdol and Dorjay gaze at thousands of stars shining with their own light in clear mountain skies.",
            "In Nubra, Ladakh, twin siblings Yangdol and Dorjay gaze at thousands of stars shining with their own light in clear mountain skies."
          ),
          beat(
            "Just like connecting dots in Activity 12.1, ancient sky watchers drew imaginary lines between stars—such as Orion the hunter, with three bright stars forming his belt and bright Betelgeuse at his shoulder.",
            "Just like connecting dots in Activity twelve point one, ancient sky watchers drew imaginary lines between stars—such as Orion the hunter, with three bright stars forming his belt and bright Betelgeuse at his shoulder."
          ),
          beat(
            "They imagined Orion followed by his hunting dog, Canis Major—which holds Sirius, the brightest star in our night sky.",
            "They imagined Orion followed by his hunting dog, Canis Major—which holds Sirius, the brightest star in our night sky."
          ),
          beat(
            "Facing Orion is Taurus the bull, including Aldebaran and the Pleiades cluster called Krittika in India; today astronomers divide the entire sky into 88 official constellations.",
            "Facing Orion is Taurus the bull, including Aldebaran and the Pleiades cluster called Krittika in India; today astronomers divide the entire sky into eighty-eight official constellations."
          )
        ],
        cues: [
          { b: 0, text: "Yangdol & Dorjay in Nubra, Ladakh" },
          { b: 1, text: "Activity 12.1: Orion & 3 belt stars" },
          { b: 2, text: "Canis Major & brightest star Sirius" },
          { b: 3, text: "Taurus & 88 official constellations" }
        ]
      },
      {
        id: "sci-ch12-l1-light-pollution",
        section: "12.2",
        sectionTitle: "Night Sky Watching",
        pill: "2. Light Pollution & Sky Watching",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Why Location Matters for Stargazing",
          leftHeader: "City Night Sky",
          rightHeader: "Dark Sky Reserve",
          pairs: [
            { left: "Bright lights hide faint stars", right: "No light pollution; clear view" },
            { left: "Smoke and dust haze the sky", right: "Clean dry air (e.g. Hanle)" },
            { left: "Only brightest stars visible", right: "Thousands of stars & Milky Way" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Sec. 12.2 Night Sky Watching",
          text: "Excessive artificial lighting causes light pollution, hiding faint stars. Ideal stargazing needs a dark, open place on a cloudless, moonless night—such as Hanle in Ladakh."
        },
        beats: [
          beat(
            "During daytime, the Sun shines so brightly that its scattered light completely hides all the distant stars.",
            "During daytime, the Sun shines so brightly that its scattered light completely hides all the distant stars."
          ),
          beat(
            "Even at night in big cities, glowing streetlights, signs, smoke, and dust create light pollution that washes out all but the brightest stars.",
            "Even at night in big cities, glowing streetlights, signs, smoke, and dust create light pollution that washes out all but the brightest stars."
          ),
          beat(
            "For good stargazing, pick an open dark spot on a cloudless, moonless night, let your eyes adjust for half an hour, and use a compass or apps like Sky Map or Stellarium—just like astronomers at Hanle's dark-sky site in Ladakh.",
            "For good stargazing, pick an open dark spot on a cloudless, moonless night, let your eyes adjust for half an hour, and use a compass or apps like Sky Map or Stellarium—just like astronomers at Hanle's dark-sky site in Ladakh."
          )
        ],
        cues: [
          { b: 0, text: "Daytime Sun hides other stars" },
          { b: 1, text: "Light pollution & city haze" },
          { b: 2, text: "Dark-sky tips & Hanle, Ladakh" }
        ]
      },
      {
        id: "sci-ch12-l1-solar-system-order",
        section: "12.3",
        sectionTitle: "Our Solar System",
        pill: "3. Sun & Eight Planets",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "Our Solar System in Exact Order",
          items: [
            { label: "1. The Sun (Surya)", detail: "Nearest star; ~150 million km (1 AU)" },
            { label: "2. Inner Planets (1-4)", detail: "Mercury, Venus, Earth, Mars" },
            { label: "3. Outer Planets (5-8)", detail: "Jupiter, Saturn, Uranus, Neptune" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Sec. 12.3 Our Solar System",
          text: "The Sun is our closest star and gives Earth heat and light. Eight planets revolve around the Sun in order: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, and Neptune."
        },
        beats: [
          beat(
            "The Sun, its eight planets, their moons, and smaller objects like asteroids and comets together form our Solar System.",
            "The Sun, its eight planets, their moons, and smaller objects like asteroids and comets together form our Solar System."
          ),
          beat(
            "First is the Sun—our nearest star, worshipped as Surya, about 100 times wider than Earth and roughly 150 million kilometres, or one astronomical unit, away; it looks huge only because other stars are unimaginably farther.",
            "First is the Sun—our nearest star, worshipped as Surya, about one hundred times wider than Earth and roughly one hundred fifty million kilometres, or one astronomical unit, away; it looks huge only because other stars are unimaginably farther."
          ),
          beat(
            "Moving outward are the first four planets revolving around the Sun while spinning on their axes: Mercury (Budha), Venus (Shukra), Earth (Prithvi), and Mars (Mangala).",
            "Moving outward are the first four planets revolving around the Sun while spinning on their axes: Mercury or Budha, Venus or Shukra, Earth or Prithvi, and Mars or Mangala."
          ),
          beat(
            "Farther out orbit the four giant planets in exact order: Jupiter (Brihaspati), Saturn (Shani), Uranus, and Neptune.",
            "Farther out orbit the four giant planets in exact order: Jupiter or Brihaspati, Saturn or Shani, Uranus, and Neptune."
          )
        ],
        cues: [
          { b: 0, text: "Solar System family around Sun" },
          { b: 1, text: "Sun: nearest star at 1 AU" },
          { b: 2, text: "Mercury, Venus, Earth, Mars" },
          { b: 3, text: "Jupiter, Saturn, Uranus, Neptune" }
        ]
      },
      {
        id: "sci-ch12-l1-inner-outer-planets",
        section: "12.3",
        sectionTitle: "Our Solar System — Planets",
        pill: "4. Inner vs Outer Planets",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Inner Rocky vs Outer Giant Planets",
          leftHeader: "Inner Planets (1-4)",
          rightHeader: "Outer Planets (5-8)",
          pairs: [
            { left: "Mercury, Venus, Earth, Mars", right: "Jupiter, Saturn, Uranus, Neptune" },
            { left: "Smaller with rocky surfaces", right: "Giant; made mostly of gases" },
            { left: "Closer to Sun; warmer orbits", right: "Farther out; have ring systems" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Sec. 12.3 Planets & Dwarf Planets",
          text: "The four inner planets are smaller and rocky. The four outer planets are huge, mostly gaseous, and encircled by rings. Pluto was reclassified as a dwarf planet in 2006."
        },
        beats: [
          beat(
            "The four inner planets—Mercury, Venus, Earth, and Mars—are smaller worlds with solid, rocky surfaces.",
            "The four inner planets—Mercury, Venus, Earth, and Mars—are smaller worlds with solid, rocky surfaces."
          ),
          beat(
            "Venus is the hottest and brightest planet due to its thick atmosphere, Earth is the Blue Planet supporting life, and Mars is the Red Planet with reddish soil.",
            "Venus is the hottest and brightest planet due to its thick atmosphere, Earth is the Blue Planet supporting life, and Mars is the Red Planet with reddish soil."
          ),
          beat(
            "The four outer planets—Jupiter, Saturn, Uranus, and Neptune—are huge and mostly gaseous with rings like Saturn's, while icy Pluto beyond Neptune was reclassified as a dwarf planet in 2006.",
            "The four outer planets—Jupiter, Saturn, Uranus, and Neptune—are huge and mostly gaseous with rings like Saturn's, while icy Pluto beyond Neptune was reclassified as a dwarf planet in two thousand six."
          )
        ],
        cues: [
          { b: 0, text: "Inner 4: solid rocky surfaces" },
          { b: 1, text: "Hot Venus, Blue Earth, Red Mars" },
          { b: 2, text: "Outer 4 giants & dwarf Pluto" }
        ]
      },
      {
        id: "sci-ch12-l1-moon-chandrayaan",
        section: "12.3",
        sectionTitle: "Natural Satellites — The Moon",
        pill: "5. Earth's Moon & Chandrayaan",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Earth's Natural Satellite & India's Missions",
          center: "Earth's Moon",
          items: [
            { label: "Natural Satellite", detail: "~3,84,000 km away; 27-day orbit" },
            { label: "Cratered Surface", detail: "Rocky, airless, asteroid craters" },
            { label: "Chandrayaan-1 & 2", detail: "India's 2008 & 2019 lunar missions" },
            { label: "Chandrayaan-3", detail: "23 Aug 2023 South Pole landing" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Sec. 12.3 Natural Satellites & Chandrayaan",
          text: "The Moon is Earth's natural satellite, orbiting in about 27 days. India's Chandrayaan-3 soft-landed near the Moon's South Pole (Shiv Shakti Point) on 23 August 2023, celebrated as National Space Day."
        },
        beats: [
          beat(
            "Objects that revolve around planets are natural satellites or moons—Mars has two moons, Jupiter and Saturn have dozens, and Earth has one faithful Moon.",
            "Objects that revolve around planets are natural satellites or moons—Mars has two moons, Jupiter and Saturn have dozens, and Earth has one faithful Moon."
          ),
          beat(
            "About 3,84,000 kilometres away, our Moon completes one orbit around Earth in roughly 27 days; its airless surface is scarred by circular craters carved by ancient space rocks.",
            "About three lakh eighty-four thousand kilometres away, our Moon completes one orbit around Earth in roughly twenty-seven days; its airless surface is scarred by circular craters carved by ancient space rocks."
          ),
          beat(
            "India's space agency ISRO began exploring the Moon with Chandrayaan-1 in 2008 and Chandrayaan-2 in 2019.",
            "India's space agency ISRO began exploring the Moon with Chandrayaan-one in two thousand eight and Chandrayaan-two in two thousand nineteen."
          ),
          beat(
            "On 23 August 2023—now celebrated as National Space Day—Chandrayaan-3's Vikram lander and Pragyan rover made India the first country to soft-land near the lunar South Pole at Shiv Shakti Point.",
            "On twenty-third August two thousand twenty-three—now celebrated as National Space Day—Chandrayaan-three's Vikram lander and Pragyan rover made India the first country to soft-land near the lunar South Pole at Shiv Shakti Point."
          )
        ],
        cues: [
          { b: 0, text: "Moons orbit planets naturally" },
          { b: 1, text: "27-day orbit & asteroid craters" },
          { b: 2, text: "ISRO: Chandrayaan-1 & 2" },
          { b: 3, text: "23 Aug 2023: Shiv Shakti Point" }
        ]
      },
      {
        id: "sci-ch12-l1-milkyway-universe",
        section: "12.4",
        sectionTitle: "The Milky Way Galaxy & The Universe",
        pill: "6. Milky Way & Universe",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "Zooming Out Beyond the Solar System",
          items: [
            { label: "1. Our Solar System", detail: "Sun, 8 planets, moons, belts" },
            { label: "2. Milky Way Galaxy", detail: "Akasha Ganga: billions of stars" },
            { label: "3. The Vast Universe", detail: "Billions of galaxies & exoplanets" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Sec. 12.4 & Sec. 12.5",
          text: "On dark moonless nights, a faint north-south band of starlight—the Milky Way Galaxy (Akasha Ganga)—stretches across the sky. Our Solar System is part of this galaxy among billions of galaxies in the Universe."
        },
        beats: [
          beat(
            "As we zoom far beyond the planets, how huge is the cosmos around our little blue Earth?",
            "As we zoom far beyond the planets, how huge is the cosmos around our little blue Earth?"
          ),
          beat(
            "First sits our entire Solar System—just one star, the Sun, and its orbiting family of planets, moons, asteroids, and comets.",
            "First sits our entire Solar System—just one star, the Sun, and its orbiting family of planets, moons, asteroids, and comets."
          ),
          beat(
            "Second, on clear moonless nights away from city lights, we see a faint north-south ribbon across the sky: our home Milky Way Galaxy, called Akasha Ganga in India, packed with billions of stars.",
            "Second, on clear moonless nights away from city lights, we see a faint north-south ribbon across the sky: our home Milky Way Galaxy, called Akasha Ganga in India, packed with billions of stars."
          ),
          beat(
            "Third, beyond the Milky Way lie billions of other galaxies forming the Universe, where scientists hunt for distant exoplanets to discover whether life exists elsewhere.",
            "Third, beyond the Milky Way lie billions of other galaxies forming the Universe, where scientists hunt for distant exoplanets to discover whether life exists elsewhere."
          )
        ],
        cues: [
          { b: 0, text: "Zooming out beyond Earth" },
          { b: 1, text: "Our Solar System is one home" },
          { b: 2, text: "Milky Way / Akasha Ganga band" },
          { b: 3, text: "Billions of galaxies & exoplanets" }
        ]
      }
    ],
    "2": [
      {
        id: "sci-ch12-l2-pole-star",
        section: "12.2",
        sectionTitle: "Big Dipper, Little Dipper & Pole Star",
        pill: "1. Finding the Pole Star",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Locating the Pole Star Using the Big Dipper",
          marks: [
            { shape: "line", x1: 40, y1: 184, x2: 680, y2: 184, color: "green", beat: 0 },
            { shape: "label", x: 250, y: 200, text: "Northern Horizon (Summer Night, ~9 PM)", color: "green", beat: 0 },
            { shape: "circle", cx: 88, cy: 130, r: 4, color: "yellow", beat: 1 },
            { shape: "circle", cx: 135, cy: 118, r: 4, color: "yellow", beat: 1 },
            { shape: "circle", cx: 180, cy: 124, r: 4, color: "yellow", beat: 1 },
            { shape: "circle", cx: 220, cy: 134, r: 4, color: "yellow", beat: 1 },
            { shape: "circle", cx: 224, cy: 164, r: 4, color: "yellow", beat: 1 },
            { shape: "circle", cx: 284, cy: 164, r: 4, color: "yellow", beat: 1 },
            { shape: "circle", cx: 284, cy: 132, r: 4, color: "yellow", beat: 1 },
            { shape: "line", x1: 88, y1: 130, x2: 135, y2: 118, color: "yellow", beat: 1 },
            { shape: "line", x1: 135, y1: 118, x2: 180, y2: 124, color: "yellow", beat: 1 },
            { shape: "line", x1: 180, y1: 124, x2: 220, y2: 134, color: "yellow", beat: 1 },
            { shape: "line", x1: 220, y1: 134, x2: 224, y2: 164, color: "yellow", beat: 1 },
            { shape: "line", x1: 224, y1: 164, x2: 284, y2: 164, color: "yellow", beat: 1 },
            { shape: "line", x1: 284, y1: 164, x2: 284, y2: 132, color: "yellow", beat: 1 },
            { shape: "line", x1: 284, y1: 132, x2: 220, y2: 134, color: "yellow", beat: 1 },
            { shape: "label", x: 82, y: 158, text: "Big Dipper (Saptarishi)", color: "yellow", beat: 1 },
            { shape: "line", x1: 284, y1: 132, x2: 430, y2: 52, color: "cyan", beat: 2 },
            { shape: "label", x: 365, y: 114, text: "5x Pointer Line", color: "cyan", beat: 2 },
            { shape: "circle", cx: 430, cy: 52, r: 6, color: "pink", beat: 3 },
            { shape: "circle", cx: 475, cy: 58, r: 3, color: "white", beat: 3 },
            { shape: "circle", cx: 515, cy: 70, r: 3, color: "white", beat: 3 },
            { shape: "circle", cx: 550, cy: 76, r: 3, color: "white", beat: 3 },
            { shape: "circle", cx: 590, cy: 68, r: 3, color: "white", beat: 3 },
            { shape: "circle", cx: 595, cy: 96, r: 3, color: "white", beat: 3 },
            { shape: "circle", cx: 555, cy: 98, r: 3, color: "white", beat: 3 },
            { shape: "line", x1: 430, y1: 52, x2: 475, y2: 58, color: "white", beat: 3 },
            { shape: "line", x1: 475, y1: 58, x2: 515, y2: 70, color: "white", beat: 3 },
            { shape: "line", x1: 515, y1: 70, x2: 550, y2: 76, color: "white", beat: 3 },
            { shape: "line", x1: 550, y1: 76, x2: 590, y2: 68, color: "white", beat: 3 },
            { shape: "line", x1: 590, y1: 68, x2: 595, y2: 96, color: "white", beat: 3 },
            { shape: "line", x1: 595, y1: 96, x2: 555, y2: 98, color: "white", beat: 3 },
            { shape: "line", x1: 555, y1: 98, x2: 550, y2: 76, color: "white", beat: 3 },
            { shape: "label", x: 375, y: 30, text: "Pole Star (Dhruva Tara) - North", color: "pink", beat: 3 },
            { shape: "label", x: 525, y: 122, text: "Little Dipper", color: "white", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Sec. 12.2, Activity 12.2 & Fig. 12.4",
          text: "The Big Dipper (Saptarishi, in Ursa Major) helps locate the Pole Star (Dhruva Tara), which sits at the tip of the Little Dipper's handle (Ursa Minor) and remains stationary in the North."
        },
        beats: [
          beat(
            "In Activity 12.2, face the northern horizon around 9 p.m. on a clear summer night between March and June.",
            "In Activity twelve point two, face the northern horizon around nine p.m. on a clear summer night between March and June."
          ),
          beat(
            "Spot seven bright stars shaped like a big spoon or ladle—the Big Dipper, part of Ursa Major, known in India as Saptarishi.",
            "Spot seven bright stars shaped like a big spoon or ladle—the Big Dipper, part of Ursa Major, known in India as Saptarishi."
          ),
          beat(
            "Look at the two end stars of the Big Dipper's cup and extend an imaginary straight line about five times their gap upward.",
            "Look at the two end stars of the Big Dipper's cup and extend an imaginary straight line about five times their gap upward."
          ),
          beat(
            "Your line meets the Pole Star—Dhruva Tara—at the handle tip of the Little Dipper in Ursa Minor; because it sits directly above Earth's North Pole, it appears fixed while other stars circle it, guiding ancient caravans and sailors.",
            "Your line meets the Pole Star—Dhruva Tara—at the handle tip of the Little Dipper in Ursa Minor; because it sits directly above Earth's North Pole, it appears fixed while other stars circle it, guiding ancient caravans and sailors."
          )
        ],
        cues: [
          { b: 0, text: "Face North on summer evenings" },
          { b: 1, text: "Big Dipper / Saptarishi ladle" },
          { b: 2, text: "Extend 2 cup stars 5x upward" },
          { b: 3, text: "Pole Star / Dhruva Tara = North" }
        ]
      },
      {
        id: "sci-ch12-l2-orion-sirius",
        section: "12.2",
        sectionTitle: "Locating Orion, Taurus & Sirius",
        pill: "2. Spotting Orion & Sirius",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "Activity 12.3: Using Orion's Belt as a Sky Guide",
          items: [
            { label: "1. Spot Orion's Belt", detail: "3 stars in a short line (Dec-Apr)" },
            { label: "2. Follow One Side", detail: "Points straight to bright Sirius" },
            { label: "3. Follow Opposite Side", detail: "Points to Taurus & Pleiades" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Sec. 12.2 & Activity 12.3",
          text: "Orion is best seen in India from December to April after sunset. Following the three stars of Orion's belt leads eastward to Sirius in Canis Major, the brightest star in the night sky."
        },
        beats: [
          beat(
            "In Activity 12.3, step outside after sunset between December and April to hunt for India's clearest winter constellation.",
            "In Activity twelve point three, step outside after sunset between December and April to hunt for India's clearest winter constellation."
          ),
          beat(
            "First, look for three bright stars lined up in a short straight row—that is the middle belt of the hunter Orion.",
            "First, look for three bright stars lined up in a short straight row—that is the middle belt of the hunter Orion."
          ),
          beat(
            "Second, trace an imaginary line along those three belt stars toward the east, and it points directly to Sirius—known as Lubdhaka—in Canis Major, which shines far brighter than the Pole Star.",
            "Second, trace an imaginary line along those three belt stars toward the east, and it points directly to Sirius—known as Lubdhaka—in Canis Major, which shines far brighter than the Pole Star."
          ),
          beat(
            "Third, follow the belt line in the opposite direction to reach the orange star Aldebaran in Taurus and the tight star cluster Pleiades, or Krittika.",
            "Third, follow the belt line in the opposite direction to reach the orange star Aldebaran in Taurus and the tight star cluster Pleiades, or Krittika."
          )
        ],
        cues: [
          { b: 0, text: "Best viewed Dec-Apr after sunset" },
          { b: 1, text: "Find 3 straight belt stars" },
          { b: 2, text: "Belt points to Sirius (brightest)" },
          { b: 3, text: "Opposite side: Taurus & Krittika" }
        ]
      },
      {
        id: "sci-ch12-l2-planets-venus",
        section: "12.3",
        sectionTitle: "Spotting Planets & Activity 12.4",
        pill: "3. Spotting Planets & Venus",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "How to Tell Stars from Planets",
          leftHeader: "Stars",
          rightHeader: "Planets",
          pairs: [
            { left: "Produce their own light", right: "Reflect sunlight; no own light" },
            { left: "Appear to twinkle strongly", right: "Shine with a steady glow" },
            { left: "Stay fixed in constellations", right: "Slowly wander across star sky" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Sec. 12.3 & Activity 12.4",
          text: "Mercury, Venus, Mars, Jupiter, and Saturn can be seen with the naked eye. Unlike twinkling stars, planets glow steadily. In Activity 12.4, bright Venus is spotted near the East at dawn or West at dusk."
        },
        beats: [
          beat(
            "Five planets—Mercury, Venus, Mars, Jupiter, and Saturn—are bright enough to spot without a telescope, though they shine by reflecting sunlight rather than making their own.",
            "Five planets—Mercury, Venus, Mars, Jupiter, and Saturn—are bright enough to spot without a telescope, though they shine by reflecting sunlight rather than making their own."
          ),
          beat(
            "Here is a neat stargazer trick: stars appear to twinkle sharply in our atmosphere, whereas planets glow with a calm, steady light.",
            "Here is a neat stargazer trick: stars appear to twinkle sharply in our atmosphere, whereas planets glow with a calm, steady light."
          ),
          beat(
            "In Activity 12.4, look near the eastern horizon before sunrise or the western horizon after sunset to spot dazzling Venus—nicknamed the Morning Star or Evening Star even though it is a planet.",
            "In Activity twelve point four, look near the eastern horizon before sunrise or the western horizon after sunset to spot dazzling Venus—nicknamed the Morning Star or Evening Star even though it is a planet."
          )
        ],
        cues: [
          { b: 0, text: "5 naked-eye planets reflect sunlight" },
          { b: 1, text: "Stars twinkle; planets glow steady" },
          { b: 2, text: "Activity 12.4: Venus at dawn/dusk" }
        ]
      },
      {
        id: "sci-ch12-l2-asteroids",
        section: "12.3",
        sectionTitle: "Asteroids",
        pill: "4. Asteroids & The Asteroid Belt",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "The Asteroid Belt Between Mars and Jupiter",
          marks: [
            { shape: "circle", cx: 88, cy: 105, r: 26, color: "yellow", beat: 0 },
            { shape: "label", x: 74, y: 152, text: "Sun", color: "yellow", beat: 0 },
            { shape: "line", x1: 225, y1: 26, x2: 225, y2: 184, color: "pink", beat: 1 },
            { shape: "circle", cx: 225, cy: 105, r: 10, color: "pink", beat: 1 },
            { shape: "label", x: 204, y: 142, text: "Mars", color: "pink", beat: 1 },
            { shape: "polygon", points: [[318, 48], [330, 42], [336, 54], [324, 60]], color: "white", beat: 2 },
            { shape: "polygon", points: [[358, 82], [372, 78], [376, 92], [360, 95]], color: "cyan", beat: 2 },
            { shape: "polygon", points: [[334, 130], [347, 124], [351, 138], [337, 142]], color: "white", beat: 2 },
            { shape: "polygon", points: [[392, 152], [407, 148], [409, 162], [395, 166]], color: "cyan", beat: 2 },
            { shape: "circle", cx: 390, cy: 54, r: 4, color: "white", beat: 2 },
            { shape: "circle", cx: 316, cy: 96, r: 3, color: "cyan", beat: 2 },
            { shape: "circle", cx: 404, cy: 112, r: 4, color: "white", beat: 2 },
            { shape: "label", x: 295, y: 194, text: "Asteroid Belt (Rocky Objects)", color: "cyan", beat: 2 },
            { shape: "line", x1: 520, y1: 26, x2: 520, y2: 184, color: "green", beat: 3 },
            { shape: "circle", cx: 520, cy: 105, r: 22, color: "green", beat: 3 },
            { shape: "label", x: 492, y: 150, text: "Jupiter", color: "green", beat: 3 },
            { shape: "label", x: 558, y: 105, text: "Outer Giants ->", color: "white", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Sec. 12.3 Asteroids",
          text: "Asteroids are small, irregular, rocky objects in the Solar System that revolve around the Sun. Most orbit in the asteroid belt located between the orbits of Mars and Jupiter."
        },
        beats: [
          beat(
            "Besides the Sun, eight planets, and moons, millions of smaller rocky bodies also orbit our Sun.",
            "Besides the Sun, eight planets, and moons, millions of smaller rocky bodies also orbit our Sun."
          ),
          beat(
            "Just beyond the orbit of Mars, the rocky inner region of the Solar System gives way to a wide, crowded gap before Jupiter.",
            "Just beyond the orbit of Mars, the rocky inner region of the Solar System gives way to a wide, crowded gap before Jupiter."
          ),
          beat(
            "That region holds the asteroid belt—thousands of small, irregularly shaped rocky asteroids, ranging from about 10 metres to 500 kilometres across, revolving around the Sun.",
            "That region holds the asteroid belt—thousands of small, irregularly shaped rocky asteroids, ranging from about ten metres to five hundred kilometres across, revolving around the Sun."
          ),
          beat(
            "Beyond the belt orbits giant Jupiter; occasionally small rocky fragments stray near Earth or strike moons and planets, carving impact craters.",
            "Beyond the belt orbits giant Jupiter; occasionally small rocky fragments stray near Earth or strike moons and planets, carving impact craters."
          )
        ],
        cues: [
          { b: 0, text: "Smaller rocky bodies around Sun" },
          { b: 1, text: "Wide gap past Mars's orbit" },
          { b: 2, text: "Asteroid belt (10 m to 500 km)" },
          { b: 3, text: "Between Mars & giant Jupiter" }
        ]
      },
      {
        id: "sci-ch12-l2-comets",
        section: "12.3",
        sectionTitle: "Comets",
        pill: "5. Comets & Halley's Comet",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Comets: Icy Visitors to the Inner Solar System",
          center: "Comets (Dhumaketu)",
          items: [
            { label: "Icy & Dusty Core", detail: "Made of ice, frozen gas, dust & rock" },
            { label: "Long Orbit", detail: "Visits inner Solar System briefly" },
            { label: "Glowing Tail", detail: "Ice vaporizes near the hot Sun" },
            { label: "Halley's Comet", detail: "Returns every 76 years (next 2061)" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Sec. 12.3 Comets",
          text: "Comets (Dhumaketu) are made of dust, gases, rocks, and ice. As they approach the Sun, frozen material evaporates to form a bright tail. Halley's Comet appears every 76 years."
        },
        beats: [
          beat(
            "Far out in the freezing edges of our Solar System orbit comets—also called Dhumaketu—made of ice, frozen gases, dust, and rock.",
            "Far out in the freezing edges of our Solar System orbit comets—also called Dhumaketu—made of ice, frozen gases, dust, and rock."
          ),
          beat(
            "When a comet swings close to the Sun on its stretched orbit, solar heat vaporizes its surface ice into a glowing head and a long shining tail pointing away from the Sun.",
            "When a comet swings close to the Sun on its stretched orbit, solar heat vaporizes its surface ice into a glowing head and a long shining tail pointing away from the Sun."
          ),
          beat(
            "Comets are natural celestial wonders, not bad omens; famous Halley's Comet visits Earth's skies every 76 years—last seen in 1986 and expected again around 2061 or 2062.",
            "Comets are natural celestial wonders, not bad omens; famous Halley's Comet visits Earth's skies every seventy-six years—last seen in nineteen eighty-six and expected again around twenty sixty-one or twenty sixty-two."
          )
        ],
        cues: [
          { b: 0, text: "Dhumaketu: ice, gas, dust & rock" },
          { b: 1, text: "Sun's heat creates glowing tail" },
          { b: 2, text: "Halley's Comet returns every 76 yrs" }
        ]
      },
      {
        id: "sci-ch12-l2-indian-cosmos",
        section: "12.5",
        sectionTitle: "Beyond Solar System & Indian Skies",
        pill: "6. Deep Space & Indian Astronomy",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Indian Sky Heritage & Modern Space Science",
          center: "Exploring the Cosmos",
          items: [
            { label: "Indian Sky Names", detail: "Saptarishi, Dhruva Tara, Akasha Ganga" },
            { label: "Hanle Observatory", detail: "IIA telescope site in dark Ladakh" },
            { label: "ISRO Lunar Missions", detail: "Chandrayaan-1, 2 & 3 (23 Aug)" },
            { label: "Search for Life", detail: "Studying exoplanets in galaxies" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Sec. 12.1–12.5 & Learning Further",
          text: "Indian astronomy names constellations like Saptarishi and Krittika, planets like Budha and Shani, and our galaxy Akasha Ganga. Today, IIA observatories in Hanle and ISRO's Chandrayaan missions expand our cosmic frontiers."
        },
        beats: [
          beat(
            "Across India, traditional astronomy gave memorable names to the sky—Saptarishi, Dhruva Tara, Rohini, Krittika, Lubdhaka, planets Budha through Shani, and our galaxy Akasha Ganga.",
            "Across India, traditional astronomy gave memorable names to the sky—Saptarishi, Dhruva Tara, Rohini, Krittika, Lubdhaka, planets Budha through Shani, and our galaxy Akasha Ganga."
          ),
          beat(
            "Today, modern telescopes like the Indian Institute of Astrophysics observatory at Hanle in Ladakh use dry, cloudless dark skies to peer deep into space.",
            "Today, modern telescopes like the Indian Institute of Astrophysics observatory at Hanle in Ladakh use dry, cloudless dark skies to peer deep into space."
          ),
          beat(
            "Meanwhile, ISRO's Chandrayaan missions—crowned by Chandrayaan-3's lunar South Pole landing on National Space Day—keep pushing human exploration forward.",
            "Meanwhile, ISRO's Chandrayaan missions—crowned by Chandrayaan-three's lunar South Pole landing on National Space Day—keep pushing human exploration forward."
          ),
          beat(
            "Whether visiting a planetarium, curbing light pollution, or studying distant exoplanets around other stars, curiosity connects Yangdol and Dorjay's night sky to the entire Universe.",
            "Whether visiting a planetarium, curbing light pollution, or studying distant exoplanets around other stars, curiosity connects Yangdol and Dorjay's night sky to the entire Universe."
          )
        ],
        cues: [
          { b: 0, text: "Indian names: Saptarishi to Akasha Ganga" },
          { b: 1, text: "Hanle dark-sky observatory in Ladakh" },
          { b: 2, text: "ISRO's Chandrayaan achievements" },
          { b: 3, text: "Curbing light pollution & exoplanets" }
        ]
      }
    ]
  }
};