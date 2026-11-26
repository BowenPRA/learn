// content/y7-math/U07_2/game.jsx
// RIGHT OR WRONG? — a game for the whole class, standing. Mr Bowen has added
// two mixed numbers. Arms up: his answer is right. Arms down: it is wrong. Show
// the answer marks the right card, prints the right answer and says why in one
// sentence. Eight rounds in a fixed order with the three traps of the lesson —
// adding the bottoms (2, 5, 8), losing the new whole (3) — then random rounds,
// the same each time for a given round number. Every right answer is in its
// simplest form, so "right" never depends on simplifying.
import { useState } from 'react'
import { ChevronRight, Eye, RotateCcw } from 'lucide-react'
import { ArmsFigure } from '../../y7-science/U03_4/bodies.jsx'
import { mixedWidth, fracWidth } from '../U07_1a/measure.js'
import { Btn, Frac, Mixed, FONT, INK, KEY, MUTED, RULE, BLUE, GREEN_DARK, GREEN_T, RED } from '../U07_1a/parts.jsx'
import { M, work, same, gcd } from './frac.js'
import { t, pick3, svgText, say, ltr } from './words.js'

// Each reason is [English, French, Hebrew]; the Hebrew keeps its maths left to right (ltr).
const NBSP = ' '

const BOTTOMS = ['He added the bottoms. Never add the bottoms.', 'Il a ajouté les dénominateurs. Ne les ajoute jamais.', 'הוא חיבר את המכנים. אף פעם אל תחברו את המכנים.']
const SAME_FIRST = ['The bottoms are different: make them the same first.', 'Dénominateurs différents : rends-les d’abord égaux.','המכנים שונים: קודם הביאו למכנה משותף.']
const LOST = ['The fractions make more than 1. He lost a whole.', 'Les fractions font plus de 1. Il a perdu un entier.', 'השברים יוצרים יותר מ-1. הוא איבד שלם.']
const RIGHT = ['Right: wholes, then fractions, then together.', 'Juste : les entiers, puis les fractions, puis ensemble.','נכון: קודם השלמים, אחר כך השברים, ואז יחד.']

const FIXED = [
  { a: M(2, 1, 3), b: M(1, 1, 3), his: M(3, 2, 3), why: RIGHT },
  { a: M(1, 2, 5), b: M(2, 2, 5), his: M(3, 4, 10), why: BOTTOMS },
  { a: M(2, 3, 4), b: M(2, 3, 4), his: M(4, 1, 2), why: LOST },
  { a: M(1, 5, 8), b: M(2, 1, 8), his: M(3, 3, 4), why: ['Right: 6/8 = 3/4 in its simplest form.', `Juste${NBSP}: 6/8 = 3/4 en forme simplifiée.`, `נכון: ${ltr('6/8 = 3/4')} בצורה המצומצמת.`] },
  { a: M(0, 1, 2), b: M(0, 1, 3), his: M(0, 2, 5), why: SAME_FIRST },
  { a: M(4, 1, 2), b: M(1, 1, 4), his: M(5, 3, 4), why: ['Right: 1/2 = 2/4, and 2/4 + 1/4 = 3/4.', `Juste${NBSP}: 1/2 = 2/4, et 2/4 + 1/4 = 3/4.`, `נכון: ${ltr('1/2 = 2/4')}, ו-${ltr('2/4 + 1/4 = 3/4')}.`] },
  { a: M(1, 5, 6), b: M(1, 5, 6), his: M(3, 2, 3), why: ['Right: 10/6 = 1 4/6 = 1 2/3, and 2 + 1 2/3 = 3 2/3.', `Juste${NBSP}: 10/6 = 1 4/6 = 1 2/3, et 2 + 1 2/3 = 3 2/3.`, `נכון: ${ltr('10/6 = 1 4/6 = 1 2/3')}, ו-${ltr('2 + 1 2/3 = 3 2/3')}.`] },
  { a: M(1, 1, 3), b: M(1, 1, 6), his: M(2, 2, 9), why: SAME_FIRST },
]

// The same random round for the same round number.
function rng(seed) {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let x = Math.imul(s ^ (s >>> 15), 1 | s)
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296
  }
}

function randomRound(i) {
  const R = rng(i * 7919 + 29)
  const pick = (lo, hi) => lo + Math.floor(R() * (hi - lo + 1))
  const d = pick(3, 9)
  const fr = () => { let n = pick(1, d - 1); while (gcd(n, d) !== 1) n = pick(1, d - 1); return n }
  const a = M(pick(1, 4), fr(), d)
  let b = M(pick(1, 4), fr(), d)
  while ((a.n + b.n) % d === 0) b = M(b.w, fr(), d) // never a whole-number answer
  const w = work(a, b)
  const kind = pick(0, 2)
  if (kind === 0) return { a, b, his: w.total, why: RIGHT }
  if (kind === 1) {
    // added the bottoms (left unsimplified, as the mistake is usually written)
    return { a, b, his: M(a.w + b.w, a.n + b.n, 2 * d), why: BOTTOMS }
  }
  if (w.carry) return { a, b, his: M(w.W, w.r / w.g, w.D / w.g), why: LOST }
  return { a, b, his: w.total, why: RIGHT }
}

const roundAt = (i) => (i < FIXED.length ? FIXED[i] : randomRound(i))
// A fraction on its own is drawn at 80% of the digit size, so it reads as big as a mixed number.
const widthOf = (v, size) => (v.w ? mixedWidth(v.w, v.n, v.d, size) : fracWidth(v.n, v.d, size * 0.8))

// One value, centred on cx; y is the fraction line.
function Value({ v, cx, y, size, fill }) {
  if (v.w) return <Mixed x={cx - mixedWidth(v.w, v.n, v.d, size) / 2} y={y} whole={v.w} top={v.n} bottom={v.d} size={size} fill={fill} />
  return <Frac x={cx} y={y} top={v.n} bottom={v.d} size={size * 0.8} fill={fill} />
}

export function RightOrWrong({ lang = 'en', isDisplayMode = false }) {
  const [n, setN] = useState(0)
  const [shown, setShown] = useState(false)
  const big = isDisplayMode
  const r = roundAt(n)
  const answer = work(r.a, r.b).total
  const yes = same(r.his, answer)
  const verdict = yes ? GREEN_DARK : RED
  const next = () => { setN((v) => v + 1); setShown(false) }

  // the sum, centred in the left half
  const SZ = 66
  const wa = widthOf(r.a, SZ)
  const wb = widthOf(r.b, SZ)
  const wh = widthOf(r.his, SZ)
  const GAP = 80
  const x0 = 370 - (wa + wb + wh + 2 * GAP + 20) / 2
  const ca = x0 + wa / 2
  const cPlus = x0 + wa + GAP / 2
  const cb = x0 + wa + GAP + wb / 2
  const cEq = x0 + wa + GAP + wb + GAP / 2
  const ch = x0 + wa + wb + 2 * GAP + 20 + wh / 2

  const card = (x, up) => {
    const right = shown && up === yes
    const fade = shown && up !== yes
    return (
      <g opacity={fade ? 0.3 : 1}>
        <rect x={x} y="40" width="340" height="262" rx="20" fill={right ? GREEN_T : '#f7fafc'} stroke={right ? GREEN_DARK : RULE} strokeWidth={right ? 6 : 3} />
        <ArmsFigure x={x + 170} y={150} up={up} color={up ? BLUE : KEY} s={0.95} />
        <text x={x + 170} y="244" fontFamily={FONT} fontSize="30" fontWeight="900" fill={up ? BLUE : KEY} {...svgText(lang, 'middle')}>{up ? t(lang, 'ARMS UP', 'BRAS EN HAUT', 'ידיים למעלה') : t(lang, 'ARMS DOWN', 'BRAS EN BAS', 'ידיים למטה')}</text>
        <text x={x + 170} y="282" fontFamily={FONT} fontSize="26" fontWeight="700" fill={INK} {...svgText(lang, 'middle')}>{up ? t(lang, 'right', 'juste', 'נכון') : t(lang, 'wrong', 'faux', 'לא נכון')}</text>
        {right && (
          <g>
            <circle cx={x + 306} cy="74" r="22" fill={GREEN_DARK} />
            <path d={`M ${x + 294} 74 l 8 8 l 14 -16`} stroke="#ffffff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
      </g>
    )
  }

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 560" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="560" rx="16" fill="#ffffff" />

          {/* the question */}
          <text x="40" y="54" fontFamily={FONT} fontSize="26" fontWeight="800" fill={MUTED} {...svgText(lang)}>{t(lang, `Round ${n + 1}`, `Manche ${n + 1}`, `סיבוב ${n + 1}`)}</text>
          <text x="40" y="100" fontFamily={FONT} fontSize="34" fontWeight="900" fill={INK} {...svgText(lang)}>{t(lang, 'Mr Bowen’s answer:', `La réponse de M. Bowen${NBSP}:`, 'התשובה של מר בואן:')}</text>
          <Value v={r.a} cx={ca} y={206} size={SZ} fill={INK} />
          <text x={cPlus} y="232" fontFamily={FONT} fontSize="70" fontWeight="900" fill={INK} textAnchor="middle">+</text>
          <Value v={r.b} cx={cb} y={206} size={SZ} fill={INK} />
          <text x={cEq} y="230" fontFamily={FONT} fontSize="70" fontWeight="900" fill={INK} textAnchor="middle">=</text>
          <rect x={ch - wh / 2 - 18} y="132" width={wh + 36} height="148" rx="16" fill="none" stroke={shown ? verdict : KEY} strokeWidth="5" strokeDasharray={shown ? undefined : '12 8'} />
          <Value v={r.his} cx={ch} y={206} size={SZ} fill={shown ? verdict : KEY} />

          {card(760, true)}
          {card(1124, false)}

          {shown ? (
            <g>
              <text x="40" y="388" fontFamily={FONT} fontSize="34" fontWeight="900" fill={INK} {...svgText(lang)}>{t(lang, 'The answer:', `La réponse${NBSP}:`, 'התשובה:')}</text>
              <Value v={answer} cx={40 + 250 + widthOf(answer, 58) / 2} y={372} size={58} fill={GREEN_DARK} />
              <text x="40" y="510" fontFamily={FONT} fontSize="30" fontWeight="900" fill={verdict} {...svgText(lang)}>{pick3(lang, r.why)}</text>
            </g>
          ) : (
            <text x="40" y="440" fontFamily={FONT} fontSize="30" fontWeight="900" fill={MUTED} {...svgText(lang)}>
              {t(lang, 'Everyone answers at once. Wrong? Sit down.', `Tout le monde répond en même temps. Faux${NBSP}? Assieds-toi.`, 'כולם עונים יחד. טעיתם? שבו.')}
            </text>
          )}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="teal" icon={Eye} disabled={shown} onClick={() => setShown(true)}>{say(lang, t(lang, 'Show the answer', 'Montrer la réponse', 'הצגת התשובה'))}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} onClick={next}>{say(lang, t(lang, 'Next round', 'Manche suivante', 'לסיבוב הבא'))}</Btn>
        <Btn big={big} tone="slate" icon={RotateCcw} disabled={n === 0 && !shown} onClick={() => { setN(0); setShown(false) }}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>
      </div>
    </div>
  )
}

