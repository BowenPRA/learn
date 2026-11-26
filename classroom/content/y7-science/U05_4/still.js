// content/y7-science/U05_4/still.js
// The book's condenser (page 170), redrawn as shapes only: a flask of red food
// dye and water on a Bunsen burner, a thermometer, the condenser sloping down
// to the right and a beaker at its end. Used by the Follow the Steam model
// (steam.jsx), one state per press, and by the labelled CONDENSER diagram.
// No text here: labels are written out literally where the picture is used.
//
// The frame is 960 × 440: the burner's base is at (180, 440), the beaker's at
// (880, 440). Place it with at(x, y, s, still(state)).
//
//   state.lit      the burner is on
//   state.steam    steam fills the flask's top and the neck
//   state.arm      steam goes along the side arm into the condenser's tube
//   state.cold     cold water runs round the tube; the steam turns to drops
//   state.drip     drops fall into the beaker; `beaker` 0..1 is how full it is
//   state.dye      0..1, how dark the flask's red is (it gets darker as the
//                  water leaves); `level` 0..1 how full the flask is
import { INK, MUTED, BLUE, f1, flame, arrow } from './art.js'
import { GLASS, WATER, WATER_EDGE, DYE, STEEL } from './art.js'

// The condenser's tube runs from A to B; its cold-water jacket from J1 to J2.
export const A = [300, 152]
export const B = [840, 352]
const along = (x) => [x, f1(A[1] + ((x - A[0]) * (B[1] - A[1])) / (B[0] - A[0]))]
export const J1 = along(360)
export const J2 = along(764)
export const OUT_STUB = [396, along(396)[1] - 64]
export const IN_STUB = [726, along(726)[1] + 64]

const puff = (x, y, r = 12) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="#ffffff" stroke="#b9c4cd" stroke-width="3"/>`
const drop = (x, y, r = 6) => `<path d="M ${f1(x)} ${f1(y - r * 1.5)} Q ${f1(x + r)} ${f1(y)} ${f1(x)} ${f1(y + r)} Q ${f1(x - r)} ${f1(y)} ${f1(x)} ${f1(y - r * 1.5)} Z" fill="${WATER}" stroke="${BLUE}" stroke-width="2"/>`

export function still({ lit = false, steam = false, arm = false, cold = false, drip = false, beaker = 0, dye = 0, level = 0.62 } = {}) {
  const red = dye > 0.5 ? '#c42f45' : DYE
  // the flask's liquid: the lower part of the bulb, clipped to the circle
  const fy = f1(292 - 150 * level)
  const bubbles = lit ? [[150, 270], [196, 258], [176, 282], [210, 276], [160, 248]].filter(([, by]) => by > fy + 6)
    .map(([bx, by]) => `<circle cx="${bx}" cy="${by}" r="5" fill="none" stroke="#ffffff" stroke-width="2.5"/>`).join('') : ''
  const steamIn = steam ? [puff(160, 176, 12), puff(198, 168, 11), puff(180, 148, 10), puff(180, 118, 8), puff(150, 200, 9)].join('') : ''
  const steamArm = arm ? [puff(226, 122, 7), puff(262, 136, 7), puff(304, 154, 7), puff(350, 171, 7), puff(400, along(400)[1], 7), puff(452, along(452)[1], 7)].join('') : ''
  const steamTube = arm && !cold ? [puff(510, along(510)[1], 7), puff(570, along(570)[1], 7), puff(630, along(630)[1], 7), puff(690, along(690)[1], 7)].join('') : ''
  const drops = cold ? [540, 592, 644, 696, 748, 800].map((x) => drop(x, along(x)[1] + 2, 5)).join('') : ''
  const dripping = drip ? drop(882, 410, 6) + drop(882, 426, 5) : ''
  const bh = f1(56 * beaker)

  return `
    <defs><clipPath id="still-bulb"><circle cx="180" cy="214" r="78"/></clipPath></defs>
    <!-- the burner -->
    ${lit ? flame(180, 362, 64, '#5b9bd5') : ''}
    <rect x="167" y="362" width="26" height="66" rx="3" fill="${STEEL}" stroke="${INK}" stroke-width="4"/>
    <path d="M 136 440 Q 136 426 150 426 H 210 Q 224 426 224 440 Z" fill="${MUTED}" stroke="${INK}" stroke-width="4"/>
    <path d="M 224 434 Q 262 434 296 422" fill="none" stroke="#e8823a" stroke-width="9" stroke-linecap="round"/>
    <!-- the flask -->
    <circle cx="180" cy="214" r="78" fill="${GLASS}"/>
    <rect x="102" y="${fy}" width="156" height="${f1(300 - fy)}" fill="${red}" clip-path="url(#still-bulb)"/>
    <path d="M 102 ${fy} Q 180 ${f1(fy + 6)} 258 ${fy}" fill="none" stroke="#a32035" stroke-width="2" clip-path="url(#still-bulb)"/>
    ${bubbles}
    <rect x="166" y="70" width="28" height="80" fill="${GLASS}"/>
    ${steamIn}
    <path d="M 166 70 V 137.3 A 78 78 0 1 0 194 137.3 V 70" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M 128 196 A 56 56 0 0 1 160 158" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
    <!-- the stopper and the thermometer -->
    <rect x="158" y="56" width="44" height="26" rx="4" fill="#c98a5a" stroke="${INK}" stroke-width="4"/>
    <rect x="175" y="6" width="10" height="150" rx="5" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
    <circle cx="180" cy="156" r="8" fill="#d83a2e" stroke="${INK}" stroke-width="3"/>
    <rect x="178" y="${lit ? 28 : 110}" width="4" height="${lit ? 128 : 46}" fill="#d83a2e"/>
    <!-- the side arm and the condenser's tube -->
    <path d="M 194 110 L ${A[0]} ${A[1]} L ${B[0]} ${B[1]} Q 872 364 880 396" fill="none" stroke="${INK}" stroke-width="20" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M 194 110 L ${A[0]} ${A[1]} L ${B[0]} ${B[1]} Q 872 364 880 396" fill="none" stroke="${GLASS}" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/>
    <!-- the cold-water jacket, with its two pipes -->
    <path d="M ${OUT_STUB[0]} ${OUT_STUB[1]} V ${OUT_STUB[1] + 40} M ${IN_STUB[0]} ${IN_STUB[1]} V ${IN_STUB[1] - 40}" stroke="${INK}" stroke-width="22" stroke-linecap="round"/>
    <path d="M ${OUT_STUB[0]} ${OUT_STUB[1] + 2} V ${OUT_STUB[1] + 40} M ${IN_STUB[0]} ${IN_STUB[1] - 2} V ${IN_STUB[1] - 40}" stroke="${cold ? '#9fd0ee' : GLASS}" stroke-width="13" stroke-linecap="round"/>
    <line x1="${J1[0]}" y1="${J1[1]}" x2="${J2[0]}" y2="${J2[1]}" stroke="${INK}" stroke-width="62" stroke-linecap="round"/>
    <line x1="${J1[0]}" y1="${J1[1]}" x2="${J2[0]}" y2="${J2[1]}" stroke="${cold ? '#bfe2f5' : GLASS}" stroke-width="53" stroke-linecap="round"/>
    <line x1="${J1[0]}" y1="${J1[1]}" x2="${J2[0]}" y2="${J2[1]}" stroke="${INK}" stroke-width="20" stroke-linecap="round"/>
    <line x1="${J1[0] - 40}" y1="${along(J1[0] - 40)[1]}" x2="${J2[0] + 40}" y2="${along(J2[0] + 40)[1]}" stroke="${GLASS}" stroke-width="11"/>
    ${cold ? arrow(OUT_STUB[0], OUT_STUB[1] - 4, OUT_STUB[0], OUT_STUB[1] - 44, BLUE, 6, 20) + arrow(IN_STUB[0], IN_STUB[1] + 46, IN_STUB[0], IN_STUB[1] + 6, BLUE, 6, 20) : ''}
    ${steamArm}${steamTube}${drops}
    <!-- the beaker -->
    ${beaker > 0 ? `<rect x="828" y="${f1(436 - bh)}" width="104" height="${bh}" fill="${WATER}"/><line x1="828" y1="${f1(436 - bh)}" x2="932" y2="${f1(436 - bh)}" stroke="${WATER_EDGE}" stroke-width="3"/>` : ''}
    <path d="M 818 372 Q 826 374 826 384 V 432 Q 826 440 834 440 H 926 Q 934 440 934 432 V 372" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    ${dripping}`
}
