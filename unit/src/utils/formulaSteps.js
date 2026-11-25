// unit/src/utils/formulaSteps.js
//
// Step-set lines for changing the subject of a formula (Upper Secondary Maths 2,
// Formulas, 22 November 2026): "Rearrange on paper", "Find the mistake" and "Use the
// formula" (unit/content/UPPER_MATH/U02/) are built here from each formula, so every
// line, every answer and every slip is worked out by utils/formula.js, never typed.
//
// A line is written the way the lesson writes it: the side with the wanted letter on
// the left ("2l ="), the other side typed (`formula` input: any form with the same value
// is right, "(P - 2w)/2" or "P/2 - w"). Turning a formula round is never a line of its
// own here: every line already has the wanted letter on the left.
import {
  parseFormula, solveFormula, applyMove, contains, sideLatex, sidePlain, termLatex, moveWords, symbolsOf,
  evalSide, numText, addTerm, mulSide, invTerm, term, sameValue, formulaLatex,
} from './formula.js';
import { fr, neg } from './linearEquation.js';

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/** The both-sides moves of a formula, each as { move, before, tSide, oSide } (after it, wanted letter's side first). */
export function movesOf(formula, target) {
  const w = solveFormula(formula, target);
  const out = [];
  w.steps.forEach((st, i) => {
    if (st.move.kind === 'swap') return;
    const after = i + 1 < w.steps.length ? w.steps[i + 1].eq : w.end;
    const tLeft = contains(after.left, target);
    out.push({ move: st.move, before: st.eq, tSide: tLeft ? after.left : after.right, oSide: tLeft ? after.right : after.left });
  });
  return { w, moves: out, letters: [...symbolsOf(w.start.left), ...symbolsOf(w.start.right)] };
}

/** How a move is named in a title: "Undo the $+ 2w$". */
export function undoTitle(move) {
  const t = move.term ? termLatex(move.term) : '';
  switch (move.kind) {
    case 'sub': return `Undo the $+ ${t}$`;
    case 'add': return `Undo the $- ${t}$`;
    case 'div': return `Undo the $\\times ${move.term.coef.n < 0 ? `(${t})` : t}$`;
    case 'mul': return `Undo the $\\div ${t}$`;
    case 'sqrt': return 'Undo the square';
    default: return cap(moveWords(move));
  }
}

/** A side as one bracketed term, so it can be turned upside down. */
const asOne = (side) => (side.length === 1 ? side[0] : { coef: fr(1), pi: 0, factors: [{ base: { group: side }, exp: fr(1) }] });

/**
 * The slips a student makes on one move, as other sides: [{ side, key, msg }].
 * `prevO` is the other side before the move.
 */
export function slipsOf(move, prevO) {
  const out = [];
  const t = move.term;
  const tx = t ? termLatex(t) : '';
  const add = (side, key, msg) => out.push({ side, key, msg });
  try {
    if (move.kind === 'sub') add(addTerm(prevO, t), 'wrong-way', `That adds $${tx}$. To undo $+ ${tx}$, take $${tx}$ away.`);
    if (move.kind === 'add') add(addTerm(prevO, term(neg(t.coef), t.pi, t.factors)), 'wrong-way', `That takes $${tx}$ away. To undo $- ${tx}$, add $${tx}$.`);
    if (move.kind === 'div') {
      const inv = invTerm(t);
      if (prevO.length > 1) {
        add([...mulSide([prevO[0]], inv), ...prevO.slice(1)], 'one-term', `Divide the **whole** side by $${tx}$, not just the first term. A top with two terms goes in a bracket.`);
      }
      add(mulSide(prevO, t), 'multiplied', `That multiplies. To undo $\\times ${tx}$, divide both sides by $${tx}$.`);
      // Upside down is a slip when dividing by a letter (t = s/d); by a number nobody makes it.
      if (symbolsOf([t]).length && symbolsOf(prevO).length) add(mulSide([invTerm(asOne(prevO))], t), 'upside-down', `Upside down: the other side goes on top, $${tx}$ underneath.`);
    }
    if (move.kind === 'mul') add(mulSide(prevO, invTerm(t)), 'divided', `That divides. To undo $\\div ${tx}$, multiply both sides by $${tx}$.`);
    if (move.kind === 'sqrt') add(prevO, 'no-root', 'Square root the **whole** other side as well.');
  } catch { /* a slip that cannot be written is left out */ }
  return out;
}

/** A side that a student's slip produces, carried through the moves still to come. */
function carry(side, tSide, rest, target) {
  let eq = { left: tSide, right: side };
  for (const m of rest) eq = applyMove(eq, m.move);
  return contains(eq.left, target) ? eq.right : eq.left;
}

const numberish = (side) => { try { return Number.isFinite(evalSide(side, {})); } catch { return false; } };

/**
 * The lines of a formula as step-set steps: one `formula` step per both-sides move.
 * opts: { keys: [index…] (lines a practice item asks), why (the last line's note) }.
 * The last step also names a slip on any earlier line and opens that line.
 */
export function rearrangeSteps(formula, target, opts = {}) {
  const { w, moves, letters } = movesOf(formula, target);
  const steps = [];
  let prevO = w.steps[0]?.move.kind === 'swap' ? w.start.left : w.start.right;
  const all = [];
  moves.forEach((m, i) => {
    const slips = slipsOf(m.move, prevO)
      .filter((sl) => sl.side.length && !sameValue(sl.side, m.oSide))
      .map((sl) => {
        let carried = null;
        try { carried = carry(sl.side, m.tSide, moves.slice(i + 1), target); } catch { carried = null; }
        return { ...sl, carried };
      });
    all.push({ i, slips });
    steps.push({
      ...(opts.keys?.includes(i) ? { key: true } : {}),
      title: undoTitle(m.move),
      sub: `${cap(moveWords(m.move))}.`,
      input: { type: 'formula', before: `$${sideLatex(m.tSide)} =$`, answer: sidePlain(m.oSide), show: sidePlain(m.oSide), target, letters, ...(numberish(m.oSide) ? { width: 6 } : {}) },
      line: `$${sideLatex(m.tSide)} = ${sideLatex(m.oSide)}$`,
      hint: `Do the same to the other side: ${moveWords(m.move).replace(/ (from|to) both sides$/, '').replace(' both sides', '')}.`,
      slips: slips.map((sl) => ({ value: sidePlain(sl.side), key: sl.key, msg: sl.msg })),
    });
    prevO = m.oSide;
  });
  // The last line: a slip on an earlier line, carried to the end, opens that line.
  const last = steps[steps.length - 1];
  const want = moves[moves.length - 1].oSide;
  for (const { i, slips } of all.slice(0, -1)) {
    for (const sl of slips) {
      if (!sl.carried || sameValue(sl.carried, want)) continue;
      const value = sidePlain(sl.carried);
      if (last.slips.some((x) => x.value === value)) continue;
      last.slips.push({ value, key: `from${i + 1}-${sl.key}`, step: i + 1, msg: `Look at line ${i + 1}. ${sl.msg}` });
    }
  }
  if (opts.why) last.why = opts.why;
  return { steps, w, moves, letters };
}

/** "Check with numbers: P = 26, w = 5 give l = 8, and 26 = 2 × 8 + 2 × 5 ✓" for a step's `why`. */
export function checkWith(formula, target, values) {
  const { w } = movesOf(formula, target);
  const x = evalSide(w.end.right, values);
  const all = { ...values, [target]: x };
  const sub = Object.fromEntries(Object.entries(all).map(([k, v]) => [k, numText(v)]));
  const given = Object.entries(values).map(([k, v]) => `$${k} = ${numText(v)}$`).join(', ');
  const L = evalSide(w.start.left, all);
  const R = evalSide(w.start.right, all);
  if (Math.abs(L - R) > 1e-9 * Math.max(1, Math.abs(L))) throw new Error(`check of ${formula} does not balance`);
  if (!given) return `Check: $${sideLatex(w.start.left, { sub })} = ${sideLatex(w.start.right, { sub })}$ ✓`;
  return `Check with numbers: ${given} give $${target} = ${numText(x)}$, and $${sideLatex(w.start.left, { sub })} = ${sideLatex(w.start.right, { sub })}$ ✓`;
}

/** A formula as drawn: its `tex`, or worked out. */
export const texOf = (formula, tex) => tex || formulaLatex(parseFormula(formula));
