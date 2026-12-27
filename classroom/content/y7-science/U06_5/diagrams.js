// content/y7-science/U06_5/diagrams.js
// The one drawing of 6.5 that is copied into the notebook (slide 8): Sun, Moon, shadow, Earth
// (page 224), on white, its shadow grey as in the book. Every other picture is a widget. The things
// are drawn in art.js, the shadow is worked out in sky.js. Label <text> is written out literally
// so `npm run audit:svg` can measure it.
import { INK, KEY, MUTED, FONT, GREY_PALE, GREY_DARK, plate, leader, earthSide, moonBall, sunBall } from './art.js'
import { shadowOf } from './sky.js'

const box = (id, x, y, w, h, inside) => `<clipPath id="s65-${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14"/></clipPath><g clip-path="url(#s65-${id})">${inside}</g>`
const RAYS = '#e8940c'
// An arrowhead a third of the way along a ray: light goes from the Sun.
const head = (x1, y1, x2, y2, u = 0.36) => { const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI; return `<path transform="translate(${(x1 + (x2 - x1) * u).toFixed(1)} ${(y1 + (y2 - y1) * u).toFixed(1)}) rotate(${a.toFixed(1)})" d="M -10 -9 L 12 0 L -10 9 Z" fill="${RAYS}"/>` }
const lines = (sh, len, w = 4) => sh.edges(len).map(([x1, y1, x2, y2]) => `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${RAYS}" stroke-width="${w}"/>${head(x1, y1, x2, y2)}`).join('')

// The Sun is cut off at the edge, as in the book, so that the rest can be big.
const SO = { sun: { x: 14, y: 290, r: 168 }, moon: { x: 476, y: 290, r: 33 }, earth: { x: 694, y: 290, r: 136 } }
const SO_SH = shadowOf(SO.sun, SO.moon)

export const DIAGRAMS = {
  SOLAR_LINE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 640" class="w-full h-full">
    ${plate(840, 640)}
    ${box('solar', 4, 60, 832, 480, `<path d="${SO_SH.palePath(146)}" fill="${GREY_PALE}"/><path d="${SO_SH.darkPath(146)}" fill="${GREY_DARK}"/>${lines(SO_SH, 146)}${sunBall(SO.sun.x, SO.sun.y, SO.sun.r)}${moonBall(SO.moon.x, SO.moon.y, SO.moon.r)}${earthSide(SO.earth.x, SO.earth.y, SO.earth.r)}`)}
    <text x="88" y="305" font-family="${FONT}" font-size="46" font-weight="bold" fill="${INK}" text-anchor="middle">Sun</text>
    <text x="476" y="232" font-family="${FONT}" font-size="46" font-weight="bold" fill="${INK}" text-anchor="middle">Moon</text>
    <text x="694" y="128" font-family="${FONT}" font-size="46" font-weight="bold" fill="${INK}" text-anchor="middle">Earth</text>
    ${leader(316, 500, 312, 352)}
    <text x="300" y="544" font-family="${FONT}" font-size="42" font-weight="bold" fill="${KEY}" text-anchor="middle">rays of light</text>
    ${leader(560, 500, 546, 298)}
    <text x="568" y="544" font-family="${FONT}" font-size="42" font-weight="bold" fill="${KEY}" text-anchor="middle">shadow</text>
    <text x="420" y="614" font-family="${FONT}" font-size="32" font-weight="bold" fill="${MUTED}" text-anchor="middle">not to scale: the real Moon is much further away</text>
  </svg>`,
}
