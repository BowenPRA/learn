// HOW SCIENCE 6.3'S TASKS ARE MARKED, and the models they draw. No React here, so
// tests/earth-unit.test.mjs can check every rule.
import { kmBetween, rode } from '../data/Y7_SCI/U06_3/earth/turns.js'
import { PLATE_RINGS } from '../data/Y7_SCI/U06_3/earth/plates.js'
import { worth } from './soundMarks.js'

export { worth }

// ── the layers ─────────────────────────────────────────────────────────────
// True thicknesses in km (crust under land). Temperatures are about.
export const EARTH = 6371
export const HOLE = 12 // the Kola borehole, 12.3 km
export const LAYERS = [
  { id: 'crust', from: 0, to: 35 },
  { id: 'mantle', from: 35, to: 2890 },
  { id: 'outer', from: 2890, to: 5150 },
  { id: 'inner', from: 5150, to: EARTH },
]
export const layerAt = (km) => (LAYERS.find((l) => km < l.to) || LAYERS[3]).id
const HOT = [[0, 20], [35, 800], [2890, 3700], [5150, 5000], [EARTH, 5300]]
export function heatAt(km) {
  let i = 0
  while (i < HOT.length - 2 && HOT[i + 1][0] < km) i++
  const [a, b] = [HOT[i], HOT[i + 1]]
  return a[1] + ((km - a[0]) / (b[0] - a[0])) * (b[1] - a[1])
}

/** "Where does the 12 km hole end?" tapped on the whole Earth: near enough to the top, or too deep. */
export const holeMark = (km) => (km <= 280 ? 'right' : 'deep')

/** What the particles of each layer do in the lens: they stay, creep, or move everywhere. */
export const LOOKS = { crust: 'solid', mantle: 'slow', outer: 'liquid', inner: 'solid' }

/** Why a photo does not belong to the layer that was tapped. */
const STUFF = { crust: ['rock', 'solid'], mantle: ['rock', 'slow'], outer: ['metal', 'liquid'], inner: ['metal', 'solid'] }
export function layerMiss(want, got) {
  if (STUFF[want][0] !== STUFF[got][0]) return STUFF[want][0] === 'metal' ? 'metal' : 'rock'
  if (want === 'outer') return 'liquid'
  if (want === 'inner') return 'solid'
  return want === 'crust' ? 'top' : 'under'
}

// ── "Do they fit?" ─────────────────────────────────────────────────────────
// Very old rocks on both sides of the join, in Africa's own places: the classroom deck's three
// (clues.jsx), a little larger here so that the South American side can be seen on a phone.
export const ROCKS = [
  { id: 'middle', lon: 11.5, lat: -4, w: 9, h: 17, tilt: 12, fill: '#ff6a3d' },
  { id: 'north', lon: -3, lat: 4.9, w: 15, h: 10.5, tilt: -10, fill: '#b36bff' },
  { id: 'south', lon: 14, lat: -34.3, w: 22, h: 5.6, tilt: 14, fill: '#27d3e6' },
]
/** A tap on Africa at (lon, lat): is it on that rock, or near enough for a finger? */
export function rockMark(rock, lon, lat) {
  const a = (rock.tilt * Math.PI) / 180
  const x = lon - rock.lon
  const y = lat - rock.lat
  const u = x * Math.cos(a) + y * Math.sin(a)
  const v = -x * Math.sin(a) + y * Math.cos(a)
  return Math.hypot(u / (rock.w / 2 + 6), v / (rock.h / 2 + 6)) <= 1
}

// ── "Four maps" ────────────────────────────────────────────────────────────
export const TIMES = [225, 150, 100, 0]
/** The oldest map not taken yet is the only right one. */
export const oldest = (taken) => TIMES.find((x) => !taken.includes(x))

// ── "Foam on hot water" ────────────────────────────────────────────────────
// Hot water goes up over the flame, along the top, and down at the sides: two turning loops that
// meet over the flame. u runs −1 to 1 across the dish, v 0 to 1 upwards, `c` is the flame.
export function flow(u, v, c) {
  const left = u < c
  const wide = left ? c + 1 : 1 - c
  const s = Math.max(0, Math.min(1, left ? (u + 1) / wide : (u - c) / wide))
  const way = left ? -1 : 1
  const along = way * Math.sin(Math.PI * s) * -Math.cos(Math.PI * v)
  const up = way * Math.cos(Math.PI * s) * Math.sin(Math.PI * v)
  return [along, up]
}
/** Where two pieces of foam end, starting beside each other in the middle. They cannot overlap. */
export function drift(c, seconds, from = [-0.13, 0.13], gap = 0.26, edge = 0.82) {
  const at = [...from]
  const dt = 1 / 60
  for (let k = 0; k < seconds * 60; k++) step(at, c, dt, gap, edge)
  return at
}
export function step(at, c, dt, gap = 0.26, edge = 0.82, fast = 0.17) {
  for (const i of [0, 1]) at[i] = Math.max(-edge, Math.min(edge, at[i] + flow(at[i], 1, c)[0] * dt * fast))
  if (at[1] - at[0] < gap) { // pushed together: they move as one
    const mid = (at[0] + at[1]) / 2
    const m = Math.max(-edge + gap / 2, Math.min(edge - gap / 2, mid))
    at[0] = m - gap / 2; at[1] = m + gap / 2
  }
}
export const FLAMES = { left: -0.72, middle: 0, right: 0.72 }
export const movedApart = ([a, b]) => b - a > 0.6

// ── the plates ─────────────────────────────────────────────────────────────
const inside = (ring, x, y) => {
  let on = false
  for (let i = 0, j = ring.length - 2; i < ring.length; j = i, i += 2) {
    const [ax, ay, bx, by] = [ring[i], ring[i + 1], ring[j], ring[j + 1]]
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) on = !on
  }
  return on
}
/** The plate under a place, or null in a gap between two (a boundary). */
export function plateAt(lon, lat) {
  const x = ((((lon + 180) % 360) + 360) % 360 - 180) * 10
  return Object.keys(PLATE_RINGS).find((k) => PLATE_RINGS[k].some((r) => inside(r, x, lat * 10))) || null
}
export const HOME_PLATE = 'EU'
export const SEA_PLATES = ['PA', 'NZ', 'CO', 'PS', 'JF'] // nearly all of each is under the sea

// ── how far ────────────────────────────────────────────────────────────────
/** A typed number: 'right', 'none' (nothing typed yet) or 'other'. */
export function numberMark(typed, right) {
  const s = String(typed).replace(/[\s,]/g, '')
  if (!s || !Number.isFinite(Number(s))) return 'none'
  return Number(s) === right ? 'right' : 'other'
}

// ── "Reach the mantle" ─────────────────────────────────────────────────────
// Four places to drill: km of water, then km of crust under it. The drill is 12 km long.
export const DRILL = 12
export const SPOTS = [
  { id: 'mountain', water: 0, crust: 65 },
  { id: 'city', water: 0, crust: 35 },
  { id: 'beach', water: 0.2, crust: 28 },
  { id: 'ocean', water: 4, crust: 7 },
]
export const reaches = (s) => s.water + s.crust < DRILL

// ── "Put the land back" ────────────────────────────────────────────────────
export const JOINED = 200 // million years ago: the southern lands before they broke up
export const GAPS = ['SAM', 'IND', 'ANT', 'AUS']
/** Places where the fossil leaf Glossopteris is found today: [block, lon, lat]. */
export const LEAVES = [['SAM', -50, -28], ['AFR', 26, -29], ['MAD', 45, -23], ['IND', 86, 23], ['ANT', 60, -72], ['ANT', 165, -78], ['AUS', 150, -30]]

// ── "Catch India" ──────────────────────────────────────────────────────────
export const INDIA = [78, 21]
export const indiaAt = (time) => rode('IND', ...INDIA, time)
/** How near a tap is to where India went: 'right' within 1400 km, else how it missed. */
export function indiaMark(tapped, time, before) {
  const there = indiaAt(time)
  const off = kmBetween(tapped, there)
  if (off <= 1400) return 'right'
  const start = indiaAt(before)
  if (tapped[2] < start[2] - 0.05) return 'back'
  return kmBetween(tapped, start) < kmBetween(there, start) ? 'short' : 'far'
}

// ── "Closer or further?" ───────────────────────────────────────────────────
// Eight cities on the land that carries them, and how fast the way between two of them changes:
// the real plate model, over the last 10 million years, in whole centimetres a year.
export const CITIES = [
  { id: 'hoian', on: 'INC', plate: 'EU', lon: 108.3, lat: 15.9 },
  { id: 'beijing', on: 'NCH', plate: 'EU', lon: 116.4, lat: 39.9 },
  { id: 'paris', on: 'EUR', plate: 'EU', lon: 2.4, lat: 48.9 },
  { id: 'delhi', on: 'IND', plate: 'IA', lon: 77.2, lat: 28.6 },
  { id: 'sydney', on: 'AUS', plate: 'IA', lon: 151.2, lat: -33.9 },
  { id: 'cairo', on: 'AFR', plate: 'AF', lon: 31.2, lat: 30 },
  { id: 'newyork', on: 'NAM', plate: 'NA', lon: -74, lat: 40.7 },
  { id: 'rio', on: 'SAM', plate: 'SA', lon: -43.2, lat: -22.9 },
]
export function apart(a, b) {
  if (a.plate === 'EU' && b.plate === 'EU') return 0
  const now = kmBetween(rode(a.on, a.lon, a.lat, 0), rode(b.on, b.lon, b.lat, 0))
  const was = kmBetween(rode(a.on, a.lon, a.lat, 10), rode(b.on, b.lon, b.lat, 10))
  return Math.round((now - was) / 100) || 0 // km in 10 million years, as cm a year
}
export const pairKind = (a, b) => { const v = apart(a, b); return v > 0 ? 'apart' : v < 0 ? 'closer' : 'same' }

// ── "A lake of molten rock" ─────────────────────────────────────────────────────
/** Does this point of the photo glow (molten), or is it dark (solid)? [red, green, blue], 0–255. */
// the hottest rock is nearly white: there blue is as high as red, but nothing dark is that bright
export const glows = ([r, g, b]) => (r > 150 && r > b + 45 && r + g > 230) || r + g > 400
/** Is (x, y), parts of the photo, on the lake and not on the wall round it? */
export const inLake = (x, y) => Math.hypot((x - 0.475) / 0.485, (y - 0.625) / 0.3) <= 1
