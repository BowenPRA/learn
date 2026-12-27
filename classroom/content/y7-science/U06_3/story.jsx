// content/y7-science/U06_3/story.jsx
// WHAT HAPPENS NEXT? — Mr Bowen watches Vietnam move. A four-panel strip, one panel per
// press (the shape of 5.5's lime). Deadpan, never flagged as a joke.
//   1  He reads that the land is moving.
//   2  He goes to the beach to watch it, beside a red flag.
//   3  One year later he is still there: a long beard, long fingernails.
//   4  He measures: through his magnifying glass the flag stands 4 cm from where it was.
//   Then the question: read his ruler. (His fingernails grew as far: the book's comparison,
//   page 213.) On a phone the four panels stand two by two.
import { useId, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { Answer } from '../../../src/components/Answers.jsx'
import { MrBowen } from '../U03_coffee/dating.jsx'
import { Bar, Again } from '../U06_2/page.jsx'
import { INK, BLUE, RULE, FONT, RED, GOLD } from './art.js'
import { usePhone } from './phone.js'
import { t, pick3, svgText, say, fit } from './words.js'

const W = 380, H = 400, TOP = 20, LAST = 4
const px = (i) => 30 + i * (W + 20)
const FLOOR = TOP + H - 34
const S = 0.86, BY = FLOOR - 268 * S

const CAPTIONS = [
  [['Mr Bowen reads:', 'M. Bowen lit :', 'מר בואן קורא:'], ['“The land is moving.”', '« La terre bouge. »', '"היבשה זזה."']],
  [['He goes to the beach', 'Il va à la plage', 'הוא הולך לחוף'], ['to watch it.', 'pour regarder.', 'כדי לראות את זה.']],
  [['One year later.', 'Un an plus tard.', 'שנה אחת אחר כך.'], ['He is still watching.', 'Il regarde encore.', 'הוא עדיין מסתכל.']],
  [['He measures it.', 'Il mesure.', 'הוא מודד.'], ['It moved!', 'Elle a bougé !', 'היא זזה!']],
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
/** The red flag he watches: its foot at x. */
const Flag = ({ x }) => (
  <g>
    <path d={`M ${x} ${FLOOR} V ${FLOOR - 104}`} stroke="#8a5a2b" strokeWidth="9.5" strokeLinecap="round" />
    <path d={`M ${x} ${FLOOR - 104} l 42 15 l -42 15 Z`} fill={RED} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
  </g>
)
/** A beard down to his belt. */
const Beard = ({ x }) => <path d={`M ${x - 31 * S} ${BY + 44 * S} Q ${x - 40 * S} ${BY + 112 * S} ${x - 12 * S} ${BY + 158 * S} L ${x} ${BY + 176 * S} L ${x + 12 * S} ${BY + 158 * S} Q ${x + 40 * S} ${BY + 112 * S} ${x + 31 * S} ${BY + 44 * S} Q ${x + 18 * S} ${BY + 52 * S} ${x + 15 * S} ${BY + 53 * S} Q ${x + 10 * S} ${BY + 72 * S} ${x} ${BY + 72 * S} Q ${x - 10 * S} ${BY + 72 * S} ${x - 15 * S} ${BY + 53 * S} Q ${x - 18 * S} ${BY + 52 * S} ${x - 31 * S} ${BY + 44 * S} Z`} fill="#5a4334" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
/** Four long curved fingernails under a hand at (x, y). */
const Nails = ({ x, y }) => {
  const d = [-9, -3, 3, 9].map((dx, i) => `M ${x + dx} ${y + 6} q ${(i - 1.5) * 2} 13 ${(i - 1.5) * 5} ${24 - Math.abs(i - 1.5) * 3}`).join(' ')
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
  ({ x }) => <g><Beach x={x} /><MrBowen x={x + 150} y={BY} scale={S} handRight={[30, 14]} elbowRight={[70, 66]} /><Flag x={x + 288} /></g>,
  ({ x }) => (
    <g>
      <Beach x={x} sun={false} /><path d={`M ${x + 300} ${TOP + 46} a 26 26 0 1 0 26 36 a 30 30 0 0 1 -26 -36 Z`} fill="#f6e7a8" stroke={INK} strokeWidth="3" />
      <MrBowen x={x + 150} y={BY} scale={S} handLeft={[-70, 140]} handRight={[70, 140]} /><Beard x={x + 150} />
      <Nails x={x + 150 - 70 * S} y={BY + 146 * S} /><Nails x={x + 150 + 70 * S} y={BY + 146 * S} /><Flag x={x + 288} />
      <g transform={`translate(${x + 336} ${FLOOR - 4})`}><ellipse rx="21" ry="13" fill="#e4572e" stroke={INK} strokeWidth="3" /><path d="M -19 -4 l -13 -11 M 19 -4 l 13 -11 M -16 8 l -8 8 M 16 8 l 8 8" stroke={INK} strokeWidth="3.5" strokeLinecap="round" /><circle cx="-6" cy="-14" r="3" fill={INK} /><circle cx="6" cy="-14" r="3" fill={INK} /></g>
    </g>
  ),
  ({ x }) => {
    // what he sees through the glass, 44 picture units a centimetre
    const cx = x + 220, cy = TOP + 168, r = 150, cm = 44, zero = cx - 2.5 * cm, ground = cy - 22
    return (
      <g>
        <Beach x={x} sun={false} />
        <g transform={`translate(${x + 46} ${FLOOR + 8}) scale(0.62) translate(${-(x + 60)} ${-FLOOR})`}><MrBowen x={x + 60} y={BY} scale={S} handRight={[60, 96]} /><Beard x={x + 60} /></g>
        <path d={`M ${cx - r * 0.72} ${cy + r * 0.72} L ${x + 84} ${FLOOR - 58}`} stroke={INK} strokeWidth="24" strokeLinecap="round" /><path d={`M ${cx - r * 0.72} ${cy + r * 0.72} L ${x + 86} ${FLOOR - 60}`} stroke={GOLD} strokeWidth="14" strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={r} fill="#eaf6fd" />
        <clipPath id={`landstory-glass-${x}`}><circle cx={cx} cy={cy} r={r} /></clipPath>
        <g clipPath={`url(#landstory-glass-${x})`}>
          <rect x={cx - r} y={ground} width={2 * r} height={2 * r} fill="#f2dcae" />
          {/* the foot of the pole, where it was (dotted) and where it is: so close up, the flag itself is out of sight */}
          <path d={`M ${zero} ${ground + 6} V ${cy - r}`} stroke="#8b95a0" strokeWidth="14" strokeDasharray="13 10" />
          <path d={`M ${zero + 4 * cm} ${ground + 6} V ${cy - r}`} stroke={INK} strokeWidth="22" /><path d={`M ${zero + 4 * cm} ${ground + 6} V ${cy - r}`} stroke="#8a5a2b" strokeWidth="14" />
          <path d={`M ${zero + 24} ${ground - 40} H ${zero + 4 * cm - 26} m -20 -17 l 20 17 l -20 17`} fill="none" stroke={RED} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          <rect x={zero - 16} y={ground + 6} width={5 * cm + 32} height="70" rx="5" fill={GOLD} stroke={INK} strokeWidth="4" />
          <path d={[0, 1, 2, 3, 4, 5].map((i) => `M ${zero + i * cm} ${ground + 8} v 20`).join(' ')} stroke={INK} strokeWidth="4" />
          {[0, 1, 2, 3, 4, 5].map((i) => <text key={i} x={zero + i * cm} y={ground + 63} fontFamily={FONT} fontSize="36" fontWeight="900" fill={INK} textAnchor="middle">{i}</text>)}
          <text x={cx} y={ground + 108} fontFamily={FONT} fontSize="32" fontWeight="900" fill={INK} textAnchor="middle">cm</text>
        </g>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={INK} strokeWidth="15" /><circle cx={cx} cy={cy} r={r} fill="none" stroke="#b6c0ca" strokeWidth="8" />
      </g>
    )
  },
]

export function LandStory({ lang = 'en', isDisplayMode: big = false }) {
  const [k, setK] = useState(0)
  const [open, setOpen] = useState(false)
  const L = (three) => pick3(lang, three)
  const done = k === LAST - 1
  const phone = usePhone()
  const id = useId().replace(/[^a-z0-9]/gi, '')
  return (
    <div className="flex h-full w-full select-none flex-col gap-[2%]">
      <div className="relative min-h-0 flex-1 rounded-2xl dark:bg-white">
        <svg viewBox={phone ? '0 0 800 1010' : '0 0 1640 520'} className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet" role="img" aria-label={t(lang, 'Four pictures: Mr Bowen watches the land move', 'Quatre images : M. Bowen regarde la terre bouger', 'ארבע תמונות: מר בואן מסתכל על היבשה זזה')}>
          <defs>{PANELS.map((_, i) => <clipPath key={i} id={`${id}p${i}`}><rect x={px(i)} y={TOP} width={W} height={H} rx="20" /></clipPath>)}</defs>
          {PANELS.map((Panel, i) => {
            const x = px(i), shown = i <= k
            const move = phone ? `translate(${10 + (i % 2) * (W + 20) - x} ${Math.floor(i / 2) * 500 - 12})` : undefined
            return (
              <g key={i} transform={move}>
                <rect x={x} y={TOP} width={W} height={H} rx="20" fill={shown ? '#fbfdff' : '#f4f6f8'} />
                {shown ? <g clipPath={`url(#${id}p${i})`}><Panel x={x} /></g>
                  : <text x={x + W / 2} y={TOP + 250} fontFamily={FONT} fontSize="150" fontWeight="900" fill={RULE} textAnchor="middle">?</text>}
                <rect x={x} y={TOP} width={W} height={H} rx="20" fill="none" stroke={shown ? '#c9d3dc' : RULE} strokeWidth="3" strokeDasharray={shown ? undefined : '10 8'} />
                <circle cx={x + 32} cy={TOP + 32} r={phone ? 30 : 24} fill={shown ? BLUE : RULE} />
                <text x={x + 32} y={TOP + (phone ? 46 : 42)} fontFamily={FONT} fontSize={phone ? 40 : 28} fontWeight="900" fill="#ffffff" textAnchor="middle">{i + 1}</text>
                {shown && CAPTIONS[i].map(L).map((l, j) => (
                  <text key={j} x={x + W / 2} y={TOP + H + 40 + j * 40} fontFamily={FONT} fontSize={fit(l, W + (phone ? 14 : -10), phone ? 44 : 36, phone ? 0.53 : undefined)} fontWeight={j ? 700 : 900} fill={INK} {...svgText(lang, 'middle')}>{l}</text>
                ))}
              </g>
            )
          })}
        </svg>
      </div>
      <Bar lang={lang} big={big}
        prompt={done
          ? t(lang, 'How far did the land move in one year? Read his ruler.', 'De combien la terre a-t-elle bougé en un an ? Lis sa règle.', 'כמה היבשה זזה בשנה אחת? קראו את הסרגל שלו.')
          : t(lang, 'Say what happens next.', 'Dis ce qui va se passer.', 'אמרו מה יקרה אחר כך.')}
        again={<Again lang={lang} onClick={() => { setK(0); setOpen(false) }} disabled={k === 0} />}>
        {done
          ? <Answer open={open} onToggle={() => setOpen((v) => !v)} lang={lang} big={big} small className="h-full min-h-0 !py-0 short:[&>span]:!text-sm" why={t(lang, 'As fast as your fingernails grow.', 'Aussi vite que poussent tes ongles.', 'באותה מהירות שהציפורניים גדלות.')}>{t(lang, 'About 4 cm a year', 'Environ 4 cm par an', 'בערך 4 ס"מ בשנה')}</Answer>
          : <Btn big={big} tone="orange" icon={ChevronRight} onClick={() => setK(k + 1)}>{say(lang, t(lang, 'What happens next?', 'Et ensuite ?', 'מה יקרה אחר כך?'))}</Btn>}
      </Bar>
    </div>
  )
}
