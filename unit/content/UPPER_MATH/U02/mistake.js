// Upper Secondary Maths · Unit 2 · Find the mistake, played by the step engine
// (unit/src/stepPractice). Six of Mr Bowen's rearrangements, each with one wrong line:
// the student finds the line, writes it correctly, then finishes. The mistakes are the
// ones the lesson's Watch Out slide names: dividing one term, the wrong way, a fraction
// upside down, multiplying instead of dividing, adding what is inside a bracket first.
//
// His lines are worked out, not typed: the right lines up to the mistake, the mistake
// (a slip from unit/src/utils/formulaSteps.js), then his next lines carried on from it
// with the right moves, so each later line follows from the wrong one. m5 is from
// Unit 1. Levels: focus for four (every step), practice for m2 and m5 (the line and the
// answer). English only. Check: checkStepPractice(set) from unit/src/stepPractice/check.js.
import { movesOf, slipsOf, texOf } from '../../../src/utils/formulaSteps.js';
import { applyMove, contains, sideLatex, sidePlain, moveWords } from '../../../src/utils/formula.js';

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * One of his solutions. `wrong` is the line (1 = first) where he slips, `slip` the
 * slip's key on that line's move ('wrong-way', 'one-term', 'upside-down', …).
 */
function mistake({ id, level, formula, target, tex, wrong, slip }) {
  const { w, moves, letters } = movesOf(formula, target);
  const at = wrong - 1;
  const prevO = at === 0 ? (w.steps[0].move.kind === 'swap' ? w.start.left : w.start.right) : moves[at - 1].oSide;
  const sl = slipsOf(moves[at].move, prevO).find((x) => x.key === slip);
  if (!sl) throw new Error(`${id}: no "${slip}" slip on line ${wrong}`);
  // His lines: right ones, the slip, then the right moves carried on from it.
  const his = moves.map((m) => ({ t: m.tSide, o: m.oSide }));
  his[at] = { t: moves[at].tSide, o: sl.side };
  let eq = { left: moves[at].tSide, right: sl.side };
  for (let k = at + 1; k < moves.length; k++) {
    eq = applyMove(eq, moves[k].move);
    his[k] = contains(eq.left, target) ? { t: eq.left, o: eq.right } : { t: eq.right, o: eq.left };
  }
  const lines = his.map((l) => `${sideLatex(l.t)} = ${sideLatex(l.o)}`);
  const n = lines.length;
  const right = {};
  for (let k = 1; k <= n; k++) {
    if (k === wrong) continue;
    right[k] = k < wrong
      ? `Line ${k} is right: ${moveWords(moves[k - 1].move)}.`
      : `Line ${k} follows from line ${k - 1}: ${moveWords(moves[k - 1].move)}. The mistake comes before it.`;
  }
  const input = (m, answer) => ({ type: 'formula', before: `$${sideLatex(m.tSide)} =$`, answer, show: answer, target, letters });
  const choose = {
    key: true,
    title: 'Find the wrong line',
    sub: 'Do each move yourself on the line before.',
    input: { type: 'choice', options: lines.map((l, i) => ({ id: `l${i + 1}`, text: `Line ${i + 1}:  $${l}$` })), answer: `l${wrong}` },
    line: `Line ${wrong} is wrong.`,
    hint: 'Do the move yourself on the line before. Does your line match his?',
    why: sl.msg,
    slips: lines.map((_, i) => i + 1).filter((k) => k !== wrong).map((k) => ({ value: `l${k}`, key: `line${k}`, msg: right[k] })),
  };
  const fixM = moves[at];
  const fix = {
    title: `Write line ${wrong} correctly`,
    sub: `${cap(moveWords(fixM.move))}.`,
    input: input(fixM, sidePlain(fixM.oSide)),
    line: `$${sideLatex(fixM.tSide)} = ${sideLatex(fixM.oSide)}$`,
    hint: 'Do the move to the whole of the other side.',
    slips: [{ value: sidePlain(sl.side), key: 'same-slip', msg: `That is his line. ${sl.msg}` }],
  };
  const steps = [choose, fix];
  if (wrong < n) {
    const last = moves[n - 1];
    steps.push({
      title: 'Finish it correctly',
      sub: 'Carry on from your line.',
      input: input(last, sidePlain(last.oSide)),
      line: `$${sideLatex(last.tSide)} = ${sideLatex(last.oSide)}$`,
      hint: `Next: ${moveWords(moves[at + 1].move)}.`,
      slips: [{ value: sidePlain(his[n - 1].o), key: 'his-answer', step: 2, msg: 'That is his answer. Start from the corrected line.' }],
    });
  }
  return {
    id, level,
    prompt: `Mr Bowen made $${target}$ the subject of $${texOf(formula, tex)}$. One line is wrong.`,
    table: { head: ['', 'His working'], rows: lines.map((l, i) => [`Line ${i + 1}`, `$${l}$`]) },
    steps,
  };
}

// Keys must differ inside an item: each is prefixed with its step's number.
const keyed = (item) => ({
  ...item,
  steps: item.steps.map((s, i) => ({ ...s, slips: (s.slips || []).map((sl) => ({ ...sl, key: `s${i + 1}.${sl.key}` })) })),
});

const items = [
  mistake({ id: 'm1', level: 'focus', formula: 'P = 2l + 2w', target: 'l', wrong: 2, slip: 'one-term' }),
  mistake({ id: 'm2', level: 'practice', formula: 'y = mx + b', target: 'x', wrong: 1, slip: 'wrong-way' }),
  mistake({ id: 'm3', level: 'focus', formula: 's = d/t', target: 't', tex: 's = \\dfrac{d}{t}', wrong: 2, slip: 'upside-down' }),
  mistake({ id: 'm4', level: 'focus', formula: 'v = u + at', target: 'a', wrong: 2, slip: 'multiplied' }),
  // From Unit 1
  mistake({ id: 'm5', level: 'practice', formula: '2x + 8 = 30', target: 'x', wrong: 1, slip: 'wrong-way' }),
  mistake({ id: 'm6', level: 'focus', formula: 'C = 5/9(F - 32)', target: 'F', tex: 'C = \\dfrac{5}{9}(F - 32)', wrong: 3, slip: 'wrong-way' }),
];

export default {
  title: 'Find the mistake',
  items: items.map(keyed),
};
