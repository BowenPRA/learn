// The numbers of the flat map (FlatMap.jsx): where a place lies on it, and the plates as paths.
import { PLATES } from '../../../../../../classroom/content/y7-science/U06_3/world.js'
import { PLATE_RINGS } from './plates.js'

export const SHIFTS = [0, 360] // the map is drawn twice, so it can start at any longitude
/** How the map lies in a box of W × H units: { k: units a degree, at(lon, lat), back(x, y) }. */
export function flat(W, H, { lon0 = -30, wide = 360, north = 78, south = -62 } = {}) {
  const k = Math.min(W / wide, H / (north - south))
  const x0 = (W - wide * k) / 2
  const y0 = (H - (north - south) * k) / 2
  const turn = (lon) => ((((lon - lon0) % 360) + 360) % 360)
  return {
    k, x0, y0, w: wide * k, h: (north - south) * k, lon0, wide, north,
    at: (lon, lat) => [x0 + turn(lon) * k, y0 + (north - lat) * k],
    back: (x, y) => { const lon = (x - x0) / k + lon0; return x < x0 || x > x0 + wide * k || y < y0 || y > y0 + (north - south) * k ? null : [((lon + 540) % 360) - 180, north - (y - y0) / k] },
  }
}
const ways = (l, m, shift, shut) => { let d = ''; for (let i = 0; i < l.length; i += 2) d += `${i ? 'L' : 'M'}${(m.x0 + (l[i] / 10 + shift - m.lon0) * m.k).toFixed(1)} ${(m.y0 + (m.north - l[i + 1] / 10) * m.k).toFixed(1)}`; return shut ? `${d}Z` : d }
export const edges = (m) => SHIFTS.map((s) => PLATES.map((l) => ways(l, m, s)).join('')).join('')
export const plateShape = (m, id) => SHIFTS.map((s) => PLATE_RINGS[id].map((r) => ways(r, m, s, true)).join('')).join('')

