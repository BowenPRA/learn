// Maths 9.2's patterns and marking (unit/src/utils/patternMarks.js) and its quiz (U09_2/quiz.js).
import test from 'node:test'
import assert from 'node:assert/strict'
import * as M from '../unit/src/utils/patternMarks.js'
import { questions } from '../unit/src/data/Y7_MATH/U09_2/quiz.js'
import { UNITS } from '../src/data/units.js'

const key = (l) => new Set(l.map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`))

test('every pattern follows its rule and no piece is there twice', () => {
  for (const [kind, { first, by }] of Object.entries(M.SHAPES)) {
    for (let n = 1; n <= 21; n++) {
      const list = M.pieces(kind, n)
      assert.equal(list.length, first + (n - 1) * by, `${kind} ${n}`)
      assert.equal(key(list).size, list.length, `${kind} ${n} has a piece twice`)
      // (the dog's head and legs move along; it is not lit piece by piece)
      if (kind !== 'longdog') assert.equal(list.filter((p) => p.b === n).length, n === 1 ? first : by, `${kind} ${n}: new pieces`)
    }
  }
})

test('the pens, the pool and the tables', () => {
  assert.deepEqual(M.PENS.map(M.penNeed), [3, 6])
  assert.deepEqual([1, 2, 3, 4, 5].map(M.poolTiles), [12, 20, 28, 36, 44])
  for (let n = 1; n <= 5; n++) {
    const ring = M.poolRing(n)
    assert.equal(ring.length, M.poolTiles(n))
    assert.equal(key(ring).size, ring.length)
    assert.equal(ring.filter((p) => p.corner).length, 4)
  }
  assert.deepEqual([36, 32, 30, 40].map((v) => M.poolMark(4, v).kind), ['right', 'corners', 'less', 'more'])
  assert.equal(M.poolMark(5, 40).kind, 'corners')
  assert.deepEqual([1, 2, 10].map(M.seats), [4, 6, 22])
  assert.deepEqual([22, 40, 24, 20].map(M.seatsMark), ['right', 'all', 'jump', 'other'])
})

test('reading the table', () => {
  const [a, b, c] = M.READS
  assert.equal(M.readMark(a, 'under', 4), 'right')
  assert.equal(M.readMark(a, 'top', 4), 'number')
  assert.equal(M.readMark(a, 'under', 3), 'swap')
  assert.equal(M.readMark(a, 'dogs', 4), 'nearly')
  assert.equal(M.readMark(a, 'top', 2), 'other')
  assert.equal(M.readMark(b, 'top', 3), 'right')
  assert.equal(M.readMark(b, 'under', 3), 'nearly')
  assert.equal(M.readMark(b, 'top', 4), 'swap')
  assert.equal(M.readMark(b, 'under', 4), 'other')
  assert.equal(M.readMark(c, 'under', 5), 'right')
  for (const q of M.READS) {
    const right = [1, 2, 3, 4, 5].flatMap((n) => ['top', 'under'].filter((r) => M.readMark(q, r, n) === 'right'))
    assert.equal(right.length, 1)
  }
})

test('the drawing: three squares to add, three to take away', () => {
  assert.deepEqual([2, 3, 4].map((n) => M.count('crown', n)), [11, 14, 17])
  assert.equal(M.pieces('crown', 3).filter((p) => M.addMark(p) === 'right').length, 3)
  assert.equal(M.addMark({ x: 0, y: -4 }), 'far')
  assert.equal(M.addMark({ x: 1, y: -1 }), 'off')
  assert.equal(M.pieces('crown', 2).filter((p) => M.takeMark(p) === 'right').length, 3)
  assert.equal(M.takeMark({ x: 0, y: 0 }), 'keep')
})

test('jumps and far patterns', () => {
  for (const { bone, picks } of M.BONES) assert.ok(picks.includes(M.jumpsTo(bone)) && picks.includes(bone))
  assert.deepEqual(M.farLines(10), [9, 54, 55])
  assert.deepEqual(M.farLines(21), [20, 120, 121])
  assert.equal(60 % M.PETALS, 0)
  assert.equal(42 % M.PETALS, 2)
})

test('the river: what is wrong, and the loads of the boat', () => {
  assert.deepEqual(M.WRONGS.map((r) => r.counts), [[4, 8, 11, 16], [6, 10, 12, 15]])
  for (const r of M.WRONGS) for (const l of r.lie) assert.equal(key(l).size, l.length)
  assert.deepEqual(M.LOADS.map((l) => l.want), [10, 53, 73])
  assert.equal(M.LOADS[2].five, 33)
  assert.equal(M.middles(10).length, 10)
  assert.equal(key([...M.middles(10), ...M.pieces('windows', 10)]).size, 63)
  assert.deepEqual([80, 58, 50, 53, 7].map((v) => M.loadMark(M.LOADS[1], v)), ['all', 'jump', 'first', 'right', 'other'])
  assert.deepEqual([66, 81, 73].map((v) => M.loadMark(M.LOADS[2], v)), ['double', 'jump', 'right'])
  assert.equal(M.loadMark(M.LOADS[0], 10), 'right')
})

test('a painted pattern grows by exactly the new ones', () => {
  let seed = 7
  const rnd = (n) => { seed = (seed * 16807) % 2147483647; return seed % n }
  for (let k = 0; k < 400; k++) {
    const used = new Set()
    const some = (n) => { const l = []; while (l.length < n) { const p = { x: rnd(9) - 4, y: rnd(7) - 3 }; const id = `${p.x},${p.y}`; if (!used.has(id)) { used.add(id); l.push(p) } } return l }
    const one = some(1 + rnd(9))
    const fresh = some(1 + rnd(8))
    const list = M.grow(one, fresh, 20)
    assert.equal(list.length, one.length + 19 * fresh.length)
    assert.equal(key(list).size, list.length)
  }
  // a star painted by hand is the star of screen 1
  const star = M.grow([{ x: 0, y: 0 }], M.pieces('burst', 2).slice(1), 10)
  assert.deepEqual([...key(star)].sort(), [...key(M.pieces('burst', 10))].sort())
  assert.equal(M.mirrored({ x: 0, y: 0 }).length, 1)
  assert.equal(M.mirrored({ x: 2, y: 1 }).length, 4)
})

test('the quiz: answers, and all three languages', () => {
  assert.equal(questions.length, 8)
  const q = Object.fromEntries(questions.map((x) => [x.id.split('_')[0], x]))
  assert.deepEqual(Object.fromEntries(Object.entries(M.DOG_PICKS).map(([k, l]) => [k, l.length])), { A: 19, B: 17, C: 17, D: 16 })
  assert.ok(q.q1.right('C') && !q.q1.right('B'))
  assert.equal(q.q2.blanks[1].correct, String(M.term(8, 7, 3)))
  assert.deepEqual(M.TABLE.list, [1, 2, 3, 4, 5].map((n) => M.term(2, 5, n)))
  assert.ok(q.q3.right({ dots: '17', pattern: '5' }) && !q.q3.right({ dots: '22', pattern: '4' }) && !q.q3.full({ dots: '17' }))
  for (const v of M.ANTS) assert.equal(M.LEGS.yes.includes(v), v % 6 === 0)
  assert.ok(q.q4.right(M.LEGS) && !q.q4.full({ yes: [30], no: [] }))
  assert.equal(q.q5.options.find((o) => o.val === q.q5.correct).text.replace(/^\w\. /, ''), String(M.term(9, 4, 11)))
  assert.equal(q.q6.blanks[1].correct, String(30 + 5 * 5))
  assert.ok(q.q7.right(M.pegs(12)) && !q.q7.right(12))
  for (const x of questions) {
    for (const f of ['title', 'expEn', 'titleFr', 'expFr', 'titleHe', 'expHe']) assert.ok(x[f], `${x.id} ${f}`)
    for (const o of x.options || []) assert.ok(o.textFr && o.textHe, `${x.id} ${o.val}`)
  }
})

test('the unit is listed: three tasks, 100 XP, in three languages', () => {
  const u = UNITS.find((x) => x.track === 'Y7_MATH' && x.unit === 'U09_2')
  assert.ok(u && !u.hidden)
  assert.equal(u.tasks.reduce((s, x) => s + x.xp, 0), 100)
  assert.deepEqual(u.classroom, { course: 'y7-math', slug: 'U09_2' })
  for (const x of [u, ...u.tasks.filter((k) => k.kind === 'engine')]) assert.ok(x.titleFr && x.titleHe)
})
