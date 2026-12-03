// unit/src/data/ADD_MATH/U01/assessment.js
// Additional Maths Unit 1 quiz: ten questions, one sitting, fifteen minutes. Maths lives ONLY
// inside $$…$$ here (the quiz's own rule). Year 12 Maths 1's quiz in English with its two
// Bagrut domain questions replaced (Cambridge IGCSE Additional Maths, 0606):
// 1 log form with a fraction base, 2 an exact value (typed), 3 change of base to 3 s.f.,
// 4 x in the base, 5 one law down to a number (typed), 6 a number into a log, 7 p and q,
// 8 given log_a b (typed), 9 a true law, 10 an equation with two bases.
// Every question is badged: No calculator (Paper 1) except question 3, Calculator (Paper 2).
// Every distractor is a slip. New numbers: none is a lesson question or a task item.
// Multiple-choice key: q1 A, q3 C, q4 B, q6 D, q7 A, q9 C, q10 B.

export const assessment = {
  timeLimit: 900, // 15 minutes
  passages: [],
  questions: [
    {
      id: 'y1_form',
      type: 'mcq',
      calc: false,
      title: '1. Which says the same as $$\\log_{\\frac{1}{2}} 8 = -3$$?',
      options: [
        { val: 'A', text: 'A. $$\\left(\\tfrac{1}{2}\\right)^{-3} = 8$$' },
        { val: 'B', text: 'B. $$(-3)^{\\frac{1}{2}} = 8$$' },
        { val: 'C', text: 'C. $$8^{-3} = \\tfrac{1}{2}$$' },
        { val: 'D', text: 'D. $$\\left(\\tfrac{1}{2}\\right)^{8} = -3$$' },
      ],
      correct: 'A',
      expEn: 'The base is $$\\tfrac{1}{2}$$ and the power is $$-3$$: $$\\left(\\tfrac{1}{2}\\right)^{-3} = 2^3 = 8$$. B uses the power as the base; C swaps the base and the number; D puts the number in the power.',
    },
    {
      id: 'y2_exact',
      type: 'fill_blank',
      calc: false,
      title: '2. Find the exact value. A fraction is fine: type it with /.',
      textParts: ['$$\\log_{16} 8 = $$ ', ''],
      blanks: { 1: { correct: '3/4' } },
      expEn: '$$16 = 2^4$$ and $$8 = 2^3$$, so $$8 = 16^{3/4}$$ and $$\\log_{16} 8 = \\tfrac{3}{4}$$.',
    },
    {
      id: 'y3_base',
      type: 'mcq',
      calc: true,
      title: '3. Find $$\\log_4 30$$, to 3 significant figures.',
      options: [
        { val: 'A', text: 'A. $$0.875$$' },
        { val: 'B', text: 'B. $$0.408$$' },
        { val: 'C', text: 'C. $$2.45$$' },
        { val: 'D', text: 'D. $$7.50$$' },
      ],
      correct: 'C',
      expEn: '$$\\log_4 30 = \\dfrac{\\lg 30}{\\lg 4} = 2.45$$. A is $$\\lg \\tfrac{30}{4}$$; B is upside down, $$\\dfrac{\\lg 4}{\\lg 30}$$; D divides 30 by 4 with no logs.',
    },
    {
      id: 'y4_base',
      type: 'mcq',
      calc: false,
      title: '4. For which $$x$$ does $$\\log_{x - 1}(5 - x)$$ exist?',
      options: [
        { val: 'A', text: 'A. $$1 < x < 5$$' },
        { val: 'B', text: 'B. $$1 < x < 5$$, $$x \\neq 2$$' },
        { val: 'C', text: 'C. $$x < 5$$, $$x \\neq 2$$' },
        { val: 'D', text: 'D. $$x > 1$$' },
      ],
      correct: 'B',
      expEn: 'The base: $$x - 1 > 0$$ and $$x - 1 \\neq 1$$, so $$x > 1$$, $$x \\neq 2$$. Inside: $$5 - x > 0$$, so $$x < 5$$. A lets in a base of 1; C forgets the base must be positive; D forgets the inside.',
    },
    {
      id: 'y5_number',
      type: 'fill_blank',
      calc: false,
      title: '5. Simplify to a number.',
      textParts: ['$$3\\log_2 6 - \\log_2 27 = $$ ', ''],
      blanks: { 1: { correct: '3' } },
      expEn: '$$3\\log_2 6 = \\log_2 216$$. Then $$\\log_2 \\tfrac{216}{27} = \\log_2 8 = 3$$.',
    },
    {
      id: 'y6_one_log',
      type: 'mcq',
      calc: false,
      title: '6. Write $$2 + \\lg 3 - 2\\lg 6$$ as one log.',
      options: [
        { val: 'A', text: 'A. $$\\lg 25$$' },
        { val: 'B', text: 'B. $$\\lg \\tfrac{1}{6}$$' },
        { val: 'C', text: 'C. $$\\lg \\tfrac{1}{12}$$' },
        { val: 'D', text: 'D. $$\\lg \\tfrac{25}{3}$$' },
      ],
      correct: 'D',
      expEn: '$$2 = \\lg 100$$ and $$2\\lg 6 = \\lg 36$$: $$\\lg \\tfrac{100 \\times 3}{36} = \\lg \\tfrac{25}{3}$$. A doubles the 6 instead of squaring it; B writes 2 as $$\\lg 2$$; C leaves the 2 out.',
    },
    {
      id: 'y7_pq',
      type: 'mcq',
      calc: false,
      title: '7. $$\\lg 2 = p$$ and $$\\lg 3 = q$$. What is $$\\lg 0.6$$?',
      options: [
        { val: 'A', text: 'A. $$p + q - 1$$' },
        { val: 'B', text: 'B. $$pq - 1$$' },
        { val: 'C', text: 'C. $$\\dfrac{p + q}{10}$$' },
        { val: 'D', text: 'D. $$p + q + 1$$' },
      ],
      correct: 'A',
      expEn: '$$0.6 = \\tfrac{2 \\times 3}{10}$$, so $$\\lg 0.6 = p + q - \\lg 10 = p + q - 1$$. B multiplies the logs; C divides the log by 10; D adds the $$\\lg 10$$.',
    },
    {
      id: 'y8_given',
      type: 'fill_blank',
      calc: false,
      title: '8. $$\\log_a b = 2$$. Find $$\\log_b a^3$$. Type a fraction with /.',
      textParts: ['$$\\log_b a^3 = $$ ', ''],
      blanks: { 1: { correct: '3/2' } },
      expEn: '$$b = a^2$$, so $$a = b^{1/2}$$ and $$a^3 = b^{3/2}$$: $$\\log_b a^3 = \\tfrac{3}{2}$$.',
    },
    {
      id: 'y9_true',
      type: 'mcq',
      calc: false,
      title: '9. Which is true for every $$x > 0$$?',
      options: [
        { val: 'A', text: 'A. $$\\ln x^3 = (\\ln x)^3$$' },
        { val: 'B', text: 'B. $$\\ln(x + e) = \\ln x + 1$$' },
        { val: 'C', text: 'C. $$\\ln \\dfrac{e^2}{x} = 2 - \\ln x$$' },
        { val: 'D', text: 'D. $$\\dfrac{\\ln x^2}{\\ln x} = \\ln x$$' },
      ],
      correct: 'C',
      expEn: '$$\\ln e^2 - \\ln x = 2 - \\ln x$$. A cubes the log ($$\\ln x^3 = 3\\ln x$$); B adds inside a log; D: $$\\dfrac{2\\ln x}{\\ln x} = 2$$, and only where $$x \\neq 1$$.',
    },
    {
      id: 'y10_two_bases',
      type: 'mcq',
      calc: false,
      title: '10. Solve $$\\log_2 x = 2 + 3\\log_x 2$$.',
      options: [
        { val: 'A', text: 'A. $$x = 3$$ or $$x = -1$$' },
        { val: 'B', text: 'B. $$x = 8$$ or $$x = \\tfrac{1}{2}$$' },
        { val: 'C', text: 'C. $$x = 8$$ only' },
        { val: 'D', text: 'D. $$x = 9$$ or $$x = 1$$' },
      ],
      correct: 'B',
      expEn: 'Let $$y = \\log_2 x$$, so $$\\log_x 2 = \\tfrac{1}{y}$$: $$y^2 - 2y - 3 = 0$$, $$y = 3$$ or $$y = -1$$. Then $$x = 2^3$$ or $$x = 2^{-1}$$. A stops at $$y$$; C throws away $$y = -1$$, but $$2^{-1} = \\tfrac12$$ is fine; D squares instead of raising 2 to the power.',
    },
  ],
};
