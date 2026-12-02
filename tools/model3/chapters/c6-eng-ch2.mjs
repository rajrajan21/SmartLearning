import { beat } from "./c6-part1-ch1-ch2.mjs";

export const ENG_CH2 = {
  id: "cbse-6-english-the-raven-and-the-fox",
  classNum: 6,
  subject: "english",
  chapter: "the-raven-and-the-fox",
  title: "The Raven and the Fox",
  textbookRef: "NCERT Class 6 Poorvi · Unit 1 Ch. 2 The Raven and the Fox",
  levels: {
    level1: {
      title: "Level 1: Fable Storyline, Stanzas & Moral",
      subtitle: "Stanza-by-stanza progression, character contrast, and Jean de La Fontaine's warning",
      steps: [
        {
          id: "eng2-l1-s1",
          section: "1.1",
          sectionTitle: "Stanza 1: The Perch & The Prize",
          pill: "1. Fable Setup",
          kind: "chalkboard",
          visual: {
            type: "chalk-diagram",
            width: 720,
            height: 210,
            shapes: [
              { shape: "label", x: 360, y: 22, text: "Stanza 1: Setting the Scene in the Woods", color: "yellow", beat: 0 },
              { shape: "line", x1: 60, y1: 88, x2: 390, y2: 88, color: "green", beat: 0 },
              { shape: "rect", x: 110, y: 42, w: 230, h: 42, color: "cyan", beat: 0 },
              { shape: "label", x: 225, y: 68, text: "Mr Raven (on a tree limb)", color: "white", beat: 0 },
              { shape: "line", x1: 340, y1: 63, x2: 430, y2: 63, color: "yellow", beat: 1 },
              { shape: "rect", x: 430, y: 42, w: 240, h: 42, color: "yellow", beat: 1 },
              { shape: "label", x: 550, y: 68, text: "Morsel in Great Big Beak", color: "yellow", beat: 1 },
              { shape: "rect", x: 160, y: 122, w: 400, h: 44, color: "pink", beat: 2 },
              { shape: "label", x: 360, y: 149, text: "Reynard the Fox looks up eagerly at the prize", color: "white", beat: 2 },
              { shape: "line", x1: 360, y1: 122, x2: 520, y2: 84, color: "pink", beat: 2 },
              { shape: "label", x: 360, y: 192, text: "Conflict: A hungry, cunning fox wants the tasty morsel up high.", color: "green", beat: 3 }
            ]
          },
          textbookBox: {
            ref: "Poorvi · Unit 1 Ch. 2 (Stanza 1)",
            text: "Mr Raven was perched upon a limb, / And Reynard the Fox looked up at him; / For the Raven held in his great big beak, / A morsel the Fox would go far to seek."
          },
          beats: [
            beat(
              "Before you even read the poem, NCERT Poorvi reminds you of two key fable clues: just like frogs, ravens croak rather than sing—and in traditional stories, the fox is famous for being cunning!",
              "Before you even read the poem, NCERT Poorvi reminds you of two fable clues: just like frogs, ravens croak rather than sing, and in stories the fox is famous for being cunning."
            ),
            beat(
              "Stanza 1 opens in the woods. Mr Raven is sitting comfortably ('perched') high up on a tree branch ('limb'), safely out of reach from animals on the forest floor.",
              "Stanza one opens in the woods. Mr Raven is sitting comfortably—perched—high up on a tree branch, or limb, safely out of reach from animals on the ground."
            ),
            beat(
              "Clamped in Mr Raven's 'great big beak' is a 'morsel'—a tempting small piece of food that hungry Reynard the Fox would travel far to find.",
              "Clamped in Mr Raven's great big beak is a morsel—a tempting piece of food that hungry Reynard the Fox would travel far to find."
            ),
            beat(
              "Because Reynard cannot climb the tree to snatch the meal by force, he looks up with sharp eyes and immediately begins plotting a clever trap using words.",
              "Because Reynard cannot climb the tree to snatch the meal by force, he looks up with sharp eyes and begins plotting a clever trap using words."
            )
          ],
          cues: [
            { b: 0, text: "Ravens croak; foxes are cunning" },
            { b: 1, text: "Perched safely upon a tree limb" },
            { b: 2, text: "Holds a prized morsel in his beak" },
            { b: 3, text: "Reynard plots a battle of wits" }
          ]
        },
        {
          id: "eng2-l1-s2",
          section: "1.2",
          sectionTitle: "Stanza 2: Reynard's Clever Trap",
          pill: "2. Sweet Flattery",
          kind: "chalkboard",
          visual: {
            type: "flow-diagram",
            title: "Reynard's Three-Step Flattery Strategy",
            items: [
              "1. Respectful hook: 'My word! Sir Raven'",
              "2. Visual praise: 'Handsome bird, such feathers!'",
              "3. Ego bait: 'Sing & birds will call you King'"
            ]
          },
          textbookBox: {
            ref: "Poorvi · Unit 1 Ch. 2 (Stanza 2)",
            text: "Said the Fox, in admiring tones: 'My word! / Sir Raven, you are a handsome bird. / Such feathers! If you would only sing, / The birds of these woods would call you King.'"
          },
          beats: [
            beat(
              "In Stanza 2, Reynard launches his plan by speaking 'in admiring tones'. Notice how he addresses the crow-like bird formally as 'Sir Raven' and exclaims 'My word!' to sound deeply impressed.",
              "In Stanza two, Reynard launches his plan by speaking in admiring tones. He addresses the bird formally as 'Sir Raven' and exclaims 'My word!' to sound deeply impressed."
            ),
            beat(
              "Next comes exaggeration: 'You are a handsome bird. Such feathers!' Flattery always starts by praising something the listener already likes to believe about themselves.",
              "Next comes exaggeration: 'You are a handsome bird. Such feathers!' Flattery always starts by praising something the listener already wants to believe."
            ),
            beat(
              "Then Reynard springs the real bait: 'If you would only sing, the birds of these woods would call you King.' Why ask him to sing instead of fly? Because singing forces the Raven to open his beak!",
              "Then Reynard springs the real bait: 'If you would only sing, the birds of these woods would call you King.' Singing is the one action that forces the Raven to open his beak!"
            ),
            beat(
              "Offering the title of 'King' of the woods appeals straight to Mr Raven's ego. Every word Reynard speaks is sweet on the outside, yet carefully engineered to make the food drop.",
              "Offering the title of 'King' of the woods appeals straight to Mr Raven's ego. Every word Reynard speaks sounds sweet, yet is designed to make the food drop."
            )
          ],
          cues: [
            { b: 0, text: "Respectful hook: 'Sir Raven'" },
            { b: 1, text: "Exaggerated praise for feathers" },
            { b: 2, text: "Trap: singing forces beak open" },
            { b: 3, text: "Ego bait: 'King' of these woods" }
          ]
        },
        {
          id: "eng2-l1-s3",
          section: "1.3",
          sectionTitle: "Stanza 3: The Croak & The Drop",
          pill: "3. Foolish Pride",
          kind: "chalkboard",
          visual: {
            type: "chalk-diagram",
            width: 720,
            height: 210,
            shapes: [
              { shape: "label", x: 360, y: 24, text: "Stanza 3: How Pride Causes the Downfall", color: "yellow", beat: 0 },
              { shape: "rect", x: 30, y: 55, w: 195, h: 78, color: "cyan", beat: 0 },
              { shape: "label", x: 127, y: 85, text: "Blinded by Pride", color: "white", beat: 0 },
              { shape: "label", x: 127, y: 110, text: "(Forgot his croak)", color: "cyan", beat: 0 },
              { shape: "line", x1: 225, y1: 94, x2: 265, y2: 94, color: "pink", beat: 1 },
              { shape: "rect", x: 265, y: 55, w: 190, h: 78, color: "pink", beat: 1 },
              { shape: "label", x: 360, y: 85, text: "Opens Big Beak", color: "white", beat: 1 },
              { shape: "label", x: 360, y: 110, text: "(Tries to sing)", color: "pink", beat: 1 },
              { shape: "line", x1: 455, y1: 94, x2: 495, y2: 94, color: "yellow", beat: 2 },
              { shape: "rect", x: 495, y: 55, w: 195, h: 78, color: "yellow", beat: 2 },
              { shape: "label", x: 592, y: 85, text: "Morsel Falls Down", color: "white", beat: 2 },
              { shape: "label", x: 592, y: 110, text: "(Fox had eyed it!)", color: "yellow", beat: 2 },
              { shape: "rect", x: 110, y: 154, w: 500, h: 38, color: "green", beat: 3 },
              { shape: "label", x: 360, y: 178, text: "One careless moment of vanity costs Raven his whole meal", color: "green", beat: 3 }
            ]
          },
          textbookBox: {
            ref: "Poorvi · Unit 1 Ch. 2 (Stanza 3)",
            text: "The Raven, who did not see the joke, / Forgot that his voice was just a croak. / He opened his beak, in his foolish pride– / And down fell the morsel the Fox had eyed."
          },
          beats: [
            beat(
              "Stanza 3 shows the turning point. Mr Raven 'did not see the joke'—meaning he failed to notice that Reynard's grand compliments were actually a sly, mocking trick.",
              "Stanza three shows the turning point. Mr Raven 'did not see the joke'—he failed to notice that Reynard's grand compliments were actually a sly, mocking trick."
            ),
            beat(
              "Swelled up with flattery, he 'forgot that his voice was just a croak'. Pride clouds self-awareness: instead of remembering his harsh, raspy caw, he imagines himself a royal songbird.",
              "Swelled up with flattery, he forgot that his voice was just a croak. Pride clouds self-awareness: instead of remembering his harsh caw, he imagines himself a royal songbird."
            ),
            beat(
              "So 'he opened his beak, in his foolish pride'. The moment his jaws part to show off a song, gravity takes over—and down tumbles the morsel the Fox had been eyeing all along!",
              "So he opened his beak, in his foolish pride. The moment his jaws part to show off a song, gravity takes over, and down tumbles the morsel the Fox had eyed!"
            ),
            beat(
              "Notice the quick dash after 'foolish pride–' in the poem. It creates a sudden dramatic pause right before the food drops straight toward waiting Reynard.",
              "Notice the dash after 'foolish pride' in the poem. It creates a sudden dramatic pause right before the food drops straight toward waiting Reynard."
            )
          ],
          cues: [
            { b: 0, text: "Missed the Fox's mocking 'joke'" },
            { b: 1, text: "Forgot his voice was just a croak" },
            { b: 2, text: "Opened beak -> morsel fell down" },
            { b: 3, text: "Vanity costs him his hard-won meal" }
          ]
        },
        {
          id: "eng2-l1-s4",
          section: "1.4",
          sectionTitle: "Stanza 4: Reynard's Final Warning",
          pill: "4. The Mocking Lesson",
          kind: "chalkboard",
          visual: {
            type: "flow-diagram",
            title: "Stanza 4: Victory and a Sharp Lecture",
            items: [
              "'Ha-ha!' Fox laughs as he wins the food",
              "'Ignore sweet words that make you glow'",
              "'Pride, my friend, is rather unwise'"
            ]
          },
          textbookBox: {
            ref: "Poorvi · Unit 1 Ch. 2 (Stanza 4)",
            text: "'Ha-ha!' laughed the Fox. 'And now you know, / Ignore sweet words that make you glow. / Pride, my friend, is rather unwise; / I'm sure this teaching is quite a surprise.'"
          },
          beats: [
            beat(
              "In Stanza 4, Reynard's polite mask drops instantly. With the morsel safely his, he bursts out laughing—'Ha-ha!'—and turns from a flatterer into a teasing teacher.",
              "In Stanza four, Reynard's polite mask drops instantly. With the morsel safely his, he bursts out laughing—'Ha-ha!'—and turns from a flatterer into a teasing teacher."
            ),
            beat(
              "He delivers a sharp rule for life: 'Ignore sweet words that make you glow.' That warm 'glow' is the dizzy feeling we get when someone exaggerates our talents to win our trust.",
              "He delivers a sharp rule for life: 'Ignore sweet words that make you glow.' That warm glow is the dizzy feeling we get when someone exaggerates our talents."
            ),
            beat(
              "Next, Reynard states the fable's core moral directly: 'Pride, my friend, is rather unwise.' Calling the tricked bird 'my friend' adds playful irony after stealing his dinner!",
              "Next, Reynard states the moral directly: 'Pride, my friend, is rather unwise.' Calling the tricked bird 'my friend' adds playful irony right after stealing his dinner."
            ),
            beat(
              "Why does Reynard say 'this teaching is quite a surprise'? Because Mr Raven expected applause and a royal crown—not a harsh croak, an empty beak, and a bitter lesson!",
              "Why does Reynard say 'this teaching is quite a surprise'? Because Mr Raven expected applause and a crown—not a harsh croak, an empty beak, and a bitter lesson."
            )
          ],
          cues: [
            { b: 0, text: "'Ha-ha!' Polite mask drops" },
            { b: 1, text: "Ignore praise that makes you glow" },
            { b: 2, text: "Irony of calling him 'my friend'" },
            { b: 3, text: "Expected a crown, got a lesson" }
          ]
        },
        {
          id: "eng2-l1-s5",
          section: "1.5",
          sectionTitle: "Mr Raven vs Reynard the Fox",
          pill: "5. Character Contrast",
          kind: "chalkboard",
          visual: {
            type: "compare-table",
            title: "Two Contrasting Fable Characters",
            headers: ["Mr Raven", "Reynard the Fox"],
            rows: [
              ["Sat proudly on a tree limb", "Looked up & planned a trick"],
              ["Forgot voice was just a croak", "Spoke in sweet admiring tones"],
              ["Dropped morsel in foolish pride", "Snapped food & mocked his vanity"]
            ]
          },
          textbookBox: {
            ref: "Poorvi · Unit 1 Ch. 2 (Fable Tradition)",
            text: "A fable is a short tale—often with talking animals—that illustrates a clear moral about human behaviour."
          },
          beats: [
            beat(
              "Mr Raven represents vanity and gullibility. He starts in the stronger position—sitting high up with food in his beak—yet loses everything because he craves empty praise.",
              "Mr Raven represents vanity and gullibility. He starts in the stronger position, sitting high up with food, yet loses everything because he craves empty praise."
            ),
            beat(
              "His fatal flaw is forgetting his true nature. Instead of staying realistic about his croaking voice, he lets one flattering speech convince him he can sing like a king.",
              "His fatal flaw is forgetting his true nature. Instead of staying realistic about his croaking voice, he lets one flattering speech convince him he can sing like a king."
            ),
            beat(
              "Reynard the Fox represents cunning and sharp observation. Unable to reach the branch physically, he studies Mr Raven's weakness—his ego—and uses sweet words as his weapon.",
              "Reynard the Fox represents cunning and sharp observation. Unable to reach the branch physically, he studies Mr Raven's ego and uses sweet words as his weapon."
            ),
            beat(
              "Notice how poet Jean de La Fontaine personifies both animals: giving them titles ('Mr Raven', 'Sir Raven'), a proper name ('Reynard'), speech, pride, and laughter so young readers see human flaws clearly.",
              "Notice how poet Jean de La Fontaine personifies both animals—giving them titles like Mr Raven, the name Reynard, speech, pride, and laughter so readers see human flaws clearly."
            )
          ],
          cues: [
            { b: 0, text: "Raven: strong position, weak ego" },
            { b: 1, text: "Forgets reality due to vanity" },
            { b: 2, text: "Reynard: sharp mind, sweet trap" },
            { b: 3, text: "Personification mirrors human life" }
          ]
        },
        {
          id: "eng2-l1-s6",
          section: "1.6",
          sectionTitle: "Beware Empty Flattery & Vanity",
          pill: "6. Moral & Theme",
          kind: "chalkboard",
          visual: {
            type: "concept-map",
            title: "Central Themes of the Fable",
            center: "Fable Moral",
            items: [
              "Flattery vs Truth: Sweet words can hide traps",
              "Self-Awareness: Know your strengths & limits",
              "Pride's Downfall: Arrogance invites careless loss",
              "Think Before Acting: Check motives behind praise"
            ]
          },
          textbookBox: {
            ref: "Poorvi · Unit 1 Ch. 2 (Theme Summary)",
            text: "Jean de La Fontaine's classic fable warns us never to trust flattering words blindly, because foolish pride always invites loss."
          },
          beats: [
            beat(
              "What is the difference between honest appreciation and flattery? Genuine praise is truthful and asks nothing in return, whereas flattery exaggerates ('King of the woods!') to trick you into giving something up.",
              "What separates honest appreciation from flattery? Genuine praise is truthful and asks nothing in return, while flattery exaggerates to trick you into giving something up."
            ),
            beat(
              "The poem's central theme pairs two dangers together: deception from the outside (Reynard's false compliments) and vanity on the inside (Mr Raven's foolish pride).",
              "The poem's central theme pairs two dangers together: deception from the outside—Reynard's false compliments—and vanity on the inside—Mr Raven's foolish pride."
            ),
            beat(
              "Without Mr Raven's pride, Reynard's trick would have failed completely! If the Raven had stayed quiet and finished his meal, the Fox would have walked away hungry.",
              "Without Mr Raven's pride, Reynard's trick would have failed completely! If the Raven had stayed quiet and eaten his meal, the Fox would have walked away hungry."
            ),
            beat(
              "Therefore, the lasting moral for every student is simple: know your own real abilities, stay humble when praised, and always think before you act.",
              "Therefore, the lasting moral for every student is simple: know your own real abilities, stay humble when praised, and always think before you act."
            )
          ],
          cues: [
            { b: 0, text: "True praise vs selfish flattery" },
            { b: 1, text: "Deception + vanity = downfall" },
            { b: 2, text: "Silence would have saved his meal" },
            { b: 3, text: "Stay humble and self-aware" }
          ]
        }
      ]
    },
    level2: {
      title: "Level 2: Poetic Devices, NCERT Exercises & Exam Mastery",
      subtitle: "Rhyme scheme, alliteration, glossary, opposites, critical thinking, and exam traps",
      steps: [
        {
          id: "eng2-l2-s1",
          section: "2.1",
          sectionTitle: "NCERT Discuss & Reflect Practice",
          pill: "1. Stanza Evidence",
          kind: "chalkboard",
          visual: {
            type: "compare-table",
            title: "NCERT Stanza-Based Q&A Keys",
            headers: ["Poem Line", "NCERT Exam Insight"],
            rows: [
              ["'did not see the joke'", "Missed Fox's mocking sarcasm"],
              ["'not ___ to be proud'", "Answer is 'wise' (not unwise!)"],
              ["'teaching is quite a surprise'", "Raven never expected to lose food"]
            ]
          },
          textbookBox: {
            ref: "Poorvi · Let us discuss & reflect (pp. 14–16)",
            text: "Picture order: (1) Perched with food -> (2) Fox flatters -> (3) Raven opens beak & food falls -> (4) Fox laughs with morsel."
          },
          beats: [
            beat(
              "Let's walk through NCERT's 'Let us discuss' stanza MCQs cleanly: Stanza 1—Mr Raven is a 'bird', the fox's name is 'Reynard', and he held 'a piece of food' in his beak.",
              "Let's walk through NCERT's 'Let us discuss' MCQs: in Stanza one, Mr Raven is a bird, the fox's name is Reynard, and he held a piece of food in his beak."
            ),
            beat(
              "Stanza 2 & 3 answers: the Fox calls him a 'good-looking' bird, asks him to 'sing', and both live in the 'woods'. Then the Raven 'forgot' that he croaked, opened his beak to 'sing', and the 'food' fell down.",
              "In Stanzas two and three, the Fox calls him a good-looking bird, asks him to sing, and both live in the woods. Then the Raven forgot he croaked, opened his beak to sing, and the food fell down."
            ),
            beat(
              "Watch the tricky Stanza 4 blank! 'It is not _____ to be too proud of oneself (wise/unwise).' Because the sentence already says 'not', the correct answer is 'wise'—not 'unwise'!",
              "Watch the tricky Stanza four blank! 'It is not blank to be too proud of oneself.' Because the word 'not' is already there, the right choice is 'wise'—not 'unwise'!"
            ),
            beat(
              "In 'Let us think and reflect', if asked why the teaching was a surprise, explain that Mr Raven was expecting praise and kingship, so losing his meal to a mocking lecture shocked him completely.",
              "In 'Let us think and reflect', if asked why the teaching was a surprise, explain that Mr Raven expected praise and kingship, so losing his meal to a mocking lecture shocked him."
            )
          ],
          cues: [
            { b: 0, text: "Stanza 1: bird, Reynard, food" },
            { b: 1, text: "Stanzas 2–3: woods, forgot, sing" },
            { b: 2, text: "Trap: 'not wise' (avoid double neg)" },
            { b: 3, text: "Surprise: expected praise, lost meal" }
          ]
        },
        {
          id: "eng2-l2-s2",
          section: "2.2",
          sectionTitle: "Rhyme Scheme, Alliteration & Contrast",
          pill: "2. Poetic Devices",
          kind: "chalkboard",
          visual: {
            type: "concept-map",
            title: "Poetic Craft in The Raven and the Fox",
            center: "Poetic Craft",
            items: [
              "Rhyme (AABB): limb/him, beak/seek, word/bird",
              "Alliteration: 'big beak', 'song...sweet', 'woods would'",
              "Personification: Talking animals with human pride",
              "Sound Contrast: Sweet flattery vs harsh croak"
            ]
          },
          textbookBox: {
            ref: "Poorvi · Let us learn (pp. 16–17)",
            text: "Alliteration is the repetition of the same beginning consonant sound in words close together: 'big beak' (/b/), 'song of sweet' (/s/), 'woods would' (/w/)."
          },
          beats: [
            beat(
              "First, check the rhyme scheme across all four stanzas—every single stanza follows neat rhyming couplets (AABB): Stanza 1 has limb/him and beak/seek; Stanza 2 has word/bird and sing/King.",
              "First, check the rhyme scheme across all four stanzas—every stanza uses rhyming couplets, AABB: limb and him, beak and seek; word and bird, sing and King."
            ),
            beat(
              "Stanza 3 pairs joke/croak and pride/eyed, while Stanza 4 pairs know/glow and unwise/surprise. That bouncy AABB beat makes the fable crisp, musical, and easy to recite aloud!",
              "Stanza three pairs joke and croak, pride and eyed; Stanza four pairs know and glow, unwise and surprise. That bouncy AABB beat makes the fable musical and easy to recite."
            ),
            beat(
              "Second, NCERT highlights alliteration—words close together starting with the same consonant sound: 'great big beak' (/b/), 'song of sweet' (/s/), and in Stanza 2, 'woods would' (/w/) or 'call ... King' (/k/).",
              "Second, NCERT highlights alliteration—words close together starting with the same consonant sound: 'great big beak', 'song of sweet', and in Stanza two, 'woods would' or 'call...King'."
            ),
            beat(
              "Third, spot two subtle devices for top marks: personification (treating animals like Sir Raven and Reynard as talking, proud characters) and sharp sound contrast between Reynard's 'sweet words' and the Raven's ugly 'croak'.",
              "Third, spot two bonus devices for top marks: personification—giving animals human pride and speech—and the contrast between Reynard's sweet words and the Raven's harsh croak."
            )
          ],
          cues: [
            { b: 0, text: "AABB rhyme in all 4 stanzas" },
            { b: 1, text: "joke/croak, pride/eyed, glow/know" },
            { b: 2, text: "Alliteration: big beak, woods would" },
            { b: 3, text: "Personification & sound contrast" }
          ]
        },
        {
          id: "eng2-l2-s3",
          section: "2.3",
          sectionTitle: "NCERT Word Meanings in Context",
          pill: "3. Poem Glossary",
          kind: "chalkboard",
          visual: {
            type: "compare-table",
            title: "NCERT Column A & B Vocabulary",
            headers: ["NCERT Poem Word", "Exact Meaning"],
            rows: [
              ["limb / perched", "tree branch / sat on a branch"],
              ["morsel / seek", "small piece of food / look for"],
              ["eyed / woods", "looked with interest / forest"]
            ]
          },
          textbookBox: {
            ref: "Poorvi · Let us discuss (Vocabulary Match)",
            text: "7 NCERT poem words: perched, morsel, seek, pride, eyed, limb, woods—plus 'croak' (hoarse bird/frog sound) and 'glow' (warm flush of pleasure)."
          },
          beats: [
            beat(
              "Let's lock in all seven vocabulary matches from NCERT Poorvi. First, 'perched' means sat steadily on a branch, and 'limb' here means the branch of a tree—not an arm or leg!",
              "Let's lock in all seven vocabulary matches from NCERT Poorvi. First, 'perched' means sat on a branch, and 'limb' here means the branch of a tree—not an arm or leg!"
            ),
            beat(
              "Next, 'morsel' means a small, tasty piece of food, while 'seek' means to look or search for something ('a morsel the Fox would go far to seek').",
              "Next, 'morsel' means a small piece of food, while 'seek' means to look or search for something—a morsel the Fox would go far to seek."
            ),
            beat(
              "Then 'eyed' means looked with keen interest at something (the morsel the Fox had eyed), and 'woods' refers to a smaller area of forest filled with trees.",
              "Then 'eyed' means looked with keen interest at something—the morsel the Fox had eyed—and 'woods' refers to a smaller area of forest."
            ),
            beat(
              "Finally, 'pride' in this poem means the arrogant feeling that you are better than others—which pairs with 'glow' (feeling warmed up by praise) and 'unwise' (foolish).",
              "Finally, 'pride' in this poem means the arrogant feeling that you are better than others—which pairs with 'glow', feeling warmed by praise, and 'unwise', meaning foolish."
            )
          ],
          cues: [
            { b: 0, text: "perched = sat; limb = tree branch" },
            { b: 1, text: "morsel = food bit; seek = look for" },
            { b: 2, text: "eyed = stared keenly; woods = forest" },
            { b: 3, text: "pride = vanity; unwise = foolish" }
          ]
        },
        {
          id: "eng2-l2-s4",
          section: "2.4",
          sectionTitle: "NCERT Antonyms & Distractor Trap",
          pill: "4. Opposites & Sentences",
          kind: "chalkboard",
          visual: {
            type: "flow-diagram",
            title: "NCERT Opposites Bank (7 Pairs + 2 Traps)",
            items: [
              "Actions: perched/flew, forgot/remembered, laughed/cried",
              "Qualities: foolish/wise, pride/humility, glow/dim",
              "Attention: ignore/notice (happy & silly unused!)"
            ]
          },
          textbookBox: {
            ref: "Poorvi · Let us learn (Opposites, p. 17)",
            text: "Word bank: wise, happy, humility, flew, remembered, notice, dim, cried, silly. Task: match 7 opposites and write 4 original sentences."
          },
          beats: [
            beat(
              "NCERT gives a nine-word box to match seven poem words with their opposites. Let's solve the action words first: perched <-> flew (sitting still vs flying away), forgot <-> remembered, and laughed <-> cried.",
              "NCERT gives a nine-word box to match seven poem words with their opposites. First the action pairs: perched and flew, forgot and remembered, and laughed and cried."
            ),
            beat(
              "Now match the character and light words: foolish <-> wise, pride <-> humility (staying modest instead of boastful!), ignore <-> notice, and glow <-> dim.",
              "Now match the character and light words: foolish and wise, pride and humility—staying modest—ignore and notice, and glow and dim."
            ),
            beat(
              "Spot the two extra distractor words left in the box: 'happy' and 'silly'. Do NOT pair 'silly' with 'foolish'—those are synonyms, whereas the exercise asks for opposites!",
              "Spot the two extra distractor words left in the box: 'happy' and 'silly'. Never pair 'silly' with 'foolish'—those are synonyms, and this task asks for opposites!"
            ),
            beat(
              "For the sentence-making part, keep sentences clear and meaningful: 'True humility keeps us eager to learn.' / 'Always notice warning signs and make a wise choice.'",
              "For the sentence-making part, write clear sentences that show meaning: 'True humility keeps us eager to learn.' Or: 'Always notice warning signs and make a wise choice.'"
            )
          ],
          cues: [
            { b: 0, text: "perched/flew, forgot/remembered" },
            { b: 1, text: "pride/humility, ignore/notice, glow/dim" },
            { b: 2, text: "Trap: silly & happy are unused" },
            { b: 3, text: "Write sentences showing clear sense" }
          ]
        },
        {
          id: "eng2-l2-s5",
          section: "2.5",
          sectionTitle: "Fable Dialogue & Critical Reaction",
          pill: "5. Listening & Writing",
          kind: "chalkboard",
          visual: {
            type: "chalk-diagram",
            width: 720,
            height: 210,
            shapes: [
              { shape: "label", x: 360, y: 22, text: "Life Skill: How to Handle Excessive Praise", color: "yellow", beat: 0 },
              { shape: "rect", x: 30, y: 62, w: 190, h: 74, color: "cyan", beat: 0 },
              { shape: "label", x: 125, y: 92, text: "1. Pause & Think", color: "white", beat: 0 },
              { shape: "label", x: 125, y: 114, text: "(Don't glow blindly)", color: "cyan", beat: 0 },
              { shape: "line", x1: 220, y1: 99, x2: 265, y2: 99, color: "pink", beat: 1 },
              { shape: "rect", x: 265, y: 62, w: 190, h: 74, color: "pink", beat: 1 },
              { shape: "label", x: 360, y: 92, text: "2. Check Reality", color: "white", beat: 1 },
              { shape: "label", x: 360, y: 114, text: "(Is it true? Any motive?)", color: "pink", beat: 1 },
              { shape: "line", x1: 455, y1: 99, x2: 500, y2: 99, color: "green", beat: 2 },
              { shape: "rect", x: 500, y: 62, w: 190, h: 74, color: "green", beat: 2 },
              { shape: "label", x: 595, y: 92, text: "3. Stay Humble", color: "white", beat: 2 },
              { shape: "label", x: 595, y: 114, text: "(Smile & guard your goal)", color: "green", beat: 2 },
              { shape: "rect", x: 115, y: 156, w: 490, h: 36, color: "yellow", beat: 3 },
              { shape: "label", x: 360, y: 179, text: "Speak politely without letting flattery control your actions!", color: "yellow", beat: 3 }
            ]
          },
          textbookBox: {
            ref: "Poorvi · Reflect, Listen, Speak & Write",
            text: "Prompt: 'Imagine someone praises you too much. How would you react?' Plus dramatic reading of Reynard's sweet vs mocking voices."
          },
          beats: [
            beat(
              "NCERT asks a real-world question: 'Imagine someone praises you too much. How would you react?' A strong answer has three steps: say a polite thank-you, stay humble, and quietly check whether the praise matches reality.",
              "NCERT asks a real-world question: 'Imagine someone praises you too much. How would you react?' A strong answer has three steps: say thank you politely, stay humble, and check whether the praise matches reality."
            ),
            beat(
              "Ask yourself: 'Does this person want something from me, just like Reynard wanted the morsel?' Checking motives protects you without making you rude.",
              "Ask yourself: 'Does this person want something from me, just like Reynard wanted the morsel?' Checking motives protects you without making you rude."
            ),
            beat(
              "For speaking and recitation practice, shift your voice tone across the stanzas: use a calm narrator tone in Stanza 1, a sugary, overly polite tone for Reynard in Stanza 2, and a sharp, laughing tone in Stanza 4!",
              "For speaking and recitation practice, shift your voice tone across stanzas: use a calm narrator tone in Stanza one, a sugary polite tone in Stanza two, and a sharp laughing tone in Stanza four!"
            ),
            beat(
              "When rewriting the poem as a short prose fable or dialogue script, keep all four plot beats intact: the perch with food, the cunning invitation to sing, the drop after a croak, and the Fox's moral.",
              "When rewriting the poem as a short prose fable or dialogue script, keep all four plot beats intact: the perch with food, the invitation to sing, the drop after a croak, and the Fox's moral."
            )
          ],
          cues: [
            { b: 0, text: "Thank politely, check reality" },
            { b: 1, text: "Spot hidden selfish motives" },
            { b: 2, text: "Vary voice: sugary vs laughing" },
            { b: 3, text: "Keep 4 plot beats in prose/script" }
          ]
        },
        {
          id: "eng2-l2-s6",
          section: "2.6",
          sectionTitle: "Poet Name, Textual Accuracy & Traps",
          pill: "6. Exam Mastery",
          kind: "chalkboard",
          visual: {
            type: "compare-table",
            title: "Avoiding Common Poetry Exam Traps",
            headers: ["Common Student Trap", "Exam-Winning Fix"],
            rows: [
              ["Calling the food 'cheese'", "Say 'morsel' (piece of food)"],
              ["Writing 'not unwise' in MCQ", "Read carefully: 'not wise'"],
              ["Forgetting poet or fox name", "Jean de La Fontaine & Reynard"]
            ]
          },
          textbookBox: {
            ref: "CBSE Class 6 Exam Checklist",
            text: "Must-know names & lines: Poet = Jean de La Fontaine · Fox = Reynard · Rhyme = AABB · Key words: limb, morsel, croak, foolish pride, unwise."
          },
          beats: [
            beat(
              "Trap 1: Many retellings of Aesop's fable mention a piece of cheese—but NCERT Poorvi's poem ONLY says 'a morsel' (a piece of food). Stick strictly to 'morsel' or 'piece of food' in CBSE answers!",
              "Trap one: Many retellings of Aesop's fable mention cheese, but NCERT Poorvi's poem only says 'a morsel', a piece of food. Stick strictly to 'morsel' or 'piece of food' in CBSE answers!"
            ),
            beat(
              "Trap 2: Always memorize the exact spellings of the poet, Jean de La Fontaine, and the fox, Reynard, as well as the rhyme scheme AABB and alliteration examples like 'big beak' and 'woods would'.",
              "Trap two: Always memorize the exact spellings of the poet, Jean de La Fontaine, and the fox, Reynard, along with the AABB rhyme scheme and alliteration like 'big beak' and 'woods would'."
            ),
            beat(
              "Trap 3: Do not misread negative MCQs like 'It is not _____ to be too proud' (answer: 'wise'), and remember that 'limb' in Stanza 1 means a tree branch, not a body part.",
              "Trap three: Do not misread negative MCQs like 'It is not blank to be too proud'—the answer is 'wise'—and remember that 'limb' means a tree branch, not a body part."
            ),
            beat(
              "To score full marks on 3-mark comprehension questions, weave short textual quotes right into your explanation—such as 'in admiring tones', 'just a croak', and 'foolish pride'.",
              "To score full marks on three-mark questions, weave short textual quotes right into your explanation—phrases like 'in admiring tones', 'just a croak', and 'foolish pride'."
            )
          ],
          cues: [
            { b: 0, text: "Say 'morsel', not 'cheese'" },
            { b: 1, text: "Poet: Jean de La Fontaine | Reynard" },
            { b: 2, text: "'not wise' & limb = branch" },
            { b: 3, text: "Quote short poem phrases in answers" }
          ]
        }
      ]
    }
  }
};