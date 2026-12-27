// Science 6.3's marking and models (unit/src/utils/earthMarks.js, U06_3/earth/turns.js).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { CITIES, DRILL, EARTH, FLAMES, GAPS, HOLE, JOINED, LAYERS, LEAVES, LOOKS, ROCKS, SEA_PLATES, SPOTS, TIMES, apart, drift, flow, glows, heatAt, holeMark, inLake, indiaAt, indiaMark, layerAt, layerMiss, movedApart, numberMark, oldest, pairKind, plateAt, reaches, rockMark } from '../unit/src/utils/earthMarks.js'
import { BLOCKS, STILL, kmBetween, landAt, lonLat, ortho, part, rode, spot, times, turn, turnOf, turnsAt, underBall, underOval, undo, hammer } from '../unit/src/data/Y7_SCI/U06_3/earth/turns.js'

const near = (a, b, by = 1e-6) => assert.ok(Math.abs(a - b) <= by, `${a} is not ${b}`)

test('the layers fill the Earth, and the 12 km hole is still in the crust', () => {
  LAYERS.reduce((a, b) => { assert.equal(a.to, b.from); return b })
  assert.equal(LAYERS[3].to, EARTH)
  assert.deepEqual([HOLE, 1500, 4000, 5900, EARTH].map(layerAt), ['crust', 'mantle', 'outer', 'inner', 'inner'])
  for (let km = 0; km < EARTH; km += 200) assert.ok(heatAt(km + 200) >= heatAt(km))
  assert.equal(holeMark(0), 'right')
  assert.equal(holeMark(250), 'right')
  assert.equal(holeMark(600), 'deep')
})

test('what each layer is like, and why a photo does not belong to a layer', () => {
  assert.deepEqual(Object.values(LOOKS), ['solid', 'slow', 'liquid', 'solid'])
  assert.equal(layerMiss('outer', 'inner'), 'liquid')
  assert.equal(layerMiss('inner', 'outer'), 'solid')
  assert.equal(layerMiss('outer', 'mantle'), 'metal')
  assert.equal(layerMiss('mantle', 'inner'), 'rock')
  assert.equal(layerMiss('crust', 'mantle'), 'top')
  assert.equal(layerMiss('mantle', 'crust'), 'under')
})

test('each rock is found where it goes on, and not at the place of another', () => {
  for (const r of ROCKS) {
    assert.ok(rockMark(r, r.lon, r.lat))
    for (const o of ROCKS) if (o !== r) assert.ok(!rockMark(o, r.lon, r.lat), `${r.id} ${o.id}`)
    assert.ok(!rockMark(r, 30, 25))
  }
})

test('the four maps go from the oldest to today', () => {
  assert.equal(oldest([]), 225)
  assert.equal(oldest([225]), 150)
  assert.equal(oldest([225, 150, 100]), 0)
  assert.deepEqual([...TIMES].sort((a, b) => b - a), TIMES)
})

test('only a flame in the middle moves the foam apart', () => {
  assert.deepEqual(Object.keys(FLAMES).filter((k) => movedApart(drift(FLAMES[k], 5))), ['middle'])
  const [a, b] = drift(FLAMES.left, 5)
  assert.ok(a > 0 && b > 0) // both go away from a flame on the left
  assert.ok(flow(0, 0.5, 0)[1] > 0.9) // up over the flame
  assert.ok(flow(0.97, 0.5, 0)[1] < -0.9) // down at the side
})

test('a tap on the lake: glowing or dark, on the lake or on the wall', () => {
  assert.ok(glows([255, 200, 60]) && glows([230, 110, 40]) && glows([243, 250, 239])) // the last: the white-hot middle
  assert.ok(!glows([60, 62, 75]) && !glows([140, 140, 150]))
  assert.ok(inLake(0.5, 0.6) && !inLake(0.5, 0.1) && !inLake(0.02, 0.95))
})

test('the plates: every city is on its own, and the sea plates are where the sea is', () => {
  for (const c of CITIES) assert.equal(plateAt(c.lon, c.lat), c.plate, c.id)
  assert.equal(plateAt(-150, 0), 'PA')
  assert.equal(plateAt(190, 10), 'PA') // past the date line
  assert.equal(plateAt(-90, -20), 'NZ')
  assert.ok(SEA_PLATES.includes(plateAt(135, 18)))
  assert.equal(plateAt(80, 22), 'IA')
})

test('typed numbers', () => {
  assert.equal(numberMark('48', 48), 'right')
  assert.equal(numberMark(' 48 ', 48), 'right')
  assert.equal(numberMark('44', 48), 'other')
  assert.equal(numberMark('', 48), 'none')
  assert.equal(numberMark('abc', 48), 'none')
})

test('the drill reaches the mantle under the deep sea only', () => {
  assert.equal(DRILL, 12)
  assert.deepEqual(SPOTS.filter(reaches).map((s) => s.id), ['ocean'])
})

test('turning the land: half a turn twice is the turn, and undoing it brings it back', () => {
  const q = turnOf('AUS', 60)
  const h = part(q, 0.5)
  times(h, h).forEach((v, i) => near(Math.abs(v), Math.abs(q[i]), 1e-3))
  const v = spot(133, -25)
  turn(undo(q), turn(q, v)).forEach((x, i) => near(x, v[i], 1e-3))
  assert.deepEqual(turnsAt(0).NAM.map((x) => Math.round(x * 1000) / 1000 + 0), STILL)
  assert.ok(!turnsAt(150).ICE && turnsAt(10).ICE) // Iceland was not there yet
})

test('a tap finds the land under it, on the ball and on the oval map', () => {
  const now = turnsAt(0)
  const ball = { cx: 500, cy: 400, r: 300, ball: [20, 0] }
  const [x, y] = ortho(500, 400, 300, 20, 0).dot(spot(22, 5))
  assert.equal(landAt(underBall(x, y, ball), now), 'AFR')
  assert.equal(underBall(0, 0, ball), null)
  const [a, b] = hammer(600, 300, 1000).dot(spot(134, -25))
  const back = underOval(a, b, { cx: 600, cy: 300, r: 500 })
  near(lonLat(back)[0], 134, 0.01); near(lonLat(back)[1], -25, 0.01)
  assert.equal(landAt(back, now), 'AUS')
  assert.equal(landAt(spot(-30, 0), now), null) // the middle of the Atlantic
  assert.equal(landAt(spot(0, -88), now), 'ANT')
})

test('the southern lands stood round Africa 200 million years ago, and the leaves with them', () => {
  const home = turnsAt(JOINED, { from: 'AFR' })
  const today = turnsAt(0, { from: 'AFR' })
  const middle = { SAM: [-60, -15], IND: [78, 21], ANT: [80, -78], AUS: [134, -25] }
  const africa = spot(22, 0)
  for (const b of GAPS) {
    const far = (turns) => kmBetween(turn(turns[b], spot(...middle[b])), africa)
    assert.ok(far(home) < far(today), b)
  }
  const spread = (turns) => { const at = LEAVES.map(([b, lon, lat]) => turn(turns[b], spot(lon, lat))); return Math.max(...at.flatMap((p) => at.map((q) => kmBetween(p, q)))) }
  assert.ok(spread(home) < spread(today) * 0.7)
  assert.ok(LEAVES.every(([b]) => BLOCKS.includes(b)))
})

test('India can be caught by going on along its track', () => {
  const [a, b, c] = [80, 60, 40].map(indiaAt)
  // as far again in the same direction
  const on = b.map((v, i) => 2 * v - a[i])
  const m = Math.hypot(...on)
  assert.equal(indiaMark(on.map((v) => v / m), 40, 60), 'right')
  assert.equal(indiaMark(c, 40, 60), 'right')
  assert.equal(indiaMark(b, 40, 60), 'short') // it does not stay
  assert.equal(indiaMark(a, 40, 60), 'back')
  assert.equal(indiaMark(spot(80, 45), 40, 60), 'far')
  const km = kmBetween(b, c)
  assert.ok(km > 1800 && km < 2600, `${km}`)
})

test('closer or further: each kind of pair can be found, and the numbers are those of the real plates', () => {
  const city = (id) => CITIES.find((c) => c.id === id)
  assert.equal(pairKind(city('newyork'), city('paris')), 'apart')
  assert.equal(apart(city('newyork'), city('paris')), 2)
  assert.equal(pairKind(city('sydney'), city('hoian')), 'closer')
  assert.ok(apart(city('sydney'), city('hoian')) <= -4)
  assert.equal(pairKind(city('rio'), city('cairo')), 'apart')
  assert.equal(apart(city('hoian'), city('paris')), 0)
  for (const a of CITIES) for (const b of CITIES) if (a !== b) assert.equal(apart(a, b), apart(b, a))
})

test('the future: Australia goes north to Asia, India stays with it', () => {
  const lat = (b, lon, la, time) => lonLat(rode(b, lon, la, time))[1]
  assert.ok(lat('AUS', 134, -25, -50) > -8)
  near(kmBetween(rode('IND', 80, 25, -50), rode('SIB', 88, 45, -50)), kmBetween(spot(80, 25), spot(88, 45)), 5)
})
