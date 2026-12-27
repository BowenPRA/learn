// SCREEN 8. How far will it jump? Two plates are stuck and still push, 4 cm every year. The road bends;
// then they slip. A small sum, and the land answers it: the road lands beside the student's flag, or on it.
import { useEffect, useRef, useState } from 'react'
import { ArrowRightLeft, ChevronRight } from 'lucide-react'
import { FULL, JOIN, LH, ROAD, joinX, land } from '../../../../../../classroom/content/y7-science/U06_4/slipland.js'
import { ease, useRun } from '../../../../../../classroom/content/y7-science/U06_4/run.js'
import { quiet, rumble } from '../../../../../../classroom/content/y7-science/U06_4/rumble.js'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t, useLater } from '../../../../components/scenes/kit.js'
import { RULER, jump, jumpMark, worth } from '../../../../utils/changeMarks.js'
import { Full } from '../bits.jsx'

const M = (2 * FULL) / 8 // drawing units a metre: 8 metres after 200 years
const X = ROAD + (LH - JOIN) * 0.35 // the road where it crosses the join
const YEARS = [100, 50]
export function Jump({ lang, done, onDone }) {
  const [k, setK] = useState(done ? 1 : 0)
  const [phase, setPhase] = useState(done ? 'told' : 'push') // push → bend → tap → slip → (back → tap) → told
  const [s, run] = useRun()
  const [pick, setPick] = useState(done ? 2 : null)
  const [tried, setTried] = useState([])
  const misses = useRef(0)
  const got = useRef(0)
  const { later } = useLater()
  useEffect(() => quiet, [])
  const years = YEARS[k], want = jump(years), u = (want / 2) * M
  const push = () => { setPhase('bend'); run(2.6); later(2700, () => setPhase('tap')) }
  const tap = (m) => {
    const how = jumpMark(m, years)
    setPick(m); setPhase('slip'); run(1.6); rumble(1.8, 0.7)
    if (how === 'right') { got.current += worth(misses.current); later(1700, () => { setPhase('told'); if (k) onDone(got.current) }); return }
    misses.current += 1; setTried((l) => [...l, m])
    later(4300, () => { setPhase('back'); run(0.8); later(900, () => { setPick(null); setPhase('tap') }) })
  }
  const next = () => { setK(1); misses.current = 0; setTried([]); setPick(null); setPhase('push') }
  const bent = phase === 'push' ? 0 : phase === 'bend' ? ease(s, 0, 2.5) : 1
  const gone = phase === 'slip' ? ease(s, 0.1, 0.45) : phase === 'told' ? 1 : phase === 'back' ? 1 - ease(s, 0, 0.7) : 0
  const shake = phase === 'slip' ? 1 - ease(s, 0.5, 1.6) : 0
  const how = pick != null && jumpMark(pick, years)
  const landed = (phase === 'slip' && s > 0.6) || phase === 'told'
  const sum = t(lang, `4 cm a year, for ${years} years.`, `4 cm par an, pendant ${years} ans.`, `4 ס"מ בשנה, במשך ${years} שנה.`)
  const how2 = t(lang, `${years} years × 4 cm is how many cm?`, `${years} ans × 4 cm, cela fait combien de cm ?`, `${years} שנה × 4 ס"מ זה כמה ס"מ?`)
  return (
    <Frame lang={lang} done={done || (k === 1 && phase === 'told')}
      ask={phase === 'push' || phase === 'bend' ? t(lang, 'Two plates are stuck. They still push, 4 cm every year.', 'Deux plaques sont bloquées. Elles poussent toujours, de 4 cm par an.', 'שני לוחות תקועים. הם ממשיכים לדחוף, 4 ס"מ בכל שנה.') : t(lang, 'Now they slip. How far will the road jump? Tap the ruler.', 'Maintenant, elles glissent. De combien la route va-t-elle sauter ? Touche la règle.', 'עכשיו הם מחליקים. כמה רחוק יקפוץ הכביש? לחצו על הסרגל.')}
      say={phase === 'told' ? { kind: 'good', text: k ? t(lang, '50 × 4 cm = 200 cm = 2 m. Stuck for a shorter time, so a smaller jump.', '50 × 4 cm = 200 cm = 2 m. Bloquées moins longtemps, donc un saut plus petit.', '50 × 4 ס"מ = 200 ס"מ = 2 מ׳. תקועים פחות זמן, אז קפיצה קטנה יותר.') : t(lang, '100 × 4 cm = 400 cm = 4 m, in a few seconds. That is an earthquake.', '100 × 4 cm = 400 cm = 4 m, en quelques secondes. C’est un tremblement de terre.', '100 × 4 ס"מ = 400 ס"מ = 4 מ׳, בכמה שניות. זאת רעידת אדמה.') }
        : landed && how !== 'right' ? { kind: 'miss', text: how === 'none' ? t(lang, 'The plates pushed all the time. Now they jump.', 'Les plaques ont poussé tout le temps. Maintenant, elles sautent.', 'הלוחות דחפו כל הזמן. עכשיו הם קופצים.') : `${how === 'short' ? t(lang, 'Too short.', 'Trop court.', 'קצר מדי.') : t(lang, 'Too far.', 'Trop loin.', 'רחוק מדי.')} ${how2}` }
          : { kind: 'hint', text: phase === 'push' ? t(lang, `Press Push for ${years} years.`, `Appuie sur Pousser ${years} ans.`, `לחצו על לדחוף ${years} שנה.`) : phase === 'bend' ? t(lang, 'Stuck! The road bends.', 'Bloquées ! La route se plie.', 'תקועים! הכביש מתכופף.') : sum }}
      actions={phase === 'push' || phase === 'bend' ? <Go icon={ArrowRightLeft} disabled={phase === 'bend'} onClick={push}>{t(lang, `Push for ${years} years`, `Pousser ${years} ans`, `לדחוף ${years} שנה`)}</Go>
        : phase === 'told' && !k ? <Go icon={ChevronRight} onClick={next}>{t(lang, 'And 50 years?', 'Et 50 ans ?', 'ו-50 שנה?')}</Go> : null}>
      {(box) => {
        const upright = box.w < box.h * 1.05, flat = box.h < 330, foot = flat ? 58 : 84
        const h = Math.min(box.h - foot - 14, upright ? box.w * 1.05 : 9999), w = box.w - (upright ? 16 : 36)
        const tall = upright ? 470 : 380, wide = Math.max(upright ? 400 : 620, (tall * w) / h)
        const near = joinX(ROAD, JOIN + 0.01, u * bent, u * bent * gone), far = joinX(ROAD, JOIN - 0.01, u * bent, u * bent * gone)
        const flag = near + (pick ?? 0) * M
        return (
          <div className="absolute flex flex-col items-center gap-2.5 short:!gap-1.5" style={{ left: (box.w - w) / 2, width: w, top: upright ? (box.h - h - foot) * 0.3 : 4 }}>
            <div className="relative w-full overflow-hidden rounded-2xl shadow-lg" style={{ height: h }}>
              <Full svg={land({ u: u * bent, s: u * bent * gone, shake, time: s, dust: phase === 'slip' ? 1 - ease(s, 0.6, 1.6) : 0 })} view={[X - wide * 0.46, JOIN - tall * 0.52, wide, tall]} label={t(lang, 'Fields and a road from above; two plates meet across the middle', 'Des champs et une route vus d’en haut ; deux plaques se touchent au milieu', 'שדות וכביש מלמעלה; שני לוחות נפגשים באמצע')}>
                {pick != null && <g className="pointer-events-none"><path d={`M${flag} ${JOIN + 26}V${JOIN - 82}`} stroke="#fff" strokeWidth="11" strokeLinecap="round" /><path d={`M${flag} ${JOIN + 26}V${JOIN - 82}`} stroke="#1f2937" strokeWidth="6" strokeLinecap="round" /><path d={`M${flag + 3} ${JOIN - 84}L${flag + 46} ${JOIN - 68}L${flag + 3} ${JOIN - 50}Z`} fill="#1a8fe0" stroke="#1f2937" strokeWidth="4" strokeLinejoin="round" /></g>}
                {landed && <g className="animate-in fade-in duration-300"><path d={`M${near} ${JOIN + 34}V${JOIN + 50}M${far} ${JOIN + 34}V${JOIN + 50}M${near} ${JOIN + 42}H${far}`} stroke="#07111c" strokeWidth="14" strokeLinecap="round" /><path d={`M${near} ${JOIN + 34}V${JOIN + 50}M${far} ${JOIN + 34}V${JOIN + 50}M${near} ${JOIN + 42}H${far}`} stroke={phase === 'told' || how === 'right' ? '#8fe05a' : '#fff'} strokeWidth="7" strokeLinecap="round" /></g>}
                <path d={`M${X - 175} ${JOIN - 120}h84m-24 -18l24 18l-24 18M${X + 175} ${JOIN + 128}h-84m24 -18l-24 18l24 18`} stroke="#07111c" strokeWidth="17" fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={`M${X - 175} ${JOIN - 120}h84m-24 -18l24 18l-24 18M${X + 175} ${JOIN + 128}h-84m24 -18l-24 18l24 18`} stroke="#fff" strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </Full>
              {(phase === 'bend' || phase === 'push') && <span dir={lang === 'he' ? 'rtl' : undefined} className="absolute start-3 top-2 text-4xl font-black tabular-nums text-white sm:text-6xl" style={{ textShadow: '0 2px 12px #000' }}>{Math.round(years * bent)} <span className="text-lg sm:text-2xl">{t(lang, 'years', 'ans', 'שנים')}</span></span>}
              {phase === 'told' && <span className="absolute left-1/2 top-3 -translate-x-1/2 rounded-2xl bg-[#3d7a1c] px-5 py-1 text-3xl font-black text-white shadow-lg animate-in zoom-in-75 sm:text-5xl" dir="ltr">{want} m</span>}
            </div>
            <div dir="ltr" className={`relative flex w-full max-w-3xl items-stretch overflow-hidden rounded-xl border-[3px] border-[#a9781f] bg-[#ffe9a8] shadow-md transition-opacity ${phase === 'tap' ? '' : 'opacity-55'}`} style={{ height: foot - 16 }}>
              {RULER.map((m) => (
                <button key={m} type="button" data-metre={m} disabled={phase !== 'tap' || tried.includes(m)} onClick={() => tap(m)} aria-label={`${m} m`}
                  className={`flex flex-1 flex-col items-center justify-end border-l-[3px] border-[#a9781f]/60 pb-1 text-lg font-black leading-none text-[#4a3408] first:border-l-0 sm:text-2xl ${phase === 'tap' ? 'hover:bg-[#ffd95c]' : ''} ${phase === 'told' && m === want ? '!bg-[#3d7a1c] !text-white' : pick === m ? 'bg-[#8fd0f7]' : ''} ${tried.includes(m) ? 'line-through opacity-50' : ''}`}>
                  <span className="mb-auto h-[34%] w-[4px] bg-[#a9781f]" />{m} m
                </button>
              ))}
            </div>
          </div>
        )
      }}
    </Frame>
  )
}
