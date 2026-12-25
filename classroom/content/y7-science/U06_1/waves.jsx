// content/y7-science/U06_1/waves.jsx
// TWO WAVES SIDE BY SIDE, with real sounds from the computer (sound.js).
//
//   TwoWaves mode="loud"    Loud or Quiet? (slide 11). One scale, one middle line.
//                           Play the quiet sound: its wave appears. "Draw the loud
//                           wave first." Play the loud sound: its wave appears
//                           beside it. Then the amplitude, small and big.
//   TwoWaves mode="pitch"   High or Low? (slide 13). Low: 3 waves. High: 9 waves,
//                           the same height. Then count them.
//   WhichWave               the game (slide 15): four waves A to D; the computer
//                           plays one; the class shows the letter.
//
// The notes are 220 Hz and 660 Hz (three times as many waves) and 330 Hz for
// loudness. Quiet is a fifth of loud. sound.js turns high notes down a little so
// a change of pitch does not also sound like a change of loudness.
import { useEffect, useRef, useState } from 'react'
import { Play, Ruler, Hash, RotateCcw, Ear, Check, ChevronRight, Shuffle } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { FONT, INK, MUTED } from './art.js'
import { t, say, svgText, fit } from './words.js'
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
    { name: ['Quiet', 'Faible', 'שקט'], hz: 330, vol: 0.2, amp: 46, turns: 4, play: ['Play the quiet sound', 'Jouer le son faible', 'משמיעים את הצליל השקט'], tag: ['small amplitude', 'petite amplitude', 'משרעת קטנה'] },
    { name: ['Loud', 'Fort', 'חזק'], hz: 330, vol: 1, amp: 150, turns: 4, play: ['Play the loud sound', 'Jouer le son fort', 'משמיעים את הצליל החזק'], tag: ['big amplitude', 'grande amplitude', 'משרעת גדולה'] },
  ],
  pitch: [
    { name: ['Low', 'Grave', 'נמוך'], hz: 220, vol: 0.7, amp: 120, turns: 3, play: ['Play the low sound', 'Jouer le son grave', 'משמיעים את הצליל הנמוך'], tag: ['3 waves', '3 ondes', '3 גלים'] },
    { name: ['High', 'Aigu', 'גבוה'], hz: 660, vol: 0.7, amp: 120, turns: 9, play: ['Play the high sound', 'Jouer le son aigu', 'משמיעים את הצליל הגבוה'], tag: ['9 waves', '9 ondes', '9 גלים'] },
  ],
}
const pick = (lang, three) => t(lang, three[0], three[1], three[2])

const PW = 700 // one panel
const PH = 372
const PY = 86
const MID = PY + PH / 2
const GX = 30 // the graph starts this far into the panel
const GW = PW - 2 * GX
const px = (i) => 30 + i * (PW + 40)

function Panel({ lang, i, side, shown, measure, empty, n }) {
  const x = px(i)
  const color = i ? ORANGE : BLUE
  const firstTop = GW / side.turns / 4 // where the first top is
  return (
    <g>
      <text x={x + PW / 2} y={PY - 22} fontFamily={FONT} fontSize="52" fontWeight="bold" fill={color} {...svgText(lang, 'middle')}>{pick(lang, side.name)}</text>
      <rect x={x} y={PY} width={PW} height={PH} rx="20" fill="#fff" stroke={shown ? color : '#cbd5e1'} strokeWidth="5" />
      {[-150, -100, -50, 50, 100, 150].map((d) => <line key={d} x1={x + 16} x2={x + PW - 16} y1={MID + d} y2={MID + d} stroke="#e7edf3" strokeWidth="2" />)}
      <line x1={x + 16} x2={x + PW - 16} y1={MID} y2={MID} stroke={MUTED} strokeWidth="3" strokeDasharray="12 9" />
      {shown && (
        <path key={n} d={wavePath(x + GX, MID, GW, side.amp, side.turns)} fill="none" stroke={color} strokeWidth="9" strokeLinejoin="round" strokeLinecap="round"
          pathLength="1" style={{ strokeDasharray: 1, strokeDashoffset: 0, animation: 'u061-wave 1.4s ease-out' }} />
      )}
      {shown && measure === 'amp' && (
        <g>
          <line x1={x + GX + firstTop} x2={x + GX + firstTop} y1={MID} y2={MID - side.amp + 14} stroke={AMP} strokeWidth="7" />
          <path d={`M ${x + GX + firstTop - 14} ${MID - side.amp + 22} L ${x + GX + firstTop} ${MID - side.amp} L ${x + GX + firstTop + 14} ${MID - side.amp + 22} Z`} fill={AMP} />
          <rect x={x + PW / 2 - 170} y={PY + PH + 8} width="340" height="50" rx="12" fill={AMP} />
          <text x={x + PW / 2} y={PY + PH + 45} fontFamily={FONT} fontSize="36" fontWeight="bold" fill="#fff" {...svgText(lang, 'middle')}>{pick(lang, side.tag)}</text>
        </g>
      )}
      {shown && measure === 'count' && (
        <g>
          {Array.from({ length: side.turns }, (_, k) => (
            <text key={k} x={x + GX + firstTop + (k * GW) / side.turns} y={MID - side.amp - 18} fontFamily={FONT} fontSize={side.turns > 5 ? 30 : 40} fontWeight="bold" fill={INK} textAnchor="middle">{k + 1}</text>
          ))}
          <rect x={x + PW / 2 - 110} y={PY + PH + 8} width="220" height="50" rx="12" fill={color} />
          <text x={x + PW / 2} y={PY + PH + 45} fontFamily={FONT} fontSize="36" fontWeight="bold" fill="#fff" {...svgText(lang, 'middle')}>{pick(lang, side.tag)}</text>
        </g>
      )}
      {empty && (
        <text x={x + PW / 2} y={MID - 50} fontFamily={FONT} fontSize={fit(empty, PW - 70, 48, lang === 'he' ? 0.5 : 0.56)} fontWeight="bold" fill="#5c2483" {...svgText(lang, 'middle')}>
          {empty}
        </text>
      )}
    </g>
  )
}

export function TwoWaves({ lang = 'en', isDisplayMode: big = false, mode = 'loud' }) {
  const sides = SIDES[mode]
  const [step, setStep] = useState(0) // 0 nothing · 1 first shown · 2 both · 3 measured
  const [n, setN] = useState([0, 0])
  useEffect(() => () => silence(), [])
  const play = (i) => {
    const s = sides[i]
    beep({ hz: s.hz, amp: s.vol, ms: 1800 })
    setN((m) => m.map((v, k) => (k === i ? v + 1 : v)))
    setStep((k) => Math.max(k, i + 1))
  }
  const draw = mode === 'loud'
    ? t(lang, 'Draw the loud wave first.', 'Dessine d’abord l’onde forte.', 'ציירו קודם את הגל החזק.')
    : t(lang, 'Draw the high wave first.', 'Dessine d’abord l’onde aiguë.', 'ציירו קודם את הגל הגבוה.')
  const ask = mode === 'loud'
    ? t(lang, 'What is different?', 'Qu’est-ce qui change ?', 'מה שונה?')
    : t(lang, 'Count the waves.', 'Compte les ondes.', 'ספרו את הגלים.')

  return (
    <div className="flex h-full w-full flex-col gap-3 select-none">
      <div className="relative min-h-0 flex-1">
        <svg viewBox="0 0 1500 520" className="absolute inset-0 h-full w-full" role="img" aria-label={ask}>
          <style>{'@keyframes u061-wave { from { stroke-dashoffset: 1 } to { stroke-dashoffset: 0 } }'}</style>
          <Panel lang={lang} i={0} side={sides[0]} shown={step >= 1} n={n[0]} measure={step >= 3 && (mode === 'loud' ? 'amp' : 'count')} />
          <Panel lang={lang} i={1} side={sides[1]} shown={step >= 2} n={n[1]} measure={step >= 3 && (mode === 'loud' ? 'amp' : 'count')} empty={step === 1 ? draw : null} />
        </svg>
      </div>
      <div className="flex shrink-0 flex-wrap items-center justify-center gap-3">
        {step === 0 && <Btn big={big} tone="blue" icon={Play} onClick={() => play(0)}>{say(lang, pick(lang, sides[0].play))}</Btn>}
        {step === 1 && <Btn big={big} tone="orange" icon={Play} onClick={() => play(1)}>{say(lang, pick(lang, sides[1].play))}</Btn>}
        {step === 2 && (mode === 'loud'
          ? <Btn big={big} tone="purple" icon={Ruler} onClick={() => setStep(3)}>{say(lang, t(lang, 'Measure the amplitude', 'Mesurer l’amplitude', 'מודדים את המשרעת'))}</Btn>
          : <Btn big={big} tone="purple" icon={Hash} onClick={() => setStep(3)}>{say(lang, t(lang, 'Count the waves', 'Compter les ondes', 'סופרים את הגלים'))}</Btn>)}
        {step >= 2 && (
          <>
            <Btn big={big} tone="blue" icon={Play} onClick={() => play(0)}>{say(lang, pick(lang, sides[0].name))}</Btn>
            <Btn big={big} tone="orange" icon={Play} onClick={() => play(1)}>{say(lang, pick(lang, sides[1].name))}</Btn>
          </>
        )}
        {step >= 1 && <Btn big={big} tone="slate" icon={RotateCcw} onClick={() => setStep(0)}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מהתחלה'))}</Btn>}
      </div>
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
const CH = 400
const cx = (i) => 18 + i * (CW + 22)

export function WhichWave({ lang = 'en', isDisplayMode: big = false }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const [lit, setLit] = useState(null) // the card that is playing in "Hear all four"
  const [secret, setSecret] = useState(null)
  const [told, setTold] = useState(false)
  const [round, setRound] = useState(0)
  const run = useRef(0)
  useEffect(() => () => { run.current += 1; silence() }, [])

  const hearAll = async () => {
    const me = ++run.current
    setSecret(null); setTold(false)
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
    <div className="flex h-full w-full flex-col gap-3 select-none">
      <div className="relative min-h-0 flex-1">
        <svg viewBox="0 0 1500 470" className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'Four waves, A to D', 'Quatre ondes, de A à D', 'ארבעה גלים, A עד D')}>
          {FOUR.map((w, i) => {
            const x = cx(i)
            const right = told && secret === i
            const dim = told && secret !== i
            const on = lit === i || right
            const mid = 64 + (CH - 64) / 2 - 10
            return (
              <g key={w.k} opacity={dim ? 0.25 : 1} style={{ transition: 'opacity .3s' }}>
                <rect x={x} y="10" width={CW} height={CH} rx="22" fill={on ? (right ? ANSWER_TINT : '#fff6d6') : '#fff'} stroke={right ? ANSWER : on ? '#e0a100' : '#cbd5e1'} strokeWidth={right ? 16 : on ? 10 : 4} />
                {right && <g className="animate-in fade-in zoom-in-50 duration-300" style={{ transformOrigin: `${x + CW - 52}px 62px` }}><circle cx={x + CW - 52} cy="62" r="36" fill={ANSWER} /><path d={`M ${x + CW - 69} 63 l 12 13 l 23 -27`} fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" /></g>}
                <text x={x + 30} y="84" fontFamily={FONT} fontSize="70" fontWeight="bold" fill={right ? ANSWER : INK}>{w.k}</text>
                <line x1={x + 18} x2={x + CW - 18} y1={mid} y2={mid} stroke={MUTED} strokeWidth="3" strokeDasharray="10 8" />
                <path d={wavePath(x + 26, mid, CW - 52, w.amp, w.turns)} fill="none" stroke={w.amp > 50 ? ORANGE : BLUE} strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" />
                <text x={x + CW / 2} y={CH - 14} fontFamily={FONT} fontSize="34" fontWeight="bold" fill={right ? ANSWER : MUTED} {...svgText(lang, 'middle')}>{pick(lang, w.words)}</text>
              </g>
            )
          })}
        </svg>
      </div>
      <div className="flex shrink-0 flex-wrap items-center justify-center gap-3">
        {round > 0 && (
          <span key={told ? 'a' : 'q'} dir={rtl} className={`flex items-center gap-[0.4em] rounded-xl px-5 py-2 font-black ${told ? `animate-in fade-in zoom-in-75 bg-[#3d7a1c] text-white duration-300 ${big ? 'text-[clamp(1.4rem,2.7vw,3.4rem)]' : 'text-3xl'}` : `bg-[#e3f3f7] text-[#00566b] ${big ? 'text-[clamp(1.1rem,2vw,2.3rem)]' : 'text-xl'}`}`}>
            {told && <Check className="h-[1em] w-[1em] shrink-0" strokeWidth={4} />}
            {told
              ? t(lang, `It was ${FOUR[secret].k}!`, `C’était ${FOUR[secret].k} !`, `זה היה ${FOUR[secret].k}!`)
              : t(lang, `Round ${round}: which letter?`, `Manche ${round} : quelle lettre ?`, `סבב ${round}: איזו אות?`)}
          </span>
        )}
        <Btn big={big} tone="blue" icon={Ear} onClick={hearAll}>{say(lang, t(lang, 'Hear all four', 'Écouter les quatre', 'שומעים את כל הארבעה'))}</Btn>
        {(secret == null || told) && <Btn big={big} tone="orange" icon={round ? ChevronRight : Shuffle} onClick={mystery}>{say(lang, round ? t(lang, 'Next sound', 'Son suivant', 'הצליל הבא') : t(lang, 'Play a mystery sound', 'Jouer un son mystère', 'משמיעים צליל מסתורי'))}</Btn>}
        {secret != null && !told && (
          <>
            <Btn big={big} tone="blue" icon={Play} onClick={again}>{say(lang, t(lang, 'Again', 'Encore', 'שוב'))}</Btn>
            <Btn big={big} tone="green" icon={Check} onClick={() => setTold(true)}>{say(lang, t(lang, 'Show the answer', 'Voir la réponse', 'הצגת התשובה'))}</Btn>
          </>
        )}
      </div>
    </div>
  )
}
