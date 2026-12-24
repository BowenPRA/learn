// content/y7-science/U06_2/sonar.jsx
// WHAT IS DOWN THERE? — a boat's sonar (page 204), one ping a press. The sea is
// dark: the class sees only the time each echo takes, and a dot where the sound
// turned round. Short time, near; long time, deep. After seven pings they join
// the dots in the air, and the lights go on: a sunken ship, and a shoal of fish.
//
// Sound goes 1500 m a second in sea water, there AND back, so depth = 750 × time:
//   ping   1     2     3     4     5     6     7
//   time   0.12  0.12  0.10  0.08  0.10  0.04  0.12  seconds
//   depth  90    90    75    60    75    30    90    metres
// Ten times slower than real. The depth scale is true; the sea bed is not (the
// ship is drawn long enough to read).
import { useState } from 'react'
import { INK, FONT, KEY, MUTED, SKY, SEA_TOP, SEA_DEEP, OUT, BACK, boat, wreck, shoal } from './art.js'
import { t, svgText, fit } from './words.js'
import { useRun } from './run.js'
import { ping } from './sound.js'
import { Pic, Fronts, Line, Steps, Stage } from './parts.jsx'

const TIMES = [0.12, 0.12, 0.1, 0.08, 0.1, 0.04, 0.12]
const X = (i) => 236 + i * 178
const TOP = 112           // the bottom of the boat: depth 0
const PX = 3.2            // screen units a metre
const Y = (m) => TOP + m * PX
const depth = (s) => 750 * s
const FLOOR = Y(90)
const SLOW = 0.1
const LEAD = 0.06         // the boat moves first
const LAST = TIMES.length + 1

export function WhatIsDownThere({ lang = 'en', isDisplayMode = false }) {
  const [k, setK] = useState(0) // 0 ready · 1–7 pings · 8 the lights
  const { time, ended, start, clear } = useRun()
  const lit = k === LAST
  const i = Math.max(0, Math.min(TIMES.length, k) - 1)
  const s = TIMES[i]
  const play = (step) => {
    const e = TIMES[step - 1]
    start(e + 0.02, SLOW, LEAD)
    ping({ at: LEAD / SLOW, amp: 1 })
    ping({ at: (LEAD + e) / SLOW, amp: 0.45 })
  }
  const go = (step) => { setK(step); if (step >= 1 && step <= TIMES.length) play(step); else clear() }
  const now = k >= 1 && !lit ? time ?? s : null
  const r = now == null ? 0 : now * 1500 * PX
  const dy = depth(s) * PX
  const got = lit ? TIMES.length : now != null && now >= s ? k : k - 1 // dots on the screen
  const said = [
    t(lang, 'How deep is the sea? The boat sends a ping and waits for the echo.', 'Quelle est la profondeur ? Le bateau envoie un « ping » et attend l’écho.', 'מה עומק הים? הסירה שולחת "פינג" ומחכה להד.'),
    t(lang, 'There and back: 0.12 seconds. Next ping: longer, shorter or the same?', 'Aller-retour : 0.12 seconde. Le prochain : plus long, plus court ou pareil ?', 'הלוך וחזור: 0.12 שניות. הפינג הבא: ארוך יותר, קצר יותר או אותו דבר?'),
    t(lang, 'The same. The sea floor is flat here. And the next ping?', 'Pareil. Le fond est plat ici. Et le prochain ?', 'אותו דבר. הקרקעית שטוחה כאן. והפינג הבא?'),
    t(lang, 'A shorter time! Is it nearer or deeper?', 'Un temps plus court ! C’est plus près ou plus profond ?', 'זמן קצר יותר! זה קרוב יותר או עמוק יותר?'),
    t(lang, 'Shorter again: nearer again. What is down there?', 'Encore plus court : encore plus près. Qu’y a-t-il en bas ?', 'שוב קצר יותר: שוב קרוב יותר. מה יש שם למטה?'),
    t(lang, 'Going down again. And the next ping?', 'Ça redescend. Et le prochain ?', 'שוב יורד. והפינג הבא?'),
    t(lang, 'Only 0.04 seconds! Is this the sea floor?', 'Seulement 0.04 seconde ! Est-ce le fond de la mer ?', 'רק 0.04 שניות! האם זו קרקעית הים?'),
    t(lang, 'Join the dots in the air with your finger. What is it?', 'Relie les points en l’air avec ton doigt. Qu’est-ce que c’est ?', 'חברו את הנקודות באוויר עם האצבע. מה זה?'),
    t(lang, 'A sunken ship! And a shoal of fish: sound reflects off fish, too.', 'Un bateau coulé ! Et un banc de poissons : le son se réfléchit aussi sur eux.', 'ספינה טבועה! ולהקת דגים: הצליל מוחזר גם מדגים.'),
  ][k]
  const text = lit || k === 0 || ended ? said : t(lang, 'Wait for the echo…', 'Attends l’écho…', 'חכו להד…')
  const next = k === TIMES.length ? t(lang, 'Turn on the light', 'Allume la lumière', 'הדליקו את האור') : k === 0 ? t(lang, 'Send a ping', 'Envoie un ping', 'שלחו פינג') : t(lang, 'Next ping', 'Ping suivant', 'הפינג הבא')

  return (
    <Stage buttons={
      <Steps lang={lang} big={isDisplayMode} k={k} last={LAST} next={next}
        onBack={() => go(k - 1)} onNext={() => go(k + 1)} onAgain={k >= 1 && !lit ? () => play(k) : 'off'} onReset={() => go(0)} />
    }>
      <defs>
        <clipPath id="m62-sea"><path d="M 0 92 H 1500 V 444 H 0 Z" /></clipPath>
        <clipPath id="m62-cone"><path d={`M ${X(i) - 10} ${TOP} L ${X(i) - 84} 440 H ${X(i) + 84} L ${X(i) + 10} ${TOP} Z`} /></clipPath>
        <linearGradient id="m62-deep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={SEA_TOP} /><stop offset="0.3" stopColor="#2a6f97" /><stop offset="1" stopColor={SEA_DEEP} /></linearGradient>
        <clipPath id="m62-frame"><rect x="0" y="0" width="1500" height="444" rx="16" /></clipPath>
      </defs>
      <g clipPath="url(#m62-frame)">
        <rect x="0" y="0" width="1500" height="100" fill={SKY} />
        <rect x="0" y="92" width="1500" height="352" fill="url(#m62-deep)" />
        <rect x="0" y="92" width="1500" height="352" fill="#9fd3e6" opacity={lit ? 0.42 : 0} style={{ transition: 'opacity .8s' }} />
        {/* the sea bed: only when the lights are on */}
        <g opacity={lit ? 1 : 0} style={{ transition: 'opacity .8s' }}>
          <path d={`M 0 ${FLOOR + 4} Q 120 ${FLOOR - 4} 260 ${FLOOR} H 1240 Q 1400 ${FLOOR + 6} 1500 ${FLOOR - 4} V 444 H 0 Z`} fill="#c9ad7c" stroke={INK} strokeWidth="4" />
          <Pic svg={wreck(X(3), FLOOR)} />
          <Pic svg={shoal(X(5) + 2, Y(30) + 26, 0.9)} />
        </g>
        {/* the depth scale */}
        {[30, 60, 90].map((m) => (
          <g key={m}>
            <line x1="106" y1={Y(m)} x2="1480" y2={Y(m)} stroke="#ffffff" strokeWidth="2" opacity="0.28" strokeDasharray="4 12" />
            <text x="22" y={Y(m) + 9} fontFamily={FONT} fontSize="28" fontWeight="900" fill="#ffffff">{m} m</text>
          </g>
        ))}
        {/* the ping: out thin and blue-white, back wide and orange */}
        {now != null && now > 0 && now < s && (
          <g clipPath="url(#m62-cone)">
            {r < dy ? (
              <g style={{ filter: 'brightness(1.9)' }}><Fronts cx={X(i)} cy={TOP} r={r} power={1} gap={20} /></g>
            ) : <Fronts cx={X(i)} cy={TOP + 2 * dy} r={r} back power={1} gap={24} n={2} />}
          </g>
        )}
        {/* where each ping turned round */}
        {TIMES.slice(0, Math.max(0, got)).map((v, j) => (
          <g key={j}>
            <circle cx={X(j)} cy={Y(depth(v))} r="12" fill={BACK} stroke="#ffffff" strokeWidth="4" />
            {!lit && <text x={X(j)} y={Y(depth(v)) - 24} fontFamily={FONT} fontSize="30" fontWeight="900" fill="#ffffff" textAnchor="middle">{v.toFixed(2)} s</text>}
          </g>
        ))}
        <g style={{ transform: `translateX(${X(i)}px)`, transition: 'transform .55s ease-in-out' }}><Pic svg={boat(0, 92, 0.56)} /></g>
        <path d="M 0 96 q 25 -9 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0" fill="none" stroke="#ffffff" strokeWidth="4" opacity="0.8" />
        {!lit && k > 0 && <text x="1480" y="40" fontFamily={FONT} fontSize="28" fontWeight="800" fill={MUTED} {...svgText(lang, 'end')}>{t(lang, 'slow motion', 'au ralenti', 'הילוך איטי')}</text>}
        {lit && [[X(3), Y(60) - 22, t(lang, 'sunken ship', 'bateau coulé', 'ספינה טבועה')], [X(5), Y(30) - 34, t(lang, 'shoal of fish', 'banc de poissons', 'להקת דגים')]].map(([x, y, w]) => (
          <g key={w}><rect x={x - 124} y={y - 40} width="248" height="46" rx="12" fill="#ffffff" stroke={KEY} strokeWidth="3" /><text x={x} y={y - 7} fontFamily={FONT} fontSize={fit(w, 226, 30)} fontWeight="900" fill={KEY} {...svgText(lang, 'middle')}>{w}</text></g>
        ))}
      </g>
      <Line lang={lang} text={text} y={496} color={lit ? '#00697f' : ended ? INK : OUT} />
    </Stage>
  )
}
