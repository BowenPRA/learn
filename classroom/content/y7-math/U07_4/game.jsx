// content/y7-math/U07_4/game.jsx
// × OR ÷? — a game for the whole class, standing. One sign is missing between
// two fractions. Arms up: ×. Arms down: ÷. Show the answer puts the sign in the
// box, ticks the right card and prints the working. The idea is the Teacher
// Resource's sheet for 7.4 ("put in × or ÷"), with new numbers. Eight rounds in
// a fixed order with the traps of the lesson — the same two fractions both ways
// (1 and 2), an answer bigger than the first fraction, so ÷ (3, 7), and
// 1/2 ? 1/2 = 1 (5) — then random rounds, the same each time for a given round
// number. Every answer is in its simplest form. English, French and Hebrew
// (words.js); the sums stay left to right.
import { useState } from 'react'
import { ChevronRight, Eye, RotateCcw } from 'lucide-react'
import { ArmsFigure } from '../../y7-science/U03_4/bodies.jsx'
import { fracWidth } from '../U07_1a/measure.js'
import { Btn, Frac, FONT, INK, KEY, MUTED, RULE, BLUE, GREEN_DARK, GREEN_T } from '../U07_1a/parts.jsx'
import { NB, F, times, divide, flip, simplest, gcd, txt } from './frac.js'
import { t, svgText, say, ltr } from './words.js'

const FIXED = [
  { a: F(1, 3), b: F(1, 4), op: '×' },
  { a: F(1, 3), b: F(1, 4), op: '÷' },
  { a: F(2, 5), b: F(1, 2), op: '÷' },
  { a: F(3, 4), b: F(2, 3), op: '×' },
  { a: F(1, 2), b: F(1, 2), op: '÷' },
  { a: F(5, 6), b: F(2, 5), op: '×' },
  { a: F(5, 8), b: F(5, 6), op: '÷' },
  { a: F(4, 9), b: F(2, 3), op: '×' },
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
  const R = rng(i * 7919 + 47)
  const pick = (lo, hi) => lo + Math.floor(R() * (hi - lo + 1))
  const proper = () => {
    const d = pick(2, 9)
    let n = pick(1, d - 1)
    while (gcd(n, d) !== 1) n = pick(1, d - 1)
    return F(n, d)
  }
  return { a: proper(), b: proper(), op: R() < 0.5 ? '×' : '÷' }
}

const roundAt = (i) => (i < FIXED.length ? FIXED[i] : randomRound(i))
const widthOf = (f, size) => (f.d === 1 ? String(f.n).length * size * 0.9 + 10 : fracWidth(f.n, f.d, size))

// A whole number or a fraction, centred on x, its line at y.
function Num({ x, y, f, size, fill = INK }) {
  if (f.d === 1) return <text x={x} y={y + size * 0.5} fontFamily={FONT} fontSize={size * 1.45} fontWeight="900" fill={fill} textAnchor="middle">{f.n}</text>
  return <Frac x={x} y={y} top={f.n} bottom={f.d} size={size} fill={fill} />
}

export function TimesOrDivide({ lang = 'en', isDisplayMode = false }) {
  const [n, setN] = useState(0)
  const [shown, setShown] = useState(false)
  const big = isDisplayMode
  const r = roundAt(n)
  const isTimes = r.op === '×'
  const raw = isTimes ? times(r.a, r.b) : divide(r.a, r.b)
  const c = simplest(raw)
  const next = () => { setN((v) => v + 1); setShown(false) }

  // the sum, centred in the left half: a [?] b = c
  const SZ = 64
  const BOX = 104
  const GAP = 40
  const wa = widthOf(r.a, SZ)
  const wb = widthOf(r.b, SZ)
  const wc = widthOf(c, SZ)
  const total = wa + GAP + BOX + GAP + wb + GAP + 50 + GAP + wc
  const x0 = 370 - total / 2
  const ca = x0 + wa / 2
  const cBox = x0 + wa + GAP + BOX / 2
  const cb = x0 + wa + GAP + BOX + GAP + wb / 2
  const cEq = x0 + wa + GAP + BOX + GAP + wb + GAP + 25
  const cc = x0 + total - wc / 2

  // the working, written out: 1/3 × 4/1 = 4/3
  const second = isTimes ? r.b : flip(r.b)
  const work = `${txt(r.a)} × ${txt(second)} = ${txt(raw)}${raw.n === c.n && raw.d === c.d ? '' : ` = ${txt(c)}`}`
  const rule = isTimes
    ? t(lang, '× : tops × tops, bottoms × bottoms.', '×' + NB + ': numérateurs ×, dénominateurs ×.', '× : מונה × מונה, מכנה × מכנה.')
    : t(lang, '÷ : flip the second, then ×.', '÷' + NB + ': retourne la deuxième, puis ×.', '÷ : הפכו את השני, ואז ×.')

  const card = (x, up) => {
    const right = shown && up === isTimes
    const fade = shown && up !== isTimes
    return (
      <g opacity={fade ? 0.3 : 1}>
        <rect x={x} y="40" width="340" height="262" rx="20" fill={right ? GREEN_T : '#f7fafc'} stroke={right ? GREEN_DARK : RULE} strokeWidth={right ? 6 : 3} />
        <ArmsFigure x={x + 110} y={160} up={up} color={up ? BLUE : KEY} s={0.95} />
        <text x={x + 250} y="196" fontFamily={FONT} fontSize="120" fontWeight="900" fill={up ? BLUE : KEY} textAnchor="middle">{up ? '×' : '÷'}</text>
        <text x={x + 170} y="276" fontFamily={FONT} fontSize="30" fontWeight="900" fill={up ? BLUE : KEY} {...svgText(lang, 'middle')}>{up ? t(lang, 'ARMS UP', 'BRAS EN HAUT', 'ידיים למעלה') : t(lang, 'ARMS DOWN', 'BRAS EN BAS', 'ידיים למטה')}</text>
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
          <text x="40" y="100" fontFamily={FONT} fontSize="34" fontWeight="900" fill={INK} {...svgText(lang)}>{t(lang, 'Which sign is missing?', 'Quel signe manque' + NB + '?', 'איזה סימן חסר?')}</text>
          <Num x={ca} y={206} f={r.a} size={SZ} />
          <rect x={cBox - BOX / 2} y="142" width={BOX} height="128" rx="16" fill={shown ? GREEN_T : 'none'} stroke={shown ? GREEN_DARK : KEY} strokeWidth="5" strokeDasharray={shown ? undefined : '12 8'} />
          <text x={cBox} y={shown ? 236 : 240} fontFamily={FONT} fontSize={shown ? 84 : 76} fontWeight="900" fill={shown ? GREEN_DARK : KEY} textAnchor="middle">{shown ? r.op : '?'}</text>
          <Num x={cb} y={206} f={r.b} size={SZ} />
          <text x={cEq} y="230" fontFamily={FONT} fontSize="70" fontWeight="900" fill={INK} textAnchor="middle">=</text>
          <Num x={cc} y={206} f={c} size={SZ} />

          {card(760, true)}
          {card(1124, false)}

          {shown ? (
            <g>
              <text x="40" y="420" fontFamily={FONT} fontSize="34" fontWeight="900" fill={GREEN_DARK} {...svgText(lang)}>{rule}</text>
              <text x="40" y="490" fontFamily={FONT} fontSize="40" fontWeight="900" fill={INK} textAnchor="start">{lang === 'he' ? ltr(work) : work}</text>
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
