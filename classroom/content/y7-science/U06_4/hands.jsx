// content/y7-science/U06_4/hands.jsx
// YOUR HANDS ARE PLATES (slide 5): two flat hands on the desk, three ways. The class does each one
// slowly, then opens its answer: what the hands did is what the rock does on slide 6.
import { useState } from 'react'
import { t } from './words.js'
import { hands } from './art.js'
import { Trio } from './parts.jsx'

const Hands = ({ kind }) => <svg viewBox="-205 -140 410 270" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true" dangerouslySetInnerHTML={{ __html: hands(kind, 0, kind === 'past' ? -8 : 0, 1) }} />

export function HandPlates({ lang = 'en', isDisplayMode: big = false }) {
  const [open, setOpen] = useState([])
  const flip = (i) => setOpen((o) => (o.includes(i) ? o.filter((v) => v !== i) : [...o, i]))
  const items = [
    { pic: <Hands kind="together" />, name: t(lang, 'Push together', 'Pousse', 'דוחפים זו אל זו'), a: t(lang, 'One goes up', 'L’une monte', 'אחת עולה'), why: t(lang, 'or your skin folds', 'ou ta peau se plie', 'או שהעור מתקמט') },
    { pic: <Hands kind="apart" />, name: t(lang, 'Pull apart', 'Écarte', 'מרחיקים זו מזו'), a: t(lang, 'A gap opens', 'Un trou s’ouvre', 'נפתח רווח') },
    { pic: <Hands kind="past" />, name: t(lang, 'Slide past', 'Fais glisser', 'מחליקים זו לצד זו'), a: t(lang, 'They stick, then jump', 'Ça bloque, puis ça saute', 'נתקעות, ואז קופצות') },
  ]
  return (
    <div className="flex h-full w-full select-none flex-col gap-[2.4%]">
      <div dir={lang === 'he' ? 'rtl' : undefined} className={`shrink-0 text-center font-black leading-tight text-slate-900 dark:text-white ${big ? 'text-[clamp(1.2rem,min(2.6vw,4.6vh),3.3rem)]' : 'text-[clamp(1.1rem,min(2.1vw,3.4vh),1.9rem)]'} short:!text-base`}>{t(lang, 'Press down and move slowly. What happens?', 'Appuie et bouge lentement. Que se passe-t-il ?', 'לחצו והזיזו לאט. מה קורה?')}</div>
      <div className="min-h-0 flex-1"><Trio items={items} open={open} flip={flip} lang={lang} big={big} /></div>
    </div>
  )
}
