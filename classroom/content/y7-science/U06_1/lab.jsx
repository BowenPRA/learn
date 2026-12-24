// content/y7-science/U06_1/lab.jsx
// THE SOUND LAB — the classroom speakers play a real tone while its wave is
// drawn (Mr Bowen, 23 December 2026: "demonstrate pitch and amplitude using the
// sound in my computer"). Three slides, one screen:
//
//   LoudLab    Louder / Quieter only. The pitch never moves.
//   PitchLab   Higher / Lower only. The loudness never moves.
//   MatchWave  all four buttons. An orange dashed wave is the target; the class
//              calls out what to press until the two waves are the same.
//
// THE SCREEN shows one hundredth of a second, true to the note: 220 Hz draws
// 2.2 waves, 660 Hz draws 6.6. The wave slides along slowly so that it looks
// alive; the speaker's cone moves with it, slowed down so that an eye can follow.
// After a press the wave before it stays behind in grey, so the class can say
// what changed. Every sound comes from sound.js.
import { useEffect, useState } from 'react'
import { Play, Square, Volume1, Volume2, ArrowUp, ArrowDown, ChevronRight, RotateCcw } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { INK, TEAL, BLUE, GREEN, MUTED, KEY, FONT, PURPLE, speaker } from './art.js'
import { t, svgText, say, fit } from './words.js'
import { toneOn, toneOff, silence, beep } from './sound.js'
import { useClock } from './clock.js'

const HZ = [220, 330, 440, 660, 880]
const AMP = [0.12, 0.3, 0.5, 0.74, 1]
const LEFT = 392
const RIGHT = 1230
const MID = 250
const TALL = 168

/** The wave of a note across the screen: y = amp × sin, over 1/100 second. */
function wavePath(hz, amp, shift = 0) {
  const pts = []
  for (let x = LEFT + 6; x <= RIGHT - 6; x += 3) {
    const time = ((x - LEFT) / (RIGHT - LEFT)) * 0.01
    pts.push(`${x} ${(MID - amp * TALL * Math.sin(2 * Math.PI * hz * time - shift)).toFixed(1)}`)
  }
  return `M ${pts.join(' L ')}`
}

const Pic = ({ svg }) => <g dangerouslySetInnerHTML={{ __html: svg }} />

function Meter({ x, label, level, color, lang }) {
  return (
    <g>
      <text x={x + 45} y="58" fontFamily={FONT} fontSize={fit(label, 118, 26)} fontWeight="900" fill={color} {...svgText(lang, 'middle')}>{label}</text>
      {AMP.map((_, i) => (
        <rect key={i} x={x} y={390 - i * 78} width="90" height="62" rx="10" fill={i <= level ? color : '#eef2f5'} stroke={i <= level ? color : '#cbd5e1'} strokeWidth="3" />
      ))}
    </g>
  )
}

/** The speaker, the screen with its wave, and the two meters. */
function Stage({ lang, on, hz, amp, before, target, matched, banner, bannerColor = MUTED, showLoud = true, showPitch = true }) {
  const time = useClock(on)
  const shift = time * 2.4
  const push = on ? Math.sin(time * (7 + HZ.indexOf(hz) * 4.5)) * (3 + amp * 13) : 0
  const loud = t(lang, 'Loudness', 'Intensité', 'עוצמה')
  const pitch = t(lang, 'Pitch', 'Hauteur', 'גובה')
  return (
    <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
      <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />
      <Pic svg={speaker(184, MID, 1.22, push)} />
      {on && [0, 1, 2].map((i) => (
        <path key={i} d={`M ${290 + i * 26} ${MID - 46 - i * 22} q ${20 + i * 6} ${46 + i * 22} 0 ${92 + i * 44}`} fill="none" stroke={KEY} strokeWidth={3 + amp * 6} strokeLinecap="round" opacity={0.25 + 0.65 * Math.max(0, Math.sin(time * 9 - i * 1.3))} />
      ))}
      <rect x={LEFT} y="50" width={RIGHT - LEFT} height="400" rx="18" fill={matched ? '#eef8e6' : '#f2f8fb'} stroke={matched ? GREEN : TEAL} strokeWidth={matched ? 7 : 4} />
      {[1, 2, 3].map((i) => <line key={i} x1={LEFT + 10} x2={RIGHT - 10} y1={50 + i * 100} y2={50 + i * 100} stroke="#d6e4ec" strokeWidth="2" />)}
      {[1, 2, 3, 4, 5, 6, 7].map((i) => <line key={i} y1="58" y2="442" x1={LEFT + (i * (RIGHT - LEFT)) / 8} x2={LEFT + (i * (RIGHT - LEFT)) / 8} stroke="#d6e4ec" strokeWidth="2" />)}
      <line x1={LEFT + 6} x2={RIGHT - 6} y1={MID} y2={MID} stroke="#9fb6c4" strokeWidth="3" />
      {before && <path d={wavePath(before.hz, before.amp)} fill="none" stroke="#9aa5b1" strokeWidth="5" strokeDasharray="4 12" strokeLinecap="round" />}
      {target && <path d={wavePath(target.hz, target.amp)} fill="none" stroke={KEY} strokeWidth="8" strokeDasharray="18 14" />}
      {on && <path d={wavePath(hz, amp, target ? 0 : shift)} fill="none" stroke={matched ? GREEN : BLUE} strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" />}
      {showLoud && <Meter x={1258} label={loud} level={on ? AMP.indexOf(amp) : -1} color={TEAL} lang={lang} />}
      {showPitch && <Meter x={showLoud ? 1386 : 1320} label={pitch} level={on ? HZ.indexOf(hz) : -1} color={PURPLE} lang={lang} />}
      <text x="811" y="496" fontFamily={FONT} fontSize={fit(banner, 1000, 32)} fontWeight="900" fill={bannerColor} {...svgText(lang, 'middle')}>{banner}</text>
    </svg>
  )
}

const Shell = ({ stage, children }) => (
  <div className="w-full h-full flex flex-col gap-3 select-none">
    <div className="flex-1 min-h-0 w-full">{stage}</div>
    <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">{children}</div>
  </div>
)

/** A tone the class can start, stop and change by one step. */
function useTone(startHz, startAmp) {
  const [on, setOn] = useState(false)
  const [p, setP] = useState(startHz)
  const [a, setA] = useState(startAmp)
  const [before, setBefore] = useState(null)
  useEffect(() => silence, [])
  useEffect(() => {
    if (on) toneOn({ hz: HZ[p], amp: AMP[a] })
    else toneOff()
  }, [on, p, a])
  const move = (dp, da) => {
    setBefore({ hz: HZ[p], amp: AMP[a] })
    setP(p + dp)
    setA(a + da)
  }
  return { on, p, a, before, hz: HZ[p], amp: AMP[a], move, setBefore, setP, setA, toggle: () => { setOn(!on); setBefore(null) } }
}

const playWord = (lang, on) => say(lang, on ? t(lang, 'Stop', 'Arrêter', 'עצירה') : t(lang, 'Play', 'Écouter', 'השמעה'))

/** Louder or quieter: the wave gets taller or shorter, and nothing else moves. */
export function LoudLab({ lang = 'en', isDisplayMode: big = false }) {
  const s = useTone(2, 2)
  const said = !s.on
    ? t(lang, 'Press Play. Watch the speaker and the wave.', 'Clique sur Écouter. Regarde le haut-parleur et l’onde.', 'לחצו על השמעה. הסתכלו על הרמקול ועל הגל.')
    : !s.before
      ? t(lang, 'If it gets louder, what will the wave do? Show me with your hand.', 'Si le son est plus fort, que fera l’onde ? Montre avec ta main.', 'אם הצליל יתחזק, מה יעשה הגל? הראו עם היד.')
      : s.amp > s.before.amp
        ? t(lang, 'Louder: the wave is taller. The speaker moves more.', 'Plus fort : l’onde est plus haute. Le haut-parleur bouge plus.', 'חזק יותר: הגל גבוה יותר. הרמקול זז יותר.')
        : t(lang, 'Quieter: the wave is shorter. The speaker moves less.', 'Moins fort : l’onde est moins haute. Le haut-parleur bouge moins.', 'שקט יותר: הגל נמוך יותר. הרמקול זז פחות.')
  return (
    <Shell stage={<Stage lang={lang} {...s} banner={said} bannerColor={s.before ? TEAL : MUTED} showPitch={false} />}>
      <Btn big={big} tone="green" icon={s.on ? Square : Play} onClick={s.toggle}>{playWord(lang, s.on)}</Btn>
      <Btn big={big} tone="slate" icon={Volume1} disabled={!s.on || s.a === 0} onClick={() => s.move(0, -1)}>{say(lang, t(lang, 'Quieter', 'Moins fort', 'שקט יותר'))}</Btn>
      <Btn big={big} tone="orange" icon={Volume2} disabled={!s.on || s.a === 4} onClick={() => s.move(0, 1)}>{say(lang, t(lang, 'Louder', 'Plus fort', 'חזק יותר'))}</Btn>
    </Shell>
  )
}

/** Higher or lower: more waves or fewer on the screen, all the same height. */
export function PitchLab({ lang = 'en', isDisplayMode: big = false }) {
  const s = useTone(1, 3)
  const said = !s.on
    ? t(lang, 'Press Play. Hum the same note.', 'Clique sur Écouter. Chante la même note.', 'לחצו על השמעה. זמזמו את אותו הצליל.')
    : !s.before
      ? t(lang, 'If it gets higher, what will the wave do? Draw it in the air.', 'Si le son est plus aigu, que fera l’onde ? Dessine-la dans l’air.', 'אם הצליל יהיה גבוה יותר, מה יעשה הגל? ציירו באוויר.')
      : s.hz > s.before.hz
        ? t(lang, 'Higher: more waves, closer together. The speaker moves faster.', 'Plus aigu : plus d’ondes, plus serrées. Le haut-parleur bouge plus vite.', 'גבוה יותר: יותר גלים, צפופים יותר. הרמקול זז מהר יותר.')
        : t(lang, 'Lower: fewer waves, further apart. The speaker moves slower.', 'Plus grave : moins d’ondes, plus espacées. Le haut-parleur bouge moins vite.', 'נמוך יותר: פחות גלים, רחוקים יותר. הרמקול זז לאט יותר.')
  return (
    <Shell stage={<Stage lang={lang} {...s} banner={said} bannerColor={s.before ? PURPLE : MUTED} showLoud={false} />}>
      <Btn big={big} tone="green" icon={s.on ? Square : Play} onClick={s.toggle}>{playWord(lang, s.on)}</Btn>
      <Btn big={big} tone="slate" icon={ArrowDown} disabled={!s.on || s.p === 0} onClick={() => s.move(-1, 0)}>{say(lang, t(lang, 'Lower', 'Plus grave', 'נמוך יותר'))}</Btn>
      <Btn big={big} tone="purple" icon={ArrowUp} disabled={!s.on || s.p === 4} onClick={() => s.move(1, 0)}>{say(lang, t(lang, 'Higher', 'Plus aigu', 'גבוה יותר'))}</Btn>
    </Shell>
  )
}

// Four targets, as [pitch, loudness] steps, and where the class starts from.
const TARGETS = [
  { goal: [2, 4], from: [2, 1] }, // louder only
  { goal: [4, 2], from: [1, 2] }, // higher only
  { goal: [0, 3], from: [2, 1] }, // lower and louder
  { goal: [3, 0], from: [1, 3] }, // higher and quieter
]

/** Match the wave: call out what to press until the blue wave sits on the orange one. */
export function MatchWave({ lang = 'en', isDisplayMode: big = false }) {
  const [n, setN] = useState(0)
  const { goal } = TARGETS[n]
  const s = useTone(TARGETS[0].from[0], TARGETS[0].from[1])
  const matched = s.p === goal[0] && s.a === goal[1]
  const target = { hz: HZ[goal[0]], amp: AMP[goal[1]] }
  const go = (k) => { setN(k); s.setP(TARGETS[k].from[0]); s.setA(TARGETS[k].from[1]); s.setBefore(null) }
  const said = matched
    ? t(lang, 'The waves match!', 'Les ondes sont identiques !', 'הגלים זהים!')
    : t(lang, `Wave ${n + 1} of 4. Make the blue wave the same as the orange one.`, `Onde ${n + 1} sur 4. Rends l’onde bleue identique à l’onde orange.`, `גל ${n + 1} מתוך 4. עשו שהגל הכחול יהיה זהה לגל הכתום.`)
  const off = !s.on || matched
  return (
    <Shell stage={<Stage lang={lang} {...s} before={null} target={target} matched={s.on && matched} banner={s.on ? said : t(lang, 'The orange wave is the target. Press Play.', 'L’onde orange est la cible. Clique sur Écouter.', 'הגל הכתום הוא המטרה. לחצו על השמעה.')} bannerColor={s.on && matched ? GREEN : INK} />}>
      <Btn big={big} tone="green" icon={s.on ? Square : Play} onClick={s.toggle}>{playWord(lang, s.on)}</Btn>
      <Btn big={big} tone="slate" icon={Volume1} disabled={off || s.a === 0} onClick={() => s.move(0, -1)}>{say(lang, t(lang, 'Quieter', 'Moins fort', 'שקט יותר'))}</Btn>
      <Btn big={big} tone="orange" icon={Volume2} disabled={off || s.a === 4} onClick={() => s.move(0, 1)}>{say(lang, t(lang, 'Louder', 'Plus fort', 'חזק יותר'))}</Btn>
      <Btn big={big} tone="slate" icon={ArrowDown} disabled={off || s.p === 0} onClick={() => s.move(-1, 0)}>{say(lang, t(lang, 'Lower', 'Plus grave', 'נמוך יותר'))}</Btn>
      <Btn big={big} tone="purple" icon={ArrowUp} disabled={off || s.p === 4} onClick={() => s.move(1, 0)}>{say(lang, t(lang, 'Higher', 'Plus aigu', 'גבוה יותר'))}</Btn>
      {n < 3
        ? <Btn big={big} tone="teal" icon={ChevronRight} disabled={!matched} onClick={() => go(n + 1)}>{say(lang, t(lang, 'Next', 'Suivant', 'הבא'))}</Btn>
        : <Btn big={big} tone="teal" icon={RotateCcw} disabled={!matched} onClick={() => go(0)}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>}
    </Shell>
  )
}

/* ── the listening game ───────────────────────────────────────────────── */

// Two sounds a round, as [pitch, loudness] steps. The class stands: arms UP if
// the pitch changed, arms OUT if the loudness changed. The traps: a high
// quiet sound after a low loud one (both changed: arms up AND out, a Y), and
// two sounds that are the same (arms down).
const ROUNDS = [
  { one: [1, 3], two: [4, 3], what: 'pitch' },
  { one: [2, 1], two: [2, 4], what: 'loud' },
  { one: [4, 3], two: [1, 3], what: 'pitch' },
  { one: [2, 3], two: [2, 3], what: 'same' },
  { one: [3, 4], two: [3, 1], what: 'loud' },
  { one: [0, 4], two: [4, 1], what: 'both' },
  { one: [1, 4], two: [0, 4], what: 'pitch' },
]

const small = (hz, amp, x, w, color) => {
  const pts = []
  for (let i = 0; i <= w - 40; i += 3) pts.push(`${x + 20 + i} ${(190 - amp * 104 * Math.sin((2 * Math.PI * hz * 0.01 * i) / (w - 40))).toFixed(1)}`)
  return <path d={`M ${pts.join(' L ')}`} fill="none" stroke={color} strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
}

/** A stick person showing one answer with their arms. */
function Pose({ x, kind, lit, label, lang }) {
  const arms = { pitch: 'M 0 -40 L -26 -96 M 0 -40 L 26 -96', loud: 'M 0 -40 H -58 M 0 -40 H 58', both: 'M 0 -40 L -52 -84 M 0 -40 L 52 -84', same: 'M 0 -40 L -18 10 M 0 -40 L 18 10' }[kind]
  const ink = lit ? '#ffffff' : INK
  return (
    <g>
      <rect x={x} y="330" width="340" height="124" rx="16" fill={lit ? GREEN : '#f7fafc'} stroke={lit ? GREEN : '#cbd5e1'} strokeWidth="4" />
      <g transform={`translate(${x + 72} 420) scale(0.82)`} stroke={ink} strokeWidth="9" strokeLinecap="round" fill="none">
        <circle cx="0" cy="-66" r="15" fill={lit ? GREEN : '#f7fafc'} />
        <path d={`M 0 -50 V 0 M 0 0 L -15 34 M 0 0 L 15 34 ${arms}`} />
      </g>
      <text x={x + 232} y="403" fontFamily={FONT} fontSize={fit(label, 196, 32)} fontWeight="900" fill={ink} {...svgText(lang, 'middle')}>{label}</text>
    </g>
  )
}

/** What changed? Listen to two sounds and answer with your arms. */
export function WhatChanged({ lang = 'en', isDisplayMode: big = false }) {
  const [n, setN] = useState(0)
  const [shown, setShown] = useState(false)
  const [now, setNow] = useState(0) // which sound is playing: 0 none, 1, 2
  const [heard, setHeard] = useState(false)
  const r = ROUNDS[n]
  useEffect(() => silence, [])
  const listen = async () => {
    setHeard(true)
    setNow(1)
    await beep({ hz: HZ[r.one[0]], amp: AMP[r.one[1]], ms: 1100 })
    setNow(0)
    await new Promise((done) => setTimeout(done, 450))
    setNow(2)
    await beep({ hz: HZ[r.two[0]], amp: AMP[r.two[1]], ms: 1100 })
    setNow(0)
  }
  const next = () => { setN(n === ROUNDS.length - 1 ? 0 : n + 1); setShown(false); setHeard(false) }
  const KINDS = [
    ['pitch', t(lang, 'the pitch', 'la hauteur', 'הגובה')],
    ['loud', t(lang, 'the loudness', 'l’intensité', 'העוצמה')],
    ['both', t(lang, 'both', 'les deux', 'שניהם')],
    ['same', t(lang, 'nothing', 'rien', 'שום דבר')],
  ]
  const box = (k, x, note) => (
    <g>
      <rect x={x} y="60" width="700" height="260" rx="18" fill={now === k ? '#fff4e6' : '#f2f8fb'} stroke={now === k ? KEY : TEAL} strokeWidth={now === k ? 8 : 4} />
      {shown
        ? small(HZ[note[0]], AMP[note[1]], x, 700, k === 1 ? BLUE : PURPLE)
        : <text x={x + 350} y="228" fontFamily={FONT} fontSize="120" fontWeight="900" fill={now === k ? KEY : '#c3d3dd'} textAnchor="middle">{now === k ? '♪' : '?'}</text>}
      <circle cx={x + 40} cy="98" r="24" fill={k === 1 ? BLUE : PURPLE} />
      <text x={x + 40} y="108" fontFamily={FONT} fontSize="28" fontWeight="900" fill="#ffffff" textAnchor="middle">{k}</text>
    </g>
  )
  const line = t(lang, 'What changed from sound 1 to sound 2? 3, 2, 1: show it with your arms!', 'Qu’est-ce qui a changé entre le son 1 et le son 2 ? 3, 2, 1 : montre avec tes bras !', 'מה השתנה מצליל 1 לצליל 2? 3, 2, 1: הראו עם הידיים!')
  return (
    <Shell stage={(
      <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
        <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />
        <text x="1470" y="42" fontFamily={FONT} fontSize="26" fontWeight="800" fill={MUTED} {...svgText(lang, 'end')}>{t(lang, `Round ${n + 1} of ${ROUNDS.length}`, `Manche ${n + 1} sur ${ROUNDS.length}`, `סיבוב ${n + 1} מתוך ${ROUNDS.length}`)}</text>
        {box(1, 30, r.one)}
        {box(2, 770, r.two)}
        {KINDS.map(([kind, label], i) => <Pose key={kind} x={30 + i * 367} kind={kind} label={label} lang={lang} lit={shown && r.what === kind} />)}
        <text x="750" y="500" fontFamily={FONT} fontSize={fit(line, 1420, 30)} fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{line}</text>
      </svg>
    )}>
      <Btn big={big} tone="orange" icon={Play} disabled={now !== 0} onClick={listen}>{say(lang, heard ? t(lang, 'Listen again', 'Réécouter', 'שמיעה חוזרת') : t(lang, 'Listen', 'Écouter', 'האזנה'))}</Btn>
      <Btn big={big} tone="teal" disabled={shown || !heard || now !== 0} onClick={() => setShown(true)}>{say(lang, t(lang, 'Show the waves', 'Voir les ondes', 'הצגת הגלים'))}</Btn>
      <Btn big={big} tone="purple" icon={n === ROUNDS.length - 1 ? RotateCcw : ChevronRight} disabled={!shown} onClick={next}>{say(lang, n === ROUNDS.length - 1 ? t(lang, 'Start again', 'Recommencer', 'מההתחלה') : t(lang, 'Next round', 'Manche suivante', 'לסיבוב הבא'))}</Btn>
    </Shell>
  )
}
