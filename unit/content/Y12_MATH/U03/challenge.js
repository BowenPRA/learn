// Year 12 Maths · Unit 3 · Bagrut challenge, played by the step engine (unit/src/stepPractice).
// Six questions in the shape of a 5-unit Bagrut question on exponential functions: one
// function, then its parts in order (derivative, extreme point, asymptote, f(x) = k, a
// tangent, an area to make largest, a rate). Each part is a step, as the paper's parts are.
// New functions and numbers, inspired by the kind of question the Bagrut asks; none is
// copied from a paper.
//   b1 (x + 1)e^(−x): f′, the extreme point, the asymptote, f(x) = k twice (focus)
//   b2 (x + a)e^(−x) with an extreme point at x = 3: a, the point, a tangent (focus)
//   b3 e^(2x) − 4eˣ + 3: the axes, the minimum, the asymptote, f(x) = k (focus)
//   b4 eˣ/(x − 1): domain, f′, the minimum, the left end, no solution (focus)
//   b5 a tangent to e^(−x) and the triangle it cuts off: the largest area (challenge)
//   b6 bacteria N = 500e^(0.2t): the rate, and when it is 300 (practice, calculator at the end)
//
// NOTHING GIVEN AWAY (Bowen, 30 November 2026): a part's title and sub say what to find,
// never the result. Choices are used only where the Bagrut asks to decide (the type of a
// point, where the curve goes, a range of k); every number and expression is TYPED and
// checked by utils/calcExpr.js in any correct form.
// CALCULATOR OR NOT: every part is exact (No calculator) except b6's last, to 3 s.f.
// English and Hebrew; the Hebrew keeps every expression inside $…$. Check: checkStepPractice.

const opt = (id, text, textHe) => ({ id, text, textHe: textHe ?? text });
const C = true;
const N = false;
const fn = (answer, before, extra = {}) => ({ type: 'calc', kind: 'fn', answer, before, ...extra });
const val = (answer, before) => ({ type: 'calc', kind: 'value', answer, before });
const list = (answer, before = '$x =$') => ({ type: 'calc', kind: 'list', answer, before });
const choice = (options, answer) => ({ type: 'choice', options, answer, shuffle: true });
const D = "$f'(x) =$";

const items = [
  {
    id: 'b1', level: 'focus',
    prompt: 'Given $f(x) = (x + 1)e^{-x}$. Find its extreme point and its asymptote, then the values of $k$ for which $f(x) = k$ has exactly two solutions.',
    promptHe: 'נתונה $f(x) = (x + 1)e^{-x}$. מצאו את נקודת הקיצון שלה ואת האסימפטוטה שלה, ואז את ערכי $k$ שעבורם למשוואה $f(x) = k$ יש בדיוק שני פתרונות.',
    steps: [
      {
        calc: N,
        title: "Find f′(x)", titleHe: "מצאו את f′(x)",
        input: fn('-x e^(-x)', D),
        line: "$f'(x) = e^{-x} - (x + 1)e^{-x} = -xe^{-x}$",
        hint: "$(uv)' = u'v + uv'$, and $(e^{-x})' = -e^{-x}$.", hintHe: "$(uv)' = u'v + uv'$, ו-$(e^{-x})' = -e^{-x}$.",
        slips: [
          { value: 'e^(-x)(x + 2)', key: 'chain', msg: "$(e^{-x})' = -e^{-x}$: the minus from the power.", msgHe: "$(e^{-x})' = -e^{-x}$: המינוס מהחזקה." },
          { value: '-e^(-x)', key: 'product', msg: "Not $u'v'$: the product rule is $u'v + uv'$.", msgHe: "לא $u'v'$: נגזרת של מכפלה היא $u'v + uv'$." },
        ],
      },
      {
        calc: N,
        title: "Solve f′(x)\u00a0=\u00a00", titleHe: "פתרו f′(x)\u00a0=\u00a00",
        input: list('0'),
        line: '$x = 0$',
        hint: '$e^{-x}$ is never 0.', hintHe: '$e^{-x}$ אף פעם לא 0.',
        slips: [{ value: '-1', key: 'f', msg: 'That is where $f(x) = 0$. Solve $f\'(x) = 0$.', msgHe: 'שם $f(x) = 0$. פתרו $f\'(x) = 0$.' }],
      },
      {
        id: 'pt', calc: N,
        title: 'The extreme point', titleHe: 'נקודת הקיצון',
        sub: "Use the signs of $f'(x)$ either side.", subHe: "השתמשו בסימנים של $f'(x)$ משני הצדדים.",
        input: choice([opt('max', 'max $(0, 1)$', 'מקסימום $(0, 1)$'), opt('min', 'min $(0, 1)$', 'מינימום $(0, 1)$'), opt('max0', 'max $(0, 0)$', 'מקסימום $(0, 0)$')], 'max'),
        line: "$f'$: $+$ then $-$. max $(0, 1)$", lineHe: "$f'$: $+$ ואז $-$. מקסימום $(0, 1)$",
        hint: "Try $x = -1$ and $x = 1$ in $f'(x)$.", hintHe: "נסו $x = -1$ ו-$x = 1$ ב-$f'(x)$.",
        slips: [
          { value: 'min', key: 'type', msg: "$f'(-1) > 0$ and $f'(1) < 0$: up, then down.", msgHe: "$f'(-1) > 0$ ו-$f'(1) < 0$: עולה, ואז יורדת." },
          { value: 'max0', key: 'y', msg: "The $y$ is $f(0)$, not $f'(0)$.", msgHe: "ה-$y$ הוא $f(0)$, לא $f'(0)$." },
        ],
      },
      {
        id: 'asym', calc: N,
        title: 'As x → ∞, where does f(x) go?', titleHe: 'לאן f(x) שואפת כש-x → ∞?',
        input: choice([opt('zero', '$f(x) \\to 0$'), opt('inf', '$f(x) \\to \\infty$'), opt('ninf', '$f(x) \\to -\\infty$')], 'zero'),
        line: '$f(x) \\to 0$: the asymptote $y = 0$', lineHe: '$f(x) \\to 0$: האסימפטוטה $y = 0$',
        hint: '$e^{-x}$ beats any power of $x$.', hintHe: '$e^{-x}$ גוברת על כל חזקה של $x$.',
        slips: [{ value: 'inf', key: 'grow', msg: '$x + 1$ grows, but $e^{-x} \\to 0$ faster.', msgHe: '$x + 1$ גדל, אבל $e^{-x} \\to 0$ מהר יותר.' }],
      },
      {
        calc: N,
        title: 'Exactly two solutions of f(x)\u00a0=\u00a0k', titleHe: 'בדיוק שני פתרונות ל-f(x)\u00a0=\u00a0k',
        sub: 'Sketch the curve. Move a level line $y = k$.', subHe: 'שרטטו את העקומה. הזיזו קו אופקי $y = k$.',
        input: choice([opt('right', '$0 < k < 1$'), opt('below', '$k < 1$'), opt('wide', '$-1 < k < 1$'), opt('e', '$0 < k < e$')], 'right'),
        line: '$0 < k < 1$',
        hint: 'Between the asymptote and the maximum.', hintHe: 'בין האסימפטוטה למקסימום.',
        slips: [
          { value: 'below', key: 'below', msg: 'For $k \\le 0$ a level line meets the curve once, on the left only.', msgHe: 'עבור $k \\le 0$ קו אופקי פוגש את העקומה פעם אחת, רק משמאל.', step: 'asym' },
          { value: 'e', key: 'top', msg: 'The top of the curve is the maximum, $y = 1$.', msgHe: 'הנקודה הגבוהה של העקומה היא המקסימום, $y = 1$.', step: 'pt' },
        ],
      },
    ],
  },
  {
    id: 'b2', level: 'focus',
    prompt: 'Given $f(x) = (x + a)e^{-x}$, where $a$ is a number. $f$ has an extreme point at $x = 3$. Find $a$ and the extreme point. Then find where the tangent at the point on the $y$-axis meets the $x$-axis.',
    promptHe: 'נתונה $f(x) = (x + a)e^{-x}$, כאשר $a$ מספר. ל-$f$ יש נקודת קיצון ב-$x = 3$. מצאו את $a$ ואת נקודת הקיצון. אחר כך מצאו איפה המשיק בנקודה שעל ציר ה-$y$ חותך את ציר ה-$x$.',
    steps: [
      {
        calc: N,
        title: "Find f′(x)", titleHe: "מצאו את f′(x)",
        input: choice([opt('right', '$e^{-x}(1 - x - a)$'), opt('chain', '$e^{-x}(1 + x + a)$'), opt('product', '$-e^{-x}$')], 'right'),
        line: "$f'(x) = e^{-x} - (x + a)e^{-x} = e^{-x}(1 - x - a)$",
        hint: "$(uv)' = u'v + uv'$, and $(e^{-x})' = -e^{-x}$.", hintHe: "$(uv)' = u'v + uv'$, ו-$(e^{-x})' = -e^{-x}$.",
        slips: [
          { value: 'chain', key: 'chain', msg: "$(e^{-x})' = -e^{-x}$.", msgHe: "$(e^{-x})' = -e^{-x}$." },
          { value: 'product', key: 'product', msg: "Not $u'v'$: the product rule is $u'v + uv'$.", msgHe: "לא $u'v'$: נגזרת של מכפלה היא $u'v + uv'$." },
        ],
      },
      {
        id: 'a', calc: N,
        title: 'Find a', titleHe: 'מצאו את a',
        input: val('-2', '$a =$'),
        line: "$f'(3) = 0$: $1 - 3 - a = 0$, so $a = -2$", lineHe: "$f'(3) = 0$: $1 - 3 - a = 0$, ולכן $a = -2$",
        hint: "At an extreme point $f'(3) = 0$.", hintHe: "בנקודת קיצון $f'(3) = 0$.",
        slips: [{ value: '2', key: 'sign', msg: '$1 - 3 - a = 0$ gives $a = -2$.', msgHe: '$1 - 3 - a = 0$ נותן $a = -2$.' }],
      },
      {
        calc: N,
        title: 'The extreme point', titleHe: 'נקודת הקיצון',
        input: choice([opt('max', 'max $\\left(3, \\dfrac{1}{e^3}\\right)$', 'מקסימום $\\left(3, \\dfrac{1}{e^3}\\right)$'), opt('min', 'min $\\left(3, \\dfrac{1}{e^3}\\right)$', 'מינימום $\\left(3, \\dfrac{1}{e^3}\\right)$'), opt('e3', 'max $(3, e^3)$', 'מקסימום $(3, e^3)$')], 'max'),
        line: "$f'(x) = e^{-x}(3 - x)$: $+$ then $-$. max $\\left(3, e^{-3}\\right)$", lineHe: "$f'(x) = e^{-x}(3 - x)$: $+$ ואז $-$. מקסימום $\\left(3, e^{-3}\\right)$",
        hint: "With $a = -2$, $f'(x) = e^{-x}(3 - x)$. Try $x = 2$ and $x = 4$.", hintHe: "עם $a = -2$, $f'(x) = e^{-x}(3 - x)$. נסו $x = 2$ ו-$x = 4$.",
        slips: [
          { value: 'min', key: 'type', msg: "$f'(2) > 0$ and $f'(4) < 0$: up, then down.", msgHe: "$f'(2) > 0$ ו-$f'(4) < 0$: עולה, ואז יורדת." },
          { value: 'e3', key: 'minus', msg: '$f(3) = 1 \\cdot e^{-3}$.', msgHe: '$f(3) = 1 \\cdot e^{-3}$.' },
        ],
      },
      {
        calc: N,
        title: 'The tangent at x\u00a0=\u00a00', titleHe: 'המשיק ב-x\u00a0=\u00a00',
        input: fn('3x - 2', '$y =$'),
        line: "$f(0) = -2$, $f'(0) = 3$: $y = 3x - 2$",
        hint: "Find $f(0)$ and $f'(0)$, with $a = -2$.", hintHe: "מצאו את $f(0)$ ואת $f'(0)$, עם $a = -2$.",
        slips: [{ value: '-x + 2', key: 'a', msg: 'Use $a = -2$: $f(x) = (x - 2)e^{-x}$.', msgHe: 'השתמשו ב-$a = -2$: $f(x) = (x - 2)e^{-x}$.' }],
      },
      {
        calc: N,
        title: 'Where it meets the x-axis', titleHe: 'איפה הוא חותך את ציר x',
        input: val('2/3', '$x =$'),
        line: '$3x - 2 = 0$: $x = \\tfrac23$',
        hint: 'Put $y = 0$ into the tangent.', hintHe: 'הציבו $y = 0$ במשיק.',
        slips: [{ value: '2', key: 'a', msg: 'That comes from $a = 2$. Check $a$.', msgHe: 'זה יוצא מ-$a = 2$. בדקו את $a$.', step: 'a' }],
      },
    ],
  },
  {
    id: 'b3', level: 'focus',
    prompt: 'Given $f(x) = e^{2x} - 4e^x + 3$. Find where the graph meets the $x$-axis, the extreme point and the asymptote. For which $k$ does $f(x) = k$ have exactly two solutions?',
    promptHe: 'נתונה $f(x) = e^{2x} - 4e^x + 3$. מצאו איפה הגרף חותך את ציר ה-$x$, את נקודת הקיצון ואת האסימפטוטה. לאילו ערכי $k$ למשוואה $f(x) = k$ יש בדיוק שני פתרונות?',
    steps: [
      {
        calc: N,
        title: 'Where it meets the x-axis', titleHe: 'איפה הגרף חותך את ציר x',
        sub: 'Separate values with commas.', subHe: 'הפרידו ערכים בפסיקים.',
        input: list('0, ln 3'),
        line: '$(e^x - 1)(e^x - 3) = 0$: $x = 0$ or $x = \\ln 3$', lineHe: '$(e^x - 1)(e^x - 3) = 0$: $x = 0$ או $x = \\ln 3$',
        hint: 'A hidden quadratic: let $y = e^x$.', hintHe: 'משוואה ריבועית נסתרת: הציבו $y = e^x$.',
        slips: [{ value: '1, 3', key: 'y', msg: 'Those are the values of $e^x$. Now take ln.', msgHe: 'אלה ערכי $e^x$. עכשיו הפעילו ln.' }],
      },
      {
        calc: N,
        title: "Find f′(x)", titleHe: "מצאו את f′(x)",
        input: fn('2e^(2x) - 4e^x', D),
        line: "$f'(x) = 2e^{2x} - 4e^x = 2e^x(e^x - 2)$",
        hint: 'Term by term.', hintHe: 'איבר אחרי איבר.',
        slips: [{ value: 'e^(2x) - 4e^x', key: 'chain', msg: 'The power $2x$ brings a 2.', msgHe: 'החזקה $2x$ מביאה 2.' }],
      },
      {
        calc: N,
        title: "Solve f′(x)\u00a0=\u00a00", titleHe: "פתרו f′(x)\u00a0=\u00a00",
        sub: 'Exact: leave ln in.', subHe: 'מדויק: השאירו את ln.',
        input: list('ln 2'),
        line: '$e^x = 2$: $x = \\ln 2$',
        hint: 'Take $2e^x$ out as a factor.', hintHe: 'הוציאו את $2e^x$ כגורם.',
        slips: [{ value: '2', key: 'ln', msg: 'That is $e^x$. Take ln.', msgHe: 'זה $e^x$. הפעילו ln.' }],
      },
      {
        id: 'min', calc: N,
        title: 'The y of the minimum', titleHe: 'ה-y של המינימום',
        input: val('-1', '$f(\\ln 2) =$'),
        line: '$f(\\ln 2) = 4 - 8 + 3 = -1$: min $(\\ln 2, -1)$', lineHe: '$f(\\ln 2) = 4 - 8 + 3 = -1$: מינימום $(\\ln 2, -1)$',
        hint: '$e^{\\ln 2} = 2$ and $e^{2\\ln 2} = 4$.', hintHe: '$e^{\\ln 2} = 2$ ו-$e^{2\\ln 2} = 4$.',
        slips: [{ value: '0', key: 'fprime', msg: "That is $f'(\\ln 2)$. Put $\\ln 2$ into $f(x)$.", msgHe: "זה $f'(\\ln 2)$. הציבו $\\ln 2$ ב-$f(x)$." }],
      },
      {
        id: 'asym', calc: N,
        title: 'As x → −∞, where does f(x) go?', titleHe: 'לאן f(x) שואפת כש-x → −∞?',
        input: val('3', '$f(x) \\to$'),
        line: '$e^x \\to 0$: $f(x) \\to 3$, the asymptote $y = 3$', lineHe: '$e^x \\to 0$: $f(x) \\to 3$, האסימפטוטה $y = 3$',
        hint: 'What does $e^x$ go to as $x \\to -\\infty$?', hintHe: 'לאן $e^x$ שואפת כש-$x \\to -\\infty$?',
        slips: [{ value: '0', key: 'zero', msg: 'The powers of $e$ go to 0, but the $+3$ stays.', msgHe: 'החזקות של $e$ שואפות ל-0, אבל ה-$+3$ נשאר.' }],
      },
      {
        calc: N,
        title: 'Exactly two solutions of f(x)\u00a0=\u00a0k', titleHe: 'בדיוק שני פתרונות ל-f(x)\u00a0=\u00a0k',
        sub: 'Sketch the curve. Move a level line $y = k$.', subHe: 'שרטטו את העקומה. הזיזו קו אופקי $y = k$.',
        input: choice([opt('right', '$-1 < k < 3$'), opt('axis', '$-1 < k < 0$'), opt('open', '$k > -1$'), opt('zero', '$0 < k < 3$')], 'right'),
        line: '$-1 < k < 3$',
        hint: 'Between the minimum and the asymptote.', hintHe: 'בין המינימום לאסימפטוטה.',
        slips: [
          { value: 'open', key: 'open', msg: 'At $k \\ge 3$ a level line meets the curve once: the left side never gets above 3.', msgHe: 'ב-$k \\ge 3$ קו אופקי פוגש את העקומה פעם אחת: הצד השמאלי אף פעם לא עולה מעל 3.', step: 'asym' },
          { value: 'axis', key: 'axis', msg: 'The curve on the left reaches up to 3, not 0.', msgHe: 'העקומה משמאל מגיעה עד 3, לא עד 0.', step: 'asym' },
        ],
      },
    ],
  },
  {
    id: 'b4', level: 'focus',
    prompt: 'Given $f(x) = \\dfrac{e^x}{x - 1}$. Find its domain, its extreme point and where it goes on the left. For which $k$ does $f(x) = k$ have no solution?',
    promptHe: 'נתונה $f(x) = \\dfrac{e^x}{x - 1}$. מצאו את תחום ההגדרה שלה, את נקודת הקיצון שלה ולאן היא שואפת משמאל. לאילו ערכי $k$ למשוואה $f(x) = k$ אין פתרון?',
    steps: [
      {
        calc: N,
        title: 'Where is f not defined?', titleHe: 'איפה f לא מוגדרת?',
        input: list('1', '$x \\ne$'),
        line: '$x \\ne 1$',
        hint: 'Where is the bottom 0?', hintHe: 'איפה המכנה מתאפס?',
        slips: [{ value: '0', key: 'top', msg: 'Look at the bottom, $x - 1$.', msgHe: 'הסתכלו על המכנה, $x - 1$.' }],
      },
      {
        calc: N,
        title: "Find f′(x)", titleHe: "מצאו את f′(x)",
        sub: 'A fraction: put the top and the bottom in brackets.', subHe: 'שבר: שימו את המונה ואת המכנה בסוגריים.',
        input: fn('e^x(x - 2)/(x - 1)^2', D),
        line: "$f'(x) = \\dfrac{e^x(x - 1) - e^x}{(x - 1)^2} = \\dfrac{e^x(x - 2)}{(x - 1)^2}$",
        hint: "$\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}$.", hintHe: "$\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}$.",
        slips: [
          { value: 'e^x(x - 2)/(x - 1)', key: 'square', msg: 'The bottom is $(x - 1)^2$.', msgHe: 'המכנה הוא $(x - 1)^2$.' },
          { value: '-e^x(x - 2)/(x - 1)^2', key: 'order', msg: "The top is $u'v - uv'$, in that order.", msgHe: "המונה הוא $u'v - uv'$, בסדר הזה." },
        ],
      },
      {
        calc: N,
        title: "Solve f′(x)\u00a0=\u00a00", titleHe: "פתרו f′(x)\u00a0=\u00a00",
        input: list('2'),
        line: '$x = 2$',
        hint: 'A fraction is 0 where its top is 0.', hintHe: 'שבר מתאפס איפה שהמונה מתאפס.',
        slips: [{ value: '1, 2', key: 'gap', msg: '$x = 1$ is not in the domain.', msgHe: '$x = 1$ לא בתחום ההגדרה.' }],
      },
      {
        id: 'pt', calc: N,
        title: 'The extreme point', titleHe: 'נקודת הקיצון',
        input: choice([opt('min', 'min $(2, e^2)$', 'מינימום $(2, e^2)$'), opt('max', 'max $(2, e^2)$', 'מקסימום $(2, e^2)$'), opt('half', 'min $(2, e)$', 'מינימום $(2, e)$')], 'min'),
        line: "$f'$: $-$ then $+$. min $(2, e^2)$", lineHe: "$f'$: $-$ ואז $+$. מינימום $(2, e^2)$",
        hint: "Try $x = 1.5$ and $x = 3$ in $f'(x)$.", hintHe: "נסו $x = 1.5$ ו-$x = 3$ ב-$f'(x)$.",
        slips: [
          { value: 'max', key: 'type', msg: "$f'(1.5) < 0$ and $f'(3) > 0$: down, then up.", msgHe: "$f'(1.5) < 0$ ו-$f'(3) > 0$: יורדת, ואז עולה." },
          { value: 'half', key: 'y', msg: '$f(2) = \\dfrac{e^2}{2 - 1} = e^2$.', msgHe: '$f(2) = \\dfrac{e^2}{2 - 1} = e^2$.' },
        ],
      },
      {
        id: 'left', calc: N,
        title: 'As x → −∞, where does f(x) go?', titleHe: 'לאן f(x) שואפת כש-x → −∞?',
        input: choice([opt('zero', '$f(x) \\to 0$'), opt('ninf', '$f(x) \\to -\\infty$'), opt('inf', '$f(x) \\to \\infty$')], 'zero'),
        line: '$f(x) \\to 0$: the asymptote $y = 0$ on the left', lineHe: '$f(x) \\to 0$: האסימפטוטה $y = 0$ משמאל',
        hint: '$e^x \\to 0$ and beats any power of $x$.', hintHe: '$e^x \\to 0$ וגוברת על כל חזקה של $x$.',
        slips: [{ value: 'ninf', key: 'bottom', msg: 'The bottom grows, but $e^x \\to 0$: the fraction goes to 0.', msgHe: 'המכנה גדל, אבל $e^x \\to 0$: השבר שואף ל-0.' }],
      },
      {
        calc: N,
        title: 'No solution of f(x)\u00a0=\u00a0k', titleHe: 'אין פתרון ל-f(x)\u00a0=\u00a0k',
        sub: 'Sketch both branches, one each side of the gap.', subHe: 'שרטטו את שני הענפים, אחד מכל צד של החור.',
        input: choice([opt('right', '$0 \\le k < e^2$'), opt('open', '$0 < k < e^2$'), opt('below', '$k < e^2$'), opt('neg', '$k < 0$')], 'right'),
        line: 'Left of 1: $f < 0$. Right of 1: $f \\ge e^2$. So $0 \\le k < e^2$.', lineHe: 'משמאל ל-1: $f < 0$. מימין ל-1: $f \\ge e^2$. ולכן $0 \\le k < e^2$.',
        hint: 'Left of $x = 1$ the top is positive and the bottom negative.', hintHe: 'משמאל ל-$x = 1$ המונה חיובי והמכנה שלילי.',
        slips: [
          { value: 'open', key: 'zero', msg: '$f(x) = 0$ has no solution either: $e^x$ is never 0.', msgHe: 'גם ל-$f(x) = 0$ אין פתרון: $e^x$ אף פעם לא 0.', step: 'left' },
          { value: 'below', key: 'neg', msg: 'Left of $x = 1$ the curve takes every negative value.', msgHe: 'משמאל ל-$x = 1$ העקומה מקבלת כל ערך שלילי.', step: 'left' },
        ],
      },
    ],
  },
  {
    id: 'b5', level: 'challenge',
    prompt: 'P$(t, e^{-t})$, $t > 0$, is a point on $y = e^{-x}$. The tangent at P meets the $x$-axis at A and the $y$-axis at B. Find the largest area of triangle OAB.',
    promptHe: 'P$(t, e^{-t})$, $t > 0$, היא נקודה על $y = e^{-x}$. המשיק ב-P חותך את ציר ה-$x$ ב-A ואת ציר ה-$y$ ב-B. מצאו את השטח הגדול ביותר של המשולש OAB.',
    steps: [
      {
        id: 'slope', calc: N,
        title: 'The slope at P', titleHe: 'השיפוע ב-P',
        sub: 'Type it with the letter t.', subHe: 'הקלידו אותו עם האות t.',
        input: fn('-e^(-t)', "$f'(t) =$", { v: 't' }),
        line: "$f'(t) = -e^{-t}$",
        hint: "$(e^{-x})' = -e^{-x}$.", hintHe: "$(e^{-x})' = -e^{-x}$.",
        slips: [{ value: 'e^(-t)', key: 'chain', msg: "$(e^{-x})' = -e^{-x}$.", msgHe: "$(e^{-x})' = -e^{-x}$." }],
      },
      {
        id: 'A', calc: N,
        title: 'Find A', titleHe: 'מצאו את A',
        sub: 'Its $x$, in terms of $t$.', subHe: 'ה-$x$ שלה, בעזרת $t$.',
        input: fn('t + 1', '$x_A =$', { v: 't' }),
        line: '$0 - e^{-t} = -e^{-t}(x - t)$: ${x_A = t + 1}$',
        hint: 'Put $y = 0$ into $y - e^{-t} = -e^{-t}(x - t)$.', hintHe: 'הציבו $y = 0$ ב-$y - e^{-t} = -e^{-t}(x - t)$.',
        slips: [{ value: 't - 1', key: 'sign', msg: 'Divide by $-e^{-t}$: $x - t = 1$.', msgHe: 'חלקו ב-$-e^{-t}$: $x - t = 1$.' }],
      },
      {
        id: 'B', calc: N,
        title: 'Find B', titleHe: 'מצאו את B',
        sub: 'Its $y$, in terms of $t$.', subHe: 'ה-$y$ שלה, בעזרת $t$.',
        input: fn('(t + 1)e^(-t)', '$y_B =$', { v: 't' }),
        line: '$y_B = e^{-t} + te^{-t} = (t + 1)e^{-t}$',
        hint: 'Put $x = 0$ into the tangent.', hintHe: 'הציבו $x = 0$ במשיק.',
        slips: [{ value: 'e^(-t)', key: 'p', msg: 'That is the $y$ of P. Put $x = 0$ into the tangent.', msgHe: 'זה ה-$y$ של P. הציבו $x = 0$ במשיק.' }],
      },
      {
        id: 'S', calc: N,
        title: 'The area S(t)', titleHe: 'השטח S(t)',
        input: fn('(t + 1)^2 e^(-t)/2', '$S(t) =$', { v: 't' }),
        line: '$S(t) = \\tfrac12(t + 1)^2e^{-t}$',
        hint: 'Half of $OA$ times $OB$.', hintHe: 'חצי $OA$ כפול $OB$.',
        slips: [{ value: '(t + 1)^2 e^(-t)', key: 'half', msg: 'A triangle is half of base times height.', msgHe: 'שטח משולש הוא חצי בסיס כפול גובה.' }],
      },
      {
        id: 't', calc: N,
        title: "Where is S′(t)\u00a0=\u00a00?", titleHe: "איפה S′(t)\u00a0=\u00a00?",
        sub: 'Remember $t > 0$.', subHe: 'זכרו ש-$t > 0$.',
        input: list('1', '$t =$'),
        line: "$S'(t) = \\tfrac12e^{-t}(t + 1)(1 - t)$: $t = 1$, a maximum", lineHe: "$S'(t) = \\tfrac12e^{-t}(t + 1)(1 - t)$: $t = 1$, מקסימום",
        hint: "Take $\\tfrac12e^{-t}(t + 1)$ out of $S'(t)$.", hintHe: "הוציאו את $\\tfrac12e^{-t}(t + 1)$ מ-$S'(t)$.",
        slips: [{ value: '1, -1', key: 'neg', msg: '$t > 0$: reject $t = -1$.', msgHe: '$t > 0$: פוסלים את $t = -1$.' }],
      },
      {
        calc: N,
        title: 'The largest area', titleHe: 'השטח הגדול ביותר',
        sub: 'Exact: leave $e$ in.', subHe: 'מדויק: השאירו את $e$.',
        input: val('2/e', '$S =$'),
        line: '$S(1) = \\tfrac12 \\cdot 4 \\cdot e^{-1} = \\dfrac{2}{e}$',
        hint: 'Put the best $t$ into $S(t)$.', hintHe: 'הציבו את ה-$t$ הטוב ביותר ב-$S(t)$.',
        slips: [
          { value: '4/e', key: 'half', msg: 'A triangle is half of base times height.', msgHe: 'שטח משולש הוא חצי בסיס כפול גובה.', step: 'S' },
          { value: '1/(2e)', key: 'A', msg: 'Check A: $x_A = t + 1$.', msgHe: 'בדקו את A: $x_A = t + 1$.', step: 'A' },
        ],
      },
    ],
  },
  {
    id: 'b6', level: 'practice',
    prompt: 'A colony has $N = 500e^{0.2t}$ bacteria after $t$ hours. How fast is it growing at the start? When is it growing at 300 bacteria per hour?',
    promptHe: 'במושבה יש $N = 500e^{0.2t}$ חיידקים אחרי $t$ שעות. באיזה קצב היא גדלה בהתחלה? מתי היא גדלה בקצב של 300 חיידקים לשעה?',
    steps: [
      {
        id: 'd', calc: N,
        title: "Find N′(t)", titleHe: "מצאו את N′(t)",
        input: fn('100e^(0.2t)', "$N'(t) =$", { v: 't' }),
        line: "$N'(t) = 0.2 \\cdot 500e^{0.2t} = 100e^{0.2t}$",
        hint: "$(Ae^{kt})' = kAe^{kt}$.", hintHe: "$(Ae^{kt})' = kAe^{kt}$.",
        slips: [{ value: '500e^(0.2t)', key: 'chain', msg: 'The power $0.2t$ brings 0.2.', msgHe: 'החזקה $0.2t$ מביאה 0.2.' }],
      },
      {
        key: true, calc: N,
        title: 'The rate at the start', titleHe: 'הקצב בהתחלה',
        input: val('100', "$N'(0) =$"),
        line: "$N'(0) = 100$ bacteria per hour", lineHe: "$N'(0) = 100$ חיידקים לשעה",
        hint: '$e^0 = 1$.', hintHe: '$e^0 = 1$.',
        slips: [{ value: '500', key: 'amount', msg: 'That is $N(0)$, the amount. The rate is $N\'(0)$.', msgHe: 'זה $N(0)$, הכמות. הקצב הוא $N\'(0)$.' }],
      },
      {
        key: true, calc: N,
        title: 'When is the rate 300? Exactly', titleHe: 'מתי הקצב 300? בדיוק',
        sub: 'Leave ln in.', subHe: 'השאירו את ln.',
        input: val('5 ln 3', '$t =$'),
        line: '$100e^{0.2t} = 300$, $e^{0.2t} = 3$, $t = 5\\ln 3$',
        hint: "Solve $N'(t) = 300$.", hintHe: "פתרו $N'(t) = 300$.",
        slips: [{ value: '5 ln 0.6', key: 'amount', msg: 'That solves $N = 300$. The rate is $N\'(t)$.', msgHe: 'זה פותר $N = 300$. הקצב הוא $N\'(t)$.' }],
      },
      {
        calc: C,
        title: 'Now to 3 significant figures', titleHe: 'עכשיו ב-3 ספרות משמעותיות',
        input: { type: 'number', before: '$t \\approx$', answer: '5.49', tol: 0.005 },
        line: '$t \\approx 5.49$ hours', lineHe: '$t \\approx 5.49$ שעות',
        hint: 'Use the calculator on $5\\ln 3$.', hintHe: 'חשבו את $5\\ln 3$ במחשבון.',
        slips: [{ value: '-2.55', key: 'amount', msg: 'That solves $N = 300$. The rate is $N\'(t)$.', msgHe: 'זה פותר $N = 300$. הקצב הוא $N\'(t)$.', step: 'd' }],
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
  title: 'Bagrut challenge',
  titleHe: 'אתגר בגרות',
  items: items.map(keyed),
};
