// content/y7-science/U06_5/story.jsx
// WHAT HAPPENS NEXT? — Mr Bowen watches the eclipse. A four-panel strip, one panel per press
// (the shape of 6.3's). Deadpan, never flagged as a joke.
//   1  He flies to another country to see a total eclipse, with a big bag.
//   2  It goes dark. He is looking in the bag for his eclipse glasses.
//   3  He finds them. It is light again.
//   4  A sign: the next one here is in 375 years (about how long one place waits, on average).
//   then the question: why is a total eclipse so rare in one place? The film on the next slide
//   answers it. He never looks at the Sun without his glasses: that is slide 14.
import { useId, useState } from 'react'
import { ChevronRight, Film } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { MrBowen } from '../U03_coffee/dating.jsx'
import { Bar, Again } from '../U06_2/page.jsx'
import { usePhone } from '../U06_3/phone.js'
import { INK, BLUE, RULE, FONT, RED, SUN, SUN_LINE, plane, stars } from './art.js'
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
  const phone = usePhone(), done = k === LAST - 1
  const id = useId().replace(/[^a-z0-9]/gi, '')
  return (
    <div className="flex h-full w-full select-none flex-col gap-[2%]">
      <div className="relative min-h-0 flex-1 rounded-2xl dark:bg-white">
        <svg viewBox={phone ? '0 0 800 1010' : '0 0 1640 520'} className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet" role="img" aria-label={t(lang, 'Four pictures: Mr Bowen travels to see an eclipse', 'Quatre images : M. Bowen part voir une éclipse', 'ארבע תמונות: מר בואן נוסע לראות ליקוי')}>
          <defs>{[0, 1, 2, 3].map((i) => <clipPath key={i} id={`${id}p${i}`}><rect x={px(i)} y={TOP} width={W} height={H} rx="20" /></clipPath>)}</defs>
          {[...PANELS, Sign].map((Panel, i) => {
            const x = px(i), shown = i <= k
            return (
              <g key={i} transform={phone ? `translate(${10 + (i % 2) * (W + 20) - x} ${Math.floor(i / 2) * 500 - 12})` : undefined}>
                <rect x={x} y={TOP} width={W} height={H} rx="20" fill={shown ? '#fbfdff' : '#f4f6f8'} />
                {shown ? <g clipPath={`url(#${id}p${i})`}><Panel x={x} lang={lang} /></g>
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
          ? t(lang, '375 years! Why is it so rare in one place?', '375 ans ! Pourquoi est‑ce si rare à un endroit ?', '375 שנה! למה זה כל כך נדיר במקום אחד?')
          : t(lang, 'Say what happens next.', 'Dis ce qui va se passer.', 'אמרו מה יקרה אחר כך.')}
        again={<Again lang={lang} onClick={() => setK(0)} disabled={k === 0} />}>
        {done
          ? <div dir={lang === 'he' ? 'rtl' : undefined} className={`flex h-full w-full items-center justify-center gap-[0.5em] rounded-2xl border-[4px] border-dashed border-[#c25e12] px-3 text-center font-black leading-tight text-[#a34d0c] dark:text-[#ffb46b] ${big ? 'text-[clamp(1.05rem,min(2vw,3.6vh),2.5rem)]' : 'text-[clamp(1rem,min(1.8vw,2.9vh),1.6rem)]'} short:!text-base`}><Film className="h-[1.2em] w-[1.2em] shrink-0" strokeWidth={2.6} aria-hidden="true" />{t(lang, 'Guess. The next film shows it.', 'Devine. Le film suivant le montre.', 'נחשו. הסרט הבא מראה את זה.')}</div>
          : <Btn big={big} tone="orange" icon={ChevronRight} onClick={() => setK(k + 1)}>{say(lang, t(lang, 'What happens next?', 'Et ensuite ?', 'מה יקרה אחר כך?'))}</Btn>}
      </Bar>
    </div>
  )
}
