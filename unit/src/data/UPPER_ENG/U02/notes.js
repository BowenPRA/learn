// unit/src/data/UPPER_ENG/U02/notes.js
// Upper Secondary English Unit 2 — The Verb in Every Sentence (Bowen, 21 November 2026,
// from docs/UPPER-ENGLISH-PLAN.md, Stage 1 item 2). The whole deck is one idea: every
// sentence needs a verb, and when nothing happens the verb is "be". Then the -s of
// he / she / it, does and doesn't, the past simple, and "there is / there are" (not "have").
//
// Widened 25 November 2026 (Bowen: "goes more into subject verb agreement and tense";
// he chose present continuous and the future, with present perfect left to Unit 4):
// - Agreement: find the real subject (cover the words after it), A and B = they,
//   everyone / each / nobody = he / she / it, and only "be" changing in the past.
// - Tense: the time word picks the tense (every day, right now, finished, later),
//   present continuous, spelling the -ed, will / going to, and one mixed question.
// The deck runs in two halves to match the two class decks: slides 1-10 are be and
// agreement (classroom U02), 11-19 are tense (classroom U02b).
//
// Built the way Unit 1 was reworked on 20 November 2026:
// - A line starting ✗ or ✓ is an example sentence and gets a red or green strip;
//   **bold** in it marks the mistake (✗) or the fix (✓); " | tag" adds a label.
//   Never wrap a strip in *italics*: the formatter cannot nest bold inside them.
// - One orange "Write this down" box per slide at most, numbered across the deck
//   by `numbered()` below. "Watch out" (homework tone) is only for a real trap;
//   lists and tips use the quiet blue `tip` tone.
// - Nothing scrolls at 1366×768: a slide that does is two slides.
// - The checks never reuse a sentence the quiz or the practice uses.

const slides = [
  {
    layout: "hero",
    color: "#2563eb",
    icon: "Zap",
    eyebrow: "Unit 2",
    title: "The Verb in Every Sentence",
    compact: true,
    objective: "Use \"be\" where English needs it, make the verb agree with its subject, and let the time word pick the tense.",
    // chips: filled in by numbered() — how many notes to write and questions to answer.
    card: {
      icon: "Zap",
      badge: "The big idea",
      text: "Every sentence needs a **verb**. It must agree with its **subject** (she works, they work) and fit the **time** (works, is working, worked, will work).",
    },
  },
  {
    layout: "statement",
    accent: "#0087a8",
    title: "Find the Verb",
    text: "No verb, no sentence.",
    content: "✗ She very tired. | no verb\n✓ She **is** very tired.",
    notes: [
      { tone: "tip", badge: false, text: "**From Unit 1:** a sentence needs a subject, a verb and a complete idea. Find the verb first." },
    ],
    check: {
      id: "chk_find_verb",
      q: "\"The pharmacy opens at eight.\" Which word is the verb?",
      options: [
        { val: "A", text: "pharmacy" },
        { val: "B", text: "opens" },
        { val: "C", text: "eight" },
      ],
      correct: "B",
      expEn: "\"Opens\" is what the pharmacy does, so it is the verb. \"Pharmacy\" is the subject, and \"eight\" is a time.",
    },
  },
  {
    layout: "split",
    icon: "Equal",
    accent: "#0087a8",
    title: "The Verb Be",
    content: "✓ I **am** hungry.\n✓ The shop **is** closed.\n✓ My parents **are** at work.\n✓ The film **was** long.\n✓ The roads **were** busy.",
    notes: [
      { tone: "write", text: "**be** now: I **am** · he / she / it **is** · you / we / they **are**\n**be** then: I / he / she / it **was** · you / we / they **were**" },
    ],
  },
  {
    layout: "split",
    icon: "Ban",
    accent: "#c25e12",
    title: "Where Be Goes Missing",
    content: "✗ My brother hungry. | no verb\n\n**be** goes before a describing word, a place or a noun.\n✓ My brother **is** hungry. | describing word\n✓ The keys **are** in the car. | place\n✓ She **is** a nurse. | noun",
    notes: [
      { tone: "tip", badge: false, text: "**From Unit 1:** an -ing word needs be too. They **are** waiting." },
    ],
    check: {
      id: "chk_missing_be",
      q: "Which sentence is correct?",
      options: [
        { val: "A", text: "Our teacher from Canada." },
        { val: "B", text: "Our teacher is from Canada." },
        { val: "C", text: "Our teacher be from Canada." },
      ],
      correct: "B",
      expEn: "\"From Canada\" says where the teacher is from. Nothing happens, so the sentence needs \"be\": our teacher (he or she) is. A has no verb, and \"be\" in C is not changed for the subject.",
    },
  },
  {
    layout: "split",
    icon: "Repeat",
    accent: "#1a5fa8",
    eyebrow: "Every day: habits and facts",
    title: "Present Simple",
    content: "For what happens **every day**, **always** or **never**, and for facts.\n✗ My father **work** in a bank. | he → -s\n✓ My father **works** in a bank.\n✓ My parents **work** in a bank. | they → no -s",
    notes: [
      { tone: "write", text: "**he / she / it** + verb**-s**: she works, it opens.\n**I / you / we / they**: no -s." },
      { tone: "tip", badge: false, text: "**my mother, the bus, everyone** = he / she / it." },
    ],
  },
  {
    layout: "steps",
    icon: "SpellCheck",
    accent: "#1a5fa8",
    title: "Spelling the -s",
    dense: true,
    steps: [
      { text: "**+ s**\nmost verbs\nwork → work**s** · play → play**s**" },
      { text: "**+ es**\nafter s, sh, ch, x, o\nwatch → watch**es** · go → go**es**" },
      { text: "**y → ies**\nafter a consonant\nstudy → stud**ies** · carry → carr**ies**" },
      { text: "**have → has**\nits own form\nShe **has** a bike." },
    ],
    check: {
      id: "chk_spell_s",
      q: "\"Every evening my uncle ______ the dishes.\" Which is correct?",
      options: [
        { val: "A", text: "wash" },
        { val: "B", text: "washs" },
        { val: "C", text: "washes" },
      ],
      correct: "C",
      expEn: "My uncle = he, so the verb takes -s. \"Wash\" ends in sh, so it takes -es: washes.",
    },
  },
  {
    layout: "split",
    icon: "Search",
    accent: "#1a5fa8",
    eyebrow: "Subject and verb agree",
    title: "Find the Real Subject",
    content: "The verb agrees with the **subject**, not the word next to it.\n✗ The keys to the car **is** on the table. | keys = they\n✓ The keys to the car **are** on the table.\n✓ The price of the shoes **is** too high. | price = it\n✓ One of my friends **lives** near the sea. | one = he / she",
    notes: [
      { tone: "write", text: "Cover the words after the subject. Then make the verb agree:\nThe keys (to the car) **are** · One (of my friends) **lives**" },
    ],
    check: {
      id: "chk_real_subject",
      q: "\"The list of names ______ on the door.\" Which is correct?",
      options: [
        { val: "A", text: "is" },
        { val: "B", text: "are" },
      ],
      correct: "A",
      expEn: "The subject is \"the list\" (it). \"Of names\" only says which list, so cover it: the list is.",
    },
  },
  {
    layout: "split",
    icon: "Users",
    accent: "#1a5fa8",
    eyebrow: "Subject and verb agree",
    title: "And, Everyone, Each",
    content: "✗ My brother and my sister **is** at home. | two people = they\n✓ My brother and my sister **are** at home.\n✗ Everyone **have** a ticket. | everyone = he / she\n✓ Everyone **has** a ticket.",
    notes: [
      { tone: "write", text: "**A and B** = they: are, have, work.\n**everyone · each · nobody** = he / she / it: is, has, works." },
      { tone: "tip", badge: false, text: "**people** = they: The people next door **are** kind." },
    ],
    check: {
      id: "chk_each",
      q: "Which sentence is correct?",
      options: [
        { val: "A", text: "Each of the rooms have a balcony." },
        { val: "B", text: "Each of the rooms has a balcony." },
      ],
      correct: "B",
      expEn: "The subject is \"each\" (it), not \"the rooms\". Cover \"of the rooms\": each has.",
    },
  },
  {
    layout: "compare",
    icon: "HelpCircle",
    accent: "#7c3aed",
    title: "Don't, Doesn't, Does",
    content: "With **not** or in a question, the -s moves to **does**. The verb goes back to its base form.",
    columns: [
      {
        heading: "he / she / it → does",
        accent: "#c8102e",
        icon: "Ban",
        content: "✗ He **don't** eat meat.\n✓ He **doesn't** eat meat.",
        notes: [{ tone: "write", text: "he / she / it: **does / doesn't** + base verb.\nI / you / we / they: **do / don't** + base verb." }],
      },
      {
        heading: "Only one -s",
        accent: "#4a8b23",
        icon: "CheckCircle2",
        content: "✗ She doesn't **likes** tea.\n✓ She doesn't **like** tea.\n✓ **Does** she **like** tea?",
      },
    ],
  },
  {
    layout: "split",
    icon: "MapPin",
    accent: "#4a8b23",
    title: "There Is, There Are",
    content: "To say something is in a place, start with **there**. Not **have**.\n✗ In my town **have** a market.\n✓ **There is** a market in my town.\n✓ **There are** two banks on my street.\n✓ **There was** a storm last night.",
    notes: [
      { tone: "write", text: "**there is** + one thing · **there are** + more than one.\nPast: **there was / there were**." },
    ],
    check: {
      id: "chk_there",
      q: "Which sentence is correct?",
      options: [
        { val: "A", text: "Have three hotels near the airport." },
        { val: "B", text: "There is three hotels near the airport." },
        { val: "C", text: "There are three hotels near the airport." },
      ],
      correct: "C",
      expEn: "Three hotels is more than one, so \"there are\". A uses \"have\", which cannot say that something is in a place, and B has \"is\" with more than one.",
    },
  },
  {
    layout: "steps",
    icon: "Clock",
    accent: "#2563eb",
    eyebrow: "Tense",
    title: "Time Words Pick the Tense",
    dense: true,
    content: "Find the time word first. It tells you the tense.",
    steps: [
      { text: "**Every day**\nusually · always · never · on Mondays\nShe **plays** tennis." },
      { text: "**Right now**\nnow · at the moment · Look! · Listen!\nShe **is playing** tennis." },
      { text: "**Finished**\nyesterday · last week · two days ago\nShe **played** tennis." },
      { text: "**Later**\ntomorrow · next week · soon\nShe **will play** tennis." },
    ],
    notes: [
      { tone: "tip", badge: false, text: "**know, like, want, need** are never -ing, even right now: I **know** the answer." },
    ],
  },
  {
    layout: "split",
    icon: "Activity",
    accent: "#0891b2",
    eyebrow: "Right now",
    title: "Present Continuous",
    content: "For what is happening **right now**.\n✗ She cooking now. | no be\n✗ I am **wait** for the bus. | no -ing\n✓ She **is cooking** now.\n✓ She **cooks** every evening. | every day → present simple",
    notes: [
      { tone: "write", text: "**am / is / are** + verb**-ing**: happening right now.\nI am waiting · she is cooking · they are playing" },
    ],
    check: {
      id: "chk_continuous",
      q: "\"Listen! The baby ______.\" Which is correct?",
      options: [
        { val: "A", text: "cries" },
        { val: "B", text: "is crying" },
        { val: "C", text: "cried" },
      ],
      correct: "B",
      expEn: "\"Listen!\" means right now, so am / is / are + -ing. The baby = it: is crying.",
    },
  },
  {
    layout: "split",
    icon: "Clock",
    accent: "#e11d48",
    eyebrow: "Finished: the past",
    title: "Past Simple",
    content: "**yesterday · last week · ago** → past.\n✗ Yesterday I **go** to the market. | past time, present verb\n✓ Yesterday I **went** to the market. | I went, she went: no -s\n✗ They **was** late. | only be changes: they were",
    notes: [
      { tone: "write", text: "Regular: + **-ed** (walk → walked). Irregular: was / were · had · went · did · made · got · saw · came · took · said · gave · knew · bought · told · left" },
    ],
    check: {
      id: "chk_past",
      q: "\"Last summer my cousins ______ to the mountains.\" Which is correct?",
      options: [
        { val: "A", text: "go" },
        { val: "B", text: "goes" },
        { val: "C", text: "went" },
      ],
      correct: "C",
      expEn: "\"Last summer\" is finished, so the verb is past. \"Go\" is irregular: its past is \"went\", the same for everyone.",
    },
  },
  {
    layout: "steps",
    icon: "SpellCheck",
    accent: "#e11d48",
    title: "Spelling the -ed",
    dense: true,
    steps: [
      { text: "**+ ed**\nmost verbs\nwork → work**ed** · play → play**ed**" },
      { text: "**+ d**\nafter e\nlike → like**d** · close → close**d**" },
      { text: "**y → ied**\nafter a consonant\nstudy → stud**ied** · carry → carr**ied**" },
      { text: "**double the last letter**\nshort verbs ending in one vowel + one consonant\nstop → sto**pped** · plan → pla**nned**" },
    ],
    check: {
      id: "chk_spell_ed",
      q: "\"The temperature ______ last night.\" Which is the past of \"drop\"?",
      options: [
        { val: "A", text: "droped" },
        { val: "B", text: "dropped" },
        { val: "C", text: "dropt" },
      ],
      correct: "B",
      expEn: "\"Drop\" is short and ends in one vowel and one consonant (o, p), so the p doubles: dropped.",
    },
  },
  {
    layout: "statement",
    icon: "Ban",
    accent: "#e11d48",
    title: "Didn't + Base Verb",
    text: "**didn't** already says past.",
    content: "✗ I didn't **went** to the party.\n✓ I didn't **go** to the party.\n✗ **Did** you **saw** the news?\n✓ **Did** you **see** the news?",
    check: {
      id: "chk_didnt",
      q: "Which sentence is correct?",
      options: [
        { val: "A", text: "We didn't hear the alarm." },
        { val: "B", text: "We didn't heard the alarm." },
      ],
      correct: "A",
      expEn: "After \"didn't\", use the base verb: hear. \"Didn't\" already shows the past, so \"heard\" says it twice.",
    },
  },
  {
    layout: "split",
    icon: "CalendarDays",
    accent: "#4f46e5",
    eyebrow: "Later",
    title: "The Future",
    content: "**tomorrow · next week · soon** → will or going to.\n✗ She will **goes** to the bank. | no -s after will\n✗ I will **to** call you. | no to after will\n✓ She **will go** to the bank. I **am going to** call you.",
    notes: [
      { tone: "write", text: "**will** + base verb: I will go, she will go.\n**am / is / are going to** + base verb, for a plan: we are going to visit." },
    ],
    check: {
      id: "chk_future",
      q: "Which sentence is correct?",
      options: [
        { val: "A", text: "Tomorrow my uncle will fixes the roof." },
        { val: "B", text: "Tomorrow my uncle will fix the roof." },
        { val: "C", text: "Tomorrow my uncle will to fix the roof." },
      ],
      correct: "B",
      expEn: "After \"will\", the base verb: fix. \"Will\" takes no -s and no \"to\", whoever the subject is.",
    },
  },
  {
    layout: "statement",
    icon: "Clock",
    accent: "#2563eb",
    title: "Which Tense?",
    text: "Find the time word first.",
    content: "✓ Every Sunday my brother **cooks** dinner. | every → present\n✓ Right now my brother **is cooking** dinner. | now → -ing\n✓ Last Sunday my brother **cooked** pasta. | last → past\n✓ Next Sunday my brother **will cook** fish. | next → will",
    check: {
      id: "chk_which_tense",
      q: "\"Two days ago my phone ______ working.\" Which is correct?",
      options: [
        { val: "A", text: "stops" },
        { val: "B", text: "is stopping" },
        { val: "C", text: "stopped" },
        { val: "D", text: "will stop" },
      ],
      correct: "C",
      expEn: "\"Ago\" means finished, so the past simple: stopped.",
    },
  },
  {
    layout: "stack",
    icon: "ListChecks",
    accent: "#2563eb",
    title: "Check Every Verb",
    variant: "checklist",
    columns: 1,
    items: [
      { text: "A **verb** in every sentence. Nothing happens? **am / is / are / was / were**." },
      { text: "Find the **subject**; cover the words after it. **he / she / it, everyone, each**: -s, or **does / doesn't**." },
      { text: "The **time word** picks the tense: works · **is working** · **worked** · **will work**. After **didn't** and **will**, the base verb." },
      { text: "Something **in a place**? **There is / there are**, not have." },
    ],
    notes: [
      { tone: "homework", text: "**And from Unit 1:** one complete idea at a time. A comma alone cannot join two sentences." },
    ],
  },
  {
    layout: "hero",
    color: "#14b8a6",
    icon: "CheckCircle2",
    title: "Lesson Complete!",
    subtitle: "You can use **be** where English needs it, make the verb **agree** with its subject, and pick the **tense** from the time word: every day, right now, finished or later.",
  },
];

// Number the "Write this down" boxes through the deck ("Write this down · 3 of 5")
// and put the counts on the title slide, so a student knows what the lesson asks
// of them and where they are in it. Counted here so they never drift.
function numbered(deck) {
  // `columns` is an array on a compare slide and a number on a stack slide.
  const writes = deck.flatMap((s) => [...(s.notes || []), ...(Array.isArray(s.columns) ? s.columns : []).flatMap((c) => c.notes || [])])
    .filter((n) => n.tone === "write");
  writes.forEach((n, i) => { n.badge = `Write this down · ${i + 1} of ${writes.length}`; });
  const questions = deck.filter((s) => s.check || s.activity).length;
  deck[0].chips = [
    { icon: "Pencil", text: `${writes.length} things to write down` },
    { icon: "HelpCircle", text: `${questions} questions to answer` },
  ];
  return deck;
}

export const notes = numbered(slides);
