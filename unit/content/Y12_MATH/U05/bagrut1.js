// Year 12 Maths · Unit 5 · Bagrut questions 1, played by the step engine (unit/src/stepPractice).
// Five whole questions in the shape of the 5-unit Bagrut's chapter on exponential and log
// functions (questionnaire 035582): one function, then every part in the paper's order, each
// part a step. Bowen, 10 December 2026: "i really want more challenge questions based on
// bagrut exam questions. My student has struggled with the challenge questions from Units 3
// and 4 ... include more graphs to show a lot of these problems, how they work".
//
// So every part is asked in order (level focus: the Bagrut asks every part too), and each
// question carries a live graph (`graph`, utils/liveGraph.js) drawn to scale that fills in as
// the parts are answered: asymptotes, points, the curve once it is sketched, the region once
// it is set up, its area once found, a line y = k to drag once the band of k is found. The
// graph never shows what is still to find.
//   q1 (a − ln x)/x: asymptotes, x-intercept and extreme point in terms of a, a from where
//      the extreme point lies, which sketch, an antiderivative, the area below the axis
//   q2 eˣ + 4e⁻ˣ: f′, the minimum, no meeting with the x-axis, the area to x = ln b in terms
//      of b, then b from the area (as winter 2025's question 4)
//   q3 eˣ and e^(2 − x): where they cross, which is on top, the two parts, the total (the
//      integral of the whole is 0)
//   q4 h from h′ = f − g and a point, its zeros and minimum, which graph is |h| (as winter
//      2025's question 5), "show that H is an antiderivative", the area
//   q5 x²e⁻ˣ: the asymptote, f′, the extreme points, the band of k for three solutions,
//      "show that", the area
// New functions and numbers, inspired by the kind of question the Bagrut asks; none is copied.
//
// NOTHING GIVEN AWAY (Bowen, 30 November 2026): a step's title and sub say what to find,
// never the result; the method is in the Hint. Choices only where the Bagrut asks to decide,
// to show or to pick a graph; every number and expression is TYPED and checked by
// utils/calcExpr.js in any correct form (`v: 'a'` for an answer in terms of a).
// CALCULATOR OR NOT: every step is exact (No calculator).
// English and Hebrew; the Hebrew keeps every expression inside $…$. Check: tests/bagrut5.test.mjs.
import { sketch } from './figures.js';

const opt = (id, text, textHe) => ({ id, text, textHe: textHe ?? text });
const pic = (id, svg, alt, altHe) => ({ id, svg, alt, altHe: altHe ?? alt });
const N = false;
const fn = (answer, before, extra = {}) => ({ type: 'calc', kind: 'fn', answer, before, ...extra });
const anti = (answer, before = '$F(x) =$') => ({ type: 'calc', kind: 'anti', answer, before, after: '$+\\ C$' });
const val = (answer, before) => ({ type: 'calc', kind: 'value', answer, before });
const list = (answer, before = '$x =$') => ({ type: 'calc', kind: 'list', answer, before });
const choice = (options, answer, shuffle = true) => ({ type: 'choice', options, answer, shuffle });
const D = "$f'(x) =$";
const S = '$S =$';
const EXACT = { sub: 'Exactly: leave $e$ and ln in.', subHe: 'בדיוק: השאירו את $e$ ואת ln.' };
const COMMAS = { sub: 'Separate values with commas.', subHe: 'הפרידו ערכים בפסיקים.' };

// q1's three sketches, on one view: f with a = −1, then −f, then f with a = 0
const V1 = { x: [-0.3, 4.6], y: [-1.5, 2.3] };
const f1 = (x) => -(1 + Math.log(x)) / x;
const SK1 = {
  I: sketch({ fn: (x) => (1 + Math.log(x)) / x, view: V1, asyms: [{ x: 0 }], name: 'I' }),
  II: sketch({ fn: f1, view: V1, asyms: [{ x: 0 }], name: 'II' }),
  III: sketch({ fn: (x) => -Math.log(x) / x, view: V1, asyms: [{ x: 0 }], name: 'III' }),
};

// q4's four graphs, as the Bagrut's I–IV: |h|, h, h where it is positive, −h
const V4 = { x: [-0.4, 9.5], y: [-1.6, 3.4] };
const h4 = (x) => Math.log(x) ** 2 - 2 * Math.log(x);
const SK4 = {
  I: sketch({ fn: (x) => Math.abs(h4(x)), view: V4, name: 'I' }),
  II: sketch({ fn: h4, view: V4, name: 'II' }),
  III: sketch({ fn: (x) => Math.max(0, h4(x)), view: V4, name: 'III' }),
  IV: sketch({ fn: (x) => -h4(x), view: V4, name: 'IV' }),
};

const items = [
  {
    id: 'q1', level: 'focus',
    prompt: 'Given $f(x) = \\dfrac{a - \\ln x}{x}$ for $x > 0$, where $a$ is a parameter. In terms of $a$, find the asymptotes parallel to the axes, where the graph meets the $x$-axis, and the $x$ of the extreme point. The extreme point lies on the line $x = 1$: find $a$, the extreme point and its type, and sketch the graph. Then find the area bounded by the graph of $f$, the $x$-axis and the line $x = e$.',
    promptHe: 'נתונה $f(x) = \\dfrac{a - \\ln x}{x}$ עבור $x > 0$, כאשר $a$ הוא פרמטר. מצאו באמצעות $a$ את האסימפטוטות המאונכות לצירים, את נקודת החיתוך של הגרף עם ציר ה-$x$ ואת שיעור ה-$x$ של נקודת הקיצון. נקודת הקיצון נמצאת על הישר $x = 1$: מצאו את $a$, את נקודת הקיצון ואת סוגה, וסרטטו סקיצה של הגרף. אחר כך מצאו את השטח המוגבל על ידי הגרף של $f$, ציר ה-$x$ והישר $x = e$.',
    graph: {
      view: { x: [-0.35, 3.4], y: [-1.6, 2] },
      fns: { f: '-(1 + ln x)/x' },
      layers: [
        { kind: 'vline', x: 'e', label: 'x = e' },
        { kind: 'asym', x: '0', at: 'asym' },
        { kind: 'asym', y: '0', at: 'asym' },
        { kind: 'point', on: 'f', x: '1/e', label: '(1/e, 0)', at: 'a', pos: 'above' },
        { kind: 'point', on: 'f', x: '1', label: 'min (1, -1)', at: 'type', pos: 'below' },
        { kind: 'curve', fn: 'f', label: 'y = f(x)', labelAt: '0.55', at: 'sketch' },
        { kind: 'region', top: 'axis', bottom: 'f', from: '1/e', to: 'e', labelAt: '1.9', label: 'S', value: { text: 'S = 2', at: 'S' }, at: 'sketch' },
      ],
    },
    steps: [
      {
        id: 'asym', calc: N,
        title: 'The asymptotes parallel to the axes', titleHe: 'האסימפטוטות המאונכות לצירים',
        input: choice([
          opt('both', '$x = 0$ and $y = 0$', '$x = 0$ ו-$y = 0$'),
          opt('vert', '$x = 0$ only', '$x = 0$ בלבד'),
          opt('ea', '$x = e^{a}$ and $y = 0$', '$x = e^{a}$ ו-$y = 0$'),
        ], 'both'),
        line: '$x = 0$ ($f \\to \\infty$ as $x \\to 0^+$) and $y = 0$ ($f \\to 0$ as $x \\to \\infty$)',
        lineHe: '$x = 0$ ($f \\to \\infty$ כש-$x \\to 0^+$) ו-$y = 0$ ($f \\to 0$ כש-$x \\to \\infty$)',
        hint: 'Where does the domain end? What does $f$ do as $x$ grows?', hintHe: 'איפה נגמר תחום ההגדרה? מה קורה ל-$f$ כש-$x$ גדל?',
        slips: [
          { value: 'vert', key: 'horiz', msg: 'As $x$ grows, $\\dfrac{a}{x} \\to 0$ and $\\dfrac{\\ln x}{x} \\to 0$: $y = 0$ is an asymptote too.', msgHe: 'כש-$x$ גדל, $\\dfrac{a}{x} \\to 0$ ו-$\\dfrac{\\ln x}{x} \\to 0$: גם $y = 0$ אסימפטוטה.' },
          { value: 'ea', key: 'zero', msg: 'At $x = e^{a}$ the top is 0, so $f$ is 0 there: a point on the axis, not an asymptote.', msgHe: 'ב-$x = e^{a}$ המונה מתאפס, ולכן $f$ מתאפסת שם: נקודה על הציר, לא אסימפטוטה.' },
        ],
      },
      {
        id: 'cut', calc: N,
        title: 'Where the graph meets the x-axis', titleHe: 'איפה הגרף חותך את ציר x',
        sub: 'In terms of $a$.', subHe: 'באמצעות $a$.',
        input: fn('e^a', '$x =$', { v: 'a' }),
        line: '$a - \\ln x = 0$: $x = e^{a}$',
        hint: 'A fraction is 0 where its top is. Undo $\\ln$ with $e$.', hintHe: 'שבר מתאפס איפה שהמונה מתאפס. מבטלים את $\\ln$ עם $e$.',
        slips: [
          { value: 'a', key: 'ln', msg: 'That is $\\ln x$. Now find $x$.', msgHe: 'זה $\\ln x$. עכשיו מצאו את $x$.' },
          { value: 'e^(-a)', key: 'sign', msg: '$\\ln x = a$, so the power is $a$, not $-a$.', msgHe: '$\\ln x = a$, ולכן החזקה היא $a$, לא $-a$.' },
        ],
      },
      {
        id: 'ext', calc: N,
        title: 'The x of the extreme point', titleHe: 'שיעור ה-x של נקודת הקיצון',
        sub: 'In terms of $a$.', subHe: 'באמצעות $a$.',
        input: fn('e^(a + 1)', '$x =$', { v: 'a' }),
        line: "$f'(x) = \\dfrac{-\\frac{1}{x} \\cdot x - (a - \\ln x)}{x^2} = \\dfrac{\\ln x - a - 1}{x^2} = 0$: $x = e^{a + 1}$",
        hint: "Quotient rule: $\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}$, with $u = a - \\ln x$ and $v = x$. Then set the top to 0.", hintHe: "נגזרת של מנה: $\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}$, עם $u = a - \\ln x$ ו-$v = x$. אחר כך משווים את המונה ל-0.",
        slips: [
          { value: 'e^(a - 1)', key: 'top', msg: "Check the top of $f'(x)$: $-\\dfrac{1}{x} \\cdot x - (a - \\ln x) = \\ln x - a - 1$.", msgHe: "בדקו את המונה של $f'(x)$: $-\\dfrac{1}{x} \\cdot x - (a - \\ln x) = \\ln x - a - 1$." },
          { value: 'e^a', key: 'fzero', msg: "That is where $f$ is 0. Solve $f'(x) = 0$.", msgHe: "שם $f$ מתאפסת. פתרו $f'(x) = 0$." },
        ],
      },
      {
        id: 'a', calc: N,
        title: 'Find a', titleHe: 'מצאו את a',
        input: val('-1', '$a =$'),
        line: '$e^{a + 1} = 1$: $a + 1 = 0$, $a = -1$',
        hint: 'The $x$ of the extreme point is 1, and $e^{0} = 1$.', hintHe: 'שיעור ה-$x$ של נקודת הקיצון הוא 1, ו-$e^{0} = 1$.',
        slips: [
          { value: '1', key: 'sign', msg: '$e^{a + 1} = 1$ means $a + 1 = 0$.', msgHe: '$e^{a + 1} = 1$ פירושו $a + 1 = 0$.' },
          { value: '0', key: 'power', msg: '$e^{0} = 1$: the power $a + 1$ is 0, not $a$.', msgHe: '$e^{0} = 1$: החזקה $a + 1$ היא 0, לא $a$.' },
        ],
      },
      {
        id: 'type', calc: N,
        title: 'The extreme point and its type', titleHe: 'נקודת הקיצון וסוגה',
        sub: "Put in your $a$. Use the signs of $f'(x)$ either side.", subHe: "הציבו את ה-$a$ שלכם. השתמשו בסימנים של $f'(x)$ משני הצדדים.",
        input: choice([
          opt('min', 'min $(1, -1)$', 'מינימום $(1, -1)$'),
          opt('max', 'max $(1, -1)$', 'מקסימום $(1, -1)$'),
          opt('up', 'min $(1, 1)$', 'מינימום $(1, 1)$'),
        ], 'min'),
        line: "$f'(x) = \\dfrac{\\ln x}{x^2}$: $-$ then $+$. min $(1, -1)$", lineHe: "$f'(x) = \\dfrac{\\ln x}{x^2}$: $-$ ואז $+$. מינימום $(1, -1)$",
        hint: "With $a = -1$, the top of $f'(x)$ is $\\ln x$. Try $x = \\tfrac{1}{e}$ and $x = e$.", hintHe: "עם $a = -1$, המונה של $f'(x)$ הוא $\\ln x$. נסו $x = \\tfrac{1}{e}$ ו-$x = e$.",
        slips: [
          { value: 'max', key: 'type', msg: "$f'\\left(\\tfrac{1}{e}\\right) < 0$ and $f'(e) > 0$: down, then up.", msgHe: "$f'\\left(\\tfrac{1}{e}\\right) < 0$ ו-$f'(e) > 0$: יורדת, ואז עולה." },
          { value: 'up', key: 'y', msg: '$f(1) = \\dfrac{-1 - \\ln 1}{1} = -1$.', msgHe: '$f(1) = \\dfrac{-1 - \\ln 1}{1} = -1$.' },
        ],
      },
      {
        id: 'sketch', calc: N,
        title: 'Which sketch is the graph of f?', titleHe: 'איזו סקיצה היא הגרף של f?',
        input: choice([pic('I', SK1.I, 'I'), pic('II', SK1.II, 'II'), pic('III', SK1.III, 'III')], 'II', false),
        line: 'From $+\\infty$ near $x = 0$, through $\\left(\\tfrac{1}{e}, 0\\right)$, down to min $(1, -1)$, then up towards $y = 0$',
        lineHe: 'מ-$+\\infty$ ליד $x = 0$, דרך $\\left(\\tfrac{1}{e}, 0\\right)$, למטה עד מינימום $(1, -1)$, ואז עולה לכיוון $y = 0$',
        hint: 'Near $x = 0$, is $f$ large and positive or large and negative? Where is the minimum?', hintHe: 'ליד $x = 0$, האם $f$ גדולה וחיובית או גדולה ושלילית? איפה המינימום?',
        slips: [
          { value: 'I', key: 'flip', msg: 'That graph has a maximum. Yours has a minimum at $(1, -1)$.', msgHe: 'לגרף הזה יש מקסימום. לשלכם יש מינימום ב-$(1, -1)$.' },
          { value: 'III', key: 'cut', msg: 'That graph meets the $x$-axis at $x = 1$. Yours meets it at $x = \\tfrac{1}{e}$.', msgHe: 'הגרף הזה חותך את ציר ה-$x$ ב-$x = 1$. שלכם חותך אותו ב-$x = \\tfrac{1}{e}$.' },
        ],
      },
      {
        id: 'F', calc: N,
        title: 'An antiderivative of f', titleHe: 'פונקציה קדומה של f',
        sub: 'With your $a$.', subHe: 'עם ה-$a$ שלכם.',
        input: anti('-ln x - (ln x)^2/2'),
        line: '$f(x) = -\\dfrac{1}{x} - \\dfrac{\\ln x}{x}$, so $F(x) = -\\ln x - \\dfrac{(\\ln x)^2}{2}$', lineHe: '$f(x) = -\\dfrac{1}{x} - \\dfrac{\\ln x}{x}$, ולכן $F(x) = -\\ln x - \\dfrac{(\\ln x)^2}{2}$',
        hint: 'Split $f$ into two fractions. In $\\dfrac{\\ln x}{x}$, $\\dfrac{1}{x}$ is the derivative of $\\ln x$.', hintHe: 'פרקו את $f$ לשני שברים. ב-$\\dfrac{\\ln x}{x}$, $\\dfrac{1}{x}$ היא הנגזרת של $\\ln x$.',
        slips: [
          { value: 'ln x/x^2', key: 'deriv', msg: "That is $f'(x)$. Integrate.", msgHe: "זו $f'(x)$. מצאו אינטגרל." },
          { value: '-ln x - (ln x)^2', key: 'half', msg: 'Differentiate $(\\ln x)^2$: you get $\\dfrac{2\\ln x}{x}$. Take half.', msgHe: 'גזרו את $(\\ln x)^2$: מקבלים $\\dfrac{2\\ln x}{x}$. קחו חצי.' },
        ],
      },
      {
        id: 'S', calc: N,
        title: 'The area', titleHe: 'השטח',
        ...EXACT,
        input: val('2', S),
        line: '$\\displaystyle\\int_{1/e}^{e} f(x)\\,dx = F(e) - F\\left(\\tfrac{1}{e}\\right) = -\\tfrac32 - \\tfrac12 = -2$: below the axis, so $S = 2$',
        lineHe: '$\\displaystyle\\int_{1/e}^{e} f(x)\\,dx = F(e) - F\\left(\\tfrac{1}{e}\\right) = -\\tfrac32 - \\tfrac12 = -2$: מתחת לציר, ולכן $S = 2$',
        hint: 'The region runs from where the graph meets the $x$-axis to $x = e$, below the axis: $S = -\\displaystyle\\int f(x)\\,dx$.', hintHe: 'התחום מתחיל איפה שהגרף חותך את ציר ה-$x$ ונגמר ב-$x = e$, מתחת לציר: $S = -\\displaystyle\\int f(x)\\,dx$.',
        slips: [
          { value: '-2', key: 'neg', msg: 'An area is never negative: the region is below the $x$-axis.', msgHe: 'שטח אף פעם לא שלילי: התחום מתחת לציר ה-$x$.' },
          { value: '3/2', key: 'from', msg: 'Start where the graph meets the $x$-axis, $x = \\tfrac{1}{e}$, not at the minimum.', msgHe: 'מתחילים איפה שהגרף חותך את ציר ה-$x$, $x = \\tfrac{1}{e}$, לא במינימום.' },
        ],
      },
    ],
  },
  {
    id: 'q2', level: 'focus',
    prompt: 'Given $f(x) = e^{x} + 4e^{-x}$. Find the extreme point of $f$ and its type, and say whether its graph meets the $x$-axis. A line perpendicular to the $x$-axis is drawn through the extreme point. Find, in terms of $b$, the area bounded by the graph of $f$, the $x$-axis, the perpendicular and the line $x = \\ln b$, where $b > 2$. The area is 3: find $b$.',
    promptHe: 'נתונה $f(x) = e^{x} + 4e^{-x}$. מצאו את נקודת הקיצון של $f$ ואת סוגה, וקבעו אם הגרף שלה חותך את ציר ה-$x$. דרך נקודת הקיצון מעבירים אנך לציר ה-$x$. מצאו באמצעות $b$ את השטח המוגבל על ידי הגרף של $f$, ציר ה-$x$, האנך והישר $x = \\ln b$, כאשר $b > 2$. השטח הוא 3: מצאו את $b$.',
    graph: {
      view: { x: [-1.3, 2.3], y: [-0.8, 7.6] },
      fns: { f: 'e^x + 4e^(-x)' },
      layers: [
        { kind: 'point', on: 'f', x: 'ln 2', label: 'min (ln 2, 4)', at: 'pt', pos: 'below' },
        { kind: 'curve', fn: 'f', label: 'y = f(x)', labelAt: '-0.95', at: 'cut' },
        { kind: 'vline', x: 'ln 2', label: 'x = ln 2', at: 'cut' },
        { kind: 'vline', x: 'ln 4', label: 'x = ln 4', at: 'b' },
        { kind: 'region', top: 'f', bottom: 'axis', from: 'ln 2', to: 'ln 4', label: 'S = 3', at: 'b' },
      ],
    },
    steps: [
      {
        id: 'd', calc: N,
        title: "Find f′(x)", titleHe: "מצאו את f′(x)",
        input: fn('e^x - 4e^(-x)', D),
        line: "$f'(x) = e^{x} - 4e^{-x}$",
        hint: "$\\left(e^{-x}\\right)' = -e^{-x}$.", hintHe: "$\\left(e^{-x}\\right)' = -e^{-x}$.",
        slips: [{ value: 'e^x + 4e^(-x)', key: 'sign', msg: "$\\left(e^{-x}\\right)' = -e^{-x}$: the sign changes.", msgHe: "$\\left(e^{-x}\\right)' = -e^{-x}$: הסימן מתחלף." }],
      },
      {
        id: 'zero', calc: N,
        title: "Solve f′(x) = 0", titleHe: "פתרו f′(x) = 0",
        input: list('ln 2'),
        line: '$e^{x} = 4e^{-x}$: $e^{2x} = 4$, $x = \\ln 2$',
        hint: 'Multiply both sides by $e^{x}$.', hintHe: 'כפלו את שני האגפים ב-$e^{x}$.',
        slips: [
          { value: '2', key: 'ex', msg: 'That is $e^{x}$. Now take ln.', msgHe: 'זה $e^{x}$. עכשיו הפעילו ln.' },
          { value: 'ln 4', key: 'half', msg: '$e^{2x} = 4$ gives $2x = \\ln 4$: halve it.', msgHe: '$e^{2x} = 4$ נותן $2x = \\ln 4$: חלקו ב-2.' },
        ],
      },
      {
        id: 'pt', calc: N,
        title: 'The extreme point and its type', titleHe: 'נקודת הקיצון וסוגה',
        input: choice([
          opt('min', 'min $(\\ln 2, 4)$', 'מינימום $(\\ln 2, 4)$'),
          opt('max', 'max $(\\ln 2, 4)$', 'מקסימום $(\\ln 2, 4)$'),
          opt('ten', 'min $(\\ln 2, 10)$', 'מינימום $(\\ln 2, 10)$'),
        ], 'min'),
        line: "$f(\\ln 2) = 2 + 4 \\cdot \\tfrac12 = 4$; $f'$: $-$ then $+$. min $(\\ln 2, 4)$", lineHe: "$f(\\ln 2) = 2 + 4 \\cdot \\tfrac12 = 4$; $f'$: $-$ ואז $+$. מינימום $(\\ln 2, 4)$",
        hint: "$e^{\\ln 2} = 2$ and $e^{-\\ln 2} = \\tfrac12$. Try $x = 0$ in $f'(x)$.", hintHe: "$e^{\\ln 2} = 2$ ו-$e^{-\\ln 2} = \\tfrac12$. נסו $x = 0$ ב-$f'(x)$.",
        slips: [
          { value: 'max', key: 'type', msg: "$f'(0) = 1 - 4 < 0$: down, then up.", msgHe: "$f'(0) = 1 - 4 < 0$: יורדת, ואז עולה." },
          { value: 'ten', key: 'inv', msg: '$e^{-\\ln 2} = \\tfrac12$, not 2.', msgHe: '$e^{-\\ln 2} = \\tfrac12$, לא 2.' },
        ],
      },
      {
        id: 'cut', calc: N,
        title: 'Does the graph meet the x-axis?', titleHe: 'האם הגרף חותך את ציר x?',
        input: choice([
          opt('no', 'No: $f(x) > 0$ for every $x$', 'לא: $f(x) > 0$ לכל $x$'),
          opt('once', 'Yes, once', 'כן, פעם אחת'),
          opt('at', 'Yes, at $x = \\ln 2$', 'כן, ב-$x = \\ln 2$'),
        ], 'no'),
        line: '$e^{x} > 0$ and $4e^{-x} > 0$, and the minimum is 4: no', lineHe: '$e^{x} > 0$ ו-$4e^{-x} > 0$, והמינימום הוא 4: לא',
        hint: 'What is the lowest value of $f$?', hintHe: 'מה הערך הנמוך ביותר של $f$?',
        slips: [
          { value: 'once', key: 'min', msg: 'The lowest value of $f$ is 4, above the axis.', msgHe: 'הערך הנמוך ביותר של $f$ הוא 4, מעל הציר.' },
          { value: 'at', key: 'zero', msg: "At $x = \\ln 2$, $f'$ is 0 and $f$ is 4.", msgHe: "ב-$x = \\ln 2$, $f'$ מתאפסת ו-$f$ שווה 4." },
        ],
      },
      {
        id: 'F', calc: N,
        title: 'An antiderivative of f', titleHe: 'פונקציה קדומה של f',
        input: anti('e^x - 4e^(-x)'),
        line: '$F(x) = e^{x} - 4e^{-x}$',
        hint: '$\\displaystyle\\int e^{-x}\\,dx = -e^{-x} + C$: divide by $-1$.', hintHe: '$\\displaystyle\\int e^{-x}\\,dx = -e^{-x} + C$: מחלקים ב-$-1$.',
        slips: [{ value: 'e^x + 4e^(-x)', key: 'sign', msg: 'Differentiate it: you get $e^{x} - 4e^{-x}$, not $f$. The integral of $e^{-x}$ is $-e^{-x}$.', msgHe: 'גזרו את זה: מקבלים $e^{x} - 4e^{-x}$, לא את $f$. האינטגרל של $e^{-x}$ הוא $-e^{-x}$.' }],
      },
      {
        id: 'Sb', calc: N,
        title: 'The area in terms of b', titleHe: 'השטח באמצעות b',
        input: fn('b - 4/b', '$S(b) =$', { v: 'b' }),
        line: '$S = F(\\ln b) - F(\\ln 2) = \\left(b - \\dfrac{4}{b}\\right) - (2 - 2) = b - \\dfrac{4}{b}$',
        hint: '$S = F(\\ln b) - F(\\ln 2)$, with $e^{\\ln b} = b$ and $e^{-\\ln b} = \\dfrac{1}{b}$.', hintHe: '$S = F(\\ln b) - F(\\ln 2)$, עם $e^{\\ln b} = b$ ו-$e^{-\\ln b} = \\dfrac{1}{b}$.',
        slips: [
          { value: 'b + 4/b', key: 'sign', msg: 'Keep the minus in $F$: $-4e^{-\\ln b} = -\\dfrac{4}{b}$.', msgHe: 'שמרו על המינוס ב-$F$: $-4e^{-\\ln b} = -\\dfrac{4}{b}$.' },
          { value: 'b - 4/b - 4', key: 'fa', msg: '$F(\\ln 2) = 2 - 4 \\cdot \\tfrac12 = 0$.', msgHe: '$F(\\ln 2) = 2 - 4 \\cdot \\tfrac12 = 0$.' },
        ],
      },
      {
        id: 'b', calc: N,
        title: 'Find b', titleHe: 'מצאו את b',
        input: val('4', '$b =$'),
        line: '$b - \\dfrac{4}{b} = 3$: $b^2 - 3b - 4 = 0$, $(b - 4)(b + 1) = 0$, $b = 4$',
        hint: 'Multiply by $b$ and solve the quadratic. Remember $b > 2$.', hintHe: 'כפלו ב-$b$ ופתרו את המשוואה הריבועית. זכרו ש-$b > 2$.',
        slips: [{ value: '-1', key: 'reject', msg: '$b > 2$: the solution $b = -1$ is rejected.', msgHe: '$b > 2$: הפתרון $b = -1$ נפסל.' }],
      },
    ],
  },
  {
    id: 'q3', level: 'focus',
    prompt: 'Given $f(x) = e^{x}$ and $g(x) = e^{2 - x}$. Find where their graphs meet. Then find the total area between the two graphs from $x = 0$ to $x = 2$.',
    promptHe: 'נתונות $f(x) = e^{x}$ ו-$g(x) = e^{2 - x}$. מצאו איפה הגרפים שלהן נפגשים. אחר כך מצאו את השטח הכולל בין שני הגרפים מ-$x = 0$ עד $x = 2$.',
    graph: {
      view: { x: [-0.35, 2.45], y: [-0.7, 8.3] },
      fns: { f: 'e^x', g: 'e^(2 - x)' },
      layers: [
        { kind: 'curve', fn: 'f', label: 'y = eˣ', labelAt: '1.75' },
        { kind: 'curve', fn: 'g', label: 'y = e²⁻ˣ', labelAt: '0.25' },
        { kind: 'vline', x: '2', label: 'x = 2' },
        { kind: 'point', on: 'f', x: '1', label: '(1, e)', at: 'meet', pos: 'right' },
        { kind: 'region', top: 'g', bottom: 'f', from: '0', to: '1', labelAt: '0.42', label: 'S₁', value: { text: 'S₁ = (e - 1)²', at: 'S1' }, at: 'top' },
        { kind: 'region', top: 'f', bottom: 'g', from: '1', to: '2', labelAt: '1.58', label: 'S₂', value: { text: 'S₂ = (e - 1)²', at: 'S2' }, at: 'S1' },
      ],
    },
    steps: [
      {
        id: 'meet', calc: N,
        title: 'Where the graphs meet', titleHe: 'איפה הגרפים נפגשים',
        input: list('1'),
        line: '$e^{x} = e^{2 - x}$: $x = 2 - x$, $x = 1$',
        hint: 'Two powers of $e$ are equal when their powers are.', hintHe: 'שתי חזקות של $e$ שוות כשהמעריכים שווים.',
        slips: [{ value: '2', key: 'solve', msg: 'Solve $x = 2 - x$: add $x$ to both sides.', msgHe: 'פתרו $x = 2 - x$: הוסיפו $x$ לשני האגפים.' }],
      },
      {
        id: 'top', calc: N,
        title: 'The graph on top, left of the crossing', titleHe: 'הגרף העליון, משמאל לנקודת החיתוך',
        input: choice([
          opt('g', '$g(x) = e^{2 - x}$'),
          opt('f', '$f(x) = e^{x}$'),
          opt('same', 'Neither: they are equal there', 'אף אחד: הם שווים שם'),
        ], 'g'),
        line: 'For $0 < x < 1$: $e^{2 - x} > e^{x}$', lineHe: 'עבור $0 < x < 1$: $e^{2 - x} > e^{x}$',
        hint: 'Compare them at $x = 0$: $e^{0}$ and $e^{2}$.', hintHe: 'השוו ביניהם ב-$x = 0$: $e^{0}$ ו-$e^{2}$.',
        slips: [
          { value: 'f', key: 'top', msg: 'At $x = 0$: $f(0) = 1$ and $g(0) = e^2$.', msgHe: 'ב-$x = 0$: $f(0) = 1$ ו-$g(0) = e^2$.' },
          { value: 'same', key: 'equal', msg: 'They are equal only where they meet.', msgHe: 'הם שווים רק בנקודת המפגש.' },
        ],
      },
      {
        id: 'S1', calc: N,
        title: 'The left part of the area', titleHe: 'החלק השמאלי של השטח',
        sub: 'Top minus bottom, exactly.', subHe: 'עליון פחות תחתון, בדיוק.',
        input: val('e^2 - 2e + 1', '$S_1 =$'),
        line: '$S_1 = \\displaystyle\\int_0^1 \\left(e^{2 - x} - e^{x}\\right)dx = \\left[-e^{2 - x} - e^{x}\\right]_0^1 = e^2 - 2e + 1$',
        hint: '$\\displaystyle\\int e^{2 - x}\\,dx = -e^{2 - x} + C$: divide by $-1$.', hintHe: '$\\displaystyle\\int e^{2 - x}\\,dx = -e^{2 - x} + C$: מחלקים ב-$-1$.',
        slips: [
          { value: '2e - e^2 - 1', key: 'flip', msg: 'That is bottom minus top, so it is negative.', msgHe: 'זה תחתון פחות עליון, ולכן זה שלילי.' },
          { value: 'e^2 + 1', key: 'fb', msg: 'Add $F(1) = -2e$ as well: $S_1 = F(1) - F(0)$.', msgHe: 'הוסיפו גם את $F(1) = -2e$: $S_1 = F(1) - F(0)$.' },
        ],
      },
      {
        id: 'S2', calc: N,
        title: 'The right part of the area', titleHe: 'החלק הימני של השטח',
        sub: 'Which graph is on top now?', subHe: 'איזה גרף עליון עכשיו?',
        input: val('e^2 - 2e + 1', '$S_2 =$'),
        line: '$S_2 = \\displaystyle\\int_1^2 \\left(e^{x} - e^{2 - x}\\right)dx = \\left[e^{x} + e^{2 - x}\\right]_1^2 = e^2 - 2e + 1$',
        hint: 'Right of the crossing, $e^{x}$ is on top. The picture is also symmetric about the line through the crossing.', hintHe: 'מימין לנקודת החיתוך $e^{x}$ עליון. הציור גם סימטרי סביב הישר שעובר דרך נקודת החיתוך.',
        slips: [{ value: '2e - e^2 - 1', key: 'flip', msg: 'Right of the crossing, $e^{x}$ is on top.', msgHe: 'מימין לנקודת החיתוך, $e^{x}$ עליון.' }],
      },
      {
        id: 'S', calc: N,
        title: 'The total area', titleHe: 'השטח הכולל',
        input: val('2(e - 1)^2', S),
        line: '$S = S_1 + S_2 = 2(e - 1)^2$',
        hint: 'Add the two parts.', hintHe: 'חברו את שני החלקים.',
        slips: [
          { value: '0', key: 'cancel', msg: 'One integral from 0 to 2 gives 0: the parts cancel. Add the two areas.', msgHe: 'אינטגרל אחד מ-0 עד 2 נותן 0: החלקים מבטלים זה את זה. חברו את שני השטחים.' },
          { value: 'e^2 - 2e + 1', key: 'one', msg: 'That is one part. Add the other.', msgHe: 'זה חלק אחד. הוסיפו את השני.' },
        ],
      },
    ],
  },
  {
    id: 'q4', level: 'focus',
    prompt: "The functions $f(x) = \\dfrac{2\\ln x}{x}$ and $g(x) = \\dfrac{2}{x}$ are defined for $x > 0$. Find where their graphs meet. A function $h(x)$, defined for $x > 0$, has $h'(x) = f(x) - g(x)$, and its graph passes through $(e, -1)$. Find $h(x)$, where its graph meets the $x$-axis, and its extreme point. Which graph I–IV shows $|h(x)|$? Show that $H(x) = x(\\ln x)^2 - 4x\\ln x + 4x$ is an antiderivative of $h$, then find the area between the graph of $h$ and the $x$-axis.",
    promptHe: "הפונקציות $f(x) = \\dfrac{2\\ln x}{x}$ ו-$g(x) = \\dfrac{2}{x}$ מוגדרות עבור $x > 0$. מצאו איפה הגרפים שלהן נפגשים. לפונקציה $h(x)$, המוגדרת עבור $x > 0$, יש $h'(x) = f(x) - g(x)$, והגרף שלה עובר דרך $(e, -1)$. מצאו את $h(x)$, איפה הגרף שלה חותך את ציר ה-$x$, ואת נקודת הקיצון שלה. איזה גרף I–IV מתאר את $|h(x)|$? הראו ש-$H(x) = x(\\ln x)^2 - 4x\\ln x + 4x$ היא פונקציה קדומה של $h$, ואז מצאו את השטח בין הגרף של $h$ לציר ה-$x$.",
    graph: {
      view: { x: [-0.3, 8.6], y: [-1.6, 3.2] },
      fns: { f: '2ln x/x', g: '2/x', h: '(ln x)^2 - 2ln x' },
      layers: [
        { kind: 'curve', fn: 'f', label: 'y = f(x)', labelAt: '6.4', faint: true },
        { kind: 'curve', fn: 'g', label: 'y = g(x)', labelAt: '1.25', faint: true },
        { kind: 'point', on: 'f', x: 'e', label: '(e, 2/e)', at: 'meet', pos: 'above' },
        { kind: 'curve', fn: 'h', label: 'y = h(x)', labelAt: '5.3', labelBelow: true, at: 'h' },
        { kind: 'point', on: 'h', x: '1', label: '(1, 0)', at: 'zeros', pos: 'left' },
        { kind: 'point', on: 'h', x: 'e^2', label: '(e², 0)', at: 'zeros', pos: 'below' },
        { kind: 'point', on: 'h', x: 'e', label: 'min (e, -1)', at: 'ext', pos: 'below' },
        { kind: 'region', top: 'axis', bottom: 'h', from: '1', to: 'e^2', labelAt: '4.6', label: 'S', value: { text: 'S = 4', at: 'S' }, at: 'show' },
      ],
    },
    steps: [
      {
        id: 'meet', calc: N,
        title: 'Where the graphs of f and g meet', titleHe: 'איפה הגרפים של f ו-g נפגשים',
        input: list('e'),
        line: '$\\dfrac{2\\ln x}{x} = \\dfrac{2}{x}$: $\\ln x = 1$, $x = e$',
        hint: 'Multiply both sides by $x$, which is positive.', hintHe: 'כפלו את שני האגפים ב-$x$, שהוא חיובי.',
        slips: [{ value: '1', key: 'ln', msg: 'That is $\\ln x$. Undo ln with $e$.', msgHe: 'זה $\\ln x$. מבטלים את ln עם $e$.' }],
      },
      {
        id: 'h', calc: N,
        title: 'Find h(x)', titleHe: 'מצאו את h(x)',
        sub: "Integrate $h'(x)$, then use the point.", subHe: "מצאו אינטגרל של $h'(x)$, ואז השתמשו בנקודה.",
        input: fn('(ln x)^2 - 2ln x', '$h(x) =$'),
        line: '$h(x) = (\\ln x)^2 - 2\\ln x + C$; $h(e) = 1 - 2 + C = -1$, so $C = 0$', lineHe: '$h(x) = (\\ln x)^2 - 2\\ln x + C$; $h(e) = 1 - 2 + C = -1$, ולכן $C = 0$',
        hint: '$\\displaystyle\\int \\dfrac{2\\ln x}{x}\\,dx = (\\ln x)^2 + C$, because $\\dfrac{1}{x}$ is the derivative of $\\ln x$.', hintHe: '$\\displaystyle\\int \\dfrac{2\\ln x}{x}\\,dx = (\\ln x)^2 + C$, כי $\\dfrac{1}{x}$ היא הנגזרת של $\\ln x$.',
        slips: [
          { value: '(ln x)^2 - 2ln x - 1', key: 'C', msg: 'Find $C$ from the point: $h(e) = 1 - 2 + C = -1$.', msgHe: 'מצאו את $C$ מהנקודה: $h(e) = 1 - 2 + C = -1$.' },
          { value: '(ln x)^2 - 2x', key: 'g', msg: '$\\displaystyle\\int \\dfrac{2}{x}\\,dx = 2\\ln x + C$.', msgHe: '$\\displaystyle\\int \\dfrac{2}{x}\\,dx = 2\\ln x + C$.' },
        ],
      },
      {
        id: 'zeros', calc: N,
        title: 'Where the graph of h meets the x-axis', titleHe: 'איפה הגרף של h חותך את ציר x',
        ...COMMAS,
        input: list('1, e^2'),
        line: '$\\ln x(\\ln x - 2) = 0$: $x = 1$ or $x = e^2$', lineHe: '$\\ln x(\\ln x - 2) = 0$: $x = 1$ או $x = e^2$',
        hint: 'Take $\\ln x$ out as a factor.', hintHe: 'הוציאו את $\\ln x$ כגורם משותף.',
        slips: [
          { value: '0, 2', key: 'ln', msg: 'Those are the values of $\\ln x$. Now find $x$.', msgHe: 'אלה הערכים של $\\ln x$. עכשיו מצאו את $x$.' },
          { value: 'e^2', key: 'one', msg: '$\\ln x = 0$ gives a second point.', msgHe: '$\\ln x = 0$ נותן נקודה שנייה.' },
        ],
      },
      {
        id: 'ext', calc: N,
        title: 'The extreme point of h and its type', titleHe: 'נקודת הקיצון של h וסוגה',
        input: choice([
          opt('min', 'min $(e, -1)$', 'מינימום $(e, -1)$'),
          opt('max', 'max $(e, -1)$', 'מקסימום $(e, -1)$'),
          opt('zero', 'min $(e^2, 0)$', 'מינימום $(e^2, 0)$'),
        ], 'min'),
        line: "$h'(x) = 0$ where $f = g$: $x = e$. $h'$: $-$ then $+$. min $(e, -1)$", lineHe: "$h'(x) = 0$ איפה ש-$f = g$: $x = e$. $h'$: $-$ ואז $+$. מינימום $(e, -1)$",
        hint: "$h'(x) = f(x) - g(x)$ is 0 where the graphs of $f$ and $g$ meet. Check its sign either side.", hintHe: "$h'(x) = f(x) - g(x)$ מתאפסת איפה שהגרפים של $f$ ו-$g$ נפגשים. בדקו את הסימן שלה משני הצדדים.",
        slips: [
          { value: 'max', key: 'type', msg: "$h'(1) = 0 - 2 < 0$: down first, then up.", msgHe: "$h'(1) = 0 - 2 < 0$: קודם יורדת, ואז עולה." },
          { value: 'zero', key: 'where', msg: "$h'(e^2) = \\dfrac{2}{e^2} \\ne 0$: that is not an extreme point.", msgHe: "$h'(e^2) = \\dfrac{2}{e^2} \\ne 0$: זו לא נקודת קיצון." },
        ],
      },
      {
        id: 'abs', calc: N,
        title: 'Which graph shows |h(x)|?', titleHe: 'איזה גרף מתאר את |h(x)|?',
        input: choice([pic('I', SK4.I, 'I'), pic('II', SK4.II, 'II'), pic('III', SK4.III, 'III'), pic('IV', SK4.IV, 'IV')], 'I', false),
        line: 'Above the axis it stays; between $x = 1$ and $x = e^2$ it turns up, a hump of height 1 at $x = e$: graph I',
        lineHe: 'מעל הציר הוא נשאר; בין $x = 1$ ל-$x = e^2$ הוא מתהפך למעלה, גבעה בגובה 1 ב-$x = e$: גרף I',
        hint: 'Where $h < 0$, $|h| = -h$: that part turns up. Where $h \\ge 0$ it stays as it is.', hintHe: 'איפה ש-$h < 0$, $|h| = -h$: החלק הזה מתהפך למעלה. איפה ש-$h \\ge 0$ הוא נשאר כמו שהוא.',
        slips: [
          { value: 'II', key: 'h', msg: 'That is $h$ itself: $|h|$ is never below the $x$-axis.', msgHe: 'זה $h$ עצמה: $|h|$ אף פעם לא מתחת לציר ה-$x$.' },
          { value: 'III', key: 'flat', msg: 'Between $x = 1$ and $x = e^2$, $|h| = -h > 0$: it is not flat there.', msgHe: 'בין $x = 1$ ל-$x = e^2$, $|h| = -h > 0$: הוא לא שטוח שם.' },
          { value: 'IV', key: 'minus', msg: 'That is $-h$: the parts above the axis must stay above it.', msgHe: 'זה $-h$: החלקים שמעל הציר צריכים להישאר מעליו.' },
        ],
      },
      {
        id: 'show', calc: N,
        title: 'Show that H is an antiderivative of h', titleHe: 'הראו ש-H היא פונקציה קדומה של h',
        sub: 'Which working shows it?', subHe: 'איזו דרך מראה את זה?',
        input: choice([
          opt('right', "$H'(x) = (\\ln x)^2 + 2\\ln x - 4\\ln x - 4 + 4$"),
          opt('prod', "$H'(x) = \\dfrac{2\\ln x}{x} - \\dfrac{4}{x} + 4$"),
          opt('sign', "$H'(x) = (\\ln x)^2 + 2\\ln x - 4\\ln x + 4 + 4$"),
        ], 'right'),
        line: "$H'(x) = (\\ln x)^2 - 2\\ln x = h(x)$",
        hint: 'Use the product rule on $x(\\ln x)^2$ and on $4x\\ln x$.', hintHe: 'השתמשו בנגזרת של מכפלה על $x(\\ln x)^2$ ועל $4x\\ln x$.',
        slips: [
          { value: 'prod', key: 'prod', msg: "Each product needs the product rule: $(uv)' = u'v + uv'$.", msgHe: "כל מכפלה צריכה את הנגזרת של מכפלה: $(uv)' = u'v + uv'$." },
          { value: 'sign', key: 'sign', msg: "$(-4x\\ln x)' = -4\\ln x - 4$: both parts take the minus.", msgHe: "$(-4x\\ln x)' = -4\\ln x - 4$: שני החלקים מקבלים את המינוס." },
        ],
      },
      {
        id: 'S', calc: N,
        title: 'The area between h and the x-axis', titleHe: 'השטח בין h לציר x',
        sub: 'Exactly.', subHe: 'בדיוק.',
        input: val('4', S),
        line: '$\\displaystyle\\int_1^{e^2} h(x)\\,dx = H(e^2) - H(1) = 0 - 4 = -4$: $S = 4$',
        hint: 'Between the two zeros the graph is below the axis: $S = H(1) - H(e^2)$.', hintHe: 'בין שני האפסים הגרף מתחת לציר: $S = H(1) - H(e^2)$.',
        slips: [
          { value: '-4', key: 'neg', msg: 'An area is never negative: the region is below the axis.', msgHe: 'שטח אף פעם לא שלילי: התחום מתחת לציר.' },
          { value: '0', key: 'fa', msg: 'That is $H(e^2)$ alone. $H(1) = 4$.', msgHe: 'זה $H(e^2)$ לבד. $H(1) = 4$.' },
        ],
      },
    ],
  },
  {
    id: 'q5', level: 'focus',
    prompt: 'Given $f(x) = x^2e^{-x}$. Find its asymptote parallel to the axes, and its extreme points and their types. For which values of $k$ does the equation $f(x) = k$ have exactly three solutions? Show that $F(x) = -(x^2 + 2x + 2)e^{-x}$ is an antiderivative of $f$, then find the area bounded by the graph of $f$, the $x$-axis and the line $x = 2$.',
    promptHe: 'נתונה $f(x) = x^2e^{-x}$. מצאו את האסימפטוטה שלה המאונכת לצירים, ואת נקודות הקיצון שלה ואת סוגן. לאילו ערכי $k$ למשוואה $f(x) = k$ יש בדיוק שלושה פתרונות? הראו ש-$F(x) = -(x^2 + 2x + 2)e^{-x}$ היא פונקציה קדומה של $f$, ואז מצאו את השטח המוגבל על ידי הגרף של $f$, ציר ה-$x$ והישר $x = 2$.',
    graph: {
      view: { x: [-1.3, 6.8], y: [-0.22, 1.15] },
      fns: { f: 'x^2 e^(-x)' },
      layers: [
        { kind: 'vline', x: '2', label: 'x = 2' },
        { kind: 'asym', y: '0', at: 'asym' },
        { kind: 'point', on: 'f', x: '0', label: 'min (0, 0)', at: 'pts', pos: 'right' },
        { kind: 'point', on: 'f', x: '2', label: 'max (2, 4/e²)', at: 'pts', pos: 'above' },
        { kind: 'curve', fn: 'f', label: 'y = f(x)', labelAt: '-0.62', at: 'pts' },
        { kind: 'kline', on: 'f', lo: '0', hi: '4/e^2', at: 'k' },
        { kind: 'region', top: 'f', bottom: 'axis', from: '0', to: '2', labelAt: '1.35', label: 'S', value: { text: 'S = 2 - 10/e²', at: 'S' }, at: 'show' },
      ],
    },
    steps: [
      {
        id: 'asym', calc: N,
        title: 'The asymptote parallel to the axes', titleHe: 'האסימפטוטה המאונכת לצירים',
        input: choice([
          opt('right', '$y = 0$, as $x \\to \\infty$', '$y = 0$, כש-$x \\to \\infty$'),
          opt('left', '$y = 0$, as $x \\to -\\infty$', '$y = 0$, כש-$x \\to -\\infty$'),
          opt('none', 'There is none', 'אין כזאת'),
        ], 'right'),
        line: '$f(x) = \\dfrac{x^2}{e^{x}} \\to 0$ as $x \\to \\infty$: $y = 0$', lineHe: '$f(x) = \\dfrac{x^2}{e^{x}} \\to 0$ כש-$x \\to \\infty$: $y = 0$',
        hint: 'Write $f(x) = \\dfrac{x^2}{e^{x}}$. Which grows faster?', hintHe: 'כתבו $f(x) = \\dfrac{x^2}{e^{x}}$. מה גדל מהר יותר?',
        slips: [
          { value: 'left', key: 'side', msg: 'As $x \\to -\\infty$, $x^2$ and $e^{-x}$ both grow without limit.', msgHe: 'כש-$x \\to -\\infty$, גם $x^2$ וגם $e^{-x}$ גדלים בלי גבול.' },
          { value: 'none', key: 'none', msg: 'As $x$ grows, $e^{x}$ beats $x^2$: $f \\to 0$.', msgHe: 'כש-$x$ גדל, $e^{x}$ גובר על $x^2$: $f \\to 0$.' },
        ],
      },
      {
        id: 'd', calc: N,
        title: "Find f′(x)", titleHe: "מצאו את f′(x)",
        input: fn('(2x - x^2)e^(-x)', D),
        line: "$f'(x) = 2xe^{-x} - x^2e^{-x} = x(2 - x)e^{-x}$",
        hint: "Product rule, with $\\left(e^{-x}\\right)' = -e^{-x}$.", hintHe: "נגזרת של מכפלה, עם $\\left(e^{-x}\\right)' = -e^{-x}$.",
        slips: [
          { value: '(2x + x^2)e^(-x)', key: 'sign', msg: "$\\left(e^{-x}\\right)' = -e^{-x}$: the second term takes a minus.", msgHe: "$\\left(e^{-x}\\right)' = -e^{-x}$: האיבר השני מקבל מינוס." },
          { value: '-2x e^(-x)', key: 'prod', msg: "Product rule: $(uv)' = u'v + uv'$.", msgHe: "נגזרת של מכפלה: $(uv)' = u'v + uv'$." },
        ],
      },
      {
        id: 'zero', calc: N,
        title: "Solve f′(x) = 0", titleHe: "פתרו f′(x) = 0",
        ...COMMAS,
        input: list('0, 2'),
        line: '$x(2 - x)e^{-x} = 0$: $x = 0$ or $x = 2$', lineHe: '$x(2 - x)e^{-x} = 0$: $x = 0$ או $x = 2$',
        hint: '$e^{-x}$ is never 0. A product is 0 when a factor is.', hintHe: '$e^{-x}$ אף פעם לא 0. מכפלה מתאפסת כשאחד הגורמים מתאפס.',
        slips: [{ value: '2', key: 'one', msg: '$x(2 - x) = 0$ has two solutions.', msgHe: 'ל-$x(2 - x) = 0$ יש שני פתרונות.' }],
      },
      {
        id: 'pts', calc: N,
        title: 'The extreme points and their types', titleHe: 'נקודות הקיצון וסוגן',
        input: choice([
          opt('right', 'min $(0, 0)$, max $\\left(2, \\dfrac{4}{e^2}\\right)$', 'מינימום $(0, 0)$, מקסימום $\\left(2, \\dfrac{4}{e^2}\\right)$'),
          opt('swap', 'max $(0, 0)$, min $\\left(2, \\dfrac{4}{e^2}\\right)$', 'מקסימום $(0, 0)$, מינימום $\\left(2, \\dfrac{4}{e^2}\\right)$'),
          opt('e', 'min $(0, 0)$, max $\\left(2, \\dfrac{4}{e}\\right)$', 'מינימום $(0, 0)$, מקסימום $\\left(2, \\dfrac{4}{e}\\right)$'),
        ], 'right'),
        line: "$f'$: $-$, then $+$, then $-$. min $(0, 0)$, max $\\left(2, \\dfrac{4}{e^2}\\right)$", lineHe: "$f'$: $-$, אחר כך $+$, אחר כך $-$. מינימום $(0, 0)$, מקסימום $\\left(2, \\dfrac{4}{e^2}\\right)$",
        hint: 'Try $x = -1$, $x = 1$ and $x = 3$ in $x(2 - x)$.', hintHe: 'נסו $x = -1$, $x = 1$ ו-$x = 3$ ב-$x(2 - x)$.',
        slips: [
          { value: 'swap', key: 'type', msg: "$f'(-1) < 0$ and $f'(1) > 0$: down, then up at $x = 0$.", msgHe: "$f'(-1) < 0$ ו-$f'(1) > 0$: יורדת ואז עולה ב-$x = 0$." },
          { value: 'e', key: 'y', msg: '$f(2) = 4e^{-2} = \\dfrac{4}{e^2}$.', msgHe: '$f(2) = 4e^{-2} = \\dfrac{4}{e^2}$.' },
        ],
      },
      {
        id: 'k', calc: N,
        title: 'For which k are there three solutions?', titleHe: 'לאילו k יש שלושה פתרונות?',
        input: choice([
          opt('right', '$0 < k < \\dfrac{4}{e^2}$'),
          opt('wide', '$k < \\dfrac{4}{e^2}$'),
          opt('closed', '$0 \\le k \\le \\dfrac{4}{e^2}$'),
        ], 'right'),
        line: 'A line $y = k$ meets the graph three times only between the minimum and the maximum: $0 < k < \\dfrac{4}{e^2}$',
        lineHe: 'ישר $y = k$ פוגש את הגרף שלוש פעמים רק בין המינימום למקסימום: $0 < k < \\dfrac{4}{e^2}$',
        hint: 'Left of 0 the graph goes up without limit. Picture a level line between $y = 0$ and the maximum: how often does it meet the graph?', hintHe: 'משמאל ל-0 הגרף עולה בלי גבול. דמיינו ישר אופקי בין $y = 0$ למקסימום: כמה פעמים הוא פוגש את הגרף?',
        slips: [
          { value: 'wide', key: 'below', msg: 'Below $y = 0$ the line does not meet the graph at all.', msgHe: 'מתחת ל-$y = 0$ הישר לא פוגש את הגרף בכלל.' },
          { value: 'closed', key: 'ends', msg: 'At $k = 0$ there is one solution, and at the maximum two: the ends are not in.', msgHe: 'ב-$k = 0$ יש פתרון אחד, ובמקסימום שניים: הקצוות לא נכללים.' },
        ],
      },
      {
        id: 'show', calc: N,
        title: 'Show that F is an antiderivative of f', titleHe: 'הראו ש-F היא פונקציה קדומה של f',
        sub: 'Which working shows it?', subHe: 'איזו דרך מראה את זה?',
        input: choice([
          opt('right', "$F'(x) = -(2x + 2)e^{-x} + (x^2 + 2x + 2)e^{-x}$"),
          opt('sign', "$F'(x) = -(2x + 2)e^{-x} - (x^2 + 2x + 2)e^{-x}$"),
          opt('apart', "$F'(x) = (2x + 2)e^{-x}$"),
        ], 'right'),
        line: "$F'(x) = \\left(x^2 + 2x + 2 - 2x - 2\\right)e^{-x} = x^2e^{-x} = f(x)$",
        hint: 'Product rule on $-(x^2 + 2x + 2)$ times $e^{-x}$.', hintHe: 'נגזרת של מכפלה על $-(x^2 + 2x + 2)$ כפול $e^{-x}$.',
        slips: [
          { value: 'sign', key: 'sign', msg: "$\\left(e^{-x}\\right)' = -e^{-x}$, and with the minus in front it becomes plus.", msgHe: "$\\left(e^{-x}\\right)' = -e^{-x}$, ועם המינוס שבחוץ זה הופך לפלוס." },
          { value: 'apart', key: 'prod', msg: "Differentiate both factors: $(uv)' = u'v + uv'$.", msgHe: "גזרו את שני הגורמים: $(uv)' = u'v + uv'$." },
        ],
      },
      {
        id: 'S', calc: N,
        title: 'The area', titleHe: 'השטח',
        ...EXACT,
        input: val('2 - 10/e^2', S),
        line: '$S = F(2) - F(0) = -\\dfrac{10}{e^2} + 2$',
        hint: '$f \\ge 0$ from 0 to 2, so $S = F(2) - F(0)$. $e^{0} = 1$.', hintHe: '$f \\ge 0$ מ-0 עד 2, ולכן $S = F(2) - F(0)$. $e^{0} = 1$.',
        slips: [
          { value: '-10/e^2', key: 'fa', msg: 'Take away $F(0) = -2$.', msgHe: 'חסרו את $F(0) = -2$.' },
          { value: '10/e^2 - 2', key: 'neg', msg: 'An area is never negative: $F(2) - F(0)$, the top end first.', msgHe: 'שטח אף פעם לא שלילי: $F(2) - F(0)$, קודם הקצה העליון.' },
        ],
      },
    ],
  },
];

// Slip keys are made unique per step (s1.fa, s2.fa) for the class report.
const keyed = (item) => ({
  ...item,
  steps: item.steps.map((s, i) => ({ ...s, slips: (s.slips || []).map((sl) => ({ ...sl, key: `s${i + 1}.${sl.key}` })) })),
});

export default {
  title: 'Bagrut questions 1',
  titleHe: 'שאלות בגרות 1',
  roomy: true,
  items: items.map(keyed),
};
