// unit/src/utils/liveGraph.js
//
// The live graph of a Bagrut question (Year 12 Maths 5, 10 December 2026). Bowen: "include
// more graphs to show a lot of these problems, how they work, especially so they could
// understand how the volume of revolutions work or finding the area between graphs ...
// questions for them to solve that don't tip and give away the answer."
//
// A step item (or a lesson slide) sets `graph`; the graph is drawn to scale and each layer
// appears once the step named by its `at` is answered, so it shows what the student has
// found and never what is still to find. A layer with no `at` is given from the start.
//
//   graph = {
//     view: { x: [x0, x1], y: [y0, y1] },
//     fns: { f: '-(1 + ln x)/x', g: '1/x' },          calcExpr sources, named
//     layers: [
//       { kind: 'asym', x: '0' | y: '0', label?, at? }              dashed, "x = 0"
//       { kind: 'curve', fn: 'f' | src, label?, labelAt?, at?, color?, dash?, faint?, from?, to? }
//       { kind: 'point', on?: 'f', x: src, y?: src, label?, pos?, at? }
//       { kind: 'vline', x: src, label?, at? }                       a given line x = a
//       { kind: 'tangent', on: 'f', x: src, label?, at? }            the tangent line at x
//       { kind: 'region', top, bottom, from, to, label?, value?: { text, at }, at?, sign? }
//            top / bottom: a name in fns, a source, or 'axis' (y = 0)
//       { kind: 'strip', top, bottom, from, to }                     a strip to drag (lesson)
//       { kind: 'kline', on: 'f', lo: src, hi: src, at? }            the band of k, then a line to drag
//       { kind: 'solid', outer, inner?, from, to, at? }              the solid, turned (SpinSolid)
//     ]
//   }
//
// Plain JS (no React): tests/bagrut5.test.mjs checks every graph with checkGraph.
import { parseCalc, evalCalc, rootsIn } from './calcExpr.js';

const num = (src) => {
  if (typeof src === 'number') return src;
  const v = evalCalc(parseCalc(String(src)));
  if (!Number.isFinite(v)) throw new Error(`"${src}" is not a number`);
  return v;
};

/** A side or curve as a JS function: a name in fns, 'axis', or a source in x. */
function fnOf(ref, fns) {
  if (ref === 'axis') return { fn: () => 0, axis: true, src: '0' };
  const src = fns?.[ref] ?? ref;
  const tree = parseCalc(String(src));
  return { fn: (x) => evalCalc(tree, x), src: String(src), name: fns?.[ref] ? ref : null };
}

/** The slope of fn at x, by a central difference (for tangents only, never for marking). */
export function slopeAt(fn, x, h = 1e-5) {
  return (fn(x + h) - fn(x - h)) / (2 * h);
}

/**
 * The graph made ready to draw: every source read, every number worked out.
 * Throws on anything it cannot read, so checkGraph can name it.
 */
export function graphModel(graph) {
  const view = graph.view;
  if (!view?.x || !view?.y || !(view.x[1] > view.x[0]) || !(view.y[1] > view.y[0])) throw new Error('view needs x: [lo, hi] and y: [lo, hi]');
  const fns = graph.fns || {};
  const layers = (graph.layers || []).map((L, i) => {
    const base = { ...L, i };
    switch (L.kind) {
      case 'asym':
        if (L.x != null) return { ...base, xv: num(L.x), label: L.label ?? `x = ${L.x}` };
        if (L.y != null) return { ...base, yv: num(L.y), label: L.label ?? `y = ${L.y}` };
        throw new Error(`layer ${i}: an asymptote needs x or y`);
      // a curve on an interval (`from`, `to`) is drawn only there
      case 'curve': return { ...base, ...fnOf(L.fn, fns), a: L.from != null ? num(L.from) : null, b: L.to != null ? num(L.to) : null };
      case 'point': {
        const xv = num(L.x);
        const yv = L.y != null ? num(L.y) : fnOf(L.on, fns).fn(xv);
        if (!Number.isFinite(yv)) throw new Error(`layer ${i}: no y at x = ${L.x}`);
        return { ...base, xv, yv };
      }
      case 'vline': return { ...base, xv: num(L.x), label: L.label ?? `x = ${L.x}` };
      case 'tangent': {
        const f = fnOf(L.on, fns).fn;
        const xv = num(L.x);
        const yv = f(xv);
        const m = slopeAt(f, xv);
        if (!Number.isFinite(yv) || !Number.isFinite(m)) throw new Error(`layer ${i}: no tangent at x = ${L.x}`);
        return { ...base, xv, yv, m, fn: (x) => yv + m * (x - xv) };
      }
      case 'region':
      case 'strip': {
        const top = fnOf(L.top, fns);
        const bottom = fnOf(L.bottom, fns);
        const a = num(L.from);
        const b = num(L.to);
        if (!(b > a)) throw new Error(`layer ${i}: from must be less than to`);
        return { ...base, top, bottom, a, b };
      }
      case 'kline': {
        const f = fnOf(L.on, fns);
        return { ...base, f, lo: L.lo === '-inf' ? -Infinity : num(L.lo), hi: L.hi === 'inf' ? Infinity : num(L.hi) };
      }
      case 'solid': {
        const outer = fnOf(L.outer, fns);
        const inner = L.inner ? fnOf(L.inner, fns) : null;
        const a = num(L.from);
        const b = num(L.to);
        if (!(b > a)) throw new Error(`layer ${i}: from must be less than to`);
        return { ...base, outer, inner, a, b };
      }
      default: throw new Error(`layer ${i}: unknown kind "${L.kind}"`);
    }
  });
  return { view, fns, layers };
}

/** Is a layer shown, given the step ids answered (a Set) or true for everything? */
export const isShown = (layer, done) => done === true || !layer.at || (done instanceof Set && done.has(layer.at));

/** Where the curve y = fn(x) crosses the level y = k inside [x0, x1]. */
export const crossings = (fn, k, x0, x1) => rootsIn((x) => fn(x) - k, x0, x1, 3000);

/**
 * Problems with a graph, as sentences (an empty list when it is sound). With the item's
 * steps: every `at` must name one of its step ids. Also checks that every point lies on its
 * curve, that a region's top is on top between its ends (unless `sign`), and that every
 * curve has some of itself in the view.
 */
export function checkGraph(graph, steps = null) {
  const out = [];
  let m;
  try { m = graphModel(graph); } catch (e) { return [String(e.message || e)]; }
  const ids = steps ? new Set(steps.map((s) => s.id).filter(Boolean)) : null;
  const [x0, x1] = m.view.x;
  const [y0, y1] = m.view.y;
  for (const L of m.layers) {
    const at = `layer ${L.i} (${L.kind})`;
    if (ids && L.at && !ids.has(L.at)) out.push(`${at}: "at" names step "${L.at}", which is not a step id`);
    if (L.value?.at && ids && !ids.has(L.value.at)) out.push(`${at}: value.at names step "${L.value.at}", which is not a step id`);
    if (L.kind === 'curve') {
      let seen = 0;
      for (let i = 0; i <= 200; i += 1) {
        const x = x0 + ((x1 - x0) * i) / 200;
        const y = L.fn(x);
        if (Number.isFinite(y) && y >= y0 && y <= y1) seen += 1;
      }
      if (seen < 10) out.push(`${at}: the curve is hardly in the view`);
    }
    if (L.kind === 'point') {
      if (L.xv < x0 || L.xv > x1 || L.yv < y0 || L.yv > y1) out.push(`${at}: the point (${L.xv.toFixed(3)}, ${L.yv.toFixed(3)}) is outside the view`);
      if (L.on && L.y != null) {
        const f = fnOf(L.on, m.fns).fn;
        if (Math.abs(f(L.xv) - L.yv) > 1e-7) out.push(`${at}: the point is not on ${L.on}`);
      }
    }
    if (L.kind === 'region' && !L.sign) {
      for (let i = 1; i < 50; i += 1) {
        const x = L.a + ((L.b - L.a) * i) / 50;
        const d = L.top.fn(x) - L.bottom.fn(x);
        if (!(d >= -1e-9)) { out.push(`${at}: the top is below the bottom at x = ${x.toFixed(3)}`); break; }
      }
    }
    if (L.kind === 'solid') {
      for (let i = 0; i <= 50; i += 1) {
        const x = L.a + ((L.b - L.a) * i) / 50;
        const R = L.outer.fn(x);
        const r = L.inner ? L.inner.fn(x) : 0;
        if (!(Number.isFinite(R) && R >= -1e-9) || (L.inner && !(Number.isFinite(r) && r >= -1e-9 && R >= r - 1e-9))) {
          out.push(`${at}: the outer radius must be at least the inner one, both 0 or more (x = ${x.toFixed(3)})`);
          break;
        }
      }
    }
  }
  return out;
}
