// content/y7-math/U07_4/flip.jsx
// FLIP AND MULTIPLY — dividing two fractions, one move a press, so the class
// says each move before it is shown.
//
//   start      a/b ÷ c/d = ?
//   keep       KEEP under the first fraction; it is copied to the line below (teal)
//   change     CHANGE under ÷; the line below gets × (orange)
//   flip       FLIP under the second fraction; the line below gets it upside
//              down (purple)
//   multiply   tops × tops, bottoms × bottoms
//   simplify   the simplest form (÷ the common factor, written small over the =)
//   mixed      only when the answer is top-heavy: the mixed number
//
// Sum 1 is the starter, 3/4 ÷ 1/8 = 6: the same as the cups (cups.jsx). Sum 2
// is 2/3 ÷ 4/5 = 5/6. Sum 3 is the cups' second sum, 3/4 ÷ 1/2 = 1 1/2. The
// answer in the top line stays "?" until the last press; the buttons say the
// move, never the number. English, French and Hebrew (words.js); the sums stay
// left to right.
import { useState } from 'react'
import { ChevronRight, Undo2, RotateCcw, SkipForward } from 'lucide-react'
import { Btn, Frac, Mixed, FONT, INK, KEY, MUTED, RULE, TEAL, PURPLE, GREEN_DARK, GREEN_T } from '../U07_1a/parts.jsx'
import { mixedWidth } from '../U07_1a/measure.js'
import { F, gcd, divide, flip, simplest } from './frac.js'
import { t, svgText, say } from './words.js'

const SUMS = [
  { a: F(3, 4), b: F(1, 8), cups: true },
  { a: F(2, 3), b: F(4, 5) },
  { a: F(3, 4), b: F(1, 2), cups: true },
]

const SZ = 64
const ROW1 = 118
const ROW2 = 380
// the columns: a, the sign, b, =, then (row 2) the product, =, simplest, =, mixed
const XA = 340
const XS = 490
const XB = 640
const XE = 790
const XP = 920
const XE2 = 1040
const XQ = 1160
const XE3 = 1280
const XM = 1330

function movesFor(s) {
  const m = ['start', 'keep', 'change', 'flip', 'multiply', 'simplify']
  const q = simplest(divide(s.a, s.b))
  if (q.d !== 1 && q.n > q.d) m.push('mixed')
  return m
}

function Chip({ x, label, color }) {
  const w = label.length * 18 + 40
  return (
    <g>
      <rect x={x - w / 2} y={ROW1 + 92} width={w} height="46" rx="23" fill={color} />
      <text x={x} y={ROW1 + 124} fontFamily={FONT} fontSize="26" fontWeight="900" fill="#ffffff" textAnchor="middle">{label}</text>
    </g>
  )
}

// A whole number or a fraction, centred on x, its line at y.
function Num({ x, y, f, size = SZ, fill = INK }) {
  if (f.d === 1) return <text x={x} y={y + size * 0.5} fontFamily={FONT} fontSize={size * 1.45} fontWeight="900" fill={fill} textAnchor="middle">{f.n}</text>
  return <Frac x={x} y={y} top={f.n} bottom={f.d} size={size} fill={fill} />
}

export function FlipAndMultiply({ lang = 'en', isDisplayMode = false }) {
  const [si, setSi] = useState(0)
  const [k, setK] = useState(0)
  const big = isDisplayMode
  const s = SUMS[si]
  const moves = movesFor(s)
  const last = moves.length - 1
  const done = k === last
  const at = (move) => k >= moves.indexOf(move)
  const b2 = flip(s.b)
  const product = divide(s.a, s.b)
  const g = gcd(product.n, product.d)
  const q = simplest(product)
  const top = q.d !== 1 && q.n > q.d
  const whole = Math.floor(q.n / q.d)
  const rest = F(q.n % q.d, q.d)
  const reset = (n) => { setSi(n); setK(0) }

  // the answer box in the top line
  const ansW = top ? mixedWidth(whole, rest.n, rest.d, SZ) : q.d === 1 ? 70 : 80
  const ansX = XE + 70

  const label = (move) => {
    if (move === 'keep') return t(lang, 'Keep the first', 'Garde la première', 'השאירו את הראשון')
    if (move === 'change') return t(lang, 'Change ÷ to ×', 'Change ÷ en ×', 'החליפו ÷ ב-×')
    if (move === 'flip') return t(lang, 'Flip the second', 'Retourne la deuxième', 'הפכו את השני')
    if (move === 'multiply') return t(lang, 'Multiply', 'Multiplie', 'כפלו')
    if (move === 'simplify') return t(lang, 'Simplify', 'Simplifie', 'צמצמו')
    return t(lang, 'Mixed number', 'Nombre mixte', 'מספר מעורב')
  }

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />
          <text x="1476" y="44" fontFamily={FONT} fontSize="24" fontWeight="800" fill={MUTED} {...svgText(lang, 'end')}>{t(lang, `Sum ${si + 1} of ${SUMS.length}`, `Calcul ${si + 1} sur ${SUMS.length}`, `תרגיל ${si + 1} מתוך ${SUMS.length}`)}</text>

          {/* the top line: the division */}
          <Frac x={XA} y={ROW1} top={s.a.n} bottom={s.a.d} size={SZ} fill={at('keep') ? TEAL : INK} />
          <text x={XS} y={ROW1 + 24} fontFamily={FONT} fontSize="70" fontWeight="900" fill={at('change') ? KEY : INK} textAnchor="middle">÷</text>
          <Frac x={XB} y={ROW1} top={s.b.n} bottom={s.b.d} size={SZ} fill={at('flip') ? PURPLE : INK} />
          <text x={XE} y={ROW1 + 24} fontFamily={FONT} fontSize="70" fontWeight="900" fill={INK} textAnchor="middle">=</text>
          {done ? (
            <g>
              <rect x={ansX - 22} y={ROW1 - 82} width={ansW + 44} height="164" rx="16" fill={GREEN_T} stroke={GREEN_DARK} strokeWidth="4" />
              {top
                ? <Mixed x={ansX} y={ROW1} whole={whole} top={rest.n} bottom={rest.d} size={SZ} fill={GREEN_DARK} />
                : <Num x={ansX + ansW / 2} y={ROW1} f={q} fill={GREEN_DARK} />}
            </g>
          ) : (
            <text x={ansX + 40} y={ROW1 + 34} fontFamily={FONT} fontSize="96" fontWeight="900" fill={RULE} textAnchor="middle">?</text>
          )}

          {at('keep') && <Chip x={XA} label={t(lang, 'KEEP', 'GARDE', 'השאירו')} color={TEAL} />}
          {at('change') && <Chip x={XS} label={t(lang, 'CHANGE', 'CHANGE', 'החליפו')} color={KEY} />}
          {at('flip') && <Chip x={XB} label={t(lang, 'FLIP', 'RETOURNE', 'הפכו')} color={PURPLE} />}

          {/* the second line: the working */}
          {at('keep') && (
            <g>
              <text x={XA - 120} y={ROW2 + 24} fontFamily={FONT} fontSize="70" fontWeight="900" fill={INK} textAnchor="middle">=</text>
              <Frac x={XA} y={ROW2} top={s.a.n} bottom={s.a.d} size={SZ} fill={TEAL} />
            </g>
          )}
          {at('change') && <text x={XS} y={ROW2 + 24} fontFamily={FONT} fontSize="70" fontWeight="900" fill={KEY} textAnchor="middle">×</text>}
          {at('flip') && <Frac x={XB} y={ROW2} top={b2.n} bottom={b2.d} size={SZ} fill={PURPLE} />}
          {at('multiply') && (
            <g>
              <text x={XE} y={ROW2 + 24} fontFamily={FONT} fontSize="70" fontWeight="900" fill={INK} textAnchor="middle">=</text>
              <Frac x={XP} y={ROW2} top={product.n} bottom={product.d} size={SZ} fill={INK} />
            </g>
          )}
          {at('simplify') && (
            <g>
              <text x={XE2} y={ROW2 + 24} fontFamily={FONT} fontSize="70" fontWeight="900" fill={INK} textAnchor="middle">=</text>
              <text x={XE2} y={ROW2 - 46} fontFamily={FONT} fontSize="28" fontWeight="900" fill={KEY} textAnchor="middle">÷ {g}</text>
              <Num x={XQ} y={ROW2} f={q} fill={top ? INK : GREEN_DARK} />
            </g>
          )}
          {at('mixed') && moves.includes('mixed') && (
            <g>
              <text x={XE3} y={ROW2 + 24} fontFamily={FONT} fontSize="70" fontWeight="900" fill={INK} textAnchor="middle">=</text>
              <Mixed x={XM} y={ROW2} whole={whole} top={rest.n} bottom={rest.d} size={SZ} fill={GREEN_DARK} />
            </g>
          )}

          {done && s.cups && (
            <text x="750" y="500" fontFamily={FONT} fontSize="32" fontWeight="900" fill={GREEN_DARK} {...svgText(lang, 'middle')}>
              {t(lang, 'The same answer as the cups!', 'La même réponse qu’avec les tasses' + ' !', 'אותה תשובה כמו בכוסות!')}
            </text>
          )}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="slate" icon={Undo2} disabled={k === 0} onClick={() => setK((v) => Math.max(0, v - 1))}>{say(lang, t(lang, 'Back', 'Retour', 'אחורה'))}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={done} onClick={() => setK((v) => Math.min(last, v + 1))}>
          {say(lang, done ? t(lang, 'Done', 'Fini', 'סיום') : label(moves[k + 1]))}
        </Btn>
        <Btn big={big} tone="blue" icon={SkipForward} disabled={si === SUMS.length - 1} onClick={() => reset(si + 1)}>{say(lang, t(lang, 'Next sum', 'Calcul suivant', 'התרגיל הבא'))}</Btn>
        <Btn big={big} tone="teal" icon={RotateCcw} disabled={k === 0 && si === 0} onClick={() => reset(0)}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>
      </div>
    </div>
  )
}
