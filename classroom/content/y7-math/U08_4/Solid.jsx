// content/y7-math/U08_4/Solid.jsx
// Draws one 3D shape from solid.js as SVG, the way the Workbook draws them:
// pale flat faces, dark edges, the edges at the back dashed. A count lights
// its parts in groups (lit = { kind, n }): faces get a colour and a number
// (a face at the back keeps a dashed outline and a dashed number), edges and
// vertices get the colour of their group. `plain` draws a view as the
// Workbook does: one pale tint, only the edges you can see.
import { useId } from 'react'
import { scene, partsOf, toPoints, toPath, GROUP, GROUP_T } from './solid.js'

const FONT = "Inter, 'Segoe UI', system-ui, sans-serif"
const INK = '#2b2b2b'
const HIDDEN = '#6b7a85'
const PLAIN = '#dff1f6'

export function Solid({ model, view, lit = null, plain = false, strokeScale = 1 }) {
  const id = useId().replace(/:/g, '')
  const sc = scene(model, view)
  const w = (x) => x * strokeScale
  const parts = lit ? partsOf(model, lit.kind).slice(0, lit.n) : []
  // only a count of the faces colours a face
  const litFace = (pred) => (lit && lit.kind === 'faces' ? parts.findIndex((p) => pred(p)) : -1)

  const out = []
  const defs = (
    <defs>
      <linearGradient id={`side${id}`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#9ccbd9" />
        <stop offset="0.38" stopColor="#eef8fb" />
        <stop offset="1" stopColor="#8fc2d2" />
      </linearGradient>
      <radialGradient id={`ball${id}`} cx="0.36" cy="0.32" r="0.78">
        <stop offset="0" stopColor="#f6fbfd" />
        <stop offset="1" stopColor="#93c6d6" />
      </radialGradient>
    </defs>
  )

  // the faces
  if (sc.sphere) {
    const k = litFace((p) => p.curved)
    out.push(<circle key="ball" cx={sc.sphere.cx} cy={sc.sphere.cy} r={sc.sphere.r} fill={plain ? PLAIN : k >= 0 ? GROUP_T[1] : `url(#ball${id})`} stroke={INK} strokeWidth={w(5)} />)
  }
  if (sc.outline) {
    const k = litFace((p) => p.curved)
    out.push(<polygon key="side" points={toPoints(sc.outline)} fill={plain ? PLAIN : k >= 0 ? GROUP_T[1] : `url(#side${id})`} />)
  }
  sc.faces.forEach((f, i) => {
    if (!f.visible) return
    const k = litFace((p) => (model.curved ? p.cap === i : p.i === i))
    out.push(<polygon key={`f${i}`} points={toPoints(f.pts)} fill={plain ? PLAIN : k >= 0 ? GROUP_T[parts[k].group] : f.fill} stroke={plain ? INK : 'none'} strokeWidth={w(plain ? 4 : 0)} strokeLinejoin="round" />)
  })

  // the edges: hidden ones dashed, then the ones you can see
  if (!plain) {
    sc.edges.forEach((e, i) => e.runs.forEach((r, j) => {
      if (!r.visible) out.push(<path key={`h${i}-${j}`} d={toPath(r.pts)} fill="none" stroke={HIDDEN} strokeWidth={w(3.5)} strokeDasharray="11 9" strokeLinecap="round" />)
    }))
  }
  // a face at the back, counted: its outline dashed in its colour, under the edges you can see
  if (lit && lit.kind === 'faces') {
    parts.forEach((p) => {
      const f = model.curved ? (p.curved ? null : sc.faces[p.cap]) : sc.faces[p.i]
      if (f && !f.visible) out.push(<polygon key={`hf${p.cap ?? p.i}`} points={toPoints(f.pts)} fill="none" stroke={GROUP[p.group]} strokeWidth={w(4.5)} strokeDasharray="12 9" strokeLinejoin="round" />)
    })
  }
  sc.edges.forEach((e, i) => e.runs.forEach((r, j) => {
    if (r.visible) out.push(<path key={`e${i}-${j}`} d={toPath(r.pts)} fill="none" stroke={INK} strokeWidth={w(5)} strokeLinecap="round" strokeLinejoin="round" />)
  }))
  if (sc.outline) out.push(<polygon key="line" points={toPoints(sc.outline)} fill="none" stroke={INK} strokeWidth={w(5)} strokeLinejoin="round" />)
  if (plain && model.apex) sc.vertices.forEach((v, i) => out.push(<circle key={`a${i}`} cx={v.p[0]} cy={v.p[1]} r={w(7)} fill={INK} />))

  // a count: lit edges, lit vertices, then the faces' numbers
  if (lit && lit.kind === 'edges') {
    parts.forEach((p, k) => {
      const e = sc.edges[model.curved ? p.rim : p.i]
      e.runs.forEach((r, j) => out.push(
        <path key={`le${k}-${j}`} d={toPath(r.pts)} fill="none" stroke={GROUP[p.group]} strokeWidth={w(r.visible ? 11 : 6)} strokeDasharray={r.visible ? undefined : '13 10'} strokeLinecap="round" strokeLinejoin="round" />,
      ))
    })
  }
  if (lit && lit.kind === 'vertices') {
    parts.forEach((p, k) => {
      const v = sc.vertices[model.curved ? 0 : p.i]
      out.push(v.visible
        ? <circle key={`lv${k}`} cx={v.p[0]} cy={v.p[1]} r={w(13)} fill={GROUP[p.group]} stroke="#ffffff" strokeWidth={w(3)} />
        : <circle key={`lv${k}`} cx={v.p[0]} cy={v.p[1]} r={w(11)} fill="#ffffff" stroke={GROUP[p.group]} strokeWidth={w(4.5)} strokeDasharray="6 4" />)
    })
  }
  if (lit && lit.kind === 'faces') {
    parts.forEach((p, k) => {
      let at
      let seen = true
      if (p.curved) at = sc.curvedAt
      else {
        const f = model.curved ? sc.faces[p.cap] : sc.faces[p.i]
        at = f.at
        seen = f.visible
      }
      out.push(
        <g key={`n${k}`} opacity={seen ? 1 : 0.9}>
          <circle cx={at[0]} cy={at[1]} r={w(24)} fill="#ffffff" stroke={GROUP[p.group]} strokeWidth={w(4)} strokeDasharray={seen ? undefined : '7 5'} />
          <text x={at[0]} y={at[1] + w(10.5)} fontFamily={FONT} fontSize={w(30)} fontWeight="900" fill={GROUP[p.group]} textAnchor="middle">{k + 1}</text>
        </g>,
      )
    })
  }

  return <g>{defs}{out}</g>
}
