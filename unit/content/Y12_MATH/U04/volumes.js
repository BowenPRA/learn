// Year 12 Maths · Unit 4 · Volumes, played by the step engine (unit/src/stepPractice).
// Six volumes of revolution around the x-axis, V = π∫y² dx, with e and 1/x curves: y² first
// (where the square is the trap), then the integral, then the volume. Two focus, two
// practice, two challenge: a region between a curve and a line (π∫(f² − g²), not π∫(f − g)²)
// and a curve with a parameter found from its volume.
//
// Every expression and exact value is TYPED (input type 'calc'): any correct form is right,
// checked by utils/calcExpr.js, π typed as pi. Each slip is a real wrong answer (y not
// squared, the power squared instead of doubled, the middle term of a square lost, π left
// out, F(a) not taken away), recognised in any form.
// CALCULATOR OR NOT: every step is exact (No calculator) except two, each a volume to 2
// decimal places (calc: true, a typed number), as a Bagrut part sometimes asks.
// NOTHING GIVEN AWAY (Bowen, 30 November 2026): titles and subs say what to do; the method
// is in the Hint. English and Hebrew; the Hebrew keeps every expression inside $…$.

const opt = (id, text, textHe) => ({ id, text, textHe: textHe ?? text });
const N = false;
const C = true;
const fn = (answer, before) => ({ type: 'calc', kind: 'fn', answer, before });
const anti = (answer, before = '$F(x) =$') => ({ type: 'calc', kind: 'anti', answer, before, after: '$+\\ C$' });
const val = (answer, before) => ({ type: 'calc', kind: 'value', answer, before });
const choice = (options, answer) => ({ type: 'choice', options, answer, shuffle: true });
const Y2 = '$y^2 =$';
const V = '$V =$';
const PI_SUB = { sub: 'Exactly: type $\\pi$ as pi.', subHe: 'בדיוק: את $\\pi$ מקלידים pi.' };

const items = [
  {
    id: 'v1', level: 'focus',
    prompt: 'The curve $y = e^{x/2}$, $0 \\le x \\le 2$, turns around the $x$-axis. Find the volume.',
    promptHe: 'העקומה $y = e^{x/2}$, $0 \\le x \\le 2$, מסתובבת סביב ציר ה-$x$. מצאו את הנפח.',
    steps: [
      {
        id: 'sq', calc: N,
        title: 'Square y', titleHe: 'העלו את y בריבוע',
        input: fn('e^x', Y2),
        line: '$y^2 = \\left(e^{x/2}\\right)^2 = e^{x}$',
        hint: '$\\left(e^{a}\\right)^2 = e^{2a}$: double the power.', hintHe: '$\\left(e^{a}\\right)^2 = e^{2a}$: מכפילים את החזקה ב-2.',
        slips: [{ value: 'e^(x^2/4)', key: 'power', msg: 'Square the whole of $y$, not the power: $\\left(e^{a}\\right)^2 = e^{2a}$.', msgHe: 'מעלים בריבוע את כל $y$, לא את החזקה: $\\left(e^{a}\\right)^2 = e^{2a}$.' }],
      },
      {
        calc: N,
        title: 'The volume', titleHe: 'הנפח',
        ...PI_SUB,
        input: val('pi(e^2 - 1)', V),
        line: '$V = \\pi\\displaystyle\\int_0^2 e^{x}\\,dx = \\pi\\left(e^2 - 1\\right)$',
        hint: '$V = \\pi\\displaystyle\\int_a^b y^2\\,dx$, then $F(2) - F(0)$.', hintHe: '$V = \\pi\\displaystyle\\int_a^b y^2\\,dx$, ואז $F(2) - F(0)$.',
        slips: [
          { value: 'e^2 - 1', key: 'pi', msg: 'Multiply by $\\pi$: $V = \\pi\\int y^2\\,dx$.', msgHe: 'כפלו ב-$\\pi$: $V = \\pi\\int y^2\\,dx$.' },
          { value: 'pi e^2', key: 'fa', msg: 'Take away $F(0) = e^0 = 1$.', msgHe: 'חסרו את $F(0) = e^0 = 1$.' },
          { value: '2pi(e - 1)', key: 'noSquare', msg: 'That uses $y$, not $y^2$.', msgHe: 'זה משתמש ב-$y$, לא ב-$y^2$.', step: 'sq' },
        ],
      },
    ],
  },
  {
    id: 'v2', level: 'focus',
    prompt: 'The curve $y = \\dfrac{1}{\\sqrt{x + 1}}$, $0 \\le x \\le 3$, turns around the $x$-axis. Find the volume.',
    promptHe: 'העקומה $y = \\dfrac{1}{\\sqrt{x + 1}}$, $0 \\le x \\le 3$, מסתובבת סביב ציר ה-$x$. מצאו את הנפח.',
    steps: [
      {
        id: 'sq', calc: N,
        title: 'Square y', titleHe: 'העלו את y בריבוע',
        input: fn('1/(x + 1)', Y2),
        line: '$y^2 = \\dfrac{1}{x + 1}$',
        hint: 'Squaring a square root undoes it.', hintHe: 'העלאה בריבוע מבטלת שורש.',
        slips: [{ value: '1/(x + 1)^2', key: 'twice', msg: '$\\left(\\sqrt{x + 1}\\right)^2 = x + 1$: the root is gone, no square is left.', msgHe: '$\\left(\\sqrt{x + 1}\\right)^2 = x + 1$: השורש נעלם, ולא נשאר ריבוע.' }],
      },
      {
        id: 'F', calc: N,
        title: 'Integrate y²', titleHe: 'מצאו אינטגרל של y²',
        input: anti('ln(x + 1)'),
        line: '$\\displaystyle\\int \\dfrac{1}{x + 1}\\,dx = \\ln(x + 1) + C$',
        hint: '$\\int \\dfrac{1}{ax + b}\\,dx = \\dfrac{1}{a}\\ln|ax + b| + C$.', hintHe: '$\\int \\dfrac{1}{ax + b}\\,dx = \\dfrac{1}{a}\\ln|ax + b| + C$.',
        slips: [{ value: '-1/(x + 1)^2', key: 'deriv', msg: 'That is the derivative. The integral of $\\dfrac{1}{\\ldots}$ is a log.', msgHe: 'זו הנגזרת. האינטגרל של $\\dfrac{1}{\\ldots}$ הוא לוג.' }],
      },
      {
        calc: N,
        title: 'The volume', titleHe: 'הנפח',
        ...PI_SUB,
        input: val('pi ln 4', V),
        line: '$V = \\pi(\\ln 4 - \\ln 1) = \\pi\\ln 4$',
        hint: '$V = \\pi\\left(F(3) - F(0)\\right)$.', hintHe: '$V = \\pi\\left(F(3) - F(0)\\right)$.',
        slips: [
          { value: 'ln 4', key: 'pi', msg: 'Multiply by $\\pi$.', msgHe: 'כפלו ב-$\\pi$.' },
          { value: 'pi ln 3', key: 'end', msg: 'At $x = 3$ the inside is $3 + 1 = 4$.', msgHe: 'ב-$x = 3$ הביטוי בפנים הוא $3 + 1 = 4$.' },
        ],
      },
    ],
  },
  {
    id: 'v3', level: 'practice',
    prompt: 'The curve $y = e^{x} + e^{-x}$, $0 \\le x \\le \\ln 2$, turns around the $x$-axis. Find the volume.',
    promptHe: 'העקומה $y = e^{x} + e^{-x}$, $0 \\le x \\le \\ln 2$, מסתובבת סביב ציר ה-$x$. מצאו את הנפח.',
    steps: [
      {
        id: 'sq', calc: N,
        title: 'Square y', titleHe: 'העלו את y בריבוע',
        input: fn('e^(2x) + 2 + e^(-2x)', Y2),
        line: '$y^2 = e^{2x} + 2 + e^{-2x}$',
        hint: '$(a + b)^2 = a^2 + 2ab + b^2$, and $e^{x} \\cdot e^{-x} = 1$.', hintHe: '$(a + b)^2 = a^2 + 2ab + b^2$, ו-$e^{x} \\cdot e^{-x} = 1$.',
        slips: [
          { value: 'e^(2x) + e^(-2x)', key: 'middle', msg: 'There is a middle term: $2 \\cdot e^{x} \\cdot e^{-x} = 2$.', msgHe: 'יש איבר אמצעי: $2 \\cdot e^{x} \\cdot e^{-x} = 2$.' },
          { value: 'e^(x^2) + 2 + e^(-x^2)', key: 'power', msg: '$\\left(e^{x}\\right)^2 = e^{2x}$: double the power, do not square it.', msgHe: '$\\left(e^{x}\\right)^2 = e^{2x}$: מכפילים את החזקה ב-2, לא מעלים אותה בריבוע.' },
        ],
      },
      {
        calc: N,
        title: 'The volume', titleHe: 'הנפח',
        ...PI_SUB,
        input: val('pi(15/8 + 2ln 2)', V),
        line: '$V = \\pi\\left[\\dfrac{e^{2x}}{2} + 2x - \\dfrac{e^{-2x}}{2}\\right]_0^{\\ln 2} = \\pi\\left(\\dfrac{15}{8} + 2\\ln 2\\right)$',
        hint: 'Integrate term by term: divide each $e^{\\pm 2x}$ by $\\pm 2$. $e^{2\\ln 2} = 4$.', hintHe: 'מבצעים אינטגרל איבר אחרי איבר: מחלקים כל $e^{\\pm 2x}$ ב-$\\pm 2$. $e^{2\\ln 2} = 4$.',
        slips: [
          { value: 'pi(15/8)', key: 'middle', msg: 'The middle term 2 is missing from $y^2$.', msgHe: 'האיבר האמצעי 2 חסר ב-$y^2$.', step: 'sq' },
          { value: '15/8 + 2ln 2', key: 'pi', msg: 'Multiply by $\\pi$.', msgHe: 'כפלו ב-$\\pi$.' },
        ],
      },
    ],
  },
  {
    id: 'v4', level: 'practice',
    prompt: 'The curve $y = \\dfrac{2}{\\sqrt{2x + 1}}$, $0 \\le x \\le 4$, turns around the $x$-axis. Find the volume exactly, then to 2 decimal places.',
    promptHe: 'העקומה $y = \\dfrac{2}{\\sqrt{2x + 1}}$, $0 \\le x \\le 4$, מסתובבת סביב ציר ה-$x$. מצאו את הנפח בדיוק, ואז בדיוק של 2 ספרות אחרי הנקודה העשרונית.',
    steps: [
      {
        id: 'sq', calc: N,
        title: 'Square y', titleHe: 'העלו את y בריבוע',
        input: fn('4/(2x + 1)', Y2),
        line: '$y^2 = \\dfrac{4}{2x + 1}$',
        hint: 'Square the top and the bottom.', hintHe: 'מעלים בריבוע את המונה ואת המכנה.',
        slips: [{ value: '2/(2x + 1)', key: 'top', msg: 'Square the 2 on top as well.', msgHe: 'העלו בריבוע גם את ה-2 שבמונה.' }],
      },
      {
        id: 'exact', calc: N,
        title: 'The exact volume', titleHe: 'הנפח המדויק',
        ...PI_SUB,
        input: val('4pi ln 3', V),
        line: '$V = \\pi\\left[2\\ln(2x + 1)\\right]_0^4 = 2\\pi\\ln 9 = 4\\pi\\ln 3$',
        hint: '$\\int \\dfrac{4}{2x + 1}\\,dx = 2\\ln(2x + 1) + C$: divide by the 2 in front of $x$.', hintHe: '$\\int \\dfrac{4}{2x + 1}\\,dx = 2\\ln(2x + 1) + C$: מחלקים ב-2 שלפני $x$.',
        slips: [
          { value: '8pi ln 3', key: 'noDiv', msg: 'Divide by the 2 in front of $x$.', msgHe: 'חלקו ב-2 שלפני $x$.' },
          { value: '4ln 3', key: 'pi', msg: 'Multiply by $\\pi$.', msgHe: 'כפלו ב-$\\pi$.' },
        ],
      },
      {
        calc: C,
        title: 'Now to 2 decimal places', titleHe: 'עכשיו בדיוק של 2 ספרות אחרי הנקודה',
        input: { type: 'number', before: '$V \\approx$', answer: '13.81', tol: 0.005 },
        line: '$V \\approx 13.81$',
        hint: 'Use the calculator on your exact answer.', hintHe: 'חשבו את התשובה המדויקת במחשבון.',
        slips: [{ value: '27.61', key: 'noDiv', msg: 'Check the exact volume: divide by the 2 in front of $x$.', msgHe: 'בדקו את הנפח המדויק: מחלקים ב-2 שלפני $x$.', step: 'exact' }],
      },
    ],
  },
  {
    id: 'v5', level: 'challenge',
    prompt: 'The region between $y = e^{x}$ and $y = 1$, for $0 \\le x \\le \\ln 3$, turns around the $x$-axis. Find the volume.',
    promptHe: 'התחום בין $y = e^{x}$ ל-$y = 1$, עבור $0 \\le x \\le \\ln 3$, מסתובב סביב ציר ה-$x$. מצאו את הנפח.',
    steps: [
      {
        id: 'set', calc: N,
        title: 'Which integral is the volume?', titleHe: 'איזה אינטגרל הוא הנפח?',
        sub: 'The solid has a hole: the line $y = 1$ turns too.', subHe: 'בגוף יש חור: גם הישר $y = 1$ מסתובב.',
        input: choice([
          opt('right', '$\\pi\\displaystyle\\int_0^{\\ln 3}\\left(e^{2x} - 1\\right)dx$'),
          opt('square', '$\\pi\\displaystyle\\int_0^{\\ln 3}\\left(e^{x} - 1\\right)^2 dx$'),
          opt('flat', '$\\pi\\displaystyle\\int_0^{\\ln 3}\\left(e^{x} - 1\\right)dx$'),
        ], 'right'),
        line: '$V = \\pi\\displaystyle\\int_0^{\\ln 3}\\left(\\left(e^{x}\\right)^2 - 1^2\\right)dx$',
        hint: 'The big solid minus the hole: $\\pi\\int f^2\\,dx - \\pi\\int g^2\\,dx$.', hintHe: 'הגוף הגדול פחות החור: $\\pi\\int f^2\\,dx - \\pi\\int g^2\\,dx$.',
        slips: [
          { value: 'square', key: 'square', msg: 'Square each curve, then subtract: $f^2 - g^2$, not $(f - g)^2$.', msgHe: 'מעלים בריבוע כל עקומה, ואז מחסרים: $f^2 - g^2$, לא $(f - g)^2$.' },
          { value: 'flat', key: 'flat', msg: 'A volume needs the squares: $V = \\pi\\int y^2\\,dx$.', msgHe: 'נפח צריך ריבועים: $V = \\pi\\int y^2\\,dx$.' },
        ],
      },
      {
        calc: N,
        title: 'The volume', titleHe: 'הנפח',
        ...PI_SUB,
        input: val('pi(4 - ln 3)', V),
        line: '$V = \\pi\\left[\\dfrac{e^{2x}}{2} - x\\right]_0^{\\ln 3} = \\pi\\left(\\dfrac{9}{2} - \\ln 3 - \\dfrac{1}{2}\\right) = \\pi(4 - \\ln 3)$',
        hint: '$e^{2\\ln 3} = 9$. Take away $F(0)$.', hintHe: '$e^{2\\ln 3} = 9$. חסרו את $F(0)$.',
        slips: [
          { value: 'pi ln 3', key: 'square', msg: 'That is $\\pi\\int(e^{x} - 1)^2\\,dx$: the hole is taken away after squaring.', msgHe: 'זה $\\pi\\int(e^{x} - 1)^2\\,dx$: את החור מחסרים אחרי ההעלאה בריבוע.', step: 'set' },
          { value: 'pi(9/2 - ln 3)', key: 'fa', msg: 'Take away $F(0) = \\dfrac{1}{2}$.', msgHe: 'חסרו את $F(0) = \\dfrac{1}{2}$.' },
        ],
      },
    ],
  },
  {
    id: 'v6', level: 'challenge',
    prompt: 'The curve $y = \\dfrac{1}{\\sqrt{x + a}}$, $0 \\le x \\le 2$, where $a > 0$, turns around the $x$-axis. The volume is $\\pi\\ln 2$. Find $a$, then the volume when $a = 1$ to 2 decimal places.',
    promptHe: 'העקומה $y = \\dfrac{1}{\\sqrt{x + a}}$, $0 \\le x \\le 2$, כאשר $a > 0$, מסתובבת סביב ציר ה-$x$. הנפח הוא $\\pi\\ln 2$. מצאו את $a$, ואז את הנפח כאשר $a = 1$ בדיוק של 2 ספרות אחרי הנקודה העשרונית.',
    steps: [
      {
        id: 'Va', calc: N,
        title: 'The volume in terms of a', titleHe: 'הנפח באמצעות a',
        input: choice([
          opt('right', '$\\pi\\ln\\dfrac{2 + a}{a}$'),
          opt('top', '$\\pi\\ln(2 + a)$'),
          opt('noSquare', '$2\\pi\\left(\\sqrt{2 + a} - \\sqrt{a}\\right)$'),
        ], 'right'),
        line: '$V = \\pi\\left[\\ln(x + a)\\right]_0^2 = \\pi\\ln\\dfrac{2 + a}{a}$',
        hint: '$y^2 = \\dfrac{1}{x + a}$, and $\\ln p - \\ln q = \\ln\\dfrac{p}{q}$.', hintHe: '$y^2 = \\dfrac{1}{x + a}$, ו-$\\ln p - \\ln q = \\ln\\dfrac{p}{q}$.',
        slips: [
          { value: 'top', key: 'fa', msg: 'Take away $F(0) = \\ln a$: $a$ is not 1.', msgHe: 'חסרו את $F(0) = \\ln a$: $a$ הוא לא 1.' },
          { value: 'noSquare', key: 'noSquare', msg: 'That integrates $y$. Square it first.', msgHe: 'זה מבצע אינטגרל על $y$. קודם העלו בריבוע.' },
        ],
      },
      {
        id: 'a', calc: N,
        title: 'Find a', titleHe: 'מצאו את a',
        input: val('2', '$a =$'),
        line: '$\\dfrac{2 + a}{a} = 2$, so $2 + a = 2a$ and $a = 2$', lineHe: '$\\dfrac{2 + a}{a} = 2$, ולכן $2 + a = 2a$ ו-$a = 2$',
        hint: 'Two lns are equal when their insides are.', hintHe: 'שני לוגים שווים כשהביטויים שבתוכם שווים.',
        slips: [{ value: '0', key: 'fa', msg: '$a > 0$. Take away $F(0) = \\ln a$ in the volume.', msgHe: '$a > 0$. חסרו את $F(0) = \\ln a$ בנפח.', step: 'Va' }],
      },
      {
        calc: C,
        title: 'The volume when a = 1', titleHe: 'הנפח כאשר a = 1',
        sub: 'To 2 decimal places.', subHe: 'בדיוק של 2 ספרות אחרי הנקודה העשרונית.',
        input: { type: 'number', before: '$V \\approx$', answer: '3.45', tol: 0.005 },
        line: '$V = \\pi\\ln 3 \\approx 3.45$',
        hint: 'Put 1 for $a$ into the volume in terms of $a$, then use the calculator.', hintHe: 'הציבו 1 במקום $a$ בנפח באמצעות $a$, ואז השתמשו במחשבון.',
        slips: [
          { value: '1.10', key: 'pi', msg: 'Multiply by $\\pi$.', msgHe: 'כפלו ב-$\\pi$.' },
          { value: '2.18', key: 'given', msg: 'That is the volume for the $a$ you found. Put in 1 instead.', msgHe: 'זה הנפח עבור ה-$a$ שמצאתם. הציבו 1 במקומו.', step: 'Va' },
        ],
      },
    ],
  },
];

// Slip keys are made unique per step (s1.pi, s2.pi) for the class report.
const keyed = (item) => ({
  ...item,
  steps: item.steps.map((s, i) => ({ ...s, slips: (s.slips || []).map((sl) => ({ ...sl, key: `s${i + 1}.${sl.key}` })) })),
});

export default {
  title: 'Volumes',
  titleHe: 'נפחים',
  items: items.map(keyed),
};
