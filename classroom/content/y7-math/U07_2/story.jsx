// content/y7-math/U07_2/story.jsx
// WHAT HAPPENS NEXT? — Mr Bowen's leftovers, a four-panel strip, one panel per
// press, so the class predicts each step before it is shown. Deadpan, never
// flagged as a joke. It carries on from 7.1's party, where nobody came:
//
//   1  Friday: another party. (Nobody comes. Again.)
//   2  1¾ pizzas are left. (He keeps them.)
//   3  Saturday: another party. (Nobody. 1¾ pizzas left.)
//   4  He puts all the slices together. (Fewer boxes in the fridge.)
//   then the question the next stepper answers — how many pizzas does he have
//   now? — and the clue: 4 slices fill 1 box.
//
// Mr Bowen is the shared cartoon (src/lib/mrBowen.js), as in 7.1's party.
import { useState } from 'react'
import { ChevronRight, Undo2, RotateCcw } from 'lucide-react'
import { MrBowen } from '../../y7-science/U03_coffee/dating.jsx'
import { Btn, Pie, FONT, INK, RULE, TEAL, BLUE, CRUST, CHEESE, SAUCE } from '../U07_1a/parts.jsx'
import { t, pick3, svgText, say, ltr } from './words.js'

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
  [['Friday: another party.', '(Nobody comes. Again.)'], ['Vendredi : une autre fête.', '(Personne ne vient. Encore.)'], ['שישי: עוד מסיבה.', '(אף אחד לא בא. שוב.)']],
  [['1¾ pizzas are left.', '(He keeps them.)'], ['Il reste 1¾ pizza.', '(Il les garde.)'], [`נשארו ${ltr('1¾')} פיצות.`, '(הוא שומר אותן.)']],
  [['Saturday: another party.', '(Nobody. 1¾ pizzas left.)'], ['Samedi : une autre fête.', '(Personne. Il reste 1¾ pizza.)'], ['שבת: עוד מסיבה.', `(אף אחד. נשארו ${ltr('1¾')} פיצות.)`]],
  [['He puts the slices together.', '(Fewer boxes in the fridge.)'], ['Il rassemble les parts.', '(Moins de boîtes au frigo.)'], ['הוא מאחד את החתיכות.', '(פחות קופסאות במקרר.)']],
]
const LAST = 4 // panels 0-3, then the clue

/* ── the pieces ── */
function Table({ x }) {
  const ty = FLOOR - 104
  return (
    <g>
      <rect x={x + 34} y={ty} width="200" height="14" rx="3" fill="#b07a45" stroke="#6f4a25" strokeWidth="3" />
      <line x1={x + 50} y1={ty + 14} x2={x + 50} y2={FLOOR} stroke="#6f4a25" strokeWidth="8" />
      <line x1={x + 218} y1={ty + 14} x2={x + 218} y2={FLOOR} stroke="#6f4a25" strokeWidth="8" />
    </g>
  )
}

function Boxes({ x }) {
  const ty = FLOOR - 104
  return (
    <g>
      {[0, 1].map((i) => (
        <g key={i}>
          <rect x={x + 62} y={ty - 24 * (i + 1)} width="144" height="22" rx="3" fill={BOX} stroke={BOX_EDGE} strokeWidth="3" />
          <circle cx={x + 134} cy={ty - 24 * (i + 1) + 11} r="6" fill={SAUCE} />
        </g>
      ))}
    </g>
  )
}

function Balloons({ x }) {
  return (
    <g>
      <line x1={x + 70} y1={TOP + 112} x2={x + 52} y2={FLOOR - 104} stroke="#8a95a0" strokeWidth="2" />
      <line x1={x + 116} y1={TOP + 98} x2={x + 60} y2={FLOOR - 104} stroke="#8a95a0" strokeWidth="2" />
      <ellipse cx={x + 70} cy={TOP + 84} rx="24" ry="30" fill="#e0474c" stroke={INK} strokeWidth="2.5" />
      <ellipse cx={x + 116} cy={TOP + 70} rx="24" ry="30" fill="#3d8be0" stroke={INK} strokeWidth="2.5" />
    </g>
  )
}

function Bowen({ x, mood = 'happy', handLeft, handRight }) {
  return <MrBowen x={x + 318} y={FLOOR - 268 * BOWEN} scale={BOWEN} mood={mood} handLeft={handLeft} handRight={handRight} />
}

// An open pizza box seen from above; `slices` of 4 still in it.
function OpenBox({ cx, cy, slices, mark = false }) {
  return (
    <g>
      <rect x={cx - 46} y={cy - 46} width="92" height="92" rx="4" fill={BOX} stroke={BOX_EDGE} strokeWidth="3" />
      <rect x={cx - 38} y={cy - 38} width="76" height="76" rx="3" fill="#f6ead0" />
      {slices > 0 && <Pie cx={cx} cy={cy} r={34} n={4} k={slices} style="pizza" />}
      {mark && <text x={cx} y={cy + 20} fontFamily={FONT} fontSize="56" fontWeight="900" fill={BOX_EDGE} textAnchor="middle">?</text>}
    </g>
  )
}

// One loose quarter slice, its point at (x, y), turned by `turn` degrees.
function Slice({ x, y, turn }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path d="M 0 0 L 0 -34 A 34 34 0 0 1 34 0 Z" fill={CRUST} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M 2 -2 L 2 -27 A 27 27 0 0 1 27 -2 Z" fill={CHEESE} />
      <circle cx="12" cy="-12" r="4" fill={SAUCE} />
    </g>
  )
}

/* ── the four panels ── */
function Party({ x }) {
  return (
    <g>
      <Balloons x={x} />
      <Table x={x} />
      <Boxes x={x} />
      <Bowen x={x} mood="sad" />
    </g>
  )
}

function LeftOver({ x }) {
  return (
    <g>
      <OpenBox cx={x + 76} cy={TOP + 150} slices={4} />
      <OpenBox cx={x + 186} cy={TOP + 150} slices={3} />
      <Bowen x={x} handLeft={[-70, 120]} />
    </g>
  )
}

function Again({ x }) {
  return (
    <g>
      <OpenBox cx={x + 76} cy={TOP + 100} slices={4} />
      <OpenBox cx={x + 186} cy={TOP + 100} slices={3} />
      <OpenBox cx={x + 76} cy={TOP + 210} slices={4} />
      <OpenBox cx={x + 186} cy={TOP + 210} slices={3} />
      <Bowen x={x} mood="sad" />
    </g>
  )
}

function Together({ x }) {
  return (
    <g>
      <OpenBox cx={x + 76} cy={TOP + 100} slices={4} />
      <OpenBox cx={x + 186} cy={TOP + 100} slices={4} />
      <OpenBox cx={x + 76} cy={TOP + 222} slices={0} mark />
      {[[150, 200, 0], [196, 200, 90], [242, 200, 0], [150, 262, 90], [196, 262, 0], [242, 262, 90]].map(([dx, dy, turn], i) => (
        <Slice key={i} x={x + dx} y={TOP + dy} turn={turn} />
      ))}
      <Bowen x={x} handLeft={[-20, 150]} />
    </g>
  )
}

const PANELS = [Party, LeftOver, Again, Together]

export function LeftoversStory({ lang = 'en', isDisplayMode = false }) {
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
              <clipPath key={i} id={`left-p${i}`}><rect x={px(i)} y={TOP} width={PANEL_W} height={PANEL_H} rx="20" /></clipPath>
            ))}
          </defs>
          {PANELS.map((Panel, i) => {
            const x = px(i)
            const shown = i <= k
            return (
              <g key={i}>
                <rect x={x} y={TOP} width={PANEL_W} height={PANEL_H} rx="20" fill={shown ? WALL : '#f4f6f8'} />
                {shown ? (
                  <g clipPath={`url(#left-p${i})`}>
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
                {t(lang, 'How many pizzas does Mr Bowen have now?', 'Combien de pizzas M. Bowen a-t-il maintenant ?', 'כמה פיצות יש עכשיו למר בואן?')}
              </text>
              {k >= LAST && (
                <text x="820" y="590" fontFamily={FONT} fontSize="30" fontWeight="900" fill={TEAL} {...svgText(lang, 'middle')}>
                  {t(lang, 'A clue: 4 slices fill 1 box.', 'Un indice : 4 parts remplissent 1 boîte.', 'רמז: 4 חתיכות ממלאות קופסה אחת.')}
                </text>
              )}
            </g>
          )}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="slate" icon={Undo2} disabled={k === 0} onClick={() => setK((v) => Math.max(0, v - 1))}>{say(lang, t(lang, 'Back', 'Retour', 'אחורה'))}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={k === LAST} onClick={() => setK((v) => Math.min(LAST, v + 1))}>
          {say(lang, k === LAST - 1 ? t(lang, 'A clue', 'Un indice', 'רמז') : t(lang, 'What happens next?', 'Et ensuite ?', 'מה יקרה אחר כך?'))}
        </Btn>
        <Btn big={big} tone="teal" icon={RotateCcw} disabled={k === 0} onClick={() => setK(0)}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>
      </div>
    </div>
  )
}
