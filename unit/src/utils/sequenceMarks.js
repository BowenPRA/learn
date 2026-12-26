// HOW MATHS 9.1'S TASKS ARE MARKED, and every number they show. No React here, so
// tests/sequence-unit.test.mjs can check every rule. A rule is a list of steps, one or two:
// [['+', 6]] is "add 6", [['×', 3], ['−', 4]] is "multiply by 3, then subtract 4". Every
// sequence on a screen is worked out from its first term and its rule.
import { worth } from './soundMarks.js'

export { worth }

const DO = { '+': (v, n) => v + n, '−': (v, n) => v - n, '×': (v, n) => v * n, '÷': (v, n) => v / n }
/** One step of a rule: step(5, ['×', 3]) is 15. */
export const step = (v, [op, n]) => DO[op](v, n)
/** The term after v. */
export const next = (v, ops) => ops.reduce(step, v)
/** The first `n` terms. */
export function sequence(first, ops, n) {
  const list = [first]
  while (list.length < n) list.push(next(list[list.length - 1], ops))
  return list
}
/** Its terms from 1 to `top` (the beats of a bar, the notes of a marimba): it stops when it leaves them. */
export function within(first, ops, top, most = 16) {
  const list = []
  for (let v = first; v >= 1 && v <= top && Number.isInteger(v) && list.length < most && !list.includes(v); v = next(v, ops)) list.push(v)
  return list
}
/** Is `v` a term of the sequence, however far it goes on? (the studio, beat after beat) */
export function isTerm(v, first, [op, n]) {
  if (op === '+') return v >= first && (v - first) % n === 0
  if (op === '−') return v <= first && v >= 1 && (first - v) % n === 0
  let x = first
  while (n > 1 && x < v) x *= n
  return x === v
}
/** "+ 6", as it is written on an arrow. */
export const sign = ([op, n]) => `${op}\u00a0${n}`

/** A typed number: 'right', 'none' (nothing typed yet) or 'other'. */
export function numberMark(typed, right) {
  const s = String(typed).replace(/[\s,]/g, '').replace(/^-/, '−').replace('−', '-')
  if (!s || s === '-' || !Number.isFinite(Number(s))) return 'none'
  return Number(s) === right ? 'right' : 'other'
}

// ── the lesson ─────────────────────────────────────────────────────────────
// 2, 3 · the folded paper
export const LAYERS = sequence(1, [['×', 2]], 6)
/** Tap the 4th term: 'right', 'number' (the number 4, not the 4th term) or 'other'. */
export const placeMark = (list, i, want) => (i === want - 1 ? 'right' : list[i] === want ? 'number' : 'other')

// 4 · three rivers: three stones given, then three rows with one right stone in each
export const RIVERS = [
  { first: 7, ops: [['+', 6]], rows: [[26, 25, 24], [31, 29, 32], [38, 43, 37]] },
  { first: 60, ops: [['−', 9]], rows: [[33, 32, 34], [25, 23, 24], [16, 15, 14]] },
  { first: 96, ops: [['÷', 2]], rows: [[0, 12, 14], [6, 0, 4], [2, 1, 3]] },
].map((r) => ({ ...r, list: sequence(r.first, r.ops, 6) }))
/** Why a stone is wrong: it is right but too early or too late, on the wrong side, or just off. */
export function stoneMark(river, k, v) {
  const want = river.list[k]
  if (v === want) return 'right'
  const before = river.list[k - 1]
  return (v - before) * (want - before) < 0 ? 'way' : 'step'
}

// 5 · the Years of the Goat, on a wall of 70 years
export const WALL = { from: 1975, to: 2044 }
export const GOATS = sequence(1979, [['+', 12]], 6)
export const GOATS_GIVEN = [2003, 2015]
export const isGoat = (year) => GOATS.includes(year)
/** How far a tapped year is from the nearest one that is known: { from, by }, `by` never 0. */
export function yearMiss(year, known) {
  const from = known.reduce((a, b) => (Math.abs(year - b) < Math.abs(year - a) ? b : a))
  return { from, by: year - from }
}

// 6 · the road to Huế: kilometre stones, some under mud
export const ROAD = { list: sequence(96, [['−', 9]], 6), mud: [1, 2, 5], order: [5, 2, 1] }
/** Two stones tapped: do they show the rule? 'right', 'mud' (one cannot be read), 'far' (not neighbours). */
export function pairMark(a, b) {
  if (ROAD.mud.includes(a) || ROAD.mud.includes(b)) return 'mud'
  return Math.abs(a - b) === 1 ? 'right' : 'far'
}

/** A wrong number for muddy stone i: 'way' (it goes the wrong way from the stone beside it) or 'sum'. */
export function muddyMiss(i, v) {
  const near = ROAD.list[i === 5 ? 4 : i + 1]
  return (v - near) * (ROAD.list[i] - near) < 0 ? 'way' : 'sum'
}

// 7 · 4, 8, …: two rules
export const ROADS = [
  { id: 'add', ops: [['+', 4]], list: sequence(4, [['+', 4]], 7) },
  { id: 'times', ops: [['×', 2]], list: sequence(4, [['×', 2]], 7) },
]

/** Where a rule stops working on 4, 8, third: { from, makes, want }. */
export function ruleMiss(op, third) {
  const one = step(4, op)
  return one === 8 ? { from: 8, makes: step(8, op), want: third } : { from: 4, makes: one, want: 8 }
}

// 8 · the machine: multiply by 3, then subtract 4
export const MACHINE = { first: 3, ops: [['×', 3], ['−', 4]], count: 4 }
/** Every number the machine makes: [[in, middle, out], …]. */
export const works = ({ first, ops, count }) => sequence(first, ops, count).slice(0, -1).map((v) => [v, step(v, ops[0]), next(v, ops)])

// 9 · "then": build the machine from four parts
export const PARTS = [['×', 2], ['+', 3], ['×', 3], ['+', 2]]
export const BUILDS = [
  { first: 1, ops: [['+', 2], ['×', 3]] }, // read from the words
  { first: 1, ops: [['×', 3], ['+', 2]] }, // read from the sequence
].map((b) => ({ ...b, list: sequence(b.first, b.ops, 4) }))
/** The machine the student built against the one asked for. `at`: the first term that is wrong, or −1. */
export function buildMark(build, ops) {
  const made = sequence(build.first, ops, 4)
  return { made, at: made.findIndex((v, i) => v !== build.list[i]) }
}

// 11 · tap the last term, or the three dots. '…' is a tile like the others; `last` is its place
export const ENDS = [
  { list: [7, 14, 21, 28, '…'], last: 4, more: [['+', 7]] },
  { list: [7, 14, 21, 28], last: 3 },
  { list: [1, 2, 3, '…', 30], last: 4 },
  { list: [60, 40, 20, 0, '…'], last: 4, more: [['−', 20]] },
  { list: [9, 18, 27, '…', 900], last: 4 },
]
export const endMark = (round, i) => (i === round.last ? 'right' : round.list[i] === '…' ? 'dots' : round.list[round.last] === '…' ? 'goes' : 'early')

// 12 · to the Moon. One sheet is 0.1 mm; the height after n folds in metres
export const high = (n) => 0.0001 * 2 ** n
export const MOON_AWAY = 384400000
/** A tap at `m` metres when the paper should be at `want`: near enough, too low or too high. */
export function heightMark(m, want) {
  if (m < want * 0.86) return 'low'
  return m > want * 1.16 ? 'high' : 'right'
}

// ── Make the Beat ──────────────────────────────────────────────────────────
export const BEATS = 16
/** Job 1: tap the beats of the drum, then of the clap. */
export const PLAYS = [
  { voice: 'drum', first: 1, ops: [['+', 4]] },
  { voice: 'clap', first: 5, ops: [['+', 8]] },
].map((p) => ({ ...p, list: within(p.first, p.ops, BEATS) }))
/** Job 2: one beat is in the wrong place. */
export const BROKEN = [
  { voice: 'bell', first: 3, ops: [['+', 4]], at: 2, now: 10 },
  { voice: 'wood', first: 1, ops: [['×', 2]], at: 2, now: 5 },
].map((b) => { const list = within(b.first, b.ops, BEATS); return { ...b, list, heard: list.map((v, i) => (i === b.at ? b.now : v)) } })
/** Job 3: three tunes to copy, five notes each. */
export const TUNES = [
  { first: 1, ops: [['+', 3]] },
  { first: 15, ops: [['−', 2]] },
  { first: 1, ops: [['×', 2]] },
].map((x) => ({ ...x, list: sequence(x.first, x.ops, 5) }))
/** What is wrong with the student's tune: 'right', 'first', 'way' (up or down) or 'rule'. */
export function tuneMark(tune, first, op) {
  const mine = sequence(first, [op], 5)
  if (mine.every((v, i) => v === tune.list[i])) return 'right'
  if (first !== tune.first) return 'first'
  return Math.sign(mine[1] - mine[0]) !== Math.sign(tune.list[1] - tune.list[0]) ? 'way' : 'rule'
}
/** Job 4: two rules at once. On which beats do both play? */
export const PAIR = [
  { voice: 'bell', first: 1, ops: [['+', 3]] },
  { voice: 'clap', first: 4, ops: [['+', 4]] },
].map((p) => ({ ...p, list: within(p.first, p.ops, BEATS) }))
export const TOGETHER = PAIR[0].list.filter((v) => PAIR[1].list.includes(v))
/** A beat tapped: 'both', the one voice that plays there, or 'none'. */
export const togetherMark = (v) => (TOGETHER.includes(v) ? 'both' : PAIR.find((p) => p.list.includes(v))?.voice || 'none')

// ── the quiz ───────────────────────────────────────────────────────────────
export const LIFT = { floors: 24, given: [2, 6, 10], want: [14, 18, 22] }
export const liftFull = (a) => Array.isArray(a) && a.length === LIFT.want.length
export const liftRight = (a) => Array.isArray(a) && a.length === LIFT.want.length && LIFT.want.every((v) => a.includes(v))
/** The first two terms, typed: { 1: '25', 2: '31' }, the same form as before the row of tiles. */
export const BACK = { want: [25, 31], given: [37, 43, 49] }
export const backFull = (a) => BACK.want.every((_, i) => String(a?.[i + 1] ?? '').trim() !== '')
export const backRight = (a) => BACK.want.every((v, i) => numberMark(a?.[i + 1] ?? '', v) === 'right')
/** Sorted into boxes: { finite: [ids], infinite: [ids] }. Full when every one of `sets` is in a box. */
export const sortFull = (a, sets) => Object.values(a || {}).flat().length === Object.values(sets).flat().length
export const sortRight = (a, sets) => Object.entries(sets).every(([k, ids]) => (a?.[k] || []).length === ids.length && ids.every((id) => a[k].includes(id)))
export const PRICES = { list: [15, 30, 45, 65, 75], wrong: 3 }
export const QUIZ_SEQUENCE = [3, 8, 18, 38]
export const QUIZ_MACHINES = [
  { id: 'A', ops: [['×', 2], ['+', 1]] },
  { id: 'B', ops: [['+', 1], ['×', 2]] },
  { id: 'C', ops: [['×', 3], ['−', 1]] },
  { id: 'D', ops: [['+', 3], ['+', 2]] },
]
export const machineRight = (id) => { const m = QUIZ_MACHINES.find((x) => x.id === id); return !!m && sequence(3, m.ops, 4).every((v, i) => v === QUIZ_SEQUENCE[i]) }
