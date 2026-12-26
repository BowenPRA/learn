// content/y7-math/U09_3/vetart.js
// THE VET'S WAITING ROOM: the wall and floor behind it, the ticket machine, the sign that shows
// the number, the word VET, a dog with a ticket on its chest, and a hundred dogs. Drawn as SVG strings, 1600 wide,
// with the floor under the dogs at FLOOR.
import { FONT, INK } from '../U09_1/art.js'
import { dog, BRUNO, FRIENDS } from '../../../src/lib/dogs.js'
import { mrBowenSvg } from '../../../src/lib/mrBowen.js'

export const W = 1600, H = 420, FLOOR = 372
/** Wall, wall below the rail, skirting board, floor. */
export const WALL = ['linear-gradient(180deg, #1f6f78, #2f8a90)', 'linear-gradient(180deg, #8cc7c4, #a6d6d1 40vh)', '#f4f1e8', 'linear-gradient(180deg, #d9c39a, #c9ae7e 40vh)']
/** The room, as a background: `at` is where the wall meets the floor. */
export const room = (at) => ({ background: `linear-gradient(180deg, #1f6f78 0%, #2b838a ${at - 24}%, #8cc7c4 ${at - 24}%, #a6d6d1 ${at - 1.6}%, #f4f1e8 ${at - 1.6}%, #f4f1e8 ${at}%, #d9c39a ${at}%, #c9ae7e 100%)` })

/** A paper ticket, its middle at (x, y). */
export function ticket(x, y, v, { s = 1, fill = '#ffffff', ink = INK, edge = INK, tilt = 0, dash = false } = {}) {
  const size = String(v).length > 2 ? 27 : 32
  return `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${s})">
    <path d="M -31 -21 H 31 V -7 a 7 7 0 0 0 0 14 V 21 H -31 V 7 a 7 7 0 0 0 0 -14 Z" fill="${fill}" stroke="${edge}" stroke-width="3.4" stroke-linejoin="round"${dash ? ' stroke-dasharray="7 5"' : ''}/>
    <text x="0" y="${size * 0.355}" font-family="${FONT}" font-size="${size}" font-weight="900" fill="${ink}" text-anchor="middle">${v}</text>
  </g>`
}

/** Dog number k, sitting on the floor at x with its ticket. Bruno is number 1. */
export const dogWith = (x, k, v, s = 1.34, look) => `${dog(x, FLOOR, s, k === 1 ? BRUNO : FRIENDS[(k * 2 + 3) % FRIENDS.length], k)}${v === undefined ? '' : ticket(x, FLOOR - 25 * s, v, { s: s * 0.92, tilt: k % 2 ? -3 : 3, ...look })}`

/** The machine that gives the tickets, on its post, and Mr Bowen beside it. */
export const machine = (x, v) => `
  <path d="M ${x} ${FLOOR} V 250" stroke="#59656f" stroke-width="16"/><ellipse cx="${x}" cy="${FLOOR}" rx="46" ry="11" fill="#59656f"/>
  <rect x="${x - 48}" y="118" width="96" height="136" rx="16" fill="#d64541" stroke="#8e2320" stroke-width="5"/>
  <circle cx="${x}" cy="158" r="21" fill="#fff4e0"/>${paw(x, 160, 0.62, '#d64541')}
  <rect x="${x - 34}" y="198" width="68" height="12" rx="6" fill="#5e1513"/>
  <g>${ticket(x, 226, v ?? '', { s: 0.92 })}</g>`
export const bowen = (x, s = 1.06) => mrBowenSvg({ x, y: FLOOR - 268 * s, scale: s, handRight: [66, 150] })

export function paw(x, y, s, fill) {
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="${fill}"><ellipse cx="0" cy="9" rx="13" ry="10.5"/><ellipse cx="-17" cy="-3" rx="5.4" ry="7.4"/><ellipse cx="-6.5" cy="-13" rx="5.4" ry="7.6"/><ellipse cx="6.5" cy="-13" rx="5.4" ry="7.6"/><ellipse cx="17" cy="-3" rx="5.4" ry="7.4"/></g>`
}

/** The name of the place on the wall, with a paw: the picture says what a vet is. */
export const vetName = (x, y, word) => `${paw(x, y, 1.9, '#ffffff')}<text x="${x}" y="${y + 74}" font-family="${FONT}" font-size="44" font-weight="900" letter-spacing="3" fill="#ffffff" text-anchor="middle">${word}</text>`

/** The lit sign on the wall: the number it is calling. */
export const sign = (x, y, v, on = false) => `
  <rect x="${x - 96}" y="${y - 52}" width="192" height="104" rx="16" fill="#1d232a" stroke="#0d1116" stroke-width="5"/>
  <text x="${x}" y="${y + 28}" font-family="${FONT}" font-size="78" font-weight="900" fill="${on ? '#a5e07c' : '#ffb648'}" text-anchor="middle">${v}</text>`

/** Every dog once, small, to be used a hundred times. Bruno is 0. */
export const DOG_DEFS = [BRUNO, ...FRIENDS].map((look, i) => `<g id="vet93-${i}">${dog(0, 0, 0.72, look, i)}<rect x="-16" y="-26" width="32" height="20" rx="3" fill="#fff" stroke="${INK}" stroke-width="2"/></g>`).join('')
/** Where dog k (from 0) sits in the crowd: four rows of 25, the back row first. */
export const seat = (k) => { const r = Math.floor(k / 25), c = k % 25; return [50 + c * 62.2 + (r % 2 ? 6 : -6), 134 + r * 80, k ? 1 + ((k * 3 + r) % FRIENDS.length) : 0] }
