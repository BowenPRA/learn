// content/y7-science/U06_2/bat.jsx
// THE BAT IN THE DARK — echo location (page 204). The class hears what the bat
// hears: how LONG the echo takes and WHERE it comes from. They point at the
// place on the screen and say near or far; the next press lights the moth.
//
//   round  echo     direction        the moth
//     1    0.01 s   up               1.7 m away: near
//     2    0.03 s   down a little    5.1 m away: far
//     3    0.02 s   straight ahead   3.4 m away: in the middle
//     4    none     —                nothing there (the trap)
//
// Distance = 343 × time ÷ 2, and the picture is to scale. A real call is too
// high for people to hear, and 100 times faster than this.
import { useState } from 'react'
import { INK, FONT, NIGHT, OUT, BACK, MUTED, RULE, bat, moth } from './art.js'
import { t, svgText, fit } from './words.js'
import { useRun } from './run.js'
import { squeak } from './sound.js'
import { Pic, Fronts, Line, Steps, Stage } from './parts.jsx'

const BX = 1190, BY = 206
const MOUTH = BX - 62
const PX = 26000 // screen units a second, there OR back: 0.01 s there and back = 260
const ROUNDS = [
  { s: 0.01, deg: 24 }, { s: 0.03, deg: -7 }, { s: 0.02, deg: 0 }, { s: null },
]
const SLOW = 0.01 // a hundred times slower
const END = 0.036
const EAR = 176 // the bat hears only what reaches it: echoes show inside this ring

export function BatInTheDark({ lang = 'en', isDisplayMode = false }) {
  const [k, setK] = useState(0) // three presses a round: squeak, show, next
  const { time, ended, start, clear } = useRun()
  const n = Math.floor(k / 3), phase = k % 3
  const { s, deg = 0 } = ROUNDS[n]
  const a = (deg * Math.PI) / 180
  const d = s ? (s * PX) : 0
  const [mx, my] = [MOUTH - d * Math.cos(a), BY - d * Math.sin(a)]
  const last = ROUNDS.length * 3 - 1
  const play = () => { start(END, SLOW); squeak({ amp: 1 }); if (s) squeak({ at: s / SLOW, amp: 0.45 }) }
  const go = (step) => { setK(step); if (step % 3 === 1) play(); else clear() }
  const now = phase === 1 ? time ?? END : phase === 2 ? END : null
  // 2 × 26000 a second: out for half the time, back for the other half
  const r = now == null ? 0 : now * PX * 2
  const heard = s && now != null && now >= s
  const back = s && now != null ? r - d : 0
  const shown = phase === 2
  const tx = (v) => 420 + v * 24000
  const clock = now == null ? 0 : s ? Math.min(now, s) : now
  const nice = (v) => `${v.toFixed(2)} s`
  const where = [
    t(lang, 'A short time: the moth is near.', 'Un temps court : le papillon est près.', 'זמן קצר: העש קרוב.'),
    t(lang, 'A long time: the moth is far away.', 'Un temps long : le papillon est loin.', 'זמן ארוך: העש רחוק.'),
    t(lang, 'In the middle: not near, not far.', 'Au milieu : ni près, ni loin.', 'באמצע: לא קרוב ולא רחוק.'),
    t(lang, 'No echo: nothing is there. No dinner.', 'Pas d’écho : il n’y a rien. Pas de dîner.', 'אין הד: אין שם כלום. אין ארוחת ערב.'),
  ][n]
  const text = phase === 0 ? t(lang, 'It is dark. The bat makes a sound. Where is the moth?', 'Il fait noir. La chauve-souris émet un son. Où est le papillon de nuit ?', 'חושך. העטלף משמיע צליל. איפה העש?')
    : shown ? where
      : !ended && !heard ? t(lang, 'Wait for the echo…', 'Attends l’écho…', 'חכו להד…')
        : !s ? t(lang, 'No echo came back. Where is the moth?', 'Aucun écho n’est revenu. Où est le papillon ?', 'שום הד לא חזר. איפה העש?')
          : t(lang, 'Point to the moth! Near or far?', 'Montre le papillon ! Près ou loin ?', 'הצביעו על העש! קרוב או רחוק?')
  const next = phase === 0 ? t(lang, 'Make a sound', 'Émets un son', 'השמיעו צליל') : phase === 1 ? t(lang, 'Turn on the light', 'Allume la lumière', 'הדליקו את האור') : t(lang, 'Next one', 'Suivant', 'הבא')
  const [ux, uy] = [-Math.cos(a), -Math.sin(a)]

  return (
    <Stage buttons={
      <Steps lang={lang} big={isDisplayMode} k={k} last={last} next={next}
        onBack={() => go(k - 1)} onNext={() => go(k + 1)} onAgain={phase === 1 ? play : 'off'} onReset={() => go(0)} />
    }>
      <defs>
        <clipPath id="m62-night"><rect x="0" y="0" width="1500" height="412" rx="16" /></clipPath>
        <clipPath id="m62-beam"><path d={`M ${MOUTH} ${BY} L ${MOUTH - 1180} ${BY - 1000} V ${BY + 1000} Z`} /></clipPath>
        <clipPath id="m62-ear"><circle cx={MOUTH} cy={BY} r={EAR} /></clipPath>
      </defs>
      <g clipPath="url(#m62-night)">
        <rect x="0" y="0" width="1500" height="412" fill={shown ? '#2c4a70' : NIGHT} style={{ transition: 'fill .4s' }} />
        {[[70, 50], [240, 90], [360, 30], [560, 64], [820, 34], [1330, 60], [1440, 130], [130, 330], [450, 372], [1400, 350], [940, 380]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="3" fill="#ffffff" opacity="0.65" />)}
        {/* out: thin, blue; it stops being drawn once the echo is on its way */}
        {now != null && !shown && <g clipPath="url(#m62-beam)"><Fronts cx={MOUTH} cy={BY} r={r} power={0.95 - (now / END) * 0.7} gap={20} /></g>}
        {/* back: wide, orange, and only where the bat can hear it */}
        {s && now != null && !shown && back > d - EAR && !heard && <g clipPath="url(#m62-ear)"><Fronts cx={mx} cy={my} r={back} back power={0.95} gap={26} /></g>}
        {heard && !shown && (
          <g stroke={BACK} strokeWidth="11" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d={`M ${MOUTH + ux * 210} ${BY + uy * 210} L ${MOUTH + ux * 44} ${BY + uy * 44}`} />
            <path d="M 20 -18 L 0 0 L 20 18" transform={`translate(${MOUTH + ux * 40} ${BY + uy * 40}) rotate(${deg})`} />
          </g>
        )}
        {shown && s && (
          <g>
            <circle cx={mx} cy={my} r="92" fill="#fff3c4" opacity="0.92" />
            <path d={`M ${MOUTH - 14 * -ux} ${BY + 14 * uy} L ${mx - ux * 62} ${my - uy * 62}`} stroke="#ffffff" strokeWidth="5" strokeDasharray="4 14" strokeLinecap="round" />
            <Pic svg={moth(mx, my, 1.05, 8)} />
          </g>
        )}
        <Pic svg={bat(BX, BY, 1.02, { flap: true })} />
        <SlowText lang={lang} on={phase === 1} />
        <text x="1470" y="394" fontFamily={FONT} fontSize="28" fontWeight="800" fill="#c8d6e6" {...svgText(lang, 'end')}>{t(lang, `${n + 1} of 4`, `${n + 1} sur 4`, `${n + 1} מתוך 4`)}</text>
      </g>
      {/* the time the echo took */}
      <text x="40" y="452" fontFamily={FONT} fontSize={fit(t(lang, 'Time for the echo', 'Temps de l’écho', 'הזמן עד ההד'), 320, 30)} fontWeight="900" fill={MUTED} {...svgText(lang, 'start')}>{t(lang, 'Time for the echo', 'Temps de l’écho', 'הזמן עד ההד')}</text>
      <line x1={tx(0)} y1="442" x2={tx(0.03)} y2="442" stroke={RULE} strokeWidth="18" strokeLinecap="round" />
      {[0.01, 0.02, 0.03].map((v) => <line key={v} x1={tx(v)} y1="430" x2={tx(v)} y2="454" stroke={MUTED} strokeWidth="4" />)}
      {clock > 0 && <line x1={tx(0)} y1="442" x2={tx(Math.min(0.03, clock))} y2="442" stroke={heard ? BACK : OUT} strokeWidth="18" strokeLinecap="round" />}
      <text x="1190" y="455" fontFamily={FONT} fontSize="38" fontWeight="900" fill={heard ? '#b85f0d' : INK} {...(heard ? {} : svgText(lang, 'start'))}>{heard ? nice(s) : phase && !s && (ended || shown) ? t(lang, 'no echo', 'pas d’écho', 'אין הד') : '…'}</text>
      <Line lang={lang} text={text} y={503} color={shown ? '#00697f' : INK} />
    </Stage>
  )
}

function SlowText({ lang, on }) {
  return on ? <text x="30" y="394" fontFamily={FONT} fontSize="28" fontWeight="800" fill="#c8d6e6" {...svgText(lang, 'start')}>{t(lang, 'slow motion', 'au ralenti', 'הילוך איטי')}</text> : null
}
