// Maths 9.1's marking and numbers (unit/src/utils/sequenceMarks.js) and its quiz (U09_1/quiz.js).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as M from '../unit/src/utils/sequenceMarks.js'
import { questions } from '../unit/src/data/Y7_MATH/U09_1/quiz.js'
import { thickness } from '../classroom/content/y7-math/U09_1/thickness.js'
import { UNITS } from '../src/data/units.js'

test('a rule of one or two steps makes its sequence', () => {
  assert.deepEqual(M.sequence(7, [['+', 6]], 4), [7, 13, 19, 25])
  assert.deepEqual(M.sequence(96, [['÷', 2]], 4), [96, 48, 24, 12])
  assert.deepEqual(M.sequence(3, [['×', 3], ['−', 4]], 4), [3, 5, 11, 29])
  assert.notDeepEqual(M.sequence(1, [['+', 2], ['×', 3]], 4), M.sequence(1, [['×', 3], ['+', 2]], 4))
  assert.deepEqual(M.within(5, [['+', 8]], 16), [5, 13])
  assert.deepEqual(M.within(15, [['−', 2]], 16), [15, 13, 11, 9, 7, 5, 3, 1])
  assert.deepEqual(M.within(4, [['×', 1]], 16), [4]) // it stays where it is: one beat, not for ever
})

test('a typed number: right, wrong, or nothing yet', () => {
  assert.equal(M.numberMark('8', 8), 'right')
  assert.equal(M.numberMark(' 1 024 ', 1024), 'right')
  assert.equal(M.numberMark('−20', -20), 'right')
  assert.equal(M.numberMark('9', 8), 'other')
  for (const x of ['', ' ', '-', '−']) assert.equal(M.numberMark(x, 8), 'none')
})

test('screens 2 and 3: the paper doubles, and the 4th term is not the number 4', () => {
  assert.deepEqual(M.LAYERS, [1, 2, 4, 8, 16, 32])
  assert.equal(M.placeMark(M.LAYERS, 3, 4), 'right')
  assert.equal(M.placeMark(M.LAYERS, 2, 4), 'number')
  assert.equal(M.placeMark(M.LAYERS, 5, 4), 'other')
})

test('screen 4: every row of every river has one right stone, and wrong ones say why', () => {
  for (const r of M.RIVERS) {
    r.rows.forEach((row, i) => {
      assert.equal(row.filter((v) => M.stoneMark(r, i + 3, v) === 'right').length, 1, `${row}`)
      assert.equal(new Set(row).size, 3)
      for (const v of row) if (v !== r.list[i + 3]) assert.ok(['way', 'step'].includes(M.stoneMark(r, i + 3, v)))
    })
    assert.ok(r.list.every(Number.isInteger))
  }
  assert.equal(M.stoneMark(M.RIVERS[1], 3, 50), 'way') // up, when the numbers go down
  assert.deepEqual(M.RIVERS.map((r) => r.ops[0][0]), ['+', '−', '÷'])
})

test('screen 5: the wall holds six Years of the Goat, two given', () => {
  const on = M.GOATS.filter((y) => y >= M.WALL.from && y <= M.WALL.to)
  assert.deepEqual(on, [1979, 1991, 2003, 2015, 2027, 2039])
  assert.ok(M.GOATS_GIVEN.every(M.isGoat))
  assert.ok(!M.isGoat(2025))
  assert.ok(M.GOATS[0] - 12 < M.WALL.from && M.GOATS[5] + 12 > M.WALL.to) // no seventh one on it
  assert.deepEqual(M.yearMiss(2025, M.GOATS_GIVEN), { from: 2015, by: 10 })
  assert.deepEqual(M.yearMiss(1993, M.GOATS_GIVEN), { from: 2003, by: -10 })
})

test('screen 6: only two stones next to each other, both clean, show the rule', () => {
  const right = []
  for (let a = 0; a < 6; a++) for (let b = a + 1; b < 6; b++) if (M.pairMark(a, b) === 'right') right.push([a, b])
  assert.deepEqual(right, [[3, 4]])
  assert.equal(M.pairMark(0, 3), 'far')
  assert.equal(M.pairMark(0, 1), 'mud')
  assert.deepEqual(M.ROAD.order.map((i) => M.ROAD.list[i]), [51, 78, 87])
  assert.deepEqual([...M.ROAD.order].sort(), M.ROAD.mud)
  assert.equal(M.muddyMiss(5, 69), 'way')
  assert.equal(M.muddyMiss(5, 52), 'sum')
  assert.equal(M.muddyMiss(2, 60), 'way')
  assert.equal(M.muddyMiss(1, 88), 'sum')
})

test('screen 7: both rules start 4, 8, and a wrong rule says where it stops working', () => {
  const [add, times] = M.ROADS
  assert.deepEqual([add.list.slice(0, 3), times.list.slice(0, 3)], [[4, 8, 12], [4, 8, 16]])
  assert.deepEqual([add.list[6], times.list[6]], [28, 256])
  assert.deepEqual(M.ruleMiss(['+', 4], 16), { from: 8, makes: 12, want: 16 })
  assert.deepEqual(M.ruleMiss(['×', 2], 12), { from: 8, makes: 16, want: 12 })
  assert.deepEqual(M.ruleMiss(['+', 8], 12), { from: 4, makes: 12, want: 8 })
})

test('screens 8 and 9: the machine line by line, and only one way to build each', () => {
  assert.deepEqual(M.works(M.MACHINE), [[3, 9, 5], [5, 15, 11], [11, 33, 29]])
  for (const b of M.BUILDS) {
    const right = []
    for (const p of M.PARTS) for (const q of M.PARTS) if (p !== q && M.buildMark(b, [p, q]).at < 0) right.push([p, q])
    assert.deepEqual(right, [b.ops])
  }
  const trap = M.buildMark(M.BUILDS[1], [['×', 2], ['+', 3]]) // right for the 2nd term, wrong for the 3rd
  assert.deepEqual([trap.made[1], trap.at], [5, 2])
})

test('screen 11: one right tap in each row, the dots only when they are at the end', () => {
  for (const r of M.ENDS) {
    assert.equal(r.list.filter((_, i) => M.endMark(r, i) === 'right').length, 1)
    assert.equal(r.last, r.list.length - 1)
    assert.equal(!!r.more, r.list[r.last] === '…')
  }
  assert.equal(M.endMark(M.ENDS[0], 3), 'goes')
  assert.equal(M.endMark(M.ENDS[1], 2), 'early')
  assert.equal(M.endMark(M.ENDS[2], 3), 'dots')
  assert.equal(M.next(0, M.ENDS[3].more), -20)
})

test('screen 12: 41 folds are not enough and 42 are', () => {
  assert.ok(M.high(41) < M.MOON_AWAY && M.high(42) > M.MOON_AWAY)
  assert.ok(M.high(41) > M.MOON_AWAY / 2)
  assert.equal(thickness(13), '82\u00a0cm')
  assert.equal(Math.round(M.high(13) * 100), 82) // beside Mr Bowen, in centimetres:
  assert.equal(Math.round(M.high(14) * 100), 164) // seen to be double
  assert.ok(M.high(14) < 1.8 && M.high(27) > 8849 && M.high(37) > 12742000)
  assert.equal(M.heightMark(1.6, M.high(14)), 'right')
  assert.equal(M.heightMark(0.92, M.high(14)), 'low') // a little more is not double
  assert.equal(M.heightMark(2, M.high(14)), 'high')
  assert.equal(M.heightMark(M.MOON_AWAY, M.high(42)), 'right')
  assert.equal(M.heightMark(3e8, M.high(42)), 'low')
})

test('Make the Beat: the beats, the broken beats and the tunes', () => {
  assert.deepEqual(M.PLAYS.map((p) => p.list), [[1, 5, 9, 13], [5, 13]])
  for (const b of M.BROKEN) {
    assert.equal(b.heard.filter((v, i) => v !== b.list[i]).length, 1)
    assert.ok(!b.list.includes(b.now))
    // no other single change mends it: the beats round the wrong one fix the rule
    assert.ok(b.at > 0 && b.at < b.list.length - 1)
  }
  assert.deepEqual(M.TUNES.map((x) => x.list), [[1, 4, 7, 10, 13], [15, 13, 11, 9, 7], [1, 2, 4, 8, 16]])
  assert.ok(M.TUNES.every((x) => x.list.every((v) => v >= 1 && v <= 16)))
  assert.equal(M.tuneMark(M.TUNES[0], 1, ['+', 3]), 'right')
  assert.equal(M.tuneMark(M.TUNES[0], 8, ['+', 3]), 'first')
  assert.equal(M.tuneMark(M.TUNES[1], 15, ['+', 2]), 'way')
  assert.equal(M.tuneMark(M.TUNES[2], 1, ['+', 1]), 'rule')
})

test('Make the Beat: both play on 4 and 16, and the studio goes on past the first bar', () => {
  assert.deepEqual(M.TOGETHER, [4, 16])
  assert.deepEqual([4, 7, 8, 2].map(M.togetherMark), ['both', 'bell', 'clap', 'none'])
  const upTo = (n, first, op) => Array.from({ length: n }, (_, i) => i + 1).filter((v) => M.isTerm(v, first, op))
  assert.deepEqual(upTo(16, 1, ['+', 3]), M.within(1, [['+', 3]], 16))
  assert.deepEqual(upTo(40, 2, ['×', 2]), [2, 4, 8, 16, 32])
  assert.deepEqual(upTo(40, 15, ['−', 4]), [3, 7, 11, 15])
  assert.deepEqual(upTo(40, 5, ['×', 1]), [5])
})

test('the quiz: eight questions, each with one right answer that its rule gives', () => {
  assert.equal(questions.length, 8)
  const q = Object.fromEntries(questions.map((x) => [x.id, x]))
  assert.ok(q.q1_lift.right([22, 14, 18]))
  for (const a of [null, [14], [14, 18], [14, 18, 20], [2, 6, 10]]) assert.ok(!q.q1_lift.right(a))
  assert.deepEqual(M.sequence(2, [['+', 4]], 6), [...M.LIFT.given, ...M.LIFT.want])
  assert.equal(q.q2_cats.blanks[1].correct, String(M.sequence(30, [['+', 2], ['−', 5]], 5)[4]))
  assert.deepEqual(['p0', 'p1', 'p2', 'p3', 'p4'].filter(q.q3_board.right), ['p3'])
  assert.deepEqual(M.PRICES.list.filter((v, i) => v !== 15 * (i + 1)), [65])
  assert.deepEqual(M.sequence(M.BACK.want[0], [['+', 6]], 5), [...M.BACK.want, ...M.BACK.given])
  assert.ok(q.q4_back.right({ 1: '25', 2: ' 31' }))
  for (const a of [null, {}, { 1: '25' }, { 1: '31', 2: '25' }]) assert.ok(!q.q4_back.right(a))
  const key = q.q5_fourth.options.find((o) => o.val === q.q5_fourth.correct)
  assert.equal(key.text, `B. ${M.sequence(50, [['−', 8]], 4)[3]}`)
  assert.deepEqual(['A', 'B', 'C', 'D'].filter(q.q6_machine.right), ['B'])
  const sorted = q.q7_sort.correctSets
  assert.deepEqual([...sorted.finite, ...sorted.infinite].sort(), q.q7_sort.bank.map((x) => x.id).sort())
  for (const x of q.q7_sort.bank) if (/\d/.test(x.text)) assert.equal(sorted.infinite.includes(x.id), x.text.endsWith('…'), x.text)
  assert.ok(q.q7_sort.right({ finite: ['hour', 'book', 'four'], infinite: ['dots', 'even', 'down'] }))
  for (const a of [null, { finite: ['book'], infinite: [] }, { finite: ['book', 'four', 'down'], infinite: ['dots', 'hour', 'even'] }]) assert.ok(!q.q7_sort.right(a))
  // an answer on a picture is complete only when every part is there
  assert.deepEqual([[14], [14, 18], [14, 18, 20]].map(q.q1_lift.full), [false, false, true])
  assert.deepEqual([{ 1: '25' }, { 1: '25', 2: '' }, { 1: '3', 2: '4' }].map(q.q4_back.full), [false, false, true])
  assert.deepEqual([{ finite: ['book'], infinite: [] }, { finite: ['book', 'four', 'down'], infinite: ['dots', 'hour', 'even'] }].map(q.q7_sort.full), [false, true])
  assert.equal(q.q8_two.correct, 'C')
  for (const x of questions) for (const k of ['title', 'titleFr', 'titleHe', 'expEn', 'expFr', 'expHe']) assert.ok(x[k], `${x.id} ${k}`)
})

test('the unit: three tasks, 100 XP, with the 9.1 deck beside it', () => {
  const u = UNITS.find((x) => x.track === 'Y7_MATH' && x.unit === 'U09_1')
  assert.deepEqual(u.tasks.map((x) => [x.id, x.xp]), [['lesson', 35], ['beat', 40], ['quiz', 25]])
  assert.ok(!u.hidden)
  assert.deepEqual(u.classroom, { course: 'y7-math', slug: 'U09_1' })
})
