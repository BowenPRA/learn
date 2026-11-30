// src/data/Y7_MATH/U07_3/assessment.js
// Ten questions, one sitting, fifteen minutes. Maths lives ONLY inside $$…$$ here (the
// quiz's own rule). 1 of means ×, 2 multiply (typed), 3 multiply then cancel, 4 a number
// ÷ itself is 1, 5 cross-cancel with common factors (typed), 6 which numbers cancel,
// 7 × a proper fraction makes it smaller, 8 area (typed), 9 "the rest", 10 "Is he
// correct?" (cross-cancelling is allowed).
// Every distractor is a slip: adding, not finished, a crossed-out number as 0, two tops,
// cancelling the wrong rest. New numbers: none is in the lesson, a task, the deck or
// Workbook 7.3. The questions are in English (the quiz shows no French question text);
// every explanation has its French twin.
// Multiple-choice key: q1 B, q3 B, q4 B, q6 A, q7 B, q9 B, q10 B (the shuffle moves them).

export const assessment = {
  timeLimit: 900, // 15 minutes
  passages: [],
  questions: [
    {
      id: 'a1_of',
      type: 'mcq',
      title: '1. $$\\dfrac{1}{4}$$ of $$\\dfrac{1}{7}$$ = ?',
      options: [
        { val: 'A', text: 'A. $$\\dfrac{1}{11}$$' },
        { val: 'B', text: 'B. $$\\dfrac{1}{28}$$' },
        { val: 'C', text: 'C. $$\\dfrac{4}{7}$$' },
        { val: 'D', text: 'D. $$\\dfrac{2}{11}$$' },
      ],
      correct: 'B',
      expEn: 'Of means ×: $$\\dfrac{1}{4} \\times \\dfrac{1}{7} = \\dfrac{1}{28}$$. A quarter of a seventh is a tiny piece: 28 of them make one whole. A and D add.',
      expFr: 'De (of) veut dire × : $$\\dfrac{1}{4} \\times \\dfrac{1}{7} = \\dfrac{1}{28}$$. Un quart d’un septième, c’est un tout petit morceau : il en faut 28 pour un entier. A et D additionnent.',
    },
    {
      id: 'a2_multiply',
      type: 'fill_blank',
      title: '2. Multiply $$\\dfrac{4}{9} \\times \\dfrac{2}{5}$$. Type the top and the bottom.',
      textParts: ['$$\\dfrac{4}{9} \\times \\dfrac{2}{5} = $$ ', ' over ', ''],
      blanks: { 1: { correct: '8' }, 2: { correct: '45' } },
      expEn: 'Tops: $$4 \\times 2 = 8$$. Bottoms: $$9 \\times 5 = 45$$. $$\\dfrac{8}{45}$$: nothing cancels.',
      expFr: 'Les hauts : $$4 \\times 2 = 8$$. Les bas : $$9 \\times 5 = 45$$. $$\\dfrac{8}{45}$$ : rien ne se simplifie.',
    },
    {
      id: 'a3_cancel',
      type: 'mcq',
      title: '3. $$\\dfrac{7}{10} \\times \\dfrac{2}{3}$$ in its simplest form:',
      options: [
        { val: 'A', text: 'A. $$\\dfrac{14}{30}$$' },
        { val: 'B', text: 'B. $$\\dfrac{7}{15}$$' },
        { val: 'C', text: 'C. $$\\dfrac{9}{13}$$' },
        { val: 'D', text: 'D. $$\\dfrac{7}{30}$$' },
      ],
      correct: 'B',
      expEn: '$$\\dfrac{7}{10} \\times \\dfrac{2}{3} = \\dfrac{14}{30} = \\dfrac{7}{15}$$ (÷ 2). Or cross-cancel the 2 and the 10 first: $$\\dfrac{7}{5} \\times \\dfrac{1}{3} = \\dfrac{7}{15}$$. A is not finished; C adds.',
      expFr: '$$\\dfrac{7}{10} \\times \\dfrac{2}{3} = \\dfrac{14}{30} = \\dfrac{7}{15}$$ (÷ 2). Ou simplifie en croix le 2 et le 10 d’abord : $$\\dfrac{7}{5} \\times \\dfrac{1}{3} = \\dfrac{7}{15}$$. A n’est pas terminée ; C additionne.',
    },
    {
      id: 'a4_itself',
      type: 'mcq',
      title: '4. You cross-cancel the two 8s in $$\\dfrac{3}{8} \\times \\dfrac{8}{11}$$. What does each 8 become?',
      options: [
        { val: 'A', text: 'A. 0' },
        { val: 'B', text: 'B. 1' },
        { val: 'C', text: 'C. 4' },
        { val: 'D', text: 'D. 8' },
      ],
      correct: 'B',
      expEn: 'A number ÷ itself is 1, not 0: $$8 \\div 8 = 1$$. So $$\\dfrac{3}{1} \\times \\dfrac{1}{11} = \\dfrac{3}{11}$$.',
      expFr: 'Un nombre ÷ lui-même = 1, pas 0 : $$8 \\div 8 = 1$$. Donc $$\\dfrac{3}{1} \\times \\dfrac{1}{11} = \\dfrac{3}{11}$$.',
    },
    {
      id: 'a5_cross_factor',
      type: 'fill_blank',
      title: '5. Work out $$\\dfrac{9}{10} \\times \\dfrac{5}{12}$$ in its simplest form. Type the top and the bottom.',
      textParts: ['$$\\dfrac{9}{10} \\times \\dfrac{5}{12} = $$ ', ' over ', ''],
      blanks: { 1: { correct: '3' }, 2: { correct: '8' } },
      expEn: 'Cross-cancel: 9 and 12 ÷ 3 give 3 and 4; 5 and 10 ÷ 5 give 1 and 2. $$\\dfrac{3}{2} \\times \\dfrac{1}{4} = \\dfrac{3}{8}$$. The long way: $$\\dfrac{45}{120} = \\dfrac{3}{8}$$ (÷ 15).',
      expFr: 'Simplifie en croix : 9 et 12 ÷ 3 donnent 3 et 4 ; 5 et 10 ÷ 5 donnent 1 et 2. $$\\dfrac{3}{2} \\times \\dfrac{1}{4} = \\dfrac{3}{8}$$. La méthode longue : $$\\dfrac{45}{120} = \\dfrac{3}{8}$$ (÷ 15).',
    },
    {
      id: 'a6_which_pair',
      type: 'mcq',
      title: '6. In $$\\dfrac{4}{21} \\times \\dfrac{7}{10}$$, which numbers can you cancel before you multiply?',
      options: [
        { val: 'A', text: 'A. 4 and 10, and 7 and 21' },
        { val: 'B', text: 'B. 4 and 7' },
        { val: 'C', text: 'C. 21 and 10' },
        { val: 'D', text: 'D. Nothing cancels' },
      ],
      correct: 'A',
      expEn: 'A top cancels with the bottom of the other fraction. 4 and 10 ÷ 2; 7 and 21 ÷ 7. $$\\dfrac{2}{3} \\times \\dfrac{1}{5} = \\dfrac{2}{15}$$. B is two tops; C is two bottoms.',
      expFr: 'Un haut se simplifie avec le bas de l’autre fraction. 4 et 10 ÷ 2 ; 7 et 21 ÷ 7. $$\\dfrac{2}{3} \\times \\dfrac{1}{5} = \\dfrac{2}{15}$$. B, ce sont deux hauts ; C, deux bas.',
    },
    {
      id: 'a7_smaller',
      type: 'mcq',
      title: '7. Without working it out: $$\\dfrac{7}{8} \\times \\dfrac{2}{3}$$ is…',
      options: [
        { val: 'A', text: 'A. bigger than $$\\dfrac{7}{8}$$' },
        { val: 'B', text: 'B. smaller than $$\\dfrac{7}{8}$$' },
        { val: 'C', text: 'C. equal to $$\\dfrac{7}{8}$$' },
        { val: 'D', text: 'D. bigger than 1' },
      ],
      correct: 'B',
      expEn: '$$\\dfrac{2}{3}$$ is a proper fraction: $$\\dfrac{2}{3}$$ of something is less than all of it. (It is $$\\dfrac{7}{12}$$.)',
      expFr: '$$\\dfrac{2}{3}$$ est une fraction propre : $$\\dfrac{2}{3}$$ de quelque chose, c’est moins que le tout. (C’est $$\\dfrac{7}{12}$$.)',
    },
    {
      id: 'a8_area',
      type: 'fill_blank',
      title: '8. A poster is $$\\dfrac{5}{8}$$ m wide and $$\\dfrac{4}{7}$$ m tall. What is its area, in its simplest form? Type the top and the bottom.',
      textParts: ['Area $$=$$ ', ' over ', ' m²'],
      blanks: { 1: { correct: '5' }, 2: { correct: '14' } },
      expEn: 'Area = width × height: $$\\dfrac{5}{8} \\times \\dfrac{4}{7}$$. 4 goes into 8: $$\\dfrac{5}{2} \\times \\dfrac{1}{7} = \\dfrac{5}{14}$$ m². The long way: $$\\dfrac{20}{56} = \\dfrac{5}{14}$$.',
      expFr: 'Aire = largeur × hauteur : $$\\dfrac{5}{8} \\times \\dfrac{4}{7}$$. 4 va dans 8 : $$\\dfrac{5}{2} \\times \\dfrac{1}{7} = \\dfrac{5}{14}$$ m². La méthode longue : $$\\dfrac{20}{56} = \\dfrac{5}{14}$$.',
    },
    {
      id: 'a9_rest',
      type: 'mcq',
      title: '9. Mr Bowen sleeps for $$\\dfrac{1}{3}$$ of a day. He spends $$\\dfrac{3}{8}$$ of the rest marking homework. What fraction of the whole day is the marking?',
      options: [
        { val: 'A', text: 'A. $$\\dfrac{1}{8}$$' },
        { val: 'B', text: 'B. $$\\dfrac{1}{4}$$' },
        { val: 'C', text: 'C. $$\\dfrac{3}{8}$$' },
        { val: 'D', text: 'D. $$\\dfrac{4}{11}$$' },
      ],
      correct: 'B',
      expEn: 'The rest is $$1 - \\dfrac{1}{3} = \\dfrac{2}{3}$$. $$\\dfrac{3}{8} \\times \\dfrac{2}{3} = \\dfrac{6}{24} = \\dfrac{1}{4}$$ (or cancel the 3s and 2 into 8 first). A uses the sleep, not the rest; C forgets "of the rest"; D adds.',
      expFr: 'Le reste, c’est $$1 - \\dfrac{1}{3} = \\dfrac{2}{3}$$. $$\\dfrac{3}{8} \\times \\dfrac{2}{3} = \\dfrac{6}{24} = \\dfrac{1}{4}$$ (ou simplifie les 3, et 2 dans 8, d’abord). A prend le sommeil, pas le reste ; C oublie « du reste » ; D additionne.',
    },
    {
      id: 'a10_correct',
      type: 'mcq',
      title: '10. Mr Bowen works out $$\\dfrac{3}{4} \\times \\dfrac{8}{9}$$. He cancels 3 and 9 to 1 and 3, and 4 and 8 to 1 and 2. He writes $$\\dfrac{1 \\times 2}{1 \\times 3} = \\dfrac{2}{3}$$. Is he correct?',
      options: [
        { val: 'A', text: 'A. No: you must multiply before you cancel' },
        { val: 'B', text: 'B. Yes' },
        { val: 'C', text: 'C. No: the 3 should become 0' },
        { val: 'D', text: 'D. No: the answer is $$\\dfrac{24}{36}$$' },
      ],
      correct: 'B',
      expEn: 'Each pair is a top and the other fraction’s bottom, and each is divided by the same number. The long way gives the same: $$\\dfrac{24}{36} = \\dfrac{2}{3}$$, so D is the same amount, not finished. A number ÷ itself is 1, never 0.',
      expFr: 'Chaque paire est un haut et le bas de l’autre fraction, et chacune est divisée par le même nombre. La méthode longue donne la même chose : $$\\dfrac{24}{36} = \\dfrac{2}{3}$$, donc D est la même quantité, pas terminée. Un nombre ÷ lui-même = 1, jamais 0.',
    },
  ],
};
