// Upper Secondary Maths Unit 2: Formulas (Bowen, 22 November 2026, plan and mock-up
// approved first: "Yes, build Unit 2"). Approved on 21 November as "moving variables
// around and messing with formulas": what a formula is and putting numbers in, changing
// the subject in one and two moves, making y the subject, a letter on the bottom, a
// fraction and a bracket, rearranging first and then using it, and a square root as a
// challenge.
//
// Seven tasks (src/data/units.js), 135 XP on offer, the unit stops at 100:
//   the lesson (notes.js); key words (realWords); Isolate It (`isolate` below, the
//   Dashboard's Acellus Physics task, unit/src/tasks/IsolateIt.jsx); three step sets in
//   unit/content/UPPER_MATH/U02/ (rearrange.js, mistake.js, use.js); the quiz.
// About a quarter of the practice is from Unit 1, and each such item says so.
// English only, like the whole Upper Secondary track (unit/main.jsx). Worked examples use
// Mr Bowen, never a student's name.
import { notes } from './notes.js';
import { assessment } from './assessment.js';

export const U02_DATA = {
  meta: {
    id: 'U02',
    title: 'Formulas',
    desc: 'Put numbers into a formula and change its subject: one move, two moves, a letter on the bottom, a bracket, a square. Then use it.',
    track: 'UPPER_MATH',
    icon: 'Variable',
    vietnamese: false,
    audio: false,
  },

  // The words the lesson and the questions are written in. The Key words task reviews
  // them as cards, then quizzes them; the Arcade asks them too.
  realWords: [
    {
      word: 'Formula',
      def: 'A rule written with letters that links quantities.',
      sent: 'A = lw is the formula for the area of a rectangle.',
      isReal: true,
    },
    {
      word: 'Subject',
      def: 'The letter on its own on one side of a formula.',
      sent: 'In A = lw, the subject is A.',
      isReal: true,
    },
    {
      word: 'Change the subject',
      def: 'Rearrange a formula so that another letter is on its own.',
      sent: 'Change the subject of d = st to t: t = d ÷ s.',
      isReal: true,
    },
    {
      word: 'Rearrange',
      def: 'Move the parts of a formula by doing the same to both sides.',
      sent: 'Rearrange P = 2l + 2w to find l.',
      isReal: true,
    },
    {
      word: 'Substitute',
      def: 'Put a number in place of a letter.',
      sent: 'Substitute l = 8 and w = 5 into P = 2l + 2w.',
      isReal: true,
    },
    {
      word: 'Evaluate',
      def: 'Work out the value.',
      sent: 'Evaluate 2 × 8 + 2 × 5: the answer is 26.',
      isReal: true,
    },
    {
      word: 'Perimeter',
      def: 'The distance all the way round a shape.',
      sent: 'A rectangle 8 cm long and 5 cm wide has a perimeter of 26 cm.',
      isReal: true,
    },
    {
      word: 'Area',
      def: 'The space inside a flat shape.',
      sent: 'A rectangle 8 cm long and 5 cm wide has an area of 40 cm².',
      isReal: true,
    },
    {
      word: 'Square root',
      def: 'The number that, multiplied by itself, gives the number you have.',
      sent: 'The square root of 49 is 7, because 7 × 7 = 49.',
      isReal: true,
    },
    {
      word: 'Inverse operation',
      def: 'The operation that undoes another one.',
      sent: 'A square root is the inverse operation of squaring.',
      isReal: true,
    },
  ],

  notes: notes,
  assessment: assessment,

  // Isolate It (unit/src/tasks/IsolateIt.jsx): make the letter the subject, one move done
  // to both sides at a time, on a beam, with the notebook working underneath. The engine
  // (utils/formula.js) works out the moves, the target and "Show me" from each formula;
  // there is no answer key. `tex` is how a formula is drawn as written.
  // In order of shape, the order the lesson teaches; i1, i5 and i9 are Unit 1 equations.
  isolate: [
    { id: 'i1', formula: '6x + 5 = 41', for: 'x', prompt: 'From Unit 1: two moves. Undo the + 5, then the × 6.' },
    { id: 'i2', formula: 'd = st', for: 't', prompt: 'Distance = speed × time. One move.' },
    { id: 'i3', formula: 's = d/t', for: 'd', tex: 's = \\dfrac{d}{t}', prompt: 'Speed = distance ÷ time. Make d the subject: one move.' },
    { id: 'i4', formula: 'y = x - k', for: 'x', prompt: 'One move. Undo the − k.' },
    { id: 'i5', formula: 'x/3 - 2 = 5', for: 'x', tex: '\\dfrac{x}{3} - 2 = 5', prompt: 'From Unit 1: undo the − 2, then the ÷ 3.' },
    { id: 'i6', formula: 'P = 2l + 2w', for: 'l', prompt: 'Two moves. Undo the + 2w first.' },
    { id: 'i7', formula: 'y = mx + b', for: 'x', prompt: 'Two moves, the same as 6x + 5 = 41.' },
    { id: 'i8', formula: '2x + 3y = 12', for: 'y', prompt: 'Make y the subject. Two moves.' },
    { id: 'i9', formula: '7 - 2x = 1', for: 'x', prompt: 'From Unit 1: the x term is −2x, so the last move is ÷ (−2).' },
    { id: 'i10', formula: 's = d/t', for: 't', tex: 's = \\dfrac{d}{t}', prompt: 't is on the bottom. Multiply it up first.' },
    { id: 'i11', formula: 'C = 5/9(F - 32)', for: 'F', tex: 'C = \\dfrac{5}{9}(F - 32)', prompt: 'Undo what is outside the bracket first: × 9, then ÷ 5.' },
    { id: 'i12', formula: 'A = pi r^2', for: 'r', tex: 'A = \\pi r^2', prompt: 'Challenge: get r² on its own, then square root both sides.' },
  ],
};
