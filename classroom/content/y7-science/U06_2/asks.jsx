// content/y7-science/U06_2/asks.jsx
// Two questions that answer themselves in place, the way of 6.1 (U06_1/asks.jsx):
//
//   EchoAgain      slide 6, back to the starter: two sentences with a word missing in each
//   BookQuestions  slide 21: the book's questions 1 to 5, each answer beside its own
import { useState } from 'react'
import { Answer, Blank } from '../../../src/components/Answers.jsx'
import { t, pick3 } from './words.js'
import { SHADOW } from './look.js'
import cavePersonPic from './images/cave-person.jpg'

export function EchoAgain({ lang = 'en', isDisplayMode: big = false }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const [open, setOpen] = useState([false, false])
  const flip = (k) => setOpen((o) => o.map((v, n) => (n === k ? !v : v)))
  return (
    <div className="absolute inset-0 flex select-none flex-col bg-white dark:bg-slate-800">
      <div className="relative min-h-0 flex-1 overflow-hidden">
      <img src={cavePersonPic} alt={t(lang, 'A tiny person on a rock in a huge cave', 'Une personne minuscule sur un rocher dans une grotte immense', 'אדם קטנטן על סלע במערה ענקית')} draggable={false} className="h-full w-full object-cover" style={{ objectPosition: '58% 74%' }} />
      <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/80 to-transparent px-[4%] pb-[8%] pt-[2.5%] text-center">
        <span dir={rtl} className={`font-black text-white ${big ? 'text-[clamp(1rem,1.8vw,2.3rem)]' : 'text-lg'} short:!text-sm`} style={SHADOW}>{t(lang, 'Sơn Đoòng, Vietnam. Can you see the person?', 'Sơn Đoòng, Vietnam. Vois-tu la personne ?', 'סון דונג, וייטנאם. רואים את האדם?')}</span>
      </div>
      </div>
      <div dir={rtl} data-card className={`shrink-0 bg-white px-[3%] py-[2%] text-center font-black leading-[1.35] text-slate-900 ${big ? 'text-[clamp(1.1rem,min(2.3vw,4.1vh),2.9rem)]' : 'text-[clamp(1rem,min(1.9vw,3.1vh),1.7rem)]'} short:!text-base`}>
        <div className="mb-[0.35em] leading-tight text-[#5c2483]">{t(lang, 'You shout in a cave. Why do you hear your voice again?', 'Tu cries dans une grotte. Pourquoi entends-tu encore ta voix ?', 'צעקתם במערה. למה אתם שומעים שוב את הקול שלכם?')}</div>
        <div>
          {t(lang, 'The sound is', 'Le son est', 'הקול')} <Blank open={open[0]} onToggle={() => flip(0)} lang={lang} phone={t(lang, 'First answer', 'Première réponse', 'תשובה ראשונה')}>{t(lang, 'reflected', 'réfléchi', 'מוחזר')}</Blank> {t(lang, 'from the rock.', 'par la roche.', 'מהסלע.')}
        </div>
        <div className="mt-[0.2em]">
          {t(lang, 'You hear the', 'Tu entends', 'אתם שומעים את')} <Blank open={open[1]} onToggle={() => flip(1)} lang={lang} phone={t(lang, 'Second answer', 'Deuxième réponse', 'תשובה שנייה')}>{t(lang, 'echo', 'l’écho', 'ההד')}</Blank>.
        </div>
      </div>
    </div>
  )
}

const LETTER = ['Write the letter.', 'Écris la lettre.', 'כתבו את האות.']
const BOOK = [
  { ask: LETTER, a: ['C', 'C', 'C'] },
  { ask: LETTER, a: ['B', 'B', 'B'] },
  { ask: ['Write one sentence. Look at the **walls** in the two pictures.', 'Écris une phrase. Regarde les **murs** des deux images.', 'כתבו משפט אחד. הסתכלו על **הקירות** בשתי התמונות.'], a: ['Large, flat walls', 'De grands murs plats', 'קירות גדולים ושטוחים'], why: ['Theatre A has them, so it has echoes.', 'Le théâtre A en a : il y a donc des échos.', 'באולם A יש כאלה, ולכן יש בו הדים.'] },
  { ask: LETTER, a: ['C', 'C', 'C'] },
  { ask: ['Finished? Page 207.', 'Tu as fini ? Page 207.', 'סיימתם? עמוד 207.'], a: ['150 metres', '150 mètres', '150 מטר'] },
]
export function BookQuestions({ lang = 'en', isDisplayMode: big = false }) {
  const [open, setOpen] = useState([])
  const flip = (k) => setOpen((o) => (o.includes(k) ? o.filter((v) => v !== k) : [...o, k]))
  const words = (s) => s.split('**').map((p, i) => (i % 2 ? <span key={i} className="text-[#c25e12] dark:text-[#ffb46b]">{p}</span> : p))
  return (
    <div dir={lang === 'he' ? 'rtl' : undefined} className="grid h-full w-full select-none grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-x-[2%] gap-y-[1.6%]" style={{ gridTemplateRows: 'repeat(2, minmax(0, 1fr)) minmax(0, 1.35fr) repeat(2, minmax(0, 1fr))' }}>
      {BOOK.map((k, i) => (
        <div key={i} className="contents">
          <div className={`flex min-h-0 items-center gap-[0.7em] text-balance font-black leading-tight text-slate-900 dark:text-white ${big ? 'text-[clamp(1.1rem,min(2.3vw,4.1vh),2.9rem)]' : 'text-[clamp(1rem,min(2vw,3.2vh),1.8rem)]'} short:!text-base`}>
            <span className="flex aspect-square w-[1.7em] shrink-0 items-center justify-center rounded-full bg-[#5c2483] text-white">{i + 1}</span>
            <span>{words(pick3(lang, k.ask))}</span>
          </div>
          <Answer open={open.includes(i)} onToggle={() => flip(i)} label="" phone={t(lang, `Answer ${i + 1}`, `Réponse ${i + 1}`, `תשובה ${i + 1}`)} lang={lang} big={big} className="h-full min-h-0 !py-0" why={k.why && pick3(lang, k.why)}>
            {pick3(lang, k.a)}
          </Answer>
        </div>
      ))}
    </div>
  )
}
