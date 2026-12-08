// content/y7-math/U08_2/geo.js
// The geometry the three widgets share. Every verdict a widget prints (how many
// points a line meets a circle at, whether a polygon is regular, its lines of
// symmetry and its order) is worked out here from the drawing itself, so what
// the widget says is true of what it shows. Angles are in degrees, measured
// clockwise on the screen from "east" (SVG's y runs down).

export const RAD = Math.PI / 180

/** A point on a circle of radius r about (cx, cy), at angle a. */
export const onCircle = (cx, cy, r, a) => [cx + r * Math.cos(a * RAD), cy + r * Math.sin(a * RAD)]

/**
 * The corners of a regular n-gon on a circle of radius r, standing on a flat
 * bottom side, as the Workbook draws them: a triangle and a pentagon point up,
 * a square sits square, a hexagon has a flat top and bottom.
 */
export function regularAngles(n) {
  return Array.from({ length: n }, (_, k) => 90 + 180 / n + (360 * k) / n)
}

export function regularPoints(n, cx, cy, r, turn = 0) {
  return regularAngles(n).map((a) => onCircle(cx, cy, r, a + turn))
}

/** An SVG points string. */
export const toPoints = (pts) => pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')

/**
 * Where a straight line meets a circle. The line is every point
 * c + d·nrm + t·dir (dir and nrm unit vectors at right angles), so d is its
 * distance from the centre. Returns the points it meets the circle at: none,
 * one (it touches: a tangent) or two (they mark a chord).
 */
export function lineMeetsCircle(c, r, dir, nrm, d, tol = 0.5) {
  const foot = [c[0] + d * nrm[0], c[1] + d * nrm[1]]
  const gap = Math.abs(d)
  if (gap > r + tol) return []
  if (gap > r - tol) return [foot]
  const h = Math.sqrt(r * r - d * d)
  return [[foot[0] - h * dir[0], foot[1] - h * dir[1]], [foot[0] + h * dir[0], foot[1] + h * dir[1]]]
}

const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])

/** Side lengths of a polygon, side k from corner k to corner k + 1. */
export const sideLengths = (pts) => pts.map((p, k) => dist(p, pts[(k + 1) % pts.length]))

/** The signed area (positive when the corners run clockwise on the screen). */
function signedArea(pts) {
  let s = 0
  pts.forEach((p, k) => {
    const q = pts[(k + 1) % pts.length]
    s += p[0] * q[1] - q[0] * p[1]
  })
  return s / 2
}

/**
 * The angle inside the polygon at every corner, in degrees: under 180 at a
 * corner that points out, over 180 at one that points in (a star's inner
 * corners).
 */
export function insideAngles(pts) {
  const cw = signedArea(pts) > 0
  return pts.map((v, k) => {
    const a = pts[(k + pts.length - 1) % pts.length]
    const b = pts[(k + 1) % pts.length]
    const u = [v[0] - a[0], v[1] - a[1]] // arriving
    const w = [b[0] - v[0], b[1] - v[1]] // leaving
    const cross = u[0] * w[1] - u[1] * w[0]
    const dot = u[0] * w[0] + u[1] * w[1]
    let turnDeg = Math.atan2(cross, dot) / RAD // how far it turns at this corner
    if (!cw) turnDeg = -turnDeg
    return 180 - turnDeg
  })
}

/**
 * Sort a list of numbers into groups of (nearly) equal values: returns, for
 * each number, the index of its group, groups numbered in order of first
 * appearance.
 */
export function groupsOf(values, tol) {
  const reps = []
  return values.map((v) => {
    let g = reps.findIndex((r) => Math.abs(r - v) <= tol)
    if (g < 0) { reps.push(v); g = reps.length - 1 }
    return g
  })
}

/** Is a polygon regular: all its sides the same length and all its angles the same size? */
export function regularity(pts) {
  const sides = groupsOf(sideLengths(pts), 0.5)
  const angles = groupsOf(insideAngles(pts), 0.5)
  const sidesSame = sides.every((g) => g === 0)
  const anglesSame = angles.every((g) => g === 0)
  return { sides, angles, sidesSame, anglesSame, regular: sidesSame && anglesSame }
}

/**
 * The lines of symmetry of a regular n-gon drawn by regularPoints: n lines
 * through the centre, every 180/n degrees, one through each corner. Returned
 * as the angle of each line.
 */
export function regularMirrorAngles(n) {
  const a0 = regularAngles(n)[0]
  return Array.from({ length: n }, (_, k) => a0 + (180 * k) / n)
}

/** Rotate a point about (cx, cy) by a degrees, clockwise on the screen. */
export function turnAbout(p, cx, cy, a) {
  const c = Math.cos(a * RAD)
  const s = Math.sin(a * RAD)
  const x = p[0] - cx
  const y = p[1] - cy
  return [cx + x * c - y * s, cy + x * s + y * c]
}

/** Do two lists of corners make the same polygon (the same corners, any order)? */
export function sameCorners(a, b, tol = 0.5) {
  if (a.length !== b.length) return false
  return a.every((p) => b.some((q) => Math.abs(p[0] - q[0]) < tol && Math.abs(p[1] - q[1]) < tol))
}

/**
 * The order of rotational symmetry about (cx, cy): try n = 12 down to 2 and
 * keep the first that fits exactly after 1/n of a turn (testing every degree
 * with a loose tolerance would count 89°, 90° and 91° as three fits).
 */
export function orderAbout(pts, cx, cy) {
  for (let n = 12; n > 1; n--) if (sameCorners(pts, pts.map((p) => turnAbout(p, cx, cy, 360 / n)))) return n
  return 1
}

/** Reflect a point in the line through (cx, cy) at angle a. */
export function reflectIn(p, cx, cy, a) {
  const d = [Math.cos(a * RAD), Math.sin(a * RAD)]
  const x = p[0] - cx
  const y = p[1] - cy
  const k = 2 * (x * d[0] + y * d[1])
  return [cx + k * d[0] - x, cy + k * d[1] - y]
}

export const ease = (k) => (k < 0.5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k))
