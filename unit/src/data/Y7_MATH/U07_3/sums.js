// unit/src/data/Y7_MATH/U07_3/sums.js
// The problems for Cross-cancel and Multiply (src/tasks/CrossCancel.jsx; the arithmetic is
// src/utils/multiplyFractions.js). Every one is new: none is on the 7.3 deck, in Workbook
// Exercise 7.3 or in the lesson notes. Both fractions are proper and in their simplest form.
//
// Cross-cancel (Mr Bowen, 30 November 2026: "start with, again, perfectly cutting out whole
// either numerators or denominators, and then it'll go into factors"): the stages every
// time — tap a top and the other fraction's bottom, divide both, again until nothing
// cancels, multiply.
//   level 1  the same number on a top and a bottom: both become 1
//   level 2  one goes into the other (2 into 8): the smaller becomes 1
//   level 3  a common factor (4 and 6 ÷ 2), then two pairs
//
// Multiply ("a general kind of multiplication task where they can cross-cancel or they
// don't have to, but they get it right as long as they get the question right"): the
// answer alone, worked in the book. Any fraction of the right amount is right and pays in
// full; the screen then shows it cancelled ("still show the canceling, but give them
// points"). A wrong answer opens the stages at its slip.

export const CANCEL = {
  title: 'Cross-cancel',
  titleFr: 'Simplifier en croix',
  titleHe: 'צמצום בהצלבה',
  mode: 'cross',
  levels: [
    { level: 1, name: 'The same number', nameFr: 'Le même nombre', nameHe: 'אותו מספר' },
    { level: 2, name: 'One goes into the other', nameFr: 'L’un va dans l’autre', nameHe: 'מספר אחד נכנס בשני' },
    { level: 3, name: 'A common factor', nameFr: 'Un facteur commun', nameHe: 'מחלק משותף' },
  ],
  items: [
    { id: 'c1', level: 1, a: [3, 5], b: [1, 3] },
    { id: 'c2', level: 1, a: [2, 7], b: [7, 9] },
    { id: 'c3', level: 1, a: [4, 11], b: [11, 13] },
    { id: 'c4', level: 2, a: [2, 5], b: [3, 8] },
    { id: 'c5', level: 2, a: [3, 7], b: [2, 9] },
    { id: 'c6', level: 2, a: [5, 6], b: [7, 10] },
    { id: 'c7', level: 3, a: [4, 9], b: [5, 6] },
    { id: 'c8', level: 3, a: [6, 11], b: [5, 8] },
    { id: 'c9', level: 3, a: [10, 21], b: [14, 15] },
  ],
};

export const MULTIPLY = {
  title: 'Multiply',
  titleFr: 'Multiplier',
  titleHe: 'כפל שברים',
  mode: 'any',
  levels: [
    { level: 1, name: 'Multiply', nameFr: 'Multiplier', nameHe: 'כפל' },
    { level: 2, name: 'Of, and area', nameFr: 'De (of), et l’aire', nameHe: 'של, ושטח' },
    { level: 3, name: 'Bigger numbers', nameFr: 'De plus grands nombres', nameHe: 'מספרים גדולים יותר' },
  ],
  items: [
    { id: 'm1', level: 1, a: [3, 5], b: [2, 11] },
    { id: 'm2', level: 1, a: [7, 8], b: [4, 7] },
    { id: 'm3', level: 1, a: [4, 7], b: [3, 8] },
    { id: 'm4', level: 2, a: [1, 4], b: [8, 9], of: true },
    { id: 'm5', level: 2, a: [1, 3], b: [6, 11], of: true },
    {
      id: 'm6', level: 2, a: [2, 3], b: [9, 10], unit: 'm²',
      context: 'Mr Bowen’s cat has a new rug. It is $\\dfrac{2}{3}$ m long and $\\dfrac{9}{10}$ m wide. What is its area?',
      contextFr: 'Le chat de M. Bowen a un nouveau tapis. Il mesure $\\dfrac{2}{3}$ m de long et $\\dfrac{9}{10}$ m de large. Quelle est son aire ?',
      contextHe: 'לחתול של מר בואן יש שטיח חדש. האורך שלו $\\dfrac{2}{3}$ מטר והרוחב $\\dfrac{9}{10}$ מטר. מה השטח שלו?',
    },
    { id: 'm7', level: 3, a: [5, 6], b: [9, 10] },
    {
      id: 'm8', level: 3, a: [2, 9], b: [3, 4], of: true,
      context: 'Mr Bowen has $\\dfrac{3}{4}$ of a bag of rice. His cat eats $\\dfrac{2}{9}$ of it. What fraction of the whole bag does the cat eat?',
      contextFr: 'M. Bowen a $\\dfrac{3}{4}$ d’un sac de riz. Son chat en mange $\\dfrac{2}{9}$. Quelle fraction du sac entier le chat mange-t-il ?',
      contextHe: 'למר בואן יש $\\dfrac{3}{4}$ של שק אורז. החתול שלו אוכל $\\dfrac{2}{9}$ ממנו. איזה חלק מכל השק החתול אוכל?',
    },
    { id: 'm9', level: 3, a: [8, 15], b: [5, 12] },
    { id: 'm10', level: 3, a: [9, 14], b: [7, 12] },
  ],
};
