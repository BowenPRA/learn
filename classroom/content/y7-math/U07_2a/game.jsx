// content/y7-math/U07_2a/game.jsx
// MORE THAN 1? — a game for the whole class, standing. Two fractions: arms up if
// they add up to more than 1, arms down if less. Show the answer works the sum
// (over the lowest common denominator), lays both fractions end to end on a
// line from 0 to 2, and says why in one sentence. Eight rounds in a fixed order
// — both more than a half (4, 7), both less (2, 3), one of each (1, 5, 6, 8),
// with traps: big numbers that are a small amount (3), and 5/9 + 5/9 (7), which
// looks like 10/18 to anyone who adds the bottoms — then random rounds, the same
// each time for a given round number. No round adds up to exactly 1.
import { useState } from 'react'
import { ChevronRight, Eye, RotateCcw } from 'lucide-react'
import { ArmsFigure } from '../../y7-science/U03_4/bodies.jsx'
import { fracWidth, mixedWidth } from '../U07_1a/measure.js'
import { Btn, Frac, Mixed, FONT, INK, KEY, MUTED, RULE, BLUE, GREEN_DARK, GREEN_T, RED, SHADE } from '../U07_1a/parts.jsx'
import { F, add, gcd, lcm } from './frac.js'
import { t, svgText, say, ltr } from './words.js'

const NBSP = ' '
const SB = '#f3b98a'

const FIXED = [
  [F(6, 7), F(2, 7)],
  [F(2, 5), F(3, 10)],
  [F(5, 11), F(4, 11)],
  [F(4, 5), F(7, 10)],
  [F(1, 2), F(2, 5)],
  [F(7, 8), F(1, 4)],
  [F(5, 9), F(5, 9)],
  [F(5, 12), F(1, 2)],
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

const PAIRS = [[2, 4], [2, 6], [2, 8], [2, 10], [2, 12], [3, 6], [3, 9], [3, 12], [4, 8], [4, 12], [5, 10], [6, 12], [3, 4], [4, 6], [2, 3], [2, 5], [5, 5], [7, 7], [8, 8], [9, 9], [11, 11]]

function randomRound(i) {
  const R = rng(i * 7919 + 61)
  const pick = (lo, hi) => lo + Math.floor(R() * (hi - lo + 1))
  for (;;) {
    const [d1, d2] = PAIRS[pick(0, PAIRS.length - 1)]
    const fr = (d) => { let n = pick(1, d - 1); while (gcd(n, d) !== 1) n = pick(1, d - 1); return n }
    const pair = R() < 0.5 ? [F(fr(d1), d1), F(fr(d2), d2)] : [F(fr(d2), d2), F(fr(d1), d1)]
    if (add(pair[0], pair[1]).N !== lcm(d1, d2)) return pair
  }
}

const roundAt = (i) => (i < FIXED.length ? FIXED[i] : randomRound(i))

function why(a, b, w, lang) {
  const more = w.N > w.D
  if (2 * a.n > a.d && 2 * b.n > b.d) return t(lang, 'Both are more than a half, so more than 1.', `Les deux sont plus grands qu’un demi${NBSP}: plus de 1.`, 'שניהם גדולים מחצי, ולכן יותר מ-1.')
  if (2 * a.n < a.d && 2 * b.n < b.d) return t(lang, 'Both are less than a half, so less than 1.', `Les deux sont plus petits qu’un demi${NBSP}: moins de 1.`, 'שניהם קטנים מחצי, ולכן פחות מ-1.')
  // In Hebrew the fractions sit in isolates (ltr), or 11/12 would print as 12/11.
  return more
    ? t(lang, `${w.N}/${w.D} is more than ${w.D}/${w.D}.`, `${w.N}/${w.D}, c’est plus que ${w.D}/${w.D}.`, `${ltr(`${w.N}/${w.D}`)} זה יותר מ-${ltr(`${w.D}/${w.D}`)}.`)
    : t(lang, `${w.N}/${w.D} is less than ${w.D}/${w.D}.`, `${w.N}/${w.D}, c’est moins que ${w.D}/${w.D}.`, `${ltr(`${w.N}/${w.D}`)} זה פחות מ-${ltr(`${w.D}/${w.D}`)}.`)
}

// The answer in its simplest form: a fraction, or a mixed number.
function Answer({ w, x, y, size, fill }) {
  if (w.w && w.r) return <Mixed x={x} y={y} whole={w.w} top={w.r} bottom={w.sd} size={size} fill={fill} />
  return <Frac x={x + fracWidth(w.sn, w.sd, size * 0.8) / 2} y={y} top={w.sn} bottom={w.sd} size={size * 0.8} fill={fill} />
}
const answerWidth = (w, size) => (w.w && w.r ? mixedWidth(w.w, w.r, w.sd, size) : fracWidth(w.sn, w.sd, size * 0.8))

// The working, left to right from x: a + b (= na/D + nb/D) = N/D (= the simplest form).
function Working({ a, b, w, y }) {
  const S = 38
  const items = [['f', a.n, a.d, BLUE], ['+'], ['f', b.n, b.d, KEY]]
  if (a.d !== b.d) items.push(['='], ['f', w.na, w.D, BLUE], ['+'], ['f', w.nb, w.D, KEY])
  items.push(['='], ['f', w.N, w.D, INK])
  const simpler = w.sd !== w.D || w.w
  let x = 40
  const out = []
  items.forEach((it, i) => {
    if (it[0] === 'f') {
      const fw = fracWidth(it[1], it[2], S)
      out.push(<Frac key={i} x={x + fw / 2} y={y} top={it[1]} bottom={it[2]} size={S} fill={it[3]} />)
      x += fw + 16
    } else {
      out.push(<text key={i} x={x + 16} y={y + 13} fontFamily={FONT} fontSize="38" fontWeight="900" fill={INK} textAnchor="middle">{it[0]}</text>)
      x += 48
    }
  })
  if (simpler) {
    out.push(<text key="eq" x={x + 16} y={y + 13} fontFamily={FONT} fontSize="38" fontWeight="900" fill={INK} textAnchor="middle">=</text>)
    out.push(<Answer key="ans" w={w} x={x + 48} y={y} size={46} fill={GREEN_DARK} />)
  }
  return <g>{out}</g>
}

// 0 to 2: both fractions end to end, cut into pieces of the common denominator.
const L0 = 70
const UNIT = 680
function NumberLine({ w, shown }) {
  const pw = UNIT / w.D
  const y = 398
  return (
    <g>
      {shown && (
        <g>
          {Array.from({ length: w.N }, (_, i) => (
            <rect key={i} x={L0 + i * pw} y={y} width={pw} height="44" fill={i < w.na ? SHADE : SB} stroke="#ffffff" strokeWidth="2" />
          ))}
          <rect x={L0} y={y} width={w.na * pw} height="44" fill="none" stroke={BLUE} strokeWidth="3" />
          <rect x={L0 + w.na * pw} y={y} width={w.nb * pw} height="44" fill="none" stroke={KEY} strokeWidth="3" />
        </g>
      )}
      <line x1={L0} y1={y + 44} x2={L0 + 2 * UNIT} y2={y + 44} stroke={INK} strokeWidth="4" strokeLinecap="round" />
      {[0, 1, 2].map((v) => (
        <g key={v}>
          <line x1={L0 + v * UNIT} y1={v === 1 ? y - 16 : y + 30} x2={L0 + v * UNIT} y2={y + 58} stroke={v === 1 ? RED : INK} strokeWidth={v === 1 ? 6 : 4} strokeLinecap="round" />
          <text x={L0 + v * UNIT} y={y + 92} fontFamily={FONT} fontSize={v === 1 ? 34 : 28} fontWeight="900" fill={v === 1 ? RED : MUTED} textAnchor="middle">{v}</text>
        </g>
      ))}
    </g>
  )
}

export function MoreThanOne({ lang = 'en', isDisplayMode = false }) {
  const [n, setN] = useState(0)
  const [shown, setShown] = useState(false)
  const big = isDisplayMode
  const [a, b] = roundAt(n)
  const w = add(a, b)
  const more = w.N > w.D
  const verdict = GREEN_DARK
  const next = () => { setN((v) => v + 1); setShown(false) }

  // the sum, in the left half
  const SZ = 92
  const wa = fracWidth(a.n, a.d, SZ)
  const wb = fracWidth(b.n, b.d, SZ)
  const wq = shown ? answerWidth(w, 70) : 70
  const x0 = 60
  const cPlus = x0 + wa + 50
  const xb = x0 + wa + 100
  const cEq = xb + wb + 50
  const xq = xb + wb + 110

  const card = (x, up) => {
    const right = shown && up === more
    const fade = shown && up !== more
    return (
      <g opacity={fade ? 0.3 : 1}>
        <rect x={x} y="30" width="340" height="262" rx="20" fill={right ? GREEN_T : '#f7fafc'} stroke={right ? GREEN_DARK : RULE} strokeWidth={right ? 6 : 3} />
        <ArmsFigure x={x + 170} y={140} up={up} color={up ? BLUE : KEY} s={0.95} />
        <text x={x + 170} y="234" fontFamily={FONT} fontSize="30" fontWeight="900" fill={up ? BLUE : KEY} {...svgText(lang, 'middle')}>{up ? t(lang, 'ARMS UP', 'BRAS EN HAUT', 'ידיים למעלה') : t(lang, 'ARMS DOWN', 'BRAS EN BAS', 'ידיים למטה')}</text>
        <text x={x + 170} y="272" fontFamily={FONT} fontSize="28" fontWeight="800" fill={INK} {...svgText(lang, 'middle')}>{up ? t(lang, 'more than 1', 'plus de 1', 'יותר מ-1') : t(lang, 'less than 1', 'moins de 1', 'פחות מ-1')}</text>
        {right && (
          <g>
            <circle cx={x + 306} cy="64" r="22" fill={GREEN_DARK} />
            <path d={`M ${x + 294} 64 l 8 8 l 14 -16`} stroke="#ffffff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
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
          <text x="40" y="52" fontFamily={FONT} fontSize="26" fontWeight="800" fill={MUTED} {...svgText(lang)}>{t(lang, `Round ${n + 1}`, `Manche ${n + 1}`, `סיבוב ${n + 1}`)}</text>
          <Frac x={x0 + wa / 2} y={168} top={a.n} bottom={a.d} size={SZ} fill={BLUE} />
          <text x={cPlus} y="196" fontFamily={FONT} fontSize="76" fontWeight="900" fill={INK} textAnchor="middle">+</text>
          <Frac x={xb + wb / 2} y={168} top={b.n} bottom={b.d} size={SZ} fill={KEY} />
          <text x={cEq} y="194" fontFamily={FONT} fontSize="76" fontWeight="900" fill={INK} textAnchor="middle">=</text>
          <rect x={xq - 16} y="90" width={wq + 32} height="156" rx="16" fill="none" stroke={shown ? verdict : KEY} strokeWidth="5" strokeDasharray={shown ? undefined : '12 8'} />
          {shown
            ? <Answer w={w} x={xq} y={168} size={70} fill={verdict} />
            : <text x={xq + wq / 2} y="200" fontFamily={FONT} fontSize="90" fontWeight="900" fill={KEY} textAnchor="middle">?</text>}

          {card(760, true)}
          {card(1124, false)}

          {shown ? (
            <Working a={a} b={b} w={w} y={328} />
          ) : (
            <text x="40" y="340" fontFamily={FONT} fontSize="30" fontWeight="900" fill={MUTED} {...svgText(lang)}>
              {t(lang, 'Everyone answers at once. Wrong? Sit down.', `Tout le monde répond en même temps. Faux${NBSP}? Assieds-toi.`, 'כולם עונים יחד. טעיתם? שבו.')}
            </text>
          )}
          <NumberLine w={w} shown={shown} />
          {shown && (
            <text x="40" y="546" fontFamily={FONT} fontSize="30" fontWeight="900" fill={verdict} {...svgText(lang)}>{why(a, b, w, lang)}</text>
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
