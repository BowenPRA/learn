// content/y7-math/U07_5/steps.jsx
// SMALL STEPS — the starter, one move a press, so the class says the next
// number before every press. 1/6 × 84: 6 = 2 × 3, so halve 84, then take a
// third of the half.
//
//   start   the sum 1/6 × 84 = ?, and one bar for the 84
//   split   the bottom in factors appears: 1/6 = 1/2 × 1/3 (orange)
//   ÷ 2     the bar is cut in 2; the first half is teal; the chain 84 → 42
//   ÷ 3     the half is cut in 3; its first piece is green; 42 → 14
//   check   the whole bar cut in 6, every piece 14; 6 × 14 = 84, and the
//           answer goes into the sum
//
// Sum 2 is 1/15 × 180 (3 × 5); sum 3 is 1/16 × 400 (halve four times, the
// Workbook's tip for 1/16). The buttons name the move (Split the 6, ÷ 2),
// never the number, and the answer stays "?" until Check. English, French and
// Hebrew (words.js); the sums and the bar stay left to right.
import { useState } from 'react'
import { ChevronRight, Undo2, RotateCcw, SkipForward } from 'lucide-react'
import { Btn, Frac, FONT, INK, KEY, MUTED, RULE, SHADE, GREEN_DARK, GREEN_T } from '../U07_1a/parts.jsx'
import { fracWidth } from '../U07_1a/measure.js'
import { t, svgText, say, ltr } from './words.js'

const LEAF = '#b7dd9c' // the newest piece: light green, its number dark green

const SUMS = [
  { N: 84, d: 6, f: [2, 3] },
  { N: 180, d: 15, f: [3, 5] },
  { N: 400, d: 16, f: [2, 2, 2, 2] },
]

// the bar, one whole N
const BX = 100
const BW = 1300
const BY = 236
const BH = 92

const num = (x, y, v, size, fill, anchor = 'middle') => (
  <text x={x} y={y} fontFamily={FONT} fontSize={size} fontWeight="900" fill={fill} textAnchor={anchor}>{v}</text>
)

export function SmallSteps({ lang = 'en', isDisplayMode = false }) {
  const [si, setSi] = useState(0)
  const [k, setK] = useState(0)
  const big = isDisplayMode
  const { N, d, f } = SUMS[si]
  const m = f.length
  const last = m + 2 // 0 start, 1 split, 2..m+1 divide, m+2 check
  const done = k === last
  const divs = Math.max(0, Math.min(k - 1, m)) // divisions shown
  const reset = (n) => { setSi(n); setK(0) }

  // the value after each division: N, N/f1, N/(f1 f2), …
  const vals = [N]
  f.forEach((x, i) => vals.push(vals[i] / x))
  const ans = N / d

  // the piece after j divisions starts at BX and is this wide
  const widthAt = (j) => BW / f.slice(0, j).reduce((a, b) => a * b, 1)

  // the split, 1/d = 1/f1 × 1/f2 × …, laid out from x = 800, past a divider
  const SS = 52
  const splitParts = [<line key="div" x1="712" y1="52" x2="712" y2="170" stroke={RULE} strokeWidth="4" strokeLinecap="round" />]
  let x = 800
  const wd = fracWidth(1, d, SS)
  splitParts.push(<Frac key="d" x={x + wd / 2} y={112} top={1} bottom={d} size={SS} fill={INK} />)
  x += wd + 22
  splitParts.push(<text key="eq" x={x + 16} y={130} fontFamily={FONT} fontSize="54" fontWeight="900" fill={INK} textAnchor="middle">=</text>)
  x += 54
  f.forEach((fi, i) => {
    const w = fracWidth(1, fi, SS)
    if (i) {
      splitParts.push(<text key={`x${i}`} x={x + 14} y={130} fontFamily={FONT} fontSize="48" fontWeight="900" fill={KEY} textAnchor="middle">×</text>)
      x += 40
    }
    splitParts.push(<Frac key={`f${i}`} x={x + w / 2} y={112} top={1} bottom={fi} size={SS} fill={KEY} />)
    x += w + 12
  })

  // the chain under the bar: N → (÷ f1) → v1 → …
  const CY = 422
  const CX0 = 150
  const STEP = 250
  const chain = []
  if (divs > 0) {
    chain.push(<g key="n0">{num(CX0, CY, N, 56, INK)}</g>)
    for (let j = 1; j <= divs; j++) {
      const x0 = CX0 + (j - 1) * STEP
      const newest = j === divs
      chain.push(
        <g key={`c${j}`}>
          <line x1={x0 + 66} y1={CY - 18} x2={x0 + STEP - 72} y2={CY - 18} stroke={KEY} strokeWidth="5" strokeLinecap="round" />
          <path d={`M ${x0 + STEP - 86} ${CY - 29} L ${x0 + STEP - 70} ${CY - 18} L ${x0 + STEP - 86} ${CY - 7}`} fill="none" stroke={KEY} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <text x={x0 + STEP / 2} y={CY - 36} fontFamily={FONT} fontSize="32" fontWeight="900" fill={KEY} textAnchor="middle">{`÷ ${f[j - 1]}`}</text>
          {num(x0 + STEP, CY, vals[j], 56, newest && !done ? GREEN_DARK : INK)}
        </g>,
      )
    }
  }

  // the bar
  const bar = []
  if (done) {
    // the whole bar cut into d equal pieces, every one worth the answer
    const pw = BW / d
    for (let i = 0; i < d; i++) {
      bar.push(<rect key={`p${i}`} x={BX + i * pw} y={BY} width={pw} height={BH} fill={i === 0 ? LEAF : '#ffffff'} />)
      if (i) bar.push(<line key={`l${i}`} x1={BX + i * pw} y1={BY} x2={BX + i * pw} y2={BY + BH} stroke={KEY} strokeWidth="3.5" />)
      bar.push(<g key={`t${i}`}>{num(BX + (i + 0.5) * pw, BY + BH / 2 + 12, ans, Math.min(40, pw * 0.42), i === 0 ? GREEN_DARK : INK)}</g>)
    }
  } else {
    bar.push(<rect key="base" x={BX} y={BY} width={BW} height={BH} fill="#ffffff" />)
    for (let j = 1; j <= divs; j++) {
      const w = widthAt(j)
      bar.push(<rect key={`h${j}`} x={BX} y={BY} width={w} height={BH} fill={j === divs ? LEAF : SHADE} />)
    }
    // the cuts: level j cuts the level j-1 piece into f[j-1] parts
    for (let j = 1; j <= divs; j++) {
      const outer = widthAt(j - 1)
      const w = widthAt(j)
      for (let c = 1; c < f[j - 1]; c++) {
        bar.push(<line key={`c${j}-${c}`} x1={BX + c * w} y1={BY} x2={BX + c * w} y2={BY + BH} stroke={j === 1 ? INK : KEY} strokeWidth={j === 1 ? 4.5 : 3.5} />)
      }
      if (outer < BW) bar.push(<line key={`e${j}`} x1={BX + outer} y1={BY} x2={BX + outer} y2={BY + BH} stroke={INK} strokeWidth="4.5" />)
    }
    if (divs > 0) {
      const w = widthAt(divs)
      bar.push(<g key="v">{num(BX + w / 2, BY + BH / 2 + 14, vals[divs], Math.min(44, w * 0.46), GREEN_DARK)}</g>)
    }
  }
  bar.push(<rect key="frame" x={BX} y={BY} width={BW} height={BH} fill="none" stroke={INK} strokeWidth="5" />)

  const check = `${d} × ${ans} = ${N}`
  const moveLabel = k === 0
    ? t(lang, `Split the ${d}`, `Décompose le ${d}`, `פרקו את ה-${d}`)
    : k <= m
      ? ltr(`÷ ${f[k - 1]}`)
      : done ? t(lang, 'Done', 'Fini', 'סיום') : t(lang, 'Check', 'Vérifie', 'בדיקה')

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />
          <text x="1476" y="44" fontFamily={FONT} fontSize="24" fontWeight="800" fill={MUTED} {...svgText(lang, 'end')}>{t(lang, `Sum ${si + 1} of ${SUMS.length}`, `Calcul ${si + 1} sur ${SUMS.length}`, `תרגיל ${si + 1} מתוך ${SUMS.length}`)}</text>

          {/* the sum: 1/d × N = ? */}
          <Frac x={110} y={112} top={1} bottom={d} size={64} fill={INK} />
          <text x="196" y="136" fontFamily={FONT} fontSize="66" fontWeight="900" fill={INK} textAnchor="middle">×</text>
          {num(240, 140, N, 88, INK, 'start')}
          <text x="460" y="136" fontFamily={FONT} fontSize="66" fontWeight="900" fill={INK} textAnchor="middle">=</text>
          {done ? (
            <g>
              <rect x="494" y="40" width="120" height="128" rx="16" fill={GREEN_T} stroke={GREEN_DARK} strokeWidth="4" />
              {num(554, 138, ans, 76, GREEN_DARK)}
            </g>
          ) : num(554, 140, '?', 88, RULE)}

          {/* the bottom in factors */}
          {k >= 1 && <g>{splitParts}</g>}

          {/* the bar: N over the whole of it */}
          <path d={`M ${BX} 216 L ${BX} 202 L ${BX + BW} 202 L ${BX + BW} 216`} fill="none" stroke={MUTED} strokeWidth="3" strokeLinejoin="round" />
          <rect x={BX + BW / 2 - 56} y="184" width="112" height="36" fill="#ffffff" />
          {num(BX + BW / 2, 214, N, 34, MUTED)}
          {bar}

          {chain}
          {done && <text x={CX0 - 40} y="506" fontFamily={FONT} fontSize="40" fontWeight="900" fill={GREEN_DARK} textAnchor="start">{lang === 'he' ? ltr(check) : check}</text>}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="slate" icon={Undo2} disabled={k === 0} onClick={() => setK((v) => Math.max(0, v - 1))}>{say(lang, t(lang, 'Back', 'Retour', 'אחורה'))}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={done} onClick={() => setK((v) => Math.min(last, v + 1))}>{say(lang, moveLabel)}</Btn>
        <Btn big={big} tone="blue" icon={SkipForward} disabled={si === SUMS.length - 1} onClick={() => reset(si + 1)}>{say(lang, t(lang, 'Next sum', 'Calcul suivant', 'התרגיל הבא'))}</Btn>
        <Btn big={big} tone="teal" icon={RotateCcw} disabled={k === 0 && si === 0} onClick={() => reset(0)}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>
      </div>
    </div>
  )
}
