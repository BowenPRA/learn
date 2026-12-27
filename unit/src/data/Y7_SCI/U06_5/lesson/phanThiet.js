// The eclipse of Phan Thiết, 24 October 1995: where the Moon is on its path, in degrees, and what is
// seen from Vietnam then (the deck's hide.jsx). Moon and Earth have their true sizes beside each other.
import { seen } from '../../../../utils/eclipseMarks.js'

export const SUN = { x: 24, y: 250, r: 104 }
export const EARTH = { x: 640, y: 250, r: 92 }
export const PATH = 214
export const MOON = 25.5
export const US = { x: EARTH.x - EARTH.r, y: EARTH.y }
export const moonOn = (deg) => { const a = (deg * Math.PI) / 180; return { x: EARTH.x - PATH * Math.cos(a), y: EARTH.y - PATH * Math.sin(a), r: MOON } }
export const skyAt = (deg) => seen(US, SUN, moonOn(deg))
/** Where the Moon must be, coming in, to hide `part` of the Sun. */
export function placeFor(part) {
  if (part >= 1) return 0
  let [lo, hi] = [0, 17]
  for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (skyAt(m).cover > part) lo = m; else hi = m }
  return lo
}
