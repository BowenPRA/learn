// src/data/Y7_MATH/U07_2/assessment.js
// Ten questions, one sitting, fifteen minutes. Maths lives ONLY inside $$…$$ here (the
// quiz's own rule). 1 the same denominator, 2 the simplest form (typed), 3 a mixed
// number, 4 the LCM, 5 different denominators (typed), 6 one changes then simplify,
// 7 more than 1?, 8 mixed numbers (typed), 9 mixed numbers with a new whole and
// different denominators, 10 "Is he correct?".
// Every distractor is a slip: adding the bottoms, not finished, the product of the
// bottoms, the new whole lost, only the wholes. New numbers: none is in a lesson, a
// task, either deck, Workbook 7.2 or Homework 14. The questions are in English and
// Hebrew (the quiz shows no French question text); every explanation has its French
// and Hebrew twins. The Hebrew keeps its maths, a sign included, inside $$…$$.
// Multiple-choice key: q1 B, q3 B, q4 B, q6 B, q7 B, q9 B, q10 B (the shuffle moves them).

export const assessment = {
  timeLimit: 900, // 15 minutes
  passages: [],
  questions: [
    {
      id: 'a1_same',
      type: 'mcq',
      title: '1. $$\\dfrac{2}{7} + \\dfrac{3}{7} = $$ ?',
      titleHe: '1. $$\\dfrac{2}{7} + \\dfrac{3}{7} = $$ ?',
      options: [
        { val: 'A', text: 'A. $$\\dfrac{5}{14}$$' },
        { val: 'B', text: 'B. $$\\dfrac{5}{7}$$' },
        { val: 'C', text: 'C. $$\\dfrac{6}{7}$$' },
        { val: 'D', text: 'D. $$\\dfrac{5}{49}$$' },
      ],
      correct: 'B',
      expEn: 'The same denominator: add the tops, keep the bottom. 2 sevenths + 3 sevenths = **5 sevenths**. A adds the bottoms too; C multiplies the tops; D multiplies the bottoms.',
      expFr: 'Même dénominateur : additionne les hauts, garde le bas. 2 septièmes + 3 septièmes = **5 septièmes**. A additionne aussi les bas ; C multiplie les hauts ; D multiplie les bas.',
      expHe: 'אותו מכנה: מחברים את המונים, המכנה נשאר. 2 שביעיות + 3 שביעיות = **5 שביעיות**. A מחבר גם את המכנים; C כופל את המונים; D כופל את המכנים.',
    },
    {
      id: 'a2_simplest',
      type: 'fill_blank',
      title: '2. Add $$\\dfrac{3}{10} + \\dfrac{5}{10}$$. Write the answer in its simplest form. Type the top.',
      titleHe: '2. חברו $$\\dfrac{3}{10} + \\dfrac{5}{10}$$. כתבו את התשובה בצורה המצומצמת. כתבו את המונה.',
      textParts: ['$$\\dfrac{3}{10} + \\dfrac{5}{10} = \\dfrac{8}{10} = $$ ', ' fifths'],
      textPartsHe: ['$$\\dfrac{3}{10} + \\dfrac{5}{10} = \\dfrac{8}{10} = $$ ', ' חמישיות'],
      blanks: { 1: { correct: '4' } },
      expEn: '$$\\dfrac{8}{10}$$: 8 and 10 both divide by 2, so $$\\dfrac{8}{10} = \\dfrac{4}{5}$$, four fifths.',
      expFr: '$$\\dfrac{8}{10}$$ : 8 et 10 se divisent par 2, donc $$\\dfrac{8}{10} = \\dfrac{4}{5}$$, quatre cinquièmes.',
      expHe: '$$\\dfrac{8}{10}$$: אפשר לחלק את 8 ואת 10 ב-2, ולכן $$\\dfrac{8}{10} = \\dfrac{4}{5}$$, ארבע חמישיות.',
    },
    {
      id: 'a3_mixed',
      type: 'mcq',
      title: '3. $$\\dfrac{7}{9} + \\dfrac{5}{9}$$ as a mixed number in its simplest form:',
      titleHe: '3. $$\\dfrac{7}{9} + \\dfrac{5}{9}$$ כמספר מעורב בצורה המצומצמת:',
      options: [
        { val: 'A', text: 'A. $$\\dfrac{12}{18}$$' },
        { val: 'B', text: 'B. $$1\\dfrac{1}{3}$$' },
        { val: 'C', text: 'C. $$1\\dfrac{3}{9}$$' },
        { val: 'D', text: 'D. $$\\dfrac{12}{9}$$' },
      ],
      correct: 'B',
      expEn: '$$\\dfrac{7}{9} + \\dfrac{5}{9} = \\dfrac{12}{9} = 1\\dfrac{3}{9} = 1\\dfrac{1}{3}$$ (÷ 3). C and D are the same amount but not finished; A adds the bottoms.',
      expFr: '$$\\dfrac{7}{9} + \\dfrac{5}{9} = \\dfrac{12}{9} = 1\\dfrac{3}{9} = 1\\dfrac{1}{3}$$ (÷ 3). C et D sont la même quantité mais pas terminées ; A additionne les bas.',
      expHe: '$$\\dfrac{7}{9} + \\dfrac{5}{9} = \\dfrac{12}{9} = 1\\dfrac{3}{9} = 1\\dfrac{1}{3}$$ $$(\\div 3)$$. C ו-D הם אותה כמות אבל לא גמורים; A מחבר את המכנים.',
    },
    {
      id: 'a4_lcm',
      type: 'mcq',
      title: '4. What is the lowest common denominator for $$\\dfrac{2}{9} + \\dfrac{1}{6}$$?',
      titleHe: '4. מהו המכנה המשותף הקטן ביותר של $$\\dfrac{2}{9} + \\dfrac{1}{6}$$?',
      options: [
        { val: 'A', text: 'A. $$15$$' },
        { val: 'B', text: 'B. $$18$$' },
        { val: 'C', text: 'C. $$54$$' },
        { val: 'D', text: 'D. $$9$$' },
      ],
      correct: 'B',
      expEn: 'The 9 times table: 9, **18**, 27 … 18 is in the 6 times table too: the LCM. 54 = 9 × 6 works, with bigger numbers. 15 = 9 + 6 is in neither table; 9 is not in the 6 times table.',
      expFr: 'La table de 9 : 9, **18**, 27 … 18 est aussi dans la table de 6 : c’est le PPCM. 54 = 9 × 6 marche, avec de plus grands nombres. 15 = 9 + 6 n’est dans aucune des deux tables ; 9 n’est pas dans la table de 6.',
      expHe: 'לוח הכפל של 9: $$9, 18, 27$$ … 18 נמצא גם בלוח הכפל של 6: זה הכמק"ב. $$54 = 9 \\times 6$$ עובד, עם מספרים גדולים יותר. $$15 = 9 + 6$$ לא נמצא באף לוח; 9 לא נמצא בלוח הכפל של 6.',
    },
    {
      id: 'a5_different',
      type: 'fill_blank',
      title: '5. Add $$\\dfrac{2}{5} + \\dfrac{1}{3}$$. Type the top.',
      titleHe: '5. חברו $$\\dfrac{2}{5} + \\dfrac{1}{3}$$. כתבו את המונה.',
      textParts: ['$$\\dfrac{2}{5} + \\dfrac{1}{3} = $$ ', ' fifteenths'],
      textPartsHe: ['$$\\dfrac{2}{5} + \\dfrac{1}{3} = $$ ', ' חלקי 15'],
      blanks: { 1: { correct: '11' } },
      expEn: 'The LCM of 5 and 3 is 15. $$\\dfrac{2}{5} = \\dfrac{6}{15}$$ (× 3) and $$\\dfrac{1}{3} = \\dfrac{5}{15}$$ (× 5). $$6 + 5 = 11$$: $$\\dfrac{11}{15}$$.',
      expFr: 'Le PPCM de 5 et 3 est 15. $$\\dfrac{2}{5} = \\dfrac{6}{15}$$ (× 3) et $$\\dfrac{1}{3} = \\dfrac{5}{15}$$ (× 5). $$6 + 5 = 11$$ : $$\\dfrac{11}{15}$$.',
      expHe: 'הכמק"ב של 5 ו-3 הוא 15. $$\\dfrac{2}{5} = \\dfrac{6}{15}$$ $$(\\times 3)$$ ו-$$\\dfrac{1}{3} = \\dfrac{5}{15}$$ $$(\\times 5)$$. $$6 + 5 = 11$$: $$\\dfrac{11}{15}$$.',
    },
    {
      id: 'a6_one_changes',
      type: 'mcq',
      title: '6. $$\\dfrac{5}{12} + \\dfrac{1}{3}$$ in its simplest form:',
      titleHe: '6. $$\\dfrac{5}{12} + \\dfrac{1}{3}$$ בצורה המצומצמת:',
      options: [
        { val: 'A', text: 'A. $$\\dfrac{6}{15}$$' },
        { val: 'B', text: 'B. $$\\dfrac{3}{4}$$' },
        { val: 'C', text: 'C. $$\\dfrac{9}{12}$$' },
        { val: 'D', text: 'D. $$\\dfrac{6}{12}$$' },
      ],
      correct: 'B',
      expEn: '12 is in the 3 times table: $$\\dfrac{1}{3} = \\dfrac{4}{12}$$. $$\\dfrac{5}{12} + \\dfrac{4}{12} = \\dfrac{9}{12} = \\dfrac{3}{4}$$ (÷ 3). A adds the tops and the bottoms; C is not finished; D did not change the top.',
      expFr: '12 est dans la table de 3 : $$\\dfrac{1}{3} = \\dfrac{4}{12}$$. $$\\dfrac{5}{12} + \\dfrac{4}{12} = \\dfrac{9}{12} = \\dfrac{3}{4}$$ (÷ 3). A additionne les hauts et les bas ; C n’est pas terminée ; D n’a pas changé le haut.',
      expHe: '12 נמצא בלוח הכפל של 3: $$\\dfrac{1}{3} = \\dfrac{4}{12}$$. $$\\dfrac{5}{12} + \\dfrac{4}{12} = \\dfrac{9}{12} = \\dfrac{3}{4}$$ $$(\\div 3)$$. A מחבר את המונים ואת המכנים; C לא גמור; D לא שינה את המונה.',
    },
    {
      id: 'a7_more_than_one',
      type: 'mcq',
      title: '7. Which sum is more than 1?',
      titleHe: '7. איזה סכום יותר מ-1?',
      options: [
        { val: 'A', text: 'A. $$\\dfrac{3}{7} + \\dfrac{2}{5}$$' },
        { val: 'B', text: 'B. $$\\dfrac{4}{7} + \\dfrac{5}{8}$$' },
        { val: 'C', text: 'C. $$\\dfrac{1}{3} + \\dfrac{2}{5}$$' },
        { val: 'D', text: 'D. $$\\dfrac{4}{9} + \\dfrac{1}{2}$$' },
      ],
      correct: 'B',
      expEn: '$$\\dfrac{4}{7}$$ and $$\\dfrac{5}{8}$$ are both more than a half, so together they are more than 1. In A and C both are less than a half. In D, $$\\dfrac{4}{9}$$ is a little less than a half: $$\\dfrac{17}{18}$$.',
      expFr: '$$\\dfrac{4}{7}$$ et $$\\dfrac{5}{8}$$ font tous les deux plus d’une demie, donc ensemble plus de 1. Dans A et C, les deux font moins d’une demie. Dans D, $$\\dfrac{4}{9}$$ est un peu moins qu’une demie : $$\\dfrac{17}{18}$$.',
      expHe: '$$\\dfrac{4}{7}$$ ו-$$\\dfrac{5}{8}$$ שניהם יותר מחצי, אז יחד הם יותר מ-1. ב-A וב-C שניהם פחות מחצי. ב-D, $$\\dfrac{4}{9}$$ קצת פחות מחצי: $$\\dfrac{17}{18}$$.',
    },
    {
      id: 'a8_add_mixed',
      type: 'fill_blank',
      title: '8. Add $$4\\dfrac{1}{5} + 2\\dfrac{3}{5}$$. Type the two numbers.',
      titleHe: '8. חברו $$4\\dfrac{1}{5} + 2\\dfrac{3}{5}$$. כתבו את שני המספרים.',
      textParts: ['$$4\\dfrac{1}{5} + 2\\dfrac{3}{5} = $$ ', ' wholes and ', ' fifths'],
      textPartsHe: ['$$4\\dfrac{1}{5} + 2\\dfrac{3}{5} = $$ ', ' שלמים ועוד ', ' חמישיות'],
      blanks: { 1: { correct: '6' }, 2: { correct: '4' } },
      expEn: 'Wholes: $$4 + 2 = 6$$. Fractions: $$\\dfrac{1}{5} + \\dfrac{3}{5} = \\dfrac{4}{5}$$. So $$6\\dfrac{4}{5}$$.',
      expFr: 'Les entiers : $$4 + 2 = 6$$. Les fractions : $$\\dfrac{1}{5} + \\dfrac{3}{5} = \\dfrac{4}{5}$$. Donc $$6\\dfrac{4}{5}$$.',
      expHe: 'השלמים: $$4 + 2 = 6$$. השברים: $$\\dfrac{1}{5} + \\dfrac{3}{5} = \\dfrac{4}{5}$$. ולכן $$6\\dfrac{4}{5}$$.',
    },
    {
      id: 'a9_new_whole',
      type: 'mcq',
      title: '9. $$2\\dfrac{5}{6} + 1\\dfrac{1}{3} = $$ ?',
      titleHe: '9. $$2\\dfrac{5}{6} + 1\\dfrac{1}{3} = $$ ?',
      options: [
        { val: 'A', text: 'A. $$3\\dfrac{6}{9}$$' },
        { val: 'B', text: 'B. $$4\\dfrac{1}{6}$$' },
        { val: 'C', text: 'C. $$3\\dfrac{7}{6}$$' },
        { val: 'D', text: 'D. $$3\\dfrac{1}{6}$$' },
      ],
      correct: 'B',
      expEn: '$$2 + 1 = 3$$. $$\\dfrac{1}{3} = \\dfrac{2}{6}$$, and $$\\dfrac{5}{6} + \\dfrac{2}{6} = \\dfrac{7}{6} = 1\\dfrac{1}{6}$$: a new whole. $$3 + 1\\dfrac{1}{6} = 4\\dfrac{1}{6}$$. A adds the bottoms; C is not finished; D loses the new whole.',
      expFr: '$$2 + 1 = 3$$. $$\\dfrac{1}{3} = \\dfrac{2}{6}$$, et $$\\dfrac{5}{6} + \\dfrac{2}{6} = \\dfrac{7}{6} = 1\\dfrac{1}{6}$$ : un nouvel entier. $$3 + 1\\dfrac{1}{6} = 4\\dfrac{1}{6}$$. A additionne les bas ; C n’est pas terminée ; D perd le nouvel entier.',
      expHe: '$$2 + 1 = 3$$. $$\\dfrac{1}{3} = \\dfrac{2}{6}$$, ו-$$\\dfrac{5}{6} + \\dfrac{2}{6} = \\dfrac{7}{6} = 1\\dfrac{1}{6}$$: שלם חדש. $$3 + 1\\dfrac{1}{6} = 4\\dfrac{1}{6}$$. A מחבר את המכנים; C לא גמור; D מאבד את השלם החדש.',
    },
    {
      id: 'a10_correct',
      type: 'mcq',
      title: '10. Mr Bowen says $$1\\dfrac{2}{3} + 1\\dfrac{2}{3} = 2\\dfrac{4}{6}$$. Is he correct?',
      titleHe: '10. מר בואן אומר $$1\\dfrac{2}{3} + 1\\dfrac{2}{3} = 2\\dfrac{4}{6}$$. האם הוא צודק?',
      options: [
        { val: 'A', text: 'A. Yes, because $$1 + 1 = 2$$ and $$2 + 2 = 4$$.', textHe: 'A. כן, כי $$1 + 1 = 2$$ ו-$$2 + 2 = 4$$.' },
        { val: 'B', text: 'B. No, because $$\\dfrac{2}{3} + \\dfrac{2}{3} = 1\\dfrac{1}{3}$$, so it is $$3\\dfrac{1}{3}$$.', textHe: 'B. לא, כי $$\\dfrac{2}{3} + \\dfrac{2}{3} = 1\\dfrac{1}{3}$$, אז זה $$3\\dfrac{1}{3}$$.' },
        { val: 'C', text: 'C. No, because it is $$2\\dfrac{4}{9}$$.', textHe: 'C. לא, כי זה $$2\\dfrac{4}{9}$$.' },
        { val: 'D', text: 'D. No, because it is $$2\\dfrac{2}{3}$$.', textHe: 'D. לא, כי זה $$2\\dfrac{2}{3}$$.' },
      ],
      correct: 'B',
      expEn: 'He added the bottoms. $$\\dfrac{2}{3} + \\dfrac{2}{3} = \\dfrac{4}{3} = 1\\dfrac{1}{3}$$, and $$2 + 1\\dfrac{1}{3} = 3\\dfrac{1}{3}$$. C multiplies the bottoms; D drops a third.',
      expFr: 'Il a additionné les bas. $$\\dfrac{2}{3} + \\dfrac{2}{3} = \\dfrac{4}{3} = 1\\dfrac{1}{3}$$, et $$2 + 1\\dfrac{1}{3} = 3\\dfrac{1}{3}$$. C multiplie les bas ; D perd un tiers.',
      expHe: 'הוא חיבר את המכנים. $$\\dfrac{2}{3} + \\dfrac{2}{3} = \\dfrac{4}{3} = 1\\dfrac{1}{3}$$, ו-$$2 + 1\\dfrac{1}{3} = 3\\dfrac{1}{3}$$. C כופל את המכנים; D מאבד שליש.',
    },
  ],
};
