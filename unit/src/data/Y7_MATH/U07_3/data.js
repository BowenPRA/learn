// src/data/Y7_MATH/U07_3/data.js
// Maths 7.3 Multiplying Fractions (Bowen, 30 November 2026: "create the full learn unit
// where there's a notes activity, but it's not based off my full classroom slides … a task
// on cross-canceling … And then … a general kind of like multiplication task"; task list,
// XP and a mock-up of the Cross-cancel screen approved first; 105 on offer, the unit stops
// at 100). Four tasks (src/data/units.js):
//   Lesson         notes.js, from the U07_3 deck, cut down, its questions as problems
//   Cross-cancel   `cancel` (sums.js), on src/tasks/CrossCancel.jsx: the stages every time
//   Multiply       `multiply` (sums.js), the same screen: the answer alone, any right
//                  amount counts, the cancelling shown after
//   Quiz           assessment.js
// Every number in the tasks and the quiz is new: none is on the deck, in Workbook 7.3 or in
// the lesson. The lesson uses the deck's own numbers.
//
// English and French (meta.vietnamese: false), as the 7.3 deck is, and Hebrew (meta.hebrew,
// 1 December 2026, as 7.1 and 7.2): every string has a …Fr and a …He twin.
import { notes } from './notes.js';
import { assessment } from './assessment.js';
import { CANCEL, MULTIPLY } from './sums.js';

export const U07_3_DATA = {
  meta: {
    id: 'U07_3',
    title: 'Multiplying Fractions',
    desc: 'Of means ×; multiply the tops and the bottoms; cancel the answer, or cross-cancel before multiplying; × a proper fraction makes it smaller; area and word problems.',
    track: 'Y7_MATH',
    icon: 'X',
    vietnamese: false,
    hebrew: true,
    audio: false,
    classroom: { course: 'y7-math', slug: 'U07_3', title: 'Maths 7.3 · Multiplying Fractions' },
  },

  // The deck's key words, for the Arcade. Not a task in this unit.
  realWords: [
    {
      word: 'Of', fr: 'De (of)', he: 'של',
      def: 'Between two fractions, "of" means ×.',
      frDef: 'Entre deux fractions, « of » veut dire ×.',
      heDef: 'בין שני שברים, "של" פירושו כפל.',
      sent: '1/2 of 1/8 = 1/2 × 1/8 = 1/16.', frSent: '1/2 de 1/8 = 1/2 × 1/8 = 1/16.', heSent: '\u20661/2\u2069 של \u20661/8 = 1/2 × 1/8 = 1/16\u2069.',
      isReal: true,
    },
    {
      word: 'Product', fr: 'Produit', he: 'מכפלה',
      def: 'The answer to a multiplication.',
      frDef: 'La réponse d’une multiplication.',
      heDef: 'התשובה של תרגיל כפל.',
      sent: 'The product of 2/3 and 4/5 is 8/15.', frSent: 'Le produit de 2/3 et 4/5 est 8/15.', heSent: 'המכפלה של 2/3 ו-4/5 היא 8/15.',
      isReal: true,
    },
    {
      word: 'Cancel', fr: 'Simplifier', he: 'לצמצם',
      def: 'Divide the top and the bottom by the same number, until you cannot.',
      frDef: 'Diviser le haut et le bas par le même nombre, jusqu’à ce que ce soit impossible.',
      heDef: 'לחלק את המונה ואת המכנה באותו מספר, עד שאי אפשר יותר.',
      sent: '3/24 cancels to 1/8.', frSent: '3/24 se simplifie en 1/8.', heSent: '3/24 מצטמצם ל-1/8.',
      isReal: true,
    },
    {
      word: 'Cross-cancel', fr: 'Simplifier en croix', he: 'צמצום בהצלבה',
      def: 'Before you multiply, divide a top and the other fraction’s bottom by the same number.',
      frDef: 'Avant de multiplier, diviser un haut et le bas de l’autre fraction par le même nombre.',
      heDef: 'לפני שכופלים, מחלקים מונה ואת המכנה של השבר השני באותו מספר.',
      sent: 'In 2/3 × 1/2 the two 2s cross-cancel: each becomes 1.', frSent: 'Dans 2/3 × 1/2, les deux 2 se simplifient en croix : chacun devient 1.', heSent: 'ב-\u20662/3 × 1/2\u2069 שני ה-2 מצטמצמים בהצלבה: כל אחד הופך ל-1.',
      isReal: true,
    },
    {
      word: 'Proper fraction', fr: 'Fraction propre', he: 'שבר אמיתי',
      def: 'A fraction with the top smaller than the bottom. × a proper fraction makes a number smaller.',
      frDef: 'Une fraction dont le haut est plus petit que le bas. × une fraction propre rend un nombre plus petit.',
      heDef: 'שבר שהמונה שלו קטן מהמכנה. כפל בשבר אמיתי מקטין מספר.',
      sent: '3/4 is a proper fraction.', frSent: '3/4 est une fraction propre.', heSent: '3/4 הוא שבר אמיתי.',
      isReal: true,
    },
    {
      word: 'Area', fr: 'Aire', he: 'שטח',
      def: 'Length × width, in square units such as m².',
      frDef: 'Longueur × largeur, en unités carrées comme le m².',
      heDef: 'אורך כפול רוחב, ביחידות ריבועיות כמו מ"ר.',
      sent: 'A table 4/5 m by 2/3 m has an area of 8/15 m².', frSent: 'Une table de 4/5 m sur 2/3 m a une aire de 8/15 m².', heSent: 'לשולחן של 4/5 מטר על 2/3 מטר יש שטח של 8/15 מ"ר.',
      isReal: true,
    },
  ],

  notes: notes,
  assessment: assessment,

  // Cross-cancel and Multiply (sums.js).
  cancel: CANCEL,
  multiply: MULTIPLY,
};
