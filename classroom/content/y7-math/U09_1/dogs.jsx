// content/y7-math/U09_1/dogs.jsx
// BRUNO'S HOUSE — a word problem in four panels, one press each. Month 1: 3 dogs, Bruno and two more. Every month
// 5 dogs come and 1 goes home. The class says the number before each press; it lands under the
// panel in green, with what happened beside it: + 5 − 1 the first time, then + 4, which is the rule.
// Deadpan, never flagged as a joke. Then: month 10? Nine more jumps of 4, not ten.
// The dogs are drawn one by one, so they can be counted.
import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Btn } from '../../y7-science/U03_models/ui.jsx'
import { Bar, Again } from '../../y7-science/U06_2/page.jsx'
import { mrBowenSvg } from '../../../src/lib/mrBowen.js'
import { Answer } from '../../../src/components/Answers.jsx'
import { ANSWER } from '../../../src/lib/answers.js'
import { t, say, svgText } from './words.js'
import { dog, BRUNO, FRIENDS, LOOKS } from '../../../src/lib/dogs.js'
import { FONT, INK, RULE, BLUE } from './art.js'

const W = 380, H = 356, TOP = 8, LAST = 3
const px = (i) => 20 + i * (W + 20)
const FLOOR = TOP + H - 14
const S = 0.8
const FEET = FLOOR - 68 // where he stands; the third row of dogs sits behind him
const DOGS = [3, 7, 11, 15]

/** Where the dogs sit: five across the front, the next row behind them, a third row behind Mr Bowen, one on his head. */
const FRONT = [40, 115, 190, 265, 340].map((x) => [x, FLOOR, 0.72])
const SECOND = [78, 302, 153, 227].map((x) => [x, FLOOR - 50, 0.7])
const CROWD = [34, 104, 164, 230, 302].map((x) => [x, FLOOR - 50, 0.7]) // month 4 has all five of the second row
const THIRD = [60, 320, 122, 258].map((x) => [x, FLOOR - 100, 0.68])
const HEAD = [W / 2, FEET - 268 * S - 14, 0.46]
const SEATS = { 3: [[70, FLOOR, 0.72], [310, FLOOR, 0.72], [246, FLOOR, 0.72]], 7: [...FRONT, ...SECOND.slice(0, 2)], 11: [...FRONT, ...SECOND, ...THIRD.slice(0, 2)], 15: [...FRONT, ...CROWD, ...THIRD, HEAD] }
const PANELS = DOGS.map((n, i) => {
  const draw = (list) => list.map(([x, y, s, look], k) => dog(x, y, s, look, k)).join('')
  // Bruno has the first seat every month; the puppy gets Mr Bowen's head
  const all = SEATS[n].map((seat, k) => [...seat, k === 0 ? BRUNO : seat === HEAD ? LOOKS.patch : FRIENDS[(k * 3 + i) % FRIENDS.length]])
  const behind = all.filter(([, y]) => y < FEET && y > FLOOR - 130)
  const before = all.filter(([, y]) => y >= FEET || y < FLOOR - 130).sort((a, b) => a[1] - b[1])
  return `<rect width="${W}" height="${TOP + H}" fill="#fbf4e6"/><rect y="${FLOOR - 122}" width="${W}" height="150" fill="#e3bd8a"/><path d="M 0 ${FLOOR - 122} H ${W}" stroke="#c79a5e" stroke-width="4"/>
    ${draw(behind)}${mrBowenSvg({ x: W / 2, y: FEET - 268 * S, scale: S })}${draw(before)}`
})

export function Dogs({ lang = 'en', isDisplayMode: big = false }) {
  const [k, setK] = useState(0)
  const [open, setOpen] = useState(false)
  const done = k === LAST
  return (
    <div className="flex h-full w-full select-none flex-col gap-[1.6%]">
      <div dir={lang === 'he' ? 'rtl' : undefined} className={`shrink-0 text-balance text-center max-sm:px-8 font-black leading-tight text-slate-900 dark:text-white ${big ? 'text-[clamp(1.2rem,min(2.6vw,4.7vh),3.2rem)]' : 'text-[clamp(1.05rem,2.1vw,1.9rem)]'} short:!text-base`}>
        {t(lang, 'Bruno’s house has 3 dogs. Every month 5 more come and 1 goes home.', 'Chez Bruno, il y a 3 chiens. Chaque mois, 5 arrivent et 1 repart.', 'בבית של ברונו יש 3 כלבים. בכל חודש באים עוד 5 כלבים ו-1 הולך הביתה.')}
      </div>
      <div className="relative min-h-0 flex-1 rounded-2xl dark:bg-white">
        <svg viewBox="0 0 1620 500" className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'Mr Bowen, Bruno and the other dogs, month by month', 'M. Bowen, Bruno et les autres chiens, mois après mois', 'מר בואן, ברונו ושאר הכלבים, חודש אחרי חודש')}>
          <defs>{DOGS.map((_, i) => <clipPath key={i} id={`dogs91-${i}`}><rect x="0" y={TOP} width={W} height={H} rx="20" /></clipPath>)}</defs>
          {DOGS.map((n, i) => {
            const shown = i <= k
            return (
              <g key={i} transform={`translate(${px(i)} 0)`}>
                {shown
                  ? <g clipPath={`url(#dogs91-${i})`} dangerouslySetInnerHTML={{ __html: PANELS[i] }} />
                  : <><rect y={TOP} width={W} height={H} rx="20" fill="#f4f6f8" /><text x={W / 2} y={TOP + 226} fontFamily={FONT} fontSize="150" fontWeight="900" fill={RULE} textAnchor="middle">?</text></>}
                {i === 0 && <text x="70" y={FLOOR - 88} fontFamily={FONT} fontSize="30" fontWeight="900" fill={INK} textAnchor="middle">{t(lang, 'Bruno', 'Bruno', 'ברונו')}</text>}
                <rect y={TOP} width={W} height={H} rx="20" fill="none" stroke={shown ? '#c9d3dc' : RULE} strokeWidth="3" strokeDasharray={shown ? undefined : '10 8'} />
                <text x="14" y="424" fontFamily={FONT} fontSize="33" fontWeight="900" fill={shown ? BLUE : '#9aa7b3'} textAnchor="start" direction={lang === 'he' ? 'rtl' : undefined} {...(lang === 'he' ? svgText(lang, 'start') : {})}>{t(lang, `Month ${i + 1}`, `Mois ${i + 1}`, `חודש ${i + 1}`)}</text>
                {/* what happened: its place under the month is empty until the press */}
                {shown && i > 0 && <text x="14" y="468" fontFamily={FONT} fontSize="36" fontWeight="900" fill={ANSWER} className="animate-in fade-in duration-300">{i === 1 ? '+ 5 − 1' : '+ 4'}</text>}
                {shown ? (
                  <g className={i ? 'animate-in fade-in zoom-in-75 duration-300' : undefined} style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
                    <rect x="222" y="386" width="156" height="92" rx="17" fill={i ? ANSWER : '#ffffff'} stroke={i ? '#2c5a13' : '#c5d0d9'} strokeWidth="5" />
                    <text x="300" y="456" fontFamily={FONT} fontSize="66" fontWeight="900" fill={i ? '#ffffff' : INK} textAnchor="middle">{n}</text>
                  </g>
                ) : (
                  <g><rect x="222" y="386" width="156" height="92" rx="17" fill="#eaf5e1" stroke="#3d7a1c" strokeWidth="5" strokeDasharray="12 9" /><text x="300" y="452" fontFamily={FONT} fontSize="56" fontWeight="900" fill="#2c5a13" textAnchor="middle">?</text></g>
                )}
              </g>
            )
          })}
        </svg>
      </div>
      <Bar lang={lang} big={big} again={<Again lang={lang} onClick={() => { setK(0); setOpen(false) }} disabled={k === 0} />}
        prompt={done ? t(lang, 'How many dogs in month 10?', 'Combien de chiens au mois 10 ?', 'כמה כלבים יהיו בחודש 10?') : k === 1 ? t(lang, 'What is the rule? Say the next number.', 'Quelle est la règle ? Dis le prochain nombre.', 'מה הכלל? אמרו את המספר הבא.')
            : t(lang, 'Say the number first.', 'Dis d’abord le nombre.', 'קודם אמרו את המספר.')}>
        {done
          ? <Answer open={open} onToggle={() => setOpen((v) => !v)} lang={lang} big={big} small className="h-full min-h-0 !py-0 short:[&>span]:!text-sm" why={t(lang, '9 jumps, not 10: 3 + 9 × 4', '9 sauts, pas 10 : 3 + 9 × 4', '9 קפיצות, לא 10: \u20663 + 9 × 4\u2069')}>{t(lang, '39 dogs', '39 chiens', '39 כלבים')}</Answer>
          : <Btn big={big} tone="orange" icon={ChevronRight} onClick={() => setK(k + 1)}>{say(lang, t(lang, 'Next month', 'Mois suivant', 'החודש הבא'))}</Btn>}
      </Bar>
    </div>
  )
}
