// HOW SCIENCE 6.2'S TASKS ARE MARKED, and the places and mazes they use. No React and no sound
// here, so tests/echo-unit.test.mjs can check every rule.
export const AIR = 343 // metres a second, the number of 6.1 and 6.2
export const WATER = 1500

/** Seconds an echo takes, there and back; and how far away the surface is that sent it. */
export const echoTime = (metres, speed = AIR) => (2 * metres) / speed
export const echoDistance = (seconds, speed = AIR) => (seconds * speed) / 2

/** A tap on a film's loudness strip: 'right' inside [from, to], else 'early' or 'late'. */
export const tapMark = (second, [from, to]) => (second < from ? 'early' : second > to ? 'late' : 'right')

/** "How far is the cliff?" typed after an echo of `seconds`. */
export function cliffMark(typed, seconds) {
  const v = Number(String(typed).replace(/[\s,]/g, ''))
  if (!String(typed).trim() || !Number.isFinite(v)) return null
  const far = echoDistance(seconds)
  if (Math.abs(v - far) <= 5) return 'right'
  if (Math.abs(v - 2 * far) <= 10) return 'both' // there and back: forgot the half
  return 'other'
}

// ── "Build an echo wall" ───────────────────────────────────────────────────
// The sound arrives as a flat front, cut into pieces. Each piece that meets the wall goes back
// the way a ball would: a flat wall sends the whole front back, a bumpy or a wavy one throws the
// pieces about, and a small one lets most of them go past.
export const PIECES = 13
/** How the wall's face stands at height u (−1 top … 1 bottom): how far it comes out, 0–1, and its slope. */
export function wallFace(u, { smooth, flat }) {
  let out = 0
  let slope = 0
  if (!flat) { out += 0.5 + 0.5 * Math.cos(u * 6.2); slope += Math.sin(u * 6.2 + 0.4) * 0.36 }
  if (!smooth) { out += 0.16 * (1 + Math.sin(u * 47)); slope += Math.cos(u * 47 + 0.3) * 0.36 }
  return { out, slope }
}
/** Each piece { u, hit, turn }: does it meet the wall, and by what angle it goes back (0 = straight). */
export function bounce(wall) {
  const half = wall.large ? 1.05 : 0.34
  return Array.from({ length: PIECES }, (_, i) => {
    const u = -1 + (2 * (i + 0.5)) / PIECES
    const hit = Math.abs(u) <= half
    return { u, hit, turn: hit ? 2 * Math.atan(wallFace(u, wall).slope) : 0 }
  })
}
/** The echo's loudness, 0 to 1. A simple rule, so that each change is heard: a wall that is small,
 * bumpy or wavy sends back about 0.4 of the echo it would have given. */
export const echoLoud = ({ large, smooth, flat }) => [large, smooth, flat].reduce((v, good) => v * (good ? 1 : 0.4), 1)

// ── places, for inPlace() in soundDesk.js ──────────────────────────────────
// How each place answers. The canyon's 1.5 and 3 seconds were measured from the class's film;
// the others are typical times for such rooms, not measured there.
export const PLACES = {
  cave: { tail: { secs: 4.2, loud: 1.8, wait: 0.12 }, dull: 3600 },
  canyon: { echoes: [[1.5, 0.42], [3, 0.16]], dull: 3000 },
  carpark: { tail: { secs: 2.4, loud: 1.5, wait: 0.04 }, dull: 4500 },
  bathroom: { tail: { secs: 0.95, loud: 2, wait: 0.008 }, dull: 7500 },
  bedroom: { tail: { secs: 0.22, loud: 0.2, wait: 0.006 }, dull: 2500 },
  rice: {},
}
/** The recording room, with 0 to 3 soft things in it. */
export const STUDIO = [
  { tail: { secs: 2.8, loud: 1.7, wait: 0.02 }, dull: 6500 },
  { tail: { secs: 1.6, loud: 1.1, wait: 0.02 }, dull: 5500 },
  { tail: { secs: 0.8, loud: 0.9, wait: 0.015 }, dull: 4500 },
  { tail: { secs: 0.16, loud: 0.08, wait: 0.01 }, dull: 3000 },
]

// ── "The black cave": a submarine, a square at a time ──────────────────────
// # rock · S start · T treasure. On a phone held upright the map is turned on its side.
const MAP = [
  '############',
  '#S..#....#.#',
  '###.#.##.#.#',
  '#.#...#..#.#',
  '#.###.##...#',
  '#.....#.##T#',
  '############',
]
export function maze(upright) {
  const rows = upright ? [...MAP[0]].map((_, x) => MAP.map((r) => r[x]).join('')) : MAP
  const find = (c) => { const y = rows.findIndex((r) => r.includes(c)); return { x: rows[y].indexOf(c), y } }
  return { rows, w: rows[0].length, h: rows.length, start: find('S'), end: find('T'), rock: (x, y) => rows[y]?.[x] === '#' || rows[y]?.[x] == null }
}
/** Rocks round (x, y) as an echo finds them, the nearest first: [{ x, y, far }]. */
export function rocksFrom({ rows }, from, reach = 3.6) {
  const out = []
  rows.forEach((r, y) => [...r].forEach((c, x) => {
    const far = Math.hypot(x - from.x, y - from.y)
    if (c === '#' && far <= reach) out.push({ x, y, far })
  }))
  return out.sort((a, b) => a.far - b.far)
}
/** The fewest moves from start to treasure (0: there is no way). */
export function shortest(m) {
  const seen = new Set([`${m.start.x},${m.start.y}`])
  let edge = [m.start]
  for (let n = 1; edge.length; n++) {
    const next = []
    for (const p of edge) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const q = { x: p.x + dx, y: p.y + dy }
      const k = `${q.x},${q.y}`
      if (seen.has(k) || m.rock(q.x, q.y)) continue
      if (q.x === m.end.x && q.y === m.end.y) return n
      seen.add(k); next.push(q)
    }
    edge = next
  }
  return 0
}

// ── the boat ───────────────────────────────────────────────────────────────
// Depths in metres under each place the boat can stop. A deep valley; and a flat lake floor with
// a ship on it (places 5 and 6).
export const VALLEY = [90, 105, 210, 300, 225, 110, 95]
export const LAKE = [205, 200, 208, 202, 196, 118, 132, 204, 200]
export const isWreck = (k) => LAKE[k] < 150
