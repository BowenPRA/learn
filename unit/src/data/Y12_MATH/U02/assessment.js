// unit/src/data/Y12_MATH/U02/assessment.js
// Ten questions, one sitting, fifteen minutes. Maths lives ONLY inside $$…$$ here (the
// quiz's own rule). Five want a calculator (`calc: true`, an answer to 3 significant
// figures) and five do not (`calc: false`, exact): the quiz draws the badge from `calc`
// (Bowen, 30 November 2026: "identify clearly which problems require calculators").
//   1 the whole power comes down (C)    6 undo a log (C)
//   2 ln of powers of e, typed (N)      7 split the shifted powers, typed (N)
//   3 a hidden quadratic, reject (N)    8 decay from one fact (C)
//   4 an inequality, the sign turns (C) 9 for which k: two solutions (N)
//   5 e and a quadratic, exact (N)      10 e to the minus x (C)
// Harder than the Dashboard's AM_5B quiz. Every distractor is a slip: the bracket left
// off, the logs divided inside, the sign not turned, a negative y kept, the values of y
// given as x, lg for ln, a straight line for a curve. Every 3 s.f. number is worked out
// below (`sf`), never typed. New numbers: none is a lesson question or a task item.
// English and Hebrew; the Hebrew keeps its maths inside $$…$$.
// Multiple-choice key: q1 B, q3 C, q4 D, q5 A, q6 C, q8 B, q9 D, q10 A.
import { sfString } from '../../../utils/expEquations.js';

const sf = (v) => sfString(v);
const lg = Math.log10;
const ln = Math.log;

// 1: 7^(2x − 1) = 30
const L1 = lg(30) / lg(7);
const q1 = { right: (L1 + 1) / 2, noBracket: (lg(30) + lg(7)) / 2, order: L1 / 2 + 1, inside: (lg(30 / 7) + 1) / 2 };
// 4: 0.6^x < 0.05
const q4 = lg(0.05) / lg(0.6);
// 6: ln(4x − 1) = 1.2
const q6 = { right: (Math.exp(1.2) + 1) / 4, sign: (Math.exp(1.2) - 1) / 4, lnAgain: (ln(1.2) + 1) / 4, ten: (10 ** 1.2 + 1) / 4 };
// 8: N = 200e^(−kt), 150 after 3 years; when is it 50?
const k8 = ln(200 / 150) / 3;
const t8 = ln(200 / 50) / k8;
// 10: e^x − 6e^(−x) = 5 → (y − 6)(y + 1) = 0
const x10 = ln(6);

export const assessment = {
  timeLimit: 900, // 15 minutes
  passages: [],
  questions: [
    {
      id: 'z1_bracket',
      type: 'mcq',
      calc: true,
      title: '1. Solve $$7^{2x - 1} = 30$$, giving $$x$$ to 3 significant figures.',
      titleHe: '1. פתרו $$7^{2x - 1} = 30$$, ותנו את $$x$$ ב-3 ספרות משמעותיות.',
      options: [
        { val: 'A', text: `A. $$x = ${sf(q1.noBracket)}$$` },
        { val: 'B', text: `B. $$x = ${sf(q1.right)}$$` },
        { val: 'C', text: `C. $$x = ${sf(q1.order)}$$` },
        { val: 'D', text: `D. $$x = ${sf(q1.inside)}$$` },
      ],
      correct: 'B',
      expEn: `$$(2x - 1)\\lg 7 = \\lg 30$$, so $$2x - 1 = ${L1.toPrecision(5)}$$ and $$x = ${sf(q1.right)}$$. A leaves the bracket off; C divides by 2 before adding 1; D takes $$\\lg \\tfrac{30}{7}$$.`,
      expHe: `$$(2x - 1)\\lg 7 = \\lg 30$$, ולכן $$2x - 1 = ${L1.toPrecision(5)}$$ ו-$$x = ${sf(q1.right)}$$. A משמיט את הסוגריים; C מחלק ב-2 לפני שמוסיף 1; D לוקח $$\\lg \\tfrac{30}{7}$$.`,
    },
    {
      id: 'z2_ln_e',
      type: 'fill_blank',
      calc: false,
      title: '2. Find the exact value. A fraction is fine: type it with /.',
      titleHe: '2. מצאו את הערך המדויק. אפשר שבר: הקלידו אותו עם /.',
      textParts: ['$$\\ln \\dfrac{\\sqrt{e}}{e^3} = $$ ', ''],
      blanks: { 1: { correct: '-5/2' } },
      expEn: '$$\\dfrac{\\sqrt{e}}{e^3} = e^{\\frac12 - 3} = e^{-5/2}$$, so its ln is $$-\\tfrac{5}{2}$$.',
      expHe: '$$\\dfrac{\\sqrt{e}}{e^3} = e^{\\frac12 - 3} = e^{-5/2}$$, ולכן ה-ln שלו הוא $$-\\tfrac{5}{2}$$.',
    },
    {
      id: 'z3_hidden',
      type: 'mcq',
      calc: false,
      title: '3. Solve $$9^x - 2 \\cdot 3^{x + 1} - 27 = 0$$.',
      titleHe: '3. פתרו $$9^x - 2 \\cdot 3^{x + 1} - 27 = 0$$.',
      options: [
        { val: 'A', text: 'A. $$x = 2$$ or $$x = -1$$', textHe: 'A. $$x = 2$$ או $$x = -1$$' },
        { val: 'B', text: 'B. $$x = 9$$', textHe: 'B. $$x = 9$$' },
        { val: 'C', text: 'C. $$x = 2$$', textHe: 'C. $$x = 2$$' },
        { val: 'D', text: 'D. No solutions', textHe: 'D. אין פתרונות' },
      ],
      correct: 'C',
      expEn: 'With $$y = 3^x$$: $$y^2 - 6y - 27 = (y - 9)(y + 3) = 0$$. $$3^x = -3$$ is rejected, so $$x = 2$$. A reads $$3^x = -3$$ as $$x = -1$$; B stops at $$y$$; D rejects both.',
      expHe: 'עם $$y = 3^x$$: $$y^2 - 6y - 27 = (y - 9)(y + 3) = 0$$. את $$3^x = -3$$ פוסלים, ולכן $$x = 2$$. A קורא את $$3^x = -3$$ כ-$$x = -1$$; B עוצר ב-$$y$$; D פוסל את שניהם.',
    },
    {
      id: 'z4_inequality',
      type: 'mcq',
      calc: true,
      title: '4. Solve $$0.6^x < 0.05$$.',
      titleHe: '4. פתרו $$0.6^x < 0.05$$.',
      options: [
        { val: 'A', text: `A. $$x < ${sf(q4)}$$` },
        { val: 'B', text: `B. $$x > ${sf(1 / q4)}$$` },
        { val: 'C', text: `C. $$x > ${sf(0.05 / 0.6)}$$` },
        { val: 'D', text: `D. $$x > ${sf(q4)}$$` },
      ],
      correct: 'D',
      expEn: `$$x\\lg 0.6 < \\lg 0.05$$. $$\\lg 0.6 < 0$$, so the sign turns: $$x > ${sf(q4)}$$. A keeps the sign; B divides upside down; C uses no logs.`,
      expHe: `$$x\\lg 0.6 < \\lg 0.05$$. $$\\lg 0.6 < 0$$, ולכן הסימן מתהפך: $$x > ${sf(q4)}$$. A משאיר את הסימן; B מחלק הפוך; C בלי לוגים.`,
    },
    {
      id: 'z5_e_quadratic',
      type: 'mcq',
      calc: false,
      title: '5. Solve $$e^{2x} - 7e^x + 10 = 0$$. Give exact answers.',
      titleHe: '5. פתרו $$e^{2x} - 7e^x + 10 = 0$$. תנו תשובות מדויקות.',
      options: [
        { val: 'A', text: 'A. $$x = \\ln 2$$ or $$x = \\ln 5$$', textHe: 'A. $$x = \\ln 2$$ או $$x = \\ln 5$$' },
        { val: 'B', text: 'B. $$x = 2$$ or $$x = 5$$', textHe: 'B. $$x = 2$$ או $$x = 5$$' },
        { val: 'C', text: 'C. $$x = e^2$$ or $$x = e^5$$', textHe: 'C. $$x = e^2$$ או $$x = e^5$$' },
        { val: 'D', text: 'D. $$x = \\ln 10$$', textHe: 'D. $$x = \\ln 10$$' },
      ],
      correct: 'A',
      expEn: '$$(y - 2)(y - 5) = 0$$ with $$y = e^x$$, and both are positive. B gives the values of $$e^x$$; C raises $$e$$ instead of taking ln; D multiplies the two values.',
      expHe: '$$(y - 2)(y - 5) = 0$$ עם $$y = e^x$$, ושניהם חיוביים. B נותן את ערכי $$e^x$$; C מעלה את $$e$$ בחזקה במקום להפעיל ln; D כופל את שני הערכים.',
    },
    {
      id: 'z6_undo_ln',
      type: 'mcq',
      calc: true,
      title: '6. Solve $$\\ln(4x - 1) = 1.2$$, giving $$x$$ to 3 significant figures.',
      titleHe: '6. פתרו $$\\ln(4x - 1) = 1.2$$, ותנו את $$x$$ ב-3 ספרות משמעותיות.',
      options: [
        { val: 'A', text: `A. $$x = ${sf(q6.sign)}$$` },
        { val: 'B', text: `B. $$x = ${sf(q6.lnAgain)}$$` },
        { val: 'C', text: `C. $$x = ${sf(q6.right)}$$` },
        { val: 'D', text: `D. $$x = ${sf(q6.ten)}$$` },
      ],
      correct: 'C',
      expEn: `$$4x - 1 = e^{1.2}$$, so $$x = \\dfrac{e^{1.2} + 1}{4} = ${sf(q6.right)}$$. A subtracts the 1; B takes ln again; D uses $$10^{1.2}$$.`,
      expHe: `$$4x - 1 = e^{1.2}$$, ולכן $$x = \\dfrac{e^{1.2} + 1}{4} = ${sf(q6.right)}$$. A מחסר את ה-1; B מפעיל ln שוב; D משתמש ב-$$10^{1.2}$$.`,
    },
    {
      id: 'z7_split',
      type: 'fill_blank',
      calc: false,
      title: '7. Solve for $$x$$.',
      titleHe: '7. פתרו עבור $$x$$.',
      textParts: ['$$3^{x + 2} + 3^{x + 1} = 108$$, so $$x = $$ ', ''],
      textPartsHe: ['$$3^{x + 2} + 3^{x + 1} = 108$$, ולכן $$x = $$ ', ''],
      blanks: { 1: { correct: '2' } },
      expEn: '$$9 \\cdot 3^x + 3 \\cdot 3^x = 12 \\cdot 3^x = 108$$, so $$3^x = 9$$ and $$x = 2$$.',
      expHe: '$$9 \\cdot 3^x + 3 \\cdot 3^x = 12 \\cdot 3^x = 108$$, ולכן $$3^x = 9$$ ו-$$x = 2$$.',
    },
    {
      id: 'z8_decay',
      type: 'mcq',
      calc: true,
      title: '8. $$N = 200e^{-kt}$$ grams after $$t$$ years, and $$N = 150$$ after 3 years. When is $$N = 50$$?',
      titleHe: '8. $$N = 200e^{-kt}$$ גרם אחרי $$t$$ שנים, ו-$$N = 150$$ אחרי 3 שנים. מתי $$N = 50$$?',
      options: [
        { val: 'A', text: 'A. $$t = 9$$ years', textHe: 'A. $$t = 9$$ שנים' },
        { val: 'B', text: `B. $$t = ${sf(t8)}$$ years`, textHe: `B. $$t = ${sf(t8)}$$ שנים` },
        { val: 'C', text: 'C. $$t = 12$$ years', textHe: 'C. $$t = 12$$ שנים' },
        { val: 'D', text: `D. $$t = ${sf(k8)}$$ years`, textHe: `D. $$t = ${sf(k8)}$$ שנים` },
      ],
      correct: 'B',
      expEn: `$$e^{-3k} = 0.75$$, so $$k = \\dfrac{\\ln \\frac{4}{3}}{3}$$. Then $$e^{-kt} = \\tfrac14$$: $$t = \\dfrac{\\ln 4}{k} = ${sf(t8)}$$. A is a straight line (50 lost every 3 years); C multiplies 3 by 4; D is $$k$$, not $$t$$.`,
      expHe: `$$e^{-3k} = 0.75$$, ולכן $$k = \\dfrac{\\ln \\frac{4}{3}}{3}$$. אחר כך $$e^{-kt} = \\tfrac14$$: $$t = \\dfrac{\\ln 4}{k} = ${sf(t8)}$$. A הוא קו ישר (50 פחות כל 3 שנים); C כופל 3 ב-4; D הוא $$k$$, לא $$t$$.`,
    },
    {
      id: 'z9_parameter',
      type: 'mcq',
      calc: false,
      title: '9. For which $$k$$ does $$9^x - 3^x + k = 0$$ have two solutions?',
      titleHe: '9. לאילו ערכי $$k$$ יש למשוואה $$9^x - 3^x + k = 0$$ שני פתרונות?',
      options: [
        { val: 'A', text: 'A. $$k < \\tfrac14$$' },
        { val: 'B', text: 'B. $$k > 0$$' },
        { val: 'C', text: 'C. $$0 < k \\le \\tfrac14$$' },
        { val: 'D', text: 'D. $$0 < k < \\tfrac14$$' },
      ],
      correct: 'D',
      expEn: '$$y^2 - y + k = 0$$ needs two different POSITIVE roots: $$1 - 4k > 0$$, and their product $$k > 0$$. A lets in a negative root; B forgets the discriminant; C lets in $$k = \\tfrac14$$, a repeated root (one solution).',
      expHe: '$$y^2 - y + k = 0$$ צריכה שני שורשים שונים וחיוביים: $$1 - 4k > 0$$, והמכפלה שלהם $$k > 0$$. A מכניס שורש שלילי; B שוכח את הדיסקרימיננטה; C מכניס את $$k = \\tfrac14$$, שורש כפול (פתרון אחד).',
    },
    {
      id: 'z10_e_minus_x',
      type: 'mcq',
      calc: true,
      title: '10. Solve $$e^x - 6e^{-x} = 5$$, giving $$x$$ to 3 significant figures.',
      titleHe: '10. פתרו $$e^x - 6e^{-x} = 5$$, ותנו את $$x$$ ב-3 ספרות משמעותיות.',
      options: [
        { val: 'A', text: `A. $$x = ${sf(x10)}$$` },
        { val: 'B', text: `B. $$x = ${sf(lg(6))}$$` },
        { val: 'C', text: 'C. $$x = 6$$' },
        { val: 'D', text: `D. $$x = ${sf(ln(5))}$$` },
      ],
      correct: 'A',
      expEn: `Multiply by $$y = e^x$$: $$y^2 - 5y - 6 = (y - 6)(y + 1) = 0$$. $$e^x = -1$$ is rejected: $$x = \\ln 6 = ${sf(x10)}$$. B uses lg; C stops at $$e^x$$; D drops the $$e^{-x}$$ term.`,
      expHe: `כופלים ב-$$y = e^x$$: $$y^2 - 5y - 6 = (y - 6)(y + 1) = 0$$. את $$e^x = -1$$ פוסלים: $$x = \\ln 6 = ${sf(x10)}$$. B משתמש ב-lg; C עוצר ב-$$e^x$$; D משמיט את האיבר $$e^{-x}$$.`,
    },
  ],
};
