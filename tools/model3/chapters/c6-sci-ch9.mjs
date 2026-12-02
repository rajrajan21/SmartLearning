import { beat } from "./c6-part1-ch1-ch2.mjs";

export const SCI_CH9 = {
  id: "cbse-6-science-methods-of-separation-in-everyday-life",
  chapter: "methods-of-separation-in-everyday-life",
  title: "Methods of Separation in Everyday Life",
  textbookRef: "NCERT Class 6 Curiosity · Ch. 9 Methods of Separation in Everyday Life",
  levels: {
    "1": [
      {
        id: "l1-mixtures-and-handpicking",
        section: "9.1",
        sectionTitle: "Mixtures and Handpicking",
        pill: "1. Mixtures & Handpicking",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Mixtures & When Handpicking Works",
          center: "Handpicking",
          items: [
            { label: "Why Separate?", detail: "Remove stones or get useful parts" },
            { label: "Property Used", detail: "Difference in size, colour, shape" },
            { label: "Quantity Rule", detail: "Works best for small quantities" },
            { label: "Daily Examples", detail: "Stones in dal, pepper in pulao" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Ch. 9 Opening & Handpicking (pp. 163–164)",
          text: "When two or more substances are mixed together, we get a mixture. We separate mixtures either to remove unwanted/harmful parts (like small stones in wheat or rice) or to obtain useful components. Handpicking works when impurities are visibly different in size, colour, or shape and present in small quantities."
        },
        beats: [
          beat(
            "Malli and Valli begin their Bharat ki Yatra at Nani's house in Haryana. In the courtyard, Mami and Mama are picking small stones and husk out of freshly harvested grains.",
            "Malli and Valli begin their Bharat ki Yatra at Nani's house in Haryana. In the courtyard, Mami and Mama are picking small stones and husk out of freshly harvested grains."
          ),
          beat(
            "Grains with stones or husk form a mixture—two or more substances mixed together. Why do we separate mixtures? Either to remove unwanted, harmful pieces so food is safe to cook, or to collect two useful things separately!",
            "Grains with stones or husk form a mixture, which means two or more substances mixed together. Why do we separate mixtures? Either to remove unwanted, harmful pieces so food is safe to cook, or to collect useful things separately."
          ),
          beat(
            "At lunch, Malli picks whole black peppercorns off his vegetable pulao, and Valli teases him: 'Nice handpicking!' (Though Nani reminds him black pepper is healthy!) Picking unwanted pieces directly by hand is called HANDPICKING.",
            "At lunch, Malli picks whole black peppercorns off his vegetable pulao, and Valli teases him: Nice handpicking! Picking unwanted pieces directly by hand is called handpicking."
          ),
          beat(
            "When does handpicking work? Only when particles differ clearly in size, colour, or shape, and the unwanted pieces are in small quantity—try Nani's challenge of picking stones with your eyes closed and you'll see why sight matters!",
            "When does handpicking work? Only when particles differ clearly in size, colour, or shape, and the unwanted pieces are in small quantity."
          )
        ],
        cues: [
          { b: 0, text: "Haryana courtyard: removing stones & husk to make grain fit for cooking" },
          { b: 1, text: "Mixture = 2+ substances together; separate to remove junk or gain useful parts" },
          { b: 2, text: "Handpicking: stones from rice/wheat, black pepper from pulao" },
          { b: 3, text: "Basis: clear difference in size, colour, shape + small quantity" }
        ]
      },
      {
        id: "l1-threshing-grains-stalks",
        section: "9.2",
        sectionTitle: "Threshing",
        pill: "2. Threshing (Grains from Stalks)",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "Threshing: Freeing Grains from Harvested Stalks",
          items: [
            { label: "1. Dry Stalks", detail: "Harvested wheat stalks dried in sunlight" },
            { label: "2. Beat Stalks", detail: "Farmers beat bundles on log / use threshers" },
            { label: "3. Loose Grains", detail: "Grains separate, mixed with light husk" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Threshing (p. 164)",
          text: "After harvesting wheat or paddy, farmers dry the stalks in the sun and beat the bundles on a wooden log or hard surface to loosen the attached grains. Separating grains from harvested stalks is called threshing."
        },
        beats: [
          beat(
            "Later in the day, Mama takes Malli and Valli to the wheat fields, where bundles of harvested stalks are drying in the bright Haryana sun.",
            "Later in the day, Mama takes Malli and Valli to the wheat fields, where bundles of harvested stalks are drying in the bright Haryana sun."
          ),
          beat(
            "Each stalk holds dozens of tightly attached grains—imagine plucking millions of grains one by one by hand! First, farmers dry the stalks so the stems turn crisp and brittle.",
            "Each stalk holds dozens of tightly attached grains. Imagine plucking millions of grains one by one by hand! First, farmers dry the stalks so the stems turn crisp."
          ),
          beat(
            "Next, farmers beat the dried stalk bundles against a large wooden log (while singing lively folk songs!). This process of separating grains from stalks is called THRESHING.",
            "Next, farmers beat the dried stalk bundles against a large wooden log while singing folk songs. This process of separating grains from stalks is called threshing."
          ),
          beat(
            "On large farms today, bullocks trampling stalks or modern mechanical threshers do the beating quickly—leaving a big pile of loose grains still mixed with dry husk!",
            "On large farms today, bullocks trampling stalks or modern mechanical threshers do the beating quickly, leaving a pile of loose grains still mixed with dry husk."
          )
        ],
        cues: [
          { b: 0, text: "Harvested wheat stalks hold grains attached to dry stems" },
          { b: 1, text: "Handpicking grains off stalks is impossible on a farm scale" },
          { b: 2, text: "Threshing = beating dried stalks to separate grains from stalks" },
          { b: 3, text: "Done manually on wooden logs or with threshing machines" }
        ]
      },
      {
        id: "l1-winnowing-wind",
        section: "9.3",
        sectionTitle: "Winnowing",
        pill: "3. Winnowing (Activity 9.1)",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Activity 9.1 & Soop: Separating Heavy Grains from Light Husk",
          marks: [
            { shape: "rect", x: 55, y: 120, w: 95, h: 60, color: "white", beat: 2 },
            { shape: "label", x: 102, y: 154, text: "Platform", color: "white", beat: 2 },

            { shape: "polygon", points: [[135, 65], [215, 78], [198, 92], [128, 76]], color: "yellow", beat: 2 },
            { shape: "label", x: 170, y: 54, text: "Bamboo Soop", color: "yellow", beat: 2 },

            { shape: "line", x1: 60, y1: 42, x2: 120, y2: 42, color: "cyan", beat: 1 },
            { shape: "polygon", points: [[124, 42], [112, 36], [112, 48]], color: "cyan", beat: 1 },
            { shape: "line", x1: 235, y1: 62, x2: 410, y2: 62, color: "cyan", beat: 1 },
            { shape: "polygon", points: [[414, 62], [402, 56], [402, 68]], color: "cyan", beat: 1 },
            { shape: "label", x: 325, y: 48, text: "Wind / Blowing Air", color: "cyan", beat: 1 },

            { shape: "line", x1: 205, y1: 96, x2: 205, y2: 148, color: "green", beat: 2 },
            { shape: "polygon", points: [[205, 152], [199, 140], [211, 140]], color: "green", beat: 2 },
            { shape: "polygon", points: [[175, 180], [205, 154], [235, 180]], color: "green", beat: 2 },
            { shape: "label", x: 205, y: 194, text: "Heavy Wheat Grains", color: "green", beat: 2 },

            { shape: "line", x1: 225, y1: 88, x2: 440, y2: 148, color: "pink", beat: 2 },
            { shape: "polygon", points: [[444, 149], [431, 151], [435, 140]], color: "pink", beat: 2 },
            { shape: "polygon", points: [[420, 180], [465, 156], [510, 180]], color: "pink", beat: 2 },
            { shape: "label", x: 465, y: 194, text: "Light Husk (Blown Far)", color: "pink", beat: 2 },

            { shape: "rect", x: 525, y: 50, w: 165, h: 125, color: "yellow", beat: 3 },
            { shape: "label", x: 607, y: 74, text: "Activity 9.1", color: "yellow", beat: 3 },
            { shape: "label", x: 607, y: 102, text: "Roasted peanuts +", color: "white", beat: 3 },
            { shape: "label", x: 607, y: 122, text: "rubbed red skins:", color: "white", beat: 3 },
            { shape: "label", x: 607, y: 146, text: "Blow → skins fly!", color: "pink", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Winnowing & Activity 9.1 (pp. 164–166)",
          text: "Winnowing separates heavier and lighter components of a mixture by wind or by blowing air. In Activity 9.1, blowing air separates light peanut skins from heavier peanuts. Farmers use a bamboo soop on a raised platform; modern threshing machines combine threshing and winnowing."
        },
        beats: [
          beat(
            "Looking at threshed grain mixed with mountains of husk, Valli asks: 'Can we handpick all this husk?' No—that would take forever! Instead, science uses weight difference plus moving air.",
            "Looking at threshed grain mixed with mountains of husk, Valli asks: Can we handpick all this husk? No, that would take forever! Instead, science uses weight difference plus moving air."
          ),
          beat(
            "Test it yourself in Activity 9.1: rub roasted peanuts between your palms to loosen the papery red skins, then gently blow across your palm. The light skins blow away while the heavier peanuts stay!",
            "Test it yourself in Activity 9 point 1: rub roasted peanuts between your palms to loosen the papery skins, then gently blow across your palm. The light skins blow away while the heavier peanuts stay!"
          ),
          beat(
            "In the fields, Nana shows a farmer standing on a raised platform shaking a bamboo tray (soop) in the wind. Heavy wheat grains drop straight down in a heap, while light husk drifts farther away—this is WINNOWING! (Remember Kabir's couplet: keep the essence, blow away the chaff.)",
            "In the fields, Nana shows a farmer standing on a raised platform shaking a bamboo tray, called a soop, in the wind. Heavy wheat grains drop straight down in a heap, while light husk drifts farther away. This is winnowing!"
          ),
          beat(
            "Exam check: Why couldn't Valli winnow rice and husk inside a closed, airless room? Because winnowing needs moving air—turn on a table fan, or use a modern thresher-cum-winnower machine! Also great for puffed rice mixed with chana dal.",
            "Exam check: Why could Valli not winnow rice and husk inside a closed, airless room? Because winnowing needs moving air. Turn on a table fan, or use a modern threshing machine!"
          )
        ],
        cues: [
          { b: 0, text: "Too much husk to handpick → need a faster bulk method" },
          { b: 1, text: "Activity 9.1: Blowing separates light peanut skins from heavy peanuts" },
          { b: 2, text: "Winnowing: wind separates heavier grain (drops below) from lighter husk" },
          { b: 3, text: "Fails in still closed rooms; needs wind/fan (or puffed rice + dal)" }
        ]
      },
      {
        id: "l1-sieving-flour-sand",
        section: "9.4",
        sectionTitle: "Sieving",
        pill: "4. Sieving (Flour & Sand)",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Sieving: Separating Solids by Particle Size",
          marks: [
            { shape: "rect", x: 65, y: 55, w: 255, h: 120, color: "cyan", beat: 0 },
            { shape: "label", x: 192, y: 42, text: "Kitchen Flour Sieve (Chhalni)", color: "cyan", beat: 0 },
            { shape: "rect", x: 120, y: 80, w: 145, h: 30, color: "white", beat: 1 },
            { shape: "line", x1: 120, y1: 110, x2: 265, y2: 110, color: "yellow", beat: 1 },
            { shape: "label", x: 192, y: 98, text: "Coarse Bran stays on top", color: "pink", beat: 1 },
            { shape: "circle", cx: 165, cy: 142, r: 4, color: "white", beat: 1 },
            { shape: "circle", cx: 192, cy: 150, r: 4, color: "white", beat: 1 },
            { shape: "circle", cx: 220, cy: 142, r: 4, color: "white", beat: 1 },
            { shape: "label", x: 192, y: 166, text: "Fine Atta passes holes", color: "green", beat: 1 },

            { shape: "rect", x: 395, y: 55, w: 260, h: 120, color: "yellow", beat: 2 },
            { shape: "label", x: 525, y: 42, text: "Construction Site Sieve", color: "yellow", beat: 2 },
            { shape: "line", x1: 430, y1: 135, x2: 605, y2: 85, color: "yellow", beat: 2 },
            { shape: "label", x: 540, y: 78, text: "Pebbles & stones roll off", color: "pink", beat: 2 },
            { shape: "label", x: 525, y: 162, text: "Fine sand drops through!", color: "green", beat: 2 },

            { shape: "label", x: 360, y: 196, text: "Basis: Difference in particle size vs sieve mesh hole size", color: "white", beat: 2 }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Sieving (pp. 166–167)",
          text: "Before leaving for Ahmedabad, Valli watches Mami sieve wheat flour to remove bran for meethi puri. Sieving lets fine particles pass through the holes of a sieve while larger impurities stay on top. Slanted sieves at construction sites separate pebbles from sand."
        },
        beats: [
          beat(
            "Before Malli and Valli board the train to Ahmedabad, Valli asks Mami to pack sweet meethi puri. First, Mami grabs a kitchen sieve (chhalni) before kneading the wheat flour!",
            "Before Malli and Valli board the train to Ahmedabad, Valli asks Mami to pack sweet meethi puri. First, Mami grabs a kitchen sieve before kneading the wheat flour."
          ),
          beat(
            "Why sieve atta? Flour has tiny grains of fine powder mixed with larger flaky wheat bran. Fine flour slips right through the tiny mesh holes into the plate below, while larger bran stays trapped on the sieve—this is SIEVING!",
            "Why sieve flour? Flour has fine powder mixed with larger flaky wheat bran. Fine flour slips right through the tiny mesh holes into the plate below, while larger bran stays trapped on the sieve. This is sieving!"
          ),
          beat(
            "Outside homes too, look at construction sites: workers shovel sand onto big slanted wire sieves. Fine sand falls straight through for smooth cement plaster, while larger pebbles and stones roll away!",
            "Outside homes too, at construction sites, workers shovel sand onto big slanted wire sieves. Fine sand falls straight through for smooth cement, while larger pebbles and stones roll away."
          )
        ],
        cues: [
          { b: 0, text: "Valli & Mami sieve wheat flour before making meethi puri" },
          { b: 1, text: "Sieving: fine particles pass through holes; larger particles stay on sieve" },
          { b: 2, text: "Works when components differ in size (e.g., pebbles & sand at building sites)" }
        ]
      },
      {
        id: "l1-evaporation-salt",
        section: "9.5",
        sectionTitle: "Evaporation",
        pill: "5. Evaporation (Salt from Seawater)",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Evaporation: Obtaining Salt from Seawater (Act. 9.2 & 9.3)",
          marks: [
            { shape: "rect", x: 45, y: 52, w: 295, h: 122, color: "cyan", beat: 1 },
            { shape: "label", x: 192, y: 40, text: "Coastal Salt Pans & Sambhar Lake", color: "cyan", beat: 1 },
            { shape: "circle", cx: 95, cy: 85, r: 16, color: "yellow", beat: 1 },
            { shape: "rect", x: 75, y: 125, w: 235, h: 28, color: "cyan", beat: 1 },
            { shape: "line", x1: 165, y1: 120, x2: 165, y2: 80, color: "pink", beat: 1 },
            { shape: "polygon", points: [[165, 76], [159, 86], [171, 86]], color: "pink", beat: 1 },
            { shape: "label", x: 240, y: 98, text: "Water evaporates", color: "pink", beat: 1 },
            { shape: "label", x: 192, y: 166, text: "White solid salt stays behind!", color: "white", beat: 1 },

            { shape: "rect", x: 375, y: 52, w: 300, h: 122, color: "green", beat: 2 },
            { shape: "label", x: 525, y: 40, text: "Activity 9.2 & 9.3: Lab Check", color: "green", beat: 2 },
            { shape: "rect", x: 465, y: 82, w: 120, h: 22, color: "white", beat: 2 },
            { shape: "label", x: 525, y: 72, text: "China dish + salt water", color: "white", beat: 2 },
            { shape: "line", x1: 450, y1: 110, x2: 600, y2: 110, color: "yellow", beat: 2 },
            { shape: "polygon", points: [[525, 114], [512, 142], [538, 142]], color: "pink", beat: 2 },
            { shape: "label", x: 525, y: 164, text: "Spirit lamp → salt left in dish!", color: "green", beat: 2 },

            { shape: "label", x: 360, y: 196, text: "Why white patches on dark summer clothes? Sweat evaporates, salt remains!", color: "yellow", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Evaporation, Act. 9.2 & 9.3 (pp. 167–169)",
          text: "In Ahmedabad (and Sabarmati Ashram), Malli & Valli learn common salt comes from seawater trapped in shallow pits under sunlight and air: water evaporates, leaving salt behind (as in Rajasthan's Sambhar Lake). Activity 9.2 dries salt-solution art on black paper; Activity 9.3 boils salt solution in a china dish."
        },
        beats: [
          beat(
            "In Ahmedabad, Malli and Valli visit Sabarmati Ashram with Ghanshyam Bhai and learn how Gandhi's Dandi March celebrated a simple kitchen essential: salt from seawater!",
            "In Ahmedabad, Malli and Valli visit Sabarmati Ashram with Ghanshyam Bhai and learn how common salt is obtained from seawater!"
          ),
          beat(
            "Seawater is a mixture with salt completely dissolved in water—so sieving or picking won't work! Instead, seawater is held in shallow coastal pits (or salty lakes like Sambhar Lake in Rajasthan). Sunlight and wind evaporate the water into air, leaving solid salt behind.",
            "Seawater has salt completely dissolved in water, so sieving or picking will not work! Instead, seawater is held in shallow coastal pits, or salty lakes like Sambhar Lake in Rajasthan. Sunlight and wind evaporate the water, leaving solid salt behind."
          ),
          beat(
            "Try Activity 9.2 & 9.3: paint drops of salt solution on thick black paper and let it dry—crisp white salt art remains! Or in class, gently heat salt solution in a china dish on a wire gauze over a spirit lamp until all water boils away, leaving white salt in the dish.",
            "Try Activity 9 point 2 and 9 point 3: paint drops of salt solution on thick black paper and let it dry, and crisp white salt patches remain! Or heat salt solution in a china dish over a spirit lamp until all water boils away, leaving white salt."
          ),
          beat(
            "Everyday connection: notice white salty patches on dark school uniforms after sweating in May heat? Sweat evaporates, leaving body salts on the cloth! Similarly, Ayurveda boils herbal decoctions to evaporate excess water and concentrate the medicine.",
            "Everyday connection: notice white salty patches on dark clothes after sweating in summer heat? Sweat evaporates, leaving salt on the cloth! Similarly, Ayurveda boils herbal mixtures to evaporate excess water."
          )
        ],
        cues: [
          { b: 0, text: "Ahmedabad & Sabarmati Ashram: salt dissolved in seawater" },
          { b: 1, text: "Shallow pits + Sambhar Lake: water evaporates, solid salt stays" },
          { b: 2, text: "Activity 9.2 (black paper art) & 9.3 (china dish heating) recover salt" },
          { b: 3, text: "White sweat patches on dark shirts & Ayurvedic herb boiling use evaporation" }
        ]
      },
      {
        id: "l1-compare-solid-methods",
        section: "9.1–9.4",
        sectionTitle: "Choosing Solid Separation Methods",
        pill: "6. Choosing Solid Separation Method",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Solid Mixtures: Method & Property Basis",
          leftHeader: "Method & Example",
          rightHeader: "Property Used",
          pairs: [
            { left: "Handpicking: Stones in rice", right: "Uses size, colour, small qty" },
            { left: "Winnowing: Husk from wheat", right: "Uses weight + wind/blowing air" },
            { left: "Sieving: Bran from atta flour", right: "Uses particle size vs mesh holes" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Ch. 9 Solid Separation Summary (pp. 164–167)",
          text: "Always match the separation method to the physical property difference between the components: visibility/small quantity (handpicking), weight difference in wind (winnowing), or particle size vs mesh openings (sieving)."
        },
        beats: [
          beat(
            "How do you choose the right solid-solid separation method in an exam? Never guess from memory—check the PROPERTY difference between the two solids!",
            "How do you choose the right solid-solid separation method in an exam? Never guess from memory. Check the property difference between the two solids!"
          ),
          beat(
            "If impurities are few and clearly visible (stones in dal, chillies in pulao), use Handpicking. If one solid is light and fluffy while the other is heavy (husk and wheat, peanut skins and peanuts), use Winnowing.",
            "If impurities are few and clearly visible, like stones in dal, use handpicking. If one solid is light and fluffy while the other is heavy, like husk and wheat, use winnowing."
          ),
          beat(
            "If you have a large quantity of fine powder mixed with coarser particles (bran in atta, pebbles in sand), use Sieving—choosing a mesh whose holes fit the smaller component only!",
            "If you have a large quantity of fine powder mixed with coarser particles, like bran in flour or pebbles in sand, use sieving, choosing a mesh whose holes fit only the smaller component."
          )
        ],
        cues: [
          { b: 0, text: "Always look for the property difference first" },
          { b: 1, text: "Small qty & visible → Handpicking | Light vs heavy → Winnowing" },
          { b: 2, text: "Bulk mixture differing in particle size → Sieving" }
        ]
      }
    ],
    "2": [
      {
        id: "l2-sedimentation-decantation",
        section: "9.6",
        sectionTitle: "Sedimentation and Decantation",
        pill: "1. Sedimentation & Decantation",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Sedimentation & Decantation: Settling & Pouring",
          marks: [
            { shape: "rect", x: 55, y: 60, w: 120, h: 105, color: "white", beat: 0 },
            { shape: "rect", x: 57, y: 85, w: 116, h: 78, color: "yellow", beat: 0 },
            { shape: "label", x: 115, y: 46, text: "1. Muddy Water", color: "yellow", beat: 0 },
            { shape: "label", x: 115, y: 180, text: "Mixed & cloudy", color: "white", beat: 0 },

            { shape: "rect", x: 265, y: 60, w: 120, h: 105, color: "cyan", beat: 1 },
            { shape: "rect", x: 267, y: 85, w: 116, h: 55, color: "cyan", beat: 1 },
            { shape: "rect", x: 267, y: 140, w: 116, h: 23, color: "pink", beat: 1 },
            { shape: "label", x: 325, y: 46, text: "2. Sedimentation", color: "cyan", beat: 1 },
            { shape: "label", x: 325, y: 180, text: "Heavy mud sinks down", color: "pink", beat: 1 },

            { shape: "polygon", points: [[470, 95], [535, 50], [568, 95], [503, 140]], color: "cyan", beat: 2 },
            { shape: "line", x1: 552, y1: 95, x2: 580, y2: 132, color: "cyan", beat: 2 },
            { shape: "rect", x: 560, y: 132, w: 95, h: 42, color: "green", beat: 2 },
            { shape: "label", x: 555, y: 46, text: "3. Decantation", color: "green", beat: 2 },
            { shape: "label", x: 607, y: 185, text: "Clear water poured out", color: "green", beat: 2 },

            { shape: "label", x: 360, y: 199, text: "Also separates immiscible liquids like floating oil from water!", color: "yellow", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Sedimentation & Decantation (pp. 169–170)",
          text: "In Puducherry, Dada explains how insoluble heavy solids (like tea leaves, mud, or dust on washed rice/pulses) settle at the bottom when left undisturbed—sedimentation. Gently pouring off the top liquid without disturbing the settled layer is decantation."
        },
        beats: [
          beat(
            "Next stop: Puducherry! At Dada and Dadi's house with old friend Balan, Dada makes evening tea and poses a puzzle: what if you don't have a tea strainer—or how do you wash dusty rice before cooking?",
            "Next stop: Puducherry! At Dada and Dadi's house, Dada makes evening tea and poses a puzzle: what if you do not have a tea strainer, or how do you wash dusty rice before cooking?"
          ),
          beat(
            "Leave muddy water, washed rice, or brewed tea sitting still for a few minutes. The heavier, insoluble solid particles sink to the bottom on their own—this settling process is called SEDIMENTATION.",
            "Leave muddy water, washed rice, or brewed tea sitting still for a few minutes. The heavier, insoluble solid particles sink to the bottom on their own. This settling process is called sedimentation."
          ),
          beat(
            "Now tilt the vessel very gently and pour the clearer top liquid into another cup, leaving the settled mud or rice behind—this careful pouring is called DECANTATION!",
            "Now tilt the vessel very gently and pour the clearer top liquid into another cup, leaving the settled mud or rice behind. This careful pouring is called decantation!"
          ),
          beat(
            "Bonus use: what if oil gets mixed with water? Oil and water do not mix, and lighter oil floats as a top layer—so you can carefully decant the floating oil right off the top!",
            "Bonus use: what if oil gets mixed with water? Oil and water do not mix, and lighter oil floats as a top layer, so you can carefully decant the floating oil right off the top!"
          )
        ],
        cues: [
          { b: 0, text: "Used for insoluble solids in water (washing rice/pulses, muddy water)" },
          { b: 1, text: "Sedimentation = heavier insoluble component settles at bottom" },
          { b: 2, text: "Decantation = gently pouring top liquid away from settled solid" },
          { b: 3, text: "Also separates two liquids that don't mix (oil & water)" }
        ]
      },
      {
        id: "l2-filtration-activity",
        section: "9.7",
        sectionTitle: "Filtration",
        pill: "2. Filtration (Activity 9.4 & 9.5)",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Activity 9.4 & 9.5: Filtration with Filter Paper & Low-Cost Filter",
          marks: [
            { shape: "polygon", points: [[110, 52], [230, 52], [180, 108], [160, 108]], color: "white", beat: 1 },
            { shape: "polygon", points: [[124, 56], [216, 56], [174, 104], [166, 104]], color: "yellow", beat: 1 },
            { shape: "label", x: 265, y: 64, text: "Filter paper cone", color: "yellow", beat: 1 },
            { shape: "label", x: 265, y: 84, text: "Residue (mud) stays", color: "pink", beat: 1 },
            { shape: "rect", x: 165, y: 108, w: 10, h: 24, color: "white", beat: 1 },
            { shape: "polygon", points: [[150, 132], [190, 132], [215, 182], [125, 182]], color: "cyan", beat: 1 },
            { shape: "label", x: 265, y: 162, text: "Filtrate (clear water)", color: "cyan", beat: 1 },

            { shape: "rect", x: 430, y: 46, w: 130, h: 134, color: "green", beat: 2 },
            { shape: "label", x: 495, y: 36, text: "Activity 9.5 Filter Layers", color: "green", beat: 2 },
            { shape: "label", x: 495, y: 68, text: "Gravel / Pebbles (top)", color: "white", beat: 2 },
            { shape: "label", x: 495, y: 94, text: "Coarse & Fine Sand", color: "yellow", beat: 2 },
            { shape: "label", x: 495, y: 120, text: "Charcoal (odour/colour)", color: "pink", beat: 2 },
            { shape: "label", x: 495, y: 146, text: "Clean Cotton + Cloth", color: "cyan", beat: 2 },

            { shape: "label", x: 360, y: 198, text: "Tea bags evolved: Silk → Muslin/Gauze → Filter Paper! (Fishing net drains water too)", color: "white", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Filtration, Act. 9.4 & 9.5 (pp. 170–172)",
          text: "Filtration separates fine insoluble solids from a liquid using a strainer, cloth, or filter paper. In Activity 9.4, folded filter paper traps mud as residue while clear filtrate passes into the flask. In Activity 9.5, Valli & Dadi design a low-cost filter with pebbles, sand, charcoal, and cotton."
        },
        beats: [
          beat(
            "Decanting tea leaves still lets tiny floating specks slip into your cup! So Dada pours the tea through a fine wire strainer—this is FILTRATION.",
            "Decanting tea leaves still lets tiny floating specks slip into your cup! So Dada pours the tea through a fine wire strainer. This is filtration."
          ),
          beat(
            "Even a piece of cotton cloth has tiny pores—and laboratory filter paper has microscopic pores! In Activity 9.4, fold circular filter paper into a cone inside a funnel and pour muddy water: mud stays trapped on the paper (RESIDUE), and clear water drips into the flask (FILTRATE).",
            "Even cotton cloth has tiny pores, and laboratory filter paper has microscopic pores! In Activity 9 point 4, fold filter paper into a cone inside a funnel and pour muddy water: mud stays trapped on the paper as residue, and clear water drips down as filtrate."
          ),
          beat(
            "On a nature walk with Dadi (Activity 9.5), Valli collects murky pond water and builds a low-cost water filter bottle using layers of gravel, coarse sand, fine sand, charcoal, cotton wool, and cloth!",
            "On a nature walk with Dadi in Activity 9 point 5, Valli collects murky pond water and builds a low-cost water filter bottle using layers of gravel, coarse sand, fine sand, charcoal, cotton wool, and cloth."
          ),
          beat(
            "Fun facts from Puducherry: tea bags evolved from soft silk cloth to muslin/gauze to today's filter paper! And on fisherman Otukkam's boat, Valli sees a fishing net acting like a giant filter—sadly trapping plastic bags and bottles alongside fish, reminding us to stop river pollution!",
            "Fun facts from Puducherry: tea bags evolved from soft silk cloth to muslin to today's filter paper! And on fisherman Otukkam's boat, Valli sees a fishing net acting like a giant filter, sadly trapping plastic waste alongside fish."
          )
        ],
        cues: [
          { b: 0, text: "Filtration traps insoluble solids while letting liquid pass through pores" },
          { b: 1, text: "Activity 9.4: Mud = Residue (on filter paper); Clear water = Filtrate" },
          { b: 2, text: "Activity 9.5: Layered low-cost filter (pebbles, sand, charcoal, cotton)" },
          { b: 3, text: "Tea bags (silk → muslin → filter paper) & Otukkam's fishing net" }
        ]
      },
      {
        id: "l2-decantation-vs-filtration",
        section: "9.6–9.7",
        sectionTitle: "Decantation vs Filtration & Solubility Check",
        pill: "3. Decantation vs Filtration",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Decantation vs Filtration (Exam Rules)",
          leftHeader: "Decantation",
          rightHeader: "Filtration",
          pairs: [
            { left: "Decant: Pour clear top liquid", right: "Filter: Pass through fine pores" },
            { left: "Best for heavy settled solids", right: "Catches fine floating solids too" },
            { left: "Also separates oil & water", right: "Cannot remove dissolved salt!" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · §9.5–9.7 Reasoning (pp. 168–171)",
          text: "Decantation works well only when heavy solids settle completely or two liquids do not mix. Filtration removes even tiny suspended insoluble solids, but NEITHER method can remove dissolved solids like salt or sugar."
        },
        beats: [
          beat(
            "Students often ask: when should I choose Decantation and when should I choose Filtration? Compare how clean the liquid turns out!",
            "Students often ask: when should I choose decantation and when should I choose filtration? Compare how clean the liquid turns out."
          ),
          beat(
            "Decantation needs no filter paper—it's quick for heavy gravel in water or oil floating on water, though a few fine floating specks may still pour over. Filtration traps even tiny suspended mud or tea specks cleanly!",
            "Decantation needs no filter paper and is quick for heavy gravel in water or oil floating on water, though fine specks may slip over. Filtration traps even tiny suspended mud or tea specks cleanly."
          ),
          beat(
            "Huge exam trap: Can filter paper separate salt or sugar dissolved in water? NEVER! Dissolved salt particles are way tinier than filter paper pores—they pass right through into the filtrate. Only evaporation gets dissolved salt back!",
            "Huge exam trap: Can filter paper separate salt or sugar dissolved in water? Never! Dissolved salt particles pass right through filter paper pores into the filtrate. Only evaporation gets dissolved salt back!"
          )
        ],
        cues: [
          { b: 0, text: "Both separate insoluble solids from liquids" },
          { b: 1, text: "Filtration catches fine suspended particles that decantation misses" },
          { b: 2, text: "Trap: Filter paper CANNOT separate dissolved salt or sugar from water" }
        ]
      },
      {
        id: "l2-churning-butter-curd",
        section: "9.8",
        sectionTitle: "Churning",
        pill: "4. Churning (Butter from Curd)",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "Churning Curd to Separate Butter & Chhach",
          items: [
            { label: "1. Curd (Dahi)", detail: "Tiny fat droplets suspended throughout curd" },
            { label: "2. Churning", detail: "Spin mathani / blender rapidly back & forth" },
            { label: "3. Butter Floats", detail: "Lighter butter clumps rise; chhach below" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Churning (pp. 172–173)",
          text: "On their journey to Bhopal (Madhya Pradesh), Malli & Valli drink chhach (buttermilk) at a roadside dhaba. Churning curd rapidly with a mathani (churner) causes lighter butter to separate and float to the top, leaving buttermilk behind."
        },
        beats: [
          beat(
            "Bidding goodbye to Puducherry, Malli and Valli take a train to Bhopal in Madhya Pradesh. Stopping at a roadside dhaba in the afternoon heat, they order cool, refreshing chhach (buttermilk)!",
            "Malli and Valli take a train to Bhopal in Madhya Pradesh. Stopping at a roadside dhaba in the afternoon heat, they order cool, refreshing buttermilk, or chhach!"
          ),
          beat(
            "Curious Malli watches the dhaba owner vigorously twirling a wooden mathani (churner) inside a big pot of curd (dahi). Can you filter or decant butter out of curd? No—the fat droplets are blended evenly inside!",
            "Curious Malli watches the dhaba owner vigorously twirling a wooden mathani, or churner, inside a big pot of curd. Can you filter or decant butter out of curd? No, the fat droplets are blended evenly inside."
          ),
          beat(
            "Rapid spinning—called CHURNING—makes the tiny fat droplets bump together and clump into solid butter (makkhan).",
            "Rapid spinning, called churning, makes the tiny fat droplets bump together and clump into solid butter."
          ),
          beat(
            "Because butter is lighter than the watery part, fresh butter floats right to the top to be scooped off, while tasty buttermilk (chhach) stays behind in the pot! Kitchen mixers and cream separators use the exact same principle.",
            "Because butter is lighter than the watery part, fresh butter floats right to the top to be scooped off, while tasty buttermilk stays behind in the pot."
          )
        ],
        cues: [
          { b: 0, text: "Madhya Pradesh dhaba: making chhach (buttermilk) from curd" },
          { b: 1, text: "Butter droplets inside curd cannot be picked, sieved, or decanted" },
          { b: 2, text: "Churning = brisk stirring/spinning with a mathani or mixer" },
          { b: 3, text: "Lighter butter floats to the top; buttermilk remains below" }
        ]
      },
      {
        id: "l2-magnetic-separation",
        section: "9.9",
        sectionTitle: "Magnetic Separation",
        pill: "5. Magnetic Separation",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Magnetic Separation: Magnet + Iron vs Non-Magnetic Sawdust",
          marks: [
            { shape: "rect", x: 160, y: 46, w: 28, h: 48, color: "pink", beat: 1 },
            { shape: "rect", x: 242, y: 46, w: 28, h: 48, color: "cyan", beat: 1 },
            { shape: "rect", x: 160, y: 40, w: 110, h: 18, color: "white", beat: 1 },
            { shape: "label", x: 215, y: 32, text: "Magnet", color: "yellow", beat: 1 },

            { shape: "line", x1: 174, y1: 96, x2: 174, y2: 116, color: "white", beat: 2 },
            { shape: "line", x1: 256, y1: 96, x2: 256, y2: 116, color: "white", beat: 2 },
            { shape: "label", x: 215, y: 126, text: "Iron nails jump up!", color: "green", beat: 2 },

            { shape: "rect", x: 85, y: 145, w: 260, h: 35, color: "yellow", beat: 0 },
            { shape: "label", x: 215, y: 166, text: "Non-magnetic sawdust stays", color: "yellow", beat: 2 },

            { shape: "rect", x: 405, y: 52, w: 270, h: 126, color: "cyan", beat: 3 },
            { shape: "label", x: 540, y: 74, text: "Basis & Industry Use", color: "cyan", beat: 3 },
            { shape: "label", x: 540, y: 104, text: "• Separates magnetic (iron, steel)", color: "white", beat: 3 },
            { shape: "label", x: 540, y: 126, text: "  from non-magnetic (sand, wood)", color: "white", beat: 3 },
            { shape: "label", x: 540, y: 154, text: "• Scrapyard cranes recycle iron!", color: "green", beat: 3 },

            { shape: "label", x: 360, y: 196, text: "Fast & effortless even when nails are buried deep inside sawdust", color: "pink", beat: 1 }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Magnetic Separation (pp. 173–174)",
          text: "In Shillong, Malli & Valli see a carpenter accidentally drop iron nails into a heap of sawdust. Moving a magnet through the mixture attracts the magnetic iron nails while non-magnetic sawdust stays behind—a method called magnetic separation, also used by scrapyard cranes."
        },
        beats: [
          beat(
            "On their final stop in hilly Shillong, Malli and Valli watch a carpenter working with wood—when suddenly a box of tiny iron nails spills right into a pile of sawdust!",
            "On their final stop in Shillong, Malli and Valli watch a carpenter working with wood, when suddenly a box of tiny iron nails spills right into a pile of sawdust!"
          ),
          beat(
            "Handpicking sharp nails buried inside fluffy sawdust would be slow and unsafe, and blowing wind could scatter sawdust everywhere. Instead, the carpenter sweeps a magnet through the heap!",
            "Handpicking sharp nails buried inside sawdust would be slow and unsafe. Instead, the carpenter sweeps a magnet through the heap!"
          ),
          beat(
            "Because iron is a magnetic substance and sawdust is non-magnetic, every nail leaps onto the magnet, leaving clean sawdust behind. Separating magnetic from non-magnetic materials using a magnet is called MAGNETIC SEPARATION.",
            "Because iron is a magnetic substance and sawdust is non-magnetic, every nail leaps onto the magnet, leaving clean sawdust behind. Separating magnetic from non-magnetic materials using a magnet is called magnetic separation."
          ),
          beat(
            "Big real-world use: in recycling yards and factories, huge cranes fitted with powerful electromagnets swing over heaps of mixed garbage to pull out scrap iron and steel for melting and reuse!",
            "Big real-world use: in recycling yards and factories, huge cranes fitted with powerful magnets swing over heaps of mixed garbage to pull out scrap iron and steel for reuse!"
          )
        ],
        cues: [
          { b: 0, text: "Shillong workshop: iron nails spilled inside sawdust" },
          { b: 1, text: "Handpicking sharp hidden nails is risky; magnet solves it safely" },
          { b: 2, text: "Magnetic separation: magnet attracts iron; non-magnetic wood stays" },
          { b: 3, text: "Scrapyard magnetic cranes recover iron from mixed waste for recycling" }
        ]
      },
      {
        id: "l2-multistep-activity-9-6",
        section: "9.1–9.9",
        sectionTitle: "Activity 9.6 & Multi-Step Separation",
        pill: "6. Multi-Step Mixtures (Activity 9.6)",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Quick Method Selector (Activity 9.6)",
          leftHeader: "Mixture Example",
          rightHeader: "Winning Method",
          pairs: [
            { left: "Iron nails + sawdust", right: "Magnetic separation" },
            { left: "Butter from curd (dahi)", right: "Churning (mathani / mixer)" },
            { left: "Sand + salt + water", right: "Filtration then evaporation" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Activity 9.6, Wise Fish & Exercises (pp. 175–180)",
          text: "Activity 9.6 asks us to match everyday mixtures to their separation methods and purposes. Real mixtures often require MORE than one method in sequence—such as separating iron filings, sand, and common salt."
        },
        beats: [
          beat(
            "Now let's combine Malli and Valli's whole Bharat ki Yatra toolkit—just like Activity 9.6 and the Wise Fish game at the end of Chapter 9!",
            "Now let us combine Malli and Valli's whole journey toolkit, just like Activity 9 point 6 and the end-of-chapter puzzles!"
          ),
          beat(
            "Suppose a teacher hands you a tricky three-way mixture: iron filings + fine sand + common salt. Can a single method separate all three? No—we chain methods step by step using their properties!",
            "Suppose a teacher hands you a tricky three-way mixture: iron filings, fine sand, and common salt. Can a single method separate all three? No, we chain methods step by step using their properties!"
          ),
          beat(
            "Step 1: Sweep a magnet over the dry mix → iron filings cling to the magnet. Step 2: Stir the remaining sand + salt into water → salt dissolves, sand does not! Step 3: Filter (or decant) → sand stays as residue on filter paper. Step 4: Evaporate the clear filtrate → pure white salt stays in the dish!",
            "Step 1: Sweep a magnet over the dry mix so iron filings cling to the magnet. Step 2: Stir the remaining sand and salt into water so salt dissolves and sand does not. Step 3: Filter to trap sand as residue. Step 4: Evaporate the clear filtrate to recover pure salt!"
          ),
          beat(
            "Also remember sour milk at home (p. 172): boil spoiled milk and add lemon drops to curdle it into paneer solids and watery whey, then filter through clean muslin cloth! Every kitchen and factory problem simply asks: what property makes these substances different?",
            "Also remember sour milk at home: curdle it into paneer solids and watery whey, then filter through clean muslin cloth! Every kitchen and factory problem simply asks: what property makes these substances different?"
          )
        ],
        cues: [
          { b: 0, text: "Activity 9.6: Match method to property difference & purpose" },
          { b: 1, text: "Complex mixtures (iron + sand + salt) need multiple steps in order" },
          { b: 2, text: "Chain: Magnet (iron) → Dissolve + Filter (sand) → Evaporate (salt)" },
          { b: 3, text: "Sour milk → paneer + whey separated by filtration through muslin cloth" }
        ]
      }
    ]
  }
};