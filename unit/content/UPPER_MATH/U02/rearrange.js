// Upper Secondary Maths · Unit 2 · Rearrange on paper, played by the step engine
// (unit/src/stepPractice). Ten formulas made the subject of a letter one written line
// at a time, the way the lesson writes them: the wanted letter's side on the left, the
// other side typed. Any form with the same value is right ("(P - 2w)/2" or "P/2 - w";
// p for P), through the step engine's `formula` input.
//
// Every line, answer and slip is worked out from the formula by
// unit/src/utils/formulaSteps.js (utils/formula.js): adding instead of taking away,
// dividing only the first term, a fraction upside down, multiplying instead of
// dividing, a forgotten square root. A slip on an earlier line, carried to the answer,
// opens that line. Levels (the step engine's): focus f1–f4 (every line), practice
// p1–p4 (the answer; a wrong one opens the line it came from), challenge c1–c2 (the
// answer only).
// f4 and p3 are from Unit 1. English only.
// Check: checkStepPractice(set) from unit/src/stepPractice/check.js.
import { rearrangeSteps, checkWith, texOf, movesOf } from '../../../src/utils/formulaSteps.js';

/** One formula: make `target` the subject; `check` gives numbers for the check line. */
function item({ id, level, formula, target, tex, check, note }) {
  // A practice item asks its first line when it has three or more, then the answer.
  const { moves } = movesOf(formula, target);
  const keys = level === 'practice' && moves.length > 2 ? [0] : [];
  const { steps } = rearrangeSteps(formula, target, { keys, why: check ? checkWith(formula, target, check) : undefined });
  return {
    id, level,
    prompt: `Make $${target}$ the subject of $${texOf(formula, tex)}$.${note ? ` ${note}` : ''} Write every line.`,
    steps,
  };
}

// A slip's key is reported to the teacher ("s2.wrong-way"); keys must differ inside an
// item, so each is prefixed with its step's number.
const keyed = (it) => ({
  ...it,
  steps: it.steps.map((s, i) => ({ ...s, slips: (s.slips || []).map((sl) => ({ ...sl, key: `s${i + 1}.${sl.key}` })) })),
});

const items = [
  item({ id: 'f1', level: 'focus', formula: 'P = 2l + 2w', target: 'w', check: { P: 30, l: 9 } }),
  item({ id: 'f2', level: 'focus', formula: 'y = mx + c', target: 'x', check: { y: 17, m: 3, c: 2 } }),
  item({ id: 'f3', level: 'focus', formula: 'v = u + at', target: 't', check: { v: 25, u: 5, a: 4 } }),
  // From Unit 1: the same moves with numbers.
  item({ id: 'f4', level: 'focus', formula: '7x - 4 = 31', target: 'x', check: {}, note: 'From Unit 1.' }),
  item({ id: 'p1', level: 'practice', formula: 'A = 1/2 bh', target: 'b', tex: 'A = \\dfrac{1}{2}bh', check: { A: 24, h: 6 } }),
  item({ id: 'p2', level: 'practice', formula: '3x + 2y = 18', target: 'y', check: { x: 4 } }),
  // From Unit 1
  item({ id: 'p3', level: 'practice', formula: 'x/4 + 3 = 8', target: 'x', tex: '\\dfrac{x}{4} + 3 = 8', check: {}, note: 'From Unit 1.' }),
  item({ id: 'p4', level: 'practice', formula: 's = d/t', target: 't', tex: 's = \\dfrac{d}{t}', check: { s: 15, d: 45 } }),
  item({ id: 'c1', level: 'challenge', formula: 'F = 9/5 C + 32', target: 'C', tex: 'F = \\dfrac{9}{5}C + 32', check: { F: 59 } }),
  item({ id: 'c2', level: 'challenge', formula: 'E = mc^2', target: 'c', check: { E: 50, m: 2 }, note: 'Type a square root as sqrt( ).' }),
].map(keyed);

export default {
  title: 'Rearrange on paper',
  items,
};
