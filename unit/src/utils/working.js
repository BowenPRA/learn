// unit/src/utils/working.js
//
// The model behind the notebook working on a lesson slide (layout `work`, drawn by
// components/math/NotebookWorking.jsx; Upper Secondary Maths 1, 22 November 2026).
// Bowen: the move written under the +9 and under the 14, x terms grouped with x terms
// and numbers with numbers.
//
//   work: {
//     eq: '5x + 3 = 2x + 18',        the equation, read by utils/linearEquation.js
//     moves: ['-2x', '-3', '/3'],     each done to both sides: + − × ÷ a number, or ± an x term
//     say: ['x terms to the left'],   optional: the words beside each move (else worked out)
//     written: '3(x + 4) = 27',       optional: the equation as written, shown first,
//     writtenSay: 'multiply out',     with these words before its tidied line
//   }
//
// Every line is worked out from the equation and the moves, so a line cannot be wrong,
// and `checkWorking` refuses a spec whose moves do not end with x on its own.
import { parseEquation, applyMove, isSolved, solutionOf, fr, frText, isZero, isNeg, neg, coefText, toNumber, add, mul } from './linearEquation.js';
import {
  parseFormula, strategy, sideLatex, formulaLatex, moveLatex as fMoveLatex, moveWords as fMoveWords,
  contains, symbolsOf, evalSide, numText, checkRearrange,
} from './formula.js';

const MINUS = '−';
const show = (s) => String(s).replace(/-/g, MINUS);

/** A move as written ('-9', '+ 2x', '/3', '÷3', '*2', '×2') → { kind, amount, onX }. Throws on anything else. */
export function parseMove(src) {
  const m = /^\s*([+\-−*×/÷])\s*\(?\s*([-−]?\d+(?:\/\d+)?)\s*\)?\s*(x?)\s*$/.exec(String(src));
  if (!m) throw new Error(`"${src}" is not a move (+9, -9, -2x, /3, *2, /-1)`);
  const kind = { '+': 'add', '-': 'sub', '−': 'sub', '*': 'mul', '×': 'mul', '/': 'div', '÷': 'div' }[m[1]];
  const [n, d] = m[2].replace('−', '-').split('/').map(Number);
  const onX = !!m[3];
  if (onX && (kind === 'mul' || kind === 'div')) throw new Error(`"${src}": an x term can only be added or taken away`);
  return { kind, amount: fr(n, d || 1), onX };
}

/** The words beside a move when the author gives none. */
export function moveWords({ kind, amount, onX }) {
  const n = show(frText(amount)) + (onX ? 'x' : '');
  if (kind === 'sub') return `take ${n} from both sides`;
  if (kind === 'add') return `add ${n} to both sides`;
  if (kind === 'div') return `divide both sides by ${n}`;
  return `multiply both sides by ${n}`;
}

/** How a move is written under a side: "− 9", "+ 2x", "÷ 3", "× 2". */
export const moveText = ({ kind, amount, onX }) =>
  `${{ add: '+', sub: MINUS, mul: '×', div: '÷' }[kind]} ${isNeg(amount) ? `(${show(frText(amount))})` : frText(amount)}${onX ? 'x' : ''}`;

/**
 * A side as its two cells: the x term and the number, written so the number carries
 * its sign when an x term stands before it ("+ 9", "− 3"). Empty strings for nothing.
 */
export function sideCells(s, v = 'x') {
  const hasX = !isZero(s.x);
  const xCell = hasX ? show(coefText(s.x, v)) : '';
  let cCell = '';
  if (!isZero(s.c)) cCell = hasX ? `${isNeg(s.c) ? MINUS : '+'} ${frText(isNeg(s.c) ? neg(s.c) : s.c)}` : show(frText(s.c));
  else if (!hasX) cCell = '0';
  return { x: xCell, c: cCell, xFrac: hasX && s.x.d !== 1 };
}

/** The value of a side at x. */
const valueAt = (s, x) => add(mul(s.x, x), s.c);

/**
 * Put the answer back into the equation as written: "3(5) + 7 = 22", and both sides
 * when x is on both ("5(5) + 3 = 28 and 2(5) + 18 = 28").
 */
export function checkLine(src, eq, x) {
  const xs = frText(x);
  const put = (side) => show(side.trim()
    .replace(/(\d|\))\s*x/g, `$1(${xs})`)
    .replace(/\bx\b/g, isNeg(x) || x.d !== 1 ? `(${xs})` : xs));
  const [l, r] = String(src).split('=');
  const lv = show(frText(valueAt(eq.left, x)));
  const rv = show(frText(valueAt(eq.right, x)));
  const rHasX = /x/.test(r);
  const lHasX = /x/.test(l);
  if (lHasX && rHasX) return `${put(l)} = ${lv} and ${put(r)} = ${rv}`;
  if (lHasX) return `${put(l)} = ${rv}`;
  return `${lv} = ${put(r)}`;
}

/**
 * The whole working: { rows: [{ eq, cells: { left, right }, move?, moveCells?, say? }],
 * written?, writtenSay?, x, check }. `move` on a row is the move that makes the next row.
 */
export function workingModel(spec) {
  const start = parseEquation(spec.eq);
  const v = start.v || 'x';
  const moves = (spec.moves || []).map(parseMove);
  const rows = [];
  let eq = start;
  moves.forEach((mv, i) => {
    rows.push({ eq, cells: { left: sideCells(eq.left, v), right: sideCells(eq.right, v) }, move: mv, moveText: moveText(mv), say: spec.say?.[i] || moveWords(mv) });
    eq = applyMove(eq, mv);
  });
  rows.push({ eq, cells: { left: sideCells(eq.left, v), right: sideCells(eq.right, v) } });
  const solved = isSolved(eq);
  const x = solved ? solutionOf(eq) : null;
  const src = spec.written || spec.eq;
  return {
    v,
    rows,
    solved,
    x,
    written: spec.written ? (() => { const at = spec.written.indexOf('='); return { left: show(spec.written.slice(0, at).trim()), right: show(spec.written.slice(at + 1).trim()) }; })() : null,
    writtenSay: spec.writtenSay || (spec.written ? 'tidy each side' : ''),
    check: solved ? checkLine(src, start, x) : '',
    answer: solved ? `${v} = ${show(frText(x))}` : '',
  };
}

/**
 * An expression's terms sorted into x terms and numbers, for the coloured grouping:
 * '5x + 7 + 2x - 3' → { terms: [{ text: '5x', kind: 'x' }, { text: '+ 7', kind: 'n' }, …],
 * xSum: '5x + 2x = 7x', nSum: '7 − 3 = 4', tidy: '7x + 4' }.
 */
export function groupModel(expr) {
  const toks = String(expr).replace(/\s+/g, '').match(/[+-]?(\d*x|\d+)/g) || [];
  if (toks.join('') !== String(expr).replace(/\s+/g, '').replace(/^\+/, '')) throw new Error(`"${expr}" is not a sum of x terms and numbers`);
  const terms = toks.map((t, i) => {
    const sign = t.startsWith('-') ? -1 : 1;
    const body = t.replace(/^[+-]/, '');
    const kind = body.endsWith('x') ? 'x' : 'n';
    const value = kind === 'x' ? (body === 'x' ? 1 : Number(body.slice(0, -1))) : Number(body);
    const text = i === 0 ? `${sign < 0 ? MINUS : ''}${body}` : `${sign < 0 ? MINUS : '+'} ${body}`;
    return { text, kind, value: sign * value, body };
  });
  const sum = (kind) => terms.filter((t) => t.kind === kind);
  const line = (list, kind) => {
    if (!list.length) return '';
    const parts = list.map((t, i) => (i === 0 ? `${t.value < 0 ? MINUS : ''}${t.body}` : `${t.value < 0 ? MINUS : '+'} ${t.body}`)).join(' ');
    const total = list.reduce((s, t) => s + t.value, 0);
    const totalText = kind === 'x' ? (total === 1 ? 'x' : total === -1 ? `${MINUS}x` : `${show(String(total))}x`) : show(String(total));
    return `${parts} = ${totalText}`;
  };
  const xs = sum('x');
  const ns = sum('n');
  const xt = xs.reduce((s, t) => s + t.value, 0);
  const nt = ns.reduce((s, t) => s + t.value, 0);
  const tidyX = xt === 0 ? '' : xt === 1 ? 'x' : xt === -1 ? `${MINUS}x` : `${show(String(xt))}x`;
  const tidy = tidyX ? (nt === 0 ? tidyX : `${tidyX} ${nt < 0 ? MINUS : '+'} ${Math.abs(nt)}`) : show(String(nt));
  return { terms, xSum: line(xs, 'x'), nSum: line(ns, 'n'), tidy };
}

/** Problems with one `work` spec, as strings (the notes validator runs it). */
export function checkWorking(spec) {
  const out = [];
  if (!spec?.eq) return ['work needs eq'];
  let m;
  try { m = workingModel(spec); } catch (e) { return [`work: ${e.message}`]; }
  if (!m.solved) out.push(`work "${spec.eq}": the moves do not end with x on its own`);
  if (spec.say && spec.say.length > (spec.moves || []).length) out.push('work: more words in say than moves');
  if (spec.written) {
    try {
      const a = parseEquation(spec.written);
      const b = parseEquation(spec.eq);
      const same = [0, 1, 2].every((t) => {
        const x = fr(t);
        return toNumber(valueAt(a.left, x)) - toNumber(valueAt(a.right, x)) === toNumber(valueAt(b.left, x)) - toNumber(valueAt(b.right, x));
      });
      if (!same) out.push(`work: written "${spec.written}" is not the same equation as "${spec.eq}"`);
    } catch (e) { out.push(`work written: ${e.message}`); }
  }
  return out;
}

// ------------------------------------------------------------------ formulas
//
// Upper Secondary Maths 2, Formulas (22 November 2026): the same notebook working for
// a formula. The letter you want plays x: its term is blue, every other letter and
// number amber, and each move is written under what it undoes on both sides.
//
//   work: {
//     formula: 'P = 2l + 2w',   the formula as written, read by utils/formula.js
//     for: 'l',                 the letter to make the subject
//     try: { P: 26, w: 5 },     optional: numbers for the other letters; the check
//                               works the answer out and puts it back into the formula
//     tex: 'C = \dfrac{5}{9}(F - 32)',   optional: how the formula is drawn as written
//     say: ['…'],               optional: the words for each both-sides move
//     written: false,           optional: start from the turned-round line (the hook
//                               line shows the formula as written)
//   }
//
// The moves are never written by the author: they are the taught strategy
// (formula.js `strategy`), so the working cannot be wrong. Turning it round to put the
// letter on the left is a line of its own.

/** A side as its two cells: the terms with the wanted letter, and the rest (with its sign). */
export function formulaCells(side, target) {
  const tTerms = side.filter((t) => contains([t], target));
  const oTerms = side.filter((t) => !contains([t], target));
  const t = tTerms.length ? sideLatex(tTerms) : '';
  let o = '';
  if (oTerms.length) {
    o = sideLatex(oTerms);
    // "{}" before the sign makes KaTeX space it as + or − between terms, as in Unit 1's "+ 9".
    if (t) o = o.startsWith('-') ? `{} - ${o.slice(1)}` : `{} + ${o}`;
  }
  if (!t && !o) o = '0';
  return { t, o };
}

/** Where a move is written: under the other terms (+ −), under the whole side (× ÷ √), or across (turn round). */
export const moveAt = (move) => (move.kind === 'swap' ? 'across' : move.kind === 'add' || move.kind === 'sub' ? 'o' : 'whole');

/**
 * Rows of working from a start and a list of moves: [{ eq, cells, move?, moveLatex?, say? }].
 * `say` gives the words for the both-sides moves in order (else they are worked out).
 */
export function formulaRows(start, moves, target, say = []) {
  const rows = [];
  let k = 0;
  for (const { eq, move } of moves) {
    const words = move.kind === 'swap' ? fMoveWords(move) : (say[k++] || fMoveWords(move));
    rows.push({ eq, cells: { left: formulaCells(eq.left, target), right: formulaCells(eq.right, target) }, move, moveLatex: fMoveLatex(move), say: words, at: moveAt(move) });
  }
  const last = moves.length ? null : start;
  const end = last || moves[moves.length - 1].after;
  rows.push({ eq: end, cells: { left: formulaCells(end.left, target), right: formulaCells(end.right, target) } });
  return rows;
}

/** The check with numbers: { given, gives, back } in KaTeX, or null when a letter has no number. */
export function formulaCheck(start, endRight, target, values) {
  if (!values) return null;
  const letters = [...symbolsOf(start.left), ...symbolsOf(start.right)].filter((s, i, a) => a.indexOf(s) === i && s !== target);
  if (!letters.every((s) => Number.isFinite(values[s]))) return null;
  const x = evalSide(endRight, values);
  const all = { ...values, [target]: x };
  const sub = Object.fromEntries(Object.entries(all).map(([k, v]) => [k, numText(v)]));
  const bare = (side) => side.length === 1 && side[0].factors.length <= 1 && (side[0].factors.length === 0 || (side[0].factors[0].base.sym !== undefined && side[0].factors[0].exp.n === 1 && side[0].factors[0].exp.d === 1 && side[0].coef.n === 1 && side[0].coef.d === 1));
  const L = evalSide(start.left, all); const R = evalSide(start.right, all);
  let back;
  if (bare(start.left) && !bare(start.right)) back = `${sideLatex(start.right, { sub })} = ${numText(L)}`;
  else if (bare(start.right) && !bare(start.left)) back = `${sideLatex(start.left, { sub })} = ${numText(R)}`;
  else back = `${sideLatex(start.left, { sub })} = ${numText(L)},\\ ${sideLatex(start.right, { sub })} = ${numText(R)}`;
  return {
    given: letters.map((s) => `${s} = ${numText(values[s])}`).join(',\\ '),
    gives: `${target} = ${numText(x)}`,
    back,
    value: x,
    balances: Math.abs(L - R) <= 1e-9 * Math.max(1, Math.abs(L)),
  };
}

/**
 * A formula's whole working: { target, written: { latex, say } | null, rows, answer, check }.
 * The formula as written is shown first when the working starts from it turned round,
 * or with the wanted letter's term moved to the front.
 */
export function formulaWorkingModel(spec) {
  const target = spec.for;
  const start = parseFormula(spec.formula);
  const s = strategy(start, target);
  const pairs = s.steps.map((st, i) => ({ eq: st.eq, move: st.move, after: i + 1 < s.steps.length ? s.steps[i + 1].eq : s.end }));
  let written = null;
  let from = pairs;
  if (pairs[0]?.move.kind === 'swap') {
    written = { latex: spec.tex || formulaLatex(start), say: fMoveWords(pairs[0].move) };
    from = pairs.slice(1);
  } else {
    const lead = start.left[0];
    if (lead && !contains([lead], target) && contains(start.left, target)) written = { latex: spec.tex || formulaLatex(start), say: `the ${target} term first` };
    else if (spec.tex) written = { latex: spec.tex, say: 'the same' };
  }
  const first = from.length ? from[0].eq : s.end;
  const rows = from.length ? formulaRows(first, from, target, spec.say || []) : formulaRows(first, [], target);
  // `written: false`: the formula as written is in the hook line, so the working starts
  // turned round, saying so in the margin of its first line.
  if (spec.written === false && written) {
    if (pairs[0]?.move.kind === 'swap') rows[0].turned = 'turned round';
    written = null;
  }
  return {
    target,
    start,
    written,
    rows,
    solved: s.solved,
    answer: `${target} = ${sideLatex(s.end.right)}`,
    check: s.solved ? formulaCheck(start, s.end.right, target, spec.try) : null,
  };
}

/** Problems with one formula `work` spec, as strings (the notes validator runs it). */
export function checkFormulaWorking(spec) {
  if (!spec?.formula || !spec?.for) return ['formula work needs formula and for'];
  const out = checkRearrange(spec.formula, spec.for);
  if (out.length) return out;
  let m;
  try { m = formulaWorkingModel(spec); } catch (e) { return [`work: ${e.message}`]; }
  if (spec.try) {
    if (!m.check) out.push(`work "${spec.formula}": try needs a number for every letter but ${spec.for}`);
    else {
      if (!m.check.balances) out.push(`work "${spec.formula}": the check does not balance`);
      if (Math.abs(m.check.value * 100 - Math.round(m.check.value * 100)) > 1e-6) out.push(`work "${spec.formula}": the check gives ${spec.for} = ${m.check.value}, not a tidy number`);
    }
  }
  const both = m.rows.filter((r) => r.move && r.move.kind !== 'swap').length;
  if (spec.say && spec.say.length > both) out.push('work: more words in say than moves');
  return out;
}
