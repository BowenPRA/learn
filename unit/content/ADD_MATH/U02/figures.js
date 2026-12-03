// Additional Maths · Unit 2 · the drawings of the Graphs of eˣ and ln and Straight-line form
// step sets (graphs.js, lines.js). Everything is drawn to scale from the function or the two
// points, on a white plate so it reads on a light or a dark page. No clipPath and no ids:
// several of these sit on one page (a choice of three sketches), and ids would clash.
//
//   sketch({ f, asym, view, dots, label })   a small graph for a picture option
//   linePlot({ X, Y, p, q, view })             a straight line through two marked points

const INK = '#1e293b';
const MUTED = '#64748b';
const TEAL = '#0e7490';
const AMBER = '#d97706';
const LINE = '#e2e8f0';
const MONO = "ui-monospace, 'Cascadia Mono', 'Consolas', monospace";

const plate = (w, h) => `<rect x="0" y="0" width="${w}" height="${h}" rx="12" fill="#ffffff"/><rect x="0.75" y="0.75" width="${w - 1.5}" height="${h - 1.5}" rx="11" fill="none" stroke="${LINE}" stroke-width="1.5"/>`;

/** Screen maps for a view { x: [x0, x1], y: [y0, y1] } in a w × h box with a margin. */
function frame(view, w, h, m = 14) {
  const [x0, x1] = view.x;
  const [y0, y1] = view.y;
  const X = (x) => m + ((x - x0) / (x1 - x0)) * (w - 2 * m);
  const Y = (y) => h - m - ((y - y0) / (y1 - y0)) * (h - 2 * m);
  return { X, Y, x0, x1, y0, y1 };
}

/** y = f(x) as a path, broken where it leaves the view or is not defined. */
function curvePath(f, F, n = 160) {
  let d = '';
  let pen = false;
  const pad = (F.y1 - F.y0) * 0.02;
  for (let i = 0; i <= n; i += 1) {
    const x = F.x0 + ((F.x1 - F.x0) * i) / n;
    const y = f(x);
    if (!Number.isFinite(y) || y < F.y0 - pad || y > F.y1 + pad) { pen = false; continue; }
    d += `${pen ? 'L' : 'M'}${F.X(x).toFixed(1)} ${F.Y(y).toFixed(1)} `;
    pen = true;
  }
  return d.trim();
}

const axes = (F, w, h) => {
  const ax = Math.min(Math.max(F.Y(0), 4), h - 4);
  const ay = Math.min(Math.max(F.X(0), 4), w - 4);
  return `<line x1="4" y1="${ax.toFixed(1)}" x2="${w - 4}" y2="${ax.toFixed(1)}" stroke="${INK}" stroke-width="1.8"/>`
    + `<line x1="${ay.toFixed(1)}" y1="4" x2="${ay.toFixed(1)}" y2="${h - 4}" stroke="${INK}" stroke-width="1.8"/>`;
};

/**
 * A small sketch for a picture option: the curve, its asymptote dashed and labelled
 * (`asym: { y: -12 }` or `{ x: 1 }`, `label: 'y = −12'`), and the intercepts as dots.
 */
export function sketch({ f, asym, view, dots = [], label }) {
  // Small on purpose: three across, the step engine draws each option about 113 px wide,
  // so a 150-wide box keeps the label near 12 px on screen.
  const w = 150;
  const h = 110;
  const F = frame(view, w, h, 10);
  let a = '';
  if (asym && 'y' in asym) {
    const y = F.Y(asym.y).toFixed(1);
    a = `<line x1="4" y1="${y}" x2="${w - 4}" y2="${y}" stroke="${AMBER}" stroke-width="2.2" stroke-dasharray="5 4"/>`;
    if (label) a += `<text x="${w - 7}" y="${(F.Y(asym.y) + (F.Y(asym.y) > h / 2 ? -5 : 16)).toFixed(1)}" text-anchor="end" font-family="${MONO}" font-size="16" font-weight="900" fill="${AMBER}">${label}</text>`;
  } else if (asym && 'x' in asym) {
    const x = F.X(asym.x).toFixed(1);
    a = `<line x1="${x}" y1="4" x2="${x}" y2="${h - 4}" stroke="${AMBER}" stroke-width="2.2" stroke-dasharray="5 4"/>`;
    if (label) a += `<text x="${(F.X(asym.x) + (F.X(asym.x) > w / 2 ? -5 : 5)).toFixed(1)}" y="17" text-anchor="${F.X(asym.x) > w / 2 ? 'end' : 'start'}" font-family="${MONO}" font-size="16" font-weight="900" fill="${AMBER}">${label}</text>`;
  }
  const pts = dots.map(([x, y]) => `<circle cx="${F.X(x).toFixed(1)}" cy="${F.Y(y).toFixed(1)}" r="5" fill="${TEAL}" stroke="#ffffff" stroke-width="1.5"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${plate(w, h)}${axes(F, w, h)}${a}<path d="${curvePath(f, F)}" fill="none" stroke="${TEAL}" stroke-width="4" stroke-linecap="round"/>${pts}</svg>`;
}

const fmt = (v) => String(v).replace('-', '−');

/**
 * A straight line through two marked points p and q, with its axes named (`X: 'lg x'`,
 * `Y: 'lg y'`) and each point's coordinates written beside it.
 */
export function linePlot({ X: xName, Y: yName, p, q, view }) {
  const w = 420;
  const h = 300;
  const F = frame(view, w, h, 34);
  const m = (q[1] - p[1]) / (q[0] - p[0]);
  const c = p[1] - m * p[0];
  const line = (x) => m * x + c;
  const xa = F.Y(Math.max(F.y0, 0)).toFixed(1);
  const ya = F.X(Math.max(F.x0, 0)).toFixed(1);
  const dot = ([x, y]) => `<circle cx="${F.X(x).toFixed(1)}" cy="${F.Y(y).toFixed(1)}" r="6" fill="${AMBER}" stroke="#ffffff" stroke-width="2"/>`
    + `<text x="${(F.X(x) + 10).toFixed(1)}" y="${(F.Y(y) + 20).toFixed(1)}" font-family="${MONO}" font-size="16" font-weight="900" fill="${AMBER}">(${fmt(x)}, ${fmt(y)})</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${plate(w, h)}`
    + `<line x1="${ya}" y1="${xa}" x2="${w - 14}" y2="${xa}" stroke="${INK}" stroke-width="2"/>`
    + `<line x1="${ya}" y1="${xa}" x2="${ya}" y2="14" stroke="${INK}" stroke-width="2"/>`
    + `<text x="${w - 16}" y="${(Number(xa) - 8).toFixed(1)}" text-anchor="end" font-family="${MONO}" font-size="16" font-weight="900" font-style="italic" fill="${MUTED}">${xName}</text>`
    + `<text x="${(Number(ya) + 8).toFixed(1)}" y="26" font-family="${MONO}" font-size="16" font-weight="900" font-style="italic" fill="${MUTED}">${yName}</text>`
    + `<path d="${curvePath(line, F, 2)}" fill="none" stroke="${TEAL}" stroke-width="3.5" stroke-linecap="round"/>`
    + `${dot(p)}${dot(q)}</svg>`;
}
