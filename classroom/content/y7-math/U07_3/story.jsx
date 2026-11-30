// content/y7-math/U07_3/story.jsx
// WHAT HAPPENS NEXT? — Mr Bowen's cake, a four-panel strip, one panel per press,
// so the class predicts each step before it is shown. Deadpan, never flagged as
// a joke:
//
//   1  Monday: Mr Bowen bakes a cake. (His first cake.)
//   2  He eats 1/5 of the cake. (To check it.)
//   3  He goes out. (The cat stays.)
//   4  The cat eats 3/4 of the rest. (It does not say sorry.)
//   then the question the next slide answers — what fraction of the whole cake
//   did the cat eat? — and the clue: 3/4 of 4/5. (3/4 × 4/5 = 12/20 = 3/5.)
//
// In panel 4 the cat sits on the plate and the cake is not drawn, so the
// picture does not answer the question. Mr Bowen is the shared cartoon (src/lib/mrBowen.js).
import { useState } from 'react'
import { ChevronRight, Undo2, RotateCcw } from 'lucide-react'
import { MrBowen } from '../../y7-science/U03_coffee/dating.jsx'
import { Btn, FONT, INK, RULE, TEAL, BLUE, SAUCE } from '../U07_1a/parts.jsx'
import { t, NB } from './frac.js'

const PANEL_W = 380
const PANEL_H = 370
const TOP = 20
const px = (i) => 30 + i * (PANEL_W + 20)
const FLOOR = TOP + PANEL_H - 25
const TABLE = FLOOR - 104
const WALL = '#f6f1e7'
const CAKE = '#f3d9a4'
const CAKE_EDGE = '#b9824a'
const ICING = '#fbeee0'
const FUR = '#e39a4b'
const FUR_DARK = '#b8702c'
const BOWEN = 0.5

// [English lines, French lines] under each panel
const CAPTIONS = [
  [['Monday: Mr Bowen', 'bakes a cake.', '(His first cake.)'], ['Lundi' + NB + ': M. Bowen', 'fait un gâteau.', '(Son premier gâteau.)']],
  [['He eats 1/5', 'of the cake.', '(To check it.)'], ['Il mange 1/5', 'du gâteau.', '(Pour vérifier.)']],
  [['He goes out.', '(The cat stays.)'], ['Il sort.', '(Le chat reste.)']],
  [['The cat eats 3/4', 'of the rest.', '(It does not say sorry.)'], ['Le chat mange 3/4', 'du reste.', '(Il ne s’excuse pas.)']],
]
const LAST = 4 // panels 0-3, then the clue

const rad = (d) => (d * Math.PI) / 180
const r1 = (v) => Math.round(v * 10) / 10
const wedge = (r, a0, a1) => {
  const p = (d) => `${r1(r * Math.cos(rad(d)))} ${r1(r * Math.sin(rad(d)))}`
  return `M 0 0 L ${p(a0)} A ${r} ${r} 0 0 1 ${p(a1)} Z`
}

/* ── the pieces ── */
function Table({ x }) {
  return (
    <g>
      <rect x={x + 24} y={TABLE} width="230" height="14" rx="3" fill="#b07a45" stroke="#6f4a25" strokeWidth="3" />
      <line x1={x + 42} y1={TABLE + 14} x2={x + 42} y2={FLOOR} stroke="#6f4a25" strokeWidth="8" />
      <line x1={x + 236} y1={TABLE + 14} x2={x + 236} y2={FLOOR} stroke="#6f4a25" strokeWidth="8" />
    </g>
  )
}

// A round cake of 5 slices on a plate, seen from a little above; `left` slices remain.
function Cake({ cx, left = 5, plateOnly = false }) {
  const cy = TABLE - 26
  return (
    <g>
      <ellipse cx={cx} cy={TABLE - 4} rx="92" ry="16" fill="#ffffff" stroke="#9aa5b1" strokeWidth="2.5" />
      {!plateOnly && <g transform={`translate(${cx} ${cy}) scale(1 0.5)`}>
        {Array.from({ length: 5 }, (_, i) => {
          const a0 = -90 + i * 72
          const a1 = a0 + 72
          const mid = rad((a0 + a1) / 2)
          if (i >= left) return <path key={i} d={wedge(76, a0, a1)} fill="none" stroke="#9aa5b1" strokeWidth="3" strokeDasharray="8 6" />
          return (
            <g key={i}>
              <path d={wedge(76, a0, a1)} fill={CAKE} stroke={CAKE_EDGE} strokeWidth="4" strokeLinejoin="round" />
              <path d={wedge(60, a0 + 3, a1 - 3)} fill={ICING} />
              <circle cx={r1(44 * Math.cos(mid))} cy={r1(44 * Math.sin(mid))} r="8" fill={SAUCE} />
            </g>
          )
        })}
      </g>}
    </g>
  )
}

// A sitting cat; (x, y) is where it sits. `pleased` closes its eyes.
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

function Bowen({ x, mood = 'happy', handLeft, handRight }) {
  return <MrBowen x={x + 318} y={FLOOR - 268 * BOWEN} scale={BOWEN} mood={mood} handLeft={handLeft} handRight={handRight} />
}

/* ── the four panels ── */
function Bake({ x }) {
  return (
    <g>
      <Table x={x} />
      <Cake cx={x + 130} />
      <Bowen x={x} handLeft={[-80, 60]} />
    </g>
  )
}

function Taste({ x }) {
  return (
    <g>
      <Table x={x} />
      <Cake cx={x + 130} left={4} />
      <Bowen x={x} handLeft={[-26, 52]} />
    </g>
  )
}

function Out({ x }) {
  return (
    <g>
      <rect x={x + 290} y={TOP + 70} width="70" height={FLOOR - TOP - 70} fill="#d8c3a0" stroke="#8a6f48" strokeWidth="3" />
      <circle cx={x + 302} cy={TOP + 200} r="5" fill="#6f4a25" />
      <Table x={x} />
      <Cake cx={x + 110} left={4} />
      <Cat x={x + 226} y={TABLE} s={0.62} />
    </g>
  )
}

function Gone({ x }) {
  return (
    <g>
      <Table x={x} />
      <Cake cx={x + 130} plateOnly />
      <Cat x={x + 128} y={TABLE + 4} s={0.9} pleased />
      <Bowen x={x} mood="sad" />
    </g>
  )
}

const PANELS = [Bake, Taste, Out, Gone]

export function CakeStory({ lang = 'en', isDisplayMode = false }) {
  const [k, setK] = useState(0) // panels 0..k are shown; k = 4 adds the clue
  const big = isDisplayMode
  const L = (row) => (lang === 'fr' ? row[1] : row[0])
  const asked = k >= 3

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1640 610" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1640" height="610" rx="16" fill="#ffffff" />
          <defs>
            {PANELS.map((_, i) => (
              <clipPath key={i} id={`cake-p${i}`}><rect x={px(i)} y={TOP} width={PANEL_W} height={PANEL_H} rx="20" /></clipPath>
            ))}
          </defs>
          {PANELS.map((Panel, i) => {
            const x = px(i)
            const shown = i <= k
            return (
              <g key={i}>
                <rect x={x} y={TOP} width={PANEL_W} height={PANEL_H} rx="20" fill={shown ? WALL : '#f4f6f8'} />
                {shown ? (
                  <g clipPath={`url(#cake-p${i})`}>
                    <rect x={x} y={FLOOR} width={PANEL_W} height={TOP + PANEL_H - FLOOR} fill="#e4d6c1" />
                    <line x1={x} y1={FLOOR} x2={x + PANEL_W} y2={FLOOR} stroke="#b9a68a" strokeWidth="3" />
                    <Panel x={x} />
                  </g>
                ) : (
                  <text x={x + PANEL_W / 2} y={TOP + 240} fontFamily={FONT} fontSize="150" fontWeight="900" fill={RULE} textAnchor="middle">?</text>
                )}
                <rect x={x} y={TOP} width={PANEL_W} height={PANEL_H} rx="20" fill="none" stroke={shown ? '#c9d3dc' : RULE} strokeWidth="3" strokeDasharray={shown ? undefined : '10 8'} />
                <circle cx={x + 32} cy={TOP + 32} r="22" fill={shown ? BLUE : RULE} />
                <text x={x + 32} y={TOP + 41} fontFamily={FONT} fontSize="28" fontWeight="900" fill="#ffffff" textAnchor="middle">{i + 1}</text>
                {shown && L(CAPTIONS[i]).map((line, j) => (
                  <text key={j} x={x + PANEL_W / 2} y={TOP + PANEL_H + 34 + j * 32} fontFamily={FONT} fontSize="26" fontWeight={line.startsWith('(') ? 700 : 900} fill={INK} textAnchor="middle">{line}</text>
                ))}
              </g>
            )
          })}
          {asked && (
            <g>
              <rect x="30" y="510" width="1580" height="94" rx="16" fill="#e2f2f6" stroke={TEAL} strokeWidth="3" />
              <text x="820" y={k >= LAST ? 548 : 568} fontFamily={FONT} fontSize="32" fontWeight="900" fill={INK} textAnchor="middle">
                {t(lang, 'What fraction of the whole cake did the cat eat?', 'Quelle fraction du gâteau entier le chat a-t-il mangée' + NB + '?')}
              </text>
              {k >= LAST && (
                <text x="820" y="590" fontFamily={FONT} fontSize="30" fontWeight="900" fill={TEAL} textAnchor="middle">
                  {t(lang, 'A clue: 3/4 of 4/5', 'Un indice' + NB + ': 3/4 de 4/5')}
                </text>
              )}
            </g>
          )}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="slate" icon={Undo2} disabled={k === 0} onClick={() => setK((v) => Math.max(0, v - 1))}>{t(lang, 'Back', 'Retour')}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={k === LAST} onClick={() => setK((v) => Math.min(LAST, v + 1))}>
          {k === LAST - 1 ? t(lang, 'A clue', 'Un indice') : t(lang, 'What happens next?', 'Et ensuite' + NB + '?')}
        </Btn>
        <Btn big={big} tone="teal" icon={RotateCcw} disabled={k === 0} onClick={() => setK(0)}>{t(lang, 'Start again', 'Recommencer')}</Btn>
      </div>
    </div>
  )
}
