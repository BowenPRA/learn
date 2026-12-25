// Where every piece of land stands at a time, for the maps of this unit. The past is the classroom
// deck's plate model (Müller and others, 2019, in world.js); the future is a guess: every plate goes
// on as it has gone for the last 10 million years. India stays with Asia then, since it has hit it.
// Pure numbers, no React: utils/earthMarks.js and the tests use it too.
import { RINGS, lonLat, spot, turn, turnAt } from '../../../../../../classroom/content/y7-science/U06_3/geo.js'
import { LAND } from '../../../../../../classroom/content/y7-science/U06_3/world.js'

export { RINGS, lonLat, spot, turn }
export { hammer, ortho, placed } from '../../../../../../classroom/content/y7-science/U06_3/geo.js'

const RAD = Math.PI / 180
export const BLOCKS = ['NAM', 'CAR', 'ICE', 'GRN', 'SAM', 'AFR', 'MAD', 'ARA', 'IND', 'IRN', 'INC', 'SCH', 'NCH', 'AUS', 'ANT', 'SIB', 'EUR']
export const YOUNG = { CAR: 70, ICE: 25 } // islands that were not there yet
export const OLDEST = 225
export const FUTURE = -50

export const STILL = [1, 0, 0, 0]
export const undo = ([w, x, y, z]) => [w, -x, -y, -z]
export const times = ([a, b, c, d], [e, f, g, h]) => [a * e - b * f - c * g - d * h, a * f + b * e + c * h - d * g, a * g - b * h + c * e + d * f, a * h + b * g - c * f + d * e]
/** `part` of a turn: 2 = twice as far round the same axis. */
export function part(q, u) {
  const [w, x, y, z] = q[0] < 0 ? q.map((v) => -v) : q
  const s = Math.hypot(x, y, z)
  if (s < 1e-9) return STILL
  const a = Math.atan2(s, w) * u
  const k = Math.sin(a) / s
  return [Math.cos(a), x * k, y * k, z * k]
}
/** The whole Earth turned `deg` east, so another place is in the middle of the map. */
export const eastward = (deg) => [Math.cos((deg * RAD) / 2), 0, 0, Math.sin((deg * RAD) / 2)]

/** How a block is turned `time` million years ago (below 0: from now on). */
export function turnOf(block, time) {
  if (time >= 0) return turnAt(block, time)
  return part(undo(turnAt(block === 'IND' || block === 'IRN' ? 'SIB' : block, 10)), -time / 10)
}
/** Every block at one time; `from` keeps one block still, `east` turns the whole map. */
export function turnsAt(time, { from, east = 0 } = {}) {
  let base = from ? undo(turnOf(from, time)) : STILL
  if (east) base = times(eastward(east), base)
  return Object.fromEntries(BLOCKS.filter((b) => time <= (YOUNG[b] ?? 999)).map((b) => [b, times(base, turnOf(b, time))]))
}
/** Kilometres over the ground between two places (unit vectors). */
export const kmBetween = (a, b) => 6371 * Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])))
/** Where a place on a block stood at a time. */
export const rode = (block, lon, lat, time) => turn(turnOf(block, time), spot(lon, lat))

// ── from a tap back to a place ─────────────────────────────────────────────
const RADS = (v) => v * RAD
/** The place (a unit vector) under a point of a ball seen from above [lon, lat], or null beside it. */
export function underBall(x, y, { cx, cy, r, ball }) {
  const [px, py] = [(x - cx) / r, (cy - y) / r]
  const d = px * px + py * py
  if (d > 1) return null
  const z = Math.sqrt(1 - d)
  const [lo, la] = ball.map(RADS)
  const f = [Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la)]
  const e = [-Math.sin(lo), Math.cos(lo), 0]
  const n = [-Math.sin(la) * Math.cos(lo), -Math.sin(la) * Math.sin(lo), Math.cos(la)]
  return [0, 1, 2].map((k) => px * e[k] + py * n[k] + z * f[k])
}
/** The same for the oval map (Hammer), r half its width. */
export function underOval(x, y, { cx, cy, r }) {
  const a = (x - cx) / r
  const b = (cy - y) / (r / 2)
  if (a * a + b * b > 1) return null
  const z = Math.sqrt(1 - (a * a) / 2 - (b * b) / 2)
  const lat = Math.asin(Math.max(-1, Math.min(1, Math.SQRT2 * b * z)))
  const lon = 2 * Math.atan2(Math.SQRT2 * a * z, 2 * z * z - 1)
  return [Math.cos(lat) * Math.cos(lon), Math.cos(lat) * Math.sin(lon), Math.sin(lat)]
}
/** Which piece of land is at a place, with the land turned as in `turns`? A finger may miss by `near` degrees. */
export function landAt(v, turns, only = BLOCKS, near = 0) {
  if (!v) return null
  const hit = only.find((b) => turns[b] && covers(b, lonLat(turn(undo(turns[b]), v))))
  if (hit || !near) return hit || null
  let best = null
  for (const b of only) {
    if (!turns[b]) continue
    const u = turn(undo(turns[b]), v)
    const d = Math.max(...RINGS[b].flat().map((p) => p[0] * u[0] + p[1] * u[1] + p[2] * u[2]))
    if (d > Math.cos(RADS(near)) && (!best || d > best.d)) best = { b, d }
  }
  return best?.b || null
}
function covers(block, [lon, lat]) {
  if (block === 'ANT' && lat < -84) return true
  return LAND[block].some((ring) => {
    let on = false
    const [x, y] = [lon * 10, lat * 10]
    for (let i = 0, j = ring.length - 2; i < ring.length; j = i, i += 2) {
      const [ax, ay, bx, by] = [ring[i], ring[i + 1], ring[j], ring[j + 1]]
      if (Math.abs(ax - bx) < 1800 && ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) on = !on
    }
    return on
  })
}
