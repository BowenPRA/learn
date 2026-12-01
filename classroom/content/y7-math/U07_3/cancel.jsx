// content/y7-math/U07_3/cancel.jsx
// CROSS IT OUT and SHARE A FACTOR — cross-cancelling, one move a press, so the
// class says each move before it is shown (Mr Bowen, 30 November 2026: "start
// by showing an example where we have perfect canceling … 2/3 times 1/2 where
// both 2's cancel out … then a more general showing of cross-canceling,
// something where there's factors in a number … 6/7 times 2/9").
//
//   start     the sum; the answer is "?"
//   pair      a top and the OTHER fraction's bottom are ringed in orange,
//             joined by a dashed diagonal (the cross)
//   cross     both are struck through and the new numbers written small in
//             orange: above a top, below a bottom (a number ÷ itself is 1)
//   (pair and cross again when a second pair cancels)
//   multiply  what is left, tops × tops and bottoms × bottoms: the answer
//   long      the long way under it: multiply first, then cancel. Same answer.
//
// Two wrappers: CrossItOut (the same number on a top and a bottom) and
// ShareAFactor (a common factor: one number in the other, then 6 and 9, then
// two pairs). The answer stays "?" until the multiply press, and no button
// names the number the class is predicting. The × has a white halo, so the
// dashed diagonals pass behind it (1 December 2026).
//
// English, French and Hebrew (words.js); Hebrew keeps its maths left to right
// (ltr). On the long-way row the label and "Same answer." swap sides in Hebrew,
// so the label is read first.
import { useState } from 'react'
import { ChevronRight, Undo2, RotateCcw, SkipForward } from 'lucide-react'
import { Btn, Frac, FONT, INK, KEY, MUTED, RULE, GREEN_DARK, GREEN_T, ORANGE_T } from '../U07_1a/parts.jsx'
import { fracWidth } from '../U07_1a/measure.js'
import { NB, F, gcd, times, simplest } from './frac.js'
import { t, svgText, say, ltr } from './words.js'

const GREY = '#9aa5b1'
const SIZE = 110
const BAR = 236
const XS = [330, 670] // the two fractions
const X_TIMES = 500
const X_EQ = 850
const X_ANS = 1030
const TOP_MID = BAR - SIZE * 0.22 - SIZE * 0.36 // the middle of a top digit
const BOT_MID = BAR + SIZE * 0.86 - SIZE * 0.36 // the middle of a bottom digit

// A pair: the top of fraction `t` (0 or 1) and the bottom of the other, ÷ g.
const SAME = [
  { a: F(2, 3), b: F(1, 2), pairs: [{ t: 0, g: 2 }] },
  { a: F(4, 5), b: F(1, 4), pairs: [{ t: 0, g: 4 }] },
  { a: F(3, 7), b: F(7, 8), pairs: [{ t: 1, g: 7 }] },
]
const FACTOR = [
  { a: F(6, 7), b: F(2, 9), pairs: [{ t: 0, g: 3 }] },
  { a: F(3, 10), b: F(5, 7), pairs: [{ t: 1, g: 5 }] },
  { a: F(8, 9), b: F(3, 10), pairs: [{ t: 0, g: 2 }, { t: 1, g: 3 }] },
]

const movesOf = (sum) => ['start', ...sum.pairs.flatMap(() => ['pair', 'cross']), 'multiply', 'long']

/** The numbers after the first `crossed` pairs are cancelled: { tops: [..], bottoms: [..] }. */
function after(sum, crossed) {
  const tops = [sum.a.n, sum.b.n]
  const bottoms = [sum.a.d, sum.b.d]
  sum.pairs.slice(0, crossed).forEach(({ t: ti, g }) => {
    tops[ti] /= g
    bottoms[1 - ti] /= g
  })
  return { tops, bottoms }
}

function buttonFor(move, nth, same, lang) {
  if (move === 'pair') return nth ? t(lang, 'Find another pair', 'Trouve une autre paire', 'מצאו זוג נוסף') : t(lang, 'Find the pair', 'Trouve la paire', 'מצאו את הזוג')
  if (move === 'cross') return same ? t(lang, 'Cross them out', 'Barre-les', 'מחקו אותם') : t(lang, 'Divide both', 'Divise les deux', 'חלקו את שניהם')
  if (move === 'multiply') return t(lang, 'Multiply', 'Multiplie', 'כפלו')
  return t(lang, 'The long way', 'La méthode longue', 'הדרך הארוכה')
}

function sentence(move, sum, pi, lang) {
  const p = sum.pairs[pi]
  const tops = [sum.a.n, sum.b.n]
  const bottoms = [sum.a.d, sum.b.d]
  const top = p ? tops[p.t] : 0
  const bottom = p ? bottoms[1 - p.t] : 0
  const same = p && top === bottom
  if (move === 'start') {
    return sum.pairs.every((q) => tops[q.t] === bottoms[1 - q.t])
      ? t(lang, 'Is a top the same as a bottom?', `Un nombre en haut est-il égal à un nombre en bas${NB}?`, 'יש מונה ששווה למכנה?')
      : t(lang, 'Can a top and a bottom be divided by the same number?', `Peut-on diviser un haut et un bas par le même nombre${NB}?`, 'אפשר לחלק מונה ומכנה באותו מספר?')
  }
  if (move === 'pair') {
    if (same) return t(lang, `A ${top} on top and a ${bottom} on the bottom.`, `Un ${top} en haut et un ${bottom} en bas.`, `${top} במונה ו-${bottom} במכנה.`)
    if (bottom % top === 0) return t(lang, `${top} goes into ${bottom}.`, `${top} va dans ${bottom}.`, `${bottom} מתחלק ב-${top}.`)
    if (top % bottom === 0) return t(lang, `${bottom} goes into ${top}.`, `${bottom} va dans ${top}.`, `${top} מתחלק ב-${bottom}.`)
    return t(lang, `${top} and ${bottom} are both in the ${p.g} times table.`, `${top} et ${bottom} sont tous les deux dans la table de ${p.g}.`,
      `${top} ו-${bottom} שניהם בלוח הכפל של ${p.g}.`)
  }
  if (move === 'cross') {
    if (same) return t(lang, `${top} ÷ ${top} = 1. Both become 1.`, `${top} ÷ ${top} = 1. Les deux deviennent 1.`, `${ltr(`${top} ÷ ${top} = 1`)}. שניהם נהיים 1.`)
    return t(lang, `Divide both by ${p.g}: ${top} ÷ ${p.g} = ${top / p.g} and ${bottom} ÷ ${p.g} = ${bottom / p.g}.`,
      `Divise les deux par ${p.g}${NB}: ${top} ÷ ${p.g} = ${top / p.g} et ${bottom} ÷ ${p.g} = ${bottom / p.g}.`,
      `חלקו את שניהם ב-${p.g}: ${ltr(`${top} ÷ ${p.g} = ${top / p.g}`)} ו-${ltr(`${bottom} ÷ ${p.g} = ${bottom / p.g}`)}.`)
  }
  const { tops: nt, bottoms: nb } = after(sum, sum.pairs.length)
  return t(lang, `Tops: ${nt[0]} × ${nt[1]} = ${nt[0] * nt[1]}. Bottoms: ${nb[0]} × ${nb[1]} = ${nb[0] * nb[1]}.`,
    `En haut${NB}: ${nt[0]} × ${nt[1]} = ${nt[0] * nt[1]}. En bas${NB}: ${nb[0]} × ${nb[1]} = ${nb[0] * nb[1]}.`,
    `מונים: ${ltr(`${nt[0]} × ${nt[1]} = ${nt[0] * nt[1]}`)}. מכנים: ${ltr(`${nb[0]} × ${nb[1]} = ${nb[0] * nb[1]}`)}.`)
}

const digitW = (v, size) => String(v).length * size * 0.62

/** One number of the sum: ringed, struck through, with its new value. */
function Digit({ x, y, mid, value, ringed, struck, now, above }) {
  const w = digitW(value, SIZE)
  return (
    <g>
      {ringed && !struck && <ellipse cx={x} cy={mid} rx={w / 2 + 30} ry={62} fill={ORANGE_T} stroke={KEY} strokeWidth="5" />}
      <text x={x} y={y} fontFamily={FONT} fontSize={SIZE} fontWeight="900" fill={struck ? GREY : INK} textAnchor="middle">{value}</text>
      {struck && (
        <g>
          <line x1={x - w / 2 - 10} y1={mid + 44} x2={x + w / 2 + 10} y2={mid - 44} stroke={KEY} strokeWidth="7" strokeLinecap="round" />
          <text x={x + w / 2 + 6} y={above ? mid - 66 : mid + 104} fontFamily={FONT} fontSize="62" fontWeight="900" fill={KEY} textAnchor="start">{now}</text>
        </g>
      )}
    </g>
  )
}

function Stepper({ sums, lang, isDisplayMode }) {
  const [si, setSi] = useState(0)
  const [k, setK] = useState(0)
  const big = isDisplayMode
  const he = lang === 'he'
  const sum = sums[si]
  const moves = movesOf(sum)
  const move = moves[k]
  const last = moves.length - 1
  const done = k === last
  const reset = (n) => { setSi(n); setK(0) }

  // how many pairs are found / crossed by move k
  const found = moves.slice(0, k + 1).filter((m) => m === 'pair').length
  const crossed = moves.slice(0, k + 1).filter((m) => m === 'cross').length
  const { tops, bottoms } = after(sum, crossed)
  const answered = k >= moves.indexOf('multiply')
  const ans = F(tops[0] * tops[1], bottoms[0] * bottoms[1])
  const nextMove = moves[k + 1]
  const nextNth = moves.slice(0, k + 2).filter((m) => m === 'pair').length - 1
  const same = sum.pairs.every((p) => [sum.a.n, sum.b.n][p.t] === [sum.a.d, sum.b.d][1 - p.t])
  // the pair the sentence talks about: the latest one found
  const pi = Math.max(0, found - 1)

  // ringed and struck numbers, by place
  const state = { top: [{}, {}], bottom: [{}, {}] }
  sum.pairs.forEach((p, i) => {
    if (i < found) { state.top[p.t].ringed = true; state.bottom[1 - p.t].ringed = true }
    if (i < crossed) {
      state.top[p.t].struck = true
      state.bottom[1 - p.t].struck = true
    }
  })
  const orig = { top: [sum.a.n, sum.b.n], bottom: [sum.a.d, sum.b.d] }

  // the long way: multiply first, then cancel
  const prod = times(sum.a, sum.b)
  const low = simplest(prod)
  const G = gcd(prod.n, prod.d)

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />
          <text x="1476" y="44" fontFamily={FONT} fontSize="24" fontWeight="800" fill={MUTED} {...svgText(lang, 'end')}>{t(lang, `Sum ${si + 1} of ${sums.length}`, `Calcul ${si + 1} sur ${sums.length}`, `תרגיל ${si + 1} מתוך ${sums.length}`)}</text>

          {/* the crosses: a dashed diagonal from each top to the other bottom */}
          {sum.pairs.slice(0, found).map((p, i) => {
            const x1 = XS[p.t]
            const x2 = XS[1 - p.t]
            const dx = x2 - x1
            const dy = BOT_MID - TOP_MID
            const len = Math.hypot(dx, dy)
            const cut = 78
            return (
              <line key={i} x1={x1 + (dx / len) * cut} y1={TOP_MID + (dy / len) * cut} x2={x2 - (dx / len) * cut} y2={BOT_MID - (dy / len) * cut}
                stroke={KEY} strokeWidth="5" strokeDasharray="12 9" strokeLinecap="round" />
            )
          })}

          {/* the sum */}
          {[0, 1].map((f) => {
            const w = fracWidth(orig.top[f], orig.bottom[f], SIZE)
            return (
              <g key={f}>
                <Digit x={XS[f]} y={BAR - SIZE * 0.22} mid={TOP_MID} value={orig.top[f]} {...state.top[f]} now={tops[f]} above />
                <line x1={XS[f] - w / 2} y1={BAR} x2={XS[f] + w / 2} y2={BAR} stroke={INK} strokeWidth={SIZE / 14} strokeLinecap="round" />
                <Digit x={XS[f]} y={BAR + SIZE * 0.86} mid={BOT_MID} value={orig.bottom[f]} {...state.bottom[f]} now={bottoms[f]} />
              </g>
            )
          })}
          <text x={X_TIMES} y={BAR + 34} fontFamily={FONT} fontSize="96" fontWeight="900" fill={INK} textAnchor="middle"
            stroke="#ffffff" strokeWidth="18" strokeLinejoin="round" paintOrder="stroke">×</text>
          <text x={X_EQ} y={BAR + 34} fontFamily={FONT} fontSize="96" fontWeight="900" fill={INK} textAnchor="middle">=</text>
          {answered ? (
            <g>
              <rect x={X_ANS - 95} y={BAR - 115} width="190" height="230" rx="18" fill={GREEN_T} stroke={GREEN_DARK} strokeWidth="5" />
              <Frac x={X_ANS} y={BAR} top={ans.n} bottom={ans.d} size={SIZE} fill={GREEN_DARK} />
            </g>
          ) : (
            <text x={X_ANS} y={BAR + 40} fontFamily={FONT} fontSize="130" fontWeight="900" fill={RULE} textAnchor="middle">?</text>
          )}

          {/* one sentence for the move, or the long way */}
          {move === 'long' ? (
            <g>
              <text x={he ? 1215 : 560} y="478" fontFamily={FONT} fontSize="34" fontWeight="800" fill={MUTED} {...svgText(lang, he ? 'start' : 'end')}>{t(lang, 'The long way:', `La méthode longue${NB}:`, 'הדרך הארוכה:')}</text>
              <Frac x={630} y={462} top={sum.a.n} bottom={sum.a.d} size={46} fill={MUTED} />
              <text x="690" y="478" fontFamily={FONT} fontSize="40" fontWeight="900" fill={MUTED} textAnchor="middle">×</text>
              <Frac x={750} y={462} top={sum.b.n} bottom={sum.b.d} size={46} fill={MUTED} />
              <text x="815" y="478" fontFamily={FONT} fontSize="40" fontWeight="900" fill={MUTED} textAnchor="middle">=</text>
              <Frac x={885} y={462} top={prod.n} bottom={prod.d} size={46} fill={MUTED} />
              <text x="955" y="478" fontFamily={FONT} fontSize="40" fontWeight="900" fill={MUTED} textAnchor="middle">=</text>
              <Frac x={1020} y={462} top={low.n} bottom={low.d} size={46} fill={GREEN_DARK} />
              <text x="1080" y="478" fontFamily={FONT} fontSize="32" fontWeight="900" fill={KEY} textAnchor="start">{`(÷ ${G})`}</text>
              <text x={he ? 560 : 1215} y="478" fontFamily={FONT} fontSize="34" fontWeight="900" fill={GREEN_DARK} {...svgText(lang, he ? 'end' : 'start')}>{t(lang, 'Same answer.', 'Même réponse.', 'אותה תשובה.')}</text>
            </g>
          ) : (
            <text x="750" y="486" fontFamily={FONT} fontSize="36" fontWeight="800" fill={move === 'multiply' ? GREEN_DARK : move === 'start' ? INK : KEY} {...svgText(lang, 'middle')}>
              {sentence(move, sum, pi, lang)}
            </text>
          )}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="slate" icon={Undo2} disabled={k === 0} onClick={() => setK((v) => Math.max(0, v - 1))}>{say(lang, t(lang, 'Back', 'Retour', 'אחורה'))}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={done} onClick={() => setK((v) => Math.min(last, v + 1))}>
          {say(lang, done ? t(lang, 'Done', 'Fini', 'סיום') : buttonFor(nextMove, nextNth, same, lang))}
        </Btn>
        <Btn big={big} tone="blue" icon={SkipForward} disabled={si === sums.length - 1} onClick={() => reset(si + 1)}>{say(lang, t(lang, 'Next sum', 'Calcul suivant', 'התרגיל הבא'))}</Btn>
        <Btn big={big} tone="teal" icon={RotateCcw} disabled={k === 0 && si === 0} onClick={() => reset(0)}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>
      </div>
    </div>
  )
}

/** The same number on a top and a bottom: 2/3 × 1/2, 4/5 × 1/4, 3/7 × 7/8. */
export function CrossItOut(props) {
  return <Stepper sums={SAME} {...props} />
}

/** A common factor: 6/7 × 2/9, 3/10 × 5/7, then two pairs in 8/9 × 3/10. */
export function ShareAFactor(props) {
  return <Stepper sums={FACTOR} {...props} />
}
