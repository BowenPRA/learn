// unit/src/data/Y12_MATH/U06/assessment.js
// Ten questions, one sitting, fifteen minutes. Maths ONLY inside $$…$$ here (the quiz's own
// rule). Nine exact (`calc: false`), one calculator (`calc: true`).
//   1 an exact value (N)                        6 ∫ cos of a multiple of x (N)
//   2 the period (N)                            7 an exact definite integral, typed (N)
//   3 a trig equation in an interval (N)        8 an extreme point on an interval (N)
//   4 the chain rule with sin (N)               9 an area over a whole period (N)
//   5 the product rule with tan (N)            10 a volume to 2 decimal places (C)
// Every distractor is a slip: the sign of sin in the second quarter, 2π·b for 2π/b, the
// second solution forgotten or taken from cos, the inside's derivative left off, the product
// rule skipped, the derivative for the integral, the minimum for the maximum, the integral over
// a period for the area, y not squared, π left out. `proofs` lets tests/trig6.test.mjs check
// every right answer and every distractor. English and Hebrew.
// Multiple-choice key: q1 A, q2 B, q3 C, q4 D, q5 A, q6 B, q8 C, q9 D, q10 A.

const PI = Math.PI;
const r2 = (v) => v.toFixed(2);
// 10: y = √(1 + cos x), 0 ≤ x ≤ π, turned: π∫(1 + cos x) dx = π²
const v10 = { right: PI * PI, noSquare: PI * 2 * Math.SQRT2, noPi: PI, double: 2 * PI * PI };

export const assessment = {
  timeLimit: 900,
  passages: [],
  questions: [
    {
      id: 't1_value', type: 'mcq', calc: false,
      title: '1. Find the exact value of $$\\sin\\dfrac{5\\pi}{6}$$.',
      titleHe: '1. מצאו את הערך המדויק של $$\\sin\\dfrac{5\\pi}{6}$$.',
      options: [
        { val: 'A', text: 'A. $$\\dfrac{1}{2}$$' },
        { val: 'B', text: 'B. $$-\\dfrac{1}{2}$$' },
        { val: 'C', text: 'C. $$\\dfrac{\\sqrt{3}}{2}$$' },
        { val: 'D', text: 'D. $$-\\dfrac{\\sqrt{3}}{2}$$' },
      ],
      correct: 'A',
      expEn: '$$\\sin\\left(\\pi - \\tfrac{\\pi}{6}\\right) = \\sin\\tfrac{\\pi}{6} = \\tfrac12$$: sin is positive up to $$\\pi$$. B gives it the wrong sign; C and D are cos values.',
      expHe: '$$\\sin\\left(\\pi - \\tfrac{\\pi}{6}\\right) = \\sin\\tfrac{\\pi}{6} = \\tfrac12$$: sin חיובי עד $$\\pi$$. B נותן סימן הפוך; C ו-D הם ערכים של cos.',
    },
    {
      id: 't2_period', type: 'mcq', calc: false,
      title: '2. What is the period of $$y = 2\\cos 3x$$?',
      titleHe: '2. מה המחזור של $$y = 2\\cos 3x$$?',
      options: [
        { val: 'A', text: 'A. $$2\\pi$$' },
        { val: 'B', text: 'B. $$\\dfrac{2\\pi}{3}$$' },
        { val: 'C', text: 'C. $$6\\pi$$' },
        { val: 'D', text: 'D. $$\\pi$$' },
      ],
      correct: 'B',
      expEn: '$$\\dfrac{2\\pi}{3}$$. A ignores the 3; C multiplies by it; D divides by the 2, which only changes the height.',
      expHe: '$$\\dfrac{2\\pi}{3}$$. A מתעלם מה-3; C כופל בו; D מחלק ב-2, שמשנה רק את הגובה.',
    },
    {
      id: 't3_equation', type: 'mcq', calc: false,
      title: '3. Solve $$2\\sin x = \\sqrt{3}$$ for $$0 \\le x \\le 2\\pi$$.',
      titleHe: '3. פתרו $$2\\sin x = \\sqrt{3}$$ עבור $$0 \\le x \\le 2\\pi$$.',
      options: [
        { val: 'A', text: 'A. $$x = \\tfrac{\\pi}{3}$$ only' },
        { val: 'B', text: 'B. $$x = \\tfrac{\\pi}{6}, \\tfrac{5\\pi}{6}$$' },
        { val: 'C', text: 'C. $$x = \\tfrac{\\pi}{3}, \\tfrac{2\\pi}{3}$$' },
        { val: 'D', text: 'D. $$x = \\tfrac{\\pi}{3}, \\tfrac{4\\pi}{3}$$' },
      ],
      optionsHe: [
        { val: 'A', text: 'A. רק $$x = \\tfrac{\\pi}{3}$$' },
        { val: 'B', text: 'B. $$x = \\tfrac{\\pi}{6}, \\tfrac{5\\pi}{6}$$' },
        { val: 'C', text: 'C. $$x = \\tfrac{\\pi}{3}, \\tfrac{2\\pi}{3}$$' },
        { val: 'D', text: 'D. $$x = \\tfrac{\\pi}{3}, \\tfrac{4\\pi}{3}$$' },
      ],
      correct: 'C',
      expEn: '$$\\sin x = \\tfrac{\\sqrt{3}}{2}$$: $$x = \\tfrac{\\pi}{3}$$ and $$\\pi - \\tfrac{\\pi}{3} = \\tfrac{2\\pi}{3}$$. A forgets the second; B is $$\\sin x = \\tfrac12$$; D adds $$\\pi$$, as for tan.',
      expHe: '$$\\sin x = \\tfrac{\\sqrt{3}}{2}$$: $$x = \\tfrac{\\pi}{3}$$ ו-$$\\pi - \\tfrac{\\pi}{3} = \\tfrac{2\\pi}{3}$$. A שוכח את השני; B הוא $$\\sin x = \\tfrac12$$; D מוסיף $$\\pi$$, כמו ב-tan.',
    },
    {
      id: 't4_chain', type: 'mcq', calc: false,
      title: '4. Differentiate $$f(x) = \\sin(x^2)$$.',
      titleHe: '4. גזרו את $$f(x) = \\sin(x^2)$$.',
      options: [
        { val: 'A', text: "A. $$f'(x) = \\cos(x^2)$$" },
        { val: 'B', text: "B. $$f'(x) = 2x\\cos x$$" },
        { val: 'C', text: "C. $$f'(x) = -2x\\cos(x^2)$$" },
        { val: 'D', text: "D. $$f'(x) = 2x\\cos(x^2)$$" },
      ],
      correct: 'D',
      expEn: 'The derivative of the inside, $$2x$$, times $$\\cos(x^2)$$. A leaves out $$2x$$; B changes the inside; C adds a minus that belongs to cos.',
      expHe: 'הנגזרת של הפנימית, $$2x$$, כפול $$\\cos(x^2)$$. A משמיט את $$2x$$; B משנה את הביטוי הפנימי; C מוסיף מינוס ששייך ל-cos.',
    },
    {
      id: 't5_product', type: 'mcq', calc: false,
      title: '5. Differentiate $$f(x) = x\\tan x$$.',
      titleHe: '5. גזרו את $$f(x) = x\\tan x$$.',
      options: [
        { val: 'A', text: "A. $$f'(x) = \\tan x + \\dfrac{x}{\\cos^2 x}$$" },
        { val: 'B', text: "B. $$f'(x) = \\dfrac{1}{\\cos^2 x}$$" },
        { val: 'C', text: "C. $$f'(x) = \\tan x + \\dfrac{1}{\\cos^2 x}$$" },
        { val: 'D', text: "D. $$f'(x) = \\dfrac{x}{\\cos^2 x}$$" },
      ],
      correct: 'A',
      expEn: "Product rule: $$1 \\cdot \\tan x + x \\cdot \\dfrac{1}{\\cos^2 x}$$. B is $$u'v'$$; C drops the $$x$$; D drops the first part.",
      expHe: "נגזרת של מכפלה: $$1 \\cdot \\tan x + x \\cdot \\dfrac{1}{\\cos^2 x}$$. B הוא $$u'v'$$; C משמיט את ה-$$x$$; D משמיט את החלק הראשון.",
    },
    {
      id: 't6_integral', type: 'mcq', calc: false,
      title: '6. Find $$\\displaystyle\\int \\cos 3x\\,dx$$.',
      titleHe: '6. מצאו את $$\\displaystyle\\int \\cos 3x\\,dx$$.',
      options: [
        { val: 'A', text: 'A. $$3\\sin 3x + C$$' },
        { val: 'B', text: 'B. $$\\dfrac{1}{3}\\sin 3x + C$$' },
        { val: 'C', text: 'C. $$-\\dfrac{1}{3}\\sin 3x + C$$' },
        { val: 'D', text: 'D. $$-3\\sin 3x + C$$' },
      ],
      correct: 'B',
      expEn: 'Divide by 3: check $$\\left(\\tfrac13\\sin 3x\\right)\' = \\cos 3x$$. A multiplies; C adds a minus; D is the derivative of $$\\cos 3x$$.',
      expHe: 'מחלקים ב-3: בדיקה $$\\left(\\tfrac13\\sin 3x\\right)\' = \\cos 3x$$. A כופל; C מוסיף מינוס; D היא הנגזרת של $$\\cos 3x$$.',
    },
    {
      id: 't7_definite', type: 'fill_blank', calc: false,
      title: '7. Find the exact value of $$\\displaystyle\\int_0^{\\pi/2} 2\\sin x\\,dx$$.',
      titleHe: '7. מצאו את הערך המדויק של $$\\displaystyle\\int_0^{\\pi/2} 2\\sin x\\,dx$$.',
      textParts: ['$$\\displaystyle\\int_0^{\\pi/2} 2\\sin x\\,dx =$$ ', ''],
      textPartsHe: ['$$\\displaystyle\\int_0^{\\pi/2} 2\\sin x\\,dx =$$ ', ''],
      blanks: { 1: { correct: '2' } },
      expEn: '$$\\left[-2\\cos x\\right]_0^{\\pi/2} = 0 - (-2) = 2$$.',
      expHe: '$$\\left[-2\\cos x\\right]_0^{\\pi/2} = 0 - (-2) = 2$$.',
    },
    {
      id: 't8_max', type: 'mcq', calc: false,
      title: '8. Where does $$f(x) = 2\\sin x - x$$ have its maximum for $$0 \\le x \\le \\pi$$?',
      titleHe: '8. איפה יש ל-$$f(x) = 2\\sin x - x$$ מקסימום עבור $$0 \\le x \\le \\pi$$?',
      options: [
        { val: 'A', text: 'A. $$x = \\tfrac{\\pi}{6}$$' },
        { val: 'B', text: 'B. $$x = \\tfrac{\\pi}{2}$$' },
        { val: 'C', text: 'C. $$x = \\tfrac{\\pi}{3}$$' },
        { val: 'D', text: 'D. $$x = \\tfrac{2\\pi}{3}$$' },
      ],
      correct: 'C',
      expEn: "$$f'(x) = 2\\cos x - 1 = 0$$: $$\\cos x = \\tfrac12$$, $$x = \\tfrac{\\pi}{3}$$, with $$f'$$: $$+$$ then $$-$$. A solves $$\\sin x = \\tfrac12$$; B is where $$\\sin x$$ is largest; D solves $$\\cos x = -\\tfrac12$$.",
      expHe: "$$f'(x) = 2\\cos x - 1 = 0$$: $$\\cos x = \\tfrac12$$, $$x = \\tfrac{\\pi}{3}$$, עם $$f'$$: $$+$$ ואז $$-$$. A פותר $$\\sin x = \\tfrac12$$; B הוא המקום שבו $$\\sin x$$ הכי גדול; D פותר $$\\cos x = -\\tfrac12$$.",
    },
    {
      id: 't9_area', type: 'mcq', calc: false,
      title: '9. Find the area between $$y = \\sin x$$ and the $$x$$-axis from $$x = 0$$ to $$x = 2\\pi$$.',
      titleHe: '9. מצאו את השטח בין $$y = \\sin x$$ לציר ה-$$x$$ מ-$$x = 0$$ עד $$x = 2\\pi$$.',
      options: [
        { val: 'A', text: 'A. $$0$$' },
        { val: 'B', text: 'B. $$2$$' },
        { val: 'C', text: 'C. $$2\\pi$$' },
        { val: 'D', text: 'D. $$4$$' },
      ],
      correct: 'D',
      expEn: 'Two humps of area 2, one above and one below the axis: 4. A is the integral, where they cancel; B is one hump; C is the length of the interval.',
      expHe: 'שתי גבעות בשטח 2, אחת מעל הציר ואחת מתחתיו: 4. A הוא האינטגרל, שבו הן מבטלות זו את זו; B היא גבעה אחת; C הוא אורך התחום.',
    },
    {
      id: 't10_volume', type: 'mcq', calc: true,
      title: '10. The curve $$y = \\sqrt{1 + \\cos x}$$, $$0 \\le x \\le \\pi$$, turns around the $$x$$-axis. Find the volume to 2 decimal places.',
      titleHe: '10. העקומה $$y = \\sqrt{1 + \\cos x}$$, $$0 \\le x \\le \\pi$$, מסתובבת סביב ציר ה-$$x$$. מצאו את הנפח בדיוק של 2 ספרות אחרי הנקודה.',
      options: [
        { val: 'A', text: `A. $$${r2(v10.right)}$$` },
        { val: 'B', text: `B. $$${r2(v10.noSquare)}$$` },
        { val: 'C', text: `C. $$${r2(v10.noPi)}$$` },
        { val: 'D', text: `D. $$${r2(v10.double)}$$` },
      ],
      correct: 'A',
      expEn: `$$\\pi\\displaystyle\\int_0^{\\pi} (1 + \\cos x)\\,dx = \\pi\\left[x + \\sin x\\right]_0^{\\pi} = \\pi^2 \\approx ${r2(v10.right)}$$. B turns $$y$$ without squaring it; C leaves out $$\\pi$$; D doubles it.`,
      expHe: `$$\\pi\\displaystyle\\int_0^{\\pi} (1 + \\cos x)\\,dx = \\pi\\left[x + \\sin x\\right]_0^{\\pi} = \\pi^2 \\approx ${r2(v10.right)}$$. B מסובב את $$y$$ בלי להעלות בריבוע; C משמיט את $$\\pi$$; D מכפיל פי 2.`,
    },
  ],
};

// For tests/trig6.test.mjs: each right answer and its distractors, as the engine reads them.
export const proofs = {
  values: [
    { id: 't1_value', expr: 'sin(5pi/6)', right: '1/2', wrong: ['-1/2', 'sqrt(3)/2', '-sqrt(3)/2'] },
  ],
  derivatives: [
    { id: 't4_chain', f: 'sin(x^2)', right: '2x cos(x^2)', wrong: ['cos(x^2)', '2x cos x', '-2x cos(x^2)'] },
    { id: 't5_product', f: 'x tan x', right: 'tan x + x/cos^2 x', wrong: ['1/cos^2 x', 'tan x + 1/cos^2 x', 'x/cos^2 x'] },
  ],
  antiderivatives: [
    { id: 't6_integral', f: 'cos(3x)', right: 'sin(3x)/3', wrong: ['3sin(3x)', '-sin(3x)/3', '-3sin(3x)'] },
  ],
  definite: { id: 't7_definite', f: '2sin x', from: 0, to: Math.PI / 2, right: 2 },
  equation: { id: 't3_equation', f: '2sin x - sqrt(3)', from: 0, to: 2 * Math.PI, right: [Math.PI / 3, 2 * Math.PI / 3] },
  max: { id: 't8_max', f: '2sin x - x', at: Math.PI / 3 },
  area: { id: 't9_area', f: 'sin x', from: 0, to: 2 * Math.PI, right: 4 },
  volume: { id: 't10_volume', y: 'sqrt(1 + cos x)', from: 0, to: Math.PI, right: Number(r2(v10.right)), wrong: [v10.noSquare, v10.noPi, v10.double].map((v) => Number(r2(v))) },
};
