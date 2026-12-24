// content/y7-science/U06_1/stage.jsx
// THE SOUND STAGE: one picture, three things that always move together.
//
//   the speaker   its face goes out and in; the arrow under it is how far
//   the air       particles, squashed and spread out, on their way to the ear;
//                 one red particle, so the class can see that it stays near home
//   the graph     straight under the air, so a top of the wave sits under the
//                 squashed air (the thin dotted lines join them)
//
// After a change the wave from before stays as a grey dashed line, and an orange
// arrow measures the amplitude, from the middle line to the top.
//
// The numbers come from airwave.js. The moving parts are redrawn straight into
// the SVG, not through React, so it runs smoothly on the classroom laptop.
import { useEffect, useMemo, useRef } from 'react'
import { FONT, INK, KEY, MUTED, ear } from './art.js'
import { svgText, fit } from './words.js'
import { X0, X1, LONG, SWING, newAir, tick, look, pressure, movement, restingAir } from './airwave.js'

const HIGH = 578
const AIR_TOP = 8
const AIR_H = 222
const C = AIR_TOP + AIR_H / 2 // the middle of the speaker, the air and the ear
const G_TOP = 246
const G_H = 326
const MID = G_TOP + G_H / 2
export const TALLEST = 138 // the graph's height when amp = 1
const BANDS = 104
const RED = '#d83a2e'
const n1 = (v) => v.toFixed(1)

const GRAPH_X = Array.from({ length: 174 }, (_, i) => Math.min(LONG, i * 6))
const BAND_X = Array.from({ length: BANDS }, (_, i) => ((i + 0.5) * LONG) / BANDS)

/**
 * amp 0..1 and pitch (1 = four waves) are what the speaker does now.
 * before = { amp, pitch } draws the wave from before; `showAmp` draws the arrow.
 * children go in the left corner under the speaker (the read-out).
 */
export function SoundStage({ lang, amp, pitch = 1, before = null, showAmp = false, color = '#1a5fa8', words, children }) {
  const dots = useMemo(() => restingAir(12, 17, AIR_H - 14), [])
  const redAt = useMemo(() => {
    let best = 0
    dots.forEach((d, i) => { if (Math.abs(d.x - 560) + Math.abs(d.y - AIR_H / 2) < Math.abs(dots[best].x - 560) + Math.abs(dots[best].y - AIR_H / 2)) best = i })
    return best
  }, [dots])
  const svg = useRef(null)
  const now = useRef({ amp, pitch, before })
  useEffect(() => { now.current = { amp, pitch, before } })

  useEffect(() => {
    const e = Object.fromEntries([...svg.current.querySelectorAll('[data-p]')].map((n) => [n.dataset.p, n]))
    const air = newAir()
    const places = dots.map((d) => d.x)
    let frame = 0
    let last = null
    const draw = (time) => {
      frame = requestAnimationFrame(draw)
      const dt = last == null ? 0 : Math.min(0.05, (time - last) / 1000)
      last = time
      const want = now.current
      tick(air, dt, want.amp, want.pitch)

      // the air
      const waves = look(air, places)
      let path = ''
      for (let i = 0; i < dots.length; i++) {
        const x = X0 + dots[i].x + movement(waves[i])
        if (i === redAt) { e.red.setAttribute('cx', n1(x)); continue }
        path += `M${n1(x)} ${n1(AIR_TOP + 7 + dots[i].y)}h0`
      }
      e.dots.setAttribute('d', path)
      look(air, BAND_X).forEach((w, i) => e[`band${i}`].setAttribute('opacity', (Math.max(0, pressure(w)) * 0.5).toFixed(3)))

      // the graph, its top points, and the wave from before
      const g = look(air, GRAPH_X)
      let line = ''
      let old = ''
      let joins = ''
      for (let i = 0; i < g.length; i++) {
        const y = pressure(g[i])
        line += `${i ? 'L' : 'M'}${X0 + GRAPH_X[i]} ${n1(MID - TALLEST * y)}`
        if (want.before) {
          // Same pitch: the old wave keeps step with the new one, so only the height differs.
          const ph = want.before.pitch === want.pitch ? g[i].phase : (GRAPH_X[i] / LONG) * 8 * Math.PI * want.before.pitch
          old += `${i ? 'L' : 'M'}${X0 + GRAPH_X[i]} ${n1(MID - TALLEST * want.before.amp * Math.cos(ph))}`
        }
        if (i > 0 && i < g.length - 1 && y > 0.12 && y > pressure(g[i - 1]) && y >= pressure(g[i + 1])) {
          joins += `M${X0 + GRAPH_X[i]} ${AIR_TOP + AIR_H}V${n1(MID - TALLEST * y - 8)}`
        }
      }
      e.line.setAttribute('d', line)
      e.old.setAttribute('d', old || 'M0 0')
      e.joins.setAttribute('d', joins || 'M0 0')

      // the speaker's face
      const push = movement({ amp: air.amp, phase: air.phase, pitch: air.pitch })
      const f = X0 - 12 + push
      e.bellows.setAttribute('d', `M206 ${C - 98}Q${n1(206 + (f - 206) * 0.45)} ${C - 116} ${n1(f)} ${C - 90}V${C + 90}Q${n1(206 + (f - 206) * 0.45)} ${C + 116} 206 ${C + 98}Z`)
      e.face.setAttribute('transform', `translate(${n1(f)} 0)`)
    }
    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [dots, redAt])

  const swing = Math.max(0, (amp * SWING) / pitch)
  const top = MID - TALLEST * amp
  const redX = X0 + dots[redAt].x
  const ampSize = fit(words.amplitude, 162, 32)

  return (
    <svg ref={svg} viewBox={`0 0 1500 ${HIGH}`} className="h-full w-full" preserveAspectRatio="xMidYMid meet">
      <rect x="0" y="0" width="1500" height={HIGH} rx="16" fill="#ffffff" />

      {/* the air, from the speaker to the ear */}
      <rect x={X0} y={AIR_TOP} width={LONG} height={AIR_H} rx="10" fill="#eff7fc" />
      <clipPath id="u061-air"><rect x={X0 - 60} y={AIR_TOP} width={LONG + 62} height={AIR_H} rx="10" /></clipPath>
      <g clipPath="url(#u061-air)">
        {BAND_X.map((x, i) => <rect key={x} data-p={`band${i}`} x={X0 + (i * LONG) / BANDS} y={AIR_TOP} width={LONG / BANDS} height={AIR_H} shapeRendering="crispEdges" fill={color} opacity="0" />)}
        <path data-p="dots" d="M0 0" fill="none" stroke="#2f5d80" strokeWidth="7.4" strokeLinecap="round" />
        {swing > 1 && (
          <path d={`M${n1(redX - swing)} ${AIR_TOP + 7 + dots[redAt].y}H${n1(redX + swing)}`} stroke={RED} strokeWidth="6" strokeLinecap="round" opacity="0.35" />
        )}
        <circle data-p="red" cx={redX} cy={AIR_TOP + 7 + dots[redAt].y} r="11" fill={RED} stroke="#ffffff" strokeWidth="3" />
      </g>

      {/* the speaker */}
      <g transform={`translate(0 ${C})`}>
        <path d="M42 16q-24 6-30 26M42 30q-18 8-22 26" fill="none" stroke={RED} strokeWidth="5" strokeLinecap="round" />
        <rect x="38" y="-44" width="58" height="88" rx="6" fill="#e0a526" stroke={INK} strokeWidth="4" />
        <path d="M96 -36L200 -108V108L96 36Z" fill="#8d98a3" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <path d="M116 -32L186 -78M116 32L186 78" stroke="#6b7680" strokeWidth="6" strokeLinecap="round" />
      </g>
      <path data-p="bellows" d={`M206 ${C - 98}V${C + 98}Z`} fill="#59626c" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <rect x="194" y={C - 112} width="16" height="224" rx="5" fill="#39424f" stroke={INK} strokeWidth="3.5" />
      <g data-p="face" transform={`translate(${X0 - 12} 0)`}>
        <rect x="-6" y={C - 94} width="13" height="188" rx="6" fill="#dbe2e8" stroke={INK} strokeWidth="3.5" />
        <path d={`M7 ${C - 36}Q26 ${C} 7 ${C + 36}Z`} fill="#59626c" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      </g>

      <g dangerouslySetInnerHTML={{ __html: ear(1402, C, 0.98) }} />

      {/* the graph */}
      <rect x={X0} y={G_TOP} width={LONG} height={G_H} rx="10" fill="#fbfdfe" stroke="#d5dbe1" strokeWidth="2.5" />
      <line x1={X0} x2={X1} y1={MID} y2={MID} stroke="#7d8b98" strokeWidth="3" />
      <path data-p="joins" d="M0 0" fill="none" stroke={color} strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" opacity="0.75" />
      <path data-p="old" d="M0 0" fill="none" stroke="#98a4b0" strokeWidth="6" strokeDasharray="5 12" strokeLinecap="round" />
      <path data-p="line" d="M0 0" fill="none" stroke={color} strokeWidth="10" strokeLinejoin="round" strokeLinecap="round" />
      {before && (
        <g>
          <line x1={X1 + 42} x2={X1 + 96} y1={G_TOP + G_H - 22} y2={G_TOP + G_H - 22} stroke="#98a4b0" strokeWidth="7" strokeDasharray="5 12" strokeLinecap="round" />
          <text x={X1 + 108} y={G_TOP + G_H - 13} fontFamily={FONT} fontSize="27" fontWeight="800" fill={MUTED} {...svgText(lang)}>{words.before}</text>
        </g>
      )}

      {/* amplitude: from the middle line to the top */}
      {showAmp && amp > 0 && (
        <g>
          <line x1={X0} x2={X1 + 24} y1={top} y2={top} stroke={KEY} strokeWidth="3" strokeDasharray="12 9" />
          <line x1={X1} x2={X1 + 24} y1={MID} y2={MID} stroke="#7d8b98" strokeWidth="3" />
          <path d={`M${X1 + 18} ${MID - 4}V${n1(top + 8)}`} stroke={KEY} strokeWidth="8" />
          <path d={`M${X1 + 5} ${n1(top + 20)}L${X1 + 18} ${n1(top)}L${X1 + 31} ${n1(top + 20)}Z`} fill={KEY} />
          <text x={X1 + 40} y={n1(Math.min(MID - 14, (MID + top) / 2 + ampSize * 0.36))} fontFamily={FONT} fontSize={ampSize} fontWeight="900" fill={KEY} {...svgText(lang)}>{words.amplitude}</text>
          <text x={X1 + 40} y={MID + 36} fontFamily={FONT} fontSize="27" fontWeight="700" fill={MUTED} {...svgText(lang)}>{words.middle}</text>
        </g>
      )}

      {children}
    </svg>
  )
}
