import { beat } from "./c6-part1-ch1-ch2.mjs";

export const ENG_CH5 = {
  id: "cbse-6-english-a-friend-s-prayer",
  classNum: 6,
  subject: "english",
  chapter: "a-friend-s-prayer",
  title: "A Friend's Prayer",
  textbookRef: "NCERT Class 6 Poorvi · Unit 2 Ch. 5 A Friend's Prayer",
  levels: {
    level1: {
      title: "Poem Deep Dive & Literary Craft",
      subtitle: "Poet Jill Wolf, central theme, stanza-by-stanza meaning, and poetic devices",
      steps: [
        {
          id: "eng5-l1-s1",
          section: "1.1",
          sectionTitle: "Poet Jill Wolf & Why This Poem Is a Prayer",
          pill: "1. Poet & Prayer",
          kind: "chalkboard",
          visual: {
            type: "concept-map",
            title: "Understanding 'A Friend's Prayer'",
            center: "A Friend's Prayer",
            items: [
              "Poet: Jill Wolf (warm, relatable voice)",
              "Theme: Selfless love & care",
              "Structure: 3 four-line stanzas",
              "Tone: Humble, hopeful, sincere"
            ]
          },
          textbookBox: {
            ref: "Poorvi · Unit 2 Ch. 5, pp. 52–53",
            text: "Before reading, compare wishes with prayers: 'May my friend get well soon' is closest to a prayer because it is a heartfelt wish for another person's well-being."
          },
          beats: [
            beat(
              "Jill Wolf writes 'A Friend's Prayer' in simple, heartfelt language so every student can connect with what true friendship feels like.",
              "Jill Wolf writes A Friend's Prayer in simple, heartfelt language about what true friendship means."
            ),
            beat(
              "The poem is called a prayer—not a speech or story—because the speaker earnestly asks for strength to be a devoted friend using prayer words like 'May' and 'Let me'.",
              "It is called a prayer because the speaker earnestly asks for strength to be a devoted friend."
            ),
            beat(
              "Notice the focus of the prayer: instead of asking for gifts or fame for herself, the speaker prays to become kinder, more supportive, and less judgemental toward her friends.",
              "Instead of asking for things for herself, she prays to become a kinder, more supportive friend."
            ),
            beat(
              "Structurally, the poem has 12 lines arranged in 3 quatrains (4-line stanzas), moving smoothly from valuing friends, to helping them, to accepting them fully.",
              "The poem has twelve lines in three stanzas, moving from valuing friends to helping and accepting them."
            )
          ],
          cues: [
            { b: 0, text: "Jill Wolf's relatable style" },
            { b: 1, text: "Why it is a 'prayer' ('May', 'Let')" },
            { b: 2, text: "Selfless focus on being a good friend" },
            { b: 3, text: "3 quatrains (12 lines total)" }
          ]
        },
        {
          id: "eng5-l1-s2",
          section: "1.2",
          sectionTitle: "Poem Summary & Three-Stanza Arc",
          pill: "2. Poem Arc",
          kind: "chalkboard",
          visual: {
            type: "flow-diagram",
            title: "How Friendship Grows Across the 3 Stanzas",
            items: [
              "Stanza 1: Treasure friends & give your best",
              "Stanza 2: Act to make friends' wishes true",
              "Stanza 3: See with the heart, never judge"
            ]
          },
          textbookBox: {
            ref: "Poorvi · Unit 2 Ch. 5, p. 53",
            text: "Three stanzas build one complete promise: cherish friendships for life, support friends' dreams actively, and love them just as they are."
          },
          beats: [
            beat(
              "In Stanza 1, the speaker places friendship above everything else in life. Feeling deeply blessed to have special friends, she resolves to give them her very best.",
              "In stanza one, the speaker values friendship above all and feels blessed to give her very best."
            ),
            beat(
              "In Stanza 2, she moves from feelings to action. She does not merely listen to her friends' hopes and plans—she tries everything she can to help their wishes come true.",
              "In stanza two, she moves from feelings to action, working hard to make her friends' wishes come true."
            ),
            beat(
              "In Stanza 3, she asks for emotional wisdom: to see with her heart, avoid judging friends from a distance, and love them unconditionally the way they are.",
              "In stanza three, she prays to see with her heart, avoid judgements, and love friends as they are."
            ),
            beat(
              "Together, the three stanzas teach the core CBSE message of Unit 2: true friendship combines gratitude, helpful effort, and unconditional acceptance.",
              "Together, the three stanzas teach gratitude, helpful effort, and unconditional acceptance."
            )
          ],
          cues: [
            { b: 0, text: "Stanza 1: Value & gratitude" },
            { b: 1, text: "Stanza 2: Helpful action" },
            { b: 2, text: "Stanza 3: Heart-led acceptance" },
            { b: 3, text: "Core theme of Unit 2 Friendship" }
          ]
        },
        {
          id: "eng5-l1-s3",
          section: "1.3",
          sectionTitle: "Stanza 1 Deep Dive: Valuing & Giving Your Best",
          pill: "3. Stanza 1",
          kind: "chalkboard",
          visual: {
            type: "chalk-diagram",
            width: 720,
            height: 210,
            shapes: [
              { shape: "rect", x: 30, y: 35, w: 190, h: 130, color: "cyan", beat: 0 },
              { shape: "label", x: 125, y: 76, text: "Priority #1", color: "yellow", beat: 0 },
              { shape: "label", x: 125, y: 106, text: "Friendships always", color: "white", beat: 0 },
              { shape: "label", x: 125, y: 130, text: "most important", color: "white", beat: 0 },
              { shape: "line", x1: 225, y1: 100, x2: 265, y2: 100, color: "yellow", beat: 1 },
              { shape: "rect", x: 270, y: 35, w: 185, h: 130, color: "green", beat: 1 },
              { shape: "label", x: 362, y: 76, text: "Gratitude", color: "yellow", beat: 1 },
              { shape: "label", x: 362, y: 106, text: "Feel I'm blessed", color: "white", beat: 1 },
              { shape: "label", x: 362, y: 130, text: "with special friends", color: "white", beat: 1 },
              { shape: "line", x1: 460, y1: 100, x2: 500, y2: 100, color: "yellow", beat: 2 },
              { shape: "rect", x: 505, y: 35, w: 185, h: 130, color: "pink", beat: 2 },
              { shape: "label", x: 597, y: 76, text: "Commitment", color: "yellow", beat: 2 },
              { shape: "label", x: 597, y: 106, text: "So let me give", color: "white", beat: 2 },
              { shape: "label", x: 597, y: 130, text: "my very best", color: "white", beat: 2 },
              { shape: "label", x: 360, y: 192, text: "Stanza 1 Rhyme: be / me (A)  +  blessed / best (B)", color: "cyan", beat: 3 }
            ]
          },
          textbookBox: {
            ref: "Poorvi · Stanza 1, p. 53",
            text: "\"May my friendships always be / The most important thing to me. / With special friends I feel I'm blessed, / So let me give my very best.\""
          },
          beats: [
            beat(
              "Lines 1–2 ('May my friendships always be / The most important thing to me'): The word 'always' shows a lifelong promise, not just a temporary school-day bond.",
              "Lines one and two show a lifelong promise that friendship will always remain most important."
            ),
            beat(
              "Line 3 ('With special friends I feel I'm blessed'): 'Blessed' means deeply grateful and fortunate. Her friends are 'special' because of the joy and meaning they bring to her life.",
              "Feeling blessed means feeling deeply grateful and thankful for special friends."
            ),
            beat(
              "Line 4 ('So let me give my very best'): Notice the link word 'So'. Gratitude leads to responsibility—because her friends are precious, she wants to give them her highest care and loyalty.",
              "Because she feels blessed, she promises to give her very best in return."
            ),
            beat(
              "Rhyme check: 'be' rhymes with 'me' (AA) and 'blessed' rhymes with 'best' (BB), creating a gentle, musical rhythm that makes the prayer easy to recite.",
              "In stanza one, be rhymes with me, and blessed rhymes with best."
            )
          ],
          cues: [
            { b: 0, text: "'always' = lifelong priority" },
            { b: 1, text: "'blessed' = grateful & thankful" },
            { b: 2, text: "'So let me give my very best'" },
            { b: 3, text: "AABB rhyme: be/me, blessed/best" }
          ]
        },
        {
          id: "eng5-l1-s4",
          section: "1.4",
          sectionTitle: "Stanza 2 Deep Dive: Helping Friends' Wishes Come True",
          pill: "4. Stanza 2",
          kind: "chalkboard",
          visual: {
            type: "compare-table",
            title: "Stanza 2: Passive Sharing vs Active Care",
            headers: ["Passive Friend", "Speaker's True Care"],
            rows: [
              ["Only shares hopes and plans", "Works to make wishes true"],
              ["Just listens from a distance", "Tries all that a friend can do"],
              ["Waits for things to happen", "Shows love through action"]
            ]
          },
          textbookBox: {
            ref: "Poorvi · Stanza 2, p. 53",
            text: "\"I want to do much more than share / The hopes and plans of friends who care; / I'll try all that a friend can do / To make their wishes come true.\""
          },
          beats: [
            beat(
              "Lines 5–6 ('I want to do much more than share / The hopes and plans of friends who care'): Listening to a friend's dreams is good, but the speaker wants to go a step further.",
              "In lines five and six, sharing hopes and plans is only the beginning for the speaker."
            ),
            beat(
              "Notice the phrase 'friends who care': friendship here is mutual. Her friends genuinely care about her, and she wants to match their warmth with real support.",
              "The phrase friends who care shows that true friendship is mutual."
            ),
            beat(
              "Lines 7–8 ('I'll try all that a friend can do / To make their wishes come true'): 'I'll try all' shows wholehearted effort—helping, encouraging, and standing beside friends until they succeed.",
              "Trying all that a friend can do means actively helping friends achieve their wishes."
            ),
            beat(
              "In NCERT Question 3(a), these exact lines prove that the speaker is 'caring' and helps her friends by 'trying hard' so they feel 'happy' when their wishes come true.",
              "These lines prove the speaker is caring and tries hard to make her friends happy."
            )
          ],
          cues: [
            { b: 0, text: "'much more than share' = action" },
            { b: 1, text: "'friends who care' = mutual bond" },
            { b: 2, text: "'try all' = tireless support" },
            { b: 3, text: "Key NCERT trait: caring" }
          ]
        },
        {
          id: "eng5-l1-s5",
          section: "1.5",
          sectionTitle: "Stanza 3 Deep Dive: Seeing With the Heart",
          pill: "5. Stanza 3",
          kind: "chalkboard",
          visual: {
            type: "chalk-diagram",
            width: 720,
            height: 210,
            shapes: [
              { shape: "circle", cx: 140, cy: 98, r: 60, color: "pink", beat: 0 },
              { shape: "label", x: 140, y: 92, text: "Heart Sees", color: "yellow", beat: 0 },
              { shape: "label", x: 140, y: 114, text: "Empathy & Care", color: "white", beat: 0 },
              { shape: "line", x1: 210, y1: 98, x2: 265, y2: 98, color: "cyan", beat: 1 },
              { shape: "rect", x: 270, y: 40, w: 185, h: 116, color: "cyan", beat: 1 },
              { shape: "label", x: 362, y: 82, text: "No Judgements", color: "yellow", beat: 1 },
              { shape: "label", x: 362, y: 106, text: "Not from afar;", color: "white", beat: 1 },
              { shape: "label", x: 362, y: 128, text: "know them closely", color: "white", beat: 1 },
              { shape: "line", x1: 460, y1: 98, x2: 510, y2: 98, color: "green", beat: 2 },
              { shape: "rect", x: 515, y: 40, w: 175, h: 116, color: "green", beat: 2 },
              { shape: "label", x: 602, y: 82, text: "Acceptance", color: "yellow", beat: 2 },
              { shape: "label", x: 602, y: 106, text: "Love friends", color: "white", beat: 2 },
              { shape: "label", x: 602, y: 128, text: "the way they are", color: "white", beat: 2 },
              { shape: "label", x: 360, y: 188, text: "Stanza 3 Rhyme: see / be (E)  +  afar / are (F)", color: "yellow", beat: 3 }
            ]
          },
          textbookBox: {
            ref: "Poorvi · Stanza 3, p. 53",
            text: "\"Let me use my heart to see, / To realise what friends can be, / And make no judgements from afar, / But love my friends the way they are.\""
          },
          beats: [
            beat(
              "Line 9 ('Let me use my heart to see'): We normally see with our eyes, which only notice surface flaws. Seeing with the 'heart' is a metaphor for empathy—feeling and understanding what a friend is going through.",
              "Using the heart to see means understanding friends with kindness and empathy rather than just outward looks."
            ),
            beat(
              "Line 10 ('To realise what friends can be'): When we look with kindness, we discover the hidden strengths, loyalty, and goodness inside our friends.",
              "Looking with kindness helps us realise all the wonderful things friends can be."
            ),
            beat(
              "Line 11 ('And make no judgements from afar'): 'From afar' means from a distance, without knowing the full story. True friends never criticise or gossip based on surface impressions.",
              "Making no judgements from afar means not criticising friends without truly understanding them."
            ),
            beat(
              "Line 12 ('But love my friends the way they are'): This closing line—underlined by most students in NCERT discussions—teaches unconditional acceptance of every friend's unique personality.",
              "The final line teaches unconditional acceptance: loving our friends just the way they are."
            )
          ],
          cues: [
            { b: 0, text: "'heart to see' = empathy" },
            { b: 1, text: "'realise' = discover true worth" },
            { b: 2, text: "'from afar' = judging at a distance" },
            { b: 3, text: "Unconditional acceptance" }
          ]
        },
        {
          id: "eng5-l1-s6",
          section: "1.6",
          sectionTitle: "Poetic Devices, Rhyme Scheme & Tone",
          pill: "6. Poetic Craft",
          kind: "chalkboard",
          visual: {
            type: "compare-table",
            title: "Literary Devices in 'A Friend's Prayer'",
            headers: ["Poetic Feature", "Example & Effect"],
            rows: [
              ["AABB Rhyme Scheme", "be/me, blessed/best, share/care"],
              ["Prayer Modals", "May..., Let me... show humility"],
              ["Heart Imagery", "Use my heart to see = empathy"]
            ]
          },
          textbookBox: {
            ref: "Poorvi · Unit 2 Ch. 5, p. 53",
            text: "Three rhyming couplets per pair of lines (AABB CCDD EEFF) give the prayer a calm, song-like cadence."
          },
          beats: [
            beat(
              "Rhyme Scheme: Each stanza has two rhyming couplets—Stanza 1 (be/me, blessed/best = AABB), Stanza 2 (share/care, do/true = CCDD), and Stanza 3 (see/be, afar/are = EEFF).",
              "Each four-line stanza follows a neat A A B B rhyme pattern made of two rhyming couplets."
            ),
            beat(
              "Prayer Language & Repetition: Starting with 'May my friendships...' and repeating 'Let me...' (lines 4 and 9) creates a humble, prayerful tone asking for inner goodness.",
              "Words like May and the repeated phrase Let me create a humble, prayerful tone."
            ),
            beat(
              "Metaphor & Imagery: 'Use my heart to see' blends sight with emotion, while 'judgements from afar' creates a visual contrast between standing far away and being close in friendship.",
              "Using the heart to see is a gentle metaphor for emotional understanding."
            ),
            beat(
              "Mood & Rhythm: Short, balanced lines and positive words ('special', 'blessed', 'best', 'care', 'love') give the poem a warm, peaceful, and uplifting mood.",
              "Short balanced lines and warm words give the poem a peaceful and uplifting mood."
            )
          ],
          cues: [
            { b: 0, text: "Rhyme: AABB CCDD EEFF" },
            { b: 1, text: "Prayer markers: 'May', 'Let me'" },
            { b: 2, text: "Metaphor: 'heart to see'" },
            { b: 3, text: "Warm, hopeful mood" }
          ]
        }
      ]
    },
    level2: {
      title: "NCERT Solutions, Vocabulary & Exam Mastery",
      subtitle: "All Poorvi textbook exercises, word building, writing tasks, and CBSE exam tips",
      steps: [
        {
          id: "eng5-l2-s1",
          section: "2.1",
          sectionTitle: "NCERT 'Let Us Think and Reflect': Summary & One-Word Qs",
          pill: "1. NCERT Summary",
          kind: "chalkboard",
          visual: {
            type: "flow-diagram",
            title: "Poorvi Q1 & Q2 Verified Answers (p. 54)",
            items: [
              "Q1 Part 1: prayer for · complete life · special · listen to",
              "Q1 Part 2: prays · heart · as they are · true",
              "Q2 One-Word Answers: (a) Blessed  (b) Heart"
            ]
          },
          textbookBox: {
            ref: "Poorvi · Let us think and reflect Q1–Q2, p. 54",
            text: "Circle the correct word in the summary paragraph, then answer Q2 in ONE word only: (a) How does the poet feel about special friends? (b) What does the poet use to realise what friends can be?"
          },
          beats: [
            beat(
              "In NCERT Question 1 (first four choices): the poet says a 'prayer for' friendship; wants it for her 'complete life'; feels 'special' (blessed); and wants to 'listen to' the wishes of her friends.",
              "In Question 1, circle prayer for, complete life, special, and listen to."
            ),
            beat(
              "In Question 1 (next four choices): she 'prays' to make wishes come true; wants her 'heart' to understand; loves friends 'as they are'; and tells us 'true' friends accept all qualities.",
              "For the second half of Question 1, circle prays, heart, as they are, and true."
            ),
            beat(
              "In Question 2 ('Answer in one word only'): (a) How does the poet feel about special friends? Answer: 'Blessed' (from 'With special friends I feel I'm blessed').",
              "For Question 2 a, the exact one-word answer is blessed."
            ),
            beat(
              "In Question 2(b): What does the poet use to realise what friends can be? Answer: 'Heart' (from 'Let me use my heart to see, / To realise what friends can be'). Always stick to the 'one word only' instruction!",
              "For Question 2 b, the exact one-word answer is heart. Never write a full sentence when the prompt says one word only."
            )
          ],
          cues: [
            { b: 0, text: "Q1: prayer for, complete life, special, listen to" },
            { b: 1, text: "Q1: prays, heart, as they are, true" },
            { b: 2, text: "Q2(a): Blessed" },
            { b: 3, text: "Q2(b): Heart (1 word strictly)" }
          ]
        },
        {
          id: "eng5-l2-s2",
          section: "2.2",
          sectionTitle: "NCERT Extract Questions & Reflection (Q3–Q7)",
          pill: "2. NCERT Q&A",
          kind: "chalkboard",
          visual: {
            type: "compare-table",
            title: "Poorvi Extract & Reflection Answers (pp. 54–55)",
            headers: ["NCERT Question", "Exact Text-Based Answer"],
            rows: [
              ["Q3(a): Speaker's trait", "Caring; tries hard for wishes"],
              ["Q3(b): Heart & judgement", "Thoughtful; accept friends as is"],
              ["Q4-Q6: Why a prayer?", "Sincere wishes using 'May'/'Let'"]
            ]
          },
          textbookBox: {
            ref: "Poorvi · Let us think and reflect Q3–Q7, pp. 54–55",
            text: "Extract Q3 tests Stanza 2 ('caring', 'by trying hard', 'happy') and Stanza 3 ('Let me use my heart to see', 'thoughtful', 'accept'). Q4–Q7 test reasoning from the text."
          },
          beats: [
            beat(
              "Extract 3(a) ('I want to do much more than share...'): (i) The speaker is 'caring' (option B). (ii) She fulfils wishes 'by trying hard'. (iii) My friends will feel 'happy' if their wishes come true.",
              "In Extract 3 a, the speaker is caring, helps by trying hard, and makes friends feel happy."
            ),
            beat(
              "Extract 3(b) ('And make no judgements from afar...'): (i) 'Let me use my heart to see' shows feelings matter. (ii) She is 'thoughtful'. (iii) We should 'accept' our friends with all differences.",
              "In Extract 3 b, Let me use my heart to see shows feelings matter, proving she is thoughtful and accepts differences."
            ),
            beat(
              "Q4 (Why is this poem a prayer?) & Q5 (Why 'want to do more'?): It is a prayer because she makes heartfelt wishes using 'May' and 'Let me'. She wants to do more than share hopes because she deeply values her friends.",
              "It is a prayer because it uses sincere wish words like May and Let me, and she wants to do more out of deep care."
            ),
            beat(
              "Q6 (Does the speaker know her friends' wishes?) & Q7 (Personal prayer): Yes—she listens closely, shares their hopes and plans, and tries all she can to fulfil them. For Q7, write 2–3 sincere 'May my friend...' wishes.",
              "Yes, she knows her friends' wishes because she shares their hopes and plans and works to fulfil them."
            )
          ],
          cues: [
            { b: 0, text: "3(a): caring · by trying hard · happy" },
            { b: 1, text: "3(b): heart to see · thoughtful · accept" },
            { b: 2, text: "Q4–Q5: Prayer form & active care" },
            { b: 3, text: "Q6–Q7: Knowing wishes & personal prayer" }
          ]
        },
        {
          id: "eng5-l2-s3",
          section: "2.3",
          sectionTitle: "NCERT 'Let Us Learn': Vocabulary & Qualities of a Friend",
          pill: "3. Vocabulary",
          kind: "chalkboard",
          visual: {
            type: "concept-map",
            title: "NCERT Vocabulary & Friend Qualities (pp. 55–56)",
            center: "Friend Qualities",
            items: [
              "Blessed = Grateful, Thankful",
              "loyal & honest (never lies)",
              "helpful & kind (shares, forgives)",
              "caring (supports; caring for each other)"
            ]
          },
          textbookBox: {
            ref: "Poorvi · Let us learn Q1–Q3, pp. 55–56",
            text: "Word list: loyal, helpful, kind, caring, honest. Fill-in-the-blanks: (a) kind/loyal, (b) helpful, (c) caring, (d) honest, (e) caring."
          },
          beats: [
            beat(
              "Let us learn Q1: From 'excited, grateful, understood, thankful, relaxed', the two words closest in meaning to feeling 'blessed' are 'grateful' and 'thankful'.",
              "In Let us learn Question 1, the synonyms for blessed are grateful and thankful."
            ),
            beat(
              "Let us learn Q2 spelling puzzle: Complete the five friend-quality words as loyal, h-e-l-p-f-u-l, k-i-n-d, c-a-r-i-n-g, and h-o-n-e-s-t.",
              "Complete the five friend-quality words as loyal, helpful, kind, caring, and honest."
            ),
            beat(
              "Q2 fill-in-the-blanks: (a) always 'kind' (or 'loyal') even when I make a mistake; (b) shares things, so very 'helpful'; (c) always supports me, so 'caring'; (d) never lies, so 'honest'; (e) believe in 'caring' for each other.",
              "Use kind or loyal for mistakes, helpful for sharing, caring for supporting, and honest for never lying."
            ),
            beat(
              "Q3 practice: Name any three friends and write one clear reason sentence for each using these qualities—for example, 'I like Riya because she is honest and helpful.'",
              "In Question 3, write three simple sentences naming a friend and a quality you admire."
            )
          ],
          cues: [
            { b: 0, text: "blessed = grateful, thankful" },
            { b: 1, text: "loyal, helpful, kind, caring, honest" },
            { b: 2, text: "Context clues in blanks (a)–(e)" },
            { b: 3, text: "Writing 3 sentences on friends" }
          ]
        },
        {
          id: "eng5-l2-s4",
          section: "2.4",
          sectionTitle: "NCERT 'Let Us Listen' & 'Let Us Speak'",
          pill: "4. Listen & Speak",
          kind: "chalkboard",
          visual: {
            type: "flow-diagram",
            title: "Listening & Speaking Tasks (pp. 56–57, 72)",
            items: [
              "Listen Q1: Ajay & Dhiraj buy a 'comic book'",
              "Listen Q2: Circle pics 1, 3, 4, 6 (detail traps!)",
              "Speak: Role-play park walk & sharing tiffins"
            ]
          },
          textbookBox: {
            ref: "Poorvi · Let us listen & Let us speak, pp. 56–57, 72",
            text: "Transcript (p. 72): Ajay and Dhiraj play on swings/slides, walk in the park, cycle on Saturdays, eat ice cream, and purchase a comic book to read on a park bench."
          },
          beats: [
            beat(
              "Let us listen Q1 (transcript p. 72): 'What do the two friends purchase and use on the park bench?' Listen for the exact clue—they purchase a 'comic book' and read it together.",
              "In the listening task, the two friends purchase a comic book to read on the park bench."
            ),
            beat(
              "Let us listen Q2 picture trap: Circle Pictures 1 (bench reading), 3 (ice cream), 4 (park walk), and 6 (both cycling). Reject Picture 2 (only one cycles) and Picture 5 (reading on a mat, not a bench).",
              "Watch out for detail traps in the pictures: both boys cycle together, and they sit on a bench, not a mat."
            ),
            beat(
              "Let us speak Situation 1 (A walk in the park): Follow the four cues in order—greet your friend, invite them to the park, ask what they want to do there, and agree on a meeting time.",
              "For the park dialogue, greet your friend, invite them, ask about activities, and set a time."
            ),
            beat(
              "Let us speak Situation 2 (Sharing tiffins at school): Greet each other, describe your tiffin items, offer to share, and politely praise what your friend brought—polite phrasing makes dialogues natural.",
              "For the tiffin dialogue, greet each other, name your food, offer to share, and compliment your friend's lunch."
            )
          ],
          cues: [
            { b: 0, text: "Listen Q1: comic book" },
            { b: 1, text: "Listen Q2: pics 1, 3, 4, 6 (watch traps)" },
            { b: 2, text: "Role-play 1: Park walk cues" },
            { b: 3, text: "Role-play 2: Tiffin sharing cues" }
          ]
        },
        {
          id: "eng5-l2-s5",
          section: "2.5",
          sectionTitle: "NCERT 'Let Us Write' & 'Let Us Explore': Story, Quotes & Acrostic",
          pill: "5. Write & Explore",
          kind: "chalkboard",
          visual: {
            type: "chalk-diagram",
            width: 720,
            height: 210,
            shapes: [
              { shape: "rect", x: 25, y: 30, w: 155, h: 115, color: "cyan", beat: 0 },
              { shape: "label", x: 102, y: 70, text: "1. WHEN?", color: "yellow", beat: 0 },
              { shape: "label", x: 102, y: 98, text: "Day / Grade /", color: "white", beat: 0 },
              { shape: "label", x: 102, y: 120, text: "Time you met", color: "white", beat: 0 },
              { shape: "rect", x: 200, y: 30, w: 155, h: 115, color: "green", beat: 1 },
              { shape: "label", x: 277, y: 70, text: "2. WHERE?", color: "yellow", beat: 1 },
              { shape: "label", x: 277, y: 98, text: "Classroom, bus,", color: "white", beat: 1 },
              { shape: "label", x: 277, y: 120, text: "or playground", color: "white", beat: 1 },
              { shape: "rect", x: 375, y: 30, w: 155, h: 115, color: "pink", beat: 2 },
              { shape: "label", x: 452, y: 70, text: "3. HOW?", color: "yellow", beat: 2 },
              { shape: "label", x: 452, y: 98, text: "Shared notes,", color: "white", beat: 2 },
              { shape: "label", x: 452, y: 120, text: "tiffin, or play", color: "white", beat: 2 },
              { shape: "rect", x: 550, y: 30, w: 145, h: 115, color: "yellow", beat: 3 },
              { shape: "label", x: 622, y: 70, text: "80-Word Draft", color: "yellow", beat: 3 },
              { shape: "label", x: 622, y: 98, text: "+ Catchy Title", color: "white", beat: 3 },
              { shape: "label", x: 622, y: 120, text: "+ F-R-I-E-N-D-S", color: "white", beat: 3 },
              { shape: "label", x: 360, y: 184, text: "Let us write & explore (Poorvi p. 58): Paragraph + Quotes + Acrostic", color: "cyan", beat: 3 }
            ]
          },
          textbookBox: {
            ref: "Poorvi · Let us write & Let us explore, p. 58",
            text: "Write an ~80-word titled paragraph on how your friendship started (When? Where? How?), explain two famous friendship quotes, and build a F-R-I-E-N-D-S acrostic."
          },
          beats: [
            beat(
              "Let us write (p. 58): Plan before writing! Jot down three quick notes—When? (e.g., first day of Class 6), Where? (school bus or classroom), and How? (shared a pen, notebook, or tiffin).",
              "Before writing your paragraph, list quick answers to When, Where, and How your friendship began."
            ),
            beat(
              "Turn those notes into a crisp ~80-word paragraph in past tense ('met', 'sat', 'shared') and add a warm, fitting title such as 'How Our Friendship Began' or 'A Benchmate for Life'.",
              "Turn your notes into an eighty-word past-tense paragraph and give it a clear title."
            ),
            beat(
              "Let us explore Q1 (Quotes): 'A friend in need is a friend indeed' means a true friend helps during trouble. 'My best friend is the one who brings out the best in me' means true friends inspire us to grow.",
              "The two quotes teach that true friends help during trouble and inspire us to become our best selves."
            ),
            beat(
              "Let us explore Q2 (Acrostic Poem for F-R-I-E-N-D-S): Match each letter to a friend quality—Fun, Reliable, Inspiring, Encouraging, Noble, Dependable, Supportive (or Sweet).",
              "For the F R I E N D S acrostic, pick one positive quality word starting with each letter."
            )
          ],
          cues: [
            { b: 0, text: "Pre-write notes: When / Where / How" },
            { b: 1, text: "~80-word past-tense paragraph + title" },
            { b: 2, text: "Two friendship quotes explained" },
            { b: 3, text: "F-R-I-E-N-D-S acrostic poem" }
          ]
        },
        {
          id: "eng5-l2-s6",
          section: "2.6",
          sectionTitle: "CBSE Exam Writing Tips & Common Traps",
          pill: "6. Exam Mastery",
          kind: "chalkboard",
          visual: {
            type: "compare-table",
            title: "Avoid These Common CBSE Exam Traps",
            headers: ["Common Exam Trap", "High-Scoring CBSE Strategy"],
            rows: [
              ["Calling poem a speech/story", "State it is a sincere prayer"],
              ["'From afar' = far away place", "Means judging without knowing"],
              ["Mixing up rhyme pairs", "Group into 3 AABB stanzas"]
            ]
          },
          textbookBox: {
            ref: "CBSE Class 6 Poorvi Exam Checklist",
            text: "Quote short phrases ('blessed', 'heart to see', 'from afar'), spell 'judgements' and 'realise' carefully (NCERT uses British spelling), and match word-limit prompts."
          },
          beats: [
            beat(
              "Trap 1 — Misreading 'from afar': Students often write that 'from afar' means living in another city. In this poem, it means forming hasty opinions about friends from a distance without truly understanding their feelings.",
              "Trap one: from afar does not just mean physical distance—it means judging someone hastily without truly knowing them."
            ),
            beat(
              "Trap 2 — Missing prayer evidence: When asked why the poem is a prayer, cite the exact prayer openers 'May my friendships...' and 'Let me...' plus the selfless wish for friends' happiness.",
              "Trap two: when asked why the poem is a prayer, point directly to the words May and Let me."
            ),
            beat(
              "Trap 3 — Word-limit & spelling slips: In 'one word only' questions, write just 'Blessed' or 'Heart'. Notice Poorvi uses British spellings like 'realise' and 'judgements'—keep spellings consistent in quotes.",
              "Trap three: obey one-word limits strictly, and watch British spellings like realise and judgements in textbook quotes."
            ),
            beat(
              "Final revision checklist: Know the poet (Jill Wolf), the 3 stanza themes (gratitude, action, acceptance), AABB rhyme pairs, and the 5 friend qualities (loyal, helpful, kind, caring, honest).",
              "For full marks, revise Jill Wolf's three stanza themes, the A A B B rhymes, and the five friend qualities."
            )
          ],
          cues: [
            { b: 0, text: "'from afar' = hasty judgement" },
            { b: 1, text: "Cite 'May' & 'Let me' for prayer" },
            { b: 2, text: "Word limits + British spelling" },
            { b: 3, text: "Complete Ch. 5 revision checklist" }
          ]
        }
      ]
    }
  }
};