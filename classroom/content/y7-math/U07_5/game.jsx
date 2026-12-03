// content/y7-math/U07_5/game.jsx
// RIGHT OR WRONG? — a game for the whole class, standing. Each round shows a
// fraction of a number and an easy way to work it out. Arms up: the easy way
// is right. Arms down: it is wrong. Show the answer ticks the right card and
// prints why, then the right working. Ten rounds in a fixed order, five right
// and five wrong, with the traps of the lesson: factors that add to the bottom
// instead of multiplying (2: ÷ 6 ÷ 6 for 1/12; 4: ÷ 5 ÷ 5 for 1/10), tenths
// that keep the old top (6: 3/5 is 6/10, not 3/10; 10: 3/20 is 15/100), and
// taking away the wrong number of parts (8: 3/5 is two parts away, not one).
// English, French and Hebrew (words.js); the sums stay left to right.
import { useState } from 'react'
import { ChevronRight, Eye, RotateCcw } from 'lucide-react'
import { ArmsFigure } from '../../y7-science/U03_4/bodies.jsx'
import { Btn, Frac, FONT, INK, KEY, MUTED, RULE, BLUE, RED, GREEN_DARK, GREEN_T } from '../U07_1a/parts.jsx'
import { t, svgText, say, ltr, NB } from './words.js'

// n/d × N, the easy way, is it right, why, and the right working
const ROUNDS = [
  { n: 1, d: 6, N: 120, easy: '120 ÷ 2 ÷ 3', ok: true, why: '6 = 2 × 3', fix: '120 ÷ 2 = 60, 60 ÷ 3 = 20' },
  { n: 1, d: 12, N: 240, easy: '240 ÷ 6 ÷ 6', ok: false, why: '6 × 6 = 36', fix: '240 ÷ 3 ÷ 4 = 20' },
  { n: 2, d: 5, N: 60, easy: '60 ÷ 10 × 4', ok: true, why: '2/5 = 4/10', fix: '60 ÷ 10 = 6, 6 × 4 = 24' },
  { n: 1, d: 10, N: 90, easy: '90 ÷ 5 ÷ 5', ok: false, why: '5 × 5 = 25', fix: '90 ÷ 2 ÷ 5 = 9' },
  { n: 9, d: 10, N: 500, easy: '500 − 50', ok: true, why: '1/10 × 500 = 50', fix: '500 − 50 = 450' },
  { n: 3, d: 5, N: 50, easy: '50 ÷ 10 × 3', ok: false, why: '3/5 = 6/10', fix: '50 ÷ 10 × 6 = 30' },
  { n: 1, d: 8, N: 320, easy: '320 ÷ 2 ÷ 4', ok: true, why: '8 = 2 × 4', fix: '320 ÷ 2 = 160, 160 ÷ 4 = 40' },
  { n: 3, d: 5, N: 100, easy: '100 − 20', ok: false, why: '100 − 20 = 80 = 4/5 × 100', fix: '100 − 20 − 20 = 60' },
  { n: 1, d: 15, N: 300, easy: '300 ÷ 3 ÷ 5', ok: true, why: '15 = 3 × 5', fix: '300 ÷ 3 = 100, 100 ÷ 5 = 20' },
  { n: 3, d: 20, N: 400, easy: '400 ÷ 100 × 3', ok: false, why: '3/20 = 15/100', fix: '400 ÷ 100 × 15 = 60' },
]

function Tick({ x, y, s = 1 }) {
  return <path d={`M ${x - 34 * s} ${y} l ${24 * s} ${24 * s} l ${46 * s} ${-52 * s}`} stroke={GREEN_DARK} strokeWidth={16 * s} fill="none" strokeLinecap="round" strokeLinejoin="round" />
}

function Cross({ x, y, s = 1 }) {
  const a = 30 * s
  return <path d={`M ${x - a} ${y - a} L ${x + a} ${y + a} M ${x + a} ${y - a} L ${x - a} ${y + a}`} stroke={RED} strokeWidth={16 * s} fill="none" strokeLinecap="round" />
}

export function RightOrWrong({ lang = 'en', isDisplayMode = false }) {
  const [n, setN] = useState(0)
  const [shown, setShown] = useState(false)
  const big = isDisplayMode
  const r = ROUNDS[n]
  const lastRound = n === ROUNDS.length - 1
  const next = () => { setN((v) => Math.min(ROUNDS.length - 1, v + 1)); setShown(false) }
  const L = (s) => (lang === 'he' ? ltr(s) : s)

  const card = (x, up) => {
    const right = shown && up === r.ok
    const fade = shown && up !== r.ok
    return (
      <g opacity={fade ? 0.3 : 1}>
        <rect x={x} y="40" width="340" height="262" rx="20" fill={right ? GREEN_T : '#f7fafc'} stroke={right ? GREEN_DARK : RULE} strokeWidth={right ? 6 : 3} />
        <ArmsFigure x={x + 100} y={160} up={up} color={up ? BLUE : KEY} s={0.95} />
        {up ? <Tick x={x + 246} y={150} s={1.15} /> : <Cross x={x + 246} y={150} s={1.1} />}
        <text x={x + 170} y="276" fontFamily={FONT} fontSize="30" fontWeight="900" fill={up ? BLUE : KEY} {...svgText(lang, 'middle')}>
          {up ? t(lang, 'ARMS UP', 'BRAS EN HAUT', 'ידיים למעלה') : t(lang, 'ARMS DOWN', 'BRAS EN BAS', 'ידיים למטה')}
        </text>
      </g>
    )
  }

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 560" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="560" rx="16" fill="#ffffff" />

          {/* the question */}
          <text x="40" y="54" fontFamily={FONT} fontSize="26" fontWeight="800" fill={MUTED} {...svgText(lang)}>{t(lang, `Round ${n + 1} of ${ROUNDS.length}`, `Manche ${n + 1} sur ${ROUNDS.length}`, `סיבוב ${n + 1} מתוך ${ROUNDS.length}`)}</text>
          <text x="40" y="100" fontFamily={FONT} fontSize="34" fontWeight="900" fill={INK} {...svgText(lang)}>{t(lang, 'Is the easy way right?', 'La façon facile est-elle juste' + NB + '?', 'האם הדרך הקלה נכונה?')}</text>
          <Frac x={100} y={190} top={r.n} bottom={r.d} size={60} fill={INK} />
          <text x="180" y="212" fontFamily={FONT} fontSize="62" fontWeight="900" fill={INK} textAnchor="middle">×</text>
          <text x="222" y="216" fontFamily={FONT} fontSize="80" fontWeight="900" fill={INK} textAnchor="start">{r.N}</text>
          <path d="M 60 304 L 112 304" stroke={KEY} strokeWidth="6" strokeLinecap="round" />
          <path d="M 96 290 L 114 304 L 96 318" fill="none" stroke={KEY} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <text x="136" y="326" fontFamily={FONT} fontSize="60" fontWeight="900" fill={BLUE} textAnchor="start">{L(r.easy)}</text>

          {card(760, true)}
          {card(1124, false)}

          {shown ? (
            <g>
              <text x="40" y="440" fontFamily={FONT} fontSize="36" fontWeight="900" fill={r.ok ? GREEN_DARK : RED} textAnchor="start">{L(r.why)}</text>
              <text x="40" y="506" fontFamily={FONT} fontSize="42" fontWeight="900" fill={GREEN_DARK} textAnchor="start">{L(r.fix)}</text>
            </g>
          ) : (
            <text x="40" y="460" fontFamily={FONT} fontSize="30" fontWeight="900" fill={MUTED} {...svgText(lang)}>
              {t(lang, 'Everyone answers at once. Wrong? Sit down.', 'Tout le monde répond en même temps. Faux' + NB + '? Assieds-toi.', 'כולם עונים יחד. טעיתם? שבו.')}
            </text>
          )}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="teal" icon={Eye} disabled={shown} onClick={() => setShown(true)}>{say(lang, t(lang, 'Show the answer', 'Montrer la réponse', 'הצגת התשובה'))}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={lastRound} onClick={next}>{say(lang, t(lang, 'Next round', 'Manche suivante', 'לסיבוב הבא'))}</Btn>
        <Btn big={big} tone="slate" icon={RotateCcw} disabled={n === 0 && !shown} onClick={() => { setN(0); setShown(false) }}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>
      </div>
    </div>
  )
}
