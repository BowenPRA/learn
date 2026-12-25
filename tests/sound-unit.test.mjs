// Science 6.1's marking (unit/src/utils/soundMarks.js) and what its two scene tasks save
// (unit/src/utils/scenesSave.js).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { PUSH, VIBRATE, face, filmMark, flagMark, gesture, isLouderAndHigher, rateAt, restingAir, shapeMark, worth } from '../unit/src/utils/soundMarks.js'
import { restoreScenes, scenePart, scenesLeft } from '../unit/src/utils/scenesSave.js'

const line = (...pts) => pts.flatMap(([x, y], i) => {
  if (!i) return [{ x, y }]
  const [px, py] = pts[i - 1]
  return Array.from({ length: 10 }, (_, k) => ({ x: px + ((x - px) * (k + 1)) / 10, y: py + ((y - py) * (k + 1)) / 10 }))
})

test('the air comes back: after a push and after a vibration every particle is at home', () => {
  assert.equal(face([{ kind: 'push', t0: 0 }], PUSH.long + 0.01), 0)
  assert.ok(face([{ kind: 'push', t0: 0 }], PUSH.long / 2) > PUSH.far * 0.99)
  const vib = [{ kind: 'vib', t0: 0, t1: 4 * VIBRATE.long }]
  assert.equal(face(vib, 4 * VIBRATE.long + 0.01), 0)
  assert.ok(Math.abs(face(vib, 4 * VIBRATE.long)) < 1e-6)
  const air = restingAir({ x0: 0, x1: 700, y0: 0, y1: 300 })
  assert.ok(air.length > 200 && air.every((d) => d.x > -10 && d.x < 715))
})

test('the flag: home, on the way, at the ear', () => {
  assert.equal(flagMark(430, 420, 1000), 'home')
  assert.equal(flagMark(560, 420, 1000), 'moved')
  assert.equal(flagMark(980, 420, 1000), 'ear')
  assert.equal(flagMark(200, 420, 1000), 'moved')
})

test('a finger that moves like air, and four that do not', () => {
  assert.equal(gesture(line([0, 0], [60, 4], [-50, -3], [55, 2])), 'along')
  assert.equal(gesture(line([0, 0], [-60, 4], [50, -3], [-55, 2])), 'along') // to the left first
  assert.equal(gesture(line([0, 0], [4, 80], [-3, -70], [2, 60])), 'across')
  assert.equal(gesture(Array.from({ length: 40 }, (_, i) => ({ x: 60 * Math.cos(i / 6) - 60, y: 60 * Math.sin(i / 6) }))), 'round')
  assert.equal(gesture(line([0, 0], [400, 10])), 'away')
  assert.equal(gesture(line([0, 0], [70, 3])), 'more')
  assert.equal(gesture(line([0, 0], [70, 3], [0, 3])), 'more') // there and back once
  assert.equal(gesture(line([0, 0], [6, 3])), 'little')
  assert.equal(gesture([{ x: 0, y: 0 }]), 'little')
})

test('shaping a wave: the one change asked for, and nothing else', () => {
  const from = { height: 2, waves: 2 }
  assert.equal(shapeMark(from, { height: 4, waves: 2 }, 'louder'), 'right')
  assert.equal(shapeMark(from, { height: 4, waves: 3 }, 'louder'), 'both')
  assert.equal(shapeMark(from, { height: 2, waves: 4 }, 'louder'), 'other')
  assert.equal(shapeMark(from, { height: 1, waves: 2 }, 'louder'), 'opposite')
  assert.equal(shapeMark(from, from, 'louder'), 'same')
  assert.equal(shapeMark(from, { height: 2, waves: 0 }, 'lower'), 'right')
  assert.equal(shapeMark(from, { height: 2, waves: 3 }, 'lower'), 'opposite')
  assert.equal(shapeMark(from, { height: 0, waves: 2 }, 'lower'), 'other')
  assert.ok(isLouderAndHigher({ height: 2, waves: 2 }))
  assert.ok(!isLouderAndHigher({ height: 1, waves: 4 }) && !isLouderAndHigher({ height: 4, waves: 1 }) && !isLouderAndHigher(null))
})

test('Fix the Film: each part still wrong is named, and which way it must go', () => {
  const want = { pitch: [0, 1], loud: [2, 4], start: 5 }
  assert.deepEqual(filmMark({ pitch: 4, loud: 0, start: 0 }, want), { pitch: -1, loud: 1, start: 1 })
  assert.deepEqual(filmMark({ pitch: 1, loud: 3, start: 5.25 }, want), {})
  assert.deepEqual(filmMark({ pitch: 1, loud: 3, start: 5.5 }, want), { start: -1 })
  assert.deepEqual(filmMark({ pitch: 1, loud: 3, start: 5, off: true }, want), { off: true })
  assert.deepEqual(filmMark({ off: false }, { off: true }), { off: true })
  assert.deepEqual(filmMark({ off: true }, { off: true }), {})
  assert.equal(rateAt(3, 3), 1)
  assert.ok(rateAt(4, 3) > 1 && rateAt(2, 3) < 1)
  assert.deepEqual([worth(0), worth(1), worth(5), worth(1, 2)], [1, 0.5, 0.5, 1])
})

test('a lesson of scenes: where it opens, what it is worth, what is left to put right', () => {
  const list = [{ id: 'a', of: 0 }, { id: 'b', of: 4 }, { id: 'c', of: 1 }]
  assert.deepEqual(restoreScenes(undefined, list), { v: 1, at: 0, got: {}, data: {}, notes: {}, finished: false })
  const half = restoreScenes({ v: 1, at: 2, got: { a: 0, b: 3 } }, list)
  assert.equal(half.at, 2)
  assert.equal(scenePart(half, list), 0.6)
  assert.deepEqual(scenesLeft(half, list), ['b'])
  // a screen added later is not skipped, a mark never counts for more than its screen
  assert.equal(restoreScenes({ v: 1, at: 3, finished: true, got: { a: 0, c: 1 } }, list).at, 1)
  assert.equal(restoreScenes({ v: 1, at: 3, finished: true, got: { a: 0, b: 9, c: 1 } }, list).got.b, 4)
  assert.equal(restoreScenes({ v: 1, at: 3, finished: true, got: { a: 0, b: 4, c: 1 } }, list).finished, true)
  assert.equal(scenePart(restoreScenes({ v: 1, got: { a: 0, b: 4, c: 1 } }, list), list), 1)
})
