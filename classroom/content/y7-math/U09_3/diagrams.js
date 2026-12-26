// content/y7-math/U09_3/diagrams.js
// The still pictures of 9.3: three with no words for slide 2, and the three beside the written
// panels. Label <text> is written out in full, so svg-audit can measure it.
import { FONT, INK, ORANGE, BLUE, PURPLE } from '../U09_1/art.js'

const box = (x, y, w, h, fill = '#ffffff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="#64748b" stroke-width="4"/>`
const down = (x, y, h, c = BLUE) => `<path d="M ${x} ${y} V ${y + h} M ${x - 12} ${y + h - 14} L ${x} ${y + h} L ${x + 12} ${y + h - 14}" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`
const HEAD = '#e2e8f0', LIT = '#fdf1e6'

export const DIAGRAMS = {
  // ── slide 2: no words ────────────────────────────────────────────────────
  PIC_POSITION: `<svg viewBox="0 0 360 300" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <rect width="360" height="300" rx="16" fill="#ffffff"/>
    ${box(24, 34, 104, 76, HEAD)}${box(128, 34, 104, 76, HEAD)}${box(232, 34, 104, 76, HEAD)}
    ${down(76, 122, 62)}${down(180, 122, 62)}${down(284, 122, 62)}
    ${box(24, 196, 104, 76)}${box(128, 196, 104, 76)}${box(232, 196, 104, 76)}
    <text x="76" y="88" font-family="${FONT}" font-size="46" font-weight="900" fill="${INK}" text-anchor="middle">1</text>
    <text x="180" y="88" font-family="${FONT}" font-size="46" font-weight="900" fill="${INK}" text-anchor="middle">2</text>
    <text x="284" y="88" font-family="${FONT}" font-size="46" font-weight="900" fill="${INK}" text-anchor="middle">3</text>
    <text x="76" y="250" font-family="${FONT}" font-size="46" font-weight="900" fill="${BLUE}" text-anchor="middle">6</text>
    <text x="180" y="250" font-family="${FONT}" font-size="46" font-weight="900" fill="${BLUE}" text-anchor="middle">12</text>
    <text x="284" y="250" font-family="${FONT}" font-size="46" font-weight="900" fill="${BLUE}" text-anchor="middle">18</text>
  </svg>`,
  PIC_N: `<svg viewBox="0 0 360 300" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <rect width="360" height="300" rx="16" fill="#ffffff"/>
    ${box(128, 34, 104, 76, LIT)}${down(180, 122, 62, ORANGE)}${box(100, 196, 160, 80)}
    <text x="180" y="89" font-family="Georgia, serif" font-style="italic" font-size="58" font-weight="700" fill="#a8490a" text-anchor="middle">n</text>
    <text x="156" y="254" font-family="${FONT}" font-size="54" font-weight="900" fill="${INK}" text-anchor="middle">6</text>
    <text x="198" y="254" font-family="Georgia, serif" font-style="italic" font-size="62" font-weight="700" fill="#a8490a" text-anchor="middle">n</text>
  </svg>`,
  PIC_FAR: `<svg viewBox="0 0 360 300" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <rect width="360" height="300" rx="16" fill="#ffffff"/>
    ${box(18, 176, 70, 62, HEAD)}${box(88, 176, 70, 62, HEAD)}${box(234, 168, 110, 78, HEAD)}
    <path d="M 172 207 H 222" stroke="#94a3b8" stroke-width="9" stroke-dasharray="1 19" stroke-linecap="round"/>
    <path d="M 53 162 C 70 34 250 24 286 146 M 266 128 L 287 150 L 300 122" fill="none" stroke="${PURPLE}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="53" y="221" font-family="${FONT}" font-size="38" font-weight="900" fill="${INK}" text-anchor="middle">1</text>
    <text x="123" y="221" font-family="${FONT}" font-size="38" font-weight="900" fill="${INK}" text-anchor="middle">2</text>
    <text x="289" y="223" font-family="${FONT}" font-size="46" font-weight="900" fill="${INK}" text-anchor="middle">100</text>
  </svg>`,

  // ── slide 4 ──────────────────────────────────────────────────────────────
  POSITION: `<svg viewBox="0 0 800 620" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <rect width="800" height="620" rx="16" fill="#ffffff"/>
    ${box(14, 60, 262, 122, HEAD)}${box(276, 60, 127, 122, HEAD)}${box(403, 60, 127, 122, HEAD)}${box(530, 60, 127, 122, HEAD)}${box(657, 60, 127, 122, HEAD)}
    ${box(14, 376, 262, 122, HEAD)}${box(276, 376, 127, 122)}${box(403, 376, 127, 122)}${box(530, 376, 127, 122)}${box(657, 376, 127, 122)}
    ${down(302, 196, 164)}${down(429, 196, 164)}${down(556, 196, 164)}${down(683, 196, 164)}
    <text x="145" y="112" font-family="${FONT}" font-size="42" font-weight="900" fill="${INK}" text-anchor="middle">position</text>
    <text x="145" y="158" font-family="${FONT}" font-size="42" font-weight="900" fill="${INK}" text-anchor="middle">number</text>
    <text x="145" y="452" font-family="${FONT}" font-size="46" font-weight="900" fill="${INK}" text-anchor="middle">term</text>
    <text x="339" y="144" font-family="${FONT}" font-size="66" font-weight="900" fill="${INK}" text-anchor="middle">1</text>
    <text x="466" y="144" font-family="${FONT}" font-size="66" font-weight="900" fill="${INK}" text-anchor="middle">2</text>
    <text x="593" y="144" font-family="${FONT}" font-size="66" font-weight="900" fill="${INK}" text-anchor="middle">3</text>
    <text x="720" y="144" font-family="${FONT}" font-size="66" font-weight="900" fill="${INK}" text-anchor="middle">4</text>
    <text x="352" y="294" font-family="${FONT}" font-size="42" font-weight="900" fill="${BLUE}" text-anchor="middle">× 6</text>
    <text x="479" y="294" font-family="${FONT}" font-size="42" font-weight="900" fill="${BLUE}" text-anchor="middle">× 6</text>
    <text x="606" y="294" font-family="${FONT}" font-size="42" font-weight="900" fill="${BLUE}" text-anchor="middle">× 6</text>
    <text x="733" y="294" font-family="${FONT}" font-size="42" font-weight="900" fill="${BLUE}" text-anchor="middle">× 6</text>
    <text x="339" y="460" font-family="${FONT}" font-size="66" font-weight="900" fill="${BLUE}" text-anchor="middle">6</text>
    <text x="466" y="460" font-family="${FONT}" font-size="66" font-weight="900" fill="${BLUE}" text-anchor="middle">12</text>
    <text x="593" y="460" font-family="${FONT}" font-size="66" font-weight="900" fill="${BLUE}" text-anchor="middle">18</text>
    <text x="720" y="460" font-family="${FONT}" font-size="66" font-weight="900" fill="${BLUE}" text-anchor="middle">24</text>
    <text x="400" y="574" font-family="${FONT}" font-size="42" font-weight="900" fill="${BLUE}" text-anchor="middle">term = 6 × position number</text>
  </svg>`,

  // ── slide 6 ──────────────────────────────────────────────────────────────
  NTH: `<svg viewBox="0 0 800 620" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <rect width="800" height="620" rx="16" fill="#ffffff"/>
    ${box(14, 60, 240, 112, HEAD)}${box(254, 60, 112, 112, HEAD)}${box(366, 60, 112, 112, HEAD)}${box(478, 60, 112, 112, HEAD)}${box(590, 60, 70, 112, HEAD)}${box(660, 60, 124, 112, LIT)}
    ${box(14, 172, 240, 112, HEAD)}${box(254, 172, 112, 112)}${box(366, 172, 112, 112)}${box(478, 172, 112, 112)}${box(590, 172, 70, 112)}${box(660, 172, 124, 112, LIT)}
    <text x="134" y="108" font-family="${FONT}" font-size="39" font-weight="900" fill="${INK}" text-anchor="middle">position</text>
    <text x="134" y="150" font-family="${FONT}" font-size="39" font-weight="900" fill="${INK}" text-anchor="middle">number</text>
    <text x="134" y="243" font-family="${FONT}" font-size="42" font-weight="900" fill="${INK}" text-anchor="middle">term</text>
    <text x="310" y="137" font-family="${FONT}" font-size="58" font-weight="900" fill="${INK}" text-anchor="middle">1</text>
    <text x="422" y="137" font-family="${FONT}" font-size="58" font-weight="900" fill="${INK}" text-anchor="middle">2</text>
    <text x="534" y="137" font-family="${FONT}" font-size="58" font-weight="900" fill="${INK}" text-anchor="middle">3</text>
    <text x="625" y="130" font-family="${FONT}" font-size="50" font-weight="900" fill="#64748b" text-anchor="middle">…</text>
    <text x="722" y="135" font-family="Georgia, serif" font-style="italic" font-size="68" font-weight="700" fill="#a8490a" text-anchor="middle">n</text>
    <text x="310" y="249" font-family="${FONT}" font-size="58" font-weight="900" fill="${BLUE}" text-anchor="middle">6</text>
    <text x="422" y="249" font-family="${FONT}" font-size="58" font-weight="900" fill="${BLUE}" text-anchor="middle">12</text>
    <text x="534" y="249" font-family="${FONT}" font-size="58" font-weight="900" fill="${BLUE}" text-anchor="middle">18</text>
    <text x="625" y="242" font-family="${FONT}" font-size="50" font-weight="900" fill="#64748b" text-anchor="middle">…</text>
    <text x="701" y="248" font-family="${FONT}" font-size="58" font-weight="900" fill="#a8490a" text-anchor="middle">6</text>
    <text x="744" y="248" font-family="Georgia, serif" font-style="italic" font-size="66" font-weight="700" fill="#a8490a" text-anchor="middle">n</text>
    <text x="60" y="404" font-family="${FONT}" font-size="78" font-weight="900" fill="${INK}">6</text>
    <text x="116" y="404" font-family="Georgia, serif" font-style="italic" font-size="88" font-weight="700" fill="#a8490a">n</text>
    <text x="226" y="402" font-family="${FONT}" font-size="50" font-weight="900" fill="${INK}">means 6 ×</text>
    <text x="494" y="402" font-family="Georgia, serif" font-style="italic" font-size="56" font-weight="700" fill="#a8490a">n</text>
    <text x="60" y="508" font-family="Georgia, serif" font-style="italic" font-size="88" font-weight="700" fill="#a8490a">n</text>
    <text x="124" y="508" font-family="${FONT}" font-size="70" font-weight="900" fill="${INK}">th</text>
    <text x="226" y="506" font-family="${FONT}" font-size="50" font-weight="900" fill="${INK}">like 4th, 5th, 6th</text>
    <text x="226" y="576" font-family="${FONT}" font-size="39" font-weight="900" fill="${PURPLE}">say “enth”, like “tenth”</text>
  </svg>`,

  // ── slide 12 ─────────────────────────────────────────────────────────────
  ANY: `<svg viewBox="0 0 800 620" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <rect width="800" height="620" rx="16" fill="#ffffff"/>
    <text x="142" y="140" font-family="Georgia, serif" font-style="italic" font-size="66" font-weight="700" fill="#a8490a" text-anchor="end">n</text>
    <text x="143" y="140" font-family="${FONT}" font-size="54" font-weight="900" fill="#475569">th term =</text>
    <rect x="422" y="64" width="104" height="104" rx="16" fill="${LIT}" stroke="${ORANGE}" stroke-width="6"/>
    <text x="474" y="139" font-family="Georgia, serif" font-style="italic" font-size="78" font-weight="700" fill="#a8490a" text-anchor="middle">n</text>
    <text x="572" y="140" font-family="${FONT}" font-size="70" font-weight="900" fill="${INK}">+ 12</text>
    <path d="M 108 180 V 288 M 90 269 L 108 290 L 126 269 M 474 186 V 262 M 456 243 L 474 264 L 492 243" fill="none" stroke="${ORANGE}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="142" y="366" font-family="${FONT}" font-size="54" font-weight="900" fill="#a8490a" text-anchor="end">100</text>
    <text x="143" y="366" font-family="${FONT}" font-size="54" font-weight="900" fill="#475569">th term =</text>
    <rect x="410" y="286" width="146" height="112" rx="16" fill="${LIT}" stroke="${ORANGE}" stroke-width="6"/>
    <text x="483" y="365" font-family="${FONT}" font-size="66" font-weight="900" fill="#a8490a" text-anchor="middle">100</text>
    <text x="572" y="366" font-family="${FONT}" font-size="70" font-weight="900" fill="${INK}">+ 12</text>
    <text x="392" y="516" font-family="${FONT}" font-size="66" font-weight="900" fill="#475569" text-anchor="end">=</text>
    <text x="483" y="520" font-family="${FONT}" font-size="84" font-weight="900" fill="${BLUE}" text-anchor="middle">112</text>
  </svg>`,
}
