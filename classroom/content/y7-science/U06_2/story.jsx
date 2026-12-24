// content/y7-science/U06_2/story.jsx
// WHAT HAPPENS NEXT? — Mr Bowen's empty room. A four-panel strip, one panel per
// press (the shape of 5.5's lime). Deadpan, never flagged as a joke.
//
//   1  Mr Bowen has a new room. It is empty.
//   2  He sings one song.
//   3  He hears five singers.
//   4  He looks for them. Nobody is there.
//   then the question: how can he stop the echoes? The clue: the walls. The next
//   slide (tiles, then curtains) answers it.
import { useState } from 'react'
import { ChevronRight, Undo2, RotateCcw } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { MrBowen } from '../U03_coffee/dating.jsx'
import { INK, TEAL, RULE, FONT, BLUE, PURPLE, BACK, tiles, note, mic } from './art.js'
import { t, pick3, svgText, say, fit } from './words.js'
import { Pic } from './parts.jsx'

const PANEL_W = 380
const PANEL_H = 400
const TOP = 20
const px = (i) => 30 + i * (PANEL_W + 20)
const FLOOR = TOP + PANEL_H - 40
const BOWEN = 0.86
const BOWEN_Y = FLOOR - 268 * BOWEN
const LAST = 4 // panels 0-3, then the clue

const CAPTIONS = [
  [['Mr Bowen has', 'M. Bowen a', 'למר בואן יש'], ['a new, empty room.', 'une nouvelle pièce vide.', 'חדר חדש וריק.']],
  [['He sings', 'Il chante', 'הוא שר'], ['one song.', 'une chanson.', 'שיר אחד.']],
  [['He hears', 'Il entend', 'הוא שומע'], ['five singers.', 'cinq chanteurs.', 'חמישה זמרים.']],
  [['He looks for them.', 'Il les cherche.', 'הוא מחפש אותם.'], ['Nobody is there.', 'Il n’y a personne.', 'אין שם אף אחד.']],
]

// The room: tiled walls left and right, a bare bulb, a floor.
function Room({ x }) {
  return (
    <g>
      <Pic svg={tiles(x, TOP, 46, FLOOR - TOP, 23) + tiles(x + PANEL_W - 46, TOP, 46, FLOOR - TOP, 23)} />
      <path d={`M ${x + 190} ${TOP} v 26`} stroke={INK} strokeWidth="4" />
      <circle cx={x + 190} cy={TOP + 38} r="13" fill="#ffe9a8" stroke={INK} strokeWidth="3" />
      <rect x={x} y={FLOOR} width={PANEL_W} height="44" fill="#e7ddcc" />
      <line x1={x} y1={FLOOR} x2={x + PANEL_W} y2={FLOOR} stroke={INK} strokeWidth="4" />
    </g>
  )
}
const Him = ({ x, ...p }) => <MrBowen x={x} y={BOWEN_Y} scale={BOWEN} {...p} />
const micAt = (x) => mic(x + 26 * BOWEN, BOWEN_Y + 74 * BOWEN, 1, -24)

const PANELS = [
  ({ x }) => <g><Room x={x} /><Him x={x + 190} handLeft={[-84, 78]} handRight={[84, 78]} /></g>,
  ({ x }) => (
    <g><Room x={x} /><Him x={x + 170} handRight={[34, 100]} /><Pic svg={micAt(x + 170) + note(x + 268, 170, 1.1) + note(x + 302, 108, 0.85)} /></g>
  ),
  ({ x }) => (
    <g>
      <Room x={x} /><Him x={x + 190} mood="dizzy" handRight={[34, 100]} />
      <Pic svg={micAt(x + 190) + [[88, 110, 1.05], [92, 222, 0.95], [286, 100, 1.05], [292, 212, 0.95]].map(([a, b, s]) => note(x + a, b, s, BACK)).join('') + note(x + 262, 158, 0.9, PURPLE)} />
    </g>
  ),
  ({ x }) => (
    <g>
      <Room x={x} /><Him x={x + 200} mood="sad" handRight={[30, 12]} elbowRight={[72, 66]} handLeft={[-74, 120]} />
      <Pic svg={mic(x + 200 - 74 * BOWEN, BOWEN_Y + 112 * BOWEN, 0.95, 160)} />
    </g>
  ),
]

export function EmptyRoomStory({ lang = 'en', isDisplayMode = false }) {
  const [k, setK] = useState(0)
  const L = (three) => pick3(lang, three)
  const question = t(lang, 'How can he stop the echoes?', 'Comment peut-il arrêter les échos ?', 'איך הוא יכול לעצור את ההדים?')
  const clue = t(lang, 'A clue: look at the walls. What can he put on them?', 'Un indice : regarde les murs. Que peut-il mettre dessus ?', 'רמז: הסתכלו על הקירות. מה הוא יכול לשים עליהם?')
  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1640 610" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1640" height="610" rx="16" fill="#ffffff" />
          <defs>{PANELS.map((_, i) => <clipPath key={i} id={`roomstory-p${i}`}><rect x={px(i)} y={TOP} width={PANEL_W} height={PANEL_H} rx="20" /></clipPath>)}</defs>
          {PANELS.map((Panel, i) => {
            const x = px(i)
            const shown = i <= k
            const [l1, l2] = CAPTIONS[i].map(L)
            return (
              <g key={i}>
                <rect x={x} y={TOP} width={PANEL_W} height={PANEL_H} rx="20" fill={shown ? '#fbfdff' : '#f4f6f8'} />
                {shown ? <g clipPath={`url(#roomstory-p${i})`}><Panel x={x} /></g>
                  : <text x={x + PANEL_W / 2} y={TOP + 250} fontFamily={FONT} fontSize="150" fontWeight="900" fill={RULE} textAnchor="middle">?</text>}
                <rect x={x} y={TOP} width={PANEL_W} height={PANEL_H} rx="20" fill="none" stroke={shown ? '#c9d3dc' : RULE} strokeWidth="3" strokeDasharray={shown ? undefined : '10 8'} />
                <circle cx={x + 32} cy={TOP + 32} r="24" fill={shown ? BLUE : RULE} />
                <text x={x + 32} y={TOP + 42} fontFamily={FONT} fontSize="28" fontWeight="900" fill="#ffffff" textAnchor="middle">{i + 1}</text>
                {shown && [l1, l2].map((l, j) => (
                  <text key={j} x={x + PANEL_W / 2} y={TOP + PANEL_H + 40 + j * 36} fontFamily={FONT} fontSize={fit(l, PANEL_W - 10, 30)} fontWeight={j ? 700 : 900} fill={INK} {...svgText(lang, 'middle')}>{l}</text>
                ))}
              </g>
            )
          })}
          {k >= 3 && (
            <g>
              <rect x="30" y="512" width="1580" height="92" rx="16" fill="#e2f2f6" stroke={TEAL} strokeWidth="3" />
              <text x="820" y={k >= LAST ? 552 : 570} fontFamily={FONT} fontSize={fit(question, 1540, 32)} fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{question}</text>
              {k >= LAST && <text x="820" y="590" fontFamily={FONT} fontSize={fit(clue, 1540, 29)} fontWeight="900" fill="#00697f" {...svgText(lang, 'middle')}>{clue}</text>}
            </g>
          )}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={isDisplayMode} tone="slate" icon={Undo2} disabled={k === 0} onClick={() => setK((v) => Math.max(0, v - 1))}>{say(lang, t(lang, 'Back', 'Retour', 'אחורה'))}</Btn>
        <Btn big={isDisplayMode} tone="orange" icon={ChevronRight} disabled={k === LAST} onClick={() => setK((v) => Math.min(LAST, v + 1))}>
          {say(lang, k >= LAST - 1 ? t(lang, 'A clue', 'Un indice', 'רמז') : t(lang, 'What happens next?', 'Et ensuite ?', 'מה יקרה אחר כך?'))}
        </Btn>
        <Btn big={isDisplayMode} tone="teal" icon={RotateCcw} disabled={k === 0} onClick={() => setK(0)}>{say(lang, t(lang, 'Start over', 'Recommencer', 'מהתחלה'))}</Btn>
      </div>
    </div>
  )
}
