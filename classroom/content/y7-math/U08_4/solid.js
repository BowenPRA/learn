// content/y7-math/U08_4/solid.js
// The 3D shapes the three widgets (and the diagrams' generator) share, and the
// geometry that draws them. Every number a widget prints (faces, edges,
// vertices, and the sums "4 + 4 + 4") is counted here from the model itself,
// so what the widget says is true of what it shows.
//
// Model space: x to the right, y up, z towards the class. A view turns the
// model about the upright (yaw), then tips its top towards the class (pitch),
// and projects it flat (no perspective, as in the Workbook's drawings): the top
// view is pitch 90, the front view yaw 0 / pitch 0, the side view (from the
// right) yaw −90 / pitch 0.
//
// The polyhedra (cube, cuboid, prisms, pyramids) are corners and flat faces;
// the edges are found from the faces. A prism's corners split into its two
// ends; a pyramid's into its base and its apex. Those groups give the sums.
// The curved shapes (cylinder, cone, sphere) are drawn from their circles:
// their edges are the circles where a flat face meets the curved surface.

export const RAD = Math.PI / 180

/** The colours of the groups in a count (ends, other end, joining edges), and their pale tints. */
export const GROUP = ['#c25e12', '#5c2483', '#1a5fa8']
export const GROUP_T = ['#f8dcc6', '#e7d8f1', '#d4e5f7']

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const unit = (a) => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1
  return [a[0] / l, a[1] / l, a[2] / l]
}
const mean = (pts) => {
  const s = [0, 0, 0]
  pts.forEach((p) => { s[0] += p[0]; s[1] += p[1]; s[2] += p[2] })
  return [s[0] / pts.length, s[1] / pts.length, s[2] / pts.length]
}

/** A model-space point or direction in view space (z towards the class). */
export function toView(p, yaw, pitch) {
  const cy = Math.cos(yaw * RAD)
  const sy = Math.sin(yaw * RAD)
  const cp = Math.cos(pitch * RAD)
  const sp = Math.sin(pitch * RAD)
  const x1 = p[0] * cy + p[2] * sy
  const z1 = -p[0] * sy + p[2] * cy
  return [x1, p[1] * cp - z1 * sp, p[1] * sp + z1 * cp]
}

/** Screen position of a model point: view = { yaw, pitch, ox, oy, s }. */
export function project(p, view) {
  const v = toView(p, view.yaw, view.pitch)
  return [view.ox + view.s * v[0], view.oy - view.s * v[1]]
}

// ── the polyhedra ──────────────────────────────────────────────────────────

/** Newell's normal, turned to point out of the solid. */
function outward(pts, centre) {
  let n = [0, 0, 0]
  pts.forEach((p, k) => {
    const q = pts[(k + 1) % pts.length]
    n = [n[0] + (p[1] - q[1]) * (p[2] + q[2]), n[1] + (p[2] - q[2]) * (p[0] + q[0]), n[2] + (p[0] - q[0]) * (p[1] + q[1])]
  })
  n = unit(n)
  return dot(n, sub(mean(pts), centre)) < 0 ? [-n[0], -n[1], -n[2]] : n
}

/** Two directions at right angles to the axis, to sweep round it. */
function around(axis) {
  const a = unit(axis)
  const u = Math.abs(a[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]
  const w = unit(cross(a, u))
  return [unit(cross(w, a)), w]
}

function polyhedron(kind, verts, faceList, axis) {
  const centre = mean(verts)
  const faces = faceList.map((idx) => {
    const pts = idx.map((k) => verts[k])
    return { idx, n: outward(pts, centre), c: mean(pts) }
  })
  const seen = new Map()
  const edges = []
  faces.forEach((f, fi) => f.idx.forEach((a, j) => {
    const b = f.idx[(j + 1) % f.idx.length]
    const key = a < b ? `${a}-${b}` : `${b}-${a}`
    if (seen.has(key)) edges[seen.get(key)].faces.push(fi)
    else {
      seen.set(key, edges.length)
      edges.push({ a: Math.min(a, b), b: Math.max(a, b), faces: [fi] })
    }
  }))
  const vFaces = verts.map((_, k) => faces.map((f, fi) => (f.idx.includes(k) ? fi : -1)).filter((fi) => fi >= 0))

  // the groups that make the sums
  const t = (p) => dot(p, axis)
  let vGroup
  let fGroup
  let eGroup
  if (kind === 'prism') {
    vGroup = verts.map((v) => (t(v) > 0 ? 0 : 1))
    fGroup = faces.map((f) => (f.idx.every((k) => vGroup[k] === vGroup[f.idx[0]]) ? 0 : 1))
    eGroup = edges.map((e) => (vGroup[e.a] === vGroup[e.b] ? vGroup[e.a] : 2))
  } else {
    let apex = 0
    verts.forEach((v, k) => { if (t(v) > t(verts[apex])) apex = k })
    vGroup = verts.map((_, k) => (k === apex ? 1 : 0))
    fGroup = faces.map((f) => (f.idx.includes(apex) ? 1 : 0))
    eGroup = edges.map((e) => (e.a === apex || e.b === apex ? 1 : 0))
    // a slanting face's number sits low on it, near its base edge, so the
    // numbers of the faces in front and behind do not pile up in the middle
    faces.forEach((f) => {
      if (!f.idx.includes(apex)) return
      const foot = mean(f.idx.filter((k) => k !== apex).map((k) => verts[k]))
      f.at = [0.4 * f.c[0] + 0.6 * foot[0], 0.4 * f.c[1] + 0.6 * foot[1], 0.4 * f.c[2] + 0.6 * foot[2]]
    })
  }

  // count in groups, sweeping round the axis inside each group
  const [u, w] = around(axis)
  const sweep = (p) => {
    const a = Math.atan2(dot(p, w), dot(p, u))
    return a < 0 ? a + 2 * Math.PI : a
  }
  const order = (items, group, at) => items
    .map((_, k) => k)
    .sort((i, j) => group[i] - group[j] || sweep(at(i)) - sweep(at(j)))
  const faceOrder = order(faces, fGroup, (i) => faces[i].c)
  const edgeOrder = order(edges, eGroup, (i) => mean([verts[edges[i].a], verts[edges[i].b]]))
  const vertOrder = order(verts, vGroup, (i) => verts[i])

  return {
    kind, curved: false, verts, faces, edges, vFaces,
    groups: { faces: fGroup, edges: eGroup, vertices: vGroup },
    order: { faces: faceOrder, edges: edgeOrder, vertices: vertOrder },
    radius: Math.max(...verts.map((v) => Math.hypot(v[0], v[1], v[2]))),
  }
}

/** A prism standing on one end (upright axis), from its end shape [[x, z]]. */
function uprightPrism(end, h) {
  const n = end.length
  const verts = [...end.map(([x, z]) => [x, h / 2, z]), ...end.map(([x, z]) => [x, -h / 2, z])]
  const faces = [
    end.map((_, k) => k),
    end.map((_, k) => n + k),
    ...end.map((_, k) => [k, (k + 1) % n, n + (k + 1) % n, n + k]),
  ]
  return polyhedron('prism', verts, faces, [0, 1, 0])
}

/** A prism lying down, its end facing the class, from its end shape [[x, y]]. */
function lyingPrism(end, d) {
  const n = end.length
  const verts = [...end.map(([x, y]) => [x, y, d / 2]), ...end.map(([x, y]) => [x, y, -d / 2])]
  const faces = [
    end.map((_, k) => k),
    end.map((_, k) => n + k),
    ...end.map((_, k) => [k, (k + 1) % n, n + (k + 1) % n, n + k]),
  ]
  return polyhedron('prism', verts, faces, [0, 0, 1])
}

/** A pyramid on its base [[x, z]], its apex straight above the middle. */
function pyramid(base, h) {
  const n = base.length
  const y0 = -h / 3 // the middle of the solid near the origin
  const verts = [...base.map(([x, z]) => [x, y0, z]), [0, y0 + h, 0]]
  const faces = [base.map((_, k) => k), ...base.map((_, k) => [k, (k + 1) % n, n])]
  return polyhedron('pyramid', verts, faces, [0, 1, 0])
}

/** A regular polygon's corners [[a, b]] on a circle of radius r, one corner at angle a0. */
const ngon = (n, r, a0 = 90) => Array.from({ length: n }, (_, k) => {
  const a = (a0 + (360 * k) / n) * RAD
  return [r * Math.cos(a), r * Math.sin(a)]
})

// ── the curved shapes ──────────────────────────────────────────────────────

const RING = 120
const ring = (r, y) => Array.from({ length: RING }, (_, k) => {
  const a = (2 * Math.PI * k) / RING
  return [r * Math.cos(a), y, r * Math.sin(a)]
})

function cylinder(r, h) {
  return {
    kind: 'cylinder', curved: true, r, h,
    rims: [ring(r, h / 2), ring(r, -h / 2)],
    caps: [{ rim: 0, n: [0, 1, 0], c: [0, h / 2, 0] }, { rim: 1, n: [0, -1, 0], c: [0, -h / 2, 0] }],
    // the curved surface's outward direction at a point of a rim
    rimNormal: (p) => unit([p[0], 0, p[2]]),
    apex: null,
    radius: Math.hypot(r, h / 2),
  }
}

function cone(r, h) {
  const y0 = -h / 3
  return {
    kind: 'cone', curved: true, r, h,
    rims: [ring(r, y0)],
    caps: [{ rim: 0, n: [0, -1, 0], c: [0, y0, 0] }],
    rimNormal: (p) => unit([h * p[0] / r, r, h * p[2] / r]),
    apex: [0, y0 + h, 0],
    radius: Math.max(Math.hypot(r, y0), h + y0),
  }
}

function sphere(r) {
  return { kind: 'sphere', curved: true, r, rims: [], caps: [], apex: null, radius: r }
}

// ── the shapes in the lesson ───────────────────────────────────────────────

const sq = (a, b) => [[-a, -b], [a, -b], [a, b], [-a, b]]

export const SHAPES = {
  cube: uprightPrism(sq(1, 1), 2),
  cuboid: uprightPrism(sq(1.5, 0.85), 1.5),
  triPrism: lyingPrism([[-1.15, -0.72], [1.15, -0.72], [0, 1.0]], 2.4),
  pentPrism: uprightPrism(ngon(5, 1.12, 90), 1.7),
  squarePyramid: pyramid(sq(1.15, 1.15), 2.3),
  tetrahedron: pyramid(ngon(3, 1.35, 90), 2.0),
  hexPyramid: pyramid(ngon(6, 1.2, 0), 2.3),
  cylinder: cylinder(0.95, 2.6),
  cone: cone(1.15, 2.4),
  sphere: sphere(1.3),
}

// ── counting ───────────────────────────────────────────────────────────────

/**
 * The parts to count, in the order they light up, each with its group:
 * kind is 'faces', 'edges' or 'vertices'. A face of a curved shape is
 * { cap: k } for a flat face or { curved: true } for the curved surface.
 */
export function partsOf(model, kind) {
  if (!model.curved) return model.order[kind].map((i) => ({ i, group: model.groups[kind][i] }))
  if (kind === 'faces') {
    return [...model.caps.map((_, k) => ({ cap: k, group: 0 })), { curved: true, group: 1 }]
  }
  if (kind === 'edges') return model.rims.map((_, k) => ({ rim: k, group: k }))
  return model.apex ? [{ apex: true, group: 0 }] : []
}

/** How many there are. */
export const countOf = (model, kind) => partsOf(model, kind).length

/**
 * The sum so far, after the first n parts have lit up: one number per group
 * that has started, e.g. [4, 4, 2] while the edges of a cube are counted.
 */
export function sumSoFar(model, kind, n) {
  const parts = partsOf(model, kind).slice(0, n)
  const terms = []
  parts.forEach((p) => { terms[p.group] = (terms[p.group] || 0) + 1 })
  return terms.map((v, g) => ({ group: g, value: v })).filter((x) => x.value)
}

// ── drawing ────────────────────────────────────────────────────────────────

const EPS = 1e-6
const lerp = (a, b, q) => a + (b - a) * q
const hex = (c) => [1, 3, 5].map((k) => parseInt(c.slice(k, k + 2), 16))
const mix = (a, b, q) => {
  const x = hex(a)
  const y = hex(b)
  return `rgb(${x.map((v, k) => Math.round(lerp(v, y[k], q))).join(',')})`
}
const LIGHT = unit([-0.45, 0.8, 0.6])
export const SHADE = ['#a7d2df', '#edf7fa']
/** A flat face's tint: lighter the more it faces the light. */
export const tone = (nView) => mix(SHADE[0], SHADE[1], Math.max(0, Math.min(1, 0.15 + 0.85 * dot(nView, LIGHT))))

/** Convex hull of 2D points (monotone chain), in order round the outside. */
function hull(points) {
  const p = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1])
  const turn = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  const lower = []
  p.forEach((q) => {
    while (lower.length >= 2 && turn(lower[lower.length - 2], lower[lower.length - 1], q) <= 0) lower.pop()
    lower.push(q)
  })
  const upper = []
  for (let k = p.length - 1; k >= 0; k--) {
    const q = p[k]
    while (upper.length >= 2 && turn(upper[upper.length - 2], upper[upper.length - 1], q) <= 0) upper.pop()
    upper.push(q)
  }
  return [...lower.slice(0, -1), ...upper.slice(0, -1)]
}

/** Split a closed ring of points into runs that are all seen or all hidden. */
function runs(pts, seen) {
  const n = pts.length
  if (seen.every((v) => v === seen[0])) return [{ pts: [...pts, pts[0]], visible: seen[0] }]
  const start = seen.findIndex((v, k) => v !== seen[(k + n - 1) % n]) // where it changes
  const out = []
  let cur = { pts: [pts[start]], visible: seen[start] }
  for (let c = 1; c <= n; c++) {
    const k = (start + c) % n
    cur.pts.push(pts[k]) // the piece from the point before to this one
    if (c < n && seen[k] !== cur.visible) {
      out.push(cur)
      cur = { pts: [pts[k]], visible: seen[k] }
    }
  }
  out.push(cur)
  return out
}

/**
 * Everything a picture of the model needs, in screen coordinates:
 * faces (flat ones, seen or not), edges (each a list of runs, seen or
 * hidden), vertices, the curved outline and where each face's number goes.
 */
export function scene(model, view) {
  const P = (p) => project(p, view)
  const facing = (n) => toView(n, view.yaw, view.pitch)[2] > EPS
  const out = { faces: [], edges: [], vertices: [], outline: null, sphere: null, curvedAt: null }

  if (!model.curved) {
    const seen = model.faces.map((f) => facing(f.n))
    out.faces = model.faces.map((f, i) => ({
      pts: f.idx.map((k) => P(model.verts[k])),
      visible: seen[i],
      fill: tone(toView(f.n, view.yaw, view.pitch)),
      at: P(f.at || f.c),
    }))
    out.edges = model.edges.map((e) => ({
      runs: [{ pts: [P(model.verts[e.a]), P(model.verts[e.b])], visible: e.faces.some((fi) => seen[fi]) }],
    }))
    out.vertices = model.verts.map((v, k) => ({ p: P(v), visible: model.vFaces[k].some((fi) => seen[fi]) }))
    return out
  }

  if (model.kind === 'sphere') {
    const c = P([0, 0, 0])
    out.sphere = { cx: c[0], cy: c[1], r: model.r * view.s }
    out.curvedAt = c
    return out
  }

  const capSeen = model.caps.map((c) => facing(c.n))
  out.faces = model.caps.map((c, k) => ({
    pts: model.rims[c.rim].map(P),
    visible: capSeen[k],
    fill: tone(toView(c.n, view.yaw, view.pitch)),
    at: P(c.c),
  }))
  out.edges = model.rims.map((rim, k) => {
    const capOf = model.caps.findIndex((c) => c.rim === k)
    const seen = rim.map((p) => (capOf >= 0 && capSeen[capOf]) || facing(model.rimNormal(p)))
    return { runs: runs(rim.map(P), seen) }
  })
  const all = [...model.rims.flat(), ...(model.apex ? [model.apex] : [])].map(P)
  out.outline = hull(all)
  if (model.apex) out.vertices = [{ p: P(model.apex), visible: true }]

  // the curved surface's number: on the side nearest the class
  const d = [-Math.sin(view.yaw * RAD), 0, Math.cos(view.yaw * RAD)]
  if (model.kind === 'cylinder') out.curvedAt = P([d[0] * model.r, -model.h * 0.1, d[2] * model.r])
  else out.curvedAt = P([d[0] * model.r * 0.6, model.rims[0][0][1] + model.h * 0.28, d[2] * model.r * 0.6])
  return out
}

/** The box round a scene's drawing: [x0, y0, x1, y1]. */
export function boundsOf(sc) {
  const pts = [...sc.faces.flatMap((f) => f.pts), ...sc.edges.flatMap((e) => e.runs.flatMap((r) => r.pts)), ...(sc.outline || [])]
  if (sc.sphere) {
    const { cx, cy, r } = sc.sphere
    pts.push([cx - r, cy - r], [cx + r, cy + r])
  }
  const xs = pts.map((p) => p[0])
  const ys = pts.map((p) => p[1])
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]
}

/** An SVG points string. */
export const toPoints = (pts) => pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')

/** An SVG path through points (open). */
export const toPath = (pts) => pts.map((p, k) => `${k ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')

export const ease = (k) => (k < 0.5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k))

/** The view the widgets start from: a little to the right of the front, a little from above. */
export const HOME = { yaw: -32, pitch: 22 }

/** The three views, as the Workbook draws them. */
export const VIEWS = {
  top: { yaw: 0, pitch: 90 },
  front: { yaw: 0, pitch: 0 },
  side: { yaw: -90, pitch: 0 },
}
