// HOW SCIENCE 6.4'S TASKS ARE MARKED, and the places and numbers they use. No React here, so
// tests/change-unit.test.mjs can check every rule. The block of "Build a Planet" is planet/planet.js.
import { QUAKES, VOLCANOES } from '../../../classroom/content/y7-science/U06_4/quakes.js'
import { worth } from './soundMarks.js'

export { worth }

// ── "Where?": rings on the map ─────────────────────────────────────────────
// The map: longitude 20 to 380 with the Pacific in the middle, 62° south to 72° north, degrees as wide as they are high.
export const MAP = { west: 20, east: 380, north: 72, south: -62 }
export const RING = 9 // degrees: the ring is a circle on the map, 18° across (2000 km at the equator)
const wrap = (lon) => ((((lon - MAP.west) % 360) + 360) % 360) + MAP.west
const list = (l, by) => { const out = []; for (let i = 0; i < l.length; i += by) out.push([wrap(l[i] / 10), l[i + 1] / 10, l[i + 2], l[i + 3]]); return out }
export const quakes = list(QUAKES, 4)
export const volcanoes = list(VOLCANOES, 2)
/** Inside the circle that is drawn, so the number is what the student can count. */
const inRing = ([lon, lat], [x, y]) => Math.hypot(Math.min(Math.abs(lon - x), 360 - Math.abs(lon - x)), lat - y) <= RING
export const caught = (what, at) => what.filter((q) => inRing(q, [wrap(at[0]), at[1]])).length
/** All that several rings catch, nothing counted twice. */
export const caughtAll = (what, rings) => what.filter((q) => rings.some((r) => inRing(q, [wrap(r[0]), r[1]]))).length
export const ENOUGH = 3 // volcanoes in a ring
export const ringMark = (at) => (caught(volcanoes, at) >= ENOUGH ? 'right' : 'few')
/** Rings must not lie on each other: a new place is a new place. */
export const sameSpot = (a, b) => Math.hypot(wrap(a[0]) - wrap(b[0]), a[1] - b[1]) < RING

// ── "How did they move?" ───────────────────────────────────────────────────
export const PHOTOS = [{ id: 'road', move: 'past' }, { id: 'iceland', move: 'apart' }, { id: 'folds', move: 'together' }]

// ── "Which one goes down?" ─────────────────────────────────────────────────
export const FLAGS = [760, 880, 1016, 1200, 1384]
export const flagMark = (x) => (x === 1016 ? 'right' : x < 1016 ? 'shallow' : 'none')

// ── "Magma or lava?" ───────────────────────────────────────────────────────
export const RISE = 6 // seconds from the magma chamber to the surface
export const LATE = 2
/** Pressed s seconds after Go; the dot comes out at RISE. */
export const lavaMark = (s, out = RISE) => (s < out - 0.05 ? 'early' : s <= out + LATE ? 'right' : 'late')

// ── "Three signs" ──────────────────────────────────────────────────────────
export const SIGNS = ['active', 'dormant', 'extinct']
export const HILLS = [{ id: 'krakatau', sign: 'active' }, { id: 'kilimanjaro', sign: 'dormant' }, { id: 'bienho', sign: 'extinct' }]

// ── "Only the volcano" ─────────────────────────────────────────────────────
export const ONLY = ['crater', 'magma', 'vent']
export const BOTH = ['layers', 'snow', 'rock']

// ── "How far will it jump?" ────────────────────────────────────────────────
export const CM = 4 // a year
export const jump = (years) => (years * CM) / 100 // metres
export const RULER = [0, 2, 4, 6, 8, 10]
export const jumpMark = (m, years) => { const want = jump(years); return m === want ? 'right' : m === 0 ? 'none' : m < want ? 'short' : 'far' }

// ── "The small one": four earthquakes of 2024 ──────────────────────────────
export const FOUR = [
  { id: 'taiwan', lon: 121.6, lat: 23.8, mag: 7.4 }, { id: 'japan', lon: 131.5, lat: 31.8, mag: 7.1 },
  { id: 'philippines', lon: 123.2, lat: 6.1, mag: 7.1 }, { id: 'konplong', lon: 108.25, lat: 14.85, mag: 5.0 },
]
export const SMALL = 'konplong'

// ── "Everest" ──────────────────────────────────────────────────────────────
export const GAPS = ['sea', 'together', 'folded', 'mountain']

// ── Build a Planet, "The map" ──────────────────────────────────────────────
// Five plates on 1200 × 560. The middle one is still; round it left, right, top, bottom.
export const MIDDLE = { x: [380, 820], y: [150, 410] }
export const PLATES = [
  { id: 'left', kind: 'ocean', go: [1, 0] }, { id: 'right', kind: 'land', go: [-1, 0] },
  { id: 'top', kind: 'land', go: [1, 0] }, { id: 'bottom', kind: 'ocean', go: [0, 1] },
]
export const ASKS = [{ id: 'volcano', want: 'left' }, { id: 'folds', want: 'right' }, { id: 'crust', want: 'bottom' }, { id: 'past', want: 'top' }, { id: 'house', want: 'middle' }]
/** What a boundary makes: from what its two plates are and how they move, never typed in. */
export function makes(id) {
  const p = PLATES.find((q) => q.id === id)
  const inwards = { left: p.go[0], right: -p.go[0], top: p.go[1], bottom: -p.go[1] }[id]
  return inwards > 0 ? (p.kind === 'ocean' ? 'volcano' : 'folds') : inwards < 0 ? 'crust' : 'past'
}
/** The lines from the corners of the middle plate to the corners of the map are boundaries too. */
const CORNERS = [[[380, 150], [0, 0]], [[820, 150], [1200, 0]], [[380, 410], [0, 560]], [[820, 410], [1200, 560]]]
const toLine = (x, y, [a, b]) => { const dx = b[0] - a[0], dy = b[1] - a[1], u = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(x - a[0] - u * dx, y - a[1] - u * dy) }
const EDGES = { left: [[380, 150], [380, 410]], right: [[820, 150], [820, 410]], top: [[380, 150], [820, 150]], bottom: [[380, 410], [820, 410]] }
/** The boundary nearest to a tap, and how far it is. */
export function nearestEdge(x, y) {
  let best = null
  for (const [id, e] of Object.entries(EDGES)) { const d = toLine(x, y, e); if (!best || d < best.d) best = { id, d } }
  return best
}
export const toEdge = (x, y) => Math.min(...Object.values(EDGES).map((e) => toLine(x, y, e)), ...CORNERS.map((c) => toLine(x, y, c)))
export const SAFE = 90
export const houseMark = (x, y) => (toEdge(x, y) >= SAFE ? 'right' : 'shakes')
