// Year 12 Maths · Unit 4 · Integrate, played by the step engine (unit/src/stepPractice).
// Ten integrals with e, other bases and ln: e to a linear power, 1/(ax + b), aˣ, f′/f, a
// square to expand, a fraction to split, f′/f with eˣ, f·f′ with ln x, f from f′ and a
// point, and an exact definite integral. Four focus items (each part asked), four practice
// items, two challenge items (the final answer first; the parts open on a mistake).
//
// Every antiderivative is TYPED (input type 'calc', kind 'anti'): any antiderivative is
// right, with or without + C, checked by utils/calcExpr.js by differentiating it; ln(x − 3)
// where ln|x − 3| is wanted is a nudge, not a try. Each slip is a real wrong answer (the
// derivative taken instead, the number in front of x not divided by, the half lost, the top
// and the bottom integrated on their own), recognised in any form.
//
// NOTHING GIVEN AWAY (Bowen, 30 November 2026): a step's title and sub say what to do, never
// the result. The method is in the Hint. No calculator anywhere in this set.
// English and Hebrew; the Hebrew keeps every expression inside $…$. Check: checkStepPractice.

const opt = (id, text, textHe) => ({ id, text, textHe: textHe ?? text });
const N = false;
const anti = (answer, before = '$F(x) =$') => ({ type: 'calc', kind: 'anti', answer, before, after: '$+\\ C$' });
const fn = (answer, before) => ({ type: 'calc', kind: 'fn', answer, before });
const val = (answer, before) => ({ type: 'calc', kind: 'value', answer, before });
const choice = (options, answer) => ({ type: 'choice', options, answer, shuffle: true });

const items = [
  {
    id: 'i1', level: 'focus',
    prompt: 'Find $\\displaystyle\\int e^{5x - 2}\\,dx$.', promptHe: 'מצאו את $\\displaystyle\\int e^{5x - 2}\\,dx$.',
    steps: [
      {
        id: 'div', calc: N,
        title: 'What do you divide by?', titleHe: 'במה מחלקים?',
        input: choice([opt('five', '$5$'), opt('power', '$5x - 2$'), opt('minus', '$-2$')], 'five'),
        line: 'Divide by 5, the number in front of $x$.', lineHe: 'מחלקים ב-5, המספר שלפני $x$.',
        hint: '$\\int e^{ax + b}\\,dx = \\dfrac{1}{a}e^{ax + b} + C$.', hintHe: '$\\int e^{ax + b}\\,dx = \\dfrac{1}{a}e^{ax + b} + C$.',
        slips: [
          { value: 'power', key: 'power', msg: 'Divide only by a number: the power changes with $x$.', msgHe: 'מחלקים רק במספר: החזקה משתנה עם $x$.' },
          { value: 'minus', key: 'const', msg: 'The $-2$ does not change the slope. Look at the number in front of $x$.', msgHe: 'ה-$-2$ לא משנה את השיפוע. הסתכלו על המספר שלפני $x$.' },
        ],
      },
      {
        calc: N,
        title: 'Integrate', titleHe: 'מצאו את האינטגרל',
        input: anti('e^(5x - 2)/5'),
        line: '$\\displaystyle\\int e^{5x - 2}\\,dx = \\dfrac{1}{5}e^{5x - 2} + C$',
        hint: 'Check by differentiating: the chain rule must bring the 5 back.', hintHe: 'בדקו על ידי גזירה: כלל השרשרת צריך להחזיר את ה-5.',
        slips: [
          { value: '5e^(5x - 2)', key: 'deriv', msg: 'That is the derivative. Divide by 5.', msgHe: 'זו הנגזרת. חלקו ב-5.', step: 'div' },
          { value: 'e^(5x - 2)', key: 'noDiv', msg: 'Differentiate it: you get $5e^{5x - 2}$. Divide by 5.', msgHe: 'גזרו את זה: מקבלים $5e^{5x - 2}$. חלקו ב-5.' },
        ],
      },
    ],
  },
  {
    id: 'i2', level: 'focus',
    prompt: 'Find $\\displaystyle\\int \\dfrac{4}{2x + 3}\\,dx$, then $\\displaystyle\\int_0^3 \\dfrac{4}{2x + 3}\\,dx$.',
    promptHe: 'מצאו את $\\displaystyle\\int \\dfrac{4}{2x + 3}\\,dx$, ואז את $\\displaystyle\\int_0^3 \\dfrac{4}{2x + 3}\\,dx$.',
    steps: [
      {
        id: 'F', calc: N,
        title: 'Integrate', titleHe: 'מצאו את האינטגרל',
        sub: 'Type an absolute value with bars: ln|…|.', subHe: 'ערך מוחלט מקלידים עם קווים: ln|…|.',
        input: anti('2ln|2x + 3|'),
        line: '$\\displaystyle\\int \\dfrac{4}{2x + 3}\\,dx = 2\\ln|2x + 3| + C$',
        hint: '$\\int \\dfrac{1}{ax + b}\\,dx = \\dfrac{1}{a}\\ln|ax + b| + C$, and the 4 stays in front.', hintHe: '$\\int \\dfrac{1}{ax + b}\\,dx = \\dfrac{1}{a}\\ln|ax + b| + C$, וה-4 נשאר בחוץ.',
        slips: [
          { value: '4ln|2x + 3|', key: 'noDiv', msg: 'Divide by the 2 in front of $x$.', msgHe: 'חלקו ב-2 שלפני $x$.' },
          { value: '8ln|2x + 3|', key: 'times', msg: 'Divide by the 2, do not multiply.', msgHe: 'מחלקים ב-2, לא כופלים.' },
          { value: '-8/(2x + 3)^2', key: 'deriv', msg: 'That is the derivative. The integral of $\\dfrac{1}{\\ldots}$ is a log.', msgHe: 'זו הנגזרת. האינטגרל של $\\dfrac{1}{\\ldots}$ הוא לוג.' },
        ],
      },
      {
        calc: N,
        title: 'Now from 0 to 3', titleHe: 'עכשיו מ-0 עד 3',
        sub: 'Exactly: leave ln in.', subHe: 'בדיוק: השאירו את ln.',
        input: val('2ln 3', '$\\displaystyle\\int_0^3 =$'),
        line: '$2\\ln 9 - 2\\ln 3 = 2\\ln 3$',
        hint: '$F(3) - F(0)$, then $\\ln a - \\ln b = \\ln\\dfrac{a}{b}$.', hintHe: '$F(3) - F(0)$, ואז $\\ln a - \\ln b = \\ln\\dfrac{a}{b}$.',
        slips: [
          // 2 ln 9 is also 4 ln 3, what F = 4 ln|2x + 3| gives from 0 to 3: one slip for both
          { value: '2ln 9', key: 'fa', msg: 'Take away $F(0)$. And check $F$: divide by the 2 in front of $x$.', msgHe: 'חסרו את $F(0)$. ובדקו את $F$: מחלקים ב-2 שלפני $x$.', step: 'F' },
          { value: '-2ln 3', key: 'order', msg: 'The top limit first: $F(3) - F(0)$.', msgHe: 'קודם הגבול העליון: $F(3) - F(0)$.' },
        ],
      },
    ],
  },
  {
    id: 'i3', level: 'focus',
    prompt: 'Find $\\displaystyle\\int 3^{2x}\\,dx$.', promptHe: 'מצאו את $\\displaystyle\\int 3^{2x}\\,dx$.',
    steps: [
      {
        calc: N,
        title: 'Integrate', titleHe: 'מצאו את האינטגרל',
        sub: 'Type $\\ln 3$ as ln 3.', subHe: 'את $\\ln 3$ מקלידים ln 3.',
        input: anti('3^(2x)/(2ln 3)'),
        line: '$\\displaystyle\\int 3^{2x}\\,dx = \\dfrac{3^{2x}}{2\\ln 3} + C$',
        hint: '$\\int a^{x}\\,dx = \\dfrac{a^{x}}{\\ln a} + C$; with $2x$, divide by 2 as well.', hintHe: '$\\int a^{x}\\,dx = \\dfrac{a^{x}}{\\ln a} + C$; עם $2x$, מחלקים גם ב-2.',
        slips: [
          { value: '2 * 3^(2x) ln 3', key: 'deriv', msg: 'That is the derivative. Divide, do not multiply.', msgHe: 'זו הנגזרת. מחלקים, לא כופלים.' },
          { value: '3^(2x)/ln 3', key: 'noTwo', msg: 'Divide by the 2 in front of $x$ as well.', msgHe: 'חלקו גם ב-2 שלפני $x$.' },
          { value: '3^(2x)/2', key: 'noLn', msg: 'Another base brings $\\ln 3$: divide by it.', msgHe: 'בסיס אחר מביא $\\ln 3$: חלקו בו.' },
        ],
      },
    ],
  },
  {
    id: 'i4', level: 'focus',
    prompt: 'Find $\\displaystyle\\int \\dfrac{x}{x^2 + 4}\\,dx$.', promptHe: 'מצאו את $\\displaystyle\\int \\dfrac{x}{x^2 + 4}\\,dx$.',
    steps: [
      {
        id: 'pattern', calc: N,
        title: 'Which pattern?', titleHe: 'איזו תבנית?',
        input: choice([
          opt('fpf', "$\\int \\dfrac{f'}{f}\\,dx = \\ln|f| + C$"),
          opt('fpe', "$\\int f' e^{f}\\,dx = e^{f} + C$"),
          opt('pow', '$\\int x^n\\,dx = \\dfrac{x^{n+1}}{n+1} + C$'),
        ], 'fpf'),
        line: "$f = x^2 + 4$, $f' = 2x$", lineHe: "$f = x^2 + 4$, $f' = 2x$",
        hint: 'Differentiate the bottom. Is the top a number times it?', hintHe: 'גזרו את המכנה. האם המונה הוא מספר כפול הנגזרת?',
        slips: [{ value: 'pow', key: 'pow', msg: 'There is no single power of $x$ here. Look at the bottom and its derivative.', msgHe: 'אין כאן חזקה אחת של $x$. הסתכלו על המכנה ועל הנגזרת שלו.' }],
      },
      {
        calc: N,
        title: 'Integrate', titleHe: 'מצאו את האינטגרל',
        input: anti('ln(x^2 + 4)/2'),
        line: '$\\displaystyle\\int \\dfrac{x}{x^2 + 4}\\,dx = \\dfrac{1}{2}\\ln(x^2 + 4) + C$',
        hint: 'The top is half of the derivative of the bottom.', hintHe: 'המונה הוא חצי מהנגזרת של המכנה.',
        slips: [
          { value: 'ln(x^2 + 4)', key: 'noHalf', msg: 'Differentiate it: you get $\\dfrac{2x}{x^2 + 4}$. Take half.', msgHe: 'גזרו את זה: מקבלים $\\dfrac{2x}{x^2 + 4}$. קחו חצי.' },
          { value: '2ln(x^2 + 4)', key: 'double', msg: 'Halve it, do not double it.', msgHe: 'חצו, לא הכפילו.' },
        ],
      },
    ],
  },
  {
    id: 'i5', level: 'practice',
    prompt: 'Find $\\displaystyle\\int \\left(e^{x} + 1\\right)^2\\,dx$.', promptHe: 'מצאו את $\\displaystyle\\int \\left(e^{x} + 1\\right)^2\\,dx$.',
    steps: [
      {
        id: 'sq', calc: N,
        title: 'Expand the bracket', titleHe: 'פתחו את הסוגריים',
        input: fn('e^(2x) + 2e^x + 1', '$\\left(e^{x} + 1\\right)^2 =$'),
        line: '$\\left(e^{x} + 1\\right)^2 = e^{2x} + 2e^{x} + 1$',
        hint: '$(a + b)^2 = a^2 + 2ab + b^2$, and $\\left(e^{x}\\right)^2 = e^{2x}$.', hintHe: '$(a + b)^2 = a^2 + 2ab + b^2$, ו-$\\left(e^{x}\\right)^2 = e^{2x}$.',
        slips: [
          { value: 'e^(2x) + 1', key: 'middle', msg: 'There is a middle term: $2 \\cdot e^{x} \\cdot 1$.', msgHe: 'יש איבר אמצעי: $2 \\cdot e^{x} \\cdot 1$.' },
          { value: 'e^(x^2) + 2e^x + 1', key: 'power', msg: '$\\left(e^{x}\\right)^2 = e^{2x}$: multiply the powers by 2.', msgHe: '$\\left(e^{x}\\right)^2 = e^{2x}$: כופלים את החזקה ב-2.' },
        ],
      },
      {
        calc: N,
        title: 'Integrate term by term', titleHe: 'מצאו אינטגרל איבר אחרי איבר',
        input: anti('e^(2x)/2 + 2e^x + x'),
        line: '$\\displaystyle\\int = \\dfrac{1}{2}e^{2x} + 2e^{x} + x + C$',
        hint: 'Divide $e^{2x}$ by 2. The integral of 1 is $x$.', hintHe: 'מחלקים את $e^{2x}$ ב-2. האינטגרל של 1 הוא $x$.',
        slips: [
          { value: '(e^x + 1)^3/3', key: 'cube', msg: 'That rule needs the derivative of the inside in front. Expand first.', msgHe: 'הכלל הזה צריך את הנגזרת של הפנימית בחוץ. קודם פתחו סוגריים.', step: 'sq' },
          { value: 'e^(2x) + 2e^x + x', key: 'half', msg: 'Differentiate $e^{2x}$: you get $2e^{2x}$. Divide it by 2.', msgHe: 'גזרו את $e^{2x}$: מקבלים $2e^{2x}$. חלקו ב-2.' },
        ],
      },
    ],
  },
  {
    id: 'i6', level: 'practice',
    prompt: 'Find $\\displaystyle\\int \\dfrac{x^2 + 3}{x}\\,dx$.', promptHe: 'מצאו את $\\displaystyle\\int \\dfrac{x^2 + 3}{x}\\,dx$.',
    steps: [
      {
        id: 'split', calc: N,
        title: 'Split the fraction', titleHe: 'פרקו את השבר',
        input: fn('x + 3/x', '$\\dfrac{x^2 + 3}{x} =$'),
        line: '$\\dfrac{x^2 + 3}{x} = x + \\dfrac{3}{x}$',
        hint: 'Divide each term on top by $x$.', hintHe: 'חלקו כל איבר במונה ב-$x$.',
        slips: [{ value: 'x + 3', key: 'one', msg: 'Divide the 3 by $x$ too.', msgHe: 'חלקו גם את ה-3 ב-$x$.' }],
      },
      {
        calc: N,
        title: 'Integrate', titleHe: 'מצאו את האינטגרל',
        sub: 'Type an absolute value with bars: ln|…|.', subHe: 'ערך מוחלט מקלידים עם קווים: ln|…|.',
        input: anti('x^2/2 + 3ln|x|'),
        line: '$\\displaystyle\\int = \\dfrac{x^2}{2} + 3\\ln|x| + C$',
        hint: '$\\int \\dfrac{1}{x}\\,dx = \\ln|x| + C$.', hintHe: '$\\int \\dfrac{1}{x}\\,dx = \\ln|x| + C$.',
        slips: [
          { value: '(x^3/3 + 3x)/(x^2/2)', key: 'apart', msg: 'You cannot integrate the top and the bottom on their own. Split the fraction first.', msgHe: 'אי אפשר לבצע אינטגרל על המונה ועל המכנה כל אחד לבד. קודם פרקו את השבר.', step: 'split' },
          { value: 'x^2/2 - 3/x^2', key: 'power', msg: 'For $\\dfrac{1}{x}$ the power rule gives $\\dfrac{x^0}{0}$. It is $\\ln|x|$.', msgHe: 'עבור $\\dfrac{1}{x}$ כלל החזקה נותן $\\dfrac{x^0}{0}$. זה $\\ln|x|$.' },
        ],
      },
    ],
  },
  {
    id: 'i7', level: 'practice',
    prompt: 'Find $\\displaystyle\\int \\dfrac{e^{2x}}{e^{2x} + 1}\\,dx$.', promptHe: 'מצאו את $\\displaystyle\\int \\dfrac{e^{2x}}{e^{2x} + 1}\\,dx$.',
    steps: [
      {
        id: 'd', calc: N,
        title: 'Differentiate the bottom', titleHe: 'גזרו את המכנה',
        input: fn('2e^(2x)', "$\\left(e^{2x} + 1\\right)' =$"),
        line: "$\\left(e^{2x} + 1\\right)' = 2e^{2x}$: twice the top", lineHe: "$\\left(e^{2x} + 1\\right)' = 2e^{2x}$: פי שניים מהמונה",
        hint: "$\\left(e^{ax}\\right)' = ae^{ax}$, and the 1 goes.", hintHe: "$\\left(e^{ax}\\right)' = ae^{ax}$, וה-1 נעלם.",
        slips: [{ value: 'e^(2x)', key: 'chain', msg: 'The power $2x$ brings a 2.', msgHe: 'החזקה $2x$ מביאה 2.' }],
      },
      {
        calc: N,
        title: 'Integrate', titleHe: 'מצאו את האינטגרל',
        input: anti('ln(e^(2x) + 1)/2'),
        line: '$\\displaystyle\\int = \\dfrac{1}{2}\\ln\\left(e^{2x} + 1\\right) + C$',
        hint: "Differentiate the bottom and compare it with the top: $\\int \\dfrac{f'}{f}\\,dx = \\ln|f| + C$.", hintHe: "גזרו את המכנה והשוו למונה: $\\int \\dfrac{f'}{f}\\,dx = \\ln|f| + C$.",
        slips: [
          { value: 'ln(e^(2x) + 1)', key: 'noHalf', msg: 'The derivative of the bottom is $2e^{2x}$, twice the top. Take half.', msgHe: 'הנגזרת של המכנה היא $2e^{2x}$, פי שניים מהמונה. קחו חצי.' },
          { value: 'e^(2x)/2 * ln(e^(2x) + 1)', key: 'apart', msg: 'Do not integrate the top on its own: the whole fraction is $\\dfrac{f\'}{f}$ times a number.', msgHe: 'לא מבצעים אינטגרל על המונה לבד: כל השבר הוא $\\dfrac{f\'}{f}$ כפול מספר.' },
        ],
      },
    ],
  },
  {
    id: 'i8', level: 'practice',
    prompt: 'Find $\\displaystyle\\int \\dfrac{(\\ln x)^3}{x}\\,dx$.', promptHe: 'מצאו את $\\displaystyle\\int \\dfrac{(\\ln x)^3}{x}\\,dx$.',
    steps: [
      {
        id: 'pattern', calc: N,
        title: 'Which pattern?', titleHe: 'איזו תבנית?',
        input: choice([
          opt('pow', "$\\int f^{n} f'\\,dx = \\dfrac{f^{n+1}}{n+1} + C$"),
          opt('fpf', "$\\int \\dfrac{f'}{f}\\,dx = \\ln|f| + C$"),
          opt('fpe', "$\\int f' e^{f}\\,dx = e^{f} + C$"),
        ], 'pow'),
        line: "$f = \\ln x$, $f' = \\dfrac{1}{x}$", lineHe: "$f = \\ln x$, $f' = \\dfrac{1}{x}$",
        hint: 'Which part is the derivative of another part?', hintHe: 'איזה חלק הוא הנגזרת של חלק אחר?',
        slips: [{ value: 'fpf', key: 'fpf', msg: 'The bottom is $x$, and the top is not its derivative. Look at $\\ln x$ and $\\dfrac{1}{x}$.', msgHe: 'המכנה הוא $x$, והמונה הוא לא הנגזרת שלו. הסתכלו על $\\ln x$ ועל $\\dfrac{1}{x}$.' }],
      },
      {
        calc: N,
        title: 'Integrate', titleHe: 'מצאו את האינטגרל',
        input: anti('(ln x)^4/4'),
        line: '$\\displaystyle\\int (\\ln x)^3 \\cdot \\dfrac{1}{x}\\,dx = \\dfrac{(\\ln x)^4}{4} + C$',
        hint: '$\\dfrac{1}{x}$ is the derivative of $\\ln x$: treat $\\ln x$ like $x$ in the power rule.', hintHe: '$\\dfrac{1}{x}$ היא הנגזרת של $\\ln x$: מתייחסים ל-$\\ln x$ כמו ל-$x$ בכלל החזקה.',
        slips: [
          { value: '(ln x)^4', key: 'noQuarter', msg: 'Differentiate it: you get $\\dfrac{4(\\ln x)^3}{x}$. Divide by 4.', msgHe: 'גזרו את זה: מקבלים $\\dfrac{4(\\ln x)^3}{x}$. חלקו ב-4.' },
          { value: '(ln x)^4/(4x)', key: 'keepX', msg: 'The $\\dfrac{1}{x}$ is used up: it is the derivative of $\\ln x$.', msgHe: 'ה-$\\dfrac{1}{x}$ כבר בשימוש: היא הנגזרת של $\\ln x$.' },
        ],
      },
    ],
  },
  {
    id: 'i9', level: 'challenge',
    prompt: "$f'(x) = 2e^{2x} + \\dfrac{1}{x}$ for $x > 0$, and $f(1) = e^2 + 3$. Find $f(x)$.",
    promptHe: "$f'(x) = 2e^{2x} + \\dfrac{1}{x}$ עבור $x > 0$, ו-$f(1) = e^2 + 3$. מצאו את $f(x)$.",
    steps: [
      {
        id: 'F', calc: N,
        title: "An antiderivative of f′(x)", titleHe: "פונקציה קדומה של f′(x)",
        input: anti('e^(2x) + ln x'),
        line: '$f(x) = e^{2x} + \\ln x + C$',
        hint: 'Term by term: divide $2e^{2x}$ by 2.', hintHe: 'איבר אחרי איבר: חלקו את $2e^{2x}$ ב-2.',
        slips: [{ value: '4e^(2x) - 1/x^2', key: 'deriv', msg: 'That differentiates $f\'$ again. Integrate it.', msgHe: 'זה גוזר שוב את $f\'$. מצאו אינטגרל.' }],
      },
      {
        calc: N,
        title: 'Find f(x)', titleHe: 'מצאו את f(x)',
        sub: 'Use $f(1) = e^2 + 3$ to find the number.', subHe: 'השתמשו ב-$f(1) = e^2 + 3$ כדי למצוא את המספר.',
        input: fn('e^(2x) + ln x + 3', '$f(x) =$'),
        line: '$e^2 + 0 + C = e^2 + 3$, so $C = 3$: $f(x) = e^{2x} + \\ln x + 3$', lineHe: '$e^2 + 0 + C = e^2 + 3$, ולכן $C = 3$: $f(x) = e^{2x} + \\ln x + 3$',
        hint: '$\\ln 1 = 0$.', hintHe: '$\\ln 1 = 0$.',
        slips: [
          { value: 'e^(2x) + ln x', key: 'noC', msg: 'Then $f(1) = e^2$. Add the number that gives $e^2 + 3$.', msgHe: 'אז $f(1) = e^2$. הוסיפו את המספר שנותן $e^2 + 3$.' },
          { value: 'e^(2x) + ln x + 3 - e^2', key: 'subtract', msg: '$C$ is what is left after $e^2 + \\ln 1$: only 3.', msgHe: '$C$ הוא מה שנשאר אחרי $e^2 + \\ln 1$: רק 3.' },
          { value: '2e^(2x) + ln x + 3 - e^2', key: 'noDiv', msg: 'Check the antiderivative: the integral of $2e^{2x}$ is $e^{2x}$.', msgHe: 'בדקו את הפונקציה הקדומה: האינטגרל של $2e^{2x}$ הוא $e^{2x}$.', step: 'F' },
        ],
      },
    ],
  },
  {
    id: 'i10', level: 'challenge',
    prompt: 'Find the exact value of $\\displaystyle\\int_0^{\\ln 3} \\dfrac{e^{x}}{e^{x} + 1}\\,dx$.',
    promptHe: 'מצאו את הערך המדויק של $\\displaystyle\\int_0^{\\ln 3} \\dfrac{e^{x}}{e^{x} + 1}\\,dx$.',
    steps: [
      {
        id: 'F', calc: N,
        title: 'Integrate', titleHe: 'מצאו את האינטגרל',
        input: anti('ln(e^x + 1)'),
        line: '$F(x) = \\ln\\left(e^{x} + 1\\right)$',
        hint: "The top is the derivative of the bottom: $\\int \\dfrac{f'}{f}\\,dx = \\ln|f| + C$.", hintHe: "המונה הוא הנגזרת של המכנה: $\\int \\dfrac{f'}{f}\\,dx = \\ln|f| + C$.",
        slips: [{ value: 'e^x ln(e^x + 1)', key: 'apart', msg: 'The top is used up: it is the derivative of the bottom.', msgHe: 'המונה כבר בשימוש: הוא הנגזרת של המכנה.' }],
      },
      {
        calc: N,
        title: 'The value', titleHe: 'הערך',
        sub: 'Exactly: leave ln in.', subHe: 'בדיוק: השאירו את ln.',
        input: val('ln 2', '$\\displaystyle\\int_0^{\\ln 3} =$'),
        line: '$\\ln 4 - \\ln 2 = \\ln 2$',
        hint: '$e^{\\ln 3} = 3$ and $e^0 = 1$. Then $\\ln a - \\ln b = \\ln\\dfrac{a}{b}$.', hintHe: '$e^{\\ln 3} = 3$ ו-$e^0 = 1$. אחר כך $\\ln a - \\ln b = \\ln\\dfrac{a}{b}$.',
        slips: [
          { value: 'ln 4', key: 'fa', msg: 'Take away $F(0) = \\ln 2$.', msgHe: 'חסרו את $F(0) = \\ln 2$.' },
          { value: 'ln(4/3)', key: 'e3', msg: '$e^{\\ln 3} = 3$, so $F(\\ln 3) = \\ln 4$.', msgHe: '$e^{\\ln 3} = 3$, ולכן $F(\\ln 3) = \\ln 4$.' },
          { value: 'ln 3', key: 'top', msg: 'That integrates the top over $e^{x}$ alone. Check $F$: the bottom is $e^{x} + 1$.', msgHe: 'זה מחשב כאילו המכנה הוא $e^{x}$ בלבד. בדקו את $F$: המכנה הוא $e^{x} + 1$.', step: 'F' },
        ],
      },
    ],
  },
];

// Slip keys are made unique per step (s1.deriv, s2.deriv) for the class report.
const keyed = (item) => ({
  ...item,
  steps: item.steps.map((s, i) => ({ ...s, slips: (s.slips || []).map((sl) => ({ ...sl, key: `s${i + 1}.${sl.key}` })) })),
});

export default {
  title: 'Integrate',
  titleHe: 'אינטגרלים',
  items: items.map(keyed),
};
