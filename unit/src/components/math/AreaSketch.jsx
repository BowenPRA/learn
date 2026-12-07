/**
 * The sketch of an area question (Year 12 Maths 4, 7 December 2026), drawn to scale from the
 * item's curves and inked in as the student finishes each stage:
 *   always   the curves, each labelled with its equation; given lines x = a dashed
 *   tangent  the tangent, once found (dashed until then it is not drawn)
 *   meets    the meeting points the student found, as dots with their x
 *   region   the region shaded between the two ends, once the top side is chosen
 *   area     "S = …" written in the region, once the area is found
 * In the top stage each side can be tapped (`onPick`): a wide invisible stroke over the
 * curve takes the tap, and the picked side is drawn thicker.
 *
 * Props: m (utils/areas.js areaModel), show { tangent, meets, region, area }, pick, onPick,
 * picking, lang. Everything stays left to right on a Hebrew screen. Used only by tasks/Areas.jsx.
 */
import { prettyText } from '../../utils/calcExpr';

const W = 480;
const H = 320;
const PAD = { l: 10, r: 10, t: 10, b: 10 };
const COLORS = { f: '#0f766e', g: '#1d4ed8', axis: '#1e293b' };
const PINK = '#be185d';
const GRID = '#e2e8f0';
const AXIS = '#1e293b';
const FONT = 'Inter, system-ui, sans-serif';

const stepFor = (span) => [0.5, 1, 2, 5, 10, 20].find((s) => span / s <= 12) || 50;
const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', x: 'ˣ', '-': '⁻', '+': '⁺' };
/** A power as superscript letters when every character has one (2x → ²ˣ), else as typed. */
const sup = (p) => {
  const s = p.replace(/\s+/g, '');
  return [...s].every((c) => SUP[c]) ? [...s].map((c) => SUP[c]).join('') : `^(${p})`;
};
/** A side's equation as plain text for the sketch: e^(2x) → e²ˣ, 3e^x - 2 → 3eˣ − 2. */
const plain = (src) => `y = ${String(src)
  .replace(/\^\(([^()]*)\)/g, (_, p) => sup(p))
  .replace(/\^([\dx])/g, (_, p) => sup(p))
  .replace(/sqrt\(([^()]*)\)/g, '√($1)')
  .replace(/\s*\*\s*/g, '·')
  .replace(/-/g, '−')
  .replace(/^e x$/, 'ex')}`;

export default function AreaSketch({ m, show = {}, pick = null, onPick, picking = false, lang = 'en' }) {
  const he = lang === 'he';
  const [x0, x1] = m.view.x;
  const [y0, y1] = m.view.y;
  const X = (x) => PAD.l + ((x - x0) / (x1 - x0)) * (W - PAD.l - PAD.r);
  const Y = (y) => PAD.t + ((y1 - y) / (y1 - y0)) * (H - PAD.t - PAD.b);
  const span = y1 - y0;

  /** A side as a path across the view, broken where it is undefined or far off. */
  const pathOf = (fn, a = x0, b = x1, n = 600) => {
    let d = '';
    let pen = false;
    for (let i = 0; i <= n; i += 1) {
      const x = a + ((b - a) * i) / n;
      const y = fn(x);
      if (!Number.isFinite(y) || y > y1 + span || y < y0 - span) { pen = false; continue; }
      d += `${pen ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(y).toFixed(1)} `;
      pen = true;
    }
    return d;
  };

  const sides = m.sides.filter((s) => !s.axis && (!s.tangent || show.tangent));
  const axisSide = m.sides.find((s) => s.axis);
  const { lo, hi, top, bottom } = m;

  // the region: along the top from lo to hi, back along the bottom
  let region = '';
  if (show.region) {
    const n = 160;
    const pts = [];
    for (let i = 0; i <= n; i += 1) { const x = lo.x + ((hi.x - lo.x) * i) / n; pts.push([X(x), Y(top.fn(x))]); }
    for (let i = n; i >= 0; i -= 1) { const x = lo.x + ((hi.x - lo.x) * i) / n; pts.push([X(x), Y(bottom.fn(x))]); }
    region = `${pts.map(([px, py], i) => `${i ? 'L' : 'M'}${px.toFixed(1)} ${py.toFixed(1)}`).join(' ')} Z`;
  }

  const sx = stepFor(x1 - x0);
  const sy = stepFor(y1 - y0);
  const gridX = [];
  for (let v = Math.ceil(x0 / sx) * sx; v <= x1; v += sx) gridX.push(Number(v.toFixed(6)));
  const gridY = [];
  for (let v = Math.ceil(y0 / sy) * sy; v <= y1; v += sy) gridY.push(Number(v.toFixed(6)));
  const ox = X(0);
  const oy = Y(0);
  const inX = (x) => Math.min(Math.max(x, PAD.l + 4), W - PAD.r - 4);
  const inY = (y) => Math.min(Math.max(y, PAD.t + 14), H - PAD.b - 6);

  // where to write each side's equation: near the right end of the view, or where it leaves the top
  const labelAt = (s) => {
    let best = null;
    for (let i = 0; i <= 200; i += 1) {
      const x = x1 - ((x1 - x0) * i) / 200;
      const y = s.fn(x);
      if (Number.isFinite(y) && y < y1 - span * 0.14 && y > y0 + span * 0.06) { best = { x, y }; break; }
    }
    return best;
  };
  const labels = sides.map((s) => ({ s, at: labelAt(s) })).filter((l) => l.at);
  // keep two labels apart: the second goes below its curve when they are close
  if (labels.length === 2 && Math.abs(Y(labels[0].at.y) - Y(labels[1].at.y)) < 26) labels[1].below = true;

  const lines = m.bounds.filter((b) => b.kind === 'line');
  const centre = (() => {
    if (!show.area) return null;
    const x = (lo.x + hi.x) / 2;
    return { x: X(x), y: Y((top.fn(x) + bottom.fn(x)) / 2) };
  })();
  const colorOf = (s) => (s.axis ? COLORS.axis : s.tangent ? PINK : COLORS[s.id]);

  return (
    <svg dir="ltr" style={{ direction: 'ltr' }} viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none" role="img"
      aria-label={he ? 'סקיצה של התחום' : 'Sketch of the region'}>
      <defs>
        <clipPath id={`area-${m.item.id}`}><rect x={PAD.l} y={PAD.t} width={W - PAD.l - PAD.r} height={H - PAD.t - PAD.b} /></clipPath>
      </defs>
      <rect x="0" y="0" width={W} height={H} rx="12" fill="#ffffff" />
      {gridX.map((v) => <line key={`gx${v}`} x1={X(v)} y1={PAD.t} x2={X(v)} y2={H - PAD.b} stroke={GRID} strokeWidth="1" />)}
      {gridY.map((v) => <line key={`gy${v}`} x1={PAD.l} y1={Y(v)} x2={W - PAD.r} y2={Y(v)} stroke={GRID} strokeWidth="1" />)}

      <g clipPath={`url(#area-${m.item.id})`}>
        {region && <path d={region} fill="#14b8a6" fillOpacity="0.3" stroke="none" />}
        {lines.map((b) => <line key={`b${b.src}`} x1={X(b.x)} y1={PAD.t} x2={X(b.x)} y2={H - PAD.b} stroke={PINK} strokeWidth="2" strokeDasharray="7 5" />)}
      </g>

      {/* the axes: the x-axis is a side of the region when there is one curve, and can be picked */}
      <line x1={PAD.l} y1={oy} x2={W - PAD.r} y2={oy} stroke={AXIS} strokeWidth={axisSide && pick === 'axis' ? 4 : 1.6} />
      <line x1={ox} y1={PAD.t} x2={ox} y2={H - PAD.b} stroke={AXIS} strokeWidth="1.6" />
      <text x={W - PAD.r - 4} y={oy - 6} textAnchor="end" fontFamily={FONT} fontSize="13" fontWeight="800" fontStyle="italic" fill={AXIS}>x</text>
      <text x={ox + 6} y={PAD.t + 12} fontFamily={FONT} fontSize="13" fontWeight="800" fontStyle="italic" fill={AXIS}>y</text>
      {gridX.filter((v) => v !== 0 && Number.isInteger(v)).map((v) => (
        <text key={`lx${v}`} x={X(v)} y={Math.min(oy + 14, H - PAD.b - 2)} textAnchor="middle" fontFamily={FONT} fontSize="10" fill="#64748b">{v < 0 ? `−${-v}` : v}</text>
      ))}
      {gridY.filter((v) => v !== 0 && Number.isInteger(v)).map((v) => (
        <text key={`ly${v}`} x={ox - 5} y={Y(v) + 3.5} textAnchor="end" fontFamily={FONT} fontSize="10" fill="#64748b">{v < 0 ? `−${-v}` : v}</text>
      ))}

      <g clipPath={`url(#area-${m.item.id})`}>
        {sides.map((s) => (
          <path key={s.id} d={pathOf(s.fn)} fill="none" stroke={colorOf(s)} strokeWidth={pick === s.id ? 5 : 3}
            strokeDasharray={s.tangent ? '9 6' : undefined} strokeLinecap="round" strokeLinejoin="round" />
        ))}
      </g>

      {lines.map((b) => (
        <text key={`bl${b.src}`} x={inX(X(b.x) + 6)} y={Math.min(oy + 30, H - PAD.b - 6)} fontFamily={FONT} fontSize="12" fontWeight="800" fill={PINK}
          stroke="#ffffff" strokeWidth="3" paintOrder="stroke">{`x = ${prettyText(b.src)}`}</text>
      ))}
      {labels.map(({ s, at, below }) => {
        const right = X(at.x) > W * 0.6;
        return (
          <text key={`sl${s.id}`} x={inX(X(at.x) + (right ? -8 : 8))} y={inY(Y(at.y) + (below ? 20 : -9))} textAnchor={right ? 'end' : 'start'}
            fontFamily={FONT} fontSize="13" fontWeight="800" fill={colorOf(s)} stroke="#ffffff" strokeWidth="3.5" paintOrder="stroke">{plain(s.src)}</text>
        );
      })}

      {show.meets && m.meets.map((b) => (
        <g key={`m${b.src}`}>
          <circle cx={X(b.x)} cy={Y(m.sides[0].fn(b.x))} r="5" fill="#475569" stroke="#ffffff" strokeWidth="2" />
          <text x={inX(X(b.x) + 7)} y={inY(Y(m.sides[0].fn(b.x)) + 17)} fontFamily={FONT} fontSize="11.5" fontWeight="700" fill="#475569"
            stroke="#ffffff" strokeWidth="3" paintOrder="stroke">{`x = ${prettyText(b.src)}`}</text>
        </g>
      ))}
      {show.tangent && m.tangent && (
        <circle cx={X(m.tangent.x)} cy={Y(m.sides[0].fn(m.tangent.x))} r="5.5" fill={PINK} stroke="#ffffff" strokeWidth="2" />
      )}

      {centre && (
        <text x={centre.x} y={centre.y + 5} textAnchor="middle" fontFamily={FONT} fontSize="15" fontWeight="900" fill="#115e59"
          stroke="#ffffff" strokeWidth="3.5" paintOrder="stroke">S</text>
      )}

      {/* tap targets, on top of everything, in the top stage only */}
      {picking && onPick && (
        <g>
          {axisSide && <line x1={PAD.l} y1={oy} x2={W - PAD.r} y2={oy} stroke="transparent" strokeWidth="22" style={{ cursor: 'pointer' }} data-side="axis" onClick={() => onPick('axis')} />}
          {sides.map((s) => (
            <path key={`t${s.id}`} d={pathOf(s.fn)} fill="none" stroke="transparent" strokeWidth="22" strokeLinecap="round" style={{ cursor: 'pointer' }}
              data-side={s.id} onClick={() => onPick(s.id)} />
          ))}
        </g>
      )}
    </svg>
  );
}
