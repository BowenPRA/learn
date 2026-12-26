// content/y7-math/U09_3/storm.jsx
// HOW FAR IS THE STORM? (slide 17) — a real nth term rule. Sound goes 343 metres in a second, so
// n seconds after the flash the storm is 343n metres away. The class met this in Science 6.1, and
// the photo and the real thunder are from there. Two storms: count to 2, then to 5; the count goes
// in place of n. Then the rule itself.
import { useEffect, useRef, useState } from 'react'
import { Zap } from 'lucide-react'
import { Btn } from '../../y7-science/U03_models/ui.jsx'
import { Page, Heading, Again } from '../../y7-science/U06_2/page.jsx'
import { SHADOW } from '../../y7-science/U06_2/look.js'
import { Blank } from '../../../src/components/Answers.jsx'
import { t, say, withN } from './words.js'
import stormPic from './images/lightning.jpg'
import thunderSound from './images/thunder.mp3'

const STORMS = [2, 5]
export function Storm({ lang = 'en' }) {
  const [s, setS] = useState(-1) // which storm
  const [count, setCount] = useState(-1) // -1 nothing yet · 0 the flash · 1, 2, … · 99 it has been heard
  const [open, setOpen] = useState([])
  const timers = useRef([])
  const sound = useRef(null)
  const stop = () => { timers.current.forEach(clearTimeout); timers.current = []; sound.current?.pause() }
  useEffect(() => stop, [])
  const rtl = lang === 'he' ? 'rtl' : undefined
  const flip = (k) => setOpen((o) => (o.includes(k) ? o.filter((v) => v !== k) : [...o, k]))
  const strike = (which) => {
    stop(); setS(which); setCount(0)
    if (!sound.current) sound.current = new Audio(thunderSound)
    sound.current.load()
    const n = STORMS[which]
    const later = (ms, f) => timers.current.push(setTimeout(f, ms))
    for (let k = 1; k <= n; k++) later(k * 1000, () => setCount(k))
    later(n * 1000, () => { sound.current.currentTime = 0; sound.current.play().catch(() => {}) })
    later(n * 1000 + 2200, () => setCount(99))
  }
  const again = () => { stop(); setS(-1); setCount(-1); setOpen([]) }
  const n = STORMS[s]
  const busy = count >= 0 && count < 99
  const boom = busy && count === n
  const lines = s < 0 ? 0 : busy ? s : s + 1 // storms that have a line
  const done = lines === 2 && open.includes(0) && open.includes(1)
  return (
    <Page className="bg-[#1b1530]">
      <style>{`
        @keyframes u093-flash { 0% { opacity: 0 } 6% { opacity: .95 } 14% { opacity: .1 } 22% { opacity: .8 } 40%, 100% { opacity: 0 } }
        @keyframes u093-shake { 0%,100% { transform: translate(0,0) scale(1.03) } 10% { transform: translate(-14px,6px) scale(1.03) } 25% { transform: translate(12px,-8px) scale(1.03) } 40% { transform: translate(-9px,4px) scale(1.03) } 60% { transform: translate(6px,-3px) scale(1.03) } 80% { transform: translate(-3px,2px) scale(1.03) } }
        @keyframes u093-pop { from { transform: scale(.4); opacity: 0 } to { transform: scale(1); opacity: 1 } }
      `}</style>
      <img key={`p${s}${boom}`} src={stormPic} alt={t(lang, 'Lightning over the sea at night', 'Des éclairs sur la mer, la nuit', 'ברקים מעל הים בלילה')} draggable={false} className="absolute inset-0 h-full w-full object-cover" style={{ animation: boom ? 'u093-shake 1.1s ease-out' : undefined, transform: 'scale(1.03)' }} />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/55" />
      {count === 0 && <div className="pointer-events-none absolute inset-0 bg-white" style={{ opacity: 0, animation: 'u093-flash 0.9s ease-out' }} />}
      <Heading lang={lang} eyebrow={t(lang, 'A real rule · from Science 6.1', 'Une vraie règle · de Sciences 6.1', 'כלל אמיתי · ממדעים 6.1')} title={t(lang, 'How Far Is the Storm?', 'À quelle distance est l’orage ?', 'כמה רחוקה הסערה?')} />
      {busy && (
        <div dir="ltr" className="absolute inset-x-0 top-[24%] flex items-baseline justify-center gap-[3.4vw]">
          {Array.from({ length: n }, (_, i) => i + 1).map((k) => <span key={k} className="font-black leading-none text-white text-[clamp(3.6rem,min(12vw,22vh),16rem)] short:!text-[4rem]" style={{ ...SHADOW, opacity: count >= k ? 1 : 0, animation: count === k ? 'u093-pop .35s ease-out' : undefined }}>{k}</span>)}
        </div>
      )}
      {boom && <div className="absolute inset-x-0 top-[50%] text-center font-black italic tracking-tight text-[#ffd54a] text-[clamp(2.2rem,6vw,8rem)] short:!top-[52%] short:!text-[2.4rem]" style={{ ...SHADOW, animation: 'u093-pop .3s ease-out' }}><span dir={rtl}>{t(lang, 'BOOM!', 'BOUM !', 'בום!')}</span></div>}
      <div className="absolute inset-x-[3.4%] bottom-[3.6%] flex items-end justify-between gap-4 short:!bottom-2 max-sm:flex-col max-sm:items-stretch">
        <div className="min-w-0 rounded-3xl bg-white/95 px-[2.2vw] py-[1.7vh] font-black leading-[1.2] text-slate-900 shadow-2xl short:!rounded-xl short:!py-1.5 text-[clamp(1.15rem,min(2.5vw,4.5vh),3.2rem)] short:!text-base max-sm:px-4">
          <div dir={rtl} className="text-start">{s < 0 || (busy && !lines)
            ? t(lang, 'Sound goes 343 metres every second. Count the seconds to the thunder: that is n.', 'Le son parcourt 343 mètres chaque seconde. Compte les secondes jusqu’au tonnerre : c’est n.', 'הקול עובר 343 מטר בכל שנייה. ספרו את השניות עד הרעם: זה n.').split(/(?<=\. )/).map((x, i) => <div key={i}>{withN(x, 'text-[#a8490a]')}</div>)
            : <span>{withN(t(lang, 'n seconds. How many metres?', 'n secondes. Combien de mètres ?', 'n שניות. כמה מטרים?'), 'text-[#a8490a]')}</span>}</div>
          {lines > 0 && (
            <div dir="ltr" className="mt-[0.25em] flex flex-col gap-[0.22em] text-[1.28em] leading-[1.2]">
              {STORMS.slice(0, lines).map((k, i) => (
                <div key={k} className="grid grid-cols-[4.1em_auto] items-baseline whitespace-nowrap animate-in fade-in duration-500"><span className="text-[#a8490a]">{withN(`n = ${k}`)}</span><span>343 × <span className="text-[#a8490a]">{k}</span> = <Blank open={open.includes(i)} onToggle={() => flip(i)} phone={`n = ${k}`} lang={lang}>{343 * k} m</Blank></span></div>
              ))}
              {done && <div className="grid grid-cols-[4.1em_auto] items-baseline whitespace-nowrap animate-in fade-in duration-500"><span className="text-[#a8490a]">{withN('n')}</span><span>343 × <span className="text-[#a8490a]">{withN('n')}</span> = <Blank open={open.includes('n')} onToggle={() => flip('n')} phone="n" lang={lang}>{withN('343n')} m</Blank></span></div>}
            </div>
          )}
        </div>
        <div className="flex shrink-0 items-center justify-end gap-3">
          <Btn big tone="orange" icon={Zap} disabled={busy || s === 1 || (s === 0 && !open.includes(0))} onClick={() => strike(s + 1)}>{say(lang, s < 0 ? t(lang, 'Lightning!', 'Éclair !', 'ברק!') : t(lang, 'Another storm', 'Un autre orage', 'סערה נוספת'))}</Btn>
          <Again lang={lang} dark onClick={again} disabled={s < 0} />
        </div>
      </div>
    </Page>
  )
}
