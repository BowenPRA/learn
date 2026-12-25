// content/y7-science/U06_3/cover.jsx
// THE TITLE SLIDE: a real photo of the whole Earth, taken over Asia by a NASA spacecraft one and
// a half million kilometres away, with Hội An marked on it (its place is worked out from where
// the camera was: HOI below). "Cut it in half" takes the front half away: the flat cut face is
// grey, with a question mark, so nobody has to guess what "cut in half" means. The starter: what
// is inside? Draw it. Slide 7 fills in the same picture.
import { useState } from 'react'
import { Pencil, Slice } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { t, say } from './words.js'
import { Page, Again } from '../U06_2/page.jsx'
import { SHADOW } from '../U06_2/look.js'
import { EARTH_VIEW } from './view.js'
import earthPic from './images/earth-asia.jpg'

export function Cover({ lang = 'en' }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const [cut, setCut] = useState(false)
  const lines = [t(lang, 'Structure', 'La structure', 'המבנה'), t(lang, 'of the Earth', 'de la Terre', 'של כדור הארץ')]
  return (
    <Page className="bg-black">
      <div className="absolute right-[-1%] top-1/2 aspect-square h-[104%] -translate-y-1/2 max-sm:right-1/2 max-sm:top-[45%] max-sm:h-auto max-sm:w-[104%] max-sm:translate-x-1/2 short:!right-[4%]">
        {/* the cut face */}
        <div className={`absolute inset-[2%] flex items-center justify-center rounded-full transition-opacity duration-500 ${cut ? 'opacity-100' : 'opacity-0'}`} style={{ background: 'radial-gradient(circle at 42% 38%, #8b96a3, #4c5763 62%, #2c3540)', boxShadow: 'inset 0 0 0 0.35vw #6fb2dc, 0 0 5vw #2a6fa8' }}>
          <span className="font-black leading-none text-white/90 text-[clamp(7rem,26vw,34rem)] short:!text-[8rem]" style={SHADOW}>?</span>
        </div>
        {/* the front half */}
        <div className="absolute inset-0 transition-transform duration-[1600ms] ease-in-out" style={{ transform: cut ? 'translate(64%, 22%) rotate(16deg) scale(0.92)' : 'none' }}>
          <img src={earthPic} alt={t(lang, 'The whole Earth, seen from space, over Asia', 'La Terre entière, vue de l’espace, au-dessus de l’Asie', 'כדור הארץ כולו מהחלל, מעל אסיה')} draggable={false} className="h-full w-full rounded-full object-cover" style={{ clipPath: 'circle(48.6%)' }} />
          <div className={`absolute transition-opacity duration-300 ${cut ? 'opacity-0' : 'opacity-100'}`} style={{ left: `${EARTH_VIEW.x}%`, top: `${EARTH_VIEW.y}%` }}>
            <span className="absolute aspect-square w-[clamp(0.7rem,1.3vw,1.5rem)] -translate-x-1/2 -translate-y-1/2 rounded-full border-[0.22vw] border-white bg-[#ffd400] shadow-lg" />
            <span dir={rtl} className="absolute bottom-[0.7em] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/70 px-[0.8em] py-[0.15em] font-black text-[#ffd400] text-[clamp(0.85rem,1.6vw,2rem)]">{t(lang, 'We are here', 'Nous sommes ici', 'אנחנו כאן')}</span>
          </div>
        </div>
      </div>

      <div className="absolute left-[3.4%] top-[5%]">
        <div dir={rtl} className="font-black uppercase tracking-[0.18em] text-white/90 text-[clamp(0.7rem,1.35vw,1.7rem)] short:!text-[0.65rem]" style={SHADOW}>
          {t(lang, 'Year 7 Science · 6.3', 'Sciences 7e année · 6.3', 'מדעים · Year 7 · 6.3')}
        </div>
        <h1 dir={rtl} className="mt-[1vh] font-black leading-[0.98] tracking-tight text-white text-[clamp(2.3rem,7.2vw,9.2rem)] short:!text-[2.6rem]" style={SHADOW}>
          {lines[0]} <br />{lines[1]}
        </h1>
      </div>

      <div className="absolute inset-x-[3.4%] bottom-[3.6%] flex items-end justify-between gap-4 short:!bottom-2 max-sm:flex-col max-sm:items-stretch max-sm:gap-2">
        <div className="w-[62%] rounded-3xl bg-white px-[2.4vw] py-[1.8vh] text-start shadow-2xl short:!rounded-xl short:!py-1.5 max-sm:w-full">
          <div dir={rtl} className="flex items-center gap-2 font-black uppercase tracking-[0.14em] text-[#c25e12] text-[clamp(0.75rem,1.2vw,1.45rem)]">
            <Pencil className="h-[1.2em] w-[1.2em]" strokeWidth={3} />
            {t(lang, 'Starter · draw it', 'Pour commencer · dessine', 'משימת פתיחה · ציירו')}
          </div>
          <div dir={rtl} className="mt-[0.4vh] text-balance font-black leading-tight text-slate-900 text-[clamp(1.2rem,2.6vw,3.3rem)] short:!text-lg">
            {t(lang, 'You cut the Earth in half. What is inside? Draw it and write the names.', 'Tu coupes la Terre en deux. Qu’y a-t-il dedans ? Dessine et écris les noms.', 'חותכים את כדור הארץ לשניים. מה יש בפנים? ציירו וכתבו שמות.')}
          </div>
        </div>
        <div className="flex shrink-0 items-center justify-end gap-3">
          {!cut && <Btn big tone="orange" icon={Slice} onClick={() => setCut(true)}>{say(lang, t(lang, 'Cut it in half', 'La couper en deux', 'חותכים לשניים'))}</Btn>}
          <Again lang={lang} dark onClick={() => setCut(false)} disabled={!cut} />
        </div>
      </div>
    </Page>
  )
}
