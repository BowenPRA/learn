// unit/src/data/ADD_MATH/U01/data.js
// Additional Maths Unit 1: Logarithms, a tutoring course (Bowen, 3 December 2026: "make the
// changes to fill in the gaps per the previous plan", then "Rework into 3 units"). Year 12
// Maths 1 (unit/src/data/Y12_MATH/U01/) copied in English, without the Bagrut, and reworked
// for Cambridge IGCSE Additional Maths (0606): change of base, log_a b = 1/log_b a, an
// equation with two bases and a quadratic in a log added (0606 6.2); the Domains task and
// the slide on the laws changing the domain left out.
//
// Seven tasks (src/data/units.js), 135 XP on offer, the unit stops at 100:
//   the lesson (notes.js); key words (realWords); the Log Simplifier (`logSimplify`
//   below, unit/src/tasks/LogSimplify.jsx); three step sets in unit/content/ADD_MATH/U01/
//   (base.js, mistake.js, challenge.js); the quiz (assessment.js).
// Every question carries a Calculator / No calculator badge: nearly all are No calculator
// (Paper 1, exact answers); a change of base to 3 significant figures is Calculator.
// English only. Worked examples use Mr Bowen. Every question is new: none is copied from
// the coursebook or a past paper.
import { notes } from './notes.js';
import { assessment } from './assessment.js';

export const U01_DATA = {
  meta: {
    id: 'U01',
    title: 'Logarithms',
    desc: 'What a log is and when it exists, exact values, the three laws of logs, change of base, and equations with logs.',
    track: 'ADD_MATH',
    icon: 'Superscript',
    vietnamese: false,
    hebrew: false,
    audio: false,
  },

  // The words the lesson and the questions are written in. The Key
  // words task reviews them as cards, then quizzes them in English; the Arcade asks them too.
  realWords: [
    {
      word: 'Logarithm',
      def: 'The power a base must be raised to, to give a number.',
      sent: 'The logarithm of 8 to base 2 is 3, because 2 cubed is 8.',
      isReal: true,
    },
    {
      word: 'Base',
      def: 'The number that is raised to a power. In a log it is the small number written low.',
      sent: 'The base of a log must be positive and not 1.',
      isReal: true,
    },
    {
      word: 'Exponential form',
      def: 'A fact written with a power, such as 2 to the power 3 equals 8.',
      sent: 'Write log base 5 of 25 equals 2 in exponential form.',
      isReal: true,
    },
    {
      word: 'Log form',
      def: 'The same fact written with a log, such as log base 2 of 8 equals 3.',
      sent: 'In log form the power stands alone.',
      isReal: true,
    },
    {
      word: 'Common logarithm',
      def: 'A log to base 10, written lg, or often just log.',
      sent: 'The common logarithm of 1000 is 3.',
      isReal: true,
    },
    {
      word: 'Natural logarithm',
      def: 'A log to base e, a number close to 2.718. It is written ln.',
      sent: 'The natural logarithm of e is 1.',
      isReal: true,
    },
    {
      word: 'Domain',
      def: 'Every input a function accepts.',
      sent: 'The domain of ln x is x greater than 0.',
      isReal: true,
    },
    {
      word: 'Range',
      def: 'Every output a function can give.',
      sent: 'The range of a log is all real numbers.',
      isReal: true,
    },
    {
      word: 'Asymptote',
      def: 'A line a curve gets closer and closer to, but never touches.',
      sent: 'The y-axis is an asymptote of the graph of log x.',
      isReal: true,
    },
    {
      word: 'Multiplication law',
      def: 'The log of a product is the sum of the logs.',
      sent: 'By the multiplication law, lg 20 plus lg 5 is lg 100.',
      isReal: true,
    },
    {
      word: 'Division law',
      def: 'The log of a quotient is the difference of the logs.',
      sent: 'Use the division law to write the difference as one log.',
      isReal: true,
    },
    {
      word: 'Power law',
      def: 'The log of a number to a power is the power times the log.',
      sent: 'By the power law, 2 log 3 is log 9.',
      isReal: true,
    },
    {
      word: 'Change of base',
      def: 'Writing a log as one log divided by another, both in a new base.',
      sent: 'By change of base, log base 3 of 20 is lg 20 divided by lg 3.',
      isReal: true,
    },
    {
      word: 'Substitution',
      def: 'Putting one letter in place of an expression, to make the equation simpler.',
      sent: 'Let y equal log base 3 of x: the equation becomes a quadratic in y.',
      isReal: true,
    },
  ],

  // The Log Simplifier (unit/src/tasks/LogSimplify.jsx): the Dashboard's AM_5A ladder of 17
  // items, all fresh numbers, then a seventh level at exam pace. Only the question is
  // written here; every answer comes from utils/logs.js (checkLogItems refuses a bad item).
  logSimplify: {
    title: 'Log Simplifier',
    calc: false, // every answer is exact: the No calculator badge on each question
    intro: 'Every log asks a power question. Simplify one move at a time, then ask: is it an exact number?',
    levels: {
      1: 'What a log asks',
      2: 'One law at a time',
      3: 'Two laws at once',
      4: 'Negatives and fractions',
      5: 'Numbers into logs',
      6: 'Fractional answers',
      7: 'Exam pace',
    },
    items: [
      { id: 'e_2_32', level: 1, kind: 'evaluate', base: 2, arg: 32 },
      { id: 'e_lg_1000', level: 1, kind: 'evaluate', base: 10, arg: 1000, note: 'lg means log base 10.' },
      { id: 'e_7_1', level: 1, kind: 'evaluate', base: 7, arg: 1 },
      { id: 'e_3_ninth', level: 1, kind: 'evaluate', base: 3, arg: '1/9', note: 'A number smaller than 1 needs a negative power.' },
      { id: 'e_4_2', level: 1, kind: 'evaluate', base: 4, arg: 2, note: 'Look at the small rungs on the ladder.' },

      { id: 'c_6_prod', level: 2, kind: 'combine', base: 6, terms: [[1, 3], [1, 5]], note: 'Adding logs multiplies. Then ask: is it an exact number?' },
      { id: 'c_2_quot', level: 2, kind: 'combine', base: 2, terms: [[1, 40], [-1, 5]] },
      { id: 'c_2_pow', level: 2, kind: 'combine', base: 2, terms: [[3, 5]], note: 'The 3 in front becomes a power.' },

      { id: 'c_5_two', level: 3, kind: 'combine', base: 5, terms: [[2, 3], [3, 2]] },
      { id: 'c_lg_three', level: 3, kind: 'combine', base: 10, terms: [[1, 50], [1, 4], [-1, 2]] },
      { id: 'c_3_powdiv', level: 3, kind: 'combine', base: 3, terms: [[2, 6], [-1, 4]] },

      { id: 'c_2_neg', level: 4, kind: 'combine', base: 2, terms: [[1, 3], [-1, 24]], note: 'The fraction is less than 1, so what sign is its log?' },
      { id: 'c_2_half', level: 4, kind: 'combine', base: 2, terms: [['1/2', 36], [-1, 3]], note: 'A power of one half is a square root.' },

      { id: 'n_3_two', level: 5, kind: 'combine', base: 3, number: 2, terms: [[1, 5]], note: 'Logs only combine with logs, so the 2 must become one.' },
      { id: 'n_lg_one', level: 5, kind: 'combine', base: 10, number: 1, terms: [[1, 3], [-1, 2]] },

      { id: 'x_4_frac', level: 6, kind: 'combine', base: 4, terms: [[1, 2], [1, 16]] },
      { id: 'x_8_cube', level: 6, kind: 'combine', base: 8, terms: [['2/3', 27], [-1, 18]], note: 'A power of two thirds: cube root first, then square.' },

      { id: 'b_3_zero', level: 7, kind: 'combine', base: 3, terms: [['1/2', 81], [-2, 6], [1, 4]] },
      { id: 'b_16_frac', level: 7, kind: 'combine', base: 16, terms: [[2, 6], [-1, 9], [-1, 32]] },
      { id: 'b_5_one', level: 7, kind: 'combine', base: 5, number: 1, terms: [[2, 10], [-3, 2], ['-1/2', 4]] },
    ],
  },

  notes: notes,
  assessment: assessment,
};
