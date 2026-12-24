// content/y7-science/U06_3/plates.jsx
// DRIFTING PLATES — the book's Activity 6.3.1 (pages 214–215), drawn moving, beside the
// Earth it stands for.
//   0  cold water, two pieces of polystyrene: nothing moves
//   1  the heat is on: hot water rises, spreads out, cools and sinks; the pieces drift apart
//   2  what is the water?    the hot rock of the mantle
//   3  what is the foam?     tectonic plates
//   4  what is the heat?     the Earth's hot core
//
// THE FLOW is two turning loops, ψ = sin(πu) sin(πv): up in the middle, out along the
// top, down at the sides. The foam rides on the top of it. In the real Earth this takes
// millions of years, and geologists think the sinking edges of plates pull them along
// more than the flow pushes (plan.js).
import { useEffect, useRef, useState } from 'react'
import { INK, KEY, FONT, RULE, CRUST, OUTER, INNER, SEA, MUTED, LANDC, GREEN, seeded, foamBlock, flame } from './art.js'
import { t, svgText, fit } from './words.js'
import { Stage, Say, Pic } from './parts.jsx'

const N = 66
const fresh = () => { const r = seeded(17); return { at: Array.from({ length: N }, () => [r() * 1.94 - 0.97, 0.04 + r() * 0.92]), foam: 0.135 } }

/** The flow, moved on a little every frame while `on`. */
function useFlow(on) {
  const state = useRef(fresh())
  const [, show] = useState(0)
  useEffect(() => {
    if (!on) return undefined
    let frame = 0, last = null
    const tick = (ms) => {
      const dt = Math.min(0.05, last == null ? 0 : (ms - last) / 1000)
      last = ms
      const s = state.current
      s.at = s.at.map(([u, v]) => {
        const du = -Math.sin(Math.PI * u) * Math.cos(Math.PI * v), dv = Math.cos(Math.PI * u) * Math.sin(Math.PI * v)
        return [Math.max(-0.985, Math.min(0.985, u + du * dt * 0.3)), Math.max(0.02, Math.min(0.98, v + dv * dt * 0.42))]
      })
      s.foam = Math.min(0.5, s.foam + dt * 0.09 * Math.sin(Math.PI * Math.min(0.86, s.foam)))
      show((n) => n + 1)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [on])
  return [state.current, () => { state.current = fresh(); show((n) => n + 1) }] // eslint-disable-line react-hooks/refs -- the flow is a drawing moved every frame
}
const mix = (a, b, u) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * u)).join(' ')})`
const warm = (u, v) => Math.max(0, Math.min(1, 1.15 - Math.abs(u) * 1.25 - v * 0.15))

/** The moving dots in a box: x from l to r, y from bottom to top. */
const Dots = ({ flow, l, r, top, bottom, cold, hot, on }) => flow.at.map(([u, v], i) => (
  <circle key={i} cx={l + ((u + 1) / 2) * (r - l)} cy={bottom - v * (bottom - top)} r="8" fill={on ? mix(cold, hot, warm(u, v)) : mix(cold, hot, 0)} />
))
const Loop = ({ x, y, w, h, dir }) => <path d={dir > 0 ? `M ${x - w} ${y + h * 0.4} V ${y - h * 0.3} Q ${x - w} ${y - h} ${x} ${y - h} Q ${x + w} ${y - h} ${x + w} ${y - h * 0.2} V ${y + h * 0.3} m -13 -18 l 13 18 l 13 -18` : `M ${x + w} ${y + h * 0.4} V ${y - h * 0.3} Q ${x + w} ${y - h} ${x} ${y - h} Q ${x - w} ${y - h} ${x - w} ${y - h * 0.2} V ${y + h * 0.3} m -13 -18 l 13 18 l 13 -18`} fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" opacity="0.72" />

export function DriftingPlates({ lang = 'en', isDisplayMode: big = false }) {
  const [k, setK] = useState(0)
  const on = k > 0
  const [flow, reset] = useFlow(on)
  const go = (n) => { if (n <= 1) reset(); setK(n) }
  // The dish on the left, the Earth on the right, the same height row by row.
  const L = [70, 610], E = [890, 1430], top = 132, low = 330
  const at = ([a, b], u) => a + ((u + 1) / 2) * (b - a)
  const line = [
    t(lang, 'Two pieces of foam float on cold water. We heat it. What will happen?', 'Deux morceaux de polystyrène flottent sur l’eau froide. On chauffe. Que va-t-il se passer ?', 'שתי חתיכות קלקר צפות על מים קרים. מחממים. מה יקרה?'),
    t(lang, 'The foam drifts apart! In the Earth, what is the water?', 'La mousse s’écarte ! Dans la Terre, qu’est-ce que l’eau ?', 'הקלקר מתרחק! בכדור הארץ, מה הם המים?'),
    t(lang, 'The hot rock of the mantle. And the foam?', 'La roche chaude du manteau. Et la mousse ?', 'הסלע החם של המעטפת. ומה הקלקר?'),
    t(lang, 'Large pieces of the crust, with land on them. And the heat?', 'De grands morceaux de croûte, avec les terres. Et la chaleur ?', 'חתיכות גדולות של הקרום, עם היבשות. ומה החום?'),
    t(lang, 'The hot core. So this is how the land can move!', 'Le noyau chaud. Voilà comment les terres peuvent bouger !', 'הליבה החמה. כך היבשה יכולה לזוז!'),
  ][k]
  const next = [t(lang, 'Heat it', 'Chauffe', 'חממו'), t(lang, 'The water is…', 'L’eau, c’est…', 'המים הם…'), t(lang, 'The foam is…', 'La mousse, c’est…', 'הקלקר הוא…'), t(lang, 'The heat is…', 'La chaleur, c’est…', 'החום הוא…')][Math.min(k, 3)]
  const tag = (y, a, b, shown) => (
    <g>
      <rect x="636" y={y - 30} width="228" height="60" rx="14" fill="#ffffff" stroke={shown ? KEY : RULE} strokeWidth="4" />
      <text x="750" y={y + 11} fontFamily={FONT} fontSize={fit(shown ? b : a, 206, 32)} fontWeight="900" fill={shown ? KEY : INK} {...svgText(lang, 'middle')}>{shown ? b : a}</text>
    </g>
  )
  const plateAt = (u) => { const x = at(E, u); return <g key={u}><path d={`M ${x - 104} ${top - 2} H ${x + 104} L ${x + 98} ${top + 28} H ${x - 98} Z`} fill={CRUST} stroke={INK} strokeWidth="4" strokeLinejoin="round" /><path d={`M ${x - 84} ${top - 3} Q ${x - 62} ${top - 40} ${x - 32} ${top - 24} Q ${x + 6} ${top - 52} ${x + 38} ${top - 26} Q ${x + 66} ${top - 32} ${x + 84} ${top - 3} Z`} fill={LANDC} stroke={INK} strokeWidth="4" strokeLinejoin="round" /></g> }

  return (
    <Stage lang={lang} big={big} k={k} last={4} next={next} go={go}>
      <text x="340" y="48" fontFamily={FONT} fontSize="34" fontWeight="900" fill={MUTED} {...svgText(lang, 'middle')}>{t(lang, 'the model', 'le modèle', 'המודל')}</text>
      <text x="1160" y="48" fontFamily={FONT} fontSize="34" fontWeight="900" fill={MUTED} {...svgText(lang, 'middle')}>{t(lang, 'the Earth', 'la Terre', 'כדור הארץ')}</text>
      {/* the dish */}
      <rect x={L[0]} y={top} width={L[1] - L[0]} height={low - top} fill="#d5ecf7" />
      <Dots flow={flow} l={L[0]} r={L[1]} top={top} bottom={low} cold={[94, 160, 205]} hot={[222, 70, 40]} on={on} />
      {on && [-1, 1].map((d) => <Loop key={d} x={at(L, d * 0.5)} y={238} w={86} h={62} dir={d} />)}
      <path d={`M ${L[0]} ${top - 34} V ${low + 6} H ${L[1]} V ${top - 34}`} fill="none" stroke={INK} strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" />
      {[-1, 1].map((d) => <Pic key={d} svg={foamBlock(at(L, d * flow.foam) + d * 34, top + 22, 118, 46)} />)}
      <rect x="230" y={low + 72} width="220" height="16" rx="5" fill="#59626c" stroke={INK} strokeWidth="3" />
      {on ? [-1, 0, 1].map((d) => <Pic key={d} svg={flame(340 + d * 58, low + 74, 0.95)} />) : <path d={`M 262 ${low + 72} v -16 M 340 ${low + 72} v -16 M 418 ${low + 72} v -16`} stroke={INK} strokeWidth="12" strokeLinecap="round" />}
      {/* the Earth: each part waits for its press */}
      <rect x={E[0]} y={top} width={E[1] - E[0]} height={low - top} fill={k >= 2 ? '#f6c3ae' : '#f1f4f6'} />
      {k >= 2 && <Dots flow={flow} l={E[0]} r={E[1]} top={top + 26} bottom={low} cold={[176, 74, 48]} hot={[255, 176, 46]} on />}
      {k >= 2 && [-1, 1].map((d) => <Loop key={d} x={at(E, d * 0.5)} y={246} w={86} h={58} dir={d} />)}
      {k >= 3 && <rect x={E[0]} y={top - 8} width={E[1] - E[0]} height="12" fill={SEA} />}
      {k >= 3 && [-1, 1].map((d) => plateAt(d * (flow.foam * 0.86 + 0.07)))}
      <path d={`M ${E[0]} ${low} Q 1160 ${low + 34} ${E[1]} ${low} V 420 H ${E[0]} Z`} fill={k >= 4 ? OUTER : '#f1f4f6'} stroke={INK} strokeWidth="4" strokeLinejoin="round" transform={`translate(0 6)`} />
      {k >= 4 && <path d={`M 1010 422 Q 1160 356 1310 422 Z`} fill={INNER} stroke={INK} strokeWidth="3" />}
      <path d={`M ${E[0]} ${top - 34} V 424 M ${E[1]} ${top - 34} V 424`} stroke={RULE} strokeWidth="4" strokeDasharray="8 8" />
      {[[2, 250], [3, 118], [4, 396]].map(([when, y]) => k < when && <text key={when} x="1160" y={y} fontFamily={FONT} fontSize="60" fontWeight="900" fill="#c3cdd6" textAnchor="middle">?</text>)}
      {tag(112, t(lang, 'foam', 'mousse', 'קלקר'), t(lang, 'plates', 'plaques', 'לוחות'), k >= 3)}
      {tag(232, t(lang, 'water', 'eau', 'מים'), t(lang, 'mantle', 'manteau', 'מעטפת'), k >= 2)}
      {tag(384, t(lang, 'heat', 'chaleur', 'חום'), t(lang, 'hot core', 'noyau chaud', 'ליבה חמה'), k >= 4)}
      <Say lang={lang} text={line} color={k === 4 ? '#3d731c' : INK} />
      {k === 4 && <path d="M 1436 470 l 9 9 l 16 -19" fill="none" stroke={GREEN} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />}
    </Stage>
  )
}
