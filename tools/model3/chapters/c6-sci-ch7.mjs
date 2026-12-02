import { beat } from "./c6-part1-ch1-ch2.mjs";

export const SCI_CH7 = {
  id: "cbse-6-science-temperature-and-its-measurement",
  chapter: "temperature-and-its-measurement",
  title: "Temperature and its Measurement",
  textbookRef: "NCERT Class 6 Curiosity · Ch. 7 Temperature and its Measurement",
  levels: {
    "1": [
      {
        id: "l1-hot-or-cold-touch",
        section: "7.1",
        sectionTitle: "Hot or Cold?",
        pill: "1. Hot or Cold? (Touch Can Mislead)",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Activity 7.1: Why Touch Can Mislead",
          marks: [
            { shape: "rect", x: 40, y: 65, w: 140, h: 95, color: "pink", beat: 0 },
            { shape: "rect", x: 42, y: 95, w: 136, h: 63, color: "pink", beat: 0 },
            { shape: "label", x: 110, y: 52, text: "A: Warm Water", color: "pink", beat: 0 },
            { shape: "label", x: 110, y: 128, text: "Right Hand", color: "white", beat: 1 },

            { shape: "rect", x: 290, y: 65, w: 140, h: 95, color: "cyan", beat: 0 },
            { shape: "rect", x: 292, y: 95, w: 136, h: 63, color: "cyan", beat: 0 },
            { shape: "label", x: 360, y: 52, text: "B: Tap Water", color: "cyan", beat: 0 },
            { shape: "label", x: 360, y: 180, text: "Same water, 2 feelings!", color: "yellow", beat: 2 },

            { shape: "rect", x: 540, y: 65, w: 140, h: 95, color: "white", beat: 0 },
            { shape: "rect", x: 542, y: 95, w: 136, h: 63, color: "cyan", beat: 0 },
            { shape: "label", x: 610, y: 52, text: "C: Ice-Cold Water", color: "white", beat: 0 },
            { shape: "label", x: 610, y: 128, text: "Left Hand", color: "white", beat: 1 },

            { shape: "line", x1: 185, y1: 115, x2: 280, y2: 115, color: "yellow", beat: 2 },
            { shape: "polygon", points: [[282, 115], [270, 108], [270, 122]], color: "yellow", beat: 2 },
            { shape: "label", x: 232, y: 102, text: "Feels COOL", color: "pink", beat: 2 },

            { shape: "line", x1: 535, y1: 115, x2: 440, y2: 115, color: "yellow", beat: 2 },
            { shape: "polygon", points: [[438, 115], [450, 108], [450, 122]], color: "yellow", beat: 2 },
            { shape: "label", x: 488, y: 102, text: "Feels WARM", color: "green", beat: 2 },

            { shape: "label", x: 360, y: 198, text: "Rule: Touch gives only a rough guess — use a thermometer!", color: "green", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · §7.1 & Activity 7.1 (pp. 123–125)",
          text: "Lambok's sister Phiban in Shillong did not rely only on touching his forehead to check for fever. In Activity 7.1, dipping one hand in warm water (A) and the other in ice-cold water (C) makes the same tap water (B) feel cool to one hand and warm to the other."
        },
        beats: [
          beat(
            "In Shillong, when Lambok felt feverish, his sister Phiban touched his forehead—but then fetched a thermometer instead of guessing.",
            "In Shillong, when Lambok felt feverish, his sister Phiban touched his forehead, but then fetched a thermometer instead of guessing."
          ),
          beat(
            "Activity 7.1 tests this: put your right hand in container A (warm water) and left hand in container C (ice-cold water) for 1 to 2 minutes.",
            "Activity 7 point 1 tests this: put your right hand in container A with warm water, and your left hand in container C with ice-cold water, for 1 to 2 minutes."
          ),
          beat(
            "Now place both hands together in container B (tap water). The exact same tap water feels cool to your right hand and warm to your left hand!",
            "Now place both hands together in container B with tap water. The exact same tap water feels cool to your right hand and warm to your left hand!"
          ),
          beat(
            "Why? Skin only senses change relative to what it felt earlier. If your hand is cold after eating kulfi, even normal tap water feels warm—so touch cannot reliably judge fever.",
            "Why? Skin only senses change relative to what it felt earlier. If your hand is cold after holding ice, even normal tap water feels warm, so touch cannot reliably judge fever."
          )
        ],
        cues: [
          { b: 0, text: "Touch gives only a rough idea, never an exact fever reading" },
          { b: 1, text: "Activity 7.1: Right hand in warm (A), left hand in ice-cold (C)" },
          { b: 2, text: "Same tap water (B) feels cool to right hand, warm to left hand" },
          { b: 3, text: "Sense of touch depends on your own hand's prior temperature" }
        ]
      },
      {
        id: "l1-what-is-temperature",
        section: "7.2",
        sectionTitle: "Temperature",
        pill: "2. What Is Temperature?",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Understanding Temperature",
          center: "Temperature",
          items: [
            { label: "Reliable Measure", detail: "Tells how hot or cold a body is" },
            { label: "Comparison", detail: "Higher number = hotter body" },
            { label: "Thermometer", detail: "Device used to measure it" },
            { label: "Anna Mani Rule", detail: "Wrong measure worse than none" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · §7.2 (pp. 125–126)",
          text: "A reliable measure of the hotness (or coldness) of a body is its temperature. A hotter body has a higher temperature than a colder body. The device that measures temperature is called a thermometer."
        },
        beats: [
          beat(
            "In summer, water from a steel tap feels warmer than cool water from a clay matka or fridge. Science needs a number, not a vague word like 'lukewarm'.",
            "In summer, water from a tap feels warmer than cool water from a clay matka or fridge. Science needs a number, not a vague word like lukewarm."
          ),
          beat(
            "Temperature is a reliable measure of the degree of hotness or coldness of a body. A hotter body always has a higher temperature than a colder body.",
            "Temperature is a reliable measure of how hot or cold a body is. A hotter body always has a higher temperature than a colder body."
          ),
          beat(
            "We measure temperature using a thermometer—either clinical (for our body) or laboratory (for water, ice, and experiments). As meteorologist Anna Mani warned: wrong measurements are worse than no measurements at all!",
            "We measure temperature using a thermometer, either clinical for our body, or laboratory for water and experiments. As Indian scientist Anna Mani warned: wrong measurements are worse than no measurements at all!"
          )
        ],
        cues: [
          { b: 0, text: "Daily examples: tap water vs matka water vs fridge water" },
          { b: 1, text: "Temperature = reliable measure of hotness or coldness" },
          { b: 2, text: "Thermometer gives an accurate number; follow rules carefully" }
        ]
      },
      {
        id: "l1-temperature-scales",
        section: "7.2",
        sectionTitle: "Temperature Scales",
        pill: "3. Celsius, Fahrenheit & Kelvin",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Comparing Three Temperature Scales",
          marks: [
            { shape: "label", x: 140, y: 42, text: "Celsius (°C)", color: "cyan", beat: 0 },
            { shape: "rect", x: 128, y: 55, w: 24, h: 120, color: "cyan", beat: 0 },
            { shape: "label", x: 350, y: 42, text: "Fahrenheit (°F)", color: "yellow", beat: 1 },
            { shape: "rect", x: 338, y: 55, w: 24, h: 120, color: "yellow", beat: 1 },
            { shape: "label", x: 560, y: 42, text: "Kelvin (K) — SI Unit", color: "green", beat: 2 },
            { shape: "rect", x: 548, y: 55, w: 24, h: 120, color: "green", beat: 2 },

            { shape: "line", x1: 80, y1: 72, x2: 640, y2: 72, color: "pink", beat: 1 },
            { shape: "label", x: 45, y: 76, text: "Boil", color: "pink", beat: 1 },
            { shape: "label", x: 195, y: 68, text: "100 °C", color: "cyan", beat: 0 },
            { shape: "label", x: 405, y: 68, text: "212 °F", color: "yellow", beat: 1 },
            { shape: "label", x: 625, y: 68, text: "373.15 K", color: "green", beat: 2 },

            { shape: "line", x1: 80, y1: 118, x2: 640, y2: 118, color: "white", beat: 1 },
            { shape: "label", x: 45, y: 122, text: "Body", color: "white", beat: 1 },
            { shape: "label", x: 195, y: 114, text: "37.0 °C", color: "cyan", beat: 0 },
            { shape: "label", x: 405, y: 114, text: "98.6 °F", color: "yellow", beat: 1 },
            { shape: "label", x: 625, y: 114, text: "310.15 K", color: "green", beat: 2 },

            { shape: "line", x1: 80, y1: 162, x2: 640, y2: 162, color: "cyan", beat: 1 },
            { shape: "label", x: 45, y: 166, text: "Ice", color: "cyan", beat: 1 },
            { shape: "label", x: 195, y: 158, text: "0 °C", color: "cyan", beat: 0 },
            { shape: "label", x: 405, y: 158, text: "32 °F", color: "yellow", beat: 1 },
            { shape: "label", x: 625, y: 158, text: "273.15 K", color: "green", beat: 2 },

            { shape: "label", x: 360, y: 196, text: "K = °C + 273.15   |   Never write °K!", color: "pink", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · §7.2 (pp. 126–128)",
          text: "Three scales measure temperature: Celsius (°C), Fahrenheit (°F), and Kelvin (K). The SI unit of temperature is kelvin (K). Conversion: Temperature in K = Temperature in °C + 273.15. No degree sign (°) is written with K."
        },
        beats: [
          beat(
            "The most common scale in India and school science is the Celsius scale. Its unit is degree Celsius (°C): ice melts at 0 °C and pure water boils at 100 °C at sea level.",
            "The most common scale in India and school science is the Celsius scale. Its unit is degree Celsius: ice melts at 0 degrees Celsius and pure water boils at 100 degrees Celsius at sea level."
          ),
          beat(
            "Doctors and parents at home often quote body fever in Fahrenheit (°F), where 37.0 °C equals 98.6 °F, ice melts at 32 °F, and water boils at 212 °F.",
            "Doctors and parents at home often quote body fever in Fahrenheit, where 37 point 0 degrees Celsius equals 98 point 6 degrees Fahrenheit, ice melts at 32, and water boils at 212 degrees Fahrenheit."
          ),
          beat(
            "In scientific work worldwide, the Kelvin scale is used, and kelvin (K) is the SI unit of temperature. Convert easily: K = °C + 273.15 (so 0 °C = 273.15 K).",
            "In scientific work worldwide, the Kelvin scale is used, and kelvin, symbol K, is the SI unit of temperature. Convert easily by adding 273 point 15 to Celsius, so 0 degrees Celsius equals 273 point 15 kelvin."
          ),
          beat(
            "Spelling trap for exams: Celsius, Fahrenheit, and Kelvin start with capital letters, 'degree' and 'kelvin' (as units) start lowercase, and we NEVER put a degree sign (°) before K!",
            "Spelling trap for exams: Celsius, Fahrenheit, and Kelvin start with capital letters, degree and kelvin as unit words start lowercase, and we never put a degree sign before K!"
          )
        ],
        cues: [
          { b: 0, text: "Celsius (°C): 0 °C ice melts, 37.0 °C normal body, 100 °C water boils" },
          { b: 1, text: "Fahrenheit (°F): 32 °F ice, 98.6 °F normal body, 212 °F boils" },
          { b: 2, text: "Kelvin (K) is the SI unit: Temperature in K = °C + 273.15" },
          { b: 3, text: "Write 310.15 K (no degree symbol ° with K)" }
        ]
      },
      {
        id: "l1-clinical-thermometer",
        section: "7.3.1",
        sectionTitle: "Clinical Thermometer",
        pill: "4. Clinical Thermometer",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Digital & Mercury Clinical Thermometers",
          marks: [
            { shape: "rect", x: 70, y: 48, w: 390, h: 46, color: "cyan", beat: 0 },
            { shape: "polygon", points: [[70, 56], [30, 68], [30, 74], [70, 86]], color: "yellow", beat: 0 },
            { shape: "rect", x: 165, y: 56, w: 120, h: 30, color: "green", beat: 0 },
            { shape: "label", x: 225, y: 76, text: "37.0 °C", color: "white", beat: 0 },
            { shape: "circle", cx: 345, cy: 71, r: 9, color: "pink", beat: 0 },
            { shape: "label", x: 345, y: 108, text: "Reset button", color: "pink", beat: 0 },
            { shape: "label", x: 52, y: 108, text: "Sensor tip", color: "yellow", beat: 0 },
            { shape: "label", x: 565, y: 71, text: "Digital Clinical", color: "cyan", beat: 0 },

            { shape: "rect", x: 70, y: 130, w: 390, h: 24, color: "white", beat: 1 },
            { shape: "circle", cx: 52, cy: 142, r: 14, color: "pink", beat: 1 },
            { shape: "line", x1: 66, y1: 142, x2: 92, y2: 142, color: "pink", beat: 1 },
            { shape: "line", x1: 92, y1: 142, x2: 102, y2: 134, color: "yellow", beat: 1 },
            { shape: "line", x1: 102, y1: 134, x2: 112, y2: 142, color: "yellow", beat: 1 },
            { shape: "line", x1: 112, y1: 142, x2: 260, y2: 142, color: "pink", beat: 1 },
            { shape: "label", x: 105, y: 168, text: "Kink (constriction)", color: "yellow", beat: 1 },
            { shape: "label", x: 300, y: 168, text: "Range: 35 °C to 42 °C (95–107.6 °F)", color: "white", beat: 1 },
            { shape: "label", x: 565, y: 142, text: "Mercury Clinical", color: "white", beat: 1 },

            { shape: "label", x: 360, y: 196, text: "Healthy human body average = 37.0 °C (98.6 °F) | COVID-era: Infrared non-contact", color: "green", beat: 2 }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · §7.3.1 (pp. 126–129)",
          text: "A clinical thermometer measures human body temperature. Digital clinical thermometers run on batteries and have replaced older mercury glass thermometers (35 °C–42 °C), because mercury is toxic if the glass breaks. Non-contact infrared thermometers measure temperature from a distance."
        },
        beats: [
          beat(
            "A clinical thermometer is built specifically for measuring human body temperature. Today, digital clinical thermometers run on batteries and show clear numbers on a screen.",
            "A clinical thermometer is built specifically for measuring human body temperature. Today, digital clinical thermometers run on batteries and show clear numbers on a screen."
          ),
          beat(
            "Older glass mercury clinical thermometers cover only 35 °C to 42 °C (or 95 °F to 107.6 °F) and have a kink near the bulb so mercury stays up for reading—but mercury is toxic, so digital ones are safer.",
            "Older glass mercury clinical thermometers cover only 35 to 42 degrees Celsius and have a kink near the bulb so mercury stays up for reading. But mercury is toxic if glass breaks, so digital thermometers are safer."
          ),
          beat(
            "The normal temperature of a healthy human body is taken as 37.0 °C (98.6 °F). Remember, this is an average—a healthy child, active runner, or elderly person may read slightly above or below 37.0 °C.",
            "The normal temperature of a healthy human body is taken as 37 point 0 degrees Celsius, or 98 point 6 degrees Fahrenheit. Remember, this is an average, so healthy people can vary slightly by age, activity, and time of day."
          ),
          beat(
            "During the COVID-19 pandemic, non-contact infrared thermometers were widely used at school gates and clinics because they measure forehead temperature from a distance without touching skin.",
            "During the COVID-19 pandemic, non-contact infrared thermometers were widely used at school gates and clinics because they measure forehead temperature from a distance without touching skin."
          )
        ],
        cues: [
          { b: 0, text: "Digital clinical thermometer: battery-powered, easy screen, no toxic mercury" },
          { b: 1, text: "Mercury clinical: range 35 °C–42 °C with kink; toxic if broken" },
          { b: 2, text: "Normal healthy average = 37.0 °C (98.6 °F); slight personal variation" },
          { b: 3, text: "Infrared thermometers measure from a distance without contact" }
        ]
      },
      {
        id: "l1-digital-precautions",
        section: "7.3.1",
        sectionTitle: "Using a Clinical Thermometer",
        pill: "5. Safe Clinical Use (Activity 7.2)",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "Activity 7.2: Measuring Body Temperature Safely",
          items: [
            { label: "1. Clean & Reset", detail: "Wash hands & tip with soap/water; press reset" },
            { label: "2. Place & Wait", detail: "Keep tip under tongue (mouth shut) until beep" },
            { label: "3. Read & Store", detail: "Note °C value; wash & dry tip before storing" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Activity 7.2 & Precautions (pp. 127–128)",
          text: "Wash the thermometer tip with soap and water before and after use. Do not hold it by the sensor tip, and never wash it in hot water. For babies or elders, armpit (axillary) readings are about 0.5 °C to 1 °C lower than oral readings."
        },
        beats: [
          beat(
            "In Activity 7.2, Phiban and students measure their own and friends' body temperatures with a digital clinical thermometer. Doing it carelessly spreads germs or gives wrong readings!",
            "In Activity 7 point 2, students measure body temperatures with a digital clinical thermometer. Doing it carelessly spreads germs or gives wrong readings."
          ),
          beat(
            "Step 1: Wash your hands and the thermometer tip with soap and cool water, dry gently, and press the reset button so the previous reading clears.",
            "Step 1: Wash your hands and the thermometer tip with soap and cool water, dry gently, and press the reset button so the previous reading clears."
          ),
          beat(
            "Step 2: Hold the body (never by the sensor tip!), place the tip under the tongue with the mouth closed, and wait quietly until you hear the beep or see the light stop flashing.",
            "Step 2: Hold the plastic body, never the sensor tip! Place the tip under the tongue with the mouth closed, and wait quietly until it beeps."
          ),
          beat(
            "Step 3: Read the number with the unit °C, then wash and dry the tip before storing. Tip for babies or elderly people: armpit readings are usually 0.5 °C to 1 °C lower than under-tongue readings.",
            "Step 3: Read the number in degrees Celsius, then wash and dry the tip before storing. For babies or elderly people, armpit readings are usually 0 point 5 to 1 degree Celsius lower than oral readings."
          )
        ],
        cues: [
          { b: 0, text: "Follow hygiene & handling rules every time you check fever" },
          { b: 1, text: "Wash tip with soap & water (never hot water) and reset" },
          { b: 2, text: "Do not touch the sensor tip; wait for the beep under tongue" },
          { b: 3, text: "Armpit readings are ~0.5–1 °C lower; clean & dry before storing" }
        ]
      },
      {
        id: "l1-lab-thermometer-intro",
        section: "7.3.2",
        sectionTitle: "Laboratory Thermometer",
        pill: "6. Laboratory Thermometer",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Clinical vs Laboratory Thermometer",
          leftHeader: "Clinical Thermometer",
          rightHeader: "Laboratory Thermometer",
          pairs: [
            { left: "Purpose: Human body temp", right: "Purpose: Lab liquids & objects" },
            { left: "Range: 35 °C to 42 °C", right: "Range: -10 °C to 110 °C" },
            { left: "Kink holds mercury / digital", right: "No kink; read while immersed" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · §7.3.2 & Activity 7.3 (pp. 129–131)",
          text: "A laboratory thermometer is a long, narrow, uniform sealed glass tube with a bulb at one end containing liquid (usually red-coloured alcohol or mercury). Its usual range is −10 °C to 110 °C."
        },
        beats: [
          beat(
            "Can a clinical thermometer measure boiling water or ice-cold kulfi? No! Its range is only 35 °C to 42 °C—putting it in boiling water or ice will fail or even break it.",
            "Can a clinical thermometer measure boiling water or ice-cold water? No! Its range is only 35 to 42 degrees Celsius, so putting it in boiling water or ice will fail or even break it."
          ),
          beat(
            "For science experiments, we use a laboratory thermometer: a long, narrow, uniform sealed glass tube with a bulb holding mercury or red-coloured alcohol, marked from −10 °C to 110 °C (Activity 7.3).",
            "For science experiments, we use a laboratory thermometer: a long, narrow, uniform sealed glass tube with a bulb holding mercury or red-coloured alcohol, marked from minus 10 to 110 degrees Celsius."
          ),
          beat(
            "Notice the big design difference: a lab thermometer has NO kink, so the liquid column drops as soon as you lift it out of hot water—which is why it cannot replace a clinical thermometer either!",
            "Notice the big design difference: a laboratory thermometer has no kink, so the liquid column drops as soon as you lift it out of hot water, which is why it cannot replace a clinical thermometer either."
          )
        ],
        cues: [
          { b: 0, text: "Never use a clinical thermometer for ice or boiling water" },
          { b: 1, text: "Lab thermometer: sealed glass tube, bulb (red alcohol/mercury), −10 to 110 °C" },
          { b: 2, text: "No kink in lab thermometer → liquid level falls immediately outside water" }
        ]
      }
    ],
    "2": [
      {
        id: "l2-least-count-lab",
        section: "7.3.2",
        sectionTitle: "Smallest Value of a Thermometer",
        pill: "1. Reading Small Divisions (Activity 7.4)",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Activity 7.4: Finding the Smallest Readable Value",
          marks: [
            { shape: "rect", x: 70, y: 70, w: 580, h: 42, color: "white", beat: 0 },
            { shape: "circle", cx: 52, cy: 91, r: 22, color: "pink", beat: 0 },
            { shape: "rect", x: 72, y: 85, w: 315, h: 12, color: "pink", beat: 0 },

            { shape: "line", x1: 110, y1: 70, x2: 110, y2: 52, color: "cyan", beat: 1 },
            { shape: "label", x: 110, y: 42, text: "-10", color: "cyan", beat: 1 },
            { shape: "line", x1: 195, y1: 70, x2: 195, y2: 52, color: "cyan", beat: 1 },
            { shape: "label", x: 195, y: 42, text: "0", color: "cyan", beat: 1 },
            { shape: "line", x1: 280, y1: 70, x2: 280, y2: 52, color: "cyan", beat: 1 },
            { shape: "label", x: 280, y: 42, text: "10", color: "cyan", beat: 1 },
            { shape: "line", x1: 365, y1: 70, x2: 365, y2: 52, color: "yellow", beat: 1 },
            { shape: "label", x: 365, y: 42, text: "20", color: "yellow", beat: 1 },
            { shape: "line", x1: 450, y1: 70, x2: 450, y2: 52, color: "yellow", beat: 1 },
            { shape: "label", x: 450, y: 42, text: "30", color: "yellow", beat: 1 },
            { shape: "line", x1: 535, y1: 70, x2: 535, y2: 52, color: "cyan", beat: 1 },
            { shape: "label", x: 535, y: 42, text: "40", color: "cyan", beat: 1 },
            { shape: "line", x1: 620, y1: 70, x2: 620, y2: 52, color: "cyan", beat: 1 },
            { shape: "label", x: 620, y: 42, text: "110 °C", color: "cyan", beat: 1 },

            { shape: "line", x1: 382, y1: 70, x2: 382, y2: 60, color: "green", beat: 2 },
            { shape: "line", x1: 399, y1: 70, x2: 399, y2: 60, color: "green", beat: 2 },
            { shape: "line", x1: 416, y1: 70, x2: 416, y2: 60, color: "green", beat: 2 },
            { shape: "line", x1: 433, y1: 70, x2: 433, y2: 60, color: "green", beat: 2 },

            { shape: "label", x: 360, y: 148, text: "Gap between big marks = 10 °C  |  Small divisions = 10", color: "yellow", beat: 2 },
            { shape: "label", x: 360, y: 174, text: "Smallest value = 10 °C ÷ 10 = 1 °C per small mark", color: "green", beat: 2 },
            { shape: "label", x: 360, y: 198, text: "Check every time: if only 5 divisions in 10 °C, each mark = 2 °C!", color: "pink", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Activity 7.4 (pp. 130–131)",
          text: "To read any thermometer accurately, first calculate the smallest value it can measure: divide the temperature difference between two consecutive bigger marks by the number of smaller divisions between them."
        },
        beats: [
          beat(
            "Before dipping a laboratory thermometer into anything, inspect its scale carefully. Hold it by the stem—never by the bulb, or your warm fingers will raise the liquid!",
            "Before dipping a laboratory thermometer into anything, inspect its scale carefully. Hold it by the stem, never by the bulb, or your warm fingers will raise the liquid!"
          ),
          beat(
            "In Activity 7.4, look at two neighbouring big numbers—say 20 °C and 30 °C. The temperature gap between them is 10 °C.",
            "In Activity 7 point 4, look at two neighbouring big numbers, say 20 and 30 degrees Celsius. The temperature gap between them is 10 degrees Celsius."
          ),
          beat(
            "Now count the small equal spaces between 20 and 30. Usually there are 10 divisions, so each small mark equals 10 °C ÷ 10 = 1 °C. That is the smallest value this thermometer can read!",
            "Now count the small equal spaces between 20 and 30. Usually there are 10 divisions, so each small mark equals 10 divided by 10, which is 1 degree Celsius. That is the smallest value this thermometer can read."
          ),
          beat(
            "Watch out in exams: not every thermometer has 10 divisions! If a scale shows 10 °C divided into 5 spaces, each small mark equals 2 °C; if 1 °C has 10 spaces, each mark equals 0.1 °C.",
            "Watch out in exams: not every thermometer has 10 divisions! If a scale shows 10 degrees divided into 5 spaces, each small mark equals 2 degrees Celsius."
          )
        ],
        cues: [
          { b: 0, text: "Never hold a lab thermometer by its bulb" },
          { b: 1, text: "Find the difference between two bigger marks (e.g., 30 − 20 = 10 °C)" },
          { b: 2, text: "Divide by number of small divisions: 10 °C ÷ 10 = 1 °C" },
          { b: 3, text: "Always check the divisions on the given scale before reading" }
        ]
      },
      {
        id: "l2-correct-reading-lab",
        section: "7.3.2",
        sectionTitle: "Measuring with a Lab Thermometer",
        pill: "2. Lab Reading Rules (Activity 7.5)",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Activity 7.5: 4 Rules for Reading a Lab Thermometer",
          marks: [
            { shape: "rect", x: 110, y: 78, w: 160, h: 112, color: "cyan", beat: 0 },
            { shape: "rect", x: 113, y: 104, w: 154, h: 83, color: "cyan", beat: 0 },
            { shape: "label", x: 190, y: 198, text: "Beaker with warm water", color: "cyan", beat: 0 },

            { shape: "rect", x: 183, y: 34, w: 14, h: 122, color: "white", beat: 1 },
            { shape: "circle", cx: 190, cy: 162, r: 10, color: "pink", beat: 1 },
            { shape: "rect", x: 187, y: 92, w: 6, h: 62, color: "pink", beat: 1 },

            { shape: "line", x1: 205, y1: 92, x2: 318, y2: 92, color: "yellow", beat: 2 },
            { shape: "circle", cx: 335, cy: 92, r: 12, color: "yellow", beat: 2 },
            { shape: "circle", cx: 335, cy: 92, r: 4, color: "cyan", beat: 2 },
            { shape: "label", x: 435, y: 92, text: "Eye level with meniscus!", color: "yellow", beat: 2 },

            { shape: "label", x: 520, y: 52, text: "1. Hold vertically (upright)", color: "green", beat: 1 },
            { shape: "label", x: 520, y: 122, text: "2. Bulb clear of sides & bottom", color: "pink", beat: 1 },
            { shape: "label", x: 520, y: 150, text: "3. Read WHILE immersed", color: "cyan", beat: 3 },
            { shape: "label", x: 520, y: 178, text: "4. Eye directly in line", color: "yellow", beat: 2 }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Activity 7.5 (pp. 131–132)",
          text: "Hold the laboratory thermometer vertically so its bulb is surrounded on all sides by the liquid, without touching the bottom or sides of the beaker. Read the level while the bulb is still immersed, with your eye directly in line with the liquid column."
        },
        beats: [
          beat(
            "In Activity 7.5, you dip a laboratory thermometer into a beaker of warm water and wait until the rising liquid column stops moving—without waiting so long that the water cools down!",
            "In Activity 7 point 5, you dip a laboratory thermometer into a beaker of warm water and wait until the rising liquid column stops moving, without waiting so long that the water cools down."
          ),
          beat(
            "Rule 1 and 2: Hold the thermometer strictly vertical (not tilted), and keep the bulb surrounded by water—never let it touch the beaker's bottom or sides, which may be hotter or cooler than the water.",
            "Rules 1 and 2: Hold the thermometer strictly vertical, not tilted, and keep the bulb surrounded by water. Never let it touch the beaker's bottom or sides."
          ),
          beat(
            "Rule 3 and 4: Keep your eye directly in line with the top of the liquid column to avoid parallax error—looking from above or below gives a false number!",
            "Rules 3 and 4: Keep your eye directly in line with the top of the liquid column to avoid parallax error. Looking from above or below gives a false number."
          ),
          beat(
            "Most important rule: Read the temperature WHILE the bulb is still inside the water. Because a lab thermometer has no kink, the column drops the moment you pull it out into cooler air.",
            "Most important rule: Read the temperature while the bulb is still inside the water. Because a lab thermometer has no kink, the column drops the moment you pull it out into cooler air."
          )
        ],
        cues: [
          { b: 0, text: "Wait until the column stops rising, then read promptly" },
          { b: 1, text: "Keep stem vertical; bulb must NOT touch beaker bottom or walls" },
          { b: 2, text: "Align your eye directly with the top of the liquid column" },
          { b: 3, text: "Read WHILE immersed—column falls immediately once removed" }
        ]
      },
      {
        id: "l2-boiling-ice-readings",
        section: "7.3.2",
        sectionTitle: "Comparing Lab Readings",
        pill: "3. Boiling & Ice Readings (Activity 7.6)",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Activity 7.6: Shillong Boiling Water Readings (Table 7.2)",
          marks: [
            { shape: "rect", x: 40, y: 46, w: 310, h: 130, color: "cyan", beat: 0 },
            { shape: "label", x: 195, y: 66, text: "Student Readings in Shillong", color: "yellow", beat: 0 },
            { shape: "label", x: 195, y: 92, text: "Phiban: 97.8 °C  |  Shemphang: 98.0 °C", color: "white", beat: 0 },
            { shape: "label", x: 195, y: 118, text: "Onestar: 97.9 °C |  Kloi: 98.0 °C", color: "white", beat: 0 },
            { shape: "label", x: 195, y: 144, text: "Bandarisha: 98.1 °C  (Avg ≈ 98.0 °C)", color: "green", beat: 1 },

            { shape: "rect", x: 380, y: 46, w: 300, h: 130, color: "pink", beat: 2 },
            { shape: "label", x: 530, y: 68, text: "Key Lab Observations", color: "pink", beat: 2 },
            { shape: "label", x: 530, y: 98, text: "1. Boiling water stays steady!", color: "white", beat: 2 },
            { shape: "label", x: 530, y: 124, text: "2. Melting ice stays at 0 °C!", color: "cyan", beat: 2 },
            { shape: "label", x: 530, y: 152, text: "3. Hills boil < 100 °C (altitude)", color: "yellow", beat: 3 },

            { shape: "label", x: 360, y: 196, text: "Safety: Never touch boiling setups — teacher supervision required!", color: "pink", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Activity 7.6 & Table 7.2 (pp. 132–133)",
          text: "In Activity 7.6, Phiban and her classmates in Shillong measured boiling water as 97.8 °C to 98.1 °C. While water boils or ice melts, the temperature stays constant even as heating or melting continues."
        },
        beats: [
          beat(
            "In Activity 7.6, Phiban's teacher sets up boiling water in Shillong. Five students read the same thermometer: 97.8, 98.0, 97.9, 98.0, and 98.1 °C.",
            "In Activity 7 point 6, Phiban's teacher sets up boiling water in Shillong. Five students read the same thermometer: 97 point 8, 98 point 0, 97 point 9, 98 point 0, and 98 point 1 degrees Celsius."
          ),
          beat(
            "Why small differences? Some students may not have held their eye perfectly level with the column. Taking an average of careful readings (about 98.0 °C) gives a more reliable result.",
            "Why small differences? Some students may not have held their eye perfectly level with the column. Taking an average of careful readings, about 98 point 0 degrees Celsius, gives a more reliable result."
          ),
          beat(
            "Amazing fact from the follow-up check: as long as water keeps boiling, its temperature stays steady—and while ice is melting, its temperature also stays steady around 0 °C!",
            "Amazing fact from the follow-up check: as long as water keeps boiling, its temperature stays steady, and while ice is melting, its temperature also stays steady around 0 degrees Celsius."
          ),
          beat(
            "Why did Shillong students get ~98 °C instead of 100 °C? Shillong sits high in the hills where air pressure is lower, so water boils slightly below 100 °C. Always keep safe and never touch hot setups!",
            "Why did Shillong students get about 98 degrees instead of 100? Shillong sits high in the hills where air pressure is lower, so water boils slightly below 100 degrees Celsius. Never touch hot setups!"
          )
        ],
        cues: [
          { b: 0, text: "Table 7.2: Phiban & friends recorded 97.8 °C to 98.1 °C in Shillong" },
          { b: 1, text: "Slight reading errors come from eye angle; averaging helps" },
          { b: 2, text: "Temperature stays constant during boiling and during melting of ice" },
          { b: 3, text: "High-altitude places like Shillong boil slightly below 100 °C" }
        ]
      },
      {
        id: "l2-exam-traps",
        section: "7.3",
        sectionTitle: "Common Exam Traps & Units",
        pill: "4. Scale & Thermometer Traps",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Common Exam Traps vs Correct Science",
          leftHeader: "Common Exam Trap",
          rightHeader: "Correct Science",
          pairs: [
            { left: "Trap: Normal body = 98.6 °C", right: "Correct: 37.0 °C or 98.6 °F" },
            { left: "Trap: Write kelvin as 310 °K", right: "Correct: 310 K (no ° sign)" },
            { left: "Trap: Lift lab tube to read", right: "Correct: Read while immersed" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · §7.2–7.3 & Exercises (pp. 128–138)",
          text: "Always check the scale and unit (°C, °F, or K). Normal body temperature is 37.0 °C (98.6 °F). Never confuse 98.6 °F with 98.6 °C, never write °K, and never take a laboratory thermometer out of the liquid to read it."
        },
        beats: [
          beat(
            "Exam Trap 1: A student hears 'normal body temperature is 98.6' and writes 98.6 °C! Sanity check: 98.6 °C is almost boiling water—human body normal is 37.0 °C, which equals 98.6 °F.",
            "Exam Trap 1: A student hears normal body temperature is 98 point 6 and writes 98 point 6 degrees Celsius! Sanity check: 98 point 6 degrees Celsius is almost boiling water. Human body normal is 37 point 0 degrees Celsius, which equals 98 point 6 degrees Fahrenheit."
          ),
          beat(
            "Exam Trap 2: Writing '310 °K' for Kelvin. Remember NCERT's rule: the degree symbol (°) goes with °C and °F, NEVER with K. Write 310.15 K cleanly.",
            "Exam Trap 2: Writing 310 degree K for Kelvin. Remember NCERT's rule: the degree symbol goes with degrees Celsius and degrees Fahrenheit, never with K."
          ),
          beat(
            "Exam Trap 3: Lifting a laboratory thermometer out of warm water to bring it closer to your eyes, or using a clinical thermometer to measure ice-cold water. Keep the lab bulb immersed while reading, and match each thermometer to its job!",
            "Exam Trap 3: Lifting a laboratory thermometer out of warm water to bring it closer to your eyes, or using a clinical thermometer to measure ice-cold water. Keep the lab bulb immersed while reading, and match each thermometer to its job!"
          )
        ],
        cues: [
          { b: 0, text: "Sanity check: 98.6 °F is healthy body; 98.6 °C is nearly boiling!" },
          { b: 1, text: "No ° sign with Kelvin: write 273.15 K, never 273.15 °K" },
          { b: 2, text: "Read lab thermometer immersed; never put clinical in ice/boiling water" }
        ]
      },
      {
        id: "l2-air-temperature",
        section: "7.3.3",
        sectionTitle: "Air Temperature",
        pill: "5. Air & Room Temperature (Activity 7.7)",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Daily Air Temperature Cycle & Weather Reports",
          marks: [
            { shape: "line", x1: 60, y1: 160, x2: 430, y2: 160, color: "white", beat: 0 },
            { shape: "line", x1: 60, y1: 42, x2: 60, y2: 160, color: "white", beat: 0 },
            { shape: "label", x: 52, y: 36, text: "Temp", color: "white", beat: 0 },

            { shape: "line", x1: 80, y1: 138, x2: 155, y2: 146, color: "cyan", beat: 1 },
            { shape: "line", x1: 155, y1: 146, x2: 265, y2: 62, color: "yellow", beat: 1 },
            { shape: "line", x1: 265, y1: 62, x2: 405, y2: 118, color: "pink", beat: 1 },

            { shape: "circle", cx: 155, cy: 146, r: 6, color: "cyan", beat: 2 },
            { shape: "label", x: 155, y: 176, text: "Dawn (Min)", color: "cyan", beat: 2 },
            { shape: "circle", cx: 265, cy: 62, r: 6, color: "pink", beat: 2 },
            { shape: "label", x: 265, y: 46, text: "Afternoon (Max)", color: "pink", beat: 2 },

            { shape: "rect", x: 470, y: 46, w: 205, h: 118, color: "green", beat: 0 },
            { shape: "label", x: 572, y: 68, text: "Wall Room Thermometer", color: "green", beat: 0 },
            { shape: "label", x: 572, y: 96, text: "Labs, clinics, hospitals", color: "white", beat: 0 },
            { shape: "label", x: 572, y: 122, text: "Activity 7.7: 10-day log", color: "yellow", beat: 2 },
            { shape: "label", x: 572, y: 146, text: "Max & Min air temp", color: "cyan", beat: 2 },

            { shape: "label", x: 360, y: 198, text: "Water warms & cools slower than air — why coastal cities have milder weather!", color: "yellow", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · §7.3.3 & Activity 7.7 (pp. 133–135)",
          text: "Wall thermometers in school labs, clinics, and hospitals give an approximate room temperature. Weather reports list daily Maximum and Minimum air temperatures. In Activity 7.7, tracking 10 days reveals daily highs and lows."
        },
        beats: [
          beat(
            "Have you noticed a thermometer hanging on the wall of your school lab, doctor's clinic, or hospital? That room thermometer gives an approximate idea of indoor air temperature.",
            "Have you noticed a thermometer hanging on the wall of your school lab, doctor's clinic, or hospital? That room thermometer gives an approximate idea of indoor air temperature."
          ),
          beat(
            "Across the day, outdoor air cools down to a Minimum around early morning and warms up to a Maximum in the afternoon after hours of sunshine.",
            "Across the day, outdoor air cools down to a minimum around early morning and warms up to a maximum in the afternoon after hours of sunshine."
          ),
          beat(
            "In Activity 7.7, you record the Maximum and Minimum air temperature from newspapers, TV news, or weather apps for 10 successive days in Table 7.3—and compare how seasons and cities differ across India.",
            "In Activity 7 point 7, you record the maximum and minimum air temperature from newspapers, TV news, or weather apps for 10 successive days, and compare how seasons and cities differ across India."
          ),
          beat(
            "Bonus insight from classroom water-vs-air checks: water warms up and cools down slower than air. That is why coastal cities like Mumbai and Chennai stay milder than inland cities like Delhi or Nagpur!",
            "Bonus insight from water versus air checks: water warms up and cools down slower than air. That is why coastal cities like Mumbai and Chennai stay milder than inland cities like Delhi or Nagpur!"
          )
        ],
        cues: [
          { b: 0, text: "Room thermometers on walls show approximate indoor air temperature" },
          { b: 1, text: "Air temperature is usually lowest near dawn, highest in afternoon" },
          { b: 2, text: "Activity 7.7: Log 10 days of Max & Min weather report data" },
          { b: 3, text: "Water changes temperature slower than air → milder coastal weather" }
        ]
      },
      {
        id: "l2-anna-mani-mastery",
        section: "7.3.3",
        sectionTitle: "Know a Scientist: Anna Mani",
        pill: "6. Anna Mani & Chapter Mastery",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Anna Mani (1918–2001) & Measurement Mastery",
          center: "Anna Mani (1918–2001)",
          items: [
            { label: "Weather Woman of India", detail: "Pioneered Indian meteorology" },
            { label: "Indigenous Instruments", detail: "Built reliable weather sensors" },
            { label: "Renewable Energy", detail: "Mapped wind & solar power" },
            { label: "Golden Principle", detail: "Precision > guesswork every time" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Know a Scientist (pp. 123, 135)",
          text: "Anna Mani (1918–2001), known as the 'Weather Woman of India', invented and built numerous weather-measuring instruments in India and explored wind and solar energy—making India a leader in weather science and renewable energy."
        },
        beats: [
          beat(
            "Remember the quote at the very start of Chapter 7? 'Wrong measurements are worse than no measurements at all.' Those words come from Anna Mani (1918–2001), celebrated as the 'Weather Woman of India'.",
            "Remember the quote at the very start of Chapter 7? Wrong measurements are worse than no measurements at all. Those words come from Anna Mani, celebrated as the Weather Woman of India."
          ),
          beat(
            "Before Anna Mani's work, India had to import expensive weather instruments. She designed and built accurate thermometers, barometers, and weather sensors right here in India—and pioneered wind and solar energy mapping.",
            "Before Anna Mani's work, India had to import expensive weather instruments. She designed and built accurate weather sensors right here in India, and pioneered wind and solar energy mapping."
          ),
          beat(
            "Let's connect the whole chapter: touch can mislead (Activity 7.1), temperature gives a reliable number (°C, °F, or SI unit K), and choosing and reading the right thermometer—clinical or lab—turns everyday curiosity into true science!",
            "Let's connect the whole chapter: touch can mislead, temperature gives a reliable number in Celsius, Fahrenheit, or kelvin, and choosing and reading the right thermometer turns everyday curiosity into true science!"
          )
        ],
        cues: [
          { b: 0, text: "Anna Mani (1918–2001): 'Weather Woman of India'" },
          { b: 1, text: "Built Indian weather instruments; explored wind & solar energy" },
          { b: 2, text: "Full chain: Avoid touch guesses → pick right thermometer → read accurately" }
        ]
      }
    ]
  }
};