/**
 * The sketch of a function under investigation (Year 12 Maths 3, 3 December 2026), drawn
 * to scale from the function itself and inked in as the student finishes each stage:
 *   axes    where the graph meets the axes (dots)
 *   points  the extreme points, labelled "min (2, −e²)"
 *   curve   the curve and its asymptotes (dashed)
 *   k       the band of k for which f(x) = k has the asked number of solutions
 *
 * Props: m (utils/investigate.js investigateModel), show { axes, points, curve, k }, lang.
 * Everything stays left to right on a Hebrew screen. Used only by tasks/Investigate.jsx.
 */
import { pointLabel } from '../../utils/investigate';
import { prettyText } from '../../utils/calcExpr';

const W = 480;
const H = 320;
const PAD = { l: 10, r: 10, t: 10, b: 10 };
const INK = '#0f766e';
const MAX = '#be185d';
const MIN = '#1d4ed8';
const DOT = '#475569';
const AXIS = '#1e293b';
const GRID = '#e2e8f0';
const FONT = 'Inter, system-ui, sans-serif';
const TURN_HE = { max: 'מקסימום', min: 'מינימום' };

/** A step for the grid so there are at most about 12 lines across. */
const stepFor = (span) => [0.5, 1, 2, 5, 10, 20].find((s) => span / s <= 12) || 50;

export default function CurveSketch({ m, show = {}, lang = 'en' }) {
  const he = lang === 'he';
  const [x0, x1] = m.view.x;
  const [y0, y1] = m.view.y;
  const X = (x) => PAD.l + ((x - x0) / (x1 - x0)) * (W - PAD.l - PAD.r);
  const Y = (y) => PAD.t + ((y1 - y) / (y1 - y0)) * (H - PAD.t - PAD.b);
  const inX = (x) => Math.min(Math.max(x, PAD.l + 4), W - PAD.r - 4);
  const inY = (y) => Math.min(Math.max(y, PAD.t + 12), H - PAD.b - 6);

  // the curve, broken where f is undefined, across a gap, or far off the window
  let d = '';
  if (show.curve) {
    const n = 900;
    const span = y1 - y0;
    let pen = false;
    let prevX = null;
    for (let i = 0; i <= n; i += 1) {
      const x = x0 + ((x1 - x0) * i) / n;
      const y = m.fn(x);
      const crossed = prevX != null && m.gaps.some((g) => (prevX - g.x) * (x - g.x) <= 0);
      if (!Number.isFinite(y) || y > y1 + span || y < y0 - span || crossed) { pen = false; prevX = x; continue; }
      d += `${pen ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(y).toFixed(1)} `;
      pen = true;
      prevX = x;
    }
  }

  const sx = stepFor(x1 - x0);
  const sy = stepFor(y1 - y0);
  const gridX = [];
  for (let v = Math.ceil(x0 / sx) * sx; v <= x1; v += sx) gridX.push(Number(v.toFixed(6)));
  const gridY = [];
  for (let v = Math.ceil(y0 / sy) * sy; v <= y1; v += sy) gridY.push(Number(v.toFixed(6)));
  const ox = X(0);
  const oy = Y(0);

  const label = (z) => {
    if (!he || z.type === 'none') return pointLabel(z);
    return `(${prettyText(z.src)}, ${prettyText(z.y.src)}) ${TURN_HE[z.type]}`;
  };
  const kBand = show.k && m.k ? {
    top: Y(m.k.hi ? m.k.hi.x : y1),
    bottom: Y(m.k.lo ? m.k.lo.x : y0),
  } : null;
  const intercepts = show.axes && m.axes
    ? [...(m.axes.yInt ? [{ x: 0, y: m.axes.yInt.x, text: `(0, ${prettyText(m.axes.yInt.src)})` }] : []),
      ...m.axes.xInts.map((p) => ({ x: p.x, y: 0, text: `(${prettyText(p.src)}, 0)` }))]
      // through the origin, the y-intercept and an x-intercept are one point: draw it once
      .filter((p, i, all) => all.findIndex((q) => Math.abs(q.x - p.x) < 1e-9 && Math.abs(q.y - p.y) < 1e-9) === i)
    : [];
  // a point already labelled as an extreme point is not labelled twice
  const extremes = show.points ? m.zeros : [];
  const lonely = intercepts.filter((p) => !extremes.some((z) => Math.abs(z.x - p.x) < 1e-9 && Math.abs(z.y.x - p.y) < 1e-9));

  return (
    <svg dir="ltr" style={{ direction: 'ltr' }} viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img"
      aria-label={he ? `סקיצה של ${m.questionLatex}` : `Sketch of ${m.questionLatex}`}>
      <defs>
        <clipPath id={`plot-${m.item.id}`}><rect x={PAD.l} y={PAD.t} width={W - PAD.l - PAD.r} height={H - PAD.t - PAD.b} /></clipPath>
      </defs>
      <rect x="0" y="0" width={W} height={H} rx="12" fill="#ffffff" />
      {gridX.map((v) => <line key={`gx${v}`} x1={X(v)} y1={PAD.t} x2={X(v)} y2={H - PAD.b} stroke={GRID} strokeWidth="1" />)}
      {gridY.map((v) => <line key={`gy${v}`} x1={PAD.l} y1={Y(v)} x2={W - PAD.r} y2={Y(v)} stroke={GRID} strokeWidth="1" />)}
      {kBand && <rect x={PAD.l} y={kBand.top} width={W - PAD.l - PAD.r} height={Math.max(0, kBand.bottom - kBand.top)} fill="#fde68a" opacity="0.45" />}
      <line x1={PAD.l} y1={oy} x2={W - PAD.r} y2={oy} stroke={AXIS} strokeWidth="1.6" />
      <line x1={ox} y1={PAD.t} x2={ox} y2={H - PAD.b} stroke={AXIS} strokeWidth="1.6" />
      <text x={W - PAD.r - 4} y={oy - 6} textAnchor="end" fontFamily={FONT} fontSize="13" fontWeight="800" fontStyle="italic" fill={AXIS}>x</text>
      <text x={ox + 6} y={PAD.t + 12} fontFamily={FONT} fontSize="13" fontWeight="800" fontStyle="italic" fill={AXIS}>y</text>
      {gridX.filter((v) => v !== 0 && Number.isInteger(v)).map((v) => (
        <text key={`lx${v}`} x={X(v)} y={Math.min(oy + 14, H - PAD.b - 2)} textAnchor="middle" fontFamily={FONT} fontSize="10" fill="#64748b">{v < 0 ? `−${-v}` : v}</text>
      ))}
      {gridY.filter((v) => v !== 0 && Number.isInteger(v)).map((v) => (
        <text key={`ly${v}`} x={ox - 5} y={Y(v) + 3.5} textAnchor="end" fontFamily={FONT} fontSize="10" fill="#64748b">{v < 0 ? `−${-v}` : v}</text>
      ))}

      <g clipPath={`url(#plot-${m.item.id})`}>
        {show.curve && m.asym.h.map((a) => <line key={`ah${a.side}`} x1={PAD.l} y1={Y(a.y)} x2={W - PAD.r} y2={Y(a.y)} stroke="#f59e0b" strokeWidth="2" strokeDasharray="7 5" />)}
        {show.curve && m.asym.v.map((a) => <line key={`av${a.x}`} x1={X(a.x)} y1={PAD.t} x2={X(a.x)} y2={H - PAD.b} stroke="#f59e0b" strokeWidth="2" strokeDasharray="7 5" />)}
        {d && <path d={d} fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />}
      </g>

      {lonely.map((p) => {
        // right of the dot, or left of it near the right edge so the label is not cut off
        const right = X(p.x) > W * 0.7;
        return (
          <g key={`i${p.x},${p.y}`}>
            <circle cx={X(p.x)} cy={Y(p.y)} r="4.5" fill={DOT} />
            <text x={inX(X(p.x) + (right ? -7 : 7))} y={inY(Y(p.y) + 15)} textAnchor={right ? 'end' : 'start'} fontFamily={FONT} fontSize="11.5" fontWeight="700" fill={DOT}
              stroke="#ffffff" strokeWidth="3" paintOrder="stroke">{p.text}</text>
          </g>
        );
      })}
      {extremes.map((z) => {
        const c = z.type === 'max' ? MAX : z.type === 'min' ? MIN : DOT;
        const px = X(z.x);
        const py = Y(z.y.x);
        const up = z.type !== 'min';
        const text = label(z);
        const anchor = px > W * 0.7 ? 'end' : px < W * 0.3 ? 'start' : 'middle';
        return (
          <g key={`z${z.src}`}>
            <circle cx={px} cy={py} r="5.5" fill={z.type === 'none' ? '#ffffff' : c} stroke={c} strokeWidth="2.5" />
            <text x={inX(px)} y={inY(up ? py - 11 : py + 20)} textAnchor={anchor} fontFamily={FONT} fontSize="12.5" fontWeight="800" fill={c}
              stroke="#ffffff" strokeWidth="3" paintOrder="stroke">{text}</text>
          </g>
        );
      })}
    </svg>
  );
}
