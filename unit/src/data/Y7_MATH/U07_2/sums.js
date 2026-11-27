// src/data/Y7_MATH/U07_2/sums.js
// The problems of Maths 7.2's Same Denominator and Make Them Match tasks (the
// MakeThemMatch screen, utils/addFractions.js), apart from data.js so tests/add-fractions.test.mjs
// can check every one without loading the lessons' pictures. New numbers: none is on a
// deck, in Workbook 7.2 or in Homework 14.
//
// Trimmed 27 November 2026 (Mr. Bowen: the unit felt long and monotonous; "we don't want
// to do anything that lowers their current xp"): Same Denominator 10 → 6 and Make Them
// Match 12 → 9, the ids of the problems kept unchanged, so a problem a student has done
// still counts. Gone: s3, s5, s7, s9 and m3, m6, m10, each one like the problem beside it.
// Each level now works differently (MakeThemMatch.jsx): level 1 taps the common
// denominator on the number line, level 2 types it, level 3 is the answer alone, worked
// in the book. One problem a level of Make Them Match has a sentence of story (`context`).

const LEVELS_SAME = {
  1: { en: 'Add the tops', fr: 'Additionne les hauts', he: 'מחברים את המונים' },
  2: { en: 'Then the simplest form', fr: 'Puis la forme la plus simple', he: 'ואז מצמצמים' },
  3: { en: 'On your own: more than 1', fr: 'À toi : plus de 1', he: 'לבד: יותר מ-1' },
};
const LEVELS_MATCH = {
  1: { en: 'One fraction changes', fr: 'Une fraction change', he: 'שבר אחד משתנה' },
  2: { en: 'Both fractions change', fr: 'Les deux fractions changent', he: 'שני השברים משתנים' },
  3: { en: 'On your own', fr: 'À toi de jouer', he: 'לבד' },
};

export const SUMS = {
  // Same Denominator (the MakeThemMatch screen, mode 'same'): add, then finish.
  //   1 plain     2/9 + 5/9, 3/7 + 1/7
  //   2 simplify  1/10 + 3/10, 3/8 + 3/8
  //   3 on your own, more than 1   9/10 + 3/10 (mixed, then simplify), 2/5 + 4/5 + 3/5
  same: {
    title: 'Same Denominator', titleFr: 'Même dénominateur', titleHe: 'אותו מכנה',
    mode: 'same',
    levels: LEVELS_SAME,
    items: [
      { id: 's1', level: 1, a: [2, 9], b: [5, 9] },
      { id: 's2', level: 1, a: [3, 7], b: [1, 7] },
      { id: 's4', level: 2, a: [1, 10], b: [3, 10] },
      { id: 's6', level: 2, a: [3, 8], b: [3, 8] },
      { id: 's8', level: 3, a: [9, 10], b: [3, 10] },
      { id: 's10', level: 3, a: [2, 5], b: [4, 5], c: [3, 5] },
    ],
  },

  // Make Them Match (mode 'different'): the common denominator, change, add, finish.
  //   1 one changes (tap it)     1/5 + 7/10, 2/3 + 1/9 (a wall), 1/4 + 5/12 (then simplify)
  //   2 both change (type it)    1/3 + 1/5, 1/6 + 3/8 (24, not 48), 1/6 + 4/9 (cat food)
  //   3 on your own              3/4 + 2/3, 3/4 + 5/12 (mixed and simplify), 5/8 + 5/6 (a jug)
  match: {
    title: 'Make Them Match', titleFr: 'Même taille', titleHe: 'מכנה משותף',
    mode: 'different',
    levels: LEVELS_MATCH,
    items: [
      { id: 'm1', level: 1, a: [1, 5], b: [7, 10] },
      {
        id: 'm2', level: 1, a: [2, 3], b: [1, 9],
        context: 'Mr Bowen paints $\\dfrac{2}{3}$ of a wall before lunch and $\\dfrac{1}{9}$ after lunch.',
        contextFr: 'M. Bowen peint $\\dfrac{2}{3}$ d’un mur avant le déjeuner et $\\dfrac{1}{9}$ après le déjeuner.',
        contextHe: 'מר בואן צובע $\\dfrac{2}{3}$ מקיר לפני הצהריים ו-$\\dfrac{1}{9}$ אחרי הצהריים.',
      },
      { id: 'm4', level: 1, a: [1, 4], b: [5, 12] },
      { id: 'm5', level: 2, a: [1, 3], b: [1, 5] },
      { id: 'm7', level: 2, a: [1, 6], b: [3, 8] },
      {
        id: 'm8', level: 2, a: [1, 6], b: [4, 9],
        context: 'Mr Bowen’s cat eats $\\dfrac{1}{6}$ of a bag of food on Monday and $\\dfrac{4}{9}$ on Tuesday.',
        contextFr: 'Le chat de M. Bowen mange $\\dfrac{1}{6}$ d’un sac de croquettes lundi et $\\dfrac{4}{9}$ mardi.',
        contextHe: 'החתול של מר בואן אוכל $\\dfrac{1}{6}$ משקית אוכל ביום שני ו-$\\dfrac{4}{9}$ ביום שלישי.',
      },
      { id: 'm9', level: 3, a: [3, 4], b: [2, 3] },
      { id: 'm11', level: 3, a: [3, 4], b: [5, 12] },
      {
        id: 'm12', level: 3, a: [5, 8], b: [5, 6],
        context: 'Mr Bowen pours $\\dfrac{5}{8}$ of a litre of juice and $\\dfrac{5}{6}$ of a litre of water into a jug.',
        contextFr: 'M. Bowen verse $\\dfrac{5}{8}$ de litre de jus et $\\dfrac{5}{6}$ de litre d’eau dans une carafe.',
        contextHe: 'מר בואן מוזג $\\dfrac{5}{8}$ ליטר מיץ ו-$\\dfrac{5}{6}$ ליטר מים לתוך קנקן.',
      },
    ],
  },
};
