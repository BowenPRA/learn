// Science 6.5's marking and models (unit/src/utils/eclipseMarks.js).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { BALLS, CARDS, EVENING, FOUR_MOONS, FULL_MOONS, FULL_NODES, NEAR, NEW_MOONS, NODES, PARTS, PLACES, STAND, TILTS, TOY, WISHES, covered, darkFor, darkParts, dimness, drawnHit, eclipses, edgeOf, eveningMark, fromEye, gapFor, henMark, hidesAll, hits, howlMark, isDay, kindOf, litPart, moonAt, moonIn, offBy, rayTo, seesMoon, shadowGoes, shadowOf, standAt, sunFrom, wallShadow, worth, wrongWishes } from '../unit/src/utils/eclipseMarks.js'

const near = (a, b, by = 1e-6) => assert.ok(Math.abs(a - b) <= by, `${a} is not ${b}`)
const STOPS = Array.from({ length: TOY.stops }, (_, i) => i)
const span = (list) => list.map(offBy).sort((a, b) => a - b)

test('a mark: full the first time, half after a mistake', () => {
  assert.equal(worth(0), 1)
  assert.equal(worth(1), 0.5)
})

test('the wall: which parts are dark, and where each ray ends', () => {
  assert.deepEqual(darkParts(BALLS[0]), [1, 2, 3])
  assert.deepEqual(darkParts(BALLS[1]), [0, 1])
  // the edges of the shadow are on the lines between the parts, so no part is half dark
  near(wallShadow(BALLS[0])[0], 100, 1.5); near(wallShadow(BALLS[0])[1], 400, 1.5); near(wallShadow(BALLS[1])[1], 200, 1.5)
  for (const ball of BALLS) for (const i of [0, 1, 2, 3, 4]) assert.equal(rayTo(ball, i * 100 + 50).hit, darkParts(ball).includes(i), `part ${i + 1}`)
})

test('only the dot nearest the eye hides all of the Sun', () => {
  assert.deepEqual(NEAR.dots.map((_, i) => hidesAll(i)), [true, false, false, false, false])
  assert.deepEqual(NEAR.dots.map((_, i) => Math.round(fromEye(i).cover * 100)), [100, 31, 12, 6, 4])
})

test('how much is hidden, and when it goes dark', () => {
  assert.equal(covered(0, 1, 1.04), 1)
  assert.equal(covered(3, 1, 1), 0)
  for (const p of PARTS) near(covered(gapFor(p), 1, 1.04), p, 0.001)
  const dim = PARTS.map(dimness)
  assert.ok(dim[0] === 0 && dim[1] < 0.03 && dim[2] < 0.3 && dim[3] === 1)
})

test('three photos: the dark middle, the pale edge and outside', () => {
  assert.deepEqual(STAND.places.map((d) => kindOf(standAt(d).cover)), ['none', 'part', 'all', 'part', 'none'])
  near(standAt(20).cover, 0.21, 0.01)
  assert.ok(standAt(20).apart * standAt(-20).apart < 0) // the bite is on the other side
  near(edgeOf(STAND.earth, 0).x, STAND.earth.x - STAND.earth.r)
})

test('the real months: 13 times in 2027 on the Sun’s side, two eclipses; one red Moon among five', () => {
  assert.equal(NEW_MOONS.length, 13)
  assert.deepEqual(NEW_MOONS.filter(([, , up]) => hits(up)).map(([d, m]) => [d, m]), [[6, 2], [2, 8]])
  assert.deepEqual(FULL_MOONS.filter(([, , up]) => hits(up, true)).map(([d, m]) => [d, m]), [[31, 12]])
  const count = TILTS.map((k) => eclipses(k).filter(Boolean).length)
  assert.equal(count[0], 13); assert.equal(count[2], 2)
  assert.equal(count[1], 7)
  // no month is so near the edge that a small error would change it
  for (const k of [0.4, 1]) for (const [d, m, up] of NEW_MOONS) assert.ok(Math.abs(Math.abs(up * k) - 1.4) >= 0.19, `${d}.${m} at ${k}`)
})

test('the picture from the side shows the same hits as the real heights', () => {
  NODES.forEach((n, i) => near(5.14 * Math.sin((n * Math.PI) / 180), NEW_MOONS[i][2], 0.16))
  FULL_NODES.forEach((n, i) => near(5.14 * Math.sin(((n + 180) * Math.PI) / 180), FULL_MOONS[i][2], 0.16))
  for (const k of TILTS) NODES.forEach((n, i) => assert.equal(drawnHit(n, k), hits(NEW_MOONS[i][2] * k), `${NEW_MOONS[i]} at ${k}`))
  FULL_NODES.forEach((n, i) => assert.equal(drawnHit(n, 1, true), hits(FULL_MOONS[i][2], true), `${FULL_MOONS[i]}`))
})

test('the toy: the Moon goes down the picture first, once round in 46 stops', () => {
  near(moonAt(0).x, 460); near(moonAt(0).y, 300)
  near(moonAt(11.5).y, 640); near(moonAt(23).x, 1140); near(moonAt(34.5).y, -40)
  assert.equal(offBy(45), -1); assert.equal(offBy(23), 23); assert.equal(offBy(-1), -1)
})

test('every day place has one right stop, and one step moves the shadow to the next place', () => {
  const right = Object.fromEntries(PLACES.map((d) => [d, span(STOPS.filter((s) => darkFor(d, s)))]))
  assert.deepEqual(right, { 66: [-2], 28: [-1], 0: [0], '-28': [1], '-66': [2] })
  assert.equal(kindOf(sunFrom(28, 0).cover), 'part'); assert.equal(kindOf(sunFrom(-28, 0).cover), 'part')
  assert.equal(kindOf(sunFrom(0, -1).cover), 'part'); assert.equal(kindOf(sunFrom(66, -1).cover), 'part')
  assert.equal(kindOf(sunFrom(-28, -1).cover), 'none')
  for (const s of STOPS) if (Math.abs(offBy(s)) >= 5) for (const d of PLACES) assert.equal(sunFrom(d, s).cover, 0, `stop ${s} place ${d}`)
  for (const d of [100, 145, 180, 215]) { assert.ok(!isDay(d)); assert.ok(STOPS.every((s) => sunFrom(d, s).cover === 0)) }
})

test('where the shadow goes, for the words after a miss', () => {
  near(shadowGoes(0), 0); near(shadowGoes(-1), 26, 2); near(shadowGoes(2), -68, 3)
  assert.equal(shadowGoes(-8), 'past') // the Moon straight over the hens at 66 degrees
  assert.equal(shadowGoes(20), 'behind')
  const at = { hens: 66, bruno: 28, bowen: -28 }
  assert.equal(henMark(-2, 'hens', at), 'right')
  assert.equal(henMark(-1, 'hens', at), 'bruno')
  assert.equal(henMark(1, 'hens', at), 'bowen')
  assert.equal(henMark(0, 'hens', at), 'grass')
  assert.equal(henMark(-8, 'hens', at), 'past')
  assert.equal(henMark(23, 'hens', at), 'behind')
})

test('three wishes have one answer', () => {
  assert.deepEqual(STOPS.filter((s) => !wrongWishes(s).length).map(offBy), [-1])
  assert.deepEqual(wrongWishes(0), ['bowen', 'bruno', 'hens'])
  assert.deepEqual(Object.values(WISHES).map((w) => w.want), ['all', 'part', 'none'])
})

test('the Moon is red at stops 20 to 26 only, and who sees it', () => {
  assert.deepEqual(STOPS.filter((s) => moonIn(s) === 'all'), [20, 21, 22, 23, 24, 25, 26])
  assert.deepEqual(STOPS.filter((s) => moonIn(s) === 'part'), [18, 19, 27, 28])
  assert.equal(howlMark(23), 'right'); assert.equal(howlMark(19), 'part'); assert.equal(howlMark(0), 'solar'); assert.equal(howlMark(11), 'beside'); assert.equal(howlMark(6), 'beside')
  for (const s of [20, 21, 22, 23, 24, 25, 26]) {
    for (const d of [180, 145, 215]) assert.ok(seesMoon(d, s), `${d} at ${s}`)
    for (const d of [0, 30]) assert.ok(!seesMoon(d, s), `${d} at ${s}`)
  }
  assert.ok(shadowOf(TOY.sun, TOY.earth).dark(TOY.path) > TOY.moon * 2)
})

test('Bruno’s evening: a half Moon and a thin Moon, each at its own stops', () => {
  const ok = (card) => STOPS.filter((s) => eveningMark(card, s) === 'right')
  assert.deepEqual(ok('half'), [10, 11, 12, 13]); assert.deepEqual(ok('thin'), [4, 5, 6, 7])
  near(litPart(11.5), 0.5); near(litPart(23), 1); near(litPart(0), 0)
  assert.equal(eveningMark('half', 34), 'hidden'); assert.equal(eveningMark('half', 24), 'hidden'); assert.equal(eveningMark('half', 0), 'hidden')
  assert.equal(eveningMark('half', 6), 'less'); assert.equal(eveningMark('half', 16), 'more'); assert.equal(eveningMark('thin', 12), 'more'); assert.equal(eveningMark('thin', 1), 'hidden')
  assert.equal(eveningMark('half', 18), 'red')
  assert.equal(EVENING, -90); assert.deepEqual(Object.keys(CARDS), ['half', 'thin'])
})

test('the quiz: one of the four full Moons goes red', () => {
  assert.deepEqual(FOUR_MOONS.filter((m) => hits(m.up, true)).map((m) => m.id), ['C'])
})
