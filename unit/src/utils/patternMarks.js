// HOW MATHS 9.2'S TASKS ARE MARKED, and every pattern they show, as a list of pieces. No React here,
// so tests/pattern-unit.test.mjs can count them. A piece knows `b`, the pattern it was added in: what
// is new in pattern n is the pieces with b = n. One unit is one square, one dot or one lantern.
import { numberMark, worth } from './sequenceMarks.js'

export { numberMark, worth }

const up = (n) => Array.from({ length: n }, (_, i) => i + 1)
const at = (x, y, b) => ({ x, y, b })
const COMPASS = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]]

export const SHAPES = {
  // ── the lesson ──
  star: { first: 1, by: 6, make: (n) => [at(0, 0, 1), ...up(n - 1).flatMap((i) => [0, 60, 120, 180, 240, 300].map((d) => at(i * Math.cos((d * Math.PI) / 180), i * Math.sin((d * Math.PI) / 180), i + 1)))] },
  bridge: { first: 9, by: 5, make: (n) => [at(0, 0, 1), ...[1, 2, 3].map((y) => at(0, y, 1)), ...up(n).flatMap((i) => [at(2 * i - 1, 0, i), at(2 * i, 0, i), ...[1, 2, 3].map((y) => at(2 * i, y, i))])] },
  crown: { first: 8, by: 3, make: (n) => [...[0, 1, 2, 3, 4].map((x) => at(x, 0, 1)), ...up(n).flatMap((i) => [0, 2, 4].map((x) => at(x, -i, i)))] },
  // ── lanterns on the river ──
  burst: { first: 1, by: 8, make: (n) => [at(0, 0, 1), ...up(n - 1).flatMap((i) => COMPASS.map(([a, b]) => at(a * i, b * i, i + 1)))] },
  windows: { first: 8, by: 5, make: (n) => [...[0, 1, 2].map((y) => at(0, y, 1)), ...up(n).flatMap((i) => [at(2 * i - 1, 0, i), at(2 * i - 1, 2, i), ...[0, 1, 2].map((y) => at(2 * i, y, i))])] },
  cross: { first: 4, by: 4, make: (n) => up(n).flatMap((i) => [at(-i, -i, i), at(i - 1, -i, i), at(-i, i - 1, i), at(i - 1, i - 1, i)]) },
  arrow: { first: 6, by: 3, make: (n) => [at(0, 0, 1), at(1, 0, 1), at(2, 0, 1), ...up(n).flatMap((i) => [at(i, -i, i), at(i, i, i), ...[at(i + 2, 0, i)]])] },
  // ── the quiz ──
  longdog: { first: 11, by: 2, make: (n) => longDog(n + 2) },
  tower: { first: 7, by: 3, make: (n) => [at(0, 0, 1), ...[1, 2, 3].map((y) => at(0, -y, 1)), ...up(n).flatMap((i) => [at(-i, 0, i), at(i, 0, i), at(0, -i - 3, i)])] },
}
/** A dog of squares: a body `long` squares long and 2 high, legs `leg` high, a head and a tail. */
export function longDog(long, { leg = 1, extra = 0 } = {}) {
  const body = up(long).flatMap((x) => [at(x, 1, 1), at(x, 2, 1)])
  const legs = up(leg).flatMap((y) => [at(1, 2 + y, 1), at(long, 2 + y, 1)])
  return [...body, ...legs, at(0, 0, 1), at(long, 0, 1), at(long + 1, 0, 1), ...(extra ? [at(long + 1, 2, 1)] : [])]
}
export const pieces = (kind, n) => SHAPES[kind].make(n)
export const count = (kind, n) => pieces(kind, n).length
/** How many pieces pattern n has, from pattern 1 and the rule. */
export const term = (first, by, n) => first + (n - 1) * by
export const terms = (kind, a, b) => Array.from({ length: b - a + 1 }, (_, i) => term(SHAPES[kind].first, SHAPES[kind].by, a + i))
/** The smallest box round some pieces. */
export function around(list) {
  const xs = list.map((p) => p.x), ys = list.map((p) => p.y)
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  return { x0, x1, y0, y1, w: x1 - x0 + 1, h: y1 - y0 + 1 }
}
export const same = (p, q) => Math.abs(p.x - q.x) < 0.01 && Math.abs(p.y - q.y) < 0.01

// ── the lesson ─────────────────────────────────────────────────────────────
// 1, 11 · tables pushed together
export const seats = (tables) => 2 * tables + 2
/** How many people at 10 tables: 'right', 'all' (nobody lost a place), 'jump' (10 jumps) or 'other'. */
export const seatsMark = (v) => (v === seats(10) ? 'right' : v === 40 ? 'all' : v === seats(11) ? 'jump' : 'other')
// 2 · pens: [squares there, squares after, the trays]
export const PENS = [{ from: 1, to: 2, trays: [2, 3, 4] }, { from: 2, to: 4, trays: [6, 7, 8] }]
export const pensFor = (squares) => 3 * squares + 1
export const penNeed = (g) => pensFor(g.to) - pensFor(g.from)
// 4 · the pool: 2n by 2n of water, one row of tiles all round it
export const poolTiles = (n) => 8 * n + 4
/** The places of the tiles, in order round the pool from the top left corner. */
export function poolRing(n) {
  const s = 2 * n + 1
  const ring = []
  for (let i = 0; i < s; i++) ring.push([i, 0])
  for (let i = 0; i < s; i++) ring.push([s, i])
  for (let i = s; i > 0; i--) ring.push([i, s])
  for (let i = s; i > 0; i--) ring.push([0, i])
  return ring.map(([x, y]) => ({ x, y, corner: (x === 0 || x === s) && (y === 0 || y === s) }))
}
/** 'right', 'corners' (four sides, no corners), 'less' or 'more', and by how many. */
export function poolMark(n, v) {
  const by = Math.abs(v - poolTiles(n))
  if (!by) return { kind: 'right', by }
  return { kind: v === 8 * n ? 'corners' : v < poolTiles(n) ? 'less' : 'more', by }
}
// 5 · read the question
export const DOGS = [2, 3, 4, 5, 6]
export const READS = [{ ask: 'many', n: 4 }, { ask: 'which', v: 4 }, { ask: 'many', n: 5 }]
/** Tapped in the table: `row` 'top' (pattern numbers), 'dogs' (the picture) or 'under' (how many); `n` the pattern. */
export function readMark(q, row, n) {
  const want = q.ask === 'many' ? q.n : DOGS.indexOf(q.v) + 1
  if (n === want) {
    if (row === 'dogs') return 'nearly'
    if (q.ask === 'many') return row === 'under' ? 'right' : 'number'
    return row === 'top' ? 'right' : 'nearly'
  }
  // the same number, but in the other row
  if (q.ask === 'many' && row === 'under' && DOGS[n - 1] === q.n) return 'swap'
  if (q.ask === 'which' && row === 'top' && n === q.v) return 'swap'
  return 'other'
}
// 6 · a dog sat on pattern 3: the squares to add to pattern 2, then to take away from it
export function addMark(p) {
  const hit = pieces('crown', 4).find((q) => same(p, q))
  if (!hit) return 'off'
  return hit.b === 3 ? 'right' : hit.b === 4 ? 'far' : 'there'
}
export const takeMark = (p) => { const hit = pieces('crown', 2).find((q) => same(p, q)); return !hit ? 'off' : hit.b === 2 ? 'right' : 'keep' }
// 7 · jumps from stone 1 to the bone
export const BONES = [{ bone: 6, picks: [5, 6, 7] }, { bone: 10, picks: [9, 10, 11] }]
export const jumpsTo = (n) => n - 1
/** 8 · the three lines for a far pattern of the star. */
export const farLines = (n) => { const { first, by } = SHAPES.star; return [n - 1, (n - 1) * by, first + (n - 1) * by] }
// 10 · flowers with five petals
export const PETALS = 5

// ── Light the River ────────────────────────────────────────────────────────
/** 2 · one lantern is out, or one is too many: the four patterns as they lie on the water. */
export const WRONGS = [
  { kind: 'cross', at: 3, out: { x: 2, y: -3 } },
  { kind: 'arrow', at: 2, extra: { x: 3, y: -1 } },
].map((r) => {
  const lie = up(4).map((n) => { const l = pieces(r.kind, n); return n !== r.at ? l : r.out ? l.filter((p) => !same(p, r.out)) : [...l, { ...r.extra, b: 0 }] })
  return { ...r, spot: r.out || r.extra, lie, counts: lie.map((l) => l.length) }
})
/** The yellow light in the middle of each window. */
export const middles = (n) => up(n).map((i) => at(2 * i - 1, 1, i))
/** 3 · what the boat is asked to bring. */
export const LOADS = [
  { id: 'yellow', kind: 'windows', n: 10, want: 10 },
  { id: 'red', kind: 'windows', n: 10, want: term(8, 5, 10) },
  { id: 'burst', kind: 'burst', n: 10, five: term(1, 8, 5), want: term(1, 8, 10) },
]
/** What went wrong: 'all' (8 for every window), 'jump' (10 jumps), 'first' (pattern 1 forgotten), 'double' or 'other'. */
export function loadMark(load, v) {
  if (v === load.want) return 'right'
  const { first, by } = SHAPES[load.kind]
  if (load.id !== 'yellow') {
    if (load.five && v === 2 * load.five) return 'double'
    if (v === first + load.n * by) return 'jump'
    if (load.id === 'red' && v === first * load.n) return 'all'
    if (v === load.n * by) return 'first'
  }
  return 'other'
}
/** 4 · their own pattern: 2 lanterns, add 4. */
export const OWN = { first: 2, by: 4 }

/**
 * How a painted pattern grows: pattern n of `one` (pattern 1) and `fresh` (the new ones). Every new
 * lantern goes on outwards from the middle `c`, straight or slanting, past the others beside it,
 * and never lands on one that is there. So each pattern has exactly fresh.length more.
 */
export function grow(one, fresh, n, c = { x: 0, y: 0 }) {
  const way = (p) => { const [a, b] = [p.x - c.x, p.y - c.y]; if (!a && !b) return COMPASS[6]; const k = Math.round(Math.atan2(b, a) / (Math.PI / 4)); return COMPASS[(k + 8) % 8] }
  const along = (p, d) => (p.x * d[0] + p.y * d[1]) / (d[0] && d[1] ? 2 : 1)
  const list = [...one.map((p) => at(p.x, p.y, 1)), ...(n > 1 ? fresh.map((p) => at(p.x, p.y, 2)) : [])]
  const used = new Set(list.map((p) => `${p.x},${p.y}`))
  const movers = fresh.map((p) => {
    const d = way(p)
    const beside = fresh.filter((q) => way(q) === d).map((q) => along(q, d))
    return { x: p.x, y: p.y, d, by: Math.floor(Math.max(...beside) - Math.min(...beside)) + 1 }
  })
  for (let k = 3; k <= n; k++) {
    for (const m of movers) {
      m.x += m.d[0] * m.by; m.y += m.d[1] * m.by
      while (used.has(`${m.x},${m.y}`)) { m.x += m.d[0]; m.y += m.d[1] }
      used.add(`${m.x},${m.y}`)
      list.push(at(m.x, m.y, k))
    }
  }
  return list
}
/** One tap in the mirror puts up to four lanterns, round the middle. */
export const mirrored = ({ x, y }) => [[x, y], [-y, x], [-x, -y], [y, -x]].filter(([a, b], i, l) => l.findIndex(([c, d]) => c === a && d === b) === i).map(([a, b]) => ({ x: a + 0, y: b + 0 }))

// ── the quiz ───────────────────────────────────────────────────────────────
export const DOG_PICKS = { A: longDog(7), B: longDog(5, { leg: 2 }), C: longDog(6), D: longDog(5, { extra: 1 }) }
export const TABLE = { list: [2, 7, 12, 17, 22], want: { dots: 17, pattern: 5 } }
export const tableFull = (a) => !!a && ['dots', 'pattern'].every((k) => numberMark(a[k] ?? '', TABLE.want[k]) !== 'none')
export const tableRight = (a) => !!a && ['dots', 'pattern'].every((k) => numberMark(a[k] ?? '', TABLE.want[k]) === 'right')
export const LEGS = { yes: [30, 48, 60], no: [26, 41, 56] }
export const ANTS = [30, 26, 48, 41, 60, 56]
const inBoth = (a) => ANTS.map((v) => (a?.yes?.includes(v) ? 'yes' : a?.no?.includes(v) ? 'no' : null))
export const antsFull = (a) => inBoth(a).every(Boolean)
export const antsRight = (a) => inBoth(a).every((k, i) => k && LEGS[k].includes(ANTS[i]))
export const pegs = (shirts) => shirts + 1
