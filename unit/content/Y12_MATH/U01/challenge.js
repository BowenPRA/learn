// Year 12 Maths · Unit 1 · Challenge problems, played by the step engine
// (unit/src/stepPractice). Eight short problems at the pace of a Bagrut question, each in
// two or three steps: logs in terms of p and q (typed with letters), a log equation with x
// in the base, a log of a log, given lg x, given log_a b, a power of a log, a function
// value, and the laws changing the domain. New numbers, inspired by the kind of question
// the 5-unit Bagrut asks; none is copied from a paper.
//
// Answers that follow from a given log come from one rule, written once (`given` below):
// with log_a b = k, log_{a^p b^q}(a^m b^n) = (m + nk) / (p + qk). The rest are short
// enough to check by eye; each step's hint shows the move.
// Levels: focus for five, practice for two, challenge for one. English and Hebrew; the
// Hebrew keeps every log inside $…$. Check: checkStepPractice(set).
import { rat, rAdd, rMul, rDiv, ratText } from '../../../src/utils/logs.js';

/** log_{a^p b^q}(a^m b^n) given log_a b = k, as text ("1/2"). p, m may be fractions [n, d]. */
const given = (k, [p, q], [m, n]) => {
  const r = (v) => (Array.isArray(v) ? rat(v[0], v[1]) : rat(v, 1));
  const K = r(k);
  return ratText(rDiv(rAdd(r(m), rMul(r(n), K)), rAdd(r(p), rMul(r(q), K)))).replace('−', '-');
};

const opt = (id, text, textHe) => ({ id, text, textHe: textHe ?? text });
const PQ = { type: 'formula', letters: ['p', 'q'] };

const items = [
  {
    id: 'c1', level: 'focus',
    prompt: '$\\log_a 2 = p$ and $\\log_a 3 = q$. Write each in terms of $p$ and $q$.',
    promptHe: '$\\log_a 2 = p$ ו-$\\log_a 3 = q$. הביעו כל אחד באמצעות $p$ ו-$q$.',
    steps: [
      {
        title: '$\\log_a 72$',
        sub: 'Write 72 with 2s and 3s.', subHe: 'כתבו את 72 בעזרת 2 ו-3.',
        input: { ...PQ, before: '$\\log_a 72 =$', answer: '3p + 2q', show: '3p + 2q' },
        line: '$\\log_a 72 = \\log_a(2^3 \\times 3^2) = 3p + 2q$',
        hint: '$72 = 2^3 \\times 3^2$', hintHe: '$72 = 2^3 \\times 3^2$',
        slips: [{ value: '6pq', key: 'times', msg: 'Logs of a product ADD: $3\\log_a 2 + 2\\log_a 3$.', msgHe: 'לוג של מכפלה הוא סכום: $3\\log_a 2 + 2\\log_a 3$.' }],
      },
      {
        key: true,
        title: '$\\log_a \\dfrac{\\sqrt{6}}{4}$',
        sub: 'A root is a power of one half.', subHe: 'שורש הוא חזקה של חצי.',
        input: { ...PQ, before: '$\\log_a \\dfrac{\\sqrt{6}}{4} =$', answer: '(q - 3p)/2', show: '(q - 3p)/2' },
        line: '$\\tfrac{1}{2}(p + q) - 2p = \\dfrac{q - 3p}{2}$',
        hint: '$\\sqrt{6} = (2 \\times 3)^{1/2}$ and $4 = 2^2$', hintHe: '$\\sqrt{6} = (2 \\times 3)^{1/2}$ ו-$4 = 2^2$',
        slips: [{ value: '(p + q)/2 + 2p', key: 'minus', msg: 'The 4 is underneath: subtract $\\log_a 4 = 2p$.', msgHe: 'ה-4 במכנה: מחסירים $\\log_a 4 = 2p$.' }],
      },
      {
        title: '$\\log_a \\dfrac{a^2}{9}$',
        sub: '$\\log_a a = 1$', subHe: '$\\log_a a = 1$',
        input: { ...PQ, before: '$\\log_a \\dfrac{a^2}{9} =$', answer: '2 - 2q', show: '2 - 2q' },
        line: '$2\\log_a a - 2\\log_a 3 = 2 - 2q$',
        hint: '$\\log_a a^2 = 2$ and $9 = 3^2$', hintHe: '$\\log_a a^2 = 2$ ו-$9 = 3^2$',
        slips: [{ value: '2 + 2q', key: 'sign', msg: 'The 9 is underneath: subtract.', msgHe: 'ה-9 במכנה: מחסירים.' }],
      },
    ],
  },
  {
    id: 'c2', level: 'focus',
    prompt: 'Solve $\\log_x 81 = 4$.', promptHe: 'פתרו $\\log_x 81 = 4$.',
    steps: [
      {
        title: 'Exponential form', titleHe: 'צורת חזקה',
        sub: 'The base is $x$ and the power is 4.', subHe: 'הבסיס הוא $x$ והחזקה היא 4.',
        input: { type: 'choice', options: [opt('right', '$x^4 = 81$'), opt('swap', '$4^x = 81$'), opt('num', '$81^4 = x$')], answer: 'right', shuffle: true },
        line: '$x^4 = 81$',
        hint: '$\\log_a y = n$ means $a^n = y$.', hintHe: '$\\log_a y = n$ פירושו $a^n = y$.',
        slips: [{ value: 'swap', key: 'swap', msg: 'In $\\log_x 81$ the base is $x$.', msgHe: 'ב-$\\log_x 81$ הבסיס הוא $x$.' }, { value: 'num', key: 'num', msg: 'The power stands alone in log form: it is 4.', msgHe: 'בצורת לוג החזקה עומדת לבד: היא 4.' }],
      },
      {
        key: true,
        title: 'Which solutions?', titleHe: 'אילו פתרונות?',
        sub: '$x^4 = 81$ has two real solutions.', subHe: 'ל-$x^4 = 81$ יש שני פתרונות ממשיים.',
        input: { type: 'choice', options: [opt('pos', '$x = 3$ only', '$x = 3$ בלבד'), opt('both', '$x = 3$ or $x = -3$', '$x = 3$ או $x = -3$'), opt('neg', '$x = -3$ only', '$x = -3$ בלבד')], answer: 'pos', shuffle: true },
        line: '$x = 3$ (a base is positive)', lineHe: '$x = 3$ (בסיס חיובי)',
        hint: 'What does a base need?', hintHe: 'מה בסיס צריך?',
        slips: [{ value: 'both', key: 'both', msg: 'A base must be positive: $-3$ cannot be a base.', msgHe: 'בסיס חייב להיות חיובי: $-3$ לא יכול להיות בסיס.' }, { value: 'neg', key: 'neg', msg: 'A negative base has no logs.', msgHe: 'לבסיס שלילי אין לוגים.' }],
      },
    ],
  },
  {
    id: 'c3', level: 'focus',
    prompt: 'Solve $\\log_2(\\log_3 x) = 1$.', promptHe: 'פתרו $\\log_2(\\log_3 x) = 1$.',
    steps: [
      {
        title: 'The outer log first', titleHe: 'קודם הלוג החיצוני',
        sub: '$\\log_2(\\ldots) = 1$, so what is inside?', subHe: '$\\log_2(\\ldots) = 1$, אז מה בפנים?',
        input: { type: 'number', before: '$\\log_3 x =$', answer: '2' },
        line: '$\\log_3 x = 2^1 = 2$',
        hint: '$\\log_2 y = 1$ means $y = 2^1$.', hintHe: '$\\log_2 y = 1$ פירושו $y = 2^1$.',
        slips: [{ value: '1', key: 'same', msg: 'The 1 is the power of 2: what is inside is $2^1$.', msgHe: 'ה-1 הוא החזקה של 2: מה שבפנים הוא $2^1$.' }],
      },
      {
        key: true,
        title: 'Then the inner log', titleHe: 'אחר כך הלוג הפנימי',
        sub: '$\\log_3 x = 2$', subHe: '$\\log_3 x = 2$',
        input: { type: 'number', before: '$x =$', answer: '9' },
        line: '$x = 3^2 = 9$',
        hint: '$\\log_3 x = 2$ means $x = 3^2$.', hintHe: '$\\log_3 x = 2$ פירושו $x = 3^2$.',
        slips: [{ value: '8', key: 'base2', msg: 'That is $2^3$. Here the base is 3: $3^2$.', msgHe: 'זה $2^3$. כאן הבסיס הוא 3: $3^2$.' }, { value: '6', key: 'times', msg: 'That is $3 \\times 2$. Raise 3 to the power 2.', msgHe: 'זה $3 \\times 2$. העלו את 3 בחזקת 2.' }],
      },
    ],
  },
  {
    id: 'c4', level: 'practice',
    prompt: '$\\lg x = 0.7$. Find each value.', promptHe: '$\\lg x = 0.7$. מצאו כל ערך.',
    steps: [
      {
        key: true,
        title: '$\\lg(100x)$',
        sub: '$\\lg 100 = 2$', subHe: '$\\lg 100 = 2$',
        input: { type: 'number', before: '$\\lg(100x) =$', answer: '2.7' },
        line: '$\\lg 100 + \\lg x = 2 + 0.7 = 2.7$',
        hint: 'A product: add the logs.', hintHe: 'מכפלה: מחברים את הלוגים.',
        slips: [{ value: '70', key: 'times', msg: '$\\lg(100x)$ is $\\lg 100 + \\lg x$, not $100 \\lg x$.', msgHe: '$\\lg(100x)$ זה $\\lg 100 + \\lg x$, לא $100 \\lg x$.' }],
      },
      {
        title: '$\\lg \\sqrt{x}$',
        sub: 'A root is a power of one half.', subHe: 'שורש הוא חזקה של חצי.',
        input: { type: 'number', before: '$\\lg \\sqrt{x} =$', answer: '0.35' },
        line: '$\\tfrac{1}{2}\\lg x = 0.35$',
        hint: '$\\lg x^{1/2} = \\tfrac{1}{2}\\lg x$', hintHe: '$\\lg x^{1/2} = \\tfrac{1}{2}\\lg x$',
        slips: [{ value: '0.837', key: 'root', msg: 'That is $\\sqrt{0.7}$. Halve the log instead.', msgHe: 'זה $\\sqrt{0.7}$. במקום זה, חצו את הלוג.' }],
      },
      {
        title: '$\\lg \\dfrac{1}{x^2}$',
        sub: '$\\dfrac{1}{x^2} = x^{-2}$', subHe: '$\\dfrac{1}{x^2} = x^{-2}$',
        input: { type: 'number', before: '$\\lg \\dfrac{1}{x^2} =$', answer: '-1.4' },
        line: '$-2\\lg x = -1.4$',
        hint: 'The power $-2$ comes down in front.', hintHe: 'החזקה $-2$ יורדת לפני הלוג.',
        slips: [{ value: '1.4', key: 'sign', step: 2, msg: 'Check the sign: $\\dfrac{1}{x^2}$ is a negative power.', msgHe: 'בדקו את הסימן: $\\dfrac{1}{x^2}$ היא חזקה שלילית.' }],
      },
    ],
  },
  {
    id: 'c5', level: 'practice',
    prompt: '$\\log_a b = 4$. Find each value.', promptHe: '$\\log_a b = 4$. מצאו כל ערך.',
    steps: [
      {
        title: '$\\log_b a^2$',
        sub: '$b = a^4$, so $a = b^{1/4}$.', subHe: '$b = a^4$, ולכן $a = b^{1/4}$.',
        input: { type: 'number', before: '$\\log_b a^2 =$', answer: given(4, [0, 1], [2, 0]) },
        line: `$a^2 = b^{1/2}$, so $\\log_b a^2 = ${given(4, [0, 1], [2, 0]).replace('1/2', '\\tfrac{1}{2}')}$`,
        lineHe: `$a^2 = b^{1/2}$, ולכן $\\log_b a^2 = ${given(4, [0, 1], [2, 0]).replace('1/2', '\\tfrac{1}{2}')}$`,
        hint: 'Write $a^2$ as a power of $b$.', hintHe: 'כתבו את $a^2$ כחזקה של $b$.',
        slips: [{ value: '8', key: 'times', msg: 'That is $\\log_a b^2$. Here the base is $b$.', msgHe: 'זה $\\log_a b^2$. כאן הבסיס הוא $b$.' }],
      },
      {
        title: '$\\log_{\\sqrt{a}} b$',
        sub: '$\\sqrt{a} = a^{1/2}$', subHe: '$\\sqrt{a} = a^{1/2}$',
        input: { type: 'number', before: '$\\log_{\\sqrt{a}} b =$', answer: given(4, [[1, 2], 0], [0, 1]) },
        line: `$b = a^4 = (a^{1/2})^8$, so $\\log_{\\sqrt{a}} b = ${given(4, [[1, 2], 0], [0, 1])}$`,
        lineHe: `$b = a^4 = (a^{1/2})^8$, ולכן $\\log_{\\sqrt{a}} b = ${given(4, [[1, 2], 0], [0, 1])}$`,
        hint: '$a^4 = (a^{1/2})^{?}$', hintHe: '$a^4 = (a^{1/2})^{?}$',
        slips: [{ value: '2', key: 'half', step: 1, msg: 'A smaller base needs a BIGGER power: $(a^{1/2})^2 = a$, not $a^4$.', msgHe: 'בסיס קטן יותר צריך חזקה גדולה יותר: $(a^{1/2})^2 = a$, לא $a^4$.' }],
      },
    ],
  },
  {
    id: 'c6', level: 'focus',
    prompt: 'Find the exact value of $3^{2\\log_3 5 - 1}$.', promptHe: 'מצאו את הערך המדויק של $3^{2\\log_3 5 - 1}$.',
    steps: [
      {
        title: 'The power law first', titleHe: 'קודם חוק החזקה',
        sub: '$2\\log_3 5 = \\log_3 5^2$', subHe: '$2\\log_3 5 = \\log_3 5^2$',
        input: { type: 'number', before: '$2\\log_3 5 = \\log_3$', answer: '25' },
        line: '$3^{\\log_3 25 - 1}$',
        hint: '$5^2$', hintHe: '$5^2$',
        slips: [{ value: '10', key: 'times', msg: 'The 2 is a power: $5^2$.', msgHe: 'ה-2 הוא חזקה: $5^2$.' }],
      },
      {
        key: true,
        title: 'Split the power', titleHe: 'פרקו את החזקה',
        sub: '$3^{m - 1} = 3^m \\div 3$, and $3^{\\log_3 25} = 25$.', subHe: '$3^{m - 1} = 3^m \\div 3$, ו-$3^{\\log_3 25} = 25$.',
        input: { type: 'number', before: '$3^{\\log_3 25 - 1} =$', answer: '25/3' },
        line: '$= \\dfrac{25}{3}$',
        hint: 'A power and a log of the same base undo each other.', hintHe: 'חזקה ולוג באותו בסיס מבטלים זה את זה.',
        slips: [{ value: '24', key: 'minus', msg: 'The $-1$ is in the power: divide by $3^1$, do not take 1 away.', msgHe: 'ה-$-1$ נמצא בחזקה: מחלקים ב-$3^1$, לא מחסירים 1.' }],
      },
    ],
  },
  {
    id: 'c7', level: 'challenge',
    prompt: '$f(x) = \\ln(x^2 - 4x)$. Find $f(5) - f(-1)$.', promptHe: '$f(x) = \\ln(x^2 - 4x)$. מצאו את $f(5) - f(-1)$.',
    steps: [
      {
        title: '$f(5)$',
        sub: 'Put 5 into the inside.', subHe: 'הציבו 5 בביטוי שבפנים.',
        input: { type: 'number', before: '$f(5) = \\ln$', answer: '5' },
        line: '$f(5) = \\ln(25 - 20) = \\ln 5$',
        hint: '$5^2 - 4 \\times 5$', hintHe: '$5^2 - 4 \\times 5$',
        slips: [{ value: '45', key: 'plus', msg: 'It is $25 - 20$.', msgHe: 'זה $25 - 20$.' }],
      },
      {
        title: '$f(-1)$',
        sub: 'Careful with the signs.', subHe: 'זהירות עם הסימנים.',
        input: { type: 'number', before: '$f(-1) = \\ln$', answer: '5' },
        line: '$f(-1) = \\ln(1 + 4) = \\ln 5$',
        hint: '$(-1)^2 = 1$ and $-4 \\times (-1) = 4$', hintHe: '$(-1)^2 = 1$ ו-$-4 \\times (-1) = 4$',
        slips: [{ value: '-3', key: 'sign', msg: '$-4 \\times (-1) = +4$, so the inside is $1 + 4$.', msgHe: '$-4 \\times (-1) = +4$, ולכן הביטוי הוא $1 + 4$.' }],
      },
      {
        title: 'Subtract', titleHe: 'חסרו',
        sub: 'Both are the same log.', subHe: 'שניהם אותו לוג.',
        input: { type: 'number', before: '$f(5) - f(-1) =$', answer: '0' },
        line: '$\\ln 5 - \\ln 5 = 0$',
        hint: '$\\ln 5 - \\ln 5$', hintHe: '$\\ln 5 - \\ln 5$',
        slips: [{ value: '1', key: 'divided', step: 2, msg: 'That is $\\ln 5 \\div \\ln 5$. Work out $f(-1)$ again, then subtract.', msgHe: 'זה $\\ln 5 \\div \\ln 5$. חשבו שוב את $f(-1)$, ואז חסרו.' }],
      },
    ],
  },
  {
    id: 'c8', level: 'focus',
    prompt: 'For which $x$ is $\\lg(x - 2) + \\lg(x - 5) = \\lg(x^2 - 7x + 10)$ true?',
    promptHe: 'לאילו ערכי $x$ מתקיים $\\lg(x - 2) + \\lg(x - 5) = \\lg(x^2 - 7x + 10)$?',
    steps: [
      {
        title: 'Factorise the right side', titleHe: 'פרקו את האגף הימני',
        sub: 'Which two numbers multiply to 10 and add to $-7$?', subHe: 'אילו שני מספרים מכפלתם 10 וסכומם $-7$?',
        input: { type: 'choice', options: [opt('f', '$(x - 2)(x - 5)$'), opt('w', '$(x + 2)(x + 5)$')], answer: 'f', shuffle: true },
        line: '$x^2 - 7x + 10 = (x - 2)(x - 5)$',
        hint: 'Try $x = 2$: is the right side 0?', hintHe: 'נסו $x = 2$: האם האגף הימני 0?',
        slips: [{ value: 'w', key: 'signs', msg: 'That gives $+7x$. The signs are the wrong way.', msgHe: 'זה נותן $+7x$. הסימנים הפוכים.' }],
      },
      {
        key: true,
        title: 'Where both sides exist', titleHe: 'איפה שני האגפים קיימים',
        sub: 'The left side needs each log.', subHe: 'האגף השמאלי צריך כל לוג בנפרד.',
        input: { type: 'choice', options: [opt('right', '$x > 5$'), opt('right2', '$x < 2$ or $x > 5$', '$x < 2$ או $x > 5$'), opt('all', 'Every $x$', 'כל $x$')], answer: 'right', shuffle: true },
        line: '$x > 5$',
        hint: '$x - 2 > 0$ and $x - 5 > 0$', hintHe: '$x - 2 > 0$ וגם $x - 5 > 0$',
        slips: [
          { value: 'right2', key: 'rhs', msg: 'That is where the right side exists. At $x = 0$ the left side does not.', msgHe: 'שם קיים האגף הימני. ב-$x = 0$ האגף השמאלי לא קיים.' },
          { value: 'all', key: 'all', msg: 'At $x = 3$ the inside of $\\lg(x - 5)$ is negative.', msgHe: 'ב-$x = 3$ הביטוי שבתוך $\\lg(x - 5)$ שלילי.' },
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
