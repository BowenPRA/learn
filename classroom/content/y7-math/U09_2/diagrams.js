// content/y7-math/U09_2/diagrams.js
// The still pictures of 9.2: three with no words for slide 2, and the three beside the written
// panels. The ponds are pale stone, so what is new (orange) stands out. Label <text> is written out in full, so svg-audit can measure it.
import { FONT, INK, ORANGE, BLUE, PURPLE } from '../U09_1/art.js'
import { KINDS } from './patterns.js'

/** Pattern n of a kind at (x, y), one square u wide; the pieces added in pattern `lit` in orange. */
function draw(kind, n, x, y, u, lit = 0) {
  return KINDS[kind].make(n).map((p) => {
    const on = p.b === lit
    if (p.k === 'stick') {
      const k = 0.09 / Math.hypot(p.x2 - p.x1, p.y2 - p.y1)
      const a = [p.x1 + (p.x2 - p.x1) * k, p.y1 + (p.y2 - p.y1) * k, p.x2 - (p.x2 - p.x1) * k, p.y2 - (p.y2 - p.y1) * k].map((v, i) => (v * u + (i % 2 ? y : x)).toFixed(1))
      return `<path d="M ${a[0]} ${a[1]} L ${a[2]} ${a[3]}" stroke="${on ? ORANGE : BLUE}" stroke-width="${(u * 0.13).toFixed(1)}" stroke-linecap="round"/>`
    }
    if (p.k === 'dot') return `<circle cx="${x + (p.x + 0.5) * u}" cy="${y + (p.y + 0.5) * u}" r="${u * 0.38}" fill="${on ? '#ef8a3a' : '#0087a8'}" stroke="${on ? '#a8490a' : '#00566b'}" stroke-width="3"/>`
    return `<rect x="${x + p.x * u + 1.5}" y="${y + p.y * u + 1.5}" width="${u - 3}" height="${u - 3}" rx="4" fill="${on ? '#ef8a3a' : '#e4e9ee'}" stroke="${on ? '#a8490a' : '#5d6c7b'}" stroke-width="3"/>`
  }).join('')
}
const pond = (n, x, y, u, lit) => `<rect x="${x + u}" y="${y + u}" width="${n * u}" height="${n * u}" fill="#5fb7dc"/>${draw('pond', n, x, y, u, lit)}`
const box = (x, y, w, h, fill = '#ffffff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="#64748b" stroke-width="4"/>`

export const DIAGRAMS = {
  // ── slide 2: no words ────────────────────────────────────────────────────
  PIC_NEW: `<svg viewBox="0 0 360 300" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <rect width="360" height="300" rx="16" fill="#ffffff"/>
    ${draw('plus', 1, 12, 133, 34)}${draw('plus', 2, 64, 99, 34, 2)}${draw('plus', 3, 182, 65, 34, 3)}
  </svg>`,
  PIC_TABLE: `<svg viewBox="0 0 360 300" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <rect width="360" height="300" rx="16" fill="#ffffff"/>
    ${pond(1, 38, 117, 21.5)}${pond(2, 136, 95.5, 21.5)}${pond(3, 234, 74, 21.5)}
    ${box(16, 196, 109, 40, '#e2e8f0')}${box(125, 196, 109, 40, '#e2e8f0')}${box(234, 196, 109, 40, '#e2e8f0')}
    ${box(16, 236, 109, 50)}${box(125, 236, 109, 50)}${box(234, 236, 109, 50)}
    <text x="70" y="227" font-family="${FONT}" font-size="29" font-weight="900" fill="${INK}" text-anchor="middle">1</text>
    <text x="179" y="227" font-family="${FONT}" font-size="29" font-weight="900" fill="${INK}" text-anchor="middle">2</text>
    <text x="288" y="227" font-family="${FONT}" font-size="29" font-weight="900" fill="${INK}" text-anchor="middle">3</text>
    <text x="70" y="273" font-family="${FONT}" font-size="34" font-weight="900" fill="${INK}" text-anchor="middle">8</text>
    <text x="179" y="273" font-family="${FONT}" font-size="34" font-weight="900" fill="${INK}" text-anchor="middle">12</text>
    <rect x="246" y="241" width="86" height="40" rx="8" fill="#eaf5e1" stroke="#3d7a1c" stroke-width="4" stroke-dasharray="9 7"/>
    <text x="289" y="272" font-family="${FONT}" font-size="30" font-weight="900" fill="#2c5a13" text-anchor="middle">?</text>
  </svg>`,
  PIC_FAR: `<svg viewBox="0 0 360 300" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <rect width="360" height="300" rx="16" fill="#ffffff"/>
    <text x="36" y="58" font-family="${FONT}" font-size="36" font-weight="900" fill="${INK}" text-anchor="middle">1</text>
    ${draw('pens', 1, 70, 29, 32)}
    <path d="M 124 45 H 328" stroke="#94a3b8" stroke-width="7" stroke-dasharray="4 17" stroke-linecap="round"/>
    <text x="36" y="134" font-family="${FONT}" font-size="36" font-weight="900" fill="${INK}" text-anchor="middle">10</text>
    ${draw('pens', 10, 20, 154, 32)}
    <rect x="131" y="214" width="98" height="62" rx="12" fill="#eaf5e1" stroke="#3d7a1c" stroke-width="4" stroke-dasharray="9 7"/>
    <text x="180" y="260" font-family="${FONT}" font-size="42" font-weight="900" fill="#2c5a13" text-anchor="middle">?</text>
  </svg>`,

  // ── slide 4 ──────────────────────────────────────────────────────────────
  PATTERNS: `<svg viewBox="0 0 800 620" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <rect width="800" height="620" rx="16" fill="#ffffff"/>
    <text x="40" y="92" font-family="${FONT}" font-size="44" font-weight="900" fill="${ORANGE}">pattern 1</text>
    <text x="40" y="272" font-family="${FONT}" font-size="44" font-weight="900" fill="${ORANGE}">pattern 2</text>
    <text x="40" y="452" font-family="${FONT}" font-size="44" font-weight="900" fill="${ORANGE}">pattern 3</text>
    ${draw('pens', 1, 270, 22, 112)}${draw('pens', 2, 270, 202, 112)}${draw('pens', 3, 270, 382, 112)}
    <text x="694" y="108" font-family="${FONT}" font-size="84" font-weight="900" fill="${BLUE}" text-anchor="middle">4</text>
    <text x="694" y="288" font-family="${FONT}" font-size="84" font-weight="900" fill="${BLUE}" text-anchor="middle">7</text>
    <text x="694" y="468" font-family="${FONT}" font-size="84" font-weight="900" fill="${BLUE}" text-anchor="middle">10</text>
    <text x="40" y="580" font-family="${FONT}" font-size="46" font-weight="900" fill="${BLUE}">the sequence: 4, 7, 10, …</text>
  </svg>`,

  // ── slide 7 ──────────────────────────────────────────────────────────────
  TABLE: `<svg viewBox="0 0 800 620" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <rect width="800" height="620" rx="16" fill="#ffffff"/>
    ${pond(1, 316, 178, 32)}${pond(2, 468, 146, 32, 2)}${pond(3, 620, 114, 32, 3)}
    ${box(14, 286, 266, 92, '#e2e8f0')}${box(280, 286, 168, 92, '#e2e8f0')}${box(448, 286, 168, 92, '#e2e8f0')}${box(616, 286, 168, 92, '#e2e8f0')}
    ${box(14, 378, 266, 108, '#e2e8f0')}${box(280, 378, 168, 108)}${box(448, 378, 168, 108)}${box(616, 378, 168, 108)}
    <text x="147" y="324" font-family="${FONT}" font-size="33" font-weight="900" fill="${INK}" text-anchor="middle">pattern</text>
    <text x="147" y="361" font-family="${FONT}" font-size="33" font-weight="900" fill="${INK}" text-anchor="middle">number</text>
    <text x="147" y="424" font-family="${FONT}" font-size="33" font-weight="900" fill="${INK}" text-anchor="middle">number</text>
    <text x="147" y="463" font-family="${FONT}" font-size="33" font-weight="900" fill="${INK}" text-anchor="middle">of tiles</text>
    <text x="364" y="351" font-family="${FONT}" font-size="52" font-weight="900" fill="${INK}" text-anchor="middle">1</text>
    <text x="532" y="351" font-family="${FONT}" font-size="52" font-weight="900" fill="${INK}" text-anchor="middle">2</text>
    <text x="700" y="351" font-family="${FONT}" font-size="52" font-weight="900" fill="${INK}" text-anchor="middle">3</text>
    <text x="364" y="456" font-family="${FONT}" font-size="68" font-weight="900" fill="${BLUE}" text-anchor="middle">8</text>
    <text x="532" y="456" font-family="${FONT}" font-size="68" font-weight="900" fill="${BLUE}" text-anchor="middle">12</text>
    <text x="700" y="456" font-family="${FONT}" font-size="68" font-weight="900" fill="${BLUE}" text-anchor="middle">16</text>
    <path d="M 376 500 Q 448 556 516 506 M 494 506 L 519 503 L 512 528 M 544 500 Q 616 556 684 506 M 662 506 L 687 503 L 680 528" fill="none" stroke="${ORANGE}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="448" y="590" font-family="${FONT}" font-size="46" font-weight="900" fill="${ORANGE}" text-anchor="middle">+ 4</text>
    <text x="616" y="590" font-family="${FONT}" font-size="46" font-weight="900" fill="${ORANGE}" text-anchor="middle">+ 4</text>
  </svg>`,

  // ── slide 11 ─────────────────────────────────────────────────────────────
  FAR: `<svg viewBox="0 0 800 620" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <rect width="800" height="620" rx="16" fill="#ffffff"/>
    <text x="78" y="50" font-family="${FONT}" font-size="34" font-weight="900" fill="${INK}" text-anchor="middle">pattern</text>
    <text x="78" y="92" font-family="${FONT}" font-size="38" font-weight="900" fill="${INK}" text-anchor="middle">1</text>
    <text x="722" y="50" font-family="${FONT}" font-size="34" font-weight="900" fill="${INK}" text-anchor="middle">pattern</text>
    <text x="722" y="92" font-family="${FONT}" font-size="38" font-weight="900" fill="${INK}" text-anchor="middle">10</text>
    ${Array.from({ length: 9 }, (_, i) => `<path d="M ${84 + i * 70.6} 166 q 35 -66 66 -4 m -20 -8 l 20 9 l 3 -22" fill="none" stroke="${BLUE}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}
    ${Array.from({ length: 10 }, (_, i) => `<circle cx="${82 + i * 70.6}" cy="184" r="11" fill="${INK}"/>`).join('')}
    <text x="400" y="252" font-family="${FONT}" font-size="46" font-weight="900" fill="${BLUE}" text-anchor="middle">9 jumps</text>
    <text x="415" y="342" font-family="${FONT}" font-size="38" font-weight="900" fill="${ORANGE}" text-anchor="middle">27 new pens</text>
    <path d="M 284 376 V 360 H 546 V 376" fill="none" stroke="${ORANGE}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="110" y="470" font-family="${FONT}" font-size="100" font-weight="900" fill="${INK}" text-anchor="middle">4</text>
    <text x="212" y="470" font-family="${FONT}" font-size="100" font-weight="900" fill="${INK}" text-anchor="middle">+</text>
    <text x="318" y="470" font-family="${FONT}" font-size="100" font-weight="900" fill="${BLUE}" text-anchor="middle">9</text>
    <text x="416" y="470" font-family="${FONT}" font-size="100" font-weight="900" fill="${INK}" text-anchor="middle">×</text>
    <text x="512" y="470" font-family="${FONT}" font-size="100" font-weight="900" fill="${PURPLE}" text-anchor="middle">3</text>
    <text x="668" y="470" font-family="${FONT}" font-size="100" font-weight="900" fill="${INK}" text-anchor="middle">= 31</text>
    <path d="M 110 494 V 530 M 318 494 V 530 M 512 494 V 530" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>
    <text x="110" y="572" font-family="${FONT}" font-size="36" font-weight="900" fill="${INK}" text-anchor="middle">pattern 1</text>
    <text x="318" y="572" font-family="${FONT}" font-size="36" font-weight="900" fill="${BLUE}" text-anchor="middle">jumps</text>
    <text x="512" y="572" font-family="${FONT}" font-size="36" font-weight="900" fill="${PURPLE}" text-anchor="middle">rule</text>
  </svg>`,
}
