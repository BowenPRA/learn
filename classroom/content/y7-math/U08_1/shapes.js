// content/y7-math/U08_1/shapes.js
// The shapes both widgets use, as polygons centred on (0, 0), one unit about
// 150 px on the stage. Every line of symmetry and every turn is worked out from
// these points (reflect or rotate the corners, see if they land on corners), so
// what the widget says is true of what it draws.

export const SHAPES = {
  square: [[-1, -1], [1, -1], [1, 1], [-1, 1]],
  rectangle: [[-1.5, -0.85], [1.5, -0.85], [1.5, 0.85], [-1.5, 0.85]],
  parallelogram: [[-1.05, -0.75], [1.55, -0.75], [1.05, 0.75], [-1.55, 0.75]],
  // block letters
  T: [[-0.85, -1], [0.85, -1], [0.85, -0.56], [0.22, -0.56], [0.22, 1], [-0.22, 1], [-0.22, -0.56], [-0.85, -0.56]],
  E: [[-0.65, -1], [0.65, -1], [0.65, -0.6], [-0.22, -0.6], [-0.22, -0.2], [0.45, -0.2], [0.45, 0.2], [-0.22, 0.2], [-0.22, 0.6], [0.65, 0.6], [0.65, 1], [-0.65, 1]],
  H: [[-0.75, -1], [-0.3, -1], [-0.3, -0.22], [0.3, -0.22], [0.3, -1], [0.75, -1], [0.75, 1], [0.3, 1], [0.3, 0.22], [-0.3, 0.22], [-0.3, 1], [-0.75, 1]],
  arrow: [[-1.4, -0.32], [0.35, -0.32], [0.35, -0.8], [1.4, 0], [0.35, 0.8], [0.35, 0.32], [-1.4, 0.32]],
  // equilateral, centred on its middle
  triangle: [[0, -1.2], [1.2 * Math.sin(Math.PI / 3), 0.6], [-1.2 * Math.sin(Math.PI / 3), 0.6]],
}

/** The shape's box: half its width and half its height. */
export function halfBox(pts) {
  return [Math.max(...pts.map((p) => Math.abs(p[0]))), Math.max(...pts.map((p) => Math.abs(p[1])))]
}

/** Do two lists of corners make the same polygon (the same corners, any order)? */
export function sameCorners(a, b, tol = 1e-6) {
  if (a.length !== b.length) return false
  return a.every((p) => b.some((q) => Math.abs(p[0] - q[0]) < tol && Math.abs(p[1] - q[1]) < tol))
}

/** Reflect a point in the line through (0, 0) with unit direction d. */
export function reflect(p, d) {
  const k = 2 * (p[0] * d[0] + p[1] * d[1])
  return [k * d[0] - p[0], k * d[1] - p[1]]
}

/**
 * Part way through a fold over the line with direction d: s = 1 is the shape,
 * s = −1 is its mirror image. The part along the line stays; the part across
 * it shrinks through zero and comes out the other side, like paper folding.
 */
export function fold(p, d, s) {
  const along = p[0] * d[0] + p[1] * d[1]
  const ax = along * d[0]
  const ay = along * d[1]
  return [ax + s * (p[0] - ax), ay + s * (p[1] - ay)]
}

/**
 * The part of the shape on one side of the line through (0, 0) with normal n:
 * side +1 keeps the corners where p·n ≥ 0, side −1 the others. The cut adds a
 * corner wherever an edge crosses the line (Sutherland–Hodgman, one line).
 */
export function cutHalf(pts, n, side) {
  const f = (p) => side * (p[0] * n[0] + p[1] * n[1])
  const out = []
  pts.forEach((a, i) => {
    const b = pts[(i + 1) % pts.length]
    const fa = f(a)
    const fb = f(b)
    if (fa >= -1e-9) out.push(a)
    if ((fa > 1e-9 && fb < -1e-9) || (fa < -1e-9 && fb > 1e-9)) {
      const k = fa / (fa - fb)
      out.push([a[0] + k * (b[0] - a[0]), a[1] + k * (b[1] - a[1])])
    }
  })
  return out
}

/** Rotate a point about (0, 0) by deg degrees, clockwise on screen. */
export function rotate(p, deg) {
  const r = (deg * Math.PI) / 180
  const c = Math.cos(r)
  const s = Math.sin(r)
  return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]
}

/**
 * The order of rotational symmetry: how many times the shape fits on itself in
 * one full turn. A shape that fits n times fits after every 1/n of a turn, so
 * try n = 12 down to 1 and keep the first that fits exactly. (Testing every
 * degree with a loose tolerance counts 89°, 90° and 91° as three fits.)
 */
export function orderOf(pts) {
  for (let n = 12; n > 1; n--) if (sameCorners(pts, pts.map((p) => rotate(p, 360 / n)))) return n
  return 1
}

/** An SVG points string, scaled by u and moved to (cx, cy). */
export const toPoints = (pts, u, cx, cy) => pts.map((p) => `${(cx + p[0] * u).toFixed(1)},${(cy + p[1] * u).toFixed(1)}`).join(' ')
