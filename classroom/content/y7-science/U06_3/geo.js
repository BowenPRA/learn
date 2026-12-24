// content/y7-science/U06_3/geo.js
// Turning the numbers in world.js into maps.
//
//   turnAt(block, time)        how a block is turned at a time (quaternion, between the
//                              model's times by slerp)
//   relative(a, b, time)       how block a is turned as seen from block b
//   hammer(cx, cy, w)          the book's oval world map, w wide: { ring(points), dot(lon, lat) }
//   ortho(cx, cy, r, lon, lat) the Earth as a ball seen from above (lon, lat)
//   flat(x, y, w, h)           a plain map, longitude across and latitude up
//   placed(ring, q)            a ring of world.js turned by q, as unit vectors
import { LAND, TIMES, TURN, HOI_AN } from './world.js'

const RAD = Math.PI / 180
const unit = (lon, lat) => [Math.cos(lat * RAD) * Math.cos(lon * RAD), Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD)]
export const lonLat = ([x, y, z]) => [Math.atan2(y, x) / RAD, Math.asin(Math.max(-1, Math.min(1, z))) / RAD]
export const STILL = [1, 0, 0, 0]

export const turn = ([w, x, y, z], [a, b, c]) => {
  const tx = 2 * (y * c - z * b), ty = 2 * (z * a - x * c), tz = 2 * (x * b - y * a)
  return [a + w * tx + y * tz - z * ty, b + w * ty + z * tx - x * tz, c + w * tz + x * ty - y * tx]
}
const times = ([a, b, c, d], [e, f, g, h]) => [a * e - b * f - c * g - d * h, a * f + b * e + c * h - d * g, a * g - b * h + c * e + d * f, a * h + b * g - c * f + d * e]
const slerp = (p, q, u) => {
  let dot = p.reduce((s, v, i) => s + v * q[i], 0)
  const to = dot < 0 ? q.map((v) => -v) : q
  dot = Math.min(1, Math.abs(dot))
  const a = Math.acos(dot)
  const [k, m] = a < 1e-4 ? [1 - u, u] : [Math.sin((1 - u) * a) / Math.sin(a), Math.sin(u * a) / Math.sin(a)]
  return p.map((v, i) => k * v + m * to[i])
}

export function turnAt(block, time) {
  const q = TURN[block]
  let i = 0
  while (i < TIMES.length - 2 && TIMES[i + 1] < time) i++
  const u = Math.max(0, Math.min(1, (time - TIMES[i]) / (TIMES[i + 1] - TIMES[i])))
  return slerp(q[i], q[i + 1], u)
}
export const relative = (a, b, time) => { const [w, x, y, z] = turnAt(b, time); return times([w, -x, -y, -z], turnAt(a, time)) }

// Every ring of world.js as unit vectors, worked out once.
export const RINGS = Object.fromEntries(Object.entries(LAND).map(([k, rings]) => [k, rings.map((r) => {
  const out = []
  for (let i = 0; i < r.length; i += 2) out.push(unit(r[i] / 10, r[i + 1] / 10))
  return out
})]))
export const spot = (lon, lat) => unit(lon, lat)
export const HOI = unit(...HOI_AN)
export const placed = (ring, q) => ring.map((v) => turn(q, v))

const path = (pts) => `M ${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L ')} Z`

// Cut a ring of [lon, lat] by lon = edge, keeping one side.
function cut(ring, edge, keep) {
  const out = []
  ring.forEach((p, i) => {
    const q = ring[(i + 1) % ring.length]
    const a = keep(p[0]), b = keep(q[0])
    if (a) out.push(p)
    if (a !== b) { const u = (edge - p[0]) / (q[0] - p[0]); out.push([edge, p[1] + u * (q[1] - p[1])]) }
  })
  return out
}

export function hammer(cx, cy, w) {
  const R = w / 2
  const put = (lon, lat) => {
    const la = lat * RAD, lo = (lon * RAD) / 2, z = Math.sqrt(1 + Math.cos(la) * Math.cos(lo))
    return [cx + (R * Math.cos(la) * Math.sin(lo)) / z, cy - ((R / 2) * Math.sin(la)) / z]
  }
  return {
    dot: (v) => put(...lonLat(v)),
    /** One turned ring as an SVG path: unrolled across the date line, closed round a pole, cut at both edges. */
    ring(vs) {
      const ll = vs.map(lonLat)
      for (let i = 1; i < ll.length; i++) { while (ll[i][0] - ll[i - 1][0] > 180) ll[i][0] -= 360; while (ll[i][0] - ll[i - 1][0] < -180) ll[i][0] += 360 }
      const [a, b] = [ll[0], ll[ll.length - 1]]
      let close = b[0] - a[0]
      close = Math.abs(close) > 180 ? Math.sign(close) * 360 : 0
      if (close) {
        const pole = ll.reduce((s, p) => s + p[1], 0) < 0 ? -90 : 90
        ll.push([a[0] + close, a[1]], [a[0] + close, pole], [a[0], pole])
      }
      const lo = Math.min(...ll.map((p) => p[0])), hi = Math.max(...ll.map((p) => p[0]))
      let d = ''
      for (let k = -2; k <= 2; k++) {
        const s = 360 * k
        if (hi + s <= -180 || lo + s >= 180) continue
        let r = ll.map((p) => [p[0] + s, p[1]])
        if (lo + s < -180) r = cut(r, -180, (x) => x > -180)
        if (hi + s > 180) r = cut(r, 180, (x) => x < 180)
        if (r.length < 3) continue
        const pts = []
        r.forEach((p, i) => {
          const q = r[(i + 1) % r.length]
          pts.push(put(...p))
          // along the edge of the map, follow its curve
          if (Math.abs(p[0]) === 180 && p[0] === q[0]) { const n = Math.ceil(Math.abs(q[1] - p[1]) / 6); for (let j = 1; j < n; j++) pts.push(put(p[0], p[1] + (j / n) * (q[1] - p[1]))) }
        })
        d += path(pts)
      }
      return d
    },
  }
}

export function ortho(cx, cy, r, lon0, lat0) {
  const c = unit(lon0, lat0)
  const e = [-Math.sin(lon0 * RAD), Math.cos(lon0 * RAD), 0]
  const n = [c[1] * e[2] - c[2] * e[1], c[2] * e[0] - c[0] * e[2], c[0] * e[1] - c[1] * e[0]]
  const dotp = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
  const put = (v) => {
    let x = dotp(v, e), y = dotp(v, n)
    if (dotp(v, c) < 0) { const m = Math.hypot(x, y) || 1; x /= m; y /= m } // behind: on the rim
    return [cx + r * x, cy - r * y]
  }
  return { dot: put, front: (v) => dotp(v, c) > 0, ring: (vs) => (vs.some((v) => dotp(v, c) > 0) ? path(vs.map(put)) : '') }
}

/** A plain map: the 360° between lon0 and lon0 + 360 across w. */
export function flat(x, y, w, h, lon0 = -180, top = 84, bottom = -84) {
  const put = (lon, lat) => [x + (((lon - lon0) % 360 + 360) % 360) * (w / 360), y + ((top - lat) * h) / (top - bottom)]
  return { put }
}
/** All the land today, as one SVG path on a ball seen from (lon, lat). */
export const landOnBall = (cx, cy, r, lon, lat) => { const o = ortho(cx, cy, r, lon, lat); return Object.values(RINGS).flat().map((ring) => o.ring(ring)).join('') }
