// unit/src/data/ADD_MATH/U02/diagrams.js
// The pictures for Additional Maths Unit 2, Exponential Equations, Graphs and Straight Lines.
// POWER_POSITIVE and HALF_LIFE are Year 12 Maths 2's (after the Dashboard's Additional Maths
// 5B), in English; EXP_GRAPH, LN_GRAPH and LINE_READ are new (Cambridge IGCSE Additional
// Maths 0606 6.1 and 7.4). Every <text> is written out literally; the helpers below emit
// paths only. Each picture opens on a white plate, so it reads on a light or a dark slide.
// To scale.
//
//   POWER_POSITIVE_EN   y = 2^x above the axis; y = 5 meets it, y = −2 never does
//   HALF_LIFE_EN        N = 80e^(−kt): 80, 40, 20, 10 every 6 days
//   EXP_GRAPH           y = 2eˣ − 6: asymptote y = −6, (0, −4), (ln 3, 0)
//   LN_GRAPH            y = 2 ln(x + 3): asymptote x = −3, (−2, 0), (0, 2 ln 3)
//   LINE_READ           lg y against lg x through (1, 2.5) and (3, 3.9), the intercept c

const INK = '#1e293b';
const MUTED = '#64748b';
const TEAL = '#0e7490';
const RED = '#dc2626';
const GREEN = '#059669';
const AMBER = '#d97706';
const LINE = '#e2e8f0';
const FONT = "Inter, 'Segoe UI', system-ui, sans-serif";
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



// ---- y = 2eˣ − 6. x from −4 to 2, y from −8 to 6.
const EX = (x) => 40 + 80 * (x + 4);
const EY = (y) => 30 + 22 * (6 - y);
export const EXP_GRAPH = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 360" class="w-full h-full drop-shadow-md">
    ${plate(560, 360)}
    <line x1="24" y1="${EY(0)}" x2="536" y2="${EY(0)}" stroke="${INK}" stroke-width="2"/>
    <line x1="${EX(0)}" y1="344" x2="${EX(0)}" y2="22" stroke="${INK}" stroke-width="2"/>
    <path d="M540 ${EY(0)} l-10 -5 l0 10 z M${EX(0)} 16 l-5 10 l10 0 z" fill="${INK}"/>
    <line x1="24" y1="${EY(-6)}" x2="536" y2="${EY(-6)}" stroke="${AMBER}" stroke-width="2.5" stroke-dasharray="8 6"/>
    <path d="${curve((x) => 2 * Math.exp(x) - 6, -4, Math.log(6), EX, EY)}" fill="none" stroke="${TEAL}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="${EX(0)}" cy="${EY(-4)}" r="7" fill="${TEAL}" stroke="#ffffff" stroke-width="2.5"/>
    <circle cx="${EX(Math.log(3)).toFixed(1)}" cy="${EY(0)}" r="7" fill="${TEAL}" stroke="#ffffff" stroke-width="2.5"/>
    <text x="${EX(0) - 12}" y="${EY(-4) - 12}" text-anchor="end" font-family="${MONO}" font-size="17" font-weight="900" fill="${TEAL}">(0, −4)</text>
    <text x="${(EX(Math.log(3)) + 12).toFixed(1)}" y="${EY(0) + 24}" font-family="${MONO}" font-size="17" font-weight="900" fill="${TEAL}">(ln 3, 0)</text>
    <text x="40" y="${EY(-6) - 10}" font-family="${MONO}" font-size="18" font-weight="900" fill="${AMBER}">y = −6</text>
    <text x="80" y="60" font-family="${MONO}" font-size="22" font-weight="900" fill="${TEAL}">y = 2e</text>
    <text x="160" y="47" font-family="${MONO}" font-size="15" font-weight="900" font-style="italic" fill="${TEAL}">x</text>
    <text x="174" y="60" font-family="${MONO}" font-size="22" font-weight="900" fill="${TEAL}">− 6</text>
    <text x="528" y="${EY(0) - 10}" text-anchor="end" font-family="${MONO}" font-size="18" font-style="italic" fill="${INK}">x</text>
    <text x="${EX(0) + 12}" y="36" font-family="${MONO}" font-size="18" font-style="italic" fill="${INK}">y</text>
  </svg>`;

// ---- y = 2 ln(x + 3). x from −4 to 5, y from −6 to 6.
const LX = (x) => 40 + 52 * (x + 4);
const LY = (y) => 30 + 25 * (6 - y);
export const LN_GRAPH = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 360" class="w-full h-full drop-shadow-md">
    ${plate(560, 360)}
    <line x1="24" y1="${LY(0)}" x2="536" y2="${LY(0)}" stroke="${INK}" stroke-width="2"/>
    <line x1="${LX(0)}" y1="344" x2="${LX(0)}" y2="22" stroke="${INK}" stroke-width="2"/>
    <path d="M540 ${LY(0)} l-10 -5 l0 10 z M${LX(0)} 16 l-5 10 l10 0 z" fill="${INK}"/>
    <line x1="${LX(-3)}" y1="24" x2="${LX(-3)}" y2="344" stroke="${AMBER}" stroke-width="2.5" stroke-dasharray="8 6"/>
    <path d="${curve((x) => 2 * Math.log(x + 3), -3 + Math.exp(-3), 5, LX, LY, 200)}" fill="none" stroke="${TEAL}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="${LX(-2)}" cy="${LY(0)}" r="7" fill="${TEAL}" stroke="#ffffff" stroke-width="2.5"/>
    <circle cx="${LX(0)}" cy="${LY(2 * Math.log(3)).toFixed(1)}" r="7" fill="${TEAL}" stroke="#ffffff" stroke-width="2.5"/>
    <text x="${LX(-2) + 10}" y="${LY(0) + 26}" font-family="${MONO}" font-size="17" font-weight="900" fill="${TEAL}">(−2, 0)</text>
    <text x="${LX(0) + 12}" y="${(LY(2 * Math.log(3)) + 24).toFixed(1)}" font-family="${MONO}" font-size="17" font-weight="900" fill="${TEAL}">(0, 2 ln 3)</text>
    <text x="${LX(-3) + 10}" y="36" font-family="${MONO}" font-size="18" font-weight="900" fill="${AMBER}">x = −3</text>
    <text x="300" y="60" font-family="${MONO}" font-size="22" font-weight="900" fill="${TEAL}">y = 2 ln(x + 3)</text>
    <text x="528" y="${LY(0) - 10}" text-anchor="end" font-family="${MONO}" font-size="18" font-style="italic" fill="${INK}">x</text>
    <text x="${LX(0) + 12}" y="36" font-family="${MONO}" font-size="18" font-style="italic" fill="${INK}">y</text>
  </svg>`;

// ---- lg y against lg x: a line through (1, 2.5) and (3, 3.9); gradient 0.7, intercept 1.8.
const RX = (x) => 70 + 110 * x;
const RY = (y) => 320 - 64 * y;
export const LINE_READ = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 350" class="w-full h-full drop-shadow-md">
    ${plate(560, 350)}
    <line x1="70" y1="${RY(0)}" x2="536" y2="${RY(0)}" stroke="${INK}" stroke-width="2"/>
    <line x1="70" y1="${RY(0)}" x2="70" y2="22" stroke="${INK}" stroke-width="2"/>
    <path d="M540 ${RY(0)} l-10 -5 l0 10 z M70 16 l-5 10 l10 0 z" fill="${INK}"/>
    <line x1="${RX(0)}" y1="${RY(1.8)}" x2="${RX(4.1)}" y2="${RY(1.8 + 0.7 * 4.1)}" stroke="${TEAL}" stroke-width="4" stroke-linecap="round"/>
    <path d="M${RX(1)} ${RY(2.5)} L${RX(3)} ${RY(2.5)} L${RX(3)} ${RY(3.9)}" fill="none" stroke="${AMBER}" stroke-width="2" stroke-dasharray="6 5"/>
    <circle cx="${RX(1)}" cy="${RY(2.5)}" r="7" fill="${AMBER}" stroke="#ffffff" stroke-width="2.5"/>
    <circle cx="${RX(3)}" cy="${RY(3.9)}" r="7" fill="${AMBER}" stroke="#ffffff" stroke-width="2.5"/>
    <circle cx="70" cy="${RY(1.8)}" r="7" fill="${TEAL}" stroke="#ffffff" stroke-width="2.5"/>
    <text x="${RX(1) - 8}" y="${RY(2.5) - 14}" text-anchor="end" font-family="${MONO}" font-size="17" font-weight="900" fill="${AMBER}">(1, 2.5)</text>
    <text x="${RX(3) - 12}" y="${RY(3.9) - 8}" text-anchor="end" font-family="${MONO}" font-size="17" font-weight="900" fill="${AMBER}">(3, 3.9)</text>
    <text x="${RX(2)}" y="${RY(2.5) + 24}" text-anchor="middle" font-family="${MONO}" font-size="16" font-weight="900" fill="${AMBER}">run 2</text>
    <text x="${RX(3) + 12}" y="${RY(3.2) + 6}" font-family="${MONO}" font-size="16" font-weight="900" fill="${AMBER}">rise 1.4</text>
    <text x="84" y="${RY(1.8) + 26}" font-family="${MONO}" font-size="17" font-weight="900" fill="${TEAL}">c</text>
    <text x="530" y="${RY(0) - 10}" text-anchor="end" font-family="${MONO}" font-size="17" font-weight="900" font-style="italic" fill="${MUTED}">lg x</text>
    <text x="82" y="36" font-family="${MONO}" font-size="17" font-weight="900" font-style="italic" fill="${MUTED}">lg y</text>
  </svg>`;
