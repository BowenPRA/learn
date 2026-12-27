// Science 6.4's marking (unit/src/utils/changeMarks.js) and the block of land of "Build a Planet"
// (unit/src/data/Y7_SCI/U06_4/planet/planet.js): every order of presses.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { ASKS, FLAGS, FOUR, HILLS, MIDDLE, PHOTOS, PLATES, RISE, RULER, SAFE, SIGNS, SMALL, caught, caughtAll, flagMark, houseMark, jump, jumpMark, lavaMark, makes, nearestEdge, quakes, ringMark, sameSpot, toEdge, volcanoes } from '../unit/src/utils/changeMarks.js'
import { CARDS, LAND, MAX_SEA, MOVES, TOP, block, farApart, front, mix, play, press, riderX, rock, shellPress, shellUp, squeezed, twoRanges, withShell } from '../unit/src/data/Y7_SCI/U06_4/planet/planet.js'
import { QUAKES } from '../classroom/content/y7-science/U06_4/quakes.js'

test('volcanoes are at the plate boundaries, not in the middle of the plates', () => {
  assert.equal(quakes.length, 332)
  assert.equal(volcanoes.length, 97)
  const middles = { Brazil: [-52, -12], Siberia: [95, 62], Sahara: [12, 23], Australia: [134, -26], China: [104, 34], 'mid Pacific': [-140, 0], Canada: [-95, 58], India: [78, 20] }
  for (const [k, at] of Object.entries(middles)) assert.ok(caught(volcanoes, at) <= 2, `${k} ${caught(volcanoes, at)}`)
  const edges = { Japan: [139, 37], Kamchatka: [159, 54], Java: [110, -7], Philippines: [122, 11], 'New Zealand': [177, -36], Vanuatu: [168, -17], Ecuador: [-78, -1], Guatemala: [-89, 14], Alaska: [-160, 56], 'New Guinea': [149, -5] }
  for (const [k, at] of Object.entries(edges)) assert.equal(ringMark(at), 'right', `${k} ${caught(volcanoes, at)}`)
  // two rings on one place count nothing twice
  assert.equal(caughtAll(quakes, [[139, 37], [139, 37]]), caught(quakes, [139, 37]))
  assert.ok(sameSpot([179, 0], [-178, 0]) && !sameSpot([139, 37], [122, 11]))
})

test('the four earthquakes of 2024 are where the list has them, and only one is small', () => {
  const near = (q) => { for (let i = 0; i < QUAKES.length; i += 4) if (QUAKES[i + 3] === 10 && Math.hypot(QUAKES[i] / 10 - q.lon, QUAKES[i + 1] / 10 - q.lat) < 1.6) return QUAKES[i + 2] / 10; return null }
  for (const q of FOUR) if (q.id !== SMALL) assert.equal(near(q), q.mag, q.id)
  assert.equal(near(FOUR.find((q) => q.id === SMALL)), null) // too small for a list that begins at 6.5
})

test('small rules: photos, flags, lava, signs', () => {
  assert.deepEqual(PHOTOS.map((p) => p.move).sort(), [...MOVES].sort())
  assert.deepEqual(FLAGS.map(flagMark), ['shallow', 'shallow', 'right', 'none', 'none'])
  assert.deepEqual([1, RISE - 0.3, RISE, RISE + 1.9, RISE + 2.4].map((s) => lavaMark(s)), ['early', 'early', 'right', 'right', 'late'])
  assert.deepEqual(HILLS.map((h) => h.sign), SIGNS)
})

test('the jump is the years times 4 cm', () => {
  assert.equal(jump(100), 4)
  assert.equal(jump(50), 2)
  for (const y of [50, 100]) assert.ok(RULER.includes(jump(y)))
  assert.deepEqual(RULER.map((m) => jumpMark(m, 100)), ['none', 'short', 'right', 'far', 'far', 'far'])
  assert.deepEqual(RULER.map((m) => jumpMark(m, 50)), ['none', 'right', 'far', 'far', 'far', 'far'])
})

test('the map: every boundary makes what its arrows say, and each is asked once', () => {
  for (const a of ASKS) if (a.id !== 'house') assert.equal(makes(a.want), a.id)
  assert.equal(new Set(ASKS.map((a) => a.want)).size, 5)
  assert.equal(PLATES.length, 4)
  assert.equal(nearestEdge(370, 280).id, 'left')
  assert.equal(nearestEdge(600, 170).id, 'top')
  const mid = [(MIDDLE.x[0] + MIDDLE.x[1]) / 2, (MIDDLE.y[0] + MIDDLE.y[1]) / 2]
  assert.ok(toEdge(...mid) > SAFE)
  assert.equal(houseMark(...mid), 'right')
  assert.equal(houseMark(395, 300), 'shakes')
  assert.equal(houseMark(120, 280), 'right') // the middle of the ocean plate is far from every boundary too
  assert.equal(houseMark(190, 75), 'shakes') // on the line to the corner
})

// ── the block ──────────────────────────────────────────────────────────────
const orders = (n) => (n ? orders(n - 1).flatMap((l) => (l.length === n - 1 ? [l, ...MOVES.map((m) => [...l, m])] : [l])) : [[]])

test('every order of up to six presses gives a land with no gap and no wild height', () => {
  let seen = 0
  for (const moves of orders(6)) {
    const states = play(moves)
    const b = states[states.length - 1]
    const a = states[states.length - 2] || b
    for (const u of moves.length < 5 ? [0.3, 0.6, 1] : [1]) {
      const p = mix(a, b, u, moves[moves.length - 1])
      let last = front(p, -600)
      for (let x = -595; x <= 600; x += 5) {
        const h = front(p, x)
        assert.ok(Number.isFinite(h) && h > -95 && h < 190, `${moves} ${u} ${x}: ${h}`)
        assert.ok(Math.abs(h - last) < 42, `a step of ${Math.abs(h - last).toFixed(0)} at ${x} after ${moves}`)
        last = h
      }
    }
    seen++
  }
  assert.equal(seen, 1 + 3 + 9 + 27 + 81 + 243 + 729)
})

test('what one press makes: the three cards', () => {
  const made = { sea: (s) => s.sea === 200, mountains: (s) => s.fold === 1, river: (s) => s.slide === 1 }
  for (const c of CARDS) for (const m of MOVES) assert.equal(made[c.id](press(block(), m).state), m === c.move)
})

test('there is a limit to everything, and at the limit nothing changes, not even the clock', () => {
  const wide = play(['apart', 'apart', 'apart']).at(-1)
  assert.equal(wide.sea, MAX_SEA)
  assert.deepEqual(press(wide, 'apart'), { state: wide, how: 'full', moved: false })
  const high = play(Array(TOP).fill('together')).at(-1)
  assert.equal(press(high, 'together').how, 'top')
  assert.equal(high.years, TOP * 10)
  assert.equal(press(play(['past', 'past', 'past']).at(-1), 'past').how, 'end')
})

test('volcanoes: only where an ocean plate goes under', () => {
  assert.equal(press(block(), 'together').state.cone, 0)
  for (const [l, r, on, how] of [['ocean', 'land', 'R', 'volcano'], ['land', 'ocean', 'L', 'volcano'], ['ocean', 'ocean', 'R', 'island']]) {
    const n = press(block(l, r), 'together')
    assert.equal(n.how, how)
    assert.equal(n.state.cone, 1)
    assert.equal(n.state.on, on)
    for (let x = -595; x <= 600; x += 5) assert.ok(Math.abs(front(n.state, x) - front(n.state, x - 5)) < 42)
  }
  const back = play(['apart', 'together']).at(-1) // a sea closes: its floor goes down
  assert.ok(back.live && back.cone === 1 && back.sea === 0)
  assert.equal(press(back, 'together').state.live, false) // no sea floor left: the volcano goes quiet
})

test('the shell is on a mountain when a sea was opened, closed and pushed once more, and never before', () => {
  for (const moves of orders(6)) {
    let s = block()
    let km = 0 // a second, simpler count of the same story
    let was = false
    let done = false
    for (const m of moves) {
      s = shellPress(s, m).state
      if (m === 'apart' && km < 600) { km += 200; was = true } else if (m === 'together') { if (km) km -= 200; else if (was) done = true }
      if (!done) assert.equal(shellUp(s), false, `${moves}`)
      else if (m === 'together' && km === 0) assert.equal(shellUp(s), true, `${moves}`)
    }
  }
})

test('the shell rides on the sea floor and ends on the highest point', () => {
  let s = shellPress(block(), 'apart').state
  assert.ok(front(s, riderX(s, s.riders[0])) < -40)
  s = shellPress(s, 'together').state
  s = shellPress(s, 'together').state
  const x = riderX(s, s.riders[0])
  for (let k = -600; k <= 600; k += 10) assert.ok(front(s, k) <= front(s, x) + 0.01)
})

test('squeezed rock can be read back, and what the studio asks for can be made', () => {
  for (const fold of [0, 1, 4]) for (const m of [0, 50, 200, 500]) assert.ok(Math.abs(rock({ fold }, squeezed({ fold }, m)) - m) < 1e-9)
  assert.ok(twoRanges(play(['together', 'apart']).at(-1)))
  assert.ok(!twoRanges(play(['apart']).at(-1)))
  const s = { ...block(), riders: [{ id: 'a', kind: 'bruno', plate: 'L', m: 100, z: 0.3 }, { id: 'b', kind: 'bone', plate: 'R', m: 90, z: 0.3 }] }
  assert.ok(!farApart(s) && farApart(press(s, 'apart').state))
  assert.equal(withShell(block()).riders.length, 0) // no sea, no shell
  assert.ok(front(block(), 300) === LAND)
})
