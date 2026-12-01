// content/y7-math/U07_3/cut.jsx
// CUT AND TAKE — a fraction of a fraction on a square cake, one move a press,
// so the class says each move before it is shown. For 2/3 of 4/5:
//
//   cutCols    cut the cake into 5 (ink lines)
//   takeCols   take 4 of them (teal): 4/5
//   cutRows    cut across into 3 (orange lines)
//   takeRows   take 2 of the 3 rows of the teal part (green): 2/3 of 4/5
//   countTop   number the green pieces: 2 × 4 = 8
//   countAll   number every piece: 3 × 5 = 15
//   answer     the answer appears: 8/15
//
// The tops multiply to the green pieces, the bottoms to all the pieces, which
// is the rule on the next slide. The answer stays "?" until the last press.
// English, French and Hebrew (words.js); Hebrew keeps its maths left to right (ltr).
import { useState } from 'react'
import { ChevronRight, Undo2, RotateCcw, SkipForward } from 'lucide-react'
import { Btn, Frac, FONT, INK, KEY, MUTED, RULE, TEAL, GREEN_DARK, GREEN_T, SHADE } from '../U07_1a/parts.jsx'
import { F, times } from './frac.js'
import { t, svgText, say, ltr } from './words.js'

const X0 = 60
const Y0 = 40
const S = 440
const CAKE = '#f3d9a4'
const TAKE = '#8cc56b'

const SUMS = [{ a: F(2, 3), b: F(4, 5) }, { a: F(3, 4), b: F(3, 7) }]
const MOVES = ['start', 'cutCols', 'takeCols', 'cutRows', 'takeRows', 'countTop', 'countAll', 'answer']

function buttonFor(move, a, b, lang) {
  if (move === 'cutCols') return t(lang, `Cut into ${b.d}`, `Coupe en ${b.d}`, `חתכו ל-${b.d}`)
  if (move === 'takeCols') return t(lang, `Take ${b.n}`, `Prends-en ${b.n}`, `קחו ${b.n}`)
  if (move === 'cutRows') return t(lang, `Cut across into ${a.d}`, `Recoupe en ${a.d}`, `חתכו לרוחב ל-${a.d}`)
  if (move === 'takeRows') return t(lang, `Take ${a.n} rows`, `Prends ${a.n} rangées`, `קחו ${a.n} שורות`)
  if (move === 'countTop') return t(lang, 'Count the green', 'Compte le vert', 'ספרו את הירוקות')
  if (move === 'countAll') return t(lang, 'Count every piece', 'Compte tous les morceaux', 'ספרו את כל החתיכות')
  return t(lang, 'The answer', 'La réponse', 'התשובה')
}

export function CutAndTake({ lang = 'en', isDisplayMode = false }) {
  const [si, setSi] = useState(0)
  const [k, setK] = useState(0)
  const big = isDisplayMode
  const { a, b } = SUMS[si]
  const at = (name) => k >= MOVES.indexOf(name)
  const last = MOVES.length - 1
  const done = k === last
  const reset = (n) => { setSi(n); setK(0) }

  const cols = at('cutCols') ? b.d : 1
  const rows = at('cutRows') ? a.d : 1
  const cw = S / b.d
  const rh = S / a.d
  const p = times(a, b)

  // the order the pieces are counted in: green first, then the rest
  const order = {}
  let c1 = 0
  for (let r = 0; r < a.d; r += 1) for (let c = 0; c < b.d; c += 1) if (r < a.n && c < b.n) order[`${r},${c}`] = ++c1
  for (let r = 0; r < a.d; r += 1) for (let c = 0; c < b.d; c += 1) if (!order[`${r},${c}`]) order[`${r},${c}`] = ++c1

  const cells = []
  for (let r = 0; r < a.d; r += 1) {
    for (let c = 0; c < b.d; c += 1) {
      const teal = at('takeCols') && c < b.n
      const green = teal && at('takeRows') && r < a.n
      const num = order[`${r},${c}`]
      const showNum = (at('countTop') && green) || at('countAll')
      cells.push(
        <g key={`${r},${c}`}>
          <rect x={X0 + c * cw} y={Y0 + r * rh} width={cw + 0.5} height={rh + 0.5} fill={green ? TAKE : teal ? SHADE : CAKE} />
          {showNum && (
            <text x={X0 + (c + 0.5) * cw} y={Y0 + (r + 0.5) * rh + 12} fontFamily={FONT} fontSize="34" fontWeight="900" fill={green ? GREEN_DARK : MUTED} textAnchor="middle">{num}</text>
          )}
        </g>,
      )
    }
  }

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />
          <text x="1476" y="44" fontFamily={FONT} fontSize="24" fontWeight="800" fill={MUTED} {...svgText(lang, 'end')}>{t(lang, `Sum ${si + 1} of ${SUMS.length}`, `Calcul ${si + 1} sur ${SUMS.length}`, `תרגיל ${si + 1} מתוך ${SUMS.length}`)}</text>

          {/* the cake */}
          {cells}
          {Array.from({ length: cols - 1 }, (_, i) => (
            <line key={`v${i}`} x1={X0 + (i + 1) * cw} y1={Y0} x2={X0 + (i + 1) * cw} y2={Y0 + S} stroke={INK} strokeWidth="4" />
          ))}
          {Array.from({ length: rows - 1 }, (_, i) => (
            <line key={`h${i}`} x1={X0} y1={Y0 + (i + 1) * rh} x2={X0 + S} y2={Y0 + (i + 1) * rh} stroke={KEY} strokeWidth="5" />
          ))}
          <rect x={X0} y={Y0} width={S} height={S} fill="none" stroke={INK} strokeWidth="6" />

          {/* the sum */}
          <Frac x={660} y={130} top={a.n} bottom={a.d} size={70} fill={GREEN_DARK} />
          <text x="760" y="154" fontFamily={FONT} fontSize="76" fontWeight="900" fill={INK} textAnchor="middle">×</text>
          <Frac x={860} y={130} top={b.n} bottom={b.d} size={70} fill={TEAL} />
          <text x="960" y="152" fontFamily={FONT} fontSize="76" fontWeight="900" fill={INK} textAnchor="middle">=</text>
          {done ? (
            <g>
              <rect x="1004" y="40" width="160" height="176" rx="16" fill={GREEN_T} stroke={GREEN_DARK} strokeWidth="4" />
              <Frac x={1084} y={130} top={p.n} bottom={p.d} size={70} fill={GREEN_DARK} />
            </g>
          ) : (
            <text x="1084" y="158" fontFamily={FONT} fontSize="96" fontWeight="900" fill={RULE} textAnchor="middle">?</text>
          )}

          {/* what has happened so far */}
          <text x="580" y="276" fontFamily={FONT} fontSize="32" fontWeight="800" fill={INK} {...svgText(lang)}>{t(lang, 'One whole cake.', 'Un gâteau entier.', 'עוגה שלמה אחת.')}</text>
          {at('takeCols') && (
            <g>
              <rect x="580" y="300" width="36" height="36" rx="6" fill={SHADE} stroke={INK} strokeWidth="2" />
              <text x="632" y="330" fontFamily={FONT} fontSize="32" fontWeight="900" fill={TEAL}>{`${b.n}/${b.d}`}</text>
            </g>
          )}
          {at('takeRows') && (
            <g>
              <rect x="780" y="300" width="36" height="36" rx="6" fill={TAKE} stroke={INK} strokeWidth="2" />
              <text x="832" y="330" fontFamily={FONT} fontSize="32" fontWeight="900" fill={GREEN_DARK} {...svgText(lang)}>{t(lang, `${a.n}/${a.d} of ${b.n}/${b.d}`, `${a.n}/${a.d} de ${b.n}/${b.d}`, `${ltr(`${a.n}/${a.d}`)} של ${ltr(`${b.n}/${b.d}`)}`)}</text>
            </g>
          )}
          {at('countTop') && (
            <text x="580" y="400" fontFamily={FONT} fontSize="32" fontWeight="900" fill={GREEN_DARK} {...svgText(lang)}>{t(lang, `${a.n} × ${b.n} = ${p.n} green pieces`, `${a.n} × ${b.n} = ${p.n} morceaux verts`, `${ltr(`${a.n} × ${b.n} = ${p.n}`)} חתיכות ירוקות`)}</text>
          )}
          {at('countAll') && (
            <text x="580" y="460" fontFamily={FONT} fontSize="32" fontWeight="900" fill={INK} {...svgText(lang)}>{t(lang, `${a.d} × ${b.d} = ${p.d} pieces in the cake`, `${a.d} × ${b.d} = ${p.d} morceaux dans le gâteau`, `${ltr(`${a.d} × ${b.d} = ${p.d}`)} חתיכות בעוגה`)}</text>
          )}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="slate" icon={Undo2} disabled={k === 0} onClick={() => setK((v) => Math.max(0, v - 1))}>{say(lang, t(lang, 'Back', 'Retour', 'אחורה'))}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={done} onClick={() => setK((v) => Math.min(last, v + 1))}>
          {say(lang, done ? t(lang, 'Done', 'Fini', 'סיום') : buttonFor(MOVES[k + 1], a, b, lang))}
        </Btn>
        <Btn big={big} tone="blue" icon={SkipForward} disabled={si === SUMS.length - 1} onClick={() => reset(si + 1)}>{say(lang, t(lang, 'Next sum', 'Calcul suivant', 'התרגיל הבא'))}</Btn>
        <Btn big={big} tone="teal" icon={RotateCcw} disabled={k === 0 && si === 0} onClick={() => reset(0)}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>
      </div>
    </div>
  )
}
