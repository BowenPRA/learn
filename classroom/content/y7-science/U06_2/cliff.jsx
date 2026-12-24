// content/y7-science/U06_2/cliff.jsx
// Two short models of the same thing, a wave that comes back.
//
// ClapAtTheCliff (slide 3) — say it first: he claps ONCE, how many claps will
// you hear? The cliff is 171.5 m away, so in REAL TIME the sound takes half a
// second to get there and half a second to come back: the picture and the
// speakers run together. Then the same clap five times slower, so the class
// sees where the second clap comes from.
//
// BallAndSound (slide 4) — the book's comparison (page 203). A press throws a
// ball at a wall: it comes back, falling and bouncing on the way. A press claps:
// the sound comes back in a straight line, because a wave does not fall.
import { useState } from 'react'
import { INK, MUTED, FONT, OUT, BACK, hands, SKY, RIVER, RULE, farHills, cliff, bank, brick, ball } from './art.js'
import { t, svgText, say, fit } from './words.js'
import { useRun } from './run.js'
import { clap, hush } from './sound.js'
import { Pic, Fronts, Clapper, Line, SlowTag, Steps, Stage } from './parts.jsx'
import { Btn } from '../U03_models/ui.jsx'
import { MrBowen } from '../U03_coffee/dating.jsx'

const SOUND = 343 // metres in one second, the book's number (page 194)

/* ── slide 3 ─────────────────────────────────────────────────────────────── */
const X = 200, LAND = 318, FACE = 1240
const [HX, HY] = hands(X, LAND)
const PX = (FACE - HX) / 171.5 // screen units a metre
const HEARX = (s) => 330 + s * 960 // the "you hear" line: seconds → x

// A spiky "you hear it" badge.
const spikes = (x, y, r) => Array.from({ length: 20 }, (_, i) => {
  const a = (i * Math.PI) / 10, q = i % 2 ? r * 0.74 : r
  return `${(x + 1.35 * q * Math.cos(a)).toFixed(1)},${(y + q * Math.sin(a)).toFixed(1)}`
}).join(' ')

export function ClapAtTheCliff({ lang = 'en', isDisplayMode = false }) {
  const [k, setK] = useState(0) // 0 ask · 1 real time · 2 slow motion
  const { time, ended, start, clear } = useRun()
  const slow = k === 2
  const play = (step) => {
    const rate = step === 2 ? 0.2 : 1
    start(1.35, rate)
    clap({ amp: 1 })
    clap({ at: 1 / rate, amp: 0.36, far: true })
  }
  const go = (step) => { setK(step); if (step) play(step); else clear() }
  const now = k === 0 ? null : time ?? 1.35
  const r = now == null ? 0 : now * SOUND * PX
  const shut = now != null && now < (slow ? 0.05 : 0.14)
  const word = t(lang, 'CLAP!', 'CLAP !', 'כף!')
  const text = k === 0
    ? t(lang, 'He claps once. How many claps will you hear? Show your fingers.', 'Il tape une fois. Combien de claps vas-tu entendre ? Montre avec tes doigts.', 'הוא מוחא כף פעם אחת. כמה מחיאות תשמעו? הראו באצבעות.')
    : !ended ? t(lang, 'Listen…', 'Écoute…', 'הקשיבו…')
      : k === 1 ? t(lang, 'Two! Where did the second clap come from?', 'Deux ! D’où vient le deuxième clap ?', 'שתיים! מאיפה באה המחיאה השנייה?')
        : t(lang, 'The sound hit the cliff and came back.', 'Le son a touché la falaise et il est revenu.', 'הצליל פגע בצוק וחזר.')

  return (
    <Stage buttons={
      <Steps lang={lang} big={isDisplayMode} k={k} last={2}
        next={k === 0 ? t(lang, 'Clap', 'Tape', 'מחיאת כף') : t(lang, 'Slow motion', 'Au ralenti', 'הילוך איטי')}
        onBack={() => go(k - 1)} onNext={() => go(k + 1)} onAgain={k ? () => play(k) : 'off'} onReset={() => go(0)} />
    }>
      <defs>
        <clipPath id="m62-air"><path d={`M 0 0 H ${FACE} V 372 H 0 Z`} /></clipPath>
        <clipPath id="m62-scene"><rect x="0" y="0" width="1500" height="372" rx="16" /></clipPath>
      </defs>
      <g clipPath="url(#m62-scene)">
        <rect x="0" y="0" width="1500" height="372" fill={SKY} />
        <Pic svg={farHills(336)} />
        <rect x="0" y="334" width="1500" height="40" fill={RIVER} />
        <path d="M 500 352 h 60 M 700 358 h 90 M 940 350 h 70 M 1100 360 h 80" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
        <Pic svg={cliff(FACE, 350, 26)} />
        <Pic svg={bank(430, LAND - 6, 70)} />
        {now != null && (
          <g clipPath="url(#m62-air)">
            <Fronts cx={HX} cy={HY} r={r} power={1 - now * 0.7} />
            <Fronts cx={2 * FACE - HX} cy={HY} r={r} back power={now > 0.49 ? 1 - now * 0.45 : 0} />
          </g>
        )}
        <Clapper x={X} floor={LAND} shut={shut} />
        {slow && <SlowTag lang={lang} x={1200} y={44} halo={SKY} />}
        {slow && now < 1 && <text x="740" y="64" fontFamily={FONT} fontSize="38" fontWeight="900" fill={now < 0.5 ? OUT : '#b85f0d'} stroke={SKY} strokeWidth="12" strokeLinejoin="round" paintOrder="stroke" {...svgText(lang, 'middle')}>{now < 0.5 ? t(lang, 'sound going out', 'le son part', 'הצליל יוצא') : t(lang, 'sound coming back', 'le son revient', 'הצליל חוזר')}</text>}
      </g>
      {/* what the class hears: it teaches with the speakers off, too */}
      <text x="40" y="428" fontFamily={FONT} fontSize={fit(t(lang, 'You hear', 'Tu entends', 'אתם שומעים'), 200, 30)} fontWeight="900" fill={MUTED} {...svgText(lang, 'start')}>{t(lang, 'You hear', 'Tu entends', 'אתם שומעים')}</text>
      <line x1={HEARX(0)} y1="418" x2={HEARX(1.12)} y2="418" stroke={RULE} strokeWidth="6" strokeLinecap="round" />
      {now != null && <line x1={HEARX(0)} y1="418" x2={HEARX(Math.min(1.12, now))} y2="418" stroke={MUTED} strokeWidth="6" strokeLinecap="round" />}
      {now != null && <g><polygon points={spikes(HEARX(0), 418, 46)} fill={OUT} /><text x={HEARX(0)} y="428" fontFamily={FONT} fontSize={fit(word, 92, 29)} fontWeight="900" fill="#ffffff" {...svgText(lang, 'middle')}>{word}</text></g>}
      {now != null && now >= 1 && <g><polygon points={spikes(HEARX(1), 418, 36)} fill={BACK} /><text x={HEARX(1)} y="427" fontFamily={FONT} fontSize="24" fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{word.toLowerCase()}</text></g>}
      <Line lang={lang} text={text} color={ended ? '#00697f' : INK} />
    </Stage>
  )
}

/* ── slide 4 ─────────────────────────────────────────────────────────────── */
const WALL = 700, BX = 120, BS = 0.76
const ROW = [250, 530] // the floors of the two rows
const [SX, SY] = hands(BX, ROW[1], BS)
// The ball: out to the wall, back and down to the floor, and up to his hand.
const LEGS = [
  { to: 0.75, a: [186, 118], b: [WALL - 22, 74], top: 34 },
  { to: 1.45, a: [WALL - 22, 74], b: [396, ROW[0] - 22], top: -26 },
  { to: 1.95, a: [396, ROW[0] - 22], b: [190, 140], top: 40 },
]
function ballAt(s) {
  let from = 0
  for (const leg of LEGS) {
    if (s <= leg.to || leg === LEGS[2]) {
      const u = Math.min(1, (s - from) / (leg.to - from))
      return [leg.a[0] + (leg.b[0] - leg.a[0]) * u, leg.a[1] + (leg.b[1] - leg.a[1]) * u - 4 * leg.top * u * (1 - u)]
    }
    from = leg.to
  }
  return LEGS[0].a
}
const TRAIL = Array.from({ length: 79 }, (_, i) => ballAt((i * 1.95) / 78))

export function BallAndSound({ lang = 'en', isDisplayMode = false }) {
  const [k, setK] = useState(0) // 0 nothing yet · 1 the ball · 2 the clap
  const { time, ended, start, clear } = useRun()
  const play = (step) => { if (step === 1) start(1.95, 1); else { start(2.6, 1); clap({ amp: 0.9 }); clap({ at: 2.2, amp: 0.34, far: true }) } }
  const b = k === 0 ? 0 : k === 1 ? time ?? 1.95 : 1.95
  const s = k === 2 ? time ?? 2.6 : null
  const speed = (WALL - SX) / 1.1
  const [bx, by] = ballAt(b)
  const hold = b < 0.02 || b >= 1.94
  const label = (y, text) => <text x="372" y={y} fontFamily={FONT} fontSize={fit(text, 470, 31)} fontWeight="900" fill="#00697f" {...svgText(lang, 'middle')}>{text}</text>

  return (
    <div className="w-full h-full flex flex-col gap-2 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 840 560" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff" />
          <defs><clipPath id="m62-row2"><rect x="0" y="292" width={WALL} height="238" /></clipPath></defs>
          <Pic svg={brick(WALL, 14, 90, 236, 26) + brick(WALL, 296, 90, 234, 26)} />
          <path d={`M 20 ${ROW[0]} H 820 M 20 ${ROW[1]} H 820`} stroke={INK} strokeWidth="5" strokeLinecap="round" />
          {/* the ball */}
          {k >= 1 && <polyline points={TRAIL.filter((_, i) => (i * 1.95) / 78 <= b).map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ')} fill="none" stroke={BACK} strokeWidth="5" strokeDasharray="3 13" strokeLinecap="round" />}
          <MrBowen x={BX} y={ROW[0] - 268 * BS} scale={BS} handRight={hold ? [86, 90] : [80, 62]} />
          <Pic svg={ball(bx, by, 22, b * -260)} />
          {/* the sound */}
          {s != null && (
            <g clipPath="url(#m62-row2)">
              <Fronts cx={SX} cy={SY} r={s * speed} power={1 - s * 0.3} gap={20} />
              {s > 1.1 && <Fronts cx={2 * WALL - SX} cy={SY} r={s * speed} back power={1 - (s - 1.1) * 0.35} gap={20} />}
            </g>
          )}
          <Clapper x={BX} floor={ROW[1]} s={BS} shut={s != null && s < 0.15} />
          {k === 2 && <SlowTag lang={lang} x={680} y={324} />}
          {(k === 2 || (k === 1 && ended)) && label(38, t(lang, 'The ball falls on the way back.', 'La balle tombe en revenant.', 'הכדור נופל בדרך חזרה.'))}
          {k === 2 && ended && label(505, t(lang, 'The sound comes straight back.', 'Le son revient tout droit.', 'הצליל חוזר ישר.'))}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={isDisplayMode} tone="orange" onClick={() => { setK(1); play(1) }}>{say(lang, t(lang, 'Throw the ball', 'Lance la balle', 'זרקו את הכדור'))}</Btn>
        <Btn big={isDisplayMode} tone="blue" disabled={k === 0} onClick={() => { setK(2); play(2) }}>{say(lang, t(lang, 'Clap', 'Tape', 'מחיאת כף'))}</Btn>
        {k > 0 && <Btn big={isDisplayMode} tone="slate" onClick={() => { setK(0); clear(); hush() }}>{say(lang, t(lang, 'Start over', 'Recommencer', 'מהתחלה'))}</Btn>}
      </div>
    </div>
  )
}
