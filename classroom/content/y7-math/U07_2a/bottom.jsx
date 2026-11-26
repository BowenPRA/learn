// content/y7-math/U07_2a/bottom.jsx
// FIND THE BOTTOM — two fractions with different denominators, where neither
// denominator is a multiple of the other. One press a move, so the class says
// the next number first:
//
//   multiple  the next number in both times tables (one column a press), until
//             a number is in both rows: the lowest common multiple, in green
//   change    both bars are cut into that many pieces (orange cuts); the
//             fractions change to the common denominator
//   add       the pieces go into one bar; the numerators are added
//
// The second sum, 3/4 + 1/6, is the one where multiplying the denominators
// (24) works but is not the lowest: the 12 is found first and a line says so.
import { useState } from 'react'
import { ChevronRight, Undo2, RotateCcw, SkipForward } from 'lucide-react'
import { fracWidth } from '../U07_1a/measure.js'
import { Btn, Frac, FONT, INK, KEY, MUTED, RULE, TEAL, BLUE, GREEN_DARK, GREEN_T, SHADE } from '../U07_1a/parts.jsx'
import { F, add } from './frac.js'
import { t, pick3, svgText, say, ltr } from './words.js'

const NBSP = ' '
const SB = '#f3b98a'
const CELL = 80
const CELL_X = (i) => 270 + i * (CELL + 12)
const ROW_Y = [214, 314]
const BAR_X = 930
const BAR_W = 530
const BAR_H = 62
const BAR_Y = [178, 278, 408]

// One bar of n parts, the first k shaded in `fill`; from `old` parts to n, the
// new cuts are orange and dashed.
function Bar({ y, n, k, fill, old = 0, k2 = 0, fill2 = SB }) {
  const pw = BAR_W / n
  const per = old ? n / old : 0
  return (
    <g>
      {Array.from({ length: n }, (_, i) => (
        <rect key={`p${i}`} x={BAR_X + i * pw} y={y} width={pw} height={BAR_H} fill={i < k ? fill : i < k + k2 ? fill2 : '#ffffff'} />
      ))}
      {Array.from({ length: n - 1 }, (_, j) => {
        const i = j + 1
        const isNew = per && i % per !== 0
        return <line key={`l${i}`} x1={BAR_X + i * pw} y1={y} x2={BAR_X + i * pw} y2={y + BAR_H} stroke={isNew ? KEY : INK} strokeWidth={isNew ? 4 : 3} strokeDasharray={isNew ? '9 6' : undefined} />
      })}
      <rect x={BAR_X} y={y} width={BAR_W} height={BAR_H} fill="none" stroke={INK} strokeWidth="4" />
    </g>
  )
}

function movesFor(s) {
  const w = add(s.a, s.b)
  const cols = Math.max(w.D / s.a.d, w.D / s.b.d)
  return ['start', ...Array.from({ length: cols }, () => 'multiple'), 'change', 'add']
}

// [English, French, Hebrew]: the move the next press makes.
const BUTTON = {
  multiple: ['Next multiple', 'Multiple suivant', 'הכפולה הבאה'],
  change: ['Change both', 'Change les deux', 'שנו את שניהם'],
  add: ['Add the numerators', 'Ajoute les numérateurs', 'חברו את המונים'],
}

export function FindTheBottom({ lang = 'en', isDisplayMode = false, sums = [] }) {
  const [si, setSi] = useState(0)
  const [k, setK] = useState(0)
  const big = isDisplayMode
  const s = sums[si] || sums[0]
  const { a, b } = s
  const w = add(a, b)
  const moves = movesFor(s)
  const last = moves.length - 1
  const cols = Math.min(k, moves.lastIndexOf('multiple'))
  const found = k >= moves.lastIndexOf('multiple')
  const changed = k >= moves.indexOf('change')
  const added = k >= moves.indexOf('add')
  const reset = (n) => { setSi(n); setK(0) }

  // the sum along the top, centred
  const SZ = 64
  const wAns = fracWidth(w.N, w.D, SZ)
  const xs = [560, 680, 800, 900, 1010]

  const row = (d, r) => (
    <g key={r}>
      <text x="30" y={ROW_Y[r] + 50} fontFamily={FONT} fontSize="28" fontWeight="900" fill={r ? KEY : BLUE} {...svgText(lang)}>
        {t(lang, `Multiples of ${d}`, `Multiples de ${d}`, `הכפולות של ${d}`)}
      </text>
      {Array.from({ length: moves.lastIndexOf('multiple') }, (_, i) => {
        const v = d * (i + 1)
        const shown = i < cols
        const hit = found && v === w.D
        return (
          <g key={i}>
            <rect x={CELL_X(i)} y={ROW_Y[r]} width={CELL} height={CELL - 4} rx="12"
              fill={hit ? GREEN_T : shown ? '#f3f8fb' : '#ffffff'} stroke={hit ? GREEN_DARK : shown ? '#c9dbe6' : RULE}
              strokeWidth={hit ? 5 : 3} strokeDasharray={shown ? undefined : '8 6'} />
            {shown && <text x={CELL_X(i) + CELL / 2} y={ROW_Y[r] + 52} fontFamily={FONT} fontSize="38" fontWeight="900" fill={hit ? GREEN_DARK : INK} textAnchor="middle">{v}</text>}
          </g>
        )
      })}
    </g>
  )

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />
          {sums.length > 1 && (
            <text x="28" y="44" fontFamily={FONT} fontSize="24" fontWeight="800" fill={MUTED} {...svgText(lang)}>{t(lang, `Sum ${si + 1} of ${sums.length}`, `Calcul ${si + 1} sur ${sums.length}`, `תרגיל ${si + 1} מתוך ${sums.length}`)}</text>
          )}

          {/* the sum */}
          <Frac x={xs[0]} y={86} top={a.n} bottom={a.d} size={SZ} fill={BLUE} />
          <text x={xs[1]} y="108" fontFamily={FONT} fontSize="64" fontWeight="900" fill={INK} textAnchor="middle">+</text>
          <Frac x={xs[2]} y={86} top={b.n} bottom={b.d} size={SZ} fill={KEY} />
          <text x={xs[3]} y="108" fontFamily={FONT} fontSize="64" fontWeight="900" fill={INK} textAnchor="middle">=</text>
          {added ? (
            <g>
              <rect x={xs[4] - wAns / 2 - 18} y="14" width={wAns + 36} height="140" rx="14" fill={GREEN_T} stroke={GREEN_DARK} strokeWidth="4" />
              <Frac x={xs[4]} y={86} top={w.N} bottom={w.D} size={SZ} fill={GREEN_DARK} />
            </g>
          ) : (
            <text x={xs[4]} y="112" fontFamily={FONT} fontSize="80" fontWeight="900" fill={RULE} textAnchor="middle">?</text>
          )}

          {/* the times tables */}
          {row(a.d, 0)}
          {row(b.d, 1)}
          {found && (
            <g>
              <text x="30" y="448" fontFamily={FONT} fontSize="30" fontWeight="900" fill={TEAL} {...svgText(lang)}>
                {t(lang, `Lowest common multiple: ${w.D}`, `Plus petit commun multiple${NBSP}: ${w.D}`, `הכפולה המשותפת הקטנה ביותר: ${w.D}`)}
              </text>
              {a.d * b.d !== w.D && (
                <text x="30" y="492" fontFamily={FONT} fontSize="26" fontWeight="700" fill={MUTED} {...svgText(lang)}>
                  {t(lang, `${a.d} × ${b.d} = ${a.d * b.d} works too. ${w.D} is smaller.`, `${a.d} × ${b.d} = ${a.d * b.d} marche aussi. ${w.D} est plus petit.`,
                    `גם ${ltr(`${a.d} × ${b.d} = ${a.d * b.d}`)} מתאים. ${w.D} קטן יותר.`)}
                </text>
              )}
            </g>
          )}

          {/* the bars */}
          <Frac x={790} y={BAR_Y[0] + 28} top={a.n} bottom={a.d} size={40} fill={BLUE} />
          <Bar y={BAR_Y[0]} n={changed ? w.D : a.d} k={changed ? w.na : a.n} fill={SHADE} old={changed && w.D !== a.d ? a.d : 0} />
          <text x={720} y={BAR_Y[1] + 50} fontFamily={FONT} fontSize="48" fontWeight="900" fill={INK} textAnchor="middle">+</text>
          <Frac x={790} y={BAR_Y[1] + 28} top={b.n} bottom={b.d} size={40} fill={KEY} />
          <Bar y={BAR_Y[1]} n={changed ? w.D : b.d} k={changed ? w.nb : b.n} fill={SB} old={changed && w.D !== b.d ? b.d : 0} />
          {changed && (
            <g>
              <text x={838} y={BAR_Y[0] + 42} fontFamily={FONT} fontSize="36" fontWeight="900" fill={INK} textAnchor="middle">=</text>
              <Frac x={882} y={BAR_Y[0] + 28} top={w.na} bottom={w.D} size={34} fill={BLUE} />
              <text x={838} y={BAR_Y[1] + 42} fontFamily={FONT} fontSize="36" fontWeight="900" fill={INK} textAnchor="middle">=</text>
              <Frac x={882} y={BAR_Y[1] + 28} top={w.nb} bottom={w.D} size={34} fill={KEY} />
            </g>
          )}
          {added && (
            <g>
              <line x1={BAR_X} y1={BAR_Y[2] - 34} x2={BAR_X + BAR_W} y2={BAR_Y[2] - 34} stroke={RULE} strokeWidth="2" />
              <text x={838} y={BAR_Y[2] + 42} fontFamily={FONT} fontSize="36" fontWeight="900" fill={INK} textAnchor="middle">=</text>
              <Frac x={882} y={BAR_Y[2] + 28} top={w.N} bottom={w.D} size={34} fill={GREEN_DARK} />
              <Bar y={BAR_Y[2]} n={w.D} k={w.na} fill={SHADE} k2={w.nb} />
            </g>
          )}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="slate" icon={Undo2} disabled={k === 0} onClick={() => setK((v) => Math.max(0, v - 1))}>{say(lang, t(lang, 'Back', 'Retour', 'אחורה'))}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={k === last} onClick={() => setK((v) => Math.min(last, v + 1))}>
          {say(lang, k === last ? t(lang, 'Done', 'Fini', 'סיום') : pick3(lang, BUTTON[moves[k + 1]]))}
        </Btn>
        {sums.length > 1 && (
          <Btn big={big} tone="blue" icon={SkipForward} disabled={si === sums.length - 1} onClick={() => reset(si + 1)}>{say(lang, t(lang, 'Next sum', 'Calcul suivant', 'התרגיל הבא'))}</Btn>
        )}
        <Btn big={big} tone="teal" icon={RotateCcw} disabled={k === 0 && si === 0} onClick={() => reset(0)}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>
      </div>
    </div>
  )
}

// Slide 16: thirds and quarters (12 = 3 × 4), then quarters and sixths (12, not 24).
const SUMS = [{ a: F(1, 3), b: F(1, 4) }, { a: F(3, 4), b: F(1, 6) }]

export function FindBottom(props) {
  return <FindTheBottom {...props} sums={SUMS} />
}
