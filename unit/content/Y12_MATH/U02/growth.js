// Year 12 Maths · Unit 2 · Growth and decay, played by the step engine (unit/src/stepPractice).
// Six models at the pace of a Bagrut question: a medicine, a cooling drink, a car's value
// from one fact (with the rounding-k-too-soon trap), two readings of A0·bⁿ, a doubling time,
// and two cultures that meet. New numbers, inspired by the kind of question the 5-unit
// Bagrut asks; none is copied from a paper.
//
// CALCULATOR OR NOT (Bowen, 30 November 2026): a calculator task, but not every step needs
// one. Each step carries `calc`, drawn as its Calculator / No calculator badge: the start
// value and the long-run value are exact; a time or a constant to 3 s.f. is not.
// NOTHING GIVEN AWAY (Bowen, 30 November 2026: "you give away the answer"): a step's sub
// says what to do, never an intermediate result; the method is in the Hint, opened on
// request.
// Every number a student types is worked out below from the model (`sfIn`), never typed:
// a 3 s.f. answer is marked within half a unit of its last figure, so 7.167 is right and
// 7.2 is not.
// Levels: focus for four, practice for one, challenge for one. English and Hebrew; the
// Hebrew keeps every expression inside $…$. Check: checkStepPractice(set).
import { sfString } from '../../../src/utils/expEquations.js';

const ln = Math.log;
const lg = Math.log10;
const sf = (v) => sfString(v);
/** A typed answer to 3 significant figures: right within half a unit of the last figure. */
const sfIn = (v, before, beforeHe) => ({
  type: 'number',
  before,
  ...(beforeHe ? { beforeHe } : {}),
  answer: sf(v),
  tol: 0.5 * 10 ** (Math.floor(Math.log10(Math.abs(v))) - 2),
});
const opt = (id, text, textHe) => ({ id, text, textHe: textHe ?? text });
const C = true;
const N = false;

// ---- the models, worked out once
const g1 = { at3: 60 * Math.exp(-0.25 * 3), to10: ln(6) / 0.25 };
const g2 = { to50: -ln(30 / 75) / 0.06, forgot: ln(75 / 50) / 0.06 };
const k3 = ln(18000 / 12000) / 3;
const g3 = { k: k3, at10: 18000 * Math.exp(-10 * k3), early: 18000 * Math.exp(-10 * Number(sf(k3))), line: 6000 / 18000 / 3, to6000: ln(3) / k3 };
const g4 = { n: lg(200) / lg(2) };
const g5 = { t: ln(2) / 0.035, plain: 2 / 0.035 };
const g6 = { t: ln(4) / 0.3, wrong: ln(1500) / 0.3 };

const items = [
  {
    id: 'g1', level: 'focus',
    prompt: 'A medicine in the blood: $C = 60e^{-0.25t}$ mg, $t$ hours after the dose.',
    promptHe: 'תרופה בדם: $C = 60e^{-0.25t}$ מ"ג, $t$ שעות אחרי המנה.',
    steps: [
      {
        calc: N,
        title: 'The dose', titleHe: 'המנה',
        sub: 'At the start, $t = 0$.', subHe: 'בהתחלה, $t = 0$.',
        input: { type: 'number', before: '$C =$', answer: '60' },
        line: '$t = 0$: $C = 60e^0 = 60$ mg', lineHe: '$t = 0$: $C = 60e^0 = 60$ מ"ג',
        hint: '$e^0 = 1$', hintHe: '$e^0 = 1$',
        slips: [{ value: '0', key: 'zero', msg: '$e^0 = 1$, not 0.', msgHe: '$e^0 = 1$, לא 0.' }],
      },
      {
        calc: C,
        title: 'After 3 hours', titleHe: 'אחרי 3 שעות',
        sub: 'To 3 significant figures.', subHe: 'ב-3 ספרות משמעותיות.',
        input: sfIn(g1.at3, '$C =$'),
        line: `$C = 60e^{-0.75} = ${sf(g1.at3)}$ mg`, lineHe: `$C = 60e^{-0.75} = ${sf(g1.at3)}$ מ"ג`,
        hint: '$-0.25 \\times 3 = -0.75$', hintHe: '$-0.25 \\times 3 = -0.75$',
        slips: [{ value: sf(60 * Math.exp(0.75)), key: 'sign', msg: 'The power is $-0.75$: a decay gets smaller.', msgHe: 'החזקה היא $-0.75$: דעיכה הולכת וקטנה.' }],
      },
      {
        key: true,
        calc: C,
        title: 'When is it 10 mg?', titleHe: 'מתי זה 10 מ"ג?',
        sub: 'To 3 significant figures.', subHe: 'ב-3 ספרות משמעותיות.',
        input: sfIn(g1.to10, '$t =$'),
        line: `$e^{-0.25t} = \\tfrac{1}{6}$, so $t = \\dfrac{\\ln 6}{0.25} = ${sf(g1.to10)}$ hours`,
        lineHe: `$e^{-0.25t} = \\tfrac{1}{6}$, ולכן $t = \\dfrac{\\ln 6}{0.25} = ${sf(g1.to10)}$ שעות`,
        hint: 'Divide by 60 first, then take ln.', hintHe: 'קודם חלקו ב-60, ואז הפעילו ln.',
        slips: [{ value: sf(lg(6) / 0.25), key: 'lg', msg: 'That uses lg. Base $e$ needs ln.', msgHe: 'זה עם lg. בסיס $e$ צריך ln.' }],
      },
    ],
  },
  {
    id: 'g2', level: 'focus',
    prompt: 'A cup of tea cools: $T = 75e^{-0.06t} + 20$ degrees, $t$ minutes after it is made.',
    promptHe: 'כוס תה מתקררת: $T = 75e^{-0.06t} + 20$ מעלות, $t$ דקות אחרי שהוכנה.',
    steps: [
      {
        calc: N,
        title: 'At the start', titleHe: 'בהתחלה',
        sub: '$t = 0$', subHe: '$t = 0$',
        input: { type: 'number', before: '$T =$', answer: '95' },
        line: '$T = 75 + 20 = 95$ degrees', lineHe: '$T = 75 + 20 = 95$ מעלות',
        hint: '$75e^0 + 20$', hintHe: '$75e^0 + 20$',
        slips: [{ value: '75', key: 'plus', msg: 'Add the 20 as well.', msgHe: 'הוסיפו גם את ה-20.' }],
      },
      {
        key: true,
        calc: C,
        title: 'When is it 50 degrees?', titleHe: 'מתי זה 50 מעלות?',
        sub: 'To 3 significant figures.', subHe: 'ב-3 ספרות משמעותיות.',
        input: sfIn(g2.to50, '$t =$'),
        line: `$75e^{-0.06t} = 30$, $e^{-0.06t} = 0.4$, $t = ${sf(g2.to50)}$ min`,
        lineHe: `$75e^{-0.06t} = 30$, $e^{-0.06t} = 0.4$, $t = ${sf(g2.to50)}$ דקות`,
        hint: 'Take the 20 away first, then divide by 75 and take ln.', hintHe: 'קודם הורידו את ה-20, אחר כך חלקו ב-75 והפעילו ln.',
        slips: [{ value: sf(g2.forgot), key: 'twenty', msg: 'That solves $75e^{-0.06t} = 50$. Take the 20 away first: $75e^{-0.06t} = 30$.', msgHe: 'זה פותר $75e^{-0.06t} = 50$. קודם הורידו את ה-20: $75e^{-0.06t} = 30$.' }],
      },
      {
        calc: N,
        title: 'In the long run', titleHe: 'לאורך זמן',
        sub: 'What happens as $t$ gets very large?', subHe: 'מה קורה כש-$t$ גדל מאוד?',
        input: { type: 'choice', options: [opt('room', '20 degrees', '20 מעלות'), opt('zero', '0 degrees', '0 מעלות'), opt('start', '95 degrees', '95 מעלות')], answer: 'room', shuffle: true },
        line: '$T \\to 20$: the temperature of the room', lineHe: '$T \\to 20$: הטמפרטורה של החדר',
        hint: 'As $t$ grows, what happens to $e^{-0.06t}$?', hintHe: 'כש-$t$ גדל, מה קורה ל-$e^{-0.06t}$?',
        slips: [{ value: 'zero', key: 'zero', msg: 'The exponential part goes to 0, but the $+20$ stays.', msgHe: 'החלק המעריכי שואף ל-0, אבל ה-$+20$ נשאר.' }],
      },
    ],
  },
  {
    id: 'g3', level: 'practice',
    prompt: 'A car is worth $V = 18\\,000e^{-kt}$ dollars after $t$ years. After 3 years it is worth 12 000 dollars.',
    promptHe: 'מכונית שווה $V = 18\\,000e^{-kt}$ דולר אחרי $t$ שנים. אחרי 3 שנים היא שווה 12 000 דולר.',
    steps: [
      {
        key: true,
        calc: C,
        title: 'Find k', titleHe: 'מצאו את k',
        sub: 'Keep 4 significant figures.', subHe: 'שמרו 4 ספרות משמעותיות.',
        input: sfIn(g3.k, '$k =$'),
        line: `$e^{-3k} = \\tfrac{2}{3}$, so $k = \\dfrac{\\ln 1.5}{3} = ${g3.k.toPrecision(4)}$`,
        lineHe: `$e^{-3k} = \\tfrac{2}{3}$, ולכן $k = \\dfrac{\\ln 1.5}{3} = ${g3.k.toPrecision(4)}$`,
        hint: 'Put in $t = 3$ and $V = 12\\,000$, divide by 18 000, then take ln.', hintHe: 'הציבו $t = 3$ ו-$V = 12\\,000$, חלקו ב-18 000, ואז הפעילו ln.',
        slips: [{ value: sf(g3.line), key: 'line', msg: 'That is a straight line: 6000 lost in 3 years. The value falls by a FACTOR, so use ln.', msgHe: 'זה קו ישר: 6000 פחות ב-3 שנים. הערך יורד פי מספר קבוע, אז השתמשו ב-ln.' }],
      },
      {
        calc: C,
        title: 'The value after 10 years', titleHe: 'הערך אחרי 10 שנים',
        sub: 'To 3 significant figures.', subHe: 'ב-3 ספרות משמעותיות.',
        input: sfIn(g3.at10, '$V =$'),
        line: `$V = 18\\,000e^{-10k} = ${sf(g3.at10)}$ dollars`, lineHe: `$V = 18\\,000e^{-10k} = ${sf(g3.at10)}$ דולר`,
        hint: 'Use $k$ as the calculator has it, not rounded.', hintHe: 'השתמשו ב-$k$ כמו שהוא במחשבון, לא מעוגל.',
        slips: [{ value: sf(g3.early), key: 'early', msg: `You used $k = ${sf(g3.k)}$. Rounding $k$ first moves the third figure: keep it unrounded.`, msgHe: `השתמשתם ב-$k = ${sf(g3.k)}$. עיגול $k$ מוקדם מזיז את הספרה השלישית: השאירו אותו לא מעוגל.` }],
      },
      {
        calc: C,
        title: 'When is it worth 6000 dollars?', titleHe: 'מתי היא שווה 6000 דולר?',
        sub: 'To 3 significant figures.', subHe: 'ב-3 ספרות משמעותיות.',
        input: sfIn(g3.to6000, '$t =$'),
        line: `$kt = \\ln 3$, $t = ${sf(g3.to6000)}$ years`, lineHe: `$kt = \\ln 3$, $t = ${sf(g3.to6000)}$ שנים`,
        hint: 'Put in $V = 6000$, divide by 18 000, then take ln.', hintHe: 'הציבו $V = 6000$, חלקו ב-18 000, ואז הפעילו ln.',
        slips: [{ value: sf(lg(3) / g3.k), key: 'lg', msg: 'That uses lg. Base $e$ needs ln.', msgHe: 'זה עם lg. בסיס $e$ צריך ln.' }],
      },
    ],
  },
  {
    id: 'g4', level: 'focus',
    prompt: 'A patch of moss: $A = A_0 b^n$ square metres after $n$ weeks. $A = 20$ after 2 weeks and $A = 160$ after 5 weeks.',
    promptHe: 'כתם טחב: $A = A_0 b^n$ מטרים רבועים אחרי $n$ שבועות. $A = 20$ אחרי 2 שבועות ו-$A = 160$ אחרי 5 שבועות.',
    steps: [
      {
        calc: N,
        title: 'Find b', titleHe: 'מצאו את b',
        sub: 'Use both readings.', subHe: 'השתמשו בשתי המדידות.',
        input: { type: 'number', before: '$b =$', answer: '2' },
        line: '$\\dfrac{A_0 b^5}{A_0 b^2} = b^3 = \\dfrac{160}{20} = 8$, so $b = 2$',
        lineHe: '$\\dfrac{A_0 b^5}{A_0 b^2} = b^3 = \\dfrac{160}{20} = 8$, ולכן $b = 2$',
        hint: 'Divide one reading by the other: $A_0$ cancels.', hintHe: 'חלקו מדידה אחת בשנייה: $A_0$ מצטמצם.',
        slips: [{ value: '8', key: 'cube', msg: 'That is $b^3$. Take the cube root.', msgHe: 'זה $b^3$. הוציאו שורש שלישי.' }],
      },
      {
        calc: N,
        title: 'Find the start value', titleHe: 'מצאו את ערך ההתחלה',
        sub: 'Use one of the readings.', subHe: 'השתמשו באחת המדידות.',
        input: { type: 'number', before: '$A_0 =$', answer: '5' },
        line: '$A_0 = \\dfrac{20}{4} = 5$', lineHe: '$A_0 = \\dfrac{20}{4} = 5$',
        hint: 'Put $n = 2$ and $A = 20$ into $A = A_0 b^n$.', hintHe: 'הציבו $n = 2$ ו-$A = 20$ ב-$A = A_0 b^n$.',
        slips: [{ value: '10', key: 'two', msg: 'You divided by 2. $2^2 = 4$: divide 20 by 4.', msgHe: 'חילקתם ב-2. $2^2 = 4$: חלקו את 20 ב-4.' }],
      },
      {
        key: true,
        calc: C,
        title: 'When does it pass 1000?', titleHe: 'מתי הוא עובר את 1000?',
        sub: 'To 3 significant figures.', subHe: 'ב-3 ספרות משמעותיות.',
        input: sfIn(g4.n, '$n =$'),
        line: `$2^n = 200$, $n = \\dfrac{\\lg 200}{\\lg 2} = ${sf(g4.n)}$ weeks`,
        lineHe: `$2^n = 200$, $n = \\dfrac{\\lg 200}{\\lg 2} = ${sf(g4.n)}$ שבועות`,
        hint: 'Divide by 5, then take logs.', hintHe: 'חלקו ב-5, ואז הפעילו לוג.',
        slips: [{ value: sf(lg(1000) / lg(2)), key: 'five', msg: 'Divide by the 5 first: $2^n = 200$.', msgHe: 'קודם חלקו ב-5: $2^n = 200$.' }],
      },
    ],
  },
  {
    id: 'g5', level: 'focus',
    prompt: 'A population grows as $P = 4000e^{0.035t}$, $t$ years from now.',
    promptHe: 'אוכלוסייה גדלה לפי $P = 4000e^{0.035t}$, בעוד $t$ שנים.',
    steps: [
      {
        calc: C,
        title: 'The doubling time', titleHe: 'זמן ההכפלה',
        sub: 'To 3 significant figures.', subHe: 'ב-3 ספרות משמעותיות.',
        input: sfIn(g5.t, '$t =$'),
        line: `$e^{0.035t} = 2$, $t = \\dfrac{\\ln 2}{0.035} = ${sf(g5.t)}$ years`,
        lineHe: `$e^{0.035t} = 2$, $t = \\dfrac{\\ln 2}{0.035} = ${sf(g5.t)}$ שנים`,
        hint: 'Twice 4000 is 8000. Divide by 4000, then take ln.', hintHe: 'פי שניים מ-4000 זה 8000. חלקו ב-4000, ואז הפעילו ln.',
        slips: [{ value: sf(g5.plain), key: 'nolog', msg: 'That is $2 \\div 0.035$. Take ln of the 2 first.', msgHe: 'זה $2 \\div 0.035$. קודם הפעילו ln על ה-2.' }],
      },
      {
        calc: N,
        title: 'A bigger town?', titleHe: 'עיר גדולה יותר?',
        sub: 'The same rate, but 9000 people at the start.', subHe: 'אותו קצב, אבל 9000 תושבים בהתחלה.',
        input: { type: 'choice', options: [opt('same', 'The same doubling time', 'אותו זמן הכפלה'), opt('longer', 'A longer doubling time', 'זמן הכפלה ארוך יותר'), opt('shorter', 'A shorter doubling time', 'זמן הכפלה קצר יותר')], answer: 'same', shuffle: true },
        line: '$e^{0.035t} = 2$ again: the start value cancels', lineHe: 'שוב $e^{0.035t} = 2$: ערך ההתחלה מצטמצם',
        hint: 'Divide $18\\,000 = 9000e^{0.035t}$ by 9000.', hintHe: 'חלקו את $18\\,000 = 9000e^{0.035t}$ ב-9000.',
        slips: [{ value: 'longer', key: 'longer', msg: 'Twice as many to gain, but it starts twice as big: the 9000 cancels.', msgHe: 'צריך לגדול בפי שניים יותר, אבל גם מתחילים פי שניים: ה-9000 מצטמצם.' }],
      },
    ],
  },
  {
    id: 'g6', level: 'challenge',
    prompt: 'Two cultures: $A = 500e^{0.4t}$ and $B = 2000e^{0.1t}$, $t$ hours from now. When are they equal?',
    promptHe: 'שתי תרביות: $A = 500e^{0.4t}$ ו-$B = 2000e^{0.1t}$, בעוד $t$ שעות. מתי הן שוות?',
    steps: [
      {
        calc: N,
        title: 'One power of e', titleHe: 'חזקה אחת של e',
        sub: 'Get one power of e on its own.', subHe: 'בודדו חזקה אחת של e.',
        input: { type: 'choice', options: [opt('right', '$e^{0.3t} = 4$'), opt('add', '$e^{0.5t} = 4$'), opt('sub', '$e^{0.3t} = 1500$')], answer: 'right', shuffle: true },
        line: '$\\dfrac{e^{0.4t}}{e^{0.1t}} = e^{0.3t} = \\dfrac{2000}{500} = 4$',
        hint: 'Divide both sides by $500e^{0.1t}$. Dividing powers subtracts them.', hintHe: 'חלקו את שני האגפים ב-$500e^{0.1t}$. בחילוק חזקות מחסרים אותן.',
        slips: [
          { value: 'add', key: 'add', msg: 'Dividing powers SUBTRACTS them: $0.4t - 0.1t = 0.3t$.', msgHe: 'בחילוק חזקות מחסרים: $0.4t - 0.1t = 0.3t$.' },
          { value: 'sub', key: 'sub', msg: 'The 2000 and 500 multiply the powers: divide them, $2000 \\div 500 = 4$.', msgHe: 'ה-2000 וה-500 כופלים את החזקות: מחלקים אותם, $2000 \\div 500 = 4$.' },
        ],
      },
      {
        calc: C,
        title: 'Solve for t', titleHe: 'פתרו עבור t',
        sub: 'To 3 significant figures.', subHe: 'ב-3 ספרות משמעותיות.',
        input: sfIn(g6.t, '$t =$'),
        line: `$0.3t = \\ln 4$, $t = ${sf(g6.t)}$ hours`, lineHe: `$0.3t = \\ln 4$, $t = ${sf(g6.t)}$ שעות`,
        hint: 'Take ln of both sides.', hintHe: 'הפעילו ln על שני האגפים.',
        slips: [{ value: sf(g6.wrong), key: 'diff', step: 1, msg: 'That solves $e^{0.3t} = 1500$. Divide the 2000 by the 500: $e^{0.3t} = 4$.', msgHe: 'זה פותר $e^{0.3t} = 1500$. חלקו את 2000 ב-500: $e^{0.3t} = 4$.' }],
      },
    ],
  },
];

const keyed = (item) => ({
  ...item,
  steps: item.steps.map((s, i) => ({ ...s, slips: (s.slips || []).map((sl) => ({ ...sl, key: `s${i + 1}.${sl.key}` })) })),
});

export default {
  title: 'Growth and decay',
  titleHe: 'גדילה ודעיכה',
  items: items.map(keyed),
};
