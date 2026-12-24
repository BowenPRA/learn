// content/y7-science/U06_2/bounce.jsx
// LIKE A BALL. One wall, two lanes. On top a ball rolls to the wall and comes back;
// underneath, the speaker from 6.1 pushes the air once: a band of squashed air goes to
// the wall and comes back. Together they reach the wall at the same moment. Out is
// blue, back is orange, as on every slide of this lesson.
//
// The model: the air at distance d does what the speaker did d / SPEED seconds ago,
// plus the reflection, which has gone to the wall and back: (2L − d) / SPEED seconds
// ago. The moving parts are drawn straight into the SVG, not through React.
import { useEffect, useMemo, useRef, useState } from 'react'
import { Hand, Volume2, RotateCcw } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { speaker } from '../U06_1/art.js'
import { FONT, KEY, INK, ball, brick } from './art.js'
import { t, say, svgText } from './words.js'

const W = 1500
const H = 540
const WALL = 1350
const X0 = 250 // where both start
const L = WALL - X0
const SPEED = 380 // stage units a second
const PUSH_T = 0.62
const PUSH_A = 52
const TRIP = L / SPEED
const R = 40
const BALL_Y = 118
const TOP = 262
const BOTTOM = 500
const BANDS = 60
const OUT = '#1a6fc4'
const BACK = '#ee8a2e'
const n1 = (v) => v.toFixed(1)
const pushAt = (u) => (u < 0 || u > PUSH_T ? 0 : PUSH_A * Math.sin((Math.PI * u) / PUSH_T) ** 2)

function restingAir() {
  const dots = []
  let seed = 23
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
  for (let r = 0; r < 11; r++) for (let x = X0 + 12; x < WALL - 6; x += 21) dots.push({ x: x + (rnd() - 0.5) * 14, y: TOP + ((r + 0.5) * (BOTTOM - TOP)) / 11 + (rnd() - 0.5) * 15 })
  return dots
}

export function LikeABall({ lang = 'en', isDisplayMode: big = false }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const dots = useMemo(() => restingAir(), [])
  const [step, setStep] = useState(0) // 0 start · 1 ball gone · 2 sound gone
  const [back, setBack] = useState(false) // the last thing sent has come back
  const t0 = useRef({ ball: null, air: null })
  const svg = useRef(null)
  const now = () => performance.now() / 1000

  useEffect(() => {
    const e = Object.fromEntries([...svg.current.querySelectorAll('[data-p]')].map((n) => [n.dataset.p, n]))
    let frame = 0
    const draw = () => {
      frame = requestAnimationFrame(draw)
      const s = now()
      // the ball: out, then back
      const b = t0.current.ball
      const u = b == null ? 0 : Math.min(2 * TRIP, Math.max(0, s - b))
      const run = (L - 2 * R - 8) / TRIP
      const bx = X0 + R + (u <= TRIP ? u * run : (2 * TRIP - u) * run)
      e.ball.setAttribute('transform', `translate(${n1(bx)} ${BALL_Y}) rotate(${n1(((bx - X0) / R) * 57.3)})`)
      e.ballOut.setAttribute('x2', n1(b == null ? X0 : Math.min(WALL - 30, X0 + R + Math.min(u, TRIP) * run)))
      e.ballBack.setAttribute('x2', n1(u <= TRIP ? WALL - 24 : bx))
      e.ballOut.setAttribute('opacity', b == null ? 0 : 1)
      e.ballBack.setAttribute('opacity', u > TRIP ? 1 : 0)

      // the air
      const a = t0.current.air
      const out = (x) => (a == null ? 0 : pushAt(s - a - (x - X0) / SPEED))
      const ret = (x) => (a == null ? 0 : -pushAt(s - a - (2 * L - (x - X0)) / SPEED))
      let path = ''
      for (const d of dots) path += `M${n1(d.x + out(d.x) + ret(d.x))} ${n1(d.y)}h0`
      e.dots.setAttribute('d', path)
      for (let k = 0; k < BANDS; k++) {
        const x = X0 + ((k + 0.5) * L) / BANDS
        const so = (out(x - 6) - out(x + 6)) / 12
        const sb = (ret(x - 6) - ret(x + 6)) / 12
        e[`o${k}`].setAttribute('opacity', Math.min(0.75, Math.max(0, so) * 1.25).toFixed(3))
        e[`b${k}`].setAttribute('opacity', Math.min(0.85, Math.max(0, sb) * 1.35).toFixed(3))
      }
      const p = a == null ? 0 : pushAt(s - a) * 0.55
      e.spk.innerHTML = speaker(128, (TOP + BOTTOM) / 2, 0.92, Math.round(p * 2) / 2)
      const go = a != null && s - a < TRIP
      const come = a != null && s - a >= TRIP && s - a < 2 * TRIP + 0.4
      e.goLabel.setAttribute('opacity', go ? 1 : 0)
      e.comeLabel.setAttribute('opacity', come ? 1 : 0)
    }
    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [dots])

  // "It comes back" waits until it has.
  useEffect(() => {
    if (!step || back) return undefined
    const id = setTimeout(() => setBack(true), 2 * TRIP * 1000 + 100)
    return () => clearTimeout(id)
  }, [step, back])

  const send = (what) => {
    const s = now() + 0.1
    if (what !== 'air') t0.current.ball = s
    if (what !== 'ball') t0.current.air = s
    setStep(what === 'ball' ? 1 : 2)
    setBack(false)
  }
  const restart = () => { t0.current = { ball: null, air: null }; setStep(0); setBack(false) }

  const prompt = step === 0
    ? t(lang, 'Roll the ball at the wall. What will it do?', 'Lance la balle vers le mur. Que va-t-elle faire ?', 'מגלגלים את הכדור אל הקיר. מה הוא יעשה?')
    : step === 1
      ? (back ? t(lang, 'It came back. What will a sound do?', 'Elle est revenue. Et un son, que va-t-il faire ?', 'הוא חזר. מה יעשה צליל?') : t(lang, 'Watch the ball…', 'Regarde la balle…', 'הסתכלו על הכדור…'))
      : (back ? t(lang, 'The sound comes back too!', 'Le son revient aussi !', 'גם הצליל חוזר!') : t(lang, 'Watch the squashed air…', 'Regarde l’air comprimé…', 'הסתכלו על האוויר הדחוס…'))

  return (
    <div className="flex h-full w-full select-none flex-col gap-3">
      <div className="relative min-h-0 flex-1">
        <svg ref={svg} viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'A ball and a sound go to the same wall', 'Une balle et un son vont vers le même mur', 'כדור וצליל נעים אל אותו קיר')}>
          {/* the ball's lane */}
          <rect x="16" y="8" width={WALL - 16} height="196" rx="16" fill="#f3efe6" />
          <rect x="16" y={BALL_Y + R} width={WALL - 16} height="46" fill="#dccfb4" />
          <line x1="16" x2={WALL} y1={BALL_Y + R} y2={BALL_Y + R} stroke={INK} strokeWidth="4" />
          <line data-p="ballOut" x1={X0} x2={X0} y1={BALL_Y - 24} y2={BALL_Y - 24} stroke={OUT} strokeWidth="9" strokeLinecap="round" opacity="0" />
          <line data-p="ballBack" x1={WALL - 24} x2={WALL - 24} y1={BALL_Y + 22} y2={BALL_Y + 22} stroke={BACK} strokeWidth="18" strokeLinecap="round" opacity="0" />
          <g data-p="ball" transform={`translate(${X0 + R} ${BALL_Y})`} dangerouslySetInnerHTML={{ __html: ball(0, 0, R) }} />
          <text x="40" y="66" fontFamily={FONT} fontSize="42" fontWeight="bold" fill={KEY} {...svgText(lang)}>{t(lang, 'a ball', 'une balle', 'כדור')}</text>

          {/* the sound's lane */}
          <rect x="16" y={TOP - 34} width={WALL - 16} height={BOTTOM - TOP + 66} rx="16" fill="#eef6fb" />
          {Array.from({ length: BANDS }, (_, k) => (
            <g key={k}>
              <rect data-p={`o${k}`} x={X0 + (k * L) / BANDS} y={TOP - 34} width={L / BANDS + 0.6} height={BOTTOM - TOP + 66} fill={OUT} opacity="0" />
              <rect data-p={`b${k}`} x={X0 + (k * L) / BANDS} y={TOP - 34} width={L / BANDS + 0.6} height={BOTTOM - TOP + 66} fill={BACK} opacity="0" />
            </g>
          ))}
          <path data-p="dots" d="" stroke="#5f7f96" strokeWidth="12" strokeLinecap="round" fill="none" />
          <g data-p="spk" />
          <text x="40" y={TOP + 6} fontFamily={FONT} fontSize="42" fontWeight="bold" fill={KEY} {...svgText(lang)}>{t(lang, 'a sound', 'un son', 'צליל')}</text>
          <g data-p="goLabel" opacity="0">
            <rect x="620" y="196" width="280" height="58" rx="14" fill={OUT} />
            <text x="760" y="238" fontFamily={FONT} fontSize="38" fontWeight="bold" fill="#fff" {...svgText(lang, 'middle')}>{t(lang, 'going out', 'il part', 'יוצא')}</text>
          </g>
          <g data-p="comeLabel" opacity="0">
            <rect x="600" y="196" width="320" height="58" rx="14" fill="#b85f0d" />
            <text x="760" y="238" fontFamily={FONT} fontSize="38" fontWeight="bold" fill="#fff" {...svgText(lang, 'middle')}>{t(lang, 'coming back', 'il revient', 'חוזר')}</text>
          </g>
          <g dangerouslySetInnerHTML={{ __html: brick(WALL, 4, 134, H - 12, 34) }} />
        </svg>
      </div>

      <div className="flex shrink-0 flex-wrap items-center justify-center gap-3">
        <span dir={rtl} className={`rounded-xl px-5 py-2 font-black ${step === 2 && back ? 'bg-[#e9f6df] text-[#386a1a]' : 'bg-[#e3f3f7] text-[#00566b]'} ${big ? 'text-[clamp(1.1rem,2.1vw,2.5rem)]' : 'text-xl'} short:!text-base`}>{prompt}</span>
        {step === 0 && <Btn big={big} tone="green" icon={Hand} onClick={() => send('ball')}>{say(lang, t(lang, 'Roll the ball', 'Lancer la balle', 'מגלגלים את הכדור'))}</Btn>}
        {step === 1 && back && <Btn big={big} tone="orange" icon={Volume2} onClick={() => send('air')}>{say(lang, t(lang, 'Make a sound', 'Faire un son', 'משמיעים צליל'))}</Btn>}
        {step === 2 && back && <Btn big={big} tone="green" icon={Hand} onClick={() => send('both')}>{say(lang, t(lang, 'Both together', 'Les deux ensemble', 'שניהם יחד'))}</Btn>}
        {step > 0 && back && <Btn big={big} tone="slate" icon={RotateCcw} onClick={restart}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מהתחלה'))}</Btn>}
      </div>
    </div>
  )
}
