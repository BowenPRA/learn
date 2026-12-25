// The moving Earth (gl.js) with room for a drawing on top.
//
//   <Earth box={[W, H]} cx cy r ball={[lon, lat]} turns={turnsAt(150)} …>  SVG children  </Earth>
//
// It fills its parent. `box` is the SVG's viewBox and the canvas uses the same units. Without
// `ball` it is an oval map of the whole Earth, r half its width. When the graphics card refuses,
// the land is drawn as plain shapes.
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { openEarth } from './gl.js'
import { BLOCKS, RINGS, hammer, ortho, placed } from './turns.js'

export function PlainEarth({ ball, cx, cy, r, turns, only, tint = {}, sea = '#1d6fa3' }) {
  const map = ball ? ortho(cx, cy, r, ...ball) : hammer(cx, cy, r * 2)
  const paint = (b) => (tint[b] ? `rgb(${tint[b].slice(0, 3).map((v, i) => Math.round(255 * (v * tint[b][3]) + [143, 191, 107][i] * (1 - tint[b][3]))).join(' ')})` : '#8fbf6b')
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={r} ry={ball ? r : r / 2} fill={sea} />
      {BLOCKS.filter((b) => turns[b] && (!only || only.includes(b))).map((b) => <path key={b} d={RINGS[b].map((ring) => map.ring(placed(ring, turns[b]))).join('')} fill={paint(b)} stroke={paint(b)} strokeWidth="3" />)}
    </g>
  )
}

export default function Earth({ box: [W, H], label, children, className = '', out = '#0b1a2a', svgProps, ...view }) {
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
    openEarth(el).then((l) => {
      if (gone) { l?.close(); return }
      land.current = l
      setState(l ? 'ready' : 'plain')
    }, () => { if (!gone) setState('plain') })
    return () => { gone = true; land.current?.close(); land.current = null; el.remove() }
  }, [])

  useLayoutEffect(() => {
    if (state !== 'ready' || !size?.w) return
    const dpr = Math.min(1.75, window.devicePixelRatio || 1)
    const el = canvas.current
    const [w, h] = [Math.round(size.w * dpr), Math.round(size.h * dpr)]
    if (el.width !== w || el.height !== h) { el.width = w; el.height = h }
    const scale = Math.min(w / W, h / H)
    land.current.draw({ ...view, out, scale, left: (w - W * scale) / 2, top: (h - H * scale) / 2 })
  })

  return (
    <div ref={holder} data-earth={state} className={`absolute inset-0 overflow-hidden ${className}`} style={{ background: out }}>
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" role="img" aria-label={label} {...svgProps}>
        {state === 'plain' && <PlainEarth {...view} />}
        {children}
      </svg>
    </div>
  )
}
