// content/y7-math/U07_3/slice.jsx
// HALF OF A SLICE — the starter, worked one move a press, so the class says
// each move before it is shown. One slice of a pizza is left; the cat eats a
// part of it. What fraction of the WHOLE pizza is that?
//
//   start   one slice of 8 is left (the others are dashed: eaten before)
//   half    the slice is cut in two (an orange cut); the cat's half is teal
//   cut     every slice of the pizza is cut the same way
//   count   the small pieces are numbered round the pizza: 16 make the whole
//   times   "of" in the sum turns into ×
//   answer  the answer appears: 1/16
//
// The sum's answer stays "?" until the last press. Two sums: 1/2 of 1/8 (the
// starter) and 1/3 of 1/6. English, French and Hebrew (words.js); in Hebrew the
// "of" in the sum is של and the lines keep their left edge (svgText).
import { useState } from 'react'
import { ChevronRight, Undo2, RotateCcw, SkipForward } from 'lucide-react'
import { Btn, Frac, FONT, INK, KEY, MUTED, RULE, TEAL, GREEN_DARK, GREEN_T, SHADE, CRUST, CHEESE, SAUCE } from '../U07_1a/parts.jsx'
import { NB } from './frac.js'
import { t, svgText, say } from './words.js'

const CX = 290
const CY = 268
const R = 200
const rad = (deg) => (deg * Math.PI) / 180
const r1 = (v) => Math.round(v * 10) / 10
const pt = (r, deg) => `${r1(CX + r * Math.cos(rad(deg)))} ${r1(CY + r * Math.sin(rad(deg)))}`
const wedge = (r, a0, a1) => `M ${CX} ${CY} L ${pt(r, a0)} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${pt(r, a1)} Z`

const SUMS = [{ d: 8, m: 2 }, { d: 6, m: 3 }]
const MOVES = ['start', 'half', 'cut', 'count', 'times', 'answer']

function buttonFor(move, m, lang) {
  if (move === 'half') return m === 2 ? t(lang, 'Take half', 'Prends la moitié', 'קחו חצי') : t(lang, 'Take a third', 'Prends le tiers', 'קחו שליש')
  if (move === 'cut') return t(lang, 'Cut every slice', 'Coupe chaque part', 'חתכו כל חתיכה')
  if (move === 'count') return t(lang, 'Count the pieces', 'Compte les morceaux', 'ספרו את החלקים')
  if (move === 'times') return t(lang, 'Of means ×', '«' + NB + 'of' + NB + '» = ×', 'של = ×')
  return t(lang, 'The answer', 'La réponse', 'התשובה')
}

function Pizza({ d, m, k }) {
  const P = d * m
  const step = 360 / P
  const half = k >= 1
  const cutAll = k >= 2
  const counted = k >= 3
  const subs = []
  for (let j = 0; j < P; j += 1) {
    const a0 = -90 + j * step
    const a1 = a0 + step
    const mid = (a0 + a1) / 2
    const mine = j < m // the slice that is left
    if (!mine) {
      subs.push(<path key={j} d={wedge(R, a0, a1)} fill="#f6f7f8" />)
    } else if (half && j === 0) {
      subs.push(<path key={j} d={wedge(R, a0, a1)} fill={SHADE} />)
    } else {
      subs.push(
        <g key={j}>
          <path d={wedge(R, a0, a1)} fill={CRUST} />
          <path d={wedge(R * 0.86, a0 + 0.6, a1 - 0.6)} fill={CHEESE} />
          <circle cx={r1(CX + R * 0.62 * Math.cos(rad(mid)))} cy={r1(CY + R * 0.62 * Math.sin(rad(mid)))} r="9" fill={SAUCE} />
        </g>,
      )
    }
  }
  const sliceStep = 360 / d
  const lines = []
  // the slices that were eaten before: dashed
  for (let s = 0; s < d; s += 1) {
    const a = -90 + s * sliceStep
    const solid = s === 0 || s === 1
    lines.push(
      <line key={`s${s}`} x1={CX} y1={CY} x2={r1(CX + R * Math.cos(rad(a)))} y2={r1(CY + R * Math.sin(rad(a)))}
        stroke={solid ? INK : '#9aa5b1'} strokeWidth={solid ? 5 : 2.5} strokeDasharray={solid ? undefined : '7 6'} strokeLinecap="round" />,
    )
  }
  // the new cuts: orange
  for (let j = 0; j < P; j += 1) {
    if (j % m === 0) continue
    if (!cutAll && j >= m) continue
    if (!half) continue
    const a = -90 + j * step
    lines.push(
      <line key={`c${j}`} x1={CX} y1={CY} x2={r1(CX + R * Math.cos(rad(a)))} y2={r1(CY + R * Math.sin(rad(a)))}
        stroke={KEY} strokeWidth="4" strokeLinecap="round" />,
    )
  }
  return (
    <g>
      {subs}
      <circle cx={CX} cy={CY} r={R} fill="none" stroke="#9aa5b1" strokeWidth="2.5" strokeDasharray="7 6" />
      <path d={`M ${pt(R, -90)} A ${R} ${R} 0 0 1 ${pt(R, -90 + sliceStep)}`} fill="none" stroke={INK} strokeWidth="5" />
      {lines}
      {counted && Array.from({ length: P }, (_, j) => {
        const mid = -90 + (j + 0.5) * step
        return (
          <text key={`n${j}`} x={r1(CX + (R + 28) * Math.cos(rad(mid)))} y={r1(CY + (R + 28) * Math.sin(rad(mid)) + 9)}
            fontFamily={FONT} fontSize="26" fontWeight="900" fill={j === 0 ? TEAL : MUTED} textAnchor="middle">{j + 1}</text>
        )
      })}
    </g>
  )
}

export function HalfSlice({ lang = 'en', isDisplayMode = false }) {
  const [si, setSi] = useState(0)
  const [k, setK] = useState(0)
  const big = isDisplayMode
  const { d, m } = SUMS[si]
  const P = d * m
  const last = MOVES.length - 1
  const done = k === last
  const reset = (n) => { setSi(n); setK(0) }

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />
          <text x="1476" y="44" fontFamily={FONT} fontSize="24" fontWeight="800" fill={MUTED} {...svgText(lang, 'end')}>{t(lang, `Sum ${si + 1} of ${SUMS.length}`, `Calcul ${si + 1} sur ${SUMS.length}`, `תרגיל ${si + 1} מתוך ${SUMS.length}`)}</text>

          <Pizza d={d} m={m} k={k} />

          {/* the sum */}
          <Frac x={690} y={140} top={1} bottom={m} size={70} fill={TEAL} />
          {k >= 4
            ? <text x="790" y="164" fontFamily={FONT} fontSize="76" fontWeight="900" fill={KEY} textAnchor="middle">×</text>
            : <text x="790" y="158" fontFamily={FONT} fontSize="56" fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{t(lang, 'of', 'of', 'של')}</text>}
          <Frac x={890} y={140} top={1} bottom={d} size={70} fill={INK} />
          <text x="990" y="162" fontFamily={FONT} fontSize="76" fontWeight="900" fill={INK} textAnchor="middle">=</text>
          {done ? (
            <g>
              <rect x="1036" y="50" width="148" height="176" rx="16" fill={GREEN_T} stroke={GREEN_DARK} strokeWidth="4" />
              <Frac x={1110} y={140} top={1} bottom={P} size={70} fill={GREEN_DARK} />
            </g>
          ) : (
            <text x="1110" y="168" fontFamily={FONT} fontSize="96" fontWeight="900" fill={RULE} textAnchor="middle">?</text>
          )}

          {/* what has happened so far */}
          <text x="620" y="300" fontFamily={FONT} fontSize="34" fontWeight="800" fill={INK} {...svgText(lang)}>{t(lang, `The pizza has ${d} slices. 1 is left.`, `La pizza a ${d} parts. Il en reste 1.`, `לפיצה יש ${d} חתיכות. נשארה 1.`)}</text>
          {k >= 1 && (
            <text x="620" y="358" fontFamily={FONT} fontSize="34" fontWeight="900" fill={TEAL} {...svgText(lang)}>
              {m === 2 ? t(lang, 'The cat eats half of it.', 'Le chat en mange la moitié.', 'החתול אוכל חצי ממנה.') : t(lang, 'The cat eats a third of it.', 'Le chat en mange le tiers.', 'החתול אוכל שליש ממנה.')}
            </text>
          )}
          {k >= 3 && (
            <text x="620" y="416" fontFamily={FONT} fontSize="34" fontWeight="800" fill={INK} {...svgText(lang)}>{t(lang, `${P} pieces make the whole pizza.`, `${P} morceaux font toute la pizza.`, `${P} חלקים יוצרים את כל הפיצה.`)}</text>
          )}
          {done && (
            <text x="620" y="474" fontFamily={FONT} fontSize="34" fontWeight="900" fill={GREEN_DARK} {...svgText(lang)}>{t(lang, `The cat eats 1 piece of ${P}.`, `Le chat mange 1 morceau sur ${P}.`, `החתול אוכל חלק 1 מתוך ${P}.`)}</text>
          )}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="slate" icon={Undo2} disabled={k === 0} onClick={() => setK((v) => Math.max(0, v - 1))}>{say(lang, t(lang, 'Back', 'Retour', 'אחורה'))}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={done} onClick={() => setK((v) => Math.min(last, v + 1))}>
          {say(lang, done ? t(lang, 'Done', 'Fini', 'סיום') : buttonFor(MOVES[k + 1], m, lang))}
        </Btn>
        <Btn big={big} tone="blue" icon={SkipForward} disabled={si === SUMS.length - 1} onClick={() => reset(si + 1)}>{say(lang, t(lang, 'Next sum', 'Calcul suivant', 'התרגיל הבא'))}</Btn>
        <Btn big={big} tone="teal" icon={RotateCcw} disabled={k === 0 && si === 0} onClick={() => reset(0)}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>
      </div>
    </div>
  )
}
