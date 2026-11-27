// unit/src/data/Y12_MATH/U01/assessment.js
// Ten questions, one sitting, fifteen minutes. Maths lives ONLY inside $$…$$ here (the
// quiz's own rule). 1 log form with a fraction base, 2 an exact value (typed), 3 the domain
// of ln(4 − x²), 4 x in the base, 5 one law down to a number (typed), 6 a number into a log,
// 7 p and q, 8 given log_a b (typed), 9 a true law, 10 the laws change the domain.
// Harder than the Dashboard's AM_5A quiz, for a student who has finished Year 11 of the
// 5-unit Bagrut. Every distractor is a slip: base and power swapped, the inside sign not
// flipped, a base of 1 let in, a number written as a log of itself, the logs multiplied.
// New numbers: none is a lesson question or a task item. English and Hebrew; the Hebrew
// keeps its maths inside $$…$$. Multiple-choice key: q1 A, q3 C, q4 B, q6 D, q7 A, q9 C, q10 B.

export const assessment = {
  timeLimit: 900, // 15 minutes
  passages: [],
  questions: [
    {
      id: 'y1_form',
      type: 'mcq',
      title: '1. Which says the same as $$\\log_{\\frac{1}{2}} 8 = -3$$?',
      titleHe: '1. מה אומר אותו דבר כמו $$\\log_{\\frac{1}{2}} 8 = -3$$?',
      options: [
        { val: 'A', text: 'A. $$\\left(\\tfrac{1}{2}\\right)^{-3} = 8$$' },
        { val: 'B', text: 'B. $$(-3)^{\\frac{1}{2}} = 8$$' },
        { val: 'C', text: 'C. $$8^{-3} = \\tfrac{1}{2}$$' },
        { val: 'D', text: 'D. $$\\left(\\tfrac{1}{2}\\right)^{8} = -3$$' },
      ],
      correct: 'A',
      expEn: 'The base is $$\\tfrac{1}{2}$$ and the power is $$-3$$: $$\\left(\\tfrac{1}{2}\\right)^{-3} = 2^3 = 8$$. B uses the power as the base; C swaps the base and the number; D puts the number in the power.',
      expHe: 'הבסיס הוא $$\\tfrac{1}{2}$$ והחזקה היא $$-3$$: $$\\left(\\tfrac{1}{2}\\right)^{-3} = 2^3 = 8$$. ב-B החזקה הפכה לבסיס; ב-C הבסיס והמספר התחלפו; ב-D המספר נכנס לחזקה.',
    },
    {
      id: 'y2_exact',
      type: 'fill_blank',
      title: '2. Find the exact value. A fraction is fine: type it with /.',
      titleHe: '2. מצאו את הערך המדויק. אפשר שבר: הקלידו אותו עם /.',
      textParts: ['$$\\log_{16} 8 = $$ ', ''],
      blanks: { 1: { correct: '3/4' } },
      expEn: '$$16 = 2^4$$ and $$8 = 2^3$$, so $$8 = 16^{3/4}$$ and $$\\log_{16} 8 = \\tfrac{3}{4}$$.',
      expHe: '$$16 = 2^4$$ ו-$$8 = 2^3$$, ולכן $$8 = 16^{3/4}$$ ו-$$\\log_{16} 8 = \\tfrac{3}{4}$$.',
    },
    {
      id: 'y3_domain',
      type: 'mcq',
      title: '3. What is the domain of $$f(x) = \\ln(4 - x^2)$$?',
      titleHe: '3. מהו תחום ההגדרה של $$f(x) = \\ln(4 - x^2)$$?',
      options: [
        { val: 'A', text: 'A. $$x < 2$$' },
        { val: 'B', text: 'B. $$x < -2$$ or $$x > 2$$', textHe: 'B. $$x < -2$$ או $$x > 2$$' },
        { val: 'C', text: 'C. $$-2 < x < 2$$' },
        { val: 'D', text: 'D. $$-2 \\le x \\le 2$$' },
      ],
      correct: 'C',
      expEn: '$$4 - x^2 > 0$$, so $$x^2 < 4$$: $$-2 < x < 2$$. B is where the inside is negative; D lets in $$\\pm 2$$, where the inside is 0; A forgets $$x = -3$$ makes it negative.',
      expHe: '$$4 - x^2 > 0$$, ולכן $$x^2 < 4$$: $$-2 < x < 2$$. B הוא איפה שהביטוי שלילי; D מכניס את $$\\pm 2$$, שם הביטוי 0; A שוכח ש-$$x = -3$$ נותן ביטוי שלילי.',
    },
    {
      id: 'y4_base',
      type: 'mcq',
      title: '4. For which $$x$$ does $$\\log_{x - 1}(5 - x)$$ exist?',
      titleHe: '4. לאילו ערכי $$x$$ קיים $$\\log_{x - 1}(5 - x)$$?',
      options: [
        { val: 'A', text: 'A. $$1 < x < 5$$' },
        { val: 'B', text: 'B. $$1 < x < 5$$, $$x \\neq 2$$' },
        { val: 'C', text: 'C. $$x < 5$$, $$x \\neq 2$$' },
        { val: 'D', text: 'D. $$x > 1$$' },
      ],
      correct: 'B',
      expEn: 'The base: $$x - 1 > 0$$ and $$x - 1 \\neq 1$$, so $$x > 1$$, $$x \\neq 2$$. Inside: $$5 - x > 0$$, so $$x < 5$$. A lets in a base of 1; C forgets the base must be positive; D forgets the inside.',
      expHe: 'הבסיס: $$x - 1 > 0$$ ו-$$x - 1 \\neq 1$$, ולכן $$x > 1$$, $$x \\neq 2$$. בפנים: $$5 - x > 0$$, ולכן $$x < 5$$. A מכניס בסיס 1; C שוכח שהבסיס חייב להיות חיובי; D שוכח את מה שבפנים.',
    },
    {
      id: 'y5_number',
      type: 'fill_blank',
      title: '5. Simplify to a number.',
      titleHe: '5. פשטו עד מספר.',
      textParts: ['$$3\\log_2 6 - \\log_2 27 = $$ ', ''],
      blanks: { 1: { correct: '3' } },
      expEn: '$$3\\log_2 6 = \\log_2 216$$. Then $$\\log_2 \\tfrac{216}{27} = \\log_2 8 = 3$$.',
      expHe: '$$3\\log_2 6 = \\log_2 216$$. אחר כך $$\\log_2 \\tfrac{216}{27} = \\log_2 8 = 3$$.',
    },
    {
      id: 'y6_one_log',
      type: 'mcq',
      title: '6. Write $$2 + \\lg 3 - 2\\lg 6$$ as one log.',
      titleHe: '6. כתבו את $$2 + \\lg 3 - 2\\lg 6$$ כלוג אחד.',
      options: [
        { val: 'A', text: 'A. $$\\lg 25$$' },
        { val: 'B', text: 'B. $$\\lg \\tfrac{1}{6}$$' },
        { val: 'C', text: 'C. $$\\lg \\tfrac{1}{12}$$' },
        { val: 'D', text: 'D. $$\\lg \\tfrac{25}{3}$$' },
      ],
      correct: 'D',
      expEn: '$$2 = \\lg 100$$ and $$2\\lg 6 = \\lg 36$$: $$\\lg \\tfrac{100 \\times 3}{36} = \\lg \\tfrac{25}{3}$$. A doubles the 6 instead of squaring it; B writes 2 as $$\\lg 2$$; C leaves the 2 out.',
      expHe: '$$2 = \\lg 100$$ ו-$$2\\lg 6 = \\lg 36$$: $$\\lg \\tfrac{100 \\times 3}{36} = \\lg \\tfrac{25}{3}$$. A מכפיל את 6 ב-2 במקום להעלות בריבוע; B כותב את 2 כ-$$\\lg 2$$; C משמיט את ה-2.',
    },
    {
      id: 'y7_pq',
      type: 'mcq',
      title: '7. $$\\lg 2 = p$$ and $$\\lg 3 = q$$. What is $$\\lg 0.6$$?',
      titleHe: '7. $$\\lg 2 = p$$ ו-$$\\lg 3 = q$$. כמה זה $$\\lg 0.6$$?',
      options: [
        { val: 'A', text: 'A. $$p + q - 1$$' },
        { val: 'B', text: 'B. $$pq - 1$$' },
        { val: 'C', text: 'C. $$\\dfrac{p + q}{10}$$' },
        { val: 'D', text: 'D. $$p + q + 1$$' },
      ],
      correct: 'A',
      expEn: '$$0.6 = \\tfrac{2 \\times 3}{10}$$, so $$\\lg 0.6 = p + q - \\lg 10 = p + q - 1$$. B multiplies the logs; C divides the log by 10; D adds the $$\\lg 10$$.',
      expHe: '$$0.6 = \\tfrac{2 \\times 3}{10}$$, ולכן $$\\lg 0.6 = p + q - \\lg 10 = p + q - 1$$. B כופל את הלוגים; C מחלק את הלוג ב-10; D מוסיף את $$\\lg 10$$.',
    },
    {
      id: 'y8_given',
      type: 'fill_blank',
      title: '8. $$\\log_a b = 2$$. Find $$\\log_b a^3$$. Type a fraction with /.',
      titleHe: '8. $$\\log_a b = 2$$. מצאו את $$\\log_b a^3$$. הקלידו שבר עם /.',
      textParts: ['$$\\log_b a^3 = $$ ', ''],
      blanks: { 1: { correct: '3/2' } },
      expEn: '$$b = a^2$$, so $$a = b^{1/2}$$ and $$a^3 = b^{3/2}$$: $$\\log_b a^3 = \\tfrac{3}{2}$$.',
      expHe: '$$b = a^2$$, ולכן $$a = b^{1/2}$$ ו-$$a^3 = b^{3/2}$$: $$\\log_b a^3 = \\tfrac{3}{2}$$.',
    },
    {
      id: 'y9_true',
      type: 'mcq',
      title: '9. Which is true for every $$x > 0$$?',
      titleHe: '9. מה נכון לכל $$x > 0$$?',
      options: [
        { val: 'A', text: 'A. $$\\ln x^3 = (\\ln x)^3$$' },
        { val: 'B', text: 'B. $$\\ln(x + e) = \\ln x + 1$$' },
        { val: 'C', text: 'C. $$\\ln \\dfrac{e^2}{x} = 2 - \\ln x$$' },
        { val: 'D', text: 'D. $$\\dfrac{\\ln x^2}{\\ln x} = \\ln x$$' },
      ],
      correct: 'C',
      expEn: '$$\\ln e^2 - \\ln x = 2 - \\ln x$$. A cubes the log ($$\\ln x^3 = 3\\ln x$$); B adds inside a log; D: $$\\dfrac{2\\ln x}{\\ln x} = 2$$, and only where $$x \\neq 1$$.',
      expHe: '$$\\ln e^2 - \\ln x = 2 - \\ln x$$. A מעלה את הלוג בשלישית ($$\\ln x^3 = 3\\ln x$$); B מחבר בתוך לוג; D: $$\\dfrac{2\\ln x}{\\ln x} = 2$$, ורק כש-$$x \\neq 1$$.',
    },
    {
      id: 'y10_domain_law',
      type: 'mcq',
      title: '10. Mr Bowen says $$\\lg(x - 3) + \\lg(x + 1)$$ and $$\\lg(x^2 - 2x - 3)$$ have the same domain. Is he right?',
      titleHe: '10. מר בואן אומר של-$$\\lg(x - 3) + \\lg(x + 1)$$ ול-$$\\lg(x^2 - 2x - 3)$$ יש אותו תחום הגדרה. האם הוא צודק?',
      options: [
        { val: 'A', text: 'A. Yes: the first law makes them equal.', textHe: 'A. כן: החוק הראשון הופך אותם לשווים.' },
        { val: 'B', text: 'B. No: the first needs $$x > 3$$; the second also allows $$x < -1$$.', textHe: 'B. לא: הראשון צריך $$x > 3$$; השני מרשה גם $$x < -1$$.' },
        { val: 'C', text: 'C. No: the second needs $$x > 3$$ only.', textHe: 'C. לא: השני צריך רק $$x > 3$$.' },
        { val: 'D', text: 'D. Yes: both need $$x > -1$$.', textHe: 'D. כן: שניהם צריכים $$x > -1$$.' },
      ],
      correct: 'B',
      expEn: '$$x^2 - 2x - 3 = (x - 3)(x + 1)$$, positive when $$x < -1$$ or $$x > 3$$. The sum needs each log: $$x > 3$$. Equal only where both exist.',
      expHe: '$$x^2 - 2x - 3 = (x - 3)(x + 1)$$, חיובי כש-$$x < -1$$ או $$x > 3$$. הסכום צריך כל לוג בנפרד: $$x > 3$$. הם שווים רק איפה ששניהם קיימים.',
    },
  ],
};
