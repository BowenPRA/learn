// content/y7-science/U06_4/asks.jsx
// The book's questions 1 to 4 (slide 24, all on page 220): the topic, what to write, and each answer
// beside its own question. The questions themselves are in the book, not here.
import { useState } from 'react'
import { Answer } from '../../../src/components/Answers.jsx'
import { t, pick3 } from './words.js'

const size = (big) => (big ? 'text-[clamp(1.1rem,min(2.2vw,3.9vh),2.8rem)]' : 'text-[clamp(1rem,min(1.9vw,3.1vh),1.8rem)]')
const words = (s) => s.split('**').map((p, i) => (i % 2 ? <span key={i} className="text-[#c25e12] dark:text-[#ffb46b]">{p}</span> : p))
const BOOK = [
  { topic: ['How plates move', 'Comment les plaques bougent', 'איך הלוחות זזים'], write: ['Write the letter.', 'Écris la lettre.', 'כתבו את האות.'], a: ['B', 'B', 'תשובה B'], why: ['together, apart or past each other', 'elles se poussent, s’écartent ou glissent', 'זה אל זה, זה מזה או זה לצד זה'] },
  { topic: ['How fold mountains are made', 'Comment naissent les montagnes plissées', 'איך נוצרים הרי קמט'], write: ['Use **push** and **fold**.', 'Utilise **push** (pousser) et **fold** (plier).', 'השתמשו ב-**push** (לדחוף) וב-**fold** (להתקמט).'], a: ['Two plates push together', 'Deux plaques se poussent', 'שני לוחות נדחפים זה אל זה'], why: ['The rocks have less room, so they fold upwards.', 'Les roches ont moins de place, alors elles se plient vers le haut.', 'לסלעים יש פחות מקום, אז הם מתקמטים למעלה.'] },
  { topic: ['The size of an earthquake', 'La taille d’un tremblement de terre', 'הגודל של רעידת אדמה'], write: ['Write the letter.', 'Écris la lettre.', 'כתבו את האות.'], a: ['C: magnitude', 'C : magnitude', 'תשובה C: magnitude'], why: ['a bigger number, a bigger earthquake', 'plus le nombre est grand, plus il est fort', 'מספר גדול יותר, רעידה גדולה יותר'] },
  { topic: ['Why the ground shakes', 'Pourquoi le sol tremble', 'למה האדמה רועדת'], write: ['Use **stick**, **pressure** and **suddenly**.', 'Utilise **stick** (se bloquer), **pressure** (pression) et **suddenly** (soudain).', 'השתמשו ב-**stick** (להיתקע), **pressure** (לחץ) ו-**suddenly** (פתאום).'], a: ['The plates stick. The pressure grows.', 'Les plaques se bloquent. La pression monte.', 'הלוחות נתקעים. הלחץ עולה.'], why: ['Then they move suddenly.', 'Puis elles bougent soudain.', 'ואז הם זזים פתאום.'] },
]
export function BookQuestions({ lang = 'en', isDisplayMode: big = false }) {
  const [open, setOpen] = useState([])
  const flip = (k) => setOpen((o) => (o.includes(k) ? o.filter((v) => v !== k) : [...o, k]))
  return (
    <div dir={lang === 'he' ? 'rtl' : undefined} className="grid h-full w-full min-w-0 select-none grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] grid-rows-4 gap-x-[2%] gap-y-[2.4%]">
      {BOOK.map((q, i) => (
        <div key={i} className="contents">
          <div className={`flex min-h-0 items-center gap-[0.6em] text-balance font-black leading-tight text-slate-900 dark:text-white ${size(big)} short:!text-sm max-sm:!text-base`}>
            <span className="flex aspect-square w-[1.7em] shrink-0 items-center justify-center rounded-full bg-[#5c2483] text-white">{i + 1}</span>
            <span><span className="block">{pick3(lang, q.topic)}</span><span className="block text-[0.86em] font-bold text-slate-700 dark:text-slate-200">{words(pick3(lang, q.write))}</span></span>
          </div>
          <Answer open={open.includes(i)} onToggle={() => flip(i)} label="" phone={t(lang, `Answer ${i + 1}`, `Réponse ${i + 1}`, `תשובה ${i + 1}`)} lang={lang} big={big} small className="h-full min-h-0 !py-0 short:[&>span]:!text-sm max-sm:[&>span]:!text-base" why={pick3(lang, q.why)}>{pick3(lang, q.a)}</Answer>
        </div>
      ))}
    </div>
  )
}
