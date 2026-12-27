// content/y7-science/U06_2/sea.jsx
// HOW DEEP IS THE SEA? A full page of sea. The boat sends a ping (a real sonar ping,
// images/ping.mp3) and waits. The first time, the class sees the whole way
// there and back and works out the depth: 1500 metres a second × 0.4 s = 600 m there and back,
// so 300 m (the scale shows only then). After that the wave is lost in the dark on its way:
// only the clock tells, this time beside the time before. Nearer or further? Each answer
// leaves a dot. Five dots, then the light goes on: there is a mountain under the sea.
//
// Out is blue and thin, back is orange and wide. Five times slower than real, to scale
// up and down (300 m is 330 units).
import { useCallback, useEffect, useRef, useState } from 'react'
import { Radio, Calculator, Spline } from 'lucide-react'
import { Blank } from '../../../src/components/Answers.jsx'
import { Btn } from '../U03_models/ui.jsx'
import { FONT, boat } from './art.js'
import { t, say, svgText, dec } from './words.js'
import { Page, Heading, Card, Foot, Ask, Again } from './page.jsx'
import { OUT, BACK } from './look.js'
import pingSound from './images/ping.mp3'

const W = 1600
const H = 900
const SEA = 306
const PM = 330 / 300 // stage units a metre: 300 m stays above the words at the foot of the page
const PINGS = [
  { x: 400, time: 0.4 }, { x: 650, time: 0.32 }, { x: 880, time: 0.16 }, { x: 1100, time: 0.24 }, { x: 1330, time: 0.4 },
]
const depth = (p) => Math.round((p.time * 1500) / 2)
const SLOW = 5
const RUN = 1500 * PM / SLOW // stage units a screen second
const SEEN = 100 // after the first ping the wave is seen only this near the boat, above every bottom (120 m or more)
const MOVE = 1150 // ms: the boat moves, then it pings
const FLOOR = `M -3000 ${SEA + 306 * PM} H 0 L 270 ${SEA + 304 * PM} Q 370 ${SEA + 302 * PM} 400 ${SEA + 300 * PM} C 520 ${SEA + 292 * PM} 590 ${SEA + 268 * PM} 650 ${SEA + 240 * PM} C 740 ${SEA + 196 * PM} 800 ${SEA + 118 * PM} 880 ${SEA + 120 * PM} C 960 ${SEA + 122 * PM} 1020 ${SEA + 150 * PM} 1100 ${SEA + 180 * PM} C 1190 ${SEA + 214 * PM} 1240 ${SEA + 292 * PM} 1330 ${SEA + 300 * PM} Q 1460 ${SEA + 308 * PM} 1600 ${SEA + 304 * PM} H 4600 V 3900 H -3000 Z`
const n1 = (v) => v.toFixed(1)
const cup = (x, y, r, up) => { const a = up ? 1 : -1; return `M${n1(x - r)} ${n1(y + a * r * 0.42)}Q${n1(x)} ${n1(y - a * r * 0.42)} ${n1(x + r)} ${n1(y + a * r * 0.42)}` }

export function HowDeep({ lang = 'en', isDisplayMode: big = false }) {
  const [k, setK] = useState(0) // which ping
  const [phase, setPhase] = useState('ready') // the first: ready → ping → time → sum → deep · then: move → ping → heard → deep · last: join → light
  const [half, setHalf] = useState(false) // the first line of the sum is filled in
  const svg = useRef(null)
  const t0 = useRef(null)
  const sound = useRef(null)
  const p = PINGS[k]
  const last = k === PINGS.length - 1
  const lit = phase === 'light'
  const here = phase === 'deep' || phase === 'join' || lit // this ping's depth is known
  const found = k + (here ? 1 : 0) // dots on the picture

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
      const gone = (s ?? 0) * RUN // the front of the wave, there and back
      const show = (left) => (k === 0 ? 1 : Math.min(1, Math.max(0, (SEEN - left) / 45)).toFixed(2))
      e.out.setAttribute('opacity', show(gone))
      e.back.setAttribute('opacity', show(2 * deep - gone))
      const shown = s == null ? 0 : Math.min(p.time, s / SLOW)
      e.clock.textContent = dec(lang, shown.toFixed(2))
    }
    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [p, k, lang])

  useEffect(() => {
    if (phase !== 'ping') return undefined
    const id = setTimeout(() => {
      setPhase(k === 0 ? 'time' : 'heard') // the first one is worked out; the others: nearer or further?
    }, p.time * SLOW * 1000 + 150)
    return () => clearTimeout(id)
  }, [phase, k, p])

  const ping = useCallback(() => {
    if (!sound.current) sound.current = new Audio(pingSound)
    sound.current.currentTime = 0
    sound.current.play().catch(() => {})
    t0.current = performance.now()
    setPhase('ping')
  }, [])
  useEffect(() => {
    if (phase !== 'move') return undefined
    const id = setTimeout(ping, MOVE)
    return () => clearTimeout(id)
  }, [phase, ping])
  const first = () => { if (phase === 'sum') setHalf((v) => !v) }
  const second = () => { if (phase === 'sum') { setHalf(true); setPhase('deep') } }
  const next = () => { t0.current = null; setK(k + 1); setPhase('move') }
  const restart = () => { t0.current = null; setK(0); setHalf(false); setPhase('ready') }

  return (
    <Page className="bg-[#0d2f4c]">
      <svg ref={svg} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" className={`absolute inset-x-0 w-full overflow-visible ${big ? 'top-0 h-full' : 'top-[8%] h-[82%] short:!h-[70%]'}`} role="img" aria-label={t(lang, 'A boat on the sea, seen from the side', 'Un bateau sur la mer, vu de côté', 'סירה בים, מבט מהצד')}>
        <defs>
          <linearGradient id="u062-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b5f8c" /><stop offset="1" stopColor="#8fc4de" /></linearGradient>
          <linearGradient id="u062-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a86ad" /><stop offset="0.45" stopColor="#12496f" /><stop offset="1" stopColor="#06182b" /></linearGradient>
          <linearGradient id="u062-rock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b9a27a" /><stop offset="1" stopColor="#5b4a36" /></linearGradient>
        </defs>
        {/* the sky and the sea go on past the picture, whatever the shape of the window */}
        <rect x="-3000" y="-3000" width="7600" height="3001" fill="#2b5f8c" />
        <rect x="-3000" width="7600" height={SEA} fill="url(#u062-sky)" />
        <rect x="-3000" y={SEA} width="7600" height={H - SEA} fill="url(#u062-sea)" />
        <rect x="-3000" y={H - 1} width="7600" height="3000" fill="#06182b" />
        <path d={FLOOR} fill="url(#u062-rock)" stroke="#e9d9b4" strokeWidth="6" style={{ opacity: lit ? 1 : 0, transition: 'opacity 1.2s' }} />
        {/* the depth: it would give the first answer away, so it comes with the first dot */}
        <g style={{ opacity: found ? 1 : 0, transition: 'opacity .5s' }}>
        {[100, 200, 300].map((m) => (
          <line key={m} x1="190" x2={W - 190} y1={SEA + m * PM} y2={SEA + m * PM} stroke="#ffffff" strokeOpacity="0.28" strokeWidth="3" strokeDasharray="4 16" />
        ))}
        <text x={W - 172} y={SEA + 100 * PM + 13} fontFamily={FONT} fontSize="38" fontWeight="bold" fill="#fff">100 m</text>
        <text x={W - 172} y={SEA + 200 * PM + 13} fontFamily={FONT} fontSize="38" fontWeight="bold" fill="#fff">200 m</text>
        <text x={W - 172} y={SEA + 300 * PM + 13} fontFamily={FONT} fontSize="38" fontWeight="bold" fill="#fff">300 m</text>
        </g>
        <path data-p="out" d="" fill="none" stroke={OUT} strokeWidth="7" strokeLinecap="round" />
        <path data-p="back" d="" fill="none" stroke={BACK} strokeWidth="16" strokeLinecap="round" />
        {PINGS.slice(0, found).map((q, i) => (
          <g key={q.x}>
            <circle cx={q.x} cy={SEA + depth(q) * PM} r="17" fill="#ffd54a" stroke="#07111c" strokeWidth="5" />
            {i === k && phase === 'deep' && <text x={q.x + (i === 4 ? -34 : 34)} textAnchor={i === 4 ? 'end' : 'start'} y={SEA + depth(q) * PM - 18} fontFamily={FONT} fontSize="50" fontWeight="bold" fill="#ffd54a">{`${depth(q)} m`}</text>}
          </g>
        ))}
        <g style={{ transform: `translate(${p.x}px, ${SEA - 6}px)`, transition: 'transform 1.1s ease-in-out' }} dangerouslySetInnerHTML={{ __html: boat(0, 0, 0.86) }} />
        {/* the clock */}
        <g opacity={lit || phase === 'join' ? 0 : 1}>
          <rect x="1290" y="10" width="276" height="148" rx="24" fill="#07111c" opacity="0.82" />
          <text x="1428" y={k ? 70 : 100} fontFamily={FONT} fontSize={k ? 66 : 84} fontWeight="bold" fill={phase === 'ready' || phase === 'move' || phase === 'ping' ? '#ffffff' : BACK} textAnchor="middle" data-p="clock">{dec(lang, '0.00')}</text>
          <text x="1428" y={k ? 108 : 142} fontFamily={FONT} fontSize={k ? 26 : 32} fontWeight="bold" fill="#fff" {...svgText(lang, 'middle')}>{t(lang, 'seconds', 'secondes', 'שניות')}</text>
          {k > 0 && <text x="1428" y="146" fontFamily={FONT} fontSize="32" fontWeight="bold" fill="#ffd54a" {...svgText(lang, 'middle')}>{t(lang, 'before:', 'avant :', 'קודם:')} {dec(lang, PINGS[k - 1].time.toFixed(2))}</text>}
        </g>
      </svg>

      <Heading lang={lang} eyebrow={t(lang, 'Useful echoes · page 204 · 5 times slower', 'Des échos utiles · page 204 · 5 fois plus lent', 'הדים שימושיים · עמוד 204 · פי 5 יותר לאט')} title={t(lang, 'How Deep Is the Sea?', 'Quelle est la profondeur ?', 'כמה עמוק הים?')} />

      <Foot
        button={(
          <>
            {k === 0 && (phase === 'ready' || phase === 'ping') && <Btn big tone="orange" icon={Radio} disabled={phase === 'ping'} onClick={ping}>{say(lang, t(lang, 'Send a ping', 'Envoyer un ping', 'שולחים פינג'))}</Btn>}
            {phase === 'time' && <Btn big tone="orange" icon={Calculator} onClick={() => setPhase('sum')}>{say(lang, t(lang, 'Work it out', 'Calculer', 'מחשבים'))}</Btn>}
            {((k > 0 && (phase === 'move' || phase === 'ping' || phase === 'heard')) || (phase === 'deep' && !last)) && <Btn big tone="orange" icon={Radio} disabled={phase !== 'deep'} onClick={next}>{say(lang, t(lang, 'Next ping', 'Ping suivant', 'הפינג הבא'))}</Btn>}
            {phase === 'deep' && last && <Btn big tone="orange" icon={Spline} onClick={() => setPhase('join')}>{say(lang, t(lang, 'Join the dots', 'Relier les points', 'מחברים את הנקודות'))}</Btn>}
          </>
        )}
        again={<Again lang={lang} dark onClick={restart} disabled={phase === 'ping' || phase === 'move' || (k === 0 && phase === 'ready')} />}
      >
        {phase === 'join' || lit ? (
          <Ask lang={lang} open={lit} onToggle={() => setPhase(lit ? 'join' : 'light')} label={t(lang, 'Light on', 'Allumer', 'מדליקים אור')}
            question={t(lang, 'Join the dots with your finger. What is down there?', 'Relie les points avec ton doigt. Qu’y a-t-il au fond ?', 'חברו את הנקודות עם האצבע. מה יש שם למטה?')}
            why={t(lang, 'The boat found it with echoes.', 'Le bateau l’a trouvée avec des échos.', 'הסירה מצאה אותו בעזרת הדים.')}>
            {t(lang, 'A mountain under the sea!', 'Une montagne sous la mer !', 'הר מתחת לים!')}
          </Ask>
        ) : k > 0 && (phase === 'heard' || phase === 'deep') ? (
          <Ask lang={lang} open={phase === 'deep'} onToggle={() => setPhase(phase === 'deep' ? 'heard' : 'deep')}
            question={t(lang, 'Is the bottom nearer or further?', 'Le fond est-il plus proche ou plus loin ?', 'הקרקעית קרובה יותר או רחוקה יותר?')}
            why={p.time < PINGS[k - 1].time
              ? t(lang, 'A shorter time: a shorter way, there and back.', 'Un temps plus court : un chemin plus court, aller et retour.', 'זמן קצר יותר: דרך קצרה יותר, הלוך וחזור.')
              : t(lang, 'A longer time: a longer way, there and back.', 'Un temps plus long : un chemin plus long, aller et retour.', 'זמן ארוך יותר: דרך ארוכה יותר, הלוך וחזור.')}>
            {p.time < PINGS[k - 1].time ? t(lang, 'Nearer', 'Plus proche', 'קרובה יותר') : t(lang, 'Further', 'Plus loin', 'רחוקה יותר')}
          </Ask>
        ) : (
          <Card lang={lang}>
            {phase === 'ready' && k === 0 && t(lang, 'The boat sends a sound down. The echo comes back. Watch the clock!', 'Le bateau envoie un son vers le fond. L’écho revient. Regarde l’horloge !', 'הסירה שולחת קול למטה. ההד חוזר. הסתכלו על השעון!')}
            {phase === 'ping' && k === 0 && t(lang, 'Wait for the echo…', 'Attends l’écho…', 'חכו להד…')}
            {k > 0 && (phase === 'move' || phase === 'ping') && t(lang, 'Watch the clock! A longer time, or shorter?', 'Regarde l’horloge ! Un temps plus long, ou plus court ?', 'הסתכלו על השעון! זמן ארוך יותר, או קצר יותר?')}
            {(phase === 'time' || phase === 'sum' || (phase === 'deep' && k === 0)) && t(lang, '0.4 seconds, there and back. In water, sound goes 1500 metres in 1 second.', '0,4 seconde, aller et retour. Dans l’eau, le son fait 1500 mètres en 1 seconde.', '0.4 שניות, הלוך וחזור. במים, הקול עובר 1500 מטר בשנייה.')}
            {(phase === 'sum' || (phase === 'deep' && k === 0)) && (
              <div dir="ltr" className={`mt-[0.2em] flex flex-wrap items-center gap-x-[1.4em] gap-y-[0.2em] whitespace-nowrap text-[1.2em] ${lang === 'he' ? 'justify-end' : ''}`}>
                <span>{dec(lang, '1500 × 0.4 =')} <Blank open={half} onToggle={first} lang={lang} phone={t(lang, 'First answer', 'Première réponse', 'תשובה ראשונה')}>600 m</Blank></span>
                <span className={half ? 'animate-in fade-in duration-300' : 'invisible'}>600 ÷ 2 = <Blank open={phase === 'deep'} onToggle={second} lang={lang} phone={t(lang, 'Second answer', 'Deuxième réponse', 'תשובה שנייה')}>300 m</Blank></span>
              </div>
            )}
          </Card>
        )}
      </Foot>
    </Page>
  )
}
