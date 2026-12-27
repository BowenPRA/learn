// content/y7-science/U06_4/pacific.js
// Real maps with any longitude in the middle, from the numbers of 6.3 (U06_3/world.js).
//
//   mapOf({ x, y, w, h, west, east, north, south })
//     put(lon, lat)      a place on the map, [x, y]
//     raw(lon, lat)      the same, but a longitude outside the map stays outside it
//     land()             all the land (not Antarctica) as one path
//     softLand()         the same with the corners of the coast rounded, for maps close up
//     edges()            the plate edges as one path
//     line(list)         a list of lon, lat (tenths of a degree) as a path
//   Everything may run out of the box: put it in a clip.
import { LAND, PLATES } from '../U06_3/world.js'

const SHIFT = [-360, 0, 360]
/** lon, lat, lon, lat … in tenths → [[lon, lat]…] with no jump at the date line. */
const open = (r) => {
  const out = []
  for (let i = 0; i < r.length; i += 2) {
    let lon = r[i] / 10
    const last = out.length ? out[out.length - 1][0] : null
    if (last != null) { while (lon - last > 180) lon -= 360; while (lon - last < -180) lon += 360 }
    out.push([lon, r[i + 1] / 10])
  }
  return out
}

export function mapOf({ x, y, w, h, west, east, north, south }) {
  const sx = w / (east - west), sy = h / (north - south)
  const raw = (lon, lat) => [x + (lon - west) * sx, y + (north - lat) * sy]
  const put = (lon, lat) => { let l = lon; while (l < west) l += 360; while (l >= west + 360) l -= 360; return raw(l, lat) }
  const draw = (r, close) => {
    const pts = open(r), lo = Math.min(...pts.map((p) => p[0])), hi = Math.max(...pts.map((p) => p[0]))
    return SHIFT.filter((s) => hi + s > west && lo + s < east).map((s) => `M ${pts.map(([a, b]) => raw(a + s, b).map((v) => v.toFixed(1)).join(' ')).join(' L ')}${close ? ' Z' : ''}`).join(' ')
  }
  // round the corners of the coast (each corner becomes a curve): for maps close up
  const soft = (r) => {
    const pts = open(r), n = pts.length - (pts[0][0] === pts[pts.length - 1][0] && pts[0][1] === pts[pts.length - 1][1] ? 1 : 0)
    const lo = Math.min(...pts.map((p) => p[0])), hi = Math.max(...pts.map((p) => p[0]))
    return SHIFT.filter((s) => hi + s > west && lo + s < east).map((s) => {
      const q = pts.slice(0, n).map(([a, b]) => raw(a + s, b)), f = (v) => v.map((c) => c.toFixed(1)).join(' '), mid = (i) => { const a = q[i % n], b = q[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] }
      return `M ${f(mid(0))} ${q.map((_, i) => `Q ${f(q[(i + 1) % n])} ${f(mid(i + 1))}`).join(' ')} Z`
    }).join(' ')
  }
  const all = (one) => Object.entries(LAND).filter(([k]) => k !== 'ANT').flatMap(([, rings]) => rings.map(one)).join(' ')
  return {
    put,
    raw,
    land: () => all((r) => draw(r, true)),
    softLand: () => all(soft),
    edges: () => PLATES.map((r) => draw(r, false)).join(' '),
    line: (r) => draw(r, false),
  }
}
