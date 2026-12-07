// unit/src/utils/areas.js
//
// The Areas task (Year 12 Maths 4, Integrals of Exponential and Log Functions, 7 December
// 2026): the Bagrut's area question, one stage at a time. This file reads an item, works
// out everything the screen asks from its curves, marks each answer and writes the
// working. It refuses an item whose written answers are wrong, so a bad key cannot ship.
//
// An item:
//   { id, level, ask, askHe,                     the question as a sentence, maths in $…$
//     curves: ['e^(2x)', 'e^(-x)'],              one or two; one curve means the x-axis is
//                                                the other side of the region
//     tangent: { to: 'e^x', at: '1', show: 'e x' }   instead of a second curve: the tangent
//                                                to the first curve at x = at, which the
//                                                student finds first
//     bounds: [{ src: '0', kind: 'yaxis' }, { src: 'ln 2', kind: 'line' }],
//                                                the two ends of the region: 'yaxis' (x = 0
//                                                as the y-axis), 'line' (a line x = a, drawn
//                                                dashed), 'meet' (where the two sides meet:
//                                                the student finds these), 'touch' (where
//                                                the tangent touches)
//     integrand: 'e^(2x) - e^(-x)',             top minus bottom, as it should be shown
//     anti: 'e^(2x)/2 + e^(-x)',                an antiderivative of it, as it should be shown
//     area: '1',                                the exact area
//     view: { x: [x0, x1], y: [y0, y1] } }
//
// Stages, in order: tangent (when the item has one), meet (when a bound is a meeting
// point), top (tap the side on top), integrand (type top − bottom), anti (type an
// antiderivative), value (type the exact area). No calculator anywhere: every answer exact.
import { parseCalc, toTex, deriv, evalCalc, sameFunction, sameNumber, markCalc, markCalcList, integrate, hasVar } from './calcExpr.js';
import { intHint } from './calcFill.js';

// Maths inside a Hebrew sentence, kept left to right (Unicode isolates).
const iso = (s) => `⁦${s}⁩`;
const AXIS = { id: 'axis', src: '0' };
const close = (a, b, tol = 1e-7) => Math.abs(a - b) <= tol * (1 + Math.abs(b));

/** The model of an item, every answer worked out and checked. Throws on a wrong item. */
export function areaModel(item) {
  if (!item?.id) throw new Error('an area item needs an id');
  const srcs = item.curves || [];
  if (!srcs.length || srcs.length > 2) throw new Error(`${item.id}: one or two curves`);
  const sides = srcs.map((src, i) => {
    const tree = parseCalc(src);
    return { id: i ? 'g' : 'f', src, tree, tex: toTex(tree), fn: (x) => evalCalc(tree, x) };
  });
  // the tangent, found by the student, is the second side
  let tangent = null;
  if (item.tangent) {
    if (sides.length !== 1) throw new Error(`${item.id}: a tangent item has one curve`);
    const f = sides[0].tree;
    const a = evalCalc(parseCalc(String(item.tangent.at)));
    const m = evalCalc(deriv(f), a);
    const c = evalCalc(f, a) - m * a;
    const shown = parseCalc(item.tangent.show);
    for (const x of [-1.3, 0.4, 2.2]) if (!close(evalCalc(shown, x), m * x + c, 1e-9)) throw new Error(`${item.id}: "${item.tangent.show}" is not the tangent at x = ${item.tangent.at}`);
    tangent = { at: String(item.tangent.at), atTex: toTex(parseCalc(String(item.tangent.at))), x: a, show: item.tangent.show, tree: shown, tex: toTex(shown) };
    sides.push({ id: 'g', src: item.tangent.show, tree: shown, tex: tangent.tex, fn: (x) => evalCalc(shown, x), tangent: true });
  }
  if (sides.length === 1) sides.push({ ...AXIS, tree: parseCalc('0'), tex: '0', fn: () => 0, axis: true });

  // the two ends of the region
  const bounds = (item.bounds || []).map((b) => {
    const tree = parseCalc(String(b.src));
    // tex: as a limit of integration, small (\frac, not \dfrac); dtex: on a line of its own
    return { ...b, src: String(b.src), tree, tex: toTex(tree, 'x', true), dtex: toTex(tree), x: evalCalc(tree) };
  }).sort((p, q) => p.x - q.x);
  if (bounds.length !== 2) throw new Error(`${item.id}: a region has two ends`);
  const [lo, hi] = bounds;
  if (!(hi.x > lo.x)) throw new Error(`${item.id}: the ends are the same`);
  const [s0, s1] = sides;
  for (const b of bounds) {
    if (!['yaxis', 'line', 'meet', 'touch'].includes(b.kind)) throw new Error(`${item.id}: bound kind ${b.kind}`);
    if (b.kind === 'yaxis' && Math.abs(b.x) > 1e-12) throw new Error(`${item.id}: the y-axis is x = 0`);
    if ((b.kind === 'meet' || b.kind === 'touch') && Math.abs(s0.fn(b.x) - s1.fn(b.x)) > 1e-9) throw new Error(`${item.id}: the sides do not meet at x = ${b.src}`);
    if (b.kind === 'touch' && (!tangent || Math.abs(b.x - tangent.x) > 1e-12)) throw new Error(`${item.id}: a touch bound is where the tangent touches`);
  }
  const meets = bounds.filter((b) => b.kind === 'meet');
  // a meeting point the student must find is every place the sides meet in the view
  if (meets.length) {
    const d = (x) => s0.fn(x) - s1.fn(x);
    const [vx0, vx1] = item.view.x;
    let sign = Math.sign(d(vx0));
    let crossings = 0;
    for (let i = 1; i <= 4000; i += 1) {
      const x = vx0 + ((vx1 - vx0) * i) / 4000;
      const s = Math.sign(d(x));
      if (Number.isFinite(d(x)) && s && sign && s !== sign) crossings += 1;
      if (s) sign = s;
    }
    if (crossings !== meets.length) throw new Error(`${item.id}: the sides cross ${crossings} times in the view, the item names ${meets.length}`);
  }

  // which side is on top: the same all the way across, or it is not one region
  const mids = Array.from({ length: 41 }, (_, i) => lo.x + ((hi.x - lo.x) * (i + 0.5)) / 41);
  const above = mids.map((x) => s0.fn(x) - s1.fn(x));
  if (!above.every((v) => v > 1e-12) && !above.every((v) => v < -1e-12)) throw new Error(`${item.id}: one side is not on top all the way across`);
  const top = above[0] > 0 ? s0 : s1;
  const bottom = top === s0 ? s1 : s0;

  // top − bottom, its antiderivative and the area, as written, proved
  const integrand = parseCalc(item.integrand);
  const diff = (x) => top.fn(x) - bottom.fn(x);
  for (const x of mids.slice(0, 12)) if (!close(evalCalc(integrand, x), diff(x), 1e-9)) throw new Error(`${item.id}: "${item.integrand}" is not top minus bottom`);
  const anti = parseCalc(item.anti);
  if (!sameFunction(deriv(anti), integrand)) throw new Error(`${item.id}: "${item.anti}" is not an antiderivative of ${item.integrand}`);
  const area = parseCalc(String(item.area));
  const value = integrate(diff, lo.x, hi.x);
  if (!close(evalCalc(area), value)) throw new Error(`${item.id}: the area is ${value}, not ${item.area}`);
  const Fb = evalCalc(anti, hi.x);
  const Fa = evalCalc(anti, lo.x);
  if (!close(Fb - Fa, value, 1e-6)) throw new Error(`${item.id}: F(b) − F(a) is not the area`);

  const stages = [
    ...(tangent ? ['tangent'] : []),
    ...(meets.length ? ['meet'] : []),
    'top', 'integrand', 'anti', 'value',
  ];
  return {
    item, sides, tangent, bounds, lo, hi, meets, top, bottom, stages,
    integrand: { src: item.integrand, tree: integrand, tex: toTex(integrand) },
    anti: { src: item.anti, tree: anti, tex: toTex(anti) },
    area: { src: String(item.area), tree: area, tex: toTex(area), x: value },
    Fa, Fb,
    view: item.view,
    calc: false,
  };
}

/** A side's name as KaTeX: "y = e^{2x}", or the x-axis. */
export const sideTex = (s) => (s.axis ? 'y = 0' : `y = ${s.tex}`);

/** The tangent stage: { ok } or { nudge }. */
export const markTangent = (m, typed) => markCalc(typed, m.tangent.tree);

/** The meet stage: the x of every meeting point, any order. */
export const markMeets = (m, typed) => markCalcList(typed, m.meets.map((b) => b.tree));

/** The top stage: the id of the side on top. */
export const markTop = (m, id) => ({ ok: id === m.top.id });

/**
 * The integrand: top − bottom in any form. { ok } or { nudge }, and `slip: 'flip'` when it
 * is bottom − top.
 */
export function markIntegrand(m, typed) {
  const r = markCalc(typed, m.integrand.tree);
  if (r.nudge || r.ok) return r;
  const flipped = markCalc(typed, { k: 'neg', a: m.integrand.tree });
  return { ok: false, slip: flipped.ok ? 'flip' : null };
}

/** The antiderivative: any antiderivative of the integrand; ln(x − a) for ln|x − a| is a nudge. */
export function markAnti(m, typed) {
  const r = markCalc(typed, m.anti.tree, { kind: 'anti' });
  if (r.nudge || r.ok) return r;
  // the derivative of the integrand taken instead of its integral
  const d = markCalc(typed, deriv(m.integrand.tree));
  return { ok: false, slip: d.ok ? 'deriv' : null };
}

/** The area: exact. `slip: 'fb'` when it is F(b) alone and F(a) is not 0. */
export function markValue(m, typed) {
  const r = markCalc(typed, m.area.tree, { kind: 'value' });
  if (r.nudge || r.ok) return r;
  const fb = markCalc(typed, parseCalc(String(m.Fb)), { kind: 'value', exact: false });
  if (Math.abs(m.Fa) > 1e-9 && fb.ok) return { ok: false, slip: 'fb' };
  const neg = markCalc(typed, { k: 'neg', a: m.area.tree }, { kind: 'value', exact: false });
  return { ok: false, slip: neg.ok ? 'neg' : null };
}

/** The pattern of each term of the integrand, as one hint { en, he }: the method, never the answer. */
export function antiHint(m) {
  const t = m.integrand.tree;
  const terms = (t.k === 'add' ? t.a : [t]).filter(hasVar);
  const seen = new Set();
  const en = [];
  const he = [];
  for (const term of terms) {
    const h = intHint(term.k === 'neg' ? term.a : term);
    if (seen.has(h.en)) continue;
    seen.add(h.en);
    en.push(h.en);
    he.push(h.he);
  }
  if (t.k === 'add') {
    en.unshift('Integrate term by term.');
    he.unshift('מבצעים אינטגרל איבר אחרי איבר.');
  }
  return { en: en.join(' '), he: he.join(' ') };
}

const S = (m) => `\\int_{${m.lo.tex}}^{${m.hi.tex}}`;

/** The working so far, after `n` stages: KaTeX strings and { text, tex } lines. */
export function workingOf(m, n, lang = 'en') {
  const he = lang === 'he';
  const out = [];
  const done = (s) => m.stages.indexOf(s) !== -1 && m.stages.indexOf(s) < n;
  const [s0, s1] = m.sides;
  if (done('tangent')) out.push({ text: he ? `המשיק ב-${iso(`x = ${m.tangent.at}`)}:` : `The tangent at x = ${m.tangent.at}:`, tex: `y = ${m.tangent.tex}` });
  if (done('meet')) out.push(`${s0.tex} = ${s1.tex}:\\ \\ x = ${m.meets.map((b) => b.dtex).join(',\\ ')}`);
  if (done('top')) {
    if (m.top.axis) out.push({ text: he ? `למעלה: ציר ה-${iso('x')}, והעקומה מתחתיו.` : 'On top: the x-axis, with the curve below it.' });
    else out.push({ text: he ? 'למעלה:' : 'On top:', tex: sideTex(m.top) });
  }
  if (done('integrand')) out.push(`S = ${S(m)} \\left(${m.integrand.tex}\\right)dx`);
  if (done('anti')) out.push(`S = \\left[${m.anti.tex}\\right]_{${m.lo.tex}}^{${m.hi.tex}}`);
  if (done('value')) out.push(`S = ${m.area.tex}`);
  return out;
}

/** Problems with a pool of items, as strings ([] when every item is sound). */
export function checkAreas(pool) {
  const out = [];
  const ids = new Set();
  for (const item of pool?.items || []) {
    if (ids.has(item.id)) out.push(`${item.id}: two items with this id`);
    ids.add(item.id);
    if (!item.ask || !item.askHe) out.push(`${item.id}: needs ask and askHe`);
    if (!item.view?.x || !item.view?.y) out.push(`${item.id}: needs a view`);
    try {
      const m = areaModel(item);
      if (!sameNumber(m.area.tree, m.area.tree)) out.push(`${item.id}: the area cannot be read`);
    } catch (e) { out.push(e.message); }
  }
  return out;
}
