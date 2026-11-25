// unit/src/data/UPPER_MATH/U02/assessment.js
// Ten questions, one sitting, fifteen minutes. Maths lives ONLY inside $$…$$ here (the
// quiz's own rule). 1 the subject, 2 substitute (typed), 3 one move, 4 two moves,
// 5 from Unit 1 (two steps), 6 make y the subject, 7 rearrange then use (typed),
// 8 a bracket, then use (typed), 9 a square root, 10 from Unit 1 (x on both sides).
// Every wrong choice is a real slip: the wrong inverse, dividing one term, a fraction
// upside down, a forgotten root. New numbers: none is a lesson check or a task problem.
// Multiple-choice key: q1 A, q3 C, q4 A, q5 A, q6 A, q9 A, q10 D.

export const assessment = {
  timeLimit: 900, // 15 minutes
  passages: [],
  questions: [
    {
      id: 'q1_subject',
      type: 'mcq',
      title: '1. In $$v = u + at$$, which letter is the subject?',
      options: [
        { val: 'A', text: 'A. $$v$$' },
        { val: 'B', text: 'B. $$u$$' },
        { val: 'C', text: 'C. $$a$$' },
        { val: 'D', text: 'D. $$t$$' },
      ],
      correct: 'A',
      expEn: 'The **subject** is the letter on its own on one side: $$v$$. The others are all on the right side.',
    },
    {
      id: 'q2_substitute',
      type: 'fill_blank',
      title: '2. $$A = lw$$. Find $$A$$ when $$l = 12$$ and $$w = 5$$.',
      textParts: ['$$A$$ = ', ''],
      blanks: { 1: { correct: '60' } },
      expEn: 'Put the numbers in place of the letters: $$A = 12 \\times 5 = 60$$.',
    },
    {
      id: 'q3_one_move',
      type: 'mcq',
      title: '3. Make $$t$$ the subject of $$d = st$$.',
      options: [
        { val: 'A', text: 'A. $$t = d - s$$' },
        { val: 'B', text: 'B. $$t = ds$$' },
        { val: 'C', text: 'C. $$t = \\dfrac{d}{s}$$' },
        { val: 'D', text: 'D. $$t = \\dfrac{s}{d}$$' },
      ],
      correct: 'C',
      expEn: '$$st$$ means $$s \\times t$$, so **divide** both sides by $$s$$: $$t = \\dfrac{d}{s}$$. A takes $$s$$ away, B multiplies, and D is upside down. Check: $$s = 4$$, $$t = 3$$ make $$d = 12$$, and $$12 \\div 4 = 3$$.',
    },
    {
      id: 'q4_two_moves',
      type: 'mcq',
      title: '4. Make $$l$$ the subject of $$P = 2l + 2w$$.',
      options: [
        { val: 'A', text: 'A. $$l = \\dfrac{P - 2w}{2}$$' },
        { val: 'B', text: 'B. $$l = \\dfrac{P}{2} - 2w$$' },
        { val: 'C', text: 'C. $$l = \\dfrac{P + 2w}{2}$$' },
        { val: 'D', text: 'D. $$l = P - 2w - 2$$' },
      ],
      correct: 'A',
      expEn: 'Undo the $$+ 2w$$ first: $$2l = P - 2w$$. Then divide the **whole** side by 2. B divides only the $$P$$. C adds $$2w$$ instead of taking it away. D takes 2 away instead of dividing.',
    },
    {
      // From Unit 1
      id: 'q5_unit1_two_step',
      type: 'mcq',
      title: '5. Solve $$5x - 3 = 27$$.',
      options: [
        { val: 'A', text: 'A. $$x = 6$$' },
        { val: 'B', text: 'B. $$x = 4.8$$' },
        { val: 'C', text: 'C. $$x = 25$$' },
        { val: 'D', text: 'D. $$x = 30$$' },
      ],
      correct: 'A',
      expEn: 'Undo the $$- 3$$ first: add 3, so $$5x = 30$$. Then divide by 5: $$x = 6$$. B subtracts 3 instead of adding it. C takes 5 away instead of dividing. D stops before dividing.',
    },
    {
      id: 'q6_solve_y',
      type: 'mcq',
      title: '6. Make $$y$$ the subject of $$4x + 2y = 14$$.',
      options: [
        { val: 'A', text: 'A. $$y = 7 - 2x$$' },
        { val: 'B', text: 'B. $$y = 14 - 4x$$' },
        { val: 'C', text: 'C. $$y = 7 - 4x$$' },
        { val: 'D', text: 'D. $$y = 2x - 7$$' },
      ],
      correct: 'A',
      expEn: 'Take $$4x$$ from both sides: $$2y = 14 - 4x$$. Divide **both** terms by 2: $$y = 7 - 2x$$. B forgets to divide. C divides only the 14. D has the signs the wrong way round.',
    },
    {
      id: 'q7_use_speed',
      type: 'fill_blank',
      title: '7. Mr Bowen drives 240 km at 60 km per hour. Use $$d = st$$ to find the time $$t$$, in hours.',
      textParts: ['$$t$$ = ', ' hours'],
      blanks: { 1: { correct: '4' } },
      expEn: 'Make $$t$$ the subject: $$t = \\dfrac{d}{s}$$. Then put the numbers in: $$t = \\dfrac{240}{60} = 4$$ hours.',
    },
    {
      id: 'q8_use_temperature',
      type: 'fill_blank',
      title: '8. $$C = \\dfrac{5}{9}(F - 32)$$. It is 20 °C. Find the temperature $$F$$ in °F.',
      textParts: ['$$F$$ = ', ''],
      blanks: { 1: { correct: '68' } },
      expEn: 'Make $$F$$ the subject: × 9, ÷ 5, then + 32, so $$F = \\dfrac{9C}{5} + 32$$. Then $$F = \\dfrac{9 \\times 20}{5} + 32 = 36 + 32 = 68$$.',
    },
    {
      id: 'q9_square_root',
      type: 'mcq',
      title: '9. Make $$r$$ the subject of $$A = \\pi r^2$$.',
      options: [
        { val: 'A', text: 'A. $$r = \\sqrt{\\dfrac{A}{\\pi}}$$' },
        { val: 'B', text: 'B. $$r = \\dfrac{A}{\\pi}$$' },
        { val: 'C', text: 'C. $$r = \\sqrt{A} - \\pi$$' },
        { val: 'D', text: 'D. $$r = \\dfrac{A}{2\\pi}$$' },
      ],
      correct: 'A',
      expEn: 'Divide both sides by $$\\pi$$: $$r^2 = \\dfrac{A}{\\pi}$$. Then square root both sides. B forgets the root. C takes $$\\pi$$ away, but $$\\pi$$ multiplies. D halves instead of taking the root.',
    },
    {
      // From Unit 1
      id: 'q10_unit1_both_sides',
      type: 'mcq',
      title: '10. Solve $$7x + 2 = 3x + 22$$.',
      options: [
        { val: 'A', text: 'A. $$x = 2$$' },
        { val: 'B', text: 'B. $$x = 6$$' },
        { val: 'C', text: 'C. $$x = 20$$' },
        { val: 'D', text: 'D. $$x = 5$$' },
      ],
      correct: 'D',
      expEn: 'Take $$3x$$ from both sides: $$4x + 2 = 22$$. Take 2: $$4x = 20$$. Divide by 4: $$x = 5$$. A adds $$3x$$ to the left: $$10x + 2 = 22$$. B adds the 2 instead of taking it away. C stops before dividing.',
    },
  ],
};
