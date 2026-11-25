// content/upper-math/U02/slides.js
// Upper Secondary Maths · Unit 2 · Formulas. The class version of the Unit 2 notes
// (/unit/#/UPPER_MATH/U02/lesson), taught from the projector in about 10 minutes.
// Staff only, like the Upper Secondary English decks: the class follows on the notes.
// Bowen, 25 November 2026: "adapt my unit 2 notes to a classroom slide deck ASAP".
//
// ENGLISH ONLY: the course sets bilingual: false, so no …Vn / …Fr twins.
//
// THE ARC: big idea (the letter you want is your x) → formula and subject →
// substitute → Unit 1's moves on letters → one move → your turn → two moves → vote →
// make y the subject → a letter on the bottom → a bracket → rearrange then use →
// watch out → the method. The notes' worked slides become a reveal: do the moves with
// the class, then open the working.
//
// COPY-DOWN: 8 written items, the same 8 as the notes, numbered on their badges.

const ORANGE = '#c2410c'
const TEAL = '#0087a8'
const GREEN = '#4a8b23'
const BLUE = '#1a5fa8'
const PURPLE = '#7c3aed'
const RED = '#e11d48'
const NAVY = '#1a5fa8'

const write = (n, text) => ({ tone: 'write', badge: `Write This Down · ${n} of 8`, text })
const wrong = (text) => ({ tone: 'homework', badge: false, text: `✗ ${text}` })
const right = (text) => ({ tone: 'plant', badge: false, text: `✓ ${text}` })
const tip = (text) => ({ tone: 'theory', badge: false, text })

export const slides = [
  // 1. Title and the big idea
  {
    layout: 'hero',
    color: ORANGE,
    icon: 'Sigma',
    brand: 'Upper Secondary Maths',
    eyebrow: 'Unit 2',
    title: 'Formulas',
    card: {
      icon: 'Lightbulb',
      badge: 'The big idea',
      text: 'The letter you want is your **x**. Treat every other letter like a **number**.',
    },
  },

  // 2. What a formula is (notes 2)
  {
    layout: 'split',
    icon: 'Equal',
    accent: TEAL,
    title: 'What a Formula Is',
    content: '$A = lw$\nArea = length × width.',
    notes: [
      write(1, '**Formula:** a rule written with letters. The **subject** is the letter on its own.\n$A = lw$: the subject is $A$'),
    ],
    reveal: {
      label: 'Answer',
      prompt: 'In $P = 2l + 2w$, which letter is the subject?',
      answer: '$P$. It is on its own, on one side of the $=$.',
    },
  },

  // 3. Substitute (notes 3)
  {
    layout: 'split',
    icon: 'Calculator',
    accent: TEAL,
    title: 'Put the Numbers In',
    content: '$P = 2l + 2w$, with $l = 8$ and $w = 5$',
    notes: [
      tip('$P = 2 \\times 8 + 2 \\times 5$\n$P = 16 + 10 = 26$'),
      write(2, '**Substitute:** put each number in place of its letter. Then work it out.'),
    ],
    reveal: {
      label: 'Answer',
      prompt: '$y = mx + b$, with $m = 4$, $x = 5$, $b = 2$. Find $y$.',
      answer: '$y = 4 \\times 5 + 2 = 22$',
    },
  },

  // 4. Same moves, new letters (notes 4)
  {
    layout: 'split',
    icon: 'ArrowLeftRight',
    accent: TEAL,
    title: 'Same Moves, New Letters',
    content: 'Make $x$ the subject. Unit 1 and a formula: the **same** moves.',
    notes: [
      tip('**Unit 1**\n$3x + 7 = 22$\n$- 7$ both sides: $3x = 15$\n$\\div 3$ both sides: $x = 5$'),
      tip('**A formula**\n$ax + b = c$\n$- b$ both sides: $ax = c - b$\n$\\div a$ both sides: $x = \\dfrac{c - b}{a}$'),
    ],
  },

  // 5. One move (notes 5)
  {
    layout: 'split',
    icon: 'Repeat',
    accent: BLUE,
    title: 'One Move',
    content: 'Distance = speed × time.\n$d = st$. Make $t$ the subject.',
    notes: [
      write(3, '**Change the subject:** get the letter you want on its own. Do the **same** to **both sides**.'),
    ],
    reveal: {
      label: 'Working',
      answer: 'Turn it round: $st = d$\n$\\div s$ both sides: $t = \\dfrac{d}{s}$\nCheck: $d = 120$, $s = 40$ give $t = 3$ ✓',
    },
  },

  // 6. Your turn: one move (notes 6)
  {
    layout: 'callout',
    accent: GREEN,
    icon: 'PenLine',
    eyebrow: 'Your turn · notebooks',
    title: 'Try One Move',
    content: '**a** · Make $l$ the subject of $A = lw$.\n\n**b** · Make $x$ the subject of $y = x - k$.',
    reveal: {
      label: 'Answers',
      answer: '**a** $\\div w$: $l = \\dfrac{A}{w}$\n**b** $+ k$: $x = y + k$',
    },
  },

  // 7. Two moves (notes 7)
  {
    layout: 'split',
    icon: 'Layers',
    accent: ORANGE,
    title: 'Two Moves',
    content: 'Perimeter of a rectangle.\n$P = 2l + 2w$. Make $l$ the subject.',
    notes: [
      write(4, '**Two moves:** undo $+$ or $-$ **first**. Then undo $\\times$ or $\\div$.'),
    ],
    reveal: {
      label: 'Working',
      answer: 'Turn it round: $2l + 2w = P$\n$- 2w$ both sides: $2l = P - 2w$\n$\\div 2$ both sides: $l = \\dfrac{P - 2w}{2}$\nCheck: $P = 26$, $w = 5$ give $l = 8$ ✓',
    },
  },

  // 8. Vote: the first move (notes 8)
  {
    layout: 'callout',
    accent: NAVY,
    icon: 'Hand',
    eyebrow: 'Left hand A · right hand B',
    title: 'What Is the First Move?',
    content: '$v = u + at$. Make $t$ the subject.\n\n**A** · Divide both sides by $a$.\n\n**B** · Take $u$ from both sides.',
    reveal: {
      label: 'Answer',
      answer: '**B.** Undo the $+ u$ first: $at = v - u$. Then $\\div a$: $t = \\dfrac{v - u}{a}$',
    },
  },

  // 9. Make y the subject (notes 10)
  {
    layout: 'split',
    icon: 'Target',
    accent: PURPLE,
    title: 'Make y the Subject',
    content: '$2x + 3y = 12$\nThe $y$ term goes first. Then two moves, as before.',
    reveal: {
      label: 'Working',
      answer: '$- 2x$ both sides: $3y = 12 - 2x$\n$\\div 3$ both sides: $y = \\dfrac{12 - 2x}{3}$',
    },
  },

  // 10. A letter on the bottom (notes 11)
  {
    layout: 'split',
    icon: 'Divide',
    accent: BLUE,
    title: 'A Letter on the Bottom',
    content: 'Speed = distance ÷ time.\n$s = \\dfrac{d}{t}$. Make $t$ the subject.',
    notes: [
      write(5, '**A letter on the bottom:** multiply both sides by it **first**.\n$s = \\dfrac{d}{t}$, so $st = d$'),
    ],
    reveal: {
      label: 'Working',
      answer: '$\\times t$ both sides: $st = d$\n$\\div s$ both sides: $t = \\dfrac{d}{s}$\nCheck: $d = 60$, $s = 12$ give $t = 5$ ✓',
    },
  },

  // 11. A bracket (notes 12-13)
  {
    layout: 'split',
    icon: 'Parentheses',
    accent: RED,
    title: 'A Fraction and a Bracket',
    content: '°F to °C: $C = \\dfrac{5}{9}(F - 32)$\nMake $F$ the subject. What do you undo first?',
    notes: [
      write(6, '**A bracket:** undo what is **outside** the bracket first.\n× 9, then ÷ 5, then + 32'),
    ],
    reveal: {
      label: 'Working',
      answer: '$\\times 9$: $9C = 5(F - 32)$\n$\\div 5$: $\\dfrac{9C}{5} = F - 32$\n$+ 32$: $F = \\dfrac{9C}{5} + 32$',
    },
  },

  // 12. Rearrange, then use it (notes 14)
  {
    layout: 'split',
    icon: 'Ruler',
    accent: GREEN,
    title: 'Rearrange, Then Use It',
    content: 'A rectangle: $P = 30$, $w = 4$. Find $l$.',
    notes: [
      write(7, '**Use a formula:**\n**1.** Make the letter you want the subject.\n**2.** Put the numbers in.'),
    ],
    reveal: {
      label: 'Working',
      answer: '$l = \\dfrac{P - 2w}{2} = \\dfrac{30 - 8}{2} = 11$',
    },
  },

  // 13. Watch out (notes 16)
  {
    layout: 'split',
    icon: 'AlertTriangle',
    accent: RED,
    title: 'Watch Out',
    content: 'Two common mistakes.',
    notes: [
      wrong('$P = 2l + 2w$ → $l = \\dfrac{P}{2} - 2w$ · divided one term'),
      right('$P = 2l + 2w$ → $l = \\dfrac{P - 2w}{2}$ · divide the whole side'),
      wrong('$y = x - k$ → $x = y - k$ · wrong way'),
      right('$y = x - k$ → $x = y + k$ · add $k$'),
    ],
  },

  // 14. The method (notes 17)
  {
    layout: 'split',
    icon: 'ListChecks',
    accent: ORANGE,
    title: 'Every Formula, in Order',
    content: 'Use these steps to change the subject of any formula.',
    notes: [
      write(8, '**Changing the subject**\n**1.** Turn it round: the letter you want on the left.\n**2.** A letter on the bottom? Multiply it up.\n**3.** Undo $+$ or $-$.\n**4.** Undo $\\times$ or $\\div$.\n**5.** A square? Square root both sides.\n**6.** Check with numbers.'),
    ],
  },
]
