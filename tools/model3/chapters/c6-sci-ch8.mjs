import { beat } from "./c6-part1-ch1-ch2.mjs";

export const SCI_CH8 = {
  id: "cbse-6-science-a-journey-through-states-of-water",
  chapter: "a-journey-through-states-of-water",
  title: "A Journey through States of Water",
  textbookRef: "NCERT Class 6 Curiosity · Ch. 8 A Journey through States of Water",
  levels: {
    "1": [
      {
        id: "l1-three-states-of-water",
        section: "8.3",
        sectionTitle: "What are the Different States of Water?",
        pill: "1. Ice, Water & Vapour (Three States)",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Activity 8.1 & 8.5: Same Substance, Three States",
          marks: [
            { shape: "rect", x: 40, y: 50, w: 185, h: 118, color: "cyan", beat: 1 },
            { shape: "rect", x: 105, y: 74, w: 55, h: 48, color: "white", beat: 1 },
            { shape: "label", x: 132, y: 64, text: "SOLID: Ice", color: "cyan", beat: 1 },
            { shape: "label", x: 132, y: 148, text: "Fixed shape, no flow", color: "white", beat: 1 },

            { shape: "rect", x: 267, y: 50, w: 185, h: 118, color: "green", beat: 2 },
            { shape: "rect", x: 325, y: 72, w: 70, h: 52, color: "cyan", beat: 2 },
            { shape: "rect", x: 327, y: 92, w: 66, h: 30, color: "green", beat: 2 },
            { shape: "label", x: 360, y: 64, text: "LIQUID: Water", color: "green", beat: 2 },
            { shape: "label", x: 360, y: 148, text: "Flows, takes vessel shape", color: "white", beat: 2 },

            { shape: "rect", x: 495, y: 50, w: 185, h: 118, color: "yellow", beat: 3 },
            { shape: "circle", cx: 555, cy: 90, r: 7, color: "yellow", beat: 3 },
            { shape: "circle", cx: 595, cy: 108, r: 7, color: "yellow", beat: 3 },
            { shape: "circle", cx: 625, cy: 84, r: 7, color: "yellow", beat: 3 },
            { shape: "label", x: 587, y: 64, text: "GAS: Water Vapour", color: "yellow", beat: 3 },
            { shape: "label", x: 587, y: 148, text: "Spreads everywhere", color: "white", beat: 3 },

            { shape: "label", x: 360, y: 192, text: "Aavi was right: Ice, liquid water & vapour are the SAME substance!", color: "pink", beat: 0 }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · §8.3, Activity 8.1 & 8.5 (pp. 143–151)",
          text: "On a summer afternoon, Aavi and Thirav look at ice in their shikanji. Activity 8.1 shows ice melts into water—proving they are two states of the same substance. Water exists in three states: solid (ice), liquid (water), and gas (water vapour)."
        },
        beats: [
          beat(
            "Over a glass of cold shikanji, Thirav thought hard ice and flowing water must be different substances. Aavi proved him wrong in Activity 8.1: leave an ice cube in a cup, and it turns right into water!",
            "Over a glass of cold shikanji, Thirav thought hard ice and flowing water must be different substances. Aavi proved him wrong in Activity 8 point 1: leave an ice cube in a cup, and it turns right into water!"
          ),
          beat(
            "In Activity 8.5, move an ice cube between bowls of different shapes: it keeps its own fixed shape and does not flow or splash. Ice is the SOLID state of water.",
            "In Activity 8 point 5, move an ice cube between bowls of different shapes: it keeps its own fixed shape and does not flow or splash. Ice is the solid state of water."
          ),
          beat(
            "Pour water from a tumbler into a bowl: it has no fixed shape of its own, flows smoothly, splashes, and takes the container's shape while keeping its volume. This is the LIQUID state.",
            "Pour water from a tumbler into a bowl: it has no fixed shape of its own, flows smoothly, and takes the container's shape while keeping its volume. This is the liquid state."
          ),
          beat(
            "Water vapour is the GASEOUS state: invisible, with no fixed shape or volume, spreading throughout available space—just like oxygen, carbon dioxide, or the aroma of hot samosas reaching another room!",
            "Water vapour is the gaseous state: invisible, with no fixed shape or volume, spreading throughout available space, just like oxygen, carbon dioxide, or the aroma of hot food reaching another room."
          )
        ],
        cues: [
          { b: 0, text: "Activity 8.1: Ice melts into water → same substance, different states" },
          { b: 1, text: "Solid (ice): fixed shape, rigid, does not flow or spread" },
          { b: 2, text: "Liquid (water): flows, splashes, takes container's shape" },
          { b: 3, text: "Gas (water vapour): spreads freely into all available space" }
        ]
      },
      {
        id: "l1-melting-and-freezing",
        section: "8.4",
        sectionTitle: "How can we Change the States of Water?",
        pill: "2. Melting & Freezing (Activity 8.6)",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Activity 8.6: Changing States by Heating & Cooling",
          marks: [
            { shape: "rect", x: 55, y: 78, w: 135, h: 52, color: "cyan", beat: 0 },
            { shape: "label", x: 122, y: 108, text: "SOLID (Ice)", color: "cyan", beat: 0 },

            { shape: "rect", x: 292, y: 78, w: 135, h: 52, color: "green", beat: 0 },
            { shape: "label", x: 360, y: 108, text: "LIQUID (Water)", color: "green", beat: 0 },

            { shape: "rect", x: 530, y: 78, w: 135, h: 52, color: "yellow", beat: 2 },
            { shape: "label", x: 597, y: 108, text: "GAS (Vapour)", color: "yellow", beat: 2 },

            { shape: "line", x1: 195, y1: 90, x2: 284, y2: 90, color: "pink", beat: 1 },
            { shape: "polygon", points: [[288, 90], [276, 84], [276, 96]], color: "pink", beat: 1 },
            { shape: "label", x: 240, y: 66, text: "Melts (+Heat)", color: "pink", beat: 1 },

            { shape: "line", x1: 288, y1: 118, x2: 198, y2: 118, color: "cyan", beat: 1 },
            { shape: "polygon", points: [[194, 118], [206, 112], [206, 124]], color: "cyan", beat: 1 },
            { shape: "label", x: 240, y: 146, text: "Freezes (-Heat)", color: "cyan", beat: 1 },

            { shape: "line", x1: 432, y1: 90, x2: 522, y2: 90, color: "pink", beat: 2 },
            { shape: "polygon", points: [[526, 90], [514, 84], [514, 96]], color: "pink", beat: 2 },
            { shape: "label", x: 478, y: 66, text: "Evaporates", color: "pink", beat: 2 },

            { shape: "line", x1: 526, y1: 118, x2: 436, y2: 118, color: "cyan", beat: 2 },
            { shape: "polygon", points: [[432, 118], [444, 112], [444, 124]], color: "cyan", beat: 2 },
            { shape: "label", x: 478, y: 146, text: "Condenses", color: "cyan", beat: 2 },

            { shape: "label", x: 360, y: 190, text: "Other everyday examples: Candle wax & winter coconut oil!", color: "white", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · §8.4 & Activity 8.6 (pp. 151–153)",
          text: "Water and other substances change state on heating or cooling. Melting is the conversion of a solid into a liquid; freezing is the conversion of a liquid into a solid. Activity 8.6 maps all four state-change arrows."
        },
        beats: [
          beat(
            "How do we switch water between solid, liquid, and gas? Simply by adding heat (heating) or removing heat (cooling)!",
            "How do we switch water between solid, liquid, and gas? Simply by adding heat or removing heat!"
          ),
          beat(
            "Take ice out of the freezer and it warms up and MELTS (solid → liquid) around 0 °C. Put water back in the freezer and it loses heat and FREEZES (liquid → solid) into ice—nothing extra is added inside the freezer!",
            "Take ice out of the freezer and it warms up and melts from solid to liquid around 0 degrees Celsius. Put water back in the freezer and it loses heat and freezes back into ice. Nothing extra is added inside the freezer."
          ),
          beat(
            "Add more heat and liquid water EVAPORATES into vapour; cool water vapour and it CONDENSES back into liquid water—completing Activity 8.6's state-change cycle.",
            "Add more heat and liquid water evaporates into vapour. Cool water vapour and it condenses back into liquid water, completing Activity 8 point 6's cycle."
          ),
          beat(
            "Water isn't alone! Candle wax melts when lit and solidifies as it cools; and in North Indian winters, liquid coconut oil freezes into a solid white block inside its bottle!",
            "Water is not alone! Candle wax melts when lit and solidifies as it cools; and in cold winters, liquid coconut oil freezes into a solid white block inside its bottle."
          )
        ],
        cues: [
          { b: 0, text: "Heating and cooling convert water between its three states" },
          { b: 1, text: "Melting: solid → liquid | Freezing: liquid → solid" },
          { b: 2, text: "Activity 8.6: Solid ↔ Liquid ↔ Gas via melt, freeze, evaporate, condense" },
          { b: 3, text: "Other examples: candle wax, winter coconut oil, ghee" }
        ]
      },
      {
        id: "l1-evaporation-disappearing",
        section: "8.1",
        sectionTitle: "Investigating Water's Disappearing Act",
        pill: "3. Evaporation (Activity 8.2)",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "How Evaporation Works (Activity 8.2)",
          items: [
            { label: "1. Liquid Water", detail: "Puddle on playground or drop on steel plate" },
            { label: "2. Takes Heat", detail: "Surface water absorbs warmth from air/sun" },
            { label: "3. Turns to Vapour", detail: "Invisible water vapour mixes into air" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · §8.1 & Activity 8.2 (pp. 144–146)",
          text: "Water puddles in a playground and water left on washed steel utensils disappear over time. Activity 8.2 (water on a steel plate) proves water does not seep through steel; it changes into water vapour—a process called evaporation."
        },
        beats: [
          beat(
            "On a rainy morning, Aavi and Thirav saw puddles in the school playground; by evening, the water had vanished! Where did it go?",
            "On a rainy morning, Aavi and Thirav saw puddles in the school playground. By evening, the water had vanished! Where did it go?"
          ),
          beat(
            "Some puddle water soaked into the soil—but washed steel plates also dry on the kitchen rack! In Activity 8.2, a tablespoon of water on a steel plate disappears completely without a single drop leaking through the metal.",
            "Some puddle water soaked into the soil, but washed steel plates also dry on the kitchen rack! In Activity 8 point 2, a tablespoon of water on a steel plate disappears completely without leaking through the steel."
          ),
          beat(
            "That water absorbs warmth from the air and surroundings, turning from liquid into invisible water vapour. This slow conversion of liquid water into vapour is called EVAPORATION.",
            "That water absorbs warmth from the air and surroundings, turning from liquid into invisible water vapour. This conversion of liquid water into vapour is called evaporation."
          ),
          beat(
            "Evaporation happens continuously even at room temperature—drying wet clothes, drying freshly mopped classroom floors, and leaving pure white salt behind in Gujarat's coastal salt pans!",
            "Evaporation happens continuously even at room temperature, drying wet clothes, drying mopped floors, and leaving pure white salt behind in coastal salt pans."
          )
        ],
        cues: [
          { b: 0, text: "Puddles vanish by absorption into soil + evaporation into air" },
          { b: 1, text: "Activity 8.2: Water on steel plate cannot seep through steel" },
          { b: 2, text: "Evaporation = liquid water turning into water vapour" },
          { b: 3, text: "Happens even at room temp: wet clothes, mopped floors, salt pans" }
        ]
      },
      {
        id: "l1-condensation-cold-glass",
        section: "8.2",
        sectionTitle: "Another Mystery",
        pill: "4. Condensation & Cold Glass (Act. 8.3–8.4)",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Activity 8.3 & 8.4: Proof Against the 'Leaking Glass' Myth",
          marks: [
            { shape: "rect", x: 110, y: 55, w: 120, h: 100, color: "cyan", beat: 0 },
            { shape: "rect", x: 102, y: 47, w: 136, h: 8, color: "white", beat: 1 },
            { shape: "rect", x: 114, y: 92, w: 112, h: 60, color: "cyan", beat: 0 },
            { shape: "rect", x: 130, y: 96, w: 22, h: 20, color: "white", beat: 0 },
            { shape: "rect", x: 165, y: 102, w: 22, h: 20, color: "white", beat: 0 },
            { shape: "line", x1: 102, y1: 92, x2: 118, y2: 92, color: "pink", beat: 2 },
            { shape: "label", x: 64, y: 95, text: "Level mark", color: "pink", beat: 2 },

            { shape: "circle", cx: 105, cy: 116, r: 4, color: "yellow", beat: 0 },
            { shape: "circle", cx: 105, cy: 136, r: 4, color: "yellow", beat: 0 },
            { shape: "circle", cx: 235, cy: 118, r: 4, color: "yellow", beat: 0 },
            { shape: "circle", cx: 235, cy: 138, r: 4, color: "yellow", beat: 0 },

            { shape: "rect", x: 92, y: 158, w: 156, h: 28, color: "green", beat: 1 },
            { shape: "label", x: 170, y: 176, text: "Scale: Mass INCREASES!", color: "green", beat: 1 },

            { shape: "label", x: 485, y: 66, text: "Why do outer droplets appear?", color: "yellow", beat: 0 },
            { shape: "label", x: 485, y: 96, text: "1. Covered tumbler gains weight!", color: "green", beat: 1 },
            { shape: "label", x: 485, y: 122, text: "2. Inside water level stays SAME!", color: "pink", beat: 2 },
            { shape: "label", x: 485, y: 150, text: "3. Invisible vapour in air hits cold", color: "cyan", beat: 3 },
            { shape: "label", x: 485, y: 170, text: "glass & CONDENSES into droplets!", color: "cyan", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · §8.2, Activity 8.3 & 8.4 (pp. 146–149)",
          text: "Water droplets form on the outer surface of a cold glass tumbler (Activity 8.3). Activity 8.4 weighs a covered tumbler with ice water on a digital balance: the mass increases while the inner water level stays unchanged—proving condensation of air's water vapour."
        },
        beats: [
          beat(
            "In Activity 8.3, pour ice-cold water into a dry glass tumbler. Within 5 minutes, shiny water droplets cover the outside! Did water leak through the solid glass?",
            "In Activity 8 point 3, pour ice-cold water into a dry glass tumbler. Within 5 minutes, shiny water droplets cover the outside! Did water leak through the solid glass?"
          ),
          beat(
            "Aavi and Thirav tested this like real detectives in Activity 8.4: they covered the iced tumbler with a plate and placed it on a digital weighing balance. Every 5 minutes, the total weight INCREASED!",
            "Aavi and Thirav tested this like real detectives in Activity 8 point 4: they covered the iced tumbler with a plate and placed it on a digital weighing balance. Every 5 minutes, the total weight increased!"
          ),
          beat(
            "They also marked the water level inside with tape—and the inside level did not drop at all! If water had leaked out, total weight couldn't increase and the inside level would fall.",
            "They also marked the water level inside with tape, and the inside level did not drop at all! If water had leaked out, total weight could not increase and the inside level would fall."
          ),
          beat(
            "Conclusion: Invisible water vapour already present in room air touches the ice-cold glass wall, cools down, and turns into liquid droplets—a process called CONDENSATION. Atmospheric Water Generator (AWG) machines use this very trick to pull drinking water from humid air!",
            "Conclusion: Invisible water vapour already present in room air touches the ice-cold glass wall, cools down, and turns into liquid droplets, a process called condensation. Atmospheric Water Generator machines use this very trick to make drinking water from humid air."
          )
        ],
        cues: [
          { b: 0, text: "Activity 8.3: Droplets appear outside a cold glass within 5 minutes" },
          { b: 1, text: "Activity 8.4: Covered iced tumbler gains weight on digital balance" },
          { b: 2, text: "Water level inside stays unchanged → water did NOT leak through glass" },
          { b: 3, text: "Condensation = water vapour cooling into liquid droplets (dew, AWG)" }
        ]
      },
      {
        id: "l1-compare-solid-liquid",
        section: "8.3",
        sectionTitle: "Comparing Properties of States",
        pill: "5. Properties of Solid, Liquid & Gas",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Ice (Solid) vs Water (Liquid)",
          leftHeader: "Ice (Solid State)",
          rightHeader: "Water (Liquid State)",
          pairs: [
            { left: "Shape: Fixed rigid cube", right: "Shape: Takes vessel shape" },
            { left: "Flow: Does not flow or splash", right: "Flow: Flows & splashes easily" },
            { left: "Heating: Melts into water", right: "Cooling: Freezes into ice" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · §8.3 & Table 8.3 (pp. 150–151)",
          text: "Solids like ice retain their shape and do not flow. Liquids like water flow and take the shape of their container while keeping a fixed volume. Gases like water vapour have no fixed shape and spread out completely."
        },
        beats: [
          beat(
            "Why does ice feel so different from water even though both are made of the exact same water particles? It's all about how their state behaves!",
            "Why does ice feel so different from water even though both are made of the exact same water? It is all about how their state behaves."
          ),
          beat(
            "Solid ice holds its own rigid shape and cannot be poured or splashed. Liquid water has no fixed shape—it takes the shape of a katori, bottle, or bucket—and flows freely.",
            "Solid ice holds its own rigid shape and cannot be poured or splashed. Liquid water has no fixed shape, takes the shape of a bowl or bottle, and flows freely."
          ),
          beat(
            "And don't forget gas! True water vapour is completely invisible—the white 'steam' puff you see above a boiling pressure cooker is actually tiny condensed liquid droplets cooling in air!",
            "And do not forget gas! True water vapour is completely invisible. The white puff you see above a boiling cooker is actually tiny condensed liquid droplets cooling in the air."
          )
        ],
        cues: [
          { b: 0, text: "Same water substance, different physical behaviours by state" },
          { b: 1, text: "Solid keeps shape; liquid flows and takes container's shape" },
          { b: 2, text: "Pure water vapour is invisible; white mist is tiny condensed droplets" }
        ]
      },
      {
        id: "l1-evaporation-vs-boiling",
        section: "8.4",
        sectionTitle: "Evaporation vs Boiling",
        pill: "6. Evaporation vs Boiling",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Evaporation vs Boiling",
          leftHeader: "Evaporation",
          rightHeader: "Boiling",
          pairs: [
            { left: "Happens at ANY temperature", right: "Happens at 100 °C (fixed)" },
            { left: "Slow; only at liquid surface", right: "Fast; bubbles inside whole liquid" },
            { left: "Causes cooling of surroundings", right: "Needs continuous heat supply" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · §8.1 & §8.4 (pp. 146, 148, 152)",
          text: "Evaporation turns liquid water into vapour slowly from the exposed surface at any temperature. Boiling occurs rapidly throughout the entire liquid with bubbles at a fixed temperature (100 °C for pure water at sea level)."
        },
        beats: [
          beat(
            "Many students mix up evaporation and boiling because both turn liquid water into vapour—but they behave very differently!",
            "Many students mix up evaporation and boiling because both turn liquid water into vapour, but they behave very differently."
          ),
          beat(
            "Evaporation happens quietly and slowly ONLY from the top exposed surface, at ANY room temperature—like a wet floor drying at 28 °C.",
            "Evaporation happens quietly and slowly only from the top exposed surface, at any room temperature, like a wet floor drying at 28 degrees Celsius."
          ),
          beat(
            "Boiling happens vigorously throughout the whole pot—with rising bubbles—only when water reaches its fixed boiling point (100 °C at sea level) under continuous stove heating.",
            "Boiling happens vigorously throughout the whole pot, with rising bubbles, only when water reaches its fixed boiling point of 100 degrees Celsius at sea level under continuous stove heating."
          )
        ],
        cues: [
          { b: 0, text: "Both produce vapour, but at different speeds and temperatures" },
          { b: 1, text: "Evaporation: slow, surface-only, happens at any temperature" },
          { b: 2, text: "Boiling: rapid, whole-liquid bubbles, fixed 100 °C at sea level" }
        ]
      }
    ],
    "2": [
      {
        id: "l2-area-and-temperature",
        section: "8.5",
        sectionTitle: "How can Water be Evaporated Faster or Slower?",
        pill: "1. Area & Heat Speed Up Evaporation",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Activity 8.7 & 8.8: Surface Area and Temperature",
          marks: [
            { shape: "rect", x: 115, y: 78, w: 38, h: 18, color: "cyan", beat: 1 },
            { shape: "label", x: 134, y: 58, text: "Bottle Cap", color: "cyan", beat: 1 },
            { shape: "label", x: 134, y: 112, text: "Small area → SLOW", color: "pink", beat: 1 },

            { shape: "rect", x: 430, y: 80, w: 170, h: 16, color: "green", beat: 1 },
            { shape: "label", x: 515, y: 58, text: "Wide Flat Plate", color: "green", beat: 1 },
            { shape: "label", x: 515, y: 112, text: "Large area → FAST!", color: "green", beat: 1 },

            { shape: "circle", cx: 134, cy: 148, r: 16, color: "yellow", beat: 2 },
            { shape: "label", x: 225, y: 152, text: "In Sunlight → FAST", color: "yellow", beat: 2 },

            { shape: "rect", x: 430, y: 136, w: 60, h: 24, color: "white", beat: 2 },
            { shape: "label", x: 575, y: 152, text: "In Shade → SLOW", color: "white", beat: 2 },

            { shape: "label", x: 360, y: 194, text: "Fair test rule: Change ONLY ONE condition; keep water amount equal!", color: "pink", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · §8.5, Activity 8.7 & 8.8 (pp. 153–155)",
          text: "In Activity 8.7, equal water in a wide plate evaporates much faster than in a small bottle cap because the exposed area is larger. In Activity 8.8, water in sunlight evaporates faster than in shade because higher temperature speeds up evaporation."
        },
        beats: [
          beat(
            "Why do we spread wet clothes wide on a clothesline instead of leaving them rolled in a ball? Let's test this scientifically using Activity 8.7 and 8.8!",
            "Why do we spread wet clothes wide on a clothesline instead of leaving them rolled in a ball? Let us test this scientifically using Activity 8 point 7 and 8 point 8."
          ),
          beat(
            "In Activity 8.7, pour the exact same small amount of water (or hand sanitiser) into a tiny bottle cap and a wide steel plate side by side. The plate dries much sooner because its larger exposed surface area lets more water escape into air at once!",
            "In Activity 8 point 7, pour the exact same amount of water into a tiny bottle cap and a wide plate side by side. The plate dries much sooner because its larger exposed surface area lets more water escape into air at once."
          ),
          beat(
            "In Activity 8.8, take two identical caps with equal water: put one in bright sunlight and one in shade. The sunlit cap dries faster because higher temperature gives water more energy to evaporate.",
            "In Activity 8 point 8, take two identical caps with equal water: put one in bright sunlight and one in shade. The sunlit cap dries faster because higher temperature speeds up evaporation."
          ),
          beat(
            "Science fair-test rule: always change ONE factor at a time (either area OR sunlight) while keeping the liquid type, water volume, and wind equal!",
            "Science fair-test rule: always change one factor at a time, either area or sunlight, while keeping the liquid type, water volume, and wind equal."
          )
        ],
        cues: [
          { b: 0, text: "Spreading wet clothes or mopped water increases exposed area" },
          { b: 1, text: "Activity 8.7: Wide plate dries faster than narrow bottle cap" },
          { b: 2, text: "Activity 8.8: Cap in sunlight dries faster than cap in shade" },
          { b: 3, text: "Fair investigation: change 1 variable, keep all others identical" }
        ]
      },
      {
        id: "l2-wind-and-humidity",
        section: "8.5",
        sectionTitle: "Wind and Humidity Factors",
        pill: "2. Wind & Humidity (Monsoon Clothes)",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "4 Factors Controlling Evaporation Speed",
          center: "Evaporation Rate",
          items: [
            { label: "Exposed Area ↑", detail: "Wider spread = faster drying" },
            { label: "Temperature ↑", detail: "Hot sunny day = faster drying" },
            { label: "Wind / Fan ↑", detail: "Moving air sweeps vapour away" },
            { label: "Humidity ↑", detail: "Rainy/humid day = SLOWER drying" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · §8.5 (pp. 155–156)",
          text: "Moving air (wind or a ceiling fan) increases the rate of evaporation by carrying away water vapour. On a humid or rainy day, the air already holds a lot of water vapour (high humidity), so evaporation slows down."
        },
        beats: [
          beat(
            "Suppose your school uniform gets soaked in July monsoon rain! Why does it dry faster under a ceiling fan than in a closed room?",
            "Suppose your school uniform gets soaked in July monsoon rain! Why does it dry faster under a ceiling fan than in a closed room?"
          ),
          beat(
            "Moving air (wind or a fan) constantly blows away the damp water vapour hovering just above the wet cloth, bringing in drier air—so evaporation speeds up!",
            "Moving air from wind or a fan constantly blows away the damp water vapour hovering just above the wet cloth, bringing in drier air so evaporation speeds up."
          ),
          beat(
            "Now compare a dry May afternoon in Jaipur with a sticky rainy day in Kochi or Mumbai. Humidity is the amount of water vapour already in the air.",
            "Now compare a dry May afternoon in Jaipur with a sticky rainy day in Kochi or Mumbai. Humidity is the amount of water vapour already in the air."
          ),
          beat(
            "On a humid or rainy day, air is already crowded with water vapour, so evaporation slows down drastically—and our sweat refuses to dry, making us feel hot and sticky!",
            "On a humid or rainy day, air is already crowded with water vapour, so evaporation slows down drastically, and our sweat refuses to dry, making us feel hot and sticky."
          )
        ],
        cues: [
          { b: 0, text: "Drying wet uniform faster: spread wide + put under fan" },
          { b: 1, text: "Faster wind/moving air sweeps vapour away → faster evaporation" },
          { b: 2, text: "Humidity = amount of water vapour present in air" },
          { b: 3, text: "Higher humidity (rainy days) slows down evaporation" }
        ]
      },
      {
        id: "l2-cooling-effect",
        section: "8.6",
        sectionTitle: "Cooling Effect",
        pill: "3. Cooling Effect & Pot-in-Pot (Act. 8.9)",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Activity 8.9: Electricity-Free Pot-in-Pot Cooler",
          marks: [
            { shape: "rect", x: 110, y: 58, w: 220, h: 125, color: "pink", beat: 2 },
            { shape: "label", x: 220, y: 44, text: "Outer Large Earthen Pot", color: "pink", beat: 2 },
            { shape: "rect", x: 120, y: 155, w: 200, h: 22, color: "yellow", beat: 2 },
            { shape: "rect", x: 155, y: 74, w: 130, h: 82, color: "cyan", beat: 2 },
            { shape: "label", x: 220, y: 114, text: "Inner Pot (Cool!)", color: "cyan", beat: 2 },
            { shape: "line", x1: 150, y1: 58, x2: 290, y2: 58, color: "green", beat: 2 },
            { shape: "label", x: 220, y: 196, text: "Wet sand in gap evaporates & pulls heat out", color: "yellow", beat: 3 },

            { shape: "label", x: 525, y: 58, text: "Evaporation Causes Cooling!", color: "green", beat: 0 },
            { shape: "label", x: 525, y: 92, text: "• Matka & Surahi cool water", color: "white", beat: 1 },
            { shape: "label", x: 525, y: 118, text: "• Sanitiser feels cold on hand", color: "cyan", beat: 1 },
            { shape: "label", x: 525, y: 144, text: "• Sweat + fan cools our skin", color: "yellow", beat: 1 },
            { shape: "label", x: 525, y: 170, text: "• Water sprinkled on hot roof", color: "pink", beat: 1 }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · §8.6 & Activity 8.9 (pp. 156–157)",
          text: "Water in an earthen matka or surahi stays cool because water seeps through tiny pores and evaporates, taking heat from the pot. Activity 8.9 builds a pot-in-pot cooler using two earthen pots and wet sand—cooling food without electricity."
        },
        beats: [
          beat(
            "Aavi's mother bought an earthen matka to replace a steel pot, and the drinking water inside turned delightfully cool! How can clay cool water without electricity?",
            "Aavi's mother bought an earthen matka to replace a steel pot, and the drinking water inside turned delightfully cool! How can clay cool water without electricity?"
          ),
          beat(
            "Evaporation needs heat! Tiny pores in a clay matka or surahi let a little water seep to the outside and evaporate, absorbing heat from the pot. That's also why hand sanitiser feels chilly on your palms, sweat cools you under a fan, and sprinkling water cools a hot summer terrace!",
            "Evaporation needs heat! Tiny pores in a clay matka or surahi let a little water seep out and evaporate, absorbing heat from the pot. That is also why hand sanitiser feels chilly on your palms and sweat cools you under a fan."
          ),
          beat(
            "In Activity 8.9, build a traditional pot-in-pot cooler: place a small earthen pot inside a larger one with a 1–2 cm layer of wet sand filling the gap between them, and cover the top with a damp cloth.",
            "In Activity 8 point 9, build a pot-in-pot cooler: place a small earthen pot inside a larger one with wet sand filling the gap between them, and cover the top with a damp cloth."
          ),
          beat(
            "As water in the wet sand slowly evaporates through the outer pot, it draws heat away from the inner pot—keeping water, fruits, and vegetables fresh for days with zero electricity!",
            "As water in the wet sand slowly evaporates through the outer pot, it draws heat away from the inner pot, keeping water, fruits, and vegetables fresh for days with zero electricity."
          )
        ],
        cues: [
          { b: 0, text: "Matka & surahi cool water better than steel pots via porous walls" },
          { b: 1, text: "Evaporation absorbs heat: sanitiser on palm, sweat, wet courtyard" },
          { b: 2, text: "Activity 8.9: Small clay pot inside large clay pot + wet sand gap" },
          { b: 3, text: "Eco-friendly pot-in-pot cooler preserves veggies without electricity" }
        ]
      },
      {
        id: "l2-cloud-formation-dust",
        section: "8.7",
        sectionTitle: "How Do Clouds Give Us Rain?",
        pill: "4. Cloud Formation (Activity 8.10)",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "How Clouds Form & Bring Rain (Activity 8.10)",
          items: [
            { label: "1. Moist Air Rises", detail: "Warm air with water vapour is lighter & rises" },
            { label: "2. Cools on Dust", detail: "Vapour condenses on tiny dust particles (clouds)" },
            { label: "3. Falls as Rain", detail: "Droplets merge, grow heavy & fall as rain/snow" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · §8.7 & Activity 8.10 (pp. 157–158)",
          text: "Warm air carrying water vapour rises into cooler upper air, where it condenses around tiny dust particles to form clouds. Activity 8.10 shows a squeezed plastic bottle with water stays clear until smoke from burnt newspaper adds dust particles, creating haze!"
        },
        beats: [
          beat(
            "How do invisible water vapour molecules up in the sky turn into towering monsoon clouds and pouring rain?",
            "How do invisible water vapour molecules up in the sky turn into towering monsoon clouds and pouring rain?"
          ),
          beat(
            "First, warm air holding water vapour is lighter than surrounding cooler air (just like a hot-air balloon!), so it rises high into the atmosphere.",
            "First, warm air holding water vapour is lighter than surrounding cooler air, just like a hot-air balloon, so it rises high into the atmosphere."
          ),
          beat(
            "Higher up, the air gets cooler—so vapour condenses into tiny liquid droplets. Activity 8.10 proves a secret ingredient is needed: squeeze an empty 1 L bottle with water and it stays clear; add a pinch of smoke from burnt newspaper and a real misty cloud appears! Tiny dust particles act as surfaces for droplets to form.",
            "Higher up, the air gets cooler, so vapour condenses into tiny liquid droplets. Activity 8 point 10 proves a secret ingredient is needed: squeeze a plastic bottle with water and it stays clear; add a pinch of smoke from burnt paper and a real misty cloud appears! Tiny dust particles give droplets a surface to form on."
          ),
          beat(
            "Millions of these tiny droplets float together as a cloud. As they bump and join into larger, heavier drops that air can no longer hold up, they fall down as rain—or in freezing air, as hail or snow!",
            "Millions of these tiny droplets float together as a cloud. As they join into larger, heavier drops that air can no longer hold up, they fall down as rain, or in freezing air, as hail or snow."
          )
        ],
        cues: [
          { b: 0, text: "Clouds are NOT gas—they are tiny liquid droplets (or ice crystals)" },
          { b: 1, text: "Warm moist air is lighter and rises upward" },
          { b: 2, text: "Activity 8.10: Dust/smoke particles are needed for vapour to condense" },
          { b: 3, text: "Tiny droplets combine into heavy drops → fall as rain, hail, or snow" }
        ]
      },
      {
        id: "l2-water-cycle",
        section: "8.7",
        sectionTitle: "The Water Cycle",
        pill: "5. The Water Cycle (Activity 8.11)",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Activity 8.11: The Continuous Water Cycle",
          marks: [
            { shape: "circle", cx: 88, cy: 52, r: 22, color: "yellow", beat: 0 },
            { shape: "label", x: 88, y: 56, text: "Sun", color: "yellow", beat: 0 },

            { shape: "rect", x: 35, y: 145, w: 230, h: 42, color: "cyan", beat: 0 },
            { shape: "label", x: 150, y: 170, text: "Ocean & Lakes", color: "white", beat: 0 },

            { shape: "line", x1: 120, y1: 140, x2: 120, y2: 88, color: "pink", beat: 1 },
            { shape: "polygon", points: [[120, 82], [113, 94], [127, 94]], color: "pink", beat: 1 },
            { shape: "label", x: 185, y: 112, text: "Evaporation", color: "pink", beat: 1 },

            { shape: "circle", cx: 365, cy: 58, r: 22, color: "white", beat: 1 },
            { shape: "circle", cx: 398, cy: 55, r: 24, color: "white", beat: 1 },
            { shape: "circle", cx: 432, cy: 60, r: 20, color: "white", beat: 1 },
            { shape: "label", x: 398, y: 60, text: "Clouds (Condensation)", color: "cyan", beat: 1 },

            { shape: "polygon", points: [[485, 145], [580, 68], [680, 145]], color: "green", beat: 2 },
            { shape: "label", x: 580, y: 125, text: "Mountains", color: "green", beat: 2 },

            { shape: "line", x1: 420, y1: 86, x2: 455, y2: 126, color: "cyan", beat: 2 },
            { shape: "line", x1: 445, y1: 86, x2: 480, y2: 126, color: "cyan", beat: 2 },
            { shape: "label", x: 430, y: 114, text: "Rain / Snow", color: "cyan", beat: 2 },

            { shape: "line", x1: 505, y1: 155, x2: 278, y2: 155, color: "green", beat: 2 },
            { shape: "polygon", points: [[272, 155], [284, 149], [284, 161]], color: "green", beat: 2 },
            { shape: "label", x: 395, y: 146, text: "Rivers & Groundwater", color: "yellow", beat: 2 },

            { shape: "label", x: 360, y: 198, text: "Only a tiny fraction is usable freshwater — conserve every drop!", color: "pink", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · §8.7 & Activity 8.11 (pp. 158–159)",
          text: "Water evaporates from oceans and land as vapour, condenses into clouds, falls back as rain, hail, or snow, and flows through rivers and groundwater back to the oceans. This continuous circulation is called the water cycle."
        },
        beats: [
          beat(
            "In Activity 8.11, all the state changes we learned—evaporation, condensation, freezing, and melting—unite on a planetary scale powered by the Sun!",
            "In Activity 8 point 11, all the state changes we learned—evaporation, condensation, freezing, and melting—unite on a planetary scale powered by the Sun."
          ),
          beat(
            "Step 1 & 2: Solar heat causes water to evaporate from oceans, rivers, lakes, and soil. Rising vapour cools and condenses on dust particles to form clouds that travel over land.",
            "Steps 1 and 2: Solar heat causes water to evaporate from oceans, rivers, lakes, and soil. Rising vapour cools and condenses on dust particles to form clouds that travel over land."
          ),
          beat(
            "Step 3 & 4: Clouds release water as rain, hail, or snow over mountains and plains. Water collects in lakes, feeds rivers, seeps underground as groundwater, and flows back to the oceans—ready to cycle again!",
            "Steps 3 and 4: Clouds release water as rain, hail, or snow over mountains and plains. Water collects in lakes, feeds rivers, seeps underground as groundwater, and flows back to the oceans, ready to cycle again."
          ),
          beat(
            "Wait—if water cycles forever, why do hand-pumps dry up and water tankers line our streets? Because most Earth water is salty ocean water, and usable freshwater is tiny and unevenly timed. As the Thirukkural reminds us: if it does not rain well, even the mighty ocean suffers!",
            "Wait: if water cycles forever, why do hand-pumps dry up and water tankers line our streets? Because most Earth water is salty ocean water, and usable freshwater is tiny. We must conserve water wisely!"
          )
        ],
        cues: [
          { b: 0, text: "Sun's heat drives the endless water cycle" },
          { b: 1, text: "Evaporation from oceans/land → Condensation into clouds" },
          { b: 2, text: "Rain, hail & snow feed rivers, lakes & groundwater back to sea" },
          { b: 3, text: "Usable freshwater is scarce → protect & conserve water" }
        ]
      },
      {
        id: "l2-tricky-applications",
        section: "8.1–8.7",
        sectionTitle: "Everyday Reasoning & Exam Traps",
        pill: "6. Water States: Exam Traps & Recap",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Everyday Myths vs True Water Science",
          leftHeader: "Common Myth / Trap",
          rightHeader: "True Science",
          pairs: [
            { left: "Myth: Cold glass leaks water", right: "Fact: Air vapour condenses" },
            { left: "Myth: Cloud is made of smoke", right: "Fact: Tiny droplets on dust" },
            { left: "Myth: Water only dries at 100°C", right: "Fact: Evaporates at any temp" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Ch. 8 Exercises & Concepts (pp. 160–162)",
          text: "Apply state changes to daily puzzles: fogging on spectacles when stepping out of an AC car (condensation), drying hair faster with a hairdryer (heat + wind), and recovering dissolved salt from seawater (evaporation)."
        },
        beats: [
          beat(
            "Let's tackle three favourite CBSE application puzzles! Puzzle 1: You step out of a cool AC car on a humid Mumbai afternoon and your spectacles instantly fog up. Why? Cold lenses chill the humid outside air, causing water vapour to condense on the glass!",
            "Let us tackle three favourite CBSE application puzzles! Puzzle 1: You step out of a cool AC car on a humid afternoon and your spectacles instantly fog up. Why? Cold lenses chill the humid outside air, causing water vapour to condense on the glass!"
          ),
          beat(
            "Puzzle 2: You dissolve two spoons of salt in half a cup of water—how do you get the salt back? Leave the saltwater in a wide plate in sunlight (evaporation): water escapes as vapour, leaving solid salt crystals behind!",
            "Puzzle 2: You dissolve two spoons of salt in water—how do you get the salt back? Leave the saltwater in a wide plate in sunlight: water escapes as vapour by evaporation, leaving solid salt crystals behind!"
          ),
          beat(
            "Puzzle 3: Why does a hairdryer dry wet hair so fast? It combines TWO evaporation boosters at once—higher temperature (warm air) AND fast wind (moving air). Master these three mechanisms—state, heat transfer, and surface/air conditions—and you've mastered Chapter 8!",
            "Puzzle 3: Why does a hairdryer dry wet hair so fast? It combines two evaporation boosters at once: warm air and fast moving air. Master states, heat transfer, and surface or air conditions, and you have mastered Chapter 8!"
          )
        ],
        cues: [
          { b: 0, text: "Fogged spectacles leaving AC room = condensation on cold lenses" },
          { b: 1, text: "Recovering salt from saltwater = evaporation of water in wide dish" },
          { b: 2, text: "Hairdryer combines heat + wind for super-fast evaporation" }
        ]
      }
    ]
  }
};