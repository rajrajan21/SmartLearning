import { beat } from "./c6-part1-ch1-ch2.mjs";

export const SST_CH2 = {
  id: "cbse-6-social-science-oceans-and-continents",
  chapter: "oceans-and-continents",
  title: "Oceans and Continents",
  textbookRef: "NCERT Class 6 Exploring Society · Ch. 2 Oceans and Continents",
  levels: {
    "1": [
      {
        id: "sst-ch2-l1-blue-planet",
        section: "2.1",
        sectionTitle: "The Distribution of Water and Land",
        pill: "1. Earth: The Blue Planet",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Water and Land on Earth",
          marks: [
            { shape: "label", x: 180, y: 24, text: "Earth from Space: The Blue Planet", color: "white", beat: 0 },
            { shape: "rect", x: 60, y: 42, w: 600, h: 42, color: "white", beat: 0 },
            { shape: "rect", x: 60, y: 42, w: 426, h: 42, color: "cyan", beat: 1 },
            { shape: "label", x: 145, y: 106, text: "Water: ~71% (Nearly Three-Fourths)", color: "cyan", beat: 1 },
            { shape: "rect", x: 486, y: 42, w: 174, h: 42, color: "green", beat: 2 },
            { shape: "label", x: 522, y: 106, text: "Land: ~29%", color: "green", beat: 2 },
            { shape: "rect", x: 60, y: 128, w: 285, h: 60, color: "yellow", beat: 3 },
            { shape: "label", x: 74, y: 152, text: "Northern Hemisphere: More Land", color: "yellow", beat: 3 },
            { shape: "label", x: 74, y: 175, text: "Southern Hemisphere: More Water", color: "cyan", beat: 3 },
            { shape: "rect", x: 375, y: 128, w: 285, h: 60, color: "pink", beat: 3 },
            { shape: "label", x: 390, y: 152, text: "Indian Navy: Sam no Varunah", color: "pink", beat: 3 },
            { shape: "label", x: 390, y: 175, text: "Be auspicious unto us, O Varuna", color: "white", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Exploring Society · Ch. 2 Opener & Sec. 2.1",
          text: "Nearly three-fourths (~71%) of Earth's surface is covered with water, making it look blue from space. The Indian Navy's emblem carries the Vedic motto 'Sam no Varunah' ('Be auspicious unto us, O Varuna')."
        },
        beats: [
          beat(
            "Astronauts looking back at Earth from space see a glowing blue world—so our planet is fondly called the Blue Planet.",
            "Astronauts looking back at Earth from space see a glowing blue world—so our planet is fondly called the Blue Planet."
          ),
          beat(
            "Nearly three-fourths of Earth's surface—around 71 percent—is covered by vast blue oceans and water bodies.",
            "Nearly three-fourths of Earth's surface—around seventy-one percent—is covered by vast blue oceans and water bodies."
          ),
          beat(
            "Only about 29 percent of the surface rises above the sea as solid land.",
            "Only about twenty-nine percent of the surface rises above the sea as solid land."
          ),
          beat(
            "This land and water sit unevenly—the Northern Hemisphere has much more land while the Southern Hemisphere has far more water—and India's maritime heritage honours the ocean deity Varuna in the Indian Navy motto 'Sam no Varunah'.",
            "This land and water sit unevenly—the Northern Hemisphere has much more land while the Southern Hemisphere has far more water—and India's maritime heritage honours the ocean deity Varuna in the Indian Navy motto 'Sam no Varunah'."
          )
        ],
        cues: [
          { b: 0, text: "Earth looks blue from space" },
          { b: 1, text: "~71% water (nearly three-fourths)" },
          { b: 2, text: "~29% land above the sea" },
          { b: 3, text: "Hemispheres & Sam no Varunah" }
        ]
      },
      {
        id: "sst-ch2-l1-five-oceans",
        section: "2.1",
        sectionTitle: "The Oceans",
        pill: "2. The Five Interconnected Oceans",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "Earth's Five Interconnected Oceans",
          items: [
            { label: "1. Pacific & Atlantic", detail: "1st & 2nd largest; vast water highways" },
            { label: "2. Indian Ocean", detail: "Arabian Sea (W) & Bay of Bengal (E)" },
            { label: "3. Southern & Arctic", detail: "4th & 5th (smallest, polar oceans)" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Exploring Society · Sec. 2.1 & Fig. 2.1",
          text: "Earth's oceans are all connected into one global body of saline water, named in five major regions: Pacific, Atlantic, Indian, Southern (Antarctic), and Arctic Oceans."
        },
        beats: [
          beat(
            "Although world maps print five separate ocean names, no walls divide them—every ocean flows seamlessly into the next, holding salty saline water that cannot be drunk directly unlike scarce freshwater.",
            "Although world maps print five separate ocean names, no walls divide them—every ocean flows seamlessly into the next, holding salty saline water that cannot be drunk directly unlike scarce freshwater."
          ),
          beat(
            "First come the two giants: the Pacific Ocean is the largest of all, followed by the Atlantic Ocean separating the Americas from Europe and Africa.",
            "First come the two giants: the Pacific Ocean is the largest of all, followed by the Atlantic Ocean separating the Americas from Europe and Africa."
          ),
          beat(
            "Second is the Indian Ocean—bounded by Asia, Africa, and Australia—whose two northern arms embrace India: the Arabian Sea to the west and the Bay of Bengal to the east.",
            "Second is the Indian Ocean—bounded by Asia, Africa, and Australia—whose two northern arms embrace India: the Arabian Sea to the west and the Bay of Bengal to the east."
          ),
          beat(
            "Third are the two polar oceans: the Southern (or Antarctic) Ocean circling frozen Antarctica, and the Arctic Ocean, the smallest of the five around the North Pole.",
            "Third are the two polar oceans: the Southern, or Antarctic, Ocean circling frozen Antarctica, and the Arctic Ocean, the smallest of the five around the North Pole."
          )
        ],
        cues: [
          { b: 0, text: "Connected saline oceans vs freshwater" },
          { b: 1, text: "Pacific (1st) & Atlantic (2nd)" },
          { b: 2, text: "Indian Ocean: Arabian Sea & Bay of Bengal" },
          { b: 3, text: "Southern & Arctic (smallest)" }
        ]
      },
      {
        id: "sst-ch2-l1-marine-life",
        section: "2.1",
        sectionTitle: "Marine Life",
        pill: "3. Marine Flora & Fauna",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Life Beneath the Ocean Waves",
          center: "Marine Life",
          items: [
            { label: "Marine Flora", detail: "Tiny algae & leafy seaweeds" },
            { label: "Earth's Lungs", detail: "Produces over half of Earth's O2" },
            { label: "Coastal Fauna", detail: "Fish, sea turtles, dolphins, corals" },
            { label: "Deep-Sea Life", detail: "Whales & creatures in dark depths" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Exploring Society · Sec. 2.1 Marine Flora and Fauna",
          text: "Oceans teem with marine flora (tiny algae and seaweeds) and fauna (fish, dolphins, whales, and deep-sea species). Marine plants produce over half of the world's oxygen."
        },
        beats: [
          beat(
            "Far from being empty water, the oceans hold Earth's richest variety of living things—divided into marine flora and marine fauna.",
            "Far from being empty water, the oceans hold Earth's richest variety of living things—divided into marine flora and marine fauna."
          ),
          beat(
            "Marine flora—from microscopic drifting algae to giant seaweeds—use sunlight near the surface to produce more than half of the world's oxygen, earning the oceans the title 'the planet's lungs'.",
            "Marine flora—from microscopic drifting algae to giant seaweeds—use sunlight near the surface to produce more than half of the world's oxygen, earning the oceans the title 'the planet's lungs'."
          ),
          beat(
            "Marine fauna range from colourful reef fish, sea turtles, and playful dolphins in sunlit waters to giant whales and strange creatures thriving in icy, pitch-dark ocean depths.",
            "Marine fauna range from colourful reef fish, sea turtles, and playful dolphins in sunlit waters to giant whales and strange creatures thriving in icy, pitch-dark ocean depths."
          )
        ],
        cues: [
          { b: 0, text: "Rich marine flora & fauna" },
          { b: 1, text: "Algae/seaweeds make >50% oxygen" },
          { b: 2, text: "Fish, dolphins, whales & deep sea" }
        ]
      },
      {
        id: "sst-ch2-l1-oceans-disasters",
        section: "2.1",
        sectionTitle: "Oceans and Disasters",
        pill: "4. Oceans & Natural Disasters",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "Tsunamis, Cyclones & Early Warning",
          items: [
            { label: "1. Ocean Trigger", detail: "Warm-sea cyclone or seafloor quake" },
            { label: "2. Coastal Impact", detail: "High winds, floods & 2004 Tsunami" },
            { label: "3. Warning Systems", detail: "NDMA & Indian Ocean Tsunami Watch" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Exploring Society · Sec. 2.1 Oceans and Disasters",
          text: "Oceans drive rain-bearing monsoons, but also cause cyclones and tsunamis. The devastating 26 December 2004 Indian Ocean tsunami spurred India's NDMA and the Indian Ocean Tsunami Warning System."
        },
        beats: [
          beat(
            "While dark rain clouds rising from the ocean bring life-giving monsoons to India, oceans can also unleash sudden natural disasters along coasts.",
            "While dark rain clouds rising from the ocean bring life-giving monsoons to India, oceans can also unleash sudden natural disasters along coasts."
          ),
          beat(
            "First, intense cyclones spin up over warm seas with fierce winds and heavy rains, while underwater earthquakes or volcanic eruptions trigger giant, fast-moving ocean waves called tsunamis.",
            "First, intense cyclones spin up over warm seas with fierce winds and heavy rains, while underwater earthquakes or volcanic eruptions trigger giant, fast-moving ocean waves called tsunamis."
          ),
          beat(
            "Second, on 26 December 2004, a massive Indian Ocean tsunami struck 14 countries including India's Andaman & Nicobar Islands, Tamil Nadu, and Kerala, causing immense loss of life.",
            "Second, on twenty-sixth December two thousand four, a massive Indian Ocean tsunami struck fourteen countries including India's Andaman and Nicobar Islands, Tamil Nadu, and Kerala, causing immense loss of life."
          ),
          beat(
            "Third, that tragedy led India and partner nations to build the Indian Ocean Tsunami Warning System alongside India's National Disaster Management Authority (NDMA) to alert coastal towns early and save lives.",
            "Third, that tragedy led India and partner nations to build the Indian Ocean Tsunami Warning System alongside India's National Disaster Management Authority, N D M A, to alert coastal towns early and save lives."
          )
        ],
        cues: [
          { b: 0, text: "Monsoon blessings vs coastal hazards" },
          { b: 1, text: "Cyclone storms & undersea tsunamis" },
          { b: 2, text: "26 Dec 2004 Indian Ocean tsunami" },
          { b: 3, text: "NDMA & Tsunami Warning System" }
        ]
      },
      {
        id: "sst-ch2-l1-continents-counting",
        section: "2.2",
        sectionTitle: "The Continents",
        pill: "5. Continents & How We Count",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Different Ways to Count Continents",
          leftHeader: "Continent Count",
          rightHeader: "How Landmasses Are Grouped",
          pairs: [
            { left: "7 Continents (Standard)", right: "Asia, Africa, N & S America, etc." },
            { left: "6 or 5 Continents", right: "Eurasia (6); 1 America (5 rings)" },
            { left: "4 Continents (Continuous)", right: "Afro-Eurasia, Americas, Ant, Aus" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Exploring Society · Sec. 2.2 Continents & Fig. 2.3",
          text: "A continent is a large continuous expanse of land. Most widely we count seven continents—Asia, Africa, North America, South America, Antarctica, Europe, and Australia—though geographers also count 4, 5, or 6."
        },
        beats: [
          beat(
            "Rising from the world's oceans are giant expanses of continuous land called continents—yet people count them in more than one way!",
            "Rising from the world's oceans are giant expanses of continuous land called continents—yet people count them in more than one way!"
          ),
          beat(
            "Most textbooks list seven continents from largest to smallest: Asia, Africa, North America, South America, Antarctica, Europe, and Australia.",
            "Most textbooks list seven continents from largest to smallest: Asia, Africa, North America, South America, Antarctica, Europe, and Australia."
          ),
          beat(
            "However, because Europe and Asia share one continuous landmass, geologists often call them a single continent—Eurasia—making six; if North and South America are also joined as America, we get five.",
            "However, because Europe and Asia share one continuous landmass, geologists often call them a single continent—Eurasia—making six; if North and South America are also joined as America, we get five."
          ),
          beat(
            "Africa connects to Eurasia at Suez, giving four continuous landmasses (Afro-Eurasia, the Americas, Antarctica, Australia), while the five Olympic rings celebrate the five inhabited continents!",
            "Africa connects to Eurasia at Suez, giving four continuous landmasses—Afro-Eurasia, the Americas, Antarctica, and Australia—while the five Olympic rings celebrate the five inhabited continents!"
          )
        ],
        cues: [
          { b: 0, text: "Large continuous landmasses" },
          { b: 1, text: "7 continents: Asia down to Australia" },
          { b: 2, text: "Eurasia (6) & single America (5)" },
          { b: 3, text: "4 landmasses & 5 Olympic rings" }
        ]
      },
      {
        id: "sst-ch2-l1-islands-antarctica",
        section: "2.3",
        sectionTitle: "Islands & Antarctica",
        pill: "6. Islands & Frozen Antarctica",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Islands & India's Antarctic Presence",
          center: "Islands & Antarctica",
          items: [
            { label: "Greenland", detail: "World's largest island (not continent)" },
            { label: "Andaman & Nicobar", detail: "Indian islands in Bay of Bengal" },
            { label: "Lakshadweep", detail: "Indian islands in Arabian Sea" },
            { label: "Antarctic Bases", detail: "Dakshin Gangotri, Maitri, Bharati" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Exploring Society · Sec. 2.3 Islands & Antarctica",
          text: "Greenland is the largest island, while India has over 1,300 islands—chiefly Andaman & Nicobar and Lakshadweep. India operates Antarctic research stations Maitri and Bharati (after Dakshin Gangotri, 1983)."
        },
        beats: [
          beat(
            "Smaller landmasses surrounded by water on all sides are called islands—hundreds of thousands dot our oceans, with icy Greenland ranking as the world's largest island.",
            "Smaller landmasses surrounded by water on all sides are called islands—hundreds of thousands dot our oceans, with icy Greenland ranking as the world's largest island."
          ),
          beat(
            "India itself includes more than 1,300 islands! Our two main groups are the Andaman and Nicobar Islands in the Bay of Bengal and the Lakshadweep Islands in the Arabian Sea.",
            "India itself includes more than one thousand three hundred islands! Our two main groups are the Andaman and Nicobar Islands in the Bay of Bengal and the Lakshadweep Islands in the Arabian Sea."
          ),
          beat(
            "Far to the south lies Antarctica, an icy continent too cold for permanent towns; yet India began its Antarctic programme in 1981 and opened its first base, Dakshin Gangotri, in 1983.",
            "Far to the south lies Antarctica, an icy continent too cold for permanent towns; yet India began its Antarctic programme in nineteen eighty-one and opened its first base, Dakshin Gangotri, in nineteen eighty-three."
          ),
          beat(
            "Later India built two more stations, Maitri and Bharati, where scientists brave sub-zero winds to study climate change and Earth's environment.",
            "Later India built two more stations, Maitri and Bharati, where scientists brave sub-zero winds to study climate change and Earth's environment."
          )
        ],
        cues: [
          { b: 0, text: "Islands: Greenland is the largest" },
          { b: 1, text: "India's 1,300+ islands (A&N, Lakshadweep)" },
          { b: 2, text: "1983: Dakshin Gangotri in Antarctica" },
          { b: 3, text: "Maitri & Bharati polar stations" }
        ]
      }
    ],
    "2": [
      {
        id: "sst-ch2-l2-comparing-oceans",
        section: "2.1",
        sectionTitle: "Exploring Ocean Characteristics",
        pill: "1. Comparing the Five Oceans",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Relative Sizes & Features of the Five Oceans",
          marks: [
            { shape: "label", x: 145, y: 24, text: "Five Oceans Ranked by Size (Largest -> Smallest)", color: "white", beat: 0 },
            { shape: "line", x1: 150, y1: 38, x2: 150, y2: 190, color: "white", beat: 0 },
            { shape: "rect", x: 150, y: 42, w: 440, h: 22, color: "cyan", beat: 1 },
            { shape: "label", x: 38, y: 58, text: "1. Pacific", color: "cyan", beat: 1 },
            { shape: "label", x: 600, y: 58, text: "Largest", color: "cyan", beat: 1 },
            { shape: "rect", x: 150, y: 72, w: 255, h: 22, color: "green", beat: 1 },
            { shape: "label", x: 38, y: 88, text: "2. Atlantic", color: "green", beat: 1 },
            { shape: "label", x: 418, y: 88, text: "Americas <-> Europe/Africa", color: "green", beat: 1 },
            { shape: "rect", x: 150, y: 102, w: 215, h: 22, color: "yellow", beat: 2 },
            { shape: "label", x: 38, y: 118, text: "3. Indian", color: "yellow", beat: 2 },
            { shape: "label", x: 378, y: 118, text: "Named after India; 2 sea arms", color: "yellow", beat: 2 },
            { shape: "rect", x: 150, y: 132, w: 100, h: 22, color: "pink", beat: 3 },
            { shape: "label", x: 38, y: 148, text: "4. Southern", color: "pink", beat: 3 },
            { shape: "label", x: 262, y: 148, text: "Encircles icy Antarctica", color: "pink", beat: 3 },
            { shape: "rect", x: 150, y: 162, w: 62, h: 22, color: "white", beat: 3 },
            { shape: "label", x: 38, y: 178, text: "5. Arctic", color: "white", beat: 3 },
            { shape: "label", x: 224, y: 178, text: "Smallest (North Pole)", color: "white", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Exploring Society · Sec. 2.1 & Map Activity",
          text: "From largest to smallest, the five oceans are Pacific, Atlantic, Indian, Southern, and Arctic. Each borders specific continents and plays a key role in Earth's climate and trade."
        },
        beats: [
          beat(
            "If you trace a world map carefully, you see how differently the five interconnected oceans sit between the continents.",
            "If you trace a world map carefully, you see how differently the five interconnected oceans sit between the continents."
          ),
          beat(
            "The Pacific Ocean alone is larger than all continents combined, stretching between Asia, Australia, and the Americas; the Atlantic Ocean forms a long S-shaped highway between the Americas, Europe, and Africa.",
            "The Pacific Ocean alone is larger than all continents combined, stretching between Asia, Australia, and the Americas; the Atlantic Ocean forms a long S-shaped highway between the Americas, Europe, and Africa."
          ),
          beat(
            "The Indian Ocean—the only ocean named after a country—sits south of Asia between Africa and Australia, branching north into the Arabian Sea and Bay of Bengal.",
            "The Indian Ocean—the only ocean named after a country—sits south of Asia between Africa and Australia, branching north into the Arabian Sea and Bay of Bengal."
          ),
          beat(
            "At the icy bottom of the globe swirls the Southern Ocean around Antarctica, while at the far northern top lies the smallest and shallowest ocean—the Arctic Ocean.",
            "At the icy bottom of the globe swirls the Southern Ocean around Antarctica, while at the far northern top lies the smallest and shallowest ocean—the Arctic Ocean."
          )
        ],
        cues: [
          { b: 0, text: "Tracing the 5 oceans on world maps" },
          { b: 1, text: "Pacific (> all land) & Atlantic" },
          { b: 2, text: "Indian Ocean: only one named for nation" },
          { b: 3, text: "Polar Southern & smallest Arctic" }
        ]
      },
      {
        id: "sst-ch2-l2-monsoons-water-cycle",
        section: "2.1",
        sectionTitle: "Oceans, Monsoons & Water Cycle",
        pill: "2. Ocean-Continent Connections",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "How Oceans Feed Continents via the Water Cycle",
          items: [
            { label: "1. Solar Evaporation", detail: "Sun heats salty ocean water into vapour" },
            { label: "2. Monsoon Clouds", detail: "Winds blow fresh clouds over India" },
            { label: "3. Rivers & Farms", detail: "Rain refills lakes, wells & fields" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Exploring Society · Sec. 2.1 Oceans & Climate",
          text: "Even though ocean water is saline, evaporation leaves salt behind, turning ocean moisture into freshwater rain clouds. Without oceans, continents would have no monsoons and become deserts."
        },
        beats: [
          beat(
            "Even if you live hundreds of kilometres inland—say in Delhi or Bhopal—your drinking water and crops still depend on the oceans!",
            "Even if you live hundreds of kilometres inland—say in Delhi or Bhopal—your drinking water and crops still depend on the oceans!"
          ),
          beat(
            "First, the Sun's heat evaporates vast amounts of water from tropical oceans like the Indian Ocean, leaving the salt behind and lifting pure water vapour into the sky.",
            "First, the Sun's heat evaporates vast amounts of water from tropical oceans like the Indian Ocean, leaving the salt behind and lifting pure water vapour into the sky."
          ),
          beat(
            "Second, seasonal monsoon winds carry massive rain clouds northward across India's coasts, mountains, and plains.",
            "Second, seasonal monsoon winds carry massive rain clouds northward across India's coasts, mountains, and plains."
          ),
          beat(
            "Third, that rain refills rivers, ponds, underground wells, and farms—proving that without oceans regulating Earth's temperature and water cycle, continents would dry into deserts.",
            "Third, that rain refills rivers, ponds, underground wells, and farms—proving that without oceans regulating Earth's temperature and water cycle, continents would dry into deserts."
          )
        ],
        cues: [
          { b: 0, text: "Inland life still depends on oceans" },
          { b: 1, text: "Evaporation leaves salt behind" },
          { b: 2, text: "Monsoon winds carry freshwater rain" },
          { b: 3, text: "No oceans = dry desert continents" }
        ]
      },
      {
        id: "sst-ch2-l2-olympic-rings-continents",
        section: "2.2",
        sectionTitle: "The Seven Continents in Detail",
        pill: "3. Seven Continents & Olympic Rings",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Olympic Symbol & Seven Continents",
          marks: [
            { shape: "label", x: 115, y: 24, text: "Olympic Rings: 5 Inhabited Continents", color: "white", beat: 0 },
            { shape: "circle", cx: 165, cy: 80, r: 34, color: "cyan", beat: 1 },
            { shape: "circle", cx: 245, cy: 80, r: 34, color: "white", beat: 1 },
            { shape: "circle", cx: 325, cy: 80, r: 34, color: "pink", beat: 1 },
            { shape: "circle", cx: 205, cy: 116, r: 34, color: "yellow", beat: 2 },
            { shape: "circle", cx: 285, cy: 116, r: 34, color: "green", beat: 2 },
            { shape: "label", x: 78, y: 178, text: "Africa, America, Asia, Australia, Europe", color: "cyan", beat: 2 },
            { shape: "rect", x: 418, y: 38, w: 272, h: 144, color: "yellow", beat: 3 },
            { shape: "label", x: 435, y: 66, text: "7 Continents (Size Order):", color: "yellow", beat: 3 },
            { shape: "label", x: 435, y: 94, text: "1. Asia  2. Africa  3. N America", color: "white", beat: 3 },
            { shape: "label", x: 435, y: 118, text: "4. S America  5. Antarctica", color: "white", beat: 3 },
            { shape: "label", x: 435, y: 142, text: "6. Europe  7. Australia", color: "white", beat: 3 },
            { shape: "label", x: 435, y: 166, text: "(Antarctica: no permanent towns)", color: "green", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Exploring Society · Sec. 2.2 & Fig. 2.4",
          text: "The five interlocking rings of the Olympic symbol represent the five inhabited continents: Africa, America, Asia, Australia, and Europe. Antarctica has no permanent human population."
        },
        beats: [
          beat(
            "Have you noticed the five interlocking rings on the Olympic flag? They stand for unity among humanity across the continents!",
            "Have you noticed the five interlocking rings on the Olympic flag? They stand for unity among humanity across the continents!"
          ),
          beat(
            "Specifically, those five rings represent the five inhabited continents: Africa, America (combining North and South), Asia, Australia, and Europe.",
            "Specifically, those five rings represent the five inhabited continents: Africa, America, combining North and South, Asia, Australia, and Europe."
          ),
          beat(
            "In the textbook's Let's Explore map-colouring activity, you compare all seven standard continents in descending size—from huge Asia down to Africa, North America, South America, Antarctica, Europe, and compact Australia.",
            "In the textbook's Let's Explore map-colouring activity, you compare all seven standard continents in descending size—from huge Asia down to Africa, North America, South America, Antarctica, Europe, and compact Australia."
          ),
          beat(
            "Notice that Antarctica is larger than Europe and Australia, yet has no ring on the Olympic flag because extreme ice prevents permanent settlements there.",
            "Notice that Antarctica is larger than Europe and Australia, yet has no ring on the Olympic flag because extreme ice prevents permanent settlements there."
          )
        ],
        cues: [
          { b: 0, text: "Olympic flag symbol of unity" },
          { b: 1, text: "5 rings = 5 inhabited continents" },
          { b: 2, text: "7 continents ranked Asia -> Australia" },
          { b: 3, text: "Antarctica: larger than Europe/Aus" }
        ]
      },
      {
        id: "sst-ch2-l2-oceans-humanity",
        section: "2.3",
        sectionTitle: "Oceans in Culture, Trade & Defence",
        pill: "4. Indian Ocean Heritage & Trade",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "How Oceans Connect Peoples & Nations",
          center: "Oceans & Humanity",
          items: [
            { label: "Ancient Sea Routes", detail: "Trade, migrations & shared ideas" },
            { label: "Food & Livelihoods", detail: "Fishing & coastal communities" },
            { label: "Modern Lifelines", detail: "Cargo ships & undersea cables" },
            { label: "Sam no Varunah", detail: "Indian Navy guarding our seas" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Exploring Society · Sec. 2.1–2.3 Oceans & Culture",
          text: "Rather than separating continents, oceans have connected peoples for thousands of years through trade, migration, fisheries, and shared coastal cultures."
        },
        beats: [
          beat(
            "Long before aeroplanes existed, brave sailors crossed the oceans in wooden vessels—turning seas into bridges between distant continents.",
            "Long before aeroplanes existed, brave sailors crossed the oceans in wooden vessels—turning seas into bridges between distant continents."
          ),
          beat(
            "Indian Ocean trade carried spices, cotton textiles, gems, and cultural ideas to Africa, Arabia, and Southeast Asia, while coastal fisheries nourished millions of families.",
            "Indian Ocean trade carried spices, cotton textiles, gems, and cultural ideas to Africa, Arabia, and Southeast Asia, while coastal fisheries nourished millions of families."
          ),
          beat(
            "Today, giant container ships, undersea internet cables, and India's Navy—guided by 'Sam no Varunah'—depend on safe, open oceans around the Arabian Sea, Bay of Bengal, and our island chains.",
            "Today, giant container ships, undersea internet cables, and India's Navy—guided by 'Sam no Varunah'—depend on safe, open oceans around the Arabian Sea, Bay of Bengal, and our island chains."
          )
        ],
        cues: [
          { b: 0, text: "Oceans as bridges, not barriers" },
          { b: 1, text: "Ancient Indian Ocean trade & fish" },
          { b: 2, text: "Shipping, cables & Navy protection" }
        ]
      },
      {
        id: "sst-ch2-l2-india-islands-antarctica",
        section: "2.3",
        sectionTitle: "India's Polar & Island Studies",
        pill: "5. India in Antarctica & Islands",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "India's Two Major Island Groups",
          leftHeader: "Andaman & Nicobar",
          rightHeader: "Lakshadweep",
          pairs: [
            { left: "Located in the Bay of Bengal", right: "Located in the Arabian Sea" },
            { left: "East of mainland India", right: "West of mainland India" },
            { left: "Larger chain of ~572 islands", right: "Smaller group of coral islands" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Exploring Society · Sec. 2.3 & Fig. 2.5",
          text: "India's two major island groups are Andaman & Nicobar in the Bay of Bengal and Lakshadweep in the Arabian Sea. In Antarctica, Indian teams conduct peaceful scientific research at Maitri and Bharati."
        },
        beats: [
          beat(
            "Look at a map of India's coasts: to our east in the Bay of Bengal stretches the long Andaman and Nicobar island chain, while to our west in the Arabian Sea cluster the coral Lakshadweep islands.",
            "Look at a map of India's coasts: to our east in the Bay of Bengal stretches the long Andaman and Nicobar island chain, while to our west in the Arabian Sea cluster the coral Lakshadweep islands."
          ),
          beat(
            "Remember the difference between large islands and continents: Greenland is gigantic—bigger than India's ten largest states put together—yet still smaller than Australia, our smallest continent.",
            "Remember the difference between large islands and continents: Greenland is gigantic—bigger than India's ten largest states put together—yet still smaller than Australia, our smallest continent."
          ),
          beat(
            "In Antarctica too, over forty countries cooperate strictly for peaceful science; Indian expeditions starting in 1981 built Dakshin Gangotri, Maitri, and Bharati—equipped with a library and post office—to track ice sheets and climate!",
            "In Antarctica too, over forty countries cooperate strictly for peaceful science; Indian expeditions starting in nineteen eighty-one built Dakshin Gangotri, Maitri, and Bharati—equipped with a library and post office—to track ice sheets and climate!"
          )
        ],
        cues: [
          { b: 0, text: "Andaman & Nicobar vs Lakshadweep" },
          { b: 1, text: "Greenland (island) vs Australia (continent)" },
          { b: 2, text: "Peaceful science at Maitri & Bharati" }
        ]
      },
      {
        id: "sst-ch2-l2-protecting-oceans",
        section: "2.4",
        sectionTitle: "Conservation & World Oceans Day",
        pill: "6. Protecting Our Blue Planet",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Saving Our Oceans (World Oceans Day: 8 June)",
          leftHeader: "Threats to Oceans",
          rightHeader: "How We Protect Them",
          pairs: [
            { left: "Millions of tonnes of plastics", right: "Refuse single-use plastics" },
            { left: "Overfishing shrinks marine life", right: "Follow sustainable fishing" },
            { left: "Sewage & factory waste runoff", right: "Clean rivers & World Oceans Day" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Exploring Society · Sec. 2.3–2.4 Conservation",
          text: "Human activities dump millions of tonnes of plastic waste and pollution into the seas and cause overfishing. The United Nations marks World Oceans Day on 8 June to inspire global ocean protection."
        },
        beats: [
          beat(
            "Our oceans give us oxygen, rain, food, and livelihoods—yet human carelessness is putting marine ecosystems in danger.",
            "Our oceans give us oxygen, rain, food, and livelihoods—yet human carelessness is putting marine ecosystems in danger."
          ),
          beat(
            "Every year, millions of tonnes of plastic bags, bottles, and chemical waste flow down rivers into the seas, choking sea turtles and whales, while overfishing empties fish populations.",
            "Every year, millions of tonnes of plastic bags, bottles, and chemical waste flow down rivers into the seas, choking sea turtles and whales, while overfishing empties fish populations."
          ),
          beat(
            "To remind us that protecting the oceans is everyone's collective duty, the United Nations marks World Oceans Day every 8 June—encouraging us to cut plastics, support sustainable fishing, and keep coasts and rivers clean.",
            "To remind us that protecting the oceans is everyone's collective duty, the United Nations marks World Oceans Day every eighth June—encouraging us to cut plastics, support sustainable fishing, and keep coasts and rivers clean."
          )
        ],
        cues: [
          { b: 0, text: "Oceans sustain all life on Earth" },
          { b: 1, text: "Plastic waste & overfishing threats" },
          { b: 2, text: "World Oceans Day on 8 June" }
        ]
      }
    ]
  }
};