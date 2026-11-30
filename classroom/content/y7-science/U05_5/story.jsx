// content/y7-science/U05_5/story.jsx
// WHAT HAPPENS NEXT? — Mr Bowen's lime. A four-panel strip, one panel per
// press (the shape of 5.4's red soup). Deadpan, never flagged as a joke.
//
//   1  Mr Bowen gets a paper cut.
//   2  He cuts a lime.
//   3  He squeezes it. Lime juice goes in the cut.
//   4  It stings! He squeezes another one.
//   then the question — why does lime juice sting? — and the clue: lime juice
//   is a weak acid. The next slide (harmful, irritate) answers it.
// Mr Bowen is the shared cartoon (src/lib/mrBowen.js).
import { useState } from 'react'
import { ChevronRight, Undo2, RotateCcw } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { MrBowen } from '../U03_coffee/dating.jsx'
import { INK, TEAL, RULE, FONT, RED, limeHalf, limeWhole, at } from './art.js'
import { t, pick3, svgText, say, fit } from './words.js'

const BLUE = '#1a5fa8'

const PANEL_W = 380
const PANEL_H = 400
const TOP = 20
const px = (i) => 30 + i * (PANEL_W + 20)
const FLOOR = TOP + PANEL_H - 40
const BOWEN = 0.82
const BOWEN_Y = FLOOR - 268 * BOWEN
const Pic = ({ svg }) => <g dangerouslySetInnerHTML={{ __html: svg }} />
// where a hand at [hx, hy] in his frame lands on the screen, him standing at x
const hand = (x, [hx, hy]) => [x + hx * BOWEN, BOWEN_Y + hy * BOWEN]

// The two lines under each panel, as [English, French, Hebrew] triples.
const CAPTIONS = [
  [['Mr Bowen gets', 'M. Bowen se coupe', 'מר בואן נחתך'], ['a paper cut.', 'avec du papier.', 'מדף נייר.']],
  [['He cuts', 'Il coupe', 'הוא חותך'], ['a lime.', 'un citron vert.', 'ליים.']],
  [['He squeezes it.', 'Il le presse.', 'הוא סוחט אותו.'], ['Juice goes in the cut.', 'Le jus coule dans la coupure.', 'המיץ נכנס לחתך.']],
  [['It stings!', 'Ça pique !', 'זה צורב!'], ['He tries another lime.', 'Il presse un autre citron vert.', 'הוא מנסה עוד ליים.']],
]
const LAST = 4 // panels 0-3, then the clue

// Little lines that say "ow", round a point.
const ow = (x, y) => `<path d="M ${x - 26} ${y - 14} l -12 -8 M ${x - 4} ${y - 30} l -2 -14 M ${x + 20} ${y - 22} l 10 -10 M ${x + 28} ${y} l 14 0" stroke="${RED}" stroke-width="4" stroke-linecap="round"/>`
// A sheet of paper held up by one corner.
const paper = (x, y) => `<path d="M ${x} ${y} l 60 -14 l 18 80 l -60 14 Z" fill="#ffffff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M ${x + 14} ${y + 14} l 40 -9 M ${x + 18} ${y + 30} l 40 -9 M ${x + 22} ${y + 46} l 30 -7" stroke="#c9d3dc" stroke-width="2.5"/>`
// A knife, blade to the left.
const knife = (x, y) => `<path d="M ${x} ${y} h 46 q 6 0 6 6 v 2 h -40 q -12 0 -12 -8 Z" fill="#c3c9d1" stroke="${INK}" stroke-width="2.5"/>
  <rect x="${x + 50}" y="${y - 2}" width="34" height="11" rx="4" fill="#7a522c" stroke="${INK}" stroke-width="2.5"/>`
// Drops of lime juice falling from (x, y).
const drops = (x, y) => [[0, 0], [-8, 22], [6, 40]].map(([dx, dy]) =>
  `<path d="M ${x + dx} ${y + dy} q 6 9 0 13 q -6 -4 0 -13 Z" fill="#e7f2a8" stroke="#8aa63a" stroke-width="2"/>`).join('')
// A small table for the lime to sit on.
const table = (x) => `<rect x="${x + 214}" y="${FLOOR - 120}" width="150" height="12" rx="3" fill="#d9c3a3" stroke="${INK}" stroke-width="3"/>
  <path d="M ${x + 230} ${FLOOR - 108} V ${FLOOR} M ${x + 348} ${FLOOR - 108} V ${FLOOR}" stroke="${INK}" stroke-width="5"/>`

function Floor({ x }) {
  return <line x1={x} y1={FLOOR} x2={x + PANEL_W} y2={FLOOR} stroke="#c9d3dc" strokeWidth="3" />
}

/* ── the four panels ── */
function Cut({ x }) {
  const bx = x + 150
  const L = [-88, 64]
  const R = [74, 118]
  const [lx, ly] = hand(bx, L)
  const [rx, ry] = hand(bx, R)
  return (
    <g>
      <Floor x={x} />
      <Pic svg={paper(rx - 6, ry - 6)} />
      <MrBowen x={bx} y={BOWEN_Y} scale={BOWEN} mood="sad" handLeft={L} handRight={R} />
      <line x1={lx - 2} y1={ly - 8} x2={lx + 4} y2={ly - 2} stroke={RED} strokeWidth="3.5" strokeLinecap="round" />
      <Pic svg={ow(lx, ly - 10)} />
    </g>
  )
}

function CutsLime({ x }) {
  const bx = x + 120
  const R = [92, 96]
  const [rx, ry] = hand(bx, R)
  return (
    <g>
      <Floor x={x} />
      <Pic svg={table(x)} />
      <Pic svg={limeHalf(x + 260, FLOOR - 140, 0.3)} />
      <Pic svg={limeHalf(x + 318, FLOOR - 140, 0.3)} />
      <Pic svg={knife(rx - 30, ry - 6)} />
      <MrBowen x={bx} y={BOWEN_Y} scale={BOWEN} handRight={R} />
    </g>
  )
}

function Squeeze({ x }) {
  const bx = x + 170
  const L = [-36, 130]
  const R = [-6, 74]
  const [lx, ly] = hand(bx, L)
  const [rx, ry] = hand(bx, R)
  return (
    <g>
      <Floor x={x} />
      <MrBowen x={bx} y={BOWEN_Y} scale={BOWEN} handLeft={L} handRight={R} />
      <Pic svg={limeHalf(rx, ry - 4, 0.28)} />
      <Pic svg={drops(lx + 2, ry + 16)} />
      <circle cx={lx} cy={ly} r="5" fill="none" stroke={RED} strokeWidth="2.5" />
    </g>
  )
}

function Stings({ x }) {
  const bx = x + 150
  const L = [-88, 64]
  const R = [80, 96]
  const [lx, ly] = hand(bx, L)
  const [rx, ry] = hand(bx, R)
  return (
    <g>
      <Floor x={x} />
      <MrBowen x={bx} y={BOWEN_Y} scale={BOWEN} mood="sad" handLeft={L} handRight={R} />
      <Pic svg={ow(lx, ly - 8)} />
      <Pic svg={at(rx + 14, ry - 10, 0.3, limeWhole(0, 0, 1))} />
    </g>
  )
}

const PANELS = [Cut, CutsLime, Squeeze, Stings]

export function LimeStory({ lang = 'en', isDisplayMode = false }) {
  const [k, setK] = useState(0) // panels 0..k are shown; k = 4 adds the clue
  const big = isDisplayMode
  const L = (three) => pick3(lang, three)
  const asked = k >= 3
  const question = t(lang, 'Why does lime juice sting?', 'Pourquoi le jus de citron vert pique-t-il ?', 'למה מיץ ליים צורב?')
  const clue = t(lang, 'A clue: lime juice is a weak acid.', 'Un indice : le jus de citron vert est un acide faible.', 'רמז: מיץ ליים הוא חומצה חלשה.')

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1640 610" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1640" height="610" rx="16" fill="#ffffff" />
          <defs>
            {PANELS.map((_, i) => (
              <clipPath key={i} id={`limestory-p${i}`}><rect x={px(i)} y={TOP} width={PANEL_W} height={PANEL_H} rx="20" /></clipPath>
            ))}
          </defs>
          {PANELS.map((Panel, i) => {
            const x = px(i)
            const shown = i <= k
            const [l1, l2] = CAPTIONS[i].map(L)
            return (
              <g key={i}>
                <rect x={x} y={TOP} width={PANEL_W} height={PANEL_H} rx="20" fill={shown ? '#fbfdff' : '#f4f6f8'}
                  stroke={shown ? '#c9d3dc' : RULE} strokeWidth="3" strokeDasharray={shown ? undefined : '10 8'} />
                {shown ? (
                  <g clipPath={`url(#limestory-p${i})`}>
                    <Panel x={x} />
                  </g>
                ) : (
                  <text x={x + PANEL_W / 2} y={TOP + 250} fontFamily={FONT} fontSize="150" fontWeight="900" fill={RULE} textAnchor="middle">?</text>
                )}
                <rect x={x} y={TOP} width={PANEL_W} height={PANEL_H} rx="20" fill="none" stroke={shown ? '#c9d3dc' : RULE} strokeWidth="3" strokeDasharray={shown ? undefined : '10 8'} />
                <circle cx={x + 32} cy={TOP + 32} r="24" fill={shown ? BLUE : RULE} />
                <text x={x + 32} y={TOP + 42} fontFamily={FONT} fontSize="28" fontWeight="900" fill="#ffffff" textAnchor="middle">{i + 1}</text>
                {shown && (
                  <g>
                    <text x={x + PANEL_W / 2} y={TOP + PANEL_H + 40} fontFamily={FONT} fontSize={fit(l1, PANEL_W - 10, 30)} fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{l1}</text>
                    <text x={x + PANEL_W / 2} y={TOP + PANEL_H + 76} fontFamily={FONT} fontSize={fit(l2, PANEL_W - 10, 30)} fontWeight="700" fill={INK} {...svgText(lang, 'middle')}>{l2}</text>
                  </g>
                )}
              </g>
            )
          })}
          {asked && (
            <g>
              <rect x="30" y="512" width="1580" height="92" rx="16" fill="#e2f2f6" stroke={TEAL} strokeWidth="3" />
              <text x="820" y={k >= LAST ? 552 : 570} fontFamily={FONT} fontSize={fit(question, 1540, 32)} fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{question}</text>
              {k >= LAST && (
                <text x="820" y="590" fontFamily={FONT} fontSize={fit(clue, 1540, 29)} fontWeight="900" fill={TEAL} {...svgText(lang, 'middle')}>{clue}</text>
              )}
            </g>
          )}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="slate" icon={Undo2} disabled={k === 0} onClick={() => setK((v) => Math.max(0, v - 1))}>{say(lang, t(lang, 'Back', 'Retour', 'אחורה'))}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={k === LAST} onClick={() => setK((v) => Math.min(LAST, v + 1))}>
          {say(lang, k >= LAST - 1 ? t(lang, 'A clue', 'Un indice', 'רמז') : t(lang, 'What happens next?', 'Et ensuite ?', 'מה יקרה אחר כך?'))}
        </Btn>
        <Btn big={big} tone="teal" icon={RotateCcw} disabled={k === 0} onClick={() => setK(0)}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>
      </div>
    </div>
  )
}
