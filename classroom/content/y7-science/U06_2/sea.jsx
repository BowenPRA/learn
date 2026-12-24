// content/y7-science/U06_2/sea.jsx
// HOW DEEP IS THE SEA? A full page of sea. The boat sends a ping (a real sonar ping,
// images/ping.ogg) and waits. The first time, the class works out the depth:
// 1500 metres a second × 0.4 s = 600 m there and back, so 300 m. After that they say
// longer or shorter before each ping, and each echo leaves a dot. Five dots, then the
// light goes on: there is a mountain under the sea.
//
// Out is blue and thin, back is orange and wide. Five times slower than real, to scale
// up and down (300 m is 396 units).
import { useEffect, useRef, useState } from 'react'
import { Radio, Calculator, ChevronRight, Lightbulb, RotateCcw } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { FONT, boat } from './art.js'
import { t, say, svgText } from './words.js'
import { Page, Heading, Card, Foot } from './page.jsx'
import { OUT, BACK } from './look.js'
import pingSound from './images/ping.ogg'

const W = 1600
const H = 900
const SEA = 306
const PM = 396 / 300 // stage units a metre
const PINGS = [
  { x: 400, time: 0.4 }, { x: 650, time: 0.32 }, { x: 880, time: 0.16 }, { x: 1100, time: 0.24 }, { x: 1330, time: 0.4 },
]
const depth = (p) => Math.round((p.time * 1500) / 2)
const SLOW = 5
const RUN = 1500 * PM / SLOW // stage units a screen second
const FLOOR = `M 0 ${SEA + 306 * PM} L 270 ${SEA + 304 * PM} Q 370 ${SEA + 302 * PM} 400 ${SEA + 300 * PM} C 520 ${SEA + 292 * PM} 590 ${SEA + 268 * PM} 650 ${SEA + 240 * PM} C 740 ${SEA + 196 * PM} 800 ${SEA + 118 * PM} 880 ${SEA + 120 * PM} C 960 ${SEA + 122 * PM} 1020 ${SEA + 150 * PM} 1100 ${SEA + 180 * PM} C 1190 ${SEA + 214 * PM} 1240 ${SEA + 292 * PM} 1330 ${SEA + 300 * PM} Q 1460 ${SEA + 308 * PM} 1600 ${SEA + 304 * PM} V 900 H 0 Z`
const n1 = (v) => v.toFixed(1)
const cup = (x, y, r, up) => { const a = up ? 1 : -1; return `M${n1(x - r)} ${n1(y + a * r * 0.42)}Q${n1(x)} ${n1(y - a * r * 0.42)} ${n1(x + r)} ${n1(y + a * r * 0.42)}` }

export function HowDeep({ lang = 'en' }) {
  const [k, setK] = useState(0) // which ping
  const [phase, setPhase] = useState('ready') // ready → ping → time → deep → light
  const [found, setFound] = useState(0) // dots on the picture
  const svg = useRef(null)
  const t0 = useRef(null)
  const sound = useRef(null)
  const p = PINGS[k]
  const last = k === PINGS.length - 1
  const lit = phase === 'light'

  useEffect(() => () => sound.current?.pause(), [])
  useEffect(() => {
    const e = Object.fromEntries([...svg.current.querySelectorAll('[data-p]')].map((n) => [n.dataset.p, n]))
    const deep = depth(p) * PM
    let frame = 0
    const draw = () => {
      frame = requestAnimationFrame(draw)
      const s = t0.current == null ? null : (performance.now() - t0.current) / 1000
      let out = ''
      let back = ''
      if (s != null) {
        for (const g of [0, 30, 60]) {
          const q = s * RUN - g
          if (q > 20 && q < deep) out += cup(p.x, SEA + 20 + q * (1 - 20 / deep), 26 + q * 0.1, false)
          const b = s * RUN - deep - g
          if (b > 0 && b < deep - 20) back += cup(p.x, SEA + deep - b, 24 + b * 0.1, true)
        }
      }
      e.out.setAttribute('d', out)
      e.back.setAttribute('d', back)
      const shown = s == null ? 0 : Math.min(p.time, s / SLOW)
      e.clock.textContent = shown.toFixed(2)
    }
    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [p])

  useEffect(() => {
    if (phase !== 'ping') return undefined
    const id = setTimeout(() => {
      // the first one is worked out by the class; the others leave their dot at once
      setPhase(k === 0 ? 'time' : 'deep')
      if (k > 0) setFound((n) => Math.max(n, k + 1))
    }, p.time * SLOW * 1000 + 150)
    return () => clearTimeout(id)
  }, [phase, k, p])

  const ping = () => {
    if (!sound.current) sound.current = new Audio(pingSound)
    sound.current.currentTime = 0
    sound.current.play().catch(() => {})
    t0.current = performance.now()
    setPhase('ping')
  }
  const workOut = () => { setPhase('deep'); setFound(1) }
  const next = () => { t0.current = null; setK(k + 1); setPhase('ready') }
  const restart = () => { t0.current = null; setK(0); setFound(0); setPhase('ready') }

  return (
    <Page className="bg-[#0d2f4c]">
      <svg ref={svg} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'A boat on the sea, seen from the side', 'Un bateau sur la mer, vu de côté', 'סירה בים, מבט מהצד')}>
        <defs>
          <linearGradient id="u062-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b5f8c" /><stop offset="1" stopColor="#8fc4de" /></linearGradient>
          <linearGradient id="u062-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a86ad" /><stop offset="0.45" stopColor="#12496f" /><stop offset="1" stopColor="#06182b" /></linearGradient>
          <linearGradient id="u062-rock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b9a27a" /><stop offset="1" stopColor="#5b4a36" /></linearGradient>
        </defs>
        <rect width={W} height={SEA} fill="url(#u062-sky)" />
        <rect y={SEA} width={W} height={H - SEA} fill="url(#u062-sea)" />
        <path d={FLOOR} fill="url(#u062-rock)" stroke="#e9d9b4" strokeWidth="6" style={{ opacity: lit ? 1 : 0, transition: 'opacity 1.2s' }} />
        {[100, 200, 300].map((m) => (
          <g key={m}>
            <line x1="190" x2={W - 190} y1={SEA + m * PM} y2={SEA + m * PM} stroke="#ffffff" strokeOpacity="0.28" strokeWidth="3" strokeDasharray="4 16" />
          </g>
        ))}
        <text x={W - 172} y={SEA + 100 * PM + 13} fontFamily={FONT} fontSize="38" fontWeight="bold" fill="#fff">100 m</text>
        <text x={W - 172} y={SEA + 200 * PM + 13} fontFamily={FONT} fontSize="38" fontWeight="bold" fill="#fff">200 m</text>
        <text x={W - 172} y={SEA + 300 * PM + 13} fontFamily={FONT} fontSize="38" fontWeight="bold" fill="#fff">300 m</text>
        <path data-p="out" d="" fill="none" stroke={OUT} strokeWidth="7" strokeLinecap="round" />
        <path data-p="back" d="" fill="none" stroke={BACK} strokeWidth="16" strokeLinecap="round" />
        {PINGS.slice(0, found).map((q, i) => (
          <g key={q.x}>
            <circle cx={q.x} cy={SEA + depth(q) * PM} r="17" fill="#ffd54a" stroke="#07111c" strokeWidth="5" />
            {i === k && !lit && <text x={q.x + (i === 4 ? -34 : 34)} textAnchor={i === 4 ? 'end' : 'start'} y={SEA + depth(q) * PM - 18} fontFamily={FONT} fontSize="50" fontWeight="bold" fill="#ffd54a">{`${depth(q)} m`}</text>}
          </g>
        ))}
        <g style={{ transform: `translate(${p.x}px, ${SEA - 6}px)`, transition: 'transform 1.1s ease-in-out' }} dangerouslySetInnerHTML={{ __html: boat(0, 0, 0.86) }} />
        {/* the clock */}
        <g opacity={lit ? 0 : 1}>
          <rect x="1290" y="20" width="276" height="138" rx="24" fill="#07111c" opacity="0.82" />
          <text x="1428" y="100" fontFamily={FONT} fontSize="84" fontWeight="bold" fill={phase === 'time' || phase === 'deep' ? BACK : '#ffffff'} textAnchor="middle" data-p="clock">0.00</text>
          <text x="1428" y="142" fontFamily={FONT} fontSize="32" fontWeight="bold" fill="#fff" {...svgText(lang, 'middle')}>{t(lang, 'seconds', 'secondes', 'שניות')}</text>
        </g>
      </svg>

      <Heading lang={lang} eyebrow={t(lang, 'Useful echoes · page 204 · a real sonar ping', 'Des échos utiles · page 204 · un vrai « ping » de sonar', 'הדים שימושיים · עמוד 204 · פינג אמיתי של סונאר')} title={t(lang, 'How Deep Is the Sea?', 'Quelle est la profondeur ?', 'כמה עמוק הים?')} />

      <Foot
        buttons={(
          <>
            {phase === 'ready' && <Btn big tone="orange" icon={Radio} onClick={ping}>{say(lang, t(lang, 'Send a ping', 'Envoyer un ping', 'שולחים פינג'))}</Btn>}
            {phase === 'time' && <Btn big tone="purple" icon={Calculator} onClick={workOut}>{say(lang, t(lang, 'How deep?', 'Quelle profondeur ?', 'כמה עמוק?'))}</Btn>}
            {phase === 'deep' && !last && <Btn big tone="blue" icon={ChevronRight} onClick={next}>{say(lang, t(lang, 'Move the boat', 'Avancer', 'מזיזים את הסירה'))}</Btn>}
            {phase === 'deep' && last && <Btn big tone="green" icon={Lightbulb} onClick={() => setPhase('light')}>{say(lang, t(lang, 'Light on', 'Allumer', 'מדליקים אור'))}</Btn>}
            {lit && <Btn big tone="slate" icon={RotateCcw} onClick={restart}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מהתחלה'))}</Btn>}
          </>
        )}
      >
        <Card lang={lang}>
          {phase === 'ready' && k === 0 && t(lang, 'The boat sends a sound down. The echo comes back. How long will it take?', 'Le bateau envoie un son vers le fond. L’écho revient. En combien de temps ?', 'הסירה שולחת קול למטה. ההד חוזר. כמה זמן זה ייקח?')}
          {phase === 'ready' && k > 0 && t(lang, 'The next ping: a longer time, or a shorter time?', 'Le ping suivant : un temps plus long, ou plus court ?', 'הפינג הבא: זמן ארוך יותר, או קצר יותר?')}
          {phase === 'ping' && t(lang, 'Wait for the echo…', 'Attends l’écho…', 'חכו להד…')}
          {phase === 'time' && t(lang, '0.4 seconds, there and back. In water, sound goes 1500 metres in 1 second.', '0,4 seconde, aller et retour. Dans l’eau, le son fait 1500 mètres en 1 seconde.', '0.4 שניות, הלוך וחזור. במים, הקול עובר 1500 מטר בשנייה.')}
          {phase === 'deep' && k === 0 && (
            <>
              <div dir="ltr" className="text-[#c25e12]">1500 × 0.4 = 600 m</div>
              <div>{t(lang, 'There and back! Half of 600 is 300 metres deep.', 'Aller et retour ! La moitié : 300 mètres.', 'הלוך וחזור! חצי מ-600 זה עומק של 300 מטר.')}</div>
            </>
          )}
          {phase === 'deep' && k > 0 && !last && (p.time < PINGS[k - 1].time
            ? t(lang, 'A shorter time: the bottom is nearer.', 'Un temps plus court : le fond est plus proche.', 'זמן קצר יותר: הקרקעית קרובה יותר.')
            : t(lang, 'A longer time: the bottom is further away.', 'Un temps plus long : le fond est plus loin.', 'זמן ארוך יותר: הקרקעית רחוקה יותר.'))}
          {phase === 'deep' && last && t(lang, 'Join the dots with your finger. What is down there?', 'Relie les points avec ton doigt. Qu’y a-t-il au fond ?', 'חברו את הנקודות עם האצבע. מה יש שם למטה?')}
          {lit && <span className="text-[#386a1a]">{t(lang, 'A mountain under the sea! The boat found it with echoes.', 'Une montagne sous la mer ! Le bateau l’a trouvée avec des échos.', 'הר מתחת לים! הסירה מצאה אותו בעזרת הדים.')}</span>}
        </Card>
      </Foot>
    </Page>
  )
}
