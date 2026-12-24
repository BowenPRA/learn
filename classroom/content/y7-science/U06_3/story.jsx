// content/y7-science/U06_3/story.jsx
// WHAT HAPPENS NEXT? — Mr Bowen watches Vietnam move. A four-panel strip, one panel per
// press (the shape of 5.5's lime). Deadpan, never flagged as a joke.
//   1  He reads that the land is moving.
//   2  He goes to the beach to watch it.
//   3  One year later he is still there: a long beard, long fingernails.
//   4  He measures. The land moved 4 cm.
//   then the question (how fast do the plates move?) and the clue: his fingernails, which
//   grew about 4 cm too (the book's comparison, page 213).
import { useState } from 'react'
import { ChevronRight, Undo2, RotateCcw } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { MrBowen } from '../U03_coffee/dating.jsx'
import { INK, TEAL, BLUE, RULE, FONT, RED, GOLD } from './art.js'
import { t, pick3, svgText, say, fit } from './words.js'

const W = 380, H = 400, TOP = 20, LAST = 4
const px = (i) => 30 + i * (W + 20)
const FLOOR = TOP + H - 34
const S = 0.86, BY = FLOOR - 268 * S

const CAPTIONS = [
  [['Mr Bowen reads:', 'M. Bowen lit :', 'מר בואן קורא:'], ['“The land is moving.”', '« La terre bouge. »', '"היבשה זזה."']],
  [['He goes to the beach', 'Il va à la plage', 'הוא הולך לחוף'], ['to watch it.', 'pour regarder.', 'כדי לראות את זה.']],
  [['One year later.', 'Un an plus tard.', 'שנה אחת אחר כך.'], ['He is still watching.', 'Il regarde encore.', 'הוא עדיין מסתכל.']],
  [['He measures it.', 'Il mesure.', 'הוא מודד.'], ['It moved 4 cm.', 'Elle a bougé de 4 cm.', 'היא זזה 4 ס"מ.']],
]

/** Beach, sea and a line of hills. */
const Beach = ({ x, sun = true }) => (
  <g>
    <rect x={x} y={TOP} width={W} height={H} fill="#dff1fa" />
    {sun && <circle cx={x + 318} cy={TOP + 66} r="25" fill="#f6c945" stroke={INK} strokeWidth="3" />}
    <path d={`M ${x} ${TOP + 214} Q ${x + 50} ${TOP + 156} ${x + 118} ${TOP + 196} Q ${x + 170} ${TOP + 146} ${x + 236} ${TOP + 214} Z`} fill="#a9cbb9" />
    <rect x={x} y={TOP + 212} width={W} height="80" fill="#7cc3e0" />
    <path d={`M ${x + 30} ${TOP + 238} h 46 M ${x + 250} ${TOP + 232} h 60 M ${x + 210} ${TOP + 262} h 40 M ${x + 320} ${TOP + 268} h 34`} stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
    <path d={`M ${x} ${TOP + 284} Q ${x + 190} ${TOP + 268} ${x + W} ${TOP + 288} V ${TOP + H} H ${x} Z`} fill="#f2dcae" stroke="#d9bd84" strokeWidth="3" />
  </g>
)
/** A beard down to his belt, and fingernails 4 cm long. */
const Beard = ({ x }) => <path d={`M ${x - 31 * S} ${BY + 44 * S} Q ${x - 40 * S} ${BY + 112 * S} ${x - 12 * S} ${BY + 158 * S} L ${x} ${BY + 176 * S} L ${x + 12 * S} ${BY + 158 * S} Q ${x + 40 * S} ${BY + 112 * S} ${x + 31 * S} ${BY + 44 * S} Q ${x + 18 * S} ${BY + 52 * S} ${x + 15 * S} ${BY + 53 * S} Q ${x + 10 * S} ${BY + 72 * S} ${x} ${BY + 72 * S} Q ${x - 10 * S} ${BY + 72 * S} ${x - 15 * S} ${BY + 53 * S} Q ${x - 18 * S} ${BY + 52 * S} ${x - 31 * S} ${BY + 44 * S} Z`} fill="#5a4334" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
/** Four long curved fingernails under a hand at (x, y). */
const Nails = ({ x, y }) => {
  const d = [-9, -3, 3, 9].map((dx, i) => `M ${x + dx} ${y + 6} q ${(i - 1.5) * 3} 22 ${(i - 1.5) * 7} ${40 - Math.abs(i - 1.5) * 4}`).join(' ')
  return <g fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth="7.5" /><path d={d} stroke="#ffeccb" strokeWidth="4" /></g>
}

const PANELS = [
  ({ x }) => (
    <g>
      <rect x={x} y={TOP} width={W} height={H} fill="#fbf4e6" /><rect x={x} y={FLOOR - 6} width={W} height="60" fill="#d8a86c" />
      <MrBowen x={x + 150} y={BY} scale={S} handRight={[62, 104]} />
      <g transform={`translate(${x + 254} ${BY + 74}) rotate(5)`}>
        <rect x="-58" y="-62" width="128" height="156" fill="#ffffff" stroke={INK} strokeWidth="4" />
        <path d="M -46 -46 H 58 M -46 -32 H 58" stroke={INK} strokeWidth="6" />
        <circle cx="6" cy="18" r="31" fill="#9fd3ec" stroke={INK} strokeWidth="3" /><path d="M -16 4 q 14 -16 26 -6 q 4 12 -10 16 q -14 2 -16 -10 Z M 8 22 q 16 -8 22 4 q -6 16 -18 10 Z" fill="#8fbf6b" />
        <path d="M -46 66 H 58 M -46 79 H 30" stroke="#a9b2bb" strokeWidth="5" />
      </g>
    </g>
  ),
  ({ x }) => <g><Beach x={x} /><MrBowen x={x + 170} y={BY} scale={S} handRight={[30, 14]} elbowRight={[70, 66]} /></g>,
  ({ x }) => (
    <g>
      <Beach x={x} sun={false} /><path d={`M ${x + 300} ${TOP + 46} a 26 26 0 1 0 26 36 a 30 30 0 0 1 -26 -36 Z`} fill="#f6e7a8" stroke={INK} strokeWidth="3" />
      <MrBowen x={x + 170} y={BY} scale={S} handLeft={[-70, 140]} handRight={[70, 140]} /><Beard x={x + 170} />
      <Nails x={x + 170 - 70 * S} y={BY + 146 * S} /><Nails x={x + 170 + 70 * S} y={BY + 146 * S} />
      <g transform={`translate(${x + 318} ${FLOOR - 26})`}><ellipse rx="21" ry="13" fill="#e4572e" stroke={INK} strokeWidth="3" /><path d="M -19 -4 l -13 -11 M 19 -4 l 13 -11 M -16 8 l -8 8 M 16 8 l 8 8" stroke={INK} strokeWidth="3.5" strokeLinecap="round" /><circle cx="-6" cy="-14" r="3" fill={INK} /><circle cx="6" cy="-14" r="3" fill={INK} /></g>
    </g>
  ),
  ({ x }) => (
    <g>
      <Beach x={x} />
      <MrBowen x={x + 118} y={BY} scale={S} handLeft={[-64, 142]} handRight={[84, 132]} /><Beard x={x + 118} />
      <Nails x={x + 118 - 64 * S} y={BY + 148 * S} />
      {/* two posts in the sand and the 4 cm between them */}
      <path d={`M ${x + 232} ${FLOOR} V ${FLOOR - 104}`} stroke="#9aa5b1" strokeWidth="9" strokeDasharray="10 9" /><path d={`M ${x + 318} ${FLOOR} V ${FLOOR - 104}`} stroke="#8a5a2b" strokeWidth="11" strokeLinecap="round" />
      <path d={`M ${x + 318} ${FLOOR - 104} l 40 13 l -40 14 Z`} fill={RED} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <rect x={x + 232} y={FLOOR - 70} width="86" height="26" fill={GOLD} stroke={INK} strokeWidth="3" /><path d={[1, 2, 3].map((i) => `M ${x + 232 + i * 21.5} ${FLOOR - 70} v 13`).join(' ')} stroke={INK} strokeWidth="3" />
      <Nails x={x + 118 + 84 * S} y={BY + 138 * S} />
    </g>
  ),
]

export function LandStory({ lang = 'en', isDisplayMode: big = false }) {
  const [k, setK] = useState(0)
  const L = (three) => pick3(lang, three)
  const question = t(lang, 'How fast do the pieces of land move?', 'À quelle vitesse les morceaux de terre bougent-ils ?', 'באיזו מהירות זזות חתיכות היבשה?')
  const clue = t(lang, 'A clue: look at his fingernails.', 'Un indice : regarde ses ongles.', 'רמז: הסתכלו על הציפורניים שלו.')
  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1640 610" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1640" height="610" rx="16" fill="#ffffff" />
          <defs>{PANELS.map((_, i) => <clipPath key={i} id={`landstory-p${i}`}><rect x={px(i)} y={TOP} width={W} height={H} rx="20" /></clipPath>)}</defs>
          {PANELS.map((Panel, i) => {
            const x = px(i), shown = i <= k
            return (
              <g key={i}>
                <rect x={x} y={TOP} width={W} height={H} rx="20" fill={shown ? '#fbfdff' : '#f4f6f8'} />
                {shown ? <g clipPath={`url(#landstory-p${i})`}><Panel x={x} /></g>
                  : <text x={x + W / 2} y={TOP + 250} fontFamily={FONT} fontSize="150" fontWeight="900" fill={RULE} textAnchor="middle">?</text>}
                <rect x={x} y={TOP} width={W} height={H} rx="20" fill="none" stroke={shown ? '#c9d3dc' : RULE} strokeWidth="3" strokeDasharray={shown ? undefined : '10 8'} />
                <circle cx={x + 32} cy={TOP + 32} r="24" fill={shown ? BLUE : RULE} />
                <text x={x + 32} y={TOP + 42} fontFamily={FONT} fontSize="28" fontWeight="900" fill="#ffffff" textAnchor="middle">{i + 1}</text>
                {shown && CAPTIONS[i].map(L).map((l, j) => (
                  <text key={j} x={x + W / 2} y={TOP + H + 40 + j * 36} fontFamily={FONT} fontSize={fit(l, W - 10, 31)} fontWeight={j ? 700 : 900} fill={INK} {...svgText(lang, 'middle')}>{l}</text>
                ))}
              </g>
            )
          })}
          {k >= 3 && (
            <g>
              <rect x="30" y="512" width="1580" height="92" rx="16" fill="#e2f2f6" stroke={TEAL} strokeWidth="3" />
              <text x="820" y={k >= LAST ? 552 : 570} fontFamily={FONT} fontSize={fit(question, 1540, 33)} fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{question}</text>
              {k >= LAST && <text x="820" y="590" fontFamily={FONT} fontSize={fit(clue, 1540, 30)} fontWeight="900" fill="#00697f" {...svgText(lang, 'middle')}>{clue}</text>}
            </g>
          )}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="slate" icon={Undo2} disabled={k === 0} onClick={() => setK(k - 1)}>{say(lang, t(lang, 'Back', 'Retour', 'אחורה'))}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={k === LAST} onClick={() => setK(k + 1)}>{say(lang, k >= LAST - 1 ? t(lang, 'A clue', 'Un indice', 'רמז') : t(lang, 'What happens next?', 'Et ensuite ?', 'מה יקרה אחר כך?'))}</Btn>
        <Btn big={big} tone="teal" icon={RotateCcw} disabled={k === 0} onClick={() => setK(0)}>{say(lang, t(lang, 'Start over', 'Recommencer', 'מהתחלה'))}</Btn>
      </div>
    </div>
  )
}
