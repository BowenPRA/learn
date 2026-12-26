// HOW MATHS 9.3'S TASKS ARE MARKED, and every number they show. No React here, so
// tests/nth-unit.test.mjs can check every rule. A rule is the classroom deck's own (rules.js there):
// ['×', 6] is 6n, ['+', 9] is n + 9, ['−', 4] is n − 4, ['from', 10] is 10 − n. Every term on a
// screen is worked out from its position number and its rule.
import { put, rule, term, terms } from '../../../classroom/content/y7-math/U09_3/rules.js'
import { numberMark } from './sequenceMarks.js'
import { worth } from './soundMarks.js'

export { numberMark, put, rule, term, terms, worth }

/** A number as we write it: a real minus sign, and a space in the thousands from 10 000. */
export const num = (v) => { const s = String(Math.abs(v)); return `${v < 0 ? '−' : ''}${s.length > 4 ? s.replace(/\B(?=(\d{3})+$)/g, '\u00a0') : s}` }
/** The whole sum: "6 × 3 = 18". */
export const sum = (r, k) => `${put(r, k)} = ${num(term(r, k))}`
/** Is it the same rule? */
export const same = (a, b) => a[0] === b[0] && a[1] === b[1]

// ── the lesson ─────────────────────────────────────────────────────────────
// 1, 11 · the vet: every ticket is the dog's number + 23
export const VET = ['+', 23]
export const GUESSES = [{ id: 'plus24', v: 124 }, { id: 'times24', v: 2400 }, { id: 'plus23', v: term(VET, 100) }]
export const addMiss = (v) => (v === 24 ? 'first' : v === 1 ? 'step' : 'other')
export const lastMiss = (v) => (v === 124 ? 'first' : v === 2400 || v === 2300 ? 'times' : 'other')

// 2 · the line: every dog says its number × 6
export const SIX = ['×', 6]
export const LINE = { shown: [1, 2, 3, 10, 100], ask: [2, 3, 10, 100] }
export function lineMiss(k, v) {
  if (v === k) return 'number'
  if (v === k + 6) return 'plus'
  if (v !== term(SIX, k) && v > 0 && v % 6 === 0 && v / 6 < k) return 'other-dog' // what dog v / 6 says
  return 'other'
}

// 3 · the table of the same dogs: 6 is a position number and a term
export const TABLE = { rule: SIX, n: 6, asks: [{ row: 0, k: 4 }, { row: 1, k: 6 }] }
/** Tap the position number of 24 (0), then the 6th term (1). `row` 0 is the position numbers. */
export function cellMark(ask, row, k) {
  const want = TABLE.asks[ask]
  if (row === want.row && k === want.k) return 'right'
  if (ask === 0) return row === 1 && k === want.k ? 'term' : 'lost'
  if (row === 0 && k === want.k) return 'position'
  return row === 1 && term(SIX, k) === want.k ? 'number' : 'lost'
}

// 4 · any number in place of n, then one more after 6 × n is written 6n
export const TAGS = [7, 20, 1000]
export const OPENS = 8
export const DOG_N = ['alphabet', 'dog100', 'right'] // 6 × 14, 600, 6 × n

// 5 · four sentences, four signs, always 21
export const SIGNS = [['×', 21], ['+', 21], ['−', 21], ['from', 21]]
export const SAID = [0, 1, 2, 3] // the order the sentences come in
export const signMark = (want, got) => (want === got ? 'right' : want === 3 && got === 2 ? 'from21' : want === 2 && got === 3 ? 'fromN' : 'reads')

// 6 · put it in
export const PUTS = [{ r: ['×', 21], k: 3 }, { r: ['+', 11], k: 50 }, { r: ['from', 40], k: 8 }]
export function putMiss({ r: [op, a], k }, v) {
  if (op === '×' && (v === Number(`${a}${k}`) || v === a)) return 'glued' // 213: read as "twenty-one three"
  if (op === '×' && v === a + k) return 'added'
  if (op === '+' && v === a * k) return 'timesed'
  if (op === 'from' && (v === a + k || v === -(a - k))) return v > 0 ? 'added' : 'back'
  return 'other'
}

// 7 · tap the first four terms on a number line
export const STONES = [-4, -3, -2, -1, 0, 1, 2, 3, 4]
export const MAKES = [['−', 4], ['from', 4]]
/** `at` is how many terms are there already; `v` is the stone tapped. */
export function stoneMark(r, at, v) {
  const k = at + 1
  if (v === term(r, k)) return 'right'
  if (at === 0 && v === term(r, 0)) return 'zero'
  if (v === -term(r, k)) return 'turned'
  if (v === k) return 'position'
  return 'other'
}

// 8 · the race: Mr Bowen adds again and again and gets slower, so a slow reader always wins
export const RACES = [['×', 19], ['+', 48]]
export const bowenAt = (secs) => 1 + Math.floor((85 * secs) / (secs + 50))
export function raceMiss([op, a], v) {
  if (op === '×') return v === 100 + a ? 'added' : v === 99 * a || v === 101 * a ? 'near' : 'other'
  return v === 100 + a + 1 ? 'first' : v === 100 * a || v === 100 * (a + 1) ? 'timesed' : 'other'
}

// 9 · a rule runs along the table and stops at the first position where it does not fit
export const FINDS = [
  { r: ['×', 33], cards: [['+', 33], ['×', 33], ['+', 32]] },
  { r: ['+', 18], cards: [['×', 19], ['+', 19], ['+', 18]] },
  { r: ['−', 13], cards: [['−', 13], ['−', 12], ['×', -12]] },
]
/** { made: what the card gives for 1 to 5, at: the first place it fails (from 0), or −1 } */
export function runRule(card, want, n = 5) {
  const made = terms(card, n)
  return { made, at: made.findIndex((v, i) => v !== term(want, i + 1)) }
}

// 10 · Bruno's stairs, the real photo: the dogs are on steps 5, 11 and 15, and 15 is the top
export const STAIRS = { top: 15, dogs: [5, 11, 15], rule: ['from', 15], cards: [['+', 5], ['from', 15], ['×', 2]] }
export const aboveMiss = (k, v) => (v === k ? 'step' : v === STAIRS.top - k + 1 ? 'own' : v === STAIRS.top - k - 1 ? 'last' : 'other')

// ── the Drone Show ───────────────────────────────────────────────────────────
export const DRONES = [1, 2, 3, 4, 5, 6]
export const FLY = { rule: ['×', 2], first: 1, rings: [8, 6, 10] }
/** The drone that flies to a height, or undefined. */
export const droneFor = (r, h) => DRONES.find((k) => term(r, k) === h)
export const TOP = 12 // the highest a drone can be seen in the first four screens
export const LINES = [
  { r: ['+', 5], n: 6, cards: [['+', 6], ['+', 5], ['×', 6]] },
  { r: ['×', 3], n: 4, cards: [['+', 3], ['+', 2], ['×', 3]] },
  { r: ['from', 9], n: 6, cards: [['from', 9], ['−', 1], ['from', 8]] },
]
export const WATER = ['−', 3]
export const WET = DRONES.filter((k) => term(WATER, k) < 0)
export const waterMark = (k) => { const h = term(WATER, k); return h < 0 ? 'right' : h === 0 ? 'sits' : 'flies' }
export const MEETS = [
  { a: ['×', 2], b: ['from', 9] },
  { a: ['×', 2], b: ['+', 5] },
]
export const meetAt = ({ a, b }) => DRONES.find((k) => term(a, k) === term(b, k))

// the studio: four groups of eight drones, heights 0 to 16, under the water down to −3
export const SHOW = { n: 8, top: 16, low: -3, most: { '×': 4, '+': 8, '−': 8, from: 17 }, least: { '×': 1, '+': 1, '−': 1, from: 1 } }
export const clampRule = ([op, a]) => [op, Math.max(SHOW.least[op], Math.min(SHOW.most[op], a))]
/** Where drone k of a group is seen: its height, 'up' (out of the picture) or 'down'. */
export const seen = (r, k) => { const h = term(r, k); return h > SHOW.top ? 'up' : h < SHOW.low ? 'down' : h }
/** Shows that look good; every light of them is in the picture. */
export const SHOWS = [
  [['+', 1], ['from', 10], ['+', 6], ['from', 15]], // two crosses
  [['+', 8], ['+', 5], ['+', 2], ['−', 1]], // four lines side by side
  [['×', 1], ['×', 2], ['from', 17], ['from', 9]], // a star
  [['×', 2], ['+', 4], ['×', 1], ['−', 3]], // a fan
]

// ── the quiz ────────────────────────────────────────────────────────────────
export const PILES = { pages: 32, want: 160, piles: [3, 4, 5, 6] }
export const pileRight = (a) => a === `p${PILES.want / PILES.pages}`
export const SIGNS_QUIZ = { r: ['×', 37], cards: [['+', 37], ['×', 37], ['+', 36], ['from', 37]] }
export const signRight = (a) => a === `s${SIGNS_QUIZ.cards.findIndex((c) => same(c, SIGNS_QUIZ.r))}`
// four sequences that start with 27 or −27, and their four rules. The answer is a list: for each
// sequence, the place of the rule it lies under, or null
export const MATCH = { seqs: [['×', 27], ['+', 26], ['from', 28], ['−', 28]], rules: [['−', 28], ['×', 27], ['from', 28], ['+', 26]] }
export const matchFull = (a) => Array.isArray(a) && a.length === MATCH.seqs.length && a.every((v) => v != null)
export const matchRight = (a) => matchFull(a) && a.every((v, i) => same(MATCH.rules[v], MATCH.seqs[i]))
/** Lay sequence i under rule j; what lay there goes back. */
export const lay = (a, i, j) => MATCH.seqs.map((_, k) => (k === i ? j : a?.[k] === j ? null : a?.[k] ?? null))
