// unit/src/data/Y12_MATH/U03/diagrams.js
// The pictures for Year 12 Maths Unit 3, Derivatives of Exponential Functions (3 December
// 2026), with the words in English and Hebrew. Every <text> is written out literally; the
// helpers below emit paths and positions only. Each picture opens on a white plate, so it
// reads on a light or a dark slide. To scale.
//
//   E_TANGENTS_EN / _HE     y = eˣ with its tangents at x = −1, 0, 1: slopes 1/e, 1, e
//   SKETCH_EN / _HE         the worked investigation: f(x) = (x − 2)eˣ, min (1, −e),
//                           (0, −2), (2, 0), the asymptote y = 0 on the left
//   SKETCH_K_EN / _HE       the same curve with a level line y = k that meets it twice

const INK = '#1e293b';
const MUTED = '#64748b';
const TEAL = '#0f766e';
const BLUE = '#1d4ed8';
const PINK = '#be185d';
const AMBER = '#d97706';
const LINE = '#e2e8f0';
const FONT = "Inter, 'Segoe UI', system-ui, sans-serif";
const HEB = "Rubik, 'Segoe UI', Arial, sans-serif";
const MONO = "ui-monospace, 'Cascadia Mono', 'Consolas', monospace";

const plate = (w, h) => `<rect x="0" y="0" width="${w}" height="${h}" rx="14" fill="#ffffff"/>
    <rect x="0.75" y="0.75" width="${w - 1.5}" height="${h - 1.5}" rx="13" fill="none" stroke="${LINE}" stroke-width="1.5"/>`;

/** A curve y = f(x) from x0 to x1 as a path, in screen coordinates. */
function curve(f, x0, x1, X, Y, n = 160) {
  let d = '';
  for (let i = 0; i <= n; i += 1) {
    const x = x0 + ((x1 - x0) * i) / n;
    d += `${i ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(f(x)).toFixed(1)} `;
  }
  return d.trim();
}
const at = (n) => n.toFixed(1);

// ---- y = eˣ and three tangents. x from −2.5 to 1.6, y from −0.5 to 5.
const EX = (x) => 300 + 110 * x;
const EY = (y) => 320 - 58 * y;
const tangent = (a, w) => {
  const m = Math.exp(a);
  const y = (x) => m * (x - a) + m;
  return `M${at(EX(a - w))} ${at(EY(y(a - w)))} L${at(EX(a + w))} ${at(EY(y(a + w)))}`;
};
const E_BODY = `
    <line x1="20" y1="320" x2="536" y2="320" stroke="${INK}" stroke-width="2"/>
    <line x1="300" y1="22" x2="300" y2="346" stroke="${INK}" stroke-width="2"/>
    <path d="M540 320 l-10 -5 l0 10 z M300 16 l-5 10 l10 0 z" fill="${INK}"/>
    <path d="${tangent(-1, 1.2)}" stroke="${PINK}" stroke-width="2.5" stroke-dasharray="8 5"/>
    <path d="${tangent(0, 0.75)}" stroke="${AMBER}" stroke-width="2.5" stroke-dasharray="8 5"/>
    <path d="${tangent(1, 0.6)}" stroke="${BLUE}" stroke-width="2.5" stroke-dasharray="8 5"/>
    <path d="${curve(Math.exp, -2.5, 1.6, EX, EY)}" fill="none" stroke="${TEAL}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="${at(EX(-1))}" cy="${at(EY(Math.exp(-1)))}" r="6.5" fill="${PINK}" stroke="#ffffff" stroke-width="2"/>
    <circle cx="${at(EX(0))}" cy="${at(EY(1))}" r="6.5" fill="${AMBER}" stroke="#ffffff" stroke-width="2"/>
    <circle cx="${at(EX(1))}" cy="${at(EY(Math.E))}" r="6.5" fill="${BLUE}" stroke="#ffffff" stroke-width="2"/>
    <text x="190" y="342" text-anchor="middle" font-family="${MONO}" font-size="16" font-weight="900" fill="${MUTED}">−1</text>
    <text x="410" y="342" text-anchor="middle" font-family="${MONO}" font-size="16" font-weight="900" fill="${MUTED}">1</text>
    <text x="528" y="342" text-anchor="end" font-family="${MONO}" font-size="18" font-style="italic" fill="${INK}">x</text>
    <text x="312" y="36" font-family="${MONO}" font-size="18" font-style="italic" fill="${INK}">y</text>
    <text x="352" y="74" font-family="${MONO}" font-size="22" font-weight="900" fill="${TEAL}">y = e</text>
    <text x="420" y="60" font-family="${MONO}" font-size="15" font-weight="900" font-style="italic" fill="${TEAL}">x</text>`;

export const E_TANGENTS_EN = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 360" class="w-full h-full drop-shadow-md">
    ${plate(560, 360)}${E_BODY}
    <text x="168" y="262" text-anchor="end" font-family="${FONT}" font-size="16" font-weight="bold" fill="${PINK}">slope 1/e</text>
    <text x="316" y="296" font-family="${FONT}" font-size="16" font-weight="bold" fill="${AMBER}">slope 1</text>
    <text x="428" y="196" font-family="${FONT}" font-size="16" font-weight="bold" fill="${BLUE}">slope e</text>
  </svg>`;

export const E_TANGENTS_HE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 360" class="w-full h-full drop-shadow-md">
    ${plate(560, 360)}${E_BODY}
    <text x="168" y="262" text-anchor="end" font-family="${HEB}" font-size="17" font-weight="bold" fill="${PINK}">שיפוע 1/e</text>
    <text x="316" y="296" font-family="${HEB}" font-size="17" font-weight="bold" fill="${AMBER}">שיפוע 1</text>
    <text x="428" y="196" font-family="${HEB}" font-size="17" font-weight="bold" fill="${BLUE}">שיפוע e</text>
  </svg>`;

// ---- f(x) = (x − 2)eˣ. x from −4 to 2.5, y from −3.2 to 3.6.
const f = (x) => (x - 2) * Math.exp(x);
const SX = (x) => 360 + 72 * x;
const SY = (y) => 180 - 42 * y;
/** Where f(x) = k between a and b (f changes sign there): bisection. */
function solve(k, a, b) {
  let lo = a;
  let hi = b;
  for (let i = 0; i < 60; i += 1) {
    const mid = (lo + hi) / 2;
    if ((f(lo) - k) * (f(mid) - k) <= 0) hi = mid; else lo = mid;
  }
  return (lo + hi) / 2;
}
const xTop = solve(3.6, 2, 3);
const kLeft = solve(-1, -3, 1);
const kRight = solve(-1, 1, 2);
const SKETCH_BODY = `
    <line x1="20" y1="180" x2="536" y2="180" stroke="${INK}" stroke-width="2"/>
    <line x1="360" y1="16" x2="360" y2="330" stroke="${INK}" stroke-width="2"/>
    <path d="M540 180 l-10 -5 l0 10 z M360 10 l-5 10 l10 0 z" fill="${INK}"/>
    <line x1="24" y1="180" x2="300" y2="180" stroke="${AMBER}" stroke-width="5" stroke-dasharray="10 7" opacity="0.8"/>
    <path d="${curve(f, -4.6, xTop, SX, SY, 220)}" fill="none" stroke="${TEAL}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="${at(SX(1))}" cy="${at(SY(-Math.E))}" r="7" fill="${BLUE}" stroke="#ffffff" stroke-width="2.5"/>
    <circle cx="360" cy="${at(SY(-2))}" r="6" fill="${MUTED}" stroke="#ffffff" stroke-width="2"/>
    <circle cx="${at(SX(2))}" cy="180" r="6" fill="${MUTED}" stroke="#ffffff" stroke-width="2"/>
    <text x="528" y="200" text-anchor="end" font-family="${MONO}" font-size="18" font-style="italic" fill="${INK}">x</text>
    <text x="372" y="30" font-family="${MONO}" font-size="18" font-style="italic" fill="${INK}">y</text>
    <text x="352" y="${at(SY(-2) + 20)}" text-anchor="end" font-family="${MONO}" font-size="16" font-weight="900" fill="${MUTED}">(0, −2)</text>
    <text x="494" y="168" text-anchor="end" font-family="${MONO}" font-size="16" font-weight="900" fill="${MUTED}">(2, 0)</text>`;

const SKETCH_LABELS_EN = `
    <text x="${at(SX(1))}" y="${at(SY(-Math.E) + 30)}" text-anchor="middle" font-family="${FONT}" font-size="16" font-weight="bold" fill="${BLUE}">min (1, −e)</text>
    <text x="30" y="166" font-family="${FONT}" font-size="15" font-weight="bold" fill="${AMBER}">asymptote y = 0</text>`;
const SKETCH_LABELS_HE = `
    <text x="${at(SX(1))}" y="${at(SY(-Math.E) + 30)}" text-anchor="middle" font-family="${HEB}" font-size="17" font-weight="bold" fill="${BLUE}">מינימום (1, −e)</text>
    <text x="30" y="166" font-family="${HEB}" font-size="16" font-weight="bold" fill="${AMBER}">אסימפטוטה y = 0</text>`;

export const SKETCH_EN = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 340" class="w-full h-full drop-shadow-md">
    ${plate(560, 340)}${SKETCH_BODY}${SKETCH_LABELS_EN}
  </svg>`;

export const SKETCH_HE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 340" class="w-full h-full drop-shadow-md">
    ${plate(560, 340)}${SKETCH_BODY}${SKETCH_LABELS_HE}
  </svg>`;

// The same curve with y = k drawn at k = −1, between −e and 0: it meets the curve twice.
const K_LINE = `
    <line x1="24" y1="${at(SY(-1))}" x2="536" y2="${at(SY(-1))}" stroke="${PINK}" stroke-width="2.5" stroke-dasharray="8 6"/>
    <circle cx="${at(SX(kLeft))}" cy="${at(SY(-1))}" r="6.5" fill="${PINK}" stroke="#ffffff" stroke-width="2"/>
    <circle cx="${at(SX(kRight))}" cy="${at(SY(-1))}" r="6.5" fill="${PINK}" stroke="#ffffff" stroke-width="2"/>
    <text x="40" y="${at(SY(-1) + 24)}" text-anchor="start" font-family="${MONO}" font-size="18" font-weight="900" fill="${PINK}">y = k</text>`;

export const SKETCH_K_EN = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 340" class="w-full h-full drop-shadow-md">
    ${plate(560, 340)}${SKETCH_BODY}${SKETCH_LABELS_EN}${K_LINE}
  </svg>`;

export const SKETCH_K_HE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 340" class="w-full h-full drop-shadow-md">
    ${plate(560, 340)}${SKETCH_BODY}${SKETCH_LABELS_HE}${K_LINE}
  </svg>`;
