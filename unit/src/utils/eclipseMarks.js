// HOW SCIENCE 6.5'S TASKS ARE MARKED, and the models they draw. No React here, so
// tests/eclipse-unit.test.mjs can check every rule. Nothing in the pictures is placed by eye.
import { worth } from './soundMarks.js'

export { worth }

const RAD = Math.PI / 180
const f1 = (v) => Number(v).toFixed(1)

// ── light and shadow ───────────────────────────────────────────────────────
// Copied from the deck (classroom/content/y7-science/U06_5/sky.js, where each is explained): that
// file takes a drawing with it, which a node test cannot open.
/** The part of a disc of radius R hidden by a disc of radius r whose middle is `gap` away. */
export function covered(gap, R, r) {
  const d = Math.abs(gap)
  if (d >= R + r) return 0
  if (d <= Math.abs(R - r)) return r >= R ? 1 : (r * r) / (R * R)
  const a = Math.acos((d * d + R * R - r * r) / (2 * d * R))
  const b = Math.acos((d * d + r * r - R * R) / (2 * d * r))
  return (R * R * (a - Math.sin(2 * a) / 2) + r * r * (b - Math.sin(2 * b) / 2)) / (Math.PI * R * R)
}
/** The shadow behind a ball lit by a round lamp, both { x, y, r }: its dark middle and its pale edge. */
export function shadowOf(sun, ball) {
  const D = Math.hypot(ball.x - sun.x, ball.y - sun.y)
  const u = [(ball.x - sun.x) / D, (ball.y - sun.y) / D]
  const v = [-u[1], u[0]]
  const sa = (sun.r - ball.r) / D
  const ca = Math.sqrt(1 - sa * sa)
  const sb = (sun.r + ball.r) / D
  const cb = Math.sqrt(1 - sb * sb)
  const put = (a, b) => [ball.x + u[0] * a + v[0] * b, ball.y + u[1] * a + v[1] * b]
  const p = ([x, y]) => `${f1(x)} ${f1(y)}`
  const dark = (d) => (ball.r - d * sa) / ca
  const pale = (d) => (ball.r + d * sb) / cb
  const tip = sa > 1e-6 ? ball.r / sa : Infinity
  return {
    dark: (d) => Math.max(0, dark(d)), pale, tip, put,
    darkPath(len) { const e = Math.min(len, tip); return `M${p(put(ball.r * sa, ball.r * ca))}L${p(put(e, dark(e)))}L${p(put(e, -dark(e)))}L${p(put(ball.r * sa, -ball.r * ca))}Z` },
    palePath: (len) => `M${p(put(-ball.r * sb, ball.r * cb))}L${p(put(len, pale(len)))}L${p(put(len, -pale(len)))}L${p(put(-ball.r * sb, -ball.r * cb))}Z`,
  }
}
/** What an eye at `from` sees: the half-angles the lamp and the ball fill, the angle between them, and the part hidden. */
export function seen(from, sun, ball) {
  const ang = (o) => Math.atan2(from.y - o.y, from.x - o.x)
  const size = (o) => Math.asin(Math.min(1, o.r / Math.hypot(o.x - from.x, o.y - from.y)))
  let apart = ang(ball) - ang(sun)
  apart = Math.atan2(Math.sin(apart), Math.cos(apart))
  const s = size(sun)
  const b = size(ball)
  return { sun: s, ball: b, apart, cover: covered(apart, s, b) }
}
/** From 0 to 1 as v goes from a to b, softly. */
export const ease = (v, a, b) => { const u = Math.max(0, Math.min(1, (v - a) / (b - a))); return u * u * (3 - 2 * u) }
/** How dark the day is, 0 to 1: still day when most of the Sun is hidden, night only when all of it is. */
export const dimness = (cover) => 0.28 * ease(cover, 0.45, 0.98) + 0.72 * ease(cover, 0.985, 1)
/** How far apart (in half-widths of the Sun) a Moon `size` times as wide must be to hide `part` of it. */
export function gapFor(part, size = 1.04) {
  let [lo, hi] = [0, 1 + size]
  for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (covered(m, 1, size) > part) lo = m; else hi = m }
  return part >= 1 ? 0 : lo
}

// ── lesson 2, the wall ─────────────────────────────────────────────────────
// A very small lamp, a ball, a wall in five parts. The two balls make shadows that end on the lines.
export const ROOM = { w: 760, h: 500, lamp: { x: 80, y: 250 }, wall: 700, part: 100 }
export const BALLS = [{ x: 330, y: 250, r: 58.5 }, { x: 330, y: 171, r: 58.5 }]
/** Where the shadow lies on the wall: [top, bottom]. */
export function wallShadow(ball) {
  const { lamp, wall } = ROOM
  const to = Math.atan2(ball.y - lamp.y, ball.x - lamp.x)
  const half = Math.asin(ball.r / Math.hypot(ball.x - lamp.x, ball.y - lamp.y))
  return [to - half, to + half].map((a) => lamp.y + (wall - lamp.x) * Math.tan(a))
}
/** The parts of the wall (0 at the top) with more than half of them in the dark. */
export const darkParts = (ball) => { const [a, b] = wallShadow(ball); return [0, 1, 2, 3, 4].filter((i) => Math.min(b, (i + 1) * 100) - Math.max(a, i * 100) > 50) }
/** Where a ray from the lamp to (wall, y) ends: at the ball, or at the wall. */
export function rayTo(ball, y) {
  const { lamp, wall } = ROOM
  const [dx, dy] = [wall - lamp.x, y - lamp.y]
  const L = Math.hypot(dx, dy)
  const to = ((ball.x - lamp.x) * dx + (ball.y - lamp.y) * dy) / L
  const off = Math.abs((ball.x - lamp.x) * dy - (ball.y - lamp.y) * dx) / L
  const u = off < ball.r ? (to - Math.sqrt(ball.r * ball.r - off * off)) / L : 1
  return { x: lamp.x + dx * u, y: lamp.y + dy * u, hit: u < 1 }
}

// ── lesson 4, hide the big one ─────────────────────────────────────────────
export const NEAR = { sun: 100, moon: 16, far: 840, dots: [120, 240, 380, 530, 680] }
/** What the eye sees with the Moon on dot i. */
export const fromEye = (i) => seen({ x: 0, y: 0 }, { x: -NEAR.far, y: 0, r: NEAR.sun }, { x: -NEAR.dots[i], y: 0, r: NEAR.moon })
export const hidesAll = (i) => fromEye(i).cover >= 1

// ── lesson 5, when does it go dark? ────────────────────────────────────────
export const PARTS = [0.25, 0.5, 0.97, 1]

// ── lesson 6, three photos ─────────────────────────────────────────────────
// The deck's picture (stand.jsx), with five places on the Earth's edge. Degrees up from the side to the Sun.
export const STAND = { sun: { x: 66, y: 205, r: 88 }, moon: { x: 576, y: 205, r: 34 }, earth: { x: 986, y: 205, r: 190 }, places: [50, 20, 0, -20, -50] }
export const edgeOf = (earth, deg, r = earth.r) => ({ x: earth.x - r * Math.cos(deg * RAD), y: earth.y - r * Math.sin(deg * RAD) })
export const kindOf = (cover) => (cover >= 0.99 ? 'all' : cover > 0.02 ? 'part' : 'none')
export const PHOTOS = ['all', 'part', 'none']
export const standAt = (deg) => seen(edgeOf(STAND.earth, deg), STAND.sun, STAND.moon)

// ── lesson 8, paint the Moon ───────────────────────────────────────────────
export const SHADOW_AT = { between: 'bright', above: 'past', behind: 'right' }
export const PAINTS = { white: 'light', black: 'air', red: 'right' }

// ── lesson 10 and the year of the activity ─────────────────────────────────
// How many degrees the Moon is over the straight line from the Sun to the Earth, on Vietnam's dates.
// 2027, when the Moon goes past on the Sun's side: March to August are the deck's (months.jsx, from
// Meeus's formulas for the Moon), the others from a short form of the same, right to about 0.5°.
export const NEW_MOONS = [[8, 1, -3], [6, 2, -0.7], [8, 3, 2.4], [7, 4, 4.3], [6, 5, 5], [5, 6, 4.3], [4, 7, 2.6], [2, 8, 0.2], [1, 9, -2.8], [30, 9, -4.7], [29, 10, -5.1], [28, 11, -4.1], [28, 12, -2]]
// Full Moons, September to December 2028. 31 December is a total eclipse, so it is drawn at 0.3.
export const FULL_MOONS = [[4, 9, 4.2], [3, 10, 5.1], [2, 11, 4.8], [2, 12, 3.3], [31, 12, 0.3]]
/** The Moon's shadow touches the Earth under about 1.4°, the full Moon the Earth's shadow under about 1°. */
export const hits = (up, full = false) => Math.abs(up) < (full ? 1 : 1.4)
/** The eclipses of the Sun in 2027 if the Moon's path were tilted `part` of what it is. */
export const eclipses = (part) => NEW_MOONS.map(([, , up]) => hits(up * part))
export const TILTS = [0, 0.4, 1]
// From the side: the Sun, the Earth and the Moon's path. The path keeps its direction among the stars,
// so beside the Sun it slowly turns: NODES is how far, at each time of NEW_MOONS and FULL_MOONS.
// The tilt (5.14°) is drawn 5 times too big, and the picture says so.
export const SIDE = { sun: { x: 60, y: 0, r: 62 }, earth: { x: 960, y: 0, r: 72 }, path: 360, moon: 23, times: 5 }
export const NODES = [-35.7, -7.8, 27.8, 56.8, 88, 123.2, 149.6, 177.8, 213, 246.1, 277, 307.1, 337.1]
export const FULL_NODES = [54.8, 83, 111, 140, 176.7].map((n) => n - 180)
/** The Moon seen from the side, `phi` degrees past the Sun's side, the path tilted `part` of its tilt. */
export function sideAt(phi, node, part = 1) {
  const b = 5.14 * SIDE.times * part * Math.sin((node + phi) * RAD) * RAD
  const h = SIDE.path * Math.cos(b)
  const deep = h * Math.sin(phi * RAD)
  return { x: SIDE.earth.x - h * Math.cos(phi * RAD), y: -SIDE.path * Math.sin(b) * Math.cos(6 * RAD) + deep * Math.sin(6 * RAD), r: SIDE.moon, front: deep > 0 }
}
/** Does the picture show a hit? The shadow on the Earth, or (full) the Moon in the Earth's shadow. */
export function drawnHit(node, part = 1, full = false) {
  const { sun, earth, moon } = SIDE
  const m = sideAt(full ? 180 : 0, node, part)
  if (full) return Math.abs(m.y) - moon < shadowOf(sun, earth).dark(m.x - earth.x)
  return Math.abs((m.y * (earth.x - sun.x)) / (m.x - sun.x)) < earth.r
}

// ── WHO GOES DARK?, the toy ────────────────────────────────────────────────
// A small Earth with somebody on it, the Sun on the left, the Moon on a path of 46 stops. Stop 0 is
// between the Sun and the Earth; the next ones go down the picture, the Moon's real way round
// (anticlockwise, seen from above the North Pole). Not to scale, and every picture says so.
export const TOY = { sun: { x: 40, y: 300, r: 100 }, earth: { x: 800, y: 300, r: 160 }, path: 340, moon: 46, stops: 46 }
export const wrap = (stop) => ((stop % TOY.stops) + TOY.stops) % TOY.stops
/** Stops from the place between the Sun and the Earth, −23 to 23, down the picture is more. */
export const offBy = (stop) => { const s = wrap(stop); return s > TOY.stops / 2 ? s - TOY.stops : s }
export function moonAt(stop) {
  const a = (stop / TOY.stops) * 2 * Math.PI
  return { x: TOY.earth.x - TOY.path * Math.cos(a), y: TOY.earth.y + TOY.path * Math.sin(a), r: TOY.moon }
}
/** A place on the edge of the Earth. 0° faces the Sun, more is up the picture, 180° is the middle of the night. */
export const placeAt = (deg, up = 0) => edgeOf(TOY.earth, deg, TOY.earth.r + up)
export const isDay = (deg) => Math.cos(deg * RAD) > 0.02
/** Is something at p over the horizon of the place at `deg`? */
export function overHorizon(deg, p) {
  const o = placeAt(deg)
  return -(p.x - o.x) * Math.cos(deg * RAD) - (p.y - o.y) * Math.sin(deg * RAD) > 0
}
/** What somebody at `deg` sees of the Sun. `cover` is 0 when the Moon is not on the Sun's side of them. */
export function sunFrom(deg, stop) {
  const from = placeAt(deg)
  const moon = moonAt(stop)
  const v = seen(from, TOY.sun, moon)
  const near = Math.hypot(moon.x - from.x, moon.y - from.y) < Math.hypot(TOY.sun.x - from.x, TOY.sun.y - from.y)
  const between = near && moon.x < from.x
  return { ...v, cover: isDay(deg) && between ? v.cover : 0, day: isDay(deg) }
}
export const PLACES = [66, 28, 0, -28, -66]
export const darkFor = (deg, stop) => kindOf(sunFrom(deg, stop).cover) === 'all'

/** Where the dark middle of the Moon's shadow goes: the degree of its place, 'past' the Earth, or 'behind' (the Moon is past the Earth). */
export function shadowGoes(stop) {
  const s = offBy(stop)
  if (Math.abs(s) >= TOY.stops / 4) return 'behind'
  const { sun, earth } = TOY
  const m = moonAt(s)
  const L = Math.hypot(m.x - sun.x, m.y - sun.y)
  const [ux, uy] = [(m.x - sun.x) / L, (m.y - sun.y) / L]
  const along = (earth.x - sun.x) * ux + (earth.y - sun.y) * uy
  const off = (earth.x - sun.x) * uy - (earth.y - sun.y) * ux
  if (Math.abs(off) >= earth.r) return 'past'
  const d = along - Math.sqrt(earth.r ** 2 - off ** 2)
  const at = [sun.x + ux * d, sun.y + uy * d]
  return Math.atan2(earth.y - at[1], earth.x - at[0]) / RAD
}
/** "Make it dark for …": right, or where the shadow went: the id of another figure, 'grass', 'past' or 'behind'. */
export function henMark(stop, who, at) {
  if (darkFor(at[who], stop)) return 'right'
  const deg = shadowGoes(stop)
  if (typeof deg === 'string') return deg
  return Object.keys(at).find((k) => k !== who && Math.abs(at[k] - deg) <= 14) || 'grass'
}
/** Three wishes: { who: 'all' | 'part' | 'none' }. Whose Sun is wrong at this stop? */
export const WISHES = { bowen: { deg: 28, want: 'all' }, bruno: { deg: 0, want: 'part' }, hens: { deg: -28, want: 'none' } }
export const wrongWishes = (stop) => Object.keys(WISHES).filter((k) => kindOf(sunFrom(WISHES[k].deg, stop).cover) !== WISHES[k].want)

/** How much of the Moon is in the Earth's shadow at a stop: 'all', 'part' or 'none'. */
export function moonIn(stop) {
  const { sun, earth, moon } = TOY
  const m = moonAt(stop)
  if (m.x < earth.x) return 'none'
  const wide = shadowOf(sun, earth).dark(m.x - earth.x)
  const off = Math.abs(m.y - earth.y)
  return off + moon <= wide ? 'all' : off - moon < wide ? 'part' : 'none'
}
/** "Make the Moon red": right, 'part', 'solar' (its shadow is on the Earth) or 'beside'. */
export function howlMark(stop) {
  const m = moonIn(stop)
  if (m === 'all') return 'right'
  if (m === 'part') return 'part'
  return typeof shadowGoes(stop) === 'number' ? 'solar' : 'beside'
}
export const seesMoon = (deg, stop) => overHorizon(deg, moonAt(stop))

/** The part of the Moon's face that is bright as the Earth sees it, 0 to 1. The real Sun is so far away that its light comes straight. */
export const litPart = (stop) => (1 - Math.cos((stop / TOY.stops) * 2 * Math.PI)) / 2
export const EVENING = -90
export const CARDS = { half: [0.38, 0.62], thin: [0.07, 0.25] }
/** Bruno's evening: right, 'hidden' (the Earth is in the way), 'red', 'more' (too much light) or 'less'. */
export function eveningMark(card, stop) {
  if (!seesMoon(EVENING, stop)) return 'hidden'
  if (moonIn(stop) !== 'none') return 'red'
  const lit = litPart(stop)
  const [lo, hi] = CARDS[card]
  return lit > hi ? 'more' : lit < lo ? 'less' : 'right'
}

// ── the quiz ───────────────────────────────────────────────────────────────
/** Four full Moons beside the Earth, seen from the side (question 6): only one is on the straight line. */
export const FOUR_MOONS = [{ id: 'A', up: 5 }, { id: 'B', up: 2.6 }, { id: 'C', up: 0.2 }, { id: 'D', up: -3.4 }]
