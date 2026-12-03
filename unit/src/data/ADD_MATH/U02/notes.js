// unit/src/data/ADD_MATH/U02/notes.js
// Additional Maths Unit 2 — Exponential Equations, Graphs and Straight Lines, the self-study
// lesson (Bowen, 3 December 2026: "make the changes to fill in the gaps per the previous
// plan", then "Rework into 3 units").
//
// Year 12 Maths 2's lesson (unit/src/data/Y12_MATH/U02/notes.js) in English, reworked for
// Cambridge IGCSE Additional Maths (0606). Gone: exponential inequalities (not in 0606), the
// interest that leads to e, and the two towns. New: the graphs y = keⁿˣ + a and
// y = k ln(ax + b) (0606 6.1), and straight-line form (7.4): what to plot, reading the
// gradient and intercept, and any straight line back to y.
//
// CALCULATOR OR NOT: every question carries the Calculator / No calculator badge. A check sets
// `calc`; a predict or a sort is `calc: false`; a typed (`fill`) slide gets it from its
// lines (utils/expFill.js fillCalc): `sf` lines want a calculator, the exact ones do not.
// The title card says what the two mean.
//
// How it reads (Year 12 Maths 1's rules):
// - One orange "Write this down" box per slide at most, numbered by `numbered()`.
// - A line starting ✗ or ✓ is a worked example and gets a red or green strip.
// - Every typed answer is worked out by utils/expFill.js and utils/expEquations.js, and
//   every 3 s.f. number in a check's options by `sf` below; none is typed here.
// - English only. Worked examples use Mr Bowen, never a student's name. Every question is new.
import { sfString } from '../../../utils/expEquations.js';
import { POWER_POSITIVE_EN, HALF_LIFE_EN, EXP_GRAPH, LN_GRAPH, LINE_READ } from './diagrams.js';

const ORANGE = '#c2410c';
const TEAL = '#0087a8';
const GREEN = '#4a8b23';
const BLUE = '#1a5fa8';
const PURPLE = '#7c3aed';
const RED = '#e11d48';
const PINK = '#be185d';

const lg = Math.log10;
const ln = Math.log;
/** A value to 3 significant figures, as it is written: 2.29, 0.0247. */
const sf = (v) => sfString(v);

const slides = [
  // 1 ─ Title ──────────────────────────────────────────────────────────────
  {
    layout: 'hero',
    color: PURPLE,
    icon: 'Superscript',
    eyebrow: 'Unit 2',
    title: 'Exponential Equations, Graphs and Straight Lines',
    compact: true,
    objective: 'Solve equations with x in a power, use e and ln, sketch the graphs of eˣ and ln x, model growth and decay, and turn a curve into a straight line.',
    card: {
      icon: 'Calculator',
      badge: 'Two kinds of question',
      text: '**Calculator**: give the answer to 3 significant figures. **No calculator**: give it exactly, with ln, e or a fraction.',
    },
  },

  // 2 ─ Take logs ──────────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: BLUE,
    icon: 'Superscript',
    title: 'Take Logs',
    ratio: 46,
    content: `$3^x = 20$\n$x\\lg 3 = \\lg 20$\n$x = \\dfrac{\\lg 20}{\\lg 3} = ${sf(lg(20) / lg(3))}$\n✗ $\\lg \\dfrac{20}{3} = ${sf(lg(20 / 3))}$ | dividing two logs is not a law`,
    notes: [
      { tone: 'write', head: 'Taking logs',  text: 'Take lg of both sides. The power comes down in front. Divide.',  eg: 'Keep 4 figures in the working. Round only at the end.' },
    ],
    check: {
      id: 'chk_take_logs',
      calc: true,
      q: 'Solve $5^x = 40$, to 3 significant figures.',
      options: [
        { val: 'A', text: `$\{x = ${sf(lg(40 / 5))}}$` },
        { val: 'B', text: `$\{x = ${sf(lg(40) / lg(5))}}$` },
        { val: 'C', text: `$\{x = ${sf(lg(5) / lg(40))}}$` },
      ],
      correct: 'B',
      expEn: `$x = \\dfrac{\\lg 40}{\\lg 5} = ${sf(lg(40) / lg(5))}$. A is $\\lg \\dfrac{40}{5}$: dividing logs is not a law. C is the division upside down.`,
    },
  },

  // 3 ─ The whole power comes down ─────────────────────────────────────────
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'Brackets',
    title: 'The Whole Power Comes Down',
    ratio: 40,
    content: `$4^{2x - 1} = 30$\n$(2x - 1)\\lg 4 = \\lg 30$\n$2x - 1 = ${(lg(30) / lg(4)).toPrecision(5)}$\n$x = ${sf((lg(30) / lg(4) + 1) / 2)}$`,
    notes: [
      { tone: 'write', head: 'The bracket',  text: 'The whole power comes down, in a bracket.',  eg: '✗ $2x - 1\\lg 4$' },
    ],
    activity: {
      id: 'act_power_down',
      type: 'fill',
      prompt: 'Work each in your notebook. Type x to 3 significant figures.',
      lines: [
        { sf: { kind: 'exp', base: 2, power: [3, -1], rhs: 50 } },
        { sf: { kind: 'exp', base: 3, power: [1, 1], rhs: '0.2' } },
        { sf: { kind: 'exp', base: 5, power: [-1, 2], rhs: '0.8' } },
      ],
      explain: '**a** $3x - 1 = \\dfrac{\\lg 50}{\\lg 2}$. **b** $0.2$ is less than 1, so $x + 1$ is negative. **c** $x = 2 - \\dfrac{\\lg 0.8}{\\lg 5}$.',
    },
  },

  // 4 ─ A different base on each side ──────────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'ArrowLeftRight',
    title: 'A Different Base on Each Side',
    ratio: 50,
    content: '$3^{2x - 1} = 5^{x + 1}$\n$(2x - 1)\\lg 3 = (x + 1)\\lg 5$\n$2x\\lg 3 - \\lg 3 = x\\lg 5 + \\lg 5$\n$x(2\\lg 3 - \\lg 5) = \\lg 5 + \\lg 3$\n$x = \\dfrac{\\lg 15}{\\lg 1.8}$',
    check: {
      id: 'chk_two_bases',
      calc: false,
      q: 'Which is the exact solution of $2^{x + 3} = 7^x$?',
      options: [
        { val: 'A', text: '$x = \\dfrac{3\\lg 2}{\\lg 3.5}$' },
        { val: 'B', text: '$x = \\lg \\dfrac{8}{3.5}$' },
        { val: 'C', text: '$x = \\dfrac{3}{\\lg 3.5}$' },
      ],
      correct: 'A',
      expEn: '$(x + 3)\\lg 2 = x\\lg 7$, so $x(\\lg 7 - \\lg 2) = 3\\lg 2$ and $\\lg 7 - \\lg 2 = \\lg 3.5$. B divides inside one log; C forgets that the 3 is multiplied by $\\lg 2$.',
    },
  },

  // 6 ─ The question before the substitution ───────────────────────────────
  {
    layout: 'split',
    accent: PINK,
    icon: 'HelpCircle',
    title: 'Two Powers of the Same Thing',
    content: '$$4^x - 3 \\cdot 2^{x + 1} + 8 = 0$$',
    activity: {
      id: 'act_substitute',
      type: 'predict',
      calc: false,
      prompt: 'Let $y = 2^x$. What does the equation become?',
      options: [
        { val: 'quad', name: '$y^2 - 6y + 8 = 0$' },
        { val: 'noShift', name: '$y^2 - 3y + 8 = 0$' },
        { val: 'twoY', name: '$2y - 6y + 8 = 0$' },
      ],
      correct: 'quad',
      explain: '$4^x = (2^2)^x = (2^x)^2 = y^2$, and $2^{x + 1} = 2 \\cdot 2^x = 2y$, so $3 \\cdot 2^{x + 1} = 6y$. The second option forgets the 2 the shift brings; the third reads $4^x$ as $2y$.',
    },
  },

  // 7 ─ Hidden quadratics ──────────────────────────────────────────────────
  {
    layout: 'split',
    accent: PINK,
    icon: 'Variable',
    title: 'Hidden Quadratics',
    ratio: 46,
    content: '$y^2 - 6y + 8 = 0$\n$(y - 2)(y - 4) = 0$\n$2^x = 2$ or $2^x = 4$\n$x = 1$ or $x = 2$',
    notes: [
      { tone: 'write', head: 'Hidden quadratic',  text: '**1.** Each power in terms of $y = a^x$.\n**2.** Solve for $y$.\n**3.** Reject $y \\le 0$.\n**4.** Back to $x$.' },
    ],
    check: {
      id: 'chk_hidden',
      calc: false,
      q: 'Solve $9^x - 10 \\cdot 3^x + 9 = 0$.',
      options: [
        { val: 'A', text: '$x = 1$ or $x = 9$' },
        { val: 'B', text: '$x = 0$ or $x = 2$' },
        { val: 'C', text: '$x = 2$ only' },
      ],
      correct: 'B',
      expEn: 'With $y = 3^x$: $(y - 1)(y - 9) = 0$, so $3^x = 1$ or $3^x = 9$: $x = 0$ or $x = 2$. A stops at the values of $y$; C throws away $3^x = 1$, but $3^0 = 1$.',
    },
  },

  // 8 ─ A power is never zero or negative ──────────────────────────────────
  {
    layout: 'split',
    accent: RED,
    icon: 'ShieldAlert',
    title: 'A Power Is Never Zero or Negative',
    ratio: 44,
    inlineSvg: POWER_POSITIVE_EN,
    notes: [
      { tone: 'write', head: 'Reject',  text: '$a^x > 0$ for every $x$. Reject $a^x = 0$ and $a^x < 0$.',  eg: '✗ $2^x = -2$' },
    ],
    activity: {
      id: 'act_keep_reject',
      type: 'sort',
      calc: false,
      prompt: 'Does each one have a solution? Sort the six.',
      bins: [
        { id: 'keep', name: 'A solution: keep' },
        { id: 'reject', name: 'No solution: reject' },
      ],
      cards: [
        { id: 'k1', name: '$\\left(\\tfrac{1}{3}\\right)^x = 9$', bin: 'keep' },
        { id: 'k2', name: '$2^x = -\\tfrac{1}{8}$', bin: 'reject' },
        { id: 'k3', name: '$e^{-x} = 0.02$', bin: 'keep' },
        { id: 'k4', name: '$e^x = 0$', bin: 'reject' },
        { id: 'k5', name: '$4^x = 1$', bin: 'keep' },
        { id: 'k6', name: '$5^{x + 1} = -5$', bin: 'reject' },
      ],
      explain: '$\\left(\\tfrac{1}{3}\\right)^x = 9$ at $x = -2$; $4^x = 1$ at $x = 0$; $e^{-x} = 0.02$ has a solution too. No power is ever 0 or negative.',
    },
  },

  // 9 ─ Your turn ──────────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'PenLine',
    eyebrow: 'Your turn',
    title: 'Hidden Quadratics',
    // No text beside the question: the lines need the slide's width to stay one row each.
    activity: {
      id: 'act_hidden',
      type: 'fill',
      prompt: 'Work each in your notebook. Type each x. Two answers: either order.',
      lines: [
        { hidden: { base: 2, lhs: [[1, 2, 1], [-9, 1, 0], 4], rhs: [0] } },
        { hidden: { base: 3, lhs: [[1, 1, 2], [-1, 1, 0]], rhs: [72], linear: true } },
        { hidden: { base: 2, lhs: [[1, 1, 0, 4], [-1, 1, 2], -32], rhs: [0] } },
        { hidden: { base: 5, lhs: [[1, 1, 0, 25], [-6, 1, 0], 5], rhs: [0] } },
      ],
      explain: '**a** $2y^2 - 9y + 4 = (2y - 1)(y - 4)$: $y = \\tfrac12$ is kept. **b** $9y - y = 72$. **c** $(y - 8)(y + 4)$: $y = -4$ is rejected. **d** $(y - 1)(y - 5)$.',
    },
  },

  // 11 ─ e and ln ──────────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Sparkles',
    title: 'e and ln',
    ratio: 40,
    content: '$e^{2\\ln 3} = e^{\\ln 9} = 9$\n$\\ln \\dfrac{1}{e^3} = \\ln e^{-3} = -3$',
    notes: [
      { tone: 'write', head: 'e and ln',  text: '$\\ln x = \\log_e x$, with $e \\approx 2.718$.\n$\\ln e^x = x$ and $e^{\\ln x} = x$.' },
    ],
    activity: {
      id: 'act_undo',
      type: 'fill',
      prompt: 'Type each exact value. A fraction: 1/4.',
      lines: [
        { undo: { terms: [[-2, 5]] } },
        { lnE: [-4] },
        { undo: { terms: [[1, 12], [-1, 3]] } },
        { lnE: [3, '1/2'] },
        { undo: { terms: [['1/2', 81]] } },
      ],
      explain: '**a** $-2\\ln 5 = \\ln \\tfrac{1}{25}$. **c** $\\ln 12 - \\ln 3 = \\ln 4$. **d** $e^3\\sqrt{e} = e^{7/2}$. **e** $\\tfrac12 \\ln 81 = \\ln 9$.',
    },
  },

  // 12 ─ Solving with e ────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Repeat',
    title: 'Solving with e',
    ratio: 50,
    content: `$e^{2x + 1} = 9$\n$2x + 1 = \\ln 9$\n$x = \\dfrac{\\ln 9 - 1}{2} = ${sf((ln(9) - 1) / 2)}$\n$\\ln(2x - 5) = 3$\n$2x - 5 = e^3$\n$x = \\dfrac{e^3 + 5}{2} = ${sf((Math.exp(3) + 5) / 2)}$`,
    notes: [
      { tone: 'write', head: 'Solving with e',  text: '$e^{(\\ldots)} = k$: take ln.\n$\\ln(\\ldots) = k$: make each side a power of $e$.' },
    ],
    check: {
      id: 'chk_in_terms_of_ln',
      calc: false,
      q: 'Solve $e^{3x} = 20$. Give $x$ in terms of ln.',
      options: [
        { val: 'A', text: '$x = \\ln \\dfrac{20}{3}$' },
        { val: 'B', text: '$x = \\dfrac{\\ln 20}{3}$' },
        { val: 'C', text: '$x = 3\\ln 20$' },
      ],
      correct: 'B',
      expEn: 'Take ln: $3x = \\ln 20$, so $x = \\dfrac{\\ln 20}{3}$. A divides inside the log; C multiplies instead of dividing.',
    },
  },

  // 13 ─ Your turn with e ──────────────────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'PenLine',
    eyebrow: 'Your turn',
    title: 'Solving with e',
    activity: {
      id: 'act_with_e',
      type: 'fill',
      prompt: 'Work each in your notebook. Type x to 3 significant figures.',
      lines: [
        { sf: { kind: 'exp', base: 'e', power: [2, -3], rhs: 7 } },
        { sf: { kind: 'exp', base: 'e', power: [-1, 0], rhs: 9, coef: 4, add: 1 } },
        { sf: { kind: 'ln', arg: [3, -2], rhs: '1.5' } },
      ],
      explain: '**a** $2x - 3 = \\ln 7$. **b** $e^{-x} = 2$, so $x = -\\ln 2$. **c** $3x - 2 = e^{1.5}$.',
    },
  },

  // 14 ─ e to the minus x ──────────────────────────────────────────────────
  {
    layout: 'split',
    accent: PINK,
    icon: 'Variable',
    title: 'e to the Minus x',
    ratio: 50,
    content: '$e^x + 12e^{-x} = 7$\n$y + \\dfrac{12}{y} = 7$, with $y = e^x$\n$y^2 - 7y + 12 = 0$\n$x = \\ln 3$ or $x = \\ln 4$',
    check: {
      id: 'chk_e_minus_x',
      calc: false,
      q: 'Solve $e^x - 8e^{-x} = 2$.',
      options: [
        { val: 'A', text: '$x = \\ln 4$ or $x = \\ln(-2)$' },
        { val: 'B', text: '$x = \\ln 4$ only' },
        { val: 'C', text: '$x = 4$ only' },
      ],
      correct: 'B',
      expEn: 'Multiply by $y = e^x$: $y^2 - 2y - 8 = (y - 4)(y + 2) = 0$. $e^x = -2$ is rejected. A keeps it, but $\\ln(-2)$ does not exist; C stops at $e^x$.',
    },
  },

  // ─ The graph of keⁿˣ + a (0606 6.1) ───────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Spline',
    title: 'Sketching keⁿˣ + a',
    ratio: 50,
    inlineSvg: EXP_GRAPH,
    notes: [
      { tone: 'write', head: 'Sketching keⁿˣ + a', text: 'Asymptote $y = a$.\nIt meets the $y$-axis at $k + a$.\nIt meets the $x$-axis where $ke^{nx} = -a$, if it does.', eg: '$y = 2e^x - 6$: $2e^x = 6$, $x = \\ln 3$' },
    ],
    check: {
      id: 'chk_exp_graph',
      calc: false,
      q: 'Where does $y = 4e^{2x} - 8$ meet the $x$-axis?',
      options: [
        { val: 'A', text: '$x = \\tfrac{1}{2}\\ln 2$' },
        { val: 'B', text: '$x = \\ln 2$' },
        { val: 'C', text: '$x = 2\\ln 2$' },
      ],
      correct: 'A',
      expEn: '$4e^{2x} = 8$, so $e^{2x} = 2$ and $2x = \\ln 2$: $x = \\tfrac12 \\ln 2$. B forgets to divide by 2; C multiplies by 2 instead.',
    },
  },

  // ─ The graph of k ln(ax + b) (0606 6.1) ────────────────────────────────
  {
    layout: 'split',
    accent: BLUE,
    icon: 'Spline',
    title: 'Sketching k ln(ax + b)',
    ratio: 50,
    inlineSvg: LN_GRAPH,
    notes: [
      { tone: 'write', head: 'Sketching k ln(ax + b)', text: 'Asymptote where $ax + b = 0$.\nIt meets the $x$-axis where $ax + b = 1$.\nIt meets the $y$-axis at $k\\ln b$, if $b > 0$.' },
    ],
    check: {
      id: 'chk_ln_graph',
      calc: false,
      q: 'What is the asymptote of $y = 3\\ln(2x - 4)$?',
      options: [
        { val: 'A', text: '$x = 2$' },
        { val: 'B', text: '$x = \\tfrac{5}{2}$' },
        { val: 'C', text: '$x = 4$' },
      ],
      correct: 'A',
      expEn: 'The inside is 0 when $2x - 4 = 0$: $x = 2$. B is where the inside is 1, where the curve meets the $x$-axis; C forgets to divide by 2.',
    },
  },

  // 15 ─ Growth and decay ──────────────────────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Activity',
    title: 'Growth and Decay',
    ratio: 44,
    notes: [
      { tone: 'write', head: 'Growth and decay',  text: '$N = Ae^{kt}$. $A$ is the value at $t = 0$.\n$k > 0$: growth. $k < 0$: decay.',  eg: '$N = Ab^t$: growth when $b > 1$' },
    ],
    activity: {
      id: 'act_growth',
      type: 'sort',
      calc: false,
      prompt: 'Growth or decay? Sort the six.',
      bins: [
        { id: 'grow', name: 'Growth' },
        { id: 'decay', name: 'Decay' },
      ],
      cards: [
        { id: 'g1', name: '$300e^{0.02t}$', bin: 'grow' },
        { id: 'g2', name: '$50(0.85)^t$', bin: 'decay' },
        { id: 'g3', name: '$90e^{-0.4t}$', bin: 'decay' },
        { id: 'g4', name: '$20\\left(\\tfrac{1}{3}\\right)^{-t}$', bin: 'grow' },
        { id: 'g5', name: '$\\dfrac{100}{e^{0.1t}}$', bin: 'decay' },
        { id: 'g6', name: '$8(1.03)^t$', bin: 'grow' },
      ],
      explain: '$\\left(\\tfrac13\\right)^{-t} = 3^t$: growth. $\\dfrac{100}{e^{0.1t}} = 100e^{-0.1t}$: decay.',
    },
  },

  // 16 ─ Finding the constant ──────────────────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Timer',
    title: 'Finding the Constant',
    ratio: 46,
    inlineSvg: HALF_LIFE_EN,
    content: `Half is left after 6 days: $40 = 80e^{-6k}$\n$e^{-6k} = \\tfrac12$, so $-6k = -\\ln 2$\n$k = \\dfrac{\\ln 2}{6} = ${sf(ln(2) / 6)}$`,
    check: {
      id: 'chk_triple',
      calc: true,
      q: 'An amount $V = 500e^{kt}$ triples in 8 years. What is $k$?',
      options: [
        { val: 'A', text: `$\{k = ${sf(3 / 8)}}$` },
        { val: 'B', text: `$\{k = ${sf(ln(3) / 8)}}$` },
        { val: 'C', text: `$\{k = ${sf(lg(3) / 8)}}$` },
      ],
      correct: 'B',
      expEn: `$1500 = 500e^{8k}$, so $e^{8k} = 3$ and $k = \\dfrac{\\ln 3}{8} = ${sf(ln(3) / 8)}$. A divides without a log; C uses lg where base $e$ needs ln.`,
    },
  },

  // ─ Straight-line form (0606 7.4) ───────────────────────────────────────
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'TrendingUp',
    title: 'Straight-Line Form',
    ratio: 46,
    content: '$y = 5x^3$\n$\\lg y = \\lg 5 + \\lg x^3$\n$\\lg y = 3\\lg x + \\lg 5$\n$Y = mX + c$, with $Y = \\lg y$ and $X = \\lg x$',
    notes: [
      { tone: 'write', head: 'Straight-line form', text: '$y = Ax^n$: $\\lg y = n\\lg x + \\lg A$. Plot $\\lg y$ against $\\lg x$.\n$y = Ab^x$: $\\lg y = x\\lg b + \\lg A$. Plot $\\lg y$ against $x$.' },
    ],
    check: {
      id: 'chk_what_to_plot',
      calc: false,
      q: '$y = 4 \\times 3^x$. What do you plot to get a straight line?',
      options: [
        { val: 'A', text: '$\\lg y$ against $x$' },
        { val: 'B', text: '$\\lg y$ against $\\lg x$' },
        { val: 'C', text: '$y$ against $\\lg x$' },
      ],
      correct: 'A',
      expEn: '$\\lg y = x\\lg 3 + \\lg 4$: $\\lg y$ is a straight line in $x$, with gradient $\\lg 3$. B is for $y = Ax^n$, where $x$ is the base; C does not take the log of $y$.',
    },
  },

  // ─ Reading the line ─────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Ruler',
    title: 'Reading the Line',
    ratio: 50,
    inlineSvg: LINE_READ,
    content: `$y = Ax^n$\nGradient: $n = \\dfrac{3.9 - 2.5}{3 - 1} = 0.7$\nIntercept: $2.5 = 0.7 \\times 1 + c$, so $c = 1.8$\n$\\lg A = 1.8$, so $A = 10^{1.8} = ${sf(10 ** 1.8)}$`,
    check: {
      id: 'chk_find_b',
      calc: true,
      q: '$y = Ab^x$. The line of $\\lg y$ against $x$ passes through $(2, 1.6)$ and $(5, 2.5)$. What is $b$?',
      options: [
        { val: 'A', text: `$${sf(10 ** 0.3)}$` },
        { val: 'B', text: '$0.300$' },
        { val: 'C', text: `$${sf(Math.exp(0.3))}$` },
      ],
      correct: 'A',
      expEn: `The gradient is $\\lg b = \\dfrac{2.5 - 1.6}{5 - 2} = 0.3$, so $b = 10^{0.3} = ${sf(10 ** 0.3)}$. B stops at $\\lg b$; C uses $e^{0.3}$, but lg is base 10.`,
    },
  },

  // ─ Any straight line ────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'PenLine',
    title: 'Any Straight Line',
    ratio: 50,
    content: '$e^y$ against $x^2$: a line through $(1, 7)$ and $(3, 13)$\nGradient 3, intercept 4\n$e^y = 3x^2 + 4$\n$y = \\ln(3x^2 + 4)$',
    notes: [
      { tone: 'write', head: 'Any straight line', text: 'Name the axes: $Y$ goes up, $X$ goes across. Write $Y = mX + c$, then put back what $Y$ and $X$ stand for.' },
    ],
    check: {
      id: 'chk_any_line',
      calc: false,
      q: 'When $y$ is plotted against $\\dfrac{1}{x}$, the line has gradient 6 and meets the vertical axis at 2. Which is the equation?',
      options: [
        { val: 'A', text: '$y = \\dfrac{6}{x} + 2$' },
        { val: 'B', text: '$y = 6x + 2$' },
        { val: 'C', text: '$\\dfrac{1}{y} = 6x + 2$' },
      ],
      correct: 'A',
      expEn: '$Y = y$ and $X = \\tfrac{1}{x}$, so $y = 6 \\times \\tfrac{1}{x} + 2$. B forgets that $X$ is $\\tfrac1x$; C puts the $\\tfrac1x$ on the wrong axis.',
    },
  },

  // 18 ─ Done ──────────────────────────────────────────────────────────────
  {
    layout: 'hero',
    color: GREEN,
    icon: 'CheckCircle2',
    title: 'Lesson Complete!',
    subtitle: 'Now practise: **Take Logs**, **Hidden Quadratic**, **Graphs of eˣ and ln**, **Straight-line form** and **Exam challenge**. Then the quiz.',
  },
];

// Number the "Write this down" boxes and put the counts on the title slide (as Unit 1).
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
