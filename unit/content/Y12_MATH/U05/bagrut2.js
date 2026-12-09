// Year 12 Maths · Unit 5 · Bagrut questions 2, played by the step engine (unit/src/stepPractice).
// Four whole questions on the parts of the Bagrut chapter Units 1-4 did not reach: power
// functions with fraction powers ("growth and decay, power functions, exponential and log
// functions" is the chapter's name on questionnaire 035582), a volume between a curve and its
// tangent, and a question given through the graph of f′. As in Bagrut questions 1, every part
// is a step, in order, and the live graph (utils/liveGraph.js) fills in as it is answered;
// a volume's solid turns in 3D once its slice is set up.
//   p1 ∛x(8 − x): where it meets the axis, f′ with powers, the maximum, how the graph leaves
//      the origin (a vertical tangent), an antiderivative, the area
//   p2 √x(3 − x): f′, the maximum, the region turned: y², an antiderivative, the volume
//   p3 e^(x/2) and its tangent at x = 2 (through the origin): which is outside, R² − r², the volume
//   p4 the graph of f′ = 1 − 4/x²: where f has its minimum, f from a point, the area under f′
//      as the change in f
// New functions and numbers, inspired by the kind of question the Bagrut asks; none is copied.
//
// NOTHING GIVEN AWAY (Bowen, 30 November 2026): titles and subs say what to find; the method
// is in the Hint. Roots are typed as powers: ∛x is x^(1/3).
// CALCULATOR OR NOT: every step is exact (No calculator).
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
const V = '$V =$';
const PI = { sub: 'Exactly: type $\\pi$ as pi.', subHe: 'בדיוק: את $\\pi$ מקלידים pi.' };
const POWER = { sub: 'Type a root as a power: $\\sqrt[3]{x}$ is x^(1/3).', subHe: 'הקלידו שורש כחזקה: $\\sqrt[3]{x}$ הוא x^(1/3).' };
const COMMAS = { sub: 'Separate values with commas.', subHe: 'הפרידו ערכים בפסיקים.' };
const VIOLET = '#7c3aed';
const BLUE = '#1d4ed8';

const items = [
  {
    id: 'p1', level: 'focus',
    prompt: "Given $f(x) = \\sqrt[3]{x}\\,(8 - x)$ for $x \\ge 0$. Find where its graph meets the $x$-axis, $f'(x)$, and the extreme point of $f$ and its type. How does the graph leave the origin? Then find the area between the graph of $f$ and the $x$-axis.",
    promptHe: "נתונה $f(x) = \\sqrt[3]{x}\\,(8 - x)$ עבור $x \\ge 0$. מצאו איפה הגרף שלה חותך את ציר ה-$x$, את $f'(x)$, ואת נקודת הקיצון של $f$ ואת סוגה. איך הגרף יוצא מראשית הצירים? אחר כך מצאו את השטח בין הגרף של $f$ לציר ה-$x$.",
    graph: {
      view: { x: [-0.7, 9.3], y: [-1.3, 9.2] },
      fns: { f: 'x^(1/3)(8 - x)' },
      layers: [
        { kind: 'point', on: 'f', x: '0', label: '(0, 0)', at: 'cut', pos: 'right' },
        { kind: 'point', on: 'f', x: '8', label: '(8, 0)', at: 'cut', pos: 'above' },
        { kind: 'point', on: 'f', x: '2', label: 'max (2, 6∛2)', at: 'max', pos: 'above' },
        { kind: 'curve', fn: 'f', label: 'y = f(x)', labelAt: '6.6', at: 'vert' },
        { kind: 'region', top: 'f', bottom: 'axis', from: '0', to: '8', labelAt: '4', label: 'S', value: { text: 'S = 288/7', at: 'S' }, at: 'vert' },
      ],
    },
    steps: [
      {
        id: 'cut', calc: N,
        title: 'Where the graph meets the x-axis', titleHe: 'איפה הגרף חותך את ציר x',
        ...COMMAS,
        input: list('0, 8'),
        line: '$\\sqrt[3]{x}\\,(8 - x) = 0$: $x = 0$ or $x = 8$', lineHe: '$\\sqrt[3]{x}\\,(8 - x) = 0$: $x = 0$ או $x = 8$',
        hint: 'A product is 0 when one of its factors is.', hintHe: 'מכפלה מתאפסת כשאחד הגורמים שלה מתאפס.',
        slips: [{ value: '8', key: 'zero', msg: '$\\sqrt[3]{x} = 0$ gives a second point.', msgHe: '$\\sqrt[3]{x} = 0$ נותן נקודה שנייה.' }],
      },
      {
        id: 'd', calc: N,
        title: "Find f′(x)", titleHe: "מצאו את f′(x)",
        ...POWER,
        input: fn('(8 - 4x)/(3x^(2/3))', D),
        line: "$f(x) = 8x^{1/3} - x^{4/3}$, $f'(x) = \\tfrac83 x^{-2/3} - \\tfrac43 x^{1/3} = \\dfrac{8 - 4x}{3x^{2/3}}$",
        hint: "Multiply out: $f(x) = 8x^{1/3} - x^{4/3}$. Then $(x^r)' = rx^{r - 1}$.", hintHe: "פתחו סוגריים: $f(x) = 8x^{1/3} - x^{4/3}$. אחר כך $(x^r)' = rx^{r - 1}$.",
        slips: [
          { value: '(8 - x)/(3x^(2/3))', key: 'prod', msg: 'Differentiate $(8 - x)$ as well: product rule, or multiply out first.', msgHe: 'גזרו גם את $(8 - x)$: נגזרת של מכפלה, או קודם פתחו סוגריים.' },
          { value: '8/(3x^(2/3)) - x^(1/3)', key: 'power', msg: "$\\left(x^{4/3}\\right)' = \\tfrac43 x^{1/3}$: the power comes down.", msgHe: "$\\left(x^{4/3}\\right)' = \\tfrac43 x^{1/3}$: החזקה יורדת למטה." },
        ],
      },
      {
        id: 'zero', calc: N,
        title: "Solve f′(x) = 0", titleHe: "פתרו f′(x) = 0",
        input: list('2'),
        line: '$8 - 4x = 0$: $x = 2$',
        hint: 'A fraction is 0 where its top is, and its bottom is not.', hintHe: 'שבר מתאפס איפה שהמונה מתאפס והמכנה לא.',
        slips: [{ value: '0, 2', key: 'bottom', msg: "At $x = 0$ the bottom of $f'(x)$ is 0: $f'(0)$ does not exist.", msgHe: "ב-$x = 0$ המכנה של $f'(x)$ מתאפס: $f'(0)$ לא קיימת." }],
      },
      {
        id: 'max', calc: N,
        title: 'The extreme point and its type', titleHe: 'נקודת הקיצון וסוגה',
        input: choice([
          opt('max', 'max $\\left(2, 6\\sqrt[3]{2}\\right)$', 'מקסימום $\\left(2, 6\\sqrt[3]{2}\\right)$'),
          opt('min', 'min $\\left(2, 6\\sqrt[3]{2}\\right)$', 'מינימום $\\left(2, 6\\sqrt[3]{2}\\right)$'),
          opt('six', 'max $(2, 6)$', 'מקסימום $(2, 6)$'),
        ], 'max'),
        line: "$f'$: $+$ then $-$; $f(2) = \\sqrt[3]{2} \\cdot 6$. max $\\left(2, 6\\sqrt[3]{2}\\right)$", lineHe: "$f'$: $+$ ואז $-$; $f(2) = \\sqrt[3]{2} \\cdot 6$. מקסימום $\\left(2, 6\\sqrt[3]{2}\\right)$",
        hint: "Try $x = 1$ and $x = 8$ in $f'(x)$.", hintHe: "נסו $x = 1$ ו-$x = 8$ ב-$f'(x)$.",
        slips: [
          { value: 'min', key: 'type', msg: "$f'(1) > 0$ and $f'(8) < 0$: up, then down.", msgHe: "$f'(1) > 0$ ו-$f'(8) < 0$: עולה, ואז יורדת." },
          { value: 'six', key: 'root', msg: '$f(2) = \\sqrt[3]{2}\\,(8 - 2)$: keep the root.', msgHe: '$f(2) = \\sqrt[3]{2}\\,(8 - 2)$: השאירו את השורש.' },
        ],
      },
      {
        id: 'vert', calc: N,
        title: 'How does the graph leave the origin?', titleHe: 'איך הגרף יוצא מראשית הצירים?',
        input: choice([
          opt('up', "Straight up: $f'(x) \\to \\infty$ as $x \\to 0^+$", "ישר למעלה: $f'(x) \\to \\infty$ כש-$x \\to 0^+$"),
          opt('flat', "Flat: $f'(0) = 0$", "שטוח: $f'(0) = 0$"),
          opt('eight', 'At a slope of 8', 'בשיפוע 8'),
        ], 'up'),
        line: "$f'(x) = \\dfrac{8 - 4x}{3x^{2/3}}$: the top goes to 8 and the bottom to 0, so the tangent at the origin is vertical", lineHe: "$f'(x) = \\dfrac{8 - 4x}{3x^{2/3}}$: המונה שואף ל-8 והמכנה ל-0, ולכן המשיק בראשית אנכי",
        hint: "What happens to the top and to the bottom of $f'(x)$ as $x \\to 0^+$?", hintHe: "מה קורה למונה ולמכנה של $f'(x)$ כש-$x \\to 0^+$?",
        slips: [
          { value: 'flat', key: 'flat', msg: "As $x \\to 0^+$ the bottom of $f'(x)$ goes to 0 and the top to 8.", msgHe: "כש-$x \\to 0^+$ המכנה של $f'(x)$ שואף ל-0 והמונה ל-8." },
          { value: 'eight', key: 'top', msg: "8 is only the top. Divided by a bottom that goes to 0, $f'(x)$ grows without limit.", msgHe: "8 הוא רק המונה. כשמחלקים במכנה ששואף ל-0, $f'(x)$ גדלה בלי גבול." },
        ],
      },
      {
        id: 'F', calc: N,
        title: 'An antiderivative of f', titleHe: 'פונקציה קדומה של f',
        ...POWER,
        input: anti('6x^(4/3) - 3x^(7/3)/7'),
        line: '$F(x) = 8 \\cdot \\tfrac34 x^{4/3} - \\tfrac37 x^{7/3} = 6x^{4/3} - \\tfrac37 x^{7/3}$',
        hint: 'Integrate $8x^{1/3} - x^{4/3}$ term by term: add 1 to each power, divide by the new power.', hintHe: 'מצאו אינטגרל של $8x^{1/3} - x^{4/3}$ איבר אחרי איבר: מוסיפים 1 לכל חזקה ומחלקים בחזקה החדשה.',
        slips: [
          { value: '6x^(4/3) - 7x^(7/3)/3', key: 'divide', msg: 'Divide by the new power $\\tfrac73$: that is times $\\tfrac37$.', msgHe: 'מחלקים בחזקה החדשה $\\tfrac73$: כלומר כופלים ב-$\\tfrac37$.' },
          { value: '(8 - 4x)/(3x^(2/3))', key: 'deriv', msg: "That is $f'(x)$. Integrate $f$.", msgHe: "זו $f'(x)$. מצאו אינטגרל של $f$." },
        ],
      },
      {
        id: 'S', calc: N,
        title: 'The area', titleHe: 'השטח',
        sub: 'Exactly, as a fraction.', subHe: 'בדיוק, כשבר.',
        input: val('288/7', S),
        line: '$S = F(8) - F(0) = 6 \\cdot 16 - \\tfrac37 \\cdot 128 = \\dfrac{288}{7}$',
        hint: '$\\sqrt[3]{8} = 2$, so $8^{4/3} = 16$ and $8^{7/3} = 128$.', hintHe: '$\\sqrt[3]{8} = 2$, ולכן $8^{4/3} = 16$ ו-$8^{7/3} = 128$.',
        slips: [
          { value: '96', key: 'one', msg: 'Both terms: take away $\\tfrac37 \\cdot 128$ too.', msgHe: 'שני האיברים: חסרו גם את $\\tfrac37 \\cdot 128$.' },
          { value: '-288/7', key: 'neg', msg: 'An area is never negative: $F(8) - F(0)$.', msgHe: 'שטח אף פעם לא שלילי: $F(8) - F(0)$.' },
        ],
      },
    ],
  },
  {
    id: 'p2', level: 'focus',
    prompt: 'Given $f(x) = \\sqrt{x}\\,(3 - x)$ for $0 \\le x \\le 3$. Find the extreme point of $f$ and its type. The region between the graph of $f$ and the $x$-axis turns around the $x$-axis: find the volume of the solid.',
    promptHe: 'נתונה $f(x) = \\sqrt{x}\\,(3 - x)$ עבור $0 \\le x \\le 3$. מצאו את נקודת הקיצון של $f$ ואת סוגה. התחום בין הגרף של $f$ לציר ה-$x$ מסתובב סביב ציר ה-$x$: מצאו את נפח הגוף.',
    graph: {
      view: { x: [-0.45, 3.6], y: [-0.5, 2.6] },
      fns: { f: 'sqrt(x)(3 - x)' },
      layers: [
        { kind: 'point', on: 'f', x: '1', label: 'max (1, 2)', at: 'max', pos: 'above' },
        { kind: 'curve', fn: 'f', label: 'y = f(x)', labelAt: '2.45', at: 'max' },
        { kind: 'region', top: 'f', bottom: 'axis', from: '0', to: '3', at: 'max' },
        { kind: 'solid', outer: 'f', from: '0', to: '3', outerLabel: 'y = f(x)', at: 'sq' },
      ],
    },
    steps: [
      {
        id: 'd', calc: N,
        title: "Find f′(x)", titleHe: "מצאו את f′(x)",
        input: fn('(3 - 3x)/(2sqrt(x))', D),
        line: "$f(x) = 3x^{1/2} - x^{3/2}$, $f'(x) = \\tfrac32 x^{-1/2} - \\tfrac32 x^{1/2} = \\dfrac{3 - 3x}{2\\sqrt{x}}$",
        hint: "Multiply out: $f(x) = 3x^{1/2} - x^{3/2}$.", hintHe: "פתחו סוגריים: $f(x) = 3x^{1/2} - x^{3/2}$.",
        slips: [{ value: '(3 - x)/(2sqrt(x))', key: 'prod', msg: 'Differentiate $(3 - x)$ as well: product rule, or multiply out first.', msgHe: 'גזרו גם את $(3 - x)$: נגזרת של מכפלה, או קודם פתחו סוגריים.' }],
      },
      {
        id: 'max', calc: N,
        title: 'The extreme point and its type', titleHe: 'נקודת הקיצון וסוגה',
        input: choice([
          opt('max', 'max $(1, 2)$', 'מקסימום $(1, 2)$'),
          opt('min', 'min $(1, 2)$', 'מינימום $(1, 2)$'),
          opt('end', 'max $(3, 0)$', 'מקסימום $(3, 0)$'),
        ], 'max'),
        line: "$f'(x) = 0$ at $x = 1$; $+$ then $-$; $f(1) = 1 \\cdot 2 = 2$. max $(1, 2)$", lineHe: "$f'(x) = 0$ ב-$x = 1$; $+$ ואז $-$; $f(1) = 1 \\cdot 2 = 2$. מקסימום $(1, 2)$",
        hint: "$f'(x)$ is 0 where its top is. Then check its sign either side.", hintHe: "$f'(x)$ מתאפסת איפה שהמונה מתאפס. אחר כך בדקו את הסימן שלה משני הצדדים.",
        slips: [
          { value: 'min', key: 'type', msg: "$f'\\left(\\tfrac14\\right) > 0$ and $f'(2) < 0$: up, then down.", msgHe: "$f'\\left(\\tfrac14\\right) > 0$ ו-$f'(2) < 0$: עולה, ואז יורדת." },
          { value: 'end', key: 'end', msg: "$(3, 0)$ is an end of the domain, where $f'(3) \\ne 0$. Where is $f'(x) = 0$?", msgHe: "$(3, 0)$ היא קצה תחום ההגדרה, ושם $f'(3) \\ne 0$. איפה $f'(x) = 0$?" },
        ],
      },
      {
        id: 'sq', calc: N,
        title: 'Square y', titleHe: 'העלו את y בריבוע',
        input: fn('x(3 - x)^2', '$y^2 =$'),
        line: '$y^2 = x(3 - x)^2 = 9x - 6x^2 + x^3$',
        hint: 'Square each factor: $\\left(\\sqrt{x}\\right)^2 = x$.', hintHe: 'מעלים בריבוע כל גורם: $\\left(\\sqrt{x}\\right)^2 = x$.',
        slips: [
          { value: 'x(3 - x)', key: 'one', msg: 'Square both factors: $(3 - x)^2$ as well.', msgHe: 'העלו בריבוע את שני הגורמים: גם $(3 - x)^2$.' },
          { value: 'x^2(3 - x)^2', key: 'root', msg: '$\\left(\\sqrt{x}\\right)^2 = x$, not $x^2$.', msgHe: '$\\left(\\sqrt{x}\\right)^2 = x$, לא $x^2$.' },
        ],
      },
      {
        id: 'F', calc: N,
        title: 'Integrate y²', titleHe: 'מצאו אינטגרל של y²',
        sub: 'Multiply it out first.', subHe: 'קודם פתחו סוגריים.',
        input: anti('9x^2/2 - 2x^3 + x^4/4'),
        line: '$\\displaystyle\\int \\left(9x - 6x^2 + x^3\\right)dx = \\dfrac{9x^2}{2} - 2x^3 + \\dfrac{x^4}{4} + C$',
        hint: '$(3 - x)^2 = 9 - 6x + x^2$; then times $x$, then integrate term by term.', hintHe: '$(3 - x)^2 = 9 - 6x + x^2$; אחר כך כפול $x$, ואז אינטגרל איבר אחרי איבר.',
        slips: [{ value: '9x^2/2 - 6x^3 + x^4/4', key: 'divide', msg: 'The integral of $6x^2$ is $2x^3$: divide by 3.', msgHe: 'האינטגרל של $6x^2$ הוא $2x^3$: מחלקים ב-3.' }],
      },
      {
        id: 'V', calc: N,
        title: 'The volume', titleHe: 'הנפח',
        ...PI,
        input: val('27pi/4', V),
        line: '$V = \\pi\\left(\\dfrac{81}{2} - 54 + \\dfrac{81}{4}\\right) = \\dfrac{27\\pi}{4}$',
        hint: '$V = \\pi\\left(F(3) - F(0)\\right)$.', hintHe: '$V = \\pi\\left(F(3) - F(0)\\right)$.',
        slips: [{ value: '27/4', key: 'pi', msg: 'Multiply by $\\pi$.', msgHe: 'כפלו ב-$\\pi$.' }],
      },
    ],
  },
  {
    id: 'p3', level: 'focus',
    prompt: 'Given $f(x) = e^{x/2}$. Find the tangent to its graph at $x = 2$. The region bounded by the graph of $f$, the tangent and the $y$-axis turns around the $x$-axis: find the volume of the solid.',
    promptHe: 'נתונה $f(x) = e^{x/2}$. מצאו את המשיק לגרף שלה ב-$x = 2$. התחום המוגבל על ידי הגרף של $f$, המשיק וציר ה-$y$ מסתובב סביב ציר ה-$x$: מצאו את נפח הגוף.',
    graph: {
      view: { x: [-0.45, 2.7], y: [-0.4, 3.3] },
      fns: { f: 'e^(x/2)', t: 'e x/2' },
      layers: [
        { kind: 'curve', fn: 'f', label: 'y = e^(x/2)', labelAt: '0.55' },
        { kind: 'point', on: 'f', x: '2', label: '(2, e)', at: 'tan', pos: 'left' },
        { kind: 'tangent', on: 'f', x: '2', label: 'tangent', labelAt: '2.45', at: 'tan' },
        { kind: 'region', top: 'f', bottom: 't', from: '0', to: '2', at: 'tan' },
        { kind: 'solid', outer: 'f', inner: 't', from: '0', to: '2', outerLabel: 'y = e^(x/2)', innerLabel: 'tangent', at: 'outer' },
      ],
    },
    steps: [
      {
        id: 'tan', calc: N,
        title: 'The tangent at x = 2', titleHe: 'המשיק ב-x = 2',
        sub: 'Any correct form.', subHe: 'כל צורה נכונה.',
        input: fn('e x/2', '$y =$'),
        line: "$f(2) = e$, $f'(2) = \\tfrac12 e$: $y - e = \\tfrac{e}{2}(x - 2)$, so $y = \\dfrac{e}{2}x$", lineHe: "$f(2) = e$, $f'(2) = \\tfrac12 e$: $y - e = \\tfrac{e}{2}(x - 2)$, ולכן $y = \\dfrac{e}{2}x$",
        hint: "$f'(x) = \\tfrac12 e^{x/2}$. Then $y - f(2) = f'(2)(x - 2)$.", hintHe: "$f'(x) = \\tfrac12 e^{x/2}$. אחר כך $y - f(2) = f'(2)(x - 2)$.",
        slips: [{ value: 'e x', key: 'slope', msg: "$f'(x) = \\tfrac12 e^{x/2}$: the half comes down.", msgHe: "$f'(x) = \\tfrac12 e^{x/2}$: החצי יורד למטה." }],
      },
      {
        id: 'outer', calc: N,
        title: 'Which is farther from the axis?', titleHe: 'מה רחוק יותר מהציר?',
        input: choice([opt('curve', 'The curve $y = e^{x/2}$', 'העקומה $y = e^{x/2}$'), opt('tan', 'The tangent', 'המשיק')], 'curve'),
        line: 'At $x = 0$ the curve is at 1 and the tangent at 0: $R = e^{x/2}$, $r = \\dfrac{e}{2}x$', lineHe: 'ב-$x = 0$ העקומה בגובה 1 והמשיק בגובה 0: $R = e^{x/2}$, $r = \\dfrac{e}{2}x$',
        hint: 'Compare them at $x = 0$.', hintHe: 'השוו ביניהם ב-$x = 0$.',
        slips: [{ value: 'tan', key: 'outer', msg: 'At $x = 0$ the tangent is at 0 and the curve at 1.', msgHe: 'ב-$x = 0$ המשיק בגובה 0 והעקומה בגובה 1.' }],
      },
      {
        id: 'int', calc: N,
        title: 'Square each radius and subtract', titleHe: 'העלו כל רדיוס בריבוע וחסרו',
        input: fn('e^x - e^2x^2/4', '$R^2 - r^2 =$'),
        line: '$R^2 - r^2 = e^{x} - \\dfrac{e^2x^2}{4}$',
        hint: '$\\left(e^{x/2}\\right)^2 = e^{x}$ and $\\left(\\tfrac{e}{2}x\\right)^2 = \\tfrac{e^2}{4}x^2$.', hintHe: '$\\left(e^{x/2}\\right)^2 = e^{x}$ ו-$\\left(\\tfrac{e}{2}x\\right)^2 = \\tfrac{e^2}{4}x^2$.',
        slips: [
          { value: '(e^(x/2) - e x/2)^2', key: 'diff', msg: 'That is $(R - r)^2$. A slice is a ring: $R^2 - r^2$.', msgHe: 'זה $(R - r)^2$. חתך הוא טבעת: $R^2 - r^2$.' },
          { value: 'e^(x^2/4) - e^2x^2/4', key: 'power', msg: '$\\left(e^{x/2}\\right)^2 = e^{x}$: double the power.', msgHe: '$\\left(e^{x/2}\\right)^2 = e^{x}$: מכפילים את החזקה ב-2.' },
        ],
      },
      {
        id: 'F', calc: N,
        title: 'An antiderivative', titleHe: 'פונקציה קדומה',
        input: anti('e^x - e^2x^3/12'),
        line: '$F(x) = e^{x} - \\dfrac{e^2x^3}{12}$',
        hint: '$e^2$ is just a number in front.', hintHe: '$e^2$ הוא סתם מספר שבחוץ.',
        slips: [{ value: 'e^x - e^2x^3/4', key: 'divide', msg: 'The integral of $x^2$ is $\\dfrac{x^3}{3}$: divide by 3 as well.', msgHe: 'האינטגרל של $x^2$ הוא $\\dfrac{x^3}{3}$: חלקו גם ב-3.' }],
      },
      {
        id: 'V', calc: N,
        title: 'The volume', titleHe: 'הנפח',
        ...PI,
        input: val('pi(e^2/3 - 1)', V),
        line: '$V = \\pi\\left(\\left(e^2 - \\dfrac{8e^2}{12}\\right) - 1\\right) = \\pi\\left(\\dfrac{e^2}{3} - 1\\right)$',
        hint: '$V = \\pi\\left(F(2) - F(0)\\right)$, and $F(0) = 1$.', hintHe: '$V = \\pi\\left(F(2) - F(0)\\right)$, ו-$F(0) = 1$.',
        slips: [
          { value: 'pi e^2/3', key: 'fa', msg: 'Take away $F(0) = e^{0} = 1$.', msgHe: 'חסרו את $F(0) = e^{0} = 1$.' },
          { value: 'e^2/3 - 1', key: 'pi', msg: 'Multiply by $\\pi$.', msgHe: 'כפלו ב-$\\pi$.' },
        ],
      },
    ],
  },
  {
    id: 'p4', level: 'focus',
    prompt: "The graph shows $y = f'(x)$, where $f'(x) = 1 - \\dfrac{4}{x^2}$ for $x > 0$. The graph of $f$ passes through $(1, 3)$. Use the graph of $f'$ to find where $f$ has an extreme point and its type. Then find $f(x)$, and the area bounded by the graph of $f'$, the $x$-axis and the line $x = 4$.",
    promptHe: "בגרף מתוארת $y = f'(x)$, כאשר $f'(x) = 1 - \\dfrac{4}{x^2}$ עבור $x > 0$. הגרף של $f$ עובר דרך $(1, 3)$. היעזרו בגרף של $f'$ כדי למצוא איפה יש ל-$f$ נקודת קיצון ומה סוגה. אחר כך מצאו את $f(x)$, ואת השטח המוגבל על ידי הגרף של $f'$, ציר ה-$x$ והישר $x = 4$.",
    graph: {
      view: { x: [-0.3, 5.6], y: [-3.2, 5.2] },
      fns: { d: '1 - 4/x^2', f: 'x + 4/x - 2' },
      layers: [
        { kind: 'curve', fn: 'd', label: "y = f′(x)", labelAt: '5.1', color: BLUE, labelBelow: true },
        { kind: 'vline', x: '4', label: 'x = 4' },
        { kind: 'point', on: 'd', x: '2', label: '(2, 0)', at: 'zero', pos: 'above' },
        { kind: 'region', top: 'd', bottom: 'axis', from: '2', to: '4', labelAt: '3.3', label: 'S', value: { text: 'S = 1', at: 'S' }, at: 'type' },
        { kind: 'curve', fn: 'f', label: 'y = f(x)', labelAt: '4.8', color: VIOLET, at: 'f' },
        { kind: 'point', on: 'f', x: '2', label: 'min (2, 2)', at: 'f', pos: 'above' },
      ],
    },
    steps: [
      {
        id: 'zero', calc: N,
        title: "Where the graph of f′ meets the x-axis", titleHe: "איפה הגרף של f′ חותך את ציר x",
        input: list('2'),
        line: '$1 - \\dfrac{4}{x^2} = 0$: $x^2 = 4$, and $x > 0$, so $x = 2$', lineHe: '$1 - \\dfrac{4}{x^2} = 0$: $x^2 = 4$, ו-$x > 0$, ולכן $x = 2$',
        hint: 'Multiply by $x^2$. Only $x > 0$ is in the domain.', hintHe: 'כפלו ב-$x^2$. רק $x > 0$ בתחום ההגדרה.',
        slips: [
          { value: '-2, 2', key: 'neg', msg: '$x > 0$: $x = -2$ is not in the domain.', msgHe: '$x > 0$: $x = -2$ לא בתחום ההגדרה.' },
          { value: '4', key: 'root', msg: 'That is $x^2$. Take the square root.', msgHe: 'זה $x^2$. הוציאו שורש.' },
        ],
      },
      {
        id: 'type', calc: N,
        title: 'What does f have there?', titleHe: 'מה יש ל-f שם?',
        input: choice([
          opt('min', "A minimum: $f'$ goes from $-$ to $+$", "מינימום: $f'$ עוברת מ-$-$ ל-$+$"),
          opt('max', "A maximum: $f'$ goes from $+$ to $-$", "מקסימום: $f'$ עוברת מ-$+$ ל-$-$"),
          opt('none', 'Neither: $f$ only stops there', 'אף אחד: $f$ רק נעצרת שם'),
        ], 'min'),
        line: "Left of 2, $f' < 0$ ($f$ goes down); right of 2, $f' > 0$ ($f$ goes up): a minimum at $x = 2$", lineHe: "משמאל ל-2, $f' < 0$ ($f$ יורדת); מימין ל-2, $f' > 0$ ($f$ עולה): מינימום ב-$x = 2$",
        hint: "Below the $x$-axis, $f' < 0$: $f$ goes down. Above it, $f$ goes up.", hintHe: "מתחת לציר ה-$x$, $f' < 0$: $f$ יורדת. מעליו, $f$ עולה.",
        slips: [
          { value: 'max', key: 'type', msg: "Read the graph of $f'$: below the axis on the left, above it on the right.", msgHe: "קראו את הגרף של $f'$: מתחת לציר משמאל, מעליו מימין." },
          { value: 'none', key: 'sign', msg: "$f'$ changes sign at $x = 2$: that makes an extreme point.", msgHe: "$f'$ מחליפה סימן ב-$x = 2$: זו נקודת קיצון." },
        ],
      },
      {
        id: 'f', calc: N,
        title: 'Find f(x)', titleHe: 'מצאו את f(x)',
        sub: 'Integrate, then use the point.', subHe: 'מצאו אינטגרל, ואז השתמשו בנקודה.',
        input: fn('x + 4/x - 2', '$f(x) =$'),
        line: '$f(x) = x + \\dfrac{4}{x} + C$; $f(1) = 5 + C = 3$, so $C = -2$', lineHe: '$f(x) = x + \\dfrac{4}{x} + C$; $f(1) = 5 + C = 3$, ולכן $C = -2$',
        hint: '$-\\dfrac{4}{x^2} = -4x^{-2}$, whose integral is $4x^{-1}$.', hintHe: '$-\\dfrac{4}{x^2} = -4x^{-2}$, והאינטגרל שלו הוא $4x^{-1}$.',
        slips: [
          { value: 'x + 4/x', key: 'C', msg: 'Then $f(1) = 5$. Find $C$ so that $f(1) = 3$.', msgHe: 'אז $f(1) = 5$. מצאו $C$ כך ש-$f(1) = 3$.' },
          { value: 'x - 4/x + 6', key: 'sign', msg: '$\\displaystyle\\int -\\dfrac{4}{x^2}\\,dx = +\\dfrac{4}{x} + C$: two minuses make a plus.', msgHe: '$\\displaystyle\\int -\\dfrac{4}{x^2}\\,dx = +\\dfrac{4}{x} + C$: שני מינוסים נותנים פלוס.' },
        ],
      },
      {
        id: 'S', calc: N,
        title: "The area under the graph of f′", titleHe: "השטח מתחת לגרף של f′",
        input: val('1', S),
        line: "$S = \\displaystyle\\int_2^4 f'(x)\\,dx = f(4) - f(2) = 3 - 2 = 1$",
        hint: "The region runs from where $f'$ meets the axis to $x = 4$. The area under $f'$ is the change in $f$.", hintHe: "התחום מתחיל איפה ש-$f'$ חותכת את הציר ונגמר ב-$x = 4$. השטח מתחת ל-$f'$ הוא השינוי ב-$f$.",
        slips: [
          { value: '3', key: 'fa', msg: 'That is $f(4)$. Take away $f(2) = 2$.', msgHe: 'זה $f(4)$. חסרו את $f(2) = 2$.' },
          { value: '2', key: 'from1', msg: 'Start where $f\'$ meets the $x$-axis, not at $x = 1$.', msgHe: 'מתחילים איפה ש-$f\'$ חותכת את ציר ה-$x$, לא ב-$x = 1$.' },
        ],
      },
    ],
  },
];

const keyed = (item) => ({
  ...item,
  steps: item.steps.map((s, i) => ({ ...s, slips: (s.slips || []).map((sl) => ({ ...sl, key: `s${i + 1}.${sl.key}` })) })),
});

export default {
  title: 'Bagrut questions 2',
  titleHe: 'שאלות בגרות 2',
  roomy: true,
  items: items.map(keyed),
};
