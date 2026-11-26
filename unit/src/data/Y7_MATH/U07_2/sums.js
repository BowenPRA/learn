// src/data/Y7_MATH/U07_2/sums.js
// The problems of Maths 7.2's Same Denominator and Make Them Match tasks (the
// MakeThemMatch screen, utils/addFractions.js), apart from data.js so tests/add-fractions.test.mjs
// can check every one without loading the lessons' pictures. New numbers: none is on a
// deck, in Workbook 7.2 or in Homework 14.

const LEVELS_SAME = {
  1: { en: 'Add the tops', fr: 'Additionne les hauts', he: 'מחברים את המונים' },
  2: { en: 'Then the simplest form', fr: 'Puis la forme la plus simple', he: 'ואז מצמצמים' },
  3: { en: 'More than 1', fr: 'Plus de 1', he: 'יותר מ-1' },
};
const LEVELS_MATCH = {
  1: { en: 'One fraction changes', fr: 'Une fraction change', he: 'שבר אחד משתנה' },
  2: { en: 'Both fractions change', fr: 'Les deux fractions changent', he: 'שני השברים משתנים' },
  3: { en: 'Change, add, then finish', fr: 'Transforme, additionne, puis termine', he: 'מרחיבים, מחברים ומסיימים' },
};

export const SUMS = {
  // Same Denominator (the MakeThemMatch screen, mode 'same'): add, then finish.
  //   1 plain     2/9 + 5/9, 3/7 + 1/7, 1/11 + 6/11
  //   2 simplify  1/10 + 3/10, 1/9 + 5/9, 3/8 + 3/8
  //   3 more than 1   4/7 + 6/7, 9/10 + 3/10, 5/8 + 7/8 (simplify or mixed first), 2/5 + 4/5 + 3/5
  same: {
    title: 'Same Denominator', titleFr: 'Même dénominateur', titleHe: 'אותו מכנה',
    mode: 'same',
    levels: LEVELS_SAME,
    items: [
      { id: 's1', level: 1, a: [2, 9], b: [5, 9] },
      { id: 's2', level: 1, a: [3, 7], b: [1, 7] },
      { id: 's3', level: 1, a: [1, 11], b: [6, 11] },
      { id: 's4', level: 2, a: [1, 10], b: [3, 10] },
      { id: 's5', level: 2, a: [1, 9], b: [5, 9] },
      { id: 's6', level: 2, a: [3, 8], b: [3, 8] },
      { id: 's7', level: 3, a: [4, 7], b: [6, 7] },
      { id: 's8', level: 3, a: [9, 10], b: [3, 10] },
      { id: 's9', level: 3, a: [5, 8], b: [7, 8] },
      { id: 's10', level: 3, a: [2, 5], b: [4, 5], c: [3, 5] },
    ],
  },

  // Make Them Match (mode 'different'): the common denominator, change, add, finish.
  //   1 one changes    1/5 + 7/10, 2/3 + 1/9, 1/2 + 1/8, 1/4 + 5/12 (then simplify)
  //   2 both change    1/3 + 1/5, 1/4 + 2/5, 1/6 + 3/8 (24, not 48), 1/6 + 4/9
  //   3 and finish     3/4 + 2/3, 1/2 + 4/5, 3/4 + 5/12 (mixed and simplify), 5/8 + 5/6
  match: {
    title: 'Make Them Match', titleFr: 'Même taille', titleHe: 'מכנה משותף',
    mode: 'different',
    levels: LEVELS_MATCH,
    items: [
      { id: 'm1', level: 1, a: [1, 5], b: [7, 10] },
      { id: 'm2', level: 1, a: [2, 3], b: [1, 9] },
      { id: 'm3', level: 1, a: [1, 2], b: [1, 8] },
      { id: 'm4', level: 1, a: [1, 4], b: [5, 12] },
      { id: 'm5', level: 2, a: [1, 3], b: [1, 5] },
      { id: 'm6', level: 2, a: [1, 4], b: [2, 5] },
      { id: 'm7', level: 2, a: [1, 6], b: [3, 8] },
      { id: 'm8', level: 2, a: [1, 6], b: [4, 9] },
      { id: 'm9', level: 3, a: [3, 4], b: [2, 3] },
      { id: 'm10', level: 3, a: [1, 2], b: [4, 5] },
      { id: 'm11', level: 3, a: [3, 4], b: [5, 12] },
      { id: 'm12', level: 3, a: [5, 8], b: [5, 6] },
    ],
  },
};
