// unit/src/data/Y12_MATH/U05/notes.js
// Year 12 Maths Unit 5 — Bagrut Practice: Powers, Areas and Volumes, the self-study lesson
// (10 December 2026). Bowen: "cover any topics from the bagrut year 12 curriculum that i am
// missing in another notes slide".
//
// What Units 1-4 did not teach, from the 5-unit Bagrut's chapter "growth and decay, power
// functions, exponential and log functions" (questionnaire 035582): powers with fraction
// exponents (derivatives, integrals, where the derivative does not exist and the graph
// leaves 0 straight up), an area whose sides cross (split it), a volume between two curves
// (a ring: π∫(f² − g²), never π∫(f − g)²), reading the graph of f′ and the area under it,
// h from h′ and a point, the graph of |f(x)|, an area that does not depend on a parameter,
// and how a Bagrut question is built. Growth and decay was Unit 2's.
//
// THE WIDGETS (Bowen: "more graphs to show ... how they work, especially ... the volume of
// revolutions ... or finding the area between graphs"): a strip to drag along an area that
// crosses the axis (LiveGraph, its height turning red below), the region between two curves
// turned into a solid in 3D with a slice to move (SpinSolid), and graphs drawn to scale.
// None of them shows an answer a slide asks for.
//
// CALCULATOR OR NOT: every question is No calculator (`calc: false`; a fill gets it from its
// lines). Every typed answer is proved by utils/calcFill.js.
// How it reads: Year 12 Maths 1-4's rules: one orange "Write this down" box per slide at
// most, numbered by `numbered()`; a question comes on its own slide before the slide that
// answers it; English and Hebrew (every string has a …He twin, maths stays as it is);
// worked examples use Mr Bowen; every question is new.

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
    color: TEAL,
    icon: 'GraduationCap',
    eyebrow: 'Unit 5',
    eyebrowHe: 'יחידה 5',
    title: 'Bagrut Practice: Powers, Areas and Volumes',
    titleHe: 'תרגול בגרות: חזקות, שטחים ונפחים',
    compact: true,
    objective: 'Powers with fraction exponents, areas that cross the axis, volumes between two curves, and reading the graphs a Bagrut question gives.',
    objectiveHe: 'חזקות עם מעריך שבר, שטחים שחוצים את הציר, נפחים בין שתי עקומות, וקריאת הגרפים ששאלת בגרות נותנת.',
    card: {
      icon: 'Calculator',
      badge: 'Exact answers',
      badgeHe: 'תשובות מדויקות',
      text: '**No calculator** in this unit: leave roots, $e$, ln and $\\pi$ in every answer.',
      textHe: '**בלי מחשבון** ביחידה הזאת: השאירו שורשים, $e$, ln ו-$\\pi$ בכל תשובה.',
    },
  },

  // 2 ─ Powers with fractions ──────────────────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Superscript',
    title: 'Powers With Fractions',
    titleHe: 'חזקות עם שברים',
    ratio: 46,
    content: '$\\sqrt[3]{x^2} = x^{2/3}$, $\\dfrac{1}{\\sqrt{x}} = x^{-1/2}$\nThe rules for powers work for every power.',
    contentHe: '$\\sqrt[3]{x^2} = x^{2/3}$, $\\dfrac{1}{\\sqrt{x}} = x^{-1/2}$\nכללי החזקות עובדים לכל חזקה.',
    notes: [
      { tone: 'write', head: 'Powers of x', headHe: 'חזקות של x', text: "$(x^r)' = rx^{r - 1}$\n$\\displaystyle\\int x^r\\,dx = \\dfrac{x^{r + 1}}{r + 1} + C$, for $r \\ne -1$", textHe: "$(x^r)' = rx^{r - 1}$\n$\\displaystyle\\int x^r\\,dx = \\dfrac{x^{r + 1}}{r + 1} + C$, עבור $r \\ne -1$" },
    ],
    check: {
      id: 'chk_cbrt',
      calc: false,
      q: 'Differentiate $f(x) = \\sqrt[3]{x^2}$.',
      qHe: 'גזרו את $f(x) = \\sqrt[3]{x^2}$.',
      options: [
        { val: 'A', text: '${\\dfrac{2}{3\\sqrt[3]{x}}}$' },
        { val: 'B', text: '${\\dfrac{3}{5}x^{5/3}}$' },
        { val: 'C', text: '${\\dfrac{2}{3}\\sqrt[3]{x}}$' },
      ],
      correct: 'A',
      expEn: '$x^{2/3}$ gives $\\tfrac23 x^{-1/3} = \\dfrac{2}{3\\sqrt[3]{x}}$. B is the integral; C loses the minus in the new power, $\\tfrac23 - 1 = -\\tfrac13$.',
      expHe: '$x^{2/3}$ נותן $\\tfrac23 x^{-1/3} = \\dfrac{2}{3\\sqrt[3]{x}}$. B הוא האינטגרל; C מאבד את המינוס בחזקה החדשה, $\\tfrac23 - 1 = -\\tfrac13$.',
    },
  },

  // 3 ─ Your turn: powers ──────────────────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'PenLine',
    eyebrow: 'Your turn',
    eyebrowHe: 'תורכם',
    title: 'Differentiate and Integrate',
    titleHe: 'גזירה ואינטגרל',
    activity: {
      id: 'act_powers',
      type: 'fill',
      prompt: 'Work each in your notebook. Type a root as a power: ∛x is x^(1/3).',
      promptHe: 'פתרו כל אחד במחברת. הקלידו שורש כחזקה: ∛x הוא x^(1/3).',
      lines: [
        { deriv: 'x^(3/2)', show: '3x^(1/2)/2' },
        { deriv: '6x^(1/3)', show: '2/x^(2/3)' },
        { integ: 'sqrt(x)', show: '2x^(3/2)/3' },
        { integ: '1/x^(1/3)', show: '3x^(2/3)/2' },
      ],
      explain: '**a** $\\tfrac32 x^{1/2}$. **b** $6 \\cdot \\tfrac13 x^{-2/3}$. **c** $\\sqrt{x} = x^{1/2}$: the power becomes $\\tfrac32$; divide by it. **d** $\\dfrac{1}{\\sqrt[3]{x}} = x^{-1/3}$: the power becomes $\\tfrac23$; divide by it.',
      explainHe: 'ב-**a**: $\\tfrac32 x^{1/2}$. ב-**b**: $6 \\cdot \\tfrac13 x^{-2/3}$. ב-**c**: $\\sqrt{x} = x^{1/2}$: החזקה נהיית $\\tfrac32$; מחלקים בה. ב-**d**: $\\dfrac{1}{\\sqrt[3]{x}} = x^{-1/3}$: החזקה נהיית $\\tfrac23$; מחלקים בה.',
    },
  },

  // 4 ─ Steep or flat at 0 ─────────────────────────────────────────────────
  {
    layout: 'split',
    accent: BLUE,
    icon: 'Spline',
    title: 'Steep or Flat at 0',
    titleHe: 'תלול או שטוח ב-0',
    ratio: 36,
    widget: {
      type: 'LiveGraph',
      params: {
        graph: {
          view: { x: [-0.3, 2.5], y: [-0.3, 2.5] },
          fns: { f: 'x^(1/3)', g: 'x^(3/2)' },
          layers: [
            { kind: 'curve', fn: 'f', label: 'y = ∛x', labelAt: '2.1', labelBelow: true },
            { kind: 'curve', fn: 'g', label: 'y = x^(3/2)', labelAt: '1.55' },
          ],
        },
      },
    },
    content: "$\\left(\\sqrt[3]{x}\\right)' = \\dfrac{1}{3x^{2/3}} \\to \\infty$ as $x \\to 0^+$\n$\\left(x^{3/2}\\right)' = \\tfrac32 x^{1/2} \\to 0$",
    contentHe: "$\\left(\\sqrt[3]{x}\\right)' = \\dfrac{1}{3x^{2/3}} \\to \\infty$ כש-$x \\to 0^+$\n$\\left(x^{3/2}\\right)' = \\tfrac32 x^{1/2} \\to 0$",
    notes: [
      { tone: 'write', head: 'A power at x = 0', headHe: 'חזקה ב-x = 0', text: "$x^r$ with $0 < r < 1$: $f'(x) \\to \\infty$, a vertical tangent.\n$x^r$ with $r > 1$: $f'(0) = 0$, the graph leaves 0 flat.", textHe: "$x^r$ עם $0 < r < 1$: $f'(x) \\to \\infty$, משיק אנכי.\n$x^r$ עם $r > 1$: $f'(0) = 0$, הגרף יוצא מ-0 שטוח." },
    ],
    check: {
      id: 'chk_flat',
      calc: false,
      q: 'How does the graph of $y = x^{4/3}$ leave the origin?',
      qHe: 'איך הגרף של $y = x^{4/3}$ יוצא מראשית הצירים?',
      options: [
        { val: 'A', text: 'Flat: the slope there is 0', textHe: 'שטוח: השיפוע שם הוא 0' },
        { val: 'B', text: 'Straight up', textHe: 'ישר למעלה' },
        { val: 'C', text: 'At a slope of ${\\tfrac43}$', textHe: 'בשיפוע ${\\tfrac43}$' },
      ],
      correct: 'A',
      expEn: "$f'(x) = \\tfrac43 x^{1/3} \\to 0$: the power is more than 1. B is a power less than 1, like $\\sqrt[3]{x}$; C keeps the $\\tfrac43$ but forgets the $x^{1/3}$.",
      expHe: "$f'(x) = \\tfrac43 x^{1/3} \\to 0$: החזקה גדולה מ-1. B מתאים לחזקה קטנה מ-1, כמו $\\sqrt[3]{x}$; C משאיר את $\\tfrac43$ ושוכח את $x^{1/3}$.",
    },
  },

  // 5 ─ The question before splitting ─────────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'HelpCircle',
    title: 'Area or Integral?',
    titleHe: 'שטח או אינטגרל?',
    content: '$$\\int_0^{\\ln 4} \\left(e^{x} - 2\\right)dx = 3 - 4\\ln 2$$',
    activity: {
      id: 'act_area_or_integral',
      type: 'predict',
      calc: false,
      prompt: 'Is the area between $y = e^{x} - 2$, the $x$-axis, $x = 0$ and $x = \\ln 4$ also $3 - 4\\ln 2$?',
      promptHe: 'האם השטח בין $y = e^{x} - 2$, ציר ה-$x$, $x = 0$ ו-$x = \\ln 4$ הוא גם $3 - 4\\ln 2$?',
      options: [
        { val: 'yes', name: 'Yes: an area is an integral', nameHe: 'כן: שטח הוא אינטגרל' },
        { val: 'no', name: 'No: below the ${x}$-axis the integral counts as negative', nameHe: 'לא: מתחת לציר ה-${x}$ האינטגרל נספר כשלילי' },
        { val: 'order', name: 'No: the area runs from ${\\ln 4}$ down to 0', nameHe: 'לא: השטח הולך מ-${\\ln 4}$ למטה עד 0' },
      ],
      correct: 'no',
      explain: 'From 0 to $\\ln 2$ the curve is below the axis: that part of the integral is negative and cancels some of the rest. The next slide splits it.',
      explainHe: 'מ-0 עד $\\ln 2$ העקומה מתחת לציר: החלק הזה של האינטגרל שלילי ומבטל חלק מהשאר. השקופית הבאה מפצלת אותו.',
    },
  },

  // 6 ─ Split at the crossing ──────────────────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'AreaChart',
    title: 'Split at the Crossing',
    titleHe: 'מפצלים בנקודת החיתוך',
    ratio: 36,
    widget: {
      type: 'LiveGraph',
      params: {
        graph: {
          view: { x: [-0.3, 1.7], y: [-1.3, 2.4] },
          fns: { f: 'e^x - 2' },
          layers: [
            { kind: 'vline', x: 'ln 4', label: 'x = ln 4' },
            { kind: 'strip', top: 'f', bottom: 'axis', from: '0', to: 'ln 4', label: 'y = eˣ − 2' },
          ],
        },
      },
    },
    notes: [
      { tone: 'write', head: 'An area whose sides cross', headHe: 'שטח שהצדדים שלו נחתכים', text: 'Find where the sides cross, and split the area there.\nIn each part: the side on top minus the side below.', textHe: 'מוצאים איפה הצדדים נחתכים, ומפצלים שם את השטח.\nבכל חלק: הצד העליון פחות הצד התחתון.' },
    ],
    check: {
      id: 'chk_split',
      calc: false,
      q: 'Find the area between $y = e^{x} - 2$, the $x$-axis, $x = 0$ and $x = \\ln 4$.',
      qHe: 'מצאו את השטח בין $y = e^{x} - 2$, ציר ה-$x$, $x = 0$ ו-$x = \\ln 4$.',
      options: [
        { val: 'A', text: '${1}$' },
        { val: 'B', text: '${3 - 4\\ln 2}$' },
        { val: 'C', text: '${2\\ln 2 - 1}$' },
      ],
      correct: 'A',
      expEn: 'They cross at $x = \\ln 2$. Below: $\\displaystyle\\int_0^{\\ln 2} \\left(2 - e^{x}\\right)dx = 2\\ln 2 - 1$. Above: $\\displaystyle\\int_{\\ln 2}^{\\ln 4} \\left(e^{x} - 2\\right)dx = 2 - 2\\ln 2$. Together: 1. B is the integral without splitting; C is only the part below.',
      expHe: 'הם נחתכים ב-$x = \\ln 2$. מתחת: $\\displaystyle\\int_0^{\\ln 2} \\left(2 - e^{x}\\right)dx = 2\\ln 2 - 1$. מעל: $\\displaystyle\\int_{\\ln 2}^{\\ln 4} \\left(e^{x} - 2\\right)dx = 2 - 2\\ln 2$. ביחד: 1. B הוא האינטגרל בלי פיצול; C הוא רק החלק שמתחת.',
    },
  },

  // 7 ─ The question before washers ───────────────────────────────────────
  {
    layout: 'split',
    accent: PINK,
    icon: 'HelpCircle',
    title: 'Turning a Region Between Two Curves',
    titleHe: 'מסובבים תחום בין שתי עקומות',
    content: '$y = \\sqrt{x}$ and $y = x$ meet at $x = 0$ and $x = 1$.',
    contentHe: '$y = \\sqrt{x}$ ו-$y = x$ נפגשות ב-$x = 0$ וב-$x = 1$.',
    activity: {
      id: 'act_washer',
      type: 'predict',
      calc: false,
      prompt: 'The region between them turns around the $x$-axis. Mr Bowen writes $V = \\pi\\int_0^1 (\\sqrt{x} - x)^2\\,dx$. Is he right?',
      promptHe: 'התחום שביניהן מסתובב סביב ציר ה-$x$. מר בואן כותב $V = \\pi\\int_0^1 (\\sqrt{x} - x)^2\\,dx$. האם הוא צודק?',
      options: [
        { val: 'yes', name: 'Yes: square the height of the region', nameHe: 'כן: מעלים בריבוע את גובה התחום' },
        { val: 'ring', name: 'No: it is ${\\pi\\int_0^1 \\left(x - x^2\\right)dx}$', nameHe: 'לא: זה ${\\pi\\int_0^1 \\left(x - x^2\\right)dx}$' },
        { val: 'plain', name: 'No: it is ${\\pi\\int_0^1 \\left(\\sqrt{x} - x\\right)dx}$', nameHe: 'לא: זה ${\\pi\\int_0^1 \\left(\\sqrt{x} - x\\right)dx}$' },
      ],
      correct: 'ring',
      explain: 'A slice of the solid is a ring: a disc of radius $\\sqrt{x}$ with a hole of radius $x$. Its area is $\\pi\\left(\\sqrt{x}\\right)^2 - \\pi x^2$. The next slide shows it.',
      explainHe: 'חתך של הגוף הוא טבעת: עיגול ברדיוס $\\sqrt{x}$ עם חור ברדיוס $x$. השטח שלה הוא $\\pi\\left(\\sqrt{x}\\right)^2 - \\pi x^2$. השקופית הבאה מראה את זה.',
    },
  },

  // 8 ─ Washers ────────────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'RotateCcw',
    title: 'Rings, Not Squares',
    titleHe: 'טבעות, לא ריבועים',
    ratio: 40,
    widget: {
      type: 'SpinSolid',
      params: { outer: 'sqrt(x)', inner: 'x', from: '0', to: '1', labels: { outer: 'y = √x', inner: 'y = x' } },
    },
    content: 'Turn it, then slice it.',
    contentHe: 'סובבו, ואז חתכו.',
    notes: [
      { tone: 'write', head: 'Between two curves', headHe: 'בין שתי עקומות', text: '$f$ is farther from the axis:\n$V = \\pi\\int_a^b \\left(f^2 - g^2\\right)dx$', textHe: '$f$ רחוקה יותר מהציר:\n$V = \\pi\\int_a^b \\left(f^2 - g^2\\right)dx$' },
    ],
    check: {
      id: 'chk_washer',
      calc: false,
      q: 'Find the volume when the region between $y = \\sqrt{x}$ and $y = x$ turns around the $x$-axis.',
      qHe: 'מצאו את הנפח כשהתחום בין $y = \\sqrt{x}$ ל-$y = x$ מסתובב סביב ציר ה-$x$.',
      options: [
        { val: 'A', text: '${\\dfrac{\\pi}{6}}$' },
        { val: 'B', text: '${\\dfrac{\\pi}{30}}$' },
        { val: 'C', text: '${\\dfrac{\\pi}{2}}$' },
      ],
      correct: 'A',
      expEn: '$\\pi\\displaystyle\\int_0^1 \\left(x - x^2\\right)dx = \\pi\\left(\\tfrac12 - \\tfrac13\\right) = \\dfrac{\\pi}{6}$. B squares the difference; C turns only $y = \\sqrt{x}$ and leaves the hole in.',
      expHe: '$\\pi\\displaystyle\\int_0^1 \\left(x - x^2\\right)dx = \\pi\\left(\\tfrac12 - \\tfrac13\\right) = \\dfrac{\\pi}{6}$. B מעלה בריבוע את ההפרש; C מסובב רק את $y = \\sqrt{x}$ וממלא את החור.',
    },
  },

  // 9 ─ Your turn: exact integrals of powers ───────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'PenLine',
    eyebrow: 'Your turn',
    eyebrowHe: 'תורכם',
    title: 'Exact Integrals of Powers',
    titleHe: 'אינטגרלים מדויקים של חזקות',
    activity: {
      id: 'act_power_defint',
      type: 'fill',
      prompt: 'Type each value exactly.',
      promptHe: 'הקלידו כל ערך בדיוק.',
      lines: [
        { defint: 'sqrt(x)', from: '1', to: '4', show: '14/3' },
        { defint: 'x^(-3/2)', from: '1', to: '4', show: '1' },
        { defint: 'x^(1/3)', from: '1', to: '8', show: '45/4' },
        { defint: '1/sqrt(x)', from: '1', to: '9', show: '4' },
      ],
      explain: '**a** $\\left[\\tfrac23 x^{3/2}\\right]_1^4 = \\tfrac23 \\cdot 8 - \\tfrac23$. **b** $\\left[-2x^{-1/2}\\right]_1^4 = -1 + 2$. **c** $\\left[\\tfrac34 x^{4/3}\\right]_1^8 = \\tfrac34 \\cdot 16 - \\tfrac34$. **d** $\\left[2\\sqrt{x}\\right]_1^9 = 6 - 2$.',
      explainHe: 'ב-**a**: $\\left[\\tfrac23 x^{3/2}\\right]_1^4 = \\tfrac23 \\cdot 8 - \\tfrac23$. ב-**b**: $\\left[-2x^{-1/2}\\right]_1^4 = -1 + 2$. ב-**c**: $\\left[\\tfrac34 x^{4/3}\\right]_1^8 = \\tfrac34 \\cdot 16 - \\tfrac34$. ב-**d**: $\\left[2\\sqrt{x}\\right]_1^9 = 6 - 2$.',
    },
  },

  // 10 ─ Reading the graph of f′ ────────────────────────────────────────────
  {
    layout: 'split',
    accent: BLUE,
    icon: 'LineChart',
    title: "Reading the Graph of f′",
    titleHe: "קוראים את הגרף של f′",
    ratio: 36,
    widget: {
      type: 'LiveGraph',
      params: {
        graph: {
          view: { x: [-0.4, 6.4], y: [-0.9, 3.3] },
          fns: { d: '(x - 1)(x - 3)e^(-x/2)' },
          layers: [
            { kind: 'curve', fn: 'd', label: "y = f′(x)", labelAt: '5.4', color: '#1d4ed8' },
          ],
        },
      },
    },
    notes: [
      { tone: 'write', head: "The graph of f′", headHe: "הגרף של f′", text: "Above the $x$-axis $f$ goes up; below it, $f$ goes down.\nWhere $f'$ crosses from $+$ to $-$, $f$ has a maximum; from $-$ to $+$, a minimum.", textHe: "מעל ציר ה-$x$, $f$ עולה; מתחתיו, $f$ יורדת.\nאיפה ש-$f'$ עוברת מ-$+$ ל-$-$, יש ל-$f$ מקסימום; מ-$-$ ל-$+$, מינימום." },
    ],
    check: {
      id: 'chk_fprime',
      calc: false,
      q: "The graph shows $y = f'(x)$. Where does $f$ have a maximum?",
      qHe: "בגרף מתוארת $y = f'(x)$. איפה יש ל-$f$ מקסימום?",
      options: [
        { val: 'A', text: '${x = 1}$' },
        { val: 'B', text: '${x = 3}$' },
        { val: 'C', text: '${x = 2}$' },
      ],
      correct: 'A',
      expEn: "$f'$ goes from $+$ to $-$ at $x = 1$: $f$ goes up, then down. At $x = 3$, $f$ has a minimum. Near $x = 2$, $f'$ is lowest: that is where $f$ falls fastest.",
      expHe: "$f'$ עוברת מ-$+$ ל-$-$ ב-$x = 1$: $f$ עולה, ואז יורדת. ב-$x = 3$ יש ל-$f$ מינימום. ליד $x = 2$, $f'$ הכי נמוכה: שם $f$ יורדת הכי מהר.",
    },
  },

  // 11 ─ The area under f′ ──────────────────────────────────────────────────
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'Sigma',
    title: "The Area Under f′",
    titleHe: "השטח מתחת ל-f′",
    content: "The area under $f'$ is how much $f$ changes.",
    contentHe: "השטח מתחת ל-$f'$ הוא כמה $f$ משתנה.",
    notes: [
      { tone: 'write', head: "The area under f′", headHe: "השטח מתחת ל-f′", text: "$\\displaystyle\\int_a^b f'(x)\\,dx = f(b) - f(a)$", textHe: "$\\displaystyle\\int_a^b f'(x)\\,dx = f(b) - f(a)$" },
    ],
    check: {
      id: 'chk_change',
      calc: false,
      q: "$f(1) = 2$. Between $x = 1$ and $x = 3$ the graph of $f'$ is below the $x$-axis, and the area there is $\\tfrac12$. Find $f(3)$.",
      qHe: "$f(1) = 2$. בין $x = 1$ ל-$x = 3$ הגרף של $f'$ מתחת לציר ה-$x$, והשטח שם הוא $\\tfrac12$. מצאו את $f(3)$.",
      options: [
        { val: 'A', text: '${\\tfrac32}$' },
        { val: 'B', text: '${\\tfrac52}$' },
        { val: 'C', text: '${-\\tfrac12}$' },
      ],
      correct: 'A',
      expEn: "Below the axis, $\\displaystyle\\int_1^3 f'(x)\\,dx = -\\tfrac12$, so $f(3) = f(1) - \\tfrac12 = \\tfrac32$. B adds the area, as if $f$ went up; C forgets $f(1)$.",
      expHe: "מתחת לציר, $\\displaystyle\\int_1^3 f'(x)\\,dx = -\\tfrac12$, ולכן $f(3) = f(1) - \\tfrac12 = \\tfrac32$. B מוסיף את השטח, כאילו $f$ עולה; C שוכח את $f(1)$.",
    },
  },

  // 12 ─ h from h′ and a point ──────────────────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'MapPin',
    title: "A Function From Its Derivative",
    titleHe: "פונקציה מתוך הנגזרת שלה",
    content: "$h'(x)$ gives $h(x)$ up to $+\\,C$.\nA point on the graph of $h$ gives $C$.",
    contentHe: "$h'(x)$ נותנת את $h(x)$ עד כדי $+\\,C$.\nנקודה על הגרף של $h$ נותנת את $C$.",
    check: {
      id: 'chk_h',
      calc: false,
      q: "$h'(x) = e^{x} - \\dfrac{1}{x}$ for $x > 0$, and the graph of $h$ passes through $(1, e)$. Find $h(x)$.",
      qHe: "$h'(x) = e^{x} - \\dfrac{1}{x}$ עבור $x > 0$, והגרף של $h$ עובר דרך $(1, e)$. מצאו את $h(x)$.",
      options: [
        { val: 'A', text: '${e^{x} - \\ln x}$' },
        { val: 'B', text: '${e^{x} - \\ln x + e}$' },
        { val: 'C', text: '${e^{x} + \\dfrac{1}{x^2}}$' },
      ],
      correct: 'A',
      expEn: '$h(x) = e^{x} - \\ln x + C$, and $h(1) = e - 0 + C = e$, so $C = 0$. B takes $C$ to be the $y$ of the point; C differentiates instead of integrating.',
      expHe: '$h(x) = e^{x} - \\ln x + C$, ו-$h(1) = e - 0 + C = e$, ולכן $C = 0$. B לוקח את $C$ כ-$y$ של הנקודה; C גוזר במקום למצוא אינטגרל.',
    },
  },

  // 13 ─ The graph of |f(x)| ────────────────────────────────────────────────
  {
    layout: 'split',
    accent: PINK,
    icon: 'ArrowUpDown',
    title: 'The Graph of |f(x)|',
    titleHe: 'הגרף של |f(x)|',
    ratio: 36,
    widget: {
      type: 'LiveGraph',
      params: {
        graph: {
          view: { x: [-0.3, 4.3], y: [-2.4, 2.2] },
          fns: { f: 'ln x' },
          layers: [
            { kind: 'asym', x: '0' },
            { kind: 'curve', fn: 'f', label: 'y = ln x', labelAt: '3.2' },
          ],
        },
      },
    },
    notes: [
      { tone: 'write', head: 'The graph of |f(x)|', headHe: 'הגרף של |f(x)|', text: 'Where $f \\ge 0$ it stays. Where $f < 0$ it turns up: $|f| = -f$.\n$|f|$ meets the $x$-axis where $f$ does.', textHe: 'איפה ש-$f \\ge 0$ הוא נשאר. איפה ש-$f < 0$ הוא מתהפך למעלה: $|f| = -f$.\n$|f|$ חותכת את ציר ה-$x$ איפה ש-$f$ חותכת אותו.' },
    ],
    check: {
      id: 'chk_abs',
      calc: false,
      q: 'How many solutions does $|\\ln x| = 1$ have?',
      qHe: 'כמה פתרונות יש למשוואה $|\\ln x| = 1$?',
      options: [
        { val: 'A', text: '${2}$' },
        { val: 'B', text: '${1}$' },
        { val: 'C', text: '${0}$' },
      ],
      correct: 'A',
      expEn: '$\\ln x = 1$ or $\\ln x = -1$: $x = e$ or $x = \\dfrac{1}{e}$. B forgets the part of the graph that turned up.',
      expHe: '$\\ln x = 1$ או $\\ln x = -1$: $x = e$ או $x = \\dfrac{1}{e}$. B שוכח את החלק של הגרף שהתהפך למעלה.',
    },
  },

  // 14 ─ An area that does not depend on a ─────────────────────────────────
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'Divide',
    title: 'Does It Depend on a?',
    titleHe: 'האם זה תלוי ב-a?',
    content: 'The Bagrut asks: show that the area does not depend on $a$.',
    contentHe: 'שאלת בגרות: הראו שהשטח לא תלוי ב-$a$.',
    check: {
      id: 'chk_depend',
      calc: false,
      q: 'For $a > 0$, find the area under $y = \\dfrac{1}{x}$ from $x = a$ to $x = 2a$.',
      qHe: 'עבור $a > 0$, מצאו את השטח מתחת ל-$y = \\dfrac{1}{x}$ מ-$x = a$ עד $x = 2a$.',
      options: [
        { val: 'A', text: '${\\ln 2}$' },
        { val: 'B', text: '${\\ln a}$' },
        { val: 'C', text: '${a\\ln 2}$' },
      ],
      correct: 'A',
      expEn: '$\\ln 2a - \\ln a = \\ln\\dfrac{2a}{a} = \\ln 2$: the same for every $a$. B is $\\ln 2a - \\ln 2$; C takes $a$ out of the log as if it were a power.',
      expHe: '$\\ln 2a - \\ln a = \\ln\\dfrac{2a}{a} = \\ln 2$: אותו דבר לכל $a$. B הוא $\\ln 2a - \\ln 2$; C מוציא את $a$ מהלוג כאילו היה חזקה.',
    },
  },

  // 15 ─ How a Bagrut question is built ─────────────────────────────────────
  {
    layout: 'split',
    accent: BLUE,
    icon: 'Milestone',
    title: 'How a Bagrut Question Is Built',
    titleHe: 'איך בנויה שאלת בגרות',
    content: '1 Domain, asymptotes, where it meets the axes\n2 Extreme points and their type\n3 A sketch\n4 A parameter from a given fact\n5 An area, a volume, or a new function',
    contentHe: '1 תחום הגדרה, אסימפטוטות, נקודות חיתוך עם הצירים\n2 נקודות קיצון וסוגן\n3 סקיצה\n4 פרמטר מתוך נתון\n5 שטח, נפח, או פונקציה חדשה',
    notes: [
      { tone: 'tip', head: 'When a part is hard', headHe: 'כשסעיף קשה', text: 'Each part uses the parts before it: look back at what you found.\nStuck? The question often gives what the next part needs ("show that…", a point, a value), so go on.', textHe: 'כל סעיף משתמש בסעיפים שלפניו: הסתכלו על מה שמצאתם.\nנתקעתם? השאלה נותנת לעתים קרובות את מה שהסעיף הבא צריך ("הראו ש...", נקודה, ערך), אז המשיכו.' },
    ],
  },

  // 16 ─ Done ───────────────────────────────────────────────────────────────
  {
    layout: 'hero',
    color: GREEN,
    icon: 'CheckCircle2',
    title: 'Lesson Complete!',
    titleHe: 'השיעור הסתיים!',
    subtitle: 'Now practise: **Bagrut questions 1**, **Volumes** and **Bagrut questions 2**. Then the quiz.',
    subtitleHe: 'עכשיו תרגלו: **שאלות בגרות 1**, **נפחים** ו**שאלות בגרות 2**. אחר כך הבוחן.',
  },
];

// Number the "Write this down" boxes and put the counts on the title slide (as Units 1-4).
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
