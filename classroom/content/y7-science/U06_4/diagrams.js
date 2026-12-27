// content/y7-science/U06_4/diagrams.js
// The two still drawings of 6.4, in English in every language:
//   FOLD_DRAW (10, draw this)   PARTS (15, draw this)
// The pictures come from cuts.js and volc.js. Labels are written out here, literally, so that
// `npm run audit:svg` can measure them. Everything else in the lesson is a widget.
import { INK, KEY, arrow, leader, plate, FONT, shot } from './art.js'
import { folds, foldTop } from './cuts.js'
import { volcano, layerSpot, sideAt } from './volc.js'

const FOLD = 1
const [fx, fy] = foldTop(FOLD, 1.5 / 3.5)

// Where a point of the volcano lands in slide 15's picture: 1.56 times bigger, from x = 65.
const on = ([px, py]) => [Math.round((px - 65) * 1.56), Math.round(py * 1.56)]
const side = sideAt(3)

export const DIAGRAMS = {
  FOLD_DRAW: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    <text x="420" y="56" font-family="${FONT}" font-size="36" font-weight="bold" fill="${KEY}" text-anchor="middle">rock layers pushed into folds</text>
    ${shot(folds(FOLD, { sea: 0, snow: 0 }), 'draw', [16, 82, 808, 376], [286, 0, 880, 410])}
    ${leader(420, 68, 16 + ((fx - 286) * 808) / 880, 82 + ((fy + 32) * 376) / 410)}
    <text x="136" y="508" font-family="${FONT}" font-size="36" font-weight="bold" fill="${INK}" text-anchor="middle">push</text>
    <text x="704" y="508" font-family="${FONT}" font-size="36" font-weight="bold" fill="${INK}" text-anchor="middle">push</text>
    ${arrow(200, 496, 330, 496, INK, 11, 34)}${arrow(640, 496, 510, 496, INK, 11, 34)}
  </svg>`,
  PARTS: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1500 640" class="w-full h-full">
    ${plate(1500, 640)}
    ${shot(volcano({ n: 2, t: 4.35, side: 1, dust: false }), 'parts', [6, 6, 1488, 628], [65, 0, 961, 410])}
    ${leader(462, 92, 640, 104)}${leader(1010, 214, ...on([552, 196]))}${leader(444, 282, ...on(layerSpot(3, 0.14)))}${leader(364, 392, ...on(layerSpot(2, 0.3)))}${leader(1080, 330, ...on([(545 + side[0]) / 2, (286 + side[1]) / 2]))}${leader(1080, 574, ...on([550, 352]))}${leader(364, 604, ...on([440, 393]))}
    <text x="450" y="106" font-family="${FONT}" font-size="40" font-weight="bold" fill="${KEY}" stroke="#ffffff" stroke-width="9" paint-order="stroke" text-anchor="end">ash cloud</text>
    <text x="1022" y="228" font-family="${FONT}" font-size="40" font-weight="bold" fill="${KEY}" stroke="#ffffff" stroke-width="9" paint-order="stroke" text-anchor="start">crater</text>
    <text x="432" y="296" font-family="${FONT}" font-size="40" font-weight="bold" fill="${KEY}" stroke="#ffffff" stroke-width="9" paint-order="stroke" text-anchor="end">lava flow</text>
    <text x="352" y="384" font-family="${FONT}" font-size="40" font-weight="bold" fill="${KEY}" stroke="#ffffff" stroke-width="9" paint-order="stroke" text-anchor="end">layers of</text>
    <text x="352" y="428" font-family="${FONT}" font-size="40" font-weight="bold" fill="${KEY}" stroke="#ffffff" stroke-width="9" paint-order="stroke" text-anchor="end">ash and lava</text>
    <text x="1092" y="344" font-family="${FONT}" font-size="40" font-weight="bold" fill="${KEY}" stroke="#ffffff" stroke-width="9" paint-order="stroke" text-anchor="start">secondary vent</text>
    <text x="1092" y="588" font-family="${FONT}" font-size="40" font-weight="bold" fill="${KEY}" stroke="#ffffff" stroke-width="9" paint-order="stroke" text-anchor="start">main vent</text>
    <text x="352" y="618" font-family="${FONT}" font-size="40" font-weight="bold" fill="${KEY}" stroke="#ffffff" stroke-width="9" paint-order="stroke" text-anchor="end">magma</text>
  </svg>`,
}
