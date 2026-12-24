// content/y7-science/U06_1/cover.jsx
// THE TITLE SLIDE: the drummer fills the slide, and across it runs the REAL sound
// wave of one drum hit (drumwave.js, made from images/drumhit.ogg), drawn like
// the trace on a scope screen. Tap it: the computer plays that hit and the trace
// draws itself again. The starter is Mr Bowen's (24 December 2026): why is sound
// called a "wave"? What exactly is a sound wave? Slide 9 answers it.
//
// slides.js gives it `layout: ['game']`: the full-page layout, without the keyboard
// lock that `'game'` brings, so the clicker still turns the page.
import { useEffect, useRef, useState } from 'react'
import { Pencil, Volume2 } from 'lucide-react'
import { t } from './words.js'
import { DRUM_HIT } from './drumwave.js'
import drummer from './images/drummer.jpg'
import drumHit from './images/drumhit.ogg'

const SHADOW = { textShadow: '0 4px 24px rgba(0,0,0,.8), 0 1px 3px rgba(0,0,0,.9)' }
const W = 1600
const H = 300
const TRACE = DRUM_HIT.map((v, i) => `${i ? 'L' : 'M'}${((i / (DRUM_HIT.length - 1)) * W).toFixed(1)} ${(H / 2 - v * 128).toFixed(1)}`).join('')

export function Cover({ lang = 'en' }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const lines = [t(lang, 'Sound', 'Ondes', 'גלי'), t(lang, 'Waves', 'sonores', 'קול')]
  const [n, setN] = useState(0)
  const sound = useRef(null)
  useEffect(() => () => sound.current?.pause(), [])
  const play = () => {
    if (!sound.current) sound.current = new Audio(drumHit)
    sound.current.currentTime = 0
    sound.current.play().catch(() => {})
    setN((k) => k + 1)
  }

  return (
    <div className="relative min-h-0 flex-1 overflow-hidden bg-[#140d12]">
      <img src={drummer} alt={t(lang, 'A drummer with his arm up, about to hit a big drum', 'Un joueur de tambour, le bras levé, va frapper un grand tambour', 'מתופף עם יד מורמת, רגע לפני שהוא מכה בתוף גדול')} draggable={false} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: '50% 40%' }} />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/25 to-transparent" />

      <div dir="ltr" className="absolute left-[3.4%] top-[5%]">
        <div dir={rtl} className="font-black uppercase tracking-[0.18em] text-white/90 text-[clamp(0.7rem,1.35vw,1.7rem)] short:!text-[0.65rem]" style={SHADOW}>
          {t(lang, 'Year 7 Science · 6.1', 'Sciences 7e année · 6.1', 'מדעים · Year 7 · 6.1')}
        </div>
        <h1 dir={rtl} className={`mt-[1vh] font-black leading-[0.95] tracking-tight text-white short:!text-[3rem] ${lang === 'fr' ? 'text-[clamp(2.3rem,7.4vw,9.4rem)]' : 'text-[clamp(2.5rem,9vw,11.4rem)]'}`} style={SHADOW}>
          {lines[0]} <br />{lines[1]}
        </h1>
      </div>

      {/* the real sound wave of one drum hit, on a dark screen across the slide */}
      <button type="button" onClick={play} className="group absolute inset-x-0 top-[47%] block h-[23%] text-start" aria-label={t(lang, 'Play the drum hit', 'Jouer le coup de tambour', 'השמעת מכת התוף')}>
        <div className="absolute inset-0 bg-[#06140c]/75 backdrop-blur-[1px]" />
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          {[0.25, 0.5, 0.75].map((f) => <line key={f} x1="0" x2={W} y1={H * f} y2={H * f} stroke="#3fae6a" strokeOpacity={f === 0.5 ? 0.5 : 0.22} strokeWidth="2" vectorEffect="non-scaling-stroke" />)}
          <path key={n} d={TRACE} fill="none" stroke="#5dff9c" strokeWidth="4" strokeLinejoin="round" vectorEffect="non-scaling-stroke" pathLength="1"
            style={{ filter: 'drop-shadow(0 0 6px #2bff7a)', strokeDasharray: 1, strokeDashoffset: 0, animation: n ? 'u061-draw 1.1s linear' : undefined }} />
        </svg>
        <style>{'@keyframes u061-draw { from { stroke-dashoffset: 1 } to { stroke-dashoffset: 0 } }'}</style>
        <span dir={rtl} className="absolute bottom-[6%] right-[2.4%] flex items-center gap-2 rounded-full bg-black/55 px-3 py-1 font-black text-[#8dffbb] text-[clamp(0.7rem,1.25vw,1.55rem)] short:!text-[0.65rem]">
          <Volume2 className="h-[1.2em] w-[1.2em]" strokeWidth={3} />
          {t(lang, 'One drum hit: its real sound wave', 'Un coup de tambour : sa vraie onde sonore', 'מכת תוף אחת: גל הקול האמיתי שלה')}
        </span>
      </button>

      <div className="absolute inset-x-[3.4%] bottom-[3.6%] rounded-3xl bg-white px-[2.4vw] py-[1.8vh] text-start shadow-2xl short:!bottom-2 short:!rounded-xl short:!py-1.5">
        <div dir={rtl} className="flex items-center gap-2 font-black uppercase tracking-[0.14em] text-[#c25e12] text-[clamp(0.75rem,1.2vw,1.45rem)]">
          <Pencil className="h-[1.2em] w-[1.2em]" strokeWidth={3} />
          {t(lang, 'Starter · write or draw', 'Pour commencer · écris ou dessine', 'משימת פתיחה · כתבו או ציירו')}
        </div>
        <div dir={rtl} className="mt-[0.4vh] font-black leading-tight text-slate-900 text-[clamp(1.2rem,3.1vw,3.8rem)] short:!text-xl">
          {t(lang, 'Why is sound called a “wave”?', 'Pourquoi appelle-t-on le son une « onde » ?', 'למה קוראים לקול "גל"?')}
        </div>
        <div dir={rtl} className="mt-[0.4vh] font-bold leading-snug text-slate-700 text-[clamp(0.95rem,2vw,2.45rem)] short:!text-base">
          {t(lang, 'What exactly is a sound wave? Write one sentence, or draw it.', 'Une onde sonore, c’est quoi exactement ? Écris une phrase, ou dessine-la.', 'מהו בדיוק גל קול? כתבו משפט אחד, או ציירו אותו.')}
        </div>
      </div>
    </div>
  )
}
