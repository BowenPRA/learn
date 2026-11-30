// Year 12 Maths · Unit 2 · Challenge problems, played by the step engine (unit/src/stepPractice).
// Seven short problems at the pace of a Bagrut question: two shifted powers, an inequality
// with a base below 1, x·e^(3x) = e^5·x (factorise, never divide), simultaneous powers, for
// which k a hidden quadratic has two solutions, e^x = 4e^(−x) + 3, and two bases worked
// exactly and then to 3 s.f. New numbers, inspired by the kind of question the 5-unit
// Bagrut asks; none is copied from a paper.
//
// CALCULATOR OR NOT (Bowen, 30 November 2026): mixed. Each step carries `calc`, drawn as
// its badge: the exact steps are No calculator, a value to 3 s.f. is Calculator.
// Answers come from utils/expEquations.js (the hidden quadratics and the two bases) or from
// exact fractions (logs.js) below, never typed. Levels: focus for four, practice for two,
// challenge for one. English and Hebrew; the Hebrew keeps every expression inside $…$.
// Check: checkStepPractice(set).
import { quadModel, logsModel, sfString } from '../../../src/utils/expEquations.js';
import { rat, rAdd, rMul, rDiv, ratText } from '../../../src/utils/logs.js';

const sf = (v) => sfString(v);
const lg = Math.log10;
const ln = Math.log;
const num = (r) => ratText(r).replace('−', '-');
/** A typed answer to 3 significant figures: right within half a unit of the last figure. */
const sfIn = (v, before) => ({ type: 'number', before, answer: sf(v), tol: 0.5 * 10 ** (Math.floor(Math.log10(Math.abs(v))) - 2) });
const opt = (id, text, textHe) => ({ id, text, textHe: textHe ?? text });
const C = true;
const N = false;

// ---- worked out once
// c1: 2^(x+1) + 2^(x−1) = 20 → (5/2)·2^x = 20
const c1 = quadModel({ id: 'c1', base: 2, lhs: [[1, 1, 1], [1, 1, -1]], rhs: [20], linear: true });
const c1y = c1.roots[0].r;
const c1x = c1.kept[0].exact;
// c2: 0.7^x < 0.2
const c2 = lg(0.2) / lg(0.7);
// c4: x + 2y = 5 and x = 2y + 2
const c4y = rDiv(rat(5 - 2, 1), rat(4, 1));
const c4x = rAdd(rMul(rat(2, 1), c4y), rat(2, 1));
// c6: e^x = 4e^(−x) + 3
const c6 = quadModel({ id: 'c6', base: 'e', lhs: [[1, 1, 0]], rhs: [[4, -1, 0], 3] });
const c6y = c6.kept[0].r;
const c6x = c6.kept[0].x;
// c7: 2^(x+1) = 3^(x−1)
const c7 = logsModel({ id: 'c7', kind: 'exp2', left: { base: 2, power: [1, 1] }, right: { base: 3, power: [1, -1] } }).x;

const items = [
  {
    id: 'c1', level: 'focus',
    prompt: 'Solve $2^{x + 1} + 2^{x - 1} = 20$.', promptHe: 'פתרו $2^{x + 1} + 2^{x - 1} = 20$.',
    steps: [
      {
        calc: N,
        title: 'Write it with one power', titleHe: 'כתבו בעזרת חזקה אחת',
        sub: '$2^{x + 1} = 2 \\cdot 2^x$ and $2^{x - 1} = \\tfrac12 \\cdot 2^x$.', subHe: '$2^{x + 1} = 2 \\cdot 2^x$ ו-$2^{x - 1} = \\tfrac12 \\cdot 2^x$.',
        input: { type: 'number', before: '$\\tfrac{5}{2} \\cdot 2^x = 20$, so $2^x =$', beforeHe: '$\\tfrac{5}{2} \\cdot 2^x = 20$, ולכן $2^x =$', answer: num(c1y) },
        line: `$2 \\cdot 2^x + \\tfrac12 \\cdot 2^x = 20$, so $2^x = ${num(c1y)}$`,
        lineHe: `$2 \\cdot 2^x + \\tfrac12 \\cdot 2^x = 20$, ולכן $2^x = ${num(c1y)}$`,
        hint: '$2 + \\tfrac12 = \\tfrac52$', hintHe: '$2 + \\tfrac12 = \\tfrac52$',
        slips: [{ value: '10', key: 'one', msg: 'Both terms count: $2 + \\tfrac12 = \\tfrac52$.', msgHe: 'שני האיברים נספרים: $2 + \\tfrac12 = \\tfrac52$.' }],
      },
      {
        key: true,
        calc: N,
        title: 'Find x', titleHe: 'מצאו את x',
        sub: `$2^x = ${num(c1y)}$`, subHe: `$2^x = ${num(c1y)}$`,
        input: { type: 'number', before: '$x =$', answer: num(c1x) },
        line: `$x = ${num(c1x)}$`,
        hint: `$${num(c1y)} = 2^{?}$`, hintHe: `$${num(c1y)} = 2^{?}$`,
        slips: [{ value: num(c1y), key: 'y', msg: 'That is $2^x$. x is the power.', msgHe: 'זה $2^x$. x הוא החזקה.' }],
      },
    ],
  },
  {
    id: 'c2', level: 'practice',
    prompt: 'Solve $0.7^x < 0.2$.', promptHe: 'פתרו $0.7^x < 0.2$.',
    steps: [
      {
        calc: N,
        title: 'Take lg of both sides', titleHe: 'הפעילו lg על שני האגפים',
        sub: 'lg grows, so the sign stays here.', subHe: 'lg עולה, ולכן כאן הסימן נשאר.',
        input: { type: 'choice', options: [opt('right', '$x\\lg 0.7 < \\lg 0.2$'), opt('inside', '$\\lg(0.7x) < \\lg 0.2$'), opt('minus', '$x < \\lg 0.2 - \\lg 0.7$')], answer: 'right', shuffle: true },
        line: '$x\\lg 0.7 < \\lg 0.2$',
        hint: 'The power comes down in front of the log.', hintHe: 'החזקה יורדת לפני הלוג.',
        slips: [
          { value: 'inside', key: 'inside', msg: '$\\lg 0.7^x = x\\lg 0.7$: the power comes down in front.', msgHe: '$\\lg 0.7^x = x\\lg 0.7$: החזקה יורדת לפני הלוג.' },
          { value: 'minus', key: 'minus', msg: '$\\lg 0.7$ multiplies $x$, so you will divide by it, not subtract.', msgHe: '$\\lg 0.7$ כופל את $x$, ולכן מחלקים בו, לא מחסירים.' },
        ],
      },
      {
        key: true,
        calc: N,
        title: 'Divide by lg 0.7', titleHe: 'חלקו ב-lg 0.7',
        sub: '$\\lg 0.7 < 0$', subHe: '$\\lg 0.7 < 0$',
        input: { type: 'choice', options: [opt('right', '$x > \\dfrac{\\lg 0.2}{\\lg 0.7}$'), opt('keep', '$x < \\dfrac{\\lg 0.2}{\\lg 0.7}$'), opt('flip', '$x > \\dfrac{\\lg 0.7}{\\lg 0.2}$')], answer: 'right', shuffle: true },
        line: '$x > \\dfrac{\\lg 0.2}{\\lg 0.7}$',
        hint: 'Dividing by a negative number turns the sign.', hintHe: 'חילוק במספר שלילי הופך את הסימן.',
        slips: [
          { value: 'keep', key: 'keep', msg: '$\\lg 0.7$ is negative: dividing by it turns $<$ into $>$.', msgHe: '$\\lg 0.7$ שלילי: חילוק בו הופך את $<$ ל-$>$.' },
          { value: 'flip', key: 'flip', msg: 'Upside down: $\\lg 0.2$ goes on top.', msgHe: 'הפוך: $\\lg 0.2$ במונה.' },
        ],
      },
      {
        calc: C,
        title: 'The boundary', titleHe: 'הגבול',
        sub: 'To 3 significant figures.', subHe: 'ב-3 ספרות משמעותיות.',
        input: sfIn(c2, '$x >$'),
        line: `$x > ${sf(c2)}$`,
        hint: 'Key in lg 0.2 ÷ lg 0.7.', hintHe: 'הקלידו lg 0.2 ÷ lg 0.7.',
        slips: [{ value: sf(1 / c2), key: 'flip', msg: 'Upside down: $\\lg 0.2$ goes on top.', msgHe: 'הפוך: $\\lg 0.2$ במונה.' }],
      },
    ],
  },
  {
    id: 'c3', level: 'focus',
    prompt: 'Solve $xe^{3x} = e^5 x$.', promptHe: 'פתרו $xe^{3x} = e^5 x$.',
    steps: [
      {
        calc: N,
        title: 'The first move', titleHe: 'הצעד הראשון',
        sub: 'x is on both sides.', subHe: 'x נמצא בשני האגפים.',
        input: { type: 'choice', options: [opt('factor', 'Take everything to one side and factorise', 'להעביר הכול לאגף אחד ולפרק לגורמים'), opt('divide', 'Divide both sides by x', 'לחלק את שני האגפים ב-x'), opt('ln', 'Take ln of both sides', 'להפעיל ln על שני האגפים')], answer: 'factor', shuffle: true },
        line: '$x\\left(e^{3x} - e^5\\right) = 0$',
        hint: 'Never divide by something that could be 0.', hintHe: 'אף פעם לא מחלקים במשהו שיכול להיות 0.',
        slips: [
          { value: 'divide', key: 'divide', msg: 'Dividing by x loses the solution $x = 0$.', msgHe: 'חילוק ב-x מאבד את הפתרון $x = 0$.' },
          { value: 'ln', key: 'ln', msg: '$\\ln x$ needs $x > 0$, so $x = 0$ would be lost.', msgHe: '$\\ln x$ צריך $x > 0$, ולכן $x = 0$ ילך לאיבוד.' },
        ],
      },
      {
        calc: N,
        title: 'The second factor', titleHe: 'הגורם השני',
        sub: '$e^{3x} = e^5$: the powers are equal.', subHe: '$e^{3x} = e^5$: החזקות שוות.',
        input: { type: 'number', before: '$x =$', answer: num(rat(5, 3)) },
        line: `$3x = 5$, $x = \\tfrac{5}{3}$`,
        hint: '$3x = 5$', hintHe: '$3x = 5$',
        slips: [{ value: '5', key: 'three', msg: 'The power is $3x$: $3x = 5$.', msgHe: 'החזקה היא $3x$: $3x = 5$.' }, { value: '15', key: 'times', msg: '$3x = 5$: divide by 3.', msgHe: '$3x = 5$: חלקו ב-3.' }],
      },
      {
        key: true,
        calc: N,
        title: 'Every solution', titleHe: 'כל הפתרונות',
        sub: 'One factor is $x$, the other is $e^{3x} - e^5$.', subHe: 'גורם אחד הוא $x$, השני הוא $e^{3x} - e^5$.',
        input: { type: 'choice', options: [opt('both', '$x = 0$ or $x = \\tfrac53$', '$x = 0$ או $x = \\tfrac53$'), opt('one', '$x = \\tfrac53$ only', '$x = \\tfrac53$ בלבד'), opt('zero', '$x = 0$ only', '$x = 0$ בלבד')], answer: 'both', shuffle: true },
        line: '$x = 0$ or $x = \\tfrac53$', lineHe: '$x = 0$ או $x = \\tfrac53$',
        hint: 'A product is 0 when either factor is 0.', hintHe: 'מכפלה היא 0 כשאחד הגורמים 0.',
        slips: [{ value: 'one', key: 'one', msg: 'The factor $x$ gives $x = 0$ as well.', msgHe: 'הגורם $x$ נותן גם $x = 0$.' }, { value: 'zero', key: 'zero', msg: '$e^{3x} = e^5$ gives a second solution.', msgHe: '$e^{3x} = e^5$ נותן פתרון שני.' }],
      },
    ],
  },
  {
    id: 'c4', level: 'focus',
    prompt: 'Solve the simultaneous equations $2^x \\cdot 4^y = 32$ and $3^x = 9^{y + 1}$.',
    promptHe: 'פתרו את מערכת המשוואות $2^x \\cdot 4^y = 32$ ו-$3^x = 9^{y + 1}$.',
    steps: [
      {
        calc: N,
        title: 'The first, in powers of 2', titleHe: 'הראשונה, בחזקות של 2',
        sub: '$4^y = 2^{2y}$ and $32 = 2^5$.', subHe: '$4^y = 2^{2y}$ ו-$32 = 2^5$.',
        input: { type: 'number', before: '$x + 2y =$', answer: '5' },
        line: '$2^{x + 2y} = 2^5$, so $x + 2y = 5$', lineHe: '$2^{x + 2y} = 2^5$, ולכן $x + 2y = 5$',
        hint: '$32 = 2^{?}$', hintHe: '$32 = 2^{?}$',
        slips: [{ value: '32', key: 'power', msg: 'Compare the powers: $32 = 2^5$.', msgHe: 'השוו את החזקות: $32 = 2^5$.' }],
      },
      {
        calc: N,
        title: 'The second, in powers of 3', titleHe: 'השנייה, בחזקות של 3',
        sub: '$9^{y + 1} = 3^{2(y + 1)}$', subHe: '$9^{y + 1} = 3^{2(y + 1)}$',
        input: { type: 'number', before: '$x = 2y +$', answer: '2' },
        line: '$x = 2y + 2$',
        hint: 'The 2 multiplies the whole of $y + 1$.', hintHe: 'ה-2 כופל את כל $y + 1$.',
        slips: [{ value: '1', key: 'bracket', msg: '$2(y + 1) = 2y + 2$: the 2 multiplies the 1 too.', msgHe: '$2(y + 1) = 2y + 2$: ה-2 כופל גם את ה-1.' }],
      },
      {
        calc: N,
        title: 'Solve for y', titleHe: 'פתרו עבור y',
        sub: 'Put $x = 2y + 2$ into $x + 2y = 5$.', subHe: 'הציבו $x = 2y + 2$ ב-$x + 2y = 5$.',
        input: { type: 'number', before: '$y =$', answer: num(c4y) },
        line: `$4y + 2 = 5$, $y = ${num(c4y).replace('3/4', '\\tfrac34')}$`,
        hint: '$4y = 3$', hintHe: '$4y = 3$',
        slips: [{ value: '3', key: 'four', msg: '$4y = 3$: divide by 4.', msgHe: '$4y = 3$: חלקו ב-4.' }],
      },
      {
        key: true,
        calc: N,
        title: 'Then x', titleHe: 'ואז x',
        sub: `$x = 2y + 2$ with $y = \\tfrac34$`, subHe: `$x = 2y + 2$ עם $y = \\tfrac34$`,
        input: { type: 'number', before: '$x =$', answer: num(c4x) },
        line: `$x = \\tfrac32 + 2 = ${num(c4x).replace('7/2', '\\tfrac72')}$`,
        hint: '$2 \\times \\tfrac34 = \\tfrac32$', hintHe: '$2 \\times \\tfrac34 = \\tfrac32$',
        slips: [{ value: num(rAdd(c4y, rat(2, 1))), key: 'double', msg: 'Double y first: $2 \\times \\tfrac34 = \\tfrac32$.', msgHe: 'קודם הכפילו את y: $2 \\times \\tfrac34 = \\tfrac32$.' }],
      },
    ],
  },
  {
    id: 'c5', level: 'practice',
    prompt: 'For which $k$ does $4^x - k \\cdot 2^x + 9 = 0$ have two solutions?',
    promptHe: 'לאילו ערכי $k$ יש למשוואה $4^x - k \\cdot 2^x + 9 = 0$ שני פתרונות?',
    steps: [
      {
        calc: N,
        title: 'The equation in y', titleHe: 'המשוואה ב-y',
        sub: 'Let $y = 2^x$.', subHe: 'נציב $y = 2^x$.',
        input: { type: 'choice', options: [opt('right', '$y^2 - ky + 9 = 0$'), opt('twoK', '$y^2 - 2ky + 9 = 0$'), opt('twoY', '$2y - ky + 9 = 0$')], answer: 'right', shuffle: true },
        line: '$y^2 - ky + 9 = 0$',
        hint: '$4^x = (2^x)^2$', hintHe: '$4^x = (2^x)^2$',
        slips: [{ value: 'twoK', key: 'twoK', msg: '$k \\cdot 2^x$ is $ky$: there is no shift here.', msgHe: '$k \\cdot 2^x$ הוא $ky$: אין כאן הזזה.' }, { value: 'twoY', key: 'twoY', msg: '$4^x = (2^x)^2 = y^2$, not $2y$.', msgHe: '$4^x = (2^x)^2 = y^2$, לא $2y$.' }],
      },
      {
        key: true,
        calc: N,
        title: 'What do two solutions need?', titleHe: 'מה צריך בשביל שני פתרונות?',
        sub: 'Each x comes from one value of $y = 2^x$.', subHe: 'כל x מגיע מערך אחד של $y = 2^x$.',
        input: { type: 'choice', options: [opt('right', 'Two different positive values of y', 'שני ערכים חיוביים שונים של y'), opt('any', 'Two different values of y', 'שני ערכים שונים של y'), opt('one', 'One positive value of y', 'ערך חיובי אחד של y')], answer: 'right', shuffle: true },
        line: 'Two different positive roots in $y$', lineHe: 'שני שורשים חיוביים שונים ב-$y$',
        hint: 'A negative y gives no x.', hintHe: 'y שלילי לא נותן x.',
        slips: [{ value: 'any', key: 'any', msg: 'A negative y gives no x: $2^x$ is never negative.', msgHe: 'y שלילי לא נותן x: $2^x$ אף פעם לא שלילי.' }, { value: 'one', key: 'one', msg: 'One value of y gives one x.', msgHe: 'ערך אחד של y נותן x אחד.' }],
      },
      {
        calc: N,
        title: 'The values of k', titleHe: 'ערכי k',
        sub: '$k^2 - 36 > 0$, and the roots add to $k$.', subHe: '$k^2 - 36 > 0$, וסכום השורשים הוא $k$.',
        input: { type: 'number', before: '$k >$', answer: '6' },
        line: '$k^2 > 36$ and $k > 0$: $k > 6$', lineHe: '$k^2 > 36$ וגם $k > 0$: $k > 6$',
        hint: 'The product of the roots is 9, so they have the same sign as their sum $k$.', hintHe: 'מכפלת השורשים היא 9, ולכן הסימן שלהם כמו של הסכום $k$.',
        slips: [{ value: '36', key: 'square', msg: 'That is $k^2$. Take the square root.', msgHe: 'זה $k^2$. הוציאו שורש.' }, { value: '-6', key: 'neg', msg: 'For $k < -6$ both roots are negative: no x at all.', msgHe: 'עבור $k < -6$ שני השורשים שליליים: אין x בכלל.' }],
      },
    ],
  },
  {
    id: 'c6', level: 'focus',
    prompt: 'Solve $e^x = 4e^{-x} + 3$, giving $x$ to 3 significant figures.',
    promptHe: 'פתרו $e^x = 4e^{-x} + 3$, ותנו את $x$ ב-3 ספרות משמעותיות.',
    steps: [
      {
        calc: N,
        title: 'The quadratic in y', titleHe: 'המשוואה הריבועית ב-y',
        sub: 'Let $y = e^x$ and multiply every term by $y$.', subHe: 'נציב $y = e^x$ ונכפול כל איבר ב-$y$.',
        input: { type: 'choice', options: [opt('right', `$y^2 - 3y - 4 = 0$`), opt('sign', '$y^2 - 3y + 4 = 0$'), opt('flip', '$y^2 + 3y - 4 = 0$')], answer: 'right', shuffle: true },
        line: `$y^2 = 4 + 3y$, so $(y - 4)(y + 1) = 0$`, lineHe: `$y^2 = 4 + 3y$, ולכן $(y - 4)(y + 1) = 0$`,
        hint: '$y = \\dfrac{4}{y} + 3$, then times $y$.', hintHe: '$y = \\dfrac{4}{y} + 3$, ואז כפול $y$.',
        slips: [{ value: 'sign', key: 'sign', msg: 'Move $4 + 3y$ to the left: both change sign.', msgHe: 'העבירו את $4 + 3y$ לשמאל: שניהם מחליפים סימן.' }, { value: 'flip', key: 'flip', msg: '$3y$ crosses to the left as $-3y$.', msgHe: '$3y$ עובר לשמאל כ-$-3y$.' }],
      },
      {
        calc: N,
        title: 'Keep or reject', titleHe: 'להשאיר או לפסול',
        sub: '$y = 4$ or $y = -1$', subHe: '$y = 4$ או $y = -1$',
        input: { type: 'choice', options: [opt('right', `$y = ${num(c6y)}$ only`, `$y = ${num(c6y)}$ בלבד`), opt('both', `$y = ${num(c6y)}$ and $y = -1$`, `$y = ${num(c6y)}$ ו-$y = -1$`), opt('neg', '$y = -1$ only', '$y = -1$ בלבד')], answer: 'right', shuffle: true },
        line: `$e^x = -1$ is rejected; $e^x = ${num(c6y)}$`, lineHe: `את $e^x = -1$ פוסלים; $e^x = ${num(c6y)}$`,
        hint: '$e^x > 0$', hintHe: '$e^x > 0$',
        slips: [{ value: 'both', key: 'both', msg: '$e^x$ is never negative: reject $-1$.', msgHe: '$e^x$ אף פעם לא שלילי: פוסלים את $-1$.' }, { value: 'neg', key: 'neg', msg: 'It is the negative value that is rejected.', msgHe: 'דווקא את הערך השלילי פוסלים.' }],
      },
      {
        key: true,
        calc: C,
        title: 'Find x', titleHe: 'מצאו את x',
        sub: `$x = \\ln ${num(c6y)}$, to 3 significant figures.`, subHe: `$x = \\ln ${num(c6y)}$, ב-3 ספרות משמעותיות.`,
        input: sfIn(c6x, '$x =$'),
        line: `$x = \\ln ${num(c6y)} = ${sf(c6x)}$`,
        hint: 'Use the ln key.', hintHe: 'השתמשו במקש ln.',
        slips: [{ value: sf(lg(Number(num(c6y)))), key: 'lg', msg: 'That is lg 4. Base $e$ needs ln.', msgHe: 'זה lg 4. בסיס $e$ צריך ln.' }],
      },
    ],
  },
  {
    id: 'c7', level: 'challenge',
    prompt: 'Solve $2^{x + 1} = 3^{x - 1}$: first exactly, then to 3 significant figures.',
    promptHe: 'פתרו $2^{x + 1} = 3^{x - 1}$: קודם בדיוק, ואז ב-3 ספרות משמעותיות.',
    steps: [
      {
        calc: N,
        title: 'Collect the x terms', titleHe: 'כנסו את איברי x',
        sub: 'From $(x + 1)\\lg 2 = (x - 1)\\lg 3$.', subHe: 'מתוך $(x + 1)\\lg 2 = (x - 1)\\lg 3$.',
        input: { type: 'choice', options: [opt('right', '$x(\\lg 3 - \\lg 2) = \\lg 3 + \\lg 2$'), opt('sign', '$x(\\lg 3 - \\lg 2) = \\lg 3 - \\lg 2$'), opt('plus', '$x(\\lg 3 + \\lg 2) = \\lg 3 + \\lg 2$')], answer: 'right', shuffle: true },
        line: '$x(\\lg 3 - \\lg 2) = \\lg 3 + \\lg 2$',
        hint: 'Multiply out both brackets first.', hintHe: 'קודם פתחו את שני הסוגריים.',
        slips: [{ value: 'sign', key: 'sign', msg: '$-\\lg 3$ crosses to the right as $+\\lg 3$.', msgHe: '$-\\lg 3$ עובר לימין כ-$+\\lg 3$.' }, { value: 'plus', key: 'plus', msg: '$x\\lg 2$ crosses to the right-hand side and changes sign.', msgHe: '$x\\lg 2$ עובר אגף ומחליף סימן.' }],
      },
      {
        calc: N,
        title: 'The exact answer', titleHe: 'התשובה המדויקת',
        sub: 'Use the laws: $\\lg 3 + \\lg 2 = \\lg 6$.', subHe: 'השתמשו בחוקים: $\\lg 3 + \\lg 2 = \\lg 6$.',
        input: { type: 'choice', options: [opt('right', '$x = \\dfrac{\\lg 6}{\\lg 1.5}$'), opt('inside', '$x = \\lg \\dfrac{6}{1.5}$'), opt('minus', '$x = \\lg 6 - \\lg 1.5$')], answer: 'right', shuffle: true },
        line: '$x = \\dfrac{\\lg 6}{\\lg 1.5}$',
        hint: '$\\lg 3 - \\lg 2 = \\lg 1.5$', hintHe: '$\\lg 3 - \\lg 2 = \\lg 1.5$',
        slips: [{ value: 'inside', key: 'inside', msg: 'One log divided by another is not one log.', msgHe: 'לוג חלקי לוג אינו לוג אחד.' }, { value: 'minus', key: 'minus', msg: 'Dividing two logs is not subtracting them.', msgHe: 'חילוק של שני לוגים אינו חיסור שלהם.' }],
      },
      {
        calc: C,
        title: 'To 3 significant figures', titleHe: 'ב-3 ספרות משמעותיות',
        sub: 'Key in the division as it stands.', subHe: 'הקלידו את החילוק כמו שהוא.',
        input: sfIn(c7, '$x =$'),
        line: `$x = ${sf(c7)}$`,
        hint: 'lg 6 ÷ lg 1.5', hintHe: 'lg 6 ÷ lg 1.5',
        slips: [
          { value: sf(lg(6 / 1.5)), key: 'inside', step: 2, msg: 'That is $\\lg \\dfrac{6}{1.5}$. Divide the two logs instead.', msgHe: 'זה $\\lg \\dfrac{6}{1.5}$. במקום זה חלקו את שני הלוגים.' },
          { value: sf(lg(1.5) / lg(6)), key: 'flip', step: 2, msg: 'Upside down: $\\lg 6$ goes on top.', msgHe: 'הפוך: $\\lg 6$ במונה.' },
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
  title: 'Challenge problems',
  titleHe: 'בעיות אתגר',
  items: items.map(keyed),
};

// The answers above, for tests/expequations.test.mjs.
export const answers = { c1x: num(c1x), c2: sf(c2), c4x: num(c4x), c4y: num(c4y), c6x: sf(c6x), c7: sf(c7), ln4: sf(ln(4)) };
