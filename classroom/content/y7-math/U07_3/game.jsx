// content/y7-math/U07_3/game.jsx
// TRUE OR FALSE? — a game for the whole class, standing. Mr Bowen has multiplied
// two fractions. Arms up: true. Arms down: false. Show the answer marks the
// right card, prints the right answer and says why in one sentence. The words
// are the Workbook's ("Write true or false"). Eight rounds in a fixed order
// with the traps of the lesson — adding the bottoms (2), adding the tops and
// the bottoms (4, 8), an answer bigger than the fraction he started with (6) —
// then random rounds, the same each time for a given round number. Every
// "true" answer is in its simplest form, so "true" never depends on cancelling.
// English, French and Hebrew (words.js). In Hebrew "The answer:" sits to the
// right of its fraction, so it is read first.
import { useState } from 'react'
import { ChevronRight, Eye, RotateCcw } from 'lucide-react'
import { ArmsFigure } from '../../y7-science/U03_4/bodies.jsx'
import { fracWidth } from '../U07_1a/measure.js'
import { Btn, Frac, FONT, INK, KEY, MUTED, RULE, BLUE, GREEN_DARK, GREEN_T, RED } from '../U07_1a/parts.jsx'
import { NB, F, times, simplest, same, gcd } from './frac.js'
import { t, pick3, svgText, say, ltr } from './words.js'

// Each reason is [English, French, Hebrew]; the Hebrew keeps its maths left to right (ltr).
const ADDED_BOTTOMS = ['He added the bottoms. Multiply them.', 'Il a additionné les dénominateurs. Multiplie-les.', 'הוא חיבר את המכנים. כפלו אותם.']
const ADDED_BOTH = ['He added. Multiply the tops and the bottoms.', 'Il a additionné. Multiplie les numérateurs et les dénominateurs.', 'הוא חיבר. כפלו את המונים ואת המכנים.']
const TRUE_RULE = ['True: tops × tops, bottoms × bottoms.', 'Vrai' + NB + ': numérateurs ×, dénominateurs ×.', 'נכון: מונה × מונה, מכנה × מכנה.']

const FIXED = [
  { a: F(1, 3), b: F(1, 5), his: F(1, 15), why: TRUE_RULE },
  { a: F(1, 2), b: F(1, 7), his: F(1, 9), why: ADDED_BOTTOMS },
  { a: F(2, 3), b: F(2, 7), his: F(4, 21), why: TRUE_RULE },
  { a: F(3, 4), b: F(1, 5), his: F(4, 9), why: ADDED_BOTH },
  { a: F(2, 5), b: F(5, 8), his: F(1, 4), why: ['True: 10/40 = 1/4. Cancel: ÷ 10.', 'Vrai' + NB + ': 10/40 = 1/4. Simplifie' + NB + ': ÷ 10.', `נכון: ${ltr('10/40 = 1/4')}. צמצמו: ${ltr('÷ 10')}.`] },
  { a: F(5, 7), b: F(1, 2), his: F(10, 7), why: ['Too big! × a proper fraction makes it smaller.', 'Trop grand' + NB + '! × une fraction propre rend plus petit.', 'גדול מדי! × שבר אמיתי נותן תשובה קטנה יותר.'] },
  { a: F(3, 5), b: F(1, 3), his: F(1, 5), why: ['True: 3/15 = 1/5. Cancel: ÷ 3.', 'Vrai' + NB + ': 3/15 = 1/5. Simplifie' + NB + ': ÷ 3.', `נכון: ${ltr('3/15 = 1/5')}. צמצמו: ${ltr('÷ 3')}.`] },
  { a: F(4, 9), b: F(3, 4), his: F(7, 13), why: ADDED_BOTH },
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
  const R = rng(i * 7919 + 31)
  const pick = (lo, hi) => lo + Math.floor(R() * (hi - lo + 1))
  const proper = () => {
    const d = pick(2, 9)
    let n = pick(1, d - 1)
    while (gcd(n, d) !== 1) n = pick(1, d - 1)
    return F(n, d)
  }
  const a = proper()
  const b = proper()
  const right = simplest(times(a, b))
  const kind = pick(0, 2)
  if (kind === 1) {
    const his = F(a.n * b.n, a.d + b.d)
    if (!same(his, right)) return { a, b, his, why: ADDED_BOTTOMS }
  }
  if (kind === 2) {
    const his = F(a.n + b.n, a.d + b.d)
    if (!same(his, right)) return { a, b, his, why: ADDED_BOTH }
  }
  return { a, b, his: right, why: TRUE_RULE }
}

const roundAt = (i) => (i < FIXED.length ? FIXED[i] : randomRound(i))

export function TrueOrFalse({ lang = 'en', isDisplayMode = false }) {
  const [n, setN] = useState(0)
  const [shown, setShown] = useState(false)
  const big = isDisplayMode
  const he = lang === 'he'
  const r = roundAt(n)
  const answer = simplest(times(r.a, r.b))
  const yes = same(r.his, answer)
  const verdict = yes ? GREEN_DARK : RED
  const next = () => { setN((v) => v + 1); setShown(false) }

  // the sum, centred in the left half
  const SZ = 64
  const wa = fracWidth(r.a.n, r.a.d, SZ)
  const wb = fracWidth(r.b.n, r.b.d, SZ)
  const wh = fracWidth(r.his.n, r.his.d, SZ)
  const GAP = 84
  const x0 = 370 - (wa + wb + wh + 2 * GAP + 20) / 2
  const ca = x0 + wa / 2
  const cTimes = x0 + wa + GAP / 2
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
        <text x={x + 170} y="282" fontFamily={FONT} fontSize="26" fontWeight="700" fill={INK} {...svgText(lang, 'middle')}>{up ? t(lang, 'true', 'vrai', 'נכון') : t(lang, 'false', 'faux', 'לא נכון')}</text>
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
          <text x="40" y="100" fontFamily={FONT} fontSize="34" fontWeight="900" fill={INK} {...svgText(lang)}>{t(lang, 'Mr Bowen’s answer:', 'La réponse de M. Bowen' + NB + ':', 'התשובה של מר בואן:')}</text>
          <Frac x={ca} y={206} top={r.a.n} bottom={r.a.d} size={SZ} fill={INK} />
          <text x={cTimes} y="230" fontFamily={FONT} fontSize="70" fontWeight="900" fill={INK} textAnchor="middle">×</text>
          <Frac x={cb} y={206} top={r.b.n} bottom={r.b.d} size={SZ} fill={INK} />
          <text x={cEq} y="230" fontFamily={FONT} fontSize="70" fontWeight="900" fill={INK} textAnchor="middle">=</text>
          <rect x={ch - wh / 2 - 18} y="132" width={wh + 36} height="148" rx="16" fill="none" stroke={shown ? verdict : KEY} strokeWidth="5" strokeDasharray={shown ? undefined : '12 8'} />
          <Frac x={ch} y={206} top={r.his.n} bottom={r.his.d} size={SZ} fill={shown ? verdict : KEY} />

          {card(760, true)}
          {card(1124, false)}

          {shown ? (
            <g>
              <text x={he ? 140 : 40} y="388" fontFamily={FONT} fontSize="34" fontWeight="900" fill={INK} {...svgText(lang)}>{t(lang, 'The answer:', 'La réponse' + NB + ':', 'התשובה:')}</text>
              <Frac x={he ? 80 : 300} y={376} top={answer.n} bottom={answer.d} size={50} fill={GREEN_DARK} />
              <text x="40" y="510" fontFamily={FONT} fontSize="30" fontWeight="900" fill={verdict} {...svgText(lang)}>{pick3(lang, r.why)}</text>
            </g>
          ) : (
            <text x="40" y="440" fontFamily={FONT} fontSize="30" fontWeight="900" fill={MUTED} {...svgText(lang)}>
              {t(lang, 'Everyone answers at once. Wrong? Sit down.', 'Tout le monde répond en même temps. Faux' + NB + '? Assieds-toi.', 'כולם עונים יחד. טעיתם? שבו.')}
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
