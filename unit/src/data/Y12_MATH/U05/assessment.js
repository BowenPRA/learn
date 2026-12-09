// unit/src/data/Y12_MATH/U05/assessment.js
// Ten questions, one sitting, fifteen minutes. Maths lives ONLY inside $$…$$ here (the
// quiz's own rule). Nine are exact (`calc: false`) and one wants a calculator (`calc: true`).
//   1 the derivative of a power (N)            6 an extreme point from f′ (N)
//   2 ∫ a power with a root (N)                7 h from h′ and a point (N)
//   3 an exact definite integral, typed (N)    8 |f(x)| = k (N)
//   4 a volume between two curves (N)          9 a volume to 2 decimal places (C)
//   5 an area that crosses the axis (N)       10 a parameter from an area (N)
// Every distractor is a slip: the power up instead of down, the integral for the derivative,
// (R − r)² for R² − r², the hole left in, the integral without splitting, one part only, the
// minimum for the maximum, C taken as the point's y, the part below the axis forgotten, y not
// squared, π left out, a number forgotten. `proofs` below lets tests/bagrut5.test.mjs check
// that every right answer is right and every distractor wrong. New numbers: none is a lesson
// question or a task item. English and Hebrew; the Hebrew keeps its maths in $$…$$.
// Multiple-choice key: q1 A, q2 B, q4 C, q5 D, q6 A, q7 B, q8 C, q9 D, q10 A.

const PI = Math.PI;
const r2 = (v) => v.toFixed(2);
// 9: y = ∛x, 0 ≤ x ≤ 8, turned around the x-axis: π∫x^(2/3) = π · 3/5 · 32
const v9 = { right: (96 * PI) / 5, noSquare: 12 * PI, noPi: 96 / 5, power: PI * (9 / 10) * 8 ** (10 / 9) };

export const assessment = {
  timeLimit: 900, // 15 minutes
  passages: [],
  questions: [
    {
      id: 'z1_power',
      type: 'mcq',
      calc: false,
      title: '1. Differentiate $$f(x) = 4\\sqrt{x^3}$$.',
      titleHe: '1. גזרו את $$f(x) = 4\\sqrt{x^3}$$.',
      options: [
        { val: 'A', text: "A. $$f'(x) = 6\\sqrt{x}$$" },
        { val: 'B', text: "B. $$f'(x) = \\dfrac{8}{5}x^{5/2}$$" },
        { val: 'C', text: "C. $$f'(x) = 6x^{5/2}$$" },
        { val: 'D', text: "D. $$f'(x) = \\dfrac{6}{\\sqrt{x}}$$" },
      ],
      correct: 'A',
      expEn: '$$4\\sqrt{x^3} = 4x^{3/2}$$, so $$f\'(x) = 4 \\cdot \\tfrac32 x^{1/2} = 6\\sqrt{x}$$. B is the integral; C adds 1 to the power instead of taking 1 away; D takes away 2.',
      expHe: '$$4\\sqrt{x^3} = 4x^{3/2}$$, ולכן $$f\'(x) = 4 \\cdot \\tfrac32 x^{1/2} = 6\\sqrt{x}$$. B הוא האינטגרל; C מוסיף 1 לחזקה במקום להוריד 1; D מוריד 2.',
    },
    {
      id: 'z2_root',
      type: 'mcq',
      calc: false,
      title: '2. Find $$\\displaystyle\\int \\dfrac{3}{\\sqrt{x}}\\,dx$$.',
      titleHe: '2. מצאו את $$\\displaystyle\\int \\dfrac{3}{\\sqrt{x}}\\,dx$$.',
      options: [
        { val: 'A', text: 'A. $$-\\dfrac{3}{2x\\sqrt{x}} + C$$' },
        { val: 'B', text: 'B. $$6\\sqrt{x} + C$$' },
        { val: 'C', text: 'C. $$2\\sqrt{x} + C$$' },
        { val: 'D', text: 'D. $$\\dfrac{3}{2}\\sqrt{x} + C$$' },
      ],
      correct: 'B',
      expEn: '$$3x^{-1/2}$$: the power becomes $$\\tfrac12$$; dividing by $$\\tfrac12$$ doubles, so $$6\\sqrt{x}$$. A is the derivative; C forgets the 3; D multiplies by $$\\tfrac12$$ instead of dividing.',
      expHe: '$$3x^{-1/2}$$: החזקה נהיית $$\\tfrac12$$; חלוקה ב-$$\\tfrac12$$ מכפילה פי 2, ולכן $$6\\sqrt{x}$$. A היא הנגזרת; C שוכח את ה-3; D כופל ב-$$\\tfrac12$$ במקום לחלק.',
    },
    {
      id: 'z3_defint',
      type: 'fill_blank',
      calc: false,
      title: '3. Find the exact value of $$\\displaystyle\\int_1^4 3\\sqrt{x}\\,dx$$.',
      titleHe: '3. מצאו את הערך המדויק של $$\\displaystyle\\int_1^4 3\\sqrt{x}\\,dx$$.',
      textParts: ['$$\\displaystyle\\int_1^4 3\\sqrt{x}\\,dx =$$ ', ''],
      textPartsHe: ['$$\\displaystyle\\int_1^4 3\\sqrt{x}\\,dx =$$ ', ''],
      blanks: { 1: { correct: '14' } },
      expEn: '$$\\left[2x^{3/2}\\right]_1^4 = 2 \\cdot 8 - 2 \\cdot 1 = 14$$.',
      expHe: '$$\\left[2x^{3/2}\\right]_1^4 = 2 \\cdot 8 - 2 \\cdot 1 = 14$$.',
    },
    {
      id: 'z4_washer',
      type: 'mcq',
      calc: false,
      title: '4. The region between $$y = \\sqrt{x}$$ and $$y = x^2$$ turns around the $$x$$-axis. Find the volume.',
      titleHe: '4. התחום בין $$y = \\sqrt{x}$$ ל-$$y = x^2$$ מסתובב סביב ציר ה-$$x$$. מצאו את הנפח.',
      options: [
        { val: 'A', text: 'A. $$\\dfrac{9\\pi}{70}$$' },
        { val: 'B', text: 'B. $$\\dfrac{\\pi}{2}$$' },
        { val: 'C', text: 'C. $$\\dfrac{3\\pi}{10}$$' },
        { val: 'D', text: 'D. $$\\dfrac{3}{10}$$' },
      ],
      correct: 'C',
      expEn: 'They meet at $$x = 0$$ and $$x = 1$$. $$\\pi\\displaystyle\\int_0^1 \\left(x - x^4\\right)dx = \\pi\\left(\\tfrac12 - \\tfrac15\\right) = \\dfrac{3\\pi}{10}$$. A squares the difference; B leaves the hole in; D leaves out $$\\pi$$.',
      expHe: 'הן נפגשות ב-$$x = 0$$ וב-$$x = 1$$. $$\\pi\\displaystyle\\int_0^1 \\left(x - x^4\\right)dx = \\pi\\left(\\tfrac12 - \\tfrac15\\right) = \\dfrac{3\\pi}{10}$$. A מעלה בריבוע את ההפרש; B ממלא את החור; D משמיט את $$\\pi$$.',
    },
    {
      id: 'z5_split',
      type: 'mcq',
      calc: false,
      title: '5. Find the area between $$y = e^{x} - e$$, the $$x$$-axis, $$x = 0$$ and $$x = 2$$.',
      titleHe: '5. מצאו את השטח בין $$y = e^{x} - e$$, ציר ה-$$x$$, $$x = 0$$ ו-$$x = 2$$.',
      options: [
        { val: 'A', text: 'A. $$e^2 - 2e - 1$$' },
        { val: 'B', text: 'B. $$1$$' },
        { val: 'C', text: 'C. $$e^2 - 2e$$' },
        { val: 'D', text: 'D. $$(e - 1)^2$$' },
      ],
      correct: 'D',
      expEn: 'The curve crosses the axis at $$x = 1$$. Below: $$\\displaystyle\\int_0^1 \\left(e - e^{x}\\right)dx = 1$$. Above: $$\\displaystyle\\int_1^2 \\left(e^{x} - e\\right)dx = e^2 - 2e$$. Together $$e^2 - 2e + 1 = (e - 1)^2$$. A is the integral without splitting; B and C are one part each.',
      expHe: 'העקומה חותכת את הציר ב-$$x = 1$$. מתחת: $$\\displaystyle\\int_0^1 \\left(e - e^{x}\\right)dx = 1$$. מעל: $$\\displaystyle\\int_1^2 \\left(e^{x} - e\\right)dx = e^2 - 2e$$. ביחד $$e^2 - 2e + 1 = (e - 1)^2$$. A הוא האינטגרל בלי פיצול; B ו-C הם חלק אחד כל אחד.',
    },
    {
      id: 'z6_fprime',
      type: 'mcq',
      calc: false,
      title: "6. $$f'(x) = (2 - x)e^{x}$$. Which is true?",
      titleHe: "6. $$f'(x) = (2 - x)e^{x}$$. מה נכון?",
      options: [
        { val: 'A', text: 'A. $$f$$ has a maximum at $$x = 2$$' },
        { val: 'B', text: 'B. $$f$$ has a minimum at $$x = 2$$' },
        { val: 'C', text: 'C. $$f$$ has a maximum at $$x = 1$$' },
        { val: 'D', text: 'D. $$f$$ has no extreme point' },
      ],
      optionsHe: [
        { val: 'A', text: 'A. ל-$$f$$ יש מקסימום ב-$$x = 2$$' },
        { val: 'B', text: 'B. ל-$$f$$ יש מינימום ב-$$x = 2$$' },
        { val: 'C', text: 'C. ל-$$f$$ יש מקסימום ב-$$x = 1$$' },
        { val: 'D', text: 'D. ל-$$f$$ אין נקודת קיצון' },
      ],
      correct: 'A',
      expEn: "$$e^{x} > 0$$, so $$f'$$ has the sign of $$2 - x$$: $$+$$ then $$-$$ at $$x = 2$$, a maximum. B reads the signs the wrong way; C is where $$f'$$ itself is largest.",
      expHe: "$$e^{x} > 0$$, ולכן ל-$$f'$$ יש את הסימן של $$2 - x$$: $$+$$ ואז $$-$$ ב-$$x = 2$$, מקסימום. B קורא את הסימנים הפוך; C הוא המקום שבו $$f'$$ עצמה הכי גדולה.",
    },
    {
      id: 'z7_h',
      type: 'mcq',
      calc: false,
      title: "7. $$h'(x) = 3\\sqrt{x}$$ and $$h(0) = 1$$. Find $$h(4)$$.",
      titleHe: "7. $$h'(x) = 3\\sqrt{x}$$ ו-$$h(0) = 1$$. מצאו את $$h(4)$$.",
      options: [
        { val: 'A', text: 'A. $$16$$' },
        { val: 'B', text: 'B. $$17$$' },
        { val: 'C', text: 'C. $$7$$' },
        { val: 'D', text: 'D. $$33$$' },
      ],
      correct: 'B',
      expEn: '$$h(x) = 2x^{3/2} + C$$ and $$h(0) = C = 1$$, so $$h(4) = 2 \\cdot 8 + 1 = 17$$. A forgets $$C$$; C puts 4 into $$h\'$$ and adds 1; D adds 1 to the power twice.',
      expHe: '$$h(x) = 2x^{3/2} + C$$ ו-$$h(0) = C = 1$$, ולכן $$h(4) = 2 \\cdot 8 + 1 = 17$$. A שוכח את $$C$$; C מציב 4 ב-$$h\'$$ ומוסיף 1; D מוסיף 1 לחזקה פעמיים.',
    },
    {
      id: 'z8_abs',
      type: 'mcq',
      calc: false,
      title: '8. How many solutions does $$\\left|e^{x} - 2\\right| = 1$$ have?',
      titleHe: '8. כמה פתרונות יש למשוואה $$\\left|e^{x} - 2\\right| = 1$$?',
      options: [
        { val: 'A', text: 'A. $$0$$' },
        { val: 'B', text: 'B. $$1$$' },
        { val: 'C', text: 'C. $$2$$' },
        { val: 'D', text: 'D. $$3$$' },
      ],
      correct: 'C',
      expEn: '$$e^{x} - 2 = 1$$ or $$e^{x} - 2 = -1$$: $$x = \\ln 3$$ or $$x = 0$$. B forgets the part of the graph that turned up.',
      expHe: '$$e^{x} - 2 = 1$$ או $$e^{x} - 2 = -1$$: $$x = \\ln 3$$ או $$x = 0$$. B שוכח את החלק של הגרף שהתהפך למעלה.',
    },
    {
      id: 'z9_volume',
      type: 'mcq',
      calc: true,
      title: '9. The curve $$y = \\sqrt[3]{x}$$, $$0 \\le x \\le 8$$, turns around the $$x$$-axis. Find the volume to 2 decimal places.',
      titleHe: '9. העקומה $$y = \\sqrt[3]{x}$$, $$0 \\le x \\le 8$$, מסתובבת סביב ציר ה-$$x$$. מצאו את הנפח בדיוק של 2 ספרות אחרי הנקודה.',
      options: [
        { val: 'A', text: `A. $$${r2(v9.noSquare)}$$` },
        { val: 'B', text: `B. $$${r2(v9.noPi)}$$` },
        { val: 'C', text: `C. $$${r2(v9.power)}$$` },
        { val: 'D', text: `D. $$${r2(v9.right)}$$` },
      ],
      correct: 'D',
      expEn: `$$\\pi\\displaystyle\\int_0^8 x^{2/3}\\,dx = \\pi \\cdot \\tfrac35 \\cdot 32 = \\dfrac{96\\pi}{5} \\approx ${r2(v9.right)}$$. A turns $$y$$ without squaring it; B leaves out $$\\pi$$; C squares the power instead of doubling it.`,
      expHe: `$$\\pi\\displaystyle\\int_0^8 x^{2/3}\\,dx = \\pi \\cdot \\tfrac35 \\cdot 32 = \\dfrac{96\\pi}{5} \\approx ${r2(v9.right)}$$. A מסובב את $$y$$ בלי להעלות בריבוע; B משמיט את $$\\pi$$; C מעלה את החזקה בריבוע במקום להכפיל אותה ב-2.`,
    },
    {
      id: 'z10_param',
      type: 'mcq',
      calc: false,
      title: '10. The area under $$y = \\dfrac{2}{x}$$ from $$x = 1$$ to $$x = b$$ is $$\\ln 9$$. Find $$b$$.',
      titleHe: '10. השטח מתחת ל-$$y = \\dfrac{2}{x}$$ מ-$$x = 1$$ עד $$x = b$$ הוא $$\\ln 9$$. מצאו את $$b$$.',
      options: [
        { val: 'A', text: 'A. $$3$$' },
        { val: 'B', text: 'B. $$9$$' },
        { val: 'C', text: 'C. $$81$$' },
        { val: 'D', text: 'D. $$\\ln 3$$' },
      ],
      correct: 'A',
      expEn: '$$2\\ln b - 2\\ln 1 = \\ln 9$$, so $$\\ln b^2 = \\ln 9$$, $$b^2 = 9$$ and $$b = 3$$. B forgets the 2; C multiplies by it instead of dividing; D stops at $$\\ln b$$.',
      expHe: '$$2\\ln b - 2\\ln 1 = \\ln 9$$, ולכן $$\\ln b^2 = \\ln 9$$, $$b^2 = 9$$ ו-$$b = 3$$. B שוכח את ה-2; C כופל בו במקום לחלק; D עוצר ב-$$\\ln b$$.',
    },
  ],
};

// The quiz's maths, for tests/bagrut5.test.mjs: each derivative or antiderivative's right
// answer and its distractors (as the expression engine reads them), and each value.
export const proofs = {
  derivatives: [
    { id: 'z1_power', f: '4x^(3/2)', right: '6sqrt(x)', wrong: ['8x^(5/2)/5', '6x^(5/2)', '6/sqrt(x)'] },
  ],
  antiderivatives: [
    { id: 'z2_root', f: '3/sqrt(x)', right: '6sqrt(x)', wrong: ['-3/(2x sqrt(x))', '2sqrt(x)', '3sqrt(x)/2'] },
  ],
  values: [
    { id: 'z3_definite', f: '3sqrt(x)', from: 1, to: 4, right: '14' },
    { id: 'z4_washer', f: 'pi(x - x^4)', from: 0, to: 1, right: '3pi/10', wrong: ['9pi/70', 'pi/2', '3/10'] },
  ],
  // 5: the area is the integral of |e^x − e|; the wrong ones are the integral, and each part
  areas: [{ id: 'z5_split', f: 'e^x - e', from: 0, to: 2, right: '(e - 1)^2', wrong: ['e^2 - 2e - 1', '1', 'e^2 - 2e'] }],
  volume: { id: 'z9_volume', y: 'x^(1/3)', from: 0, to: 8, right: Number(r2(v9.right)), wrong: [v9.noSquare, v9.noPi, v9.power].map((v) => Number(r2(v))) },
  param: { id: 'z10_param', right: 3, wrong: [9, 81, Math.log(3)] },
};
