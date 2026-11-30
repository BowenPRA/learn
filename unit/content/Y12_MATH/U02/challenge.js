// Year 12 Maths · Unit 2 · Challenge problems, played by the step engine (unit/src/stepPractice).
// Seven short problems at the pace of a Bagrut question: two shifted powers, an inequality
// with a base below 1, x·e^(3x) = e^5·x (factorise, never divide), simultaneous powers, for
// which k a hidden quadratic has two solutions, e^x = 4e^(−x) + 3, and two bases worked
// exactly and then to 3 s.f. New numbers, inspired by the kind of question the 5-unit
// Bagrut asks; none is copied from a paper.
//
// NOTHING GIVEN AWAY (Bowen, 30 November 2026: "you give away the answer. like you literally
// show the start as 5/2 * 2^x which gives away the whole beginin"). A step's title and sub
// say WHAT to do, never the result of doing it: no intermediate line, no "lg 0.7 < 0", no
// values of y, no equation the student should write. The method is in the Hint, which opens
// only when asked. Where a step used to print a result and ask for the next number, the
// student now writes or chooses that result.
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
/** A fraction as KaTeX: \tfrac{5}{2}, or a whole number. */
const fracTex = (r) => (r[1] === 1 ? `${r[0]}` : `${r[0] < 0 ? '-' : ''}\\tfrac{${Math.abs(r[0])}}{${r[1]}}`);
/** A typed answer to 3 significant figures: right within half a unit of the last figure. */
const sfIn = (v, before) => ({ type: 'number', before, answer: sf(v), tol: 0.5 * 10 ** (Math.floor(Math.log10(Math.abs(v))) - 2) });
const opt = (id, text, textHe) => ({ id, text, textHe: textHe ?? text });
const C = true;
const N = false;

// ---- worked out once
// c1: 2^(x+1) + 2^(x−1) = 20 → (2 + 1/2)·2^x = 20
const c1 = quadModel({ id: 'c1', base: 2, lhs: [[1, 1, 1], [1, 1, -1]], rhs: [20], linear: true });
const c1k = rAdd(rat(2, 1), rat(1, 2));
const c1y = c1.roots[0].r;
const c1x = c1.kept[0].exact;
// c2: 0.7^x < 0.2
const c2 = lg(0.2) / lg(0.7);
// c4: x + 2y = 5 and x = 2y + 2
const c4y = rDiv(rat(5 - 2, 1), rat(4, 1));
const c4x = rAdd(rMul(rat(2, 1), c4y), rat(2, 1));
// c6: e^x = 4e^(−x) + 3 → y² − 3y − 4 = 0
const c6 = quadModel({ id: 'c6', base: 'e', lhs: [[1, 1, 0]], rhs: [[4, -1, 0], 3] });
const [c6r1, c6r2] = c6.roots.map((r) => num(r.r));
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
        title: 'One power of 2', titleHe: 'חזקה אחת של 2',
        sub: 'Write the left side as a number times $2^x$.', subHe: 'כתבו את אגף שמאל כמספר כפול $2^x$.',
        input: { type: 'number', before: '$2^{x + 1} + 2^{x - 1} =$', after: '$\\cdot\\, 2^x$', answer: num(c1k), accept: ['2.5'] },
        line: `$2^{x + 1} + 2^{x - 1} = 2 \\cdot 2^x + \\tfrac12 \\cdot 2^x = ${fracTex(c1k)} \\cdot 2^x$`,
        hint: 'Split each power: $2^{x + 1} = 2^x \\cdot 2^1$.', hintHe: 'פרקו כל חזקה: $2^{x + 1} = 2^x \\cdot 2^1$.',
        slips: [
          { value: '3', key: 'minus', msg: '$2^{x - 1} = 2^x \\div 2$: it is half of $2^x$, not $2^x$.', msgHe: '$2^{x - 1} = 2^x \\div 2$: זה חצי מ-$2^x$, לא $2^x$.' },
          { value: '2', key: 'one', msg: 'Count both terms: $2^{x - 1}$ adds half of $2^x$.', msgHe: 'ספרו את שני האיברים: $2^{x - 1}$ מוסיף חצי מ-$2^x$.' },
          { value: '1', key: 'shift', msg: 'The shifts do not cancel: each one brings its own number.', msgHe: 'ההזזות לא מבטלות זו את זו: כל אחת מביאה מספר משלה.' },
        ],
      },
      {
        calc: N,
        title: 'Then $2^x$', titleHe: 'ואז $2^x$',
        sub: 'Divide both sides.', subHe: 'חלקו את שני האגפים.',
        input: { type: 'number', before: '$2^x =$', answer: num(c1y) },
        line: `$2^x = ${num(c1y)}$`,
        hint: `Dividing by $${fracTex(c1k)}$ is multiplying by $${fracTex([c1k[1], c1k[0]])}$.`, hintHe: `חילוק ב-$${fracTex(c1k)}$ הוא כפל ב-$${fracTex([c1k[1], c1k[0]])}$.`,
        slips: [
          { value: '50', key: 'times', msg: `Divide by $${fracTex(c1k)}$, do not multiply.`, msgHe: `חלקו ב-$${fracTex(c1k)}$, אל תכפלו.` },
          { value: '10', key: 'two', msg: `Divide by $${fracTex(c1k)}$, not by 2.`, msgHe: `חלקו ב-$${fracTex(c1k)}$, לא ב-2.` },
        ],
      },
      {
        key: true,
        calc: N,
        title: 'Find x', titleHe: 'מצאו את x',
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
        sub: 'Which way does the sign point now?', subHe: 'לאיזה כיוון מצביע הסימן עכשיו?',
        input: { type: 'choice', options: [opt('right', '$x > \\dfrac{\\lg 0.2}{\\lg 0.7}$'), opt('keep', '$x < \\dfrac{\\lg 0.2}{\\lg 0.7}$'), opt('flip', '$x > \\dfrac{\\lg 0.7}{\\lg 0.2}$')], answer: 'right', shuffle: true },
        line: '$\\lg 0.7 < 0$, so $x > \\dfrac{\\lg 0.2}{\\lg 0.7}$', lineHe: '$\\lg 0.7 < 0$, ולכן $x > \\dfrac{\\lg 0.2}{\\lg 0.7}$',
        hint: 'Is $\\lg 0.7$ positive or negative?', hintHe: 'האם $\\lg 0.7$ חיובי או שלילי?',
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
        title: 'The other factor', titleHe: 'הגורם השני',
        sub: 'Set it equal to 0.', subHe: 'השוו אותו ל-0.',
        input: { type: 'number', before: '$x =$', answer: num(rat(5, 3)) },
        line: '$e^{3x} = e^5$, so $3x = 5$, $x = \\tfrac{5}{3}$', lineHe: '$e^{3x} = e^5$, ולכן $3x = 5$, $x = \\tfrac{5}{3}$',
        hint: 'Two powers of $e$ are equal when their powers are equal.', hintHe: 'שתי חזקות של $e$ שוות כשהחזקות שלהן שוות.',
        slips: [{ value: '5', key: 'three', msg: 'The power is $3x$: $3x = 5$.', msgHe: 'החזקה היא $3x$: $3x = 5$.' }, { value: '15', key: 'times', msg: '$3x = 5$: divide by 3.', msgHe: '$3x = 5$: חלקו ב-3.' }],
      },
      {
        key: true,
        calc: N,
        title: 'Every solution', titleHe: 'כל הפתרונות',
        input: { type: 'choice', options: [opt('both', '$x = 0$ or $x = \\tfrac53$', '$x = 0$ או $x = \\tfrac53$'), opt('one', '$x = \\tfrac53$ only', '$x = \\tfrac53$ בלבד'), opt('zero', '$x = 0$ only', '$x = 0$ בלבד')], answer: 'both', shuffle: true },
        line: '$x = 0$ or $x = \\tfrac53$', lineHe: '$x = 0$ או $x = \\tfrac53$',
        hint: 'A product is 0 when either factor is 0.', hintHe: 'מכפלה היא 0 כשאחד הגורמים 0.',
        slips: [{ value: 'one', key: 'one', msg: 'The factor $x$ gives $x = 0$ as well.', msgHe: 'הגורם $x$ נותן גם $x = 0$.' }, { value: 'zero', key: 'zero', msg: 'The other factor gives a second solution.', msgHe: 'הגורם השני נותן פתרון שני.' }],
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
        title: 'The first equation', titleHe: 'המשוואה הראשונה',
        sub: 'Write both sides as powers of 2.', subHe: 'כתבו את שני האגפים כחזקות של 2.',
        input: { type: 'choice', options: [opt('right', '$x + 2y = 5$'), opt('noSquare', '$x + y = 5$'), opt('noPower', '$x + 2y = 32$'), opt('times', '$2xy = 5$')], answer: 'right', shuffle: true },
        line: '$2^x \\cdot 2^{2y} = 2^5$, so $x + 2y = 5$', lineHe: '$2^x \\cdot 2^{2y} = 2^5$, ולכן $x + 2y = 5$',
        hint: '$4 = 2^2$. Multiplying powers of 2 adds the powers.', hintHe: '$4 = 2^2$. בכפל חזקות של 2 מחברים את החזקות.',
        slips: [
          { value: 'noSquare', key: 'square', msg: '$4^y = (2^2)^y = 2^{2y}$.', msgHe: '$4^y = (2^2)^y = 2^{2y}$.' },
          { value: 'noPower', key: 'power', msg: 'Compare powers of 2: $32 = 2^5$.', msgHe: 'השוו חזקות של 2: $32 = 2^5$.' },
          { value: 'times', key: 'times', msg: 'Multiplying powers ADDS them: $2^x \\cdot 2^{2y} = 2^{x + 2y}$.', msgHe: 'בכפל חזקות מחברים: $2^x \\cdot 2^{2y} = 2^{x + 2y}$.' },
        ],
      },
      {
        calc: N,
        title: 'The second equation', titleHe: 'המשוואה השנייה',
        sub: 'Write both sides as powers of 3.', subHe: 'כתבו את שני האגפים כחזקות של 3.',
        input: { type: 'choice', options: [opt('right', '$x = 2y + 2$'), opt('bracket', '$x = 2y + 1$'), opt('noSquare', '$x = y + 1$')], answer: 'right', shuffle: true },
        line: '$3^x = 3^{2(y + 1)}$, so $x = 2y + 2$', lineHe: '$3^x = 3^{2(y + 1)}$, ולכן $x = 2y + 2$',
        hint: '$9 = 3^2$', hintHe: '$9 = 3^2$',
        slips: [
          { value: 'bracket', key: 'bracket', msg: '$9^{y + 1} = 3^{2(y + 1)}$: the 2 multiplies the 1 too.', msgHe: '$9^{y + 1} = 3^{2(y + 1)}$: ה-2 כופל גם את ה-1.' },
          { value: 'noSquare', key: 'square', msg: '$9 = 3^2$, so the power doubles.', msgHe: '$9 = 3^2$, ולכן החזקה מוכפלת.' },
        ],
      },
      {
        calc: N,
        title: 'Solve for y', titleHe: 'פתרו עבור y',
        sub: 'Use both equations together.', subHe: 'השתמשו בשתי המשוואות יחד.',
        input: { type: 'number', before: '$y =$', answer: num(c4y) },
        line: `$(2y + 2) + 2y = 5$, $y = ${fracTex(c4y)}$`,
        hint: 'Put $x = 2y + 2$ into $x + 2y = 5$.', hintHe: 'הציבו $x = 2y + 2$ ב-$x + 2y = 5$.',
        slips: [{ value: '3', key: 'four', msg: '$4y = 3$: divide by 4.', msgHe: '$4y = 3$: חלקו ב-4.' }],
      },
      {
        key: true,
        calc: N,
        title: 'Then x', titleHe: 'ואז x',
        input: { type: 'number', before: '$x =$', answer: num(c4x) },
        line: `$x = 2 \\cdot ${fracTex(c4y)} + 2 = ${fracTex(c4x)}$`,
        hint: 'Use either equation.', hintHe: 'השתמשו באחת המשוואות.',
        slips: [{ value: num(rAdd(c4y, rat(2, 1))), key: 'double', msg: `$x = 2y + 2$: double $y$ first.`, msgHe: `$x = 2y + 2$: קודם הכפילו את $y$.` }],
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
        input: { type: 'choice', options: [opt('right', 'Two different positive values of y', 'שני ערכים חיוביים שונים של y'), opt('any', 'Two different values of y', 'שני ערכים שונים של y'), opt('one', 'One positive value of y', 'ערך חיובי אחד של y')], answer: 'right', shuffle: true },
        line: 'Two different positive roots in $y$', lineHe: 'שני שורשים חיוביים שונים ב-$y$',
        hint: 'Which values of $y = 2^x$ give an x?', hintHe: 'אילו ערכים של $y = 2^x$ נותנים x?',
        slips: [{ value: 'any', key: 'any', msg: 'A negative y gives no x: $2^x$ is never negative.', msgHe: 'y שלילי לא נותן x: $2^x$ אף פעם לא שלילי.' }, { value: 'one', key: 'one', msg: 'One value of y gives one x.', msgHe: 'ערך אחד של y נותן x אחד.' }],
      },
      {
        calc: N,
        title: 'The values of k', titleHe: 'ערכי k',
        input: { type: 'choice', options: [opt('right', '$k > 6$'), opt('both', '$k > 6$ or $k < -6$', '$k > 6$ או $k < -6$'), opt('equal', '$k \\ge 6$'), opt('inside', '$-6 < k < 6$')], answer: 'right', shuffle: true },
        line: '$k^2 - 36 > 0$ and $k > 0$: $k > 6$', lineHe: '$k^2 - 36 > 0$ וגם $k > 0$: $k > 6$',
        hint: 'Two different roots: the discriminant is positive. Both positive: their sum, $k$, is positive.', hintHe: 'שני שורשים שונים: הדיסקרימיננטה חיובית. שניהם חיוביים: הסכום שלהם, $k$, חיובי.',
        slips: [
          { value: 'both', key: 'neg', msg: 'For $k < -6$ both roots are negative: no x at all.', msgHe: 'עבור $k < -6$ שני השורשים שליליים: אין x בכלל.' },
          { value: 'equal', key: 'equal', msg: 'At $k = 6$ the root is repeated: one value of y, one x.', msgHe: 'ב-$k = 6$ השורש כפול: ערך אחד של y, x אחד.' },
          { value: 'inside', key: 'inside', msg: 'For $-6 < k < 6$ the discriminant is negative: no roots.', msgHe: 'עבור $-6 < k < 6$ הדיסקרימיננטה שלילית: אין שורשים.' },
        ],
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
        sub: 'Let $y = e^x$.', subHe: 'נציב $y = e^x$.',
        input: { type: 'choice', options: [opt('right', '$y^2 - 3y - 4 = 0$'), opt('sign', '$y^2 - 3y + 4 = 0$'), opt('flip', '$y^2 + 3y - 4 = 0$')], answer: 'right', shuffle: true },
        line: '$y = \\dfrac{4}{y} + 3$, so $y^2 - 3y - 4 = 0$', lineHe: '$y = \\dfrac{4}{y} + 3$, ולכן $y^2 - 3y - 4 = 0$',
        hint: '$e^{-x} = \\dfrac{1}{y}$. Then multiply every term by $y$.', hintHe: '$e^{-x} = \\dfrac{1}{y}$. אחר כך כפלו כל איבר ב-$y$.',
        slips: [{ value: 'sign', key: 'sign', msg: 'Move $4 + 3y$ to the left: both change sign.', msgHe: 'העבירו את $4 + 3y$ לשמאל: שניהם מחליפים סימן.' }, { value: 'flip', key: 'flip', msg: '$3y$ crosses to the left as $-3y$.', msgHe: '$3y$ עובר לשמאל כ-$-3y$.' }],
      },
      {
        calc: N,
        title: 'Solve for y', titleHe: 'פתרו עבור y',
        input: { type: 'choice', options: [opt('right', `$y = ${c6r1}$ or $y = ${c6r2}$`, `$y = ${c6r1}$ או $y = ${c6r2}$`), opt('signs', `$y = ${-c6r1}$ or $y = ${-c6r2}$`, `$y = ${-c6r1}$ או $y = ${-c6r2}$`), opt('plus', '$y = 1$ or $y = 4$', '$y = 1$ או $y = 4$')], answer: 'right', shuffle: true },
        line: '$(y - 4)(y + 1) = 0$',
        hint: 'Two numbers that multiply to $-4$ and add to $3$.', hintHe: 'שני מספרים שמכפלתם $-4$ וסכומם $3$.',
        slips: [{ value: 'signs', key: 'signs', msg: 'The bracket $(y - 4)$ is 0 when $y = 4$, not $-4$.', msgHe: 'הסוגריים $(y - 4)$ מתאפסים כש-$y = 4$, לא $-4$.' }, { value: 'plus', key: 'plus', msg: '$1 \\times 4 = 4$, but the product must be $-4$.', msgHe: '$1 \\times 4 = 4$, אבל המכפלה צריכה להיות $-4$.' }],
      },
      {
        calc: N,
        title: 'Keep or reject', titleHe: 'להשאיר או לפסול',
        sub: 'y stands for $e^x$.', subHe: 'y מסמן את $e^x$.',
        input: { type: 'choice', options: [opt('right', `$y = ${num(c6y)}$ only`, `$y = ${num(c6y)}$ בלבד`), opt('both', `$y = ${num(c6y)}$ and $y = -1$`, `$y = ${num(c6y)}$ ו-$y = -1$`), opt('neg', '$y = -1$ only', '$y = -1$ בלבד')], answer: 'right', shuffle: true },
        line: `$e^x = -1$ is rejected; $e^x = ${num(c6y)}$`, lineHe: `את $e^x = -1$ פוסלים; $e^x = ${num(c6y)}$`,
        hint: 'Can $e^x$ be negative?', hintHe: 'האם $e^x$ יכול להיות שלילי?',
        slips: [{ value: 'both', key: 'both', msg: '$e^x$ is never negative: reject $-1$.', msgHe: '$e^x$ אף פעם לא שלילי: פוסלים את $-1$.' }, { value: 'neg', key: 'neg', msg: 'It is the negative value that is rejected.', msgHe: 'דווקא את הערך השלילי פוסלים.' }],
      },
      {
        key: true,
        calc: C,
        title: 'Find x', titleHe: 'מצאו את x',
        sub: 'To 3 significant figures.', subHe: 'ב-3 ספרות משמעותיות.',
        input: sfIn(c6x, '$x =$'),
        line: `$x = \\ln ${num(c6y)} = ${sf(c6x)}$`,
        hint: 'Take ln of both sides.', hintHe: 'הפעילו ln על שני האגפים.',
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
        title: 'Take lg of both sides', titleHe: 'הפעילו lg על שני האגפים',
        input: { type: 'choice', options: [opt('right', '$(x + 1)\\lg 2 = (x - 1)\\lg 3$'), opt('crossed', '$(x + 1)\\lg 3 = (x - 1)\\lg 2$'), opt('noBracket', '$x + 1\\lg 2 = x - 1\\lg 3$')], answer: 'right', shuffle: true },
        line: '$(x + 1)\\lg 2 = (x - 1)\\lg 3$',
        hint: 'Each power comes down in front of the log of its own base.', hintHe: 'כל חזקה יורדת לפני הלוג של הבסיס שלה.',
        slips: [{ value: 'crossed', key: 'crossed', msg: 'Each power stays with its own base: $x + 1$ with $\\lg 2$.', msgHe: 'כל חזקה נשארת עם הבסיס שלה: $x + 1$ עם $\\lg 2$.' }, { value: 'noBracket', key: 'bracket', msg: 'The whole power comes down, in a bracket.', msgHe: 'כל החזקה יורדת, בסוגריים.' }],
      },
      {
        calc: N,
        title: 'Collect the x terms', titleHe: 'כנסו את איברי x',
        input: { type: 'choice', options: [opt('right', '$x(\\lg 3 - \\lg 2) = \\lg 3 + \\lg 2$'), opt('sign', '$x(\\lg 3 - \\lg 2) = \\lg 3 - \\lg 2$'), opt('plus', '$x(\\lg 3 + \\lg 2) = \\lg 3 + \\lg 2$')], answer: 'right', shuffle: true },
        line: '$x(\\lg 3 - \\lg 2) = \\lg 3 + \\lg 2$',
        hint: 'Multiply out both brackets first.', hintHe: 'קודם פתחו את שני הסוגריים.',
        slips: [{ value: 'sign', key: 'sign', msg: '$-\\lg 3$ crosses to the right as $+\\lg 3$.', msgHe: '$-\\lg 3$ עובר לימין כ-$+\\lg 3$.' }, { value: 'plus', key: 'plus', msg: '$x\\lg 2$ crosses to the right-hand side and changes sign.', msgHe: '$x\\lg 2$ עובר אגף ומחליף סימן.' }],
      },
      {
        calc: N,
        title: 'The exact answer', titleHe: 'התשובה המדויקת',
        input: { type: 'choice', options: [opt('right', '$x = \\dfrac{\\lg 6}{\\lg 1.5}$'), opt('inside', '$x = \\lg \\dfrac{6}{1.5}$'), opt('minus', '$x = \\lg 6 - \\lg 1.5$')], answer: 'right', shuffle: true },
        line: '$x = \\dfrac{\\lg 6}{\\lg 1.5}$',
        hint: 'Write the top as one log and the bottom as one log.', hintHe: 'כתבו את המונה כלוג אחד ואת המכנה כלוג אחד.',
        slips: [{ value: 'inside', key: 'inside', msg: 'One log divided by another is not one log.', msgHe: 'לוג חלקי לוג אינו לוג אחד.' }, { value: 'minus', key: 'minus', msg: 'Dividing two logs is not subtracting them.', msgHe: 'חילוק של שני לוגים אינו חיסור שלהם.' }],
      },
      {
        calc: C,
        title: 'To 3 significant figures', titleHe: 'ב-3 ספרות משמעותיות',
        input: sfIn(c7, '$x =$'),
        line: `$x = ${sf(c7)}$`,
        hint: 'Key in the division as it stands.', hintHe: 'הקלידו את החילוק כמו שהוא.',
        slips: [
          { value: sf(lg(6 / 1.5)), key: 'inside', step: 3, msg: 'That is $\\lg \\dfrac{6}{1.5}$. Divide the two logs instead.', msgHe: 'זה $\\lg \\dfrac{6}{1.5}$. במקום זה חלקו את שני הלוגים.' },
          { value: sf(lg(1.5) / lg(6)), key: 'flip', step: 3, msg: 'Upside down: $\\lg 6$ goes on top.', msgHe: 'הפוך: $\\lg 6$ במונה.' },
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
