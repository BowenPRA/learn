// Year 12 Maths · Unit 3 · Tangents, played by the step engine (unit/src/stepPractice).
// Six problems: the tangent at a point (twice, step by step), a tangent with a given slope,
// a tangent from the origin, the triangle a tangent makes with the axes, and where a tangent
// meets the x-axis. Two focus, two practice, two challenge.
//
// Every expression and exact value is TYPED (input type 'calc'): any correct form is right,
// checked by utils/calcExpr.js. Each slip is a real wrong answer (the chain rule's factor
// left off, f(a) not added back, the half from e^(x/2) lost), recognised in any form.
// NOTHING GIVEN AWAY (Bowen, 30 November 2026): titles and subs say what to do; the method
// is in the Hint. No calculator anywhere in this set.
// English and Hebrew; the Hebrew keeps every expression inside $…$. Check: checkStepPractice.

const N = false;
const fn = (answer, before, extra = {}) => ({ type: 'calc', kind: 'fn', answer, before, ...extra });
const val = (answer, before) => ({ type: 'calc', kind: 'value', answer, before });
const Y = '$y =$';

const items = [
  {
    id: 't1', level: 'focus',
    prompt: 'Find the tangent to $y = e^{3x - 3}$ at $x = 1$.', promptHe: 'מצאו את המשיק ל-$y = e^{3x - 3}$ ב-$x = 1$.',
    steps: [
      {
        calc: N,
        title: 'The point on the curve', titleHe: 'הנקודה על העקומה',
        input: val('1', '$f(1) =$'),
        line: '$f(1) = e^0 = 1$',
        hint: 'Put $x = 1$ into the power first.', hintHe: 'קודם הציבו $x = 1$ בחזקה.',
        slips: [{ value: 'e^3', key: 'power', msg: 'At $x = 1$ the power is $3 - 3 = 0$.', msgHe: 'ב-$x = 1$ החזקה היא $3 - 3 = 0$.' }],
      },
      {
        id: 'slope', calc: N,
        title: 'The slope there', titleHe: 'השיפוע שם',
        input: val('3', "$f'(1) =$"),
        line: "$f'(x) = 3e^{3x - 3}$, so $f'(1) = 3$", lineHe: "$f'(x) = 3e^{3x - 3}$, ולכן $f'(1) = 3$",
        hint: "$(e^{g})' = g'e^{g}$.", hintHe: "$(e^{g})' = g'e^{g}$.",
        slips: [{ value: '1', key: 'chain', msg: 'The power $3x - 3$ brings a 3.', msgHe: 'החזקה $3x - 3$ מביאה 3.' }],
      },
      {
        calc: N,
        title: 'The tangent', titleHe: 'המשיק',
        input: fn('3x - 2', Y),
        line: '$y - 1 = 3(x - 1)$, so $y = 3x - 2$', lineHe: '$y - 1 = 3(x - 1)$, ולכן $y = 3x - 2$',
        hint: "$y - f(a) = f'(a)(x - a)$.", hintHe: "$y - f(a) = f'(a)(x - a)$.",
        slips: [
          { value: '3x - 3', key: 'back', msg: '$y - 1 = 3x - 3$: add the 1 back.', msgHe: '$y - 1 = 3x - 3$: הוסיפו בחזרה את ה-1.' },
          { value: 'x', key: 'chain', msg: 'The slope is $f\'(1) = 3$.', msgHe: 'השיפוע הוא $f\'(1) = 3$.', step: 'slope' },
        ],
      },
    ],
  },
  {
    id: 't2', level: 'focus',
    prompt: 'Find the tangent to $y = (x + 1)e^{-x}$ at $x = 1$.', promptHe: 'מצאו את המשיק ל-$y = (x + 1)e^{-x}$ ב-$x = 1$.',
    steps: [
      {
        calc: N,
        title: 'The point on the curve', titleHe: 'הנקודה על העקומה',
        sub: 'Exact: leave $e$ in.', subHe: 'מדויק: השאירו את $e$.',
        input: val('2/e', '$f(1) =$'),
        line: '$f(1) = 2e^{-1} = \\dfrac{2}{e}$',
        hint: '$e^{-1} = \\dfrac{1}{e}$.', hintHe: '$e^{-1} = \\dfrac{1}{e}$.',
        slips: [{ value: '2e', key: 'minus', msg: '$e^{-1} = \\dfrac{1}{e}$, not $e$.', msgHe: '$e^{-1} = \\dfrac{1}{e}$, לא $e$.' }],
      },
      {
        id: 'df', calc: N,
        title: "Find f′(x)", titleHe: "מצאו את f′(x)",
        input: fn('-x e^(-x)', "$f'(x) =$"),
        line: "$f'(x) = e^{-x} - (x + 1)e^{-x} = -xe^{-x}$",
        hint: "$(uv)' = u'v + uv'$, and $(e^{-x})' = -e^{-x}$.", hintHe: "$(uv)' = u'v + uv'$, ו-$(e^{-x})' = -e^{-x}$.",
        slips: [
          { value: '-e^(-x)', key: 'product', msg: "Not $u'v'$: the product rule is $u'v + uv'$.", msgHe: "לא $u'v'$: נגזרת של מכפלה היא $u'v + uv'$." },
          { value: 'e^(-x)(x + 2)', key: 'chain', msg: "$(e^{-x})' = -e^{-x}$: the minus from the power.", msgHe: "$(e^{-x})' = -e^{-x}$: המינוס מהחזקה." },
        ],
      },
      {
        id: 'slope', calc: N,
        title: 'The slope at x\u00a0=\u00a01', titleHe: 'השיפוע ב-x\u00a0=\u00a01',
        input: val('-1/e', "$f'(1) =$"),
        line: "$f'(1) = -\\dfrac{1}{e}$",
        hint: "Put $x = 1$ into $f'(x)$.", hintHe: "הציבו $x = 1$ ב-$f'(x)$.",
        slips: [{ value: '1/e', key: 'sign', msg: "Keep the minus of $f'(x)$.", msgHe: "שמרו על המינוס של $f'(x)$." }],
      },
      {
        calc: N,
        title: 'The tangent', titleHe: 'המשיק',
        input: fn('-x/e + 3/e', Y),
        line: '$y - \\dfrac{2}{e} = -\\dfrac{1}{e}(x - 1)$, so $y = -\\dfrac{x}{e} + \\dfrac{3}{e}$', lineHe: '$y - \\dfrac{2}{e} = -\\dfrac{1}{e}(x - 1)$, ולכן $y = -\\dfrac{x}{e} + \\dfrac{3}{e}$',
        hint: "$y - f(a) = f'(a)(x - a)$.", hintHe: "$y - f(a) = f'(a)(x - a)$.",
        slips: [{ value: '-x/e + 1/e', key: 'back', msg: 'Add $f(1) = \\dfrac{2}{e}$ back.', msgHe: 'הוסיפו בחזרה את $f(1) = \\dfrac{2}{e}$.' }],
      },
    ],
  },
  {
    id: 't3', level: 'practice',
    prompt: 'A tangent to $y = e^{2x} - 2x$ is parallel to $y = 2x$. Find it.', promptHe: 'משיק ל-$y = e^{2x} - 2x$ מקביל ל-$y = 2x$. מצאו אותו.',
    steps: [
      {
        calc: N,
        title: "Find f′(x)", titleHe: "מצאו את f′(x)",
        input: fn('2e^(2x) - 2', "$f'(x) =$"),
        line: "$f'(x) = 2e^{2x} - 2$",
        hint: 'Term by term.', hintHe: 'איבר אחרי איבר.',
        slips: [{ value: 'e^(2x) - 2', key: 'chain', msg: 'The power $2x$ brings a 2.', msgHe: 'החזקה $2x$ מביאה 2.' }],
      },
      {
        key: true, calc: N,
        title: 'Where is the slope 2?', titleHe: 'איפה השיפוע 2?',
        sub: 'Exact: leave ln in.', subHe: 'מדויק: השאירו את ln.',
        input: val('(ln 2)/2', '$x =$'),
        line: '$2e^{2x} - 2 = 2$, $e^{2x} = 2$, $x = \\tfrac12\\ln 2$',
        hint: 'Parallel lines have the same slope: solve $f\'(x) = 2$.', hintHe: 'לישרים מקבילים יש אותו שיפוע: פתרו $f\'(x) = 2$.',
        slips: [
          { value: '0', key: 'zero', msg: 'The slope is 2, not 0: solve $f\'(x) = 2$.', msgHe: 'השיפוע הוא 2, לא 0: פתרו $f\'(x) = 2$.' },
          { value: 'ln 2', key: 'half', msg: '$2x = \\ln 2$: divide by 2.', msgHe: '$2x = \\ln 2$: חלקו ב-2.' },
        ],
      },
      {
        calc: N,
        title: 'The tangent', titleHe: 'המשיק',
        input: fn('2x + 2 - 2ln 2', Y),
        line: '$f\\left(\\tfrac12\\ln 2\\right) = 2 - \\ln 2$, so $y = 2x + 2 - 2\\ln 2$', lineHe: '$f\\left(\\tfrac12\\ln 2\\right) = 2 - \\ln 2$, ולכן $y = 2x + 2 - 2\\ln 2$',
        hint: '$e^{2 \\cdot \\frac12\\ln 2} = e^{\\ln 2} = 2$.', hintHe: '$e^{2 \\cdot \\frac12\\ln 2} = e^{\\ln 2} = 2$.',
        slips: [{ value: '2x + 2 - ln 2', key: 'back', msg: 'Expand $2\\left(x - \\tfrac12\\ln 2\\right)$: it gives $-\\ln 2$ too.', msgHe: 'פתחו את $2\\left(x - \\tfrac12\\ln 2\\right)$: זה נותן גם $-\\ln 2$.' }],
      },
    ],
  },
  {
    id: 't4', level: 'challenge',
    prompt: 'A tangent to $y = e^{x/2}$ passes through the origin. Find it.', promptHe: 'משיק ל-$y = e^{x/2}$ עובר דרך ראשית הצירים. מצאו אותו.',
    steps: [
      {
        id: 'slope', calc: N,
        title: 'The slope at x\u00a0=\u00a0a', titleHe: 'השיפוע ב-x\u00a0=\u00a0a',
        sub: 'Type it with the letter a.', subHe: 'הקלידו אותו עם האות a.',
        input: fn('e^(a/2)/2', "$f'(a) =$", { v: 'a' }),
        line: "$f'(a) = \\tfrac12e^{a/2}$",
        hint: 'The power $\\tfrac{x}{2}$ brings $\\tfrac12$.', hintHe: 'החזקה $\\tfrac{x}{2}$ מביאה $\\tfrac12$.',
        slips: [{ value: 'e^(a/2)', key: 'chain', msg: 'The power $\\tfrac{a}{2}$ brings $\\tfrac12$.', msgHe: 'החזקה $\\tfrac{a}{2}$ מביאה $\\tfrac12$.' }],
      },
      {
        id: 'a', calc: N,
        title: 'Use the origin', titleHe: 'השתמשו בראשית',
        sub: 'The tangent at $x = a$ passes through $(0, 0)$.', subHe: 'המשיק ב-$x = a$ עובר דרך $(0, 0)$.',
        input: val('2', '$a =$'),
        line: '$0 - e^{a/2} = \\tfrac12e^{a/2}(0 - a)$, so $a = 2$', lineHe: '$0 - e^{a/2} = \\tfrac12e^{a/2}(0 - a)$, ולכן $a = 2$',
        hint: 'Put $(0, 0)$ into $y - f(a) = f\'(a)(x - a)$, then divide by $e^{a/2}$.', hintHe: 'הציבו $(0, 0)$ ב-$y - f(a) = f\'(a)(x - a)$, ואז חלקו ב-$e^{a/2}$.',
        slips: [{ value: '1', key: 'chain', msg: 'With the slope $e^{a/2}$ you get $a = 1$: the slope has a half in it.', msgHe: 'עם השיפוע $e^{a/2}$ יוצא $a = 1$: בשיפוע יש חצי.', step: 'slope' }],
      },
      {
        calc: N,
        title: 'The tangent', titleHe: 'המשיק',
        input: fn('e x/2', Y),
        line: 'It touches at $(2, e)$: $y = \\dfrac{e}{2}x$', lineHe: 'הוא נוגע ב-$(2, e)$: $y = \\dfrac{e}{2}x$',
        hint: 'A line through the origin is $y = mx$, with $m = f\'(2)$.', hintHe: 'ישר דרך הראשית הוא $y = mx$, עם $m = f\'(2)$.',
        slips: [
          { value: 'e x', key: 'half', msg: "The slope is $f'(2) = \\tfrac12e$.", msgHe: "השיפוע הוא $f'(2) = \\tfrac12e$.", step: 'slope' },
          { value: 'x/2', key: 'zero', msg: 'That is the slope at $x = 0$. Find where it touches first.', msgHe: 'זה השיפוע ב-$x = 0$. קודם מצאו איפה הוא נוגע.', step: 'a' },
        ],
      },
    ],
  },
  {
    id: 't5', level: 'practice',
    prompt: 'The tangent to $y = e^{-x}$ at $x = 1$ makes a triangle with the axes. Find its area.', promptHe: 'המשיק ל-$y = e^{-x}$ ב-$x = 1$ יוצר משולש עם הצירים. מצאו את השטח שלו.',
    steps: [
      {
        calc: N,
        title: 'The slope at x\u00a0=\u00a01', titleHe: 'השיפוע ב-x\u00a0=\u00a01',
        input: val('-1/e', "$f'(1) =$"),
        line: "$f(1) = \\dfrac{1}{e}$, $f'(1) = -\\dfrac{1}{e}$",
        hint: "$(e^{-x})' = -e^{-x}$.", hintHe: "$(e^{-x})' = -e^{-x}$.",
        slips: [{ value: '1/e', key: 'chain', msg: "$(e^{-x})' = -e^{-x}$.", msgHe: "$(e^{-x})' = -e^{-x}$." }],
      },
      {
        key: true, calc: N,
        title: 'The tangent', titleHe: 'המשיק',
        input: fn('-x/e + 2/e', Y),
        line: '$y = -\\dfrac{x}{e} + \\dfrac{2}{e}$',
        hint: "$y - f(1) = f'(1)(x - 1)$.", hintHe: "$y - f(1) = f'(1)(x - 1)$.",
        slips: [{ value: '-x/e + 1/e', key: 'back', msg: 'Add $f(1) = \\dfrac{1}{e}$ back.', msgHe: 'הוסיפו בחזרה את $f(1) = \\dfrac{1}{e}$.' }],
      },
      {
        key: true, calc: N,
        title: 'Where it meets the x-axis', titleHe: 'איפה הוא חותך את ציר x',
        input: val('2', '$x =$'),
        line: '$y = 0$ at $x = 2$; it meets the $y$-axis at $\\dfrac{2}{e}$', lineHe: '$y = 0$ ב-$x = 2$; הוא חותך את ציר ה-$y$ ב-$\\dfrac{2}{e}$',
        hint: 'Put $y = 0$.', hintHe: 'הציבו $y = 0$.',
        slips: [{ value: '2/e', key: 'axis', msg: 'That is where it meets the $y$-axis. Put $y = 0$.', msgHe: 'שם הוא חותך את ציר ה-$y$. הציבו $y = 0$.' }],
      },
      {
        calc: N,
        title: 'The area', titleHe: 'השטח',
        sub: 'Exact: leave $e$ in.', subHe: 'מדויק: השאירו את $e$.',
        input: val('2/e', '$S =$'),
        line: '$S = \\tfrac12 \\cdot 2 \\cdot \\dfrac{2}{e} = \\dfrac{2}{e}$',
        hint: 'Half of base times height.', hintHe: 'חצי בסיס כפול גובה.',
        slips: [{ value: '4/e', key: 'half', msg: 'A triangle is half of base times height.', msgHe: 'שטח משולש הוא חצי בסיס כפול גובה.' }],
      },
    ],
  },
  {
    id: 't6', level: 'challenge',
    prompt: 'The tangent to $y = (x + 2)e^{-x}$ where it meets the $y$-axis meets the $x$-axis at A. Find A.', promptHe: 'המשיק ל-$y = (x + 2)e^{-x}$ בנקודה שבה היא חותכת את ציר ה-$y$ חותך את ציר ה-$x$ ב-A. מצאו את A.',
    steps: [
      {
        id: 'df', calc: N,
        title: "Find f′(x)", titleHe: "מצאו את f′(x)",
        input: fn('-e^(-x)(x + 1)', "$f'(x) =$"),
        line: "$f'(x) = e^{-x} - (x + 2)e^{-x} = -e^{-x}(x + 1)$",
        hint: "$(uv)' = u'v + uv'$, and $(e^{-x})' = -e^{-x}$.", hintHe: "$(uv)' = u'v + uv'$, ו-$(e^{-x})' = -e^{-x}$.",
        slips: [{ value: 'e^(-x)(x + 3)', key: 'chain', msg: "$(e^{-x})' = -e^{-x}$.", msgHe: "$(e^{-x})' = -e^{-x}$." }],
      },
      {
        id: 'tan', calc: N,
        title: 'The tangent at x\u00a0=\u00a00', titleHe: 'המשיק ב-x\u00a0=\u00a00',
        input: fn('-x + 2', Y),
        line: "$f(0) = 2$, $f'(0) = -1$: $y = -x + 2$",
        hint: "Find $f(0)$ and $f'(0)$.", hintHe: "מצאו את $f(0)$ ואת $f'(0)$.",
        slips: [{ value: 'x + 2', key: 'sign', msg: "$f'(0) = -1$: check the sign.", msgHe: "$f'(0) = -1$: בדקו את הסימן." }],
      },
      {
        calc: N,
        title: 'Find A', titleHe: 'מצאו את A',
        input: val('2', '$x_A =$'),
        line: 'A$(2, 0)$',
        hint: 'Put $y = 0$ into the tangent.', hintHe: 'הציבו $y = 0$ במשיק.',
        slips: [
          { value: '-2', key: 'sign', msg: "Check the sign of $f'(0)$: $(e^{-x})' = -e^{-x}$.", msgHe: "בדקו את הסימן של $f'(0)$: $(e^{-x})' = -e^{-x}$.", step: 'df' },
          { value: '0', key: 'yaxis', msg: 'That is the point on the $y$-axis. A is where the tangent meets the $x$-axis.', msgHe: 'זו הנקודה על ציר ה-$y$. A היא איפה שהמשיק חותך את ציר ה-$x$.', step: 'tan' },
        ],
      },
    ],
  },
];

// Slip keys are made unique per step (s1.chain, s2.chain) for the class report.
const keyed = (item) => ({
  ...item,
  steps: item.steps.map((s, i) => ({ ...s, slips: (s.slips || []).map((sl) => ({ ...sl, key: `s${i + 1}.${sl.key}` })) })),
});

export default {
  title: 'Tangents',
  titleHe: 'משיקים',
  items: items.map(keyed),
};
