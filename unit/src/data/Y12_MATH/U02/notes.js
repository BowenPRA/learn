// unit/src/data/Y12_MATH/U02/notes.js
// Year 12 Maths Unit 2 — Exponential Equations, e and ln, the self-study lesson (Bowen,
// 30 November 2026, slide-by-slide plan approved first: "Yes, build it").
//
// From the Dashboard's Additional Maths 5B (24 slides), cut to 18 and made harder. Gone:
// the substitution picture (into slide 7's write note), the shifted-power sort (slides 6
// and 9), the order activity (slide 7's write note is the method), the e^x / ln x mirror
// graph (Unit 4, graphs and inverses), the cooling model (the Growth and decay task) and
// the checklist. New: exponential inequalities, a Your Turn after each method, and two
// towns that grow at different rates.
//
// CALCULATOR OR NOT (Bowen, 30 November 2026: "identify clearly which problems require
// calculators"): every question carries the Calculator / No calculator badge. A check sets
// `calc`; a predict or a sort is `calc: false`; a typed (`fill`) slide gets it from its
// lines (utils/expFill.js fillCalc): `sf` and `meet` lines want a calculator, the exact
// ones do not. The title card says what the two mean.
//
// How it reads (Year 12 Maths 1's rules):
// - One orange "Write this down" box per slide at most, numbered by `numbered()`.
// - A line starting ✗ or ✓ is a worked example and gets a red or green strip.
// - Every typed answer is worked out by utils/expFill.js and utils/expEquations.js, and
//   every 3 s.f. number in a check's options by `sf` below; none is typed here.
// - English and Hebrew (meta.hebrew): every string has a …He twin; maths stays as it is.
//   Worked examples use Mr Bowen, never a student's name. Every question is new.
import { sfString } from '../../../utils/expEquations.js';
import { POWER_POSITIVE_EN, POWER_POSITIVE_HE, HALF_LIFE_EN, HALF_LIFE_HE } from './diagrams.js';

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
    eyebrowHe: 'יחידה 2',
    title: 'Exponential Equations, e and ln',
    titleHe: 'משוואות מעריכיות, e ו-ln',
    compact: true,
    objective: 'Solve equations with x in a power: take logs, spot a hidden quadratic, use e and ln, and model growth and decay.',
    objectiveHe: 'פותרים משוואות שבהן x נמצא בחזקה: מפעילים לוג, מזהים משוואה ריבועית נסתרת, משתמשים ב-e וב-ln, ובונים מודלים של גדילה ודעיכה.',
    card: {
      icon: 'Calculator',
      badge: 'Two kinds of question',
      badgeHe: 'שני סוגי שאלות',
      text: '**Calculator**: give the answer to 3 significant figures. **No calculator**: give it exactly, with ln, e or a fraction.',
      textHe: '**מחשבון**: תנו את התשובה ב-3 ספרות משמעותיות. **בלי מחשבון**: תנו אותה בדיוק, עם ln, עם e או כשבר.',
    },
  },

  // 2 ─ Take logs ──────────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: BLUE,
    icon: 'Superscript',
    title: 'Take Logs',
    titleHe: 'מפעילים לוג',
    ratio: 46,
    content: `$3^x = 20$\n$x\\lg 3 = \\lg 20$\n$x = \\dfrac{\\lg 20}{\\lg 3} = ${sf(lg(20) / lg(3))}$\n✗ $\\lg \\dfrac{20}{3} = ${sf(lg(20 / 3))}$ | dividing two logs is not a law`,
    contentHe: `$3^x = 20$\n$x\\lg 3 = \\lg 20$\n$x = \\dfrac{\\lg 20}{\\lg 3} = ${sf(lg(20) / lg(3))}$\n✗ $\\lg \\dfrac{20}{3} = ${sf(lg(20 / 3))}$ | חילוק של שני לוגים הוא לא חוק`,
    notes: [
      { tone: 'write', head: 'Taking logs', headHe: 'הפעלת לוג', text: 'Take lg of both sides. The power comes down in front. Divide.', textHe: 'מפעילים lg על שני האגפים. החזקה יורדת לפני הלוג. מחלקים.', eg: 'Keep 4 figures in the working. Round only at the end.', egHe: 'בדרך שומרים 4 ספרות. מעגלים רק בסוף.' },
    ],
    check: {
      id: 'chk_take_logs',
      calc: true,
      q: 'Solve $5^x = 40$, to 3 significant figures.',
      qHe: 'פתרו $5^x = 40$, ב-3 ספרות משמעותיות.',
      options: [
        { val: 'A', text: `$\{x = ${sf(lg(40 / 5))}}$` },
        { val: 'B', text: `$\{x = ${sf(lg(40) / lg(5))}}$` },
        { val: 'C', text: `$\{x = ${sf(lg(5) / lg(40))}}$` },
      ],
      correct: 'B',
      expEn: `$x = \\dfrac{\\lg 40}{\\lg 5} = ${sf(lg(40) / lg(5))}$. A is $\\lg \\dfrac{40}{5}$: dividing logs is not a law. C is the division upside down.`,
      expHe: `$x = \\dfrac{\\lg 40}{\\lg 5} = ${sf(lg(40) / lg(5))}$. A הוא $\\lg \\dfrac{40}{5}$: חילוק לוגים הוא לא חוק. C הוא החילוק הפוך.`,
    },
  },

  // 3 ─ The whole power comes down ─────────────────────────────────────────
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'Brackets',
    title: 'The Whole Power Comes Down',
    titleHe: 'כל החזקה יורדת',
    ratio: 40,
    content: `$4^{2x - 1} = 30$\n$(2x - 1)\\lg 4 = \\lg 30$\n$2x - 1 = ${(lg(30) / lg(4)).toPrecision(5)}$\n$x = ${sf((lg(30) / lg(4) + 1) / 2)}$`,
    notes: [
      { tone: 'write', head: 'The bracket', headHe: 'הסוגריים', text: 'The whole power comes down, in a bracket.', textHe: 'כל החזקה יורדת, בסוגריים.', eg: '✗ $2x - 1\\lg 4$', egHe: '✗ $2x - 1\\lg 4$' },
    ],
    activity: {
      id: 'act_power_down',
      type: 'fill',
      prompt: 'Work each in your notebook. Type x to 3 significant figures.',
      promptHe: 'פתרו כל אחד במחברת. הקלידו את x ב-3 ספרות משמעותיות.',
      lines: [
        { sf: { kind: 'exp', base: 2, power: [3, -1], rhs: 50 } },
        { sf: { kind: 'exp', base: 3, power: [1, 1], rhs: '0.2' } },
        { sf: { kind: 'exp', base: 5, power: [-1, 2], rhs: '0.8' } },
      ],
      explain: '**a** $3x - 1 = \\dfrac{\\lg 50}{\\lg 2}$. **b** $0.2$ is less than 1, so $x + 1$ is negative. **c** $x = 2 - \\dfrac{\\lg 0.8}{\\lg 5}$.',
      explainHe: 'ב-**a**: $3x - 1 = \\dfrac{\\lg 50}{\\lg 2}$. ב-**b**: $0.2$ קטן מ-1, ולכן $x + 1$ שלילי. ב-**c**: $x = 2 - \\dfrac{\\lg 0.8}{\\lg 5}$.',
    },
  },

  // 4 ─ A different base on each side ──────────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'ArrowLeftRight',
    title: 'A Different Base on Each Side',
    titleHe: 'בסיס שונה בכל אגף',
    ratio: 50,
    content: '$3^{2x - 1} = 5^{x + 1}$\n$(2x - 1)\\lg 3 = (x + 1)\\lg 5$\n$2x\\lg 3 - \\lg 3 = x\\lg 5 + \\lg 5$\n$x(2\\lg 3 - \\lg 5) = \\lg 5 + \\lg 3$\n$x = \\dfrac{\\lg 15}{\\lg 1.8}$',
    check: {
      id: 'chk_two_bases',
      calc: false,
      q: 'Which is the exact solution of $2^{x + 3} = 7^x$?',
      qHe: 'מהו הפתרון המדויק של $2^{x + 3} = 7^x$?',
      options: [
        { val: 'A', text: '$x = \\dfrac{3\\lg 2}{\\lg 3.5}$' },
        { val: 'B', text: '$x = \\lg \\dfrac{8}{3.5}$' },
        { val: 'C', text: '$x = \\dfrac{3}{\\lg 3.5}$' },
      ],
      correct: 'A',
      expEn: '$(x + 3)\\lg 2 = x\\lg 7$, so $x(\\lg 7 - \\lg 2) = 3\\lg 2$ and $\\lg 7 - \\lg 2 = \\lg 3.5$. B divides inside one log; C forgets that the 3 is multiplied by $\\lg 2$.',
      expHe: '$(x + 3)\\lg 2 = x\\lg 7$, ולכן $x(\\lg 7 - \\lg 2) = 3\\lg 2$, ו-$\\lg 7 - \\lg 2 = \\lg 3.5$. B מחלק בתוך לוג אחד; C שוכח שגם ה-3 מוכפל ב-$\\lg 2$.',
    },
  },

  // 5 ─ Inequalities ───────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: RED,
    icon: 'Scale',
    title: 'Inequalities',
    titleHe: 'אי-שוויונים',
    ratio: 46,
    content: `$0.8^x < 0.3$\n$x\\lg 0.8 < \\lg 0.3$\n$\\lg 0.8 < 0$: the sign turns.\n$x > \\dfrac{\\lg 0.3}{\\lg 0.8} = ${sf(lg(0.3) / lg(0.8))}$`,
    contentHe: `$0.8^x < 0.3$\n$x\\lg 0.8 < \\lg 0.3$\n$\\lg 0.8 < 0$: הסימן מתהפך.\n$x > \\dfrac{\\lg 0.3}{\\lg 0.8} = ${sf(lg(0.3) / lg(0.8))}$`,
    notes: [
      { tone: 'write', head: 'Dividing by a log', headHe: 'חילוק בלוג', text: 'The log of a number between 0 and 1 is negative. Divide by it and the sign turns.', textHe: 'הלוג של מספר בין 0 ל-1 שלילי. כשמחלקים בו, הסימן מתהפך.' },
    ],
    check: {
      id: 'chk_inequality',
      calc: true,
      q: 'Solve $0.5^x > 0.1$.',
      qHe: 'פתרו $0.5^x > 0.1$.',
      options: [
        { val: 'A', text: `$\{x > ${sf(lg(0.1) / lg(0.5))}}$` },
        { val: 'B', text: `$\{x < ${sf(lg(0.1) / lg(0.5))}}$` },
        { val: 'C', text: `$\{x < ${sf(lg(0.5) / lg(0.1))}}$` },
      ],
      correct: 'B',
      expEn: `$x\\lg 0.5 > \\lg 0.1$, and $\\lg 0.5 < 0$, so $x < \\dfrac{\\lg 0.1}{\\lg 0.5} = ${sf(lg(0.1) / lg(0.5))}$. A keeps the sign; C divides upside down. Check: $0.5^0 = 1 > 0.1$.`,
      expHe: `$x\\lg 0.5 > \\lg 0.1$, ו-$\\lg 0.5 < 0$, ולכן $x < \\dfrac{\\lg 0.1}{\\lg 0.5} = ${sf(lg(0.1) / lg(0.5))}$. A משאיר את הסימן; C מחלק הפוך. בדיקה: $0.5^0 = 1 > 0.1$.`,
    },
  },

  // 6 ─ The question before the substitution ───────────────────────────────
  {
    layout: 'split',
    accent: PINK,
    icon: 'HelpCircle',
    title: 'Two Powers of the Same Thing',
    titleHe: 'שתי חזקות של אותו דבר',
    content: '$$4^x - 3 \\cdot 2^{x + 1} + 8 = 0$$',
    activity: {
      id: 'act_substitute',
      type: 'predict',
      calc: false,
      prompt: 'Let $y = 2^x$. What does the equation become?',
      promptHe: 'נציב $y = 2^x$. למה הופכת המשוואה?',
      options: [
        { val: 'quad', name: '$y^2 - 6y + 8 = 0$' },
        { val: 'noShift', name: '$y^2 - 3y + 8 = 0$' },
        { val: 'twoY', name: '$2y - 6y + 8 = 0$' },
      ],
      correct: 'quad',
      explain: '$4^x = (2^2)^x = (2^x)^2 = y^2$, and $2^{x + 1} = 2 \\cdot 2^x = 2y$, so $3 \\cdot 2^{x + 1} = 6y$. The second option forgets the 2 the shift brings; the third reads $4^x$ as $2y$.',
      explainHe: '$4^x = (2^2)^x = (2^x)^2 = y^2$, ו-$2^{x + 1} = 2 \\cdot 2^x = 2y$, ולכן $3 \\cdot 2^{x + 1} = 6y$. האפשרות השנייה שוכחת את ה-2 שההזזה מביאה; השלישית קוראת את $4^x$ כ-$2y$.',
    },
  },

  // 7 ─ Hidden quadratics ──────────────────────────────────────────────────
  {
    layout: 'split',
    accent: PINK,
    icon: 'Variable',
    title: 'Hidden Quadratics',
    titleHe: 'משוואות ריבועיות נסתרות',
    ratio: 46,
    content: '$y^2 - 6y + 8 = 0$\n$(y - 2)(y - 4) = 0$\n$2^x = 2$ or $2^x = 4$\n$x = 1$ or $x = 2$',
    contentHe: '$y^2 - 6y + 8 = 0$\n$(y - 2)(y - 4) = 0$\n$2^x = 2$ או $2^x = 4$\n$x = 1$ או $x = 2$',
    notes: [
      { tone: 'write', head: 'Hidden quadratic', headHe: 'משוואה ריבועית נסתרת', text: '**1.** Each power in terms of $y = a^x$.\n**2.** Solve for $y$.\n**3.** Reject $y \\le 0$.\n**4.** Back to $x$.', textHe: '**1.** כל חזקה בעזרת $y = a^x$.\n**2.** פותרים עבור $y$.\n**3.** פוסלים $y \\le 0$.\n**4.** חוזרים ל-$x$.' },
    ],
    check: {
      id: 'chk_hidden',
      calc: false,
      q: 'Solve $9^x - 10 \\cdot 3^x + 9 = 0$.',
      qHe: 'פתרו $9^x - 10 \\cdot 3^x + 9 = 0$.',
      options: [
        { val: 'A', text: '$x = 1$ or $x = 9$', textHe: '$x = 1$ או $x = 9$' },
        { val: 'B', text: '$x = 0$ or $x = 2$', textHe: '$x = 0$ או $x = 2$' },
        { val: 'C', text: '$x = 2$ only', textHe: '$x = 2$ בלבד' },
      ],
      correct: 'B',
      expEn: 'With $y = 3^x$: $(y - 1)(y - 9) = 0$, so $3^x = 1$ or $3^x = 9$: $x = 0$ or $x = 2$. A stops at the values of $y$; C throws away $3^x = 1$, but $3^0 = 1$.',
      expHe: 'עם $y = 3^x$: $(y - 1)(y - 9) = 0$, ולכן $3^x = 1$ או $3^x = 9$: $x = 0$ או $x = 2$. A עוצר בערכי $y$; C זורק את $3^x = 1$, אבל $3^0 = 1$.',
    },
  },

  // 8 ─ A power is never zero or negative ──────────────────────────────────
  {
    layout: 'split',
    accent: RED,
    icon: 'ShieldAlert',
    title: 'A Power Is Never Zero or Negative',
    titleHe: 'חזקה אף פעם לא אפס ולא שלילית',
    ratio: 44,
    inlineSvg: POWER_POSITIVE_EN,
    inlineSvgHe: POWER_POSITIVE_HE,
    notes: [
      { tone: 'write', head: 'Reject', headHe: 'פוסלים', text: '$a^x > 0$ for every $x$. Reject $a^x = 0$ and $a^x < 0$.', textHe: '$a^x > 0$ לכל $x$. פוסלים $a^x = 0$ ו-$a^x < 0$.', eg: '✗ $2^x = -2$', egHe: '✗ $2^x = -2$' },
    ],
    activity: {
      id: 'act_keep_reject',
      type: 'sort',
      calc: false,
      prompt: 'Does each one have a solution? Sort the six.',
      promptHe: 'האם לכל אחת יש פתרון? מיינו את השש.',
      bins: [
        { id: 'keep', name: 'A solution: keep', nameHe: 'יש פתרון: משאירים' },
        { id: 'reject', name: 'No solution: reject', nameHe: 'אין פתרון: פוסלים' },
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
      explainHe: '$\\left(\\tfrac{1}{3}\\right)^x = 9$ ב-$x = -2$; $4^x = 1$ ב-$x = 0$; גם ל-$e^{-x} = 0.02$ יש פתרון. אף חזקה אינה 0 או שלילית.',
    },
  },

  // 9 ─ Your turn ──────────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'PenLine',
    eyebrow: 'Your turn',
    eyebrowHe: 'תורכם',
    title: 'Hidden Quadratics',
    titleHe: 'משוואות ריבועיות נסתרות',
    // No text beside the question: the lines need the slide's width to stay one row each.
    activity: {
      id: 'act_hidden',
      type: 'fill',
      prompt: 'Work each in your notebook. Type each x. Two answers: either order.',
      promptHe: 'פתרו כל אחד במחברת. הקלידו כל x. שתי תשובות: בכל סדר.',
      lines: [
        { hidden: { base: 2, lhs: [[1, 2, 1], [-9, 1, 0], 4], rhs: [0] } },
        { hidden: { base: 3, lhs: [[1, 1, 2], [-1, 1, 0]], rhs: [72], linear: true } },
        { hidden: { base: 2, lhs: [[1, 1, 0, 4], [-1, 1, 2], -32], rhs: [0] } },
        { hidden: { base: 5, lhs: [[1, 1, 0, 25], [-6, 1, 0], 5], rhs: [0] } },
      ],
      explain: '**a** $2y^2 - 9y + 4 = (2y - 1)(y - 4)$: $y = \\tfrac12$ is kept. **b** $9y - y = 72$. **c** $(y - 8)(y + 4)$: $y = -4$ is rejected. **d** $(y - 1)(y - 5)$.',
      explainHe: 'ב-**a**: $2y^2 - 9y + 4 = (2y - 1)(y - 4)$: את $y = \\tfrac12$ משאירים. ב-**b**: $9y - y = 72$. ב-**c**: $(y - 8)(y + 4)$: את $y = -4$ פוסלים. ב-**d**: $(y - 1)(y - 5)$.',
    },
  },

  // 10 ─ The question before e ─────────────────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Coins',
    title: 'Interest, More and More Often',
    titleHe: 'ריבית, שוב ושוב',
    ratio: 46,
    content: `1 dollar at 100% a year, paid $n$ times a year: $\\left(1 + \\tfrac{1}{n}\\right)^n$ dollars.\n$n = 1$: $2$\n$n = 12$: $${sf((1 + 1 / 12) ** 12)}$\n$n = 365$: $${sf((1 + 1 / 365) ** 365)}$`,
    contentHe: `דולר אחד ב-100% לשנה, משולם $n$ פעמים בשנה: $\\left(1 + \\tfrac{1}{n}\\right)^n$ דולר.\n$n = 1$: $2$\n$n = 12$: $${sf((1 + 1 / 12) ** 12)}$\n$n = 365$: $${sf((1 + 1 / 365) ** 365)}$`,
    activity: {
      id: 'act_e',
      type: 'predict',
      calc: false,
      prompt: 'Paid every second, then more often still. What happens?',
      promptHe: 'משולם כל שנייה, ואז עוד יותר. מה קורה?',
      options: [
        { val: 'e', name: 'It gets closer and closer to about 2.718', nameHe: 'זה מתקרב עוד ועוד לבערך 2.718' },
        { val: 'grow', name: 'It grows without limit', nameHe: 'זה גדל בלי גבול' },
        { val: 'three', name: 'It reaches 3', nameHe: 'זה מגיע ל-3' },
      ],
      correct: 'e',
      explain: 'It never passes $2.71828\\ldots$ That number is $e$. Like $\\pi$, its decimals never end.',
      explainHe: 'זה אף פעם לא עובר את $2.71828\\ldots$ המספר הזה הוא $e$. כמו ל-$\\pi$, הספרות שלו אחרי הנקודה לא נגמרות.',
    },
  },

  // 11 ─ e and ln ──────────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Sparkles',
    title: 'e and ln',
    titleHe: 'e ו-ln',
    ratio: 40,
    content: '$e^{2\\ln 3} = e^{\\ln 9} = 9$\n$\\ln \\dfrac{1}{e^3} = \\ln e^{-3} = -3$',
    notes: [
      { tone: 'write', head: 'e and ln', headHe: 'e ו-ln', text: '$\\ln x = \\log_e x$, with $e \\approx 2.718$.\n$\\ln e^x = x$ and $e^{\\ln x} = x$.', textHe: '$\\ln x = \\log_e x$, כאשר $e \\approx 2.718$.\n$\\ln e^x = x$ ו-$e^{\\ln x} = x$.' },
    ],
    activity: {
      id: 'act_undo',
      type: 'fill',
      prompt: 'Type each exact value. A fraction: 1/4.',
      promptHe: 'הקלידו כל ערך מדויק. שבר: 1/4.',
      lines: [
        { undo: { terms: [[-2, 5]] } },
        { lnE: [-4] },
        { undo: { terms: [[1, 12], [-1, 3]] } },
        { lnE: [3, '1/2'] },
        { undo: { terms: [['1/2', 81]] } },
      ],
      explain: '**a** $-2\\ln 5 = \\ln \\tfrac{1}{25}$. **c** $\\ln 12 - \\ln 3 = \\ln 4$. **d** $e^3\\sqrt{e} = e^{7/2}$. **e** $\\tfrac12 \\ln 81 = \\ln 9$.',
      explainHe: 'ב-**a**: $-2\\ln 5 = \\ln \\tfrac{1}{25}$. ב-**c**: $\\ln 12 - \\ln 3 = \\ln 4$. ב-**d**: $e^3\\sqrt{e} = e^{7/2}$. ב-**e**: $\\tfrac12 \\ln 81 = \\ln 9$.',
    },
  },

  // 12 ─ Solving with e ────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Repeat',
    title: 'Solving with e',
    titleHe: 'פותרים עם e',
    ratio: 50,
    content: `$e^{2x + 1} = 9$\n$2x + 1 = \\ln 9$\n$x = \\dfrac{\\ln 9 - 1}{2} = ${sf((ln(9) - 1) / 2)}$\n$\\ln(2x - 5) = 3$\n$2x - 5 = e^3$\n$x = \\dfrac{e^3 + 5}{2} = ${sf((Math.exp(3) + 5) / 2)}$`,
    notes: [
      { tone: 'write', head: 'Solving with e', headHe: 'פותרים עם e', text: '$e^{(\\ldots)} = k$: take ln.\n$\\ln(\\ldots) = k$: make each side a power of $e$.', textHe: '$e^{(\\ldots)} = k$: מפעילים ln.\n$\\ln(\\ldots) = k$: הופכים כל אגף לחזקה של $e$.' },
    ],
    check: {
      id: 'chk_in_terms_of_ln',
      calc: false,
      q: 'Solve $e^{3x} = 20$. Give $x$ in terms of ln.',
      qHe: 'פתרו $e^{3x} = 20$. תנו את $x$ בעזרת ln.',
      options: [
        { val: 'A', text: '$x = \\ln \\dfrac{20}{3}$' },
        { val: 'B', text: '$x = \\dfrac{\\ln 20}{3}$' },
        { val: 'C', text: '$x = 3\\ln 20$' },
      ],
      correct: 'B',
      expEn: 'Take ln: $3x = \\ln 20$, so $x = \\dfrac{\\ln 20}{3}$. A divides inside the log; C multiplies instead of dividing.',
      expHe: 'מפעילים ln: $3x = \\ln 20$, ולכן $x = \\dfrac{\\ln 20}{3}$. A מחלק בתוך הלוג; C כופל במקום לחלק.',
    },
  },

  // 13 ─ Your turn with e ──────────────────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'PenLine',
    eyebrow: 'Your turn',
    eyebrowHe: 'תורכם',
    title: 'Solving with e',
    titleHe: 'פותרים עם e',
    activity: {
      id: 'act_with_e',
      type: 'fill',
      prompt: 'Work each in your notebook. Type x to 3 significant figures.',
      promptHe: 'פתרו כל אחד במחברת. הקלידו את x ב-3 ספרות משמעותיות.',
      lines: [
        { sf: { kind: 'exp', base: 'e', power: [2, -3], rhs: 7 } },
        { sf: { kind: 'exp', base: 'e', power: [-1, 0], rhs: 9, coef: 4, add: 1 } },
        { sf: { kind: 'ln', arg: [3, -2], rhs: '1.5' } },
      ],
      explain: '**a** $2x - 3 = \\ln 7$. **b** $e^{-x} = 2$, so $x = -\\ln 2$. **c** $3x - 2 = e^{1.5}$.',
      explainHe: 'ב-**a**: $2x - 3 = \\ln 7$. ב-**b**: $e^{-x} = 2$, ולכן $x = -\\ln 2$. ב-**c**: $3x - 2 = e^{1.5}$.',
    },
  },

  // 14 ─ e to the minus x ──────────────────────────────────────────────────
  {
    layout: 'split',
    accent: PINK,
    icon: 'Variable',
    title: 'e to the Minus x',
    titleHe: 'e בחזקת מינוס x',
    ratio: 50,
    content: '$e^x + 12e^{-x} = 7$\n$y + \\dfrac{12}{y} = 7$, with $y = e^x$\n$y^2 - 7y + 12 = 0$\n$x = \\ln 3$ or $x = \\ln 4$',
    contentHe: '$e^x + 12e^{-x} = 7$\n$y + \\dfrac{12}{y} = 7$, כאשר $y = e^x$\n$y^2 - 7y + 12 = 0$\n$x = \\ln 3$ או $x = \\ln 4$',
    check: {
      id: 'chk_e_minus_x',
      calc: false,
      q: 'Solve $e^x - 8e^{-x} = 2$.',
      qHe: 'פתרו $e^x - 8e^{-x} = 2$.',
      options: [
        { val: 'A', text: '$x = \\ln 4$ or $x = \\ln(-2)$', textHe: '$x = \\ln 4$ או $x = \\ln(-2)$' },
        { val: 'B', text: '$x = \\ln 4$ only', textHe: '$x = \\ln 4$ בלבד' },
        { val: 'C', text: '$x = 4$ only', textHe: '$x = 4$ בלבד' },
      ],
      correct: 'B',
      expEn: 'Multiply by $y = e^x$: $y^2 - 2y - 8 = (y - 4)(y + 2) = 0$. $e^x = -2$ is rejected. A keeps it, but $\\ln(-2)$ does not exist; C stops at $e^x$.',
      expHe: 'כופלים ב-$y = e^x$: $y^2 - 2y - 8 = (y - 4)(y + 2) = 0$. את $e^x = -2$ פוסלים. A משאיר אותו, אבל $\\ln(-2)$ לא קיים; C עוצר ב-$e^x$.',
    },
  },

  // 15 ─ Growth and decay ──────────────────────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Activity',
    title: 'Growth and Decay',
    titleHe: 'גדילה ודעיכה',
    ratio: 44,
    notes: [
      { tone: 'write', head: 'Growth and decay', headHe: 'גדילה ודעיכה', text: '$N = Ae^{kt}$. $A$ is the value at $t = 0$.\n$k > 0$: growth. $k < 0$: decay.', textHe: '$N = Ae^{kt}$. $A$ הוא הערך ב-$t = 0$.\n$k > 0$: גדילה. $k < 0$: דעיכה.', eg: '$N = Ab^t$: growth when $b > 1$', egHe: '$N = Ab^t$: גדילה כש-$b > 1$' },
    ],
    activity: {
      id: 'act_growth',
      type: 'sort',
      calc: false,
      prompt: 'Growth or decay? Sort the six.',
      promptHe: 'גדילה או דעיכה? מיינו את השש.',
      bins: [
        { id: 'grow', name: 'Growth', nameHe: 'גדילה' },
        { id: 'decay', name: 'Decay', nameHe: 'דעיכה' },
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
      explainHe: '$\\left(\\tfrac13\\right)^{-t} = 3^t$: גדילה. $\\dfrac{100}{e^{0.1t}} = 100e^{-0.1t}$: דעיכה.',
    },
  },

  // 16 ─ Finding the constant ──────────────────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Timer',
    title: 'Finding the Constant',
    titleHe: 'מוצאים את הקבוע',
    ratio: 46,
    inlineSvg: HALF_LIFE_EN,
    inlineSvgHe: HALF_LIFE_HE,
    content: `Half is left after 6 days: $40 = 80e^{-6k}$\n$e^{-6k} = \\tfrac12$, so $-6k = -\\ln 2$\n$k = \\dfrac{\\ln 2}{6} = ${sf(ln(2) / 6)}$`,
    contentHe: `אחרי 6 ימים נשאר חצי: $40 = 80e^{-6k}$\n$e^{-6k} = \\tfrac12$, ולכן $-6k = -\\ln 2$\n$k = \\dfrac{\\ln 2}{6} = ${sf(ln(2) / 6)}$`,
    check: {
      id: 'chk_triple',
      calc: true,
      q: 'An amount $V = 500e^{kt}$ triples in 8 years. What is $k$?',
      qHe: 'סכום $V = 500e^{kt}$ גדל פי 3 ב-8 שנים. כמה זה $k$?',
      options: [
        { val: 'A', text: `$\{k = ${sf(3 / 8)}}$` },
        { val: 'B', text: `$\{k = ${sf(ln(3) / 8)}}$` },
        { val: 'C', text: `$\{k = ${sf(lg(3) / 8)}}$` },
      ],
      correct: 'B',
      expEn: `$1500 = 500e^{8k}$, so $e^{8k} = 3$ and $k = \\dfrac{\\ln 3}{8} = ${sf(ln(3) / 8)}$. A divides without a log; C uses lg where base $e$ needs ln.`,
      expHe: `$1500 = 500e^{8k}$, ולכן $e^{8k} = 3$ ו-$k = \\dfrac{\\ln 3}{8} = ${sf(ln(3) / 8)}$. A מחלק בלי לוג; C משתמש ב-lg במקום שבסיס $e$ צריך ln.`,
    },
  },

  // 17 ─ When are they equal ───────────────────────────────────────────────
  {
    layout: 'split',
    accent: BLUE,
    icon: 'Users',
    eyebrow: 'Challenge',
    eyebrowHe: 'אתגר',
    title: 'When Are They Equal?',
    titleHe: 'מתי הם שווים?',
    ratio: 44,
    content: 'Town P has $20\\,000e^{0.03t}$ people and town Q has $35\\,000e^{0.01t}$, $t$ years from now.',
    contentHe: 'בעיר P יש $20\\,000e^{0.03t}$ תושבים ובעיר Q יש $35\\,000e^{0.01t}$, בעוד $t$ שנים.',
    activity: {
      id: 'act_meet',
      type: 'fill',
      prompt: 'When are the two towns the same size? Type t to 3 significant figures.',
      promptHe: 'מתי שתי הערים באותו גודל? הקלידו את t ב-3 ספרות משמעותיות.',
      lines: [
        { meet: { a: [20000, '0.03'], b: [35000, '0.01'] } },
      ],
      explain: '$e^{0.02t} = \\dfrac{35\\,000}{20\\,000} = 1.75$, so $0.02t = \\ln 1.75$.',
      explainHe: '$e^{0.02t} = \\dfrac{35\\,000}{20\\,000} = 1.75$, ולכן $0.02t = \\ln 1.75$.',
    },
  },

  // 18 ─ Done ──────────────────────────────────────────────────────────────
  {
    layout: 'hero',
    color: GREEN,
    icon: 'CheckCircle2',
    title: 'Lesson Complete!',
    titleHe: 'השיעור הסתיים!',
    subtitle: 'Now practise: **Take Logs**, **Hidden Quadratic**, **Growth and decay** and **Challenge problems**. Then the quiz.',
    subtitleHe: 'עכשיו תרגלו: **הפעלת לוג**, **משוואה ריבועית נסתרת**, **גדילה ודעיכה** ו**בעיות אתגר**. אחר כך הבוחן.',
  },
];

// Number the "Write this down" boxes and put the counts on the title slide (as Unit 1).
function numbered(deck) {
  const writes = deck.flatMap((s) => s.notes || []).filter((n) => n.tone === 'write');
  writes.forEach((n, i) => {
    n.badge = `Write this down · ${i + 1} of ${writes.length}`;
    n.badgeHe = `העתיקו למחברת · ${i + 1} מתוך ${writes.length}`;
  });
  const questions = deck.filter((s) => s.check || s.activity).length;
  deck[0].chips = [
    { icon: 'Pencil', text: `${writes.length} things to write down`, textHe: `${writes.length} דברים להעתיק` },
    { icon: 'HelpCircle', text: `${questions} questions to answer`, textHe: `${questions} שאלות לענות עליהן` },
  ];
  return deck;
}

export const notes = numbered(slides);
