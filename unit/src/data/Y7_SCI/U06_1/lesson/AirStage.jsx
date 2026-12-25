// The air between a speaker and an ear, for screens 4 and 5 (the classroom deck's model,
// travel.jsx): every particle does what the speaker did a moment ago, so squashed air travels
// and each particle comes back to its place. In slow motion. The moving parts are written
// straight into the SVG on every frame, not through React.
//
//   events   a ref: [{ kind: 'push' | 'vib', t0, t1 }] in seconds (clock())
//   free     a ref { x, y }: a finger holding the special particle, or null; its neighbours are
//            pushed out of its way
//   over(g)  what a screen draws on top, with the places in `g`
import { useLayoutEffect, useMemo, useRef } from 'react'
import { AIR, FONT, svgText, t, unitsFor, useFrames } from '../../../../components/scenes/kit.js'
import { clock } from './clock.js'
import { face, restingAir } from '../../../../utils/soundMarks.js'
import { ear, speaker } from '../art.js'

const BANDS = 48
const n1 = (v) => v.toFixed(1)

function places(box) {
  const { W, H, upright } = unitsFor(box, { tall: 520, wide: 720 })
  const s = upright ? 0.82 : 1.05
  const spk = upright ? 100 : 170
  const x0 = upright ? 172 : 300
  const earX = W - (upright ? 52 : 82)
  const x1 = earX - (upright ? 58 : 102)
  const top = upright ? H * 0.13 : 74
  const bottom = upright ? H * 0.82 : H - 92
  return { W, H, upright, s, spk, x0, x1, earX, top, bottom, mid: (top + bottom) / 2, speed: (x1 - x0) / (upright ? 3 : 3.8) }
}

export default function AirStage({ box, lang, events, free, dot, onAir, over, label }) {
  const g = useMemo(() => places(box), [box])
  const dots = useMemo(() => restingAir({ x0: g.x0, x1: g.x1, y0: g.top, y1: g.bottom, gap: g.upright ? 24 : 23 }), [g])
  const special = useMemo(() => {
    const far = (d) => Math.abs(d.x - (g.x0 + (g.x1 - g.x0) * 0.42)) + Math.abs(d.y - g.mid) * 2
    return dots.reduce((best, d, i) => (far(d) < far(dots[best]) ? i : best), 0)
  }, [dots, g])
  const home = dots[special]
  const svg = useRef(null)
  const parts = useRef({})
  // the moving parts, found by name once they are on the page
  useLayoutEffect(() => { parts.current = Object.fromEntries([...svg.current.querySelectorAll('[data-p]')].map((n) => [n.dataset.p, n])) })
  const last = useRef(null)

  useFrames(() => {
    const p = parts.current
    if (!p.dots || !p.dot) return
    const now = clock()
    const ev = events.current
    const move = (x) => face(ev, now - (x - g.x0) / g.speed)
    const held = free?.current
    let d = ''
    for (let i = 0; i < dots.length; i++) {
      if (i === special) continue
      let { x, y } = dots[i]
      x += move(dots[i].x)
      if (held) {
        // make room for the held particle
        const dx = x - (home.x + held.x)
        const dy = y - (home.y + held.y)
        const near = Math.hypot(dx, dy) || 1
        if (near < 62) { const k = ((62 - near) / near) * 0.75; x += dx * k; y += dy * k }
      }
      d += `M${n1(Math.min(g.x1, Math.max(g.x0, x)))} ${n1(y)}h0`
    }
    p.dots.setAttribute('d', d)
    const sx = home.x + (held ? held.x : move(home.x))
    const sy = home.y + (held ? held.y : 0)
    p.dot.setAttribute('transform', `translate(${n1(sx)} ${n1(sy)})`)
    for (let b = 0; b < BANDS; b++) {
      const x = g.x0 + ((b + 0.5) * (g.x1 - g.x0)) / BANDS
      p[`b${b}`]?.setAttribute('opacity', Math.min(0.8, Math.max(0, (move(x - 6) - move(x + 6)) / 12) * 0.9).toFixed(3))
    }
    p.glow?.setAttribute('opacity', Math.min(1, Math.max(0, (move(g.x1 - 30) - move(g.x1 - 18)) / 12) * 1.6).toFixed(2))
    const cone = Math.round(face(ev, now) * 0.9 * 2) / 2
    if (cone !== last.current && p.spk) { p.spk.innerHTML = speaker(g.spk, g.mid, g.s, cone * (g.upright ? 0.7 : 1)); last.current = cone }
  })

  const f = g.upright ? 27 : 30
  return (
    <svg ref={svg} viewBox={`0 0 ${g.W} ${g.H}`} className="absolute inset-0 h-full w-full touch-none select-none" role="img" aria-label={label}
      onPointerDown={onAir ? (e) => {
        const m = e.currentTarget.getScreenCTM().inverse()
        const x = m.a * e.clientX + m.e
        const y = m.d * e.clientY + m.f
        if (x > g.x0 - 20 && x < g.x1 + 40 && y > g.top - 40 && y < g.bottom + 40) onAir(Math.min(g.x1, Math.max(g.x0, x)), g, home)
      } : undefined}>
      <rect x={g.x0 - 12} y={g.top - 18} width={g.x1 - g.x0 + 24} height={g.bottom - g.top + 36} rx="20" fill="#e6f2fa" stroke="#c4dcea" strokeWidth="3" className="dark:opacity-95" />
      {Array.from({ length: BANDS }, (_, b) => <rect key={b} data-p={`b${b}`} x={g.x0 + (b * (g.x1 - g.x0)) / BANDS} y={g.top - 16} width={(g.x1 - g.x0) / BANDS + 0.6} height={g.bottom - g.top + 32} fill="#f2a33a" opacity="0" />)}
      <path data-p="dots" d="" stroke={AIR} strokeWidth="14" strokeLinecap="round" fill="none" />
      <circle data-p="glow" cx={g.earX - 6} cy={g.mid} r={112 * g.s} fill="none" stroke="#ffc800" strokeWidth="15" opacity="0" />
      <g data-p="spk" />
      <g dangerouslySetInnerHTML={{ __html: ear(g.earX, g.mid, g.s) }} />
      <g fontFamily={FONT} fontSize={f} fontWeight="800" className="fill-slate-700 dark:fill-slate-200">
        <text x={g.spk - (g.upright ? 10 : 30)} y={g.mid + 108 * g.s + 46} {...svgText(lang, 'middle')}>{t(lang, 'speaker', 'haut-parleur', 'רמקול')}</text>
        <text x={g.earX - 6} y={g.mid + 108 * g.s + 46} {...svgText(lang, 'middle')}>{t(lang, 'ear', 'oreille', 'אוזן')}</text>
        <text x={(g.x0 + g.x1) / 2} y={g.bottom + 58} className="fill-[#4d6c82] dark:fill-[#a9c3d6]" {...svgText(lang, 'middle')}>{t(lang, 'air particles', 'particules d’air', 'חלקיקי אוויר')}</text>
      </g>
      {over?.under?.(g, home)}
      <g data-p="dot" transform={`translate(${home.x} ${home.y})`}>{dot ? dot(g) : <circle r="7" fill={AIR} />}</g>
      {over?.top?.(g, home)}
    </svg>
  )
}
