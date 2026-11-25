// content/y7-science/U05_3/story.jsx
// WHAT HAPPENS NEXT? — Mr Bowen's gold ring. A four-panel strip, one panel per
// press (the shape of 5.2's lamp strip). Deadpan, never flagged as a joke.
//
//   1  Mr Bowen buys a ring. 24K gold!
//   2  He plays basketball. Every day.
//   3  One week later: bent and scratched.
//   4  He buys a new one. 24K again!
//   then the question — what went wrong? what should he buy? — and the clue:
//   24K gold is very soft. The next slide says why: 24K is pure gold.
// Mr Bowen is the shared cartoon (src/lib/mrBowen.js).
import { useState } from 'react'
import { ChevronRight, Undo2, RotateCcw } from 'lucide-react'
import { tr } from '../../../src/lib/lang.js'
import { Btn } from '../U03_models/ui.jsx'
import { MrBowen } from '../U03_coffee/dating.jsx'
import { INK, TEAL, RULE, RED, FONT, ring, basketball, sparkle } from './art.js'

const t = (lang, en, fr) => tr(lang, en, null, fr)
const BLUE = '#1a5fa8'
const SIGN_RED = '#c0272d'
const SIGN_GOLD = '#ffd45c'

const PANEL_W = 380
const PANEL_H = 400
const TOP = 20
const px = (i) => 30 + i * (PANEL_W + 20)
const FLOOR = TOP + PANEL_H - 44
const BOWEN = 0.82
const BOWEN_Y = FLOOR - 268 * BOWEN
const Pic = ({ svg }) => <g dangerouslySetInnerHTML={{ __html: svg }} />
// where a hand at [hx, hy] in his frame lands on the screen, him standing at x
const hand = (x, [hx, hy]) => [x + hx * BOWEN, BOWEN_Y + hy * BOWEN]

// [English lines, French lines] under each panel
const CAPTIONS = [
  [['Mr Bowen buys a ring.', '24K gold!'], ['M. Bowen achète', 'une bague en or 24K !']],
  [['He plays basketball.', 'Every day.'], ['Il joue au basket.', 'Tous les jours.']],
  [['One week later:', 'bent and scratched.'], ['Une semaine après :', 'tordue et rayée.']],
  [['He buys a new one.', '24K again!'], ['Il en rachète une.', 'Encore du 24K !']],
]
const LAST = 4 // panels 0-3, then the clue

function Floor({ x }) {
  return <line x1={x} y1={FLOOR} x2={x + PANEL_W} y2={FLOOR} stroke="#c9d3dc" strokeWidth="3" />
}

// A gold shop's red sign: 24K.
function Sign({ x, y, w = 150 }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={w * 0.6} rx="10" fill={SIGN_RED} stroke={INK} strokeWidth="4" />
      <text x={x + w / 2} y={y + w * 0.42} fontFamily={FONT} fontSize={w * 0.36} fontWeight="900" fill={SIGN_GOLD} textAnchor="middle">24K</text>
    </g>
  )
}

/* ── the four panels ── */
function Buys({ x }) {
  const bx = x + 96
  const [rx, ry] = hand(bx, [80, 24])
  return (
    <g>
      <Floor x={x} />
      <Sign x={x + 214} y={TOP + 64} />
      <MrBowen x={bx} y={BOWEN_Y} scale={BOWEN} handRight={[80, 24]} />
      <Pic svg={ring(rx + 4, ry - 26, 0.34) + sparkle(rx + 30, ry - 62, 12) + sparkle(rx - 26, ry - 50, 9)} />
    </g>
  )
}

function Basketball({ x }) {
  const bx = x + 92
  const [hx, hy] = hand(bx, [84, 40])
  return (
    <g>
      <Floor x={x} />
      {/* the hoop */}
      <path d={`M ${x + 352} ${FLOOR} V ${TOP + 96}`} stroke={INK} strokeWidth="8" />
      <rect x={x + 300} y={TOP + 64} width="70" height="88" rx="6" fill="#ffffff" stroke={INK} strokeWidth="4" />
      <rect x={x + 318} y={TOP + 96} width="34" height="28" fill="none" stroke={RED} strokeWidth="3" />
      <ellipse cx={x + 272} cy={TOP + 150} rx="34" ry="8" fill="none" stroke="#e8823a" strokeWidth="6" />
      <path d={`M ${x + 242} ${TOP + 152} L ${x + 252} ${TOP + 196} M ${x + 272} ${TOP + 158} V ${TOP + 200} M ${x + 302} ${TOP + 152} L ${x + 292} ${TOP + 196} M ${x + 250} ${TOP + 186} H ${x + 294}`} stroke="#9aa5ae" strokeWidth="3" fill="none" />
      <MrBowen x={bx} y={BOWEN_Y} scale={BOWEN} handRight={[84, 40]} />
      <Pic svg={basketball(hx + 14, hy - 34, 0.72)} />
      <path d={`M ${hx + 56} ${hy - 70} q 22 -14 40 -10 M ${hx + 60} ${hy - 50} q 24 -8 40 0`} stroke="#9aa5ae" strokeWidth="4" fill="none" strokeLinecap="round" />
    </g>
  )
}

function Bent({ x }) {
  return (
    <g>
      <Floor x={x} />
      <circle cx={x + 252} cy={TOP + 158} r="100" fill="#fff8e6" stroke="#e2c27a" strokeWidth="4" />
      <Pic svg={ring(x + 252, TOP + 158, 1.25, { bent: true })} />
      <MrBowen x={x + 82} y={BOWEN_Y} scale={BOWEN} mood="sad" />
    </g>
  )
}

function Again({ x }) {
  const bx = x + 96
  const [rx, ry] = hand(bx, [80, 24])
  return (
    <g>
      <Floor x={x} />
      <Sign x={x + 214} y={TOP + 64} />
      <MrBowen x={bx} y={BOWEN_Y} scale={BOWEN} handRight={[80, 24]} />
      <Pic svg={ring(rx + 8, ry - 40, 0.56) + sparkle(rx + 20, ry - 92, 14) + sparkle(rx - 34, ry - 78, 11)} />
    </g>
  )
}

const PANELS = [Buys, Basketball, Bent, Again]

export function RingStory({ lang = 'en', isDisplayMode = false }) {
  const [k, setK] = useState(0) // panels 0..k are shown; k = 4 adds the clue
  const big = isDisplayMode
  const L = (pair) => (lang === 'fr' ? pair[1] : pair[0])
  const asked = k >= 3

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1640 610" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1640" height="610" rx="16" fill="#ffffff" />
          <defs>
            {PANELS.map((_, i) => (
              <clipPath key={i} id={`ringstory-p${i}`}><rect x={px(i)} y={TOP} width={PANEL_W} height={PANEL_H} rx="20" /></clipPath>
            ))}
          </defs>
          {PANELS.map((Panel, i) => {
            const x = px(i)
            const shown = i <= k
            return (
              <g key={i}>
                <rect x={x} y={TOP} width={PANEL_W} height={PANEL_H} rx="20" fill={shown ? '#fbfdff' : '#f4f6f8'}
                  stroke={shown ? '#c9d3dc' : RULE} strokeWidth="3" strokeDasharray={shown ? undefined : '10 8'} />
                {shown ? (
                  <g clipPath={`url(#ringstory-p${i})`}>
                    <Panel x={x} lang={lang} />
                  </g>
                ) : (
                  <text x={x + PANEL_W / 2} y={TOP + 250} fontFamily={FONT} fontSize="150" fontWeight="900" fill={RULE} textAnchor="middle">?</text>
                )}
                <rect x={x} y={TOP} width={PANEL_W} height={PANEL_H} rx="20" fill="none" stroke={shown ? '#c9d3dc' : RULE} strokeWidth="3" strokeDasharray={shown ? undefined : '10 8'} />
                <circle cx={x + 32} cy={TOP + 32} r="24" fill={shown ? BLUE : RULE} />
                <text x={x + 32} y={TOP + 42} fontFamily={FONT} fontSize="28" fontWeight="900" fill="#ffffff" textAnchor="middle">{i + 1}</text>
                {shown && (
                  <g>
                    <text x={x + PANEL_W / 2} y={TOP + PANEL_H + 40} fontFamily={FONT} fontSize="30" fontWeight="900" fill={INK} textAnchor="middle">{L(CAPTIONS[i])[0]}</text>
                    <text x={x + PANEL_W / 2} y={TOP + PANEL_H + 76} fontFamily={FONT} fontSize="30" fontWeight="700" fill={INK} textAnchor="middle">{L(CAPTIONS[i])[1]}</text>
                  </g>
                )}
              </g>
            )
          })}
          {asked && (
            <g>
              <rect x="30" y="512" width="1580" height="92" rx="16" fill="#e2f2f6" stroke={TEAL} strokeWidth="3" />
              <text x="820" y={k >= LAST ? 552 : 570} fontFamily={FONT} fontSize="32" fontWeight="900" fill={INK} textAnchor="middle">
                {t(lang, 'What went wrong? What should he buy?', 'Qu’est-ce qui n’a pas marché ? Que doit-il acheter ?')}
              </text>
              {k >= LAST && (
                <text x="820" y="590" fontFamily={FONT} fontSize="29" fontWeight="900" fill={TEAL} textAnchor="middle">
                  {t(lang, 'A clue: 24K gold is very soft.', 'Un indice : l’or 24K est très mou.')}
                </text>
              )}
            </g>
          )}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="slate" icon={Undo2} disabled={k === 0} onClick={() => setK((v) => Math.max(0, v - 1))}>{t(lang, 'Back', 'Retour')}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={k === LAST} onClick={() => setK((v) => Math.min(LAST, v + 1))}>
          {k >= LAST - 1 ? t(lang, 'A clue', 'Un indice') : t(lang, 'What happens next?', 'Et ensuite ?')}
        </Btn>
        <Btn big={big} tone="teal" icon={RotateCcw} disabled={k === 0} onClick={() => setK(0)}>{t(lang, 'Start again', 'Recommencer')}</Btn>
      </div>
    </div>
  )
}
