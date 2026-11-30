// unit/src/data/Y12_MATH/U02/diagrams.js
// The pictures for Year 12 Maths Unit 2, Exponential Equations, e and ln, drawn after the
// Dashboard's Additional Maths 5B (POWER_POSITIVE, HALF_LIFE) with the words in English and
// Hebrew. Every <text> is written out literally; the helpers below emit paths only. Each
// picture opens on a white plate, so it reads on a light or a dark slide. To scale.
//
//   POWER_POSITIVE_EN / _HE   y = 2^x above the axis; y = 5 meets it, y = −2 never does
//   HALF_LIFE_EN / _HE        N = 80e^(−kt): 80, 40, 20, 10 every 6 days

const INK = '#1e293b';
const MUTED = '#64748b';
const TEAL = '#0e7490';
const RED = '#dc2626';
const GREEN = '#059669';
const AMBER = '#d97706';
const LINE = '#e2e8f0';
const FONT = "Inter, 'Segoe UI', system-ui, sans-serif";
const HEB = "Rubik, 'Segoe UI', Arial, sans-serif";
const MONO = "ui-monospace, 'Cascadia Mono', 'Consolas', monospace";

const plate = (w, h) => `<rect x="0" y="0" width="${w}" height="${h}" rx="14" fill="#ffffff"/>
    <rect x="0.75" y="0.75" width="${w - 1.5}" height="${h - 1.5}" rx="13" fill="none" stroke="${LINE}" stroke-width="1.5"/>`;

/** A curve y = f(x) from x0 to x1 as a path, in screen coordinates. */
function curve(f, x0, x1, X, Y, n = 120) {
  let d = '';
  for (let i = 0; i <= n; i += 1) {
    const x = x0 + ((x1 - x0) * i) / n;
    d += `${i ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(f(x)).toFixed(1)} `;
  }
  return d.trim();
}

// ---- y = 2ˣ stays above the axis. x from −4.5 to 3.6, y from −3.5 to 8.5.
const PX = (x) => 300 + 60 * x;
const PY = (y) => 250 - 26 * y;
const POWER_BODY = `
    <rect x="20" y="250" width="520" height="92" fill="#fef2f2"/>
    <line x1="20" y1="250" x2="536" y2="250" stroke="${INK}" stroke-width="2"/>
    <line x1="300" y1="24" x2="300" y2="344" stroke="${INK}" stroke-width="2"/>
    <path d="M540 250 l-10 -5 l0 10 z M300 18 l-5 10 l10 0 z" fill="${INK}"/>
    <line x1="20" y1="${PY(5)}" x2="536" y2="${PY(5)}" stroke="${GREEN}" stroke-width="2.5" stroke-dasharray="8 6"/>
    <line x1="20" y1="${PY(-2)}" x2="536" y2="${PY(-2)}" stroke="${RED}" stroke-width="2.5" stroke-dasharray="8 6"/>
    <path d="${curve((x) => 2 ** x, -4.5, 3, PX, PY)}" fill="none" stroke="${TEAL}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="${PX(Math.log2(5)).toFixed(1)}" cy="${PY(5)}" r="7" fill="${GREEN}" stroke="#ffffff" stroke-width="2.5"/>
    <circle cx="300" cy="${PY(1)}" r="5" fill="${TEAL}"/>
    <text x="290" y="${PY(1) - 6}" text-anchor="end" font-family="${MONO}" font-size="16" font-weight="900" fill="${TEAL}">1</text>
    <text x="528" y="272" text-anchor="end" font-family="${MONO}" font-size="18" font-style="italic" fill="${INK}">x</text>
    <text x="312" y="38" font-family="${MONO}" font-size="18" font-style="italic" fill="${INK}">y</text>
    <text x="408" y="50" font-family="${MONO}" font-size="22" font-weight="900" fill="${TEAL}">y = 2</text>
    <text x="476" y="38" font-family="${MONO}" font-size="15" font-weight="900" font-style="italic" fill="${TEAL}">x</text>
    <text x="32" y="${PY(5) - 9}" font-family="${MONO}" font-size="18" font-weight="900" fill="${GREEN}">y = 5</text>
    <text x="32" y="${PY(-2) - 9}" font-family="${MONO}" font-size="18" font-weight="900" fill="${RED}">y = −2</text>`;

export const POWER_POSITIVE_EN = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 360" class="w-full h-full drop-shadow-md">
    ${plate(560, 360)}${POWER_BODY}
    <text x="373" y="${PY(5) - 9}" text-anchor="middle" font-family="${FONT}" font-size="15" font-weight="bold" fill="${GREEN}">meets the curve</text>
    <text x="420" y="334" text-anchor="middle" font-family="${FONT}" font-size="15" font-weight="bold" fill="${RED}">no power of 2 is down here</text>
  </svg>`;

export const POWER_POSITIVE_HE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 360" class="w-full h-full drop-shadow-md">
    ${plate(560, 360)}${POWER_BODY}
    <text x="373" y="${PY(5) - 9}" text-anchor="middle" font-family="${HEB}" font-size="16" font-weight="bold" fill="${GREEN}">פוגש את העקומה</text>
    <text x="420" y="334" text-anchor="middle" font-family="${HEB}" font-size="16" font-weight="bold" fill="${RED}">אין כאן למטה אף חזקה של 2</text>
  </svg>`;

// ---- N = 80e^(−kt), half every 6 days. t from 0 to 20, N from 0 to 90.
const HX = (t) => 70 + 22 * t;
const HY = (n) => 290 - 2.8 * n;
const half = (t) => 80 * Math.exp((-Math.LN2 / 6) * t);
const HALF_BODY = `
    <line x1="70" y1="290" x2="530" y2="290" stroke="${INK}" stroke-width="2"/>
    <line x1="70" y1="296" x2="70" y2="26" stroke="${INK}" stroke-width="2"/>
    <path d="M536 290 l-10 -5 l0 10 z M70 20 l-5 10 l10 0 z" fill="${INK}"/>
    <path d="M70 ${HY(40)} L${HX(6)} ${HY(40)} L${HX(6)} 290 M70 ${HY(20)} L${HX(12)} ${HY(20)} L${HX(12)} 290 M70 ${HY(10)} L${HX(18)} ${HY(10)} L${HX(18)} 290" fill="none" stroke="${AMBER}" stroke-width="1.8" stroke-dasharray="5 5"/>
    <path d="${curve(half, 0, 19, HX, HY)}" fill="none" stroke="${TEAL}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="70" cy="${HY(80)}" r="6" fill="${TEAL}"/>
    <circle cx="${HX(6)}" cy="${HY(40)}" r="6" fill="${AMBER}"/>
    <circle cx="${HX(12)}" cy="${HY(20)}" r="6" fill="${AMBER}"/>
    <circle cx="${HX(18)}" cy="${HY(10)}" r="6" fill="${AMBER}"/>
    <text x="60" y="${HY(80) + 6}" text-anchor="end" font-family="${MONO}" font-size="17" font-weight="900" fill="${TEAL}">80</text>
    <text x="60" y="${HY(40) + 6}" text-anchor="end" font-family="${MONO}" font-size="17" font-weight="900" fill="${AMBER}">40</text>
    <text x="60" y="${HY(20) + 6}" text-anchor="end" font-family="${MONO}" font-size="17" font-weight="900" fill="${AMBER}">20</text>
    <text x="60" y="${HY(10) + 6}" text-anchor="end" font-family="${MONO}" font-size="17" font-weight="900" fill="${AMBER}">10</text>
    <text x="70" y="314" text-anchor="middle" font-family="${MONO}" font-size="17" font-weight="900" fill="${INK}">0</text>
    <text x="${HX(6)}" y="314" text-anchor="middle" font-family="${MONO}" font-size="17" font-weight="900" fill="${AMBER}">6</text>
    <text x="${HX(12)}" y="314" text-anchor="middle" font-family="${MONO}" font-size="17" font-weight="900" fill="${AMBER}">12</text>
    <text x="${HX(18)}" y="314" text-anchor="middle" font-family="${MONO}" font-size="17" font-weight="900" fill="${AMBER}">18</text>
    <text x="84" y="34" font-family="${MONO}" font-size="18" font-style="italic" fill="${INK}">N</text>
    <text x="300" y="80" font-family="${MONO}" font-size="21" font-weight="900" fill="${TEAL}">N = 80e</text>
    <text x="390" y="66" font-family="${MONO}" font-size="15" font-weight="900" font-style="italic" fill="${TEAL}">−kt</text>`;

export const HALF_LIFE_EN = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 350" class="w-full h-full drop-shadow-md">
    ${plate(560, 350)}${HALF_BODY}
    <text x="530" y="338" text-anchor="end" font-family="${FONT}" font-size="15" font-weight="bold" fill="${MUTED}">t (days)</text>
  </svg>`;

export const HALF_LIFE_HE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 350" class="w-full h-full drop-shadow-md">
    ${plate(560, 350)}${HALF_BODY}
    <text x="530" y="338" text-anchor="end" font-family="${HEB}" font-size="16" font-weight="bold" fill="${MUTED}">ימים</text>
    <text x="490" y="338" text-anchor="end" font-family="${MONO}" font-size="17" font-style="italic" fill="${MUTED}">t</text>
  </svg>`;
