// content/y7-math/U08_showcase/frame.js
// The geometry behind Push the Frame. A frame is four card strips joined by
// split pins: the bottom strip stays on the table, and a push leans the two
// side strips over, so the strips keep their lengths while the angles change.
// Every verdict the widget prints (the name, the angles, the lines of symmetry,
// the order) is worked out here from the corners it draws, so what it says is
// true of what it shows. Angles are in degrees; SVG's y runs down.

export const RAD = Math.PI / 180

/**
 * The corners of a frame whose bottom strip is `w` long and whose side strips
 * are `h` long, leaning so the angle inside the bottom-left corner is `angle`
 * (90 stands it up; less than 90 pushes the top to the right). Order:
 * bottom-left, bottom-right, top-right, top-left.
 */
export function frameCorners(x0, yb, w, h, angle) {
  const dx = h * Math.cos(angle * RAD)
  const dy = h * Math.sin(angle * RAD)
  return [[x0, yb], [x0 + w, yb], [x0 + w + dx, yb - dy], [x0 + dx, yb - dy]]
}

/** The middle of the shape: the average of its corners. */
export const centreOf = (pts) => [
  pts.reduce((s, p) => s + p[0], 0) / pts.length,
  pts.reduce((s, p) => s + p[1], 0) / pts.length,
]

const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])

/** Side k runs from corner k to corner k + 1. */
export const sideLengths = (pts) => pts.map((p, k) => dist(p, pts[(k + 1) % pts.length]))

/** The angle inside each corner of a convex shape, in whole degrees. */
export function cornerAngles(pts) {
  return pts.map((v, k) => {
    const a = pts[(k + pts.length - 1) % pts.length]
    const b = pts[(k + 1) % pts.length]
    const u = [a[0] - v[0], a[1] - v[1]]
    const w = [b[0] - v[0], b[1] - v[1]]
    const c = (u[0] * w[0] + u[1] * w[1]) / (Math.hypot(...u) * Math.hypot(...w))
    return Math.round(Math.acos(Math.max(-1, Math.min(1, c))) / RAD)
  })
}

/** Do two lists of corners make the same shape (the same corners, any order)? */
export function sameCorners(a, b, tol = 0.5) {
  if (a.length !== b.length) return false
  return a.every((p) => b.some((q) => Math.abs(p[0] - q[0]) < tol && Math.abs(p[1] - q[1]) < tol))
}

/** Reflect a point in the line through c at angle a. */
export function reflectIn(p, c, a) {
  const d = [Math.cos(a * RAD), Math.sin(a * RAD)]
  const x = p[0] - c[0]
  const y = p[1] - c[1]
  const k = 2 * (x * d[0] + y * d[1])
  return [c[0] + k * d[0] - x, c[1] + k * d[1] - y]
}

/** Turn a point about c by a degrees, clockwise on the screen. */
export function turnAbout(p, c, a) {
  const cs = Math.cos(a * RAD)
  const sn = Math.sin(a * RAD)
  const x = p[0] - c[0]
  const y = p[1] - c[1]
  return [c[0] + x * cs - y * sn, c[1] + x * sn + y * cs]
}

/**
 * The lines of symmetry, as angles in [0, 180). A line of symmetry of a shape
 * like this passes through the middle and through a corner or the middle of a
 * side, so those are the lines tried; a line counts when it folds every corner
 * onto a corner.
 */
export function mirrorAngles(pts) {
  const c = centreOf(pts)
  const tries = []
  pts.forEach((p, k) => {
    const q = pts[(k + 1) % pts.length]
    tries.push(p, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2])
  })
  const found = []
  for (const p of tries) {
    let a = Math.atan2(p[1] - c[1], p[0] - c[0]) / RAD
    a = ((a % 180) + 180) % 180
    if (found.some((b) => Math.abs(b - a) < 0.5 || Math.abs(b - a) > 179.5)) continue
    if (sameCorners(pts, pts.map((v) => reflectIn(v, c, a)))) found.push(a)
  }
  return found
}

/**
 * The order of rotational symmetry: try n = 12 down to 2 and keep the first
 * that fits exactly after 1/n of a turn about the middle. A shape that fits
 * only at the end of a full turn has order 1.
 */
export function orderOf(pts) {
  const c = centreOf(pts)
  for (let n = 12; n > 1; n--) if (sameCorners(pts, pts.map((p) => turnAbout(p, c, 360 / n)))) return n
  return 1
}

/** 'square', 'rhombus', 'rectangle' or 'parallelogram', from the sides and angles drawn. */
export function nameOf(pts) {
  const s = sideLengths(pts)
  const equal = s.every((v) => Math.abs(v - s[0]) < 0.5)
  const right = cornerAngles(pts).every((a) => a === 90)
  if (equal) return right ? 'square' : 'rhombus'
  return right ? 'rectangle' : 'parallelogram'
}
