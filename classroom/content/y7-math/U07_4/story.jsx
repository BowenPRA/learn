// content/y7-math/U07_4/story.jsx
// WHAT HAPPENS NEXT? — Mr Bowen's cat treats, a four-panel strip, one panel per
// press, so the class predicts each step before it is shown. Deadpan, never
// flagged as a joke:
//
//   1  Mr Bowen buys 3/4 kg of cat treats. (For the whole month.)
//   2  The bag says: 1/16 kg a day. (In small letters.)
//   3  The cat wants 3/16 kg a day. (It asks nicely.)
//   4  Mr Bowen says yes. (Every day.)
//   then the question the next slide answers — how many days do the treats
//   last? — and the clue: 3/4 ÷ 3/16. (3/4 × 16/3 = 48/12 = 4 days.)
//
// The bag's label and the cat's speech bubble carry the fraction as a picture
// (a stacked fraction and a sun for "a day"), so the panels need no words.
// The cat is 7.3's cat (U07_3/story.jsx), copied; Mr Bowen is the shared
// cartoon (src/lib/mrBowen.js). English, French and Hebrew (words.js);
// Hebrew keeps its fractions left to right (ltr).
import { useState } from 'react'
import { ChevronRight, Undo2, RotateCcw } from 'lucide-react'
import { MrBowen } from '../../y7-science/U03_coffee/dating.jsx'
import { Btn, Frac, FONT, INK, KEY, RULE, TEAL, BLUE } from '../U07_1a/parts.jsx'
import { NB } from './frac.js'
import { t, pick3, svgText, say, ltr } from './words.js'

const PANEL_W = 380
const PANEL_H = 370
const TOP = 20
const px = (i) => 30 + i * (PANEL_W + 20)
const FLOOR = TOP + PANEL_H - 25
const WALL = '#f6f1e7'
const BAG = '#e9c46a'
const BAG_TOP = '#d9a93f'
const TREAT = '#8b5a3c'
const TREAT_EDGE = '#5e3b24'
const FUR = '#e39a4b'
const FUR_DARK = '#b8702c'
const BOWEN = 0.5

// [English, French, Hebrew] lines under each panel
const CAPTIONS = [
  [['Mr Bowen buys 3/4 kg', 'of cat treats.', '(For the whole month.)'], ['M. Bowen achète 3/4 kg', 'de friandises pour chat.', '(Pour tout le mois.)'], [`מר בואן קונה ${ltr('3/4')} ק"ג`, 'חטיפים לחתול.', '(לכל החודש.)']],
  [['The bag says:', '1/16 kg a day.', '(In small letters.)'], ['Le sachet dit' + NB + ':', '1/16 kg par jour.', '(En petites lettres.)'], ['על השקית כתוב:', `${ltr('1/16')} ק"ג ביום.`, '(באותיות קטנות.)']],
  [['The cat wants', '3/16 kg a day.', '(It asks nicely.)'], ['Le chat veut', '3/16 kg par jour.', '(Il demande gentiment.)'], ['החתול רוצה', `${ltr('3/16')} ק"ג ביום.`, '(הוא מבקש יפה.)']],
  [['Mr Bowen says yes.', '(Every day.)'], ['M. Bowen dit oui.', '(Tous les jours.)'], ['מר בואן אומר כן.', '(כל יום.)']],
]
const LAST = 4 // panels 0-3, then the clue

/* ── the pieces ── */

// A bag of treats, (cx, top) the middle of its top edge; s scales it.
function Bag({ cx, top, s = 1, rotate = 0, label = null }) {
  return (
    <g transform={`translate(${cx} ${top}) rotate(${rotate}) scale(${s})`} strokeLinejoin="round">
      <path d="M -36 14 L 36 14 L 32 96 L -32 96 Z" fill={BAG} stroke={INK} strokeWidth="3" />
      <path d="M -36 14 L -30 0 L 30 0 L 36 14" fill={BAG_TOP} stroke={INK} strokeWidth="3" />
      {label ? (
        <g>
          <rect x="-28" y="24" width="56" height="64" rx="6" fill="#ffffff" stroke={INK} strokeWidth="1.5" />
          {label}
        </g>
      ) : (
        <g>
          <path d="M -20 56 q 16 -16 30 0 q -14 16 -30 0 z M 10 56 l 11 -9 l 0 18 z" fill={KEY} stroke={INK} strokeWidth="2" />
          <circle cx="-10" cy="53" r="2" fill={INK} />
        </g>
      )}
    </g>
  )
}

// A small sun: "a day".
function Sun({ x, y, r = 9 }) {
  return (
    <g stroke="#e0a100" strokeWidth="2.5" strokeLinecap="round">
      <circle cx={x} cy={y} r={r} fill="#ffd23f" />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4
        return <line key={i} x1={x + Math.cos(a) * (r + 3)} y1={y + Math.sin(a) * (r + 3)} x2={x + Math.cos(a) * (r + 8)} y2={y + Math.sin(a) * (r + 8)} />
      })}
    </g>
  )
}

// The cat's bowl on the floor; `treats` small treats in it.
function Bowl({ cx, treats = 0 }) {
  const base = FLOOR
  return (
    <g>
      {Array.from({ length: treats }, (_, i) => (
        <circle key={i} cx={cx - 26 + (i % 5) * 13} cy={base - 30 - Math.floor(i / 5) * 8} r="6.5" fill={TREAT} stroke={TREAT_EDGE} strokeWidth="1.5" />
      ))}
      <path d={`M ${cx - 46} ${base - 30} L ${cx + 46} ${base - 30} Q ${cx + 40} ${base} ${cx} ${base} Q ${cx - 40} ${base} ${cx - 46} ${base - 30} Z`} fill={BLUE} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
    </g>
  )
}

// A sitting cat (7.3's); (x, y) is where it sits. `pleased` closes its eyes.
function Cat({ x, y, s = 1, pleased = false }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <path d="M 28 -8 C 70 -10 72 -50 52 -78" fill="none" stroke={INK} strokeWidth="13" />
      <path d="M 28 -8 C 70 -10 72 -50 52 -78" fill="none" stroke={FUR} strokeWidth="8" />
      <ellipse cx="0" cy="-42" rx="34" ry="44" fill={FUR} stroke={INK} strokeWidth="3" />
      <path d="M -20 -60 Q -6 -54 -20 -46 M 20 -60 Q 6 -54 20 -46" fill="none" stroke={FUR_DARK} strokeWidth="4" />
      <path d="M -24 -112 L -20 -142 L -4 -124 Z M 24 -112 L 20 -142 L 4 -124 Z" fill={FUR} stroke={INK} strokeWidth="3" />
      <circle cx="0" cy="-102" r="28" fill={FUR} stroke={INK} strokeWidth="3" />
      {pleased ? (
        <path d="M -16 -106 Q -10 -112 -4 -106 M 4 -106 Q 10 -112 16 -106" fill="none" stroke={INK} strokeWidth="3" />
      ) : (
        <g fill={INK}><circle cx="-10" cy="-106" r="4" /><circle cx="10" cy="-106" r="4" /></g>
      )}
      <path d="M -4 -96 L 4 -96 L 0 -91 Z" fill="#d46a6a" stroke="none" />
      <path d="M -6 -92 L -30 -96 M -6 -90 L -30 -86 M 6 -92 L 30 -96 M 6 -90 L 30 -86" stroke={INK} strokeWidth="1.8" />
    </g>
  )
}

// Mr Bowen with his middle at x; his hands at [x, y] in his own frame.
function Bowen({ x, mood = 'happy', handLeft, handRight }) {
  return <MrBowen x={x} y={FLOOR - 268 * BOWEN} scale={BOWEN} mood={mood} handLeft={handLeft} handRight={handRight} />
}
// where a hand at [hx, hy] in his frame lands on the screen
const handAt = (x, [hx, hy]) => [x + hx * BOWEN, FLOOR - 268 * BOWEN + hy * BOWEN]

/* ── the four panels ── */
function Buy({ x }) {
  const hand = [-96, 70]
  const [hx, hy] = handAt(x + 230, hand)
  return (
    <g>
      <Bowen x={x + 230} handLeft={hand} />
      <Bag cx={hx} top={hy - 4} s={1} />
    </g>
  )
}

function Label({ x }) {
  return (
    <g>
      <Bag
        cx={x + PANEL_W / 2} top={TOP + 50} s={2.7}
        label={(
          <g>
            <Frac x={-6} y={50} top={1} bottom={16} size={16} fill={INK} />
            <Sun x={14} y={42} r={4} />
          </g>
        )}
      />
    </g>
  )
}

function Ask({ x }) {
  return (
    <g>
      <Bowl cx={x + 150} />
      <Cat x={x + 80} y={FLOOR} s={0.8} />
      <Bowen x={x + 310} />
      {/* the speech bubble */}
      <path d={`M ${x + 40} ${TOP + 40} h 150 a 16 16 0 0 1 16 16 v 92 a 16 16 0 0 1 -16 16 h -84 l -22 28 l -2 -28 h -42 a 16 16 0 0 1 -16 -16 v -92 a 16 16 0 0 1 16 -16 z`} fill="#ffffff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <Frac x={x + 98} y={TOP + 100} top={3} bottom={16} size={40} fill={INK} />
      <Sun x={x + 160} y={TOP + 96} r={12} />
    </g>
  )
}

function Pour({ x }) {
  const hand = [-130, 40]
  const [hx, hy] = handAt(x + 290, hand)
  return (
    <g>
      <Bowl cx={x + 170} treats={10} />
      {[0, 1, 2].map((i) => <circle key={i} cx={hx - 46 - i * 6} cy={hy + 40 + i * 22} r="6" fill={TREAT} stroke={TREAT_EDGE} strokeWidth="1.5" />)}
      <Cat x={x + 70} y={FLOOR} s={0.8} pleased />
      <Bowen x={x + 290} handLeft={hand} />
      <Bag cx={hx} top={hy} s={0.9} rotate={-125} />
    </g>
  )
}

const PANELS = [Buy, Label, Ask, Pour]

export function TreatsStory({ lang = 'en', isDisplayMode = false }) {
  const [k, setK] = useState(0) // panels 0..k are shown; k = 4 adds the clue
  const big = isDisplayMode
  const L = (row) => pick3(lang, row)
  const asked = k >= 3

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1640 610" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1640" height="610" rx="16" fill="#ffffff" />
          <defs>
            {PANELS.map((_, i) => (
              <clipPath key={i} id={`treats-p${i}`}><rect x={px(i)} y={TOP} width={PANEL_W} height={PANEL_H} rx="20" /></clipPath>
            ))}
          </defs>
          {PANELS.map((Panel, i) => {
            const x = px(i)
            const shown = i <= k
            return (
              <g key={i}>
                <rect x={x} y={TOP} width={PANEL_W} height={PANEL_H} rx="20" fill={shown ? WALL : '#f4f6f8'} />
                {shown ? (
                  <g clipPath={`url(#treats-p${i})`}>
                    <rect x={x} y={FLOOR} width={PANEL_W} height={TOP + PANEL_H - FLOOR} fill="#e4d6c1" />
                    <line x1={x} y1={FLOOR} x2={x + PANEL_W} y2={FLOOR} stroke="#b9a68a" strokeWidth="3" />
                    <Panel x={x} />
                  </g>
                ) : (
                  <text x={x + PANEL_W / 2} y={TOP + 240} fontFamily={FONT} fontSize="150" fontWeight="900" fill={RULE} textAnchor="middle">?</text>
                )}
                <rect x={x} y={TOP} width={PANEL_W} height={PANEL_H} rx="20" fill="none" stroke={shown ? '#c9d3dc' : RULE} strokeWidth="3" strokeDasharray={shown ? undefined : '10 8'} />
                <circle cx={x + PANEL_W - 32} cy={TOP + 32} r="22" fill={shown ? BLUE : RULE} />
                <text x={x + PANEL_W - 32} y={TOP + 41} fontFamily={FONT} fontSize="28" fontWeight="900" fill="#ffffff" textAnchor="middle">{i + 1}</text>
                {shown && L(CAPTIONS[i]).map((line, j) => (
                  <text key={j} x={x + PANEL_W / 2} y={TOP + PANEL_H + 34 + j * 32} fontFamily={FONT} fontSize="26" fontWeight={line.startsWith('(') ? 700 : 900} fill={INK} {...svgText(lang, 'middle')}>{line}</text>
                ))}
              </g>
            )
          })}
          {asked && (
            <g>
              <rect x="30" y="510" width="1580" height="94" rx="16" fill="#e2f2f6" stroke={TEAL} strokeWidth="3" />
              <text x="820" y={k >= LAST ? 548 : 568} fontFamily={FONT} fontSize="32" fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>
                {t(lang, 'How many days do the treats last?', 'Les friandises durent combien de jours' + NB + '?', 'לכמה ימים יספיקו החטיפים?')}
              </text>
              {k >= LAST && (
                <text x="820" y="590" fontFamily={FONT} fontSize="30" fontWeight="900" fill={TEAL} {...svgText(lang, 'middle')}>
                  {t(lang, 'A clue: 3/4 ÷ 3/16', 'Un indice' + NB + ': 3/4 ÷ 3/16', `רמז: ${ltr('3/4 ÷ 3/16')}`)}
                </text>
              )}
            </g>
          )}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="slate" icon={Undo2} disabled={k === 0} onClick={() => setK((v) => Math.max(0, v - 1))}>{say(lang, t(lang, 'Back', 'Retour', 'אחורה'))}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={k === LAST} onClick={() => setK((v) => Math.min(LAST, v + 1))}>
          {say(lang, k === LAST - 1 ? t(lang, 'A clue', 'Un indice', 'רמז') : t(lang, 'What happens next?', 'Et ensuite' + NB + '?', 'מה יקרה אחר כך?'))}
        </Btn>
        <Btn big={big} tone="teal" icon={RotateCcw} disabled={k === 0} onClick={() => setK(0)}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>
      </div>
    </div>
  )
}
