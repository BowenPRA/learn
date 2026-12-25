// The class noise tide's measurement (classroom/src/lib/noise/meter.js), on made-up loudness:
// one number each 50 ms, as the microphone gives it.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { MODES, createMeter, decibels, isTooLoud, percentile } from '../classroom/src/lib/noise/meter.js'

const QUIET = -60
const jitter = (n) => Math.sin(n * 12.9898) * 1.5
const run = (meter, seconds, db, from = 0) => {
  let peak = 0
  for (let t = 0; t < seconds * 1000; t += 50) {
    meter.push(db(t, t / 50) + jitter(t / 50), from + t, QUIET)
    peak = Math.max(peak, meter.read(QUIET).depth)
  }
  return { peak, end: from + seconds * 1000 }
}
const silence = () => QUIET
const klass = (above) => () => QUIET + above
// One person talking near the microphone: loud words, short gaps down to the room.
const voice = (loud) => (t) => (t % 700 < 480 ? QUIET + loud : QUIET + 4)

test('a silent room is flat, and a class talking raises the water by how loud it is', () => {
  const depth = (above) => { const m = createMeter(); run(m, 30, klass(above)); return m.read(QUIET).depth }
  assert.equal(depth(0), 0)
  const [pairs, talking, loud] = [12, 21, 36].map(depth)
  assert.ok(pairs > 0.2 && pairs < talking && talking < loud, `${pairs} ${talking} ${loud}`)
  assert.equal(loud, 1)
})

test('the teacher talking to a silent class does not raise the water, but does move its surface', () => {
  const m = createMeter()
  const { peak } = run(m, 40, voice(35))
  assert.ok(peak < 0.12, `depth ${peak}`)
  assert.ok(m.read(QUIET).chop > 0.5)
})

test('the teacher talking over a loud class does not hide it', () => {
  const m = createMeter()
  run(m, 30, (t) => Math.max(voice(35)(t), QUIET + 34))
  assert.ok(m.read(QUIET).depth > 0.95)
})

test('a cough and a slammed door leave the height alone', () => {
  const m = createMeter()
  const { peak } = run(m, 30, (t) => ((t > 10000 && t < 10400) || (t > 15000 && t < 15600) ? QUIET + 50 : QUIET))
  assert.equal(peak, 0)
})

test('it rises on 20 seconds and forgives in about 8', () => {
  const m = createMeter()
  const loud = klass(36)
  let { end } = run(m, 6, loud)
  assert.ok(m.read(QUIET).depth < 0.45, 'six loud seconds are not yet a loud class')
  ;({ end } = run(m, 20, loud, end))
  assert.equal(m.read(QUIET).depth, 1)
  // Four of these are the last of the noise leaving the four-second window.
  run(m, 12, silence, end)
  assert.equal(m.read(QUIET).depth, 0)
})

test('the surface follows the moment: up in well under a second, down in about two', () => {
  const m = createMeter()
  let { end } = run(m, 5, silence)
  ;({ end } = run(m, 0.5, klass(30), end))
  assert.ok(m.read(QUIET).chop > 0.5)
  run(m, 2.5, silence, end)
  assert.ok(m.read(QUIET).chop < 0.1)
})

test('the same class is louder for silent work than for group work', () => {
  const m = createMeter()
  run(m, 30, klass(14))
  const [a, b, c] = ['silent', 'talk', 'group'].map((mode) => m.read(QUIET, mode).depth)
  assert.ok(a > b && b > c, `${a} ${b} ${c}`)
  assert.equal(Object.keys(MODES).join(), 'silent,talk,group')
})

test('orange follows the average: a loud class turns it, a voice, a cough and the line itself do not', () => {
  const colour = (db, seconds, m = createMeter()) => {
    let loud = false
    let changes = 0
    for (let t = 0; t < seconds * 1000; t += 50) {
      m.push(db(t) + jitter(t / 50), t, QUIET)
      const next = isTooLoud(loud, m.read(QUIET).depth)
      if (next !== loud) changes += 1
      loud = next
    }
    return { loud, changes }
  }
  assert.deepEqual(colour(klass(36), 40), { loud: true, changes: 1 })
  assert.deepEqual(colour(klass(18), 40), { loud: false, changes: 0 })
  assert.deepEqual(colour(voice(40), 60), { loud: false, changes: 0 })
  assert.deepEqual(colour((t) => (t % 9000 < 500 ? QUIET + 55 : QUIET), 60), { loud: false, changes: 0 })
  // Hovering round the line for two minutes: it turns once and stays, never flickers.
  assert.ok(colour((t) => QUIET + 28 + 2 * Math.sin(t / 7000), 120).changes <= 1)
  // Loud, then settled: back to blue.
  assert.deepEqual(colour((t) => (t < 30000 ? QUIET + 36 : QUIET + 6), 50), { loud: false, changes: 2 })
})

test('reset goes back to calm, and the helpers do their sums', () => {
  const m = createMeter()
  run(m, 30, klass(30))
  m.reset()
  assert.deepEqual(m.read(QUIET), { depth: 0, chop: 0 })
  assert.equal(percentile([5, 1, 4, 2, 3], 0.2), 2)
  assert.ok(Math.abs(decibels([0.1, -0.1, 0.1, -0.1]) + 20) < 0.01)
  assert.equal(decibels([0, 0]), -90)
})
