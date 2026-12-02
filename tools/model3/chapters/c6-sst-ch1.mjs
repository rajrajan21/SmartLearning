import { beat } from "./c6-part1-ch1-ch2.mjs";

export const SST_CH1 = {
  id: "cbse-6-social-science-locating-places-on-the-earth",
  chapter: "locating-places-on-the-earth",
  title: "Locating Places on the Earth",
  textbookRef: "NCERT Class 6 Exploring Society · Ch. 1 Locating Places on the Earth",
  levels: {
    "1": [
      {
        id: "sst-ch1-l1-maps-types-globes",
        section: "1.1",
        sectionTitle: "A Map and Its Components",
        pill: "1. Maps, Types & Globes",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Globe vs Flat Map",
          leftHeader: "Globe",
          rightHeader: "Flat Map",
          pairs: [
            { left: "Spherical 3D model of Earth", right: "Flat 2D drawing on paper" },
            { left: "Shows true shapes and sizes", right: "Curves stretch when flattened" },
            { left: "Bulky; hard to carry around", right: "Easy to fold, carry & zoom in" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Exploring Society · Ch. 1 Opener & Sec. 1.1",
          text: "A map is a drawing of an area of the Earth on a flat surface, and a book of maps is an atlas. Maps can be physical, political, or thematic, whereas a globe models the spherical Earth."
        },
        beats: [
          beat(
            "Around 500 CE, Indian astronomer Āryabhaṭa wrote that the Earth is spherical; to explore any city or country on it, we use maps—collected in a book called an atlas.",
            "Around five hundred C E, Indian astronomer Aryabhata wrote that the Earth is spherical; to explore any city or country on it, we use maps—collected in a book called an atlas."
          ),
          beat(
            "Geographers use three main kinds of maps: physical maps for landforms like mountains and rivers, political maps for countries, states, and capitals, and thematic maps for topics like rainfall or roads.",
            "Geographers use three main kinds of maps: physical maps for landforms like mountains and rivers, political maps for countries, states, and capitals, and thematic maps for topics like rainfall or roads."
          ),
          beat(
            "Try flattening an orange peel—it tears or stretches! Because Earth is nearly spherical, a round globe represents true shapes and sizes far better than flat paper.",
            "Try flattening an orange peel—it tears or stretches! Because Earth is nearly spherical, a round globe represents true shapes and sizes far better than flat paper."
          ),
          beat(
            "Still, flat maps are lightweight, fold easily into a pocket, and let us zoom closely into a small town—just like the small city map with a railway station, bank, school, museum, and hospital.",
            "Still, flat maps are lightweight, fold easily into a pocket, and let us zoom closely into a small town—just like the small city map with a railway station, bank, school, museum, and hospital."
          )
        ],
        cues: [
          { b: 0, text: "Aryabhata (500 CE) & atlas" },
          { b: 1, text: "Physical, political & thematic maps" },
          { b: 2, text: "Spherical globe avoids distortion" },
          { b: 3, text: "Flat maps show local city details" }
        ]
      },
      {
        id: "sst-ch1-l1-map-components",
        section: "1.1",
        sectionTitle: "Three Essential Components of a Map",
        pill: "2. Distance, Direction & Symbols",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "The Three Pillars of Every Map",
          center: "Map Components",
          items: [
            { label: "Distance (Scale)", detail: "e.g. 1 cm = 500 m or 10 km" },
            { label: "Cardinal Directions", detail: "North, East, South, West" },
            { label: "Intermediate Directions", detail: "NE, NW, SE, and SW" },
            { label: "Conventional Symbols", detail: "Standard Survey of India signs" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Exploring Society · Sec. 1.1 & Fig. 1.2",
          text: "Every useful map relies on three components: distance (represented by a scale), direction (four cardinal and four intermediate directions), and symbols (standardised in India by the Survey of India)."
        },
        beats: [
          beat(
            "To read any map accurately—like a treasure guide—you need three essential components: distance, direction, and symbols.",
            "To read any map accurately—like a treasure guide—you need three essential components: distance, direction, and symbols."
          ),
          beat(
            "First, distance uses a scale—for example, 1 centimetre on paper standing for 500 metres on a town map, or 100 kilometres on a country map—so real ground distances shrink proportionally.",
            "First, distance uses a scale—for example, one centimetre on paper standing for five hundred metres on a town map, or one hundred kilometres on a country map—so real ground distances shrink proportionally."
          ),
          beat(
            "Second, direction relies on four cardinal directions—North, East, South, and West—plus four intermediate ones: Northeast, Northwest, Southeast, and Southwest, guided by a North arrow.",
            "Second, direction relies on four cardinal directions—North, East, South, and West—plus four intermediate ones: Northeast, Northwest, Southeast, and Southwest, guided by a North arrow."
          ),
          beat(
            "Third, because there is no space to draw full buildings or tracks, maps use standard symbols fixed in India by the Survey of India for railway lines, roads, rivers, ponds, post offices, and forests.",
            "Third, because there is no space to draw full buildings or tracks, maps use standard symbols fixed in India by the Survey of India for railway lines, roads, rivers, ponds, post offices, and forests."
          )
        ],
        cues: [
          { b: 0, text: "3 map pillars: Distance, Direction, Symbols" },
          { b: 1, text: "Scale shrinks real ground distance" },
          { b: 2, text: "4 cardinal + 4 intermediate directions" },
          { b: 3, text: "Survey of India standard symbols" }
        ]
      },
      {
        id: "sst-ch1-l1-coordinates-grid",
        section: "1.2",
        sectionTitle: "Understanding Coordinates",
        pill: "3. Coordinates & Global Grid",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "How a Grid Pinpoints Any Location",
          marks: [
            { shape: "label", x: 70, y: 22, text: "Grid Analogy (Market / Chessboard)", color: "white", beat: 0 },
            { shape: "rect", x: 70, y: 36, w: 200, h: 140, color: "cyan", beat: 0 },
            { shape: "line", x1: 120, y1: 36, x2: 120, y2: 176, color: "yellow", beat: 1 },
            { shape: "line", x1: 170, y1: 36, x2: 170, y2: 176, color: "yellow", beat: 1 },
            { shape: "line", x1: 220, y1: 36, x2: 220, y2: 176, color: "yellow", beat: 1 },
            { shape: "label", x: 90, y: 194, text: "A", color: "yellow", beat: 1 },
            { shape: "label", x: 140, y: 194, text: "B", color: "yellow", beat: 1 },
            { shape: "label", x: 190, y: 194, text: "C", color: "yellow", beat: 1 },
            { shape: "label", x: 240, y: 194, text: "D", color: "yellow", beat: 1 },
            { shape: "line", x1: 70, y1: 71, x2: 270, y2: 71, color: "green", beat: 2 },
            { shape: "line", x1: 70, y1: 106, x2: 270, y2: 106, color: "green", beat: 2 },
            { shape: "line", x1: 70, y1: 141, x2: 270, y2: 141, color: "green", beat: 2 },
            { shape: "label", x: 48, y: 58, text: "1", color: "green", beat: 2 },
            { shape: "label", x: 48, y: 93, text: "2", color: "green", beat: 2 },
            { shape: "label", x: 48, y: 128, text: "3", color: "green", beat: 2 },
            { shape: "label", x: 48, y: 163, text: "4", color: "green", beat: 2 },
            { shape: "rect", x: 170, y: 106, w: 50, h: 35, color: "pink", beat: 3 },
            { shape: "circle", cx: 195, cy: 123, r: 6, color: "pink", beat: 3 },
            { shape: "label", x: 315, y: 74, text: "Exact Spot = (Column C, Row 3)", color: "pink", beat: 3 },
            { shape: "label", x: 315, y: 108, text: "On Earth = (Latitude, Longitude)", color: "cyan", beat: 3 },
            { shape: "label", x: 315, y: 142, text: "Two crossing lines pinpoint anywhere", color: "white", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Exploring Society · Sec. 1.2 Mapping the Earth & Coordinates",
          text: "Just as rows and shop numbers in a market or letters and numbers on a chessboard locate a square, latitude and longitude serve as Earth's coordinates."
        },
        beats: [
          beat(
            "Imagine meeting a friend in a huge market: telling them the row and shop number gets you there right away—those two clues are coordinates.",
            "Imagine meeting a friend in a huge market: telling them the row and shop number gets you there right away—those two clues are coordinates."
          ),
          beat(
            "On a chessboard, vertical columns marked by letters A, B, C, D tell you how far left or right a square sits.",
            "On a chessboard, vertical columns marked by letters A, B, C, D tell you how far left or right a square sits."
          ),
          beat(
            "Horizontal rows numbered 1, 2, 3, 4 tell you how far up or down to look.",
            "Horizontal rows numbered one, two, three, four tell you how far up or down to look."
          ),
          beat(
            "Where Column C crosses Row 3, you pinpoint square C3 immediately; on a globe, crossing lines of latitude and longitude form a grid that pinpoints any place on Earth!",
            "Where Column C crosses Row three, you pinpoint square C three immediately; on a globe, crossing lines of latitude and longitude form a grid that pinpoints any place on Earth!"
          )
        ],
        cues: [
          { b: 0, text: "Market row + shop number = coordinates" },
          { b: 1, text: "Vertical columns (A, B, C, D)" },
          { b: 2, text: "Horizontal rows (1, 2, 3, 4)" },
          { b: 3, text: "Grid intersection pinpoints Earth" }
        ]
      },
      {
        id: "sst-ch1-l1-latitudes-climate",
        section: "1.3",
        sectionTitle: "Latitudes",
        pill: "4. Latitudes & Climate Zones",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Parallels of Latitude & Climate Zones",
          marks: [
            { shape: "circle", cx: 175, cy: 105, r: 82, color: "cyan", beat: 0 },
            { shape: "label", x: 130, y: 16, text: "90 N (North Pole)", color: "white", beat: 0 },
            { shape: "label", x: 130, y: 202, text: "90 S (South Pole)", color: "white", beat: 0 },
            { shape: "line", x1: 93, y1: 105, x2: 257, y2: 105, color: "pink", beat: 1 },
            { shape: "label", x: 278, y: 109, text: "0 deg Equator -> Torrid (Hot)", color: "pink", beat: 1 },
            { shape: "line", x1: 100, y1: 72, x2: 250, y2: 72, color: "yellow", beat: 2 },
            { shape: "line", x1: 100, y1: 138, x2: 250, y2: 138, color: "yellow", beat: 2 },
            { shape: "label", x: 278, y: 76, text: "23.5 N Tropic of Cancer | Temperate", color: "yellow", beat: 2 },
            { shape: "label", x: 278, y: 142, text: "23.5 S Tropic of Capricorn | Temperate", color: "yellow", beat: 2 },
            { shape: "line", x1: 128, y1: 38, x2: 222, y2: 38, color: "green", beat: 3 },
            { shape: "line", x1: 128, y1: 172, x2: 222, y2: 172, color: "green", beat: 3 },
            { shape: "label", x: 278, y: 42, text: "66.5 N Arctic Circle -> Frigid (Cold)", color: "green", beat: 3 },
            { shape: "label", x: 278, y: 176, text: "66.5 S Antarctic Circle -> Frigid (Cold)", color: "green", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Exploring Society · Sec. 1.3 Latitudes & Climate",
          text: "Parallels of latitude run parallel to the Equator (0°), up to 90°N and 90°S at the poles. Latitude strongly shapes climate: torrid near the Equator, temperate in mid-latitudes, and frigid near the poles."
        },
        beats: [
          beat(
            "As Earth spins, its top and bottom fixed points are the North Pole at 90 degrees North and South Pole at 90 degrees South.",
            "As Earth spins, its top and bottom fixed points are the North Pole at ninety degrees North and South Pole at ninety degrees South."
          ),
          beat(
            "Halfway between the poles runs the Equator at 0 degrees—the largest circle, splitting Earth into Northern and Southern Hemispheres, where the climate is hot or torrid.",
            "Halfway between the poles runs the Equator at zero degrees—the largest circle, splitting Earth into Northern and Southern Hemispheres, where the climate is hot or torrid."
          ),
          beat(
            "Parallel circles shrink toward the poles; key markers are the Tropic of Cancer at 23.5°N and Tropic of Capricorn at 23.5°S, beyond which moderate temperate zones begin.",
            "Parallel circles shrink toward the poles; key markers are the Tropic of Cancer at twenty-three point five degrees North and Tropic of Capricorn at twenty-three point five degrees South, beyond which moderate temperate zones begin."
          ),
          beat(
            "Still closer to the poles lie the Arctic Circle at 66.5°N and Antarctic Circle at 66.5°S, leading into the freezing frigid zones.",
            "Still closer to the poles lie the Arctic Circle at sixty-six point five degrees North and Antarctic Circle at sixty-six point five degrees South, leading into the freezing frigid zones."
          )
        ],
        cues: [
          { b: 0, text: "North Pole (90N) & South Pole (90S)" },
          { b: 1, text: "Equator 0 deg: N & S Hemispheres" },
          { b: 2, text: "23.5N/S Tropics & Temperate zone" },
          { b: 3, text: "66.5N/S Circles & Frigid zone" }
        ]
      },
      {
        id: "sst-ch1-l1-longitudes-prime",
        section: "1.4",
        sectionTitle: "Longitudes",
        pill: "5. Longitudes & Prime Meridian",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Latitudes vs Longitudes",
          leftHeader: "Parallels of Latitude",
          rightHeader: "Meridians of Longitude",
          pairs: [
            { left: "Run East-West parallel to 0 deg", right: "Run North-South pole to pole" },
            { left: "Full circles; shrink at poles", right: "Half-circles; all equal length" },
            { left: "Measure N/S from Equator (0-90)", right: "Measure E/W from 0 deg to 180 deg" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Exploring Society · Sec. 1.4 Longitudes & Fig. 1.4",
          text: "Meridians of longitude are equal-length half-circles running from the North Pole to the South Pole. The 0° Prime Meridian at Greenwich divides Earth into Eastern and Western Hemispheres up to 180°."
        },
        beats: [
          beat(
            "Knowing latitude alone is not enough—places along the same circle can sit across the globe, so we also draw half-circles from pole to pole called meridians of longitude.",
            "Knowing latitude alone is not enough—places along the same circle can sit across the globe, so we also draw half-circles from pole to pole called meridians of longitude."
          ),
          beat(
            "Unlike shrinking parallels of latitude, all meridians are equal in length; the international 0° Prime Meridian passes through Greenwich in London, splitting Earth into Eastern and Western Hemispheres.",
            "Unlike shrinking parallels of latitude, all meridians are equal in length; the international zero degree Prime Meridian passes through Greenwich in London, splitting Earth into Eastern and Western Hemispheres."
          ),
          beat(
            "Longitudes run eastward from 0° to 180°E and westward from 0° to 180°W—and because 180°E and 180°W meet on the exact opposite side of Earth, that line is written simply as 180°.",
            "Longitudes run eastward from zero degrees to one hundred eighty degrees East and westward from zero degrees to one hundred eighty degrees West—and because one hundred eighty East and one hundred eighty West meet on the exact opposite side of Earth, that line is written simply as one hundred eighty degrees."
          )
        ],
        cues: [
          { b: 0, text: "Equal half-circles from pole to pole" },
          { b: 1, text: "0 deg Prime Meridian (Greenwich)" },
          { b: 2, text: "180E and 180W meet at 180 deg" }
        ]
      },
      {
        id: "sst-ch1-l1-longitude-time-ist",
        section: "1.5",
        sectionTitle: "Understanding Time Zones",
        pill: "6. Rotation, IST & Time Zones",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "How Longitude Creates Time & IST",
          items: [
            { label: "1. Earth Spins 360°", detail: "1 full rotation every 24 hours" },
            { label: "2. 15° = 1 Hour", detail: "Each 1° longitude shifts 4 minutes" },
            { label: "3. India's IST (82.5°E)", detail: "82.5 × 4 min = GMT + 5h 30m" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Exploring Society · Sec. 1.5 & Fig. 1.7",
          text: "Earth rotates 360° in 24 hours (15° per hour, or 4 minutes per 1°). India adopts a single Indian Standard Time (IST) along 82.5°E, which is 5 hours 30 minutes ahead of Greenwich Mean Time (GMT)."
        },
        beats: [
          beat(
            "Have you wondered why a cricket match at noon in London appears on Indian television at 5:30 p.m.? The secret lies in Earth's rotation!",
            "Have you wondered why a cricket match at noon in London appears on Indian television at five thirty p.m.? The secret lies in Earth's rotation!"
          ),
          beat(
            "First, Earth spins from west to east through a full 360 degrees every 24 hours, so different longitudes face the Sun at different times.",
            "First, Earth spins from west to east through a full three hundred sixty degrees every twenty-four hours, so different longitudes face the Sun at different times."
          ),
          beat(
            "Second, dividing 360° by 24 hours gives 15° per hour—which means every 1° of longitude shifts local solar time by 4 minutes.",
            "Second, dividing three hundred sixty degrees by twenty-four hours gives fifteen degrees per hour—which means every one degree of longitude shifts local solar time by four minutes."
          ),
          beat(
            "Third, rather than letting every city follow its own local time, India uses one Indian Standard Time at 82.5°E: multiplying 82.5 by 4 gives 330 minutes, so IST is GMT plus 5 hours 30 minutes.",
            "Third, rather than letting every city follow its own local time, India uses one Indian Standard Time at eighty-two point five degrees East: multiplying eighty-two point five by four gives three hundred thirty minutes, so I S T is G M T plus five hours thirty minutes."
          )
        ],
        cues: [
          { b: 0, text: "Rotation links longitude to time" },
          { b: 1, text: "360 degrees in 24 hours (W -> E)" },
          { b: 2, text: "15 deg = 1 hr; 1 deg = 4 minutes" },
          { b: 3, text: "IST at 82.5E = GMT + 5h 30m" }
        ]
      }
    ],
    "2": [
      {
        id: "sst-ch1-l2-compass-symbols",
        section: "1.1",
        sectionTitle: "Let's Explore: Reading a Map",
        pill: "1. Reading City & Local Maps",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Compass Rose, Scale & Survey of India Symbols",
          marks: [
            { shape: "label", x: 75, y: 20, text: "8-Point Compass Rose & Map Legend", color: "white", beat: 0 },
            { shape: "circle", cx: 155, cy: 105, r: 66, color: "cyan", beat: 0 },
            { shape: "line", x1: 155, y1: 42, x2: 155, y2: 168, color: "yellow", beat: 1 },
            { shape: "line", x1: 92, y1: 105, x2: 218, y2: 105, color: "yellow", beat: 1 },
            { shape: "label", x: 151, y: 34, text: "N", color: "yellow", beat: 1 },
            { shape: "label", x: 151, y: 185, text: "S", color: "yellow", beat: 1 },
            { shape: "label", x: 74, y: 109, text: "W", color: "yellow", beat: 1 },
            { shape: "label", x: 224, y: 109, text: "E", color: "yellow", beat: 1 },
            { shape: "line", x1: 112, y1: 62, x2: 198, y2: 148, color: "green", beat: 2 },
            { shape: "line", x1: 112, y1: 148, x2: 198, y2: 62, color: "green", beat: 2 },
            { shape: "label", x: 85, y: 54, text: "NW", color: "green", beat: 2 },
            { shape: "label", x: 204, y: 54, text: "NE", color: "green", beat: 2 },
            { shape: "label", x: 85, y: 164, text: "SW", color: "green", beat: 2 },
            { shape: "label", x: 204, y: 164, text: "SE", color: "green", beat: 2 },
            { shape: "rect", x: 295, y: 34, w: 390, h: 146, color: "white", beat: 3 },
            { shape: "label", x: 315, y: 60, text: "Scale: e.g. 1 cm = 500 m (Fig. 1.1)", color: "cyan", beat: 3 },
            { shape: "label", x: 315, y: 92, text: "Survey of India Symbols (Fig. 1.2):", color: "yellow", beat: 3 },
            { shape: "label", x: 315, y: 120, text: "Broad/Metre Railway, Road, River", color: "white", beat: 3 },
            { shape: "label", x: 315, y: 148, text: "School, Temple, PO, Hospital", color: "green", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Exploring Society · Fig. 1.1, Fig. 1.2 & Let's Explore",
          text: "On the small city map (Fig. 1.1), students trace routes from the railway station to the bank, market, and hospital using the North arrow, scale bar, and Survey of India symbols."
        },
        beats: [
          beat(
            "Imagine stepping off a train in Fig. 1.1's small city map and needing directions to the bank, school, museum, or hospital.",
            "Imagine stepping off a train in Figure one point one's small city map and needing directions to the bank, school, museum, or hospital."
          ),
          beat(
            "You first check the compass arrows at the top right: North points up, South down, East right, and West left.",
            "You first check the compass arrows at the top right: North points up, South down, East right, and West left."
          ),
          beat(
            "When a road angles diagonally—like from the bank toward the market—intermediate directions NW, NE, SW, and SE describe the exact turn.",
            "When a road angles diagonally—like from the bank toward the market—intermediate directions Northwest, Northeast, Southwest, and Southeast describe the exact turn."
          ),
          beat(
            "Finally, you measure with the scale bar (500 m per unit) and spot blue water for the lake or Survey of India symbols for railways, post offices, and schools when sketching your own locality map.",
            "Finally, you measure with the scale bar, five hundred metres per unit, and spot blue water for the lake or Survey of India symbols for railways, post offices, and schools when sketching your own locality map."
          )
        ],
        cues: [
          { b: 0, text: "Tracing routes on Fig. 1.1 map" },
          { b: 1, text: "Cardinal directions: N, S, E, W" },
          { b: 2, text: "Diagonals: NE, NW, SE, SW" },
          { b: 3, text: "Scale bar & Survey of India legend" }
        ]
      },
      {
        id: "sst-ch1-l2-globe-vs-projection",
        section: "1.2",
        sectionTitle: "Mapping the Earth",
        pill: "2. Orange-Peel Test & Projections",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "From 3D Sphere to 2D Paper",
          items: [
            { label: "1. Spherical Earth", detail: "Slightly flattened at the poles" },
            { label: "2. Flattening Problem", detail: "Orange peel tears or stretches" },
            { label: "3. Choosing Wisely", detail: "Globe for accuracy; map for detail" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Exploring Society · Sec. 1.2 Mapping the Earth",
          text: "Because the Earth is nearly spherical, its curved surface cannot be flattened onto paper without some distortion—just like trying to flatten an orange peel."
        },
        beats: [
          beat(
            "Why do geography classrooms keep both a round globe on the desk and flat maps on the wall?",
            "Why do geography classrooms keep both a round globe on the desk and flat maps on the wall?"
          ),
          beat(
            "First, Earth is nearly spherical—slightly flattened at the North and South Poles—so a globe matches its true 3D curve.",
            "First, Earth is nearly spherical—slightly flattened at the North and South Poles—so a globe matches its true three-D curve."
          ),
          beat(
            "Second, flattening a sphere onto paper acts like pressing an orange peel flat: edges split or stretch, especially near the poles.",
            "Second, flattening a sphere onto paper acts like pressing an orange peel flat: edges split or stretch, especially near the poles."
          ),
          beat(
            "Third, we choose our tool by need: a globe for true continent shapes and global air routes, and a flat map when carrying an atlas or zooming into a single village.",
            "Third, we choose our tool by need: a globe for true continent shapes and global air routes, and a flat map when carrying an atlas or zooming into a single village."
          )
        ],
        cues: [
          { b: 0, text: "Why we need both globes & maps" },
          { b: 1, text: "Earth is spherical (flat at poles)" },
          { b: 2, text: "Orange-peel flattening distortion" },
          { b: 3, text: "Globe = true shape; map = detail" }
        ]
      },
      {
        id: "sst-ch1-l2-coordinates-practice",
        section: "1.3",
        sectionTitle: "Combining Latitude and Longitude",
        pill: "3. Pinpointing Places by Coordinates",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "What Latitude vs Longitude Tells Us",
          leftHeader: "Latitude Effect",
          rightHeader: "Longitude Effect",
          pairs: [
            { left: "Measures North or South of 0 deg", right: "Measures East or West of 0 deg" },
            { left: "Controls climate (Torrid-Frigid)", right: "Determines local solar time" },
            { left: "Delhi 29N & Bluru 13N differ", right: "Both near 77E share local time" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Exploring Society · Sec. 1.3–1.5 & Exercises",
          text: "Every point on Earth has a unique (latitude, longitude) coordinate pair. Cities sharing nearly the same longitude (like Delhi and Bengaluru near 77°E) share the same local time even at different latitudes."
        },
        beats: [
          beat(
            "Combining latitude and longitude gives every city on Earth a unique address—for instance, India stretches roughly from 8°N to 37°N and 68°E to 97°E.",
            "Combining latitude and longitude gives every city on Earth a unique address—for instance, India stretches roughly from eight degrees North to thirty-seven degrees North, and sixty-eight degrees East to ninety-seven degrees East."
          ),
          beat(
            "Consider a classic textbook puzzle: Delhi sits around 29°N, 77°E while Bengaluru sits around 13°N, 77°E—what is the difference in their local solar time?",
            "Consider a classic textbook puzzle: Delhi sits around twenty-nine degrees North, seventy-seven degrees East while Bengaluru sits around thirteen degrees North, seventy-seven degrees East—what is the difference in their local solar time?"
          ),
          beat(
            "Zero difference! Because both cities share nearly the 77°E meridian, the Sun crosses overhead at almost the same moment—yet Bengaluru is warmer year-round because its lower latitude sits closer to the Equator.",
            "Zero difference! Because both cities share nearly the seventy-seven degrees East meridian, the Sun crosses overhead at almost the same moment—yet Bengaluru is warmer year-round because its lower latitude sits closer to the Equator."
          )
        ],
        cues: [
          { b: 0, text: "India: ~8N-37N and ~68E-97E" },
          { b: 1, text: "Delhi (29N, 77E) vs Bengaluru (13N, 77E)" },
          { b: 2, text: "Same longitude = same local time" }
        ]
      },
      {
        id: "sst-ch1-l2-madhya-rekha",
        section: "1.4",
        sectionTitle: "The Ujjayini Meridian",
        pill: "4. India's Ancient Madhya Rekha",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Ujjayini: India's Ancient Prime Meridian",
          center: "Madhya Rekha",
          items: [
            { label: "Meaning", detail: "\"Middle line\" (India's 0° meridian)" },
            { label: "Ujjayini (Ujjain)", detail: "Ancient astronomy hub in MP" },
            { label: "Varahamihira", detail: "Famous astronomer ~1,500 yrs ago" },
            { label: "Astronomical Texts", detail: "Reference line for Indian longitudes" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Exploring Society · Sec. 1.4 & Fig. 1.5",
          text: "Centuries before Greenwich was chosen internationally, India's own prime meridian—Madhya Rekha (middle line)—passed through Ujjayini (today's Ujjain), where the famous astronomer Varahamihira lived around 1,500 years ago."
        },
        beats: [
          beat(
            "Long before the world agreed on Greenwich in London as the 0° Prime Meridian, ancient Indian astronomers already used their own reference meridian.",
            "Long before the world agreed on Greenwich in London as the zero degree Prime Meridian, ancient Indian astronomers already used their own reference meridian."
          ),
          beat(
            "It was called Madhya Rekha—literally the middle line—and passed through the historic city of Ujjayini, modern Ujjain in Madhya Pradesh, a celebrated centre of astronomy.",
            "It was called Madhya Rekha—literally the middle line—and passed through the historic city of Ujjayini, modern Ujjain in Madhya Pradesh, a celebrated centre of astronomy."
          ),
          beat(
            "Famous scholar Varahamihira worked in Ujjayini about 1,500 years ago, and Indian texts measured whether cities lay east or west of Madhya Rekha—showing how ancient India mastered global coordinates.",
            "Famous scholar Varahamihira worked in Ujjayini about one thousand five hundred years ago, and Indian texts measured whether cities lay east or west of Madhya Rekha—showing how ancient India mastered global coordinates."
          )
        ],
        cues: [
          { b: 0, text: "India's meridian before Greenwich" },
          { b: 1, text: "Madhya Rekha through Ujjayini (Ujjain)" },
          { b: 2, text: "Varahamihira & Indian astronomy" }
        ]
      },
      {
        id: "sst-ch1-l2-time-zone-math",
        section: "1.5",
        sectionTitle: "Calculating Local & World Time",
        pill: "5. Solving Time Zone Problems",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "World Time Zones Around 0° GMT",
          items: [
            { label: "1. West of 0° (Subtract)", detail: "15°W = -1 hr; 30°W = -2 hr" },
            { label: "2. Prime Meridian 0°", detail: "Reference Greenwich Mean Time" },
            { label: "3. East of 0° (Add)", detail: "15°E = +1 hr; IST 82.5°E = +5:30" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Exploring Society · Sec. 1.5 & Fig. 1.8",
          text: "Moving eastward from 0°, local time increases by 1 hour every 15°; moving westward, it decreases by 1 hour every 15°. Very wide countries like Russia, Canada, and the USA maintain multiple time zones."
        },
        beats: [
          beat(
            "Because Earth spins from west to east, eastern places greet sunrise earlier—so going east adds time, and going west subtracts time.",
            "Because Earth spins from west to east, eastern places greet sunrise earlier—so going east adds time, and going west subtracts time."
          ),
          beat(
            "First, heading west from 0° GMT at 12 noon: at 15°W it is 11:00 a.m. (minus 1 hour), and at 30°W it is 10:00 a.m. (minus 2 hours).",
            "First, heading west from zero degrees G M T at twelve noon: at fifteen degrees West it is eleven a.m., minus one hour, and at thirty degrees West it is ten a.m., minus two hours."
          ),
          beat(
            "Second, heading east from 0° GMT at 12 noon: at 15°E it is 1:00 p.m., at 30°E it is 2:00 p.m., and in India at 82.5°E it is 5:30 p.m.",
            "Second, heading east from zero degrees G M T at twelve noon: at fifteen degrees East it is one p.m., at thirty degrees East it is two p.m., and in India at eighty-two point five degrees East it is five thirty p.m."
          ),
          beat(
            "Third, while India keeps one IST clock across 68°E to 97°E, vast east-west nations like Russia (11 time zones), Canada, and the USA divide their territory into multiple standard time zones.",
            "Third, while India keeps one I S T clock across sixty-eight East to ninety-seven East, vast east-west nations like Russia, with eleven time zones, Canada, and the U S A divide their territory into multiple standard time zones."
          )
        ],
        cues: [
          { b: 0, text: "East = ahead (+); West = behind (-)" },
          { b: 1, text: "15W (-1 hr), 30W (-2 hr)" },
          { b: 2, text: "15E (+1 hr), IST 82.5E (+5h 30m)" },
          { b: 3, text: "Russia (11), Canada & USA zones" }
        ]
      },
      {
        id: "sst-ch1-l2-international-date-line",
        section: "1.5",
        sectionTitle: "The International Date Line",
        pill: "6. Crossing the International Date Line",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Crossing 180° — International Date Line",
          leftHeader: "Cross IDL West -> East",
          rightHeader: "Cross IDL East -> West",
          pairs: [
            { left: "Travel from Asia toward USA", right: "Travel from USA toward Asia" },
            { left: "Subtract one calendar day", right: "Add one calendar day" },
            { left: "Monday becomes Sunday", right: "Sunday becomes Monday" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Exploring Society · Sec. 1.5 International Date Line",
          text: "Opposite the Prime Meridian, near 180° longitude in the Pacific Ocean, runs the International Date Line. Crossing it from west to east subtracts a day, while crossing from east to west adds a day."
        },
        beats: [
          beat(
            "Look at 180° longitude on the far side of the globe: at +180°E you are 12 hours ahead of GMT, while at -180°W you are 12 hours behind—a full 24-hour day apart on the exact same line!",
            "Look at one hundred eighty degrees longitude on the far side of the globe: at plus twelve hours East you are twelve hours ahead of G M T, while at minus twelve hours West you are twelve hours behind—a full twenty-four-hour day apart on the exact same line!"
          ),
          beat(
            "Therefore, 180° longitude in the Pacific Ocean serves as the International Date Line, zigzagging gently around island countries so neighbours do not sit on two different dates.",
            "Therefore, one hundred eighty degrees longitude in the Pacific Ocean serves as the International Date Line, zigzagging gently around island countries so neighbours do not sit on two different dates."
          ),
          beat(
            "Cross it going eastward (from Asia toward the USA) and you subtract a day—say Monday back to Sunday—while crossing westward (USA toward Asia) adds a day, tying maps, coordinates, and global clocks together.",
            "Cross it going eastward, from Asia toward the U S A, and you subtract a day—say Monday back to Sunday—while crossing westward, from U S A toward Asia, adds a day, tying maps, coordinates, and global clocks together."
          )
        ],
        cues: [
          { b: 0, text: "+12 hr and -12 hr meet at 180 deg" },
          { b: 1, text: "IDL zigzags in the Pacific Ocean" },
          { b: 2, text: "West->East: -1 day | East->West: +1 day" }
        ]
      }
    ]
  }
};