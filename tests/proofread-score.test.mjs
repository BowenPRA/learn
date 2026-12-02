// Find & Fix marks (unit/src/utils/proofread.js): fixing 3/4 of the task's mistakes
// earns full marks (Bowen, 2 December 2026); fewer earn their share of it.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { fullAt, proofreadScore, proofreadXp } from '../unit/src/utils/proofread.js'

test('full marks at 3/4 of the mistakes, rounded up', () => {
  assert.equal(fullAt(23), 18) // Unit 1
  assert.equal(fullAt(25), 19) // Unit 2
  assert.equal(fullAt(20), 15) // Unit 3
  assert.equal(proofreadScore(18, 23), 10)
  assert.equal(proofreadScore(15, 20), 10)
})

test('more than 3/4 is still 10, never more', () => {
  assert.equal(proofreadScore(23, 23), 10)
  assert.equal(proofreadScore(20, 20), 10)
})

test('one short of 3/4 is not full XP', () => {
  assert.equal(proofreadXp(17, 23, 15), 14)
  assert.equal(proofreadXp(18, 23, 15), 15)
  assert.equal(proofreadXp(14, 20, 15), 14)
})

test('the XP moves with each fix', () => {
  const xps = Array.from({ length: 19 }, (_, n) => proofreadXp(n, 23, 15))
  for (let n = 1; n < xps.length; n++) assert.ok(xps[n] >= xps[n - 1])
  assert.equal(xps[0], 0)
  assert.equal(proofreadXp(9, 23, 15), 8)
})

test('nothing to find scores 0', () => {
  assert.equal(proofreadScore(0, 0), 0)
  assert.equal(proofreadScore(0, 23), 0)
})
