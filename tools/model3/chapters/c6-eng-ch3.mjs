import { beat } from "./c6-part1-ch1-ch2.mjs";

export const ENG_CH3 = {
  id: "cbse-6-english-rama-to-the-rescue",
  classNum: 6,
  subject: "english",
  chapter: "rama-to-the-rescue",
  title: "Rama to the Rescue",
  textbookRef: "NCERT Class 6 Poorvi · Unit 1 Ch. 3 Rama to the Rescue",
  levels: {
    level1: {
      title: "Level 1: Storyline, Clever Plan & Themes",
      subtitle: "Midnight break-in, the three-stage decoy call, comic irony, and presence of mind",
      steps: [
        {
          id: "eng3-l1-s1",
          section: "1.1",
          sectionTitle: "The Noise in the Night & Secret Plan",
          pill: "1. Midnight Intruder",
          kind: "chalkboard",
          visual: {
            type: "chalk-diagram",
            width: 720,
            height: 210,
            shapes: [
              { shape: "label", x: 360, y: 22, text: "Scene 1: Discovering the Intruder at Night", color: "yellow", beat: 0 },
              { shape: "rect", x: 30, y: 55, w: 195, h: 76, color: "cyan", beat: 0 },
              { shape: "label", x: 127, y: 85, text: "Couple Trying to Sleep", color: "white", beat: 0 },
              { shape: "label", x: 127, y: 108, text: "(Hear noise at wall)", color: "cyan", beat: 0 },
              { shape: "line", x1: 225, y1: 93, x2: 265, y2: 93, color: "pink", beat: 1 },
              { shape: "rect", x: 265, y: 55, w: 190, h: 76, color: "pink", beat: 1 },
              { shape: "label", x: 360, y: 85, text: "Noise Suddenly Stops", color: "white", beat: 1 },
              { shape: "label", x: 360, y: 108, text: "(Thief is already inside!)", color: "pink", beat: 1 },
              { shape: "line", x1: 455, y1: 93, x2: 495, y2: 93, color: "green", beat: 2 },
              { shape: "rect", x: 495, y: 55, w: 195, h: 76, color: "green", beat: 2 },
              { shape: "label", x: 592, y: 85, text: "Lie Down & Whisper", color: "white", beat: 2 },
              { shape: "label", x: 592, y: 108, text: "(No panic; start a plan)", color: "green", beat: 2 },
              { shape: "rect", x: 110, y: 152, w: 500, h: 38, color: "yellow", beat: 3 },
              { shape: "label", x: 360, y: 176, text: "Problem: Thief got past Kotwal Rama — must alert him silently!", color: "yellow", beat: 3 }
            ]
          },
          textbookBox: {
            ref: "Poorvi · Unit 1 Ch. 3 (A Folk Tale from Tamil Nadu)",
            text: "Wife: 'Ssssh! Listen!' Man: 'Somebody is trying to get in.' Wife: 'I... I think he has got in... the noise has stopped.'"
          },
          beats: [
            beat(
              "The graphic story opens late at night in a Tamil Nadu village. After a tiring day, a husband says, 'Oh-humm! What a hard day it has been! I'm feeling so sleepy'—when he notices his wife staring sharply across the room.",
              "The graphic story opens late at night in a Tamil Nadu village. After a tiring day, a husband is feeling very sleepy when he notices his wife staring sharply across the room."
            ),
            beat(
              "She hushes him with 'Ssssh! Listen!' They hear scraping sounds as someone digs into the house. Suddenly, the noise stops—which tells the wife the intruder is already inside!",
              "She hushes him with 'Ssssh! Listen!' They hear scraping sounds as someone tries to get in. Suddenly the noise stops, telling the wife the intruder is already inside!"
            ),
            beat(
              "Instead of screaming or confronting the burglar in the dark, the husband shows instant presence of mind: 'Lie down... don't look. It's a thief.' He guesses the thief somehow slipped past Rama, the village kotwal.",
              "Instead of screaming or fighting in the dark, the husband shows instant presence of mind: 'Lie down, don't look. It's a thief.' He guesses the thief slipped past Rama, the village kotwal."
            ),
            beat(
              "When his worried wife asks, 'What should we do?', the husband whispers a secret plan. Pretending to be half-asleep and unaware of the thief, they begin chatting casually—setting an invisible trap.",
              "When his worried wife asks, 'What should we do?', the husband whispers a secret plan. Pretending to be unaware of the thief, they start chatting casually to set an invisible trap."
            )
          ],
          cues: [
            { b: 0, text: "Village night; hard day's fatigue" },
            { b: 1, text: "Scraping stops -> thief is inside" },
            { b: 2, text: "Stay calm: don't panic or stare" },
            { b: 3, text: "Thief slipped past kotwal Rama" }
          ]
        },
        {
          id: "eng3-l1-s2",
          section: "1.2",
          sectionTitle: "House, Yard & Street: Escalating Calls",
          pill: "2. The Clever Trick",
          kind: "chalkboard",
          visual: {
            type: "flow-diagram",
            title: "Three Escalating Calls for 'Rama!'",
            items: [
              "1. In the house -> softly: 'Rama! Rama!'",
              "2. In the yard -> louder: 'Rama, Rama!'",
              "3. In the street -> top voice: 'RAMA! RAMA!'"
            ]
          },
          textbookBox: {
            ref: "Poorvi · Unit 1 Ch. 3 (pp. 22–23)",
            text: "'If he is a boy we'll call him Rama.' First softly inside the house, next louder in the yard, finally at the top of her voice for the street!"
          },
          beats: [
            beat(
              "To fool the listening burglar, the wife starts a harmless-sounding conversation: 'What should we name our child?' Her husband plays right into his goal: 'If he is a boy, we'll call him Rama.'",
              "To fool the listening burglar, the wife asks, 'What should we name our child?' Her husband replies smoothly, 'If he is a boy, we'll call him Rama.'"
            ),
            beat(
              "Next, the wife demonstrates how she would call their imaginary son **in the house**: softly—'Rama! Rama!' That gentle volume keeps the thief calm and unsuspicious.",
              "Next, the wife shows how she would call their imaginary son in the house: softly, 'Rama! Rama!' That gentle voice keeps the thief completely unsuspicious."
            ),
            beat(
              "Then the husband nudges the scene further outside: 'But what if he's in the yard?' Immediately she raises her pitch a little louder—'Rama, Rama!'—still sounding like a playful mother.",
              "Then the husband nudges the scene further outside: 'But what if he's in the yard?' She raises her voice a little louder—'Rama, Rama!'—still sounding like a playful mother."
            ),
            beat(
              "Finally comes the masterstroke: 'What if the boy is not in the house or in the yard, but in the street?' Now the wife has a natural excuse to shout at the top of her voice: 'RAMA! RAMA!'",
              "Finally comes the masterstroke: 'What if the boy is not in the house or in the yard, but in the street?' Now she has a natural excuse to shout at the top of her voice: 'RAMA! RAMA!'"
            )
          ],
          cues: [
            { b: 0, text: "Decoy topic: naming future baby" },
            { b: 1, text: "In the house -> soft call" },
            { b: 2, text: "In the yard -> louder call" },
            { b: 3, text: "In the street -> full-volume shout" }
          ]
        },
        {
          id: "eng3-l1-s3",
          section: "1.3",
          sectionTitle: "The Thief's Frustration & Blind Spot",
          pill: "3. Comic Irony",
          kind: "chalkboard",
          visual: {
            type: "compare-table",
            title: "Dramatic & Comic Irony in Action",
            headers: ["What the Thief Thinks", "What the Couple Means"],
            rows: [
              ["'Silly game about a baby name!'", "Picking Kotwal's name 'Rama'"],
              ["'Why don't they tell money spot?'", "Testing how loudly to shout"],
              ["'Just harmless family chatter'", "Direct SOS call to the street!"]
            ]
          },
          textbookBox: {
            ref: "Poorvi · Unit 1 Ch. 3 (pp. 22–23)",
            text: "Thief: 'I wish they would stop this silly game and talk about their money instead. Or fall asleep at least!'"
          },
          beats: [
            beat(
              "While the couple talks, look at what happens in the thief's corner! Hiding nearby, he thinks he is in total control: 'I'll have to wait till they fall asleep. I wonder where they keep their money.'",
              "While the couple talks, look at the thief's corner! Hiding nearby, he thinks he is in total control, waiting for them to fall asleep or reveal where their money is kept."
            ),
            beat(
              "Hearing them murmur, the thief perks up and listens closely, hoping they are discussing their hidden savings. Instead, he hears them debating what to name a child who doesn't even exist!",
              "Hearing them murmur, he listens closely, hoping they are discussing their hidden money. Instead, he hears them debating what to name a child who doesn't even exist!"
            ),
            beat(
              "The thief grows hilariously impatient: 'I wish they would stop this silly game and talk about their money instead. Or fall asleep at least!' That frustration creates rich comic irony.",
              "The thief grows impatient: 'I wish they would stop this silly game and talk about their money instead. Or fall asleep at least!' That frustration creates rich comic irony."
            ),
            beat(
              "Why is it ironic? Because the burglar believes he is eavesdropping to outsmart the couple—while every word of their 'silly game' is actually marching him straight into handcuffs!",
              "Why is it ironic? Because the burglar thinks he is eavesdropping to rob the couple, while every word of their 'silly game' is marching him straight into handcuffs!"
            )
          ],
          cues: [
            { b: 0, text: "Thief waits to learn money spot" },
            { b: 1, text: "Finds baby-name talk annoying" },
            { b: 2, text: "Comic irony: calls trap 'silly game'" },
            { b: 3, text: "Outsmarted while listening closely" }
          ]
        },
        {
          id: "eng3-l1-s4",
          section: "1.4",
          sectionTitle: "Kotwal Rama Arrives & Arrests the Thief",
          pill: "4. The Rescue",
          kind: "chalkboard",
          visual: {
            type: "chalk-diagram",
            width: 720,
            height: 210,
            shapes: [
              { shape: "label", x: 360, y: 22, text: "Climax: How 'Rama!' Reaches the Village Kotwal", color: "yellow", beat: 0 },
              { shape: "rect", x: 30, y: 55, w: 190, h: 76, color: "cyan", beat: 0 },
              { shape: "label", x: 125, y: 85, text: "Wife Shouts Loudly", color: "white", beat: 0 },
              { shape: "label", x: 125, y: 108, text: "'RAMA! RAMA!'", color: "yellow", beat: 0 },
              { shape: "line", x1: 220, y1: 93, x2: 265, y2: 93, color: "green", beat: 1 },
              { shape: "rect", x: 265, y: 55, w: 190, h: 76, color: "green", beat: 1 },
              { shape: "label", x: 360, y: 85, text: "Kotwal Rama Hears", color: "white", beat: 1 },
              { shape: "label", x: 360, y: 108, text: "(Out on night round)", color: "green", beat: 1 },
              { shape: "line", x1: 455, y1: 93, x2: 500, y2: 93, color: "pink", beat: 2 },
              { shape: "rect", x: 500, y: 55, w: 190, h: 76, color: "pink", beat: 2 },
              { shape: "label", x: 595, y: 85, text: "Thief Caught Inside", color: "white", beat: 2 },
              { shape: "label", x: 595, y: 108, text: "(No weapon needed!)", color: "pink", beat: 2 },
              { shape: "rect", x: 115, y: 152, w: 490, h: 38, color: "cyan", beat: 3 },
              { shape: "label", x: 360, y: 176, text: "Result: Quick thinking + alert duty save the couple's home.", color: "cyan", beat: 3 }
            ]
          },
          textbookBox: {
            ref: "Poorvi · Unit 1 Ch. 3 (Ending, p. 24)",
            text: "Rama, the village kotwal, heard his name being shouted in the dead of night, rushed into the house, and caught the thief."
          },
          beats: [
            beat(
              "The wife's thunderous shout—'RAMA! RAMA!'—slices right through the quiet village night and carries straight out into the street.",
              "The wife's thunderous shout—'RAMA! RAMA!'—slices right through the quiet village night and carries straight out into the street."
            ),
            beat(
              "Fortunately, Kotwal Rama is no sleepy guard. He is awake and patrolling on his night round! Hearing his own name called urgently from a darkened house, he senses trouble immediately.",
              "Fortunately, Kotwal Rama is no sleepy guard. He is awake and patrolling on his night round! Hearing his name called urgently from a darkened house, he senses trouble at once."
            ),
            beat(
              "Rama sprints to the house, bursts in, and spots the startled thief before he can escape—arresting him cleanly on the spot!",
              "Rama sprints to the house, bursts in, and spots the startled thief before he can escape, arresting him cleanly on the spot!"
            ),
            beat(
              "Look at the title again: 'Rama to the Rescue'. The couple rescued themselves with their brains, and vigilant Kotwal Rama completed the rescue with his swift action.",
              "Look at the title again: 'Rama to the Rescue'. The couple rescued themselves with their brains, and vigilant Kotwal Rama completed the rescue with swift action."
            )
          ],
          cues: [
            { b: 0, text: "Full-voice shout reaches street" },
            { b: 1, text: "Kotwal Rama active on night round" },
            { b: 2, text: "Rushes in and arrests the thief" },
            { b: 3, text: "Wit + vigilance = safe rescue" }
          ]
        },
        {
          id: "eng3-l1-s5",
          section: "1.5",
          sectionTitle: "Clever Couple, Kotwal Rama & The Thief",
          pill: "5. Character Sketches",
          kind: "chalkboard",
          visual: {
            type: "concept-map",
            title: "Who's Who in Rama to the Rescue",
            center: "Story Characters",
            items: [
              "Husband: Quick-witted, calm leader of the plan",
              "Wife: Alert listener, smart & bold actor",
              "Kotwal Rama: Dedicated watchman on night duty",
              "Thief: Greedy, impatient, easily outsmarted"
            ]
          },
          textbookBox: {
            ref: "Poorvi · Unit 1 Ch. 3 (Script: Louis M. Fernandes)",
            text: "Adapted from Amar Chitra Katha (illustrated by Ram Waeerkar), each character plays a crisp dramatic role."
          },
          beats: [
            beat(
              "The Husband is cool-headed and inventive. Despite being exhausted from work, he refuses to panic when a burglar enters—designing the baby-naming game step by step so the volume rises naturally.",
              "The husband is cool-headed and inventive. Even though exhausted, he refuses to panic when a burglar enters, guiding the naming game so the volume rises naturally."
            ),
            beat(
              "The Wife is just as impressive! She is sharp-eared enough to notice the break-in first, understands her husband's unspoken hint immediately, and performs her part with convincing energy.",
              "The wife is equally impressive! She hears the break-in first, catches her husband's hint right away, and plays her part with completely convincing energy."
            ),
            beat(
              "Kotwal Rama represents civic duty and reliability. Even though the thief had slipped past him once, Rama stays alert on his night patrol and responds the instant a villager calls out.",
              "Kotwal Rama represents civic duty and reliability. Even though the thief slipped past him earlier, Rama stays alert on his night patrol and responds the instant someone calls."
            ),
            beat(
              "The Thief serves as the comic foil: overconfident that the couple won't notice him, yet foolishly impatient and blind to the trap unfolding right under his nose.",
              "The thief serves as the comic foil: overconfident that he won't be noticed, yet impatient and blind to the trap unfolding right under his nose."
            )
          ],
          cues: [
            { b: 0, text: "Husband: calm strategist" },
            { b: 1, text: "Wife: sharp ears & great acting" },
            { b: 2, text: "Kotwal Rama: alert duty at night" },
            { b: 3, text: "Thief: greedy & blind to the trap" }
          ]
        },
        {
          id: "eng3-l1-s6",
          section: "1.6",
          sectionTitle: "Presence of Mind Beats Panic & Force",
          pill: "6. Theme & Moral",
          kind: "chalkboard",
          visual: {
            type: "flow-diagram",
            title: "Core Takeaways of the Tamil Nadu Folk Tale",
            items: [
              "Panic weakens judgment during sudden danger",
              "Presence of mind & teamwork create smart solutions",
              "Quick wit defeats force without any violence"
            ]
          },
          textbookBox: {
            ref: "Poorvi · Unit 1 (Fables & Folk Tales Theme)",
            text: "True courage is not always physical fighting—calm thinking and mutual trust can turn a dangerous crisis into victory."
          },
          beats: [
            beat(
              "What is the biggest lesson of 'Rama to the Rescue'? Presence of mind—staying calm enough to think clearly in a sudden emergency—is far stronger than brute force.",
              "What is the biggest lesson of 'Rama to the Rescue'? Presence of mind—staying calm enough to think clearly in an emergency—is far stronger than brute force."
            ),
            beat(
              "Had the husband grabbed a stick and charged in the dark, someone could have been hurt, or the thief might have escaped with their money. Instead, zero violence was needed.",
              "Had the husband charged in the dark, someone could have been hurt, or the thief might have escaped. Instead, zero violence was needed."
            ),
            beat(
              "Notice also the power of teamwork! Neither partner could pull off the rescue alone—the husband steered the locations (house, yard, street), and the wife delivered the escalating shouts.",
              "Notice also the power of teamwork! Neither partner could pull off the rescue alone: the husband steered the locations, and the wife delivered the escalating shouts."
            ),
            beat(
              "Across Unit 1 ('Fables and Folk Tales'), every piece shows how wisdom shapes outcomes: Sudha Murty teaches patient labour, La Fontaine warns against vanity, and this Tamil folk tale celebrates clever wit!",
              "Across Unit one, every piece shows how wisdom shapes outcomes: Sudha Murty teaches patient labour, La Fontaine warns against vanity, and this Tamil folk tale celebrates clever wit!"
            )
          ],
          cues: [
            { b: 0, text: "Presence of mind beats brute force" },
            { b: 1, text: "No weapons or violence required" },
            { b: 2, text: "Teamwork: husband leads, wife acts" },
            { b: 3, text: "Unit 1 link: wit solves real danger" }
          ]
        }
      ]
    },
    level2: {
      title: "Level 2: NCERT Exercises, Grammar & Exam Mastery",
      subtitle: "Comprehension extracts, vocabulary, contractions, present progressive, punctuation & traps",
      steps: [
        {
          id: "eng3-l2-s1",
          section: "2.1",
          sectionTitle: "NCERT Story Elements & Extract Keys",
          pill: "1. Textual Evidence",
          kind: "chalkboard",
          visual: {
            type: "compare-table",
            title: "NCERT Story Map & Extract Keys",
            headers: ["NCERT Story Element", "Exact Textual Detail"],
            rows: [
              ["Setting & Origin", "Village in Tamil Nadu, at night"],
              ["Main & Other Characters", "Husband, wife; thief, Kotwal Rama"],
              ["'Ssssh!' & 'Listen!'", "Means 'be silent' to hear noises"]
            ]
          },
          textbookBox: {
            ref: "Poorvi · Story Boxes & Let us think and reflect (pp. 25–27)",
            text: "Extract (a): 'What's the matter? ... Ssssh! Listen!' | Extract (b): 'Rama, the village kotwal, ran to the house...'"
          },
          beats: [
            beat(
              "NCERT asks you to complete a 5-box story map while reading: **Setting** (a house in a Tamil Nadu village, one night), **Main Characters** (the husband and wife), **Other Characters** (the thief and Kotwal Rama).",
              "NCERT asks you to complete a five-box story map: Setting is a house in a Tamil Nadu village at night; Main Characters are the husband and wife; Other Characters are the thief and Kotwal Rama."
            ),
            beat(
              "Add **Problem** (a thief breaks into their house at night) and **Solution** (they pretend to talk about naming a child 'Rama', shouting louder until Kotwal Rama rushes in and catches the thief).",
              "Add Problem—a thief breaks into their house at night—and Solution—they pretend to talk about naming a child 'Rama', shouting until Kotwal Rama rushes in and catches him."
            ),
            beat(
              "In Extract (a) from 'Let us think and reflect': Why does the man ask 'What's the matter?' Because he sees his wife staring intently and looking alert. What does 'Ssssh!' mean? 'Be silent!'—showing she is listening closely.",
              "In Extract a: Why does the man ask 'What's the matter?' Because he sees his wife staring intently. What does 'Ssssh!' mean? 'Be silent!'—showing she is listening closely."
            ),
            beat(
              "Why couldn't the couple fall asleep? Because they heard a thief entering and stayed alert to protect their home. And how do we know the kotwal was good at his job? He was actively patrolling at night and caught the thief fast!",
              "Why couldn't the couple sleep? Because they heard a thief entering. And how do we know the kotwal was good at his job? He patrolled actively at night and caught the thief fast!"
            )
          ],
          cues: [
            { b: 0, text: "5-box map: setting & characters" },
            { b: 1, text: "Problem (break-in) -> Solution (trap)" },
            { b: 2, text: "'Ssssh!' = be silent & listen" },
            { b: 3, text: "Kotwal proves skill by fast arrest" }
          ]
        },
        {
          id: "eng3-l2-s2",
          section: "2.2",
          sectionTitle: "NCERT Word Meanings & Idiom Sense",
          pill: "2. Vocabulary",
          kind: "chalkboard",
          visual: {
            type: "concept-map",
            title: "Poorvi Ch. 3 Vocabulary & Idioms",
            center: "Poorvi Words",
            items: [
              "wonder: feeling of surprise | perhaps: maybe",
              "yard: open area outside | kotwal: watchman",
              "chatter: unimportant talk | closely: carefully",
              "instead: in place of | rescue: save someone"
            ]
          },
          textbookBox: {
            ref: "Poorvi · Let us discuss Vocabulary (pp. 20, 24)",
            text: "Key expressions: 'at the top of her voice' (as loudly as possible) · 'got past' (slipped by unnoticed) · 'presence of mind' (calm quick thinking)."
          },
          beats: [
            beat(
              "Let's lock in NCERT's six Column A/B vocabulary pairs: **wonder** means a feeling of surprise ('I wonder where they keep their money'), and **yard** means an open area outside a building.",
              "Let's lock in NCERT's six vocabulary pairs: 'wonder' means a feeling of surprise, and 'yard' means an open area outside a building."
            ),
            beat(
              "Next: **chatter** means to talk for a long time about unimportant things; **instead** means in place of someone or something ('talk about their money instead').",
              "Next: 'chatter' means to talk for a long time about unimportant things, and 'instead' means in place of someone or something."
            ),
            beat(
              "And the last pair: **closely** means carefully ('I'd better listen closely'), while **perhaps** means maybe ('perhaps they're talking about their money'). Also remember **rescue** means to save someone from danger!",
              "And the last pair: 'closely' means carefully, while 'perhaps' means maybe. Also remember 'rescue' means to save someone from danger!"
            ),
            beat(
              "Watch two idioms in the dialogue too: **at the top of her voice** means shouting as loudly as humanly possible, and **got past** means slipped by someone without being spotted.",
              "Watch two idioms in the dialogue too: 'at the top of her voice' means shouting as loudly as possible, and 'got past' means slipped by without being spotted."
            )
          ],
          cues: [
            { b: 0, text: "wonder = surprise; yard = outer area" },
            { b: 1, text: "chatter = idle talk; instead = in place" },
            { b: 2, text: "closely = carefully; perhaps = maybe" },
            { b: 3, text: "Idioms: top of voice, got past" }
          ]
        },
        {
          id: "eng3-l2-s3",
          section: "2.3",
          sectionTitle: "Apostrophes & Expanded Forms",
          pill: "3. Contractions",
          kind: "chalkboard",
          visual: {
            type: "compare-table",
            title: "NCERT Contractions & Missing Letters",
            headers: ["Contracted Form", "Expanded Form & Rule"],
            rows: [
              ["I'm / what's / that's", "I am / what is / that is"],
              ["they're / we're / he's", "they are / we are / he is"],
              ["I'll / we'll / I'd", "I will / we will / I would"]
            ]
          },
          textbookBox: {
            ref: "Poorvi · Let us learn I & II (pp. 27–28)",
            text: "'The missing letters are marked by an apostrophe (').' Example: I'm feeling so sleepy -> I am feeling so sleepy."
          },
          beats: [
            beat(
              "In graphic stories and spoken English, characters rarely speak stiffly—they use **contractions**! A contraction joins two words by dropping one or more letters and placing an **apostrophe (')** in that exact gap.",
              "In graphic stories and spoken English, characters use contractions! A contraction joins two words by dropping letters and placing an apostrophe in that exact gap."
            ),
            beat(
              "Check NCERT's first three examples: **I'm** stands for *I am* (missing 'a'), **It's** stands for *It is* (missing 'i'), and **They're** stands for *They are* (missing 'a').",
              "Check NCERT's first three examples: 'I'm' stands for I am, 'It's' stands for It is, and 'They're' stands for They are."
            ),
            beat(
              "Now expand every item in NCERT's table: **what's** -> *what is*, **I'll** -> *I will*, **I'd** -> *I would* (or *I had*, as in *I'd better*), **we'll** -> *we will*, **that's** -> *that is*, **we're** -> *we are*, and **he's** -> *he is*.",
              "Now expand every item in NCERT's table: what's means what is; I'll means I will; I'd means I would or I had; we'll means we will; that's means that is; we're means we are; and he's means he is."
            ),
            beat(
              "Practice using contractions naturally in your own sentences: 'What's your plan tonight?' / 'We'll stay calm and call if he's outside.' Notice how contractions make dialogue crisp and natural!",
              "Practice using contractions in your own sentences: 'What's your plan tonight?' or 'We'll stay calm and call if he's outside.' Contractions make dialogue sound crisp and real!"
            )
          ],
          cues: [
            { b: 0, text: "Apostrophe (') marks missing letter" },
            { b: 1, text: "I'm = I am; It's = It is" },
            { b: 2, text: "I'd = I would; we'll = we will" },
            { b: 3, text: "Use contractions in natural speech" }
          ]
        },
        {
          id: "eng3-l2-s4",
          section: "2.4",
          sectionTitle: "Present Progressive & Exclamations",
          pill: "4. Tense & Punctuation",
          kind: "chalkboard",
          visual: {
            type: "flow-diagram",
            title: "Present Progressive & Comic Punctuation",
            items: [
              "Present Progressive: am / is / are + verb + -ing",
              "Exclamation (!) & Caps: urgent shout ('RAMA!')",
              "Quotes (\"...\") & Ellipsis (...): speech & pause"
            ]
          },
          textbookBox: {
            ref: "Poorvi · Let us learn III & IV (pp. 28–30)",
            text: "Verbs that describe what someone or something is doing at the moment of speaking are in the present progressive tense: 'I am feeling...', 'What are you looking at?'"
          },
          beats: [
            beat(
              "NCERT Part III introduces the **present progressive tense**: *am / is / are + base verb + -ing*. It describes an action happening **right now** at the moment of speaking!",
              "NCERT Part three introduces the present progressive tense: am, is, or are plus verb-ing. It describes an action happening right now at the moment of speaking!"
            ),
            beat(
              "Look at the story examples: *I am feeling* (am + feel + ing), *What are you looking at?* (are + look + ing), *Somebody is trying to get in* (is + try + ing), and *They are saying something* (are + say + ing). Remember: use **am** with *I*, **is** with singular subjects, and **are** with *you/we/they*!",
              "Look at the story examples: 'I am feeling', 'What are you looking at?', 'Somebody is trying', and 'They are saying'. Use 'am' with I, 'is' with singular, and 'are' with you, we, or they!"
            ),
            beat(
              "Watch spelling rules when adding *-ing*: 'I am studying in Grade 6' keeps the 'y' (study -> studying), whereas silent '-e' drops in words like *write -> writing* or *make -> making*!",
              "Watch spelling rules when adding -ing: 'I am studying in Grade six' keeps the y, whereas a silent e drops in words like write to writing or make to making!"
            ),
            beat(
              "Finally, study the graphic story's punctuation: **question marks (?)** show curiosity ('What's the matter?'), **ellipses (...)** show hesitant whispers ('I... I think he has got in...'), and **capital letters with exclamation marks (!)** show a loud emergency shout ('RAMA! RAMA!').",
              "Finally, study the comic's punctuation: question marks show curiosity, ellipses show hesitant whispers, and capital letters with exclamation marks show an urgent shout: 'RAMA! RAMA!'"
            )
          ],
          cues: [
            { b: 0, text: "Happening now -> am/is/are + V-ing" },
            { b: 1, text: "I am | he/she/it is | we/they are" },
            { b: 2, text: "study + ing = studying (keep y)" },
            { b: 3, text: "? = query | ... = whisper | ! = shout" }
          ]
        },
        {
          id: "eng3-l2-s5",
          section: "2.5",
          sectionTitle: "Voice Modulation, Story Writing & Helplines",
          pill: "5. Speak, Write & Safety",
          kind: "chalkboard",
          visual: {
            type: "chalk-diagram",
            width: 720,
            height: 210,
            shapes: [
              { shape: "label", x: 360, y: 22, text: "Speaking, Writing & Safety Connections", color: "yellow", beat: 0 },
              { shape: "circle", cx: 360, cy: 108, r: 44, color: "yellow", beat: 0 },
              { shape: "label", x: 360, y: 104, text: "RESCUE", color: "yellow", beat: 0 },
              { shape: "label", x: 360, y: 122, text: "SKILLS", color: "white", beat: 0 },
              { shape: "rect", x: 30, y: 46, w: 220, h: 52, color: "cyan", beat: 1 },
              { shape: "label", x: 140, y: 68, text: "Voice Volume Shift", color: "white", beat: 1 },
              { shape: "label", x: 140, y: 87, text: "Soft -> Loud -> Very Loud", color: "cyan", beat: 1 },
              { shape: "line", x1: 250, y1: 72, x2: 318, y2: 96, color: "cyan", beat: 1 },
              { shape: "rect", x: 30, y: 126, w: 220, h: 52, color: "green", beat: 1 },
              { shape: "label", x: 140, y: 148, text: "Narrative Retelling", color: "white", beat: 1 },
              { shape: "label", x: 140, y: 167, text: "Use Kotwal or Wife view", color: "green", beat: 1 },
              { shape: "line", x1: 250, y1: 152, x2: 318, y2: 120, color: "green", beat: 1 },
              { shape: "rect", x: 470, y: 46, w: 220, h: 52, color: "pink", beat: 2 },
              { shape: "label", x: 580, y: 68, text: "Police / Kotwal", color: "white", beat: 2 },
              { shape: "label", x: 580, y: 87, text: "Stops theft & keeps peace", color: "pink", beat: 2 },
              { shape: "line", x1: 470, y1: 72, x2: 402, y2: 96, color: "pink", beat: 2 },
              { shape: "rect", x: 470, y: 126, w: 220, h: 52, color: "yellow", beat: 2 },
              { shape: "label", x: 580, y: 148, text: "Doctor & Firefighter", color: "white", beat: 2 },
              { shape: "label", x: 580, y: 167, text: "Medical care & fire rescue", color: "yellow", beat: 2 },
              { shape: "line", x1: 470, y1: 152, x2: 402, y2: 120, color: "yellow", beat: 2 },
              { shape: "label", x: 360, y: 196, text: "Rule: Know who to call in trouble—and stay calm so your call is clear!", color: "white", beat: 3 }
            ]
          },
          textbookBox: {
            ref: "Poorvi · Let us listen, speak, write & explore (pp. 31–35)",
            text: "Practice calling 'Rama!' at 3 volumes, writing the story in paragraph form, and learning which emergency helper to contact in real life."
          },
          beats: [
            beat(
              "In 'Let us speak', NCERT trains your voice control: practise calling 'Rama!' softly (as if inside), loudly (yard), and very loudly (street), plus reading contractions smoothly without stumbling.",
              "In 'Let us speak', NCERT trains your voice control: practise calling 'Rama!' softly as if inside, loudly for the yard, and very loudly for the street, along with natural contractions."
            ),
            beat(
              "In 'Let us write', you turn the speech-bubble comic into a flowing paragraph story! Remember to convert speech bubbles into proper quoted dialogue ('\"Ssssh! Listen!\" whispered the wife') and connect events in clear sequence.",
              "In 'Let us write', you turn the speech-bubble comic into a flowing paragraph story! Convert speech bubbles into proper quoted dialogue and connect events in clear sequence."
            ),
            beat(
              "In 'Let us listen' and 'Let us explore', the chapter connects the folk tale to real-world safety: identifying community helpers—police/kotwal for theft, doctors for illness or injury, and firefighters for fire.",
              "In 'Let us listen' and 'Let us explore', the chapter connects the folk tale to real-world safety: knowing when to call police for theft, doctors for injury, or firefighters for fire."
            ),
            beat(
              "When writing an emergency-awareness answer or short story in exams, always include three things: stay calm, choose the right helper or signal, and give clear location clues.",
              "When writing an emergency-awareness answer or short story in exams, always include three things: stay calm, choose the right helper, and give clear location clues."
            )
          ],
          cues: [
            { b: 0, text: "Speak: 3 volume levels & fluency" },
            { b: 1, text: "Write: comic bubbles -> quoted prose" },
            { b: 2, text: "Safety: police, doctor, firefighter" },
            { b: 3, text: "Stay calm + clear location signal" }
          ]
        },
        {
          id: "eng3-l2-s6",
          section: "2.6",
          sectionTitle: "High-Scoring Answers & Common Traps",
          pill: "6. Exam Mastery",
          kind: "chalkboard",
          visual: {
            type: "compare-table",
            title: "Top Exam Traps & Quick Fixes",
            headers: ["Common Student Trap", "Exam-Winning Fix"],
            rows: [
              ["Saying Rama was their real son", "Explain it was an imaginary child"],
              ["Mixing up 'It's' and 'Its'", "'It's' = It is (missing letter)"],
              ["Skipping house -> yard -> street", "Show all 3 escalating voice steps"]
            ]
          },
          textbookBox: {
            ref: "CBSE Class 6 Exam Checklist",
            text: "Essential keywords: Tamil Nadu folk tale · village kotwal · presence of mind · house / yard / street · thief arrested · contractions & present progressive."
          },
          beats: [
            beat(
              "Trap 1: In True/False or short answers, never write that Rama was the couple's actual son! State clearly: 'No, they had no child named Rama—they invented an imaginary boy to call out to Rama, the village kotwal.'",
              "Trap one: In True or False or short answers, never write that Rama was the couple's actual son! State clearly that they invented an imaginary boy to call out to Rama, the village kotwal."
            ),
            beat(
              "Trap 2: Watch the apostrophe in **It's** vs **Its**! In 'It's a thief', the apostrophe replaces the 'i' in *It is*. Without an apostrophe, 'its' shows belonging (e.g., *the dog wagged its tail*).",
              "Trap two: Watch the apostrophe in 'It's' versus 'Its'! In 'It's a thief', the apostrophe replaces the 'i' in 'It is'. Without an apostrophe, 'its' shows belonging."
            ),
            beat(
              "Trap 3: When explaining *how* the couple got help, don't just write 'They shouted for Rama.' Earn full 3 marks by tracing all three escalating steps: softly in the **house**, louder in the **yard**, and very loudly in the **street**!",
              "Trap three: When explaining how the couple got help, don't just say they shouted. Earn full marks by tracing all three steps: softly in the house, louder in the yard, and very loudly in the street!"
            ),
            beat(
              "Finally, check tense consistency in your answers: use simple past tense when retelling story actions (*heard, whispered, pretended, shouted, arrested*), and present progressive (*am/is/are + V-ing*) only when answering grammar questions about actions happening right now!",
              "Finally, check tense consistency: use simple past tense when retelling story actions—heard, whispered, pretended, shouted—and present progressive only for grammar questions about actions happening right now."
            )
          ],
          cues: [
            { b: 0, text: "False: Rama wasn't their real son" },
            { b: 1, text: "It's = It is | Its = possessive" },
            { b: 2, text: "Cite house -> yard -> street steps" },
            { b: 3, text: "Retell in simple past tense" }
          ]
        }
      ]
    }
  }
};