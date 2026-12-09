// Year 12 Maths · Unit 5 · Volumes, played by the step engine (unit/src/stepPractice).
// Six volumes of revolution around the x-axis, each with its live graph: the region is drawn
// to scale, and once the student has set the slice up (squared y, or chosen which curve is
// farther from the axis) the region turns into its solid in 3D (SpinSolid), with a slice to
// move along it: a disc of radius y, or a ring between the two curves. Bowen, 10 December
// 2026: "so they could understand how the volume of revolutions work".
//   v1 a fourth root (a power function): a disc
//   v2 √x and x/2: where they meet, which is outside, R² − r² (never (R − r)²)
//   v3 eˣ and e⁻ˣ up to x = 1: a ring with e
//   v4 2/x and the line 3 − x: a ring with a power of x
//   v5 x^(−3/4) from 1 to k: the volume in terms of k, k from the volume, the limit
//   v6 √(ln x): "show that (x ln x − x)′ = ln x", then the volume
//
// Every expression and value is TYPED (input type 'calc'), any correct form right, π typed
// as pi. Each slip is a real wrong answer: y not squared, the power squared instead of
// doubled, (R − r)², π left out, F at the lower end not taken away.
// NOTHING GIVEN AWAY (Bowen, 30 November 2026): titles and subs say what to do; the method
// is in the Hint; the solid appears only once the slice is set up.
// CALCULATOR OR NOT: every step is exact (No calculator).
// English and Hebrew; the Hebrew keeps every expression inside $…$.

const opt = (id, text, textHe) => ({ id, text, textHe: textHe ?? text });
const N = false;
const fn = (answer, before, extra = {}) => ({ type: 'calc', kind: 'fn', answer, before, ...extra });
const anti = (answer, before = '$F(x) =$') => ({ type: 'calc', kind: 'anti', answer, before, after: '$+\\ C$' });
const val = (answer, before) => ({ type: 'calc', kind: 'value', answer, before });
const list = (answer, before = '$x =$') => ({ type: 'calc', kind: 'list', answer, before });
const choice = (options, answer) => ({ type: 'choice', options, answer, shuffle: true });
const Y2 = '$y^2 =$';
const RING = '$R^2 - r^2 =$';
const V = '$V =$';
const PI = { sub: 'Exactly: type $\\pi$ as pi.', subHe: 'בדיוק: את $\\pi$ מקלידים pi.' };
const POWER = { sub: 'Type a root as a power: ∛x is x^(1/3).', subHe: 'הקלידו שורש כחזקה: ∛x הוא x^(1/3).' };
const COMMAS = { sub: 'Separate values with commas.', subHe: 'הפרידו ערכים בפסיקים.' };
const SQUARE_HINT = { hint: 'Square each radius, then subtract: the slice is a ring.', hintHe: 'העלו כל רדיוס בריבוע, ואז חסרו: החתך הוא טבעת.' };

const items = [
  {
    id: 'v1', level: 'focus',
    prompt: 'The curve $y = \\sqrt[4]{x}$, $0 \\le x \\le 4$, turns around the $x$-axis. Find the volume of the solid.',
    promptHe: 'העקומה $y = \\sqrt[4]{x}$, $0 \\le x \\le 4$, מסתובבת סביב ציר ה-$x$. מצאו את נפח הגוף.',
    graph: {
      view: { x: [-0.5, 4.7], y: [-0.4, 1.9] },
      fns: { f: 'x^(1/4)' },
      layers: [
        { kind: 'curve', fn: 'f', label: 'y = ∜x', labelAt: '3.2' },
        { kind: 'vline', x: '4', label: 'x = 4' },
        { kind: 'region', top: 'f', bottom: 'axis', from: '0', to: '4' },
        { kind: 'solid', outer: 'f', from: '0', to: '4', outerLabel: 'y = ∜x', at: 'sq' },
      ],
    },
    steps: [
      {
        id: 'sq', calc: N,
        title: 'Square y', titleHe: 'העלו את y בריבוע',
        ...POWER,
        input: fn('x^(1/2)', Y2),
        line: '$y^2 = \\left(x^{1/4}\\right)^2 = x^{1/2}$',
        hint: '$\\sqrt[4]{x} = x^{1/4}$, and squaring doubles the power.', hintHe: '$\\sqrt[4]{x} = x^{1/4}$, והעלאה בריבוע מכפילה את החזקה ב-2.',
        slips: [
          { value: 'x^(1/16)', key: 'power', msg: 'Squaring doubles the power: $\\left(x^{1/4}\\right)^2 = x^{2/4}$.', msgHe: 'העלאה בריבוע מכפילה את החזקה: $\\left(x^{1/4}\\right)^2 = x^{2/4}$.' },
          { value: 'x^(1/4)', key: 'nosq', msg: 'That is $y$. Square it.', msgHe: 'זה $y$. העלו אותו בריבוע.' },
        ],
      },
      {
        id: 'F', calc: N,
        title: 'Integrate y²', titleHe: 'מצאו אינטגרל של y²',
        input: anti('2x^(3/2)/3'),
        line: '$\\displaystyle\\int x^{1/2}\\,dx = \\dfrac{x^{3/2}}{3/2} = \\dfrac{2}{3}x^{3/2} + C$',
        hint: 'Add 1 to the power, then divide by the new power.', hintHe: 'מוסיפים 1 לחזקה, ואז מחלקים בחזקה החדשה.',
        slips: [
          { value: 'x^(-1/2)/2', key: 'deriv', msg: 'That is the derivative. Add 1 to the power instead.', msgHe: 'זו הנגזרת. הוסיפו 1 לחזקה במקום.' },
          { value: '3x^(3/2)/2', key: 'divide', msg: 'Divide by the new power $\\tfrac32$: that is times $\\tfrac23$.', msgHe: 'מחלקים בחזקה החדשה $\\tfrac32$: כלומר כופלים ב-$\\tfrac23$.' },
        ],
      },
      {
        id: 'V', calc: N,
        title: 'The volume', titleHe: 'הנפח',
        ...PI,
        input: val('16pi/3', V),
        line: '$V = \\pi\\left[\\tfrac23 x^{3/2}\\right]_0^4 = \\pi \\cdot \\tfrac23 \\cdot 8 = \\dfrac{16\\pi}{3}$',
        hint: '$V = \\pi\\left(F(4) - F(0)\\right)$, and $4^{3/2} = 8$.', hintHe: '$V = \\pi\\left(F(4) - F(0)\\right)$, ו-$4^{3/2} = 8$.',
        slips: [{ value: '16/3', key: 'pi', msg: 'Multiply by $\\pi$.', msgHe: 'כפלו ב-$\\pi$.' }],
      },
    ],
  },
  {
    id: 'v2', level: 'focus',
    prompt: 'The region between $y = \\sqrt{x}$ and $y = \\dfrac{x}{2}$ turns around the $x$-axis. Find the volume of the solid.',
    promptHe: 'התחום בין $y = \\sqrt{x}$ ל-$y = \\dfrac{x}{2}$ מסתובב סביב ציר ה-$x$. מצאו את נפח הגוף.',
    graph: {
      view: { x: [-0.5, 4.9], y: [-0.5, 2.7] },
      fns: { f: 'sqrt(x)', g: 'x/2' },
      layers: [
        { kind: 'curve', fn: 'f', label: 'y = √x', labelAt: '0.7' },
        { kind: 'curve', fn: 'g', label: 'y = x/2', labelAt: '2.6', labelBelow: true },
        { kind: 'point', on: 'f', x: '4', label: '(4, 2)', at: 'meet', pos: 'left' },
        { kind: 'region', top: 'f', bottom: 'g', from: '0', to: '4', at: 'meet' },
        { kind: 'solid', outer: 'f', inner: 'g', from: '0', to: '4', outerLabel: 'y = √x', innerLabel: 'y = x/2', at: 'outer' },
      ],
    },
    steps: [
      {
        id: 'meet', calc: N,
        title: 'Where the curves meet', titleHe: 'איפה העקומות נפגשות',
        ...COMMAS,
        input: list('0, 4'),
        line: '$\\sqrt{x} = \\dfrac{x}{2}$: $4x = x^2$, $x = 0$ or $x = 4$', lineHe: '$\\sqrt{x} = \\dfrac{x}{2}$: $4x = x^2$, $x = 0$ או $x = 4$',
        hint: 'Square both sides, then factorise. Never divide by $x$.', hintHe: 'העלו את שני האגפים בריבוע, ואז פרקו לגורמים. אף פעם לא מחלקים ב-$x$.',
        slips: [{ value: '4', key: 'zero', msg: 'Dividing by $x$ lost a solution: $x = 0$ works too.', msgHe: 'החלוקה ב-$x$ איבדה פתרון: גם $x = 0$ מתאים.' }],
      },
      {
        id: 'outer', calc: N,
        title: 'Which curve is farther from the axis?', titleHe: 'איזו עקומה רחוקה יותר מהציר?',
        input: choice([opt('root', '$y = \\sqrt{x}$'), opt('half', '$y = \\dfrac{x}{2}$')], 'root'),
        line: 'For $0 < x < 4$: $\\sqrt{x} > \\dfrac{x}{2}$, so $R = \\sqrt{x}$ and $r = \\dfrac{x}{2}$', lineHe: 'עבור $0 < x < 4$: $\\sqrt{x} > \\dfrac{x}{2}$, ולכן $R = \\sqrt{x}$ ו-$r = \\dfrac{x}{2}$',
        hint: 'Compare them at $x = 1$.', hintHe: 'השוו ביניהן ב-$x = 1$.',
        slips: [{ value: 'half', key: 'outer', msg: 'At $x = 1$: $\\sqrt{1} = 1$ and $\\tfrac12$.', msgHe: 'ב-$x = 1$: $\\sqrt{1} = 1$ ו-$\\tfrac12$.' }],
      },
      {
        id: 'int', calc: N,
        title: 'Square each radius and subtract', titleHe: 'העלו כל רדיוס בריבוע וחסרו',
        input: fn('x - x^2/4', RING),
        line: '$R^2 - r^2 = x - \\dfrac{x^2}{4}$',
        ...SQUARE_HINT,
        slips: [
          { value: 'x - x^(3/2) + x^2/4', key: 'diff', msg: 'That is $(R - r)^2$. A slice is a ring: $R^2 - r^2$.', msgHe: 'זה $(R - r)^2$. חתך הוא טבעת: $R^2 - r^2$.' },
          { value: 'sqrt(x) - x/2', key: 'nosq', msg: 'Square each radius.', msgHe: 'העלו כל רדיוס בריבוע.' },
        ],
      },
      {
        id: 'F', calc: N,
        title: 'An antiderivative', titleHe: 'פונקציה קדומה',
        input: anti('x^2/2 - x^3/12'),
        line: '$F(x) = \\dfrac{x^2}{2} - \\dfrac{x^3}{12}$',
        hint: 'Term by term: $\\displaystyle\\int x^n\\,dx = \\dfrac{x^{n + 1}}{n + 1} + C$.', hintHe: 'איבר אחרי איבר: $\\displaystyle\\int x^n\\,dx = \\dfrac{x^{n + 1}}{n + 1} + C$.',
        slips: [{ value: 'x^2/2 - x^3/4', key: 'divide', msg: 'The integral of $\\dfrac{x^2}{4}$ is $\\dfrac{x^3}{12}$: divide by 3 as well.', msgHe: 'האינטגרל של $\\dfrac{x^2}{4}$ הוא $\\dfrac{x^3}{12}$: חלקו גם ב-3.' }],
      },
      {
        id: 'V', calc: N,
        title: 'The volume', titleHe: 'הנפח',
        ...PI,
        input: val('8pi/3', V),
        line: '$V = \\pi\\left(8 - \\dfrac{16}{3}\\right) = \\dfrac{8\\pi}{3}$',
        hint: '$V = \\pi\\left(F(4) - F(0)\\right)$.', hintHe: '$V = \\pi\\left(F(4) - F(0)\\right)$.',
        slips: [
          { value: '8/3', key: 'pi', msg: 'Multiply by $\\pi$.', msgHe: 'כפלו ב-$\\pi$.' },
          { value: '8pi/15', key: 'diff', msg: 'That comes from $(R - r)^2$. Check the slice.', msgHe: 'זה יוצא מ-$(R - r)^2$. בדקו את החתך.', step: 'int' },
        ],
      },
    ],
  },
  {
    id: 'v3', level: 'focus',
    prompt: 'The region bounded by $y = e^{x}$, $y = e^{-x}$ and the line $x = 1$ turns around the $x$-axis. Find the volume of the solid.',
    promptHe: 'התחום המוגבל על ידי $y = e^{x}$, $y = e^{-x}$ והישר $x = 1$ מסתובב סביב ציר ה-$x$. מצאו את נפח הגוף.',
    graph: {
      view: { x: [-0.7, 1.45], y: [-0.4, 3.2] },
      fns: { f: 'e^x', g: 'e^(-x)' },
      layers: [
        { kind: 'curve', fn: 'f', label: 'y = eˣ', labelAt: '0.75' },
        { kind: 'curve', fn: 'g', label: 'y = e⁻ˣ', labelAt: '1.1', labelBelow: true },
        { kind: 'vline', x: '1', label: 'x = 1' },
        { kind: 'point', on: 'f', x: '0', label: '(0, 1)', at: 'meet', pos: 'left' },
        { kind: 'region', top: 'f', bottom: 'g', from: '0', to: '1', at: 'meet' },
        { kind: 'solid', outer: 'f', inner: 'g', from: '0', to: '1', outerLabel: 'y = eˣ', innerLabel: 'y = e⁻ˣ', at: 'int' },
      ],
    },
    steps: [
      {
        id: 'meet', calc: N,
        title: 'Where the curves meet', titleHe: 'איפה העקומות נפגשות',
        input: list('0'),
        line: '$e^{x} = e^{-x}$: $x = -x$, $x = 0$',
        hint: 'Two powers of $e$ are equal when their powers are.', hintHe: 'שתי חזקות של $e$ שוות כשהמעריכים שווים.',
        slips: [{ value: '1', key: 'line', msg: '$x = 1$ is the given line. Where are the two curves equal?', msgHe: '$x = 1$ הוא הישר הנתון. איפה שתי העקומות שוות?' }],
      },
      {
        id: 'int', calc: N,
        title: 'Square each radius and subtract', titleHe: 'העלו כל רדיוס בריבוע וחסרו',
        sub: 'The curve farther from the axis first.', subHe: 'קודם העקומה הרחוקה יותר מהציר.',
        input: fn('e^(2x) - e^(-2x)', RING),
        line: '$R^2 - r^2 = e^{2x} - e^{-2x}$',
        ...SQUARE_HINT,
        slips: [
          { value: 'e^(x^2) - e^(-x^2)', key: 'power', msg: '$\\left(e^{x}\\right)^2 = e^{2x}$: double the power.', msgHe: '$\\left(e^{x}\\right)^2 = e^{2x}$: מכפילים את החזקה ב-2.' },
          { value: '(e^x - e^(-x))^2', key: 'diff', msg: 'That is $(R - r)^2$. A slice is a ring: $R^2 - r^2$.', msgHe: 'זה $(R - r)^2$. חתך הוא טבעת: $R^2 - r^2$.' },
        ],
      },
      {
        id: 'F', calc: N,
        title: 'An antiderivative', titleHe: 'פונקציה קדומה',
        input: anti('e^(2x)/2 + e^(-2x)/2'),
        line: '$F(x) = \\dfrac{e^{2x}}{2} + \\dfrac{e^{-2x}}{2}$',
        hint: 'Divide each by the number in front of $x$: $2$ and $-2$.', hintHe: 'חלקו כל אחד במספר שלפני $x$: $2$ ו-$-2$.',
        slips: [{ value: 'e^(2x)/2 - e^(-2x)/2', key: 'sign', msg: 'The integral of $-e^{-2x}$ is $+\\dfrac{e^{-2x}}{2}$: dividing by $-2$ changes the sign.', msgHe: 'האינטגרל של $-e^{-2x}$ הוא $+\\dfrac{e^{-2x}}{2}$: החלוקה ב-$-2$ מחליפה סימן.' }],
      },
      {
        id: 'V', calc: N,
        title: 'The volume', titleHe: 'הנפח',
        ...PI,
        input: val('pi(e^2 + e^(-2) - 2)/2', V),
        line: '$V = \\pi\\left(\\dfrac{e^2 + e^{-2}}{2} - 1\\right) = \\dfrac{\\pi}{2}\\left(e^2 + \\dfrac{1}{e^2} - 2\\right)$',
        hint: '$V = \\pi\\left(F(1) - F(0)\\right)$, and $F(0) = 1$.', hintHe: '$V = \\pi\\left(F(1) - F(0)\\right)$, ו-$F(0) = 1$.',
        slips: [
          { value: 'pi(e^2 + e^(-2))/2', key: 'fa', msg: 'Take away $F(0) = \\tfrac12 + \\tfrac12 = 1$.', msgHe: 'חסרו את $F(0) = \\tfrac12 + \\tfrac12 = 1$.' },
          { value: '(e^2 + e^(-2) - 2)/2', key: 'pi', msg: 'Multiply by $\\pi$.', msgHe: 'כפלו ב-$\\pi$.' },
        ],
      },
    ],
  },
  {
    id: 'v4', level: 'focus',
    prompt: 'The region between $y = \\dfrac{2}{x}$ and the line $y = 3 - x$ turns around the $x$-axis. Find the volume of the solid.',
    promptHe: 'התחום בין $y = \\dfrac{2}{x}$ לישר $y = 3 - x$ מסתובב סביב ציר ה-$x$. מצאו את נפח הגוף.',
    graph: {
      view: { x: [-0.3, 3.4], y: [-0.4, 3.4] },
      fns: { f: '2/x', g: '3 - x' },
      layers: [
        { kind: 'curve', fn: 'f', label: 'y = 2/x', labelAt: '0.75' },
        { kind: 'curve', fn: 'g', label: 'y = 3 − x', labelAt: '2.7' },
        { kind: 'point', on: 'f', x: '1', label: '(1, 2)', at: 'meet', pos: 'right' },
        { kind: 'point', on: 'f', x: '2', label: '(2, 1)', at: 'meet', pos: 'right' },
        { kind: 'region', top: 'g', bottom: 'f', from: '1', to: '2', at: 'meet' },
        { kind: 'solid', outer: 'g', inner: 'f', from: '1', to: '2', outerLabel: 'y = 3 − x', innerLabel: 'y = 2/x', at: 'outer' },
      ],
    },
    steps: [
      {
        id: 'meet', calc: N,
        title: 'Where the curve and the line meet', titleHe: 'איפה העקומה והישר נפגשים',
        ...COMMAS,
        input: list('1, 2'),
        line: '$\\dfrac{2}{x} = 3 - x$: $x^2 - 3x + 2 = 0$, $x = 1$ or $x = 2$', lineHe: '$\\dfrac{2}{x} = 3 - x$: $x^2 - 3x + 2 = 0$, $x = 1$ או $x = 2$',
        hint: 'Multiply both sides by $x$ and solve the quadratic.', hintHe: 'כפלו את שני האגפים ב-$x$ ופתרו את המשוואה הריבועית.',
        slips: [{ value: '-1, -2', key: 'sign', msg: 'Check the signs: $x^2 - 3x + 2 = (x - 1)(x - 2)$.', msgHe: 'בדקו את הסימנים: $x^2 - 3x + 2 = (x - 1)(x - 2)$.' }],
      },
      {
        id: 'outer', calc: N,
        title: 'Which is farther from the axis?', titleHe: 'מה רחוק יותר מהציר?',
        input: choice([opt('line', 'The line $y = 3 - x$', 'הישר $y = 3 - x$'), opt('curve', 'The curve $y = \\dfrac{2}{x}$', 'העקומה $y = \\dfrac{2}{x}$')], 'line'),
        line: 'At $x = 1.5$: $3 - 1.5 = 1.5 > \\dfrac{2}{1.5}$, so $R = 3 - x$ and $r = \\dfrac{2}{x}$', lineHe: 'ב-$x = 1.5$: $3 - 1.5 = 1.5 > \\dfrac{2}{1.5}$, ולכן $R = 3 - x$ ו-$r = \\dfrac{2}{x}$',
        hint: 'Compare them at a point between the meeting points, like $x = 1.5$.', hintHe: 'השוו ביניהם בנקודה בין נקודות המפגש, למשל $x = 1.5$.',
        slips: [{ value: 'curve', key: 'outer', msg: 'At $x = 1.5$ the line is at $1.5$ and the curve at $\\tfrac43$.', msgHe: 'ב-$x = 1.5$ הישר בגובה $1.5$ והעקומה בגובה $\\tfrac43$.' }],
      },
      {
        id: 'int', calc: N,
        title: 'Square each radius and subtract', titleHe: 'העלו כל רדיוס בריבוע וחסרו',
        input: fn('(3 - x)^2 - 4/x^2', RING),
        line: '$R^2 - r^2 = (3 - x)^2 - \\dfrac{4}{x^2}$',
        ...SQUARE_HINT,
        slips: [
          { value: '(3 - x - 2/x)^2', key: 'diff', msg: 'That is $(R - r)^2$. A slice is a ring: $R^2 - r^2$.', msgHe: 'זה $(R - r)^2$. חתך הוא טבעת: $R^2 - r^2$.' },
          { value: '(3 - x)^2 - 2/x^2', key: 'top', msg: '$\\left(\\dfrac{2}{x}\\right)^2 = \\dfrac{4}{x^2}$: square the top too.', msgHe: '$\\left(\\dfrac{2}{x}\\right)^2 = \\dfrac{4}{x^2}$: העלו בריבוע גם את המונה.' },
        ],
      },
      {
        id: 'F', calc: N,
        title: 'An antiderivative', titleHe: 'פונקציה קדומה',
        input: anti('-(3 - x)^3/3 + 4/x'),
        line: '$F(x) = -\\dfrac{(3 - x)^3}{3} + \\dfrac{4}{x}$',
        hint: 'The inside $3 - x$ has derivative $-1$. And $\\dfrac{4}{x^2} = 4x^{-2}$.', hintHe: 'לביטוי הפנימי $3 - x$ יש נגזרת $-1$. ו-$\\dfrac{4}{x^2} = 4x^{-2}$.',
        slips: [
          { value: '(3 - x)^3/3 + 4/x', key: 'inside', msg: 'The inside $3 - x$ has derivative $-1$: divide by it.', msgHe: 'לביטוי הפנימי $3 - x$ יש נגזרת $-1$: חלקו בה.' },
          { value: '-(3 - x)^3/3 - 4/x', key: 'sign', msg: '$\\displaystyle\\int -\\dfrac{4}{x^2}\\,dx = \\dfrac{4}{x} + C$: two minuses make a plus.', msgHe: '$\\displaystyle\\int -\\dfrac{4}{x^2}\\,dx = \\dfrac{4}{x} + C$: שני מינוסים נותנים פלוס.' },
        ],
      },
      {
        id: 'V', calc: N,
        title: 'The volume', titleHe: 'הנפח',
        ...PI,
        input: val('pi/3', V),
        line: '$V = \\pi\\left(F(2) - F(1)\\right) = \\pi\\left(\\tfrac53 - \\tfrac43\\right) = \\dfrac{\\pi}{3}$',
        hint: '$F(2) = -\\tfrac13 + 2$ and $F(1) = -\\tfrac83 + 4$.', hintHe: '$F(2) = -\\tfrac13 + 2$ ו-$F(1) = -\\tfrac83 + 4$.',
        slips: [
          { value: '1/3', key: 'pi', msg: 'Multiply by $\\pi$.', msgHe: 'כפלו ב-$\\pi$.' },
          { value: '-pi/3', key: 'order', msg: 'A volume is never negative: $F(2) - F(1)$, the top end first.', msgHe: 'נפח אף פעם לא שלילי: $F(2) - F(1)$, קודם הקצה העליון.' },
        ],
      },
    ],
  },
  {
    id: 'v5', level: 'focus',
    prompt: 'The curve $y = \\dfrac{1}{\\sqrt[4]{x^3}}$, $1 \\le x \\le k$, where $k > 1$, turns around the $x$-axis. Find the volume in terms of $k$, the value of $k$ for which the volume is $\\pi$, and what the volume gets close to as $k$ grows.',
    promptHe: 'העקומה $y = \\dfrac{1}{\\sqrt[4]{x^3}}$, $1 \\le x \\le k$, כאשר $k > 1$, מסתובבת סביב ציר ה-$x$. מצאו את הנפח באמצעות $k$, את הערך של $k$ שעבורו הנפח הוא $\\pi$, ולאיזה ערך הנפח מתקרב כש-$k$ גדל.',
    graph: {
      view: { x: [-0.3, 6.4], y: [-0.25, 1.45] },
      fns: { f: 'x^(-3/4)' },
      layers: [
        { kind: 'curve', fn: 'f', label: 'y = 1/∜(x³)', labelAt: '5.2' },
        { kind: 'vline', x: '1', label: 'x = 1' },
        { kind: 'vline', x: '4', label: 'x = 4', at: 'k' },
        { kind: 'region', top: 'f', bottom: 'axis', from: '1', to: '4', at: 'k' },
        { kind: 'solid', outer: 'f', from: '1', to: '4', outerLabel: 'y = x^(−3/4)', at: 'k' },
      ],
    },
    steps: [
      {
        id: 'sq', calc: N,
        title: 'Square y', titleHe: 'העלו את y בריבוע',
        ...POWER,
        input: fn('x^(-3/2)', Y2),
        line: '$y = x^{-3/4}$, so $y^2 = x^{-3/2}$', lineHe: '$y = x^{-3/4}$, ולכן $y^2 = x^{-3/2}$',
        hint: '$\\dfrac{1}{\\sqrt[4]{x^3}} = x^{-3/4}$. Squaring doubles the power.', hintHe: '$\\dfrac{1}{\\sqrt[4]{x^3}} = x^{-3/4}$. העלאה בריבוע מכפילה את החזקה ב-2.',
        slips: [{ value: 'x^(-9/16)', key: 'power', msg: 'Squaring doubles the power: it does not square it.', msgHe: 'העלאה בריבוע מכפילה את החזקה ב-2: היא לא מעלה אותה בריבוע.' }],
      },
      {
        id: 'F', calc: N,
        title: 'Integrate y²', titleHe: 'מצאו אינטגרל של y²',
        input: anti('-2x^(-1/2)'),
        line: '$\\displaystyle\\int x^{-3/2}\\,dx = \\dfrac{x^{-1/2}}{-1/2} = -\\dfrac{2}{\\sqrt{x}} + C$',
        hint: 'Add 1 to the power: $-\\tfrac32 + 1 = -\\tfrac12$. Then divide by it.', hintHe: 'מוסיפים 1 לחזקה: $-\\tfrac32 + 1 = -\\tfrac12$. ואז מחלקים בה.',
        slips: [{ value: '2x^(-1/2)', key: 'sign', msg: 'The new power is $-\\tfrac12$: dividing by it gives a minus.', msgHe: 'החזקה החדשה היא $-\\tfrac12$: החלוקה בה נותנת מינוס.' }],
      },
      {
        id: 'Vk', calc: N,
        title: 'The volume in terms of k', titleHe: 'הנפח באמצעות k',
        ...PI,
        input: fn('2pi(1 - 1/sqrt(k))', '$V(k) =$', { v: 'k' }),
        line: '$V = \\pi\\left[-\\dfrac{2}{\\sqrt{x}}\\right]_1^k = 2\\pi\\left(1 - \\dfrac{1}{\\sqrt{k}}\\right)$',
        hint: '$V = \\pi\\left(F(k) - F(1)\\right)$, and $F(1) = -2$.', hintHe: '$V = \\pi\\left(F(k) - F(1)\\right)$, ו-$F(1) = -2$.',
        slips: [
          { value: '-2pi/sqrt(k)', key: 'fa', msg: 'Take away $F(1) = -2$. A volume is never negative.', msgHe: 'חסרו את $F(1) = -2$. נפח אף פעם לא שלילי.' },
          { value: '2(1 - 1/sqrt(k))', key: 'pi', msg: 'Multiply by $\\pi$.', msgHe: 'כפלו ב-$\\pi$.' },
        ],
      },
      {
        id: 'k', calc: N,
        title: 'The k for a volume of π', titleHe: 'ה-k שעבורו הנפח π',
        input: val('4', '$k =$'),
        line: '$2\\left(1 - \\dfrac{1}{\\sqrt{k}}\\right) = 1$: $\\dfrac{1}{\\sqrt{k}} = \\tfrac12$, $k = 4$',
        hint: 'Divide both sides by $\\pi$ first.', hintHe: 'קודם חלקו את שני האגפים ב-$\\pi$.',
        slips: [{ value: '2', key: 'root', msg: 'That is $\\sqrt{k}$. Square it.', msgHe: 'זה $\\sqrt{k}$. העלו בריבוע.' }],
      },
      {
        id: 'lim', calc: N,
        title: 'As k grows, the volume gets close to…', titleHe: 'כש-k גדל, הנפח מתקרב ל...',
        sub: 'Type $\\pi$ as pi.', subHe: 'את $\\pi$ מקלידים pi.',
        input: val('2pi', '$V \\to$'),
        line: '$\\dfrac{1}{\\sqrt{k}} \\to 0$, so $V \\to 2\\pi$', lineHe: '$\\dfrac{1}{\\sqrt{k}} \\to 0$, ולכן $V \\to 2\\pi$',
        hint: 'What does $\\dfrac{1}{\\sqrt{k}}$ do as $k$ grows?', hintHe: 'מה קורה ל-$\\dfrac{1}{\\sqrt{k}}$ כש-$k$ גדל?',
        slips: [
          { value: 'pi', key: 'given', msg: '$\\pi$ is the volume for one value of $k$. Let $k$ grow in your formula.', msgHe: '$\\pi$ הוא הנפח עבור ערך אחד של $k$. תנו ל-$k$ לגדול בנוסחה.' },
          { value: '2', key: 'pi', msg: 'Keep the $\\pi$.', msgHe: 'השאירו את $\\pi$.' },
        ],
      },
    ],
  },
  {
    id: 'v6', level: 'focus',
    prompt: "The curve $y = \\sqrt{\\ln x}$, $1 \\le x \\le e^2$, turns around the $x$-axis. Show that $(x\\ln x - x)' = \\ln x$, then find the volume of the solid.",
    promptHe: "העקומה $y = \\sqrt{\\ln x}$, $1 \\le x \\le e^2$, מסתובבת סביב ציר ה-$x$. הראו ש-$(x\\ln x - x)' = \\ln x$, ואז מצאו את נפח הגוף.",
    graph: {
      view: { x: [-0.4, 8.2], y: [-0.35, 1.9] },
      fns: { f: 'sqrt(ln x)' },
      layers: [
        { kind: 'curve', fn: 'f', label: 'y = √(ln x)', labelAt: '4.6' },
        { kind: 'vline', x: 'e^2', label: 'x = e²' },
        { kind: 'region', top: 'f', bottom: 'axis', from: '1', to: 'e^2' },
        { kind: 'solid', outer: 'f', from: '1', to: 'e^2', outerLabel: 'y = √(ln x)', at: 'sq' },
      ],
    },
    steps: [
      {
        id: 'sq', calc: N,
        title: 'Square y', titleHe: 'העלו את y בריבוע',
        input: fn('ln x', Y2),
        line: '$y^2 = \\ln x$',
        hint: 'Squaring a square root undoes it.', hintHe: 'העלאה בריבוע מבטלת שורש ריבועי.',
        slips: [{ value: '(ln x)^2', key: 'square', msg: 'Square $\\sqrt{\\ln x}$, not $\\ln x$: the root goes.', msgHe: 'מעלים בריבוע את $\\sqrt{\\ln x}$, לא את $\\ln x$: השורש נעלם.' }],
      },
      {
        id: 'show', calc: N,
        title: 'Show that the derivative is ln x', titleHe: 'הראו שהנגזרת היא ln x',
        sub: 'Which working shows it?', subHe: 'איזו דרך מראה את זה?',
        input: choice([
          opt('right', "$(x\\ln x - x)' = 1 \\cdot \\ln x + x \\cdot \\dfrac{1}{x} - 1$"),
          opt('apart', "$(x\\ln x - x)' = 1 \\cdot \\dfrac{1}{x} - 1$"),
          opt('drop', "$(x\\ln x - x)' = \\ln x + x - 1$"),
        ], 'right'),
        line: "$(x\\ln x - x)' = \\ln x + 1 - 1 = \\ln x$",
        hint: 'Use the product rule on $x\\ln x$.', hintHe: 'השתמשו בנגזרת של מכפלה על $x\\ln x$.',
        slips: [
          { value: 'apart', key: 'prod', msg: "Each factor is differentiated in turn: $(uv)' = u'v + uv'$.", msgHe: "כל גורם נגזר בתורו: $(uv)' = u'v + uv'$." },
          { value: 'drop', key: 'deriv', msg: 'The second part is $x$ times the derivative of $\\ln x$, which is $\\dfrac{1}{x}$.', msgHe: 'החלק השני הוא $x$ כפול הנגזרת של $\\ln x$, שהיא $\\dfrac{1}{x}$.' },
        ],
      },
      {
        id: 'V', calc: N,
        title: 'The volume', titleHe: 'הנפח',
        ...PI,
        input: val('pi(e^2 + 1)', V),
        line: '$V = \\pi\\left[x\\ln x - x\\right]_1^{e^2} = \\pi\\left((2e^2 - e^2) - (0 - 1)\\right) = \\pi\\left(e^2 + 1\\right)$',
        hint: '$V = \\pi\\displaystyle\\int_1^{e^2} \\ln x\\,dx$: use the antiderivative you showed. $\\ln e^2 = 2$.', hintHe: '$V = \\pi\\displaystyle\\int_1^{e^2} \\ln x\\,dx$: השתמשו בפונקציה הקדומה שהראיתם. $\\ln e^2 = 2$.',
        slips: [
          { value: 'pi(e^2 - 1)', key: 'fa', msg: 'At $x = 1$: $1 \\cdot 0 - 1 = -1$. Taking it away adds 1.', msgHe: 'ב-$x = 1$: $1 \\cdot 0 - 1 = -1$. החיסור שלו מוסיף 1.' },
          { value: 'e^2 + 1', key: 'pi', msg: 'Multiply by $\\pi$.', msgHe: 'כפלו ב-$\\pi$.' },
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
  title: 'Volumes',
  titleHe: 'נפחים',
  roomy: true,
  items: items.map(keyed),
};
