// Year 12 Maths · Unit 4 · Bagrut challenge, played by the step engine (unit/src/stepPractice).
// Six questions in the shape of a 5-unit Bagrut question on exponential and log functions:
// one function, then its parts in order (domain, derivative, extreme point, "show that",
// an antiderivative, an area, a parameter, a volume). Each part is a step, as the paper's
// parts are. New functions and numbers, inspired by the kind of question the Bagrut asks;
// none is copied from a paper.
//   c1 (ln x)/x²: domain, f′, the maximum, show that −(ln x + 1)/x is an antiderivative,
//      the area to x = e (focus)
//   c2 e^(2x) − 4eˣ + 3: where it meets the x-axis (a hidden quadratic), the minimum, an
//      antiderivative, the area below the x-axis (focus)
//   c3 ln(2x): the tangent through the origin, the area under the curve from a given
//      antiderivative, the area between the curve, the tangent and the x-axis (focus)
//   c4 2x/(x² + k): k from the area, then the maximum (challenge)
//   c5 y = 2√x·e^(−x²/2) turned around the x-axis: y², the volume in terms of a, a from the
//      volume, the volume as a grows (challenge)
//   c6 f from f′ and a point, and the area under f′ (practice)
//
// NOTHING GIVEN AWAY (Bowen, 30 November 2026): a part's title and sub say what to find,
// never the result. Choices are used only where the Bagrut asks to decide or to show (the
// type of a point, which line proves a "show that", an expression with a letter in it);
// every number and expression is TYPED and checked by utils/calcExpr.js in any correct form.
// CALCULATOR OR NOT: every part is exact (No calculator).
// English and Hebrew; the Hebrew keeps every expression inside $…$. Check: checkStepPractice.

const opt = (id, text, textHe) => ({ id, text, textHe: textHe ?? text });
const N = false;
const fn = (answer, before, extra = {}) => ({ type: 'calc', kind: 'fn', answer, before, ...extra });
const anti = (answer, before = '$F(x) =$') => ({ type: 'calc', kind: 'anti', answer, before, after: '$+\\ C$' });
const val = (answer, before) => ({ type: 'calc', kind: 'value', answer, before });
const list = (answer, before = '$x =$') => ({ type: 'calc', kind: 'list', answer, before });
const choice = (options, answer) => ({ type: 'choice', options, answer, shuffle: true });
const D = "$f'(x) =$";
const S = '$S =$';

const items = [
  {
    id: 'c1', level: 'focus',
    prompt: 'Given $f(x) = \\dfrac{\\ln x}{x^2}$. Find its domain, $f\'(x)$ and its extreme point. Show that $F(x) = -\\dfrac{\\ln x + 1}{x}$ is an antiderivative of $f$, then find the area between the graph of $f$, the $x$-axis and the line $x = e$.',
    promptHe: 'נתונה $f(x) = \\dfrac{\\ln x}{x^2}$. מצאו את תחום ההגדרה שלה, את $f\'(x)$ ואת נקודת הקיצון שלה. הראו ש-$F(x) = -\\dfrac{\\ln x + 1}{x}$ היא פונקציה קדומה של $f$, ואז מצאו את השטח בין הגרף של $f$, ציר ה-$x$ והישר $x = e$.',
    steps: [
      {
        calc: N,
        title: 'The domain', titleHe: 'תחום ההגדרה',
        input: choice([opt('pos', '$x > 0$'), opt('ne0', '$x \\ne 0$'), opt('all', 'every $x$', 'כל $x$')], 'pos'),
        line: '$\\ln x$ needs $x > 0$', lineHe: '$\\ln x$ צריך $x > 0$',
        hint: 'What does $\\ln$ need?', hintHe: 'מה $\\ln$ צריך?',
        slips: [{ value: 'ne0', key: 'bottom', msg: 'The bottom is fine for $x \\ne 0$, but $\\ln x$ needs more.', msgHe: 'המכנה בסדר עבור $x \\ne 0$, אבל $\\ln x$ צריך יותר.' }],
      },
      {
        id: 'd', calc: N,
        title: "Find f′(x)", titleHe: "מצאו את f′(x)",
        sub: 'A fraction: put the top and the bottom in brackets.', subHe: 'שבר: שימו את המונה ואת המכנה בסוגריים.',
        input: fn('(1 - 2ln x)/x^3', D),
        line: "$f'(x) = \\dfrac{\\frac{1}{x} \\cdot x^2 - \\ln x \\cdot 2x}{x^4} = \\dfrac{1 - 2\\ln x}{x^3}$",
        hint: "Quotient rule: $\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}$, with $(\\ln x)' = \\dfrac{1}{x}$.", hintHe: "נגזרת של מנה: $\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}$, עם $(\\ln x)' = \\dfrac{1}{x}$.",
        slips: [
          { value: '(2ln x - 1)/x^3', key: 'quotient', msg: 'The top is $u\'v - uv\'$: the derivative of the top comes first.', msgHe: 'במונה $u\'v - uv\'$: הנגזרת של המונה באה קודם.' },
          { value: '(1 - 2ln x)/x^2', key: 'square', msg: 'Divide by $v^2 = x^4$, then simplify.', msgHe: 'מחלקים ב-$v^2 = x^4$, ואז מצמצמים.' },
        ],
      },
      {
        id: 'zero', calc: N,
        title: "Solve f′(x) = 0", titleHe: "פתרו f′(x) = 0",
        input: list('sqrt(e)'),
        line: '$1 - 2\\ln x = 0$: $\\ln x = \\tfrac12$, $x = \\sqrt{e}$', lineHe: '$1 - 2\\ln x = 0$: $\\ln x = \\tfrac12$, $x = \\sqrt{e}$',
        hint: 'A fraction is 0 where its top is. Then undo $\\ln$ with $e$.', hintHe: 'שבר מתאפס איפה שהמונה מתאפס. אחר כך מבטלים את $\\ln$ עם $e$.',
        slips: [
          { value: '1/2', key: 'ln', msg: 'That is $\\ln x$. Now find $x$: $x = e^{1/2}$.', msgHe: 'זה $\\ln x$. עכשיו מצאו את $x$: $x = e^{1/2}$.' },
          { value: 'e^2', key: 'flip', msg: '$\\ln x = \\tfrac12$, not 2.', msgHe: '$\\ln x = \\tfrac12$, לא 2.' },
        ],
      },
      {
        id: 'pt', calc: N,
        title: 'The extreme point', titleHe: 'נקודת הקיצון',
        sub: "Use the signs of $f'(x)$ either side.", subHe: "השתמשו בסימנים של $f'(x)$ משני הצדדים.",
        input: choice([
          opt('max', 'max $\\left(\\sqrt{e}, \\dfrac{1}{2e}\\right)$', 'מקסימום $\\left(\\sqrt{e}, \\dfrac{1}{2e}\\right)$'),
          opt('min', 'min $\\left(\\sqrt{e}, \\dfrac{1}{2e}\\right)$', 'מינימום $\\left(\\sqrt{e}, \\dfrac{1}{2e}\\right)$'),
          opt('half', 'max $\\left(\\sqrt{e}, \\dfrac{1}{2}\\right)$', 'מקסימום $\\left(\\sqrt{e}, \\dfrac{1}{2}\\right)$'),
        ], 'max'),
        line: "$f'$: $+$ then $-$. max $\\left(\\sqrt{e}, \\dfrac{1}{2e}\\right)$", lineHe: "$f'$: $+$ ואז $-$. מקסימום $\\left(\\sqrt{e}, \\dfrac{1}{2e}\\right)$",
        hint: "Try $x = 1$ and $x = e$ in $f'(x)$. $f(\\sqrt{e}) = \\dfrac{\\ln\\sqrt{e}}{e}$.", hintHe: "נסו $x = 1$ ו-$x = e$ ב-$f'(x)$. $f(\\sqrt{e}) = \\dfrac{\\ln\\sqrt{e}}{e}$.",
        slips: [
          { value: 'min', key: 'type', msg: "$f'(1) = 1 > 0$ and $f'(e) < 0$: up, then down.", msgHe: "$f'(1) = 1 > 0$ ו-$f'(e) < 0$: עולה, ואז יורדת." },
          { value: 'half', key: 'bottom', msg: 'Divide by $(\\sqrt{e})^2 = e$ as well.', msgHe: 'חלקו גם ב-$(\\sqrt{e})^2 = e$.' },
        ],
      },
      {
        id: 'show', calc: N,
        title: 'Show that F is an antiderivative', titleHe: 'הראו ש-F היא פונקציה קדומה',
        sub: 'Which working shows it?', subHe: 'איזו דרך מראה את זה?',
        input: choice([
          opt('right', "$F'(x) = -\\dfrac{\\frac{1}{x} \\cdot x - (\\ln x + 1)}{x^2} = -\\dfrac{-\\ln x}{x^2}$"),
          opt('sign', "$F'(x) = -\\dfrac{(\\ln x + 1) - \\frac{1}{x} \\cdot x}{x^2} = -\\dfrac{\\ln x}{x^2}$"),
          opt('one', "$F'(x) = -\\dfrac{\\frac{1}{x} + 1}{1} = -\\dfrac{1}{x} - 1$"),
        ], 'right'),
        line: "$F'(x) = \\dfrac{\\ln x}{x^2} = f(x)$",
        hint: 'Quotient rule on $\\dfrac{\\ln x + 1}{x}$, and keep the minus in front.', hintHe: 'נגזרת של מנה על $\\dfrac{\\ln x + 1}{x}$, ושמרו על המינוס שבחוץ.',
        slips: [
          { value: 'sign', key: 'quotient', msg: 'The top of the quotient rule is $u\'v - uv\'$; this one is turned round.', msgHe: 'המונה בנגזרת של מנה הוא $u\'v - uv\'$; כאן הוא הפוך.' },
          { value: 'one', key: 'apart', msg: 'You cannot differentiate the top and the bottom on their own.', msgHe: 'אי אפשר לגזור את המונה ואת המכנה כל אחד לבד.' },
        ],
      },
      {
        calc: N,
        title: 'The area to x = e', titleHe: 'השטח עד x = e',
        sub: 'The graph meets the $x$-axis where $\\ln x$ is 0. Exactly: leave $e$ in.', subHe: 'הגרף חותך את ציר ה-$x$ איפה ש-$\\ln x$ מתאפס. בדיוק: השאירו את $e$.',
        input: val('1 - 2/e', S),
        line: '$S = F(e) - F(1) = -\\dfrac{2}{e} - (-1) = 1 - \\dfrac{2}{e}$',
        hint: 'The area runs from $x = 1$ to $x = e$: $F(e) - F(1)$.', hintHe: 'השטח מ-$x = 1$ עד $x = e$: $F(e) - F(1)$.',
        slips: [
          { value: '-2/e', key: 'fa', msg: 'Take away $F(1) = -1$.', msgHe: 'חסרו את $F(1) = -1$.' },
          { value: '2/e - 1', key: 'order', msg: 'An area is never negative: $F(e) - F(1)$, the top limit first.', msgHe: 'שטח אף פעם לא שלילי: $F(e) - F(1)$, קודם הגבול העליון.' },
          { value: '2/e', key: 'sign', msg: 'Check the minus in $F$: $F(e) = -\\dfrac{1 + 1}{e}$.', msgHe: 'בדקו את המינוס ב-$F$: $F(e) = -\\dfrac{1 + 1}{e}$.', step: 'show' },
        ],
      },
    ],
  },
  {
    id: 'c2', level: 'focus',
    prompt: 'Given $f(x) = e^{2x} - 4e^{x} + 3$. Find where its graph meets the $x$-axis and its extreme point. Then find the area between the graph and the $x$-axis.',
    promptHe: 'נתונה $f(x) = e^{2x} - 4e^{x} + 3$. מצאו איפה הגרף שלה חותך את ציר ה-$x$ ואת נקודת הקיצון שלה. אחר כך מצאו את השטח בין הגרף לציר ה-$x$.',
    steps: [
      {
        id: 'roots', calc: N,
        title: 'Where the graph meets the x-axis', titleHe: 'איפה הגרף חותך את ציר x',
        sub: 'Separate values with commas.', subHe: 'הפרידו ערכים בפסיקים.',
        input: list('0, ln 3'),
        line: '$t = e^{x}$: $t^2 - 4t + 3 = 0$, $t = 1$ or $t = 3$, so $x = 0$ or $x = \\ln 3$', lineHe: '$t = e^{x}$: $t^2 - 4t + 3 = 0$, $t = 1$ או $t = 3$, ולכן $x = 0$ או $x = \\ln 3$',
        hint: 'A hidden quadratic: let $t = e^{x}$, so $e^{2x} = t^2$.', hintHe: 'משוואה ריבועית נסתרת: נסמן $t = e^{x}$, ואז $e^{2x} = t^2$.',
        slips: [{ value: '1, 3', key: 't', msg: 'Those are the values of $t = e^{x}$. Now find $x$.', msgHe: 'אלה הערכים של $t = e^{x}$. עכשיו מצאו את $x$.' }],
      },
      {
        id: 'zero', calc: N,
        title: "Solve f′(x) = 0", titleHe: "פתרו f′(x) = 0",
        input: list('ln 2'),
        line: "$f'(x) = 2e^{2x} - 4e^{x} = 2e^{x}\\left(e^{x} - 2\\right) = 0$: $x = \\ln 2$",
        hint: "Differentiate, then take $2e^{x}$ out as a factor: $e^{x}$ is never 0.", hintHe: "גזרו, ואז הוציאו את $2e^{x}$ כגורם משותף: $e^{x}$ אף פעם לא 0.",
        slips: [{ value: 'ln 4', key: 'chain', msg: '$\\left(e^{2x}\\right)\' = 2e^{2x}$: the power brings a 2.', msgHe: '$\\left(e^{2x}\\right)\' = 2e^{2x}$: החזקה מביאה 2.' }],
      },
      {
        calc: N,
        title: 'The y of the extreme point', titleHe: 'ה-y של נקודת הקיצון',
        input: val('-1', '$y =$'),
        line: '$f(\\ln 2) = 4 - 8 + 3 = -1$: min $(\\ln 2, -1)$', lineHe: '$f(\\ln 2) = 4 - 8 + 3 = -1$: מינימום $(\\ln 2, -1)$',
        hint: '$e^{\\ln 2} = 2$ and $e^{2\\ln 2} = 4$.', hintHe: '$e^{\\ln 2} = 2$ ו-$e^{2\\ln 2} = 4$.',
        slips: [{ value: '0', key: 'fprime', msg: 'That is $f\'(\\ln 2)$. Put $x = \\ln 2$ into $f(x)$.', msgHe: 'זה $f\'(\\ln 2)$. הציבו $x = \\ln 2$ ב-$f(x)$.' }],
      },
      {
        id: 'F', calc: N,
        title: 'An antiderivative of f', titleHe: 'פונקציה קדומה של f',
        input: anti('e^(2x)/2 - 4e^x + 3x'),
        line: '$F(x) = \\dfrac{e^{2x}}{2} - 4e^{x} + 3x$',
        hint: 'Term by term: divide $e^{2x}$ by 2; the integral of 3 is $3x$.', hintHe: 'איבר אחרי איבר: מחלקים את $e^{2x}$ ב-2; האינטגרל של 3 הוא $3x$.',
        slips: [
          { value: '2e^(2x) - 4e^x', key: 'deriv', msg: 'That is the derivative. Integrate.', msgHe: 'זו הנגזרת. מצאו אינטגרל.' },
          { value: 'e^(2x) - 4e^x + 3x', key: 'half', msg: 'Differentiate $e^{2x}$: you get $2e^{2x}$. Divide it by 2.', msgHe: 'גזרו את $e^{2x}$: מקבלים $2e^{2x}$. חלקו ב-2.' },
        ],
      },
      {
        calc: N,
        title: 'The area between the graph and the x-axis', titleHe: 'השטח בין הגרף לציר x',
        sub: 'Exactly: leave ln in.', subHe: 'בדיוק: השאירו את ln.',
        input: val('4 - 3ln 3', S),
        line: '$\\displaystyle\\int_0^{\\ln 3} f(x)\\,dx = 3\\ln 3 - 4 < 0$: below the axis, so $S = 4 - 3\\ln 3$', lineHe: '$\\displaystyle\\int_0^{\\ln 3} f(x)\\,dx = 3\\ln 3 - 4 < 0$: מתחת לציר, ולכן $S = 4 - 3\\ln 3$',
        hint: 'Between the two points the minimum, $y = -1$, is below the axis: $S = -\\displaystyle\\int f(x)\\,dx$.', hintHe: 'בין שתי הנקודות המינימום, $y = -1$, מתחת לציר: $S = -\\displaystyle\\int f(x)\\,dx$.',
        slips: [
          { value: '3ln 3 - 4', key: 'neg', msg: 'That is negative. Below the axis the area is minus the integral.', msgHe: 'זה שלילי. מתחת לציר השטח הוא מינוס האינטגרל.' },
          { value: '15/2 - 3ln 3', key: 'fa', msg: 'Take away $F(0) = \\tfrac12 - 4 = -\\tfrac72$, carefully.', msgHe: 'חסרו את $F(0) = \\tfrac12 - 4 = -\\tfrac72$, בזהירות.' },
          { value: '12 - 3ln 3', key: 'half', msg: 'Check $F$: the integral of $e^{2x}$ is $\\tfrac12 e^{2x}$.', msgHe: 'בדקו את $F$: האינטגרל של $e^{2x}$ הוא $\\tfrac12 e^{2x}$.', step: 'F' },
        ],
      },
    ],
  },
  {
    id: 'c3', level: 'focus',
    prompt: 'The tangent to $y = \\ln(2x)$ at $x = a$ passes through the origin. Find $a$ and the tangent. Given that $\\left(x\\ln(2x) - x\\right)\' = \\ln(2x)$, find the area between the curve, the tangent and the $x$-axis.',
    promptHe: 'המשיק ל-$y = \\ln(2x)$ ב-$x = a$ עובר דרך ראשית הצירים. מצאו את $a$ ואת המשיק. נתון ש-$\\left(x\\ln(2x) - x\\right)\' = \\ln(2x)$; מצאו את השטח בין העקומה, המשיק וציר ה-$x$.',
    steps: [
      {
        id: 'a', calc: N,
        title: 'Find a', titleHe: 'מצאו את a',
        input: val('e/2', '$a =$'),
        line: '$y - \\ln 2a = \\dfrac{1}{a}(x - a)$ through $(0, 0)$: $\\ln 2a = 1$, $a = \\dfrac{e}{2}$', lineHe: '$y - \\ln 2a = \\dfrac{1}{a}(x - a)$ דרך $(0, 0)$: $\\ln 2a = 1$, $a = \\dfrac{e}{2}$',
        hint: 'The slope at $a$ is $\\dfrac{1}{a}$. Write the tangent at $a$ and put in $(0, 0)$.', hintHe: 'השיפוע ב-$a$ הוא $\\dfrac{1}{a}$. כתבו את המשיק ב-$a$ והציבו $(0, 0)$.',
        slips: [
          { value: 'e', key: 'two', msg: 'The curve is $\\ln(2x)$, not $\\ln x$: $\\ln 2a = 1$.', msgHe: 'העקומה היא $\\ln(2x)$, לא $\\ln x$: $\\ln 2a = 1$.' },
          { value: '1/2', key: 'zero', msg: 'At $x = \\tfrac12$ the curve meets the $x$-axis; the tangent there misses the origin.', msgHe: 'ב-$x = \\tfrac12$ העקומה חותכת את ציר ה-$x$; המשיק שם לא עובר בראשית.' },
        ],
      },
      {
        id: 'tan', calc: N,
        title: 'The tangent', titleHe: 'המשיק',
        input: fn('2x/e', '$y =$'),
        line: '$y = \\dfrac{1}{a}x = \\dfrac{2x}{e}$',
        hint: 'Through the origin, so $y = mx$ with $m = \\dfrac{1}{a}$.', hintHe: 'דרך הראשית, ולכן $y = mx$ עם $m = \\dfrac{1}{a}$.',
        slips: [{ value: 'x/e', key: 'two', msg: 'The slope is $\\dfrac{1}{a}$ with $a = \\dfrac{e}{2}$.', msgHe: 'השיפוע הוא $\\dfrac{1}{a}$ עם $a = \\dfrac{e}{2}$.', step: 'a' }],
      },
      {
        id: 'under', calc: N,
        title: 'The area under the curve', titleHe: 'השטח מתחת לעקומה',
        sub: 'From where the curve meets the $x$-axis to $x = a$.', subHe: 'מהנקודה שבה העקומה חותכת את ציר ה-$x$ עד $x = a$.',
        input: val('1/2', '$\\displaystyle\\int \\ln(2x)\\,dx =$'),
        line: '$\\left[x\\ln 2x - x\\right]_{1/2}^{e/2} = 0 - \\left(-\\tfrac12\\right) = \\tfrac12$',
        hint: '$\\ln 2x = 0$ at $x = \\tfrac12$. Use the antiderivative you are given.', hintHe: '$\\ln 2x = 0$ ב-$x = \\tfrac12$. השתמשו בפונקציה הקדומה הנתונה.',
        slips: [{ value: '0', key: 'fa', msg: 'Take away the value at $x = \\tfrac12$: it is $-\\tfrac12$.', msgHe: 'חסרו את הערך ב-$x = \\tfrac12$: הוא $-\\tfrac12$.' }],
      },
      {
        calc: N,
        title: 'The area S', titleHe: 'השטח S',
        sub: 'Between the curve, the tangent and the $x$-axis. Exactly: leave $e$ in.', subHe: 'בין העקומה, המשיק וציר ה-$x$. בדיוק: השאירו את $e$.',
        input: val('e/4 - 1/2', S),
        line: '$S = \\tfrac12 \\cdot \\dfrac{e}{2} \\cdot 1 - \\tfrac12 = \\dfrac{e}{4} - \\dfrac{1}{2}$',
        hint: 'Under the tangent from 0 to $a$ is a triangle. Take away the area under the curve.', hintHe: 'מתחת למשיק מ-0 עד $a$ יש משולש. חסרו את השטח מתחת לעקומה.',
        slips: [
          { value: 'e/4', key: 'triangle', msg: 'That is the whole triangle. Take away the area under the curve.', msgHe: 'זה כל המשולש. חסרו את השטח מתחת לעקומה.', step: 'under' },
          { value: 'e/2 - 1/2', key: 'half', msg: 'A triangle is half of base times height: $\\tfrac12 \\cdot \\dfrac{e}{2} \\cdot 1$.', msgHe: 'משולש הוא חצי בסיס כפול גובה: $\\tfrac12 \\cdot \\dfrac{e}{2} \\cdot 1$.' },
        ],
      },
    ],
  },
  {
    id: 'c4', level: 'challenge',
    prompt: 'Given $f(x) = \\dfrac{2x}{x^2 + k}$ for $x \\ge 0$, where $k > 0$. The area between the graph of $f$, the $x$-axis and the line $x = 2$ is $\\ln 3$. Find $k$, then the maximum of $f$.',
    promptHe: 'נתונה $f(x) = \\dfrac{2x}{x^2 + k}$ עבור $x \\ge 0$, כאשר $k > 0$. השטח בין הגרף של $f$, ציר ה-$x$ והישר $x = 2$ הוא $\\ln 3$. מצאו את $k$, ואז את המקסימום של $f$.',
    steps: [
      {
        id: 'F', calc: N,
        title: 'An antiderivative of f', titleHe: 'פונקציה קדומה של f',
        input: choice([opt('ln', '$\\ln\\left(x^2 + k\\right)$'), opt('two', '$2\\ln\\left(x^2 + k\\right)$'), opt('apart', '$\\dfrac{x^2}{\\frac{x^3}{3} + kx}$')], 'ln'),
        line: '$F(x) = \\ln\\left(x^2 + k\\right)$: the top is the derivative of the bottom', lineHe: '$F(x) = \\ln\\left(x^2 + k\\right)$: המונה הוא הנגזרת של המכנה',
        hint: "Differentiate the bottom: $\\int \\dfrac{f'}{f}\\,dx = \\ln|f| + C$.", hintHe: "גזרו את המכנה: $\\int \\dfrac{f'}{f}\\,dx = \\ln|f| + C$.",
        slips: [
          { value: 'two', key: 'two', msg: 'The top is exactly the derivative of the bottom: no number to fix.', msgHe: 'המונה הוא בדיוק הנגזרת של המכנה: אין מספר לתקן.' },
          { value: 'apart', key: 'apart', msg: 'You cannot integrate the top and the bottom on their own.', msgHe: 'אי אפשר לבצע אינטגרל על המונה ועל המכנה כל אחד לבד.' },
        ],
      },
      {
        id: 'Sk', calc: N,
        title: 'The area in terms of k', titleHe: 'השטח באמצעות k',
        input: choice([opt('right', '$\\ln\\dfrac{4 + k}{k}$'), opt('top', '$\\ln(4 + k)$'), opt('sub', '$\\ln(4 + k) - k$')], 'right'),
        line: '$S = \\ln(4 + k) - \\ln k = \\ln\\dfrac{4 + k}{k}$',
        hint: '$F(2) - F(0)$, and $\\ln p - \\ln q = \\ln\\dfrac{p}{q}$.', hintHe: '$F(2) - F(0)$, ו-$\\ln p - \\ln q = \\ln\\dfrac{p}{q}$.',
        slips: [
          { value: 'top', key: 'fa', msg: 'Take away $F(0) = \\ln k$: $k$ is not 1.', msgHe: 'חסרו את $F(0) = \\ln k$: $k$ הוא לא 1.' },
          { value: 'sub', key: 'lnk', msg: '$F(0) = \\ln(0 + k) = \\ln k$, not $k$.', msgHe: '$F(0) = \\ln(0 + k) = \\ln k$, לא $k$.' },
        ],
      },
      {
        id: 'k', calc: N,
        title: 'Find k', titleHe: 'מצאו את k',
        input: val('2', '$k =$'),
        line: '$\\dfrac{4 + k}{k} = 3$: $4 + k = 3k$, $k = 2$', lineHe: '$\\dfrac{4 + k}{k} = 3$: $4 + k = 3k$, $k = 2$',
        hint: 'Two lns are equal when their insides are.', hintHe: 'שני לוגים שווים כשהביטויים שבתוכם שווים.',
        slips: [{ value: '-1', key: 'fa', msg: '$k > 0$. Take away $F(0) = \\ln k$ in the area.', msgHe: '$k > 0$. חסרו את $F(0) = \\ln k$ בשטח.', step: 'Sk' }],
      },
      {
        id: 'x', calc: N,
        title: 'The x of the maximum', titleHe: 'ה-x של המקסימום',
        sub: 'Use the value of $k$ you found.', subHe: 'השתמשו בערך של $k$ שמצאתם.',
        input: val('sqrt(2)', '$x =$'),
        line: "$f'(x) = \\dfrac{2(x^2 + 2) - 2x \\cdot 2x}{(x^2 + 2)^2} = \\dfrac{2(2 - x^2)}{(x^2 + 2)^2} = 0$: $x = \\sqrt{2}$",
        hint: 'Quotient rule; the top is 0 where $x^2 = k$. Only $x \\ge 0$ counts.', hintHe: 'נגזרת של מנה; המונה מתאפס כש-$x^2 = k$. רק $x \\ge 0$ נחשב.',
        slips: [
          { value: '2', key: 'root', msg: 'That is $x^2$. Take the square root.', msgHe: 'זה $x^2$. הוציאו שורש.' },
          { value: '-sqrt(2)', key: 'neg', msg: 'Only $x \\ge 0$ is in the domain.', msgHe: 'רק $x \\ge 0$ בתחום ההגדרה.' },
        ],
      },
      {
        calc: N,
        title: 'The y of the maximum', titleHe: 'ה-y של המקסימום',
        input: val('sqrt(2)/2', '$y =$'),
        line: '$f(\\sqrt{2}) = \\dfrac{2\\sqrt{2}}{4} = \\dfrac{\\sqrt{2}}{2}$: max $\\left(\\sqrt{2}, \\dfrac{\\sqrt{2}}{2}\\right)$', lineHe: '$f(\\sqrt{2}) = \\dfrac{2\\sqrt{2}}{4} = \\dfrac{\\sqrt{2}}{2}$: מקסימום $\\left(\\sqrt{2}, \\dfrac{\\sqrt{2}}{2}\\right)$',
        hint: 'Put $x = \\sqrt{2}$ into $f(x)$ with your $k$.', hintHe: 'הציבו $x = \\sqrt{2}$ ב-$f(x)$ עם ה-$k$ שלכם.',
        slips: [
          { value: '2sqrt(2)/3', key: 'k', msg: 'That uses $k = 1$. Check $k$.', msgHe: 'זה משתמש ב-$k = 1$. בדקו את $k$.', step: 'k' },
          { value: '0', key: 'fprime', msg: 'That is $f\'(\\sqrt{2})$. Put it into $f(x)$.', msgHe: 'זה $f\'(\\sqrt{2})$. הציבו ב-$f(x)$.' },
        ],
      },
    ],
  },
  {
    id: 'c5', level: 'challenge',
    prompt: 'The curve $y = 2\\sqrt{x}\\,e^{-x^2/2}$, $0 \\le x \\le a$, turns around the $x$-axis. Find the volume in terms of $a$, the value of $a$ for which the volume is $\\pi$, and what the volume gets close to as $a$ grows.',
    promptHe: 'העקומה $y = 2\\sqrt{x}\\,e^{-x^2/2}$, $0 \\le x \\le a$, מסתובבת סביב ציר ה-$x$. מצאו את הנפח באמצעות $a$, את הערך של $a$ שעבורו הנפח הוא $\\pi$, ולאיזה ערך הנפח מתקרב כש-$a$ גדל.',
    steps: [
      {
        id: 'sq', calc: N,
        title: 'Square y', titleHe: 'העלו את y בריבוע',
        input: fn('4x e^(-x^2)', '$y^2 =$'),
        line: '$y^2 = 4x\\,e^{-x^2}$',
        hint: 'Square each factor: $\\left(\\sqrt{x}\\right)^2 = x$ and $\\left(e^{a}\\right)^2 = e^{2a}$.', hintHe: 'מעלים בריבוע כל גורם: $\\left(\\sqrt{x}\\right)^2 = x$ ו-$\\left(e^{a}\\right)^2 = e^{2a}$.',
        slips: [
          { value: '2x e^(-x^2)', key: 'two', msg: 'Square the 2 as well: $2^2 = 4$.', msgHe: 'העלו בריבוע גם את ה-2: $2^2 = 4$.' },
          { value: '4x e^(-x^4/4)', key: 'power', msg: '$\\left(e^{a}\\right)^2 = e^{2a}$: double the power.', msgHe: '$\\left(e^{a}\\right)^2 = e^{2a}$: מכפילים את החזקה ב-2.' },
        ],
      },
      {
        id: 'F', calc: N,
        title: 'Integrate y²', titleHe: 'מצאו אינטגרל של y²',
        input: anti('-2e^(-x^2)'),
        line: '$\\displaystyle\\int 4x\\,e^{-x^2}\\,dx = -2e^{-x^2} + C$',
        hint: "The power $-x^2$ has derivative $-2x$: $\\int f'e^{f}\\,dx = e^{f} + C$.", hintHe: "לחזקה $-x^2$ יש נגזרת $-2x$: $\\int f'e^{f}\\,dx = e^{f} + C$.",
        slips: [
          { value: '2e^(-x^2)', key: 'sign', msg: 'Differentiate it: you get $-4x\\,e^{-x^2}$. Change the sign.', msgHe: 'גזרו את זה: מקבלים $-4x\\,e^{-x^2}$. החליפו סימן.' },
          { value: '-4e^(-x^2)', key: 'two', msg: '$4x = -2 \\cdot (-2x)$: the number is $-2$.', msgHe: '$4x = -2 \\cdot (-2x)$: המספר הוא $-2$.' },
        ],
      },
      {
        id: 'Va', calc: N,
        title: 'The volume in terms of a', titleHe: 'הנפח באמצעות a',
        input: choice([opt('right', '$2\\pi\\left(1 - e^{-a^2}\\right)$'), opt('fa', '$-2\\pi e^{-a^2}$'), opt('noPi', '$2\\left(1 - e^{-a^2}\\right)$')], 'right'),
        line: '$V = \\pi\\left[-2e^{-x^2}\\right]_0^{a} = 2\\pi\\left(1 - e^{-a^2}\\right)$',
        hint: '$V = \\pi\\left(F(a) - F(0)\\right)$, and $e^0 = 1$.', hintHe: '$V = \\pi\\left(F(a) - F(0)\\right)$, ו-$e^0 = 1$.',
        slips: [
          { value: 'fa', key: 'fa', msg: 'Take away $F(0) = -2$. A volume is never negative.', msgHe: 'חסרו את $F(0) = -2$. נפח אף פעם לא שלילי.' },
          { value: 'noPi', key: 'pi', msg: 'Multiply by $\\pi$.', msgHe: 'כפלו ב-$\\pi$.' },
        ],
      },
      {
        id: 'a', calc: N,
        title: 'The a for a volume of π', titleHe: 'ה-a שעבורו הנפח π',
        input: val('sqrt(ln 2)', '$a =$'),
        line: '$1 - e^{-a^2} = \\tfrac12$: $e^{-a^2} = \\tfrac12$, $a^2 = \\ln 2$, $a = \\sqrt{\\ln 2}$', lineHe: '$1 - e^{-a^2} = \\tfrac12$: $e^{-a^2} = \\tfrac12$, $a^2 = \\ln 2$, $a = \\sqrt{\\ln 2}$',
        hint: 'Divide by $2\\pi$, then take ln of both sides. $\\ln\\tfrac12 = -\\ln 2$.', hintHe: 'חלקו ב-$2\\pi$, ואז הפעילו ln על שני האגפים. $\\ln\\tfrac12 = -\\ln 2$.',
        slips: [
          { value: 'ln 2', key: 'root', msg: 'That is $a^2$. Take the square root.', msgHe: 'זה $a^2$. הוציאו שורש.' },
          { value: 'sqrt(ln 3/2)', key: 'divide', msg: 'Divide both sides by $2\\pi$ first: $1 - e^{-a^2} = \\tfrac12$.', msgHe: 'קודם חלקו את שני האגפים ב-$2\\pi$: $1 - e^{-a^2} = \\tfrac12$.' },
        ],
      },
      {
        calc: N,
        title: 'As a grows, the volume gets close to…', titleHe: 'כש-a גדל, הנפח מתקרב ל...',
        sub: 'Type $\\pi$ as pi.', subHe: 'את $\\pi$ מקלידים pi.',
        input: val('2pi', '$V \\to$'),
        line: '$e^{-a^2} \\to 0$, so $V \\to 2\\pi$',
        hint: 'What does $e^{-a^2}$ do as $a$ grows?', hintHe: 'מה קורה ל-$e^{-a^2}$ כש-$a$ גדל?',
        slips: [
          { value: 'pi', key: 'given', msg: '$\\pi$ is the volume for one value of $a$. Let $a$ grow in your formula.', msgHe: '$\\pi$ הוא הנפח עבור ערך אחד של $a$. תנו ל-$a$ לגדול בנוסחה.' },
          { value: '2', key: 'pi', msg: 'Keep the $\\pi$: check the volume in terms of $a$.', msgHe: 'השאירו את $\\pi$: בדקו את הנפח באמצעות $a$.', step: 'Va' },
        ],
      },
    ],
  },
  {
    id: 'c6', level: 'practice',
    prompt: "$f'(x) = e^{x} + e^{-x}$ and $f(0) = 1$. Find $f(x)$, then the area between the graph of $f'$, the $x$-axis, the $y$-axis and the line $x = \\ln 2$.",
    promptHe: "$f'(x) = e^{x} + e^{-x}$ ו-$f(0) = 1$. מצאו את $f(x)$, ואז את השטח בין הגרף של $f'$, ציר ה-$x$, ציר ה-$y$ והישר $x = \\ln 2$.",
    steps: [
      {
        id: 'F', calc: N,
        title: "An antiderivative of f′(x)", titleHe: "פונקציה קדומה של f′(x)",
        input: anti('e^x - e^(-x)'),
        line: '$f(x) = e^{x} - e^{-x} + C$',
        hint: '$\\int e^{-x}\\,dx = -e^{-x} + C$: divide by $-1$.', hintHe: '$\\int e^{-x}\\,dx = -e^{-x} + C$: מחלקים ב-$-1$.',
        slips: [{ value: 'e^x + e^(-x)', key: 'sign', msg: 'Differentiate $e^{-x}$: you get $-e^{-x}$. The integral of $e^{-x}$ is $-e^{-x}$.', msgHe: 'גזרו את $e^{-x}$: מקבלים $-e^{-x}$. האינטגרל של $e^{-x}$ הוא $-e^{-x}$.' }],
      },
      {
        id: 'f', calc: N,
        title: 'Find f(x)', titleHe: 'מצאו את f(x)',
        sub: 'Use $f(0) = 1$ to find the number.', subHe: 'השתמשו ב-$f(0) = 1$ כדי למצוא את המספר.',
        input: fn('e^x - e^(-x) + 1', '$f(x) =$'),
        line: '$1 - 1 + C = 1$, so $C = 1$', lineHe: '$1 - 1 + C = 1$, ולכן $C = 1$',
        hint: '$e^0 = 1$.', hintHe: '$e^0 = 1$.',
        slips: [{ value: 'e^x - e^(-x)', key: 'noC', msg: 'Then $f(0) = 0$. Add the number that gives 1.', msgHe: 'אז $f(0) = 0$. הוסיפו את המספר שנותן 1.' }],
      },
      {
        calc: N,
        title: "The area under the graph of f′", titleHe: "השטח מתחת לגרף של f′",
        sub: "$f'$ is positive everywhere, so the area is the change in $f$.", subHe: "$f'$ חיובית בכל מקום, ולכן השטח הוא השינוי ב-$f$.",
        input: val('3/2', S),
        line: '$S = f(\\ln 2) - f(0) = \\left(2 - \\tfrac12 + 1\\right) - 1 = \\tfrac32$',
        hint: '$\\displaystyle\\int_0^{\\ln 2} f\'(x)\\,dx = f(\\ln 2) - f(0)$. $e^{-\\ln 2} = \\tfrac12$.', hintHe: '$\\displaystyle\\int_0^{\\ln 2} f\'(x)\\,dx = f(\\ln 2) - f(0)$. $e^{-\\ln 2} = \\tfrac12$.',
        slips: [
          { value: '5/2', key: 'fa', msg: 'That is $f(\\ln 2)$. Take away $f(0) = 1$.', msgHe: 'זה $f(\\ln 2)$. חסרו את $f(0) = 1$.' },
          { value: '1/2', key: 'sign', msg: 'Check the antiderivative: the integral of $e^{-x}$ is $-e^{-x}$.', msgHe: 'בדקו את הפונקציה הקדומה: האינטגרל של $e^{-x}$ הוא $-e^{-x}$.', step: 'F' },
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
  title: 'Bagrut challenge',
  titleHe: 'אתגר בגרות',
  items: items.map(keyed),
};
