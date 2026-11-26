// content/y7-science/U05_4/story.jsx
// WHAT HAPPENS NEXT? — Mr Bowen's red soup. A four-panel strip, one panel per
// press (the shape of 5.3's ring strip). Deadpan, never flagged as a joke.
//
//   1  Mr Bowen makes red soup.
//   2  Lid on. It boils.
//   3  He lifts the lid. Drops of water!
//   4  He licks the lid. Just water!
//   then the question — why is the water on the lid not red? — and the clue:
//   the lid was cold. The condenser (the next slides) does the same on purpose.
// Mr Bowen is the shared cartoon (src/lib/mrBowen.js).
import { useState } from 'react'
import { ChevronRight, Undo2, RotateCcw } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { MrBowen } from '../U03_coffee/dating.jsx'
import { INK, TEAL, RULE, FONT, pot, lidDrops, at } from './art.js'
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
  [['Mr Bowen makes', 'M. Bowen fait', 'מר בואן מכין'], ['red soup.', 'une soupe rouge.', 'מרק אדום.']],
  [['Lid on.', 'Couvercle fermé.', 'שם מכסה.'], ['It boils.', 'Ça bout.', 'זה רותח.']],
  [['He lifts the lid.', 'Il soulève le couvercle.', 'הוא מרים את המכסה.'], ['Drops of water!', 'Des gouttes d’eau !', 'טיפות מים!']],
  [['He licks the lid.', 'Il lèche le couvercle.', 'הוא מלקק את המכסה.'], ['Just water!', 'Juste de l’eau !', 'רק מים!']],
]
const LAST = 4 // panels 0-3, then the clue

// A wooden spoon, bowl down, held at its top end (0, 0).
const woodenSpoon = (x, y, s = 1, rot = 0) => at(x, y, s, `<g transform="rotate(${rot})">
  <rect x="-5" y="0" width="10" height="120" rx="5" fill="#c9965f" stroke="${INK}" stroke-width="3"/>
  <ellipse cx="0" cy="134" rx="16" ry="22" fill="#c9965f" stroke="${INK}" stroke-width="3"/></g>`)

function Floor({ x }) {
  return <line x1={x} y1={FLOOR} x2={x + PANEL_W} y2={FLOOR} stroke="#c9d3dc" strokeWidth="3" />
}
// The cooker the pot stands on.
function Cooker({ x }) {
  return <rect x={x + 186} y={FLOOR - 92} width="180" height="92" rx="6" fill="#e6eaee" stroke={INK} strokeWidth="4" />
}

/* ── the four panels ── */
function Cook({ x }) {
  const bx = x + 92
  const [hx, hy] = hand(bx, [92, 22])
  return (
    <g>
      <Floor x={x} />
      <Cooker x={x} />
      <Pic svg={woodenSpoon(hx, hy - 6, 0.8, -42)} />
      <Pic svg={pot(x + 276, FLOOR - 123, 0.62)} />
      <MrBowen x={bx} y={BOWEN_Y} scale={BOWEN} handRight={[92, 22]} />
    </g>
  )
}

function Boils({ x }) {
  return (
    <g>
      <Floor x={x} />
      <Cooker x={x} />
      <Pic svg={pot(x + 276, FLOOR - 123, 0.62, { lid: 'on', steam: true })} />
      <MrBowen x={x + 92} y={BOWEN_Y} scale={BOWEN} />
    </g>
  )
}

function Lifts({ x }) {
  const bx = x + 92
  const [hx, hy] = hand(bx, [96, 30])
  return (
    <g>
      <Floor x={x} />
      <Cooker x={x} />
      <Pic svg={pot(x + 276, FLOOR - 123, 0.62, { steam: true })} />
      <MrBowen x={bx} y={BOWEN_Y} scale={BOWEN} handRight={[96, 30]} />
      <Pic svg={lidDrops(hx + 52, hy - 34, 0.66)} />
    </g>
  )
}

function Licks({ x }) {
  const bx = x + 120
  const [hx, hy] = hand(bx, [64, 66])
  // his mouth, in his frame, is about (0, 62)
  const mx = bx + 14 * BOWEN
  const my = BOWEN_Y + 66 * BOWEN
  return (
    <g>
      <Floor x={x} />
      <Cooker x={x} />
      <Pic svg={pot(x + 276, FLOOR - 123, 0.62, { lit: false })} />
      <MrBowen x={bx} y={BOWEN_Y} scale={BOWEN} handRight={[64, 66]} />
      <path d={`M ${mx - 6} ${my - 2} q 8 16 18 2 q -6 -6 -18 -2 z`} fill="#e86a7a" stroke={INK} strokeWidth="2.5" />
      <Pic svg={at(hx + 20, hy - 22, 0.42, `<g transform="rotate(-62)">${lidDrops(0, 0, 1)}</g>`)} />
    </g>
  )
}

const PANELS = [Cook, Boils, Lifts, Licks]

export function SoupStory({ lang = 'en', isDisplayMode = false }) {
  const [k, setK] = useState(0) // panels 0..k are shown; k = 4 adds the clue
  const big = isDisplayMode
  const L = (three) => pick3(lang, three)
  const asked = k >= 3
  const question = t(lang, 'Why is the water on the lid not red?', 'Pourquoi l’eau du couvercle n’est-elle pas rouge ?', 'למה המים על המכסה לא אדומים?')
  const clue = t(lang, 'A clue: the lid was cold.', 'Un indice : le couvercle était froid.', 'רמז: המכסה היה קר.')

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1640 610" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1640" height="610" rx="16" fill="#ffffff" />
          <defs>
            {PANELS.map((_, i) => (
              <clipPath key={i} id={`soupstory-p${i}`}><rect x={px(i)} y={TOP} width={PANEL_W} height={PANEL_H} rx="20" /></clipPath>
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
                  <g clipPath={`url(#soupstory-p${i})`}>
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
                <text x="820" y="590" fontFamily={FONT} fontSize="29" fontWeight="900" fill={TEAL} {...svgText(lang, 'middle')}>{clue}</text>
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
