// content/y7-science/U06_5/asks.jsx
// Questions that answer themselves in place, the way of 6.1:
//   NeverLook      slide 14, a full page: which glasses are safe? A cross and a tick on two pairs
//   BookQuestions  slide 19: page 226, questions 1 to 4. What each is about, never its own words
//   SolarLunar     slide 20: solar beside lunar. Both answers of a row open together
import { useState } from 'react'
import { Answer, Choice } from '../../../src/components/Answers.jsx'
import { useChoice } from '../../../src/lib/answers.js'
import { Page, Heading, Card, Foot, Again } from '../U06_2/page.jsx'
import { t, pick3 } from './words.js'
import glassesPic from './images/eclipse-glasses.jpg'
import solarPic from './images/total-solar.jpg'
import lunarPic from './images/lunar-total.jpg'

const size = (big) => (big ? 'text-[clamp(1.1rem,min(2.3vw,4.1vh),2.9rem)]' : 'text-[clamp(1rem,min(1.9vw,3.1vh),1.8rem)]')
const words = (s) => s.split('**').map((p, i) => (i % 2 ? <span key={i} className="text-[#c25e12] dark:text-[#ffb46b]">{p}</span> : p))
const useSlots = () => {
  const [open, setOpen] = useState([])
  return [open, (k) => setOpen((o) => (o.includes(k) ? o.filter((v) => v !== k) : [...o, k]))]
}

// ── 14. Never look at the Sun ──────────────────────────────────────────────
const SHADES = <g stroke="#15171d" strokeLinejoin="round"><path d="M 14 26 L 4 20 M 186 26 L 196 20" strokeWidth="8" strokeLinecap="round" /><path d="M 88 32 Q 100 24 112 32" fill="none" strokeWidth="8" /><path d="M 14 24 H 88 V 42 Q 84 74 50 74 Q 16 74 14 42 Z M 112 24 H 186 V 42 Q 184 74 150 74 Q 116 74 112 42 Z" fill="#39424f" strokeWidth="6" /><path d="M 28 36 L 44 62 M 126 36 L 142 62" stroke="#7d8896" strokeWidth="6" strokeLinecap="round" /></g>
const CARD = <g stroke="#15171d" strokeWidth="4" strokeLinejoin="round"><path d="M 8 14 H 192 L 197 70 Q 150 86 116 70 Q 100 46 84 70 Q 50 86 3 70 Z" fill="#d63b2f" /><rect x="24" y="28" width="58" height="34" rx="5" fill="#0b0c10" /><rect x="118" y="28" width="58" height="34" rx="5" fill="#0b0c10" /></g>

export function NeverLook({ lang = 'en' }) {
  const q = useChoice(1), rtl = lang === 'he' ? 'rtl' : undefined
  return (
    <Page photo={glassesPic} at="38% 40%" shade="bg-gradient-to-b from-black/75 via-black/5 to-black/60" alt={t(lang, 'Five astronauts in the space station, all with eclipse glasses on', 'Cinq astronautes dans la station spatiale, avec des lunettes d’éclipse', 'חמישה אסטרונאוטים בתחנת החלל, כולם עם משקפי ליקוי')}>
      <Heading lang={lang} eyebrow={t(lang, 'Safety · page 225', 'Sécurité · page 225', 'בטיחות · עמוד 225')} title={t(lang, 'Never Look at the Sun', 'Ne regarde jamais le Soleil', 'לעולם אל תסתכלו על השמש')} />
      <div className="absolute right-[3.4%] top-[20%] grid h-[52%] w-[27%] grid-rows-2 gap-[2.2vh] max-sm:left-[3.4%] max-sm:top-[17%] max-sm:h-[24%] max-sm:w-auto max-sm:grid-cols-2 max-sm:grid-rows-1">
        {[[t(lang, 'sunglasses', 'lunettes de soleil', 'משקפי שמש'), SHADES], [t(lang, 'eclipse glasses', 'lunettes d’éclipse', 'משקפי ליקוי'), CARD]].map(([name, pic], i) => (
          <Choice key={name} big letter={'AB'[i]} state={q.open && i === 0 ? 'wrong' : q.state(i)} onClick={() => q.pick(i)} className={`flex flex-col items-center justify-center shadow-2xl ${q.open && i === 0 ? '!opacity-95' : ''}`}>
            <svg viewBox="0 0 200 90" className="min-h-0 w-[74%] flex-1" aria-hidden="true">{pic}</svg>
            <span dir={rtl} className="pb-[0.35em] text-center leading-tight text-[clamp(1rem,min(2.1vw,3.6vh),2.6rem)] short:!text-sm">{name}</span>
          </Choice>
        ))}
      </div>
      <Foot again={<Again lang={lang} dark onClick={q.toggle} disabled={!q.open} />}>
        <div className="flex w-[58vw] max-w-full flex-col gap-[clamp(0.25rem,1vh,0.7rem)] max-sm:!w-full">
          <Card lang={lang}>{t(lang, 'Even in an eclipse, the Sun can damage your eyes for ever. Which glasses are safe?', 'Même pendant une éclipse, le Soleil peut abîmer tes yeux pour toujours. Quelles lunettes sont sûres ?', 'גם בזמן ליקוי, השמש יכולה לפגוע בעיניים לתמיד. אילו משקפיים בטוחים?')}</Card>
          <Answer open={q.open} onToggle={q.toggle} lang={lang} big small why={t(lang, 'Sunglasses are not dark enough.', 'Les lunettes de soleil ne sont pas assez sombres.', 'משקפי שמש לא כהים מספיק.')}>{t(lang, 'B: only eclipse glasses', 'B : seulement les lunettes d’éclipse', 'תשובה B: רק משקפי ליקוי')}</Answer>
        </div>
      </Foot>
    </Page>
  )
}

// ── 19. The book's questions 1 to 4 ────────────────────────────────────────
const BOOK = [
  { ask: ['**A solar eclipse.** Write the letter.', '**L’éclipse de Soleil.** Écris la lettre.', '**ליקוי חמה.** כתבו את האות.'], a: ['C', 'C', 'C'], why: ['The Moon is in the middle.', 'La Lune est au milieu.', 'הירח באמצע.'] },
  { ask: ['**A lunar eclipse.** Write the letter.', '**L’éclipse de Lune.** Écris la lettre.', '**ליקוי ירח.** כתבו את האות.'], a: ['B', 'B', 'B'], why: ['The Earth is in the middle.', 'La Terre est au milieu.', 'כדור הארץ באמצע.'] },
  { ask: ['**Why in the day?** Write one sentence with “between”.', '**Pourquoi le jour ?** Écris une phrase avec « between ».', '**למה ביום?** כתבו משפט אחד עם המילה between.'], a: ['The Moon is between us and the Sun', 'La Lune est entre nous et le Soleil', 'הירח בינינו לבין השמש'], why: ['We see the Sun only in the day.', 'On voit le Soleil seulement le jour.', 'רואים את השמש רק ביום.'] },
  { ask: ['**Day or night?** Write “true” or “false”, and why.', '**Jour ou nuit ?** Écris « true » ou « false », et pourquoi.', '**יום או לילה?** כתבו true או false, ולמה.'], a: ['False', 'Faux (false)', 'לא נכון (false)'], why: ['The red Moon is behind the Earth, on the night side.', 'La Lune rouge est derrière la Terre, du côté de la nuit.', 'הירח האדום מאחורי כדור הארץ, בצד של הלילה.'] },
]
export function BookQuestions({ lang = 'en', isDisplayMode: big = false }) {
  const [open, flip] = useSlots()
  return (
    <div dir={lang === 'he' ? 'rtl' : undefined} className="grid h-full w-full min-w-0 select-none grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] grid-rows-4 gap-x-[2%] gap-y-[2.4%]">
      {BOOK.map((k, i) => (
        <div key={i} className="contents">
          <div className={`flex min-h-0 items-center gap-[0.6em] text-balance font-black leading-tight text-slate-900 dark:text-white ${size(big)} short:!text-sm`}>
            <span className="flex aspect-square w-[1.7em] shrink-0 items-center justify-center rounded-full bg-[#5c2483] text-white">{i + 1}</span><span>{words(pick3(lang, k.ask))}</span>
          </div>
          <Answer open={open.includes(i)} onToggle={() => flip(i)} label="" phone={t(lang, `Answer ${i + 1}`, `Réponse ${i + 1}`, `תשובה ${i + 1}`)} lang={lang} big={big} small className="h-full min-h-0 !py-0 short:[&>span]:!text-sm" why={pick3(lang, k.why)}>{pick3(lang, k.a)}</Answer>
        </div>
      ))}
    </div>
  )
}

// ── 20. Solar beside lunar ─────────────────────────────────────────────────
const ROWS = [
  [['What is in the middle?', 'Qu’y a-t-il au milieu ?', 'מה באמצע?'], ['the Moon', 'la Lune', 'הירח'], ['the Earth', 'la Terre', 'כדור הארץ']],
  [['Day or night?', 'Le jour ou la nuit ?', 'יום או לילה?'], ['day', 'le jour', 'יום'], ['night', 'la nuit', 'לילה']],
  [['Where does the shadow fall?', 'Où tombe l’ombre ?', 'איפה נופל הצל?'], ['on the Earth', 'sur la Terre', 'על כדור הארץ'], ['on the Moon', 'sur la Lune', 'על הירח']],
  [['Is it safe to look at?', 'Peut-on regarder sans danger ?', 'בטוח להסתכל?'], ['only with eclipse glasses', 'avec des lunettes d’éclipse', 'רק עם משקפי ליקוי'], ['yes, always', 'oui, toujours', 'כן, תמיד']],
]
const COLS = [
  { pic: solarPic, name: ['Solar', 'Solaire', 'ליקוי חמה'] },
  { pic: lunarPic, name: ['Lunar', 'Lunaire', 'ליקוי ירח'] },
]
export function SolarLunar({ lang = 'en', isDisplayMode: big = false }) {
  const [open, flip] = useSlots()
  const L = (three) => pick3(lang, three)
  return (
    <div dir={lang === 'he' ? 'rtl' : undefined} className="grid h-full w-full min-w-0 select-none grid-cols-[minmax(0,1.02fr)_minmax(0,1fr)_minmax(0,1fr)] gap-x-[1.4%] gap-y-[2%]" style={{ gridTemplateRows: 'minmax(0,1.35fr) repeat(4, minmax(0,1fr))' }}>
      <span />
      {COLS.map((c) => (
        <div key={c.name[0]} className="relative min-h-0 overflow-hidden rounded-2xl bg-black">
          <img src={c.pic} alt="" draggable={false} className="absolute left-0 top-1/2 aspect-square h-[128%] max-w-none -translate-y-1/2 max-sm:opacity-60" />
          <span className={`absolute inset-y-0 right-0 flex w-[62%] items-center justify-center font-black text-white ${big ? 'text-[clamp(1.4rem,min(3.4vw,6vh),4.4rem)]' : 'text-[clamp(1.2rem,min(2.8vw,4.6vh),2.6rem)]'} max-sm:w-full short:!text-lg`}>{L(c.name)}</span>
        </div>
      ))}
      {ROWS.map(([q, ...cells], r) => (
        <div key={r} className="contents">
          <div className={`flex min-h-0 items-center text-balance font-black leading-tight text-slate-900 dark:text-white ${size(big)} max-sm:!text-sm short:!text-sm`}>{L(q)}</div>
          {cells.map((c, i) => <Answer key={i} open={open.includes(r)} onToggle={() => flip(r)} label="" phone={`${L(q)} ${L(COLS[i].name)}`} lang={lang} big={big} small className="h-full min-h-0 !py-0 max-sm:[&>span]:!text-sm short:[&>span]:!text-sm">{L(c)}</Answer>)}
        </div>
      ))}
    </div>
  )
}
