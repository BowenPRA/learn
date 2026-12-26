// Maths 9.3's marking and numbers (unit/src/utils/nthMarks.js) and its quiz (U09_3/quiz.js).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as M from '../unit/src/utils/nthMarks.js'
import { BALLS, questions } from '../unit/src/data/Y7_MATH/U09_3/quiz.js'
import { UNITS } from '../src/data/units.js'

// Every rule in Workbook 9.3 and on the classroom deck: the quiz may use none of them.
const WORKBOOK = '2n 3n 4n 5n 8n 9n 10n 12n 17n 30n 40n 50n −4n −5n n+1 n+2 n+3 n+4 n+6 n+7 n+8 n+10 n+13 n+14 n+16 n+19 n+24 n+30 n−5 n−7 n−8 n−10 n−11 n−12 n−18 n−20 n−22 5−n 11−n 18−n 2−n −16−n'.split(' ')
const DECK = '6n 7n 11n 13n 14n 15n 18n 20n 22n 25n 35n 70n −3n 343n n+5 n+9 n+12 n+15 n+20 n+22 n+23 n+34 n+40 n+50 n+70 n+199 n−1 n−2 n−3 n−4 n−6 n−9 10−n 20−n 30−n 50−n 70−n'.split(' ')
const flat = (r) => M.rule(r).replace(/[\s\u00a0]/g, '')

test('a rule takes a position number to its term', () => {
  assert.deepEqual([['×', 6], ['+', 9], ['−', 4], ['from', 10]].map((r) => M.terms(r, 3)), [[6, 12, 18], [10, 11, 12], [-3, -2, -1], [9, 8, 7]])
  assert.equal(M.sum(['×', 21], 3), '21 × 3 = 63')
  assert.equal(M.sum(['−', 4], 1), '1 − 4 = −3')
  assert.equal(M.num(-12), '−12')
})

test('screens 1 and 11: ticket 24 for the first dog, 123 for the last', () => {
  assert.equal(M.term(M.VET, 1), 24)
  assert.equal(M.term(M.VET, 100), 123)
  assert.deepEqual(M.GUESSES.map((g) => g.v), [124, 2400, 123])
  assert.deepEqual([24, 1, 9].map(M.addMiss), ['first', 'step', 'other'])
  assert.deepEqual([124, 2400, 23].map(M.lastMiss), ['first', 'times', 'other'])
})

test('screen 2: what each wrong number means', () => {
  assert.deepEqual(M.LINE.ask.map((k) => M.term(M.SIX, k)), [12, 18, 60, 600])
  assert.deepEqual([[10, 10], [10, 16], [10, 24], [10, 61], [2, 8]].map(([k, v]) => M.lineMiss(k, v)), ['number', 'plus', 'other-dog', 'other', 'plus'])
})

test('screen 3: one right cell each time, and a 6 in both rows', () => {
  for (const ask of [0, 1]) {
    const right = []
    for (const row of [0, 1]) for (let k = 1; k <= M.TABLE.n; k++) if (M.cellMark(ask, row, k) === 'right') right.push([row, k])
    assert.deepEqual(right, [[[0, 4]], [[1, 6]]][ask])
  }
  assert.equal(M.cellMark(0, 1, 4), 'term')
  assert.equal(M.cellMark(1, 1, 1), 'number')
  assert.equal(M.cellMark(1, 0, 6), 'position')
  assert.equal(M.term(M.SIX, 4), 24)
})

test('screen 5: four different signs, each right once', () => {
  assert.equal(new Set(M.SIGNS.map(flat)).size, 4)
  assert.deepEqual([...M.SAID].sort(), [0, 1, 2, 3])
  assert.equal(M.signMark(3, 2), 'from21')
  assert.equal(M.signMark(2, 3), 'fromN')
  assert.equal(M.signMark(0, 1), 'reads')
})

test('screen 6: 213 is 21 and 3 side by side', () => {
  assert.deepEqual(M.PUTS.map(({ r, k }) => M.term(r, k)), [63, 61, 32])
  assert.deepEqual([[0, 213], [0, 21], [0, 24], [1, 550], [2, 48], [2, -32], [2, 7]].map(([i, v]) => M.putMiss(M.PUTS[i], v)), ['glued', 'glued', 'added', 'timesed', 'added', 'back', 'other'])
})

test('screen 7: the first four terms are on the number line, and the traps have a name', () => {
  assert.deepEqual(M.MAKES.map((r) => M.terms(r, 4)), [[-3, -2, -1, 0], [3, 2, 1, 0]])
  for (const r of M.MAKES) assert.ok(M.terms(r, 4).every((v) => M.STONES.includes(v)))
  const [a, b] = M.MAKES
  assert.deepEqual([M.stoneMark(a, 0, -4), M.stoneMark(a, 0, 1), M.stoneMark(a, 0, 3), M.stoneMark(b, 0, 4), M.stoneMark(b, 0, -3), M.stoneMark(a, 0, 2)], ['zero', 'position', 'turned', 'zero', 'turned', 'other'])
})

test('screen 8: Mr Bowen never gets there, however slowly the student reads', () => {
  assert.equal(M.bowenAt(0), 1)
  assert.ok(M.bowenAt(20) < 40)
  for (const s of [60, 600, 36000]) assert.ok(M.bowenAt(s) < 90)
  assert.deepEqual(M.RACES.map((r) => M.term(r, 100)), [1900, 148])
  assert.deepEqual([M.raceMiss(M.RACES[0], 119), M.raceMiss(M.RACES[1], 149), M.raceMiss(M.RACES[1], 4800)], ['added', 'first', 'timesed'])
})

test('screen 9: one card fits all five terms, one fits only the first, one not even that', () => {
  for (const { r, cards } of M.FINDS) {
    const stops = cards.map((c) => M.runRule(c, r).at)
    assert.deepEqual([...stops].sort(), [-1, 0, 1], flat(r))
    assert.equal(cards.filter((c) => M.same(c, r)).length, 1)
  }
})

test('screen 10: 10, 4 and 0 steps above; the other two rules fit only Bruno', () => {
  const { dogs, rule, cards } = M.STAIRS
  assert.deepEqual(dogs.map((k) => M.term(rule, k)), [10, 4, 0])
  assert.ok(cards.every((c) => M.term(c, 5) === 10))
  for (const c of cards) if (!M.same(c, rule)) assert.ok(M.term(c, 11) !== 4 && M.term(c, 15) !== 0)
  assert.deepEqual([[5, 5], [5, 11], [5, 9], [11, 5], [5, 7]].map(([k, v]) => M.aboveMiss(k, v)), ['step', 'own', 'last', 'own', 'other'])
})

test('Drone Show: one drone for each ring, one rule for each line, one pair that meets', () => {
  assert.deepEqual(M.FLY.rings.map((h) => M.droneFor(M.FLY.rule, h)), [4, 3, 5])
  for (const { r, n, cards } of M.LINES) {
    assert.ok(M.terms(r, n).every((h) => h >= 1 && h <= M.TOP))
    assert.equal(cards.filter((c) => M.runRule(c, r, n).at < 0).length, 1)
    assert.ok(cards.every((c) => M.runRule(c, r, n).at <= 1), 'a wrong rule is seen at drone 1 or 2')
  }
  assert.deepEqual(M.WET, [1, 2])
  assert.deepEqual([1, 3, 4].map(M.waterMark), ['right', 'sits', 'flies'])
  assert.deepEqual(M.MEETS.map((m) => [M.meetAt(m), M.term(m.a, M.meetAt(m))]), [[3, 6], [5, 10]])
  for (const m of M.MEETS) {
    assert.equal(M.DRONES.filter((k) => M.term(m.a, k) === M.term(m.b, k)).length, 1)
    assert.ok(M.DRONES.every((k) => [m.a, m.b].every((r) => M.term(r, k) >= 1 && M.term(r, k) <= M.TOP)))
  }
  for (const show of M.SHOWS) for (const r of show) {
    assert.deepEqual(M.clampRule(r), r)
    for (let k = 1; k <= M.SHOW.n; k++) assert.equal(typeof M.seen(r, k), 'number', `${flat(r)} drone ${k}`)
  }
})

test('the quiz: eight questions, each with one right answer that its rule gives', () => {
  const q = Object.fromEntries(questions.map((x) => [x.id, x]))
  assert.equal(questions.length, 8)
  assert.equal(q.q1_position.blanks[1].correct, '4')
  assert.equal(M.term(['×', 24], 4), 96)
  const opt = Object.fromEntries(q.q2_from.options.map((o) => [o.val, o.text.slice(3).split(', ').map((v) => Number(v.replace('−', '-')))]))
  assert.deepEqual(opt[q.q2_from.correct], M.terms(['from', 45], 4))
  assert.equal(q.q3_times.blanks[1].correct, String(M.term(['×', 31], 3)))
  assert.deepEqual(['p3', 'p4', 'p5', 'p6'].filter(q.q4_comics.right), ['p5'])
  assert.equal(M.term(['+', 55], 5), 60)
  assert.equal(q.q5_double.blanks[1].correct, String(M.term(['+', 55], 10)))
  assert.deepEqual(['s0', 's1', 's2', 's3'].filter(q.q6_signs.right), ['s1'])
  assert.deepEqual(M.terms(M.SIGNS_QUIZ.r, 4), [37, 74, 111, 148])
  assert.equal(M.runRule(['+', 36], M.SIGNS_QUIZ.r, 4).at, 1)
  assert.deepEqual(M.MATCH.seqs.map((r) => M.terms(r, 3)), [[27, 54, 81], [27, 28, 29], [27, 26, 25], [-27, -26, -25]])
  let a = null
  for (const [i, j] of [[0, 1], [1, 3], [2, 2], [3, 0]]) { assert.ok(!q.q7_match.full(a)); a = M.lay(a, i, j) }
  assert.ok(q.q7_match.full(a) && q.q7_match.right(a))
  assert.ok(!q.q7_match.right([3, 1, 2, 0]))
  assert.deepEqual(M.lay([1, null, null, null], 1, 1), [null, 1, null, null]) // the one that lay there goes back
  assert.equal(BALLS, 36)
  assert.equal(M.term(['+', 35], 1), BALLS)
  assert.equal(q.q8_balls.blanks[1].correct, String(M.term(['+', 35], 60)))
})

test('the quiz uses no rule of the Workbook or the deck, and is whole in three languages', () => {
  const used = [['×', 24], ['from', 45], ['×', 31], ['×', 32], ['+', 55], ...M.SIGNS_QUIZ.cards, ...M.MATCH.rules, ['+', 35]].map(flat)
  for (const r of used) assert.ok(!WORKBOOK.includes(r) && !DECK.includes(r), r)
  for (const x of questions) {
    for (const k of ['title', 'titleFr', 'titleHe', 'expEn', 'expFr', 'expHe']) assert.ok(x[k]?.length > 9, `${x.id} ${k}`)
    assert.ok(!/school|trường|học sinh/i.test(JSON.stringify([x.title, x.expEn])))
    if (x.textParts) assert.ok(x.textPartsFr?.length === x.textParts.length && x.textPartsHe?.length === x.textParts.length)
  }
})

test('the unit is listed: three tasks, 100 XP, English, French and Hebrew', () => {
  const u = UNITS.find((x) => x.unit === 'U09_3')
  assert.deepEqual(u.tasks.map((k) => [k.id, k.xp]), [['lesson', 35], ['show', 40], ['quiz', 25]])
  assert.ok(u.titleFr && u.titleHe && u.subtitleFr && u.subtitleHe)
})
