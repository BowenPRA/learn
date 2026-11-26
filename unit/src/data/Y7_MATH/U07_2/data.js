// src/data/Y7_MATH/U07_2/data.js
// Maths 7.2 Adding Fractions (Bowen, 26 November 2026: "create a full unit 7.2 based off
// my decks for 7.2 and based off the workbook pages and the homework … 2 lessons and
// then create some tasks based on adding fractions"; task list and XP approved first,
// 135 on offer, the unit stops at 100). Six tasks (src/data/units.js):
//   Lesson 1 Adding Fractions        notes.js, from the U07_2a deck, streamlined
//   Lesson 2 Adding Mixed Numbers    notes2.js, from the U07_2 deck, streamlined
//   Same Denominator                 `same`, on the MakeThemMatch screen without its
//                                    first two stages
//   Make Them Match                  `match`, different denominators: find the common
//                                    denominator, change both, add, finish
//   Mixed Numbers                    a step set in the Workbook 7.2 / HW 14 question
//                                    types (unit/content/Y7_MATH/U07_2/mixed.js)
//   Quiz                             assessment.js
// Every number in the tasks is new: none is on either deck, in Workbook 7.2 or in
// Homework 14 (due 30 November). The lessons use the decks' own numbers.
//
// English, French and Hebrew (meta.vietnamese: false, meta.hebrew: true), as the 7.2
// decks are: every string has a …Fr and a …He twin. Module properties written in full.
import { notes } from './notes.js';
import { notes2 } from './notes2.js';
import { assessment } from './assessment.js';
import { SUMS } from './sums.js';

export const U07_2_DATA = {
  meta: {
    id: 'U07_2',
    title: 'Adding Fractions',
    desc: 'Adding fractions with the same denominator; the simplest form and mixed numbers; a common denominator (the LCM) for different denominators; adding mixed numbers: wholes, fractions, a new whole.',
    track: 'Y7_MATH',
    icon: 'Plus',
    vietnamese: false,
    hebrew: true,
    audio: false,
    classroom: [
      { course: 'y7-math', slug: 'U07_2a', title: 'Maths 7.2 Part 1 · Adding Fractions' },
      { course: 'y7-math', slug: 'U07_2', title: 'Maths 7.2 Part 2 · Adding Mixed Numbers' },
    ],
  },

  // The decks' key words, for the Arcade. Not a task in this unit.
  realWords: [
    {
      word: 'Denominator', fr: 'Dénominateur', he: 'מכנה',
      def: 'The bottom number of a fraction: how many equal pieces make one whole.',
      frDef: 'Le nombre du bas d’une fraction : combien de parts égales font un entier.',
      heDef: 'המספר התחתון בשבר: כמה חלקים שווים יוצרים שלם אחד.',
      sent: 'In 3/8 the denominator is 8.', frSent: 'Dans 3/8, le dénominateur est 8.', heSent: 'ב-3/8 המכנה הוא 8.',
      isReal: true,
    },
    {
      word: 'Simplest form', fr: 'Forme la plus simple', he: 'הצורה המצומצמת',
      def: 'The same fraction with the smallest numbers: divide the top and the bottom by their HCF.',
      frDef: 'La même fraction avec les plus petits nombres : divise le haut et le bas par leur PGCD.',
      heDef: 'אותו שבר עם המספרים הקטנים ביותר: מחלקים את המונה ואת המכנה בממג"ב שלהם.',
      sent: '8/12 in its simplest form is 2/3.', frSent: '8/12 sous sa forme la plus simple, c’est 2/3.', heSent: '8/12 בצורה המצומצמת הוא 2/3.',
      isReal: true,
    },
    {
      word: 'Common denominator', fr: 'Dénominateur commun', he: 'מכנה משותף',
      def: 'The same bottom number for two fractions, found in both times tables.',
      frDef: 'Le même nombre en bas pour deux fractions, trouvé dans les deux tables.',
      heDef: 'אותו מכנה לשני שברים, שנמצא בשני לוחות הכפל.',
      sent: '12 is a common denominator for 1/3 and 1/4.', frSent: '12 est un dénominateur commun pour 1/3 et 1/4.', heSent: '12 הוא מכנה משותף ל-1/3 ול-1/4.',
      isReal: true,
    },
    {
      word: 'Lowest common multiple', fr: 'Plus petit commun multiple', he: 'כפולה משותפת קטנה ביותר',
      def: 'The smallest number in both times tables (LCM).',
      frDef: 'Le plus petit nombre qui est dans les deux tables (PPCM).',
      heDef: 'המספר הקטן ביותר שנמצא בשני לוחות הכפל (כמק"ב).',
      sent: 'The LCM of 4 and 6 is 12, not 24.', frSent: 'Le PPCM de 4 et 6 est 12, pas 24.', heSent: 'הכמק"ב של 4 ו-6 הוא 12, לא 24.',
      isReal: true,
    },
    {
      word: 'Mixed number', fr: 'Nombre mixte', he: 'מספר מעורב',
      def: 'A whole number and a fraction together, like 3 1/2.',
      frDef: 'Un nombre entier et une fraction ensemble, comme 3 1/2.',
      heDef: 'מספר שלם ושבר יחד, כמו 3 1/2.',
      sent: '7/2 as a mixed number is 3 1/2.', frSent: '7/2 en nombre mixte, c’est 3 1/2.', heSent: '7/2 כמספר מעורב הוא 3 1/2.',
      isReal: true,
    },
    {
      word: 'Estimate', fr: 'Estimer', he: 'אומדן',
      def: 'A quick answer, found first: add the whole numbers.',
      frDef: 'Une réponse rapide, trouvée d’abord : additionne les nombres entiers.',
      heDef: 'תשובה מהירה, שמוצאים קודם: מחברים את המספרים השלמים.',
      sent: 'Estimate first: 2 1/5 + 3 2/5 is between 5 and 6.', frSent: 'Estime d’abord : 2 1/5 + 3 2/5 est entre 5 et 6.', heSent: 'קודם אומדן: 2 1/5 + 3 2/5 הוא בין 5 ל-6.',
      isReal: true,
    },
  ],

  notes: notes,
  notes2: notes2,
  assessment: assessment,

  // Same Denominator and Make Them Match (sums.js).
  same: SUMS.same,
  match: SUMS.match,
};
