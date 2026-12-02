import { beat } from "./c6-part1-ch1-ch2.mjs";

export const ENG_CH1 = {
  id: "cbse-6-english-a-bottle-of-dew",
  classNum: 6,
  subject: "english",
  chapter: "a-bottle-of-dew",
  title: "A Bottle of Dew",
  textbookRef: "NCERT Class 6 Poorvi · Unit 1 Ch. 1 A Bottle of Dew",
  levels: {
    level1: {
      title: "Level 1: Story, Characters & Themes",
      subtitle: "Plot arc, key scenes, character sketches, and Sudha Murty's central message",
      steps: [
        {
          id: "eng1-l1-s1",
          section: "1.1",
          sectionTitle: "Rama Natha's Obsession & Neglect",
          pill: "1. Story Setup",
          kind: "chalkboard",
          visual: {
            type: "chalk-diagram",
            width: 720,
            height: 210,
            shapes: [
              { shape: "label", x: 360, y: 24, text: "Rama Natha's Early Mistake", color: "yellow", beat: 0 },
              { shape: "rect", x: 30, y: 55, w: 185, h: 75, color: "green", beat: 0 },
              { shape: "label", x: 122, y: 85, text: "Large Tracts of Land", color: "white", beat: 0 },
              { shape: "label", x: 122, y: 108, text: "(Left Neglected)", color: "green", beat: 0 },
              { shape: "line", x1: 215, y1: 92, x2: 265, y2: 92, color: "cyan", beat: 1 },
              { shape: "rect", x: 265, y: 55, w: 190, h: 75, color: "cyan", beat: 1 },
              { shape: "label", x: 360, y: 85, text: "Magic Potion Hunt", color: "white", beat: 1 },
              { shape: "label", x: 360, y: 108, text: "(Turn objects to gold)", color: "cyan", beat: 1 },
              { shape: "line", x1: 455, y1: 92, x2: 505, y2: 92, color: "pink", beat: 2 },
              { shape: "rect", x: 505, y: 55, w: 185, h: 75, color: "pink", beat: 2 },
              { shape: "label", x: 597, y: 85, text: "Money Wasted", color: "white", beat: 2 },
              { shape: "label", x: 597, y: 108, text: "(Cheated repeatedly)", color: "pink", beat: 2 },
              { shape: "rect", x: 110, y: 150, w: 500, h: 42, color: "yellow", beat: 3 },
              { shape: "label", x: 360, y: 176, text: "Madhumati: Tired, worried, seeking a wise solution", color: "yellow", beat: 3 }
            ]
          },
          textbookBox: {
            ref: "Poorvi · Unit 1 Ch. 1 (Part I)",
            text: "Rama Natha inherited large tracts of land from his father, a rich landlord, but ignored farming to chase a magic potion."
          },
          beats: [
            beat(
              "Rama Natha is the son of a wealthy landlord. When his father passes away, Rama Natha inherits large tracts of fertile land—everything he needs for a comfortable life.",
              "Rama Natha is the son of a wealthy landlord. When his father passes away, he inherits large tracts of fertile land—everything he needs for a comfortable life."
            ),
            beat(
              "Instead of caring for those fields, he becomes obsessed with one wild dream: finding a magic potion that can turn any ordinary object into pure gold.",
              "Instead of caring for those fields, he becomes obsessed with one wild dream: finding a magic potion that can turn any ordinary object into pure gold."
            ),
            beat(
              "Tricksters quickly spot his blind belief. People promise to reveal the secret formula, take his money, and cheat him again and again—yet Rama Natha refuses to give up.",
              "Tricksters quickly spot his blind belief. People promise to reveal the secret formula, take his money, and cheat him again and again, yet Rama Natha refuses to give up."
            ),
            beat(
              "His wife, Madhumati, grows tired and deeply worried as she watches their savings shrink. She knows something must change before they lose everything.",
              "His wife, Madhumati, grows tired and deeply worried as she watches their savings shrink. She knows something must change before they lose everything."
            )
          ],
          cues: [
            { b: 0, text: "Inherited rich tracts of land" },
            { b: 1, text: "Obsessed with a gold-making potion" },
            { b: 2, text: "Cheated often, still kept spending" },
            { b: 3, text: "Madhumati worried about lost wealth" }
          ]
        },
        {
          id: "eng1-l1-s2",
          section: "1.2",
          sectionTitle: "Sage Mahipati's Wise Condition",
          pill: "2. Sage's Task",
          kind: "chalkboard",
          visual: {
            type: "flow-diagram",
            title: "Sage Mahipati's Three-Part Instruction",
            items: [
              "1. Plant banana trees & tend them yourself",
              "2. Collect 5 litres of winter morning dew",
              "3. Bring the full bottle back to the sage"
            ]
          },
          textbookBox: {
            ref: "Poorvi · Unit 1 Ch. 1 (Part I)",
            text: "Sage Mahipati, returning from the Himalayas, told Rama Natha to plant banana plants and gather five litres of morning dew with his own hands."
          },
          beats: [
            beat(
              "One day, a famous sage named Mahipati arrives in the town after his travels in the Himalayas. Rama Natha rushes to become his follower and immediately asks about the magic potion.",
              "One day, a famous sage named Mahipati arrives in the town after returning from the Himalayas. Rama Natha rushes to become his follower and asks about the magic potion."
            ),
            beat(
              "To Rama Natha's surprise, Sage Mahipati does not scold him. Instead, the wise sage claims that making the potion is easy—but requires a strict condition starting on Rama Natha's own land.",
              "To Rama Natha's surprise, Sage Mahipati does not scold him. Instead, the wise sage claims that making the potion is easy, but requires a strict condition on his own land."
            ),
            beat(
              "Rule one: Rama Natha must plant banana trees and water and care for them with his own hands. Rule two: During winter mornings, he must collect five litres of dew from those leaves himself.",
              "Rule one: Rama Natha must plant banana trees and care for them with his own hands. Rule two: On winter mornings, he must collect five litres of dew from the leaves himself."
            ),
            beat(
              "When Rama Natha worries that winter lasts only a few months, the sage replies calmly that it may take years. Eager for gold, Rama Natha agrees—never guessing the sage's clever plan!",
              "When Rama Natha worries that winter lasts only a few months, the sage replies it may take years. Eager for gold, Rama Natha agrees, never guessing the sage's clever plan."
            )
          ],
          cues: [
            { b: 0, text: "Sage arrives from the Himalayas" },
            { b: 1, text: "Plant & tend banana trees yourself" },
            { b: 2, text: "Collect 5 litres of winter dew" },
            { b: 3, text: "Strict rule: do every task by hand" }
          ]
        },
        {
          id: "eng1-l1-s3",
          section: "1.3",
          sectionTitle: "The Plantation & Madhumati's Role",
          pill: "3. Six Years of Effort",
          kind: "chalkboard",
          visual: {
            type: "compare-table",
            title: "Teamwork Across Six Years",
            headers: ["Rama Natha's Effort", "Madhumati's Effort"],
            rows: [
              ["Cleared neglected tracts of land", "Collected ripe banana bunches"],
              ["Planted & watered banana trees", "Sold fruits daily in the market"],
              ["Gathered 5L winter morning dew", "Saved earnings in a big gold box"]
            ]
          },
          textbookBox: {
            ref: "Poorvi · Unit 1 Ch. 1 (Part II)",
            text: "Year after year, Rama Natha's plantation grew huge. He tended every tree carefully, while Madhumati gathered and sold the crop."
          },
          beats: [
            beat(
              "For the first time in years, Rama Natha walks out to his empty fields and cleans them up. He plants rows of banana saplings and begins watering and tending them every single day.",
              "For the first time in years, Rama Natha walks out to his empty fields and cleans them up. He plants rows of banana saplings and begins watering and tending them every day."
            ),
            beat(
              "Because winter lasts only a few months each year, collecting five whole litres of morning dew drop by drop is slow work. It takes Rama Natha six full years of patience!",
              "Because winter lasts only a few months each year, collecting five whole litres of dew drop by drop is slow work. It takes Rama Natha six full years of patience."
            ),
            beat(
              "Over those six years, his small patch transforms into a thriving, huge banana plantation. Rama Natha stays busy caring for the plants and carefully guarding his bottle of dew.",
              "Over those six years, his small patch transforms into a thriving, huge banana plantation. Rama Natha stays busy caring for the plants and guarding his bottle of dew."
            ),
            beat(
              "Meanwhile, wise Madhumati steps in as an equal partner. She gathers the ripe bananas from the plantation and sells them in the market, steadily turning the harvest into real income.",
              "Meanwhile, wise Madhumati steps in as an equal partner. She gathers the ripe bananas from the plantation and sells them in the market, steadily turning the harvest into real income."
            )
          ],
          cues: [
            { b: 0, text: "Cleaned fields & planted bananas" },
            { b: 1, text: "Six years to fill 5 litres of dew" },
            { b: 2, text: "Small patch became huge plantation" },
            { b: 3, text: "Madhumati sold fruit in the market" }
          ]
        },
        {
          id: "eng1-l1-s4",
          section: "1.4",
          sectionTitle: "The Copper Vessel & The Big Box",
          pill: "4. The Climax",
          kind: "chalkboard",
          visual: {
            type: "chalk-diagram",
            width: 720,
            height: 210,
            shapes: [
              { shape: "label", x: 360, y: 24, text: "The Moment of Truth: Illusion vs Reality", color: "yellow", beat: 0 },
              { shape: "rect", x: 35, y: 52, w: 280, h: 95, color: "pink", beat: 0 },
              { shape: "label", x: 175, y: 80, text: "5L Dew + Chant + Copper Vessel", color: "white", beat: 0 },
              { shape: "circle", cx: 70, cy: 118, r: 14, color: "cyan", beat: 1 },
              { shape: "label", x: 195, y: 122, text: "Nothing turns to gold!", color: "pink", beat: 1 },
              { shape: "line", x1: 315, y1: 100, x2: 405, y2: 100, color: "yellow", beat: 2 },
              { shape: "rect", x: 405, y: 52, w: 280, h: 95, color: "green", beat: 2 },
              { shape: "label", x: 545, y: 80, text: "Madhumati Opens Big Box", color: "white", beat: 2 },
              { shape: "label", x: 545, y: 118, text: "Stacks of Real Gold Coins!", color: "yellow", beat: 2 },
              { shape: "rect", x: 110, y: 162, w: 500, h: 36, color: "cyan", beat: 3 },
              { shape: "label", x: 360, y: 185, text: "Sage Mahipati: 'Hard work created this wealth, not magic.'", color: "cyan", beat: 3 }
            ]
          },
          textbookBox: {
            ref: "Poorvi · Unit 1 Ch. 1 (Part II)",
            text: "Rama Natha sprinkled a few drops on a copper vessel and waited. Nothing happened! Then Madhumati opened a big box shining with stacks of gold coins."
          },
          beats: [
            beat(
              "At the end of six years, Rama Natha proudly carries his five-litre bottle of dew to Sage Mahipati. The sage smiles, mutters a sacred chant over the water, and says, 'Try it out.'",
              "At the end of six years, Rama Natha proudly carries his five-litre bottle of dew to Sage Mahipati. The sage smiles, mutters a chant over the water, and says, 'Try it out.'"
            ),
            beat(
              "Rama Natha sprinkles a few drops onto a copper vessel and waits excitedly. Nothing happens! Feeling betrayed, he bursts out angrily: 'This is cheating! I have wasted six precious years of my life.'",
              "Rama Natha sprinkles a few drops onto a copper vessel and waits. Nothing happens! Feeling betrayed, he cries out: 'This is cheating! I have wasted six precious years of my life.'"
            ),
            beat(
              "Calmly smiling, Sage Mahipati calls Madhumati forward. She brings a large box and lifts the lid—inside shine neat, glittering stacks of real gold coins!",
              "Calmly smiling, Sage Mahipati calls Madhumati forward. She brings a large box and lifts the lid—inside shine neat, glittering stacks of real gold coins!"
            ),
            beat(
              "Rama Natha stares in disbelief. The sage explains that there is no magic potion: Rama Natha's hard work grew the plantation, and Madhumati's market sales turned those bananas into gold.",
              "Rama Natha stares in disbelief. The sage explains there is no magic potion: Rama Natha's hard work grew the plantation, and Madhumati's market sales turned those bananas into gold."
            )
          ],
          cues: [
            { b: 0, text: "Sage mutters chant over 5L dew" },
            { b: 1, text: "Copper stays copper -> angry cry" },
            { b: 2, text: "Madhumati reveals box of gold" },
            { b: 3, text: "Bananas sold = real earned wealth" }
          ]
        },
        {
          id: "eng1-l1-s5",
          section: "1.5",
          sectionTitle: "Rama Natha, Madhumati & Sage Mahipati",
          pill: "5. Character Sketches",
          kind: "chalkboard",
          visual: {
            type: "concept-map",
            title: "Three Pillars of the Folk Tale",
            center: "A Bottle of Dew",
            items: [
              "Rama Natha: Naive dreamer -> disciplined farmer",
              "Madhumati: Patient, practical & smart seller",
              "Sage Mahipati: Wise mentor using a clever trick",
              "Sudha Murty: Uses folk wisdom to teach effort"
            ]
          },
          textbookBox: {
            ref: "Poorvi · Unit 1 Ch. 1 (Author: Sudha Murty)",
            text: "Adapted from Sudha Murty's 'The Magic Drum and Other Favourite Stories', each character reflects a distinct human quality."
          },
          beats: [
            beat(
              "Rama Natha begins as gullible and idle, chasing shortcuts instead of using his inheritance. Yet he also shows determination: once given a clear goal, he works steadily for six years and accepts wisdom humbly at the end.",
              "Rama Natha begins as gullible and idle, chasing shortcuts instead of using his land. Yet he shows determination: once given a clear goal, he works for six years and accepts wisdom humbly."
            ),
            beat(
              "Madhumati is the quiet backbone of the story. Though worried by her husband's reckless spending, she never gives up on him. She stays patient, handles the market sales wisely, and safeguards every earned coin.",
              "Madhumati is the quiet backbone of the story. Though worried by her husband's spending, she stays patient, handles the market sales wisely, and safeguards every earned coin."
            ),
            beat(
              "Sage Mahipati is observant, compassionate, and clever. He knows lecturing a stubborn dreamer rarely works, so he designs an action-based trick that lets Rama Natha discover the truth through experience.",
              "Sage Mahipati is observant, compassionate, and clever. He knows lecturing a stubborn dreamer rarely works, so he designs an action-based trick that lets Rama Natha learn by doing."
            ),
            beat(
              "Author Sudha Murty writes in the crisp style of Indian folk tales—simple dialogue, vivid turning points, and memorable characters whose actions carry the moral.",
              "Author Sudha Murty writes in the crisp style of Indian folk tales: simple dialogue, vivid turning points, and memorable characters whose actions carry the moral."
            )
          ],
          cues: [
            { b: 0, text: "Rama Natha: flawed yet determined" },
            { b: 1, text: "Madhumati: patient, sharp partner" },
            { b: 2, text: "Mahipati: teaches through action" },
            { b: 3, text: "Folk tale style by Sudha Murty" }
          ]
        },
        {
          id: "eng1-l1-s6",
          section: "1.6",
          sectionTitle: "Hard Work Creates Real Magic",
          pill: "6. Theme & Moral",
          kind: "chalkboard",
          visual: {
            type: "flow-diagram",
            title: "The Core Message of the Story",
            items: [
              "Shortcuts & superstition waste time and money",
              "Consistent hard work builds lasting resources",
              "Teamwork & smart effort turn toil into 'gold'"
            ]
          },
          textbookBox: {
            ref: "Poorvi · Unit 1 Ch. 1 (Ending)",
            text: "Rama Natha understood the wisdom behind the sage's words and worked even harder on his plantation from that day on."
          },
          beats: [
            beat(
              "Why did Sage Mahipati say, 'If I had told you about this earlier, you would not have listened to me'? Because Rama Natha's mind was closed by the allure of easy magic.",
              "Why did Sage Mahipati say, 'If I had told you earlier, you would not have listened to me'? Because Rama Natha's mind was closed by the allure of easy magic."
            ),
            beat(
              "Notice the irony in the title 'A Bottle of Dew'. The dew itself had zero magical power—yet chasing that bottle forced Rama Natha out into the sun and soil every morning.",
              "Notice the irony in the title 'A Bottle of Dew'. The dew itself had zero magical power, yet chasing that bottle forced Rama Natha out into the sun and soil every morning."
            ),
            beat(
              "The central theme is clear: there is no magic potion for success. Real prosperity grows from three roots—diligent labour, patience across seasons, and teamwork at home.",
              "The central theme is clear: there is no magic potion for success. Real prosperity grows from three roots: diligent labour, patience across seasons, and teamwork at home."
            ),
            beat(
              "From that day onward, Rama Natha no longer hunts for miracles. Understanding the sage's wisdom, he works even harder on his plantation—proving he is truly transformed.",
              "From that day onward, Rama Natha no longer hunts for miracles. Understanding the sage's wisdom, he works even harder on his plantation, proving he is truly transformed."
            )
          ],
          cues: [
            { b: 0, text: "Sage's trick bypassed stubbornness" },
            { b: 1, text: "Irony: dew wasn't magic, effort was" },
            { b: 2, text: "Theme: effort + patience + teamwork" },
            { b: 3, text: "Transformation: works even harder" }
          ]
        }
      ]
    },
    level2: {
      title: "Level 2: Textual Evidence, Grammar & Exam Mastery",
      subtitle: "NCERT exercises, homophones, connectors, writing skills, and exam strategy",
      steps: [
        {
          id: "eng1-l2-s1",
          section: "2.1",
          sectionTitle: "Key Quotes & Scene Analysis",
          pill: "1. Textual Evidence",
          kind: "chalkboard",
          visual: {
            type: "compare-table",
            title: "Textual Moments & Deep Meaning",
            headers: ["Story Moment", "What It Reveals"],
            rows: [
              ["Spends all time on magic potion", "Blind faith invites cheaters"],
              ["Drops on copper do nothing", "No shortcut turns metal to gold"],
              ["Madhumati opens gold coin box", "Effort + sales created wealth"]
            ]
          },
          textbookBox: {
            ref: "Poorvi · Let us think and reflect",
            text: "Extract 1: 'He spent all his time to learn about the magic potion. People cheated him often...' Extract 2: 'This is cheating, I have wasted six precious years...'"
          },
          beats: [
            beat(
              "In NCERT's 'Let us think and reflect', Extract 1 highlights why Madhumati was worried: Rama Natha was spending all his time and money on fake promises instead of managing his inherited land.",
              "In NCERT's 'Let us think and reflect', Extract 1 highlights why Madhumati was worried: Rama Natha was spending all his time and money on fake promises instead of managing his land."
            ),
            beat(
              "Who took advantage of him? Cheaters—people who pretended to know the secret potion just to take his money. Yet his stubborn hope kept him from quitting.",
              "Who took advantage of him? Cheaters—people who pretended to know the secret potion just to take his money. Yet his stubborn hope kept him from quitting."
            ),
            beat(
              "In Extract 2, Rama Natha snaps, 'This is cheating!' when the copper vessel does not change. Notice the irony: he accuses the honest sage of cheating, after years of letting real con artists cheat him!",
              "In Extract 2, Rama Natha snaps, 'This is cheating!' when the copper vessel does not change. Notice the irony: he accuses the honest sage of cheating, after years of letting con artists cheat him!"
            ),
            beat(
              "When answering extract questions in exams, always quote the exact trigger—the copper vessel failing—and then connect it to Madhumati's gold box and the sage's explanation.",
              "When answering extract questions in exams, always quote the exact trigger—the copper vessel failing—and then connect it to Madhumati's gold box and the sage's explanation."
            )
          ],
          cues: [
            { b: 0, text: "Extract 1: reckless spending worry" },
            { b: 1, text: "Cheaters exploited blind belief" },
            { b: 2, text: "Extract 2: irony of 'cheating' cry" },
            { b: 3, text: "Link vessel test to gold box reveal" }
          ]
        },
        {
          id: "eng1-l2-s2",
          section: "2.2",
          sectionTitle: "NCERT Glossary & Cloze Practice",
          pill: "2. Vocabulary",
          kind: "chalkboard",
          visual: {
            type: "concept-map",
            title: "Core Words from Poorvi Ch. 1",
            center: "Story Words",
            items: [
              "tracts: large areas | tended: looked after",
              "potion: magic liquid | chant: repeated prayer",
              "muttered: spoke softly | precious: valuable",
              "wisdom: deep understanding | cheated: tricked"
            ]
          },
          textbookBox: {
            ref: "Poorvi · Glossary & Let us learn (Cloze)",
            text: "Word bank: promised, spending, cheated, luck, remember, huge, difficult, market (6 used in the coconut farmer paragraph, 2 extra!)."
          },
          beats: [
            beat(
              "Let's master the exact NCERT glossary words: 'tracts' means large areas of land; 'potion' is a liquid with magical properties; 'tended' means cared for or looked after.",
              "Let's master the exact NCERT glossary words: 'tracts' means large areas of land; 'potion' is a liquid with magical properties; 'tended' means cared for or looked after."
            ),
            beat(
              "In the climax, Sage Mahipati 'muttered' (spoke in a low, unclear voice) a 'chant' (sacred words repeated like a prayer). Rama Natha calls his six years 'precious' (very valuable) before gaining 'wisdom' (deep understanding).",
              "In the climax, Sage Mahipati 'muttered'—spoke in a low voice—a 'chant', or sacred words. Rama Natha calls his six years 'precious', meaning valuable, before gaining 'wisdom', or deep understanding."
            ),
            beat(
              "NCERT's 'Let us learn' gives a fill-in-the-blank story about a coconut farmer using words from the chapter: 'huge' coconut plantation, did not depend on 'luck', every day was 'difficult', 'promised' to pay, felt 'cheated', and 'remember' buying.",
              "NCERT's 'Let us learn' gives a fill-in-the-blank story about a coconut farmer using chapter words: 'huge' coconut plantation, did not depend on 'luck', every day was 'difficult', 'promised' to pay, felt 'cheated', and 'remember' buying."
            ),
            beat(
              "Watch the smart trap in that exercise: the word box lists eight words, including 'spending' and 'market', which are two extra distractors you must NOT force into the blanks!",
              "Watch the smart trap in that exercise: the word box lists eight words, including 'spending' and 'market', which are two extra distractors you must not force into the blanks!"
            )
          ],
          cues: [
            { b: 0, text: "tracts, potion, tended meanings" },
            { b: 1, text: "muttered, chant, precious, wisdom" },
            { b: 2, text: "Coconut farmer cloze: 6 exact fits" },
            { b: 3, text: "Trap: 2 extra words left unused" }
          ]
        },
        {
          id: "eng1-l2-s3",
          section: "2.3",
          sectionTitle: "Same Sound, Different Meaning",
          pill: "3. Homophones",
          kind: "chalkboard",
          visual: {
            type: "compare-table",
            title: "NCERT Poorvi Homophone Pairs",
            headers: ["Story Word", "Homophone & Meaning"],
            rows: [
              ["dew (morning water drops)", "due (scheduled or owed later)"],
              ["your (belonging to you)", "you're (short for 'you are')"],
              ["one (the number 1)", "won (past tense of win)"]
            ]
          },
          textbookBox: {
            ref: "Poorvi · Let us learn (Homophones)",
            text: "Pairs in NCERT: I/eye, your/you're, dew/due, son/sun, one/won, ate/eight, see/sea, plus rows/rose. Challenge: use both in one sentence!"
          },
          beats: [
            beat(
              "Homophones are words that sound identical when spoken aloud, yet have different spellings and meanings—like 'dew' (tiny water drops on cool leaves) and 'due' (expected or owed at a set time).",
              "Homophones are words that sound identical when spoken aloud, yet have different spellings and meanings—like 'dew', tiny drops on cool leaves, and 'due', expected or owed at a set time."
            ),
            beat(
              "Check every pair in NCERT's Column A and B: I/eye, your/you're (contraction of 'you are'), dew/due, son/sun, one/won (past tense of win), ate/eight, and see/sea—plus related pairs like tail/tale and there/their.",
              "Check every pair in NCERT's Column A and B: I and eye, your and you're (short for you are), dew and due, son and sun, one and won, ate and eight, and see and sea—plus pairs like tail and tale, or there and their."
            ),
            beat(
              "NCERT asks you to put BOTH words of a pair into a single clear sentence! For example: 'I ate eight ripe bananas.' Or: 'My son woke up early to watch the rising sun.'",
              "NCERT asks you to put both words of a pair into a single clear sentence! For example: 'I ate eight ripe bananas.' Or: 'My son woke up early to watch the rising sun.'"
            ),
            beat(
              "Here are two more exam-ready examples: 'The morning dew fell before the rent was due.' And: 'Our team won one shiny gold medal near the sea we could see.'",
              "Here are two more exam-ready examples: 'The morning dew fell before the rent was due.' And: 'Our team won one shiny gold medal near the sea we could see.'"
            )
          ],
          cues: [
            { b: 0, text: "Same sound, diff spelling & meaning" },
            { b: 1, text: "NCERT list: I/eye, dew/due, one/won" },
            { b: 2, text: "Use both words in one clear sentence" },
            { b: 3, text: "Check your/you're & there/their carefully" }
          ]
        },
        {
          id: "eng1-l2-s4",
          section: "2.4",
          sectionTitle: "Conjunctions, Tense & Word Building",
          pill: "4. Connectors & Grammar",
          kind: "chalkboard",
          visual: {
            type: "flow-diagram",
            title: "Grammar Toolkit in A Bottle of Dew",
            items: [
              "Time Connectors: 'before', 'as soon as'",
              "Reason Connectors: 'because', 'as'",
              "Past Tense & Compounds: tended, landlord"
            ]
          },
          textbookBox: {
            ref: "Poorvi · Let us learn (Connecting Words)",
            text: "Match Column A & B using because, before, as soon as, as: 'The children submitted their work before the deadline.' / '...as soon as the bell rang.'"
          },
          beats: [
            beat(
              "In NCERT's matching activity, connecting words (conjunctions) answer two key questions: 'When?' and 'Why?'. Time connectors like 'before' and 'as soon as' tell us when an action happened.",
              "In NCERT's matching activity, connecting words—conjunctions—answer two key questions: 'When?' and 'Why?'. Time connectors like 'before' and 'as soon as' tell us when an action happened."
            ),
            beat(
              "Look at the worked NCERT answers: 'The children submitted their work before the deadline' (When?) and 'The children ran towards the gate as soon as the bell rang' (When?).",
              "Look at the worked NCERT answers: 'The children submitted their work before the deadline' and 'The children ran towards the gate as soon as the bell rang'—both answer When."
            ),
            beat(
              "Reason connectors—'because' and 'as'—answer Why: 'He did not want to try rock climbing because of his fear of heights' and 'Nitin was late to school today as there was a traffic jam.'",
              "Reason connectors—'because' and 'as'—answer Why: 'He did not want to try rock climbing because of his fear of heights' and 'Nitin was late to school today as there was a traffic jam.'"
            ),
            beat(
              "Also notice two word patterns across the story: simple past tense verbs for storytelling (regular like tended/sprinkled, irregular like spent/understood) and compound or affixed words like 'landlord', 'plantation' (plant + -ation), and 'carefully' (care + -ful + -ly).",
              "Also notice two word patterns across the story: simple past tense verbs for storytelling—tended, sprinkled, spent, understood—and compound or affixed words like landlord, plantation, and carefully."
            )
          ],
          cues: [
            { b: 0, text: "When? -> before, as soon as" },
            { b: 1, text: "Why? -> because, as" },
            { b: 2, text: "Worked NCERT sentence matches" },
            { b: 3, text: "Past tense verbs & word building" }
          ]
        },
        {
          id: "eng1-l2-s5",
          section: "2.5",
          sectionTitle: "Madhumati's Day & Banana Essay",
          pill: "5. Listening & Writing",
          kind: "chalkboard",
          visual: {
            type: "chalk-diagram",
            width: 720,
            height: 210,
            shapes: [
              { shape: "label", x: 360, y: 22, text: "NCERT Writing Plan: Describing a Banana", color: "yellow", beat: 0 },
              { shape: "circle", cx: 360, cy: 112, r: 44, color: "yellow", beat: 0 },
              { shape: "label", x: 360, y: 116, text: "BANANA", color: "yellow", beat: 0 },
              { shape: "rect", x: 30, y: 45, w: 220, h: 52, color: "green", beat: 1 },
              { shape: "label", x: 140, y: 67, text: "Colour & Peel", color: "white", beat: 1 },
              { shape: "label", x: 140, y: 86, text: "Yellow/green, smooth & soft", color: "green", beat: 1 },
              { shape: "line", x1: 250, y1: 71, x2: 318, y2: 100, color: "green", beat: 1 },
              { shape: "rect", x: 30, y: 132, w: 220, h: 52, color: "cyan", beat: 1 },
              { shape: "label", x: 140, y: 154, text: "Smell & Taste", color: "white", beat: 1 },
              { shape: "label", x: 140, y: 173, text: "Fruity aroma, sweet & creamy", color: "cyan", beat: 1 },
              { shape: "line", x1: 250, y1: 158, x2: 318, y2: 124, color: "cyan", beat: 1 },
              { shape: "rect", x: 470, y: 45, w: 220, h: 52, color: "pink", beat: 2 },
              { shape: "label", x: 580, y: 67, text: "When I Eat It", color: "white", beat: 2 },
              { shape: "label", x: 580, y: 86, text: "Breakfast or school break", color: "pink", beat: 2 },
              { shape: "line", x1: 470, y1: 71, x2: 402, y2: 100, color: "pink", beat: 2 },
              { shape: "rect", x: 470, y: 132, w: 220, h: 52, color: "yellow", beat: 2 },
              { shape: "label", x: 580, y: 154, text: "Why It Is Healthy", color: "white", beat: 2 },
              { shape: "label", x: 580, y: 173, text: "Vitamins, fibre, instant energy", color: "yellow", beat: 2 },
              { shape: "line", x1: 470, y1: 158, x2: 402, y2: 124, color: "yellow", beat: 2 },
              { shape: "label", x: 360, y: 198, text: "Explore Fact: Blue Java ('Ice Cream') banana has blue skin & creamy taste!", color: "white", beat: 3 }
            ]
          },
          textbookBox: {
            ref: "Poorvi · Let us listen, write & explore",
            text: "Practice: (1) Sequence Madhumati's banana trip, (2) Write 8 sentences on a banana, (3) Create a /b/ tongue twister like 'Bunty bhaiya bought a big bunch of bananas.'"
          },
          beats: [
            beat(
              "In 'Let us listen', you track the exact order of Madhumati's generous day: first visiting her mother with two dozen bananas, going to the market to sell, meeting her friend Kalawati, gifting a bunch to her neighbour, giving two bananas to a hungry boy, and heading home with just a few left.",
              "In 'Let us listen', you track the order of Madhumati's generous day: visiting her mother with two dozen bananas, selling in the market, meeting Kalawati, gifting a bunch to her neighbour, giving two to a hungry boy, and heading home."
            ),
            beat(
              "In 'Let us write', NCERT gives a six-part mind map to write eight clear sentences describing a banana: its yellow or green peel, its smooth and soft feel, and its fresh, fruity smell and sweet, creamy taste.",
              "In 'Let us write', NCERT gives a six-part mind map to write eight clear sentences describing a banana: its yellow or green peel, its smooth and soft feel, and its fruity smell and sweet, creamy taste."
            ),
            beat(
              "You also include when you eat it—for breakfast or during a school break—and why it is healthy: packed with vitamins, fibre for digestion, and quick natural energy.",
              "You also include when you eat it—for breakfast or during a school break—and why it is healthy: packed with vitamins, fibre for digestion, and quick natural energy."
            ),
            beat(
              "Finally, NCERT adds two fun extensions: saying tongue twisters rapidly ('Bunty bhaiya bought a big bunch of bananas') and exploring the Blue Java banana of South-East Asia—nicknamed the 'Ice Cream banana' for its blue skin and creamy taste!",
              "Finally, NCERT adds two fun extensions: saying tongue twisters rapidly—'Bunty bhaiya bought a big bunch of bananas'—and exploring the Blue Java banana of South-East Asia, nicknamed the Ice Cream banana."
            )
          ],
          cues: [
            { b: 0, text: "Sequence Madhumati's generous day" },
            { b: 1, text: "Sensory words: peel, smell, taste" },
            { b: 2, text: "8-sentence paragraph: time & health" },
            { b: 3, text: "Tongue twisters & Blue Java banana" }
          ]
        },
        {
          id: "eng1-l2-s6",
          section: "2.6",
          sectionTitle: "High-Scoring Answers & Common Traps",
          pill: "6. Exam Mastery",
          kind: "chalkboard",
          visual: {
            type: "compare-table",
            title: "Avoiding Common Exam Mistakes",
            headers: ["Common Student Trap", "Exam-Winning Fix"],
            rows: [
              ["Sage's chant had partial magic", "Say sage used a clever trick"],
              ["Only Rama Natha made the gold", "Credit Madhumati's market sales"],
              ["Mixing up dew/due or your/you're", "Check meaning before spelling"]
            ]
          },
          textbookBox: {
            ref: "CBSE Class 6 Exam Checklist",
            text: "Key anchor details: tracts of land · Sage Mahipati (Himalayas) · 5 litres of winter dew · 6 years · copper vessel · stacks of gold coins."
          },
          beats: [
            beat(
              "Trap 1: Some students think the sage's chant had real magic or that the dew failed only because Rama Natha got angry. Wrong! State clearly that there was NO magic potion—Sage Mahipati played a wise trick to make Rama Natha work.",
              "Trap one: Some students think the sage's chant had real magic or failed because Rama Natha got angry. Wrong! State clearly there was no magic potion—Sage Mahipati played a wise trick to make him work."
            ),
            beat(
              "Trap 2: When asked 'How did they create wealth?', never mention only Rama Natha's farming. Full marks require BOTH halves: Rama Natha grew the banana plantation, AND Madhumati sold the fruit in the market.",
              "Trap two: When asked 'How did they create wealth?', never mention only Rama Natha's farming. Full marks require both halves: Rama Natha grew the plantation, and Madhumati sold the fruit in the market."
            ),
            beat(
              "Trap 3: Watch your numbers and homophones! Remember it took SIX years to gather FIVE litres of winter morning 'dew' (never 'due'), tested on a 'copper vessel'.",
              "Trap three: Watch your numbers and homophones! Remember it took six years to gather five litres of winter morning 'dew'—never 'due'—tested on a copper vessel."
            ),
            beat(
              "For 3- to 4-mark value-based questions, follow a crisp 3-step structure: state the story event, explain the sage's lesson, and close with the moral—hard work, patience, and smart teamwork create true wealth.",
              "For three- to four-mark value-based questions, follow a crisp three-step structure: state the story event, explain the sage's lesson, and close with the moral that hard work, patience, and teamwork create true wealth."
            )
          ],
          cues: [
            { b: 0, text: "No magic at all—a wise trick" },
            { b: 1, text: "Always credit Madhumati's sales" },
            { b: 2, text: "6 yrs, 5L dew, copper vessel" },
            { b: 3, text: "Event -> Lesson -> Moral structure" }
          ]
        }
      ]
    }
  }
};