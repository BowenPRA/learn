// unit/src/utils/addFractions.js
//
// The sums behind Maths 7.2's Same Denominator and Make Them Match tasks
// (src/tasks/MakeThemMatch.jsx, 26 November 2026). Mr. Bowen: "a very nice UI for them
// going ahead and converting the fractions to common denominators … as intuitive and
// meaningful as possible". Everything the screen asks, accepts and shows is worked out
// here from the item's numbers; an item is only its fractions:
//
//   { id, level, a: [2, 3], b: [1, 4] }            2/3 + 1/4
//   { id, level, a: [3, 8], b: [2, 8], c: [1, 8] } three with the same bottom
//
// The stages of one problem:
//   find    (different bottoms only) tap the first number in both times tables: the LCM.
//           The tables are drawn on one number line up to 2 × the LCM, so equal numbers
//           sit one above the other.
//   change  each fraction to the LCM: × m on the bottom, × m on the top.
//   add     add the tops, keep the bottom.
//   finish  "Is it finished?" until it is: more than 1 → a mixed number, a common
//           factor → divide the top and the bottom (any common factor, so 18/12 → 9/6 →
//           3/2 is a fine road), else done. Either order works for 18/12.
// Level 3 (27 November 2026) asks the finished answer first; soloSlip names a wrong one.

export const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
export const lcm = (a, b) => (a / gcd(a, b)) * b;

/** One fraction or mixed number on the page: { w, n, d } (w 0 for a plain fraction). */
export const formOf = (n, d, w = 0) => ({ w, n, d });
export const valueOf = (f) => (f.w * f.d + f.n) / f.d;

/** The fractions of an item, as [{ n, d }]. */
export const fracsOf = (item) => ['a', 'b', 'c'].filter((k) => Array.isArray(item?.[k])).map((k) => ({ n: item[k][0], d: item[k][1] }));

/**
 * Everything about one problem:
 * { fracs, same, L, mults, tops, sumTop, rows, M, sum, final, chain }
 * rows: one per fraction, the times table of its bottom up to M (2 × L) — empty when
 * the bottoms are the same. final: the answer as it should end, a mixed number in its
 * simplest form. chain: one tidy road from the sum to it (for Show me and the answers).
 */
export function addModel(item) {
  const fracs = fracsOf(item);
  if (fracs.length < 2) throw new Error('an item needs at least a and b');
  const same = fracs.every((f) => f.d === fracs[0].d);
  const L = fracs.reduce((m, f) => lcm(m, f.d), 1);
  const mults = fracs.map((f) => L / f.d);
  const tops = fracs.map((f, i) => f.n * mults[i]);
  const sumTop = tops.reduce((s, t) => s + t, 0);
  const M = 2 * L;
  const rows = same ? [] : fracs.map((f) => Array.from({ length: Math.floor(M / f.d) }, (_, k) => (k + 1) * f.d));
  const sum = formOf(sumTop, L);
  const chain = [sum];
  let f = sum;
  for (let guard = 0; guard < 4; guard += 1) {
    const o = finishOptions(f);
    if (o.done) break;
    f = o.mixed ? toMixed(f) : simplest(f);
    chain.push(f);
  }
  return { fracs, same, L, mults, tops, sumTop, rows, M, sum, final: f, chain };
}

/** What can still be done to a form: { mixed, simplify, done }. */
export function finishOptions(f) {
  const mixed = f.n >= f.d;
  const simplify = f.n > 0 && gcd(f.n, f.d) > 1;
  return { mixed, simplify, done: !mixed && !simplify };
}

export const toMixed = (f) => formOf(f.n % f.d, f.d, f.w + Math.floor(f.n / f.d));
export const simplest = (f) => { const g = gcd(f.n, f.d); return formOf(f.n / g, f.d / g, f.w); };

/** Is n2/d2 a right simplification of f's fraction: the same amount, both divided by one whole number > 1? */
export function simplifyOk(f, n2, d2) {
  if (!Number.isInteger(n2) || !Number.isInteger(d2) || d2 <= 0 || n2 <= 0) return false;
  if (d2 >= f.d || f.d % d2 !== 0) return false;
  const k = f.d / d2;
  return f.n % k === 0 && f.n / k === n2;
}

/** Is w r/d the right mixed number for f (its fraction more than 1)? */
export function mixedOk(f, w, r) {
  const m = toMixed(f);
  return w === m.w && r === m.n;
}

/**
 * A typed answer at the on-your-own level (level 3 since 27 November 2026: the answer
 * alone, worked out in the book), w r/d with w 0 when the whole box is left empty.
 * 'right' only for the finished answer, a mixed number in its simplest form; otherwise
 * the slip it shows, which decides where the steps open:
 *   unfinished  the right amount, not finished (an improper fraction, or not simplest)
 *   whole       one whole short: the fractions made more than 1 and it was lost
 *   bottoms     the tops over the bottoms added, in any form
 *   other       anything else
 */
export function soloSlip(model, w, n, d) {
  const { final, fracs } = model;
  if (w === final.w && n === final.n && d === final.d) return 'right';
  if (!(Number.isInteger(w) && Number.isInteger(n) && Number.isInteger(d) && d > 0)) return 'other';
  const top = w * d + n;
  const is = (p, q) => top * q === p * d;
  const tN = final.w * final.d + final.n;
  if (is(tN, final.d)) return 'unfinished';
  if (final.w >= 1 && is(tN - final.d, final.d)) return 'whole';
  if (is(fracs.reduce((s, f) => s + f.n, 0), fracs.reduce((s, f) => s + f.d, 0))) return 'bottoms';
  return 'other';
}

/** The common factor a student most likely divided by, for the hint: the HCF. */
export const hcfOf = (f) => gcd(f.n, f.d);

/** A form as LaTeX: 1\dfrac{1}{2}, \dfrac{11}{12}, or a whole number. */
export function texOf(f, small = false) {
  const fr = small ? '\\tfrac' : '\\dfrac';
  if (f.n === 0) return String(f.w);
  return `${f.w ? f.w : ''}${fr}{${f.n}}{${f.d}}`;
}

/** The sum as written: 2/3 + 1/4. */
export const sumTex = (fracs, small = false) => fracs.map((f) => texOf(formOf(f.n, f.d), small)).join(' + ');

/** The whole working, for the done card and the answers list. */
export function workingTex(model, small = false) {
  const { fracs, same, L, tops, chain } = model;
  const parts = [sumTex(fracs, small)];
  if (!same) parts.push(tops.map((t) => texOf(formOf(t, L), small)).join(' + '));
  for (const f of chain) parts.push(texOf(f, small));
  return parts.join(' = ');
}

/**
 * Problems with an item, as strings: what the screen and its picture can hold.
 * Bottoms 2–12, proper fractions in their simplest form, an LCM of at most 24, at
 * most 12 numbers in a times table row, and never an exact whole number (the finish
 * boxes are for a fraction left over).
 */
export function checkAddItem(item, mode) {
  const out = [];
  const at = `item ${item?.id}`;
  let m;
  try { m = addModel(item); } catch (e) { return [`${at}: ${e.message}`]; }
  for (const f of m.fracs) {
    if (!(Number.isInteger(f.n) && Number.isInteger(f.d) && f.d >= 2 && f.d <= 12)) out.push(`${at}: ${f.n}/${f.d} needs a whole-number bottom from 2 to 12`);
    if (!(f.n >= 1 && f.n < f.d)) out.push(`${at}: ${f.n}/${f.d} is not a proper fraction`);
    if (gcd(f.n, f.d) > 1) out.push(`${at}: ${f.n}/${f.d} is not in its simplest form`);
  }
  if (mode === 'same' && !m.same) out.push(`${at}: the bottoms must be the same`);
  if (mode === 'different') {
    if (m.same) out.push(`${at}: the bottoms must be different`);
    if (m.fracs.length !== 2) out.push(`${at}: two fractions, no more`);
  }
  if (m.L > 24) out.push(`${at}: a common denominator of ${m.L} is too big`);
  for (const r of m.rows) if (r.length > 12) out.push(`${at}: ${r.length} numbers in one times table row`);
  if (m.final.n === 0) out.push(`${at}: the answer is a whole number`);
  return out;
}
