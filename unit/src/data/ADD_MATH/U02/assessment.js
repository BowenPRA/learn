// unit/src/data/ADD_MATH/U02/assessment.js
// Additional Maths Unit 2 quiz: ten questions, one sitting, fifteen minutes. Maths lives ONLY
// inside $$…$$ here (the quiz's own rule). Year 12 Maths 2's quiz in English, with the
// inequality and the "for which k" question replaced by straight-line form and a graph
// (Cambridge IGCSE Additional Maths, 0606). Five want a calculator (`calc: true`, Paper 2, an
// answer to 3 significant figures) and five do not (`calc: false`, Paper 1, exact):
//   1 the whole power comes down (C)    6 undo a log (C)
//   2 ln of powers of e, typed (N)      7 split the shifted powers, typed (N)
//   3 a hidden quadratic, reject (N)    8 decay from one fact (C)
//   4 straight-line form: find A (C)    9 the asymptote and y-intercept of keⁿˣ + a (N)
//   5 e and a quadratic, exact (N)      10 e to the minus x (C)
// Every distractor is a slip: the bracket left off, the logs divided inside, a negative y
// kept, the values of y given as x, lg for ln, 10 for e, the intercept for the asymptote.
// Every 3 s.f. number is worked out below (`sf`), never typed. New numbers: none is a lesson
// question or a task item. English only.
// Multiple-choice key: q1 B, q3 C, q4 D, q5 A, q6 C, q8 B, q9 D, q10 A.
import { sfString } from '../../../utils/expEquations.js';

const sf = (v) => sfString(v);
const lg = Math.log10;
const ln = Math.log;

// 1: 7^(2x − 1) = 30
const L1 = lg(30) / lg(7);
const q1 = { right: (L1 + 1) / 2, noBracket: (lg(30) + lg(7)) / 2, order: L1 / 2 + 1, inside: (lg(30 / 7) + 1) / 2 };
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
      options: [
        { val: 'A', text: `A. $$x = ${sf(q1.noBracket)}$$` },
        { val: 'B', text: `B. $$x = ${sf(q1.right)}$$` },
        { val: 'C', text: `C. $$x = ${sf(q1.order)}$$` },
        { val: 'D', text: `D. $$x = ${sf(q1.inside)}$$` },
      ],
      correct: 'B',
      expEn: `$$(2x - 1)\\lg 7 = \\lg 30$$, so $$2x - 1 = ${L1.toPrecision(5)}$$ and $$x = ${sf(q1.right)}$$. A leaves the bracket off; C divides by 2 before adding 1; D takes $$\\lg \\tfrac{30}{7}$$.`,
    },
    {
      id: 'z2_ln_e',
      type: 'fill_blank',
      calc: false,
      title: '2. Find the exact value. A fraction is fine: type it with /.',
      textParts: ['$$\\ln \\dfrac{\\sqrt{e}}{e^3} = $$ ', ''],
      blanks: { 1: { correct: '-5/2' } },
      expEn: '$$\\dfrac{\\sqrt{e}}{e^3} = e^{\\frac12 - 3} = e^{-5/2}$$, so its ln is $$-\\tfrac{5}{2}$$.',
    },
    {
      id: 'z3_hidden',
      type: 'mcq',
      calc: false,
      title: '3. Solve $$9^x - 2 \\cdot 3^{x + 1} - 27 = 0$$.',
      options: [
        { val: 'A', text: 'A. $$x = 2$$ or $$x = -1$$' },
        { val: 'B', text: 'B. $$x = 9$$' },
        { val: 'C', text: 'C. $$x = 2$$' },
        { val: 'D', text: 'D. No solutions' },
      ],
      correct: 'C',
      expEn: 'With $$y = 3^x$$: $$y^2 - 6y - 27 = (y - 9)(y + 3) = 0$$. $$3^x = -3$$ is rejected, so $$x = 2$$. A reads $$3^x = -3$$ as $$x = -1$$; B stops at $$y$$; D rejects both.',
    },
    {
      id: 'z4_line',
      type: 'mcq',
      calc: true,
      title: '4. $$y = Ax^n$$. The line of $$\\lg y$$ against $$\\lg x$$ has gradient $$2.5$$ and meets the $$\\lg y$$ axis at $$0.9$$. Find $$A$$.',
      options: [
        { val: 'A', text: `A. $$${sf(Math.exp(0.9))}$$` },
        { val: 'B', text: 'B. $$0.900$$' },
        { val: 'C', text: `C. $$${sf(10 ** 2.5)}$$` },
        { val: 'D', text: `D. $$${sf(10 ** 0.9)}$$` },
      ],
      correct: 'D',
      expEn: `$$\\lg y = n\\lg x + \\lg A$$: the intercept is $$\\lg A = 0.9$$, so $$A = 10^{0.9} = ${sf(10 ** 0.9)}$$. A uses $$e^{0.9}$$, but lg is base 10; B stops at $$\\lg A$$; C uses the gradient, which is $$n$$.`,
    },
    {
      id: 'z5_e_quadratic',
      type: 'mcq',
      calc: false,
      title: '5. Solve $$e^{2x} - 7e^x + 10 = 0$$. Give exact answers.',
      options: [
        { val: 'A', text: 'A. $$x = \\ln 2$$ or $$x = \\ln 5$$' },
        { val: 'B', text: 'B. $$x = 2$$ or $$x = 5$$' },
        { val: 'C', text: 'C. $$x = e^2$$ or $$x = e^5$$' },
        { val: 'D', text: 'D. $$x = \\ln 10$$' },
      ],
      correct: 'A',
      expEn: '$$(y - 2)(y - 5) = 0$$ with $$y = e^x$$, and both are positive. B gives the values of $$e^x$$; C raises $$e$$ instead of taking ln; D multiplies the two values.',
    },
    {
      id: 'z6_undo_ln',
      type: 'mcq',
      calc: true,
      title: '6. Solve $$\\ln(4x - 1) = 1.2$$, giving $$x$$ to 3 significant figures.',
      options: [
        { val: 'A', text: `A. $$x = ${sf(q6.sign)}$$` },
        { val: 'B', text: `B. $$x = ${sf(q6.lnAgain)}$$` },
        { val: 'C', text: `C. $$x = ${sf(q6.right)}$$` },
        { val: 'D', text: `D. $$x = ${sf(q6.ten)}$$` },
      ],
      correct: 'C',
      expEn: `$$4x - 1 = e^{1.2}$$, so $$x = \\dfrac{e^{1.2} + 1}{4} = ${sf(q6.right)}$$. A subtracts the 1; B takes ln again; D uses $$10^{1.2}$$.`,
    },
    {
      id: 'z7_split',
      type: 'fill_blank',
      calc: false,
      title: '7. Solve for $$x$$.',
      textParts: ['$$3^{x + 2} + 3^{x + 1} = 108$$, so $$x = $$ ', ''],
      blanks: { 1: { correct: '2' } },
      expEn: '$$9 \\cdot 3^x + 3 \\cdot 3^x = 12 \\cdot 3^x = 108$$, so $$3^x = 9$$ and $$x = 2$$.',
    },
    {
      id: 'z8_decay',
      type: 'mcq',
      calc: true,
      title: '8. $$N = 200e^{-kt}$$ grams after $$t$$ years, and $$N = 150$$ after 3 years. When is $$N = 50$$?',
      options: [
        { val: 'A', text: 'A. $$t = 9$$ years' },
        { val: 'B', text: `B. $$t = ${sf(t8)}$$ years` },
        { val: 'C', text: 'C. $$t = 12$$ years' },
        { val: 'D', text: `D. $$t = ${sf(k8)}$$ years` },
      ],
      correct: 'B',
      expEn: `$$e^{-3k} = 0.75$$, so $$k = \\dfrac{\\ln \\frac{4}{3}}{3}$$. Then $$e^{-kt} = \\tfrac14$$: $$t = \\dfrac{\\ln 4}{k} = ${sf(t8)}$$. A is a straight line (50 lost every 3 years); C multiplies 3 by 4; D is $$k$$, not $$t$$.`,
    },
    {
      id: 'z9_graph',
      type: 'mcq',
      calc: false,
      title: '9. For $$y = 2e^{3x} - 5$$, what are the asymptote and the point where the graph meets the $$y$$-axis?',
      options: [
        { val: 'A', text: 'A. $$y = 2$$ and $$(0, -3)$$' },
        { val: 'B', text: 'B. $$y = -5$$ and $$(0, -5)$$' },
        { val: 'C', text: 'C. $$x = -5$$ and $$(0, -3)$$' },
        { val: 'D', text: 'D. $$y = -5$$ and $$(0, -3)$$' },
      ],
      correct: 'D',
      expEn: 'As $$x$$ gets very negative, $$2e^{3x}$$ gets close to 0: the asymptote is $$y = -5$$. At $$x = 0$$, $$y = 2e^0 - 5 = -3$$. A takes the number in front; B forgets $$e^0 = 1$$; C makes the asymptote a vertical line.',
    },
    {
      id: 'z10_e_minus_x',
      type: 'mcq',
      calc: true,
      title: '10. Solve $$e^x - 6e^{-x} = 5$$, giving $$x$$ to 3 significant figures.',
      options: [
        { val: 'A', text: `A. $$x = ${sf(x10)}$$` },
        { val: 'B', text: `B. $$x = ${sf(lg(6))}$$` },
        { val: 'C', text: 'C. $$x = 6$$' },
        { val: 'D', text: `D. $$x = ${sf(ln(5))}$$` },
      ],
      correct: 'A',
      expEn: `Multiply by $$y = e^x$$: $$y^2 - 5y - 6 = (y - 6)(y + 1) = 0$$. $$e^x = -1$$ is rejected: $$x = \\ln 6 = ${sf(x10)}$$. B uses lg; C stops at $$e^x$$; D drops the $$e^{-x}$$ term.`,
    },
  ],
};
