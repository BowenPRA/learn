// unit/src/utils/multiplyFractions.js
//
// Multiplying two fractions with cross-cancelling (Maths 7.3, 30 November 2026). The
// arithmetic behind src/tasks/CrossCancel.jsx (the unit's Cross-cancel and Multiply
// tasks): which top and bottom can cancel, what is left, the answer, and what a wrong
// typed answer most likely came from.
//
// An item is only its two fractions (each in its simplest form, both proper):
//   { id, level, a: [6, 7], b: [2, 9] }          6/7 × 2/9
//   { …, of: true }                               written "6/7 of 2/9"
//   { …, unit: 'm²', context, contextFr }         a word problem; the unit after the answer
//
// The four numbers have places: 'a.n' 'a.d' 'b.n' 'b.d'. A pair that can cancel is a top
// and the OTHER fraction's bottom (the cross: a.n with b.d, b.n with a.d), sharing a
// factor bigger than 1. Cancelled by their HCF both ways at once, what is left multiplies
// to the answer in its simplest form.

export const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
export const simplest = ([n, d]) => { const g = gcd(n, d) || 1; return [n / g, d / g]; };
export const sameAmount = ([a, b], [c, d]) => b > 0 && d > 0 && a * d === b * c;

export const PLACES = ['a.n', 'a.d', 'b.n', 'b.d'];
/** The place a number can cancel with: across the ×. */
export const PARTNER = { 'a.n': 'b.d', 'b.d': 'a.n', 'b.n': 'a.d', 'a.d': 'b.n' };
export const isTop = (p) => p.endsWith('.n');
export const fracOf = (p) => p[0];

/** The four numbers of an item, by place. */
export const startNums = (item) => ({ 'a.n': item.a[0], 'a.d': item.a[1], 'b.n': item.b[0], 'b.d': item.b[1] });

/** The pairs that can still cancel in `nums`: [{ top, bottom, g }] with g their HCF. */
export function openPairs(nums) {
  return [['a.n', 'b.d'], ['b.n', 'a.d']]
    .map(([top, bottom]) => ({ top, bottom, g: gcd(nums[top], nums[bottom]) }))
    .filter((p) => p.g > 1);
}

/** What kind of pair: the same number, one goes into the other, or a common factor. */
export function pairKind(x, y) {
  if (x === y) return 'same';
  if (x % y === 0 || y % x === 0) return 'into';
  return 'factor';
}

/** Two tapped places, judged: 'ok', or why not ('again', 'twoTops', 'twoBottoms', 'sameFrac', 'noCommon'). */
export function judgePair(nums, p, q) {
  if (p === q) return 'again';
  if (isTop(p) && isTop(q)) return 'twoTops';
  if (!isTop(p) && !isTop(q)) return 'twoBottoms';
  if (fracOf(p) === fracOf(q)) return 'sameFrac';
  return gcd(nums[p], nums[q]) > 1 ? 'ok' : 'noCommon';
}

/** Divide a pair by g: the new numbers (a copy). */
export function divided(nums, { top, bottom }, g) {
  return { ...nums, [top]: nums[top] / g, [bottom]: nums[bottom] / g };
}

/** Everything about an item, worked out. Throws on an item that breaks the rules above. */
export function crossModel(item) {
  const ok = (f) => Array.isArray(f) && f.length === 2 && f.every((v) => Number.isInteger(v) && v > 0);
  if (!ok(item?.a) || !ok(item?.b)) throw new Error('an item needs a: [n, d] and b: [n, d]');
  for (const f of [item.a, item.b]) {
    if (gcd(f[0], f[1]) !== 1) throw new Error(`${f[0]}/${f[1]} is not in its simplest form`);
    if (f[0] >= f[1]) throw new Error(`${f[0]}/${f[1]} is not a proper fraction`);
  }
  const nums = startNums(item);
  const pairs = openPairs(nums);
  let after = nums;
  for (const p of pairs) after = divided(after, p, p.g);
  const answer = [after['a.n'] * after['b.n'], after['a.d'] * after['b.d']];
  const product = [item.a[0] * item.b[0], item.a[1] * item.b[1]];
  return { nums, pairs, after, answer, product, kinds: pairs.map((p) => pairKind(nums[p.top], nums[p.bottom])) };
}

/**
 * A typed answer [n, d] judged against the item: 'right' (any fraction of the same amount;
 * `simplest` says whether it is already cancelled), or the likely slip:
 *   'added'    the tops and/or the bottoms added
 *   'divided'  a top times the other bottom: it divides
 *   'zero'     a crossed-out number written as 0
 *   'other'
 */
export function judgeAnswer(model, [n, d]) {
  if (Number.isInteger(n) && Number.isInteger(d) && d > 0 && sameAmount([n, d], model.answer)) {
    return { verdict: 'right', simplest: gcd(n, d) === 1 };
  }
  const { nums } = model;
  const tA = nums['a.n'] + nums['b.n'];
  const bA = nums['a.d'] + nums['b.d'];
  const tM = nums['a.n'] * nums['b.n'];
  const bM = nums['a.d'] * nums['b.d'];
  if ((n === tA && d === bA) || (n === tM && d === bA) || (n === tA && d === bM)) return { verdict: 'added' };
  if (d > 0 && sameAmount([n, d], [nums['a.n'] * nums['b.d'], nums['a.d'] * nums['b.n']])) return { verdict: 'divided' };
  if (n === 0 || d === 0) return { verdict: 'zero' };
  return { verdict: 'other' };
}

/** The sum as KaTeX, from given numbers ("of" or ×). */
export const sumTex = (item, nums = startNums(item)) =>
  `\\dfrac{${nums['a.n']}}{${nums['a.d']}} ${item.of ? '\\text{ of }' : '\\times'} \\dfrac{${nums['b.n']}}{${nums['b.d']}}`;
export const fracTex = ([n, d]) => `\\dfrac{${n}}{${d}}`;

/**
 * The working to copy: the sum, the sum after cancelling (when anything cancels), the
 * answer. "of" becomes × on the second line.
 */
export function workingTex(item, model) {
  const parts = [sumTex(item)];
  if (item.of) parts.push(sumTex({ ...item, of: false }));
  if (model.pairs.length) parts.push(sumTex({ ...item, of: false }, model.after));
  parts.push(fracTex(model.answer));
  return parts.join(' = ');
}

/** The long way: multiply first, then cancel. */
export function longWayTex(model) {
  const [n, d] = model.product;
  const g = gcd(n, d);
  return g > 1 ? `${fracTex([n, d])} = ${fracTex(model.answer)}` : fracTex([n, d]);
}

/* ------------------------------------------------------------------ *
 * The board (1 December 2026). The student taps one number; it pairs with the number across
 * the × (PARTNER). What the pair asks for depends on its numbers, not on the level:
 *   same     3 and 3: both become 1 at once, nothing to type
 *   into     2 and 8: the 2 becomes 1 at once; the student types what 8 becomes
 *   factor   4 and 6: the student types what both become (any common factor)
 *   none     5 and 1: only 1 goes into both, a slip
 * ------------------------------------------------------------------ */

/** The pair a tapped place belongs to: { top, bottom }. */
export const pairAt = (p) => (isTop(p) ? { top: p, bottom: PARTNER[p] } : { top: PARTNER[p], bottom: p });

/** What a pair of numbers asks for: 'same' | 'into' | 'factor' | 'none'. */
export const cancelKind = (x, y) => (gcd(x, y) > 1 ? pairKind(x, y) : 'none');

/** The 'into' pair's two places: the one that becomes 1 (small) and the one divided (big). */
export function intoPlaces(nums, { top, bottom }) {
  return nums[top] <= nums[bottom] ? { small: top, big: bottom } : { small: bottom, big: top };
}

/** What the big number of an 'into' pair was typed as: 'ok' | 'zero' | 'took' (subtracted) | 'wrong'. */
export function judgeInto(big, small, v) {
  if (v === big / small) return 'ok';
  if (v === 0) return 'zero';
  if (v === big - small) return 'took';
  return 'wrong';
}

/**
 * What a 'factor' pair's two new numbers were typed as, x → a and y → b:
 *   { verdict: 'ok', g }            both divided by the same g > 1
 *   { verdict: 'one' }              unchanged (÷ 1)
 *   { verdict: 'zero' }             a 0 for a number ÷ itself
 *   { verdict: 'mismatch', g }      x ÷ g = a, but y ÷ g is not b
 *   { verdict: 'none' }             neither divides to what was typed
 */
export function judgeFactor(x, y, a, b) {
  if (a === 0 || b === 0) return { verdict: 'zero' };
  if (a === x && b === y) return { verdict: 'one' };
  const gx = x % a === 0 ? x / a : null;
  const gy = y % b === 0 ? y / b : null;
  if (gx && gx === gy && gx > 1) return { verdict: 'ok', g: gx };
  if (gx && gx > 1 && y % gx === 0) return { verdict: 'mismatch', g: gx, side: 'bottom' };
  if (gy && gy > 1 && x % gy === 0) return { verdict: 'mismatch', g: gy, side: 'top' };
  return { verdict: 'none' };
}

/** Cancel every pair still open, by its HCF: the numbers and the cancels made. */
export function cancelAll(nums) {
  let now = nums;
  const made = [];
  for (let k = 0; k < 4; k += 1) {
    const p = openPairs(now)[0];
    if (!p) break;
    made.push(p);
    now = divided(now, p, p.g);
  }
  return { nums: now, made };
}

/**
 * The answer typed on the Cross-cancel board, against the numbers on it:
 *   'right'        the answer in its simplest form
 *   'more'         the right amount, and a pair on the board can still cancel
 *   'notSimplest'  the right amount, not in its simplest form
 *   'added' | 'wrong'   (the long way, uncancelled, is the right amount: 'notSimplest')
 */
export function judgeBoard(model, nums, [n, d]) {
  if (!Number.isInteger(n) || !Number.isInteger(d) || d <= 0) return 'wrong';
  if (sameAmount([n, d], model.answer)) {
    if (gcd(n, d) === 1) return 'right';
    return openPairs(nums).length ? 'more' : 'notSimplest';
  }
  const s = model.nums;
  if (n === nums['a.n'] + nums['b.n'] || d === nums['a.d'] + nums['b.d'] || n === s['a.n'] + s['b.n'] || d === s['a.d'] + s['b.d']) return 'added';
  return 'wrong';
}

/** Problems with a pool, as strings (tests/multiply-fractions.test.mjs runs it). */
export function checkPool(pool) {
  const out = [];
  const ids = new Set();
  for (const it of pool?.items || []) {
    if (!it?.id) { out.push('an item has no id'); continue; }
    if (ids.has(it.id)) out.push(`${it.id}: the id is used twice`);
    ids.add(it.id);
    let m;
    try { m = crossModel(it); } catch (e) { out.push(`${it.id}: ${e.message}`); continue; }
    if (pool.mode === 'cross' && !m.pairs.length) out.push(`${it.id}: nothing cancels, in a cross-cancel task`);
    if (pool.mode === 'cross') {
      const want = { 1: ['same'], 2: ['into'], 3: ['factor'] }[it.level];
      if (want && !m.kinds.some((k) => want.includes(k))) out.push(`${it.id}: level ${it.level} should have a pair of kind ${want.join('/')}, has ${m.kinds.join(', ')}`);
      if (it.level === 1 && m.kinds.some((k) => k !== 'same')) out.push(`${it.id}: level 1 should only cancel the same number`);
    }
    if (gcd(m.answer[0], m.answer[1]) !== 1) out.push(`${it.id}: the answer ${m.answer.join('/')} is not in its simplest form`);
    if (it.context && !it.contextFr) out.push(`${it.id}: context needs contextFr`);
    if (it.context && !it.contextHe) out.push(`${it.id}: context needs contextHe`);
  }
  return out;
}
