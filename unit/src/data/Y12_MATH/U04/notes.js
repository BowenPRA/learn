// unit/src/data/Y12_MATH/U04/notes.js
// Year 12 Maths Unit 4 — Integrals of Exponential and Log Functions, the self-study lesson
// (7 December 2026; plan shown and approved: "Yes, build it").
//
// The last unit of the track's exponential and log functions, at the level of the 5-unit
// Bagrut: (ln x)′ = 1/x and (ln g)′ = g′/g (Unit 3 left ln x for here, and ∫1/x needs it), a
// log function's domain, asymptote and extreme point, ∫eˣ, ∫e^(ax+b), ∫aˣ, ∫1/x = ln|x|,
// ∫f′/f, ∫f′e^f and ∫f·f′, checking an antiderivative by differentiating it, exact definite
// integrals, the Bagrut's "show that F is an antiderivative" and using it, the area under a
// curve and between two curves, a tangent and the area it cuts off, and a volume of
// revolution. She met integrals, areas and volumes of polynomials in Year 11.
//
// CALCULATOR OR NOT: every question in this lesson is No calculator, with the answer exact
// (ln 3, e/2 − 1, π). A check sets `calc`; a predict or a sort is `calc: false`; a typed
// (`fill`) slide gets it from its lines (utils/expFill.js fillCalc): integral lines are exact.
//
// How it reads (Year 12 Maths 1-3's rules):
// - One orange "Write this down" box per slide at most, numbered by `numbered()`.
// - A line starting ✗ or ✓ is a worked example and gets a red or green strip.
// - Every typed answer is proved by utils/calcFill.js: a derivative's shown form must be
//   the derivative, an antiderivative's must differentiate back to the function, a definite
//   integral's value is integrated numerically. Any antiderivative is accepted, with or
//   without + C; ln(x − 3) for ln|x − 3| is a nudge.
// - English and Hebrew (meta.hebrew): every string has a …He twin; maths stays as it is.
//   Worked examples use Mr Bowen, never a student's name. Every question is new.
import { LN_CURVE_EN, LN_CURVE_HE, UNDER_EN, UNDER_HE, BETWEEN_EN, BETWEEN_HE, TANGENT_EN, TANGENT_HE, VOLUME_EN, VOLUME_HE } from './diagrams.js';

const ORANGE = '#c2410c';
const TEAL = '#0f766e';
const GREEN = '#4a8b23';
const BLUE = '#1a5fa8';
const PURPLE = '#7c3aed';
const RED = '#e11d48';
const PINK = '#be185d';

const slides = [
  // 1 ─ Title ──────────────────────────────────────────────────────────────
  {
    layout: 'hero',
    color: TEAL,
    icon: 'AreaChart',
    eyebrow: 'Unit 4',
    eyebrowHe: 'יחידה 4',
    title: 'Integrals of Exponential and Log Functions',
    titleHe: 'אינטגרלים של פונקציות מעריכיות ולוגריתמיות',
    compact: true,
    objective: 'Differentiate ln x, integrate eˣ, aˣ, 1/x and f′/f, and find exact areas and volumes.',
    objectiveHe: 'גוזרים את ln x, מוצאים אינטגרלים של eˣ, aˣ, 1/x ו-f′/f, ומחשבים שטחים ונפחים מדויקים.',
    card: {
      icon: 'Calculator',
      badge: 'Exact answers',
      badgeHe: 'תשובות מדויקות',
      text: '**No calculator** in this lesson: leave $e$, ln and $\\pi$ in every answer, like $5 - \\ln 2$ or $\\pi e$.',
      textHe: '**בלי מחשבון** בשיעור הזה: השאירו את $e$, את ln ואת $\\pi$ בכל תשובה, כמו $5 - \\ln 2$ או $\\pi e$.',
    },
  },

  // 2 ─ The question before ln x ───────────────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'HelpCircle',
    title: 'The Missing Power',
    titleHe: 'החזקה החסרה',
    ratio: 46,
    content: '$\\displaystyle\\int x^n\\,dx = \\dfrac{x^{n+1}}{n+1} + C$\n✗ $n = -1$: $\\dfrac{x^0}{0}$ | no answer',
    contentHe: '$\\displaystyle\\int x^n\\,dx = \\dfrac{x^{n+1}}{n+1} + C$\n✗ $n = -1$: $\\dfrac{x^0}{0}$ | אין תשובה',
    activity: {
      id: 'act_missing_power',
      type: 'predict',
      calc: false,
      prompt: 'Which function has the derivative $\\dfrac{1}{x}$?',
      promptHe: 'לאיזו פונקציה יש נגזרת $\\dfrac{1}{x}$?',
      options: [
        { val: 'ln', name: '${\\ln x}$' },
        { val: 'minus', name: '${-\\dfrac{1}{x^2}}$' },
        { val: 'none', name: 'None: no function has it', nameHe: 'אף אחת: אין פונקציה כזאת' },
      ],
      correct: 'ln',
      explain: '$(\\ln x)\' = \\dfrac{1}{x}$: the next slide shows why. $-\\dfrac{1}{x^2}$ is the other way round: it is the derivative OF $\\dfrac{1}{x}$.',
      explainHe: '$(\\ln x)\' = \\dfrac{1}{x}$: השקופית הבאה מראה למה. $-\\dfrac{1}{x^2}$ זה הפוך: זו הנגזרת של $\\dfrac{1}{x}$.',
    },
  },

  // 3 ─ (ln x)′ = 1/x ──────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Spline',
    title: 'The Derivative of ln x',
    titleHe: 'הנגזרת של ln x',
    ratio: 46,
    content: "$e^{\\ln x} = x$\nDifferentiate: $e^{\\ln x} \\cdot (\\ln x)' = 1$\nSo $x \\cdot (\\ln x)' = 1$",
    contentHe: "$e^{\\ln x} = x$\nגוזרים: $e^{\\ln x} \\cdot (\\ln x)' = 1$\nולכן $x \\cdot (\\ln x)' = 1$",
    notes: [
      { tone: 'write', head: 'The derivative of ln', headHe: 'הנגזרת של ln', text: "$(\\ln x)' = \\dfrac{1}{x}$\n$(\\ln g(x))' = \\dfrac{g'(x)}{g(x)}$", textHe: "$(\\ln x)' = \\dfrac{1}{x}$\n$(\\ln g(x))' = \\dfrac{g'(x)}{g(x)}$" },
    ],
    check: {
      id: 'chk_ln3x',
      calc: false,
      q: 'Differentiate $f(x) = \\ln(3x)$.',
      qHe: 'גזרו את $f(x) = \\ln(3x)$.',
      options: [
        { val: 'A', text: '${\\dfrac{1}{x}}$' },
        { val: 'B', text: '${\\dfrac{1}{3x}}$' },
        { val: 'C', text: '${\\dfrac{3}{x}}$' },
      ],
      correct: 'A',
      expEn: 'The inside over itself: $\\dfrac{3}{3x} = \\dfrac{1}{x}$. Or: $\\ln 3x = \\ln 3 + \\ln x$, and $\\ln 3$ is a number. B leaves out the derivative of the inside; C multiplies by 3 but forgets the 3 on the bottom.',
      expHe: 'הנגזרת של הפנימית חלקי הפנימית: $\\dfrac{3}{3x} = \\dfrac{1}{x}$. או: $\\ln 3x = \\ln 3 + \\ln x$, ו-$\\ln 3$ הוא מספר. B משמיט את הנגזרת של הפנימית; C כופל ב-3 אבל שוכח את ה-3 במכנה.',
    },
  },

  // 4 ─ Your turn: derivatives with ln ─────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'PenLine',
    eyebrow: 'Your turn',
    eyebrowHe: 'תורכם',
    title: 'Logs to Differentiate',
    titleHe: 'לוגים לגזירה',
    activity: {
      id: 'act_ln_deriv',
      type: 'fill',
      prompt: 'Work each in your notebook. Type the derivative. A fraction: put the top and the bottom in brackets.',
      promptHe: 'פתרו כל אחד במחברת. הקלידו את הנגזרת. שבר: שימו את המונה ואת המכנה בסוגריים.',
      lines: [
        { deriv: 'ln(5x - 1)', show: '5/(5x - 1)' },
        { deriv: 'x ln x', show: 'ln x + 1' },
        { deriv: '(ln x)/x^2', show: '(1 - 2ln x)/x^3' },
        { deriv: '(ln x)^2', show: '2ln x/x' },
      ],
      explain: '**a** the inside\'s derivative over the inside. **b** product: $1 \\cdot \\ln x + x \\cdot \\dfrac{1}{x}$. **c** quotient: $\\dfrac{\\frac{1}{x} \\cdot x^2 - \\ln x \\cdot 2x}{x^4}$, then divide top and bottom by $x$. **d** chain: $2\\ln x \\cdot \\dfrac{1}{x}$.',
      explainHe: 'ב-**a**: הנגזרת של הפנימית חלקי הפנימית. ב-**b**: מכפלה, $1 \\cdot \\ln x + x \\cdot \\dfrac{1}{x}$. ב-**c**: מנה, $\\dfrac{\\frac{1}{x} \\cdot x^2 - \\ln x \\cdot 2x}{x^4}$, ואז מחלקים מונה ומכנה ב-$x$. ב-**d**: שרשרת, $2\\ln x \\cdot \\dfrac{1}{x}$.',
    },
  },

  // 5 ─ A log function ─────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: BLUE,
    icon: 'LineChart',
    title: 'A Log Function',
    titleHe: 'פונקציה לוגריתמית',
    ratio: 46,
    inlineSvg: LN_CURVE_EN,
    inlineSvgHe: LN_CURVE_HE,
    content: "$f(x) = \\dfrac{\\ln x}{x}$, $f'(x) = \\dfrac{1 - \\ln x}{x^2}$\n$f'(x) = 0$ at $\\ln x = 1$, $x = e$",
    contentHe: "$f(x) = \\dfrac{\\ln x}{x}$, $f'(x) = \\dfrac{1 - \\ln x}{x^2}$\n$f'(x) = 0$ כש-$\\ln x = 1$, $x = e$",
    notes: [
      { tone: 'write', head: 'A log function', headHe: 'פונקציה לוגריתמית', text: 'Domain: where the inside of ln is positive.\nWhere the inside goes to 0, $\\ln \\to -\\infty$: a vertical asymptote.', textHe: 'תחום הגדרה: איפה שהביטוי בתוך ה-ln חיובי.\nאיפה שהביטוי בפנים שואף ל-0, $\\ln \\to -\\infty$: אסימפטוטה אנכית.' },
    ],
    check: {
      id: 'chk_ln_k',
      calc: false,
      q: 'For which $k$ does $\\dfrac{\\ln x}{x} = k$ have exactly two solutions?',
      qHe: 'לאילו ערכי $k$ למשוואה $\\dfrac{\\ln x}{x} = k$ יש בדיוק שני פתרונות?',
      options: [
        { val: 'A', text: '${0 < k < \\dfrac{1}{e}}$' },
        { val: 'B', text: '${k < \\dfrac{1}{e}}$' },
        { val: 'C', text: '${0 < k < e}$' },
      ],
      correct: 'A',
      expEn: 'The maximum is $f(e) = \\dfrac{\\ln e}{e} = \\dfrac{1}{e}$. A level line meets the curve twice only between the asymptote $y = 0$ and the maximum. Below 0 it meets the curve once, so B is too wide; C uses the $x$ of the maximum, not its $y$.',
      expHe: 'המקסימום הוא $f(e) = \\dfrac{\\ln e}{e} = \\dfrac{1}{e}$. קו אופקי פוגש את העקומה פעמיים רק בין האסימפטוטה $y = 0$ למקסימום. מתחת ל-0 הוא פוגש אותה פעם אחת, ולכן B רחב מדי; C משתמש ב-$x$ של המקסימום, לא ב-$y$ שלו.',
    },
  },

  // 6 ─ Integrals of e and aˣ ──────────────────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Sigma',
    title: 'Integrals of e',
    titleHe: 'אינטגרלים של e',
    ratio: 46,
    content: "✗ $\\displaystyle\\int e^{4x}\\,dx = 4e^{4x} + C$ | that is the derivative\n✓ $\\displaystyle\\int e^{4x}\\,dx = \\dfrac{1}{4}e^{4x} + C$ | check: $\\left(\\dfrac{1}{4}e^{4x}\\right)' = e^{4x}$",
    contentHe: "✗ $\\displaystyle\\int e^{4x}\\,dx = 4e^{4x} + C$ | זו הנגזרת\n✓ $\\displaystyle\\int e^{4x}\\,dx = \\dfrac{1}{4}e^{4x} + C$ | בדיקה: $\\left(\\dfrac{1}{4}e^{4x}\\right)' = e^{4x}$",
    notes: [
      { tone: 'write', head: 'Integrals of e and aˣ', headHe: 'אינטגרלים של e ושל aˣ', text: '$\\displaystyle\\int e^{x}\\,dx = e^{x} + C$\n$\\displaystyle\\int e^{ax + b}\\,dx = \\dfrac{1}{a}e^{ax + b} + C$\n$\\displaystyle\\int a^{x}\\,dx = \\dfrac{a^{x}}{\\ln a} + C$', textHe: '$\\displaystyle\\int e^{x}\\,dx = e^{x} + C$\n$\\displaystyle\\int e^{ax + b}\\,dx = \\dfrac{1}{a}e^{ax + b} + C$\n$\\displaystyle\\int a^{x}\\,dx = \\dfrac{a^{x}}{\\ln a} + C$' },
    ],
    check: {
      id: 'chk_apow',
      calc: false,
      q: 'Find $\\displaystyle\\int 5^{2x}\\,dx$.',
      qHe: 'מצאו את $\\displaystyle\\int 5^{2x}\\,dx$.',
      options: [
        { val: 'A', text: '${\\dfrac{5^{2x}}{2\\ln 5} + C}$' },
        { val: 'B', text: '${2 \\cdot 5^{2x}\\ln 5 + C}$' },
        { val: 'C', text: '${\\dfrac{5^{2x + 1}}{2x + 1} + C}$' },
      ],
      correct: 'A',
      expEn: 'Divide by $\\ln 5$, and by the 2 in front of $x$. Check: $\\left(\\dfrac{5^{2x}}{2\\ln 5}\\right)\' = \\dfrac{2 \\cdot 5^{2x}\\ln 5}{2\\ln 5} = 5^{2x}$. B is the derivative; C treats $5^{2x}$ like a power of $x$.',
      expHe: 'מחלקים ב-$\\ln 5$, וב-2 שלפני $x$. בדיקה: $\\left(\\dfrac{5^{2x}}{2\\ln 5}\\right)\' = \\dfrac{2 \\cdot 5^{2x}\\ln 5}{2\\ln 5} = 5^{2x}$. B היא הנגזרת; C מתייחס ל-$5^{2x}$ כמו לחזקה של $x$.',
    },
  },

  // 7 ─ ∫ 1/x = ln|x| ──────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'Divide',
    title: 'One Over x',
    titleHe: 'אחד חלקי x',
    ratio: 46,
    content: "$\\dfrac{1}{x}$ exists for $x < 0$ too.\n$(\\ln(-x))' = \\dfrac{-1}{-x} = \\dfrac{1}{x}$",
    contentHe: "$\\dfrac{1}{x}$ קיימת גם עבור $x < 0$.\n$(\\ln(-x))' = \\dfrac{-1}{-x} = \\dfrac{1}{x}$",
    notes: [
      { tone: 'write', head: 'Integrals of 1/x', headHe: 'אינטגרלים של 1/x', text: '$\\displaystyle\\int \\dfrac{1}{x}\\,dx = \\ln|x| + C$\n$\\displaystyle\\int \\dfrac{1}{ax + b}\\,dx = \\dfrac{1}{a}\\ln|ax + b| + C$', textHe: '$\\displaystyle\\int \\dfrac{1}{x}\\,dx = \\ln|x| + C$\n$\\displaystyle\\int \\dfrac{1}{ax + b}\\,dx = \\dfrac{1}{a}\\ln|ax + b| + C$' },
    ],
    check: {
      id: 'chk_recip',
      calc: false,
      q: 'Find $\\displaystyle\\int \\dfrac{4}{2x - 3}\\,dx$.',
      qHe: 'מצאו את $\\displaystyle\\int \\dfrac{4}{2x - 3}\\,dx$.',
      options: [
        { val: 'A', text: '${2\\ln|2x - 3| + C}$' },
        { val: 'B', text: '${4\\ln|2x - 3| + C}$' },
        { val: 'C', text: '${8\\ln|2x - 3| + C}$' },
      ],
      correct: 'A',
      expEn: '$4 \\cdot \\dfrac{1}{2}\\ln|2x - 3|$: divide by the 2 in front of $x$. B forgets to divide; C multiplies by it.',
      expHe: '$4 \\cdot \\dfrac{1}{2}\\ln|2x - 3|$: מחלקים ב-2 שלפני $x$. B שוכח לחלק; C כופל בו.',
    },
  },

  // 8 ─ Your turn: antiderivatives ─────────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'PenLine',
    eyebrow: 'Your turn',
    eyebrowHe: 'תורכם',
    title: 'Integrate',
    titleHe: 'מצאו אינטגרל',
    activity: {
      id: 'act_integrate',
      type: 'fill',
      prompt: 'Type an antiderivative. Type an absolute value with bars, like ln|x + 7|.',
      promptHe: 'הקלידו פונקציה קדומה. ערך מוחלט מקלידים עם קווים, כמו ln|x + 7|.',
      lines: [
        { integ: 'e^(-2x)', show: '-e^(-2x)/2' },
        { integ: '3^x', show: '3^x/ln 3' },
        { integ: '6/(3 - x)', show: '-6ln|3 - x|' },
        { integ: '(x + 2)/x', show: 'x + 2ln|x|' },
      ],
      explain: '**a** divide by $-2$. **b** divide by $\\ln 3$. **c** the inside $3 - x$ has derivative $-1$: divide by it. **d** split it first: $\\dfrac{x + 2}{x} = 1 + \\dfrac{2}{x}$.',
      explainHe: 'ב-**a**: מחלקים ב-$-2$. ב-**b**: מחלקים ב-$\\ln 3$. ב-**c**: לביטוי הפנימי $3 - x$ יש נגזרת $-1$: מחלקים בה. ב-**d**: קודם מפרקים: $\\dfrac{x + 2}{x} = 1 + \\dfrac{2}{x}$.',
    },
  },

  // 9 ─ The question before f′/f ───────────────────────────────────────────
  {
    layout: 'split',
    accent: PINK,
    icon: 'HelpCircle',
    title: 'Is It ln?',
    titleHe: 'האם זה ln?',
    content: '$$\\int \\dfrac{2x}{x^2 + 1}\\,dx$$',
    activity: {
      id: 'act_is_it_ln',
      type: 'predict',
      calc: false,
      prompt: 'Mr Bowen says it is $\\ln(x^2 + 1) + C$. Is he right?',
      promptHe: 'מר בואן אומר שזה $\\ln(x^2 + 1) + C$. האם הוא צודק?',
      options: [
        { val: 'yes', name: 'Yes: the top is the derivative of the bottom', nameHe: 'כן: המונה הוא הנגזרת של המכנה' },
        { val: 'no', name: 'No: the bottom is not ${x}$, so it is not ln', nameHe: 'לא: המכנה הוא לא ${x}$, ולכן זה לא ln' },
        { val: 'times', name: 'Nearly: it is ${2x\\ln(x^2 + 1)}$', nameHe: 'כמעט: זה ${2x\\ln(x^2 + 1)}$' },
      ],
      correct: 'yes',
      explain: 'Check by differentiating: $(\\ln(x^2 + 1))\' = \\dfrac{2x}{x^2 + 1}$. It works because the top is the derivative of the bottom. No absolute value is needed: $x^2 + 1 > 0$.',
      explainHe: 'בודקים על ידי גזירה: $(\\ln(x^2 + 1))\' = \\dfrac{2x}{x^2 + 1}$. זה עובד כי המונה הוא הנגזרת של המכנה. אין צורך בערך מוחלט: $x^2 + 1 > 0$.',
    },
  },

  // 10 ─ The patterns ───────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: BLUE,
    icon: 'Puzzle',
    title: 'Three Patterns',
    titleHe: 'שלוש תבניות',
    notes: [
      { tone: 'write', head: 'Three patterns', headHe: 'שלוש תבניות', text: "$\\displaystyle\\int \\dfrac{f'(x)}{f(x)}\\,dx = \\ln|f(x)| + C$\n$\\displaystyle\\int f'(x)\\,e^{f(x)}\\,dx = e^{f(x)} + C$\n$\\displaystyle\\int f(x)\\,f'(x)\\,dx = \\dfrac{1}{2}f(x)^2 + C$", textHe: "$\\displaystyle\\int \\dfrac{f'(x)}{f(x)}\\,dx = \\ln|f(x)| + C$\n$\\displaystyle\\int f'(x)\\,e^{f(x)}\\,dx = e^{f(x)} + C$\n$\\displaystyle\\int f(x)\\,f'(x)\\,dx = \\dfrac{1}{2}f(x)^2 + C$", eg: 'Not quite the derivative? Fix the number: $\\displaystyle\\int \\dfrac{x}{x^2 + 1}\\,dx = \\dfrac{1}{2}\\ln(x^2 + 1) + C$.', egHe: 'לא בדיוק הנגזרת? מתקנים את המספר: $\\displaystyle\\int \\dfrac{x}{x^2 + 1}\\,dx = \\dfrac{1}{2}\\ln(x^2 + 1) + C$.' },
    ],
    activity: {
      id: 'act_patterns',
      type: 'fill',
      prompt: 'Which pattern? Type an antiderivative.',
      promptHe: 'איזו תבנית? הקלידו פונקציה קדומה.',
      lines: [
        { integ: 'e^x/(e^x + 1)', show: 'ln(e^x + 1)' },
        { integ: 'x e^(x^2)', show: 'e^(x^2)/2' },
        { integ: '(2x + 3)/(x^2 + 3x)', show: 'ln|x^2 + 3x|' },
        { integ: '(ln x)/x', show: '(ln x)^2/2' },
      ],
      explain: '**a** $f = e^x + 1$, $f\' = e^x$. **b** $f = x^2$, $f\' = 2x$: there is only $x$, so take half. **c** the top is the derivative of the bottom. **d** $f = \\ln x$, $f\' = \\dfrac{1}{x}$: the third pattern.',
      explainHe: 'ב-**a**: $f = e^x + 1$, $f\' = e^x$. ב-**b**: $f = x^2$, $f\' = 2x$: יש רק $x$, ולכן לוקחים חצי. ב-**c**: המונה הוא הנגזרת של המכנה. ב-**d**: $f = \\ln x$, $f\' = \\dfrac{1}{x}$: התבנית השלישית.',
    },
  },

  // 11 ─ Right or wrong ────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: RED,
    icon: 'ListChecks',
    title: 'Right or Wrong?',
    titleHe: 'נכון או לא נכון?',
    ratio: 44,
    notes: [
      { tone: 'write', head: 'Check by differentiating', headHe: 'בודקים על ידי גזירה', text: "$\\displaystyle\\int f(x)\\,dx = F(x) + C$ is right when $F'(x) = f(x)$.", textHe: "$\\displaystyle\\int f(x)\\,dx = F(x) + C$ נכון כאשר $F'(x) = f(x)$." },
    ],
    activity: {
      id: 'act_right_wrong',
      type: 'sort',
      calc: false,
      prompt: 'Differentiate each answer in your head. Sort the six.',
      promptHe: 'גזרו כל תשובה בראש. מיינו את השש.',
      bins: [
        { id: 'right', name: 'Right', nameHe: 'נכון' },
        { id: 'wrong', name: 'Wrong', nameHe: 'לא נכון' },
      ],
      cards: [
        { id: 'r1', name: '${\\int e^{-x}\\,dx = -e^{-x} + C}$', bin: 'right' },
        { id: 'r2', name: '${\\int \\dfrac{3x^2}{x^3 + 1}\\,dx = \\ln|x^3 + 1| + C}$', bin: 'right' },
        { id: 'r3', name: '${\\int \\dfrac{1}{x\\ln x}\\,dx = \\ln|\\ln x| + C}$', bin: 'right' },
        { id: 'w1', name: '${\\int e^{x^2}\\,dx = \\dfrac{e^{x^2}}{2x} + C}$', bin: 'wrong' },
        { id: 'w2', name: '${\\int \\ln x\\,dx = \\dfrac{1}{x} + C}$', bin: 'wrong' },
        { id: 'w3', name: '${\\int \\dfrac{1}{x^2}\\,dx = \\ln x^2 + C}$', bin: 'wrong' },
      ],
      explain: '$\\left(\\ln|\\ln x|\\right)\' = \\dfrac{1/x}{\\ln x}$: right. Dividing by $2x$ only works when it is a number, so $\\int e^{x^2}\\,dx$ is wrong. $\\dfrac{1}{x}$ is the derivative of $\\ln x$, not its integral. $\\int \\dfrac{1}{x^2}\\,dx = -\\dfrac{1}{x} + C$, by the power rule.',
      explainHe: '$\\left(\\ln|\\ln x|\\right)\' = \\dfrac{1/x}{\\ln x}$: נכון. חלוקה ב-$2x$ עובדת רק כשזה מספר, ולכן $\\int e^{x^2}\\,dx$ לא נכון. $\\dfrac{1}{x}$ היא הנגזרת של $\\ln x$, לא האינטגרל שלה. $\\int \\dfrac{1}{x^2}\\,dx = -\\dfrac{1}{x} + C$, לפי כלל החזקה.',
    },
  },

  // 12 ─ Exact definite integrals ──────────────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Ruler',
    title: 'Exact Definite Integrals',
    titleHe: 'אינטגרלים מסוימים מדויקים',
    content: '$\\displaystyle\\int_0^{\\ln 5} e^{x}\\,dx = \\left[e^{x}\\right]_0^{\\ln 5} = 5 - 1 = 4$',
    notes: [
      { tone: 'write', head: 'A definite integral', headHe: 'אינטגרל מסוים', text: '$\\displaystyle\\int_a^b f(x)\\,dx = F(b) - F(a)$\n$e^{\\ln k} = k$, $\\ln e^k = k$, $\\ln 1 = 0$: keep it exact.', textHe: '$\\displaystyle\\int_a^b f(x)\\,dx = F(b) - F(a)$\n$e^{\\ln k} = k$, $\\ln e^k = k$, $\\ln 1 = 0$: שומרים על תשובה מדויקת.' },
    ],
    activity: {
      id: 'act_definite',
      type: 'fill',
      prompt: 'Type each value exactly.',
      promptHe: 'הקלידו כל ערך בדיוק.',
      lines: [
        { defint: 'e^(2x)', from: '0', to: '1/2', show: '(e - 1)/2' },
        { defint: '3/x', from: '1', to: 'e^2', show: '6' },
        { defint: 'e^(-x)', from: '0', to: 'ln 2', show: '1/2' },
        { defint: '1/(x - 1)', from: '2', to: '4', show: 'ln 3' },
      ],
      explain: '**a** $\\left[\\tfrac12 e^{2x}\\right]_0^{1/2} = \\tfrac12 e - \\tfrac12$. **b** $3\\ln e^2 - 3\\ln 1 = 6$. **c** $\\left[-e^{-x}\\right]_0^{\\ln 2} = -\\tfrac12 + 1$. **d** $\\ln 3 - \\ln 1$.',
      explainHe: 'ב-**a**: $\\left[\\tfrac12 e^{2x}\\right]_0^{1/2} = \\tfrac12 e - \\tfrac12$. ב-**b**: $3\\ln e^2 - 3\\ln 1 = 6$. ב-**c**: $\\left[-e^{-x}\\right]_0^{\\ln 2} = -\\tfrac12 + 1$. ב-**d**: $\\ln 3 - \\ln 1$.',
    },
  },

  // 13 ─ Show that ─────────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'NotebookPen',
    title: 'Show That',
    titleHe: 'הראו ש...',
    ratio: 46,
    content: "Show that $F(x) = x\\ln x - x$ is an antiderivative of $\\ln x$.\n✓ $F'(x) = 1 \\cdot \\ln x + x \\cdot \\dfrac{1}{x} - 1 = \\ln x$",
    contentHe: "הראו ש-$F(x) = x\\ln x - x$ היא פונקציה קדומה של $\\ln x$.\n✓ $F'(x) = 1 \\cdot \\ln x + x \\cdot \\dfrac{1}{x} - 1 = \\ln x$",
    notes: [
      { tone: 'write', head: 'Show that F is an antiderivative', headHe: 'להראות ש-F היא פונקציה קדומה', text: 'Differentiate $F$ and get $f$.\nThen use it: $\\displaystyle\\int_a^b f(x)\\,dx = F(b) - F(a)$.', textHe: 'גוזרים את $F$ ומקבלים את $f$.\nאחר כך משתמשים בה: $\\displaystyle\\int_a^b f(x)\\,dx = F(b) - F(a)$.' },
    ],
    check: {
      id: 'chk_ln_area',
      calc: false,
      q: 'Find $\\displaystyle\\int_1^e \\ln x\\,dx$.',
      qHe: 'מצאו את $\\displaystyle\\int_1^e \\ln x\\,dx$.',
      options: [
        { val: 'A', text: '${1}$' },
        { val: 'B', text: '${0}$' },
        { val: 'C', text: '${-1}$' },
      ],
      correct: 'A',
      expEn: '$F(e) = e - e = 0$ and $F(1) = 0 - 1 = -1$, so $F(e) - F(1) = 0 - (-1) = 1$. B stops at $F(e)$; C takes them the wrong way round.',
      expHe: '$F(e) = e - e = 0$ ו-$F(1) = 0 - 1 = -1$, ולכן $F(e) - F(1) = 0 - (-1) = 1$. B עוצר ב-$F(e)$; C מחסר בסדר ההפוך.',
    },
  },

  // 14 ─ Area under a curve ────────────────────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'AreaChart',
    title: 'Area Under a Curve',
    titleHe: 'שטח מתחת לעקומה',
    ratio: 46,
    inlineSvg: UNDER_EN,
    inlineSvgHe: UNDER_HE,
    content: '$S = \\displaystyle\\int_0^{\\ln 4} e^{x}\\,dx = 4 - 1 = 3$',
    notes: [
      { tone: 'write', head: 'Area and the x-axis', headHe: 'שטח וציר ה-x', text: 'Above the $x$-axis: $S = \\displaystyle\\int_a^b f(x)\\,dx$.\nBelow it: $S = -\\displaystyle\\int_a^b f(x)\\,dx$.', textHe: 'מעל ציר ה-$x$: $S = \\displaystyle\\int_a^b f(x)\\,dx$.\nמתחתיו: $S = -\\displaystyle\\int_a^b f(x)\\,dx$.' },
    ],
    check: {
      id: 'chk_param',
      calc: false,
      q: 'The area between $y = \\dfrac{1}{x}$, the $x$-axis, $x = 1$ and $x = a$ is 2. Find $a$.',
      qHe: 'השטח בין $y = \\dfrac{1}{x}$, ציר ה-$x$, $x = 1$ ו-$x = a$ הוא 2. מצאו את $a$.',
      options: [
        { val: 'A', text: '${a = e^2}$' },
        { val: 'B', text: '${a = \\ln 2}$' },
        { val: 'C', text: '${a = 3}$' },
      ],
      correct: 'A',
      expEn: '$\\displaystyle\\int_1^a \\dfrac{1}{x}\\,dx = \\ln a - \\ln 1 = \\ln a = 2$, so $a = e^2$. B swaps $\\ln$ and $e$; C solves $a - 1 = 2$, as if the curve were $y = 1$.',
      expHe: '$\\displaystyle\\int_1^a \\dfrac{1}{x}\\,dx = \\ln a - \\ln 1 = \\ln a = 2$, ולכן $a = e^2$. B מחליף בין $\\ln$ ל-$e$; C פותר $a - 1 = 2$, כאילו העקומה היא $y = 1$.',
    },
  },

  // 15 ─ Between two curves ────────────────────────────────────────────────
  {
    layout: 'split',
    accent: BLUE,
    icon: 'Layers',
    title: 'Between Two Curves',
    titleHe: 'בין שתי עקומות',
    ratio: 46,
    inlineSvg: BETWEEN_EN,
    inlineSvgHe: BETWEEN_HE,
    content: '$e^{x} = e^{-x}$ only at $x = 0$.',
    contentHe: '$e^{x} = e^{-x}$ רק ב-$x = 0$.',
    notes: [
      { tone: 'write', head: 'Area between two curves', headHe: 'שטח בין שתי עקומות', text: '$S = \\displaystyle\\int_a^b \\big(f(x) - g(x)\\big)\\,dx$, where $f$ is on top.\nThe curves meet at $a$ or $b$: solve $f(x) = g(x)$.', textHe: '$S = \\displaystyle\\int_a^b \\big(f(x) - g(x)\\big)\\,dx$, כאשר $f$ היא העליונה.\nהעקומות נפגשות ב-$a$ או ב-$b$: פותרים $f(x) = g(x)$.' },
    ],
    check: {
      id: 'chk_between',
      calc: false,
      q: 'Find the area between $y = e^{x}$, $y = e^{-x}$ and $x = 1$.',
      qHe: 'מצאו את השטח בין $y = e^{x}$, $y = e^{-x}$ ו-$x = 1$.',
      options: [
        { val: 'A', text: '${e + \\dfrac{1}{e} - 2}$' },
        { val: 'B', text: '${e - \\dfrac{1}{e}}$' },
        { val: 'C', text: '${2 - e - \\dfrac{1}{e}}$' },
      ],
      correct: 'A',
      expEn: '$\\displaystyle\\int_0^1 \\left(e^{x} - e^{-x}\\right)dx = \\left[e^{x} + e^{-x}\\right]_0^1 = e + \\dfrac{1}{e} - 2$. B integrates $-e^{-x}$ as $-e^{-x}$; C takes bottom minus top, and an area is never negative.',
      expHe: '$\\displaystyle\\int_0^1 \\left(e^{x} - e^{-x}\\right)dx = \\left[e^{x} + e^{-x}\\right]_0^1 = e + \\dfrac{1}{e} - 2$. B מוצא ל-$-e^{-x}$ את האינטגרל $-e^{-x}$; C מחסר תחתונה פחות עליונה, ושטח אף פעם לא שלילי.',
    },
  },

  // 16 ─ A tangent and a log ───────────────────────────────────────────────
  {
    layout: 'split',
    accent: PINK,
    icon: 'Crosshair',
    eyebrow: 'Challenge',
    eyebrowHe: 'אתגר',
    title: 'A Tangent and a Log',
    titleHe: 'משיק ולוג',
    ratio: 46,
    inlineSvg: TANGENT_EN,
    inlineSvgHe: TANGENT_HE,
    content: 'The tangent to $y = \\ln x$ at $(e, 1)$ passes through the origin: $y = \\dfrac{x}{e}$.\n$\\displaystyle\\int_1^e \\ln x\\,dx = 1$, from Show That.',
    contentHe: 'המשיק ל-$y = \\ln x$ ב-$(e, 1)$ עובר דרך ראשית הצירים: $y = \\dfrac{x}{e}$.\n$\\displaystyle\\int_1^e \\ln x\\,dx = 1$, מהשקופית "הראו ש...".',
    check: {
      id: 'chk_tangent_area',
      calc: false,
      q: 'Find the area $S$ between the curve, the tangent and the $x$-axis.',
      qHe: 'מצאו את השטח $S$ בין העקומה, המשיק וציר ה-$x$.',
      options: [
        { val: 'A', text: '${\\dfrac{e}{2} - 1}$' },
        { val: 'B', text: '${\\dfrac{e}{2}}$' },
        { val: 'C', text: '${\\dfrac{e}{2} + 1}$' },
      ],
      correct: 'A',
      expEn: 'Under the tangent from 0 to $e$ is a triangle: $\\tfrac12 \\cdot e \\cdot 1 = \\dfrac{e}{2}$. Take away the area under $\\ln x$ from 1 to $e$, which is 1. B forgets to take it away; C adds it.',
      expHe: 'מתחת למשיק מ-0 עד $e$ יש משולש: $\\tfrac12 \\cdot e \\cdot 1 = \\dfrac{e}{2}$. מחסרים את השטח מתחת ל-$\\ln x$ מ-1 עד $e$, שהוא 1. B שוכח לחסר; C מוסיף.',
    },
  },

  // 17 ─ Volume of revolution ──────────────────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'RotateCcw',
    title: 'Volume of Revolution',
    titleHe: 'נפח גוף סיבוב',
    ratio: 46,
    inlineSvg: VOLUME_EN,
    inlineSvgHe: VOLUME_HE,
    content: '$y = e^{x}$, $0 \\le x \\le 1$:\n$V = \\pi\\displaystyle\\int_0^1 e^{2x}\\,dx = \\dfrac{\\pi}{2}\\left(e^2 - 1\\right)$',
    notes: [
      { tone: 'write', head: 'Volume of revolution', headHe: 'נפח גוף סיבוב', text: 'Turn $y = f(x)$, $a \\le x \\le b$, around the $x$-axis:\n$V = \\pi\\displaystyle\\int_a^b y^2\\,dx$', textHe: 'מסובבים את $y = f(x)$, $a \\le x \\le b$, סביב ציר ה-$x$:\n$V = \\pi\\displaystyle\\int_a^b y^2\\,dx$' },
    ],
    check: {
      id: 'chk_volume',
      calc: false,
      q: 'Turn $y = \\dfrac{1}{\\sqrt{x}}$, $1 \\le x \\le e$, around the $x$-axis. Find the volume.',
      qHe: 'מסובבים את $y = \\dfrac{1}{\\sqrt{x}}$, $1 \\le x \\le e$, סביב ציר ה-$x$. מצאו את הנפח.',
      options: [
        { val: 'A', text: '${\\pi}$' },
        { val: 'B', text: '${2\\pi\\left(\\sqrt{e} - 1\\right)}$' },
        { val: 'C', text: '${1}$' },
      ],
      correct: 'A',
      expEn: '$y^2 = \\dfrac{1}{x}$, so $V = \\pi\\displaystyle\\int_1^e \\dfrac{1}{x}\\,dx = \\pi(\\ln e - \\ln 1) = \\pi$. B integrates $y$ without squaring it; C leaves out the $\\pi$.',
      expHe: '$y^2 = \\dfrac{1}{x}$, ולכן $V = \\pi\\displaystyle\\int_1^e \\dfrac{1}{x}\\,dx = \\pi(\\ln e - \\ln 1) = \\pi$. B מבצע אינטגרל על $y$ בלי להעלות בריבוע; C משמיט את $\\pi$.',
    },
  },

  // 18 ─ Done ──────────────────────────────────────────────────────────────
  {
    layout: 'hero',
    color: GREEN,
    icon: 'CheckCircle2',
    title: 'Lesson Complete!',
    titleHe: 'השיעור הסתיים!',
    subtitle: 'Now practise: **Integrate**, **Areas**, **Volumes** and **Bagrut challenge**. Then the quiz.',
    subtitleHe: 'עכשיו תרגלו: **אינטגרלים**, **שטחים**, **נפחים** ו**אתגר בגרות**. אחר כך הבוחן.',
  },
];

// Number the "Write this down" boxes and put the counts on the title slide (as Units 1-3).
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
