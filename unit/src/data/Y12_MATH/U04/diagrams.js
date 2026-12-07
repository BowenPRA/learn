// unit/src/data/Y12_MATH/U04/diagrams.js
// The pictures for Year 12 Maths Unit 4, Integrals of Exponential and Log Functions
// (7 December 2026), with the words in English and Hebrew. Every <text> is written out
// literally; the helpers below emit paths and positions only. Each picture opens on a white
// plate, so it reads on a light or a dark slide. To scale.
//
//   LN_CURVE_EN / _HE     y = (ln x)/x: (1, 0), its maximum at x = e (unlabelled: the slide
//                         asks for it), the asymptotes x = 0 and y = 0
//   UNDER_EN / _HE        the area under y = eˣ from x = 0 to x = ln 4
//   BETWEEN_EN / _HE      the area between y = eˣ and y = e⁻ˣ from x = 0 to x = 1
//   TANGENT_EN / _HE      y = ln x, its tangent y = x/e through the origin, and the region
//                         between the curve, the tangent and the x-axis
//   VOLUME_EN / _HE       y = eˣ from 0 to 1 turned around the x-axis

const INK = '#1e293b';
const MUTED = '#64748b';
const TEAL = '#0f766e';
const BLUE = '#1d4ed8';
const PINK = '#be185d';
const AMBER = '#d97706';
const LINE = '#e2e8f0';
const FILL = '#14b8a6';
const FONT = "Inter, 'Segoe UI', system-ui, sans-serif";
const HEB = "Rubik, 'Segoe UI', Arial, sans-serif";
const MONO = "ui-monospace, 'Cascadia Mono', 'Consolas', monospace";

const plate = (w, h) => `<rect x="0" y="0" width="${w}" height="${h}" rx="14" fill="#ffffff"/>
    <rect x="0.75" y="0.75" width="${w - 1.5}" height="${h - 1.5}" rx="13" fill="none" stroke="${LINE}" stroke-width="1.5"/>`;

/** Points of y = f(x) from x0 to x1, in screen coordinates. */
function pts(f, x0, x1, X, Y, n = 160) {
  const out = [];
  for (let i = 0; i <= n; i += 1) {
    const x = x0 + ((x1 - x0) * i) / n;
    out.push([X(x), Y(f(x))]);
  }
  return out;
}
const at = (n) => n.toFixed(1);
const path = (p) => p.map(([x, y], i) => `${i ? 'L' : 'M'}${at(x)} ${at(y)}`).join(' ');
const curve = (f, x0, x1, X, Y, n) => path(pts(f, x0, x1, X, Y, n));
/** Axes through screen point (ox, oy), with arrowheads. */
const axes = (ox, oy, x0, x1, y0, y1) => `
    <line x1="${x0}" y1="${oy}" x2="${x1}" y2="${oy}" stroke="${INK}" stroke-width="2"/>
    <line x1="${ox}" y1="${y1}" x2="${ox}" y2="${y0}" stroke="${INK}" stroke-width="2"/>
    <path d="M${x1 + 4} ${oy} l-10 -5 l0 10 z M${ox} ${y0 - 6} l-5 10 l10 0 z" fill="${INK}"/>`;

// ---- y = (ln x)/x. x from −0.6 to 9.5, y from −1.6 to 0.6.
const lnx = (x) => Math.log(x) / x;
const LX = (x) => 40 + 52 * x;
const LY = (y) => 150 - 300 * y;
const LN_BODY = `
    ${axes(40, 150, 14, 530, 18, 334)}
    <line x1="${at(LX(1.6))}" y1="150" x2="526" y2="150" stroke="${AMBER}" stroke-width="5" stroke-dasharray="10 7" opacity="0.75"/>
    <line x1="40" y1="196" x2="40" y2="330" stroke="${AMBER}" stroke-width="5" stroke-dasharray="10 7" opacity="0.75"/>
    <path d="${curve(lnx, 0.665, 9.4, LX, LY, 260)}" fill="none" stroke="${TEAL}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="${at(LX(Math.E))}" cy="${at(LY(1 / Math.E))}" r="7" fill="${PINK}" stroke="#ffffff" stroke-width="2.5"/>
    <circle cx="${at(LX(1))}" cy="150" r="6" fill="${MUTED}" stroke="#ffffff" stroke-width="2"/>
    <text x="${at(LX(1) + 8)}" y="174" font-family="${MONO}" font-size="16" font-weight="900" fill="${MUTED}">(1, 0)</text>
    <text x="${at(LX(Math.E))}" y="174" text-anchor="middle" font-family="${MONO}" font-size="16" font-weight="900" fill="${PINK}">e</text>
    <line x1="${at(LX(Math.E))}" y1="${at(LY(1 / Math.E) + 9)}" x2="${at(LX(Math.E))}" y2="154" stroke="${PINK}" stroke-width="2" stroke-dasharray="4 4"/>
    <text x="520" y="140" text-anchor="end" font-family="${MONO}" font-size="18" font-style="italic" fill="${INK}">x</text>
    <text x="52" y="32" font-family="${MONO}" font-size="18" font-style="italic" fill="${INK}">y</text>
    <text x="330" y="108" font-family="${MONO}" font-size="20" font-weight="900" fill="${TEAL}">y = (ln x)/x</text>`;

export const LN_CURVE_EN = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 340" class="w-full h-full drop-shadow-md">
    ${plate(560, 340)}${LN_BODY}
    <text x="520" y="178" text-anchor="end" font-family="${FONT}" font-size="15" font-weight="bold" fill="${AMBER}">asymptote y = 0</text>
    <text x="92" y="318" font-family="${FONT}" font-size="15" font-weight="bold" fill="${AMBER}">asymptote x = 0</text>
  </svg>`;

export const LN_CURVE_HE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 340" class="w-full h-full drop-shadow-md">
    ${plate(560, 340)}${LN_BODY}
    <text x="520" y="178" text-anchor="end" font-family="${HEB}" font-size="16" font-weight="bold" fill="${AMBER}">אסימפטוטה y = 0</text>
    <text x="92" y="318" font-family="${HEB}" font-size="16" font-weight="bold" fill="${AMBER}">אסימפטוטה x = 0</text>
  </svg>`;

// ---- The area under y = eˣ from 0 to ln 4. x from −1.2 to 2.1, y from −0.4 to 4.9.
const UX = (x) => 200 + 150 * x;
const UY = (y) => 300 - 58 * y;
const L4 = Math.log(4);
const UNDER_REGION = `${path([[UX(0), UY(0)], ...pts(Math.exp, 0, L4, UX, UY, 80), [UX(L4), UY(0)]])} Z`;
const UNDER_BODY = `
    ${axes(200, 300, 18, 530, 18, 330)}
    <path d="${UNDER_REGION}" fill="${FILL}" fill-opacity="0.28" stroke="none"/>
    <line x1="${at(UX(L4))}" y1="300" x2="${at(UX(L4))}" y2="${at(UY(4) - 18)}" stroke="${PINK}" stroke-width="2.5" stroke-dasharray="8 5"/>
    <path d="${curve(Math.exp, -1.25, Math.log(4.85), UX, UY)}" fill="none" stroke="${TEAL}" stroke-width="4" stroke-linecap="round"/>
    <text x="${at(UX(L4))}" y="322" text-anchor="middle" font-family="${MONO}" font-size="16" font-weight="900" fill="${PINK}">ln 4</text>
    <text x="192" y="322" text-anchor="end" font-family="${MONO}" font-size="16" font-weight="900" fill="${MUTED}">0</text>
    <text x="300" y="262" text-anchor="middle" font-family="${MONO}" font-size="26" font-weight="900" fill="${TEAL}">S</text>
    <text x="520" y="290" text-anchor="end" font-family="${MONO}" font-size="18" font-style="italic" fill="${INK}">x</text>
    <text x="212" y="32" font-family="${MONO}" font-size="18" font-style="italic" fill="${INK}">y</text>
    <text x="${at(UX(Math.log(4.85)) + 10)}" y="44" font-family="${MONO}" font-size="20" font-weight="900" fill="${TEAL}">y = eˣ</text>`;

export const UNDER_EN = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 340" class="w-full h-full drop-shadow-md">
    ${plate(560, 340)}${UNDER_BODY}
    <text x="${at(UX(L4) + 10)}" y="${at(UY(4) - 6)}" font-family="${FONT}" font-size="15" font-weight="bold" fill="${PINK}">x = ln 4</text>
  </svg>`;

export const UNDER_HE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 340" class="w-full h-full drop-shadow-md">
    ${plate(560, 340)}${UNDER_BODY}
    <text x="${at(UX(L4) + 10)}" y="${at(UY(4) - 6)}" font-family="${MONO}" font-size="15" font-weight="bold" fill="${PINK}">x = ln 4</text>
  </svg>`;

// ---- Between y = eˣ and y = e⁻ˣ from 0 to 1. x from −1.4 to 1.9, y from −0.3 to 3.9.
const BX = (x) => 230 + 150 * x;
const BY = (y) => 300 - 70 * y;
const emx = (x) => Math.exp(-x);
const BETWEEN_REGION = `${path([...pts(Math.exp, 0, 1, BX, BY, 60), ...pts(emx, 1, 0, BX, BY, 60)])} Z`;
const BETWEEN_BODY = `
    ${axes(230, 300, 18, 530, 18, 330)}
    <path d="${BETWEEN_REGION}" fill="${FILL}" fill-opacity="0.28" stroke="none"/>
    <line x1="${at(BX(1))}" y1="300" x2="${at(BX(1))}" y2="64" stroke="${PINK}" stroke-width="2.5" stroke-dasharray="8 5"/>
    <path d="${curve(emx, -Math.log(3.9), 1.85, BX, BY)}" fill="none" stroke="${BLUE}" stroke-width="4" stroke-linecap="round"/>
    <path d="${curve(Math.exp, -1.4, Math.log(3.9), BX, BY)}" fill="none" stroke="${TEAL}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="230" cy="${at(BY(1))}" r="6" fill="${MUTED}" stroke="#ffffff" stroke-width="2"/>
    <text x="${at(BX(1))}" y="322" text-anchor="middle" font-family="${MONO}" font-size="16" font-weight="900" fill="${PINK}">1</text>
    <text x="222" y="322" text-anchor="end" font-family="${MONO}" font-size="16" font-weight="900" fill="${MUTED}">0</text>
    <text x="${at(BX(1) + 8)}" y="60" font-family="${MONO}" font-size="16" font-weight="900" fill="${PINK}">x = 1</text>
    <text x="326" y="222" text-anchor="middle" font-family="${MONO}" font-size="24" font-weight="900" fill="${TEAL}">S</text>
    <text x="520" y="290" text-anchor="end" font-family="${MONO}" font-size="18" font-style="italic" fill="${INK}">x</text>
    <text x="242" y="32" font-family="${MONO}" font-size="18" font-style="italic" fill="${INK}">y</text>
    <text x="${at(BX(Math.log(3.9)) + 10)}" y="44" font-family="${MONO}" font-size="20" font-weight="900" fill="${TEAL}">y = eˣ</text>
    <text x="${at(BX(-Math.log(3.9)) - 10)}" y="44" text-anchor="end" font-family="${MONO}" font-size="20" font-weight="900" fill="${BLUE}">y = e⁻ˣ</text>`;

export const BETWEEN_EN = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 340" class="w-full h-full drop-shadow-md">
    ${plate(560, 340)}${BETWEEN_BODY}
  </svg>`;

export const BETWEEN_HE = BETWEEN_EN;

// ---- y = ln x and its tangent y = x/e through the origin. x from −0.3 to 4.6, y from −1.05 to 1.6.
const TX = (x) => 40 + 105 * x;
const TY = (y) => 210 - 115 * y;
const E = Math.E;
const TAN_REGION = `${path([[TX(0), TY(0)], [TX(E), TY(1)], ...pts(Math.log, E, 1, TX, TY, 80), [TX(1), TY(0)]])} Z`;
const TANGENT_BODY = `
    ${axes(40, 210, 14, 530, 18, 334)}
    <path d="${TAN_REGION}" fill="${FILL}" fill-opacity="0.28" stroke="none"/>
    <line x1="${at(TX(-0.2))}" y1="${at(TY(-0.2 / E))}" x2="${at(TX(4.25))}" y2="${at(TY(4.25 / E))}" stroke="${PINK}" stroke-width="3" stroke-dasharray="9 6"/>
    <path d="${curve(Math.log, 0.35, 4.6, TX, TY, 200)}" fill="none" stroke="${TEAL}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="${at(TX(E))}" cy="${at(TY(1))}" r="7" fill="${PINK}" stroke="#ffffff" stroke-width="2.5"/>
    <circle cx="40" cy="210" r="5" fill="${MUTED}" stroke="#ffffff" stroke-width="2"/>
    <text x="${at(TX(1))}" y="232" text-anchor="middle" font-family="${MONO}" font-size="16" font-weight="900" fill="${MUTED}">1</text>
    <text x="${at(TX(E))}" y="232" text-anchor="middle" font-family="${MONO}" font-size="16" font-weight="900" fill="${MUTED}">e</text>
    <text x="${at(TX(E) - 14)}" y="${at(TY(1) - 14)}" text-anchor="end" font-family="${MONO}" font-size="16" font-weight="900" fill="${PINK}">(e, 1)</text>
    <text x="152" y="200" text-anchor="middle" font-family="${MONO}" font-size="20" font-weight="900" fill="${TEAL}">S</text>
    <text x="520" y="200" text-anchor="end" font-family="${MONO}" font-size="18" font-style="italic" fill="${INK}">x</text>
    <text x="52" y="32" font-family="${MONO}" font-size="18" font-style="italic" fill="${INK}">y</text>
    <text x="446" y="92" font-family="${MONO}" font-size="20" font-weight="900" fill="${TEAL}">y = ln x</text>
    <text x="120" y="112" font-family="${MONO}" font-size="20" font-weight="900" fill="${PINK}">y = x/e</text>`;

export const TANGENT_EN = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 340" class="w-full h-full drop-shadow-md">
    ${plate(560, 340)}${TANGENT_BODY}
    <text x="120" y="134" font-family="${FONT}" font-size="15" font-weight="bold" fill="${PINK}">the tangent</text>
  </svg>`;

export const TANGENT_HE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 340" class="w-full h-full drop-shadow-md">
    ${plate(560, 340)}${TANGENT_BODY}
    <text x="120" y="134" font-family="${HEB}" font-size="16" font-weight="bold" fill="${PINK}">המשיק</text>
  </svg>`;

// ---- y = eˣ from 0 to 1 turned around the x-axis. x from −0.33 to 1.3, y from −2.75 to 2.75.
const VX = (x) => 140 + 300 * x;
const VY = (y) => 170 - 50 * y;
const top = pts(Math.exp, 0, 1, VX, VY, 80);
const bottom = pts((x) => -Math.exp(x), 1, 0, VX, VY, 80);
const SOLID = `${path([...top, ...bottom])} Z`;
const VOLUME_BODY = `
    <line x1="30" y1="170" x2="536" y2="170" stroke="${INK}" stroke-width="2"/>
    <path d="M540 170 l-10 -5 l0 10 z" fill="${INK}"/>
    <line x1="140" y1="320" x2="140" y2="22" stroke="${INK}" stroke-width="2"/>
    <path d="M140 16 l-5 10 l10 0 z" fill="${INK}"/>
    <path d="${SOLID}" fill="${FILL}" fill-opacity="0.22" stroke="none"/>
    <ellipse cx="140" cy="170" rx="12" ry="50" fill="none" stroke="${TEAL}" stroke-width="2" stroke-dasharray="6 5"/>
    <ellipse cx="440" cy="170" rx="34" ry="${at(50 * E)}" fill="${FILL}" fill-opacity="0.12" stroke="${TEAL}" stroke-width="2.5"/>
    <path d="${path(bottom)}" fill="none" stroke="${TEAL}" stroke-width="2.5" stroke-dasharray="8 6"/>
    <path d="${path(top)}" fill="none" stroke="${TEAL}" stroke-width="4" stroke-linecap="round"/>
    <path d="M510 136 A 14 34 0 1 1 510 204" fill="none" stroke="${PINK}" stroke-width="2.5"/>
    <path d="M510 204 l-9 -2 l5 -8 z" fill="${PINK}"/>
    <text x="140" y="246" text-anchor="middle" font-family="${MONO}" font-size="16" font-weight="900" fill="${MUTED}">0</text>
    <text x="440" y="328" text-anchor="middle" font-family="${MONO}" font-size="16" font-weight="900" fill="${MUTED}">1</text>
    <text x="554" y="160" text-anchor="end" font-family="${MONO}" font-size="18" font-style="italic" fill="${INK}">x</text>
    <text x="152" y="32" font-family="${MONO}" font-size="18" font-style="italic" fill="${INK}">y</text>
    <text x="250" y="64" font-family="${MONO}" font-size="20" font-weight="900" fill="${TEAL}">y = eˣ</text>`;

export const VOLUME_EN = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 340" class="w-full h-full drop-shadow-md">
    ${plate(560, 340)}${VOLUME_BODY}
    <text x="516" y="234" text-anchor="middle" font-family="${FONT}" font-size="14" font-weight="bold" fill="${PINK}">around</text>
    <text x="516" y="252" text-anchor="middle" font-family="${FONT}" font-size="14" font-weight="bold" fill="${PINK}">the x-axis</text>
  </svg>`;

export const VOLUME_HE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 340" class="w-full h-full drop-shadow-md">
    ${plate(560, 340)}${VOLUME_BODY}
    <text x="516" y="234" text-anchor="middle" font-family="${HEB}" font-size="15" font-weight="bold" fill="${PINK}">סביב</text>
    <text x="516" y="252" text-anchor="middle" font-family="${HEB}" font-size="15" font-weight="bold" fill="${PINK}">ציר x</text>
  </svg>`;
