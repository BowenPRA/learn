// content/y7-science/U06_1/cover.jsx
// THE TITLE SLIDE: a drummer and a sea wave, side by side, with the title
// written across them: "Sound" on the drummer, "Waves" on the sea. The starter
// asks what the two pictures have in common, in Mr Bowen's words (24 December
// 2026): why is sound called a "wave"? What exactly is a sound wave?
//
// French puts "Ondes" first, so there the two pictures change places. Hebrew
// reads from the right, and "waves of" comes first, so the pictures stay.
//
// It fills the whole slide, so slides.js gives it `layout: ['game']`: the
// full-page layout, without the keyboard lock that `'game'` brings, so the
// clicker still turns the page.
import { Pencil } from 'lucide-react'
import { t } from './words.js'
import drummer from './images/drummer.jpg'
import sea from './images/sea.jpg'

const SHADOW = { textShadow: '0 3px 18px rgba(0,0,0,.75), 0 1px 3px rgba(0,0,0,.9)' }

export function Cover({ lang = 'en' }) {
  const sound = { src: drummer, at: '58% 30%', word: t(lang, 'Sound', 'sonores', 'קול'), alt: t(lang, 'A drummer hits a big drum', 'Un tambour, la main levée', 'מתופף מכה בתוף גדול') }
  const wave = { src: sea, at: '46% 50%', word: t(lang, 'Waves', 'Ondes', 'גלי'), alt: t(lang, 'A big wave in the sea', 'Une grande vague dans la mer', 'גל גדול בים') }
  const [left, right] = lang === 'fr' ? [wave, sound] : [sound, wave]
  const first = lang === 'he' ? right : left
  const second = lang === 'he' ? left : right
  const word = (p, side) => (
    <span
      className={`absolute bottom-[4%] font-black tracking-tight leading-none text-white text-[clamp(2.6rem,10.4vw,13rem)] short:!text-[4.2rem] ${side === 'left' ? 'right-[51.4%]' : 'left-[51.4%]'}`}
      style={SHADOW}
    >
      {p.word}
    </span>
  )

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-[#0b2a4a]">
      <div dir="ltr" className="relative flex-1 min-h-0 overflow-hidden">
        {[left, right].map((p, i) => (
          <img key={p.src} src={p.src} alt={p.alt} draggable={false} className={`absolute top-0 h-full w-1/2 object-cover ${i ? 'left-1/2' : 'left-0'}`} style={{ objectPosition: p.at }} />
        ))}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0b2a4a]/85 to-transparent" />
        <div className="absolute inset-y-0 left-1/2 w-[6px] -translate-x-1/2 bg-white" />
        <h1 className="m-0">
          {word(first, first === left ? 'left' : 'right')}{' '}
          {word(second, second === left ? 'left' : 'right')}
        </h1>
        <div className="absolute left-[2.2%] top-[4.5%] rounded-full bg-[#0b2a4a]/80 px-[1.3em] py-[0.45em] font-black uppercase tracking-[0.16em] text-white text-[clamp(0.7rem,1.25vw,1.5rem)] short:!text-[0.65rem]" dir={lang === 'he' ? 'rtl' : undefined}>
          {t(lang, 'Year 7 Science · 6.1', 'Sciences 7e année · 6.1', 'מדעים · Year 7 · 6.1')}
        </div>
      </div>

      <div className="shrink-0 px-[4%] py-[2.2vh] short:!py-1.5">
        <div className="mx-auto max-w-[1500px] rounded-3xl bg-white px-[2.4vw] py-[2.1vh] text-start shadow-xl short:!rounded-xl short:!py-1.5">
          <div className="flex items-center gap-2 font-black uppercase tracking-[0.14em] text-[#1a5fa8] text-[clamp(0.75rem,1.2vw,1.45rem)]">
            <Pencil className="h-[1.2em] w-[1.2em]" strokeWidth={3} />
            {t(lang, 'Starter · write or draw', 'Pour commencer · écris ou dessine', 'משימת פתיחה · כתבו או ציירו')}
          </div>
          <div className="mt-[0.5vh] font-black leading-tight text-slate-900 text-[clamp(1.25rem,3.35vw,4.1rem)] short:!text-xl">
            {t(lang, 'Why is sound called a “wave”?', 'Pourquoi appelle-t-on le son une « onde » ?', 'למה קוראים לקול "גל"?')}
          </div>
          <div className="mt-[0.5vh] font-bold leading-snug text-slate-700 text-[clamp(1rem,2.15vw,2.6rem)] short:!text-base">
            {t(
              lang,
              'What exactly is a sound wave? Write one or two sentences, or draw it.',
              'Une onde sonore, c’est quoi exactement ? Écris une ou deux phrases, ou dessine-la.',
              'מהו בדיוק גל קול? כתבו משפט או שניים, או ציירו אותו.',
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
