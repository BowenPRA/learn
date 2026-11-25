// content/upper-english/U02b/slides.js
// Upper Secondary English · Unit 2 · Part 2 · Tense. The class version of the second half
// of the Unit 2 notes (/unit/#/UPPER_ENG/U02/lesson, notes slides 11-19), taught from the
// projector in about 30 minutes. Staff only, like Part 1 (U02): the class follows along
// on the notes. Bowen, 25 November 2026: more on tense, as a second 30-minute deck;
// present continuous and the future added, present perfect left to Unit 4.
//
// ENGLISH ONLY: the course sets bilingual: false, so there is no language switch and
// no …Vn / …Fr twins.
//
// THE ARC: starter ("Yesterday my sister buy a new phone. Right now she play a game on
// it." Two mistakes) → the time word picks the tense → present continuous, and every day
// or right now → past simple, spelling the -ed, didn't → the future → one verb, four
// times → back to the starter → checklist → exit question.
//
// COPY-DOWN: 3 written items, notes 7-9 of the 9 in the notes, numbered on their badges:
// slides 3, 6 and 10.
//
// EXAMPLES: a wrong sentence is a red note with a ✗; a right one is a green note with a
// ✓. Bold marks the mistake or the fix. There is no italic in the decks (TRAPS.md).

const BLUE = '#2563eb'
const CYAN = '#0891b2'
const ROSE = '#e11d48'
const INDIGO = '#4f46e5'

const wrong = (text) => ({ tone: 'homework', badge: false, text: `✗ ${text}` })
const right = (text) => ({ tone: 'plant', badge: false, text: `✓ ${text}` })
const write = (n, text) => ({ tone: 'write', badge: `Write This Down · ${n} of 3`, text })
const tip = (text) => ({ tone: 'theory', badge: false, text })

export const slides = [
  // 1. Starter
  {
    layout: 'hero',
    color: BLUE,
    icon: 'Zap',
    brand: 'Upper Secondary English',
    eyebrow: 'Unit 2 · Part 2',
    title: 'Tense',
    card: {
      icon: 'Pencil',
      badge: 'Starter',
      text: '**Yesterday my sister buy a new phone. Right now she play a game on it.** There are two mistakes. Write both sentences correctly.',
    },
  },

  // 2. The time word picks the tense
  {
    layout: 'steps',
    icon: 'Compass',
    accent: BLUE,
    title: 'Time Words Pick the Tense',
    content: 'Find the time word first. It tells you the tense.',
    steps: [
      { text: '**Every day** · usually, always, never → She **plays** tennis.' },
      { text: '**Right now** · now, at the moment, Look! → She **is playing** tennis.' },
      { text: '**Finished** · yesterday, last week, ago → She **played** tennis.' },
      { text: '**Later** · tomorrow, next week, soon → She **will play** tennis.' },
    ],
  },

  // 3. Present continuous
  {
    layout: 'split',
    icon: 'Timer',
    accent: CYAN,
    eyebrow: 'Right now',
    title: 'Present Continuous',
    content: 'For what is happening **right now**.',
    notes: [
      wrong('She cooking now. I am **wait** for the bus.'),
      right('She **is cooking** now. I **am waiting** for the bus.'),
      write(1, '**am / is / are** + verb-ing: happening right now.\nI am waiting · she is cooking · they are playing'),
      tip('**know, like, want, need** are never -ing: I **know** the answer.'),
    ],
  },

  // 4. Vote
  {
    layout: 'callout',
    accent: CYAN,
    icon: 'Hand',
    eyebrow: 'Left hand A · right hand B',
    title: '“Listen! The baby ______.”',
    content: '**A** · cries\n\n**B** · is crying',
    reveal: {
      label: 'Answer',
      answer: '**B.** Listen! means right now: am / is / are + -ing.',
    },
  },

  // 5. Whiteboards
  {
    layout: 'callout',
    accent: CYAN,
    icon: 'PenLine',
    eyebrow: 'Whiteboards',
    title: 'Every Saturday or Right Now?',
    content: '**My father · wash the car**\nWrite it with **every Saturday**. Then write it with **right now**.',
    reveal: {
      label: 'Answers',
      answer: 'My father **washes** the car every Saturday.\nMy father **is washing** the car right now.',
    },
  },

  // 6. Past simple
  {
    layout: 'split',
    icon: 'Hourglass',
    accent: ROSE,
    eyebrow: 'Finished: the past',
    title: 'Past Simple',
    content: '**yesterday · last week · ago** → past.',
    notes: [
      wrong('Yesterday I **go** to the market. They **was** late.'),
      right('Yesterday I **went** to the market. They **were** late.'),
      write(2, 'Regular: + **-ed** (walk → walked).\nIrregular: was / were · had · went · did · made · got · saw · came · took · said · gave · knew · bought · told · left'),
      tip('In the past only **be** changes with the subject: I was, they were.'),
    ],
  },

  // 7. Spelling the -ed (plain lines and an answer box, like Part 1's Spelling the -s)
  {
    layout: 'split',
    icon: 'PenTool',
    accent: ROSE,
    title: 'Spelling the -ed',
    content: '**+ ed** (most verbs): work → worked · play → played\n**+ d** (after e): like → liked · close → closed\n**y → ied** (after a consonant): study → studied\n**double the last letter** (short, vowel + consonant): stop → stopped',
    reveal: {
      label: 'Answer',
      prompt: '“The temperature ______ last night.” droped, dropped or dropt?',
      answer: '**dropped.** Drop is short and ends in o + p, so the p doubles.',
    },
  },

  // 8. Vote
  {
    layout: 'callout',
    accent: ROSE,
    icon: 'Hand',
    eyebrow: 'Left hand A · right hand B',
    title: '“Last summer my cousins ______ to the mountains.”',
    content: '**A** · go\n\n**B** · went',
    reveal: {
      label: 'Answer',
      answer: '**B.** Last summer is finished, so the past. Go → went.',
    },
  },

  // 9. Didn't + base verb
  {
    layout: 'split',
    icon: 'CircleSlash',
    accent: ROSE,
    title: 'Didn’t + Base Verb',
    content: '**didn’t** already says past.',
    notes: [
      wrong('I didn’t **went** to the party.'),
      right('I didn’t **go** to the party. **Did** you **see** the news?'),
    ],
    reveal: {
      label: 'Answer',
      prompt: '“We didn’t ______ the alarm.” hear or heard?',
      answer: '**hear.** After didn’t, the base verb.',
    },
  },

  // 10. The future
  {
    layout: 'split',
    icon: 'MoveRight',
    accent: INDIGO,
    eyebrow: 'Later',
    title: 'The Future',
    content: '**tomorrow · next week · soon** → will or going to.',
    notes: [
      wrong('She will **goes** to the bank. I will **to** call you.'),
      right('She **will go** to the bank. I **am going to** call you.'),
      write(3, '**will** + base verb: I will go, she will go.\n**am / is / are going to** + base verb: we are going to visit.'),
      tip('**going to** is often for a plan you have already made.'),
    ],
  },

  // 11. Vote
  {
    layout: 'callout',
    accent: INDIGO,
    icon: 'Hand',
    eyebrow: 'Left hand A · right hand B',
    title: 'Which One Is Correct?',
    content: '**A** · Tomorrow my uncle will fixes the roof.\n\n**B** · Tomorrow my uncle will fix the roof.',
    reveal: {
      label: 'Answer',
      answer: '**B.** After will, the base verb. No -s.',
    },
  },

  // 12. One verb, four times
  {
    layout: 'callout',
    accent: BLUE,
    icon: 'PenLine',
    eyebrow: 'Whiteboards',
    title: 'One Verb, Four Times',
    content: '**My brother · cook dinner**\nWrite four sentences: **every Sunday** · **right now** · **last Sunday** · **next Sunday**.',
    reveal: {
      label: 'Answers',
      answer: 'Every Sunday my brother **cooks** dinner.\nRight now my brother **is cooking** dinner.\nLast Sunday my brother **cooked** dinner.\nNext Sunday my brother **will cook** dinner.',
    },
  },

  // 13. Back to the starter
  {
    layout: 'callout',
    accent: BLUE,
    icon: 'PenLine',
    eyebrow: 'Back to the starter · whiteboards',
    title: 'Fix Both Sentences',
    content: '**Yesterday my sister buy a new phone. Right now she play a game on it.**',
    reveal: {
      label: 'Answer',
      answer: 'Yesterday my sister **bought** a new phone. Right now she **is playing** a game on it.',
    },
  },

  // 14. Checklist
  {
    layout: 'stack',
    variant: 'checklist',
    columns: 1,
    icon: 'ListChecks',
    accent: BLUE,
    title: 'Check Every Verb',
    content: 'Your notebook should now have all **9** Unit 2 notes.',
    items: [
      { text: 'Find the **time word** first.' },
      { text: 'Every day: **works** · right now: **is working**.' },
      { text: 'Finished: **worked**, went. Only be changes: **was / were**.' },
      { text: 'Later: **will work**. After **didn’t** and **will**, the base verb.' },
    ],
  },

  // 15. Exit question
  {
    layout: 'callout',
    accent: BLUE,
    icon: 'HelpCircle',
    eyebrow: 'Exit question',
    title: 'Fix the Two Verbs',
    content: '**Last night my sister watch a film. Tomorrow she will goes to the cinema.**',
    reveal: {
      label: 'Answer',
      answer: 'Last night my sister **watched** a film. Tomorrow she **will go** to the cinema.',
    },
  },
]
