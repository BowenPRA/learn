// Year 12 Maths · Unit 5 · the small sketches a "Which graph is it?" step offers as its
// options (the Bagrut's graphs I–IV). Each is drawn to scale from a function, on a white
// plate so it reads on a light or a dark page, with no ids (several sit on one page).
//
//   sketch({ fn, view, asyms, dots, name })   one curve, its asymptotes dashed, its marked points
//
// Every option of a step is drawn on the same view, so only the shape tells them apart.

const INK = '#1e293b';
const TEAL = '#0f766e';
const AMBER = '#d97706';
const LINE = '#e2e8f0';
const FONT = "Inter, system-ui, sans-serif";

const W = 200;
const H = 130;
const M = 8;

const plate = `<rect x="0" y="0" width="${W}" height="${H}" rx="12" fill="#ffffff"/><rect x="0.75" y="0.75" width="${W - 1.5}" height="${H - 1.5}" rx="11" fill="none" stroke="${LINE}" stroke-width="1.5"/>`;

/**
 * A sketch for a picture option. `fn` is a JS function of x; `asyms` [{ x } | { y }] are
 * dashed; `dots` [[x, y]] are marked; `name` ('I', 'II', …) is written in the corner.
 */
export function sketch({ fn, view, asyms = [], dots = [], name = '' }) {
  const [x0, x1] = view.x;
  const [y0, y1] = view.y;
  const X = (x) => M + ((x - x0) / (x1 - x0)) * (W - 2 * M);
  const Y = (y) => H - M - ((y - y0) / (y1 - y0)) * (H - 2 * M);
  const span = y1 - y0;
  let d = '';
  let pen = false;
  for (let i = 0; i <= 400; i += 1) {
    const x = x0 + ((x1 - x0) * i) / 400;
    const y = fn(x);
    if (!Number.isFinite(y) || y > y1 + span * 0.05 || y < y0 - span * 0.05) { pen = false; continue; }
    d += `${pen ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(y).toFixed(1)} `;
    pen = true;
  }
  const ax = Math.min(Math.max(Y(0), 3), H - 3).toFixed(1);
  const ay = Math.min(Math.max(X(0), 3), W - 3).toFixed(1);
  const axes = `<line x1="3" y1="${ax}" x2="${W - 3}" y2="${ax}" stroke="${INK}" stroke-width="1.6"/><line x1="${ay}" y1="3" x2="${ay}" y2="${H - 3}" stroke="${INK}" stroke-width="1.6"/>`;
  // a tick at every whole number on both axes, so where a graph crosses or turns can be read
  let ticks = '';
  // ticks at every whole number, or at every multiple of view.piStep·π on a trig graph
  const tx = view.piStep ? view.piStep * Math.PI : 1;
  for (let v = Math.ceil(x0 / tx - 1e-9) * tx; v <= x1 + 1e-9; v += tx) if (Math.abs(v) > 1e-9) ticks += `<line x1="${X(v).toFixed(1)}" y1="${(Number(ax) - 4).toFixed(1)}" x2="${X(v).toFixed(1)}" y2="${(Number(ax) + 4).toFixed(1)}" stroke="${INK}" stroke-width="1.4"/>`;
  for (let v = Math.ceil(y0); v <= y1; v += 1) if (v !== 0) ticks += `<line x1="${(Number(ay) - 4).toFixed(1)}" y1="${Y(v).toFixed(1)}" x2="${(Number(ay) + 4).toFixed(1)}" y2="${Y(v).toFixed(1)}" stroke="${INK}" stroke-width="1.4"/>`;
  const as = asyms.map((a) => ('x' in a
    ? `<line x1="${X(a.x).toFixed(1)}" y1="3" x2="${X(a.x).toFixed(1)}" y2="${H - 3}" stroke="${AMBER}" stroke-width="2" stroke-dasharray="5 4"/>`
    : `<line x1="3" y1="${Y(a.y).toFixed(1)}" x2="${W - 3}" y2="${Y(a.y).toFixed(1)}" stroke="${AMBER}" stroke-width="2" stroke-dasharray="5 4"/>`)).join('');
  const pts = dots.map(([x, y]) => `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="4" fill="${INK}" stroke="#ffffff" stroke-width="1.5"/>`).join('');
  const label = name ? `<text x="${W - 10}" y="${H - 10}" text-anchor="end" font-family="${FONT}" font-size="17" font-weight="900" fill="#64748b">${name}</text>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">${plate}${axes}${ticks}${as}<path d="${d.trim()}" fill="none" stroke="${TEAL}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>${pts}${label}</svg>`;
}
