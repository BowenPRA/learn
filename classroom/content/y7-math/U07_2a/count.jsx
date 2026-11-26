// content/y7-math/U07_2a/count.jsx
// COUNT THE PIECES — two fractions with the same denominator as pizzas, added one
// move a press, so the class says each move before it is shown:
//
//   say       the fractions in English: "three eighths", "two eighths"
//   together  the slices go into one pizza (the old pizzas fade)
//   count     the slices are numbered: the numerator is 3 + 2 = 5
//   name      the slices are still eighths: the denominator stays 8
//
// The slices from the first fraction have a red topping and those from the
// second a green one, as in 7.2 Part 2. The answer stays "?" until the class has
// counted, and its bottom stays "?" until the last press. In French and Hebrew
// the English words stay, with the translation under them: the English is what
// is being taught.
import { useState } from 'react'
import { ChevronRight, Undo2, RotateCcw, SkipForward } from 'lucide-react'
import { fracWidth } from '../U07_1a/measure.js'
import { Btn, Frac, FONT, INK, KEY, MUTED, RULE, BLUE, GREEN_DARK, GREEN_T, CRUST, CHEESE, SAUCE } from '../U07_1a/parts.jsx'
import { F, say as aloud } from './frac.js'
import { t, pick3, svgText, say } from './words.js'

const BASIL = '#3f8f3a'
const R = 78
const PIE_Y = 404
const XA = 330
const XB = 710
const XS = 1090
const LINE_Y = 132
const SZ = 84

const rad = (deg) => (deg * Math.PI) / 180
const r1 = (v) => Math.round(v * 10) / 10
const pt = (r, deg) => `${r1(r * Math.cos(rad(deg)))} ${r1(r * Math.sin(rad(deg)))}`
const wedge = (r, a0, a1) => `M 0 0 L ${pt(r, a0)} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${pt(r, a1)} Z`

// One pizza at the origin: one entry per slice, 'a', 'b' or null (an empty, dashed slice).
function Pizza({ slices }) {
  const step = 360 / slices.length
  return (
    <g>
      {slices.map((who, i) => {
        const a0 = -90 + i * step
        const a1 = a0 + step
        const mid = (a0 + a1) / 2
        if (!who) return <path key={i} d={wedge(R, a0, a1)} fill="#f6f7f8" stroke="#9aa5b1" strokeWidth="2.5" strokeDasharray="7 6" strokeLinejoin="round" />
        return (
          <g key={i}>
            <path d={wedge(R, a0, a1)} fill={CRUST} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
            <path d={wedge(R * 0.84, a0 + 1, a1 - 1)} fill={CHEESE} />
            <circle cx={r1(R * 0.56 * Math.cos(rad(mid)))} cy={r1(R * 0.56 * Math.sin(rad(mid)))} r="8" fill={who === 'a' ? SAUCE : BASIL} />
          </g>
        )
      })}
    </g>
  )
}

const MOVES = ['start', 'say', 'together', 'count', 'name']
// [English, French, Hebrew]: the move the next press makes.
const BUTTON = {
  say: ['Say it', 'Dis-le', 'אמרו בקול'],
  together: ['Put them together', 'Rassemble-les', 'צרפו יחד'],
  count: ['Count the slices', 'Compte les parts', 'ספרו את החתיכות'],
  name: ['Name the slices', 'Nomme les parts', 'תנו שם לחתיכות'],
}
const LAST = MOVES.length - 1

// The words under a fraction: English, and in French or Hebrew the translation under it.
function Words({ x, n, d, lang, fill = INK, show }) {
  if (!show) return null
  return (
    <g>
      <text x={x} y="252" fontFamily={FONT} fontSize="34" fontWeight="900" fill={fill} textAnchor="middle">{aloud(n, d, 'en')}</text>
      {(lang === 'fr' || lang === 'he') && <text x={x} y="288" fontFamily={FONT} fontSize="26" fontWeight="700" fill={MUTED} {...svgText(lang, 'middle')}>{aloud(n, d, lang)}</text>}
    </g>
  )
}

export function CountThePieces({ lang = 'en', isDisplayMode = false, sums = [] }) {
  const [si, setSi] = useState(0)
  const [k, setK] = useState(0)
  const big = isDisplayMode
  const s = sums[si] || sums[0]
  const { a, b } = s
  const d = a.d
  const N = a.n + b.n
  const said = k >= 1
  const together = k >= 2
  const counted = k >= 3
  const named = k >= 4
  const reset = (n) => { setSi(n); setK(0) }

  const sliceA = Array.from({ length: d }, (_, i) => (i < a.n ? 'a' : null))
  const sliceB = Array.from({ length: d }, (_, i) => (i < b.n ? 'b' : null))
  const sliceS = Array.from({ length: d }, (_, i) => (i < a.n ? 'a' : i < N ? 'b' : null))
  const step = 360 / d
  const wAns = fracWidth(N, d, SZ)

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />
          {sums.length > 1 && (
            <text x="28" y="44" fontFamily={FONT} fontSize="24" fontWeight="800" fill={MUTED} {...svgText(lang)}>{t(lang, `Sum ${si + 1} of ${sums.length}`, `Calcul ${si + 1} sur ${sums.length}`, `תרגיל ${si + 1} מתוך ${sums.length}`)}</text>
          )}

          {/* the sum */}
          <Frac x={XA} y={LINE_Y} top={a.n} bottom={a.d} size={SZ} fill={BLUE} />
          <text x={(XA + XB) / 2} y={LINE_Y + 26} fontFamily={FONT} fontSize="80" fontWeight="900" fill={INK} textAnchor="middle">+</text>
          <Frac x={XB} y={LINE_Y} top={b.n} bottom={b.d} size={SZ} fill={KEY} />
          <text x={(XB + XS) / 2} y={LINE_Y + 26} fontFamily={FONT} fontSize="80" fontWeight="900" fill={INK} textAnchor="middle">=</text>
          {named && <rect x={XS - wAns / 2 - 26} y={LINE_Y - 106} width={wAns + 52} height="200" rx="18" fill={GREEN_T} stroke={GREEN_DARK} strokeWidth="4" />}
          {counted ? (
            <g>
              <text x={XS} y={LINE_Y - SZ * 0.22} fontFamily={FONT} fontSize={SZ} fontWeight="900" fill={GREEN_DARK} textAnchor="middle">{N}</text>
              <line x1={r1(XS - wAns / 2)} y1={LINE_Y} x2={r1(XS + wAns / 2)} y2={LINE_Y} stroke={GREEN_DARK} strokeWidth="6" strokeLinecap="round" />
              <text x={XS} y={LINE_Y + SZ * 0.86} fontFamily={FONT} fontSize={SZ} fontWeight="900" fill={named ? GREEN_DARK : RULE} textAnchor="middle">{named ? d : '?'}</text>
            </g>
          ) : (
            <text x={XS} y={LINE_Y + 32} fontFamily={FONT} fontSize="100" fontWeight="900" fill={RULE} textAnchor="middle">?</text>
          )}

          {/* the words */}
          <Words x={XA} n={a.n} d={a.d} lang={lang} fill={BLUE} show={said} />
          <Words x={XB} n={b.n} d={b.d} lang={lang} fill={KEY} show={said} />
          <Words x={XS} n={N} d={d} lang={lang} fill={GREEN_DARK} show={named} />

          {/* the pizzas */}
          <g style={{ opacity: together ? 0.3 : 1, transition: 'opacity 0.6s' }}>
            <g transform={`translate(${XA} ${PIE_Y})`}><Pizza slices={sliceA} /></g>
            <g transform={`translate(${XB} ${PIE_Y})`}><Pizza slices={sliceB} /></g>
          </g>
          <g style={{ opacity: together ? 1 : 0, transition: 'opacity 0.6s' }}>
            <line x1={XB + R + 22} y1={PIE_Y} x2={XS - R - 40} y2={PIE_Y} stroke={MUTED} strokeWidth="5" strokeLinecap="round" />
            <path d={`M ${XS - R - 22} ${PIE_Y} l -22 -13 l 0 26 z`} fill={MUTED} />
            <g transform={`translate(${XS} ${PIE_Y})`}>
              <Pizza slices={sliceS} />
              {counted && sliceS.map((who, i) => (who ? (
                <text key={i} x={r1((R + 20) * Math.cos(rad(-90 + (i + 0.5) * step)))} y={r1((R + 20) * Math.sin(rad(-90 + (i + 0.5) * step)) + 10)}
                  fontFamily={FONT} fontSize="28" fontWeight="900" fill={who === 'a' ? BLUE : KEY} textAnchor="middle">{i + 1}</text>
              ) : null))}
            </g>
          </g>
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="slate" icon={Undo2} disabled={k === 0} onClick={() => setK((v) => Math.max(0, v - 1))}>{say(lang, t(lang, 'Back', 'Retour', 'אחורה'))}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={k === LAST} onClick={() => setK((v) => Math.min(LAST, v + 1))}>
          {say(lang, k === LAST ? t(lang, 'Done', 'Fini', 'סיום') : pick3(lang, BUTTON[MOVES[k + 1]]))}
        </Btn>
        {sums.length > 1 && (
          <Btn big={big} tone="blue" icon={SkipForward} disabled={si === sums.length - 1} onClick={() => reset(si + 1)}>{say(lang, t(lang, 'Next sum', 'Calcul suivant', 'התרגיל הבא'))}</Btn>
        )}
        <Btn big={big} tone="teal" icon={RotateCcw} disabled={k === 0 && si === 0} onClick={() => reset(0)}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>
      </div>
    </div>
  )
}

// Slide 3: the starter (3/8 + 2/8), then 2/7 + 4/7.
const SUMS = [{ a: F(3, 8), b: F(2, 8) }, { a: F(2, 7), b: F(4, 7) }]

export function CountPieces(props) {
  return <CountThePieces {...props} sums={SUMS} />
}
