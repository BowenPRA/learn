// THE BLOCK OF LAND of "Build a Planet" (Science 6.4), as numbers. No drawing and no React here, so
// tests/change-unit.test.mjs can play every order of presses. paint.js draws what this says.
//
// Two plates meet at x = 0. One press is 10 million years at 2 cm a year: 200 km. `press(state, move)`
// gives the state after it and `how` it went; `mix(a, b, u, move)` is the picture a share u of the way.
//
//   left, right   'land' or 'ocean' (an ocean plate is a whole side of the block)
//   sea           km between two coasts, 0 to 600
//   fold          0 to 4: mountains at the join, 2 km higher each time
//   oldL, oldR    what is left of a mountain range that was pulled in two, one half on each coast
//   cone          0 to 4: a row of volcanoes 150 km from the coast on side `on`; `live` = it has magma now
//   slab          0 to 1: how far the sea floor reaches down under the land
//   slide         0 to 3: how often the plates slid past each other
//   run           km an ocean plate has moved (for the marks on it)
//   riders        what lies on the land: { id, kind, plate: 'L' | 'R' | 'S', m, z }. m is km from the edge
//                 of its plate; on the sea floor ('S') m is a share of half the sea, −1 to 1. z is 0 (front) to 1
//
// TRUE TO THE SCIENCE, NOT TO SCALE. In nature most of the sea floor goes down again and only a part
// of it is folded up; that part is the rock at the top of Everest. Old mountains get lower with time.
export const STEP = 200 // km a press
export const YEARS = 10 // million years a press
export const MAX_SEA = 600
export const TOP = 4
export const LAST_SLIDE = 3
export const MOVES = ['together', 'apart', 'past']
export const CONE_AT = 150
const WORN = 0.82 // what is left of a mountain after 10 million years of rain and rivers
const QUIET = 0.5 // and of a volcano that has no magma any more

export const block = (left = 'land', right = 'land') => ({ left, right, sea: 0, fold: 0, oldL: 0, oldR: 0, cone: 0, on: 'R', live: false, slab: 0, slide: 0, run: 0, years: 0, riders: [] })

export function press(s, move) {
  const n = { ...s, live: false, years: s.years + YEARS, oldL: s.oldL * WORN, oldR: s.oldR * WORN, cone: s.cone * QUIET, riders: s.riders }
  const stay = (how) => ({ state: s, how, moved: false })
  const to = (how) => ({ state: n, how, moved: true })
  const oceans = (s.left === 'ocean') + (s.right === 'ocean')
  if (move === 'past') {
    if (s.slide >= LAST_SLIDE) return stay('end')
    n.slide = s.slide + 1
    return to('broken')
  }
  if (oceans) { // screen 2: only pushed together
    if (move !== 'together') return stay('none')
    if (s.cone >= TOP) return stay('top')
    Object.assign(n, { cone: s.cone + 1, on: s.right === 'land' || oceans === 2 ? 'R' : 'L', live: true, slab: 1, run: s.run + STEP })
    return to(oceans === 2 ? 'island' : 'volcano')
  }
  if (move === 'apart') {
    if (s.sea >= MAX_SEA) return stay('full')
    const half = s.fold * 0.7
    Object.assign(n, { sea: s.sea + STEP, fold: 0, slab: 0, oldL: Math.max(n.oldL, half), oldR: Math.max(n.oldR, half) })
    // what lay on top of the mountains goes with the half on its own plate
    if (s.fold) n.riders = s.riders.map((r) => (r.m < 28 ? { ...r, m: 28 } : r))
    return to(half ? 'split' : s.sea ? 'wider' : 'sea')
  }
  if (s.sea > 0) {
    Object.assign(n, { sea: s.sea - STEP, slab: 1, cone: Math.min(TOP, s.cone + 1), live: true })
    if (!n.sea) n.riders = s.riders.map((r) => (r.plate === 'S' ? { ...r, plate: 'L', m: 0 } : r))
    return to('closing')
  }
  if (s.fold >= TOP) return stay('top')
  Object.assign(n, { fold: s.fold + 1, slab: 0 })
  return to(s.fold ? 'higher' : 'mountains')
}
/** Every state of a history of presses, the flat land first. */
export const play = (moves, start = block()) => moves.reduce((l, m) => [...l, press(l[l.length - 1], m).state], [start])

// ── the way from one state to the next ─────────────────────────────────────
export const ease = (t, a = 0, b = 1) => { const u = Math.max(0, Math.min(1, (t - a) / (b - a))); return u * u * (3 - 2 * u) }
/** Stuck, then a jump, four times: the plates slide past each other. */
export const jumps = (u) => { const k = Math.min(3, Math.floor(u * 4)); return (k + ease(u * 4 - k, 0.55, 0.85)) / 4 }
const NUM = ['sea', 'fold', 'oldL', 'oldR', 'cone', 'slab', 'slide', 'run', 'years']
export function mix(a, b, u, move) {
  if (u >= 1) return { ...b, riders: b.riders.map((r) => ({ ...r, x: riderX(b, r), born: 1 })), ridge: 0 }
  const at = { slide: jumps(u), cone: ease(u, 0.5, 1), slab: ease(u, 0, 0.6), years: u }
  const p = { ...b, ridge: move === 'apart' ? ease(u, 0.05, 0.3) * (1 - ease(u, 0.8, 1)) : 0 }
  for (const k of NUM) p[k] = a[k] + (b[k] - a[k]) * (at[k] ?? ease(u, 0.02, 0.9))
  if (b.slab < a.slab) p.slab = a.slab * (1 - ease(u, 0, 0.35))
  p.on = b.cone ? b.on : a.on
  if (a.dip || b.dip) p.dip = (a.dip || 0) + ((b.dip || 0) - (a.dip || 0)) * ease(u, 0.1, 0.9)
  p.riders = b.riders.map((r) => {
    const was = a.riders.find((q) => q.id === r.id)
    if (!was) return { ...r, x: riderX(p, r), born: ease(u, 0.7, 0.95) }
    const x0 = riderX(p, was), x1 = riderX(p, r)
    return { ...r, x: x0 + (x1 - x0) * ease(u, 0.02, 0.9), born: 1, plate: was.plate === 'S' && u < 0.9 ? 'S' : r.plate }
  })
  return p
}

// ── the shape of the land ──────────────────────────────────────────────────
// Heights are in drawing units: the sea is 0, dry land about 10, the highest mountain 170.
export const LAND = 10
export const DEEP = -62
const BELT = 230 // how far from the join the rock is squeezed, km
const squeeze = (p) => 0.2 * p.fold
export const tallness = (f) => 170 * (Math.max(0, f) / TOP) ** 0.55
const sgn = (side) => (side === 'L' ? -1 : 1)
export const isSea = (p, side) => p[side === 'L' ? 'left' : 'right'] === 'ocean'
/** km from the edge of the plate → km from the edge now that the rock is squeezed, and back. */
export const squeezed = (p, m) => { const k = squeeze(p); return m < BELT * (1 + k) ? m / (1 + k) : m - k * BELT }
export const rock = (p, d) => { const k = squeeze(p); return d < BELT ? d * (1 + k) : d + k * BELT }
export const riderX = (p, r) => (r.plate === 'S' ? (r.m * p.sea) / 2 : sgn(r.plate) * (p.sea / 2 + squeezed(p, r.m)))

const wave = (m) => 0.6 + 0.4 * Math.cos((2 * Math.PI * m) / 150)
/** The rock without its volcanoes, d km inland from the edge of a land plate. `wob` moves the ridges a little. */
export function hills(p, side, d, wob = 0) {
  const m = rock(p, d) + wob
  const coast = Math.min(1, p.sea / 60)
  let h = LAND - 9 * coast * (1 - ease(d, 0, 26)) - 40 * (p.dip || 0) * Math.exp(-((d / 62) ** 2)) // dip: the edge pushed down (lesson, screen 4)
  if (p.fold > 0) h += tallness(p.fold) * Math.exp(-((d / (118 + 16 * p.fold)) ** 2)) * wave(m) * (1 - coast * (1 - ease(d, 0, 34)))
  const old = side === 'L' ? p.oldL : p.oldR
  if (old > 0.05) h = Math.max(h, LAND + tallness(old) * ease(d, 0, 30) * Math.exp(-((Math.max(0, d - 28) / 105) ** 2)) * wave(m - 28))
  return h
}
/** The sea floor, s km out from the nearest coast (Infinity when there is no coast). x is where, for the ridge and the trench. */
export function floor(p, s, x) {
  // where a plate goes under, the sea is deep right up to the land
  const steep = p.left !== p.right ? 1 : x * sgn(p.on) > 0 ? p.slab : 0
  let h = DEEP * ease(s, 0, 48 - 34 * steep)
  if (p.ridge && p.left === 'land') h += 22 * p.ridge * Math.exp(-((x / 34) ** 2)) * ease(s, 10, 60)
  if (p.slab > 0.05) { const edge = sgn(p.on) * (p.sea / 2); h -= 16 * p.slab * Math.exp(-(((x - edge) / 34) ** 2)) * ease(s, 0, 20) }
  return h
}
export const CONE_H = [0, 64, 92, 114, 130]
export const coneHeight = (c) => { const i = Math.min(3, Math.floor(c)); return CONE_H[i] + (CONE_H[i + 1] - CONE_H[i]) * (c - i) }
/** The row of volcanoes: [z, size], the first one cut open at the front. */
export const ROW = [[0, 1], [0.44, 0.8], [0.84, 0.92]]
export const CONE_WIDE = 92 // km from its middle to its foot
export const coneX = (p) => sgn(p.on) * (p.sea / 2 + squeezed(p, CONE_AT))
/** How much a volcano of size `big` adds r km from its middle. */
export function coneAt(p, r, big = 1, base = 0) {
  const w = CONE_WIDE * (0.6 + 0.1 * p.cone), top = (coneHeight(p.cone) + base) * big
  if (r >= w || p.cone < 0.02) return 0
  const at = (q) => top * (1 - q / w) ** 1.45
  return r < 11 ? at(11) - 9 * (1 - (r / 11) ** 2) * Math.min(1, p.cone) : at(r)
}

/** The top of the rock at x km from the join, along the front edge. The test walks along it. */
export function front(p, x) {
  const side = x < 0 ? 'L' : 'R', d = Math.abs(x) - p.sea / 2
  const wet = isSea(p, side)
  const base = wet || d < 0 ? floor(p, coastAway(p, x), x) : hills(p, side, d)
  const on = p.cone > 0 && side === p.on ? coneAt(p, Math.abs(x - coneX(p)), 1, wet ? -DEEP : 0) : 0
  return base + on
}
/** How far out at sea x is from the nearest coast. */
export function coastAway(p, x) {
  if (p.left === 'land' && p.right === 'land') return p.sea / 2 - Math.abs(x)
  if (p.left === 'ocean' && p.right === 'ocean') return Infinity
  return Math.abs(x)
}

// ── what the screens ask for ───────────────────────────────────────────────
export const withShell = (s, z = 0.07) => (s.sea > 0 && !s.riders.some((r) => r.kind === 'shell') ? { ...s, riders: [...s.riders, { id: 'shell', kind: 'shell', plate: 'S', m: -0.42, z }] } : s)
export const shellUp = (s) => s.riders.some((r) => r.kind === 'shell' && r.plate !== 'S' && (s.fold >= 1 || (s[`old${r.plate}`] >= 0.25 && r.m >= 20 && r.m < 60)))
/** Screen 3: a press, with the shell coming to live on the sea floor by itself. */
export function shellPress(s, move) { const r = press(s, move); return { ...r, state: withShell(r.state) } }
export const twoRanges = (s) => s.sea > 0 && s.oldL >= 0.5 && s.oldR >= 0.5
export const farApart = (s, a = 'bruno', b = 'bone') => { const p = s.riders.find((r) => r.kind === a), q = s.riders.find((r) => r.kind === b); return !!(p && q && s.sea > 0 && p.plate !== q.plate && p.plate !== 'S' && q.plate !== 'S') }

/** Screen 1: the three cards and the one move that makes each. */
export const CARDS = [{ id: 'sea', move: 'apart' }, { id: 'mountains', move: 'together' }, { id: 'river', move: 'past' }]
