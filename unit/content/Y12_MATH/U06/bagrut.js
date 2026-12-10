// Year 12 Maths · Unit 6 · Bagrut questions on trig functions, played by the step engine
// (unit/src/stepPractice). Five whole questions in the shape of the 5-unit Bagrut's trig
// function questions: a function on a closed interval, then every part in order, each part a
// step, with the live graph (utils/liveGraph.js, x in multiples of π) filling in as the parts
// are answered. As Unit 5: every part asked in order (level focus).
//   t1 sin x + cos x on [0, 2π]: where it meets the x-axis, f′, the extreme points with the
//      ends, an antiderivative, the area below the axis
//   t2 sin x and sin 2x on [0, π]: where they meet (never divide by sin x), which is on top,
//      the two parts, the total (one integral gives 2, not the area)
//   t3 x + 2 cos x on [0, π]: f′, its zeros, the inner extreme points, the y of the max, the
//      ends, the area under the graph
//   t4 1/cos x: the asymptote, the region turned (y², tan x), the volume, a from the volume
//   t5 cos² x on [0, π]: f′, its zeros with the ends, the extreme points, the k for two
//      solutions (k = 1 counts), "show that", the area
// New functions and numbers, inspired by the kind of question the Bagrut asks; none is copied.
//
// NOTHING GIVEN AWAY (Bowen, 30 November 2026): titles and subs say what to find; the method
// is in the Hint. Every number and expression is TYPED (calcExpr reads sin, cos and tan, and
// sin^2 x), π typed as pi. CALCULATOR OR NOT: every step is exact (No calculator).
// English and Hebrew; the Hebrew keeps every expression inside $…$.

const opt = (id, text, textHe) => ({ id, text, textHe: textHe ?? text });
const N = false;
const fn = (answer, before, extra = {}) => ({ type: 'calc', kind: 'fn', answer, before, ...extra });
const anti = (answer, before = '$F(x) =$') => ({ type: 'calc', kind: 'anti', answer, before, after: '$+\\ C$' });
const val = (answer, before) => ({ type: 'calc', kind: 'value', answer, before });
const list = (answer, before = '$x =$') => ({ type: 'calc', kind: 'list', answer, before });
const choice = (options, answer) => ({ type: 'choice', options, answer, shuffle: true });
const D = "$f'(x) =$";
const S = '$S =$';
const COMMAS = { sub: 'In the interval. Type π as pi; separate values with commas.', subHe: 'בתחום. את π מקלידים pi; הפרידו ערכים בפסיקים.' };
const EXACT = { sub: 'Exactly: leave π and roots in.', subHe: 'בדיוק: השאירו את π ואת השורשים.' };

const items = [
  {
    id: 't1', level: 'focus',
    prompt: 'Given $f(x) = \\sin x + \\cos x$ for $0 \\le x \\le 2\\pi$. Find where its graph meets the $x$-axis, $f\'(x)$, and the extreme points of $f$ (the ends of the interval too) and their types. Then find the area bounded by the graph of $f$ and the $x$-axis between the two points where they meet.',
    promptHe: 'נתונה $f(x) = \\sin x + \\cos x$ עבור $0 \\le x \\le 2\\pi$. מצאו איפה הגרף שלה חותך את ציר ה-$x$, את $f\'(x)$, ואת נקודות הקיצון של $f$ (גם בקצות התחום) ואת סוגן. אחר כך מצאו את השטח המוגבל על ידי הגרף של $f$ וציר ה-$x$ בין שתי נקודות החיתוך שלהם.',
    graph: {
      view: { x: [-0.35, 6.65], y: [-1.75, 2.15], piStep: 0.5 },
      fns: { f: 'sin x + cos x' },
      layers: [
        { kind: 'vline', x: '2pi', label: 'x = 2π' },
        { kind: 'point', on: 'f', x: '3pi/4', label: '(3π/4, 0)', at: 'cut', pos: 'right' },
        { kind: 'point', on: 'f', x: '7pi/4', label: '(7π/4, 0)', at: 'cut', pos: 'left' },
        { kind: 'point', on: 'f', x: 'pi/4', label: 'max (π/4, √2)', at: 'pts', pos: 'above' },
        { kind: 'point', on: 'f', x: '5pi/4', label: 'min (5π/4, −√2)', at: 'pts', pos: 'right' },
        { kind: 'point', on: 'f', x: '0', label: 'min (0, 1)', at: 'pts', pos: 'below' },
        { kind: 'point', on: 'f', x: '2pi', label: 'max (2π, 1)', at: 'pts', pos: 'left' },
        { kind: 'curve', fn: 'f', from: '0', to: '2pi', at: 'pts' },
        { kind: 'region', top: 'axis', bottom: 'f', from: '3pi/4', to: '7pi/4', label: 'S', value: { text: 'S = 2√2', at: 'S' }, at: 'pts' },
      ],
    },
    steps: [
      {
        id: 'cut', calc: N,
        title: 'Where the graph meets the x-axis', titleHe: 'איפה הגרף חותך את ציר x',
        ...COMMAS,
        input: list('3pi/4, 7pi/4'),
        line: '$\\sin x = -\\cos x$: $\\tan x = -1$, $x = \\tfrac{3\\pi}{4}$ or $x = \\tfrac{7\\pi}{4}$', lineHe: '$\\sin x = -\\cos x$: $\\tan x = -1$, $x = \\tfrac{3\\pi}{4}$ או $x = \\tfrac{7\\pi}{4}$',
        hint: 'Divide by $\\cos x$ (it is not 0 there): $\\tan x = -1$. tan repeats every $\\pi$.', hintHe: 'חלקו ב-$\\cos x$ (הוא לא 0 שם): $\\tan x = -1$. tan חוזר על עצמו כל $\\pi$.',
        slips: [
          { value: '3pi/4', key: 'one', msg: 'In $[0, 2\\pi]$ there are two solutions, $\\pi$ apart.', msgHe: 'ב-$[0, 2\\pi]$ יש שני פתרונות, במרחק $\\pi$ זה מזה.' },
          { value: '-pi/4, 3pi/4', key: 'out', msg: '$-\\tfrac{\\pi}{4}$ is outside the interval: add $2\\pi$.', msgHe: '$-\\tfrac{\\pi}{4}$ מחוץ לתחום: הוסיפו $2\\pi$.' },
        ],
      },
      {
        id: 'd', calc: N,
        title: "Find f′(x)", titleHe: "מצאו את f′(x)",
        input: fn('cos x - sin x', D),
        line: "$f'(x) = \\cos x - \\sin x$",
        hint: "$(\\sin x)' = \\cos x$ and $(\\cos x)' = -\\sin x$.", hintHe: "$(\\sin x)' = \\cos x$ ו-$(\\cos x)' = -\\sin x$.",
        slips: [{ value: 'cos x + sin x', key: 'sign', msg: "$(\\cos x)' = -\\sin x$: a minus.", msgHe: "$(\\cos x)' = -\\sin x$: עם מינוס." }],
      },
      {
        id: 'zero', calc: N,
        title: "Solve f′(x) = 0", titleHe: "פתרו f′(x) = 0",
        ...COMMAS,
        input: list('pi/4, 5pi/4'),
        line: '$\\cos x = \\sin x$: $\\tan x = 1$, $x = \\tfrac{\\pi}{4}$ or $x = \\tfrac{5\\pi}{4}$', lineHe: '$\\cos x = \\sin x$: $\\tan x = 1$, $x = \\tfrac{\\pi}{4}$ או $x = \\tfrac{5\\pi}{4}$',
        hint: 'Divide by $\\cos x$ again: $\\tan x = 1$.', hintHe: 'חלקו שוב ב-$\\cos x$: $\\tan x = 1$.',
        slips: [{ value: 'pi/4', key: 'one', msg: '$\\tan x = 1$ again $\\pi$ later, still in the interval.', msgHe: '$\\tan x = 1$ שוב $\\pi$ אחר כך, עדיין בתחום.' }],
      },
      {
        id: 'pts', calc: N,
        title: 'The extreme points and their types', titleHe: 'נקודות הקיצון וסוגן',
        sub: 'The ends of the interval too.', subHe: 'גם בקצות התחום.',
        input: choice([
          opt('right', 'max $\\left(\\tfrac{\\pi}{4}, \\sqrt{2}\\right)$, min $\\left(\\tfrac{5\\pi}{4}, -\\sqrt{2}\\right)$; ends: min $(0, 1)$, max $(2\\pi, 1)$', 'מקסימום $\\left(\\tfrac{\\pi}{4}, \\sqrt{2}\\right)$, מינימום $\\left(\\tfrac{5\\pi}{4}, -\\sqrt{2}\\right)$; בקצוות: מינימום $(0, 1)$, מקסימום $(2\\pi, 1)$'),
          opt('noEnds', 'max $\\left(\\tfrac{\\pi}{4}, \\sqrt{2}\\right)$, min $\\left(\\tfrac{5\\pi}{4}, -\\sqrt{2}\\right)$ only', 'רק מקסימום $\\left(\\tfrac{\\pi}{4}, \\sqrt{2}\\right)$ ומינימום $\\left(\\tfrac{5\\pi}{4}, -\\sqrt{2}\\right)$'),
          opt('swap', 'max $\\left(\\tfrac{\\pi}{4}, \\sqrt{2}\\right)$, min $\\left(\\tfrac{5\\pi}{4}, -\\sqrt{2}\\right)$; ends: max $(0, 1)$, min $(2\\pi, 1)$', 'מקסימום $\\left(\\tfrac{\\pi}{4}, \\sqrt{2}\\right)$, מינימום $\\left(\\tfrac{5\\pi}{4}, -\\sqrt{2}\\right)$; בקצוות: מקסימום $(0, 1)$, מינימום $(2\\pi, 1)$'),
        ], 'right'),
        line: "$f'$: $+$, $-$, $+$. max $\\left(\\tfrac{\\pi}{4}, \\sqrt{2}\\right)$, min $\\left(\\tfrac{5\\pi}{4}, -\\sqrt{2}\\right)$; $f$ goes up from $(0, 1)$ and up to $(2\\pi, 1)$",
        lineHe: "$f'$: $+$, $-$, $+$. מקסימום $\\left(\\tfrac{\\pi}{4}, \\sqrt{2}\\right)$, מינימום $\\left(\\tfrac{5\\pi}{4}, -\\sqrt{2}\\right)$; $f$ עולה מ-$(0, 1)$ ועולה עד $(2\\pi, 1)$",
        hint: "On a closed interval the ends are extreme points too. $f'(0) = 1 > 0$: which way does $f$ go from $x = 0$?", hintHe: "בתחום סגור גם הקצוות הם נקודות קיצון. $f'(0) = 1 > 0$: לאן $f$ הולכת מ-$x = 0$?",
        slips: [
          { value: 'noEnds', key: 'ends', msg: 'On a closed interval, each end is an extreme point too.', msgHe: 'בתחום סגור, כל קצה הוא גם נקודת קיצון.' },
          { value: 'swap', key: 'endType', msg: "$f'(0) > 0$: $f$ goes up from $x = 0$, so $(0, 1)$ is a minimum.", msgHe: "$f'(0) > 0$: $f$ עולה מ-$x = 0$, ולכן $(0, 1)$ היא מינימום." },
        ],
      },
      {
        id: 'F', calc: N,
        title: 'An antiderivative of f', titleHe: 'פונקציה קדומה של f',
        input: anti('sin x - cos x'),
        line: '$F(x) = -\\cos x + \\sin x$',
        hint: '$\\displaystyle\\int \\sin x\\,dx = -\\cos x + C$ and $\\displaystyle\\int \\cos x\\,dx = \\sin x + C$.', hintHe: '$\\displaystyle\\int \\sin x\\,dx = -\\cos x + C$ ו-$\\displaystyle\\int \\cos x\\,dx = \\sin x + C$.',
        slips: [{ value: 'cos x - sin x', key: 'deriv', msg: "That is $f'(x)$. Integrate.", msgHe: "זו $f'(x)$. מצאו אינטגרל." }],
      },
      {
        id: 'S', calc: N,
        title: 'The area', titleHe: 'השטח',
        ...EXACT,
        input: val('2sqrt(2)', S),
        line: '$\\displaystyle\\int_{3\\pi/4}^{7\\pi/4} f(x)\\,dx = F\\left(\\tfrac{7\\pi}{4}\\right) - F\\left(\\tfrac{3\\pi}{4}\\right) = -\\sqrt{2} - \\sqrt{2} = -2\\sqrt{2}$: $S = 2\\sqrt{2}$',
        hint: 'Between the two points the graph is below the axis: $S = F\\left(\\tfrac{3\\pi}{4}\\right) - F\\left(\\tfrac{7\\pi}{4}\\right)$.', hintHe: 'בין שתי הנקודות הגרף מתחת לציר: $S = F\\left(\\tfrac{3\\pi}{4}\\right) - F\\left(\\tfrac{7\\pi}{4}\\right)$.',
        slips: [
          { value: '-2sqrt(2)', key: 'neg', msg: 'An area is never negative: the region is below the axis.', msgHe: 'שטח אף פעם לא שלילי: התחום מתחת לציר.' },
          { value: 'sqrt(2)', key: 'one', msg: 'That is one end. $F\\left(\\tfrac{7\\pi}{4}\\right) = -\\sqrt{2}$ and $F\\left(\\tfrac{3\\pi}{4}\\right) = \\sqrt{2}$.', msgHe: 'זה קצה אחד. $F\\left(\\tfrac{7\\pi}{4}\\right) = -\\sqrt{2}$ ו-$F\\left(\\tfrac{3\\pi}{4}\\right) = \\sqrt{2}$.' },
        ],
      },
    ],
  },
  {
    id: 't2', level: 'focus',
    prompt: 'Given $f(x) = \\sin x$ and $g(x) = \\sin 2x$ for $0 \\le x \\le \\pi$. Find where their graphs meet in the interval. Then find the total area between the two graphs in the interval.',
    promptHe: 'נתונות $f(x) = \\sin x$ ו-$g(x) = \\sin 2x$ עבור $0 \\le x \\le \\pi$. מצאו איפה הגרפים שלהן נפגשים בתחום. אחר כך מצאו את השטח הכולל בין שני הגרפים בתחום.',
    graph: {
      view: { x: [-0.3, 3.45], y: [-1.3, 1.35], piStep: 0.25 },
      fns: { f: 'sin x', g: 'sin(2x)' },
      layers: [
        { kind: 'curve', fn: 'f', from: '0', to: 'pi', label: 'y = sin x', labelAt: '2.6' },
        { kind: 'curve', fn: 'g', from: '0', to: 'pi', label: 'y = sin 2x', labelAt: '2.2', labelBelow: true },
        { kind: 'point', on: 'f', x: 'pi/3', label: '(π/3, √3/2)', at: 'meet', pos: 'above' },
        { kind: 'region', top: 'g', bottom: 'f', from: '0', to: 'pi/3', labelAt: '0.55', label: 'S₁', value: { text: 'S₁ = 1/4', at: 'S1' }, at: 'top' },
        { kind: 'region', top: 'f', bottom: 'g', from: 'pi/3', to: 'pi', labelAt: '2.1', label: 'S₂', value: { text: 'S₂ = 9/4', at: 'S2' }, at: 'S1' },
      ],
    },
    steps: [
      {
        id: 'meet', calc: N,
        title: 'Where the graphs meet', titleHe: 'איפה הגרפים נפגשים',
        ...COMMAS,
        input: list('0, pi/3, pi'),
        line: '$2\\sin x\\cos x = \\sin x$: $\\sin x\\,(2\\cos x - 1) = 0$, $x = 0$, $\\tfrac{\\pi}{3}$ or $\\pi$', lineHe: '$2\\sin x\\cos x = \\sin x$: $\\sin x\\,(2\\cos x - 1) = 0$, $x = 0$, $\\tfrac{\\pi}{3}$ או $\\pi$',
        hint: '$\\sin 2x = 2\\sin x\\cos x$. Take $\\sin x$ out as a factor: never divide by it.', hintHe: '$\\sin 2x = 2\\sin x\\cos x$. הוציאו את $\\sin x$ כגורם משותף: אף פעם לא מחלקים בו.',
        slips: [
          { value: 'pi/3', key: 'divide', msg: 'Dividing by $\\sin x$ lost two solutions: $\\sin x = 0$ in the interval too.', msgHe: 'החלוקה ב-$\\sin x$ איבדה שני פתרונות: גם $\\sin x = 0$ בתחום.' },
          { value: '0, pi/3, 5pi/3, pi', key: 'out', msg: '$\\tfrac{5\\pi}{3}$ is outside $[0, \\pi]$.', msgHe: '$\\tfrac{5\\pi}{3}$ מחוץ ל-$[0, \\pi]$.' },
        ],
      },
      {
        id: 'top', calc: N,
        title: 'The graph on top, left of π/3', titleHe: 'הגרף העליון, משמאל ל-π/3',
        input: choice([opt('g', '$y = \\sin 2x$'), opt('f', '$y = \\sin x$'), opt('same', 'Neither: they are equal there', 'אף אחד: הם שווים שם')], 'g'),
        line: 'At $x = \\tfrac{\\pi}{4}$: $\\sin\\tfrac{\\pi}{2} = 1 > \\sin\\tfrac{\\pi}{4}$, so $\\sin 2x$ is on top', lineHe: 'ב-$x = \\tfrac{\\pi}{4}$: $\\sin\\tfrac{\\pi}{2} = 1 > \\sin\\tfrac{\\pi}{4}$, ולכן $\\sin 2x$ עליון',
        hint: 'Compare them at $x = \\tfrac{\\pi}{4}$.', hintHe: 'השוו ביניהם ב-$x = \\tfrac{\\pi}{4}$.',
        slips: [
          { value: 'f', key: 'top', msg: 'At $x = \\tfrac{\\pi}{4}$: $\\sin 2x = 1$ and $\\sin x = \\tfrac{\\sqrt{2}}{2}$.', msgHe: 'ב-$x = \\tfrac{\\pi}{4}$: $\\sin 2x = 1$ ו-$\\sin x = \\tfrac{\\sqrt{2}}{2}$.' },
          { value: 'same', key: 'equal', msg: 'They are equal only where they meet.', msgHe: 'הם שווים רק בנקודות המפגש.' },
        ],
      },
      {
        id: 'S1', calc: N,
        title: 'The left part of the area', titleHe: 'החלק השמאלי של השטח',
        sub: 'Top minus bottom, exactly.', subHe: 'עליון פחות תחתון, בדיוק.',
        input: val('1/4', '$S_1 =$'),
        line: '$S_1 = \\displaystyle\\int_0^{\\pi/3} (\\sin 2x - \\sin x)\\,dx = \\left[-\\tfrac12\\cos 2x + \\cos x\\right]_0^{\\pi/3} = \\tfrac34 - \\tfrac12 = \\tfrac14$',
        hint: '$\\displaystyle\\int \\sin 2x\\,dx = -\\tfrac12\\cos 2x + C$: divide by 2.', hintHe: '$\\displaystyle\\int \\sin 2x\\,dx = -\\tfrac12\\cos 2x + C$: מחלקים ב-2.',
        slips: [{ value: '-1/4', key: 'flip', msg: 'That is bottom minus top.', msgHe: 'זה תחתון פחות עליון.' }],
      },
      {
        id: 'S2', calc: N,
        title: 'The right part of the area', titleHe: 'החלק הימני של השטח',
        sub: 'Which graph is on top now?', subHe: 'איזה גרף עליון עכשיו?',
        input: val('9/4', '$S_2 =$'),
        line: '$S_2 = \\displaystyle\\int_{\\pi/3}^{\\pi} (\\sin x - \\sin 2x)\\,dx = \\left[-\\cos x + \\tfrac12\\cos 2x\\right]_{\\pi/3}^{\\pi} = \\tfrac32 + \\tfrac34 = \\tfrac94$',
        hint: 'Right of $\\tfrac{\\pi}{3}$, $\\sin x$ is on top. $\\cos\\tfrac{2\\pi}{3} = -\\tfrac12$.', hintHe: 'מימין ל-$\\tfrac{\\pi}{3}$, $\\sin x$ עליון. $\\cos\\tfrac{2\\pi}{3} = -\\tfrac12$.',
        slips: [{ value: '-9/4', key: 'flip', msg: 'Right of $\\tfrac{\\pi}{3}$, $\\sin x$ is on top.', msgHe: 'מימין ל-$\\tfrac{\\pi}{3}$, $\\sin x$ עליון.' }],
      },
      {
        id: 'S', calc: N,
        title: 'The total area', titleHe: 'השטח הכולל',
        input: val('5/2', S),
        line: '$S = \\tfrac14 + \\tfrac94 = \\tfrac52$',
        hint: 'Add the two parts.', hintHe: 'חברו את שני החלקים.',
        slips: [{ value: '2', key: 'cancel', msg: 'One integral from 0 to $\\pi$ gives 2: the parts partly cancel. Add the two areas.', msgHe: 'אינטגרל אחד מ-0 עד $\\pi$ נותן 2: החלקים מבטלים זה את זה בחלקם. חברו את שני השטחים.' }],
      },
    ],
  },
  {
    id: 't3', level: 'focus',
    prompt: 'Given $f(x) = x + 2\\cos x$ for $0 \\le x \\le \\pi$. Find $f\'(x)$, the extreme points of $f$ inside the interval and at its ends, and their types. The graph of $f$ stays above the $x$-axis: find the area between the graph of $f$, the $x$-axis and the line $x = \\pi$.',
    promptHe: 'נתונה $f(x) = x + 2\\cos x$ עבור $0 \\le x \\le \\pi$. מצאו את $f\'(x)$, את נקודות הקיצון של $f$ בתוך התחום ובקצותיו, ואת סוגן. הגרף של $f$ נמצא מעל ציר ה-$x$: מצאו את השטח בין הגרף של $f$, ציר ה-$x$ והישר $x = \\pi$.',
    graph: {
      view: { x: [-0.3, 3.5], y: [-0.4, 3.1], piStep: 0.25 },
      fns: { f: 'x + 2cos x' },
      layers: [
        { kind: 'vline', x: 'pi', label: 'x = π' },
        { kind: 'point', on: 'f', x: 'pi/6', label: 'max (π/6, π/6 + √3)', at: 'ymax', pos: 'above' },
        { kind: 'point', on: 'f', x: '5pi/6', label: 'min (5π/6, 5π/6 − √3)', at: 'inner', pos: 'below' },
        { kind: 'point', on: 'f', x: '0', label: 'min (0, 2)', at: 'ends', pos: 'right' },
        { kind: 'point', on: 'f', x: 'pi', label: 'max (π, π − 2)', at: 'ends', pos: 'left' },
        { kind: 'curve', fn: 'f', from: '0', to: 'pi', label: 'y = f(x)', labelAt: '1.6', at: 'ends' },
        { kind: 'region', top: 'f', bottom: 'axis', from: '0', to: 'pi', labelAt: '1.6', label: 'S', value: { text: 'S = π²/2', at: 'S' }, at: 'ends' },
      ],
    },
    steps: [
      {
        id: 'd', calc: N,
        title: "Find f′(x)", titleHe: "מצאו את f′(x)",
        input: fn('1 - 2sin x', D),
        line: "$f'(x) = 1 - 2\\sin x$",
        hint: "$(\\cos x)' = -\\sin x$.", hintHe: "$(\\cos x)' = -\\sin x$.",
        slips: [{ value: '1 + 2sin x', key: 'sign', msg: "$(\\cos x)' = -\\sin x$: a minus.", msgHe: "$(\\cos x)' = -\\sin x$: עם מינוס." }],
      },
      {
        id: 'zero', calc: N,
        title: "Solve f′(x) = 0", titleHe: "פתרו f′(x) = 0",
        ...COMMAS,
        input: list('pi/6, 5pi/6'),
        line: '$\\sin x = \\tfrac12$: $x = \\tfrac{\\pi}{6}$ or $x = \\pi - \\tfrac{\\pi}{6} = \\tfrac{5\\pi}{6}$', lineHe: '$\\sin x = \\tfrac12$: $x = \\tfrac{\\pi}{6}$ או $x = \\pi - \\tfrac{\\pi}{6} = \\tfrac{5\\pi}{6}$',
        hint: '$\\sin x = \\sin\\alpha$ gives $x = \\alpha$ and $x = \\pi - \\alpha$ (then add $2\\pi k$).', hintHe: '$\\sin x = \\sin\\alpha$ נותן $x = \\alpha$ ו-$x = \\pi - \\alpha$ (ואז מוסיפים $2\\pi k$).',
        slips: [
          { value: 'pi/6', key: 'one', msg: '$\\sin x = \\tfrac12$ twice in $[0, \\pi]$: at $\\alpha$ and at $\\pi - \\alpha$.', msgHe: '$\\sin x = \\tfrac12$ פעמיים ב-$[0, \\pi]$: ב-$\\alpha$ וב-$\\pi - \\alpha$.' },
          { value: 'pi/3, 2pi/3', key: 'value', msg: '$\\sin\\tfrac{\\pi}{3} = \\tfrac{\\sqrt{3}}{2}$, not $\\tfrac12$.', msgHe: '$\\sin\\tfrac{\\pi}{3} = \\tfrac{\\sqrt{3}}{2}$, לא $\\tfrac12$.' },
        ],
      },
      {
        id: 'inner', calc: N,
        title: 'The types of the two points', titleHe: 'הסוגים של שתי הנקודות',
        input: choice([
          opt('right', 'max at $\\tfrac{\\pi}{6}$, min at $\\tfrac{5\\pi}{6}$', 'מקסימום ב-$\\tfrac{\\pi}{6}$, מינימום ב-$\\tfrac{5\\pi}{6}$'),
          opt('swap', 'min at $\\tfrac{\\pi}{6}$, max at $\\tfrac{5\\pi}{6}$', 'מינימום ב-$\\tfrac{\\pi}{6}$, מקסימום ב-$\\tfrac{5\\pi}{6}$'),
          opt('both', 'both maxima', 'שתיהן מקסימום'),
        ], 'right'),
        line: "$f'$: $+$, $-$, $+$: max at $\\tfrac{\\pi}{6}$, min at $\\tfrac{5\\pi}{6}$", lineHe: "$f'$: $+$, $-$, $+$: מקסימום ב-$\\tfrac{\\pi}{6}$, מינימום ב-$\\tfrac{5\\pi}{6}$",
        hint: "Try $x = 0$, $\\tfrac{\\pi}{2}$ and $\\pi$ in $f'(x)$.", hintHe: "נסו $x = 0$, $\\tfrac{\\pi}{2}$ ו-$\\pi$ ב-$f'(x)$.",
        slips: [
          { value: 'swap', key: 'type', msg: "$f'(0) = 1 > 0$ and $f'\\left(\\tfrac{\\pi}{2}\\right) = -1 < 0$: up, then down at $\\tfrac{\\pi}{6}$.", msgHe: "$f'(0) = 1 > 0$ ו-$f'\\left(\\tfrac{\\pi}{2}\\right) = -1 < 0$: עולה ואז יורדת ב-$\\tfrac{\\pi}{6}$." },
          { value: 'both', key: 'both', msg: "Between two maxima there must be a minimum. Check the signs of $f'$.", msgHe: "בין שני מקסימומים חייב להיות מינימום. בדקו את הסימנים של $f'$." },
        ],
      },
      {
        id: 'ymax', calc: N,
        title: 'The y of the maximum', titleHe: 'ה-y של המקסימום',
        ...EXACT,
        input: val('pi/6 + sqrt(3)', '$y =$'),
        line: '$f\\left(\\tfrac{\\pi}{6}\\right) = \\tfrac{\\pi}{6} + 2 \\cdot \\tfrac{\\sqrt{3}}{2} = \\tfrac{\\pi}{6} + \\sqrt{3}$',
        hint: '$\\cos\\tfrac{\\pi}{6} = \\tfrac{\\sqrt{3}}{2}$.', hintHe: '$\\cos\\tfrac{\\pi}{6} = \\tfrac{\\sqrt{3}}{2}$.',
        slips: [
          { value: 'pi/6 + 1', key: 'cos', msg: '$\\cos\\tfrac{\\pi}{6} = \\tfrac{\\sqrt{3}}{2}$, not $\\tfrac12$.', msgHe: '$\\cos\\tfrac{\\pi}{6} = \\tfrac{\\sqrt{3}}{2}$, לא $\\tfrac12$.' },
          { value: 'sqrt(3)', key: 'x', msg: 'Add the $x$ too: $f(x) = x + 2\\cos x$.', msgHe: 'הוסיפו גם את ה-$x$: $f(x) = x + 2\\cos x$.' },
        ],
      },
      {
        id: 'ends', calc: N,
        title: 'The ends of the interval', titleHe: 'קצות התחום',
        input: choice([
          opt('right', 'min $(0, 2)$, max $(\\pi, \\pi - 2)$', 'מינימום $(0, 2)$, מקסימום $(\\pi, \\pi - 2)$'),
          opt('swap', 'max $(0, 2)$, min $(\\pi, \\pi - 2)$', 'מקסימום $(0, 2)$, מינימום $(\\pi, \\pi - 2)$'),
          opt('none', 'The ends are not extreme points', 'הקצוות הם לא נקודות קיצון'),
        ], 'right'),
        line: "$f'(0) = 1 > 0$: up from $(0, 2)$, a min; $f'(\\pi) = 1 > 0$: up to $(\\pi, \\pi - 2)$, a max", lineHe: "$f'(0) = 1 > 0$: עולה מ-$(0, 2)$, מינימום; $f'(\\pi) = 1 > 0$: עולה עד $(\\pi, \\pi - 2)$, מקסימום",
        hint: "Which way does $f$ go from $x = 0$, and into $x = \\pi$? Use $f'$ there.", hintHe: "לאן $f$ הולכת מ-$x = 0$, ואיך היא מגיעה ל-$x = \\pi$? השתמשו ב-$f'$ שם.",
        slips: [
          { value: 'swap', key: 'type', msg: "$f'(0) > 0$: $f$ goes up from $x = 0$, so it starts at a minimum.", msgHe: "$f'(0) > 0$: $f$ עולה מ-$x = 0$, ולכן היא מתחילה במינימום." },
          { value: 'none', key: 'ends', msg: 'On a closed interval, each end is an extreme point.', msgHe: 'בתחום סגור, כל קצה הוא נקודת קיצון.' },
        ],
      },
      {
        id: 'F', calc: N,
        title: 'An antiderivative of f', titleHe: 'פונקציה קדומה של f',
        input: anti('x^2/2 + 2sin x'),
        line: '$F(x) = \\dfrac{x^2}{2} + 2\\sin x$',
        hint: '$\\displaystyle\\int \\cos x\\,dx = \\sin x + C$.', hintHe: '$\\displaystyle\\int \\cos x\\,dx = \\sin x + C$.',
        slips: [{ value: 'x^2/2 - 2sin x', key: 'sign', msg: 'The integral of $\\cos x$ is $+\\sin x$.', msgHe: 'האינטגרל של $\\cos x$ הוא $+\\sin x$.' }],
      },
      {
        id: 'S', calc: N,
        title: 'The area', titleHe: 'השטח',
        ...EXACT,
        input: val('pi^2/2', S),
        line: '$S = F(\\pi) - F(0) = \\dfrac{\\pi^2}{2} + 0 - 0 = \\dfrac{\\pi^2}{2}$',
        hint: '$S = F(\\pi) - F(0)$, with $\\sin\\pi = \\sin 0 = 0$.', hintHe: '$S = F(\\pi) - F(0)$, עם $\\sin\\pi = \\sin 0 = 0$.',
        slips: [{ value: 'pi^2', key: 'half', msg: 'The integral of $x$ is $\\dfrac{x^2}{2}$: keep the half.', msgHe: 'האינטגרל של $x$ הוא $\\dfrac{x^2}{2}$: השאירו את החצי.' }],
      },
    ],
  },
  {
    id: 't4', level: 'focus',
    prompt: 'Given $f(x) = \\dfrac{1}{\\cos x}$ for $0 \\le x < \\dfrac{\\pi}{2}$. Find its asymptote parallel to the axes. The region under the graph of $f$ from $x = 0$ to $x = \\dfrac{\\pi}{3}$ turns around the $x$-axis: find the volume. For which $a$, $0 < a < \\dfrac{\\pi}{2}$, is the volume from $x = 0$ to $x = a$ equal to $\\pi$?',
    promptHe: 'נתונה $f(x) = \\dfrac{1}{\\cos x}$ עבור $0 \\le x < \\dfrac{\\pi}{2}$. מצאו את האסימפטוטה שלה המאונכת לצירים. התחום מתחת לגרף של $f$ מ-$x = 0$ עד $x = \\dfrac{\\pi}{3}$ מסתובב סביב ציר ה-$x$: מצאו את הנפח. לאיזה $a$, $0 < a < \\dfrac{\\pi}{2}$, הנפח מ-$x = 0$ עד $x = a$ שווה ל-$\\pi$?',
    graph: {
      view: { x: [-0.25, 1.85], y: [-0.3, 3.5], piStep: 1 / 6 },
      fns: { f: '1/cos x' },
      layers: [
        { kind: 'curve', fn: 'f', from: '0', to: '1.55', label: 'y = 1/cos x', labelAt: '1.3' },
        { kind: 'vline', x: 'pi/3', label: 'x = π/3' },
        { kind: 'region', top: 'f', bottom: 'axis', from: '0', to: 'pi/3' },
        { kind: 'asym', x: 'pi/2', label: 'x = π/2', at: 'asym' },
        { kind: 'solid', outer: 'f', from: '0', to: 'pi/3', outerLabel: 'y = 1/cos x', at: 'sq' },
      ],
    },
    steps: [
      {
        id: 'asym', calc: N,
        title: 'The asymptote parallel to the axes', titleHe: 'האסימפטוטה המאונכת לצירים',
        input: choice([opt('half', '$x = \\tfrac{\\pi}{2}$'), opt('one', '$y = 1$'), opt('none', 'There is none', 'אין כזאת')], 'half'),
        line: '$\\cos x \\to 0$ as $x \\to \\tfrac{\\pi}{2}$, so $f \\to \\infty$: $x = \\tfrac{\\pi}{2}$', lineHe: '$\\cos x \\to 0$ כש-$x \\to \\tfrac{\\pi}{2}$, ולכן $f \\to \\infty$: $x = \\tfrac{\\pi}{2}$',
        hint: 'Where is $\\cos x = 0$?', hintHe: 'איפה $\\cos x = 0$?',
        slips: [
          { value: 'one', key: 'min', msg: '$f(0) = 1$ is the lowest value of $f$, not an asymptote.', msgHe: '$f(0) = 1$ הוא הערך הנמוך ביותר של $f$, לא אסימפטוטה.' },
          { value: 'none', key: 'none', msg: 'As $x \\to \\tfrac{\\pi}{2}$, $\\cos x \\to 0$ and $f$ grows without limit.', msgHe: 'כש-$x \\to \\tfrac{\\pi}{2}$, $\\cos x \\to 0$ ו-$f$ גדלה בלי גבול.' },
        ],
      },
      {
        id: 'sq', calc: N,
        title: 'Square y', titleHe: 'העלו את y בריבוע',
        sub: 'Type cos² x as cos^2 x.', subHe: 'את cos² x מקלידים cos^2 x.',
        input: fn('1/cos^2 x', '$y^2 =$'),
        line: '$y^2 = \\dfrac{1}{\\cos^2 x}$',
        hint: 'Square the top and the bottom.', hintHe: 'העלו בריבוע את המונה ואת המכנה.',
        slips: [{ value: '1/cos(x^2)', key: 'inside', msg: 'Square the value $\\cos x$, not the $x$ inside it.', msgHe: 'מעלים בריבוע את הערך $\\cos x$, לא את ה-$x$ שבתוכו.' }],
      },
      {
        id: 'F', calc: N,
        title: 'Integrate y²', titleHe: 'מצאו אינטגרל של y²',
        input: anti('tan x'),
        line: '$\\displaystyle\\int \\dfrac{1}{\\cos^2 x}\\,dx = \\tan x + C$',
        hint: 'Which function has the derivative $\\dfrac{1}{\\cos^2 x}$?', hintHe: 'לאיזו פונקציה יש נגזרת $\\dfrac{1}{\\cos^2 x}$?',
        slips: [{ value: '2sin x/cos^3 x', key: 'deriv', msg: 'That is the derivative of $\\dfrac{1}{\\cos^2 x}$. Integrate.', msgHe: 'זו הנגזרת של $\\dfrac{1}{\\cos^2 x}$. מצאו אינטגרל.' }],
      },
      {
        id: 'V', calc: N,
        title: 'The volume', titleHe: 'הנפח',
        sub: 'Exactly: type π as pi.', subHe: 'בדיוק: את π מקלידים pi.',
        input: val('pi sqrt(3)', '$V =$'),
        line: '$V = \\pi\\left(\\tan\\tfrac{\\pi}{3} - \\tan 0\\right) = \\pi\\sqrt{3}$',
        hint: '$\\tan\\tfrac{\\pi}{3} = \\sqrt{3}$ and $\\tan 0 = 0$.', hintHe: '$\\tan\\tfrac{\\pi}{3} = \\sqrt{3}$ ו-$\\tan 0 = 0$.',
        slips: [
          { value: 'sqrt(3)', key: 'pi', msg: 'Multiply by $\\pi$.', msgHe: 'כפלו ב-$\\pi$.' },
          { value: 'pi sqrt(3)/3', key: 'tan', msg: '$\\tan\\tfrac{\\pi}{3} = \\sqrt{3}$; $\\tfrac{\\sqrt{3}}{3}$ is $\\tan\\tfrac{\\pi}{6}$.', msgHe: '$\\tan\\tfrac{\\pi}{3} = \\sqrt{3}$; $\\tfrac{\\sqrt{3}}{3}$ הוא $\\tan\\tfrac{\\pi}{6}$.' },
        ],
      },
      {
        id: 'a', calc: N,
        title: 'The a for a volume of π', titleHe: 'ה-a שעבורו הנפח π',
        input: val('pi/4', '$a =$'),
        line: '$\\pi\\tan a = \\pi$: $\\tan a = 1$, $a = \\tfrac{\\pi}{4}$',
        hint: 'The volume from 0 to $a$ is $\\pi\\tan a$.', hintHe: 'הנפח מ-0 עד $a$ הוא $\\pi\\tan a$.',
        slips: [{ value: '1', key: 'tan', msg: 'That is $\\tan a$. Which angle has $\\tan a = 1$?', msgHe: 'זה $\\tan a$. לאיזו זווית $\\tan a = 1$?' }],
      },
    ],
  },
  {
    id: 't5', level: 'focus',
    prompt: 'Given $f(x) = \\cos^2 x$ for $0 \\le x \\le \\pi$. Find $f\'(x)$, and the extreme points of $f$ (the ends of the interval too) and their types. For which values of $k$ does $f(x) = k$ have exactly two solutions in the interval? Show that $F(x) = \\dfrac{x}{2} + \\dfrac{\\sin 2x}{4}$ is an antiderivative of $f$, then find the area between the graph of $f$ and the $x$-axis in the interval.',
    promptHe: 'נתונה $f(x) = \\cos^2 x$ עבור $0 \\le x \\le \\pi$. מצאו את $f\'(x)$, ואת נקודות הקיצון של $f$ (גם בקצות התחום) ואת סוגן. לאילו ערכי $k$ למשוואה $f(x) = k$ יש בדיוק שני פתרונות בתחום? הראו ש-$F(x) = \\dfrac{x}{2} + \\dfrac{\\sin 2x}{4}$ היא פונקציה קדומה של $f$, ואז מצאו את השטח בין הגרף של $f$ לציר ה-$x$ בתחום.',
    graph: {
      view: { x: [-0.3, 3.5], y: [-0.3, 1.35], piStep: 0.25 },
      fns: { f: 'cos^2 x' },
      layers: [
        { kind: 'vline', x: 'pi', label: 'x = π' },
        { kind: 'point', on: 'f', x: '0', label: 'max (0, 1)', at: 'pts', pos: 'right' },
        { kind: 'point', on: 'f', x: 'pi/2', label: 'min (π/2, 0)', at: 'pts', pos: 'above' },
        { kind: 'point', on: 'f', x: 'pi', label: 'max (π, 1)', at: 'pts', pos: 'left' },
        { kind: 'curve', fn: 'f', from: '0', to: 'pi', label: 'y = f(x)', labelAt: '0.55', at: 'pts' },
        { kind: 'kline', on: 'f', lo: '0', hi: '1', at: 'k' },
        { kind: 'region', top: 'f', bottom: 'axis', from: '0', to: 'pi', labelAt: '2.6', label: 'S', value: { text: 'S = π/2', at: 'S' }, at: 'show' },
      ],
    },
    steps: [
      {
        id: 'd', calc: N,
        title: "Find f′(x)", titleHe: "מצאו את f′(x)",
        input: fn('-2sin x cos x', D),
        line: "$f'(x) = 2\\cos x \\cdot (-\\sin x) = -2\\sin x\\cos x = -\\sin 2x$",
        hint: "Chain rule: $(\\cos^2 x)' = 2\\cos x \\cdot (\\cos x)'$.", hintHe: "כלל השרשרת: $(\\cos^2 x)' = 2\\cos x \\cdot (\\cos x)'$.",
        slips: [
          { value: '2sin x cos x', key: 'sign', msg: "$(\\cos x)' = -\\sin x$: a minus.", msgHe: "$(\\cos x)' = -\\sin x$: עם מינוס." },
          { value: '2cos x', key: 'chain', msg: "Chain rule: times the derivative of $\\cos x$ as well.", msgHe: "כלל השרשרת: כפול גם הנגזרת של $\\cos x$." },
        ],
      },
      {
        id: 'zero', calc: N,
        title: "Solve f′(x) = 0", titleHe: "פתרו f′(x) = 0",
        sub: 'In the interval, ends included. Type π as pi; separate with commas.', subHe: 'בתחום, כולל הקצוות. את π מקלידים pi; הפרידו בפסיקים.',
        input: list('0, pi/2, pi'),
        line: '$\\sin x\\cos x = 0$: $x = 0$, $\\tfrac{\\pi}{2}$ or $\\pi$', lineHe: '$\\sin x\\cos x = 0$: $x = 0$, $\\tfrac{\\pi}{2}$ או $\\pi$',
        hint: 'A product is 0 when a factor is: $\\sin x = 0$ or $\\cos x = 0$.', hintHe: 'מכפלה מתאפסת כשאחד הגורמים מתאפס: $\\sin x = 0$ או $\\cos x = 0$.',
        slips: [{ value: 'pi/2', key: 'sin', msg: '$\\sin x = 0$ at both ends of the interval too.', msgHe: '$\\sin x = 0$ גם בשני קצות התחום.' }],
      },
      {
        id: 'pts', calc: N,
        title: 'The extreme points and their types', titleHe: 'נקודות הקיצון וסוגן',
        input: choice([
          opt('right', 'max $(0, 1)$ and $(\\pi, 1)$, min $\\left(\\tfrac{\\pi}{2}, 0\\right)$', 'מקסימום $(0, 1)$ ו-$(\\pi, 1)$, מינימום $\\left(\\tfrac{\\pi}{2}, 0\\right)$'),
          opt('swap', 'min $(0, 1)$ and $(\\pi, 1)$, max $\\left(\\tfrac{\\pi}{2}, 0\\right)$', 'מינימום $(0, 1)$ ו-$(\\pi, 1)$, מקסימום $\\left(\\tfrac{\\pi}{2}, 0\\right)$'),
          opt('mid', 'only min $\\left(\\tfrac{\\pi}{2}, 0\\right)$', 'רק מינימום $\\left(\\tfrac{\\pi}{2}, 0\\right)$'),
        ], 'right'),
        line: "$f'$: $-$ then $+$. max $(0, 1)$, min $\\left(\\tfrac{\\pi}{2}, 0\\right)$, max $(\\pi, 1)$", lineHe: "$f'$: $-$ ואז $+$. מקסימום $(0, 1)$, מינימום $\\left(\\tfrac{\\pi}{2}, 0\\right)$, מקסימום $(\\pi, 1)$",
        hint: "$f'\\left(\\tfrac{\\pi}{4}\\right) = -1 < 0$ and $f'\\left(\\tfrac{3\\pi}{4}\\right) = 1 > 0$. The ends count too.", hintHe: "$f'\\left(\\tfrac{\\pi}{4}\\right) = -1 < 0$ ו-$f'\\left(\\tfrac{3\\pi}{4}\\right) = 1 > 0$. גם הקצוות נחשבים.",
        slips: [
          { value: 'swap', key: 'type', msg: '$f$ goes down from $x = 0$, so $(0, 1)$ is a maximum.', msgHe: '$f$ יורדת מ-$x = 0$, ולכן $(0, 1)$ היא מקסימום.' },
          { value: 'mid', key: 'ends', msg: 'On a closed interval, each end is an extreme point too.', msgHe: 'בתחום סגור, כל קצה הוא גם נקודת קיצון.' },
        ],
      },
      {
        id: 'k', calc: N,
        title: 'For which k are there two solutions?', titleHe: 'לאילו k יש שני פתרונות?',
        input: choice([opt('right', '$0 < k \\le 1$'), opt('open', '$0 < k < 1$'), opt('closed', '$0 \\le k \\le 1$')], 'right'),
        line: 'For $0 < k < 1$ a line $y = k$ meets the graph twice; at $k = 1$, at both ends; at $k = 0$, once: $0 < k \\le 1$', lineHe: 'עבור $0 < k < 1$ ישר $y = k$ פוגש את הגרף פעמיים; ב-$k = 1$, בשני הקצוות; ב-$k = 0$, פעם אחת: $0 < k \\le 1$',
        hint: 'Picture $y = k$ from 0 up to 1. Then check $k = 0$ and $k = 1$ on their own.', hintHe: 'דמיינו את $y = k$ מ-0 עד 1. אחר כך בדקו את $k = 0$ ואת $k = 1$ לחוד.',
        slips: [
          { value: 'open', key: 'top', msg: 'At $k = 1$: $\\cos^2 x = 1$ at $x = 0$ and $x = \\pi$, two solutions.', msgHe: 'ב-$k = 1$: $\\cos^2 x = 1$ ב-$x = 0$ וב-$x = \\pi$, שני פתרונות.' },
          { value: 'closed', key: 'zero', msg: 'At $k = 0$ there is only $x = \\tfrac{\\pi}{2}$.', msgHe: 'ב-$k = 0$ יש רק $x = \\tfrac{\\pi}{2}$.' },
        ],
      },
      {
        id: 'show', calc: N,
        title: 'Show that F is an antiderivative of f', titleHe: 'הראו ש-F היא פונקציה קדומה של f',
        sub: 'Which working shows it?', subHe: 'איזו דרך מראה את זה?',
        input: choice([
          opt('right', "$F'(x) = \\tfrac12 + \\tfrac{2\\cos 2x}{4} = \\tfrac{1 + \\cos 2x}{2}$, and $\\cos 2x = 2\\cos^2 x - 1$", "$F'(x) = \\tfrac12 + \\tfrac{2\\cos 2x}{4} = \\tfrac{1 + \\cos 2x}{2}$, ו-$\\cos 2x = 2\\cos^2 x - 1$"),
          opt('chain', "$F'(x) = \\tfrac12 + \\tfrac{\\cos 2x}{4}$"),
          opt('sign', "$F'(x) = \\tfrac12 - \\tfrac{2\\cos 2x}{4} = \\tfrac{1 - \\cos 2x}{2}$"),
        ], 'right'),
        line: "$F'(x) = \\tfrac12 + \\tfrac12\\left(2\\cos^2 x - 1\\right) = \\cos^2 x = f(x)$",
        hint: "$(\\sin 2x)' = 2\\cos 2x$, and $\\cos 2x = 2\\cos^2 x - 1$.", hintHe: "$(\\sin 2x)' = 2\\cos 2x$, ו-$\\cos 2x = 2\\cos^2 x - 1$.",
        slips: [
          { value: 'chain', key: 'chain', msg: "$(\\sin 2x)' = 2\\cos 2x$: the 2 comes out.", msgHe: "$(\\sin 2x)' = 2\\cos 2x$: ה-2 יוצא החוצה." },
          { value: 'sign', key: 'sign', msg: "$(\\sin u)' = +u'\\cos u$: no minus.", msgHe: "$(\\sin u)' = +u'\\cos u$: בלי מינוס." },
        ],
      },
      {
        id: 'S', calc: N,
        title: 'The area', titleHe: 'השטח',
        ...EXACT,
        input: val('pi/2', S),
        line: '$S = F(\\pi) - F(0) = \\dfrac{\\pi}{2} + 0 - 0 = \\dfrac{\\pi}{2}$',
        hint: '$f \\ge 0$ on the whole interval: $S = F(\\pi) - F(0)$. $\\sin 2\\pi = 0$.', hintHe: '$f \\ge 0$ בכל התחום: $S = F(\\pi) - F(0)$. $\\sin 2\\pi = 0$.',
        slips: [{ value: 'pi', key: 'half', msg: '$F(\\pi) = \\dfrac{\\pi}{2}$: keep the half.', msgHe: '$F(\\pi) = \\dfrac{\\pi}{2}$: השאירו את החצי.' }],
      },
    ],
  },
];

const keyed = (item) => ({
  ...item,
  steps: item.steps.map((s, i) => ({ ...s, slips: (s.slips || []).map((sl) => ({ ...sl, key: `s${i + 1}.${sl.key}` })) })),
});

export default {
  title: 'Bagrut questions on trig',
  titleHe: 'שאלות בגרות בטריגונומטריה',
  roomy: true,
  items: items.map(keyed),
};
