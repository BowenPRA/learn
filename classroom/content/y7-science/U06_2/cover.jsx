// content/y7-science/U06_2/cover.jsx
// THE TITLE SLIDE: Sơn Đoòng cave fills the slide, and across it runs the REAL sound
// wave of one flute note played in a cave (images/cave-note.ogg, cut from a freely
// licensed film; its wave is NOTE in levels.js). Tap it: the note plays and the wave
// draws itself in time with it. The note is short; the cave rings on for two seconds
// more. The starter: you shout in a big cave, you hear your voice again. Why?
// Slide 6 answers it.
import { useEffect, useRef, useState } from 'react'
import { Pencil, Volume2 } from 'lucide-react'
import { t } from './words.js'
import { NOTE } from './levels.js'
import { Page } from './page.jsx'
import { SHADOW } from './look.js'
import cavePic from './images/cave.jpg'
import caveNote from './images/cave-note.ogg'

const W = 1600
const H = 300
const TRACE = NOTE.map((v, i) => `${i ? 'L' : 'M'}${((i / (NOTE.length - 1)) * W).toFixed(1)} ${(H / 2 - v * 138).toFixed(1)}`).join('')

export function Cover({ lang = 'en' }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const lines = [t(lang, 'Reflections', 'Réflexions', 'החזרות'), t(lang, 'of Sound', 'du son', 'של קול')]
  const [n, setN] = useState(0)
  const sound = useRef(null)
  useEffect(() => () => sound.current?.pause(), [])
  const play = () => {
    if (!sound.current) sound.current = new Audio(caveNote)
    sound.current.currentTime = 0
    sound.current.play().catch(() => {})
    setN((k) => k + 1)
  }

  return (
    <Page photo={cavePic} at="50% 42%" shade="bg-gradient-to-r from-black/75 via-black/20 to-transparent" alt={t(lang, 'Inside Sơn Đoòng, a very big cave in Vietnam', 'Dans Sơn Đoòng, une très grande grotte du Vietnam', 'בתוך סון דונג, מערה ענקית בווייטנאם')}>
      <div className="absolute left-[3.4%] top-[5%]">
        <div dir={rtl} className="font-black uppercase tracking-[0.18em] text-white/90 text-[clamp(0.7rem,1.35vw,1.7rem)] short:!text-[0.65rem]" style={SHADOW}>
          {t(lang, 'Year 7 Science · 6.2', 'Sciences 7e année · 6.2', 'מדעים · Year 7 · 6.2')}
        </div>
        <h1 dir={rtl} className="mt-[1vh] font-black leading-[0.98] tracking-tight text-white text-[clamp(2.3rem,7.4vw,9.4rem)] short:!text-[2.6rem]" style={SHADOW}>
          {lines[0]} <br />{lines[1]}
        </h1>
      </div>

      <button type="button" onClick={play} className="group absolute inset-x-0 top-[46%] block h-[23%] text-start" aria-label={t(lang, 'Play the note', 'Jouer la note', 'השמעת הצליל')}>
        <div className="absolute inset-0 bg-[#06140c]/75 backdrop-blur-[1px]" />
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          {[0.25, 0.5, 0.75].map((f) => <line key={f} x1="0" x2={W} y1={H * f} y2={H * f} stroke="#3fae6a" strokeOpacity={f === 0.5 ? 0.5 : 0.22} strokeWidth="2" vectorEffect="non-scaling-stroke" />)}
          <clipPath id="u062-note"><rect key={n} x="0" y="0" width={W} height={H} style={{ transformOrigin: '0 0', animation: n ? 'u062-draw 3.1s linear' : undefined }} /></clipPath>
          <path d={TRACE} clipPath="url(#u062-note)" fill="none" stroke="#5dff9c" strokeWidth="2.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" style={{ filter: 'drop-shadow(0 0 5px #2bff7a)' }} />
        </svg>
        <style>{'@keyframes u062-draw { from { transform: scaleX(0) } to { transform: scaleX(1) } }'}</style>
        <span dir={rtl} className="absolute bottom-[6%] right-[2.4%] flex items-center gap-2 rounded-full bg-black/60 px-3 py-1 font-black text-[#8dffbb] text-[clamp(0.75rem,1.4vw,1.75rem)] short:!text-[0.65rem]">
          <Volume2 className="h-[1.2em] w-[1.2em]" strokeWidth={3} />
          {t(lang, 'Tap: one short note on a flute, in a real cave', 'Touche : une note de flûte très courte, dans une vraie grotte', 'הקישו: צליל קצר אחד של חליל, במערה אמיתית')}
        </span>
      </button>

      <div className="absolute inset-x-[3.4%] bottom-[3.6%] rounded-3xl bg-white px-[2.4vw] py-[1.8vh] text-start shadow-2xl short:!bottom-2 short:!rounded-xl short:!py-1.5">
        <div dir={rtl} className="flex items-center gap-2 font-black uppercase tracking-[0.14em] text-[#c25e12] text-[clamp(0.75rem,1.2vw,1.45rem)]">
          <Pencil className="h-[1.2em] w-[1.2em]" strokeWidth={3} />
          {t(lang, 'Starter · write or draw', 'Pour commencer · écris ou dessine', 'משימת פתיחה · כתבו או ציירו')}
        </div>
        <div dir={rtl} className="mt-[0.4vh] font-black leading-tight text-slate-900 text-[clamp(1.2rem,2.9vw,3.6rem)] short:!text-xl">
          {t(lang, 'You shout in a big cave. You hear your voice again. Why?', 'Tu cries dans une grande grotte. Tu entends encore ta voix. Pourquoi ?', 'אתם צועקים במערה גדולה. אתם שומעים שוב את הקול שלכם. למה?')}
        </div>
      </div>
    </Page>
  )
}
