// Year 12 Maths · Unit 6 · Differentiate, played by the step engine (unit/src/stepPractice).
// Eight trig functions: the derivative typed (any correct form, checked by utils/calcExpr.js,
// which reads sin, cos, tan and sin^2 x), then its exact value at a point, as a Bagrut part
// asks for the slope there. The chain rule (sin 4x, cos(x/2), tan 2x, sin² x), the product and
// quotient rules, e with a trig function, ln of a trig function.
// Each slip is a real wrong answer: the inside's derivative left off, the minus of (cos x)′
// lost, the product rule skipped, the quotient's top turned round.
// NOTHING GIVEN AWAY: titles say what to find; the method is in the Hint.
// CALCULATOR OR NOT: every step is exact (No calculator). English and Hebrew.

const N = false;
const fn = (answer) => ({ type: 'calc', kind: 'fn', answer, before: "$f'(x) =$" });
const val = (answer, at) => ({ type: 'calc', kind: 'value', answer, before: `$f'\\left(${at}\\right) =$` });
const D = { title: "Find f′(x)", titleHe: "מצאו את f′(x)" };
const V = (at, atHe = at) => ({ title: `Find f′(${at})`, titleHe: `מצאו את f′(${atHe})`, sub: 'Exactly: leave roots in.', subHe: 'בדיוק: השאירו שורשים.' });
const CHAIN = { hint: "Chain rule: $(\\sin u)' = u'\\cos u$ and $(\\cos u)' = -u'\\sin u$.", hintHe: "כלל השרשרת: $(\\sin u)' = u'\\cos u$ ו-$(\\cos u)' = -u'\\sin u$." };

const items = [
  {
    id: 'd1', level: 'focus',
    prompt: 'Given $f(x) = \\sin 4x$. Find $f\'(x)$, then the slope of the graph at $x = \\dfrac{\\pi}{12}$.',
    promptHe: 'נתונה $f(x) = \\sin 4x$. מצאו את $f\'(x)$, ואז את שיפוע הגרף ב-$x = \\dfrac{\\pi}{12}$.',
    steps: [
      { id: 'd', calc: N, ...D, input: fn('4cos(4x)'), line: "$f'(x) = 4\\cos 4x$", ...CHAIN,
        slips: [{ value: 'cos(4x)', key: 'chain', msg: 'Times the derivative of the inside, $4x$.', msgHe: 'כפול הנגזרת של הביטוי הפנימי, $4x$.' }] },
      { id: 'v', calc: N, ...V('π/12'), input: val('2', '\\tfrac{\\pi}{12}'), line: "$f'\\left(\\tfrac{\\pi}{12}\\right) = 4\\cos\\tfrac{\\pi}{3} = 2$",
        hint: '$4 \\cdot \\tfrac{\\pi}{12} = \\tfrac{\\pi}{3}$.', hintHe: '$4 \\cdot \\tfrac{\\pi}{12} = \\tfrac{\\pi}{3}$.',
        slips: [{ value: '2sqrt(3)', key: 'cos', msg: '$\\cos\\tfrac{\\pi}{3} = \\tfrac12$.', msgHe: '$\\cos\\tfrac{\\pi}{3} = \\tfrac12$.' }] },
    ],
  },
  {
    id: 'd2', level: 'focus',
    prompt: 'Given $f(x) = 3\\cos\\dfrac{x}{2}$. Find $f\'(x)$, then $f\'(\\pi)$.',
    promptHe: 'נתונה $f(x) = 3\\cos\\dfrac{x}{2}$. מצאו את $f\'(x)$, ואז את $f\'(\\pi)$.',
    steps: [
      { id: 'd', calc: N, ...D, input: fn('-3sin(x/2)/2'), line: "$f'(x) = -\\tfrac32\\sin\\tfrac{x}{2}$", ...CHAIN,
        slips: [
          { value: '3sin(x/2)/2', key: 'sign', msg: "$(\\cos u)' = -u'\\sin u$: a minus.", msgHe: "$(\\cos u)' = -u'\\sin u$: עם מינוס." },
          { value: '-3sin(x/2)', key: 'chain', msg: 'Times the derivative of $\\tfrac{x}{2}$, which is $\\tfrac12$.', msgHe: 'כפול הנגזרת של $\\tfrac{x}{2}$, שהיא $\\tfrac12$.' },
        ] },
      { id: 'v', calc: N, ...V('π'), input: val('-3/2', '\\pi'), line: "$f'(\\pi) = -\\tfrac32\\sin\\tfrac{\\pi}{2} = -\\tfrac32$",
        hint: '$\\sin\\tfrac{\\pi}{2} = 1$.', hintHe: '$\\sin\\tfrac{\\pi}{2} = 1$.', slips: [{ value: '0', key: 'sin', msg: 'Halve the angle first: $\\sin\\tfrac{\\pi}{2}$, not $\\sin\\pi$.', msgHe: 'קודם חצו את הזווית: $\\sin\\tfrac{\\pi}{2}$, לא $\\sin\\pi$.' }] },
    ],
  },
  {
    id: 'd3', level: 'focus',
    prompt: 'Given $f(x) = x^2\\sin x$. Find $f\'(x)$, then $f\'\\left(\\dfrac{\\pi}{2}\\right)$.',
    promptHe: 'נתונה $f(x) = x^2\\sin x$. מצאו את $f\'(x)$, ואז את $f\'\\left(\\dfrac{\\pi}{2}\\right)$.',
    steps: [
      { id: 'd', calc: N, ...D, input: fn('2x sin x + x^2 cos x'), line: "$f'(x) = 2x\\sin x + x^2\\cos x$",
        hint: "Product rule: $(uv)' = u'v + uv'$.", hintHe: "נגזרת של מכפלה: $(uv)' = u'v + uv'$.",
        slips: [{ value: '2x cos x', key: 'prod', msg: "Product rule: $(uv)' = u'v + uv'$, not $u'v'$.", msgHe: "נגזרת של מכפלה: $(uv)' = u'v + uv'$, לא $u'v'$." }] },
      { id: 'v', calc: N, ...V('π/2'), input: val('pi', '\\tfrac{\\pi}{2}'), line: "$f'\\left(\\tfrac{\\pi}{2}\\right) = 2 \\cdot \\tfrac{\\pi}{2} \\cdot 1 + \\tfrac{\\pi^2}{4} \\cdot 0 = \\pi$",
        hint: '$\\sin\\tfrac{\\pi}{2} = 1$ and $\\cos\\tfrac{\\pi}{2} = 0$. Type $\\pi$ as pi.', hintHe: '$\\sin\\tfrac{\\pi}{2} = 1$ ו-$\\cos\\tfrac{\\pi}{2} = 0$. את $\\pi$ מקלידים pi.',
        slips: [{ value: 'pi + pi^2/4', key: 'cos', msg: '$\\cos\\tfrac{\\pi}{2} = 0$.', msgHe: '$\\cos\\tfrac{\\pi}{2} = 0$.' }] },
    ],
  },
  {
    id: 'd4', level: 'focus',
    prompt: 'Given $f(x) = \\tan 2x$. Find $f\'(x)$, then $f\'\\left(\\dfrac{\\pi}{8}\\right)$.',
    promptHe: 'נתונה $f(x) = \\tan 2x$. מצאו את $f\'(x)$, ואז את $f\'\\left(\\dfrac{\\pi}{8}\\right)$.',
    steps: [
      { id: 'd', calc: N, ...D, sub: 'Type cos² as cos^2.', subHe: 'את cos² מקלידים cos^2.', input: fn('2/cos^2(2x)'), line: "$f'(x) = \\dfrac{2}{\\cos^2 2x}$",
        hint: "$(\\tan u)' = \\dfrac{u'}{\\cos^2 u}$.", hintHe: "$(\\tan u)' = \\dfrac{u'}{\\cos^2 u}$.",
        slips: [{ value: '1/cos^2(2x)', key: 'chain', msg: 'Times the derivative of $2x$.', msgHe: 'כפול הנגזרת של $2x$.' }] },
      { id: 'v', calc: N, ...V('π/8'), input: val('4', '\\tfrac{\\pi}{8}'), line: "$f'\\left(\\tfrac{\\pi}{8}\\right) = \\dfrac{2}{\\cos^2\\frac{\\pi}{4}} = \\dfrac{2}{1/2} = 4$",
        hint: '$\\cos\\tfrac{\\pi}{4} = \\tfrac{\\sqrt{2}}{2}$, so $\\cos^2\\tfrac{\\pi}{4} = \\tfrac12$.', hintHe: '$\\cos\\tfrac{\\pi}{4} = \\tfrac{\\sqrt{2}}{2}$, ולכן $\\cos^2\\tfrac{\\pi}{4} = \\tfrac12$.',
        slips: [{ value: '1', key: 'half', msg: 'Dividing by $\\tfrac12$ doubles: $\\dfrac{2}{1/2} = 4$.', msgHe: 'חלוקה ב-$\\tfrac12$ מכפילה פי 2: $\\dfrac{2}{1/2} = 4$.' }] },
    ],
  },
  {
    id: 'd5', level: 'focus',
    prompt: 'Given $f(x) = \\sin^2 x$. Find $f\'(x)$, then $f\'\\left(\\dfrac{\\pi}{6}\\right)$.',
    promptHe: 'נתונה $f(x) = \\sin^2 x$. מצאו את $f\'(x)$, ואז את $f\'\\left(\\dfrac{\\pi}{6}\\right)$.',
    steps: [
      { id: 'd', calc: N, ...D, sub: 'Type sin² x as sin^2 x if you need it.', subHe: 'את sin² x מקלידים sin^2 x אם צריך.', input: fn('2sin x cos x'), line: "$f'(x) = 2\\sin x\\cos x = \\sin 2x$",
        hint: "Chain rule: $(\\sin^2 x)' = 2\\sin x \\cdot (\\sin x)'$.", hintHe: "כלל השרשרת: $(\\sin^2 x)' = 2\\sin x \\cdot (\\sin x)'$.",
        slips: [{ value: '2sin x', key: 'chain', msg: 'Times the derivative of $\\sin x$ as well.', msgHe: 'כפול גם הנגזרת של $\\sin x$.' }] },
      { id: 'v', calc: N, ...V('π/6'), input: val('sqrt(3)/2', '\\tfrac{\\pi}{6}'), line: "$f'\\left(\\tfrac{\\pi}{6}\\right) = 2 \\cdot \\tfrac12 \\cdot \\tfrac{\\sqrt{3}}{2} = \\tfrac{\\sqrt{3}}{2}$",
        hint: '$\\sin\\tfrac{\\pi}{6} = \\tfrac12$ and $\\cos\\tfrac{\\pi}{6} = \\tfrac{\\sqrt{3}}{2}$.', hintHe: '$\\sin\\tfrac{\\pi}{6} = \\tfrac12$ ו-$\\cos\\tfrac{\\pi}{6} = \\tfrac{\\sqrt{3}}{2}$.',
        slips: [{ value: 'sqrt(3)', key: 'two', msg: '$2 \\cdot \\tfrac12 \\cdot \\tfrac{\\sqrt{3}}{2}$: the 2 and the half cancel, the other half stays.', msgHe: '$2 \\cdot \\tfrac12 \\cdot \\tfrac{\\sqrt{3}}{2}$: ה-2 והחצי מצטמצמים, החצי השני נשאר.' }] },
    ],
  },
  {
    id: 'd6', level: 'focus',
    prompt: 'Given $f(x) = e^{x}\\cos x$. Find $f\'(x)$, then $f\'(0)$.',
    promptHe: 'נתונה $f(x) = e^{x}\\cos x$. מצאו את $f\'(x)$, ואז את $f\'(0)$.',
    steps: [
      { id: 'd', calc: N, ...D, input: fn('e^x(cos x - sin x)'), line: "$f'(x) = e^{x}\\cos x - e^{x}\\sin x = e^{x}(\\cos x - \\sin x)$",
        hint: "Product rule, with $(\\cos x)' = -\\sin x$.", hintHe: "נגזרת של מכפלה, עם $(\\cos x)' = -\\sin x$.",
        slips: [
          { value: 'e^x(cos x + sin x)', key: 'sign', msg: "$(\\cos x)' = -\\sin x$: a minus.", msgHe: "$(\\cos x)' = -\\sin x$: עם מינוס." },
          { value: '-e^x sin x', key: 'prod', msg: "Product rule: $(uv)' = u'v + uv'$, not $u'v'$.", msgHe: "נגזרת של מכפלה: $(uv)' = u'v + uv'$, לא $u'v'$." },
        ] },
      { id: 'v', calc: N, ...V('0'), input: val('1', '0'), line: "$f'(0) = e^{0}(1 - 0) = 1$",
        hint: '$e^{0} = 1$, $\\cos 0 = 1$, $\\sin 0 = 0$.', hintHe: '$e^{0} = 1$, $\\cos 0 = 1$, $\\sin 0 = 0$.', slips: [{ value: '0', key: 'cos', msg: '$\\cos 0 = 1$.', msgHe: '$\\cos 0 = 1$.' }] },
    ],
  },
  {
    id: 'd7', level: 'focus',
    prompt: 'Given $f(x) = \\dfrac{\\sin x}{1 + \\cos x}$ for $0 \\le x < \\pi$. Find $f\'(x)$ in its simplest form, then $f\'\\left(\\dfrac{\\pi}{2}\\right)$.',
    promptHe: 'נתונה $f(x) = \\dfrac{\\sin x}{1 + \\cos x}$ עבור $0 \\le x < \\pi$. מצאו את $f\'(x)$ בצורה הפשוטה ביותר, ואז את $f\'\\left(\\dfrac{\\pi}{2}\\right)$.',
    steps: [
      { id: 'd', calc: N, ...D, input: fn('1/(1 + cos x)'), line: "$f'(x) = \\dfrac{\\cos x(1 + \\cos x) + \\sin^2 x}{(1 + \\cos x)^2} = \\dfrac{1 + \\cos x}{(1 + \\cos x)^2} = \\dfrac{1}{1 + \\cos x}$",
        hint: "Quotient rule, then $\\sin^2 x + \\cos^2 x = 1$ on the top.", hintHe: "נגזרת של מנה, ואז $\\sin^2 x + \\cos^2 x = 1$ במונה.",
        slips: [{ value: '-1/(1 + cos x)', key: 'quotient', msg: "The top is $u'v - uv'$: the derivative of the top first.", msgHe: "המונה הוא $u'v - uv'$: קודם הנגזרת של המונה." }] },
      { id: 'v', calc: N, ...V('π/2'), input: val('1', '\\tfrac{\\pi}{2}'), line: "$f'\\left(\\tfrac{\\pi}{2}\\right) = \\dfrac{1}{1 + 0} = 1$",
        hint: '$\\cos\\tfrac{\\pi}{2} = 0$.', hintHe: '$\\cos\\tfrac{\\pi}{2} = 0$.', slips: [{ value: '1/2', key: 'cos', msg: '$\\cos\\tfrac{\\pi}{2} = 0$, not 1.', msgHe: '$\\cos\\tfrac{\\pi}{2} = 0$, לא 1.' }] },
    ],
  },
  {
    id: 'd8', level: 'focus',
    prompt: 'Given $f(x) = \\ln(\\sin x)$ for $0 < x < \\pi$. Find $f\'(x)$, then $f\'\\left(\\dfrac{\\pi}{6}\\right)$.',
    promptHe: 'נתונה $f(x) = \\ln(\\sin x)$ עבור $0 < x < \\pi$. מצאו את $f\'(x)$, ואז את $f\'\\left(\\dfrac{\\pi}{6}\\right)$.',
    steps: [
      { id: 'd', calc: N, ...D, input: fn('cos x/sin x'), line: "$f'(x) = \\dfrac{\\cos x}{\\sin x}$",
        hint: "$(\\ln u)' = \\dfrac{u'}{u}$.", hintHe: "$(\\ln u)' = \\dfrac{u'}{u}$.",
        slips: [{ value: '1/sin x', key: 'chain', msg: "$(\\ln u)' = \\dfrac{u'}{u}$: the top is the derivative of $\\sin x$.", msgHe: "$(\\ln u)' = \\dfrac{u'}{u}$: המונה הוא הנגזרת של $\\sin x$." }] },
      { id: 'v', calc: N, ...V('π/6'), input: val('sqrt(3)', '\\tfrac{\\pi}{6}'), line: "$f'\\left(\\tfrac{\\pi}{6}\\right) = \\dfrac{\\sqrt{3}/2}{1/2} = \\sqrt{3}$",
        hint: 'Divide $\\cos\\tfrac{\\pi}{6}$ by $\\sin\\tfrac{\\pi}{6}$.', hintHe: 'חלקו את $\\cos\\tfrac{\\pi}{6}$ ב-$\\sin\\tfrac{\\pi}{6}$.',
        slips: [{ value: 'sqrt(3)/3', key: 'flip', msg: 'That is $\\dfrac{\\sin}{\\cos}$. The top is $\\cos x$.', msgHe: 'זה $\\dfrac{\\sin}{\\cos}$. המונה הוא $\\cos x$.' }] },
    ],
  },
];

const keyed = (item) => ({
  ...item,
  steps: item.steps.map((s, i) => ({ ...s, slips: (s.slips || []).map((sl) => ({ ...sl, key: `s${i + 1}.${sl.key}` })) })),
});

export default {
  title: 'Differentiate',
  titleHe: 'גזירה',
  items: items.map(keyed),
};
