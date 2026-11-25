// unit/src/data/UPPER_MATH/U02/notes.js
// Upper Secondary Maths Unit 2 — Formulas, the self-study lesson (Bowen, 22 November
// 2026, plan and mock-up approved first: "make unit 2 of the same high quality
// especially showing the balancing and rearranging").
//
// One idea runs through it: the letter you want is your x, and every other letter is
// treated like a number. So changing the subject is Unit 1 again: do the same to both
// sides, undo + or − first, then × or ÷. Every worked example is a `work` slide drawn
// by components/math/FormulaWorking.jsx: the wanted letter's term blue (Unit 1's x),
// everything else amber (Unit 1's numbers), each move under what it undoes on both
// sides, the words in the margin, turning the formula round as a line of its own, and
// a check with numbers at the end. The moves are worked out by utils/formula.js from
// the formula, never written here.
//
// How it reads (Unit 1's rules):
// - One orange "Write this down" box per slide at most, a notebook entry (head, text,
//   e.g.), numbered by `numbered()`.
// - A line starting ✗ or ✓ is a worked example and gets a red or green strip.
// - Typed questions are `fill` lines: `use` (a number) and `rearrange` (a new formula,
//   any correct form; utils/fracFill.js). Every answer is worked out, never typed here.
// - Nothing scrolls at 1366×768 with every step shown. English only. Worked examples
//   use Mr Bowen, never a student's name. d = st, not d = rt: a lone r in a typed answer
//   would be read as a remainder by the shared marker.

const ORANGE = '#c2410c';
const TEAL = '#0087a8';
const GREEN = '#4a8b23';
const BLUE = '#1a5fa8';
const PURPLE = '#7c3aed';
const RED = '#e11d48';

const slides = [
  // 1 ─ Title ──────────────────────────────────────────────────────────────
  {
    layout: 'hero',
    color: ORANGE,
    icon: 'Variable',
    eyebrow: 'Unit 2',
    title: 'Formulas',
    compact: true,
    objective: 'Put numbers into a formula, and change its subject: one move, two moves, a letter on the bottom, a bracket and a square. Then use it.',
    card: {
      icon: 'Variable',
      badge: 'The big idea',
      text: 'The letter you want is your **x**. Treat every other letter like a **number**.',
    },
  },

  // 2 ─ What a formula is ─────────────────────────────────────────────────
  {
    layout: 'statement',
    accent: TEAL,
    icon: 'Variable',
    title: 'What a Formula Is',
    text: '$A = lw$',
    sub: 'Area = length × width. $A$ is the **subject**: it is on its own.',
    notes: [
      { tone: 'write', head: 'Formula', text: 'A rule written with letters. The **subject** is the letter on its own.', eg: '$A = lw$: the subject is $A$' },
    ],
    check: {
      id: 'chk_subject',
      q: 'In $P = 2l + 2w$, which letter is the subject?',
      options: [
        { val: 'A', text: '$P$' },
        { val: 'B', text: '$l$' },
        { val: 'C', text: '$w$' },
      ],
      correct: 'A',
      expEn: '$P$ is on its own, on one side of the $=$. $l$ and $w$ are inside the other side.',
    },
  },

  // 3 ─ Substitute ─────────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Calculator',
    title: 'Put the Numbers In',
    ratio: 45,
    content: '$P = 2l + 2w$\n$l = 8$ and $w = 5$\n$P = 2 \\times 8 + 2 \\times 5$\n$P = 16 + 10 = 26$',
    notes: [
      { tone: 'write', head: 'Substitute', text: 'Put each number in place of its letter. Then work it out.', eg: '$A = lw$, $l = 7$, $w = 4$: $A = 7 \\times 4 = 28$' },
    ],
    activity: {
      id: 'act_substitute',
      type: 'fill',
      prompt: 'Put the numbers in. Type the answer.',
      lines: [
        { use: 'A = lw', find: 'A', with: { l: 9, w: 6 } },
        { use: 'P = 2l + 2w', find: 'P', with: { l: 7, w: 3 } },
        { use: 'y = mx + b', find: 'y', with: { m: 4, x: 5, b: 2 } },
        { use: 'd = st', find: 'd', with: { s: 60, t: 3 } },
      ],
      explain: '**a** $9 \\times 6 = 54$. **b** $14 + 6 = 20$. **c** $20 + 2 = 22$. **d** $60 \\times 3 = 180$.',
    },
  },

  // 4 ─ Same moves, new letters ───────────────────────────────────────────
  {
    layout: 'work',
    accent: TEAL,
    icon: 'Equal',
    title: 'Same Moves, New Letters',
    content: 'Make $x$ the subject. Unit 1 on the left, letters on the right: the **same** moves.',
    work: [
      { formula: '3x + 7 = 22', for: 'x', label: 'Unit 1', try: {} },
      { formula: 'ax + b = c', for: 'x', label: 'A formula', say: ['take b from both sides', 'divide both sides by a'] },
    ],
  },

  // 5 ─ One move ───────────────────────────────────────────────────────────
  {
    layout: 'work',
    accent: BLUE,
    icon: 'Repeat',
    title: 'One Move',
    content: 'Distance = speed × time. Make $t$ the subject. Turn it round first: $t$ goes on the left.',
    work: { formula: 'd = st', for: 't', try: { d: 120, s: 40 } },
    notes: [
      { tone: 'write', head: 'Change the subject', text: 'Get the letter you want on its own. Do the **same** to **both sides**.', eg: '$d = st$, so $t = \\dfrac{d}{s}$' },
    ],
    check: {
      id: 'chk_one_move',
      q: 'Make $w$ the subject of $A = lw$.',
      options: [
        { val: 'A', text: '$w = A - l$' },
        { val: 'B', text: '$w = Al$' },
        { val: 'C', text: '$w = \\dfrac{A}{l}$' },
      ],
      correct: 'C',
      expEn: '$lw$ means $l \\times w$, so **divide** both sides by $l$. Check: $l = 5$, $w = 3$ make $A = 15$, and $15 \\div 5 = 3$ ✓.',
    },
  },

  // 6 ─ One move, typed ───────────────────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'PenLine',
    eyebrow: 'Your turn',
    title: 'One Move',
    ratio: 40,
    content: 'Write each one in your notebook. Then type the new formula.',
    notes: [
      { tone: 'tip', badge: false, text: 'Type a fraction with /. $\\dfrac{d}{s}$ is **d/s**. Small letters are fine: **p** for $P$.' },
    ],
    activity: {
      id: 'act_one_move',
      type: 'fill',
      prompt: 'Make the letter after → the subject.',
      lines: [
        { rearrange: 'A = lw', for: 'l' },
        { rearrange: 's = d/t', for: 'd', tex: 's = \\dfrac{d}{t}' },
        { rearrange: 'P = a + b + c', for: 'a' },
        { rearrange: 'y = x - k', for: 'x' },
      ],
      explain: '**a** ÷ $w$: $l = \\frac{A}{w}$. **b** × $t$: $d = st$. **c** − $b$ − $c$: $a = P - b - c$. **d** + $k$: $x = y + k$.',
    },
  },

  // 7 ─ Two moves ──────────────────────────────────────────────────────────
  {
    layout: 'work',
    accent: ORANGE,
    icon: 'Milestone',
    title: 'Two Moves',
    content: 'Perimeter of a rectangle. Make $l$ the subject.',
    work: { formula: 'P = 2l + 2w', for: 'l', try: { P: 26, w: 5 } },
    aside: true,
    notes: [
      { tone: 'write', head: 'Two moves', text: 'Undo $+$ or $-$ **first**. Then undo $\\times$ or $\\div$.', eg: '$l = \\dfrac{P - 2w}{2}$' },
    ],
  },

  // 8 ─ y = mx + b ─────────────────────────────────────────────────────────
  {
    layout: 'work',
    accent: ORANGE,
    icon: 'Milestone',
    title: 'Two Moves Again',
    content: 'The same two moves as $6x + 5 = 41$.',
    work: { formula: 'y = mx + b', for: 'x', try: { y: 23, m: 4, b: 3 } },
    check: {
      id: 'chk_first_move',
      q: '$v = u + at$. To make $t$ the subject, what is the first move?',
      options: [
        { val: 'A', text: 'Divide both sides by $a$.' },
        { val: 'B', text: 'Take $u$ from both sides.' },
        { val: 'C', text: 'Add $u$ to both sides.' },
      ],
      correct: 'B',
      expEn: 'Undo the $+ u$ first: $at = v - u$. Then divide by $a$: $t = \\dfrac{v - u}{a}$. Adding $u$ gives $+ 2u$, further away.',
    },
  },

  // 9 ─ Two moves, typed ──────────────────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'PenLine',
    eyebrow: 'Your turn',
    title: 'Two Moves',
    ratio: 40,
    content: 'Two moves each. Write them in your notebook, then type the new formula.',
    notes: [
      { tone: 'tip', badge: false, text: 'A top with two terms needs a bracket: $\\dfrac{v - u}{t}$ is **(v - u)/t**.' },
    ],
    activity: {
      id: 'act_two_moves',
      type: 'fill',
      prompt: 'Make the letter after → the subject.',
      lines: [
        { rearrange: 'v = u + at', for: 'a' },
        { rearrange: 'y = 3x - 6', for: 'x' },
        { rearrange: 'P = 2l + 2w', for: 'w' },
      ],
      explain: '**a** $at = v - u$, so $a = \\frac{v - u}{t}$. **b** $3x = y + 6$, so $x = \\frac{y + 6}{3}$. **c** $2w = P - 2l$, so $w = \\frac{P - 2l}{2}$.',
    },
  },

  // 10 ─ Make y the subject ────────────────────────────────────────────────
  {
    layout: 'work',
    accent: PURPLE,
    icon: 'Variable',
    title: 'Make y the Subject',
    content: 'The $y$ term goes first. Then two moves, as before.',
    work: { formula: '2x + 3y = 12', for: 'y', try: { x: 3 } },
    activity: {
      id: 'act_solve_y',
      type: 'fill',
      prompt: 'Make y the subject.',
      lines: [
        { rearrange: '4x + 2y = 10', for: 'y' },
        { rearrange: 'x + 5y = 20', for: 'y' },
      ],
      explain: '**a** $2y = 10 - 4x$, so $y = \\frac{10 - 4x}{2}$, which is also $5 - 2x$. **b** $5y = 20 - x$, so $y = \\frac{20 - x}{5}$. Both forms are right.',
    },
  },

  // 11 ─ A letter on the bottom ────────────────────────────────────────────
  {
    layout: 'work',
    accent: BLUE,
    icon: 'Divide',
    title: 'A Letter on the Bottom',
    content: 'Speed = distance ÷ time. $t$ is on the bottom: multiply it up first.',
    work: { formula: 's = d/t', for: 't', tex: 's = \\dfrac{d}{t}', try: { s: 12, d: 60 } },
    aside: true,
    notes: [
      { tone: 'write', head: 'A letter on the bottom', text: 'Multiply both sides by it **first**.', eg: '$s = \\dfrac{d}{t}$, so $st = d$' },
    ],
  },

  // 12 ─ The question before the bracket ─────────────────────────────────
  {
    layout: 'statement',
    accent: RED,
    icon: 'Thermometer',
    title: 'What Comes First?',
    text: '$C = \\dfrac{5}{9}(F - 32)$',
    sub: 'Turn °F into °C. Make $F$ the subject: what do you undo first?',
    check: {
      id: 'chk_bracket_first',
      q: 'After turning it round, what is the first move?',
      options: [
        { val: 'A', text: 'Add 32 to both sides.' },
        { val: 'B', text: 'Multiply both sides by 9.' },
        { val: 'C', text: 'Take 5 from both sides.' },
      ],
      correct: 'B',
      expEn: 'The 32 is inside the bracket, so it waits. Undo the $\\div 9$ first: $5(F - 32) = 9C$. Then $\\div 5$, then $+ 32$.',
    },
  },

  // 13 ─ A fraction and a bracket ──────────────────────────────────────────
  {
    layout: 'work',
    accent: RED,
    icon: 'Thermometer',
    title: 'A Fraction and a Bracket',
    content: '$C = \\dfrac{5}{9}(F - 32)$. Undo what is **outside** the bracket first.',
    work: { formula: 'C = 5/9(F - 32)', for: 'F', written: false, try: { C: 25 } },
    aside: true,
    notes: [
      { tone: 'write', head: 'A bracket', text: 'Undo what is **outside** the bracket first.', eg: '× 9, then ÷ 5, then + 32' },
    ],
  },

  // 14 ─ Rearrange first, then use it ─────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Ruler',
    title: 'Rearrange, Then Use It',
    ratio: 45,
    content: 'A rectangle: $P = 30$, $w = 4$. Find $l$.\n$l = \\dfrac{P - 2w}{2} = \\dfrac{30 - 8}{2} = 11$',
    notes: [
      { tone: 'write', head: 'Use a formula', text: '**1.** Make the letter you want the subject.\n**2.** Put the numbers in.' },
    ],
    activity: {
      id: 'act_use',
      type: 'fill',
      prompt: 'Rearrange first, then put the numbers in.',
      lines: [
        { use: 'P = 2l + 2w', find: 'l', with: { P: 40, w: 6 } },
        { use: 'd = st', find: 't', with: { d: 150, s: 50 } },
        { use: 'C = 5/9(F - 32)', find: 'F', tex: 'C = \\dfrac{5}{9}(F - 32)', with: { C: 30 } },
        { use: 'y = mx + b', find: 'x', with: { y: 19, m: 3, b: 4 } },
      ],
      explain: '**a** $(40 - 12) \\div 2 = 14$. **b** $150 \\div 50 = 3$. **c** $9 \\times 30 \\div 5 + 32 = 86$. **d** $(19 - 4) \\div 3 = 5$.',
    },
  },

  // 15 ─ Challenge: a square ──────────────────────────────────────────────
  {
    layout: 'work',
    accent: PURPLE,
    icon: 'SquareRadical',
    eyebrow: 'Challenge',
    title: 'A Square',
    content: 'Area of a circle. A **square root** undoes a square.',
    work: { formula: 'A = pi r^2', for: 'r', tex: 'A = \\pi r^2' },
    check: {
      id: 'chk_square',
      q: 'A circle has area $A = 50$ cm². Use $r = \\sqrt{\\dfrac{A}{\\pi}}$. What is $r$, to 1 decimal place?',
      options: [
        { val: 'A', text: '4.0 cm' },
        { val: 'B', text: '15.9 cm' },
        { val: 'C', text: '7.1 cm' },
      ],
      correct: 'A',
      expEn: '$50 \\div \\pi = 15.9$, and $\\sqrt{15.9} = 4.0$. B forgets the square root. C takes the root of 50 without dividing by $\\pi$.',
    },
  },

  // 16 ─ Watch out ─────────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: RED,
    icon: 'AlertTriangle',
    title: 'Watch Out',
    content: '✗ $P = 2l + 2w$ → $l = \\dfrac{P}{2} - 2w$ | divided one term\n✓ $P = 2l + 2w$ → $l = \\dfrac{P - 2w}{2}$ | divide the whole side\n✗ $y = x - k$ → $x = y - k$ | wrong way\n✓ $y = x - k$ → $x = y + k$ | add $k$',
    check: {
      id: 'chk_upside_down',
      q: 'Mr Bowen makes $t$ the subject of $s = \\dfrac{d}{t}$ and writes $t = \\dfrac{s}{d}$. Is he right?',
      options: [
        { val: 'A', text: 'Yes.' },
        { val: 'B', text: 'No: it is upside down.' },
      ],
      correct: 'B',
      expEn: 'Check with numbers: $d = 60$, $t = 5$ make $s = 12$. His $\\dfrac{s}{d} = \\dfrac{12}{60}$, not 5. The answer is $t = \\dfrac{d}{s} = \\dfrac{60}{12} = 5$ ✓.',
    },
  },

  // 17 ─ The method ────────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'ListChecks',
    title: 'Every Formula, in Order',
    content: 'Use these steps to change the subject of any formula.',
    notes: [
      { tone: 'write', big: true, head: 'Changing the subject', text: '**1.** Turn it round: the letter you want on the left.\n**2.** A letter on the bottom? Multiply it up.\n**3.** Undo $+$ or $-$.\n**4.** Undo $\\times$ or $\\div$.\n**5.** A square? Square root both sides.\n**6.** Check with numbers.' },
    ],
  },

  // 18 ─ Done ──────────────────────────────────────────────────────────────
  {
    layout: 'hero',
    color: GREEN,
    icon: 'CheckCircle2',
    title: 'Lesson Complete!',
    subtitle: 'Now practise: **Isolate It**, **Rearrange on paper**, **Find the mistake** and **Use the formula**. Then the quiz.',
  },
];

// Number the "Write this down" boxes through the deck and put the counts on the title
// slide, as Unit 1 does. Counted here so they never drift.
function numbered(deck) {
  const writes = deck.flatMap((s) => [...(s.notes || []), ...(Array.isArray(s.columns) ? s.columns : []).flatMap((c) => c.notes || [])])
    .filter((n) => n.tone === 'write');
  writes.forEach((n, i) => { n.badge = `Write this down · ${i + 1} of ${writes.length}`; });
  const questions = deck.filter((s) => s.check || s.activity).length;
  deck[0].chips = [
    { icon: 'Pencil', text: `${writes.length} things to write down` },
    { icon: 'HelpCircle', text: `${questions} questions to answer` },
  ];
  return deck;
}

export const notes = numbered(slides);
