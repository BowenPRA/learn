/**
 * LiveGraph — the to-scale graph of a Bagrut question that fills in as it is answered
 * (Year 12 Maths 5, 10 December 2026). The spec and what each layer is: utils/liveGraph.js.
 *
 *   graph   the spec ({ view, fns, layers })
 *   done    a Set of the step ids answered, or true for everything (a finished item, a slide)
 *   lang    'en' | 'he' (the controls' words; the maths stays left to right)
 *
 * A layer is drawn once its step is answered, and draws itself in as it appears: a curve
 * traces from left to right, a region fades in, a point pops. Two layers can be handled:
 * a strip (the lesson) dragged along the region, its height read off and turning red where
 * the "top" is underneath; and, once its step is answered, the band of k with a level line
 * y = k to drag and count the solutions. A `solid` layer adds the turned solid (SpinSolid)
 * under the graph. Nothing here marks anything: the graph never shows what is still to find.
 */
import { useId, useMemo, useState, lazy, Suspense } from 'react';
import { graphModel, isShown, crossings } from '../../utils/liveGraph';
import { tr } from '../../utils/lang';

const SpinSolid = lazy(() => import('./SpinSolid.jsx'));

const W = 520;
const H = 340;
const M = 12;
const INK = '#1e293b';
const GRID = '#e2e8f0';
const MUTED = '#64748b';
const TEAL = '#0f766e';
const BLUE = '#1d4ed8';
const PINK = '#be185d';
const AMBER = '#d97706';
const VIOLET = '#7c3aed';
const GREEN_FILL = '#14b8a6';
const RED_FILL = '#f43f5e';
const FONT = 'Inter, system-ui, sans-serif';
const COLOR_OF = { f: TEAL, g: BLUE, h: VIOLET, p: AMBER };

const stepFor = (span) => [0.25, 0.5, 1, 2, 5, 10, 20, 50].find((s) => span / s <= 12) || 100;
const minus = (s) => String(s).replace(/-/g, '−');
/** A multiple of π as text: 0.5 → π/2, 1 → π, 1.5 → 3π/2, −0.25 → −π/4. */
function piText(k) {
  for (const q of [1, 2, 3, 4, 6]) {
    const p = Math.round(k * q);
    if (Math.abs(k * q - p) < 1e-6) {
      if (p === 0) return '0';
      const top = `${p < 0 ? '−' : ''}${Math.abs(p) === 1 ? '' : Math.abs(p)}π`;
      return q === 1 ? top : `${top}/${q}`;
    }
  }
  return minus(Number((k * Math.PI).toFixed(2)));
}
/** A grid value gets a number: every whole one, or every half when the grid is finer than 1. */
const onTick = (v, step) => (step >= 1 ? Number.isInteger(v) : Math.abs(v * 2 - Math.round(v * 2)) < 1e-9);

export default function LiveGraph({ graph, done = true, lang = 'en', className = '' }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const model = useMemo(() => { try { return graphModel(graph); } catch { return null; } }, [graph]);
  const [stripX, setStripX] = useState(null);
  const [k, setK] = useState(null);
  const [drag, setDrag] = useState(null);
  if (!model) return null;

  const [x0, x1] = model.view.x;
  const [y0, y1] = model.view.y;
  const X = (x) => M + ((x - x0) / (x1 - x0)) * (W - 2 * M);
  const Y = (y) => M + ((y1 - y) / (y1 - y0)) * (H - 2 * M);
  const xOf = (px) => x0 + ((px - M) / (W - 2 * M)) * (x1 - x0);
  const yOf = (py) => y1 - ((py - M) / (H - 2 * M)) * (y1 - y0);
  const span = y1 - y0;
  const shown = model.layers.filter((L) => isShown(L, done));
  const has = (kind) => shown.filter((L) => L.kind === kind);

  /** y = fn(x) as a path, broken where it is undefined or far off the view. */
  const pathOf = (fn, a = x0, b = x1, n = 700) => {
    let d = '';
    let pen = false;
    for (let i = 0; i <= n; i += 1) {
      const x = a + ((b - a) * i) / n;
      const y = fn(x);
      if (!Number.isFinite(y) || y > y1 + span || y < y0 - span) { pen = false; continue; }
      d += `${pen ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(y).toFixed(1)} `;
      pen = true;
    }
    return d.trim();
  };
  const clampY = (y) => Math.max(y0 - span, Math.min(y1 + span, y));
  /** The region between top and bottom from a to b; `keep(d)` picks the part (d = top − bottom). */
  const regionPath = (L, keep = () => true, a = L.a, b = L.b) => {
    const n = 240;
    let d = '';
    let run = [];
    const flush = () => {
      if (run.length > 1) {
        const up = run.map(([x, t]) => `${X(x).toFixed(1)} ${Y(clampY(t)).toFixed(1)}`);
        const down = [...run].reverse().map(([x, , u]) => `${X(x).toFixed(1)} ${Y(clampY(u)).toFixed(1)}`);
        d += `M${up.join(' L')} L${down.join(' L')} Z `;
      }
      run = [];
    };
    for (let i = 0; i <= n; i += 1) {
      const x = a + ((b - a) * i) / n;
      const t = L.top.fn(x);
      const u = L.bottom.fn(x);
      if (!Number.isFinite(t) || !Number.isFinite(u) || !keep(t - u)) { flush(); continue; }
      run.push([x, t, u]);
    }
    flush();
    return d.trim();
  };

  // grid and axes
  // a trig graph (view.piStep, e.g. 1/2): the x grid in steps of that much π, labelled π/2, π, 3π/2
  const piStep = model.view.piStep || 0;
  const sx = piStep ? piStep * Math.PI : stepFor(x1 - x0);
  const sy = stepFor(y1 - y0);
  const gridX = [];
  for (let v = Math.ceil(x0 / sx - 1e-9) * sx; v <= x1 + 1e-9; v += sx) gridX.push(Number(v.toFixed(6)));
  const xLabel = (v) => (piStep ? piText(v / Math.PI) : minus(v));
  const gridY = [];
  for (let v = Math.ceil(y0 / sy) * sy; v <= y1 + 1e-9; v += sy) gridY.push(Number(v.toFixed(6)));
  const ox = Math.min(Math.max(X(0), M), W - M);
  const oy = Math.min(Math.max(Y(0), M), H - M);
  const inX = (px) => Math.min(Math.max(px, M + 4), W - M - 4);
  const inY = (py) => Math.min(Math.max(py, M + 14), H - M - 6);

  /** Where to write a curve's label: at labelAt, else near the right of the view, inside it. */
  const labelSpot = (L) => {
    if (L.labelAt != null) {
      const x = Number(L.labelAt);
      const y = L.fn(x);
      if (Number.isFinite(y)) return { x, y };
    }
    for (let i = 4; i <= 200; i += 1) {
      const x = x1 - ((x1 - x0) * i) / 200;
      const y = L.fn(x);
      if (Number.isFinite(y) && y < y1 - span * 0.12 && y > y0 + span * 0.08) return { x, y };
    }
    return null;
  };
  const colorOf = (L) => L.color || (L.name && COLOR_OF[L.name]) || (L.kind === 'tangent' ? PINK : TEAL);

  const curves = [...has('curve'), ...has('tangent')];
  const regions = has('region');
  const strips = has('strip');
  const klines = has('kline');
  const solids = has('solid');

  /* ------------------------------------------------ dragging (strip and k line) */
  const toSvg = (e) => {
    const svg = e.currentTarget.ownerSVGElement || e.currentTarget;
    const r = svg.getBoundingClientRect();
    return { px: ((e.clientX - r.left) / r.width) * W, py: ((e.clientY - r.top) / r.height) * H };
  };
  const strip = strips[0];
  const kl = klines[0];
  const kNow = kl ? (k ?? (Number.isFinite(kl.lo) && Number.isFinite(kl.hi) ? (kl.lo + kl.hi) / 2 : Number.isFinite(kl.lo) ? kl.lo + span * 0.15 : kl.hi - span * 0.15)) : null;
  const sxNow = strip ? (stripX ?? strip.a + (strip.b - strip.a) * 0.3) : null;
  const place = (what, e) => {
    const p = toSvg(e);
    if (what === 'strip' && strip) setStripX(Math.min(strip.b, Math.max(strip.a, xOf(p.px))));
    if (what === 'k' && kl) setK(Math.min(y1 - span * 0.02, Math.max(y0 + span * 0.02, yOf(p.py))));
  };
  const move = (e) => { if (drag) place(drag, e); };
  const start = (what) => (e) => { e.preventDefault(); e.currentTarget.setPointerCapture?.(e.pointerId); setDrag(what); place(what, e); };
  const keyMove = (what) => (e) => {
    const dir = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    if (what === 'strip' && strip) setStripX(Math.min(strip.b, Math.max(strip.a, sxNow + dir * (strip.b - strip.a) / 40)));
    if (what === 'k' && kl) setK(Math.min(y1, Math.max(y0, kNow + dir * span / 60)));
  };

  const kHits = kl ? crossings(kl.f.fn, kNow, x0, x1) : [];
  const kIn = kl ? kNow > kl.lo && kNow < kl.hi : false;
  const fmt = (v) => minus(Math.abs(v) < 0.005 ? '0' : v.toFixed(2));

  return (
    <div dir="ltr" className={`w-full flex flex-col gap-2 ${className}`}>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none touch-none" role="img"
        aria-label={tr(lang, 'Graph of the question', null, null, 'גרף השאלה')}
        onPointerMove={move} onPointerUp={() => setDrag(null)} onPointerCancel={() => setDrag(null)}>
        <defs>
          <clipPath id={`lg-${uid}`}><rect x={M} y={M} width={W - 2 * M} height={H - 2 * M} /></clipPath>
          <style>{`
            @keyframes lg-draw-${uid} { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
            @keyframes lg-fade-${uid} { from { opacity: 0; } to { opacity: 1; } }
            @keyframes lg-pop-${uid} { 0% { transform: scale(0); } 70% { transform: scale(1.35); } 100% { transform: scale(1); } }
            .lg-draw-${uid} { stroke-dasharray: 1; animation: lg-draw-${uid} 1.1s ease-out both; }
            .lg-fade-${uid} { animation: lg-fade-${uid} 0.7s ease-out both; }
            .lg-pop-${uid} { transform-box: fill-box; transform-origin: center; animation: lg-pop-${uid} 0.45s ease-out both; }
            @media (prefers-reduced-motion: reduce) { .lg-draw-${uid}, .lg-fade-${uid}, .lg-pop-${uid} { animation: none; } }
          `}</style>
        </defs>
        <rect x="0" y="0" width={W} height={H} rx="14" fill="#ffffff" />
        {gridX.map((v) => <line key={`gx${v}`} x1={X(v)} y1={M} x2={X(v)} y2={H - M} stroke={GRID} strokeWidth="1" />)}
        {gridY.map((v) => <line key={`gy${v}`} x1={M} y1={Y(v)} x2={W - M} y2={Y(v)} stroke={GRID} strokeWidth="1" />)}

        <g clipPath={`url(#lg-${uid})`}>
          {/* regions under everything: one colour, or green above and red below with `sign` */}
          {regions.map((L) => (L.sign ? (
            <g key={`r${L.i}`} className={`lg-fade-${uid}`}>
              <path d={regionPath(L, (d) => d >= 0)} fill={GREEN_FILL} fillOpacity="0.32" />
              <path d={regionPath(L, (d) => d <= 0)} fill={RED_FILL} fillOpacity="0.28" />
            </g>
          ) : <path key={`r${L.i}`} className={`lg-fade-${uid}`} d={regionPath(L)} fill={GREEN_FILL} fillOpacity="0.32" />))}
          {strip && (
            <>
              <path d={regionPath(strip, (d) => d >= 0)} fill={GREEN_FILL} fillOpacity="0.22" />
              <path d={regionPath(strip, (d) => d <= 0)} fill={RED_FILL} fillOpacity="0.22" />
            </>
          )}
          {kl && Number.isFinite(kl.lo + kl.hi) && (
            <rect className={`lg-fade-${uid}`} x={M} width={W - 2 * M} y={Y(Math.min(kl.hi, y1))} height={Math.max(0, Y(Math.max(kl.lo, y0)) - Y(Math.min(kl.hi, y1)))} fill={AMBER} fillOpacity="0.1" />
          )}
          {has('asym').map((L) => (L.xv != null
            ? <line key={`a${L.i}`} className={`lg-fade-${uid}`} x1={X(L.xv)} y1={M} x2={X(L.xv)} y2={H - M} stroke={AMBER} strokeWidth="2.4" strokeDasharray="8 6" />
            : <line key={`a${L.i}`} className={`lg-fade-${uid}`} x1={M} y1={Y(L.yv)} x2={W - M} y2={Y(L.yv)} stroke={AMBER} strokeWidth="2.4" strokeDasharray="8 6" />))}
          {has('vline').map((L) => <line key={`v${L.i}`} className={`lg-fade-${uid}`} x1={X(L.xv)} y1={M} x2={X(L.xv)} y2={H - M} stroke={PINK} strokeWidth="2" strokeDasharray="7 5" />)}
        </g>

        {/* the axes */}
        <line x1={M} y1={oy} x2={W - M} y2={oy} stroke={INK} strokeWidth="1.7" />
        <line x1={ox} y1={M} x2={ox} y2={H - M} stroke={INK} strokeWidth="1.7" />
        <path d={`M${W - M} ${oy} l-8 -4 v8 z`} fill={INK} />
        <path d={`M${ox} ${M} l-4 8 h8 z`} fill={INK} />
        <text x={W - M - 6} y={oy - 7} textAnchor="end" fontFamily={FONT} fontSize="14" fontWeight="800" fontStyle="italic" fill={INK}>x</text>
        <text x={ox + 8} y={M + 12} fontFamily={FONT} fontSize="14" fontWeight="800" fontStyle="italic" fill={INK}>y</text>
        {gridX.filter((v) => Math.abs(v) > 1e-9 && (piStep || onTick(v, sx))).map((v) => (
          <text key={`lx${v}`} x={X(v)} y={Math.min(oy + 15, H - M - 2)} textAnchor="middle" fontFamily={FONT} fontSize={piStep ? 12 : 11} fontWeight={piStep ? 700 : 400} fill={MUTED}>{xLabel(v)}</text>
        ))}
        {gridY.filter((v) => v !== 0 && onTick(v, sy)).map((v) => (
          <text key={`ly${v}`} x={ox - 6} y={Y(v) + 4} textAnchor="end" fontFamily={FONT} fontSize="11" fill={MUTED}>{minus(v)}</text>
        ))}

        <g clipPath={`url(#lg-${uid})`}>
          {curves.map((L) => (L.kind === 'tangent' || L.dash
            // a dashed line fades in (a traced dash would need its own length)
            ? <path key={`c${L.i}`} className={`lg-fade-${uid}`} d={pathOf(L.fn, L.a ?? x0, L.b ?? x1)} fill="none" stroke={colorOf(L)} strokeWidth="2.8" strokeDasharray="10 7" strokeLinecap="round" />
            : <path key={`c${L.i}`} className={`lg-draw-${uid}`} pathLength="1" d={pathOf(L.fn, L.a ?? x0, L.b ?? x1)} fill="none" stroke={colorOf(L)}
              strokeWidth={L.faint ? 2.4 : 3.4} strokeOpacity={L.faint ? 0.5 : 1} strokeLinecap="round" strokeLinejoin="round" />))}
          {strip && (
            <>
              <path d={pathOf(strip.top.fn, x0, x1)} fill="none" stroke={TEAL} strokeWidth="3.2" />
              {!strip.bottom.axis && <path d={pathOf(strip.bottom.fn, x0, x1)} fill="none" stroke={BLUE} strokeWidth="3.2" />}
            </>
          )}
        </g>

        {/* labels: asymptotes, given lines, curves */}
        {/* an asymptote on an axis keeps its label clear of the axis's own letter */}
        {has('asym').map((L) => (L.xv != null
          ? <text key={`al${L.i}`} className={`lg-fade-${uid}`} x={X(L.xv) > W * 0.82 ? X(L.xv) - 7 : inX(X(L.xv) + (Math.abs(X(L.xv) - ox) < 2 ? 22 : 7))} textAnchor={X(L.xv) > W * 0.82 ? 'end' : 'start'} y={M + (Math.abs(X(L.xv) - ox) < 2 ? 34 : 16)} fontFamily={FONT} fontSize="13" fontWeight="800" fill={AMBER} stroke="#fff" strokeWidth="3.5" paintOrder="stroke">{minus(L.label)}</text>
          : <text key={`al${L.i}`} className={`lg-fade-${uid}`} x={W - M - (Math.abs(Y(L.yv) - oy) < 2 ? 28 : 8)} y={inY(Y(L.yv) + (Y(L.yv) > H / 2 ? -8 : 18))} textAnchor="end" fontFamily={FONT} fontSize="13" fontWeight="800" fill={AMBER} stroke="#fff" strokeWidth="3.5" paintOrder="stroke">{minus(L.label)}</text>))}
        {/* a line near the right edge writes its label to its left */}
        {has('vline').map((L) => (
          <text key={`vl${L.i}`} className={`lg-fade-${uid}`} x={X(L.xv) > W * 0.82 ? X(L.xv) - 6 : inX(X(L.xv) + 6)} textAnchor={X(L.xv) > W * 0.82 ? 'end' : 'start'} y={Math.min(Math.max(oy + 32, M + 30), H - M - 6)} fontFamily={FONT} fontSize="13" fontWeight="800" fill={PINK} stroke="#fff" strokeWidth="3.5" paintOrder="stroke">{minus(L.label)}</text>
        ))}
        {curves.filter((L) => L.label).map((L) => {
          const at = labelSpot(L);
          if (!at) return null;
          const right = X(at.x) > W * 0.62;
          const below = L.labelBelow;
          return (
            <text key={`cl${L.i}`} className={`lg-fade-${uid}`} x={inX(X(at.x) + (right ? -8 : 8))} y={inY(Y(at.y) + (below ? 20 : -10))} textAnchor={right ? 'end' : 'start'}
              fontFamily={FONT} fontSize="14" fontWeight="800" fill={colorOf(L)} fillOpacity={L.faint ? 0.7 : 1} stroke="#fff" strokeWidth="4" paintOrder="stroke">{minus(L.label)}</text>
          );
        })}
        {strip?.label && (
          <text x={inX(X(strip.b) - 6)} y={inY(Y(strip.top.fn(strip.b)) - 10)} textAnchor="end" fontFamily={FONT} fontSize="14" fontWeight="800" fill={TEAL} stroke="#fff" strokeWidth="4" paintOrder="stroke">{minus(strip.label)}</text>
        )}

        {/* region names and values */}
        {regions.map((L) => {
          const mid = L.labelAt != null ? Number(L.labelAt) : (L.a + L.b) / 2;
          const cy = (L.top.fn(mid) + L.bottom.fn(mid)) / 2;
          const valueOn = L.value && isShown({ at: L.value.at }, done);
          const text = valueOn ? L.value.text : L.label;
          if (!text) return null;
          return (
            <text key={`rl${L.i}`} className={`lg-pop-${uid}`} x={X(mid)} y={Y(cy) + 5} textAnchor="middle" fontFamily={FONT} fontSize={valueOn ? 15 : 17}
              fontWeight="900" fill="#115e59" stroke="#fff" strokeWidth="4" paintOrder="stroke">{minus(text)}</text>
          );
        })}

        {/* points */}
        {has('point').map((L) => {
          const left = L.pos === 'left' || (L.pos !== 'right' && X(L.xv) > W * 0.7);
          const below = L.pos === 'below' || (L.pos !== 'above' && Y(L.yv) < M + 40);
          return (
            <g key={`p${L.i}`}>
              <circle className={`lg-pop-${uid}`} cx={X(L.xv)} cy={Y(L.yv)} r="6" fill={INK} stroke="#fff" strokeWidth="2.5" />
              {L.label && (
                <text className={`lg-fade-${uid}`} x={inX(X(L.xv) + (left ? -10 : 10))} y={inY(Y(L.yv) + (below ? 21 : -11))} textAnchor={left ? 'end' : 'start'}
                  fontFamily={FONT} fontSize="13.5" fontWeight="800" fill={INK} stroke="#fff" strokeWidth="4" paintOrder="stroke">{minus(L.label)}</text>
              )}
            </g>
          );
        })}

        {/* the strip to drag */}
        {strip && (() => {
          const t = strip.top.fn(sxNow);
          const u = strip.bottom.fn(sxNow);
          const d = t - u;
          const w = Math.max(5, ((strip.b - strip.a) / 36 / (x1 - x0)) * (W - 2 * M));
          const col = d >= 0 ? '#0f766e' : '#e11d48';
          return (
            <g>
              <rect x={X(sxNow) - w / 2} y={Y(Math.max(t, u))} width={w} height={Math.abs(Y(t) - Y(u))} fill={col} fillOpacity="0.75" />
              <circle cx={X(sxNow)} cy={Y(t)} r="5" fill={TEAL} stroke="#fff" strokeWidth="2" />
              <circle cx={X(sxNow)} cy={Y(u)} r="5" fill={strip.bottom.axis ? INK : BLUE} stroke="#fff" strokeWidth="2" />
              <text x={inX(X(sxNow) + (X(sxNow) > W * 0.6 ? -12 : 12))} y={inY((Y(t) + Y(u)) / 2 + 5)} textAnchor={X(sxNow) > W * 0.6 ? 'end' : 'start'}
                fontFamily={FONT} fontSize="14" fontWeight="900" fill={col} stroke="#fff" strokeWidth="4" paintOrder="stroke">
                {`${tr(lang, 'height', null, null, 'גובה')} = ${fmt(d)}`}
              </text>
              <rect x={X(sxNow) - 22} y={M} width="44" height={H - 2 * M} fill="transparent" style={{ cursor: 'ew-resize' }}
                onPointerDown={start('strip')} tabIndex={0} role="slider" aria-label={tr(lang, 'Move the strip', null, null, 'הזיזו את הרצועה')}
                aria-valuenow={Number(sxNow.toFixed(2))} aria-valuemin={strip.a} aria-valuemax={strip.b} onKeyDown={keyMove('strip')} />
              <rect x={M} y={M} width={W - 2 * M} height={H - 2 * M} fill="transparent" style={{ cursor: 'ew-resize' }} onPointerDown={start('strip')} />
            </g>
          );
        })()}

        {/* the level line y = k, once its step is answered */}
        {kl && (
          <g className={`lg-fade-${uid}`}>
            <line x1={M} y1={Y(kNow)} x2={W - M} y2={Y(kNow)} stroke={kIn ? AMBER : MUTED} strokeWidth="2.6" />
            {kHits.map((x) => <circle key={`kh${x}`} cx={X(x)} cy={Y(kNow)} r="6" fill={kIn ? AMBER : MUTED} stroke="#fff" strokeWidth="2.5" />)}
            <text x={W - M - 8} y={inY(Y(kNow) - 9)} textAnchor="end" fontFamily={FONT} fontSize="14" fontWeight="900" fill={kIn ? AMBER : MUTED} stroke="#fff" strokeWidth="4" paintOrder="stroke">
              {`y = k: ${kHits.length} ${tr(lang, kHits.length === 1 ? 'solution' : 'solutions', null, null, kHits.length === 1 ? 'פתרון' : 'פתרונות')}`}
            </text>
            <rect x={M} y={Y(kNow) - 16} width={W - 2 * M} height="32" fill="transparent" style={{ cursor: 'ns-resize' }} onPointerDown={start('k')}
              tabIndex={0} role="slider" aria-label={tr(lang, 'Move the line y = k', null, null, 'הזיזו את הישר y = k')} aria-valuenow={Number(kNow.toFixed(2))} onKeyDown={keyMove('k')} />
          </g>
        )}
      </svg>
      {kl && (
        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 text-center">{tr(lang, 'Drag the line y = k up and down.', null, null, 'גררו את הישר y = k למעלה ולמטה.')}</p>
      )}
      {strip && (
        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 text-center">{tr(lang, 'Drag the strip along the region.', null, null, 'גררו את הרצועה לאורך התחום.')}</p>
      )}
      {solids.map((L) => (
        <Suspense key={`s${L.i}`} fallback={<div className="h-48" />}>
          <SpinSolid outer={L.outer.fn} inner={L.inner?.fn} from={L.a} to={L.b} lang={lang} autoPlay
            labels={{ outer: L.outerLabel, inner: L.innerLabel }} slice={L.slice !== false} />
        </Suspense>
      ))}
    </div>
  );
}
