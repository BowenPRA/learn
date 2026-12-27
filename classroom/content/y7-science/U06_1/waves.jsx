// content/y7-science/U06_1/waves.jsx
// TWO WAVES SIDE BY SIDE, with real sounds from the computer (sound.js).
//
//   TwoWaves mode="loud"    Loud or Quiet? (slide 11). One scale, one middle line.
//                           Listen: the computer draws the quiet sound. Guess: draw the
//                           loud wave. Then hear and see it. What is different, what is the
//                           same? Then the height is measured, and gets its name, once and
//                           big: the amplitude.
//   TwoWaves mode="pitch"   High or Low? (slide 13). Low: 3 waves. High: 9 waves,
//                           the same height. Then count them.
//   WhichWave               the game (slide 15): four waves A to D; the computer
//                           plays one; the class shows the letter. The words (quiet, low)
//                           come only with the answer: before it, they read the wave.
//
// Each graph names its two directions: "push" up the side, "time" along the bottom. A top is
// one push of the air (slide 5); the air itself does not go up and down.
//
// The notes are 220 Hz and 660 Hz (three times as many waves) and 330 Hz for
// loudness. Quiet is a fifth of loud. sound.js turns high notes down a little so
// a change of pitch does not also sound like a change of loudness.
import { useEffect, useRef, useState } from 'react'
import { Play, Ruler, Hash, RotateCcw, Ear, Check, Shuffle } from 'lucide-react'
import { Steps, Line } from './steps.jsx'
import { useUpright } from './upright.js'
import { FONT, INK, MUTED } from './art.js'
import { t, svgText, fit } from './words.js'
import { beep, silence } from './sound.js'
import { ANSWER, ANSWER_TINT } from '../../../src/lib/answers.js'

const BLUE = '#1a5fa8'
const ORANGE = '#c25e12'
const AMP = '#d83a2e'
const n1 = (v) => v.toFixed(1)

/** A wave as an SVG path: `turns` waves across w, height amp, starting at the middle line. */
const wavePath = (x, y, w, amp, turns) => {
  const pts = []
  for (let i = 0; i <= w; i += 2) pts.push(`${n1(x + i)} ${n1(y - amp * Math.sin((2 * Math.PI * turns * i) / w))}`)
  return `M ${pts.join(' L ')}`
}

const SIDES = {
  loud: [
    { name: ['Quiet', 'Faible', 'שקט'], hz: 330, vol: 0.2, amp: 46, turns: 4, play: ['Play the quiet sound', 'Jouer le son faible', 'משמיעים את הצליל השקט'] },
    { name: ['Loud', 'Fort', 'חזק'], hz: 330, vol: 1, amp: 150, turns: 4, play: ['Play the loud sound', 'Jouer le son fort', 'משמיעים את הצליל החזק'] },
  ],
  pitch: [
    { name: ['Low', 'Grave', 'נמוך'], hz: 220, vol: 0.7, amp: 120, turns: 3, play: ['Play the low sound', 'Jouer le son grave', 'משמיעים את הצליל הנמוך'], tag: ['3 waves', '3 ondes', '3 גלים'] },
    { name: ['High', 'Aigu', 'גבוה'], hz: 660, vol: 0.7, amp: 120, turns: 9, play: ['Play the high sound', 'Jouer le son aigu', 'משמיעים את הצליל הגבוה'], tag: ['9 waves', '9 ondes', '9 גלים'] },
  ],
}
const pick = (lang, three) => t(lang, three[0], three[1], three[2])

const PW = 700 // one panel
const PH = 400
const PY = 72
const MID = PY + PH / 2
const GX = 30 // the graph starts this far into the panel
const GW = PW - 2 * GX
const px = (i) => 46 + i * (PW + 46)
const VH = 546 // the panels, and a line of words under them
const DROP = PH + 138 // on a phone, how far the second graph stands under the first
const AXIS = '#475569'

/** The names of a graph's two directions: "push" up its left side, "time" along the bottom, inside it. */
function Axes({ lang, x }) {
  const time = t(lang, 'time', 'temps', 'זמן')
  return (
    <g fontFamily={FONT} fontSize="28" fontWeight="bold" fill={AXIS}>
      <g transform={`translate(${x - 13} ${MID}) rotate(-90)`}>
        <text x="-24" y="0" {...svgText(lang, 'middle')}>{t(lang, 'push', 'poussée', 'דחיפה')}</text>
        <path d="M 40 -9 H 84 m -14 -11 l 16 11 l -16 11" fill="none" stroke={AXIS} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <text x={x + PW - 84} y={PY + PH - 14} {...svgText(lang, 'end')}>{time}</text>
      <path d={`M ${x + PW - 70} ${PY + PH - 23} h 44 m -14 -11 l 16 11 l -16 11`} fill="none" stroke={AXIS} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}

function Panel({ lang, i, side, shown, measure, empty, n }) {
  const x = px(i)
  const color = i ? ORANGE : BLUE
  const one = GW / side.turns // one wave
  const top = (k) => x + GX + one * (k + 0.25) // where its tops are
  const between = x + GX + one * 0.75 // the white gap after the first top
  return (
    <g>
      <text x={x + PW / 2} y={PY - 20} fontFamily={FONT} fontSize="52" fontWeight="bold" fill={color} {...svgText(lang, 'middle')}>{pick(lang, side.name)}</text>
      <rect x={x} y={PY} width={PW} height={PH} rx="20" fill="#fff" stroke={shown ? color : '#cbd5e1'} strokeWidth="5" />
      {[-150, -100, -50, 50, 100, 150].map((d) => <line key={d} x1={x + 16} x2={x + PW - 16} y1={MID + d} y2={MID + d} stroke="#e7edf3" strokeWidth="2" />)}
      <line x1={x + 16} x2={x + PW - 16} y1={MID} y2={MID} stroke={MUTED} strokeWidth="3" strokeDasharray="12 9" />
      <Axes lang={lang} x={x} />
      {shown && (
        <path key={n} d={wavePath(x + GX, MID, GW, side.amp, side.turns)} fill="none" stroke={color} strokeWidth="9" strokeLinejoin="round" strokeLinecap="round"
          pathLength="1" style={{ strokeDasharray: 1, strokeDashoffset: 0, animation: 'u061-wave 1.4s ease-out' }} />
      )}
      {shown && measure === 'amp' && (
        <g className="animate-in fade-in duration-300">
          <line x1={top(0) - 20} x2={top(1) + 20} y1={MID - side.amp} y2={MID - side.amp} stroke={AMP} strokeWidth="5" strokeDasharray="4 10" strokeLinecap="round" />
          <line x1={between} x2={between} y1={MID} y2={MID - side.amp + 20} stroke={AMP} strokeWidth="10" />
          <path d={`M ${between - 18} ${MID - side.amp + 28} L ${between} ${MID - side.amp + 2} L ${between + 18} ${MID - side.amp + 28} Z`} fill={AMP} />
        </g>
      )}
      {shown && measure === 'count' && (
        <g>
          {Array.from({ length: side.turns }, (_, k) => (
            <text key={k} x={top(k)} y={MID - side.amp - 18} fontFamily={FONT} fontSize={side.turns > 5 ? 34 : 44} fontWeight="bold" fill={INK} textAnchor="middle">{k + 1}</text>
          ))}
          <rect x={x + PW / 2 - 110} y={PY + PH + 12} width="220" height="54" rx="12" fill={color} />
          <text x={x + PW / 2} y={PY + PH + 52} fontFamily={FONT} fontSize="40" fontWeight="bold" fill="#fff" {...svgText(lang, 'middle')}>{pick(lang, side.tag)}</text>
        </g>
      )}
      {empty && empty.split('|').map((line, k) => (
        <text key={line} x={x + PW / 2} y={MID - 78 + k * 60} fontFamily={FONT} fontSize={Math.min(...empty.split('|').map((l) => fit(l, PW - 60, 50, lang === 'he' ? 0.5 : 0.56)))} fontWeight="bold" fill="#5c2483" stroke="#fff" strokeWidth="14" strokeLinejoin="round" paintOrder="stroke" {...svgText(lang, 'middle')}>
          {line}
        </text>
      ))}
    </g>
  )
}

export function TwoWaves({ lang = 'en', isDisplayMode: big = false, mode = 'loud' }) {
  const sides = SIDES[mode]
  const [step, setStep] = useState(0) // 0 nothing · 1 first shown · 2 both · 3 measured
  const [n, setN] = useState([0, 0])
  const [ref, tall] = useUpright() // a phone held upright: one graph under the other
  useEffect(() => () => silence(), [])
  const play = (i) => {
    const s = sides[i]
    beep({ hz: s.hz, amp: s.vol, ms: 1800 })
    setN((m) => m.map((v, k) => (k === i ? v + 1 : v)))
    setStep((k) => Math.max(k, i + 1))
  }
  const loud = mode === 'loud'
  const listen = loud
    ? t(lang, 'Listen.|The computer draws the sound.', 'Écoute.|L’ordinateur dessine le son.', 'הקשיבו.|המחשב מצייר את הקול.')
    : t(lang, 'Listen. Then hum it.', 'Écoute. Puis fredonne-le.', 'הקשיבו. אחר כך זמזמו אותו.')
  const guess = loud
    ? t(lang, 'Guess! Draw the loud wave|on your whiteboard.', 'Devine ! Dessine l’onde forte|sur ton ardoise.', 'נחשו! ציירו את הגל החזק|על הלוח המחיק.')
    : t(lang, 'Guess! Draw the high wave|on your whiteboard.', 'Devine ! Dessine l’onde aiguë|sur ton ardoise.', 'נחשו! ציירו את הגל הגבוה|על הלוח המחיק.')
  const ask = t(lang, 'What is different? What is the same?', 'Qu’est-ce qui change ? Qu’est-ce qui reste pareil ?', 'מה שונה? מה אותו דבר?')
  const named = t(lang, 'From the middle to the top: the amplitude', 'Du milieu au sommet : l’amplitude', 'מהאמצע עד הפסגה: המשרעת (amplitude)')
  const measure = step >= 3 && (loud ? 'amp' : 'count')

  return (
    <div className="flex h-full w-full flex-col gap-[1.6%] select-none">
      <div ref={ref} className="relative min-h-0 flex-1">
        <svg viewBox={tall ? `0 0 766 ${VH + DROP}` : `0 0 1500 ${VH}`} className="absolute inset-0 h-full w-full rounded-2xl dark:bg-white" role="img" aria-label={t(lang, 'Two waves, side by side', 'Deux ondes, côte à côte', 'שני גלים, זה ליד זה')}>
          <style>{'@keyframes u061-wave { from { stroke-dashoffset: 1 } to { stroke-dashoffset: 0 } }'}</style>
          <Panel lang={lang} i={0} side={sides[0]} shown={step >= 1} n={n[0]} measure={measure} empty={step === 0 ? listen : null} />
          <g transform={tall ? `translate(${px(0) - px(1)} ${DROP})` : undefined}>
            <Panel lang={lang} i={1} side={sides[1]} shown={step >= 2} n={n[1]} measure={measure} empty={step === 1 ? guess : null} />
          </g>
          {step === 2 && <text x={tall ? 396 : 750} y={PY + PH + 53 + (tall ? DROP : 0)} fontFamily={FONT} fontSize={fit(ask, tall ? 740 : 1400, 46, 0.54)} fontWeight="bold" fill="#5c2483" {...svgText(lang, 'middle')}>{ask}</text>}
          {step === 3 && loud && <text x={tall ? 396 : 750} y={PY + PH + 54 + (tall ? DROP : 0)} fontFamily={FONT} fontSize={fit(named, tall ? 740 : 1400, 50, 0.54)} fontWeight="bold" fill={AMP} {...svgText(lang, 'middle')}>{named}</text>}
        </svg>
      </div>
      <Steps lang={lang} big={big} steps={[
        { icon: Play, label: pick(lang, sides[0].play), onClick: () => play(0), next: step === 0 },
        { icon: Play, label: pick(lang, sides[1].play), onClick: () => play(1), next: step === 1, off: step === 0 },
        loud
          ? { icon: Ruler, label: t(lang, 'Measure the height', 'Mesurer l’onde', 'מודדים את הגל'), onClick: () => setStep(3), next: step === 2, off: step < 2 }
          : { icon: Hash, label: t(lang, 'Count the waves', 'Compter les ondes', 'סופרים את הגלים'), onClick: () => setStep(3), next: step === 2, off: step < 2 },
        { icon: RotateCcw, label: t(lang, 'Start again', 'Recommencer', 'מהתחלה'), onClick: () => { silence(); setStep(0) }, off: step === 0 },
      ]} />
    </div>
  )
}

export const LoudOrQuiet = (p) => <TwoWaves {...p} mode="loud" />
export const HighOrLow = (p) => <TwoWaves {...p} mode="pitch" />

// ── Which wave? ────────────────────────────────────────────────────────────
const FOUR = [
  { k: 'A', hz: 220, vol: 0.2, amp: 34, turns: 2, words: ['quiet · low', 'faible · grave', 'שקט · נמוך'] },
  { k: 'B', hz: 220, vol: 1, amp: 112, turns: 2, words: ['loud · low', 'fort · grave', 'חזק · נמוך'] },
  { k: 'C', hz: 660, vol: 0.2, amp: 34, turns: 6, words: ['quiet · high', 'faible · aigu', 'שקט · גבוה'] },
  { k: 'D', hz: 660, vol: 1, amp: 112, turns: 6, words: ['loud · high', 'fort · aigu', 'חזק · גבוה'] },
]
const CW = 345
const CH = 420
const at = (i, tall) => (tall ? [18 + (i % 2) * (CW + 22), 10 + Math.floor(i / 2) * (CH + 22)] : [27 + i * (CW + 22), 10])

export function WhichWave({ lang = 'en', isDisplayMode: big = false }) {
  const [ref, tall] = useUpright() // a phone held upright: two rows of two
  const [lit, setLit] = useState(null) // the card that is playing in "Hear all four"
  const [secret, setSecret] = useState(null)
  const [told, setTold] = useState(false)
  const [round, setRound] = useState(0)
  const [heard, setHeard] = useState(false)
  const run = useRef(0)
  useEffect(() => () => { run.current += 1; silence() }, [])

  const hearAll = async () => {
    const me = ++run.current
    setSecret(null); setTold(false); setHeard(true)
    for (let i = 0; i < 4; i++) {
      if (run.current !== me) return
      setLit(i)
      await beep({ hz: FOUR[i].hz, amp: FOUR[i].vol, ms: 1300 })
      await new Promise((r) => setTimeout(r, 350))
    }
    if (run.current === me) setLit(null)
  }
  const mystery = () => {
    run.current += 1
    setLit(null)
    let k = Math.floor(Math.random() * 4)
    if (k === secret) k = (k + 1 + Math.floor(Math.random() * 3)) % 4
    setSecret(k); setTold(false); setRound((r) => r + 1)
    beep({ hz: FOUR[k].hz, amp: FOUR[k].vol, ms: 1600 })
  }
  const again = () => beep({ hz: FOUR[secret].hz, amp: FOUR[secret].vol, ms: 1600 })

  return (
    <div className="flex h-full w-full flex-col gap-[1.4%] select-none">
      <div ref={ref} className="relative min-h-0 flex-1">
        <svg viewBox={tall ? `0 0 748 ${2 * CH + 42}` : `0 0 1500 ${CH + 20}`} className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'Four waves, A to D', 'Quatre ondes, de A à D', 'ארבעה גלים, A עד D')}>
          {FOUR.map((w, i) => {
            const [x, y] = at(i, tall)
            const right = told && secret === i
            const dim = told && secret !== i
            const on = lit === i || right
            const mid = y + 218
            return (
              <g key={w.k} opacity={dim ? 0.25 : 1} style={{ transition: 'opacity .3s' }}>
                <rect x={x} y={y} width={CW} height={CH} rx="22" fill={on ? (right ? ANSWER_TINT : '#fff6d6') : '#fff'} stroke={right ? ANSWER : on ? '#e0a100' : '#cbd5e1'} strokeWidth={right ? 16 : on ? 10 : 4} />
                {right && <g className="animate-in fade-in zoom-in-50 duration-300" style={{ transformOrigin: `${x + CW - 52}px ${y + 52}px` }}><circle cx={x + CW - 52} cy={y + 52} r="36" fill={ANSWER} /><path d={`M ${x + CW - 69} ${y + 53} l 12 13 l 23 -27`} fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" /></g>}
                <text x={x + 30} y={y + 74} fontFamily={FONT} fontSize="70" fontWeight="bold" fill={right ? ANSWER : INK}>{w.k}</text>
                <line x1={x + 18} x2={x + CW - 18} y1={mid} y2={mid} stroke={MUTED} strokeWidth="3" strokeDasharray="10 8" />
                <path d={wavePath(x + 26, mid, CW - 52, w.amp, w.turns)} fill="none" stroke="#5c2483" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" />
                {right && <text x={x + CW / 2} y={y + CH - 20} fontFamily={FONT} fontSize="46" fontWeight="bold" fill={ANSWER} {...svgText(lang, 'middle')}>{pick(lang, w.words)}</text>}
              </g>
            )
          })}
        </svg>
      </div>
      <Line lang={lang} big={big} answer={told} id={`${round}${told}`}>
        {told
          ? t(lang, `It was ${FOUR[secret].k}!`, `C’était ${FOUR[secret].k} !`, `זה היה ${FOUR[secret].k}!`)
          : secret != null
            ? t(lang, `Sound ${round}: which letter?`, `Son ${round} : quelle lettre ?`, `צליל ${round}: איזו אות?`)
            : t(lang, 'Which two are loud? Which two are high?', 'Quelles sont les deux fortes ? Les deux aiguës ?', 'אילו שניים חזקים? אילו שניים גבוהים?')}
      </Line>
      <Steps lang={lang} big={big} steps={[
        { icon: Ear, label: t(lang, 'Hear all four', 'Écouter les quatre', 'שומעים את כל הארבעה'), onClick: hearAll, next: !heard && !round },
        { icon: Shuffle, label: t(lang, 'Play a mystery sound', 'Jouer un son mystère', 'משמיעים צליל מסתורי'), onClick: mystery, next: (heard || round > 0) && (secret == null || told), off: secret != null && !told },
        { icon: Play, label: t(lang, 'Hear it again', 'Réécouter', 'שומעים שוב'), onClick: again, off: secret == null },
        { icon: Check, label: t(lang, 'Show the answer', 'Voir la réponse', 'הצגת התשובה'), onClick: () => setTold(true), next: secret != null && !told, answer: true, off: secret == null },
      ]} />
    </div>
  )
}
