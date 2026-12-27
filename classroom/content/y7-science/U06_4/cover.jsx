// content/y7-science/U06_4/cover.jsx
// THE TITLE SLIDE: a real mountain and a real volcano side by side, with a crack between them.
// Everest was pushed up in folds; Anak Krakatau was built by its own lava. The starter is the
// book's: what is the same, what is different? Slide 19 (MountainVolcano, photos.jsx) comes back to
// it on the same two photos: TwoPeaks.
//
// Everest's summit is near the top of its photo, so the sky is carried on upwards in the
// photo's own blue to make room for the title.
import { Pencil } from 'lucide-react'
import { t } from './words.js'
import { SHADOW } from '../U06_2/look.js'
import everestPic from './images/everest.jpg'
import krakatauPic from './images/krakatau.jpg'

// The crack, in hundredths of the slide: the volcano's photo is cut along it.
const CRACK = [[59, 0], [56.5, 13], [58.5, 22], [54.5, 37], [56.5, 47], [51.5, 61], [53.5, 71], [48.5, 86], [49.5, 100]]
const EDGE = `polygon(${CRACK.map(([x, y]) => `${x}% ${y}%`).join(', ')}, 100% 100%, 100% 0%)`

function Name({ children, lang, className }) {
  return (
    <span dir={lang === 'he' ? 'rtl' : undefined} className={`absolute bottom-[27.5%] whitespace-nowrap rounded-full bg-black/60 px-[0.8em] py-[0.22em] font-black leading-tight text-white text-[clamp(1.05rem,2.5vw,3.2rem)] short:!bottom-[36%] short:!text-base ${className}`}>{children}</span>
  )
}

/** The two photos and the crack between them, filling the slide; what lies on them comes as children. */
export function TwoPeaks({ lang, names = true, children }) {
  return (
    <div dir="ltr" className="relative min-h-0 flex-1 select-none overflow-hidden bg-[#13264a]">
      {/* the mountain: its photo fills the lower part, and its sky goes on above */}
      <img src={everestPic} alt={t(lang, 'Mount Everest, rock and snow under a dark blue sky', 'Le mont Everest, roche et neige sous un ciel bleu foncé', 'הר האוורסט, סלע ושלג מתחת לשמיים כחולים כהים')} draggable={false}
        className="absolute bottom-0 left-0 h-[64%] w-[60%] object-cover" style={{ objectPosition: '56% 0%', maskImage: 'linear-gradient(to bottom, transparent 0%, #000 9%)', WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 9%)' }} />
      <div className="absolute inset-0" style={{ clipPath: EDGE }}>
        <img src={krakatauPic} alt={t(lang, 'A volcano at night: lava shoots out of its top', 'Un volcan la nuit : de la lave jaillit du sommet', 'הר געש בלילה: לבה פורצת מהפסגה')} draggable={false} className="absolute inset-y-0 right-0 h-full w-[54%] object-cover" style={{ objectPosition: '46% 50%' }} />
      </div>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <polyline points={CRACK.map((p) => p.join(',')).join(' ')} fill="none" stroke="#ffffff" strokeWidth="6" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>

      {names && <Name lang={lang} className="left-[3.4%]">{t(lang, 'a mountain', 'une montagne', 'הר')}</Name>}
      {names && <Name lang={lang} className="right-[3.4%]">{t(lang, 'a volcano', 'un volcan', 'הר געש')}</Name>}
      {children}
    </div>
  )
}

export function Cover({ lang = 'en' }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const lines = [t(lang, 'Changes', 'Les changements', 'שינויים'), t(lang, 'in the Earth', 'de la Terre', 'בכדור הארץ')]
  return (
    <TwoPeaks lang={lang}>
      <div className="absolute left-[3.4%] top-[5%]">
        <div dir={rtl} className="font-black uppercase tracking-[0.18em] text-white/90 text-[clamp(0.7rem,1.35vw,1.7rem)] short:!text-[0.65rem]" style={SHADOW}>
          {t(lang, 'Year 7 Science · 6.4', 'Sciences 7e année · 6.4', 'מדעים · Year 7 · 6.4')}
        </div>
        <h1 dir={rtl} className={`mt-[1vh] font-black leading-[0.95] tracking-tight text-white short:!text-[2.6rem] ${lang === 'fr' ? 'text-[clamp(2rem,6.1vw,7.8rem)]' : 'text-[clamp(2.4rem,7.8vw,9.9rem)]'}`} style={SHADOW}>
          {lines[0]} <br />{lines[1]}
        </h1>
      </div>

      <div className="absolute inset-x-[3.4%] bottom-[3.6%] rounded-3xl bg-white px-[2.4vw] py-[1.8vh] text-start shadow-2xl short:!bottom-2 short:!rounded-xl short:!py-1.5">
        <div dir={rtl} className="flex items-center gap-2 font-black uppercase tracking-[0.14em] text-[#c25e12] text-[clamp(0.75rem,1.2vw,1.45rem)]">
          <Pencil className="h-[1.2em] w-[1.2em]" strokeWidth={3} />
          {t(lang, 'Starter · with a partner', 'Pour commencer · à deux', 'משימת פתיחה · בזוגות')}
        </div>
        <div dir={rtl} className="mt-[0.4vh] font-black leading-tight text-slate-900 text-[clamp(1.2rem,3.1vw,3.8rem)] short:!text-xl">
          {t(lang, 'What is the same? What is different?', 'Qu’est-ce qui est pareil ? Et différent ?', 'מה דומה? מה שונה?')}
        </div>
        <div dir={rtl} className="mt-[0.4vh] font-bold leading-snug text-slate-700 text-[clamp(0.95rem,2vw,2.45rem)] short:!text-base">
          {t(lang, 'Look at the mountain and the volcano. Write 2 things for each question.', 'Regarde la montagne et le volcan. Écris 2 choses pour chaque question.', 'הסתכלו על ההר ועל הר הגעש. כתבו 2 דברים לכל שאלה.')}
        </div>
      </div>
    </TwoPeaks>
  )
}
