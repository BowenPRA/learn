// content/y7-math/U09_2/tableart.js
// Dinner in the street at night, seen from above: a table, the people round it (some in a nón
// lá), and Mr Bowen's cats. All strings of SVG. A table is T wide; whoever sits at it is SEAT
// away from its middle. The people and the bowls are drawn facing down (the table is below
// them) and turned to their side of it.
import { cat, COATS } from '../U09_1/art.js'
import { mrBowenSvg } from '../../../src/lib/mrBowen.js'

export const T = 112
export const SEAT = T / 2 + 23
const LINE = '#20242c'
const SHIRTS = ['#d9483b', '#f2b632', '#4c8bd0', '#f0ebe0', '#9a6bd0', '#e8793a', '#45a3b3', '#d3629a']
const HAIR = ['#2b2320', '#191514', '#3b2a21']

export const table = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="${-T / 2 + 1}" y="${-T / 2 + 1}" width="${T - 2}" height="${T - 2}" rx="7" fill="#d9a566" stroke="#7a4b1e" stroke-width="3.5"/>
  <path d="M ${-T / 2 + 5} -28 H ${T / 2 - 5} M ${-T / 2 + 5} 0 H ${T / 2 - 5} M ${-T / 2 + 5} 28 H ${T / 2 - 5}" stroke="#bd8443" stroke-width="2"/>
  <ellipse cx="0" cy="0" rx="21" ry="13" fill="#f7f4ec" stroke="#8a96a3" stroke-width="2"/>
  <g stroke="#a85f1c" stroke-width="1.4" fill="#e39a3f"><rect x="-13" y="-7" width="7" height="14" rx="3.4"/><rect x="-3.5" y="-7.5" width="7" height="15" rx="3.4"/><rect x="6" y="-7" width="7" height="14" rx="3.4"/></g>
</g>`

/** A bowl of phở with chopsticks, for the seat it belongs to. */
const bowl = `<g transform="translate(0 41)"><circle r="12.5" fill="#fbfaf5" stroke="#3e78b8" stroke-width="2.6"/><circle r="9.2" fill="#e8b468"/><path d="M -6 -2 q 3 -4 6 0 t 6 0 M -6 3 q 3 -4 6 0 t 6 0" fill="none" stroke="#fdf3d8" stroke-width="2.2" stroke-linecap="round"/><path d="M -1 -6 l 5 1.4 l -2 3 z" fill="#8f4b33"/><path d="M 16 -10 L 21 10 M 19.5 -10.5 L 24 9.5" stroke="#7a3d1b" stroke-width="1.9" stroke-linecap="round"/></g>`

/** Somebody on a plastic stool, from above, looking down the page. */
export function person(x, y, turn, i) {
  const shirt = SHIRTS[(i * 3 + 1) % SHIRTS.length]
  const hair = HAIR[i % 3]
  const top = i % 4 === 1
    ? `<circle cy="1" r="22" fill="#ecd9a8" stroke="#a98947" stroke-width="2.4"/><circle cy="1" r="14.5" fill="none" stroke="#c9ad6d" stroke-width="1.8"/><circle cy="1" r="7.5" fill="none" stroke="#c9ad6d" stroke-width="1.8"/><path d="M 0 -21 V 23 M -22 1 H 22 M -15.5 -14.5 L 15.5 16.5 M 15.5 -14.5 L -15.5 16.5" stroke="#d6bd80" stroke-width="1.3"/><circle cy="1" r="2.6" fill="#a98947"/>`
    : `<path d="M -5 14 Q 0 19 5 14 Z" fill="#eebf98"/><circle cy="1" r="14.5" fill="${hair}" stroke="${LINE}" stroke-width="1.8"/><path d="M -8 -4 Q 0 -11 8 -4 M -6 1 Q 0 -4 6 1" fill="none" stroke="#ffffff" stroke-opacity="0.22" stroke-width="2.4" stroke-linecap="round"/>${i % 4 === 2 ? `<circle cy="-15" r="6" fill="${hair}" stroke="${LINE}" stroke-width="1.6"/>` : ''}`
  return `<g transform="translate(${x} ${y}) rotate(${turn})">
    <rect x="-19" y="-25" width="38" height="36" rx="8" fill="${i % 2 ? '#c9302c' : '#2f6db3'}" stroke="${LINE}" stroke-width="2"/>
    <path d="M -23 4 Q -22 20 -10 25 M 23 4 Q 22 20 10 25" fill="none" stroke="#eebf98" stroke-width="8" stroke-linecap="round"/>
    <path d="M -30 4 Q -30 -12 0 -12 Q 30 -12 30 4 Q 26 12 0 12 Q -26 12 -30 4 Z" fill="${shirt}" stroke="${LINE}" stroke-width="2"/>
    ${top}${bowl}</g>`
}

// a cat's head and shoulders: the sitting cat of 9.1, cut off at the chest
export const catHead = (x, y, s, i) => `<svg x="${x - 34 * s}" y="${y - 36 * s}" width="${68 * s}" height="${70 * s}" viewBox="-34 -104 68 70">${cat(0, 0, 1, COATS[(i * 2 + Math.floor(i / 5)) % COATS.length], i).replace(/<path d="M -?24 -8[^>]*>/g, '')}</svg>`
export const bowenHead = (x, y, s) => `<svg x="${x - 60 * s}" y="${y - 62 * s}" width="${120 * s}" height="${128 * s}" viewBox="-60 -36 120 128">${mrBowenSvg({ x: 0, y: 0, scale: 1 })}</svg>`
export const fishPlate = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="15" fill="#fbfaf5" stroke="#3e78b8" stroke-width="2.6"/><path d="M -9 0 Q -2 -7 6 0 Q -2 7 -9 0 Z M 5 0 l 6 -5 v 10 z" fill="#7d93a8" stroke="#4b5f73" stroke-width="1.4"/></g>`

/** The street: dark stones and pools of lantern light. Fills any page. */
export const STREET = {
  backgroundColor: '#1d2030',
  backgroundImage: [
    'radial-gradient(ellipse 46% 60% at 76% 24%, rgba(255,176,74,.50), rgba(255,140,50,.16) 55%, transparent 76%)',
    'radial-gradient(ellipse 40% 46% at 14% 66%, rgba(255,110,70,.24), transparent 72%)',
    'radial-gradient(ellipse 60% 40% at 60% 100%, rgba(90,120,220,.20), transparent 70%)',
    'linear-gradient(rgba(255,255,255,.045) 2px, transparent 2px)',
    'linear-gradient(90deg, rgba(255,255,255,.045) 2px, transparent 2px)',
  ].join(','),
  backgroundSize: '100% 100%, 100% 100%, 100% 100%, 100% 9vh, 13vh 100%',
}
