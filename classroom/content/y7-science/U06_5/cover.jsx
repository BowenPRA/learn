// content/y7-science/U06_5/cover.jsx
// THE TITLE SLIDE: a real photo of a total solar eclipse fills the screen. The starter tells the
// true morning of 24 October 1995 in Phan Thiết and asks what the black circle is. The photo is
// of the eclipse of 1999 (images/CREDITS.json), so the slide says "the sky looked like this".
// Slide 7 gives the answer.
import { Pencil } from 'lucide-react'
import { t } from './words.js'
import { Page } from '../U06_2/page.jsx'
import { SHADOW } from '../U06_2/look.js'
import sunPic from './images/total-solar.jpg'

const FADE = 'radial-gradient(circle at 50% 50%, #000 56%, transparent 71%)' // the photo's square edge melts into the black

export function Cover({ lang = 'en' }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const lines = [t(lang, 'Solar and Lunar', 'Éclipses de Soleil', 'ליקוי חמה'), t(lang, 'Eclipses', 'et de Lune', 'וליקוי ירח')]
  return (
    <Page className="bg-black">
      <img src={sunPic} alt={t(lang, 'A black circle in a dark sky, with white light all round it', 'Un rond noir dans un ciel sombre, avec de la lumière blanche tout autour', 'עיגול שחור בשמיים חשוכים, ואור לבן סביבו')} draggable={false}
        className="absolute right-[-1%] top-[45%] aspect-square h-[114%] max-w-none -translate-y-1/2 max-sm:right-1/2 max-sm:top-[46%] max-sm:h-auto max-sm:w-[136%] max-sm:translate-x-1/2"
        style={{ maskImage: FADE, WebkitMaskImage: FADE }} />

      <div className="absolute left-[3.4%] top-[5%]">
        <div dir={rtl} className="font-black uppercase tracking-[0.18em] text-white/90 text-[clamp(0.7rem,1.35vw,1.7rem)] short:!text-[0.65rem]" style={SHADOW}>
          {t(lang, 'Year 7 Science · 6.5', 'Sciences 7e année · 6.5', 'מדעים · Year 7 · 6.5')}
        </div>
        <h1 dir={rtl} className="mt-[1vh] font-black leading-[0.98] tracking-tight text-white text-[clamp(2.3rem,6.6vw,8.6rem)] short:!text-[2.6rem]" style={SHADOW}>
          {lines[0]} <br />{lines[1]}
        </h1>
      </div>

      <div className="absolute inset-x-[3.4%] bottom-[3.6%] short:!bottom-2">
        <div className="w-[66%] rounded-3xl bg-white px-[2.4vw] py-[1.8vh] text-start shadow-2xl short:!rounded-xl short:!py-1.5 max-sm:w-full">
          <div dir={rtl} className="flex items-center gap-2 font-black uppercase tracking-[0.14em] text-[#c25e12] text-[clamp(0.75rem,1.2vw,1.45rem)]">
            <Pencil className="h-[1.2em] w-[1.2em]" strokeWidth={3} />
            {t(lang, 'Starter · write or draw', 'Pour commencer · écris ou dessine', 'משימת פתיחה · כתבו או ציירו')}
          </div>
          <div dir={rtl} className="mt-[0.4vh] text-balance font-black leading-tight text-slate-900 text-[clamp(1.2rem,2.6vw,3.3rem)] short:!text-lg">
            {t(lang, 'What is the black circle?', 'Qu’est-ce que ce rond noir ?', 'מהו העיגול השחור?')}
          </div>
          <div dir={rtl} className="mt-[0.5vh] text-balance font-bold leading-snug text-slate-700 text-[clamp(1rem,1.75vw,2.2rem)] short:!text-sm">
            {t(lang, 'Phan Thiết, 1995. At 11:14 in the morning, the day went dark for almost 2 minutes. The sky looked like this.', 'Phan Thiết, 1995. À 11 h 14 du matin, il a fait noir pendant presque 2 minutes. Le ciel était comme ça.', 'פאן תייט, 1995. בשעה 11:14 בבוקר היה חושך כמעט 2 דקות. כך נראו השמיים.')}
          </div>
        </div>
      </div>
    </Page>
  )
}
