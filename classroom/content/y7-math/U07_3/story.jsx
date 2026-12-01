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
//
// The cake (redrawn 1 December 2026: it was drawn as a pizza) is a layered
// chocolate cake seen from a little above: pink icing on top, white cream
// rosettes round the rim, one strawberry per slice, and a sponge side with a
// cream layer. Five slices; the eaten one is a dashed outline at the back.
// The same cake, seen from higher up, is CAKE_LEFT in diagrams.js (slide 12).
//
// English, French and Hebrew (words.js); Hebrew keeps its fractions left to
// right (ltr).
import { useState } from 'react'
import { ChevronRight, Undo2, RotateCcw } from 'lucide-react'
import { MrBowen } from '../../y7-science/U03_coffee/dating.jsx'
import { Btn, FONT, INK, RULE, TEAL, BLUE } from '../U07_1a/parts.jsx'
import { NB } from './frac.js'
import { t, pick3, svgText, say, ltr } from './words.js'

const PANEL_W = 380
const PANEL_H = 370
const TOP = 20
const px = (i) => 30 + i * (PANEL_W + 20)
const FLOOR = TOP + PANEL_H - 25
const TABLE = FLOOR - 104
const WALL = '#f6f1e7'
const SPONGE = '#8b5a3c'
const SPONGE_EDGE = '#5e3b24'
const CREAM = '#fff8ee'
const ICING = '#f4a7c3'
const ICING_EDGE = '#c45c86'
const ROSETTE_EDGE = '#d8cbbd'
const BERRY = '#d7263d'
const BERRY_EDGE = '#8f1426'
const LEAF = '#3f8f3a'
const FUR = '#e39a4b'
const FUR_DARK = '#b8702c'
const BOWEN = 0.5

// [English, French, Hebrew] lines under each panel
const CAPTIONS = [
  [['Monday: Mr Bowen', 'bakes a cake.', '(His first cake.)'], ['Lundi' + NB + ': M. Bowen', 'fait un gâteau.', '(Son premier gâteau.)'], ['יום שני: מר בואן', 'אופה עוגה.', '(העוגה הראשונה שלו.)']],
  [['He eats 1/5', 'of the cake.', '(To check it.)'], ['Il mange 1/5', 'du gâteau.', '(Pour vérifier.)'], [`הוא אוכל ${ltr('1/5')}`, 'מהעוגה.', '(כדי לבדוק אותה.)']],
  [['He goes out.', '(The cat stays.)'], ['Il sort.', '(Le chat reste.)'], ['הוא יוצא.', '(החתול נשאר.)']],
  [['The cat eats 3/4', 'of the rest.', '(It does not say sorry.)'], ['Le chat mange 3/4', 'du reste.', '(Il ne s’excuse pas.)'], [`החתול אוכל ${ltr('3/4')}`, 'מהשאר.', '(הוא לא אומר סליחה.)']],
]
const LAST = 4 // panels 0-3, then the clue

const rad = (d) => (d * Math.PI) / 180
const r1 = (v) => Math.round(v * 10) / 10

// The cake: its top is an ellipse R wide and RY high (seen from a little
// above), on a side H tall.
const R = 72
const RY = 22
const H = 40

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

// One strawberry, (x, y) its middle: red, with green leaves on top.
function Strawberry({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) scale(${s})`}>
      <path d="M 0 9 C -9 3 -8 -5 0 -4 C 8 -5 9 3 0 9 Z" fill={BERRY} stroke={BERRY_EDGE} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M -6 -4 L -1 -3 L 0 -9 L 1 -3 L 6 -4 L 2 -1 L -2 -1 Z" fill={LEAF} />
    </g>
  )
}

// A round layered cake of 5 slices on a white plate, seen from a little above;
// `left` slices remain. The eaten slice is at the back, so the side is whole.
function Cake({ cx, left = 5, plateOnly = false }) {
  const yb = TABLE - 12 // the middle of the cake's base
  const yt = yb - H // the middle of its top
  const ym = yt + H / 2 // the cream layer
  const at = (f, deg) => [cx + f * R * Math.cos(rad(deg)), yt + f * RY * Math.sin(rad(deg))]
  const pt = (f, deg) => at(f, deg).map(r1).join(' ')
  const wedge = (a0, a1) => `M ${cx} ${yt} L ${pt(1, a0)} A ${R} ${RY} 0 0 1 ${pt(1, a1)} Z`
  const slices = Array.from({ length: 5 }, (_, i) => ({ i, a0: -90 + i * 72, a1: -18 + i * 72, on: i < left }))
  // rosettes and strawberries, back to front so the nearer ones overlap
  const rosettes = slices.filter((s) => s.on).flatMap((s) => [s.a0 + 18, s.a0 + 54]).map((d) => at(0.88, d)).sort((p, q) => p[1] - q[1])
  const berries = slices.filter((s) => s.on).map((s) => at(0.5, s.a0 + 36)).sort((p, q) => p[1] - q[1])
  return (
    <g>
      <ellipse cx={cx} cy={TABLE - 6} rx="98" ry="18" fill="#ffffff" stroke="#9aa5b1" strokeWidth="2.5" />
      {!plateOnly && (
        <g strokeLinejoin="round">
          <path d={`M ${cx - R} ${yt} L ${cx - R} ${yb} A ${R} ${RY} 0 0 0 ${cx + R} ${yb} L ${cx + R} ${yt} Z`} fill={SPONGE} stroke={SPONGE_EDGE} strokeWidth="3" />
          <path d={`M ${cx - R} ${ym} A ${R} ${RY} 0 0 0 ${cx + R} ${ym}`} fill="none" stroke={CREAM} strokeWidth="5" />
          {slices.map((s) => (s.on
            ? <path key={s.i} d={wedge(s.a0, s.a1)} fill={ICING} stroke={ICING_EDGE} strokeWidth="2.5" />
            : <path key={s.i} d={wedge(s.a0, s.a1)} fill="none" stroke="#9aa5b1" strokeWidth="2.5" strokeDasharray="7 5" />))}
          {rosettes.map(([x, y], j) => (
            <g key={`r${j}`}>
              <circle cx={r1(x)} cy={r1(y)} r="6.5" fill="#ffffff" stroke={ROSETTE_EDGE} strokeWidth="1.5" />
              <circle cx={r1(x)} cy={r1(y - 1)} r="2.5" fill="none" stroke={ROSETTE_EDGE} strokeWidth="1.2" />
            </g>
          ))}
          {berries.map(([x, y], j) => <Strawberry key={`b${j}`} x={x} y={y} s={0.9} />)}
        </g>
      )}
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
  const L = (row) => pick3(lang, row)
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
                  <text key={j} x={x + PANEL_W / 2} y={TOP + PANEL_H + 34 + j * 32} fontFamily={FONT} fontSize="26" fontWeight={line.startsWith('(') ? 700 : 900} fill={INK} {...svgText(lang, 'middle')}>{line}</text>
                ))}
              </g>
            )
          })}
          {asked && (
            <g>
              <rect x="30" y="510" width="1580" height="94" rx="16" fill="#e2f2f6" stroke={TEAL} strokeWidth="3" />
              <text x="820" y={k >= LAST ? 548 : 568} fontFamily={FONT} fontSize="32" fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>
                {t(lang, 'What fraction of the whole cake did the cat eat?', 'Quelle fraction du gâteau entier le chat a-t-il mangée' + NB + '?', 'איזה חלק מהעוגה השלמה אכל החתול?')}
              </text>
              {k >= LAST && (
                <text x="820" y="590" fontFamily={FONT} fontSize="30" fontWeight="900" fill={TEAL} {...svgText(lang, 'middle')}>
                  {t(lang, 'A clue: 3/4 of 4/5', 'Un indice' + NB + ': 3/4 de 4/5', `רמז: ${ltr('3/4')} של ${ltr('4/5')}`)}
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
