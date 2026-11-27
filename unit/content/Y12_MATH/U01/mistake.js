// Year 12 Maths · Unit 1 · Find the mistake, played by the step engine (unit/src/stepPractice).
// Seven of Mr Bowen's workings, each with one wrong line: the student finds the line,
// writes it correctly, then finishes. The mistakes are the ones the lesson warns about:
// adding inside a log, a number in front multiplied instead of raised, a number written as
// a log of itself, a half taken instead of a square root, two logs divided, a power that is
// a fraction missed, and a law used before the domain. m5's last line is right although a
// line before it is wrong.
//
// His lines are written here (they are the mistakes); every right answer comes from
// utils/logs.js (deriveLogItem), so the corrections cannot drift from the Log Simplifier.
// Levels: focus for five, practice for two (the line and the answer). English and Hebrew;
// every inequality and log inside $…$. Check: checkStepPractice(set) from stepPractice/check.js.
import { deriveLogItem, ratText } from '../../../src/utils/logs.js';

const combine = (base, terms, number) => deriveLogItem({ kind: 'combine', base, terms, ...(number ? { number } : {}) });
const num = (r) => ratText(r).replace('−', '-');

/**
 * One of his workings. `lines` are his lines after the question ({ tex, he? }: a line may
 * be words with $…$ maths, and `he` its Hebrew); `wrong` is the wrong line (1 = first);
 * `why` explains it; `right[k]` says why line k is fine; `fix` and `finish` are the steps
 * after the line is found.
 */
function mistake({ id, level, question, questionHe, lines, wrong, why, right, fix, finish }) {
  const text = (l) => (l.he ? l.tex : `$${l.tex}$`);
  const textHe = (l) => (l.he ? l.he : `$${l.tex}$`);
  const choose = {
    key: true,
    title: 'Find the wrong line', titleHe: 'מצאו את השורה השגויה',
    sub: 'Check each line against the laws.', subHe: 'בדקו כל שורה מול החוקים.',
    input: {
      type: 'choice',
      options: lines.map((l, i) => ({ id: `l${i + 1}`, text: `Line ${i + 1}:  ${text(l)}`, textHe: `שורה ${i + 1}:  ${textHe(l)}` })),
      answer: `l${wrong}`,
    },
    line: `Line ${wrong} is wrong.`, lineHe: `שורה ${wrong} שגויה.`,
    hint: 'Which law does each line use? Is it a real law?', hintHe: 'באיזה חוק משתמשת כל שורה? האם זה חוק אמיתי?',
    why: why[0], whyHe: why[1],
    slips: lines.map((_, i) => i + 1).filter((k) => k !== wrong).map((k) => ({ value: `l${k}`, key: `line${k}`, msg: right[k][0], msgHe: right[k][1] })),
  };
  return {
    id, level,
    prompt: `Mr Bowen simplified ${question}. One line is wrong.`,
    promptHe: `מר בואן פישט את ${questionHe || question}. שורה אחת שגויה.`,
    table: {
      head: ['', 'His working'], headHe: ['', 'הדרך שלו'],
      rows: lines.map((l, i) => [`Line ${i + 1}`, text(l)]),
      rowsHe: lines.map((l, i) => [`שורה ${i + 1}`, textHe(l)]),
    },
    steps: [choose, fix, ...(finish ? [finish] : [])],
  };
}

const keyed = (item) => ({
  ...item,
  steps: item.steps.map((s, i) => ({ ...s, slips: (s.slips || []).map((sl) => ({ ...sl, key: `s${i + 1}.${sl.key}` })) })),
});

const m1 = combine(10, [[1, 25], [1, 4]]);
const m2 = combine(2, [[3, 4], [-1, 8]]);
const m3 = combine(5, [[1, 3]], 2);
const m4 = combine(10, [['1/2', 36], [1, 5]]);
const m5 = combine(3, [[1, 54], [-1, 2]]);
const m6 = combine(8, [[1, 4], [1, 8]]);

const items = [
  mistake({
    id: 'm1', level: 'focus',
    question: '$\\lg 25 + \\lg 4$',
    lines: [{ tex: '= \\lg(25 + 4)' }, { tex: '= \\lg 29' }],
    wrong: 1,
    why: ['Adding logs multiplies the numbers inside. It is never the log of the sum.', 'חיבור לוגים כופל את המספרים שבפנים. אף פעם לא הלוג של הסכום.'],
    right: { 2: ['Line 2 follows from line 1. The mistake is before it.', 'שורה 2 נובעת משורה 1. הטעות לפניה.'] },
    fix: {
      title: 'Write line 1 correctly', titleHe: 'כתבו את שורה 1 נכון',
      sub: 'Plus multiplies.', subHe: 'חיבור כופל.',
      input: { type: 'number', before: '$\\lg 25 + \\lg 4 = \\lg$', answer: num(m1.value) },
      line: `$= \\lg ${num(m1.value)}$`,
      hint: '$25 \\times 4$', hintHe: '$25 \\times 4$',
      slips: [{ value: '29', key: 'his', msg: 'That is his line: 25 + 4.', msgHe: 'זו השורה שלו: 25 + 4.' }],
    },
    finish: {
      title: 'Finish it', titleHe: 'סיימו',
      sub: `Is ${num(m1.value)} a power of 10?`, subHe: `האם ${num(m1.value)} הוא חזקה של 10?`,
      input: { type: 'number', before: `$\\lg ${num(m1.value)} =$`, answer: num(m1.exponent) },
      line: `$= ${num(m1.exponent)}$`,
      hint: '$100 = 10^{?}$', hintHe: '$100 = 10^{?}$',
      slips: [{ value: '100', key: 'number', msg: 'That is the number inside. The log is the power.', msgHe: 'זה המספר שבפנים. הלוג הוא החזקה.' }],
    },
  }),
  mistake({
    id: 'm2', level: 'focus',
    question: '$3\\log_2 4 - \\log_2 8$',
    lines: [{ tex: '= \\log_2 12 - \\log_2 8' }, { tex: '= \\log_2 \\dfrac{12}{8}' }, { tex: '= \\log_2 \\dfrac{3}{2}' }],
    wrong: 1,
    why: ['The 3 in front is a power: $3\\log_2 4 = \\log_2 4^3$, not $\\log_2(3 \\times 4)$.', 'ה-3 שלפני הלוג הוא חזקה: $3\\log_2 4 = \\log_2 4^3$, לא $\\log_2(3 \\times 4)$.'],
    right: {
      2: ['Line 2 is the division law, used right on line 1.', 'שורה 2 היא חוק המנה, בשימוש נכון על שורה 1.'],
      3: ['Line 3 simplifies the fraction in line 2.', 'שורה 3 מצמצמת את השבר שבשורה 2.'],
    },
    fix: {
      title: 'Write line 1 correctly', titleHe: 'כתבו את שורה 1 נכון',
      sub: 'The number in front goes inside as a power.', subHe: 'המקדם נכנס פנימה כחזקה.',
      input: { type: 'number', before: '$3\\log_2 4 = \\log_2$', answer: '64' },
      line: '$= \\log_2 64 - \\log_2 8$',
      hint: '$4^3 = 4 \\times 4 \\times 4$', hintHe: '$4^3 = 4 \\times 4 \\times 4$',
      slips: [{ value: '12', key: 'his', msg: 'That is his line: 3 × 4. Raise 4 to the power 3.', msgHe: 'זו השורה שלו: 3 × 4. העלו את 4 בחזקת 3.' }],
    },
    finish: {
      title: 'Finish it', titleHe: 'סיימו',
      sub: 'Divide, then find the power.', subHe: 'חלקו, ואז מצאו את החזקה.',
      input: { type: 'number', before: '$\\log_2 64 - \\log_2 8 =$', answer: num(m2.exponent) },
      line: `$= \\log_2 8 = ${num(m2.exponent)}$`,
      hint: '$\\dfrac{64}{8} = 8 = 2^{?}$', hintHe: '$\\dfrac{64}{8} = 8 = 2^{?}$',
      slips: [{ value: '8', key: 'number', msg: 'That is the number inside. The log is the power of 2.', msgHe: 'זה המספר שבפנים. הלוג הוא החזקה של 2.' }],
    },
  }),
  mistake({
    id: 'm3', level: 'focus',
    question: '$2 + \\log_5 3$',
    questionHe: '$2 + \\log_5 3$',
    lines: [{ tex: '= \\log_5 2 + \\log_5 3' }, { tex: '= \\log_5 6' }],
    wrong: 1,
    why: ['2 is not $\\log_5 2$. It is $\\log_5 5^2 = \\log_5 25$.', '2 זה לא $\\log_5 2$. זה $\\log_5 5^2 = \\log_5 25$.'],
    right: { 2: ['Line 2 is the multiplication law, used right on line 1.', 'שורה 2 היא חוק המכפלה, בשימוש נכון על שורה 1.'] },
    fix: {
      title: 'Write the 2 as a log', titleHe: 'כתבו את 2 כלוג',
      sub: '$\\log_5 5^k = k$', subHe: '$\\log_5 5^k = k$',
      input: { type: 'number', before: '$2 = \\log_5$', answer: num(m3.numbers[0].arg) },
      line: `$= \\log_5 ${num(m3.numbers[0].arg)} + \\log_5 3$`,
      hint: '$5^2 = ?$', hintHe: '$5^2 = ?$',
      slips: [{ value: '10', key: 'times', msg: 'That is 2 × 5. The base to the power 2.', msgHe: 'זה 2 × 5. הבסיס בחזקת 2.' }, { value: '2', key: 'his', msg: 'That is his line.', msgHe: 'זו השורה שלו.' }],
    },
    finish: {
      title: 'Finish it', titleHe: 'סיימו',
      sub: 'One log. Is it a power of 5?', subHe: 'לוג אחד. האם זה חזקה של 5?',
      input: { type: 'number', before: '$\\log_5 25 + \\log_5 3 = \\log_5$', answer: num(m3.value) },
      line: `$= \\log_5 ${num(m3.value)}$`,
      hint: '$25 \\times 3$', hintHe: '$25 \\times 3$',
      slips: [{ value: '28', key: 'added', msg: 'Plus multiplies: 25 × 3.', msgHe: 'חיבור כופל: 25 × 3.' }],
    },
  }),
  mistake({
    id: 'm4', level: 'focus',
    question: '$\\tfrac{1}{2}\\lg 36 + \\lg 5$',
    lines: [{ tex: '= \\lg 18 + \\lg 5' }, { tex: '= \\lg 90' }],
    wrong: 1,
    why: ['A power of $\\tfrac{1}{2}$ is a square root: $36^{1/2} = 6$, not half of 36.', 'חזקה של $\\tfrac{1}{2}$ היא שורש ריבועי: $36^{1/2} = 6$, לא חצי מ-36.'],
    right: { 2: ['Line 2 is the multiplication law, used right on line 1.', 'שורה 2 היא חוק המכפלה, בשימוש נכון על שורה 1.'] },
    fix: {
      title: 'Write line 1 correctly', titleHe: 'כתבו את שורה 1 נכון',
      sub: '$\\tfrac{1}{2}\\lg 36 = \\lg 36^{1/2}$', subHe: '$\\tfrac{1}{2}\\lg 36 = \\lg 36^{1/2}$',
      input: { type: 'number', before: '$\\tfrac{1}{2}\\lg 36 = \\lg$', answer: '6' },
      line: '$= \\lg 6 + \\lg 5$',
      hint: '$\\sqrt{36}$', hintHe: '$\\sqrt{36}$',
      slips: [{ value: '18', key: 'half', msg: 'That is his line: half of 36. Take the square root.', msgHe: 'זו השורה שלו: חצי מ-36. הוציאו שורש ריבועי.' }],
    },
    finish: {
      title: 'Finish it', titleHe: 'סיימו',
      sub: 'One log. Is it a power of 10?', subHe: 'לוג אחד. האם זה חזקה של 10?',
      input: { type: 'number', before: '$\\lg 6 + \\lg 5 = \\lg$', answer: num(m4.value) },
      line: `$= \\lg ${num(m4.value)}$`,
      hint: '$6 \\times 5$', hintHe: '$6 \\times 5$',
      slips: [{ value: '11', key: 'added', msg: 'Plus multiplies: 6 × 5.', msgHe: 'חיבור כופל: 6 × 5.' }],
    },
  }),
  mistake({
    id: 'm5', level: 'practice',
    question: '$\\log_3 54 - \\log_3 2$',
    lines: [{ tex: '= \\dfrac{\\log_3 54}{\\log_3 2}' }, { tex: '= \\log_3 27' }, { tex: '= 3' }],
    wrong: 1,
    why: ['Minus divides the numbers INSIDE: $\\log_3 \\dfrac{54}{2}$. Dividing two logs is not a law. His answer is right only by luck.', 'חיסור מחלק את המספרים שבפנים: $\\log_3 \\dfrac{54}{2}$. חילוק של שני לוגים הוא לא חוק. התשובה שלו נכונה רק במקרה.'],
    right: {
      2: ['$\\log_3 27$ is right, but it does not follow from line 1: $\\dfrac{\\log_3 54}{\\log_3 2}$ is about 5.75.', '$\\log_3 27$ נכון, אבל הוא לא נובע משורה 1: $\\dfrac{\\log_3 54}{\\log_3 2}$ שווה בערך 5.75.'],
      3: ['$27 = 3^3$: line 3 is right.', '$27 = 3^3$: שורה 3 נכונה.'],
    },
    fix: {
      title: 'Write line 1 correctly', titleHe: 'כתבו את שורה 1 נכון',
      sub: 'Minus divides the numbers inside.', subHe: 'חיסור מחלק את המספרים שבפנים.',
      input: { type: 'number', before: '$\\log_3 54 - \\log_3 2 = \\log_3$', answer: num(m5.value) },
      line: `$= \\log_3 ${num(m5.value)}$`,
      hint: '$54 \\div 2$', hintHe: '$54 \\div 2$',
      slips: [{ value: '52', key: 'minus', msg: 'Minus divides: 54 ÷ 2.', msgHe: 'חיסור מחלק: 54 ÷ 2.' }],
    },
    finish: {
      title: 'Finish it', titleHe: 'סיימו',
      sub: 'Write 27 as a power of 3.', subHe: 'כתבו את 27 כחזקה של 3.',
      input: { type: 'number', before: '$\\log_3 27 =$', answer: num(m5.exponent) },
      line: `$= ${num(m5.exponent)}$`,
      hint: '$3 \\times 3 \\times 3$', hintHe: '$3 \\times 3 \\times 3$',
      slips: [{ value: '9', key: 'third', msg: '27 ÷ 3 = 9, but the log is the power: 3 to what power is 27?', msgHe: '27 ÷ 3 = 9, אבל הלוג הוא החזקה: 3 בחזקת מה נותן 27?' }],
    },
  }),
  mistake({
    id: 'm6', level: 'focus',
    question: '$\\log_8 4 + \\log_8 8$',
    lines: [{ tex: '= \\log_8 32' }, { tex: '32 is not a power of 8, so it stays $\\log_8 32$.', he: '32 אינו חזקה של 8, ולכן נשאר $\\log_8 32$.' }],
    wrong: 2,
    why: ['$32 = 2^5$ and $8 = 2^3$, so $32 = 8^{5/3}$. A power can be a fraction.', '$32 = 2^5$ ו-$8 = 2^3$, ולכן $32 = 8^{5/3}$. חזקה יכולה להיות שבר.'],
    right: { 1: ['Line 1 is the multiplication law: 4 × 8 = 32.', 'שורה 1 היא חוק המכפלה: 4 × 8 = 32.'] },
    fix: {
      title: 'Finish it correctly', titleHe: 'סיימו נכון',
      sub: 'Write 32 and 8 as powers of 2.', subHe: 'כתבו את 32 ואת 8 כחזקות של 2.',
      input: { type: 'number', before: '$\\log_8 32 =$', answer: num(m6.exponent) },
      line: `$= \\dfrac{5}{3}$`,
      hint: 'Divide the powers of 2: 5 and 3.', hintHe: 'חלקו את החזקות של 2: 5 ו-3.',
      slips: [{ value: '3/5', key: 'upside', msg: 'Upside down: $8^{3/5}$ is not 32.', msgHe: 'הפוך: $8^{3/5}$ אינו 32.' }, { value: '4', key: 'div', msg: '32 ÷ 8 = 4, but a log is a power, not a division.', msgHe: '32 ÷ 8 = 4, אבל לוג הוא חזקה, לא חילוק.' }],
    },
  }),
  mistake({
    id: 'm7', level: 'focus',
    question: 'the domain of $f(x) = \\lg(x - 1) + \\lg(x + 2)$',
    questionHe: 'את תחום ההגדרה של $f(x) = \\lg(x - 1) + \\lg(x + 2)$',
    lines: [
      { tex: 'f(x) = \\lg\\big((x - 1)(x + 2)\\big)' },
      { tex: '(x - 1)(x + 2) > 0' },
      { tex: 'So $x < -2$ or $x > 1$.', he: 'ולכן $x < -2$ או $x > 1$.' },
    ],
    wrong: 1,
    why: ['He used the law before finding the domain. $f$ needs each log: $x - 1 > 0$ and $x + 2 > 0$.', 'הוא השתמש בחוק לפני שמצא את תחום ההגדרה. $f$ צריכה כל לוג בנפרד: $x - 1 > 0$ וגם $x + 2 > 0$.'],
    right: {
      2: ['Line 2 is right for the log in line 1, but line 1 has a bigger domain than $f$.', 'שורה 2 נכונה ללוג שבשורה 1, אבל לשורה 1 יש תחום הגדרה גדול יותר מ-$f$.'],
      3: ['Line 3 solves line 2 correctly. The mistake is before it.', 'שורה 3 פותרת נכון את שורה 2. הטעות לפניה.'],
    },
    fix: {
      key: true,
      title: 'The domain of f', titleHe: 'תחום ההגדרה של f',
      sub: 'Each log on its own, then both at once.', subHe: 'כל לוג לבד, ואז שניהם יחד.',
      input: { type: 'choice', options: [{ id: 'right', text: '$x > 1$' }, { id: 'his', text: '$x < -2$ or $x > 1$', textHe: '$x < -2$ או $x > 1$' }, { id: 'one', text: '$x > -2$' }], answer: 'right', shuffle: true },
      line: '$x > 1$',
      hint: '$x > 1$ and $x > -2$', hintHe: '$x > 1$ וגם $x > -2$',
      slips: [
        { value: 'his', key: 'his', msg: 'That is his answer. At $x = -3$, $\\lg(x - 1)$ does not exist.', msgHe: 'זו התשובה שלו. ב-$x = -3$, $\\lg(x - 1)$ לא קיים.' },
        { value: 'one', key: 'one', msg: 'At $x = 0$, $\\lg(x - 1)$ does not exist.', msgHe: 'ב-$x = 0$, $\\lg(x - 1)$ לא קיים.' },
      ],
    },
  }),
];

export default {
  title: 'Find the mistake',
  titleHe: 'מצאו את הטעות',
  items: items.map(keyed),
};
