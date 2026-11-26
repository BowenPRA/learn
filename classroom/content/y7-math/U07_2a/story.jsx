// content/y7-math/U07_2a/story.jsx
// WHAT HAPPENS NEXT? — Mr Bowen's pizza test, a four-panel strip, one panel per
// press, so the class predicts each step before it is shown. Deadpan, never
// flagged as a joke. It sits between 7.1's party (nobody came) and 7.2 Part 2's
// leftovers (Friday: another party, quarters again):
//
//   1  Thursday: a pizza test. (For Friday's party.)
//   2  Shop A cuts it into 4. He eats 1 slice.
//   3  Shop B cuts it into 8. He eats 1 slice.
//   4  He chooses Shop A. (Bigger slices.)
//   then the question the vote answers — how much pizza did he eat? — and the
//   clue: cut Shop A's slice into 2.
//
// Mr Bowen is the shared cartoon (src/lib/mrBowen.js), as in 7.1 and 7.2.
import { useState } from 'react'
import { ChevronRight, Undo2, RotateCcw } from 'lucide-react'
import { MrBowen } from '../../y7-science/U03_coffee/dating.jsx'
import { Btn, Pie, FONT, INK, RULE, TEAL, BLUE, GREEN, SAUCE } from '../U07_1a/parts.jsx'
import { t, pick3, svgText, say } from './words.js'

const NBSP = ' '

const PANEL_W = 380
const PANEL_H = 400
const TOP = 20
const px = (i) => 30 + i * (PANEL_W + 20)
const FLOOR = TOP + PANEL_H - 25
const WALL = '#f6f1e7'
const BOX = '#e9d3a6'
const BOX_EDGE = '#a9864f'
const BOWEN = 0.5

// [English, French, Hebrew] lines under each panel
const CAPTIONS = [
  [['Thursday: a pizza test.', '(For Friday’s party.)'], [`Jeudi${NBSP}: un test de pizza.`, '(Pour la fête de vendredi.)'], ['חמישי: מבחן פיצה.', '(בשביל המסיבה של שישי.)']],
  [['Shop A cuts it into 4.', 'He eats 1 slice.'], ['La pizzeria A coupe en 4.', 'Il mange 1 part.'], ['פיצרייה A חותכת ל-4.', 'הוא אוכל חתיכה אחת.']],
  [['Shop B cuts it into 8.', 'He eats 1 slice.'], ['La pizzeria B coupe en 8.', 'Il mange 1 part.'], ['פיצרייה B חותכת ל-8.', 'הוא אוכל חתיכה אחת.']],
  [['He chooses Shop A.', '(Bigger slices.)'], ['Il choisit la pizzeria A.', '(Parts plus grandes.)'], ['הוא בוחר בפיצרייה A.', '(חתיכות גדולות יותר.)']],
]
const LAST = 4 // panels 0-3, then the clue

/* ── the pieces ── */
function Table({ x }) {
  const ty = FLOOR - 104
  return (
    <g>
      <rect x={x + 24} y={ty} width="220" height="14" rx="3" fill="#b07a45" stroke="#6f4a25" strokeWidth="3" />
      <line x1={x + 40} y1={ty + 14} x2={x + 40} y2={FLOOR} stroke="#6f4a25" strokeWidth="8" />
      <line x1={x + 228} y1={ty + 14} x2={x + 228} y2={FLOOR} stroke="#6f4a25" strokeWidth="8" />
    </g>
  )
}

// A closed pizza box on the table, its shop's letter on the lid.
function ClosedBox({ x, letter }) {
  const ty = FLOOR - 104
  return (
    <g>
      <rect x={x} y={ty - 34} width="96" height="32" rx="4" fill={BOX} stroke={BOX_EDGE} strokeWidth="3" />
      <text x={x + 48} y={ty - 9} fontFamily={FONT} fontSize="26" fontWeight="900" fill={SAUCE} textAnchor="middle">{letter}</text>
    </g>
  )
}

// An open pizza box seen from above, with the shop's letter over it.
function OpenBox({ cx, cy, size, n, k, letter }) {
  const h = size / 2
  return (
    <g>
      <text x={cx} y={cy - h - 12} fontFamily={FONT} fontSize="36" fontWeight="900" fill={SAUCE} textAnchor="middle">{letter}</text>
      <rect x={cx - h} y={cy - h} width={size} height={size} rx="5" fill={BOX} stroke={BOX_EDGE} strokeWidth="3" />
      <rect x={cx - h + 8} y={cy - h + 8} width={size - 16} height={size - 16} rx="4" fill="#f6ead0" />
      <Pie cx={cx} cy={cy} r={h - 14} n={n} k={k} style="pizza" />
    </g>
  )
}

function Bowen({ x, mood = 'happy', handLeft, handRight }) {
  return <MrBowen x={x + 318} y={FLOOR - 268 * BOWEN} scale={BOWEN} mood={mood} handLeft={handLeft} handRight={handRight} />
}

/* ── the four panels ── */
function Test({ x }) {
  return (
    <g>
      <Table x={x} />
      <ClosedBox x={x + 34} letter="A" />
      <ClosedBox x={x + 138} letter="B" />
      <Bowen x={x} />
    </g>
  )
}

function ShopA({ x }) {
  return (
    <g>
      <OpenBox cx={x + 132} cy={TOP + 200} size={170} n={4} k={3} letter="A" />
      <Bowen x={x} handLeft={[-70, 130]} />
    </g>
  )
}

function ShopB({ x }) {
  return (
    <g>
      <OpenBox cx={x + 132} cy={TOP + 200} size={170} n={8} k={7} letter="B" />
      <Bowen x={x} handLeft={[-70, 130]} />
    </g>
  )
}

function Choose({ x }) {
  return (
    <g>
      <OpenBox cx={x + 74} cy={TOP + 176} size={100} n={4} k={3} letter="A" />
      <OpenBox cx={x + 190} cy={TOP + 176} size={100} n={8} k={7} letter="B" />
      <circle cx={x + 74} cy={TOP + 268} r="26" fill={GREEN} />
      <path d={`M ${x + 61} ${TOP + 268} l 9 9 l 17 -19`} stroke="#ffffff" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Bowen x={x} handLeft={[-90, 60]} />
    </g>
  )
}

const PANELS = [Test, ShopA, ShopB, Choose]

export function PizzaTest({ lang = 'en', isDisplayMode = false }) {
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
              <clipPath key={i} id={`test-p${i}`}><rect x={px(i)} y={TOP} width={PANEL_W} height={PANEL_H} rx="20" /></clipPath>
            ))}
          </defs>
          {PANELS.map((Panel, i) => {
            const x = px(i)
            const shown = i <= k
            return (
              <g key={i}>
                <rect x={x} y={TOP} width={PANEL_W} height={PANEL_H} rx="20" fill={shown ? WALL : '#f4f6f8'} />
                {shown ? (
                  <g clipPath={`url(#test-p${i})`}>
                    <rect x={x} y={FLOOR} width={PANEL_W} height={TOP + PANEL_H - FLOOR} fill="#e4d6c1" />
                    <line x1={x} y1={FLOOR} x2={x + PANEL_W} y2={FLOOR} stroke="#b9a68a" strokeWidth="3" />
                    <Panel x={x} />
                  </g>
                ) : (
                  <text x={x + PANEL_W / 2} y={TOP + 250} fontFamily={FONT} fontSize="150" fontWeight="900" fill={RULE} textAnchor="middle">?</text>
                )}
                <rect x={x} y={TOP} width={PANEL_W} height={PANEL_H} rx="20" fill="none" stroke={shown ? '#c9d3dc' : RULE} strokeWidth="3" strokeDasharray={shown ? undefined : '10 8'} />
                <circle cx={x + 32} cy={TOP + 32} r="22" fill={shown ? BLUE : RULE} />
                <text x={x + 32} y={TOP + 41} fontFamily={FONT} fontSize="28" fontWeight="900" fill="#ffffff" textAnchor="middle">{i + 1}</text>
                {shown && (
                  <g>
                    <text x={x + PANEL_W / 2} y={TOP + PANEL_H + 40} fontFamily={FONT} fontSize="28" fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{L(CAPTIONS[i])[0]}</text>
                    <text x={x + PANEL_W / 2} y={TOP + PANEL_H + 74} fontFamily={FONT} fontSize="28" fontWeight="700" fill={INK} {...svgText(lang, 'middle')}>{L(CAPTIONS[i])[1]}</text>
                  </g>
                )}
              </g>
            )
          })}
          {asked && (
            <g>
              <rect x="30" y="510" width="1580" height="94" rx="16" fill="#e2f2f6" stroke={TEAL} strokeWidth="3" />
              <text x="820" y={k >= LAST ? 548 : 568} fontFamily={FONT} fontSize="32" fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>
                {t(lang, 'How much pizza did Mr Bowen eat?', `Combien de pizza M.${NBSP}Bowen a-t-il mangé${NBSP}?`, 'כמה פיצה אכל מר בואן?')}
              </text>
              {k >= LAST && (
                <text x="820" y="590" fontFamily={FONT} fontSize="30" fontWeight="900" fill={TEAL} {...svgText(lang, 'middle')}>
                  {t(lang, 'A clue: cut Shop A’s slice into 2.', `Un indice${NBSP}: coupe la part de la pizzeria A en 2.`, 'רמז: חתכו את החתיכה של פיצרייה A ל-2.')}
                </text>
              )}
            </g>
          )}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="slate" icon={Undo2} disabled={k === 0} onClick={() => setK((v) => Math.max(0, v - 1))}>{say(lang, t(lang, 'Back', 'Retour', 'אחורה'))}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={k === LAST} onClick={() => setK((v) => Math.min(LAST, v + 1))}>
          {say(lang, k === LAST - 1 ? t(lang, 'A clue', 'Un indice', 'רמז') : t(lang, 'What happens next?', `Et ensuite${NBSP}?`, 'מה יקרה אחר כך?'))}
        </Btn>
        <Btn big={big} tone="teal" icon={RotateCcw} disabled={k === 0} onClick={() => setK(0)}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>
      </div>
    </div>
  )
}
