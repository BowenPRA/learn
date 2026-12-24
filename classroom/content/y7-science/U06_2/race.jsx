// content/y7-science/U06_2/race.jsx
// NEAR CLIFF, FAR CLIFF. The same shout at the same moment, at a cliff about 170 m
// away and at one about 340 m away, one above the other on one scale, in REAL TIME:
// the echoes come back after 1 second and after 2. Out is blue and thin, back is
// orange and wide. No sound plays: the class is watching two clocks.
//
// Then the trap: sound goes 343 metres in a second, so how far away is the near
// cliff? Not 343: the sound went there and back.
import { useEffect, useRef, useState } from 'react'
import { Megaphone, Ruler, RotateCcw } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { FONT, INK, arrow } from './art.js'
import { t, say, svgText } from './words.js'
import cliffPic from './images/cliff.jpg'

const W = 1500
const H = 560
const OUT = '#1a6fc4'
const BACK = '#ee8a2e'
const X0 = 210 // the mouth of the megaphone
const PX = 860 / 343 // stage units a metre
const SPEED = 343
const LANES = [{ m: 171.5, y: 8 }, { m: 343, y: 288 }]
const LH = 264
const CLOCK = 1335
const n1 = (v) => v.toFixed(1)

/** Three arcs of a wave about (cx, cy), opening right (1) or left (-1). */
function arcs(cx, cy, r, dir) {
  let d = ''
  for (const k of [0, 26, 52]) {
    const q = r - k
    if (q < 14) continue
    const a = Math.min(0.62, 92 / q)
    d += `M${n1(cx + dir * q * Math.cos(a))} ${n1(cy - q * Math.sin(a))}A${n1(q)} ${n1(q)} 0 0 ${dir > 0 ? 1 : 0} ${n1(cx + dir * q * Math.cos(a))} ${n1(cy + q * Math.sin(a))}`
  }
  return d
}

const megaphone = (y) => `<g transform="translate(120 ${y})"><path d="M -58 -20 L 20 -20 L 78 -62 V 62 L 20 20 L -58 20 Z" fill="#d83a2e" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M 20 -20 V 20" stroke="${INK}" stroke-width="5"/><ellipse cx="78" cy="0" rx="14" ry="62" fill="#f7d9d5" stroke="${INK}" stroke-width="5"/><path d="M -36 20 L -26 62 H 0 L -6 20 Z" fill="#59626c" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/></g>`

export function NearFar({ lang = 'en', isDisplayMode: big = false }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const [step, setStep] = useState(0) // 0 ask · 1 running · 2 both back · 3 the answer
  const t0 = useRef(null)
  const svg = useRef(null)

  useEffect(() => {
    const e = Object.fromEntries([...svg.current.querySelectorAll('[data-p]')].map((n) => [n.dataset.p, n]))
    let frame = 0
    const draw = () => {
      frame = requestAnimationFrame(draw)
      const s = t0.current == null ? null : (performance.now() - t0.current) / 1000
      LANES.forEach((l, i) => {
        const trip = l.m / SPEED
        const y = l.y + LH / 2
        const cliff = X0 + l.m * PX
        const run = s == null ? 0 : Math.min(s, 2 * trip)
        const gone = s != null && s >= 0
        const out = gone && run < trip
        const back = gone && run >= trip && s < 2 * trip
        e[`out${i}`].setAttribute('d', out ? arcs(X0 - 60, y, 60 + run * SPEED * PX, 1) : '')
        e[`back${i}`].setAttribute('d', back ? arcs(cliff + 60, y, 60 + (run - trip) * SPEED * PX, -1) : '')
        e[`time${i}`].textContent = (gone ? run : 0).toFixed(1)
        const home = gone && s >= 2 * trip
        e[`box${i}`].setAttribute('fill', home ? '#c25e12' : '#17324a')
      })
    }
    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    if (step !== 1) return undefined
    const id = setTimeout(() => setStep(2), 2700)
    return () => clearTimeout(id)
  }, [step])

  const shout = () => { t0.current = performance.now() + 250; setStep(1) }
  const restart = () => { t0.current = null; setStep(0) }
  const prompt = [
    t(lang, 'The same shout. Which echo comes back first?', 'Le même cri. Quel écho revient en premier ?', 'אותה צעקה. איזה הד חוזר ראשון?'),
    t(lang, 'Watch the two clocks!', 'Regarde les deux horloges !', 'הסתכלו על שני השעונים!'),
    t(lang, 'Sound goes 343 metres in 1 second. How far is the near cliff?', 'Le son : 343 mètres en 1 seconde. La falaise proche est à combien ?', 'הקול עובר 343 מטר בשנייה. כמה רחוק הצוק הקרוב?'),
    t(lang, 'Not 343! The sound went there and back: half is about 170 metres.', 'Pas 343 ! Le son a fait l’aller et le retour : la moitié, c’est environ 170 mètres.', 'לא 343! הקול עשה הלוך וחזור: חצי זה בערך 170 מטר.'),
  ][step]
  const names = [t(lang, 'near cliff', 'falaise proche', 'צוק קרוב'), t(lang, 'far cliff', 'falaise lointaine', 'צוק רחוק')]

  return (
    <div className="flex h-full w-full select-none flex-col gap-3">
      <div className="relative min-h-0 flex-1">
        <svg ref={svg} viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'One shout at two cliffs, one near and one far', 'Un cri vers deux falaises, une proche et une lointaine', 'צעקה אחת אל שני צוקים, קרוב ורחוק')}>
          {LANES.map((l, i) => {
            const y = l.y + LH / 2
            const cliff = X0 + l.m * PX
            return (
              <g key={l.m}>
                <clipPath id={`u062-lane${i}`}><rect x="8" y={l.y} width="1220" height={LH} rx="18" /></clipPath>
                <clipPath id={`u062-open${i}`}><rect x={X0 - 6} y={l.y} width={cliff - X0 + 6} height={LH} /></clipPath>
                <g clipPath={`url(#u062-lane${i})`}>
                  <rect x="8" y={l.y} width="1220" height={LH} fill="#dcedf8" />
                  <rect x="8" y={l.y + LH - 40} width="1220" height="40" fill="#d9b48f" />
                  <image href={cliffPic} x={cliff} y={l.y} width={i ? 160 : 170} height={LH} preserveAspectRatio="xMidYMid slice" />
                  <path d={`M${cliff} ${l.y}V${l.y + LH}${i ? '' : `M${cliff + 170} ${l.y}V${l.y + LH}`}`} stroke={INK} strokeWidth="5" />
                </g>
                <g clipPath={`url(#u062-open${i})`}>
                  <path data-p={`out${i}`} d="" fill="none" stroke={OUT} strokeWidth="8" strokeLinecap="round" />
                  <path data-p={`back${i}`} d="" fill="none" stroke={BACK} strokeWidth="17" strokeLinecap="round" />
                </g>
                <g dangerouslySetInnerHTML={{ __html: megaphone(y) }} />
                <text x={cliff + (i ? 0 : 200)} y={l.y + (i ? 0 : 76)} fontFamily={FONT} fontSize="42" fontWeight="bold" fill={INK} opacity={i ? 0 : 1} {...svgText(lang)}>{i ? '' : names[0]}</text>
                {i === 1 && <text x={cliff - 24} y={l.y + 56} fontFamily={FONT} fontSize="42" fontWeight="bold" fill={INK} {...svgText(lang, 'end')}>{names[1]}</text>}
                {step === 3 && (
                  <g>
                    <g dangerouslySetInnerHTML={{ __html: arrow(X0 + 8, y - 30, cliff - 8, y - 30, OUT, 8, 28) + arrow(cliff - 8, y + 34, X0 + 8, y + 34, BACK, 16, 40) }} />
                    <rect x={(X0 + cliff) / 2 - 104} y={y - 26} width="208" height="56" rx="12" fill="#fff" stroke={INK} strokeWidth="3" />
                    <text x={(X0 + cliff) / 2} y={y + 16} fontFamily={FONT} fontSize="42" fontWeight="bold" fill={INK} textAnchor="middle">{i ? '343 m' : '170 m'}</text>
                  </g>
                )}
                <rect data-p={`box${i}`} x={CLOCK - 92} y={l.y + 34} width="250" height={LH - 68} rx="22" fill="#17324a" />
                <text x={CLOCK + 34} y={l.y + 148} fontFamily={FONT} fontSize="104" fontWeight="bold" fill="#fff" textAnchor="middle" data-p={`time${i}`}>0.0</text>
                <text x={CLOCK + 34} y={l.y + 200} fontFamily={FONT} fontSize="36" fontWeight="bold" fill="#fff" {...svgText(lang, 'middle')}>{t(lang, 'seconds', 'secondes', 'שניות')}</text>
              </g>
            )
          })}
        </svg>
      </div>
      <div className="flex shrink-0 flex-wrap items-center justify-center gap-3">
        <span dir={rtl} className={`rounded-xl px-5 py-2 font-black ${step === 3 ? 'bg-[#e9f6df] text-[#386a1a]' : 'bg-[#e3f3f7] text-[#00566b]'} ${big ? 'text-[clamp(1.05rem,1.9vw,2.3rem)]' : 'text-lg'} short:!text-base`}>{prompt}</span>
        {step === 0 && <Btn big={big} tone="green" icon={Megaphone} onClick={shout}>{say(lang, t(lang, 'Shout!', 'Crier !', 'צועקים!'))}</Btn>}
        {step === 2 && <Btn big={big} tone="purple" icon={Ruler} onClick={() => setStep(3)}>{say(lang, t(lang, 'Answer', 'Réponse', 'תשובה'))}</Btn>}
        {step >= 2 && <Btn big={big} tone="slate" icon={RotateCcw} onClick={restart}>{say(lang, t(lang, 'Again', 'Encore', 'שוב'))}</Btn>}
      </div>
    </div>
  )
}
