// content/y7-science/U06_2/diagrams.js
// The two still drawings of Science 6.2, on a white plate, 840×700 so they fill the
// picture frame. Out is blue and thin, back is orange and wide (the book's lines, page
// 204). Label <text> is written out literally so `npm run audit:svg` can measure it.
//
//   THERE_BACK   a shout, a wall 343 metres away, out and back
//   BAT_DRAW     draw this: the bat and the moth (page 204)
import { INK, OUT, BACK, FONT, plate, arrow, brick, bat, moth } from './art.js'

// Arcs of a wave about (cx, cy), between two angles in degrees (0 = right).
const arcs = (cx, cy, radii, a0, a1, color, width) => radii.map((r) => {
  const p = (a) => `${(cx + r * Math.cos((a * Math.PI) / 180)).toFixed(1)} ${(cy + r * Math.sin((a * Math.PI) / 180)).toFixed(1)}`
  return `<path d="M ${p(a0)} A ${r} ${r} 0 0 1 ${p(a1)}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`
}).join('')
const megaphone = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M -58 -20 L 20 -20 L 78 -62 V 62 L 20 20 L -58 20 Z" fill="#d83a2e" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M 20 -20 V 20" stroke="${INK}" stroke-width="5"/><ellipse cx="78" cy="0" rx="14" ry="62" fill="#f7d9d5" stroke="${INK}" stroke-width="5"/><path d="M -36 20 L -26 62 H 0 L -6 20 Z" fill="#59626c" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/></g>`

export const DIAGRAMS = {
  THERE_BACK: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 700" class="w-full h-full">
    ${plate(840, 700)}
    <rect x="12" y="12" width="816" height="520" rx="16" fill="#e4f2fa"/>
    ${brick(718, 12, 110, 520, 34)}
    ${megaphone(110, 262, 1.25)}
    ${arrow(232, 180, 704, 180, OUT, 10, 36)}
    ${arrow(704, 344, 232, 344, BACK, 22, 58)}
    <text x="468" y="150" font-family="${FONT}" font-size="46" font-weight="bold" fill="${OUT}" text-anchor="middle">there: 343 m</text>
    <text x="478" y="432" font-family="${FONT}" font-size="46" font-weight="bold" fill="#b85f0d" text-anchor="middle">back: 343 m</text>
    <text x="420" y="598" font-family="${FONT}" font-size="48" font-weight="bold" fill="${INK}" text-anchor="middle">686 m in 2 seconds</text>
    <text x="420" y="664" font-family="${FONT}" font-size="48" font-weight="bold" fill="${INK}" text-anchor="middle">686 ÷ 2 = 343 m to the wall</text>
  </svg>`,

  BAT_DRAW: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 700" class="w-full h-full">
    ${plate(840, 700)}
    ${arcs(610, 330, [96, 152, 208, 264, 320], 155, 205, OUT, 6)}
    ${arcs(180, 330, [124, 180, 236, 292], -25, 25, BACK, 17)}
    ${bat(698, 330, 1.35)}
    ${moth(122, 330, 1.95)}
    <text x="716" y="592" font-family="${FONT}" font-size="46" font-weight="bold" fill="${INK}" text-anchor="middle">bat</text>
    <text x="122" y="496" font-family="${FONT}" font-size="46" font-weight="bold" fill="${INK}" text-anchor="middle">moth</text>
    ${arrow(560, 112, 260, 112, OUT, 8, 30)}
    <text x="410" y="78" font-family="${FONT}" font-size="42" font-weight="bold" fill="${OUT}" text-anchor="middle">sound from the bat</text>
    ${arrow(250, 584, 560, 584, BACK, 18, 48)}
    <text x="400" y="662" font-family="${FONT}" font-size="42" font-weight="bold" fill="#b85f0d" text-anchor="middle">reflected sound: the echo</text>
  </svg>`,
}
