// unit/src/data/Y12_MATH/U01/diagrams.js
// The pictures for Year 12 Maths Unit 1, Logarithms, redrawn from the Dashboard's
// Additional Maths 5A (TWO_FORMS, LOG_GRAPH) with the words in English and Hebrew.
// Every <text> is written out literally; the helpers below emit paths only. Each picture
// opens on a white plate, so it reads on a light or a dark slide.
//
//   TWO_FORMS_EN / _HE   2³ = 8 and log₂ 8 = 3: one fact, base / power / number
//   LOG_GRAPH            y = 2ˣ and y = log₂ x, mirror images in y = x, no point labels
//                        (the hotspot on slide 5 asks for the point every log passes through)

const INK = '#1e293b';
const MUTED = '#64748b';
const BLUE = '#2563eb';
const RED = '#dc2626';
const GREEN = '#059669';
const AMBER = '#d97706';
const CARD = '#f8fafc';
const LINE = '#e2e8f0';
const FONT = "Inter, 'Segoe UI', system-ui, sans-serif";
const HEB = "Rubik, 'Segoe UI', Arial, sans-serif";
const MONO = "ui-monospace, 'Cascadia Mono', 'Consolas', monospace";

const plate = (w, h) => `<rect x="0" y="0" width="${w}" height="${h}" rx="14" fill="#ffffff"/>
    <rect x="0.75" y="0.75" width="${w - 1.5}" height="${h - 1.5}" rx="13" fill="none" stroke="${LINE}" stroke-width="1.5"/>`;

// The two cards and the arrow between them: no words, so both languages share it.
const FORMS_BODY = `
    <rect x="20" y="20" width="270" height="200" rx="14" fill="${CARD}" stroke="${LINE}" stroke-width="1.5"/>
    <rect x="350" y="20" width="270" height="200" rx="14" fill="${CARD}" stroke="${LINE}" stroke-width="1.5"/>
    <text x="95" y="152" text-anchor="middle" font-family="${MONO}" font-size="60" font-weight="900" fill="${BLUE}">2</text>
    <text x="126" y="118" text-anchor="middle" font-family="${MONO}" font-size="34" font-weight="900" fill="${GREEN}">3</text>
    <text x="165" y="148" text-anchor="middle" font-family="${MONO}" font-size="48" font-weight="900" fill="${INK}">=</text>
    <text x="215" y="152" text-anchor="middle" font-family="${MONO}" font-size="60" font-weight="900" fill="${AMBER}">8</text>
    <text x="398" y="148" text-anchor="middle" font-family="${MONO}" font-size="42" font-weight="900" fill="${INK}">log</text>
    <text x="448" y="168" text-anchor="middle" font-family="${MONO}" font-size="28" font-weight="900" fill="${BLUE}">2</text>
    <text x="487" y="152" text-anchor="middle" font-family="${MONO}" font-size="60" font-weight="900" fill="${AMBER}">8</text>
    <text x="536" y="148" text-anchor="middle" font-family="${MONO}" font-size="48" font-weight="900" fill="${INK}">=</text>
    <text x="584" y="152" text-anchor="middle" font-family="${MONO}" font-size="60" font-weight="900" fill="${GREEN}">3</text>
    <path d="M302 126 L338 126" stroke="${INK}" stroke-width="2.5"/>
    <path d="M296 126 l10 -6 l0 12 z M344 126 l-10 -6 l0 12 z" fill="${INK}"/>`;

export const TWO_FORMS_EN = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 240" class="w-full h-full drop-shadow-md">
    ${plate(640, 240)}${FORMS_BODY}
    <text x="155" y="48" text-anchor="middle" font-family="${FONT}" font-size="13" font-weight="bold" fill="${MUTED}">EXPONENTIAL FORM</text>
    <text x="485" y="48" text-anchor="middle" font-family="${FONT}" font-size="13" font-weight="bold" fill="${MUTED}">LOG FORM</text>
    <text x="126" y="84" text-anchor="middle" font-family="${FONT}" font-size="14" font-weight="bold" fill="${GREEN}">power</text>
    <text x="215" y="84" text-anchor="middle" font-family="${FONT}" font-size="14" font-weight="bold" fill="${AMBER}">number</text>
    <text x="95" y="196" text-anchor="middle" font-family="${FONT}" font-size="14" font-weight="bold" fill="${BLUE}">base</text>
    <text x="487" y="84" text-anchor="middle" font-family="${FONT}" font-size="14" font-weight="bold" fill="${AMBER}">number</text>
    <text x="448" y="200" text-anchor="middle" font-family="${FONT}" font-size="14" font-weight="bold" fill="${BLUE}">base</text>
    <text x="584" y="200" text-anchor="middle" font-family="${FONT}" font-size="14" font-weight="bold" fill="${GREEN}">power</text>
  </svg>`;

export const TWO_FORMS_HE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 240" class="w-full h-full drop-shadow-md">
    ${plate(640, 240)}${FORMS_BODY}
    <text x="155" y="48" text-anchor="middle" font-family="${HEB}" font-size="15" font-weight="bold" fill="${MUTED}">צורת חזקה</text>
    <text x="485" y="48" text-anchor="middle" font-family="${HEB}" font-size="15" font-weight="bold" fill="${MUTED}">צורת לוג</text>
    <text x="126" y="84" text-anchor="middle" font-family="${HEB}" font-size="15" font-weight="bold" fill="${GREEN}">חזקה</text>
    <text x="215" y="84" text-anchor="middle" font-family="${HEB}" font-size="15" font-weight="bold" fill="${AMBER}">מספר</text>
    <text x="95" y="196" text-anchor="middle" font-family="${HEB}" font-size="15" font-weight="bold" fill="${BLUE}">בסיס</text>
    <text x="487" y="84" text-anchor="middle" font-family="${HEB}" font-size="15" font-weight="bold" fill="${AMBER}">מספר</text>
    <text x="448" y="200" text-anchor="middle" font-family="${HEB}" font-size="15" font-weight="bold" fill="${BLUE}">בסיס</text>
    <text x="584" y="200" text-anchor="middle" font-family="${HEB}" font-size="15" font-weight="bold" fill="${GREEN}">חזקה</text>
  </svg>`;

/* ------------------------------------------------------------ the graph */
// Origin (250, 230), 50 px a unit. Taps for the hotspot: (1, 0) is at (300, 230),
// (0, 1) at (250, 180), the origin at (250, 230), (2, 1) at (350, 180).
const G = { ox: 250, oy: 230, u: 50, yMin: -3.2, yMax: 4.2 };
const X = (x) => G.ox + x * G.u;
const Y = (y) => G.oy - y * G.u;

function curve(f, x0, x1, steps = 400) {
  let d = '';
  let pen = false;
  for (let i = 0; i <= steps; i += 1) {
    const x = x0 + ((x1 - x0) * i) / steps;
    const y = f(x);
    if (!Number.isFinite(y) || y < G.yMin || y > G.yMax) { pen = false; continue; }
    d += `${pen ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(y).toFixed(1)} `;
    pen = true;
  }
  return d.trim();
}

function lattice(x0, x1, y0, y1) {
  let d = '';
  for (let x = x0; x <= x1; x += 1) d += `M${X(x)} ${Y(y0)} L${X(x)} ${Y(y1)} `;
  for (let y = y0; y <= y1; y += 1) d += `M${X(x0)} ${Y(y)} L${X(x1)} ${Y(y)} `;
  return d.trim();
}

const log2 = (x) => Math.log(x) / Math.log(2);

export const LOG_GRAPH = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 400" class="w-full h-full drop-shadow-md">
    ${plate(560, 400)}
    <path d="${lattice(-4, 5, -3, 4)}" stroke="#eef2f7" stroke-width="1" fill="none"/>
    <line x1="30" y1="230" x2="545" y2="230" stroke="${INK}" stroke-width="1.8"/>
    <line x1="250" y1="392" x2="250" y2="14" stroke="${INK}" stroke-width="1.8"/>
    <path d="M545 230 l-9 -4.5 l0 9 z M250 14 l-4.5 9 l9 0 z" fill="${INK}"/>
    <line x1="90" y1="390" x2="460" y2="20" stroke="${MUTED}" stroke-width="2" stroke-dasharray="7 6"/>
    <path d="${curve((x) => 2 ** x, -4.2, 2.1)}" fill="none" stroke="${BLUE}" stroke-width="4" stroke-linecap="round"/>
    <path d="${curve(log2, 0.1, 5.8)}" fill="none" stroke="${RED}" stroke-width="4" stroke-linecap="round"/>
    <text x="230" y="60" text-anchor="end" font-family="${MONO}" font-size="16" font-weight="bold" fill="${BLUE}">y = 2^x</text>
    <text x="480" y="164" text-anchor="middle" font-family="${MONO}" font-size="16" font-weight="bold" fill="${RED}">y = log₂ x</text>
    <text x="468" y="32" font-family="${MONO}" font-size="14" font-weight="bold" fill="${MUTED}">y = x</text>
    <text x="536" y="250" font-family="${MONO}" font-size="14" font-style="italic" fill="${INK}">x</text>
    <text x="260" y="26" font-family="${MONO}" font-size="14" font-style="italic" fill="${INK}">y</text>
  </svg>`;
