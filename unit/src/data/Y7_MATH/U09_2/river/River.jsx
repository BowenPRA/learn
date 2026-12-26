// THE RIVER ON A SCREEN: the canvas, the camera, and a real button over every place that can be tapped.
//
//   box        the room under the question; the water goes on behind the question too
//   view       { x, y, cell, ox, oy }: the place in the middle, pixels to a place, and where the middle
//              is in the box. The camera glides to a new view. fitView() makes one
//   lanterns   [{ id, x, y, hue, delay, from: [x, y] }]   a new id lights up (or comes from the boat)
//   drift      the same, floating away down the river     dark   places with no light: a red ring
//   rings      white rings round places to look at        spots  [{ x, y, id, name }] buttons; onTap(spot)
//   banks      places from the middle to each bank         boat   { hue, y } while it is there
//   ghost      places drawn faintly: the frames of the windows while only the yellow ones are asked for
import { useEffect, useMemo, useRef } from 'react'
import { spotAt } from './camera.js'
import { background, boat as paintBoat, glints, lantern } from './water.js'

const UP = 260 // the water behind the question
const calm = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

export default function River({ box, view, lanterns, drift = [], dark = [], rings = [], ghost = [], spots = [], onTap, banks = null, lit = false, boat = null, grid = false, label, children }) {
  const canvas = useRef(null)
  const live = useRef({ cam: null, born: new Map(), gone: [], away: new Map() })
  const now = useRef(null)
  const props = { view, lanterns, drift, dark, rings, ghost, spots, banks, lit, boat, grid }
  useEffect(() => {
    const L = live.current
    const s = performance.now()
    now.current = props
    const ids = new Set(lanterns.map((l) => l.id))
    for (const l of lanterns) if (!L.born.has(l.id)) L.born.set(l.id, { at: s + (l.delay || 0), l })
    for (const [id, b] of L.born) if (!ids.has(id)) { L.born.delete(id); L.gone.push({ at: s, l: b.l }) }
    for (const d of drift) if (!L.away.has(d.id)) L.away.set(d.id, { at: s + (d.delay || 0), l: d })
    for (const id of [...L.away.keys()]) if (!drift.some((d) => d.id === id)) L.away.delete(id)
  })
  useEffect(() => {
    const el = canvas.current
    const g = el.getContext('2d')
    const k = Math.min(1.5, window.devicePixelRatio || 1)
    const [w, h] = [box.w, box.h + UP]
    el.width = w * k; el.height = h * k
    const back = document.createElement('canvas'); back.width = w; back.height = h
    let backKey = '', id = 0, last = 0, before = performance.now()
    const still = calm()
    const draw = (t) => {
      id = requestAnimationFrame(draw)
      const P = now.current, L = live.current
      if (!P || t - last < 33) return
      const dt = Math.min(0.1, (t - before) / 1000)
      last = t; before = t
      const v = P.view
      if (!L.cam) L.cam = { ...v }
      const c = L.cam, ease = still ? 1 : 1 - Math.exp(-dt * 3.4)
      for (const f of ['x', 'y', 'ox', 'oy']) c[f] += (v[f] - c[f]) * ease
      c.cell *= (v.cell / c.cell) ** ease
      const px = (x) => c.ox + (x - c.x) * c.cell, py = (y) => UP + c.oy + (y - c.y) * c.cell
      const banksAt = P.banks ? [py(-P.banks), py(P.banks)] : null
      const key = `${banksAt ? banksAt.map((q) => Math.round(q)).join() : ''}|${Math.round(c.cell * 4)}|${P.lit}|${Math.round(px(0))}`
      if (key !== backKey) { background(back.getContext('2d'), w, h, { banks: banksAt, cell: c.cell, lit: P.lit, x0: px(0) }); backKey = key }
      g.setTransform(k, 0, 0, k, 0, 0)
      g.drawImage(back, 0, 0)
      if (!banksAt) glints(g, w, h, still ? 0 : t / 1000); else { g.save(); g.beginPath(); g.rect(0, Math.max(0, banksAt[0]), w, banksAt[1] - Math.max(0, banksAt[0])); g.clip(); glints(g, w, h, still ? 0 : t / 1000); g.restore() }
      if (banksAt) { // darker behind the question, so that it can be read
        const shade = g.createLinearGradient(0, UP - 70, 0, UP + 26)
        shade.addColorStop(0, 'rgba(4,13,23,.82)'); shade.addColorStop(1, 'rgba(4,13,23,0)')
        g.fillStyle = shade; g.fillRect(0, 0, w, UP + 26)
      }
      for (const p of P.ghost) { g.fillStyle = 'rgba(255,106,88,.3)'; g.beginPath(); g.arc(px(p.x), py(p.y), c.cell * 0.2, 0, 7); g.fill() }
      if (P.grid) { g.fillStyle = 'rgba(170,215,240,.34)'; for (const p of P.spots) { g.beginPath(); g.arc(px(p.x), py(p.y), Math.max(2, c.cell * 0.05), 0, 7); g.fill() } }
      if (P.boat) { const long = Math.min(170, w * 0.24); L.boat = L.boat ?? -long; L.boat += (long * 0.56 - L.boat) * (still ? 1 : 1 - Math.exp(-dt * 2.6)); paintBoat(g, L.boat, UP + P.boat.y, long, P.boat.hue) } else L.boat = null
      const bob = (l) => (still ? 0 : Math.sin(t / 900 + l.x * 1.7 + l.y * 2.3) * c.cell * 0.035)
      for (const p of P.dark) {
        lantern(g, 'yellow', px(p.x), py(p.y), c.cell, { out: true })
        g.strokeStyle = '#ff7a62'; g.lineWidth = Math.max(1.6, c.cell * 0.07); g.setLineDash([c.cell * 0.2, c.cell * 0.14]); g.beginPath(); g.arc(px(p.x), py(p.y), c.cell * 0.44, 0, 7); g.stroke(); g.setLineDash([])
      }
      // the red ones first: their glow would turn a yellow one beside them orange
      for (const red of [true, false]) for (const [, { at, l }] of L.born) {
        const age = (t - at) / 1000
        if (age < 0 || (l.hue === 'red') !== red) continue
        if (l.from && !still) {
          const p = Math.min(1, age / 1.1), q = p * p * (3 - 2 * p)
          lantern(g, l.hue, l.from[0] + (px(l.x) - l.from[0]) * q, UP + l.from[1] + (py(l.y) - UP - l.from[1]) * q + bob(l) * p, c.cell, { big: 0.7 + 0.3 * q })
        } else {
          const p = still ? 1 : Math.min(1, age / 0.34)
          lantern(g, l.hue, px(l.x), py(l.y) + bob(l), c.cell, { big: p < 1 ? p * (1.5 - 0.5 * p) : 1, alpha: Math.min(1, p * 1.6) })
        }
      }
      L.gone = L.gone.filter((x) => t - x.at < 320)
      for (const x of L.gone) lantern(g, x.l.hue, px(x.l.x), py(x.l.y), c.cell, { alpha: 1 - (t - x.at) / 320 })
      for (const [, { at, l }] of L.away) {
        const age = (t - at) / 1000
        if (age < 0) continue
        const x = (l.from ? l.from[0] : px(l.x)) + age * age * 26 + age * 60, y = (l.from ? UP + l.from[1] : py(l.y)) + Math.sin(age * 2 + l.y) * 7 + age * (l.fall || 0)
        if (x < w + c.cell * 2) lantern(g, l.hue, x, y, c.cell, { alpha: l.stay ? 1 : Math.max(0, 1 - age / 3.2), big: 0.95 })
      }
      for (const p of P.rings) { g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = Math.max(2, c.cell * 0.06); g.beginPath(); g.arc(px(p.x), py(p.y), c.cell * (0.46 + (still ? 0 : 0.05 * Math.sin(t / 210))), 0, 7); g.stroke() }
    }
    id = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(id)
  }, [box.w, box.h])
  const buttons = useMemo(() => spots.map((p) => {
    const at = spotAt(view, p.x, p.y)
    const [sw, sh] = [(p.w || 1) * view.cell, (p.h || 1) * view.cell]
    return <button key={p.id ?? `${p.x},${p.y}`} type="button" data-spot={p.id ?? `${p.x},${p.y}`} aria-label={p.name} onClick={() => onTap?.(p)} className="absolute rounded-xl outline-offset-[-3px] hover:bg-sky-200/10" style={{ left: at.left - sw / 2, top: at.top - sh / 2, width: sw, height: sh }} />
  }), [spots, view, onTap])
  return (
    <div dir="ltr" className="absolute inset-0" role="group" aria-label={label}>
      <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute left-0" style={{ top: -UP, width: box.w, height: box.h + UP }} />
      {buttons}
      {children}
    </div>
  )
}

/** Patterns 1, 2 and 3 small, with how many lanterns each has: a row, or a column beside the river. */
export function Strip({ items, column, size, name, low }) {
  return (
    <div className={`pointer-events-none flex gap-2 ${column ? 'flex-col' : ''}`} dir="ltr">
      {items.map(({ n, list, count }) => {
        const x = list.map((p) => p.x), y = list.map((p) => p.y)
        const [x0, x1, y0, y1] = [Math.min(...x), Math.max(...x), Math.min(...y), Math.max(...y)]
        const side = Math.max(x1 - x0 + 1, (y1 - y0 + 1) * 1.5, 3) + 0.8
        return (
          <div key={n} className={`flex items-center rounded-xl bg-[#04121f]/75 ring-1 ring-white/25 ${column ? 'flex-row gap-2 pe-3' : 'flex-col pb-1'}`}>
            <svg width={size} height={size / 1.5} viewBox={`${(x0 + x1) / 2 - side / 2} ${(y0 + y1) / 2 - side / 3} ${side} ${side / 1.5}`} aria-hidden="true">{list.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="0.42" fill={p.hue === 'red' ? '#ff5b49' : '#ffc93c'} />)}</svg>
            <span className={`flex font-black leading-none text-white ${column ? 'min-w-[4.6em] flex-col items-center gap-0.5' : 'items-baseline gap-2'} ${low ? 'text-[11px]' : 'text-xs sm:text-base'}`}><span className="whitespace-nowrap">{name(n)}</span><span className="text-[1.5em] tabular-nums text-[#ffe08a]">{count}</span></span>
          </div>
        )
      })}
    </div>
  )
}
