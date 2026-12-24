// content/y7-science/U06_5/story.jsx
// WHAT HAPPENS NEXT? — Mr Bowen watches the eclipse. A four-panel strip, one panel per press
// (the shape of 6.3's). Deadpan, never flagged as a joke.
//   1  He flies to another country to see a total eclipse, with a big bag.
//   2  It goes dark. He is looking in the bag for his eclipse glasses.
//   3  He finds them. It is light again.
//   4  A sign: the next one here is in 375 years (about how long one place waits, on average).
//   then the question (why is a total eclipse so rare in one place?) and the clue: the dark
//   shadow is small. He never looks at the Sun without his glasses: that is slide 12.
import { useState } from 'react'
import { ChevronRight, Undo2, RotateCcw } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { MrBowen } from '../U03_coffee/dating.jsx'
import { INK, TEAL, BLUE, RULE, FONT, RED, SUN, SUN_LINE, plane, stars } from './art.js'
import { t, pick3, svgText, say, fit } from './words.js'
import { Pic } from '../U06_3/parts.jsx'
import { Corona } from './parts.jsx'

const W = 380, H = 400, TOP = 20, LAST = 4
const px = (i) => 30 + i * (W + 20)
const FLOOR = TOP + H - 30
const S = 0.86, BY = FLOOR - 268 * S

const CAPTIONS = [
  [['He flies far away', 'Il part loin en avion', 'הוא טס רחוק'], ['to see an eclipse.', 'pour voir une éclipse.', 'כדי לראות ליקוי.']],
  [['It goes dark!', 'Il fait noir !', 'נהיה חושך!'], ['Where are his glasses?', 'Où sont ses lunettes ?', 'איפה המשקפיים שלו?']],
  [['He finds them.', 'Il les trouve.', 'הוא מוצא אותם.'], ['It is light again.', 'Il refait jour.', 'שוב יש אור.']],
  [['He reads the sign.', 'Il lit le panneau.', 'הוא קורא את השלט.'], ['He sits down to wait.', 'Il s’assoit pour attendre.', 'הוא מתיישב לחכות.']],
]

/** Grass and hills, by day or in the dark. */
const Field = ({ x, dark = false }) => (
  <g>
    <rect x={x} y={TOP} width={W} height={H} fill={dark ? '#131a36' : '#d8eefa'} />
    {dark && <Pic svg={stars(x + 8, TOP + 8, W - 16, 150, 18, 9)} />}
    <path d={`M ${x} ${TOP + 262} Q ${x + 80} ${TOP + 196} ${x + 170} ${TOP + 246} Q ${x + 260} ${TOP + 190} ${x + W} ${TOP + 250} V ${TOP + H} H ${x} Z`} fill={dark ? '#22315a' : '#b9dba0'} />
    <path d={`M ${x} ${TOP + 312} Q ${x + 190} ${TOP + 290} ${x + W} ${TOP + 314} V ${TOP + H} H ${x} Z`} fill={dark ? '#1a2747' : '#8fbf6b'} stroke={dark ? '#101a33' : '#6d9e4b'} strokeWidth="3" />
  </g>
)
const Day = ({ x, y }) => <circle cx={x} cy={y} r="26" fill={SUN} stroke={SUN_LINE} strokeWidth="4" />
/** A very full travel bag, its mouth at the top; its foot on y. */
const Bag = ({ x, y, s = 1, open = false, handle = !open }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth="4" strokeLinejoin="round">
    {handle && <path d="M -26 -104 Q -26 -136 0 -136 Q 26 -136 26 -104" fill="none" strokeWidth="9" />}
    <path d="M -72 -96 Q -84 -6 -66 0 H 66 Q 84 -6 72 -96 Z" fill="#c9643a" /><rect x="-46" y="-56" width="92" height="42" rx="8" fill="#e08a5f" /><path d="M -46 -42 H 46" />
    {open ? <ellipse cx="0" cy="-96" rx="72" ry="13" fill="#5b2a17" /> : <path d="M -76 -98 Q 0 -112 76 -98 V -88 Q 0 -102 -76 -88 Z" fill="#a84f2c" />}
  </g>
)
/** Eclipse glasses: a red card frame with two dark windows, centred on (x, y), for his face at scale S. */
const Glasses = ({ x, y, s = S }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M -34 -14 H 34 L 36 12 Q 20 18 7 12 Q 0 4 -7 12 Q -20 18 -36 12 Z" fill={RED} stroke={INK} strokeWidth="3" strokeLinejoin="round" /><rect x="-28" y="-8" width="21" height="15" rx="3" fill="#15171d" /><rect x="7" y="-8" width="21" height="15" rx="3" fill="#15171d" /></g>

const PANELS = [
  ({ x }) => (
    <g>
      <Field x={x} /><Day x={x + 322} y={TOP + 62} />
      <Pic svg={plane(x + 236, TOP + 84, 0.42)} /><path d={`M ${x + 70} ${TOP + 96} H ${x + 172} M ${x + 96} ${TOP + 74} H ${x + 170}`} stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
      <MrBowen x={x + 128} y={BY} scale={S} handRight={[88, 120]} /><Bag x={x + 266} y={FLOOR + 2} s={1.08} />
    </g>
  ),
  ({ x }) => (
    <g>
      <Field x={x} dark /><Corona id="story" x={x + 300} y={TOP + 92} r={46} />
      <MrBowen x={x + 172} y={BY} scale={S} mood="sad" handLeft={[-34, 172]} handRight={[34, 172]} />
      <Bag x={x + 172} y={FLOOR + 14} s={1.2} open />
      <g stroke={INK} strokeWidth="3.5" strokeLinejoin="round">
        <path d={`M ${x + 40} ${BY + 78} l 26 -8 l 8 26 l 26 12 q 6 14 -10 16 l -38 -10 Z`} fill="#ffffff" /><path d={`M ${x + 47} ${BY + 86} l 21 -7`} stroke={RED} strokeWidth="6" />
        <path d={`M ${x + 262} ${BY + 110} q 34 26 62 -12 q 6 -4 2 -10 q -8 0 -10 6 q -22 24 -46 6 q -10 0 -8 10 Z`} fill="#ffe14d" />
        <path d={`M ${x + 34} ${FLOOR - 8} h 44 q 8 0 8 -8 v -22 h 22 v -22 h -34 q -10 0 -12 12 v 18 h -28 Z`} fill="#4f8fc9" />
      </g>
    </g>
  ),
  ({ x }) => (
    <g>
      <Field x={x} /><Day x={x + 310} y={TOP + 66} />
      <MrBowen x={x + 150} y={BY} scale={S} handLeft={[-38, 22]} elbowLeft={[-76, 62]} handRight={[38, 22]} elbowRight={[76, 62]} />
      <Glasses x={x + 150} y={BY + 28 * S} /><Bag x={x + 304} y={FLOOR + 4} s={0.86} open />
    </g>
  ),
]
/** Panel 4 has words in it, so it needs the language. */
const Sign = ({ x, lang }) => {
  const rows = [t(lang, 'NEXT ONE HERE', 'LA PROCHAINE ICI', 'הבא כאן'), t(lang, 'in 375 years', 'dans 375 ans', 'בעוד 375 שנה')]
  const sit = FLOOR - 96
  return (
    <g>
      <Field x={x} /><Day x={x + 112} y={TOP + 44} />
      <path d={`M ${x + 268} ${TOP + 170} V ${FLOOR + 4}`} stroke="#8a5a2b" strokeWidth="13" strokeLinecap="round" />
      <rect x={x + 164} y={TOP + 62} width="204" height="118" rx="10" fill="#fff8e6" stroke={INK} strokeWidth="5" />
      <text x={x + 266} y={TOP + 110} fontFamily={FONT} fontSize={fit(rows[0], 172, 26)} fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{rows[0]}</text>
      <text x={x + 266} y={TOP + 154} fontFamily={FONT} fontSize={fit(rows[1], 176, 33)} fontWeight="900" fill={RED} {...svgText(lang, 'middle')}>{rows[1]}</text>
      {/* he sits on his bag: his top half, his legs drawn bent in front of it */}
      <clipPath id="eclstory-sit"><rect x={x} y={TOP} width={W} height={sit - TOP + 6} /></clipPath>
      <g clipPath="url(#eclstory-sit)"><MrBowen x={x + 108} y={sit - 172 * S} scale={S} handLeft={[-30, 168]} handRight={[40, 168]} /></g>
      <Bag x={x + 100} y={FLOOR + 4} s={1.02} handle={false} />
      <g stroke={INK} strokeWidth="3" strokeLinejoin="round"><path d={`M ${x + 82} ${sit - 6} h 66 q 24 0 24 24 v 66 h -26 v -54 h -64 Z`} fill="#39424f" /><path d={`M ${x + 144} ${sit + 84} h 30 q 22 2 22 16 h -52 Z`} fill="#2a2320" /></g>
      <Glasses x={x + 108} y={sit - 172 * S + 28 * S} />
    </g>
  )
}

export function EclipseStory({ lang = 'en', isDisplayMode: big = false }) {
  const [k, setK] = useState(0)
  const L = (three) => pick3(lang, three)
  const question = t(lang, 'Why is a total eclipse so rare in one place?', 'Pourquoi une éclipse totale est-elle si rare à un endroit ?', 'למה ליקוי מלא נדיר כל כך במקום אחד?')
  const clue = t(lang, 'A clue: how big is the dark shadow on the Earth?', 'Un indice : quelle taille fait l’ombre noire sur la Terre ?', 'רמז: כמה גדול הצל הכהה על כדור הארץ?')
  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1640 610" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1640" height="610" rx="16" fill="#ffffff" />
          <defs>{[0, 1, 2, 3].map((i) => <clipPath key={i} id={`eclstory-p${i}`}><rect x={px(i)} y={TOP} width={W} height={H} rx="20" /></clipPath>)}</defs>
          {[...PANELS, Sign].map((Panel, i) => {
            const x = px(i), shown = i <= k
            return (
              <g key={i}>
                <rect x={x} y={TOP} width={W} height={H} rx="20" fill={shown ? '#fbfdff' : '#f4f6f8'} />
                {shown ? <g clipPath={`url(#eclstory-p${i})`}><Panel x={x} lang={lang} /></g>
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
