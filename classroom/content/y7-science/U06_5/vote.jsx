// content/y7-science/U06_5/vote.jsx
// CAN IT HIDE THE SUN? (slide 6), a full page: the edge of the Sun and the Moon side by side at the
// same scale, 400 to 1. The class votes with one hand; slide 7 answers.
import { Hand } from 'lucide-react'
import { Page, Heading, Card, Foot } from '../U06_2/page.jsx'
import { Pic } from '../U06_3/parts.jsx'
import { stars } from './art.js'
import { t } from './words.js'
import { Sun } from './space.jsx'
import { Word } from './parts.jsx'

const D = 9 // the Moon's width in the picture; the Sun's is 400 times that
const R = (D * 400) / 2, EDGE = 520
const STARS = stars(0, 0, 1366, 768, 90)

export function CanItHide({ lang = 'en' }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  return (
    <Page className="bg-black">
      <svg viewBox="0 0 1366 768" className="absolute inset-0 h-full w-full max-sm:hidden" preserveAspectRatio="xMinYMid slice" role="img" aria-label={t(lang, 'The edge of the Sun, and beside it the Moon: a small dot', 'Le bord du Soleil et, à côté, la Lune : un petit point', 'קצה השמש, ולידה הירח: נקודה קטנה')}>
        <Pic svg={STARS} />
        <Sun x={EDGE - R} y={384} r={R} glow={1.09} tx={250} size={64} lang={lang} name={t(lang, 'the Sun', 'le Soleil', 'השמש')} />
        <circle cx="700" cy="300" r={D / 2} fill="#e8ebf0" />
        <path d="M 792 224 L 714 288" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" /><path d="M 712 290 l 20 -5 l -11 -13 Z" fill="#ffffff" stroke="#ffffff" strokeWidth="3" strokeLinejoin="round" />
        <Word lang={lang} x={802} y={222} size={46} anchor={lang === 'he' ? 'end' : 'start'} edge="#0a0a0a">{t(lang, 'the Moon', 'la Lune', 'הירח')}</Word>
      </svg>
      <svg viewBox="0 0 390 660" className="absolute inset-0 h-full w-full sm:hidden" preserveAspectRatio="xMinYMid slice" aria-hidden="true">
        <Sun x={150 - 800} y={300} r={800} glow={1.05} tx={70} size={30} lang={lang} name={t(lang, 'the Sun', 'le Soleil', 'השמש')} />
        <circle cx="212" cy="262" r="2" fill="#e8ebf0" /><path d="M 240 222 L 217 255" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
        <Word lang={lang} x={264} y={210} size={24} anchor="middle" edge="#0a0a0a">{t(lang, 'the Moon', 'la Lune', 'הירח')}</Word>
      </svg>
      <Heading lang={lang} eyebrow={t(lang, 'True sizes, side by side · vote with one hand', 'À l’échelle, côte à côte · vote avec une main', 'בגודל אמיתי, זה ליד זה · הצביעו ביד אחת')} title={t(lang, 'Can It Hide the Sun?', 'Peut-elle cacher le Soleil ?', 'הוא יכול להסתיר את השמש?')} />
      <div className="absolute right-[3.4%] top-[42%] flex w-[27%] flex-col gap-[2vh] max-sm:top-[46%] max-sm:w-[54%]">
        {[[t(lang, 'Yes', 'Oui', 'כן'), t(lang, 'left hand up', 'main gauche levée', 'יד שמאל למעלה')], [t(lang, 'No', 'Non', 'לא'), t(lang, 'right hand up', 'main droite levée', 'יד ימין למעלה')]].map(([word, how], i) => (
          <div key={word} className="flex items-center gap-[0.55em] rounded-3xl bg-white/95 px-[0.7em] py-[0.28em] font-black text-slate-900 shadow-2xl text-[clamp(1.3rem,min(2.9vw,5vh),3.7rem)] short:!text-lg">
            <span className="flex aspect-square w-[1.45em] shrink-0 items-center justify-center rounded-full bg-[#5c2483] text-white">{'AB'[i]}</span>
            <Hand className={`h-[1.3em] w-[1.3em] shrink-0 text-[#5c2483] ${i ? '' : '-scale-x-100'}`} strokeWidth={2.4} aria-hidden="true" />
            <span dir={rtl} className="leading-[1.05]"><span className="block">{word}</span><span className="block text-[0.46em] font-bold text-slate-600">{how}</span></span>
          </div>
        ))}
      </div>
      <Foot><Card lang={lang}>{t(lang, 'The Sun is about 400 times wider than the Moon. Can the Moon hide all of it?', 'Le Soleil est environ 400 fois plus large que la Lune. Peut-elle le cacher tout entier ?', 'השמש רחבה מהירח בערך פי 400. האם הירח יכול להסתיר את כולה?')}</Card></Foot>
    </Page>
  )
}
