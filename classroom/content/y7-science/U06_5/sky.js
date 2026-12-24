// content/y7-science/U06_5/sky.js
// The geometry of 6.5: nothing in this lesson's models is placed by eye.
//
//   shadowOf(sun, ball)     the shadow behind a ball lit by a round lamp, both { x, y, r }.
//                           The dark middle (no light at all) and the pale edge (some light)
//                           come from the straight lines that just touch the lamp and the ball:
//                             .dark(d), .pale(d)   half its width, d behind the ball's centre
//                             .darkPath(len), .palePath(len)   the two shapes, as SVG paths
//                             .edges(len)          the four lines themselves, lamp to `len`
//   seen(from, sun, ball)   what an eye at `from` sees: { sun, ball } = the half-angle each one
//                           fills, `apart` = the angle between them, and `cover` = how much of
//                           the lamp is hidden, 0 to 1
//   covered(gap, R, r)      the part of a disc R hidden by a disc r whose centre is `gap` away
//   dimness(cover)          how dark the day is, 0 to 1: it is still bright when most of the Sun
//                           is hidden, and night only when all of it is
//   shadowOn(earth, sun, ball)  which part of the Earth's edge is dark and which is pale, as arcs
import { f1 } from './art.js'

export function covered(gap, R, r) {
  const d = Math.abs(gap)
  if (d >= R + r) return 0
  if (d <= Math.abs(R - r)) return r >= R ? 1 : (r * r) / (R * R)
  const a = Math.acos((d * d + R * R - r * r) / (2 * d * R)), b = Math.acos((d * d + r * r - R * R) / (2 * d * r))
  return (R * R * (a - Math.sin(2 * a) / 2) + r * r * (b - Math.sin(2 * b) / 2)) / (Math.PI * R * R)
}

export function shadowOf(sun, ball) {
  const D = Math.hypot(ball.x - sun.x, ball.y - sun.y)
  const u = [(ball.x - sun.x) / D, (ball.y - sun.y) / D], v = [-u[1], u[0]]
  const sa = (sun.r - ball.r) / D, ca = Math.sqrt(1 - sa * sa)
  const sb = (sun.r + ball.r) / D, cb = Math.sqrt(1 - sb * sb)
  const put = (o, a, b) => [o.x + u[0] * a + v[0] * b, o.y + u[1] * a + v[1] * b]
  const p = ([x, y]) => `${f1(x)} ${f1(y)}`
  const dark = (d) => (ball.r - d * sa) / ca, pale = (d) => (ball.r + d * sb) / cb
  const tip = sa > 1e-6 ? ball.r / sa : Infinity
  return {
    dark: (d) => Math.max(0, dark(d)),
    pale,
    tip,
    darkPath(len) {
      const e = Math.min(len, tip)
      return `M ${p(put(ball, ball.r * sa, ball.r * ca))} L ${p(put(ball, e, dark(e)))} L ${p(put(ball, e, -dark(e)))} L ${p(put(ball, ball.r * sa, -ball.r * ca))} Z`
    },
    palePath: (len) => `M ${p(put(ball, -ball.r * sb, ball.r * cb))} L ${p(put(ball, len, pale(len)))} L ${p(put(ball, len, -pale(len)))} L ${p(put(ball, -ball.r * sb, -ball.r * cb))} Z`,
    edges(len) {
      const e = Math.min(len, tip)
      return [1, -1].flatMap((s) => [
        [...put(sun, sun.r * sa, s * sun.r * ca), ...put(ball, e, s * dark(e))],
        [...put(sun, sun.r * sb, -s * sun.r * cb), ...put(ball, len, s * pale(len))],
      ])
    },
  }
}

export function seen(from, sun, ball) {
  const ang = (o) => Math.atan2(from.y - o.y, from.x - o.x)
  const size = (o) => Math.asin(Math.min(1, o.r / Math.hypot(o.x - from.x, o.y - from.y)))
  let apart = ang(ball) - ang(sun)
  apart = Math.atan2(Math.sin(apart), Math.cos(apart))
  const s = size(sun), b = size(ball)
  return { sun: s, ball: b, apart, cover: covered(apart, s, b) }
}

export function shadowOn(earth, sun, ball) {
  const D = Math.hypot(ball.x - sun.x, ball.y - sun.y)
  const u = [(ball.x - sun.x) / D, (ball.y - sun.y) / D]
  const sh = shadowOf(sun, ball)
  const to = Math.atan2(sun.y - earth.y, sun.x - earth.x)
  const inside = { dark: [], pale: [] }
  for (let k = -90; k <= 90; k += 0.25) {
    const a = to + (k * Math.PI) / 180, x = earth.x + earth.r * Math.cos(a), y = earth.y + earth.r * Math.sin(a)
    const d = (x - ball.x) * u[0] + (y - ball.y) * u[1], off = Math.abs(-(x - ball.x) * u[1] + (y - ball.y) * u[0])
    if (d < 0) continue
    if (off <= sh.pale(d)) inside.pale.push([x, y])
    if (d < sh.tip && off <= sh.dark(d)) inside.dark.push([x, y])
  }
  const path = (pts) => (pts.length > 1 ? `M ${f1(pts[0][0])} ${f1(pts[0][1])} A ${earth.r} ${earth.r} 0 0 1 ${f1(pts[pts.length - 1][0])} ${f1(pts[pts.length - 1][1])}` : '')
  return { dark: path(inside.dark), pale: path(inside.pale) }
}

/** From 0 to 1 as v goes from a to b, softly. */
export const ease = (v, a, b) => { const u = Math.max(0, Math.min(1, (v - a) / (b - a))); return u * u * (3 - 2 * u) }
export const mix = (a, b, u) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * u)).join(' ')})`
export const dimness = (cover) => 0.28 * ease(cover, 0.45, 0.98) + 0.72 * ease(cover, 0.985, 1)
