// content/y7-science/U06_3/landmap.jsx
// The moving map of real land (landgl.js), with room for a drawing on top of it.
//
//   <LandMap box={[1600, 900]} cx cy r time ball={[lon, lat]} …>  SVG children  </LandMap>
//
// It fills its parent. `box` is the SVG's viewBox; the canvas underneath uses the same
// units, and its sea goes on past the box, so there is never an edge. Without `ball` it is
// the book's oval map, r half its width. If the graphics card refuses, the land is drawn
// as plain shapes instead.
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { openLand, BLOCKS } from './landgl.js'
import { RINGS, hammer, ortho, placed, relative, turnAt } from './geo.js'

function Plain({ ball, cx, cy, r, time, from, only, sea = '#1d6fa3' }) {
  const map = ball ? ortho(cx, cy, r, ...ball) : hammer(cx, cy, r * 2)
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={r} ry={ball ? r : r / 2} fill={sea} />
      {BLOCKS.filter((b) => !only || only.includes(b)).map((b) => {
        const q = from ? relative(b, from, time) : turnAt(b, time)
        return <path key={b} d={RINGS[b].map((ring) => map.ring(placed(ring, q))).join('')} fill="#8fbf6b" stroke="#8fbf6b" strokeWidth="3" />
      })}
    </g>
  )
}

export function LandMap({ box: [W, H], fill = false, at = 'xMidYMid', label, children, className = '', out = '#0b1a2a', ...view }) {
  const holder = useRef(null)
  const canvas = useRef(null)
  const land = useRef(null)
  const [size, setSize] = useState(null)
  const [state, setState] = useState('loading') // loading · ready · plain

  useLayoutEffect(() => {
    const el = holder.current
    const read = () => setSize((s) => (s && s.w === el.clientWidth && s.h === el.clientHeight ? s : { w: el.clientWidth, h: el.clientHeight }))
    read()
    const watch = new ResizeObserver(read)
    watch.observe(el)
    return () => watch.disconnect()
  }, [])

  useEffect(() => {
    let gone = false
    const el = document.createElement('canvas') // a new one each time: a closed one cannot be opened again
    el.className = 'absolute inset-0 h-full w-full'
    canvas.current = el
    holder.current.prepend(el)
    openLand(el).then((l) => {
      if (gone) { l?.close(); return }
      land.current = l
      setState(l ? 'ready' : 'plain')
    }, () => { if (!gone) setState('plain') })
    return () => { gone = true; land.current?.close(); land.current = null; el.remove() }
  }, [])

  useEffect(() => {
    if (state !== 'ready' || !size?.w) return
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    const el = canvas.current
    const [w, h] = [Math.round(size.w * dpr), Math.round(size.h * dpr)]
    if (el.width !== w || el.height !== h) { el.width = w; el.height = h }
    const scale = (fill ? Math.max : Math.min)(w / W, h / H)
    const x = at.startsWith('xMin') ? 0 : at.startsWith('xMax') ? 1 : 0.5
    const y = at.endsWith('YMin') ? 0 : at.endsWith('YMax') ? 1 : 0.5
    land.current.draw({ ...view, out, scale, left: (w - W * scale) * x, top: (h - H * scale) * y })
  })

  return (
    <div ref={holder} className={`absolute inset-0 overflow-hidden ${className}`} style={{ background: out }}>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio={`${at} ${fill ? 'slice' : 'meet'}`} className="absolute inset-0 h-full w-full overflow-visible" role="img" aria-label={label}>
        {state === 'plain' && <Plain {...view} />}
        {children}
      </svg>
    </div>
  )
}
