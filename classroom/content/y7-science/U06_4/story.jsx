// content/y7-science/U06_4/story.jsx
// WHAT HAPPENS NEXT? — Mr Bowen's cheap house. A four-panel strip, one panel per press
// (the shape of 6.3's beach). Deadpan, never flagged as a joke.
//   1  A house for sale on a mountain, very cheap. The sign says EXTINCT VOLCANO. He buys it.
//   2  He drinks his coffee and enjoys the view.
//   3  The coffee shakes. A little smoke comes out of the mountain.
//   4  The house is for sale again. It is even cheaper.
//   then the question (the sign is wrong: which word does it need?) and the clue: page 219.
// The next slide teaches the three words. The answer is dormant (plan.js).
import { useEffect, useState } from 'react'
import { ChevronRight, Undo2, RotateCcw } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { MrBowen } from '../U03_coffee/dating.jsx'
import { INK, TEAL, BLUE, RULE, FONT, RED } from './art.js'
import { t, pick3, svgText, say, fit } from './words.js'
import { cloud } from './volc.js'
import { useRun, ramp } from './run.js'

const W = 380, H = 400, TOP = 20, LAST = 4
const px = (i) => 30 + i * (W + 20)
const FLOOR = TOP + H - 30
const S = 0.78, BY = FLOOR - 268 * S

const CAPTIONS = [
  [['A house, very cheap!', 'Une maison, pas chère !', 'בית, זול מאוד!'], ['Mr Bowen buys it.', 'M. Bowen l’achète.', 'מר בואן קונה אותו.']],
  [['He drinks his coffee', 'Il boit son café', 'הוא שותה קפה'], ['and enjoys the view.', 'et regarde la vue.', 'ונהנה מהנוף.']],
  [['The coffee shakes.', 'Le café tremble.', 'הקפה רועד.'], ['The mountain smokes.', 'La montagne fume.', 'ההר מעשן.']],
  [['For sale again.', 'Encore à vendre.', 'שוב למכירה.'], ['Even cheaper!', 'Encore moins chère !', 'עוד יותר זול!']],
]

/** The mountain, its crater, the ground. */
const Mountain = ({ x }) => (
  <g>
    <rect x={x} y={TOP} width={W} height={H} fill="#dff1fa" />
    <path d={`M ${x - 30} ${FLOOR - 46} Q ${x + 116} ${TOP + 196} ${x + 158} ${TOP + 116} Q ${x + 182} ${TOP + 130} ${x + 208} ${TOP + 116} Q ${x + 254} ${TOP + 208} ${x + 420} ${FLOOR - 60} Z`} fill="#9c8574" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
    <path d={`M ${x + 128} ${TOP + 184} l 14 26 l 14 -16 l 16 30 l 14 -26 l 18 22 l 18 -30`} fill="none" stroke="#7a6555" strokeWidth="4" strokeLinejoin="round" />
    <path d={`M ${x} ${FLOOR - 50} Q ${x + 190} ${FLOOR - 66} ${x + W} ${FLOOR - 48} V ${TOP + H} H ${x} Z`} fill="#8fbf6b" stroke={INK} strokeWidth="3" />
  </g>
)
const House = ({ x, y, s = 1, lean = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${lean}) scale(${s})`}>
    <rect x="-54" y="-68" width="108" height="68" fill="#fbf1e4" stroke={INK} strokeWidth="4" />
    <path d="M -68 -64 L 0 -116 L 68 -64 Z" fill="#c9643a" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
    <rect x="-12" y="-42" width="26" height="42" fill="#8a5a2b" stroke={INK} strokeWidth="3" /><rect x="-44" y="-50" width="22" height="22" fill="#dff1fa" stroke={INK} strokeWidth="3" />
  </g>
)
/** The town's board: EXTINCT VOLCANO. */
const Board = ({ x, y }) => (
  <g>
    <path d={`M ${x - 48} ${y} V ${y - 44} M ${x + 48} ${y} V ${y - 44}`} stroke={INK} strokeWidth="8" strokeLinecap="round" />
    <rect x={x - 78} y={y - 108} width="156" height="68" rx="6" fill="#2f6d46" stroke={INK} strokeWidth="4" />
    <text x={x} y={y - 80} fontFamily={FONT} fontSize="27" fontWeight="900" fill="#ffffff" textAnchor="middle">EXTINCT</text>
    <text x={x} y={y - 53} fontFamily={FONT} fontSize="23" fontWeight="900" fill="#ffffff" textAnchor="middle">VOLCANO</text>
  </g>
)
const Sale = ({ x, y, words }) => (
  <g>
    <path d={`M ${x} ${y} V ${y - 60}`} stroke={INK} strokeWidth="8" strokeLinecap="round" />
    <rect x={x - 70} y={y - 60 - 29 * words.length} width="140" height={29 * words.length + 14} rx="6" fill="#ffffff" stroke={RED} strokeWidth="5" />
    {words.map((w, i) => <text key={i} x={x} y={y - 60 - 29 * words.length + 28 + i * 28} fontFamily={FONT} fontSize="24" fontWeight="900" fill={RED} textAnchor="middle">{w}</text>)}
  </g>
)
/** A mug; with `spill`, the coffee jumps out of it. */
const Mug = ({ x, y, spill = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M 17 -8 q 17 0 14 12 q -3 10 -16 8" fill="none" stroke={INK} strokeWidth="5" />
    <path d="M -18 -18 H 18 L 15 18 H -15 Z" fill="#ffffff" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
    <ellipse cx="0" cy="-17" rx="16" ry="5" fill="#6b3f22" stroke={INK} strokeWidth="2.5" />
    {spill > 0 && <g fill="#6b3f22"><circle cx="-8" cy={-30 - 6 * spill} r="4.5" /><circle cx="9" cy={-34 - 4 * spill} r="5.5" /><circle cx="24" cy={-26 - 5 * spill} r="4" /></g>}
  </g>
)

export function CheapHouse({ lang = 'en', isDisplayMode: big = false }) {
  const [k, setK] = useState(0)
  const [s, run, jump] = useRun()
  useEffect(() => { if (k === 2) run(5); else jump(0) }, [k, run, jump])
  const L = (three) => pick3(lang, three)
  const quake = k === 2 ? 1 - ramp(s, 3.6, 5) : 0, jx = quake * 3.2 * Math.sin(s * 47), jy = quake * 2 * Math.sin(s * 61)
  // the same view in every panel: Mr Bowen on the left, the house and the green sign on the right
  const view = (x, more = null) => <g><Mountain x={x} />{more}<Board x={x + 298} y={FLOOR - 134} /></g>
  const me = 84, mx = me + 48 * S, my = 66 * S
  const PANELS = [
    ({ x }) => <g>{view(x)}<House x={x + 306} y={FLOOR - 26} s={0.82} /><Sale x={x + 184} y={FLOOR + 8} words={['FOR SALE', 'very cheap']} /><MrBowen x={x + 54} y={BY} scale={S} handRight={[68, 92]} /></g>,
    ({ x }) => <g>{view(x)}<House x={x + 306} y={FLOOR - 26} s={0.82} /><MrBowen x={x + me} y={BY} scale={S} handRight={[42, 72]} /><Mug x={x + mx} y={BY + my} /></g>,
    ({ x }) => (
      <g>
        <g transform={`translate(${jx.toFixed(1)} ${jy.toFixed(1)})`}>
          {view(x, <g dangerouslySetInnerHTML={{ __html: cloud(x + 183, TOP + 118, 2.4 + (k === 2 ? s * 0.3 : 0), 0.42) }} />)}
          <House x={x + 306} y={FLOOR - 26} s={0.82} lean={quake * 2 * Math.sin(s * 39)} />
        </g>
        <MrBowen x={x + me} y={BY} scale={S} mood="sad" handRight={[42, 72]} /><Mug x={x + mx + jx * 1.6} y={BY + my + jy} spill={1 + quake * Math.sin(s * 30)} />
        <path d={`M ${x + mx + 46} ${BY + my - 16} q 9 12 0 24 M ${x + mx + 58} ${BY + my - 22} q 13 18 0 36`} fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
    ({ x }) => (
      <g>
        {view(x, <g dangerouslySetInnerHTML={{ __html: cloud(x + 183, TOP + 118, 3.4, 0.62) }} />)}
        <House x={x + 306} y={FLOOR - 26} s={0.82} /><Sale x={x + 184} y={FLOOR + 8} words={['FOR SALE', 'very, very', 'cheap']} />
        <MrBowen x={x + 54} y={BY} scale={S} handRight={[68, 92]} />
      </g>
    ),
  ]
  const question = t(lang, 'The green sign is wrong. Which word does it need?', 'Le panneau vert est faux. Quel mot faut-il ?', 'השלט הירוק טועה. איזו מילה צריך לכתוב?')
  const clue = t(lang, 'A clue: page 219 has three words. Find them.', 'Un indice : il y a trois mots à la page 219. Trouve-les.', 'רמז: בעמוד 219 יש שלוש מילים. מצאו אותן.')
  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1640 610" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1640" height="610" rx="16" fill="#ffffff" />
          <defs>{PANELS.map((_, i) => <clipPath key={i} id={`cheaphouse-p${i}`}><rect x={px(i)} y={TOP} width={W} height={H} rx="20" /></clipPath>)}</defs>
          {PANELS.map((panel, i) => {
            const x = px(i), shown = i <= k
            return (
              <g key={i}>
                <rect x={x} y={TOP} width={W} height={H} rx="20" fill={shown ? '#fbfdff' : '#f4f6f8'} />
                {shown ? <g clipPath={`url(#cheaphouse-p${i})`}>{panel({ x })}</g>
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
              <text x="820" y={k >= LAST ? 552 : 570} fontFamily={FONT} fontSize={fit(question, 1540, 34)} fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{question}</text>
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
