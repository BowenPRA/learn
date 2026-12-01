// Maths 7.3, the Cross-cancel board (1 December 2026): the student taps one number, it pairs
// with the number across the ×, and the pair asks for what its numbers need
// (unit/src/utils/multiplyFractions.js; the screen is unit/src/tasks/CrossCancel.jsx).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  crossModel, startNums, pairAt, cancelKind, intoPlaces, judgeInto, judgeFactor, judgeBoard, cancelAll, divided, openPairs,
} from '../unit/src/utils/multiplyFractions.js'
import { CANCEL, MULTIPLY } from '../unit/src/data/Y7_MATH/U07_3/sums.js'

test('a tapped number pairs with the number across the ×', () => {
  assert.deepEqual(pairAt('a.n'), { top: 'a.n', bottom: 'b.d' })
  assert.deepEqual(pairAt('b.d'), { top: 'a.n', bottom: 'b.d' })
  assert.deepEqual(pairAt('b.n'), { top: 'b.n', bottom: 'a.d' })
  assert.deepEqual(pairAt('a.d'), { top: 'b.n', bottom: 'a.d' })
})

test('what a pair asks for: nothing to type, one box, two boxes, or a slip', () => {
  assert.equal(cancelKind(3, 3), 'same')
  assert.equal(cancelKind(2, 8), 'into')
  assert.equal(cancelKind(8, 2), 'into')
  assert.equal(cancelKind(4, 6), 'factor')
  assert.equal(cancelKind(5, 1), 'none')
  assert.equal(cancelKind(1, 1), 'none')
  const nums = startNums({ a: [2, 5], b: [3, 8] })
  assert.deepEqual(intoPlaces(nums, pairAt('a.n')), { small: 'a.n', big: 'b.d' })
})

test('one goes into the other: the big number typed', () => {
  assert.equal(judgeInto(8, 2, 4), 'ok')
  assert.equal(judgeInto(8, 2, 0), 'zero')
  assert.equal(judgeInto(8, 2, 6), 'took')
  assert.equal(judgeInto(8, 2, 3), 'wrong')
})

test('a common factor: both new numbers typed, any common factor counts', () => {
  assert.deepEqual(judgeFactor(4, 6, 2, 3), { verdict: 'ok', g: 2 })
  assert.deepEqual(judgeFactor(12, 18, 6, 9), { verdict: 'ok', g: 2 })
  assert.deepEqual(judgeFactor(12, 18, 2, 3), { verdict: 'ok', g: 6 })
  assert.deepEqual(judgeFactor(4, 6, 4, 6), { verdict: 'one' })
  assert.deepEqual(judgeFactor(4, 6, 0, 3), { verdict: 'zero' })
  assert.deepEqual(judgeFactor(4, 6, 2, 2), { verdict: 'mismatch', g: 2, side: 'bottom' })
  assert.deepEqual(judgeFactor(4, 6, 1, 3), { verdict: 'mismatch', g: 2, side: 'top' })
  assert.deepEqual(judgeFactor(10, 15, 2, 5), { verdict: 'mismatch', g: 5, side: 'bottom' })
  assert.deepEqual(judgeFactor(10, 15, 3, 5), { verdict: 'none' })
  assert.deepEqual(judgeFactor(10, 15, 4, 4), { verdict: 'none' })
})

test('the answer on the board: simplest is right; a pair left to cancel is pointed out', () => {
  const item = { a: [10, 21], b: [14, 15] }
  const m = crossModel(item)
  const one = divided(m.nums, pairAt('a.n'), 5) // 10 and 15 ÷ 5: 2/21 × 14/3
  assert.equal(judgeBoard(m, one, [4, 9]), 'right')
  assert.equal(judgeBoard(m, one, [28, 63]), 'more')
  const all = cancelAll(m.nums)
  assert.deepEqual(all.nums, m.after)
  assert.equal(all.made.length, 2)
  assert.equal(judgeBoard(m, all.nums, [8, 18]), 'notSimplest')
  assert.equal(judgeBoard(m, all.nums, [4, 6]), 'added')
  assert.equal(judgeBoard(m, all.nums, [140, 315]), 'notSimplest', 'the long way, not finished')
  assert.equal(judgeBoard(m, all.nums, [7, 9]), 'wrong')
})

test('every problem can be done on the board, a tap at a time', () => {
  for (const pool of [CANCEL, MULTIPLY]) {
    for (const it of pool.items) {
      const m = crossModel(it)
      let nums = m.nums
      for (let k = 0; k < 4 && openPairs(nums).length; k += 1) {
        const p = openPairs(nums)[0]
        const kind = cancelKind(nums[p.top], nums[p.bottom])
        assert.ok(['same', 'into', 'factor'].includes(kind), it.id)
        if (kind === 'into') {
          const { small, big } = intoPlaces(nums, p)
          assert.equal(judgeInto(nums[big], nums[small], nums[big] / nums[small]), 'ok', it.id)
        }
        nums = divided(nums, p, p.g)
      }
      assert.deepEqual(nums, m.after, it.id)
      assert.equal(judgeBoard(m, nums, [nums['a.n'] * nums['b.n'], nums['a.d'] * nums['b.d']]), 'right', it.id)
    }
  }
  // level 1 of Cross-cancel needs no typing at all; level 2 one box; level 3 two
  for (const it of CANCEL.items) {
    const m = crossModel(it)
    const kinds = openPairs(m.nums).map((p) => cancelKind(m.nums[p.top], m.nums[p.bottom]))
    assert.ok(kinds.includes({ 1: 'same', 2: 'into', 3: 'factor' }[it.level]), `${it.id}: ${kinds}`)
  }
})

test('the stories are in English, French and Hebrew', () => {
  for (const it of [...CANCEL.items, ...MULTIPLY.items].filter((x) => x.context)) {
    assert.ok(it.contextFr && it.contextHe, it.id)
  }
  for (const pool of [CANCEL, MULTIPLY]) {
    assert.ok(pool.titleHe)
    for (const l of pool.levels) assert.ok(l.nameFr && l.nameHe, l.name)
  }
})
