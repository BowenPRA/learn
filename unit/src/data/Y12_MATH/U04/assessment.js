// unit/src/data/Y12_MATH/U04/assessment.js
// Ten questions, one sitting, fifteen minutes. Maths lives ONLY inside $$…$$ here (the
// quiz's own rule). Nine are exact (`calc: false`) and one wants a calculator (`calc: true`):
// the quiz draws the badge from `calc`.
//   1 the derivative of ln of a function (N)   6 an exact definite integral, typed (N)
//   2 ∫ e to a linear power (N)                7 an area below the x-axis (N)
//   3 ∫ another base (N)                       8 the area between a curve and a line (N)
//   4 ∫ f′/f with a number to fix (N)          9 a volume to 2 decimal places (C)
//   5 ∫ f′e^f with a number to fix (N)        10 a limit of integration from the value (N)
// Every distractor is a slip: the derivative of the inside left off or turned upside down,
// the derivative taken for the integral, dividing by something that is not a number, a sign
// lost, the number not fixed, a product integrated one factor at a time, F(b) without F(a), bottom minus top, y not squared, π left
// out. `proofs` below lets tests/integrals.test.mjs check that every right answer is right
// and every distractor wrong. New numbers: none is a lesson question or a task item.
// English and Hebrew; the Hebrew keeps its maths in $$…$$.
// Multiple-choice key: q1 A, q2 B, q3 C, q4 D, q5 A, q7 B, q8 C, q9 D, q10 A.

const PI = Math.PI;
const r2 = (v) => v.toFixed(2);
// 9: y = e^(−x), 0 ≤ x ≤ 2, turned around the x-axis
const v9 = { right: (PI / 2) * (1 - Math.exp(-4)), noSquare: PI * (1 - Math.exp(-2)), noPi: (1 - Math.exp(-4)) / 2, noHalf: PI * (1 - Math.exp(-4)) };

export const assessment = {
  timeLimit: 900, // 15 minutes
  passages: [],
  questions: [
    {
      id: 'z1_ln',
      type: 'mcq',
      calc: false,
      title: '1. Differentiate $$f(x) = \\ln(x^2 + 4)$$.',
      titleHe: '1. גזרו את $$f(x) = \\ln(x^2 + 4)$$.',
      options: [
        { val: 'A', text: "A. $$f'(x) = \\dfrac{2x}{x^2 + 4}$$" },
        { val: 'B', text: "B. $$f'(x) = \\dfrac{1}{x^2 + 4}$$" },
        { val: 'C', text: "C. $$f'(x) = \\dfrac{x^2 + 4}{2x}$$" },
        { val: 'D', text: "D. $$f'(x) = \\dfrac{1}{2x}$$" },
      ],
      correct: 'A',
      expEn: 'The derivative of the inside over the inside: $$\\dfrac{2x}{x^2 + 4}$$. B leaves out the derivative of the inside; C turns it upside down; D takes $$\\dfrac{1}{\\text{derivative}}$$.',
      expHe: 'הנגזרת של הפנימית חלקי הפנימית: $$\\dfrac{2x}{x^2 + 4}$$. B משמיט את הנגזרת של הפנימית; C הופך את השבר; D לוקח אחד חלקי הנגזרת.',
    },
    {
      id: 'z2_exp',
      type: 'mcq',
      calc: false,
      title: '2. Find $$\\displaystyle\\int e^{1 - 3x}\\,dx$$.',
      titleHe: '2. מצאו את $$\\displaystyle\\int e^{1 - 3x}\\,dx$$.',
      options: [
        { val: 'A', text: 'A. $$-3e^{1 - 3x} + C$$' },
        { val: 'B', text: 'B. $$-\\dfrac{1}{3}e^{1 - 3x} + C$$' },
        { val: 'C', text: 'C. $$\\dfrac{1}{3}e^{1 - 3x} + C$$' },
        { val: 'D', text: 'D. $$\\dfrac{e^{1 - 3x}}{1 - 3x} + C$$' },
      ],
      correct: 'B',
      expEn: 'Divide by $$-3$$, the number in front of $$x$$. A is the derivative; C loses the minus; D divides by the power, which is not a number.',
      expHe: 'מחלקים ב-$$-3$$, המספר שלפני $$x$$. A היא הנגזרת; C מאבד את המינוס; D מחלק בחזקה, שהיא לא מספר.',
    },
    {
      id: 'z3_base',
      type: 'mcq',
      calc: false,
      title: '3. Find $$\\displaystyle\\int 2^{3x}\\,dx$$.',
      titleHe: '3. מצאו את $$\\displaystyle\\int 2^{3x}\\,dx$$.',
      options: [
        { val: 'A', text: 'A. $$3 \\cdot 2^{3x}\\ln 2 + C$$' },
        { val: 'B', text: 'B. $$\\dfrac{2^{3x}}{\\ln 2} + C$$' },
        { val: 'C', text: 'C. $$\\dfrac{2^{3x}}{3\\ln 2} + C$$' },
        { val: 'D', text: 'D. $$\\dfrac{2^{3x + 1}}{3x + 1} + C$$' },
      ],
      correct: 'C',
      expEn: 'Divide by $$\\ln 2$$ and by the 3 in front of $$x$$. A is the derivative; B forgets the 3; D treats $$2^{3x}$$ like a power of $$x$$.',
      expHe: 'מחלקים ב-$$\\ln 2$$ וב-3 שלפני $$x$$. A היא הנגזרת; B שוכח את ה-3; D מתייחס ל-$$2^{3x}$$ כמו לחזקה של $$x$$.',
    },
    {
      id: 'z4_fprime_f',
      type: 'mcq',
      calc: false,
      title: '4. Find $$\\displaystyle\\int \\dfrac{6x}{x^2 + 1}\\,dx$$.',
      titleHe: '4. מצאו את $$\\displaystyle\\int \\dfrac{6x}{x^2 + 1}\\,dx$$.',
      options: [
        { val: 'A', text: 'A. $$6\\ln(x^2 + 1) + C$$' },
        { val: 'B', text: 'B. $$\\ln(x^2 + 1) + C$$' },
        { val: 'C', text: 'C. $$\\dfrac{3x^2}{\\frac{1}{3}x^3 + x} + C$$' },
        { val: 'D', text: 'D. $$3\\ln(x^2 + 1) + C$$' },
      ],
      correct: 'D',
      expEn: '$$6x = 3 \\cdot 2x$$, three times the derivative of the bottom: $$3\\ln(x^2 + 1)$$. A does not divide by the 2; B drops the number; C integrates the top and the bottom on their own.',
      expHe: '$$6x = 3 \\cdot 2x$$, פי שלוש הנגזרת של המכנה: $$3\\ln(x^2 + 1)$$. A לא מחלק ב-2; B משמיט את המספר; C מבצע אינטגרל על המונה ועל המכנה כל אחד לבד.',
    },
    {
      id: 'z5_fprime_e',
      type: 'mcq',
      calc: false,
      title: '5. Find $$\\displaystyle\\int x\\,e^{-x^2}\\,dx$$.',
      titleHe: '5. מצאו את $$\\displaystyle\\int x\\,e^{-x^2}\\,dx$$.',
      options: [
        { val: 'A', text: 'A. $$-\\dfrac{1}{2}e^{-x^2} + C$$' },
        { val: 'B', text: 'B. $$-2x\\,e^{-x^2} + C$$' },
        { val: 'C', text: 'C. $$\\dfrac{x^2}{2}\\,e^{-x^2} + C$$' },
        { val: 'D', text: 'D. $$\\dfrac{1}{2}e^{-x^2} + C$$' },
      ],
      correct: 'A',
      expEn: 'The power $$-x^2$$ has derivative $$-2x$$; there is only $$x$$, so take $$-\\tfrac12$$ of it. Check: $$\\left(-\\tfrac12 e^{-x^2}\\right)\' = x\\,e^{-x^2}$$. B is a derivative, not an integral; C integrates the $$x$$ on its own and keeps $$e^{-x^2}$$ as it is; D loses the minus.',
      expHe: 'לחזקה $$-x^2$$ יש נגזרת $$-2x$$; יש רק $$x$$, ולכן לוקחים $$-\\tfrac12$$ ממנה. בדיקה: $$\\left(-\\tfrac12 e^{-x^2}\\right)\' = x\\,e^{-x^2}$$. B היא נגזרת, לא אינטגרל; C מבצע אינטגרל רק על ה-$$x$$ ומשאיר את $$e^{-x^2}$$ כמו שהוא; D מאבד את המינוס.',
    },
    {
      id: 'z6_definite',
      type: 'fill_blank',
      calc: false,
      title: '6. Find the exact value of $$\\displaystyle\\int_0^{\\ln 3} 2e^{2x}\\,dx$$.',
      titleHe: '6. מצאו את הערך המדויק של $$\\displaystyle\\int_0^{\\ln 3} 2e^{2x}\\,dx$$.',
      textParts: ['$$\\displaystyle\\int_0^{\\ln 3} 2e^{2x}\\,dx =$$ ', ''],
      textPartsHe: ['$$\\displaystyle\\int_0^{\\ln 3} 2e^{2x}\\,dx =$$ ', ''],
      blanks: { 1: { correct: '8' } },
      expEn: '$$\\left[e^{2x}\\right]_0^{\\ln 3} = e^{2\\ln 3} - e^0 = 9 - 1 = 8$$.',
      expHe: '$$\\left[e^{2x}\\right]_0^{\\ln 3} = e^{2\\ln 3} - e^0 = 9 - 1 = 8$$.',
    },
    {
      id: 'z7_below',
      type: 'mcq',
      calc: false,
      title: '7. Find the area bounded by $$y = 1 - e^{x}$$, the $$x$$-axis and the line $$x = \\ln 2$$.',
      titleHe: '7. מצאו את השטח המוגבל על ידי $$y = 1 - e^{x}$$, ציר ה-$$x$$ והישר $$x = \\ln 2$$.',
      options: [
        { val: 'A', text: 'A. $$\\ln 2 - 1$$' },
        { val: 'B', text: 'B. $$1 - \\ln 2$$' },
        { val: 'C', text: 'C. $$2 - \\ln 2$$' },
        { val: 'D', text: 'D. $$1 + \\ln 2$$' },
      ],
      correct: 'B',
      expEn: 'The curve meets the $$x$$-axis at $$x = 0$$ and is below it up to $$\\ln 2$$: $$S = \\displaystyle\\int_0^{\\ln 2}\\left(e^{x} - 1\\right)dx = (2 - \\ln 2) - 1$$. A is negative: below the axis, take minus the integral; C stops at $$F(\\ln 2)$$; D integrates $$-1$$ as $$+x$$.',
      expHe: 'העקומה חותכת את ציר ה-$$x$$ ב-$$x = 0$$ ונמצאת מתחתיו עד $$\\ln 2$$: $$S = \\displaystyle\\int_0^{\\ln 2}\\left(e^{x} - 1\\right)dx = (2 - \\ln 2) - 1$$. A שלילי: מתחת לציר לוקחים מינוס האינטגרל; C עוצר ב-$$F(\\ln 2)$$; D מוצא ל-$$-1$$ את האינטגרל $$+x$$.',
    },
    {
      id: 'z8_between',
      type: 'mcq',
      calc: false,
      title: '8. The curve $$y = \\dfrac{4}{x}$$ and the line $$y = 5 - x$$ meet at $$x = 1$$ and $$x = 4$$. Find the area between them.',
      titleHe: '8. העקומה $$y = \\dfrac{4}{x}$$ והישר $$y = 5 - x$$ נפגשים ב-$$x = 1$$ וב-$$x = 4$$. מצאו את השטח ביניהם.',
      options: [
        { val: 'A', text: 'A. $$8\\ln 2 - \\dfrac{15}{2}$$' },
        { val: 'B', text: 'B. $$12 - 8\\ln 2$$' },
        { val: 'C', text: 'C. $$\\dfrac{15}{2} - 8\\ln 2$$' },
        { val: 'D', text: 'D. $$\\dfrac{15}{2} + 8\\ln 2$$' },
      ],
      correct: 'C',
      expEn: 'The line is on top: $$\\displaystyle\\int_1^4\\left(5 - x - \\dfrac{4}{x}\\right)dx = \\left[5x - \\dfrac{x^2}{2} - 4\\ln x\\right]_1^4 = (12 - 4\\ln 4) - \\dfrac{9}{2}$$, and $$4\\ln 4 = 8\\ln 2$$. A is bottom minus top; B stops at $$F(4)$$; D integrates $$-\\dfrac{4}{x}$$ as $$+4\\ln x$$.',
      expHe: 'הישר למעלה: $$\\displaystyle\\int_1^4\\left(5 - x - \\dfrac{4}{x}\\right)dx = \\left[5x - \\dfrac{x^2}{2} - 4\\ln x\\right]_1^4 = (12 - 4\\ln 4) - \\dfrac{9}{2}$$, ו-$$4\\ln 4 = 8\\ln 2$$. A הוא תחתונה פחות עליונה; B עוצר ב-$$F(4)$$; D מוצא ל-$$-\\dfrac{4}{x}$$ את האינטגרל $$+4\\ln x$$.',
    },
    {
      id: 'z9_volume',
      type: 'mcq',
      calc: true,
      title: '9. Turn $$y = e^{-x}$$, $$0 \\le x \\le 2$$, around the $$x$$-axis. Find the volume to 2 decimal places.',
      titleHe: '9. מסובבים את $$y = e^{-x}$$, $$0 \\le x \\le 2$$, סביב ציר ה-$$x$$. מצאו את הנפח בדיוק של 2 ספרות אחרי הנקודה העשרונית.',
      options: [
        { val: 'A', text: `A. $$${r2(v9.noSquare)}$$` },
        { val: 'B', text: `B. $$${r2(v9.noPi)}$$` },
        { val: 'C', text: `C. $$${r2(v9.noHalf)}$$` },
        { val: 'D', text: `D. $$${r2(v9.right)}$$` },
      ],
      correct: 'D',
      expEn: `$$V = \\pi\\displaystyle\\int_0^2 e^{-2x}\\,dx = \\dfrac{\\pi}{2}\\left(1 - e^{-4}\\right) \\approx ${r2(v9.right)}$$. A does not square $$y$$; B leaves out $$\\pi$$; C forgets to divide by the 2 from $$e^{-2x}$$.`,
      expHe: `$$V = \\pi\\displaystyle\\int_0^2 e^{-2x}\\,dx = \\dfrac{\\pi}{2}\\left(1 - e^{-4}\\right) \\approx ${r2(v9.right)}$$. A לא מעלה את $$y$$ בריבוע; B משמיט את $$\\pi$$; C שוכח לחלק ב-2 שבא מ-$$e^{-2x}$$.`,
    },
    {
      id: 'z10_limit',
      type: 'mcq',
      calc: false,
      title: '10. For which $$k$$ is $$\\displaystyle\\int_0^{k} e^{x}\\,dx = 5$$?',
      titleHe: '10. עבור איזה $$k$$ מתקיים $$\\displaystyle\\int_0^{k} e^{x}\\,dx = 5$$?',
      options: [
        { val: 'A', text: 'A. $$k = \\ln 6$$' },
        { val: 'B', text: 'B. $$k = \\ln 5$$' },
        { val: 'C', text: 'C. $$k = \\ln 4$$' },
        { val: 'D', text: 'D. $$k = 6$$' },
      ],
      correct: 'A',
      expEn: '$$e^{k} - e^{0} = 5$$, so $$e^{k} = 6$$ and $$k = \\ln 6$$. B forgets $$F(0) = 1$$; C adds it; D reads $$e^{k} = 6$$ as $$k = 6$$.',
      expHe: '$$e^{k} - e^{0} = 5$$, ולכן $$e^{k} = 6$$ ו-$$k = \\ln 6$$. B שוכח ש-$$F(0) = 1$$; C מוסיף אותו; D קורא את $$e^{k} = 6$$ כ-$$k = 6$$.',
    },
  ],
};

// The quiz's maths, for tests/integrals.test.mjs: each derivative or antiderivative's right
// answer and its distractors (as the expression engine reads them), and each value.
export const proofs = {
  derivatives: [
    { id: 'z1_ln', f: 'ln(x^2 + 4)', right: '2x/(x^2 + 4)', wrong: ['1/(x^2 + 4)', '(x^2 + 4)/(2x)', '1/(2x)'] },
  ],
  antiderivatives: [
    { id: 'z2_exp', f: 'e^(1 - 3x)', right: '-e^(1 - 3x)/3', wrong: ['-3e^(1 - 3x)', 'e^(1 - 3x)/3', 'e^(1 - 3x)/(1 - 3x)'] },
    { id: 'z3_base', f: '2^(3x)', right: '2^(3x)/(3 ln 2)', wrong: ['3 * 2^(3x) ln 2', '2^(3x)/ln 2', '2^(3x + 1)/(3x + 1)'] },
    { id: 'z4_fprime_f', f: '6x/(x^2 + 1)', right: '3 ln(x^2 + 1)', wrong: ['6 ln(x^2 + 1)', 'ln(x^2 + 1)', '3x^2/(x^3/3 + x)'] },
    { id: 'z5_fprime_e', f: 'x e^(-x^2)', right: '-e^(-x^2)/2', wrong: ['-2x e^(-x^2)', 'x^2/2 * e^(-x^2)', 'e^(-x^2)/2'] },
  ],
  values: [
    { id: 'z6_definite', f: '2e^(2x)', from: 0, to: Math.log(3), right: '8' },
    { id: 'z7_below', f: 'e^x - 1', from: 0, to: Math.log(2), right: '1 - ln 2', wrong: ['ln 2 - 1', '2 - ln 2', '1 + ln 2'] },
    { id: 'z8_between', f: '5 - x - 4/x', from: 1, to: 4, right: '15/2 - 8 ln 2', wrong: ['8 ln 2 - 15/2', '12 - 8 ln 2', '15/2 + 8 ln 2'] },
  ],
  volume: { id: 'z9_volume', y: 'e^(-x)', from: 0, to: 2, right: Number(r2(v9.right)), wrong: [v9.noSquare, v9.noPi, v9.noHalf].map((v) => Number(r2(v))) },
  limit: { id: 'z10_limit', f: 'e^x', k: Math.log(6), value: 5, wrong: [Math.log(5), Math.log(4), 6] },
};
