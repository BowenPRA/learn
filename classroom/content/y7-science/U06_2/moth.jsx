// content/y7-science/U06_2/moth.jsx
// FIND THE MOTH. A full page of night: a real bat, and a moth nobody can see. The bat
// makes a sound (blue, thin). If it hits a moth, an echo comes back (orange, wide).
// The class sees only what the bat gets: the DIRECTION the echo comes from, and the
// TIME it took, on the bar. They point at the place; then the light goes on.
//
// To scale, and 100 times slower than real: 343 metres a second, 209 stage units a
// metre. The fourth round has no moth and no echo.
import { useEffect, useRef, useState } from 'react'
import { Radio, Lightbulb, ChevronRight, RotateCcw } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { FONT } from './art.js'
import { t, say } from './words.js'
import { Page, Heading, Card, Foot } from './page.jsx'
import { OUT, BACK } from './look.js'
import batPic from './images/bat.jpg'
import mothPic from './images/moth.webp'

const W = 1600
const H = 900
const MX = 338 // the bat's mouth
const MY = 452
const SPEED = 717 // stage units a screen second: 343 m/s, 209 units a metre, 100 times slower
const ROUNDS = [
  { a: 8, time: 0.01, say: ['near, and a little down', 'proche, un peu en bas', 'קרוב, קצת למטה'] },
  { a: -13, time: 0.03, say: ['far, and up', 'loin, en haut', 'רחוק, למעלה'] },
  { a: -5, time: 0.02, say: ['in the middle, and a little up', 'au milieu, un peu en haut', 'באמצע, קצת למעלה'] },
  { a: 0, time: null, say: ['no echo: no moth!', 'pas d’écho : pas de papillon !', 'אין הד: אין עש!'] },
]
const rad = (d) => (d * Math.PI) / 180
const n1 = (v) => v.toFixed(1)
const arc = (cx, cy, r, a0, a1) => `M${n1(cx + r * Math.cos(rad(a0)))} ${n1(cy + r * Math.sin(rad(a0)))}A${n1(r)} ${n1(r)} 0 0 1 ${n1(cx + r * Math.cos(rad(a1)))} ${n1(cy + r * Math.sin(rad(a1)))}`
const BAR_X = 560
const BAR_W = 900 // 0.04 seconds
const BAR_Y = 668

export function FindTheMoth({ lang = 'en' }) {
  const [round, setRound] = useState(0)
  const [phase, setPhase] = useState('ready') // ready → call → heard → light
  const svg = useRef(null)
  const t0 = useRef(null)
  const r = ROUNDS[round]
  const d = r.time ? (r.time * 100 * SPEED) / 2 : 0
  const mx = MX + d * Math.cos(rad(r.a))
  const my = MY + d * Math.sin(rad(r.a))
  const wait = r.time ? r.time * 100 : 4

  useEffect(() => {
    const e = Object.fromEntries([...svg.current.querySelectorAll('[data-p]')].map((n) => [n.dataset.p, n]))
    let frame = 0
    const draw = () => {
      frame = requestAnimationFrame(draw)
      const s = t0.current == null ? null : (performance.now() - t0.current) / 1000
      let out = ''
      let back = ''
      if (s != null && s < 4) {
        for (const k of [0, 34, 68]) {
          const q = s * SPEED - k
          if (q > 30 && q < 1500) out += arc(MX, MY, q, -34, 34)
          const b = (s * 100 - r.time * 5000) * SPEED / 100 - k // how far the echo has come back
          const left = d - b // from the bat
          if (r.time && b > 0 && left > 12 && left < 215) {
            const open = Math.min(38, (95 / b) * 57.3) // about 190 units tall, however far it has come
            back += arc(mx, my, b, 180 + r.a - open, 180 + r.a + open)
          }
        }
      }
      e.out.setAttribute('d', out)
      e.back.setAttribute('d', back)
      const u = s == null ? 0 : Math.min(wait, s) / 4
      e.bar.setAttribute('width', n1(Math.max(0, u) * BAR_W))
    }
    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [round, d, mx, my, r, wait])

  useEffect(() => {
    if (phase !== 'call') return undefined
    const id = setTimeout(() => setPhase('heard'), wait * 1000 + 300)
    return () => clearTimeout(id)
  }, [phase, wait])

  const call = () => { t0.current = performance.now(); setPhase('call') }
  const next = () => { t0.current = null; setRound((n) => (n + 1) % ROUNDS.length); setPhase('ready') }
  const last = round === ROUNDS.length - 1
  const heard = phase === 'heard' || phase === 'light'

  return (
    <Page className="bg-black">
      <svg ref={svg} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'A bat in the dark', 'Une chauve-souris dans le noir', 'עטלף בחושך')}>
        <image href={batPic} x="-110" y="128" width="820" height="783" style={{ mixBlendMode: 'screen' }} opacity="0.95" />
        <path data-p="out" d="" fill="none" stroke={OUT} strokeWidth="6" strokeLinecap="round" />
        <path data-p="back" d="" fill="none" stroke={BACK} strokeWidth="17" strokeLinecap="round" />
        {heard && r.time && (
          <g transform={`rotate(${r.a} ${MX} ${MY})`}>
            <path d={`M ${MX + 232} ${MY} H ${MX + 70}`} stroke={BACK} strokeWidth="18" strokeLinecap="round" />
            <path d={`M ${MX + 96} ${MY - 40} L ${MX + 40} ${MY} L ${MX + 96} ${MY + 40} Z`} fill={BACK} />
          </g>
        )}
        {phase === 'light' && r.time && (
          <g>
            <circle cx={mx} cy={my} r="128" fill="#ffe9a8" opacity="0.2" />
            <circle cx={mx} cy={my} r="92" fill="#ffe9a8" opacity="0.28" />
            <image href={mothPic} x={mx - 105} y={my - 84} width="210" height="168" transform={`rotate(-70 ${mx} ${my})`} />
          </g>
        )}
        {/* how long the echo took */}
        <text x={BAR_X} y={BAR_Y - 20} fontFamily={FONT} fontSize="34" fontWeight="bold" fill="#fff" {...(lang === 'he' ? { textAnchor: 'end', direction: 'rtl' } : {})}>
          {t(lang, 'time for the echo', 'temps de l’écho', 'הזמן של ההד')}
        </text>
        <rect x={BAR_X} y={BAR_Y} width={BAR_W} height="34" rx="8" fill="#ffffff" opacity="0.16" />
        <rect data-p="bar" x={BAR_X} y={BAR_Y} width="0" height="34" rx="8" fill={heard && r.time ? BACK : OUT} />
        <text x={BAR_X + BAR_W / 4} y={BAR_Y + 78} fontFamily={FONT} fontSize="32" fontWeight="bold" fill="#fff" textAnchor="middle">0.01 s</text>
        <text x={BAR_X + BAR_W / 2} y={BAR_Y + 78} fontFamily={FONT} fontSize="32" fontWeight="bold" fill="#fff" textAnchor="middle">0.02 s</text>
        <text x={BAR_X + (BAR_W * 3) / 4} y={BAR_Y + 78} fontFamily={FONT} fontSize="32" fontWeight="bold" fill="#fff" textAnchor="middle">0.03 s</text>
        <path d={`M ${BAR_X + BAR_W / 4} ${BAR_Y} v 44 M ${BAR_X + BAR_W / 2} ${BAR_Y} v 44 M ${BAR_X + (BAR_W * 3) / 4} ${BAR_Y} v 44`} stroke="#fff" strokeWidth="4" />
      </svg>

      <Heading lang={lang} eyebrow={t(lang, `Useful echoes · page 204 · round ${round + 1} of 4`, `Des échos utiles · page 204 · manche ${round + 1} sur 4`, `הדים שימושיים · עמוד 204 · סיבוב ${round + 1} מתוך 4`)} title={t(lang, 'Find the Moth', 'Trouve le papillon', 'מצאו את העש')} />

      <Foot
        buttons={(
          <>
            {phase === 'ready' && <Btn big tone="blue" icon={Radio} onClick={call}>{say(lang, t(lang, 'Make a sound', 'Faire un son', 'משמיעים קול'))}</Btn>}
            {phase === 'heard' && <Btn big tone="slate" icon={RotateCcw} onClick={call}>{say(lang, t(lang, 'Again', 'Encore', 'שוב'))}</Btn>}
            {phase === 'heard' && <Btn big tone="orange" icon={Lightbulb} onClick={() => setPhase('light')}>{say(lang, t(lang, 'Light on', 'Allumer', 'מדליקים אור'))}</Btn>}
            {phase === 'light' && <Btn big tone="green" icon={last ? RotateCcw : ChevronRight} onClick={next}>{say(lang, last ? t(lang, 'Start again', 'Recommencer', 'מהתחלה') : t(lang, 'Next round', 'Manche suivante', 'הסיבוב הבא'))}</Btn>}
          </>
        )}
      >
        <Card lang={lang}>
          {phase === 'ready' && t(lang, 'You are the bat. Make a sound!', 'Tu es la chauve-souris. Fais un son !', 'אתם העטלף. השמיעו קול!')}
          {phase === 'call' && t(lang, 'Wait for the echo…', 'Attends l’écho…', 'חכו להד…')}
          {phase === 'heard' && t(lang, 'Point to the moth! Is it near or far?', 'Montre-le ! Proche ou loin ?', 'הצביעו על העש! הוא קרוב או רחוק?')}
          {phase === 'light' && <span className="text-[#386a1a]">{t(lang, ...r.say)}</span>}
        </Card>
      </Foot>
    </Page>
  )
}
