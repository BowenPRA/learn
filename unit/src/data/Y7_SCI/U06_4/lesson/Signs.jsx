// SCREEN 6. Three signs. Mr Bowen wants a house by a volcano: three real ones, a short fact about each,
// and a sign to hang: active, dormant or extinct. A wrong sign shows why not, on the photo.
import { useRef, useState } from 'react'
import krakatau from '../../../../../../classroom/content/y7-science/U06_4/images/krakatau.jpg'
import kilimanjaro from '../../../../../../classroom/content/y7-science/U06_4/images/kilimanjaro.jpg'
import bienho from '../../../../../../classroom/content/y7-science/U06_4/images/bien-ho.jpg'
import { mrBowenSvg } from '../../../../../../classroom/src/lib/mrBowen.js'
import { useRun } from '../../../../../../classroom/content/y7-science/U06_4/run.js'
import { Frame, Tile } from '../../../../components/scenes/kit.jsx'
import { pick3, t, useLater } from '../../../../components/scenes/kit.js'
import { HILLS, SIGNS, worth } from '../../../../utils/changeMarks.js'

const NAME = { active: ['active', 'actif', 'פעיל'], dormant: ['dormant', 'endormi', 'רדום'], extinct: ['extinct', 'éteint', 'כבוי'] }
const HILL = {
  krakatau: { src: krakatau, at: '46% 30%', top: [46, 32], name: ['Anak Krakatau, Indonesia', 'Anak Krakatau, Indonésie', 'אנאק קרקטאו, אינדונזיה'], fact: ['It erupted in 2018, 2020, 2022 and 2023.', 'Éruptions en 2018, 2020, 2022 et 2023.', 'הוא התפרץ ב-2018, 2020, 2022 ו-2023.'] },
  kilimanjaro: { src: kilimanjaro, at: '78% 30%', top: [66, 26], name: ['Kilimanjaro, Africa', 'Kilimandjaro, Afrique', 'קילימנג׳רו, אפריקה'], fact: ['Nobody has ever seen it erupt. Hot gas still comes out.', 'Personne ne l’a jamais vu en éruption. Du gaz chaud en sort encore.', 'אף אחד לא ראה אותו מתפרץ. גז חם עדיין יוצא ממנו.'] },
  bienho: { src: bienho, at: '40% 40%', top: [50, 40], name: ['Biển Hồ, Pleiku', 'Biển Hồ, Pleiku', 'ביין הו, פלייקו'], fact: ['A lake fills its crater. The rock under it is cold now.', 'Un lac remplit son cratère. La roche dessous est froide maintenant.', 'אגם ממלא את הלוע שלו. הסלע מתחתיו קר עכשיו.'] },
}
const WHY = {
  krakatau: ['It erupted in 2023. It can erupt again at any time.', 'Il est entré en éruption en 2023. Il peut recommencer à tout moment.', 'הוא התפרץ ב-2023. הוא יכול להתפרץ שוב בכל רגע.'],
  active: ['Nothing. It has been quiet for a very long time.', 'Rien. Il est calme depuis très longtemps.', 'כלום. הוא שקט כבר הרבה מאוד זמן.'],
  extinct: ['Hot gas comes out. It can wake up.', 'Du gaz chaud sort. Il peut se réveiller.', 'גז חם יוצא. הוא יכול להתעורר.'],
  bienho: ['There is no magma. It will not erupt again.', 'Il n’y a pas de magma. Il n’y aura plus d’éruption.', 'אין מגמה. הוא לא יתפרץ שוב.'],
}
const GOOD = [['Active: it may erupt at any time.', 'Actif : il peut entrer en éruption à tout moment.', 'פעיל: הוא יכול להתפרץ בכל רגע.'], ['Dormant: quiet for a very long time, but it can wake up.', 'Endormi : calme depuis très longtemps, mais il peut se réveiller.', 'רדום: שקט הרבה מאוד זמן, אבל יכול להתעורר.'], ['This one is extinct. Good coffee, no ash.', 'Celui-ci est éteint. Bon café, pas de cendre.', 'זה כבוי. קפה טוב, בלי אפר.']]
const Puffs = ({ n, dark, x, y, size }) => Array.from({ length: n }, (_, i) => <span key={i} className="signs-puff absolute rounded-full" style={{ left: `${x + ((i * 37) % 22) - 11}%`, top: `${y}%`, width: size, height: size, background: dark ? '#5b6168' : '#f1f4f6', animationDelay: `${i * 0.16}s` }} />)

export function Signs({ lang, done, onDone }) {
  const [k, setK] = useState(done ? 3 : 0)
  const [bad, setBad] = useState(null) // the wrong sign that hangs now
  const [tried, setTried] = useState([])
  const [year, run] = useRun()
  const misses = useRef(0)
  const got = useRef(0)
  const { later, clear } = useLater()
  const hill = HILLS[Math.min(2, k)]
  const hang = (sign) => {
    if (sign === hill.sign) {
      clear(); got.current += worth(misses.current); misses.current = 0
      setBad(null); setTried([]); setK(k + 1)
      if (k === 2) onDone(got.current)
      return
    }
    misses.current += 1; setBad(sign); setTried((l) => [...l, sign]); run(2)
    clear(); later(3400, () => setBad(null))
  }
  const why = bad && WHY[hill.id === 'kilimanjaro' ? bad : hill.id]
  return (
    <Frame lang={lang} done={done || k === 3} ask={t(lang, 'Mr Bowen wants a new house by a volcano. Hang the right sign.', 'M. Bowen veut une maison près d’un volcan. Accroche le bon panneau.', 'מר בואן רוצה בית חדש ליד הר געש. תלו את השלט הנכון.')}
      say={k > 0 && !bad && !tried.length ? { kind: 'good', text: pick3(lang, GOOD[k - 1]) } : why ? { kind: 'miss', text: pick3(lang, why) } : { kind: 'hint', text: t(lang, 'Read the card, then tap a sign.', 'Lis la carte, puis touche un panneau.', 'קראו את הכרטיס, ואז לחצו על שלט.') }}>
      {(box) => {
        const upright = box.w < box.h * 1.05, flat = box.h < 330
        const signs = (
          <div dir={lang === 'he' ? 'rtl' : undefined} className="flex shrink-0 justify-center gap-2 sm:gap-4">
            {SIGNS.map((s) => <Tile key={s} state={k === 3 ? 'faded' : tried.includes(s) ? 'wrong' : 'idle'} onClick={() => hang(s)} className="min-w-[30%] sm:min-w-[11rem] short:!min-w-[8rem]">{pick3(lang, NAME[s])}</Tile>)}
          </div>
        )
        return (
          <div className={`absolute inset-0 flex flex-col gap-3 px-3 pb-3 pt-4 sm:px-6 short:!gap-1.5 short:!pb-1.5 short:!pt-1`}>
            <style>{'@keyframes sp{0%{opacity:0;transform:translateY(0) scale(.4)}25%{opacity:.85}100%{opacity:0;transform:translateY(-130px) scale(2.1)}}.signs-puff{opacity:0;animation:sp 1.7s ease-out infinite}@keyframes sk{0%,100%{transform:translate(0)}25%{transform:translate(-6px,3px)}75%{transform:translate(6px,-3px)}}.signs-shake{animation:sk .16s linear 14}@keyframes sf{0%{transform:rotate(0)}100%{transform:rotate(82deg) translateY(30px);opacity:.3}}.signs-fall{animation:sf .7s ease-in 1.4s forwards;transform-origin:bottom}'}</style>
            <div dir="ltr" className={`grid min-h-0 flex-1 gap-3 ${upright ? 'grid-rows-3' : 'grid-cols-3 sm:gap-5'}`}>
              {HILLS.map((h, i) => {
                const H = HILL[h.id], now = i === k, on = i < k ? h.sign : now ? bad : null, right = i < k
                const shown = now && bad
                return (
                  <div key={h.id} data-hill={h.id} className={`relative flex min-h-0 overflow-hidden rounded-2xl bg-white shadow-lg transition-all dark:bg-slate-900 ${upright ? 'flex-row' : 'flex-col'} ${now ? 'ring-[5px] ring-[#c25e12]' : i > k ? 'opacity-55' : ''}`}>
                    <div className={`relative min-h-0 overflow-hidden ${upright ? 'w-[58%]' : 'flex-1'}`}>
                      <img src={H.src} alt={pick3(lang, H.name)} draggable={false} className={`absolute inset-0 h-full w-full object-cover ${shown && h.id === 'krakatau' ? 'signs-shake' : ''}`} style={{ objectPosition: H.at }} />
                      {shown && h.id === 'krakatau' && <Puffs n={9} dark x={H.top[0]} y={H.top[1]} size={flat ? 30 : 54} />}
                      {shown && h.id === 'kilimanjaro' && bad === 'extinct' && <Puffs n={5} x={H.top[0]} y={H.top[1]} size={flat ? 14 : 26} />}
                      {shown && h.id === 'kilimanjaro' && bad === 'active' && <span className="absolute inset-x-0 top-2 text-center text-3xl font-black tabular-nums text-white sm:text-5xl" style={{ textShadow: '0 2px 12px #000' }}>{Math.round(1026 + year * 500)}</span>}
                      {shown && h.id === 'bienho' && (
                        <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full animate-in fade-in duration-500" aria-label={t(lang, 'The hill cut open: cold grey rock, no magma', 'La colline coupée : de la roche grise et froide, pas de magma', 'הגבעה חתוכה: סלע אפור וקר, בלי מגמה')}>
                          <rect width="300" height="200" fill="#bfe0f2" /><path d="M0 120 L70 84 Q92 74 104 86 H196 Q208 74 230 84 L300 120 V200 H0Z" fill="#8c8f93" /><path d="M0 146 L74 112 Q150 128 226 112 L300 146 M0 172 L90 144 Q150 156 210 144 L300 172" stroke="#73767a" strokeWidth="5" fill="none" /><path d="M138 106 L143 200 H157 L162 106Z" fill="#63666b" /><path d="M96 84 Q150 126 204 84Z" fill="#2f86b5" /><path d="M0 120 L70 84 Q92 74 104 86 M196 86 Q208 74 230 84 L300 120" stroke="#4f7f38" strokeWidth="7" fill="none" />
                        </svg>
                      )}
                      {(now || right) && (
                        <div className={`absolute bottom-0 flex flex-col items-center ${upright ? 'right-1' : 'right-[5%]'} ${shown ? 'signs-fall' : ''}`} style={{ transform: flat ? 'scale(.72)' : upright ? 'scale(.74)' : undefined, transformOrigin: 'bottom right' }}>
                          <span dir={lang === 'he' ? 'rtl' : undefined} className={`flex h-14 min-w-[8.5rem] items-center justify-center rounded-lg border-[4px] px-3 text-2xl font-black ${right ? 'border-[#2c5a13] bg-[#3d7a1c] text-white' : on ? 'border-slate-700 bg-white text-slate-900' : 'border-dashed border-[#c25e12] bg-[#fdf1e3] text-[#c25e12]'}`}>{on ? pick3(lang, NAME[on]) : '?'}</span>
                          <span className="h-9 w-3 rounded-b bg-slate-700" />
                        </div>
                      )}
                      {(now || (k === 3 && i === 2)) && (
                        <svg viewBox="-62 -36 130 312" className={`absolute bottom-0 ${upright ? 'left-0 h-[86%]' : 'left-[4%] h-[62%]'} drop-shadow-lg`} aria-hidden="true">
                          <g dangerouslySetInnerHTML={{ __html: mrBowenSvg({ mood: shown ? 'sad' : 'happy', handRight: [42, 72] }) }} />
                          <g transform="translate(48 66)" className={shown && h.id === 'krakatau' ? 'signs-shake' : ''}><path d="M17 -8 q17 0 14 12 q-3 10 -16 8" fill="none" stroke="#1f2937" strokeWidth="5" /><path d="M-18 -18 H18 L15 18 H-15Z" fill="#fff" stroke="#1f2937" strokeWidth="4" /><ellipse cy="-17" rx="16" ry="5" fill="#6b3f22" stroke="#1f2937" strokeWidth="2.5" />{shown && h.id === 'krakatau' && <g fill="#6b3f22"><circle cx="-8" cy="-38" r="5" /><circle cx="9" cy="-44" r="6" /><circle cx="24" cy="-32" r="4" /></g>}</g>
                        </svg>
                      )}
                    </div>
                    <div dir={lang === 'he' ? 'rtl' : undefined} className={`flex shrink-0 flex-col justify-center text-slate-900 dark:text-white ${upright ? 'w-[42%] px-3' : 'px-4 py-2.5 short:!px-2 short:!py-1'}`}>
                      <span className="text-sm font-bold text-slate-500 dark:text-slate-400 lg:text-base short:!text-[11px]">{pick3(lang, H.name)}</span>
                      <span className="text-balance text-base font-black leading-tight lg:text-xl short:!text-[13px]">{pick3(lang, H.fact)}</span>
                    </div>
                  </div>
                )
              })}
            </div>
            {signs}
          </div>
        )
      }}
    </Frame>
  )
}
