// unit/src/data/ADD_MATH/U01/notes.js
// Additional Maths Unit 1 — Logarithms, the self-study lesson (Bowen, 3 December 2026: "make
// the changes to fill in the gaps per the previous plan", then "Rework into 3 units").
//
// Year 12 Maths 1's lesson (unit/src/data/Y12_MATH/U01/notes.js) in English, reworked for
// Cambridge IGCSE Additional Maths (0606). Gone: the slide on the laws changing the domain
// (a Bagrut point). New: change of base, log_a b = 1/log_b a, an equation with two bases
// (log₃x − 4 log_x 3 = 3) and a quadratic in a log.
//
// CALCULATOR OR NOT: every question carries the Calculator / No calculator badge. All are
// No calculator (Paper 1, exact answers) except the change of base to 3 significant figures.
//
// How it reads (Year 12 Maths 1's rules):
// - One orange "Write this down" box per slide at most, a notebook entry (head, text,
//   e.g.), numbered by `numbered()`.
// - A line starting ✗ or ✓ is a worked example and gets a red or green strip.
// - Typed questions are `fill` lines of the log kinds (utils/logFill.js): `log` (a value),
//   `combine` (one log, then its value), `pq` (in terms of p and q) and `rel` (given
//   log_a b = k). Worked examples are `work: { log }` (components/math/LogWorking.jsx).
//   Every answer and every working line is worked out by utils/logs.js, never typed here.
// - English only. Worked examples use Mr Bowen, never a student's name. Every question is new.
import { sfString } from '../../../utils/expEquations.js';
import { TWO_FORMS_EN, LOG_GRAPH } from './diagrams.js';

const ORANGE = '#c2410c';
const TEAL = '#0087a8';
const GREEN = '#4a8b23';
const BLUE = '#1a5fa8';
const PURPLE = '#7c3aed';
const RED = '#e11d48';

const lg = Math.log10;
/** A value to 3 significant figures, as it is written: 1.80. */
const sf = (v) => sfString(v);

const slides = [
  // 1 ─ Title ──────────────────────────────────────────────────────────────
  {
    layout: 'hero',
    color: ORANGE,
    icon: 'Superscript',
    eyebrow: 'Unit 1',
    title: 'Logarithms',
    compact: true,
    objective: 'What a log is and when it exists, exact values, the three laws, change of base, and equations with a log in them.',
    card: {
      icon: 'Superscript',
      badge: 'The big idea',
      text: 'A log is a **power**. $\\log_2 8$ asks: 2 to what power makes 8?',
    },
  },

  // 2 ─ The question first ─────────────────────────────────────────────────
  {
    layout: 'split',
    accent: BLUE,
    icon: 'HelpCircle',
    title: 'What Is x?',
    content: '$$2^x = 50$$',
    activity: {
      id: 'act_power',
      calc: false,
      type: 'predict',
      prompt: 'Which is true?',
      options: [
        { val: 'between', name: '$x$ is between 5 and 6' },
        { val: 'quarter', name: '$x = 25$' },
        { val: 'none', name: 'There is no such $x$' },
      ],
      correct: 'between',
      explain: '$2^5 = 32$ and $2^6 = 64$, so $x$ is between 5 and 6 (about 5.64). Its name is $\\log_2 50$. 25 is $50 \\div 2$: a power is not a product.',
    },
  },

  // 3 ─ What a log is ─────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'ArrowLeftRight',
    title: 'What a Log Is',
    ratio: 42,
    inlineSvg: TWO_FORMS_EN,
    notes: [
      { tone: 'write', head: 'Logarithm',  text: '$\\log_a y$ is the power $a$ must be raised to, to give $y$.',  eg: '$a^x = y$ means $x = \\log_a y$' },
      { tone: 'tip', badge: false, text: '$\\lg x = \\log_{10} x$ (often written $\\log x$). $\\ln x = \\log_e x$, with $e \\approx 2.718$: Unit 2.' },
    ],
    check: {
      id: 'chk_log_form',
      calc: false,
      q: 'Which is $5^{-2} = \\dfrac{1}{25}$ in log form?',
      options: [
        { val: 'A', text: '$\\log_5 \\dfrac{1}{25} = -2$' },
        { val: 'B', text: '$\\log_{-2} 5 = \\dfrac{1}{25}$' },
        { val: 'C', text: '$\\log_{\\frac{1}{25}} 5 = -2$' },
      ],
      correct: 'A',
      expEn: 'The base is 5 and the power is $-2$. The power stands alone: $\\log_5 \\dfrac{1}{25} = -2$. B uses the power as the base; C swaps the base and the number.',
    },
  },

  // 4 ─ Exact values ───────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: BLUE,
    icon: 'Hash',
    title: 'Exact Values',
    ratio: 42,
    content: '$\\log_{27} 9$: $27 = 3^3$ and $9 = 3^2$\n$9 = 27^{2/3}$, so $\\log_{27} 9 = \\dfrac{2}{3}$',
    notes: [
      { tone: 'write', head: 'Exact value',  text: 'Write the base and the number as powers of the **same** prime. Then divide the powers.',  eg: '$\\log_4 8 = \\dfrac{3}{2}$, as $8 = 2^3$ and $4 = 2^2$' },
    ],
    activity: {
      id: 'act_exact',
      calc: false,
      type: 'fill',
      prompt: 'Type each value. A fraction is fine: 5/6.',
      lines: [
        { log: [2, '1/32'] },
        { log: [9, 27] },
        { log: ['1/3', 81] },
        { log: [8, '4√2'] },
        { log: ['√5', 125] },
        { log: [10, '0.001'] },
      ],
      explain: '**b** $27 = 3^3$, $9 = 3^2$. **c** $81 = (\\tfrac13)^{-4}$. **d** $4\\sqrt2 = 2^{5/2}$, $8 = 2^3$. **e** $125 = (\\sqrt5)^6$.',
    },
  },

  // 5 ─ The graph ──────────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: RED,
    icon: 'LineChart',
    title: 'The Graph of a Log',
    content: 'Red: $y = \\log_2 x$. Blue: $y = 2^x$.\nThey undo each other: mirror images in $y = x$.',
    notes: [
      { tone: 'write', head: 'The log graph',  text: 'Domain $x > 0$. Range: all real numbers. Asymptote: the $y$-axis, $x = 0$.',  eg: '$\\log_2(-8)$ and $\\log_2 0$ do not exist' },
    ],
    activity: {
      id: 'act_one_zero',
      calc: false,
      type: 'hotspot',
      prompt: 'Tap the point every log graph passes through.',
      svg: LOG_GRAPH,
      viewBox: '0 0 560 400',
      targets: [
        { id: 'one', x: 300, y: 230, r: 22, name: 'the point (1, 0)' },
        { id: 'yint', x: 250, y: 180, r: 22, name: 'the point (0, 1)' },
        { id: 'origin', x: 250, y: 230, r: 20, name: 'the origin' },
        { id: 'mirror', x: 350, y: 180, r: 22, name: 'the point (2, 1)' },
      ],
      correct: 'one',
      explain: '$(1, 0)$: $\\log_a 1 = 0$, because $a^0 = 1$.',
    },
  },

  // 6 ─ When a log exists ──────────────────────────────────────────────────
  {
    layout: 'split',
    accent: RED,
    icon: 'ShieldAlert',
    title: 'What a Log Needs',
    ratio: 50,
    content: '✗ $\\log_1 5$ | $1^x$ is always 1\n✗ $\\log_{-3} 9$ | a negative base\n✗ $\\log_4(-16)$ | a negative number inside\n✓ $\\log_{\\frac{1}{2}} 4 = -2$ | a fraction base is fine',
    notes: [
      { tone: 'write', head: 'When a log exists',  text: '$\\log_a y$ needs $a > 0$, $a \\neq 1$ and $y > 0$.' },
    ],
    check: {
      id: 'chk_x_base',
      calc: false,
      q: 'For which $x$ does $\\log_x(6 - x)$ exist?',
      options: [
        { val: 'A', text: '$x < 6$' },
        { val: 'B', text: '$0 < x < 6$' },
        { val: 'C', text: '$0 < x < 6$, $x \\neq 1$' },
      ],
      correct: 'C',
      expEn: 'The base: $x > 0$ and $x \\neq 1$. Inside: $6 - x > 0$, so $x < 6$. All three at once. A forgets the base; B lets in a base of 1.',
    },
  },

  // 7 ─ Domains ────────────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Target',
    title: 'The Domain of a Log',
    ratio: 45,
    content: '$f(x) = \\ln(x^2 - 9)$\n$x^2 - 9 > 0$\n$(x - 3)(x + 3) > 0$\n$x < -3$ or $x > 3$',
    notes: [
      { tone: 'write', head: 'Domain of a log',  text: 'Everything inside $> 0$. Solve the inequality.',  eg: '$\\lg(5 - x)$: $x < 5$' },
    ],
    check: {
      id: 'chk_rational_domain',
      calc: false,
      q: 'What is the domain of $g(x) = \\ln \\dfrac{x - 1}{x + 2}$?',
      options: [
        { val: 'A', text: '$x > 1$' },
        { val: 'B', text: '$x < -2$ or $x > 1$' },
        { val: 'C', text: '$-2 < x < 1$' },
      ],
      correct: 'B',
      expEn: 'The fraction must be positive: top and bottom with the same sign. Both positive: $x > 1$. Both negative: $x < -2$. C is where the fraction is negative.',
    },
  },

  // 8 ─ Four facts ─────────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Repeat',
    title: 'Four Facts',
    content: 'Each is the definition again: a log and a power undo each other.',
    notes: [
      { tone: 'write', head: 'Four facts',  text: '$\\log_a a = 1$, $\\log_a 1 = 0$\n$\\log_a a^x = x$, $a^{\\log_a x} = x$', eg: '$7^{\\log_7 12} = 12$' },
    ],
    check: {
      id: 'chk_undo',
      calc: false,
      q: 'What is $10^{1 + \\lg 7}$?',
      options: [
        { val: 'A', text: '$8$' },
        { val: 'B', text: '$17$' },
        { val: 'C', text: '$70$' },
      ],
      correct: 'C',
      expEn: '$10^{1 + \\lg 7} = 10^1 \\times 10^{\\lg 7} = 10 \\times 7 = 70$. A adds the 1 to the 7; B adds 10 and 7.',
    },
  },

  // 9 ─ The question before the laws ──────────────────────────────────────
  {
    layout: 'split',
    accent: BLUE,
    icon: 'HelpCircle',
    title: 'Spot the Pattern',
    content: '$\\lg 10 + \\lg 100 = 1 + 2 = 3 = \\lg 1000$',
    activity: {
      id: 'act_product',
      calc: false,
      type: 'predict',
      prompt: 'So what is $\\lg 20 + \\lg 5$?',
      options: [
        { val: 'add', name: '$\\lg 25$' },
        { val: 'times', name: '$\\lg 100 = 2$' },
        { val: 'divide', name: '$\\lg 4$' },
      ],
      correct: 'times',
      explain: 'Adding powers is multiplying: $10^a \\times 10^b = 10^{a + b}$. So $\\lg 20 + \\lg 5 = \\lg(20 \\times 5) = \\lg 100 = 2$.',
    },
  },

  // 10 ─ The three laws ────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'Layers',
    title: 'The Three Laws',
    content: 'For $x, y > 0$. Each is an index law read through a log.',
    notes: [
      { tone: 'write', big: true, head: 'The laws of logs',  text: '$\\log_a xy = \\log_a x + \\log_a y$\n$\\log_a \\dfrac{x}{y} = \\log_a x - \\log_a y$\n$\\log_a x^n = n\\log_a x$' },
    ],
    reveal: {
      label: 'Why the first law is true',
      answer: 'Let $p = \\log_a x$ and $q = \\log_a y$. Then $x = a^p$ and $y = a^q$, so $xy = a^{p + q}$. In log form: $\\log_a xy = p + q$.',
    },
    check: {
      id: 'chk_division',
      calc: false,
      q: 'Write $\\log_2 45 - \\log_2 5$ as one log.',
      options: [
        { val: 'A', text: '$\\log_2 40$' },
        { val: 'B', text: '$\\log_2 9$' },
        { val: 'C', text: '$\\dfrac{\\log_2 45}{\\log_2 5}$' },
      ],
      correct: 'B',
      expEn: 'Minus divides the numbers inside: $\\log_2 \\dfrac{45}{5} = \\log_2 9$. A subtracts them; C divides the logs, which is not a law.',
    },
  },

  // 11 ─ Not laws ──────────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: RED,
    icon: 'AlertTriangle',
    title: 'Not Laws',
    content: '✗ $\\log_a(x + y) = \\log_a x + \\log_a y$\n✗ $\\dfrac{\\log_a x}{\\log_a y} = \\log_a \\dfrac{x}{y}$\n✗ $(\\log_a x)^2 = 2\\log_a x$',
    activity: {
      id: 'act_sort_laws',
      calc: false,
      type: 'sort',
      prompt: 'True or false? Sort the six.',
      bins: [
        { id: 'law', name: 'True' },
        { id: 'fake', name: 'False' },
      ],
      cards: [
        { id: 'l1', name: '$\\lg 6 = \\lg 2 + \\lg 3$', bin: 'law' },
        { id: 'l2', name: '$\\lg 5 = \\lg 2 + \\lg 3$', bin: 'fake' },
        { id: 'l3', name: '$\\log_2 \\sqrt{8} = \\tfrac{3}{2}$', bin: 'law' },
        { id: 'l4', name: '$(\\log_2 8)^2 = 2\\log_2 8$', bin: 'fake' },
        { id: 'l5', name: '$\\log_3 4 = \\dfrac{\\log_3 12}{\\log_3 3}$', bin: 'fake' },
        { id: 'l6', name: '$\\ln \\tfrac{1}{x} = -\\ln x$', bin: 'law' },
      ],
      explain: '$6 = 2 \\times 3$, but $5 = 2 + 3$. $(\\log_2 8)^2 = 9$, not 6. Dividing two logs is not a law.',
    },
  },

  // 13 ─ One log, worked ───────────────────────────────────────────────────
  {
    layout: 'work',
    accent: BLUE,
    icon: 'PenLine',
    title: 'One Log',
    content: 'Write as one log. Press **Next step**.',
    work: { log: { base: 3, terms: [[2, 5], [1, 4], [-3, 2]] } },
    aside: true,
    notes: [
      { tone: 'write', head: 'Simplifying logs',  text: '**1.** A number alone? Make it a log.\n**2.** Numbers in front go inside.\n**3.** Plus multiplies, minus divides.\n**4.** A power of the base? Then it is a number.' },
    ],
  },

  // 14 ─ Finished? ─────────────────────────────────────────────────────────
  {
    layout: 'work',
    accent: GREEN,
    icon: 'Target',
    title: 'Is It Finished?',
    content: 'A log is finished only when its number is **not** a power of the base.',
    work: [
      { log: { base: 10, terms: [['1/2', 16], [1, 25]] }, label: 'Down to a number' },
      { log: { base: 3, number: 2, terms: [[1, 5]] }, label: 'A number into a log' },
    ],
    check: {
      id: 'chk_finished',
      calc: false,
      q: 'Is $\\log_4 32$ finished?',
      options: [
        { val: 'A', text: 'Yes: 32 is not a power of 4.' },
        { val: 'B', text: 'No: $32 = 4^{5/2}$, so it is $\\tfrac{5}{2}$.' },
      ],
      correct: 'B',
      expEn: '$32 = 2^5$ and $4 = 2^2$, so $32 = 4^{5/2}$. A power can be a fraction.',
    },
  },

  // 15 ─ Your turn ─────────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'PenLine',
    eyebrow: 'Your turn',
    title: 'One Log, Then a Number',
    // No text beside the question: the lines need the slide's width to stay one row each.
    activity: {
      id: 'act_combine',
      calc: false,
      type: 'fill',
      prompt: 'Work each in your notebook. Type the number in the log, then its value where there is a box. A fraction: 1/2.',
      lines: [
        { combine: { base: 8, terms: [['2/3', 27], [-1, 18]] } },
        { combine: { base: 4, terms: [[1, 2], [1, 16]] } },
        { combine: { base: 10, number: 1, terms: [[1, 3], [-1, 2]] } },
        { combine: { base: 5, terms: [[2, 10], [-1, 4], [-1, '1/5']] } },
      ],
      explain: '**a** $\\tfrac{9}{18} = \\tfrac12 = 8^{-1/3}$. **b** $32 = 4^{5/2}$. **c** $1 = \\lg 10$. **d** $\\tfrac{100 \\times 5}{4} = 125 = 5^3$.',
    },
  },

  // ─ Change of base (0606) ─────────────────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'ArrowLeftRight',
    title: 'Change of Base',
    ratio: 46,
    content: `$\\log_8 32 = \\dfrac{\\log_2 32}{\\log_2 8} = \\dfrac{5}{3}$\n$\\log_3 20 = \\dfrac{\\lg 20}{\\lg 3} = ${sf(lg(20) / lg(3))}$`,
    notes: [
      { tone: 'write', head: 'Change of base', text: '$\\log_a b = \\dfrac{\\log_c b}{\\log_c a}$, for any base $c$.', eg: 'On a calculator: $\\log_a b = \\dfrac{\\lg b}{\\lg a}$' },
    ],
    check: {
      id: 'chk_change_base',
      calc: true,
      q: 'Find $\\log_5 18$, to 3 significant figures.',
      options: [
        { val: 'A', text: `$\{${sf(lg(18) / lg(5))}}$` },
        { val: 'B', text: `$\{${sf(lg(18 / 5))}}$` },
        { val: 'C', text: `$\{${sf(lg(5) / lg(18))}}$` },
      ],
      correct: 'A',
      expEn: `$\\log_5 18 = \\dfrac{\\lg 18}{\\lg 5} = ${sf(lg(18) / lg(5))}$. B is $\\lg \\dfrac{18}{5}$: dividing two logs is not dividing the numbers. C is upside down: the base goes underneath.`,
    },
  },

  // ─ Swap the base and the number (0606) ─────────────────────────────────
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'Repeat',
    title: 'Swap the Base and the Number',
    ratio: 46,
    content: '$\\log_a b = \\dfrac{\\log_b b}{\\log_b a} = \\dfrac{1}{\\log_b a}$\n$\\dfrac{1}{\\log_5 e} = \\log_e 5 = \\ln 5$',
    notes: [
      { tone: 'write', head: 'Swap the base and the number', text: '$\\log_a b = \\dfrac{1}{\\log_b a}$', eg: '$\\log_x 3 = \\dfrac{1}{\\log_3 x}$' },
    ],
    check: {
      id: 'chk_base_nine',
      calc: false,
      q: 'Write $\\log_9 x$ in terms of $\\log_3 x$.',
      options: [
        { val: 'A', text: '$\\tfrac{1}{2}\\log_3 x$' },
        { val: 'B', text: '$2\\log_3 x$' },
        { val: 'C', text: '$\\log_3 x - 2$' },
      ],
      correct: 'A',
      expEn: 'Change to base 3: $\\log_9 x = \\dfrac{\\log_3 x}{\\log_3 9}$, and $\\log_3 9 = 2$. B multiplies by 2 instead of dividing; C takes away $\\log_3 9$ instead of dividing by it.',
    },
  },

  // 16 ─ In terms of p and q ───────────────────────────────────────────────
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'Variable',
    title: 'In Terms of p and q',
    ratio: 42,
    content: '$\\lg 2 = p$ and $\\lg 3 = q$.\n$\\lg 12 = \\lg(2^2 \\times 3) = 2p + q$',
    notes: [
      { tone: 'tip', badge: false, text: 'Type with letters: **2p + q**. Remember $\\lg 10 = 1$.' },
    ],
    activity: {
      id: 'act_pq',
      calc: false,
      type: 'fill',
      prompt: 'Write each in terms of p and q.',
      lines: [
        { pq: '1.5' },
        { pq: '5' },
        { pq: '0.72' },
        { pq: '45' },
      ],
      explain: '**a** $1.5 = \\tfrac32$. **b** $5 = \\tfrac{10}{2}$. **c** $0.72 = \\tfrac{2^3 \\times 3^2}{10^2}$. **d** $45 = 3^2 \\times \\tfrac{10}{2}$.',
    },
  },

  // ─ Two bases in one equation (0606) ────────────────────────────────────
  {
    layout: 'split',
    accent: BLUE,
    icon: 'Variable',
    title: 'Two Bases in One Equation',
    ratio: 50,
    content: '$\\log_3 x - 4\\log_x 3 = 3$\nLet $y = \\log_3 x$. Then $\\log_x 3 = \\dfrac{1}{y}$.\n$y - \\dfrac{4}{y} = 3$, so $y^2 - 3y - 4 = 0$\n$y = 4$ or $y = -1$\n$x = 3^4 = 81$ or $x = 3^{-1} = \\tfrac{1}{3}$',
    notes: [
      { tone: 'write', head: 'Two bases', text: 'Write both logs in one base. Let $y$ be that log. Solve for $y$, then go back to $x$.' },
    ],
    check: {
      id: 'chk_two_bases',
      calc: false,
      q: 'Solve $\\log_2 x + 3\\log_x 2 = 4$.',
      options: [
        { val: 'A', text: '$x = 2$ or $x = 8$' },
        { val: 'B', text: '$x = 1$ or $x = 3$' },
        { val: 'C', text: '$x = 8$ only' },
      ],
      correct: 'A',
      expEn: 'With $y = \\log_2 x$: $y + \\dfrac{3}{y} = 4$, so $y^2 - 4y + 3 = 0$ and $y = 1$ or $y = 3$. Then $x = 2^1$ or $x = 2^3$. B stops at the values of $y$; C loses $y = 1$.',
    },
  },

  // ─ A quadratic in a log (0606) ─────────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Variable',
    title: 'A Quadratic in a Log',
    ratio: 50,
    content: '$(\\lg x)^2 - 3\\lg x + 2 = 0$\nLet $y = \\lg x$: $(y - 1)(y - 2) = 0$\n$\\lg x = 1$ or $\\lg x = 2$\n$x = 10$ or $x = 100$\n✗ $(\\lg x)^2 = 2\\lg x$ | that is $\\lg x^2$, not $(\\lg x)^2$',
    notes: [
      { tone: 'write', head: 'Quadratic in a log', text: 'Let $y = \\log_a x$. Solve for $y$. Then $x = a^y$.' },
    ],
    check: {
      id: 'chk_log_quadratic',
      calc: false,
      q: 'Solve $2(\\log_3 x)^2 - 5\\log_3 x + 2 = 0$.',
      options: [
        { val: 'A', text: '$x = \\sqrt{3}$ or $x = 9$' },
        { val: 'B', text: '$x = \\tfrac{1}{2}$ or $x = 2$' },
        { val: 'C', text: '$x = \\tfrac{3}{2}$ or $x = 6$' },
      ],
      correct: 'A',
      expEn: 'With $y = \\log_3 x$: $(2y - 1)(y - 2) = 0$, so $y = \\tfrac12$ or $y = 2$. Then $x = 3^{1/2} = \\sqrt3$ or $x = 3^2 = 9$. B stops at $y$; C multiplies 3 by $y$ instead of raising 3 to the power $y$.',
    },
  },

  // 17 ─ Challenge ─────────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Flame',
    eyebrow: 'Challenge',
    title: 'Given One Log',
    ratio: 40,
    content: '$\\log_a b = 3$, so $b = a^3$.',
    activity: {
      id: 'act_given',
      calc: false,
      type: 'fill',
      prompt: 'Type each value.',
      lines: [
        { rel: { k: 3, base: [1, 0], arg: [2, -1] } },
        { rel: { k: 3, base: [0, 1], arg: [1, 0] } },
        { rel: { k: 3, base: [2, 0], arg: [0, 1] } },
        { rel: { k: 3, base: [1, 1], arg: [0, 1] } },
      ],
      explain: '**a** $\\log_a a^2 - \\log_a b = 2 - 3 = -1$. **b** $a = b^{1/3}$: $\\tfrac13$. **c** $b = a^3 = (a^2)^{3/2}$: $\\tfrac32$. **d** $ab = a^4$ and $b = a^3 = (a^4)^{3/4}$: $\\tfrac34$.',
    },
  },

  // 18 ─ Done ──────────────────────────────────────────────────────────────
  {
    layout: 'hero',
    color: GREEN,
    icon: 'CheckCircle2',
    title: 'Lesson Complete!',
    subtitle: 'Now practise: **Log Simplifier**, **Change of base and log quadratics**, **Find the mistake** and **Exam challenge**. Then the quiz.',
  },
];

// Number the "Write this down" boxes and put the counts on the title slide (as Maths 7.2).
function numbered(deck) {
  const writes = deck.flatMap((s) => s.notes || []).filter((n) => n.tone === 'write');
  writes.forEach((n, i) => {
    n.badge = `Write this down · ${i + 1} of ${writes.length}`;
  });
  const questions = deck.filter((s) => s.check || s.activity).length;
  deck[0].chips = [
    { icon: 'Pencil', text: `${writes.length} things to write down` },
    { icon: 'HelpCircle', text: `${questions} questions to answer` },
  ];
  return deck;
}

export const notes = numbered(slides);
