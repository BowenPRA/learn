// unit/src/data/Y12_MATH/U03/notes.js
// Year 12 Maths Unit 3 — Derivatives of Exponential Functions, the self-study lesson
// (3 December 2026; built while Bowen taught, on his "carry on with your best judgment").
//
// The first calculus unit of the track, at the level of the 5-unit Bagrut's exponential
// functions: (eˣ)′ = eˣ and why, the chain, product and quotient rules with e, (aˣ)′, where
// f′ is zero and its sign, extreme points, where the curve goes at each end (eˣ beats any
// power), asymptotes, the whole investigation of a function and its sketch, f(x) = k,
// tangents, and a rate of change. ln x and integrals wait for Unit 4.
//
// CALCULATOR OR NOT: almost every question is No calculator, with the answer exact (−3e²,
// 5/e, ln 2). Only the last check, a rate in a real setting, wants a calculator. A check
// sets `calc`; a predict or a sort is `calc: false`; a typed (`fill`) slide gets it from its
// lines (utils/expFill.js fillCalc): derivative, point and tangent lines are exact.
//
// How it reads (Year 12 Maths 1 and 2's rules):
// - One orange "Write this down" box per slide at most, numbered by `numbered()`.
// - A line starting ✗ or ✓ is a worked example and gets a red or green strip.
// - Every typed answer is proved by utils/calcFill.js: a derivative's shown form must be
//   the derivative, a point must be where f′ is 0 and of the type it says, a tangent must
//   be the tangent. The sign table is drawn by utils/investigate.js from the function.
// - English and Hebrew (meta.hebrew): every string has a …He twin; maths stays as it is.
//   Worked examples use Mr Bowen, never a student's name. Every question is new.
import { E_TANGENTS_EN, E_TANGENTS_HE, SKETCH_EN, SKETCH_HE, SKETCH_K_EN, SKETCH_K_HE } from './diagrams.js';
import { investigateModel, signTableTex } from '../../../utils/investigate.js';

const ORANGE = '#c2410c';
const TEAL = '#0f766e';
const GREEN = '#4a8b23';
const BLUE = '#1a5fa8';
const PURPLE = '#7c3aed';
const RED = '#e11d48';
const PINK = '#be185d';

/** A value to 3 significant figures, as it is written. */
const sf = (v) => Number(v.toPrecision(3)).toString();

// The sign table of f(x) = xeˣ, drawn from the function (slide 9).
const XEX_TABLE = signTableTex(investigateModel({ id: 'xex', f: 'x e^x', df: 'e^x(x + 1)', zeros: ['-1'], ys: ['-1/e'], view: { x: [-5, 2], y: [-1, 3] } }));
// Slide 17: C = 60e^(−0.25t); the rate at t = 2.
const RATE2 = -15 * Math.exp(-0.5);

const slides = [
  // 1 ─ Title ──────────────────────────────────────────────────────────────
  {
    layout: 'hero',
    color: TEAL,
    icon: 'TrendingUp',
    eyebrow: 'Unit 3',
    eyebrowHe: 'יחידה 3',
    title: 'Derivatives of Exponential Functions',
    titleHe: 'נגזרות של פונקציות מעריכיות',
    compact: true,
    objective: 'Differentiate eˣ and aˣ, find extreme points and asymptotes, investigate a function and sketch it, and find tangents.',
    objectiveHe: 'גוזרים את eˣ ואת aˣ, מוצאים נקודות קיצון ואסימפטוטות, חוקרים פונקציה ומשרטטים אותה, ומוצאים משיקים.',
    card: {
      icon: 'Calculator',
      badge: 'Exact answers',
      badgeHe: 'תשובות מדויקות',
      text: '**No calculator** on almost every question: leave $e$ and ln in the answer, like $-3e^2$ or $\\dfrac{5}{e}$. **Calculator** only for a rate in a real setting.',
      textHe: '**בלי מחשבון** כמעט בכל שאלה: השאירו את $e$ ואת ln בתשובה, כמו $-3e^2$ או $\\dfrac{5}{e}$. **מחשבון** רק לקצב שינוי בבעיה מהחיים.',
    },
  },

  // 2 ─ The question before e ──────────────────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'HelpCircle',
    title: 'Slope and Height',
    titleHe: 'שיפוע וגובה',
    ratio: 46,
    content: 'The slope of $y = 2^x$ is always about $0.69 \\times$ its height.\nThe slope of $y = 3^x$ is always about $1.10 \\times$ its height.',
    contentHe: 'השיפוע של $y = 2^x$ הוא תמיד בערך $0.69 \\times$ הגובה שלו.\nהשיפוע של $y = 3^x$ הוא תמיד בערך $1.10 \\times$ הגובה שלו.',
    activity: {
      id: 'act_which_base',
      type: 'predict',
      calc: false,
      prompt: 'Is there a base where the slope is exactly $1 \\times$ the height?',
      promptHe: 'האם יש בסיס שבו השיפוע שווה בדיוק פי 1 לגובה?',
      options: [
        { val: 'between', name: 'Yes, a base between 2 and 3', nameHe: 'כן, בסיס בין 2 ל-3' },
        { val: 'above', name: 'Yes, a base above 3', nameHe: 'כן, בסיס גדול מ-3' },
        { val: 'none', name: 'No: the slope is never equal to the height', nameHe: 'לא: השיפוע אף פעם לא שווה לגובה' },
      ],
      correct: 'between',
      explain: 'The multiplier grows with the base: $0.69$ for 2, $1.10$ for 3. It is exactly 1 for $e \\approx 2.718$. So the slope of $y = e^x$ is $e^x$ itself.',
      explainHe: 'המכפיל גדל עם הבסיס: $0.69$ עבור 2, $1.10$ עבור 3. הוא בדיוק 1 עבור $e \\approx 2.718$. לכן השיפוע של $y = e^x$ הוא $e^x$ עצמו.',
    },
  },

  // 3 ─ (eˣ)′ = eˣ ─────────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Spline',
    title: 'The Derivative of eˣ',
    titleHe: 'הנגזרת של eˣ',
    ratio: 46,
    inlineSvg: E_TANGENTS_EN,
    inlineSvgHe: E_TANGENTS_HE,
    notes: [
      { tone: 'write', head: 'The derivative of eˣ', headHe: 'הנגזרת של eˣ', text: "$(e^x)' = e^x$\nThe slope at every point equals the height.", textHe: "$(e^x)' = e^x$\nהשיפוע בכל נקודה שווה לגובה." },
    ],
    check: {
      id: 'chk_slope_height',
      calc: false,
      q: 'On $y = e^x$, what is the slope at $x = \\ln 5$?',
      qHe: 'על $y = e^x$, מהו השיפוע ב-$x = \\ln 5$?',
      options: [
        { val: 'A', text: '${5}$' },
        { val: 'B', text: '${\\ln 5}$' },
        { val: 'C', text: '${e^5}$' },
      ],
      correct: 'A',
      expEn: 'The slope equals the height: $e^{\\ln 5} = 5$. B is the $x$-value, not the height; C reads $e^{\\ln 5}$ as $e^5$.',
      expHe: 'השיפוע שווה לגובה: $e^{\\ln 5} = 5$. B הוא ערך ה-$x$, לא הגובה; C קורא את $e^{\\ln 5}$ כ-$e^5$.',
    },
  },

  // 4 ─ The chain rule with e ──────────────────────────────────────────────
  {
    layout: 'split',
    accent: BLUE,
    icon: 'Link',
    title: 'e to a Function',
    titleHe: 'e בחזקת פונקציה',
    ratio: 42,
    content: "$(e^{3x})' = 3e^{3x}$\n$(e^{x^2})' = 2x\\,e^{x^2}$\n✗ $(e^{x^2})' = x^2e^{x^2 - 1}$ | not the power rule: the power stays up",
    contentHe: "$(e^{3x})' = 3e^{3x}$\n$(e^{x^2})' = 2x\\,e^{x^2}$\n✗ $(e^{x^2})' = x^2e^{x^2 - 1}$ | זה לא כלל החזקה: החזקה לא יורדת",
    notes: [
      { tone: 'write', head: 'The chain rule with e', headHe: 'כלל השרשרת עם e', text: "$(e^{g(x)})' = g'(x)\\,e^{g(x)}$\nThe same power of $e$, times the derivative of the power.", textHe: "$(e^{g(x)})' = g'(x)\\,e^{g(x)}$\nאותה חזקה של $e$, כפול הנגזרת של החזקה." },
    ],
    activity: {
      id: 'act_chain',
      type: 'fill',
      prompt: 'Type each derivative. Type $e^{5x}$ as e^(5x).',
      promptHe: 'הקלידו כל נגזרת. את $e^{5x}$ מקלידים e^(5x).',
      lines: [
        { deriv: 'e^(5x)', show: '5e^(5x)' },
        { deriv: 'e^(1 - 2x)', show: '-2e^(1 - 2x)' },
        { deriv: 'e^(x^2 + 3x)', show: '(2x + 3)e^(x^2 + 3x)' },
        { deriv: '4e^(x/2)', show: '2e^(x/2)' },
      ],
      explain: '**b** the power $1 - 2x$ has derivative $-2$. **c** the power $x^2 + 3x$ has derivative $2x + 3$. **d** $4 \\cdot \\tfrac12 = 2$.',
      explainHe: 'ב-**b**: לחזקה $1 - 2x$ יש נגזרת $-2$. ב-**c**: לחזקה $x^2 + 3x$ יש נגזרת $2x + 3$. ב-**d**: $4 \\cdot \\tfrac12 = 2$.',
    },
  },

  // 5 ─ The product rule with e ────────────────────────────────────────────
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'Combine',
    title: 'A Product with e',
    titleHe: 'מכפלה עם e',
    ratio: 46,
    content: "$f(x) = (x^2 - 3)e^x$\n$f'(x) = 2x \\cdot e^x + (x^2 - 3)e^x$\n$f'(x) = e^x(x^2 + 2x - 3)$",
    notes: [
      { tone: 'write', head: 'Product', headHe: 'מכפלה', text: "$(uv)' = u'v + uv'$\nThen take the power of $e$ out as a common factor.", textHe: "$(uv)' = u'v + uv'$\nאחר כך מוציאים את החזקה של $e$ כגורם משותף." },
    ],
    check: {
      id: 'chk_product',
      calc: false,
      q: 'Differentiate $f(x) = xe^{-2x}$.',
      qHe: 'גזרו את $f(x) = xe^{-2x}$.',
      options: [
        { val: 'A', text: '${e^{-2x}(1 - 2x)}$' },
        { val: 'B', text: '${-2e^{-2x}}$' },
        { val: 'C', text: '${e^{-2x}(1 + 2x)}$' },
      ],
      correct: 'A',
      expEn: "$f'(x) = 1 \\cdot e^{-2x} + x \\cdot (-2e^{-2x}) = e^{-2x}(1 - 2x)$. B multiplies the two derivatives; C loses the minus from the power.",
      expHe: "$f'(x) = 1 \\cdot e^{-2x} + x \\cdot (-2e^{-2x}) = e^{-2x}(1 - 2x)$. B כופל את שתי הנגזרות; C מאבד את המינוס מהחזקה.",
    },
  },

  // 6 ─ Quotients, and your turn ───────────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'PenLine',
    eyebrow: 'Your turn',
    eyebrowHe: 'תורכם',
    title: 'Products and Quotients',
    titleHe: 'מכפלות ומנות',
    content: "$\\left(\\dfrac{e^x}{x}\\right)' = \\dfrac{e^x \\cdot x - e^x \\cdot 1}{x^2} = \\dfrac{e^x(x - 1)}{x^2}$",
    activity: {
      id: 'act_product_quotient',
      type: 'fill',
      prompt: 'Work each in your notebook. Type the derivative. A fraction: put the top and the bottom in brackets.',
      promptHe: 'פתרו כל אחד במחברת. הקלידו את הנגזרת. שבר: שימו את המונה ואת המכנה בסוגריים.',
      lines: [
        { deriv: '(x + 1)e^x', show: 'e^x(x + 2)' },
        { deriv: 'x^2 e^(-x)', show: 'e^(-x)(2x - x^2)' },
        { deriv: 'e^(2x)/(x - 1)', show: 'e^(2x)(2x - 3)/(x - 1)^2' },
      ],
      explain: '**a** $e^x + (x + 1)e^x$. **b** $2xe^{-x} - x^2e^{-x}$. **c** the top is $2e^{2x}(x - 1) - e^{2x} = e^{2x}(2x - 3)$.',
      explainHe: 'ב-**a**: $e^x + (x + 1)e^x$. ב-**b**: $2xe^{-x} - x^2e^{-x}$. ב-**c**: המונה הוא $2e^{2x}(x - 1) - e^{2x} = e^{2x}(2x - 3)$.',
    },
  },

  // 7 ─ Other bases ────────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Superscript',
    title: 'Other Bases',
    titleHe: 'בסיסים אחרים',
    ratio: 46,
    content: "$2^x = e^{x\\ln 2}$\n$(2^x)' = \\ln 2 \\cdot e^{x\\ln 2} = 2^x\\ln 2$",
    notes: [
      { tone: 'write', head: 'aˣ', headHe: 'aˣ', text: "$(a^x)' = a^x\\ln a$\n$(a^{g(x)})' = g'(x)\\,a^{g(x)}\\ln a$", textHe: "$(a^x)' = a^x\\ln a$\n$(a^{g(x)})' = g'(x)\\,a^{g(x)}\\ln a$", eg: '$\\ln 2 \\approx 0.69$ and $\\ln 3 \\approx 1.10$: the multipliers from the second slide.', egHe: '$\\ln 2 \\approx 0.69$ ו-$\\ln 3 \\approx 1.10$: המכפילים מהשקופית השנייה.' },
    ],
    check: {
      id: 'chk_other_base',
      calc: false,
      q: 'Differentiate $f(x) = 3^{2x}$.',
      qHe: 'גזרו את $f(x) = 3^{2x}$.',
      options: [
        { val: 'A', text: '${2 \\cdot 3^{2x}\\ln 3}$' },
        { val: 'B', text: '${2x \\cdot 3^{2x - 1}}$' },
        { val: 'C', text: '${2 \\cdot 3^{2x}}$' },
      ],
      correct: 'A',
      expEn: 'The derivative of the power, times the same power, times $\\ln 3$. B treats $3^{2x}$ like $x^n$; C leaves out $\\ln 3$.',
      expHe: 'הנגזרת של החזקה, כפול אותה חזקה, כפול $\\ln 3$. B מתייחס ל-$3^{2x}$ כמו ל-$x^n$; C משמיט את $\\ln 3$.',
    },
  },

  // 8 ─ The question before the sign rule ──────────────────────────────────
  {
    layout: 'split',
    accent: PINK,
    icon: 'HelpCircle',
    title: 'Where Is It Zero?',
    titleHe: 'איפה זה מתאפס?',
    content: '$$e^x(x^2 - 4) = 0$$',
    activity: {
      id: 'act_where_zero',
      type: 'predict',
      calc: false,
      prompt: 'Where is it zero?',
      promptHe: 'איפה זה מתאפס?',
      options: [
        { val: 'two', name: '${x = 2}$ and ${x = -2}$ only', nameHe: '${x = 2}$ ו-${x = -2}$ בלבד' },
        { val: 'zero', name: '${x = \\pm 2}$, and ${x = 0}$ as well', nameHe: '${x = \\pm 2}$, וגם ${x = 0}$' },
        { val: 'far', name: '${x = \\pm 2}$, and far to the left, where ${e^x = 0}$', nameHe: '${x = \\pm 2}$, וגם רחוק משמאל, איפה ש-${e^x = 0}$' },
      ],
      correct: 'two',
      explain: '$e^x$ is never 0, not even far to the left: it only gets close. And $e^0 = 1$. So only $x^2 - 4$ can be 0.',
      explainHe: '$e^x$ אף פעם לא 0, גם לא רחוק משמאל: הוא רק מתקרב. ו-$e^0 = 1$. לכן רק $x^2 - 4$ יכול להתאפס.',
    },
  },

  // 9 ─ The sign of f′ and the extreme points ──────────────────────────────
  {
    layout: 'split',
    accent: BLUE,
    icon: 'Mountain',
    title: 'Extreme Points',
    titleHe: 'נקודות קיצון',
    ratio: 50,
    content: `$f(x) = xe^x$, $f'(x) = e^x(x + 1)$\n$$${XEX_TABLE}$$`,
    notes: [
      { tone: 'write', head: 'The sign of f′', headHe: "הסימן של f′", text: "$e^{(\\ldots)} > 0$ always, so the sign of $f'$ is the sign of the other factor. Make a sign table.", textHe: "$e^{(\\ldots)} > 0$ תמיד, ולכן הסימן של $f'$ הוא הסימן של הגורם השני. בונים טבלת סימנים." },
    ],
    check: {
      id: 'chk_extreme',
      calc: false,
      q: 'What is the extreme point of $f(x) = xe^x$?',
      qHe: 'מהי נקודת הקיצון של $f(x) = xe^x$?',
      options: [
        { val: 'A', text: 'min ${\\left(-1, -\\dfrac{1}{e}\\right)}$', textHe: 'מינימום ${\\left(-1, -\\dfrac{1}{e}\\right)}$' },
        { val: 'B', text: 'max ${\\left(-1, -\\dfrac{1}{e}\\right)}$', textHe: 'מקסימום ${\\left(-1, -\\dfrac{1}{e}\\right)}$' },
        { val: 'C', text: 'min ${(-1, -e)}$', textHe: 'מינימום ${(-1, -e)}$' },
      ],
      correct: 'A',
      expEn: '$f\'$ goes from $-$ to $+$: down, then up, a minimum. $f(-1) = -1 \\cdot e^{-1} = -\\dfrac{1}{e}$. B reads the table the wrong way; C takes $e^{-1}$ as $e$.',
      expHe: '$f\'$ עובר מ-$-$ ל-$+$: יורדת ואז עולה, מינימום. $f(-1) = -1 \\cdot e^{-1} = -\\dfrac{1}{e}$. B קורא את הטבלה הפוך; C לוקח את $e^{-1}$ כ-$e$.',
    },
  },

  // 10 ─ Your turn: extreme points ─────────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'PenLine',
    eyebrow: 'Your turn',
    eyebrowHe: 'תורכם',
    title: 'Extreme Points',
    titleHe: 'נקודות קיצון',
    activity: {
      id: 'act_points',
      type: 'fill',
      prompt: 'Make a sign table in your notebook. Type each point exactly, like -3e^2 or 5/e.',
      promptHe: 'בנו טבלת סימנים במחברת. הקלידו כל נקודה בדיוק, כמו -3e^2 או 5/e.',
      lines: [
        { point: '(x - 3)e^x', type: 'min', at: '2', y: '-e^2' },
        { point: 'x e^(-x)', type: 'max', at: '1', y: '1/e' },
        { point: 'x^2 e^(-x)', type: 'max', at: '2', y: '4/e^2' },
      ],
      explain: "**a** $f'(x) = e^x(x - 2)$. **b** $f'(x) = e^{-x}(1 - x)$. **c** $f'(x) = e^{-x}x(2 - x)$: $x = 0$ is a minimum too, at $(0, 0)$.",
      explainHe: "ב-**a**: $f'(x) = e^x(x - 2)$. ב-**b**: $f'(x) = e^{-x}(1 - x)$. ב-**c**: $f'(x) = e^{-x}x(2 - x)$: גם $x = 0$ הוא מינימום, ב-$(0, 0)$.",
    },
  },

  // 11 ─ eˣ beats any power ────────────────────────────────────────────────
  {
    layout: 'split',
    accent: RED,
    icon: 'Infinity',
    title: 'eˣ Beats Any Power',
    titleHe: 'eˣ גוברת על כל חזקה',
    ratio: 44,
    notes: [
      { tone: 'write', head: 'At the ends', headHe: 'בקצוות', text: 'As $x \\to \\infty$, $e^x$ grows faster than any power of $x$.\nSo $x^ne^{-x} \\to 0$ as $x \\to \\infty$, and $x^ne^x \\to 0$ as $x \\to -\\infty$.', textHe: 'כש-$x \\to \\infty$, $e^x$ גדלה מהר יותר מכל חזקה של $x$.\nלכן $x^ne^{-x} \\to 0$ כש-$x \\to \\infty$, ו-$x^ne^x \\to 0$ כש-$x \\to -\\infty$.' },
    ],
    activity: {
      id: 'act_ends',
      type: 'sort',
      calc: false,
      prompt: 'Where does each one go? Sort the six.',
      promptHe: 'לאן כל אחד שואף? מיינו את השש.',
      bins: [
        { id: 'zero', name: '$\\to 0$', nameHe: '$\\to 0$' },
        { id: 'up', name: '$\\to \\infty$', nameHe: '$\\to \\infty$' },
        { id: 'down', name: '$\\to -\\infty$', nameHe: '$\\to -\\infty$' },
      ],
      cards: [
        { id: 'e1', name: '${x^3e^x}$ as ${x \\to -\\infty}$', nameHe: '${x^3e^x}$ כש-${x \\to -\\infty}$', bin: 'zero' },
        { id: 'e2', name: '${x^2e^{-x}}$ as ${x \\to \\infty}$', nameHe: '${x^2e^{-x}}$ כש-${x \\to \\infty}$', bin: 'zero' },
        { id: 'e3', name: '${\\dfrac{e^x}{x}}$ as ${x \\to \\infty}$', nameHe: '${\\dfrac{e^x}{x}}$ כש-${x \\to \\infty}$', bin: 'up' },
        { id: 'e4', name: '${x^2e^{-x}}$ as ${x \\to -\\infty}$', nameHe: '${x^2e^{-x}}$ כש-${x \\to -\\infty}$', bin: 'up' },
        { id: 'e5', name: '${(1 - x)e^x}$ as ${x \\to \\infty}$', nameHe: '${(1 - x)e^x}$ כש-${x \\to \\infty}$', bin: 'down' },
        { id: 'e6', name: '${xe^{-x}}$ as ${x \\to -\\infty}$', nameHe: '${xe^{-x}}$ כש-${x \\to -\\infty}$', bin: 'down' },
      ],
      explain: 'When the $e$ part goes to 0, it wins: the product goes to 0. When it grows, it wins too: then only the sign is left to decide. ${(1 - x)e^x}$: ${1 - x < 0}$ for large $x$.',
      explainHe: 'כשהחלק של $e$ שואף ל-0, הוא מנצח: המכפלה שואפת ל-0. כשהוא גדל, הוא מנצח גם כן: אז נשאר רק לקבוע את הסימן. ${(1 - x)e^x}$: ${1 - x < 0}$ עבור $x$ גדול.',
    },
  },

  // 12 ─ Asymptotes ────────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'MoveHorizontal',
    title: 'Asymptotes',
    titleHe: 'אסימפטוטות',
    ratio: 46,
    content: '$(x - 2)e^x \\to 0$ as $x \\to -\\infty$: the asymptote $y = 0$.\n$\\dfrac{e^x}{x - 1}$: the bottom is 0 at $x = 1$, the asymptote $x = 1$.',
    contentHe: '$(x - 2)e^x \\to 0$ כש-$x \\to -\\infty$: האסימפטוטה $y = 0$.\n$\\dfrac{e^x}{x - 1}$: המכנה מתאפס ב-$x = 1$, האסימפטוטה $x = 1$.',
    notes: [
      { tone: 'write', head: 'Asymptotes', headHe: 'אסימפטוטות', text: 'Horizontal: what $f(x)$ goes to as $x \\to \\pm\\infty$.\nVertical: where a bottom is 0 and the top is not.', textHe: 'אופקית: לאן $f(x)$ שואפת כש-$x \\to \\pm\\infty$.\nאנכית: איפה שהמכנה מתאפס והמונה לא.' },
    ],
    check: {
      id: 'chk_asymptotes',
      calc: false,
      q: 'What are the asymptotes of $f(x) = \\dfrac{6}{e^x + 2}$?',
      qHe: 'מהן האסימפטוטות של $f(x) = \\dfrac{6}{e^x + 2}$?',
      options: [
        { val: 'A', text: '${y = 0}$ and ${y = 3}$', textHe: '${y = 0}$ ו-${y = 3}$' },
        { val: 'B', text: '${y = 3}$ and ${x = -\\ln 2}$', textHe: '${y = 3}$ ו-${x = -\\ln 2}$' },
        { val: 'C', text: '${y = 0}$ only', textHe: '${y = 0}$ בלבד' },
      ],
      correct: 'A',
      expEn: 'As $x \\to -\\infty$, $e^x \\to 0$, so $f \\to \\tfrac62 = 3$. As $x \\to \\infty$, the bottom grows: $f \\to 0$. $e^x + 2$ is never 0, so there is no vertical asymptote: B looks for a bottom of 0, but $e^x = -2$ has no solution. C looks at one end only.',
      expHe: 'כש-$x \\to -\\infty$, $e^x \\to 0$, ולכן $f \\to \\tfrac62 = 3$. כש-$x \\to \\infty$, המכנה גדל: $f \\to 0$. $e^x + 2$ אף פעם לא 0, ולכן אין אסימפטוטה אנכית: B מחפש מכנה 0, אבל ל-$e^x = -2$ אין פתרון. C מסתכל רק על קצה אחד.',
    },
  },

  // 13 ─ Investigating a function ──────────────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'LineChart',
    title: 'Investigating a Function',
    titleHe: 'חקירת פונקציה',
    ratio: 46,
    inlineSvg: SKETCH_EN,
    inlineSvgHe: SKETCH_HE,
    content: "${f(x) = (x - 2)e^x}$, ${f'(x) = e^x(x - 1)}$",
    notes: [
      { tone: 'write', head: 'Investigating a function', headHe: 'חקירת פונקציה', text: "**1.** Domain.\n**2.** Where it meets the axes.\n**3.** $f'(x) = 0$, the sign table, max and min.\n**4.** Asymptotes.\n**5.** Sketch.", textHe: "**1.** תחום הגדרה.\n**2.** חיתוך עם הצירים.\n**3.** $f'(x) = 0$, טבלת סימנים, מקסימום ומינימום.\n**4.** אסימפטוטות.\n**5.** סקיצה." },
    ],
    activity: {
      id: 'act_investigate_order',
      type: 'predict',
      calc: false,
      prompt: 'Mr Bowen found the minimum $(1, -e)$. Why does the curve cross the $x$-axis only once?',
      promptHe: 'מר בואן מצא את המינימום $(1, -e)$. למה העקומה חותכת את ציר ה-$x$ רק פעם אחת?',
      options: [
        { val: 'zero', name: '${f(x) = 0}$ only when ${x - 2 = 0}$', nameHe: '${f(x) = 0}$ רק כש-${x - 2 = 0}$' },
        { val: 'min', name: 'A curve with one minimum always crosses once', nameHe: 'עקומה עם מינימום אחד תמיד חותכת פעם אחת' },
        { val: 'asym', name: 'Because of the asymptote ${y = 0}$', nameHe: 'בגלל האסימפטוטה ${y = 0}$' },
      ],
      correct: 'zero',
      explain: '$e^x$ is never 0, so $(x - 2)e^x = 0$ only at $x = 2$. On the left the curve gets close to $y = 0$ but never reaches it. A curve with one minimum can cross twice, like $x^2 - 1$.',
      explainHe: '$e^x$ אף פעם לא 0, ולכן $(x - 2)e^x = 0$ רק ב-$x = 2$. משמאל העקומה מתקרבת ל-$y = 0$ אבל לא מגיעה. עקומה עם מינימום אחד יכולה לחתוך פעמיים, כמו $x^2 - 1$.',
    },
  },

  // 14 ─ f(x) = k ──────────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: PINK,
    icon: 'Target',
    title: 'How Many Solutions?',
    titleHe: 'כמה פתרונות?',
    ratio: 46,
    inlineSvg: SKETCH_K_EN,
    inlineSvgHe: SKETCH_K_HE,
    check: {
      id: 'chk_k',
      calc: false,
      q: 'For which $k$ does $(x - 2)e^x = k$ have exactly two solutions?',
      qHe: 'לאילו ערכי $k$ למשוואה $(x - 2)e^x = k$ יש בדיוק שני פתרונות?',
      options: [
        { val: 'A', text: '${-e < k < 0}$' },
        { val: 'B', text: '${k > -e}$' },
        { val: 'C', text: '${-2 < k < 0}$' },
      ],
      correct: 'A',
      expEn: 'A level line $y = k$ meets the curve twice only between the minimum, $-e$, and the asymptote, $0$. Above 0 it meets the curve once, so B is too wide. C stops at the $y$-intercept, but lines between $-e$ and $-2$ also meet it twice.',
      expHe: 'קו אופקי $y = k$ פוגש את העקומה פעמיים רק בין המינימום, $-e$, לבין האסימפטוטה, $0$. מעל 0 הוא פוגש אותה פעם אחת, ולכן B רחב מדי. C עוצר בחיתוך עם ציר ה-$y$, אבל גם קווים בין $-e$ ל-$-2$ פוגשים אותה פעמיים.',
    },
  },

  // 15 ─ Tangents ──────────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: BLUE,
    icon: 'Spline',
    title: 'Tangents',
    titleHe: 'משיקים',
    ratio: 44,
    content: "$y = e^{2x}$ at $x = 0$: $f(0) = 1$, $f'(0) = 2$\n$y - 1 = 2(x - 0)$, so $y = 2x + 1$",
    contentHe: "$y = e^{2x}$ ב-$x = 0$: $f(0) = 1$, $f'(0) = 2$\n$y - 1 = 2(x - 0)$, ולכן $y = 2x + 1$",
    notes: [
      { tone: 'write', head: 'The tangent at x = a', headHe: 'המשיק ב-x = a', text: "$y - f(a) = f'(a)(x - a)$", textHe: "$y - f(a) = f'(a)(x - a)$" },
    ],
    activity: {
      id: 'act_tangents',
      type: 'fill',
      prompt: 'Type each tangent as y = … Keep e and ln in, like 3e x - 4.',
      promptHe: 'הקלידו כל משיק כ-y = … השאירו את e ו-ln, למשל 3e x - 4.',
      lines: [
        { tangent: 'x e^x', at: '1', show: '2e x - e' },
        { tangent: 'e^(-x)', at: '0', show: '-x + 1' },
        { tangent: '2^x', at: '0', show: 'x ln 2 + 1' },
      ],
      explain: "**a** $f(1) = e$, $f'(x) = e^x(x + 1)$, $f'(1) = 2e$. **b** $f'(0) = -1$. **c** $f'(0) = 2^0\\ln 2 = \\ln 2$.",
      explainHe: "ב-**a**: $f(1) = e$, $f'(x) = e^x(x + 1)$, $f'(1) = 2e$. ב-**b**: $f'(0) = -1$. ב-**c**: $f'(0) = 2^0\\ln 2 = \\ln 2$.",
    },
  },

  // 16 ─ A tangent through the origin ──────────────────────────────────────
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'Crosshair',
    eyebrow: 'Challenge',
    eyebrowHe: 'אתגר',
    title: 'Through the Origin',
    titleHe: 'דרך ראשית הצירים',
    ratio: 46,
    content: 'A tangent to $y = e^{2x}$ touches the curve at $x = a$ and passes through $(0, 0)$.',
    contentHe: 'משיק ל-$y = e^{2x}$ נוגע בעקומה ב-$x = a$ ועובר דרך $(0, 0)$.',
    check: {
      id: 'chk_origin',
      calc: false,
      q: 'What is $a$?',
      qHe: 'מהו $a$?',
      options: [
        { val: 'A', text: '${a = \\tfrac12}$' },
        { val: 'B', text: '${a = 0}$' },
        { val: 'C', text: '${a = 2}$' },
      ],
      correct: 'A',
      expEn: 'The tangent is $y - e^{2a} = 2e^{2a}(x - a)$. Put in $(0, 0)$: $-e^{2a} = -2ae^{2a}$. Divide by $e^{2a}$, never 0: $2a = 1$. B: the tangent at 0 is $y = 2x + 1$, which misses the origin.',
      expHe: 'המשיק הוא $y - e^{2a} = 2e^{2a}(x - a)$. מציבים $(0, 0)$: $-e^{2a} = -2ae^{2a}$. מחלקים ב-$e^{2a}$, שאף פעם לא 0: $2a = 1$. B: המשיק ב-0 הוא $y = 2x + 1$, שלא עובר דרך הראשית.',
    },
  },

  // 17 ─ Rate of change ────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Activity',
    title: 'Rate of Change',
    titleHe: 'קצב שינוי',
    ratio: 46,
    notes: [
      { tone: 'write', head: 'Rate of change', headHe: 'קצב שינוי', text: "$N = Ae^{kt}$ gives $N'(t) = kAe^{kt} = kN$.\nThe rate is $k$ times the amount. $N' < 0$: it is falling.", textHe: "$N = Ae^{kt}$ נותן $N'(t) = kAe^{kt} = kN$.\nהקצב הוא $k$ כפול הכמות. $N' < 0$: היא יורדת." },
    ],
    check: {
      id: 'chk_rate',
      calc: true,
      q: 'A medicine in the blood: $C = 60e^{-0.25t}$ mg, $t$ hours after a dose. How fast is $C$ changing at $t = 2$?',
      qHe: 'תרופה בדם: $C = 60e^{-0.25t}$ מ"ג, $t$ שעות אחרי מנה. באיזה קצב $C$ משתנה ב-$t = 2$?',
      options: [
        { val: 'A', text: `falling at ${sf(-RATE2)} mg per hour`, textHe: `יורד ב-${sf(-RATE2)} מ"ג לשעה` },
        { val: 'B', text: `falling at ${sf(60 * Math.exp(-0.5))} mg per hour`, textHe: `יורד ב-${sf(60 * Math.exp(-0.5))} מ"ג לשעה` },
        { val: 'C', text: 'falling at 15 mg per hour', textHe: 'יורד ב-15 מ"ג לשעה' },
      ],
      correct: 'A',
      expEn: `$C'(t) = -0.25 \\cdot 60e^{-0.25t} = -15e^{-0.25t}$, so $C'(2) = -15e^{-0.5} = ${sf(RATE2)}$. B is the amount $C(2)$, not its rate; C is the rate at $t = 0$.`,
      expHe: `$C'(t) = -0.25 \\cdot 60e^{-0.25t} = -15e^{-0.25t}$, ולכן $C'(2) = -15e^{-0.5} = ${sf(RATE2)}$. B היא הכמות $C(2)$, לא הקצב שלה; C הוא הקצב ב-$t = 0$.`,
    },
  },

  // 18 ─ Done ──────────────────────────────────────────────────────────────
  {
    layout: 'hero',
    color: GREEN,
    icon: 'CheckCircle2',
    title: 'Lesson Complete!',
    titleHe: 'השיעור הסתיים!',
    subtitle: 'Now practise: **Differentiate**, **Investigate**, **Tangents** and **Bagrut challenge**. Then the quiz.',
    subtitleHe: 'עכשיו תרגלו: **גזירה**, **חקירה**, **משיקים** ו**אתגר בגרות**. אחר כך הבוחן.',
  },
];

// Number the "Write this down" boxes and put the counts on the title slide (as Units 1 and 2).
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
