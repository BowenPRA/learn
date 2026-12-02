// content/y7-math/U07_4/cups.jsx
// HOW MANY CUPS? — the starter, one cup a press, so the class says what happens
// before each press: how much is left in the jug, and how many cups so far.
// Mr Bowen has 3/4 of a litre of cà phê sữa đá in a 1 litre jug. One cup
// holds 1/8 of a litre. How many cups can he fill?
//
//   start   the jug, 3/4 full; ticks every 1/8 L; the sum 3/4 ÷ 1/8 = ?
//   pour    one cup a press: the jug's level drops by one cup and a numbered
//           cup appears; the label beside the level says what is left
//   count   the answer appears in the sum: 6 cups fit
//
// Sum 2 is 3/4 ÷ 1/2: one full cup, then the last cup is only half full, so
// 1 1/2 cups. The sum's answer stays "?" until the last press, and no empty
// cups are drawn ahead, so nothing gives the count away. English, French and
// Hebrew (words.js); the sum and the jug stay left to right.
import { useState } from 'react'
import { ChevronRight, Undo2, RotateCcw, SkipForward } from 'lucide-react'
import { Btn, Frac, Mixed, FONT, INK, KEY, MUTED, RULE, GREEN_DARK, GREEN_T } from '../U07_1a/parts.jsx'
import { mixedWidth } from '../U07_1a/measure.js'
import { NB, F, gcd, simplest } from './frac.js'
import { t, svgText, say, ltr } from './words.js'

const COFFEE = '#7a4a2a'
const CREAM = '#f3e3c8'
const GLASS = '#f4f8fb'

// have ÷ cup, both in litres; den is the jug's ticks (1/den L)
const SUMS = [
  { have: F(3, 4), cup: F(1, 8), den: 8 },
  { have: F(3, 4), cup: F(1, 2), den: 4 },
]

// the jug: 1 litre from y = BOTTOM up to y = TOP
const JX = 80
const JW = 220
const TOP = 80
const BOTTOM = 476
const level = (u, den) => BOTTOM - ((BOTTOM - TOP) * u) / den

// the cups: up to six in a row
const SLOT0 = 430
const SLOT = 172
const CUP_BASE = 470
const CUP_H = 150

function Cup({ cx, full }) {
  const tw = 120
  const bw = 88
  const top = CUP_BASE - CUP_H
  const wid = (y) => bw + ((tw - bw) * (CUP_BASE - y)) / CUP_H
  const glass = `${cx - tw / 2},${top} ${cx + tw / 2},${top} ${cx + bw / 2},${CUP_BASE} ${cx - bw / 2},${CUP_BASE}`
  const lvl = CUP_BASE - CUP_H * 0.86 * full
  const wl = wid(lvl)
  const cl = CUP_BASE - 24
  const wc = wid(cl)
  return (
    <g>
      <polygon points={glass} fill={GLASS} />
      <polygon points={`${cx - wl / 2 + 4},${lvl} ${cx + wl / 2 - 4},${lvl} ${cx + bw / 2 - 4},${CUP_BASE - 4} ${cx - bw / 2 + 4},${CUP_BASE - 4}`} fill={COFFEE} />
      <polygon points={`${cx - wc / 2 + 4},${cl} ${cx + wc / 2 - 4},${cl} ${cx + bw / 2 - 4},${CUP_BASE - 4} ${cx - bw / 2 + 4},${CUP_BASE - 4}`} fill={CREAM} />
      <polygon points={glass} fill="none" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
    </g>
  )
}

export function HowManyCups({ lang = 'en', isDisplayMode = false }) {
  const [si, setSi] = useState(0)
  const [k, setK] = useState(0)
  const big = isDisplayMode
  const { have, cup, den } = SUMS[si]
  const haveU = (have.n * den) / have.d // the coffee, in ticks
  const cupU = (cup.n * den) / cup.d // one cup, in ticks
  const pours = Math.ceil(haveU / cupU)
  const last = pours + 1
  const done = k === last
  const poured = Math.min(k, pours)
  const leftU = Math.max(0, haveU - poured * cupU)
  const left = simplest(F(leftU, den))
  const partial = haveU % cupU !== 0 && poured === pours // the last cup is not full
  const lastPart = simplest(F(haveU - (pours - 1) * cupU, cupU)) // how full the last cup is
  const whole = Math.floor(haveU / cupU)
  const reset = (n) => { setSi(n); setK(0) }

  // the answer: a whole number of cups, or a mixed number
  const aTop = (haveU % cupU) / gcd(haveU % cupU, cupU)
  const aBot = cupU / gcd(haveU % cupU, cupU)
  const isWhole = haveU % cupU === 0
  const aw = isWhole ? 70 : mixedWidth(whole, aTop, aBot, 64)

  const cupsLine = isWhole
    ? t(lang, `${whole} cups fit.`, `${whole} tasses rentrent.`, `${whole} כוסות נכנסות.`)
    : t(lang, `${whole} ${aTop}/${aBot} cups fit.`, `${whole} ${aTop}/${aBot} tasses rentrent.`, `${ltr(`${whole} ${aTop}/${aBot}`)} כוסות נכנסות.`)

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />
          <text x="1476" y="44" fontFamily={FONT} fontSize="24" fontWeight="800" fill={MUTED} {...svgText(lang, 'end')}>{t(lang, `Sum ${si + 1} of ${SUMS.length}`, `Calcul ${si + 1} sur ${SUMS.length}`, `תרגיל ${si + 1} מתוך ${SUMS.length}`)}</text>

          {/* the jug: handle, coffee, glass, ticks */}
          <path d={`M ${JX} 150 C ${JX - 62} 150 ${JX - 62} 340 ${JX} 340`} fill="none" stroke={INK} strokeWidth="10" strokeLinecap="round" />
          <rect x={JX} y={TOP - 14} width={JW} height={BOTTOM - TOP + 18} rx="12" fill={GLASS} />
          {leftU > 0 && <rect x={JX + 5} y={level(leftU, den)} width={JW - 10} height={BOTTOM - level(leftU, den)} rx="6" fill={COFFEE} />}
          {Array.from({ length: den - 1 }, (_, j) => (
            <line key={j} x1={JX + JW - 34} y1={level(j + 1, den)} x2={JX + JW} y2={level(j + 1, den)} stroke={MUTED} strokeWidth="3" />
          ))}
          <line x1={JX + JW - 50} y1={TOP} x2={JX + JW} y2={TOP} stroke={INK} strokeWidth="4" />
          <rect x={JX} y={TOP - 14} width={JW} height={BOTTOM - TOP + 18} rx="12" fill="none" stroke={INK} strokeWidth="5" />
          <text x={JX + JW + 14} y={TOP + 10} fontFamily={FONT} fontSize="28" fontWeight="900" fill={MUTED} textAnchor="start">1 L</text>
          {leftU > 0 && leftU < den && (
            <g>
              <line x1={JX + JW} y1={level(leftU, den)} x2={JX + JW + 22} y2={level(leftU, den)} stroke={KEY} strokeWidth="4" />
              <Frac x={JX + JW + 50} y={level(leftU, den)} top={left.n} bottom={left.d} size={30} fill={KEY} />
              <text x={JX + JW + 72} y={level(leftU, den) + 10} fontFamily={FONT} fontSize="28" fontWeight="900" fill={KEY} textAnchor="start">L</text>
            </g>
          )}

          {/* the sum */}
          <Frac x={720} y={112} top={have.n} bottom={have.d} size={64} fill={INK} />
          <text x="810" y="136" fontFamily={FONT} fontSize="66" fontWeight="900" fill={INK} textAnchor="middle">÷</text>
          <Frac x={900} y={112} top={cup.n} bottom={cup.d} size={64} fill={COFFEE} />
          <text x="990" y="136" fontFamily={FONT} fontSize="66" fontWeight="900" fill={INK} textAnchor="middle">=</text>
          {done ? (
            <g>
              <rect x={1040} y="34" width={aw + 44} height="156" rx="16" fill={GREEN_T} stroke={GREEN_DARK} strokeWidth="4" />
              {isWhole
                ? <text x={1062 + aw / 2} y="146" fontFamily={FONT} fontSize="92" fontWeight="900" fill={GREEN_DARK} textAnchor="middle">{whole}</text>
                : <Mixed x={1062} y={112} whole={whole} top={aTop} bottom={aBot} size={64} fill={GREEN_DARK} />}
            </g>
          ) : (
            <text x="1080" y="146" fontFamily={FONT} fontSize="92" fontWeight="900" fill={RULE} textAnchor="middle">?</text>
          )}

          {/* what is happening */}
          <text x={SLOT0} y="238" fontFamily={FONT} fontSize="30" fontWeight="800" fill={INK} {...svgText(lang)}>
            {t(lang, `Mr Bowen has ${have.n}/${have.d} L. One cup holds ${cup.n}/${cup.d} L.`, `M. Bowen a ${have.n}/${have.d} L. Une tasse contient ${cup.n}/${cup.d} L.`, `למר בואן יש ${ltr(`${have.n}/${have.d}`)} ליטר. בכוס אחת יש ${ltr(`${cup.n}/${cup.d}`)} ליטר.`)}
          </text>
          <text x={SLOT0} y="284" fontFamily={FONT} fontSize="30" fontWeight="900" fill={done ? GREEN_DARK : partial ? KEY : MUTED} {...svgText(lang)}>
            {done
              ? cupsLine
              : partial
                ? t(lang, 'The last cup is only half full.', 'La dernière tasse n’est qu’à moitié pleine.', 'הכוס האחרונה מלאה רק עד חציה.')
                : t(lang, 'How many cups can he fill?', 'Combien de tasses peut-il remplir' + NB + '?', 'כמה כוסות הוא יכול למלא?')}
          </text>

          {/* the cups poured so far, numbered */}
          {Array.from({ length: poured }, (_, i) => {
            const cx = SLOT0 + SLOT * (i + 0.5)
            const isLast = partial && i === pours - 1
            return (
              <g key={i}>
                <Cup cx={cx} full={isLast ? lastPart.n / lastPart.d : 1} />
                <text x={cx} y="510" fontFamily={FONT} fontSize="30" fontWeight="900" fill={isLast ? KEY : COFFEE} textAnchor="middle">
                  {isLast ? `${lastPart.n}/${lastPart.d}` : i + 1}
                </text>
              </g>
            )
          })}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="slate" icon={Undo2} disabled={k === 0} onClick={() => setK((v) => Math.max(0, v - 1))}>{say(lang, t(lang, 'Back', 'Retour', 'אחורה'))}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={done} onClick={() => setK((v) => Math.min(last, v + 1))}>
          {say(lang, done ? t(lang, 'Done', 'Fini', 'סיום') : k < pours ? t(lang, 'Pour a cup', 'Verse une tasse', 'מזגו כוס') : t(lang, 'Count the cups', 'Compte les tasses', 'ספרו את הכוסות'))}
        </Btn>
        <Btn big={big} tone="blue" icon={SkipForward} disabled={si === SUMS.length - 1} onClick={() => reset(si + 1)}>{say(lang, t(lang, 'Next sum', 'Calcul suivant', 'התרגיל הבא'))}</Btn>
        <Btn big={big} tone="teal" icon={RotateCcw} disabled={k === 0 && si === 0} onClick={() => reset(0)}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>
      </div>
    </div>
  )
}
