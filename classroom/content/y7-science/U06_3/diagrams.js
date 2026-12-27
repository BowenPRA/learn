// content/y7-science/U06_3/diagrams.js
// The one still diagram of Science 6.3: PLATES_CUT, slide 17. Two tectonic plates from the side,
// moving apart on the hot rock of the mantle, with magma coming up between them: an oceanic plate (thin, under the sea) and a
// continental plate (thick, with land on it). Label <text> is written out literally so
// `npm run audit:svg` can measure it. Not to scale.
import { INK, FONT, plate, arrow } from './art.js'

const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M 0 0 V -20" stroke="#6b4423" stroke-width="7"/><path d="M 0 -58 L 20 -16 H -20 Z" fill="#2f6b34" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></g>`

export const DIAGRAMS = {
  PLATES_CUT: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    <defs>
      <linearGradient id="s63-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9d8f2"/><stop offset="1" stop-color="#eaf6fd"/></linearGradient>
      <linearGradient id="s63-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f9fd0"/><stop offset="1" stop-color="#17608f"/></linearGradient>
      <linearGradient id="s63-hot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0532f"/><stop offset="1" stop-color="#ffab4d"/></linearGradient>
      <linearGradient id="s63-land" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c49a68"/><stop offset="1" stop-color="#8f6238"/></linearGradient>
    </defs>
    <clipPath id="s63-cut"><rect x="12" y="12" width="816" height="536" rx="16"/></clipPath>
    <g clip-path="url(#s63-cut)">
      <rect x="12" y="12" width="816" height="190" fill="url(#s63-sky)"/>
      <rect x="12" y="172" width="460" height="90" fill="url(#s63-sea)"/>
      <rect x="12" y="250" width="816" height="310" fill="url(#s63-hot)"/>
      <path d="M 404 250 L 446 250 L 462 318 L 392 330 Z" fill="#ffd23f"/>
      <path d="M 12 236 H 392 Q 408 238 410 254 L 398 326 H 12 Z" fill="#4d5763" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 828 104 Q 782 60 738 98 Q 700 34 648 104 Q 604 92 572 140 Q 520 156 474 172 L 442 250 L 458 392 H 828 Z" fill="url(#s63-land)" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 828 104 Q 782 60 738 98 Q 700 34 648 104 Q 604 92 572 140 Q 520 156 474 172 L 466 190 Q 560 178 640 150 Q 730 122 828 138 Z" fill="#6fae52" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M 676 74 Q 700 46 716 78 Q 700 88 694 78 Q 686 88 676 74 Z" fill="#ffffff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      ${tree(528, 160, 0.9)}${tree(560, 150, 1)}${tree(600, 134, 0.85)}${tree(792, 88, 0.8)}
    </g>
    <text x="150" y="222" font-family="${FONT}" font-size="34" font-weight="bold" fill="#ffffff" text-anchor="middle">ocean</text>
    <text x="198" y="296" font-family="${FONT}" font-size="38" font-weight="bold" fill="#ffffff" text-anchor="middle">oceanic plate</text>
    <text x="634" y="262" font-family="${FONT}" font-size="38" font-weight="bold" fill="#ffffff" stroke="#7a5230" stroke-width="7" paint-order="stroke" text-anchor="middle">continental plate</text>
    <path d="M 356 366 L 424 306" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="426" cy="304" r="7" fill="${INK}"/>
    <text x="350" y="384" font-family="${FONT}" font-size="38" font-weight="bold" fill="${INK}" text-anchor="end">magma</text>
    <text x="420" y="522" font-family="${FONT}" font-size="38" font-weight="bold" fill="${INK}" text-anchor="middle">mantle: hot rock that flows</text>
    ${arrow(330, 440, 130, 440, '#ffffff', 16, 46)}${arrow(510, 440, 710, 440, '#ffffff', 16, 46)}
    <rect x="12" y="12" width="816" height="536" rx="16" fill="none" stroke="#cbd5e1" stroke-width="3"/>
  </svg>`,
}
