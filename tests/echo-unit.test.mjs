// Science 6.2's marking and models (unit/src/utils/echoMarks.js).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { LAKE, STUDIO, VALLEY, WATER, bounce, cliffMark, echoDistance, echoLoud, echoTime, isWreck, maze, rocksFrom, shortest, tapMark } from '../unit/src/utils/echoMarks.js'

test('an echo goes there and back', () => {
  assert.equal(echoTime(343), 2)
  assert.equal(echoTime(686), 4)
  assert.equal(echoDistance(2), 343)
  assert.equal(echoDistance(0.4, WATER), 300)
})

test('how far is the cliff: the half is the thing to remember', () => {
  assert.equal(cliffMark('686', 4), 'right')
  assert.equal(cliffMark('1,372', 4), 'both')
  assert.equal(cliffMark('343', 4), 'other')
  assert.equal(cliffMark(' ', 4), null)
  assert.equal(cliffMark('abc', 4), null)
})

test('a tap on the strip', () => {
  assert.deepEqual([1, 3, 9].map((s) => tapMark(s, [2, 4])), ['early', 'right', 'late'])
})

test('large, smooth and flat give the best echo, and each one helps', () => {
  const walls = [0, 1, 2, 3, 4, 5, 6, 7].map((n) => ({ large: !!(n & 1), smooth: !!(n & 2), flat: !!(n & 4) }))
  const best = echoLoud({ large: true, smooth: true, flat: true })
  assert.equal(best, 1)
  for (const w of walls) {
    if (!(w.large && w.smooth && w.flat)) assert.ok(echoLoud(w) < 0.55, JSON.stringify(w))
    for (const k of ['large', 'smooth', 'flat']) if (!w[k]) assert.ok(echoLoud({ ...w, [k]: true }) > echoLoud(w) * 1.4, `${k} ${JSON.stringify(w)}`)
  }
  assert.ok(bounce({ large: false, smooth: true, flat: true }).some((p) => !p.hit)) // some go past a small wall
  assert.ok(bounce({ large: true, smooth: true, flat: true }).every((p) => p.hit && p.turn === 0))
})

test('the black cave can be crossed both ways up, and near rocks answer first', () => {
  for (const up of [false, true]) {
    const m = maze(up)
    const n = shortest(m)
    assert.ok(n >= 12 && n <= 26, `${n} moves`)
    const seen = rocksFrom(m, m.start)
    assert.ok(seen.length > 8 && seen.every((r, i) => !i || r.far >= seen[i - 1].far))
    assert.ok(!m.rock(m.start.x, m.start.y) && !m.rock(m.end.x, m.end.y) && m.rock(-1, 0))
  }
  assert.equal(shortest(maze(true)), shortest(maze(false)))
})

test('the boat: one deep place, one ship; the recording room gets quieter each time', () => {
  assert.equal(Math.max(...VALLEY), VALLEY[3])
  assert.deepEqual(LAKE.map((_, k) => k).filter(isWreck), [5, 6])
  STUDIO.reduce((a, b) => { assert.ok(b.tail.secs < a.tail.secs && b.tail.loud < a.tail.loud); return b })
})
