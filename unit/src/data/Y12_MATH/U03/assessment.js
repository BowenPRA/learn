// unit/src/data/Y12_MATH/U03/assessment.js
// Ten questions, one sitting, fifteen minutes. Maths lives ONLY inside $$…$$ here (the
// quiz's own rule). Nine are exact (`calc: false`) and one wants a calculator (`calc: true`):
// the quiz draws the badge from `calc`.
//   1 the chain rule with e (N)          6 where f′ = 0, typed: x = ln ▢ (N)
//   2 a product with e (N)               7 two horizontal asymptotes (N)
//   3 a power of another base (N)        8 a tangent (N)
//   4 a quotient (N)                     9 when the rate is 300 (C)
//   5 an extreme point and its type (N) 10 for which k: two solutions (N)
// Every distractor is a slip: the chain rule's factor left off, the power brought down as
// if e were x, the product rule as u′v′, ln a left off or divided by, the quotient's top
// turned round or its bottom not squared, the zero of f taken for the zero of f′, a sign
// lost, the amount taken for its rate. `proofs` below lets tests/calcexpr.test.mjs check
// that every right answer is right and every distractor wrong. New numbers: none is a
// lesson question or a task item. English and Hebrew; the Hebrew keeps its maths in $$…$$.
// Multiple-choice key: q1 A, q2 C, q3 B, q4 D, q5 A, q7 B, q8 A, q9 C, q10 D.

const sf = (v) => Number(v.toPrecision(3)).toString();
const ln = Math.log;
// 9: N = 800e^(0.15t), N′ = 120e^(0.15t) = 300
const t9 = { right: ln(2.5) / 0.15, noA: ln(2000) / 0.15, noLog: 2.5, noDivide: ln(2.5) };

export const assessment = {
  timeLimit: 900, // 15 minutes
  passages: [],
  questions: [
    {
      id: 'y1_chain',
      type: 'mcq',
      calc: false,
      title: '1. Differentiate $$f(x) = e^{3x^2}$$.',
      titleHe: '1. גזרו את $$f(x) = e^{3x^2}$$.',
      options: [
        { val: 'A', text: "A. $$f'(x) = 6x\\,e^{3x^2}$$" },
        { val: 'B', text: "B. $$f'(x) = 3x^2e^{3x^2 - 1}$$" },
        { val: 'C', text: "C. $$f'(x) = e^{3x^2}$$" },
        { val: 'D', text: "D. $$f'(x) = 6x\\,e^{6x}$$" },
      ],
      correct: 'A',
      expEn: 'The derivative of the power, $$6x$$, times the same power of $$e$$. B treats $$e$$ like $$x$$; C leaves out the derivative of the power; D changes the power too.',
      expHe: 'הנגזרת של החזקה, $$6x$$, כפול אותה חזקה של $$e$$. B מתייחס ל-$$e$$ כמו ל-$$x$$; C משמיט את הנגזרת של החזקה; D משנה גם את החזקה.',
    },
    {
      id: 'y2_product',
      type: 'mcq',
      calc: false,
      title: '2. Differentiate $$f(x) = x^2e^{3x}$$.',
      titleHe: '2. גזרו את $$f(x) = x^2e^{3x}$$.',
      options: [
        { val: 'A', text: "A. $$f'(x) = 6x\\,e^{3x}$$" },
        { val: 'B', text: "B. $$f'(x) = e^{3x}(2x + x^2)$$" },
        { val: 'C', text: "C. $$f'(x) = e^{3x}(2x + 3x^2)$$" },
        { val: 'D', text: "D. $$f'(x) = 2x\\,e^{3x}$$" },
      ],
      correct: 'C',
      expEn: '$$2x \\cdot e^{3x} + x^2 \\cdot 3e^{3x} = e^{3x}(2x + 3x^2)$$. A multiplies the two derivatives; B forgets the 3 from $$e^{3x}$$; D differentiates $$x^2$$ only.',
      expHe: '$$2x \\cdot e^{3x} + x^2 \\cdot 3e^{3x} = e^{3x}(2x + 3x^2)$$. A כופל את שתי הנגזרות; B שוכח את ה-3 מ-$$e^{3x}$$; D גוזר רק את $$x^2$$.',
    },
    {
      id: 'y3_base',
      type: 'mcq',
      calc: false,
      title: '3. Differentiate $$f(x) = 5^{x^2}$$.',
      titleHe: '3. גזרו את $$f(x) = 5^{x^2}$$.',
      options: [
        { val: 'A', text: "A. $$f'(x) = 2x \\cdot 5^{x^2}$$" },
        { val: 'B', text: "B. $$f'(x) = 2x \\cdot 5^{x^2}\\ln 5$$" },
        { val: 'C', text: "C. $$f'(x) = x^2 \\cdot 5^{x^2 - 1}$$" },
        { val: 'D', text: "D. $$f'(x) = \\dfrac{2x \\cdot 5^{x^2}}{\\ln 5}$$" },
      ],
      correct: 'B',
      expEn: '$$(a^{g})\' = g\' \\cdot a^{g}\\ln a$$. A leaves out $$\\ln 5$$; C treats $$5^{x^2}$$ like a power of $$x$$; D divides by $$\\ln 5$$.',
      expHe: '$$(a^{g})\' = g\' \\cdot a^{g}\\ln a$$. A משמיט את $$\\ln 5$$; C מתייחס ל-$$5^{x^2}$$ כמו לחזקה של $$x$$; D מחלק ב-$$\\ln 5$$.',
    },
    {
      id: 'y4_quotient',
      type: 'mcq',
      calc: false,
      title: '4. Differentiate $$f(x) = \\dfrac{e^x}{x + 2}$$.',
      titleHe: '4. גזרו את $$f(x) = \\dfrac{e^x}{x + 2}$$.',
      options: [
        { val: 'A', text: "A. $$f'(x) = \\dfrac{e^x(x + 1)}{x + 2}$$" },
        { val: 'B', text: "B. $$f'(x) = -\\dfrac{e^x(x + 1)}{(x + 2)^2}$$" },
        { val: 'C', text: "C. $$f'(x) = e^x$$" },
        { val: 'D', text: "D. $$f'(x) = \\dfrac{e^x(x + 1)}{(x + 2)^2}$$" },
      ],
      correct: 'D',
      expEn: 'The top is $$e^x(x + 2) - e^x \\cdot 1 = e^x(x + 1)$$, over $$(x + 2)^2$$. A forgets to square the bottom; B turns the top round; C divides the two derivatives.',
      expHe: 'המונה הוא $$e^x(x + 2) - e^x \\cdot 1 = e^x(x + 1)$$, חלקי $$(x + 2)^2$$. A שוכח להעלות את המכנה בריבוע; B הופך את המונה; C מחלק את שתי הנגזרות.',
    },
    {
      id: 'y5_extreme',
      type: 'mcq',
      calc: false,
      title: '5. Find the extreme point of $$f(x) = (2x - 1)e^x$$ and its type.',
      titleHe: '5. מצאו את נקודת הקיצון של $$f(x) = (2x - 1)e^x$$ ואת סוגה.',
      options: [
        { val: 'A', text: 'A. minimum $$\\left(-\\tfrac12, -\\dfrac{2}{\\sqrt{e}}\\right)$$', textHe: 'A. מינימום $$\\left(-\\tfrac12, -\\dfrac{2}{\\sqrt{e}}\\right)$$' },
        { val: 'B', text: 'B. maximum $$\\left(-\\tfrac12, -\\dfrac{2}{\\sqrt{e}}\\right)$$', textHe: 'B. מקסימום $$\\left(-\\tfrac12, -\\dfrac{2}{\\sqrt{e}}\\right)$$' },
        { val: 'C', text: 'C. minimum $$\\left(\\tfrac12, 0\\right)$$', textHe: 'C. מינימום $$\\left(\\tfrac12, 0\\right)$$' },
        { val: 'D', text: 'D. minimum $$\\left(-\\tfrac12, -2\\sqrt{e}\\right)$$', textHe: 'D. מינימום $$\\left(-\\tfrac12, -2\\sqrt{e}\\right)$$' },
      ],
      correct: 'A',
      expEn: '$$f\'(x) = 2e^x + (2x - 1)e^x = e^x(2x + 1)$$: zero at $$x = -\\tfrac12$$, from $$-$$ to $$+$$, a minimum. $$f(-\\tfrac12) = -2e^{-1/2}$$. B reads the signs the wrong way; C solves $$f(x) = 0$$, not $$f\'(x) = 0$$; D takes $$e^{-1/2}$$ as $$\\sqrt{e}$$.',
      expHe: '$$f\'(x) = 2e^x + (2x - 1)e^x = e^x(2x + 1)$$: מתאפס ב-$$x = -\\tfrac12$$, מ-$$-$$ ל-$$+$$, מינימום. $$f(-\\tfrac12) = -2e^{-1/2}$$. B קורא את הסימנים הפוך; C פותר $$f(x) = 0$$, לא $$f\'(x) = 0$$; D לוקח את $$e^{-1/2}$$ כ-$$\\sqrt{e}$$.',
    },
    {
      id: 'y6_zero',
      type: 'fill_blank',
      calc: false,
      title: '6. Find the $$x$$ of the extreme point of $$f(x) = e^{2x} - 8x$$.',
      titleHe: '6. מצאו את ה-$$x$$ של נקודת הקיצון של $$f(x) = e^{2x} - 8x$$.',
      textParts: ['$$f\'(x) = 0$$ at $$x = \\ln$$ ', ''],
      textPartsHe: ['$$f\'(x) = 0$$ ב-$$x = \\ln$$ ', ''],
      blanks: { 1: { correct: '2' } },
      expEn: '$$f\'(x) = 2e^{2x} - 8 = 0$$, so $$e^{2x} = 4$$, $$2x = \\ln 4$$ and $$x = \\tfrac12\\ln 4 = \\ln 2$$.',
      expHe: '$$f\'(x) = 2e^{2x} - 8 = 0$$, ולכן $$e^{2x} = 4$$, $$2x = \\ln 4$$ ו-$$x = \\tfrac12\\ln 4 = \\ln 2$$.',
    },
    {
      id: 'y7_asymptotes',
      type: 'mcq',
      calc: false,
      title: '7. Find the horizontal asymptotes of $$f(x) = \\dfrac{2e^x - 3}{e^x + 1}$$.',
      titleHe: '7. מצאו את האסימפטוטות האופקיות של $$f(x) = \\dfrac{2e^x - 3}{e^x + 1}$$.',
      options: [
        { val: 'A', text: 'A. $$y = 2$$ only', textHe: 'A. $$y = 2$$ בלבד' },
        { val: 'B', text: 'B. $$y = 2$$ and $$y = -3$$', textHe: 'B. $$y = 2$$ ו-$$y = -3$$' },
        { val: 'C', text: 'C. $$y = -3$$ only', textHe: 'C. $$y = -3$$ בלבד' },
        { val: 'D', text: 'D. $$y = 2$$ and $$y = 3$$', textHe: 'D. $$y = 2$$ ו-$$y = 3$$' },
      ],
      correct: 'B',
      expEn: 'As $$x \\to \\infty$$, divide top and bottom by $$e^x$$: $$f \\to 2$$. As $$x \\to -\\infty$$, $$e^x \\to 0$$: $$f \\to \\tfrac{-3}{1} = -3$$. A and C look at one end only; D loses the minus.',
      expHe: 'כש-$$x \\to \\infty$$, מחלקים מונה ומכנה ב-$$e^x$$: $$f \\to 2$$. כש-$$x \\to -\\infty$$, $$e^x \\to 0$$: $$f \\to \\tfrac{-3}{1} = -3$$. A ו-C מסתכלים רק על קצה אחד; D מאבד את המינוס.',
    },
    {
      id: 'y8_tangent',
      type: 'mcq',
      calc: false,
      title: '8. Find the tangent to $$y = (x - 1)e^{2x}$$ at $$x = 0$$.',
      titleHe: '8. מצאו את המשיק ל-$$y = (x - 1)e^{2x}$$ ב-$$x = 0$$.',
      options: [
        { val: 'A', text: 'A. $$y = -x - 1$$' },
        { val: 'B', text: 'B. $$y = x - 1$$' },
        { val: 'C', text: 'C. $$y = -1$$' },
        { val: 'D', text: 'D. $$y = -2x - 1$$' },
      ],
      correct: 'A',
      expEn: '$$f(0) = -1$$. $$f\'(x) = e^{2x} + 2(x - 1)e^{2x} = e^{2x}(2x - 1)$$, so $$f\'(0) = -1$$. B forgets the 2 from $$e^{2x}$$; C takes the slope as 0; D uses $$2 \\cdot f(0)$$ as the slope.',
      expHe: '$$f(0) = -1$$. $$f\'(x) = e^{2x} + 2(x - 1)e^{2x} = e^{2x}(2x - 1)$$, ולכן $$f\'(0) = -1$$. B שוכח את ה-2 מ-$$e^{2x}$$; C לוקח שיפוע 0; D לוקח $$2 \\cdot f(0)$$ כשיפוע.',
    },
    {
      id: 'y9_rate',
      type: 'mcq',
      calc: true,
      title: '9. A colony has $$N = 800e^{0.15t}$$ bacteria after $$t$$ hours. When is it growing at 300 bacteria per hour? Give $$t$$ to 3 significant figures.',
      titleHe: '9. במושבה יש $$N = 800e^{0.15t}$$ חיידקים אחרי $$t$$ שעות. מתי היא גדלה בקצב של 300 חיידקים לשעה? תנו את $$t$$ ב-3 ספרות משמעותיות.',
      options: [
        { val: 'A', text: `A. $$t = ${sf(t9.noA)}$$` },
        { val: 'B', text: `B. $$t = ${sf(t9.noLog)}$$` },
        { val: 'C', text: `C. $$t = ${sf(t9.right)}$$` },
        { val: 'D', text: `D. $$t = ${sf(t9.noDivide)}$$` },
      ],
      correct: 'C',
      expEn: `$$N'(t) = 0.15 \\cdot 800e^{0.15t} = 120e^{0.15t} = 300$$, so $$e^{0.15t} = 2.5$$ and $$t = \\dfrac{\\ln 2.5}{0.15} = ${sf(t9.right)}$$. A leaves out the 800; B forgets ln; D forgets to divide by 0.15.`,
      expHe: `$$N'(t) = 0.15 \\cdot 800e^{0.15t} = 120e^{0.15t} = 300$$, ולכן $$e^{0.15t} = 2.5$$ ו-$$t = \\dfrac{\\ln 2.5}{0.15} = ${sf(t9.right)}$$. A משמיט את ה-800; B שוכח את ln; D שוכח לחלק ב-0.15.`,
    },
    {
      id: 'y10_k',
      type: 'mcq',
      calc: false,
      title: '10. For which $$k$$ does $$xe^{-x} = k$$ have exactly two solutions?',
      titleHe: '10. לאילו ערכי $$k$$ למשוואה $$xe^{-x} = k$$ יש בדיוק שני פתרונות?',
      options: [
        { val: 'A', text: 'A. $$k < \\dfrac{1}{e}$$' },
        { val: 'B', text: 'B. $$0 < k < 1$$' },
        { val: 'C', text: 'C. $$-\\dfrac{1}{e} < k < \\dfrac{1}{e}$$' },
        { val: 'D', text: 'D. $$0 < k < \\dfrac{1}{e}$$' },
      ],
      correct: 'D',
      expEn: 'The maximum is $$\\left(1, \\tfrac{1}{e}\\right)$$. On the left the curve comes up from $$-\\infty$$; on the right it falls back towards the asymptote $$y = 0$$. A level line meets it twice only between $$0$$ and $$\\tfrac{1}{e}$$. A forgets that negative $$k$$ meets it once; B uses $$x = 1$$, not $$y = \\tfrac{1}{e}$$; C imagines a minimum at $$-\\tfrac{1}{e}$$.',
      expHe: 'המקסימום הוא $$\\left(1, \\tfrac{1}{e}\\right)$$. משמאל העקומה עולה מ-$$-\\infty$$; מימין היא יורדת חזרה לכיוון האסימפטוטה $$y = 0$$. קו אופקי פוגש אותה פעמיים רק בין $$0$$ ל-$$\\tfrac{1}{e}$$. A שוכח ש-$$k$$ שלילי פוגש אותה פעם אחת; B משתמש ב-$$x = 1$$, לא ב-$$y = \\tfrac{1}{e}$$; C מדמיין מינימום ב-$$-\\tfrac{1}{e}$$.',
    },
  ],
};

// The quiz's maths, for tests/calcexpr.test.mjs: each derivative's right answer and its
// distractors (as the expression engine reads them), each tangent, each value.
export const proofs = {
  derivatives: [
    { id: 'y1_chain', f: 'e^(3x^2)', right: '6x e^(3x^2)', wrong: ['3x^2 e^(3x^2 - 1)', 'e^(3x^2)', '6x e^(6x)'] },
    { id: 'y2_product', f: 'x^2 e^(3x)', right: 'e^(3x)(2x + 3x^2)', wrong: ['6x e^(3x)', 'e^(3x)(2x + x^2)', '2x e^(3x)'] },
    { id: 'y3_base', f: '5^(x^2)', right: '2x 5^(x^2) ln 5', wrong: ['2x 5^(x^2)', 'x^2 5^(x^2 - 1)', '2x 5^(x^2)/ln 5'] },
    { id: 'y4_quotient', f: 'e^x/(x + 2)', right: 'e^x(x + 1)/(x + 2)^2', wrong: ['e^x(x + 1)/(x + 2)', '-e^x(x + 1)/(x + 2)^2', 'e^x'] },
  ],
  extreme: { id: 'y5_extreme', f: '(2x - 1)e^x', at: '-1/2', y: '-2/sqrt(e)', type: 'min' },
  zero: { id: 'y6_zero', f: 'e^(2x) - 8x', at: 'ln 2' },
  tangent: { id: 'y8_tangent', f: '(x - 1)e^(2x)', at: '0', right: '-x - 1', wrong: ['x - 1', '-1', '-2x - 1'] },
  limits: { id: 'y7_asymptotes', f: '(2e^x - 3)/(e^x + 1)', left: -3, right: 2 },
  k: { id: 'y10_k', f: 'x e^(-x)', lo: '0', hi: '1/e' },
  rate: { id: 'y9_rate', t: t9.right, n: (t) => 800 * Math.exp(0.15 * t) },
};
