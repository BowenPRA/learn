// content/y7-math/U08_2/line.jsx
// SLIDE THE LINE — a straight line slides across a circle, one stop a press,
// and the class says first how many points it will meet the circle at. The
// stops: it misses (0 points), it touches (1 point: a tangent), it cuts
// (2 points: the piece inside is a chord), through the centre (a diameter,
// the longest chord), then the same on the other side. On the way in the two
// points slide together round the circle and become one: the tangent.
//
// The panel shows nothing while the line moves. At each stop it gives the
// number of points and the name, both worked out from where the line is
// (lineMeetsCircle in geo.js). "Answers found" lights 0, 1 and 2 as the class
// meets them: the starter's answer (never 3). English, French and Hebrew
// (words.js); the stage never mirrors.
import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, MoveRight, RotateCcw } from 'lucide-react'
import { Btn } from '../../y7-science/U03_models/ui.jsx'
import { t, svgText, say } from './words.js'
import { lineMeetsCircle, ease } from './geo.js'

const FONT = "Inter, 'Segoe UI', system-ui, sans-serif"
const INK = '#2b2b2b'
const MUTED = '#5b6770'
const RULE = '#cfd8dc'
const KEY = '#c25e12' // a chord
const PURPLE = '#5c2483' // a tangent
const GREEN = '#2f6b12'
const DISC = '#dff1f6'

const C = [380, 262]
const R = 190
const TILT = 18 // the line leans this far from upright
const DIR = [Math.sin((TILT * Math.PI) / 180), -Math.cos((TILT * Math.PI) / 180)]
const NRM = [Math.cos((TILT * Math.PI) / 180), Math.sin((TILT * Math.PI) / 180)]
const STOPS = [-1.42, -1, -0.62, 0, 0.62, 1, 1.42].map((k) => k * R)
const HALF = 330 // half the drawn line
const MOVE_MS = 750

const at = (d, s) => [C[0] + d * NRM[0] + s * DIR[0], C[1] + d * NRM[1] + s * DIR[1]]
const kindOf = (d) => {
  const n = lineMeetsCircle(C, R, DIR, NRM, d).length
  if (n === 0) return 'miss'
  if (n === 1) return 'tangent'
  return Math.abs(d) < 0.5 ? 'diameter' : 'chord'
}

export function SlideTheLine({ lang = 'en', isDisplayMode = false }) {
  const [stop, setStop] = useState(0)
  const [d, setD] = useState(STOPS[0])
  const [moving, setMoving] = useState(false)
  const [seen, setSeen] = useState({ 0: true })
  const raf = useRef(0)
  const big = isDisplayMode

  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  const goTo = (k) => {
    if (moving || k < 0 || k >= STOPS.length) return
    const from = d
    const to = STOPS[k]
    let t0 = null
    setMoving(true)
    const step = (now) => {
      if (t0 === null) t0 = now
      const q = Math.min(1, (now - t0) / MOVE_MS)
      setD(from + (to - from) * ease(q))
      if (q < 1) raf.current = requestAnimationFrame(step)
      else {
        setD(to)
        setStop(k)
        setMoving(false)
        const n = lineMeetsCircle(C, R, DIR, NRM, to).length
        setSeen((m) => ({ ...m, [n]: true }))
      }
    }
    raf.current = requestAnimationFrame(step)
  }

  const restart = () => {
    cancelAnimationFrame(raf.current)
    setMoving(false)
    setStop(0)
    setD(STOPS[0])
    setSeen({ 0: true })
  }

  const pts = lineMeetsCircle(C, R, DIR, NRM, d)
  const kind = kindOf(d)
  const rest = !moving
  const [a, b] = [at(d, -HALF), at(d, HALF)]

  // colours at rest; while moving the line is plain ink
  const lineColour = !rest ? INK : kind === 'tangent' ? PURPLE : kind === 'miss' ? MUTED : RULE
  const dotColour = !rest ? MUTED : kind === 'tangent' ? PURPLE : KEY
  const chordShown = rest && (kind === 'chord' || kind === 'diameter')

  const NAME = {
    miss: ['It misses the circle.', 'Elle ne touche pas le cercle.', 'הקו לא נוגע במעגל.'],
    tangent: ['Tangent', 'Tangente', 'משיק'],
    chord: ['Chord', 'Corde', 'מיתר'],
    diameter: ['Diameter', 'Diamètre', 'קוטר'],
  }
  const SUB = {
    tangent: ['It touches the circle at one point.', 'Elle touche le cercle en un seul point.', 'הוא נוגע במעגל בנקודה אחת בלבד.'],
    chord: ['It starts and ends on the circle.', 'Elle commence et finit sur le cercle.', 'הוא מתחיל ונגמר על המעגל.'],
    diameter: ['The longest chord: through the centre.', 'La plus longue corde\u00a0: par le centre.', 'המיתר הארוך ביותר: דרך המרכז.'],
  }
  const nameColour = { miss: MUTED, tangent: PURPLE, chord: KEY, diameter: KEY }[kind]

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <defs>
            <clipPath id="u082-line-area">
              <rect x="8" y="8" width="800" height="504" rx="12" />
            </clipPath>
          </defs>
          <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />

          {/* the circle and its centre */}
          <circle cx={C[0]} cy={C[1]} r={R} fill={DISC} stroke={INK} strokeWidth="5" />
          {rest && kind === 'diameter' && <circle cx={C[0]} cy={C[1]} r="22" fill={KEY} fillOpacity="0.22" />}
          <circle cx={C[0]} cy={C[1]} r="8" fill={rest && kind === 'diameter' ? KEY : INK} />

          {/* the line, and the chord inside the circle */}
          <g clipPath="url(#u082-line-area)">
            <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={lineColour} strokeWidth={rest && kind === 'tangent' ? 8 : 6} strokeLinecap="round" />
          </g>
          {chordShown && (
            <line x1={pts[0][0]} y1={pts[0][1]} x2={pts[1][0]} y2={pts[1][1]} stroke={KEY} strokeWidth="12" strokeLinecap="round" />
          )}

          {/* where it meets the circle */}
          {rest && kind === 'tangent' && <circle cx={pts[0][0]} cy={pts[0][1]} r="30" fill={PURPLE} fillOpacity="0.18" />}
          {pts.map((p, i) => (
            <circle key={i} cx={p[0]} cy={p[1]} r={rest ? 14 : 11} fill={dotColour} stroke="#ffffff" strokeWidth="4" />
          ))}

          {/* the panel: hidden while the line moves */}
          <text x="850" y="70" fontFamily={FONT} fontSize="34" fontWeight="800" fill={MUTED} {...svgText(lang, 'start')}>{t(lang, 'Points on the circle:', 'Points sur le cercle\u00a0:', 'נקודות על המעגל:')}</text>
          {rest && (
            <g>
              <text x="850" y="200" fontFamily={FONT} fontSize="112" fontWeight="900" fill={pts.length ? nameColour : MUTED} textAnchor="start">{pts.length}</text>
              <text x="850" y="298" fontFamily={FONT} fontSize={kind === 'miss' ? 44 : 62} fontWeight="900" fill={nameColour} {...svgText(lang, 'start')}>{t(lang, ...NAME[kind])}</text>
              {SUB[kind] && (
                <text x="850" y="350" fontFamily={FONT} fontSize="30" fontWeight="800" fill={INK} {...svgText(lang, 'start')}>{t(lang, ...SUB[kind])}</text>
              )}
            </g>
          )}

          {/* the starter's answer, collected */}
          <line x1="850" y1="404" x2="1476" y2="404" stroke={RULE} strokeWidth="3" />
          <text x="850" y="472" fontFamily={FONT} fontSize="30" fontWeight="800" fill={MUTED} {...svgText(lang, 'start')}>{t(lang, 'Answers found:', 'Réponses trouvées\u00a0:', 'תשובות שמצאנו:')}</text>
          {[0, 1, 2].map((n, i) => {
            const cx = 1262 + i * 82
            const on = seen[n]
            return (
              <g key={n}>
                <circle cx={cx} cy="462" r="32" fill={on ? GREEN : '#ffffff'} stroke={on ? GREEN : RULE} strokeWidth="4" />
                <text x={cx} y="476" fontFamily={FONT} fontSize="38" fontWeight="900" fill={on ? '#ffffff' : RULE} textAnchor="middle">{n}</text>
              </g>
            )
          })}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="orange" icon={MoveRight} disabled={moving || stop === STOPS.length - 1} onClick={() => goTo(stop + 1)}>{say(lang, t(lang, 'Move the line', 'Déplace la droite', 'הזיזו את הקו'))}</Btn>
        <Btn big={big} tone="slate" icon={ChevronLeft} disabled={moving || stop === 0} onClick={() => goTo(stop - 1)}>{say(lang, t(lang, 'Back', 'Retour', 'אחורה'))}</Btn>
        <Btn big={big} tone="teal" icon={RotateCcw} disabled={moving || (stop === 0 && d === STOPS[0])} onClick={restart}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>
      </div>
    </div>
  )
}
