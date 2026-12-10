// unit/src/data/Y12_MATH/U06/notes.js
// Year 12 Maths Unit 6 — Trigonometric Functions, the self-study lesson (10 December 2026).
// Bowen: "move on to a new unit in the [Bagrut] curriculum focusing on the trig functions to
// get started". The 5-unit Bagrut's calculus of trig functions: radians and exact values, the
// graphs of sin, cos and tan (period, where tan does not exist), trig equations in an
// interval (two solutions a period), the derivatives of sin, cos and tan with the chain rule,
// extreme points on a closed interval (the ends count), the integrals of sin, cos and 1/cos²,
// the area between sin and cos, and a volume with 1/cos x.
//
// The graphs are LiveGraph widgets with the x-axis in multiples of π (view.piStep); the
// volume is SpinSolid. None shows an answer a slide asks for.
// CALCULATOR OR NOT: every question is No calculator: answers keep π and roots.
// Year 12 Maths 1-5's rules: one "Write this down" box a slide at most, numbered; a question
// before the slide that answers it; English and Hebrew; Mr Bowen in worked examples.

const ORANGE = '#c2410c';
const TEAL = '#0f766e';
const GREEN = '#4a8b23';
const BLUE = '#1a5fa8';
const PURPLE = '#7c3aed';
const PINK = '#be185d';

const slides = [
  // 1 ─ Title ──────────────────────────────────────────────────────────────
  {
    layout: 'hero',
    color: BLUE,
    icon: 'Waves',
    eyebrow: 'Unit 6',
    eyebrowHe: 'יחידה 6',
    title: 'Trigonometric Functions',
    titleHe: 'פונקציות טריגונומטריות',
    compact: true,
    objective: 'Radians, the graphs of sin, cos and tan, trig equations in an interval, derivatives and integrals, and Bagrut questions on an interval.',
    objectiveHe: 'רדיאנים, הגרפים של sin, cos ו-tan, משוואות טריגונומטריות בתחום, נגזרות ואינטגרלים, ושאלות בגרות בתחום.',
    card: {
      icon: 'Calculator',
      badge: 'Exact answers',
      badgeHe: 'תשובות מדויקות',
      text: '**No calculator**: angles are in radians, and answers keep $\\pi$ and roots, like $\\tfrac{\\pi}{6} + \\sqrt{3}$.',
      textHe: '**בלי מחשבון**: הזוויות ברדיאנים, והתשובות משאירות את $\\pi$ ואת השורשים, כמו $\\tfrac{\\pi}{6} + \\sqrt{3}$.',
    },
  },

  // 2 ─ Radians and exact values ───────────────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Circle',
    title: 'Radians',
    titleHe: 'רדיאנים',
    content: '$\\pi = 180°$: $\\tfrac{\\pi}{6} = 30°$, $\\tfrac{\\pi}{4} = 45°$, $\\tfrac{\\pi}{3} = 60°$, $\\tfrac{\\pi}{2} = 90°$',
    notes: [
      { tone: 'write', head: 'Exact values', headHe: 'ערכים מדויקים', text: '$\\sin\\tfrac{\\pi}{6} = \\tfrac12$, $\\sin\\tfrac{\\pi}{4} = \\tfrac{\\sqrt{2}}{2}$, $\\sin\\tfrac{\\pi}{3} = \\tfrac{\\sqrt{3}}{2}$\n$\\cos\\tfrac{\\pi}{6} = \\tfrac{\\sqrt{3}}{2}$, $\\cos\\tfrac{\\pi}{4} = \\tfrac{\\sqrt{2}}{2}$, $\\cos\\tfrac{\\pi}{3} = \\tfrac12$\n$\\tan x = \\dfrac{\\sin x}{\\cos x}$', textHe: '$\\sin\\tfrac{\\pi}{6} = \\tfrac12$, $\\sin\\tfrac{\\pi}{4} = \\tfrac{\\sqrt{2}}{2}$, $\\sin\\tfrac{\\pi}{3} = \\tfrac{\\sqrt{3}}{2}$\n$\\cos\\tfrac{\\pi}{6} = \\tfrac{\\sqrt{3}}{2}$, $\\cos\\tfrac{\\pi}{4} = \\tfrac{\\sqrt{2}}{2}$, $\\cos\\tfrac{\\pi}{3} = \\tfrac12$\n$\\tan x = \\dfrac{\\sin x}{\\cos x}$' },
    ],
    check: {
      id: 'chk_tan',
      calc: false,
      q: 'Find $\\tan\\dfrac{\\pi}{3}$.',
      qHe: 'מצאו את $\\tan\\dfrac{\\pi}{3}$.',
      options: [
        { val: 'A', text: '${\\sqrt{3}}$' },
        { val: 'B', text: '${\\dfrac{1}{\\sqrt{3}}}$' },
        { val: 'C', text: '${\\dfrac{\\sqrt{3}}{2}}$' },
      ],
      correct: 'A',
      expEn: '$\\dfrac{\\sin\\frac{\\pi}{3}}{\\cos\\frac{\\pi}{3}} = \\dfrac{\\sqrt{3}/2}{1/2} = \\sqrt{3}$. B divides the other way; C is $\\sin\\tfrac{\\pi}{3}$ alone.',
      expHe: '$\\dfrac{\\sin\\frac{\\pi}{3}}{\\cos\\frac{\\pi}{3}} = \\dfrac{\\sqrt{3}/2}{1/2} = \\sqrt{3}$. B מחלק הפוך; C הוא רק $\\sin\\tfrac{\\pi}{3}$.',
    },
  },

  // 3 ─ The graphs of sin and cos ──────────────────────────────────────────
  {
    layout: 'split',
    accent: BLUE,
    icon: 'Waves',
    title: 'The Graphs of sin and cos',
    titleHe: 'הגרפים של sin ושל cos',
    ratio: 36,
    widget: {
      type: 'LiveGraph',
      params: {
        graph: {
          view: { x: [-0.4, 6.7], y: [-1.5, 1.6], piStep: 0.5 },
          fns: { f: 'sin x', g: 'cos x' },
          layers: [
            { kind: 'curve', fn: 'f', label: 'y = sin x', labelAt: '2.2' },
            { kind: 'curve', fn: 'g', label: 'y = cos x', labelAt: '5.5' },
          ],
        },
      },
    },
    notes: [
      { tone: 'write', head: 'sin and cos', headHe: 'sin ו-cos', text: 'They repeat every $2\\pi$ and stay between $-1$ and $1$.\n$y = a\\sin bx$: between $-a$ and $a$, period $\\dfrac{2\\pi}{b}$.', textHe: 'הן חוזרות על עצמן כל $2\\pi$ ונשארות בין $-1$ ל-$1$.\n$y = a\\sin bx$: בין $-a$ ל-$a$, מחזור $\\dfrac{2\\pi}{b}$.' },
    ],
    check: {
      id: 'chk_period',
      calc: false,
      q: 'What is the period of $y = 3\\sin 2x$?',
      qHe: 'מה המחזור של $y = 3\\sin 2x$?',
      options: [
        { val: 'A', text: '${\\pi}$' },
        { val: 'B', text: '${2\\pi}$' },
        { val: 'C', text: '${4\\pi}$' },
      ],
      correct: 'A',
      expEn: '$\\dfrac{2\\pi}{2} = \\pi$: the 2 inside makes the wave repeat twice as fast. B ignores the 2; C multiplies by it. The 3 changes the height, not the period.',
      expHe: '$\\dfrac{2\\pi}{2} = \\pi$: ה-2 שבפנים גורם לגל לחזור פי שניים מהר. B מתעלם מה-2; C כופל בו. ה-3 משנה את הגובה, לא את המחזור.',
    },
  },

  // 4 ─ The graph of tan ───────────────────────────────────────────────────
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'Spline',
    title: 'The Graph of tan',
    titleHe: 'הגרף של tan',
    ratio: 36,
    widget: {
      type: 'LiveGraph',
      params: {
        graph: {
          view: { x: [-0.4, 6.7], y: [-3.2, 3.2], piStep: 0.5 },
          fns: { f: 'tan x' },
          layers: [
            { kind: 'asym', x: 'pi/2', label: 'x = π/2' },
            { kind: 'asym', x: '3pi/2', label: 'x = 3π/2' },
            { kind: 'curve', fn: 'f', label: 'y = tan x', labelAt: '0.9' },
          ],
        },
      },
    },
    notes: [
      { tone: 'write', head: 'tan', headHe: 'tan', text: '$\\tan x$ does not exist where $\\cos x = 0$: $x = \\tfrac{\\pi}{2} + \\pi k$, its vertical asymptotes.\nIt repeats every $\\pi$.', textHe: '$\\tan x$ לא קיים איפה ש-$\\cos x = 0$: $x = \\tfrac{\\pi}{2} + \\pi k$, האסימפטוטות האנכיות שלו.\nהוא חוזר על עצמו כל $\\pi$.' },
    ],
    check: {
      id: 'chk_tan_domain',
      calc: false,
      q: 'For which $x$ in $0 \\le x \\le 2\\pi$ is $\\dfrac{1}{\\cos x}$ not defined?',
      qHe: 'לאילו $x$ ב-$0 \\le x \\le 2\\pi$ הביטוי $\\dfrac{1}{\\cos x}$ לא מוגדר?',
      options: [
        { val: 'A', text: '${\\tfrac{\\pi}{2}}$ and ${\\tfrac{3\\pi}{2}}$', textHe: '${\\tfrac{\\pi}{2}}$ ו-${\\tfrac{3\\pi}{2}}$' },
        { val: 'B', text: '${0}$, ${\\pi}$ and ${2\\pi}$', textHe: '${0}$, ${\\pi}$ ו-${2\\pi}$' },
        { val: 'C', text: '${\\tfrac{\\pi}{2}}$ only', textHe: 'רק ${\\tfrac{\\pi}{2}}$' },
      ],
      correct: 'A',
      expEn: '$\\cos x = 0$ at $\\tfrac{\\pi}{2}$ and $\\tfrac{3\\pi}{2}$, where tan has its asymptotes too. B is where $\\sin x = 0$; C forgets that cos is 0 again a $\\pi$ later.',
      expHe: '$\\cos x = 0$ ב-$\\tfrac{\\pi}{2}$ וב-$\\tfrac{3\\pi}{2}$, ושם גם האסימפטוטות של tan. B הם המקומות שבהם $\\sin x = 0$; C שוכח ש-cos שוב 0 אחרי $\\pi$.',
    },
  },

  // 5 ─ The question before trig equations ─────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'HelpCircle',
    title: 'How Many Solutions?',
    titleHe: 'כמה פתרונות?',
    content: '$$\\sin x = \\tfrac12, \\quad 0 \\le x \\le 2\\pi$$',
    contentHe: '$$\\sin x = \\tfrac12, \\quad 0 \\le x \\le 2\\pi$$',
    activity: {
      id: 'act_how_many',
      type: 'predict',
      calc: false,
      prompt: 'Mr Bowen says the only solution is $x = \\tfrac{\\pi}{6}$. Is he right?',
      promptHe: 'מר בואן אומר שהפתרון היחיד הוא $x = \\tfrac{\\pi}{6}$. האם הוא צודק?',
      options: [
        { val: 'yes', name: 'Yes: ${\\sin\\tfrac{\\pi}{6} = \\tfrac12}$', nameHe: 'כן: ${\\sin\\tfrac{\\pi}{6} = \\tfrac12}$' },
        { val: 'two', name: 'No: there are two solutions in the interval', nameHe: 'לא: יש שני פתרונות בתחום' },
        { val: 'many', name: 'No: there are infinitely many', nameHe: 'לא: יש אינסוף פתרונות' },
      ],
      correct: 'two',
      explain: 'One wave of sin rises through $\\tfrac12$ and comes back down through it: $x = \\tfrac{\\pi}{6}$ and $x = \\pi - \\tfrac{\\pi}{6} = \\tfrac{5\\pi}{6}$. Infinitely many only without the interval.',
      explainHe: 'גל אחד של sin עולה דרך $\\tfrac12$ ויורד שוב דרכו: $x = \\tfrac{\\pi}{6}$ ו-$x = \\pi - \\tfrac{\\pi}{6} = \\tfrac{5\\pi}{6}$. אינסוף פתרונות רק בלי התחום.',
    },
  },

  // 6 ─ Trig equations in an interval ──────────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Target',
    title: 'Trig Equations in an Interval',
    titleHe: 'משוואות טריגונומטריות בתחום',
    notes: [
      { tone: 'write', head: 'Solving trig equations', headHe: 'פתרון משוואות טריגונומטריות', text: '$\\sin x = \\sin\\alpha$: $x = \\alpha + 2\\pi k$ or $x = \\pi - \\alpha + 2\\pi k$\n$\\cos x = \\cos\\alpha$: $x = \\pm\\alpha + 2\\pi k$\nThen keep only the solutions inside the interval.', textHe: '$\\sin x = \\sin\\alpha$: $x = \\alpha + 2\\pi k$ או $x = \\pi - \\alpha + 2\\pi k$\n$\\cos x = \\cos\\alpha$: $x = \\pm\\alpha + 2\\pi k$\nאחר כך משאירים רק את הפתרונות שבתוך התחום.' },
    ],
    check: {
      id: 'chk_cos2x',
      calc: false,
      q: 'Solve $\\cos 2x = \\tfrac12$ for $0 \\le x \\le \\pi$.',
      qHe: 'פתרו $\\cos 2x = \\tfrac12$ עבור $0 \\le x \\le \\pi$.',
      options: [
        { val: 'A', text: '${x = \\tfrac{\\pi}{6}}$ or ${x = \\tfrac{5\\pi}{6}}$', textHe: '${x = \\tfrac{\\pi}{6}}$ או ${x = \\tfrac{5\\pi}{6}}$' },
        { val: 'B', text: '${x = \\tfrac{\\pi}{6}}$ only', textHe: 'רק ${x = \\tfrac{\\pi}{6}}$' },
        { val: 'C', text: '${x = \\tfrac{\\pi}{3}}$ or ${x = \\tfrac{5\\pi}{3}}$', textHe: '${x = \\tfrac{\\pi}{3}}$ או ${x = \\tfrac{5\\pi}{3}}$' },
      ],
      correct: 'A',
      expEn: '$2x = \\pm\\tfrac{\\pi}{3} + 2\\pi k$, so $x = \\pm\\tfrac{\\pi}{6} + \\pi k$: in the interval, $\\tfrac{\\pi}{6}$ and $-\\tfrac{\\pi}{6} + \\pi = \\tfrac{5\\pi}{6}$. B forgets the minus solution; C solves for $2x$ and stops.',
      expHe: '$2x = \\pm\\tfrac{\\pi}{3} + 2\\pi k$, ולכן $x = \\pm\\tfrac{\\pi}{6} + \\pi k$: בתחום, $\\tfrac{\\pi}{6}$ ו-$-\\tfrac{\\pi}{6} + \\pi = \\tfrac{5\\pi}{6}$. B שוכח את הפתרון עם המינוס; C פותר עבור $2x$ ועוצר.',
    },
  },

  // 7 ─ Derivatives of sin, cos and tan ────────────────────────────────────
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'Superscript',
    title: 'Derivatives of sin, cos and tan',
    titleHe: 'הנגזרות של sin, cos ו-tan',
    notes: [
      { tone: 'write', head: 'Trig derivatives', headHe: 'נגזרות טריגונומטריות', text: "$(\\sin x)' = \\cos x$, $(\\cos x)' = -\\sin x$, $(\\tan x)' = \\dfrac{1}{\\cos^2 x}$\nChain rule: $\\left(\\sin(ax + b)\\right)' = a\\cos(ax + b)$", textHe: "$(\\sin x)' = \\cos x$, $(\\cos x)' = -\\sin x$, $(\\tan x)' = \\dfrac{1}{\\cos^2 x}$\nכלל השרשרת: $\\left(\\sin(ax + b)\\right)' = a\\cos(ax + b)$" },
    ],
    check: {
      id: 'chk_cos3x',
      calc: false,
      q: 'Differentiate $f(x) = \\cos 3x$.',
      qHe: 'גזרו את $f(x) = \\cos 3x$.',
      options: [
        { val: 'A', text: '${-3\\sin 3x}$' },
        { val: 'B', text: '${3\\sin 3x}$' },
        { val: 'C', text: '${-\\sin 3x}$' },
      ],
      correct: 'A',
      expEn: '$(\\cos u)\' = -u\'\\sin u$ with $u = 3x$. B loses the minus; C leaves out the 3.',
      expHe: '$(\\cos u)\' = -u\'\\sin u$ עם $u = 3x$. B מאבד את המינוס; C משמיט את ה-3.',
    },
  },

  // 8 ─ Your turn: differentiate ───────────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'PenLine',
    eyebrow: 'Your turn',
    eyebrowHe: 'תורכם',
    title: 'Differentiate',
    titleHe: 'גזרו',
    activity: {
      id: 'act_trig_deriv',
      type: 'fill',
      prompt: 'Work each in your notebook. Type sin² x as sin^2 x and cos² x as cos^2 x.',
      promptHe: 'פתרו כל אחד במחברת. את sin² x מקלידים sin^2 x ואת cos² x מקלידים cos^2 x.',
      lines: [
        { deriv: 'sin(2x)', show: '2cos(2x)' },
        { deriv: 'x cos x', show: 'cos x - x sin x' },
        { deriv: 'sin^2 x', show: '2sin x cos x' },
        { deriv: 'tan(3x)', show: '3/cos^2(3x)' },
      ],
      explain: '**a** chain: times 2. **b** product: $1 \\cdot \\cos x + x \\cdot (-\\sin x)$. **c** chain: $2\\sin x \\cdot \\cos x$, which is also $\\sin 2x$. **d** chain: $\\dfrac{3}{\\cos^2 3x}$.',
      explainHe: 'ב-**a**: שרשרת, כפול 2. ב-**b**: מכפלה, $1 \\cdot \\cos x + x \\cdot (-\\sin x)$. ב-**c**: שרשרת, $2\\sin x \\cdot \\cos x$, שזה גם $\\sin 2x$. ב-**d**: שרשרת, $\\dfrac{3}{\\cos^2 3x}$.',
    },
  },

  // 9 ─ Extreme points at the ends ─────────────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Mountain',
    title: 'The Ends Count Too',
    titleHe: 'גם הקצוות נחשבים',
    content: 'A Bagrut trig question gives an interval, like $0 \\le x \\le \\pi$.',
    contentHe: 'שאלת בגרות בטריגונומטריה נותנת תחום, למשל $0 \\le x \\le \\pi$.',
    notes: [
      { tone: 'write', head: 'A closed interval', headHe: 'תחום סגור', text: 'Each end is an extreme point too.\n$f$ goes up from an end: a min there; $f$ goes down from it: a max.', textHe: 'כל קצה הוא גם נקודת קיצון.\n$f$ עולה מהקצה: מינימום שם; $f$ יורדת ממנו: מקסימום.' },
    ],
    check: {
      id: 'chk_ends',
      calc: false,
      q: '$f(x) = \\sin x + \\cos x$ for $0 \\le x \\le \\pi$. Which are its extreme points?',
      qHe: '$f(x) = \\sin x + \\cos x$ עבור $0 \\le x \\le \\pi$. מהן נקודות הקיצון שלה?',
      options: [
        { val: 'A', text: 'max ${\\left(\\tfrac{\\pi}{4}, \\sqrt{2}\\right)}$; min ${(0, 1)}$ and ${(\\pi, -1)}$', textHe: 'מקסימום ${\\left(\\tfrac{\\pi}{4}, \\sqrt{2}\\right)}$; מינימום ${(0, 1)}$ ו-${(\\pi, -1)}$' },
        { val: 'B', text: 'max ${\\left(\\tfrac{\\pi}{4}, \\sqrt{2}\\right)}$ only', textHe: 'רק מקסימום ${\\left(\\tfrac{\\pi}{4}, \\sqrt{2}\\right)}$' },
        { val: 'C', text: 'max ${\\left(\\tfrac{\\pi}{4}, \\sqrt{2}\\right)}$, min ${\\left(\\tfrac{5\\pi}{4}, -\\sqrt{2}\\right)}$', textHe: 'מקסימום ${\\left(\\tfrac{\\pi}{4}, \\sqrt{2}\\right)}$, מינימום ${\\left(\\tfrac{5\\pi}{4}, -\\sqrt{2}\\right)}$' },
      ],
      correct: 'A',
      expEn: "$f'(x) = \\cos x - \\sin x = 0$ at $\\tfrac{\\pi}{4}$ only, in the interval. $f$ goes up from $(0, 1)$ and down to $(\\pi, -1)$: both ends are minima. B forgets the ends; C uses $\\tfrac{5\\pi}{4}$, outside the interval.",
      expHe: "$f'(x) = \\cos x - \\sin x = 0$ רק ב-$\\tfrac{\\pi}{4}$, בתחום. $f$ עולה מ-$(0, 1)$ ויורדת עד $(\\pi, -1)$: שני הקצוות הם מינימום. B שוכח את הקצוות; C משתמש ב-$\\tfrac{5\\pi}{4}$, מחוץ לתחום.",
    },
  },

  // 10 ─ Integrals of sin and cos ───────────────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Sigma',
    title: 'Integrals of sin and cos',
    titleHe: 'אינטגרלים של sin ושל cos',
    notes: [
      { tone: 'write', head: 'Trig integrals', headHe: 'אינטגרלים טריגונומטריים', text: '$\\displaystyle\\int \\sin x\\,dx = -\\cos x + C$, $\\displaystyle\\int \\cos x\\,dx = \\sin x + C$\n$\\displaystyle\\int \\dfrac{1}{\\cos^2 x}\\,dx = \\tan x + C$\nWith $ax + b$ inside: divide by $a$.', textHe: '$\\displaystyle\\int \\sin x\\,dx = -\\cos x + C$, $\\displaystyle\\int \\cos x\\,dx = \\sin x + C$\n$\\displaystyle\\int \\dfrac{1}{\\cos^2 x}\\,dx = \\tan x + C$\nעם $ax + b$ בפנים: מחלקים ב-$a$.' },
    ],
    check: {
      id: 'chk_sin_area',
      calc: false,
      q: 'Find $\\displaystyle\\int_0^{\\pi} \\sin x\\,dx$.',
      qHe: 'מצאו את $\\displaystyle\\int_0^{\\pi} \\sin x\\,dx$.',
      options: [
        { val: 'A', text: '${2}$' },
        { val: 'B', text: '${0}$' },
        { val: 'C', text: '${-2}$' },
      ],
      correct: 'A',
      expEn: '$\\left[-\\cos x\\right]_0^{\\pi} = -(-1) - (-1) = 2$. B uses $+\\cos x$; C takes the ends the wrong way round.',
      expHe: '$\\left[-\\cos x\\right]_0^{\\pi} = -(-1) - (-1) = 2$. B משתמש ב-$+\\cos x$; C מחסר את הקצוות בסדר ההפוך.',
    },
  },

  // 11 ─ Your turn: integrate ───────────────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'PenLine',
    eyebrow: 'Your turn',
    eyebrowHe: 'תורכם',
    title: 'Integrate',
    titleHe: 'מצאו אינטגרל',
    activity: {
      id: 'act_trig_integ',
      type: 'fill',
      prompt: 'Type an antiderivative, or a value exactly. Type π as pi.',
      promptHe: 'הקלידו פונקציה קדומה, או ערך מדויק. את π מקלידים pi.',
      lines: [
        { integ: 'cos(2x)', show: 'sin(2x)/2' },
        { integ: '3sin x', show: '-3cos x' },
        { integ: '1/cos^2(2x)', show: 'tan(2x)/2' },
        { defint: 'cos x', from: '0', to: 'pi/6', show: '1/2' },
      ],
      explain: '**a** divide by 2. **b** $\\int \\sin x\\,dx = -\\cos x$. **c** $\\tan 2x$, divided by 2. **d** $\\sin\\tfrac{\\pi}{6} - \\sin 0 = \\tfrac12$.',
      explainHe: 'ב-**a**: מחלקים ב-2. ב-**b**: $\\int \\sin x\\,dx = -\\cos x$. ב-**c**: $\\tan 2x$, חלקי 2. ב-**d**: $\\sin\\tfrac{\\pi}{6} - \\sin 0 = \\tfrac12$.',
    },
  },

  // 12 ─ Area between sin and cos ───────────────────────────────────────────
  {
    layout: 'split',
    accent: BLUE,
    icon: 'AreaChart',
    title: 'Between sin and cos',
    titleHe: 'בין sin ל-cos',
    ratio: 36,
    widget: {
      type: 'LiveGraph',
      params: {
        graph: {
          view: { x: [-0.3, 6.6], y: [-1.5, 1.6], piStep: 0.25 },
          fns: { f: 'sin x', g: 'cos x' },
          layers: [
            { kind: 'curve', fn: 'g', label: 'y = cos x', labelAt: '6.1' },
            { kind: 'strip', top: 'f', bottom: 'g', from: 'pi/4', to: '5pi/4', label: 'y = sin x' },
          ],
        },
      },
    },
    content: 'They meet where $\\tan x = 1$.',
    contentHe: 'הם נפגשים איפה ש-$\\tan x = 1$.',
    check: {
      id: 'chk_between_trig',
      calc: false,
      q: 'Find the area between $y = \\sin x$ and $y = \\cos x$ from $x = \\tfrac{\\pi}{4}$ to $x = \\tfrac{5\\pi}{4}$.',
      qHe: 'מצאו את השטח בין $y = \\sin x$ ל-$y = \\cos x$ מ-$x = \\tfrac{\\pi}{4}$ עד $x = \\tfrac{5\\pi}{4}$.',
      options: [
        { val: 'A', text: '${2\\sqrt{2}}$' },
        { val: 'B', text: '${\\sqrt{2}}$' },
        { val: 'C', text: '${0}$' },
      ],
      correct: 'A',
      expEn: '$\\sin x$ is on top: $\\left[-\\cos x - \\sin x\\right]_{\\pi/4}^{5\\pi/4} = \\sqrt{2} - (-\\sqrt{2}) = 2\\sqrt{2}$. B takes one end only; C uses $+\\cos x$ for the integral of $\\sin x$.',
      expHe: '$\\sin x$ עליון: $\\left[-\\cos x - \\sin x\\right]_{\\pi/4}^{5\\pi/4} = \\sqrt{2} - (-\\sqrt{2}) = 2\\sqrt{2}$. B לוקח רק קצה אחד; C משתמש ב-$+\\cos x$ כאינטגרל של $\\sin x$.',
    },
  },

  // 13 ─ A volume with 1/cos x ──────────────────────────────────────────────
  {
    layout: 'split',
    accent: PINK,
    icon: 'RotateCcw',
    title: 'A Volume With tan',
    titleHe: 'נפח עם tan',
    ratio: 40,
    widget: {
      type: 'SpinSolid',
      params: { outer: '1/cos x', from: '0', to: 'pi/4', labels: { outer: 'y = 1/cos x' } },
    },
    content: 'Turn it, then slice it.',
    contentHe: 'סובבו, ואז חתכו.',
    check: {
      id: 'chk_trig_volume',
      calc: false,
      q: '$y = \\dfrac{1}{\\cos x}$, $0 \\le x \\le \\tfrac{\\pi}{4}$, turns around the $x$-axis. Find the volume.',
      qHe: '$y = \\dfrac{1}{\\cos x}$, $0 \\le x \\le \\tfrac{\\pi}{4}$, מסתובבת סביב ציר ה-$x$. מצאו את הנפח.',
      options: [
        { val: 'A', text: '${\\pi}$' },
        { val: 'B', text: '${1}$' },
        { val: 'C', text: '${\\tfrac{\\pi}{4}}$' },
      ],
      correct: 'A',
      expEn: '$V = \\pi\\displaystyle\\int_0^{\\pi/4} \\dfrac{1}{\\cos^2 x}\\,dx = \\pi\\left(\\tan\\tfrac{\\pi}{4} - \\tan 0\\right) = \\pi$. B leaves out $\\pi$; C is the length of the interval.',
      expHe: '$V = \\pi\\displaystyle\\int_0^{\\pi/4} \\dfrac{1}{\\cos^2 x}\\,dx = \\pi\\left(\\tan\\tfrac{\\pi}{4} - \\tan 0\\right) = \\pi$. B משמיט את $\\pi$; C הוא אורך התחום.',
    },
  },

  // 14 ─ Done ───────────────────────────────────────────────────────────────
  {
    layout: 'hero',
    color: GREEN,
    icon: 'CheckCircle2',
    title: 'Lesson Complete!',
    titleHe: 'השיעור הסתיים!',
    subtitle: 'Now practise: **Differentiate** and **Bagrut questions on trig**. Then the quiz.',
    subtitleHe: 'עכשיו תרגלו: **גזירה** ו**שאלות בגרות בטריגונומטריה**. אחר כך הבוחן.',
  },
];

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
