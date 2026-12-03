// unit/src/utils/investigate.js
//
// Investigate (חקירת פונקציה): the Bagrut's study of a function, one stage at a time, for
// Year 12 Maths 3, Derivatives of Exponential Functions (3 December 2026). The screen is
// unit/src/tasks/Investigate.jsx; this file reads an item, works out every answer from the
// function itself (utils/calcExpr.js), and refuses an item whose authored answers are wrong.
//
// An item:
//   { id: 'i1', level: 1,
//     f: '(x - 3)e^x',          the function
//     df: 'e^x(x - 2)',         f′ as it should be shown (factorised); proved equal to f′
//     zeros: ['2'],             every x where f′(x) = 0, exact
//     ys: ['-e^2'],             f at each of them, exact, in the same order
//     gaps: ['0'],              x values where f is not defined (optional)
//     axes: true,               ask where the graph meets the axes (optional)
//     k: { lo: '-4', hi: '0' }, f(x) = k has exactly two solutions for lo < k < hi; either
//                               end may be null (k > lo, k < hi) (optional)
//     view: { x: [-4, 4], y: [-8, 4] },   the sketch's window
//     note, noteHe }            a line under the question (optional)
//
// Stages, in the Bagrut's order: domain (when there are gaps), axes (when asked), deriv,
// zeros, signs, points, ends, k (when asked). The type of each point (max, min, neither),
// the sign of f′ on each interval, where the curve goes at each end and beside each gap,
// and the asymptotes are all computed, never authored.
import { parseCalc, toTex, deriv, evalCalc, sameFunction, markCalc, markCalcList, rootsIn, prettyText } from './calcExpr.js';
import { ruleHint } from './calcFill.js';

export const SLIPS = ['chain', 'power', 'product', 'quotient', 'square', 'noLn', 'divLn'];
export const END_CHOICES = ['0', 'inf', '-inf'];
export const TURNS = ['max', 'min', 'none'];

const read = (s) => {
  const t = parseCalc(String(s));
  return { src: String(s), t, x: evalCalc(t), tex: toTex(t) };
};

/** Where f(x) goes: at −∞, at +∞, or beside x = at on one side. '0', 'inf', '-inf' or a number. */
function limitOf(fn, where) {
  const xs = where === '-inf' ? [-25, -50, -100] : where === 'inf' ? [25, 50, 100] : [1e-3, 1e-5, 1e-7].map((h) => where.at + where.side * h);
  const v = xs.map(fn);
  const last = v[2];
  if (!Number.isFinite(last) || Math.abs(last) > 1e6) {
    if (Number.isNaN(last)) throw new Error('no limit');
    return last > 0 ? 'inf' : '-inf';
  }
  if (Math.abs(v[1] - v[2]) > 1e-6) throw new Error('no limit');
  const L = Math.round(last * 1e6) / 1e6;
  return Math.abs(L) < 1e-9 ? '0' : String(L);
}

/** A tidy x inside (a, b) to test the sign of f′ at; a or b may be null (unbounded). */
function testIn(a, b) {
  if (a == null) return Math.ceil(b) - 1;
  if (b == null) return Math.floor(a) + 1;
  const mid = (a + b) / 2;
  const ints = [];
  for (let n = Math.ceil(a); n <= Math.floor(b); n += 1) if (n > a + 1e-9 && n < b - 1e-9) ints.push(n);
  if (ints.length) return ints.sort((p, q) => Math.abs(p - mid) - Math.abs(q - mid))[0];
  for (const d of [1, 2, 3]) {
    const r = Math.round(mid * 10 ** d) / 10 ** d;
    if (r > a && r < b) return r;
  }
  return mid;
}

/** Real solutions of f(x) = k on [−20, 20], never counting a jump across a gap. */
function solutionsOf(fn, k, gaps) {
  const cuts = [-20, ...gaps.flatMap((g) => [g - 1e-6, g + 1e-6]), 20];
  const out = [];
  for (let i = 0; i < cuts.length; i += 2) out.push(...rootsIn((x) => fn(x) - k, cuts[i], cuts[i + 1], 20000));
  return out;
}
const countSolutions = (fn, k, gaps) => solutionsOf(fn, k, gaps).length;

const endTex = (a) => (a === 'inf' ? '\\infty' : a === '-inf' ? '-\\infty' : toTex(parseCalc(a)));
export { endTex };

/**
 * The item read and proved: { f, fTex, df, dfTex, questionLatex, calc, gaps, axes, zeros,
 * intervals, ends, asym, k, stages, view }. Throws with the reason when a key is wrong.
 */
export function investigateModel(item) {
  const f = parseCalc(item.f);
  const fn = (x) => evalCalc(f, x);
  const df = deriv(f);
  const dfn = (x) => evalCalc(df, x);
  const shown = parseCalc(item.df);
  if (!sameFunction(shown, df)) throw new Error(`df "${item.df}" is not the derivative of ${item.f}`);

  const gaps = (item.gaps || []).map(read).sort((a, b) => a.x - b.x);
  for (const g of gaps) if (Number.isFinite(fn(g.x))) throw new Error(`f is defined at the gap x = ${g.src}`);

  const zs = item.zeros || [];
  const ys = item.ys || [];
  if (!zs.length) throw new Error('needs at least one zero of f′');
  if (ys.length !== zs.length) throw new Error('needs one y for each zero');
  const zeros = zs.map((s, i) => {
    const z = read(s);
    if (Math.abs(dfn(z.x)) > 1e-9) throw new Error(`f′(${s}) is not 0`);
    const y = read(ys[i]);
    if (Math.abs(y.x - fn(z.x)) > 1e-9 * (1 + Math.abs(y.x))) throw new Error(`f(${s}) is not ${ys[i]}`);
    return { ...z, y };
  }).sort((a, b) => a.x - b.x);

  // The intervals between the cuts, each with a test value and the sign of f′ there.
  const cuts = [...zeros.map((z) => ({ ...z, cut: 'zero' })), ...gaps.map((g) => ({ ...g, cut: 'gap' }))].sort((a, b) => a.x - b.x);
  const intervals = [];
  for (let i = 0; i <= cuts.length; i += 1) {
    const lo = cuts[i - 1] || null;
    const hi = cuts[i] || null;
    const test = testIn(lo?.x ?? null, hi?.x ?? null);
    const sign = Math.sign(dfn(test));
    if (!sign) throw new Error(`f′ is 0 at the test value ${test}`);
    // f′ keeps that sign across the whole interval (so no zero is missing from the list)
    const a = lo ? lo.x : Math.min(item.view?.x?.[0] ?? -10, test) - 5;
    const b = hi ? hi.x : Math.max(item.view?.x?.[1] ?? 10, test) + 5;
    for (let n = 1; n < 200; n += 1) {
      const x = a + ((b - a) * n) / 200;
      const s = Math.sign(dfn(x));
      if (Number.isFinite(dfn(x)) && s && s !== sign && Math.abs(dfn(x)) > 1e-9) throw new Error(`f′ changes sign between ${lo?.src ?? '−∞'} and ${hi?.src ?? '∞'}: a zero is missing`);
    }
    const tex = !lo && !hi ? 'x' : !lo ? `x < ${hi.tex}` : !hi ? `x > ${lo.tex}` : `${lo.tex} < x < ${hi.tex}`;
    intervals.push({ lo, hi, test, testTex: toTex(parseCalc(String(test))), sign, tex });
  }
  // the type of each zero, from the signs either side
  for (const z of zeros) {
    const k = cuts.indexOf(cuts.find((c) => c.cut === 'zero' && c.x === z.x));
    const l = intervals[k].sign;
    const r = intervals[k + 1].sign;
    z.type = l > 0 && r < 0 ? 'max' : l < 0 && r > 0 ? 'min' : 'none';
  }

  // Where the curve goes, and the asymptotes that follow.
  const ends = [{ id: 'left', tex: 'x \\to -\\infty', answer: limitOf(fn, '-inf') }];
  for (const g of gaps) {
    ends.push({ id: `${g.src}-`, tex: `x \\to ${g.tex}^{-}`, answer: limitOf(fn, { at: g.x, side: -1 }), gap: g });
    ends.push({ id: `${g.src}+`, tex: `x \\to ${g.tex}^{+}`, answer: limitOf(fn, { at: g.x, side: 1 }), gap: g });
  }
  ends.push({ id: 'right', tex: 'x \\to \\infty', answer: limitOf(fn, 'inf') });
  for (const e of ends) if (e.gap && !/inf/.test(e.answer)) throw new Error(`f does not blow up beside the gap x = ${e.gap.src}`);
  const asym = {
    h: ends.filter((e) => !e.gap && !/inf/.test(e.answer)).map((e) => ({ y: Number(e.answer), tex: endTex(e.answer), side: e.id })),
    v: gaps.map((g) => ({ x: g.x, tex: g.tex })),
  };

  // Where the graph meets the axes.
  let axes = null;
  if (item.axes) {
    const yInt = gaps.some((g) => Math.abs(g.x) < 1e-12) ? null : fn(0);
    const xs = solutionsOf(fn, 0, gaps.map((g) => g.x));
    if (!item.xInts && xs.length) throw new Error(`the graph meets the x-axis (${xs.map((x) => x.toFixed(4)).join(', ')}): give xInts`);
    const xInts = (item.xInts || []).map(read);
    if (xInts.length !== xs.length || xInts.some((p) => !xs.some((x) => Math.abs(x - p.x) < 1e-6))) throw new Error(`xInts ${JSON.stringify(item.xInts || [])} are not where f(x) = 0 (${xs.map((x) => x.toFixed(4)).join(', ')})`);
    axes = { yInt: yInt == null ? null : read(String(Math.round(yInt * 1e9) / 1e9)), xInts };
    if (axes.yInt && Math.abs(axes.yInt.x - yInt) > 1e-9) throw new Error('the y-intercept is not a tidy number');
  }

  // f(x) = k: how many solutions for k between lo and hi.
  let k = null;
  if (item.k) {
    const lo = item.k.lo == null ? null : read(item.k.lo);
    const hi = item.k.hi == null ? null : read(item.k.hi);
    const count = item.k.count ?? 2;
    const a = lo ? lo.x : hi.x - 6;
    const b = hi ? hi.x : lo.x + 6;
    const gx = gaps.map((g) => g.x);
    for (const t of [0.07, 0.3, 0.5, 0.71, 0.93]) {
      const kk = a + (b - a) * t;
      const n = countSolutions(fn, kk, gx);
      if (n !== count) throw new Error(`f(x) = ${kk.toFixed(3)} has ${n} solutions, not ${count}`);
    }
    if (lo && countSolutions(fn, lo.x - 0.05, gx) === count) throw new Error(`below k = ${item.k.lo} there are still ${count} solutions`);
    if (hi && countSolutions(fn, hi.x + 0.05, gx) === count) throw new Error(`above k = ${item.k.hi} there are still ${count} solutions`);
    k = { lo, hi, count };
  }

  const stages = [gaps.length && 'domain', axes && 'axes', 'deriv', 'zeros', 'signs', 'points', 'ends', k && 'k'].filter(Boolean);
  const fTex = toTex(f);
  return {
    item, f, fn, fTex, df, dfShown: shown, dfTex: toTex(shown), questionLatex: `f(x) = ${fTex}`,
    calc: item.calc ?? false, gaps, axes, zeros, cuts, intervals, ends, asym, k, stages,
    view: item.view || { x: [-5, 5], y: [-5, 5] },
  };
}

/* ------------------------------------------------------------------ marking */

/** x values where f is not defined, typed as a list. */
export const markDomain = (m, typed) => markCalcList(typed, m.gaps.map((g) => g.src));

/** The y-intercept and the x-intercepts ("none" when there are none). */
export function markAxes(m, typedY, typedX) {
  const none = /^\s*(none|no|nothing|אין|-)\s*$/i;
  const out = { marks: {} };
  if (m.axes.yInt) {
    const r = markCalc(typedY, m.axes.yInt.t, { kind: 'value' });
    if (r.nudge) return { nudge: r.nudge };
    out.marks.y = r.ok;
  }
  if (!m.axes.xInts.length) out.marks.x = none.test(String(typedX || ''));
  else if (none.test(String(typedX || ''))) out.marks.x = false;
  else {
    const r = markCalcList(typedX, m.axes.xInts.map((p) => p.src));
    if (r.nudge) return { nudge: r.nudge };
    out.marks.x = r.ok;
  }
  out.ok = Object.values(out.marks).every(Boolean);
  return out;
}

/** f′ typed: { ok } | { nudge } | { slip: name } | { ok: false }. */
export function markDeriv(m, typed) {
  const r = markCalc(typed, m.df, { kind: 'fn' });
  if (r.ok || r.nudge) return r;
  const read1 = parseTypedSafe(typed);
  if (read1) for (const s of SLIPS) {
    let wrong;
    try { wrong = deriv(m.f, s); } catch { continue; }
    if (!sameFunction(wrong, m.df) && sameFunction(read1, wrong)) return { ok: false, slip: s };
  }
  if (read1 && sameFunction(read1, m.f)) return { ok: false, slip: 'same' };
  return { ok: false };
}
function parseTypedSafe(typed) {
  try { return parseCalc(String(typed).replace(/^.*=/, '').trim()); } catch { return null; }
}

/** Where f′ is 0, typed as a list. */
export const markZeros = (m, typed) => markCalcList(typed, m.zeros.map((z) => z.src));

/** The sign of f′ on each interval: signs[i] is '+' or '-'. */
export function markSigns(m, signs) {
  const marks = {};
  let blank = false;
  m.intervals.forEach((iv, i) => {
    const s = signs?.[i];
    if (!s) { blank = true; return; }
    marks[i] = (s === '+' ? 1 : -1) === iv.sign;
  });
  return { blank, marks, ok: !blank && Object.values(marks).every(Boolean) };
}

/** Each point's type and its y, exact. why: 'type' | 'fprime' | 'value' for the first wrong one. */
export function markPoints(m, turns, typedY) {
  const marks = {};
  let blank = false;
  let why = null;
  for (const [i, z] of m.zeros.entries()) {
    if (!turns?.[i] || !String(typedY?.[i] ?? '').trim()) { blank = true; continue; }
    marks[`t${i}`] = turns[i] === z.type;
    if (!marks[`t${i}`] && !why) why = 'type';
    const r = markCalc(typedY[i], z.y.t, { kind: 'value' });
    if (r.nudge) return { nudge: r.nudge };
    marks[`y${i}`] = !!r.ok;
    if (!r.ok && !why) {
      const t = parseTypedSafe(typedY[i]);
      why = t && Math.abs(evalCalc(t)) < 1e-12 ? 'fprime' : 'value';
    }
  }
  return { blank, marks, why, ok: !blank && Object.values(marks).every(Boolean) };
}

/** Where the curve goes at each end and beside each gap: picks[id] is '0', 'inf', '-inf' or a number. */
export function markEnds(m, picks) {
  const marks = {};
  let blank = false;
  for (const e of m.ends) {
    if (!picks?.[e.id]) { blank = true; continue; }
    marks[e.id] = picks[e.id] === e.answer;
  }
  return { blank, marks, ok: !blank && Object.values(marks).every(Boolean) };
}

/** The k range's ends, exact. */
export function markK(m, typedLo, typedHi) {
  const marks = {};
  for (const [key, want, typed] of [['lo', m.k.lo, typedLo], ['hi', m.k.hi, typedHi]]) {
    if (!want) continue;
    const r = markCalc(typed, want.t, { kind: 'value' });
    if (r.nudge) return { nudge: r.nudge };
    marks[key] = !!r.ok;
  }
  return { marks, ok: Object.values(marks).every(Boolean) };
}

/** The choices for one end: 0, ∞, −∞, and the asymptote's value when it is another number. */
export const endChoices = (e) => (END_CHOICES.includes(e.answer) ? END_CHOICES : [e.answer, ...END_CHOICES]);

/* ------------------------------------------------------------------ the working */

const W = {
  en: { domain: 'Domain:', yAxis: 'y-axis:', xAxis: 'x-axis:', none: 'none (e to a power is never 0)', noneShort: 'none', zeros: 'f′(x) = 0:', neither: 'Not an extreme point:', asym: 'Asymptotes:', table: 'Sign table:' },
  he: { domain: 'תחום הגדרה:', yAxis: 'ציר y:', xAxis: 'ציר x:', none: 'אין (חזקה של e אף פעם לא 0)', noneShort: 'אין', zeros: 'f′(x) = 0:', neither: 'לא נקודת קיצון:', asym: 'אסימפטוטות:', table: 'טבלת סימנים:' },
};

/** The sign table as KaTeX: x, f′(x) and f(x) rows; `arrows` and `turns` say what to fill in. */
export function signTableTex(m, { signs = true, arrows = true, turns = true } = {}) {
  const cols = [];
  m.intervals.forEach((iv, i) => {
    cols.push({ x: iv.tex, d: signs ? (iv.sign > 0 ? '+' : '-') : '', f: arrows ? (iv.sign > 0 ? '\\nearrow' : '\\searrow') : '' });
    const c = m.cuts[i];
    if (c) cols.push(c.cut === 'gap'
      ? { x: c.tex, d: '\\nexists', f: '\\nexists' }
      : { x: c.tex, d: '0', f: turns ? (c.type === 'max' ? '\\max' : c.type === 'min' ? '\\min' : '') : '' });
  });
  const row = (head, key) => [head, ...cols.map((c) => c[key])].join(' & ');
  return `\\begin{array}{c|${cols.map(() => 'c').join('')}} ${row('x', 'x')} \\\\ \\hline ${row("f'(x)", 'd')} \\\\ ${row('f(x)', 'f')} \\end{array}`;
}

const pointTex = (z) => `${z.type === 'max' ? '\\max' : '\\min'}\\left(${z.tex},\\ ${z.y.tex}\\right)`;

/** The working for the first n stages, as lines: KaTeX strings or { text, tex }. */
export function workingOf(m, n, lang = 'en') {
  const w = W[lang === 'he' ? 'he' : 'en'];
  const out = [`f(x) = ${m.fTex}`];
  m.stages.slice(0, n).forEach((s) => {
    if (s === 'domain') out.push({ text: w.domain, tex: m.gaps.map((g) => `x \\neq ${g.tex}`).join(',\\ ') });
    if (s === 'axes') {
      if (m.axes.yInt) out.push({ text: w.yAxis, tex: `(0,\\ ${m.axes.yInt.tex})` });
      out.push(m.axes.xInts.length ? { text: w.xAxis, tex: m.axes.xInts.map((p) => `(${p.tex},\\ 0)`).join(',\\ ') } : { text: `${w.xAxis} ${w.none}` });
    }
    if (s === 'deriv') out.push(`f'(x) = ${m.dfTex}`);
    if (s === 'zeros') out.push({ text: w.zeros, tex: m.zeros.map((z) => `x = ${z.tex}`).join(',\\ ') });
    if (s === 'signs') out.push(signTableTex(m, { turns: false }));
    if (s === 'points') {
      out.push(signTableTex(m));
      for (const z of m.zeros) out.push(z.type === 'none' ? { text: w.neither, tex: `x = ${z.tex}` } : pointTex(z));
    }
    if (s === 'ends') {
      for (const e of m.ends) out.push(`${e.tex}:\\ f(x) \\to ${endTex(e.answer)}`);
      const list = [...m.asym.v.map((v) => `x = ${v.tex}`), ...m.asym.h.map((h) => `y = ${h.tex}`)];
      if (list.length) out.push({ text: w.asym, tex: [...new Set(list)].join(',\\ ') });
    }
    if (s === 'k') out.push(kTex(m));
  });
  // The sign table is drawn once: the full one replaces the one without the turns.
  const full = out.findIndex((l, i) => typeof l === 'string' && l.startsWith('\\begin{array}') && out.slice(i + 1).some((x) => typeof x === 'string' && x.startsWith('\\begin{array}')));
  if (full !== -1) out.splice(full, 1);
  return out;
}

/** "lo < k < hi", "k > lo" or "k < hi". */
export const kTex = (m) => (m.k.lo && m.k.hi ? `${m.k.lo.tex} < k < ${m.k.hi.tex}` : m.k.lo ? `k > ${m.k.lo.tex}` : `k < ${m.k.hi.tex}`);

/** The derivative's hint after a wrong answer that is not a known slip: the rule it needs. */
export const derivHint = (m) => ruleHint(m.f);

/** A point's label on the sketch, in plain text: "min (2, −e²)". */
export const pointLabel = (z) => `${z.type === 'none' ? '' : `${z.type} `}(${prettyText(z.src)}, ${prettyText(z.y.src)})`;

/* ------------------------------------------------------------------ the validator */

/** Problems with an Investigate pool, as strings ([] when every item is sound). */
export function checkInvestigate(pool) {
  const out = [];
  const items = pool?.items || [];
  if (!pool?.title || !pool?.titleHe) out.push('needs title and titleHe');
  if (!items.length) out.push('has no items');
  const seen = new Set();
  for (const it of items) {
    const at = `item ${it.id || '?'}`;
    if (!it.id || seen.has(it.id)) out.push(`${at}: id missing or repeated`);
    seen.add(it.id);
    if (it.level != null && !pool.levels?.[it.level]) out.push(`${at}: level ${it.level} has no name in levels`);
    if (it.level != null && !pool.levelsHe?.[it.level]) out.push(`${at}: level ${it.level} has no name in levelsHe`);
    if (it.note && !it.noteHe) out.push(`${at}: note needs noteHe`);
    let m;
    try { m = investigateModel(it); } catch (e) { out.push(`${at}: ${e.message}`); continue; }
    const [x0, x1] = m.view.x;
    const [y0, y1] = m.view.y;
    for (const z of m.zeros) if (z.x <= x0 || z.x >= x1 || z.y.x <= y0 || z.y.x >= y1) out.push(`${at}: the point (${z.src}, ${z.y.src}) is outside the sketch's window`);
    if (!(x0 < 0 && x1 > 0 && y0 < 0 && y1 > 0)) out.push(`${at}: the sketch's window must contain the origin, so both axes show`);
  }
  return out;
}
