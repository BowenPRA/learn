// content/y7-science/U06_2/photos.jsx
// The full-page photo slides:
//
//   BestEcho      four photos, A to D: which gives the best echo in a room?
//   CanyonWall    how far away is the canyon wall? The trumpet's real echo took 1.5
//                 seconds (measured from the film: he stops at 32.9 s, the echo at 34.4)
//   Pictures      two pictures made with echoes: a sunken ship, a baby before it is born
//   TwoMoths      the exit question
import { useState } from 'react'
import { HelpCircle, Calculator, ChevronRight, RotateCcw } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { FONT, arrow } from './art.js'
import { t, say, pick3 } from './words.js'
import { Page, Heading, Card, Foot } from './page.jsx'
import { SHADOW, OUT, BACK } from './look.js'
import curtainPic from './images/curtain.jpg'
import glassPic from './images/glass.jpg'
import carpetPic from './images/carpet.jpg'
import blanketPic from './images/blanket.jpg'
import canyonPic from './images/canyon.jpg'
import shipPic from './images/ship-sonar.jpg'
import babyPic from './images/baby-scan.jpg'
import batPic from './images/bat.jpg'
import mothPic from './images/moth.webp'

const THINGS = [
  { src: curtainPic, name: ['soft curtains', 'des rideaux doux', 'וילונות רכים'] },
  { src: carpetPic, name: ['a thick carpet', 'un tapis épais', 'שטיח עבה'] },
  { src: glassPic, name: ['a glass window', 'une fenêtre en verre', 'חלון זכוכית'], yes: true },
  { src: blanketPic, name: ['a wool blanket', 'une couverture en laine', 'שמיכת צמר'] },
]

export function BestEcho({ lang = 'en' }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const [told, setTold] = useState(false)
  return (
    <Page className="bg-[#07111c]">
      <div className="absolute inset-x-0 bottom-[16%] top-0 grid grid-cols-2 grid-rows-2 gap-1.5">
        {THINGS.map((x, i) => (
          <div key={x.src} className="relative min-h-0 overflow-hidden">
            <img src={x.src} alt={pick3(lang, x.name)} draggable={false} className="h-full w-full object-cover transition-opacity duration-500" style={{ opacity: told && !x.yes ? 0.28 : 1 }} />
            {told && x.yes && <div className="absolute inset-0 border-[12px] border-[#7ed957]" />}
            <div className={`absolute flex items-center gap-[0.5em] rounded-full bg-black/75 py-[0.2em] pe-[0.9em] ps-[0.25em] font-black text-white text-[clamp(1.2rem,2.5vw,3.1rem)] bottom-[7%] left-[3%] short:!text-lg`}>
              <span className="flex aspect-square w-[1.6em] items-center justify-center rounded-full bg-white text-[#5c2483]">{'ABCD'[i]}</span>
              <span dir={rtl}>{pick3(lang, x.name)}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 flex h-[16%] items-center justify-between gap-4 bg-white px-[3.4%]">
        <h2 dir={rtl} className={`min-w-0 flex-1 font-black leading-tight text-[clamp(1.3rem,3vw,3.7rem)] short:!text-xl ${told ? 'text-[#386a1a]' : 'text-slate-900'}`}>
          {told
            ? t(lang, 'C. Glass is large, smooth and flat. The others are soft.', 'C. Le verre est grand, lisse et plat. Les autres sont mous.', 'C. הזכוכית גדולה, חלקה ושטוחה. האחרים רכים.')
            : t(lang, 'Which gives the best echo in a room?', 'Lequel donne le meilleur écho dans une pièce ?', 'מה נותן את ההד הכי טוב בחדר?')}
        </h2>
        {!told && <Btn big tone="purple" icon={HelpCircle} onClick={() => setTold(true)}>{say(lang, t(lang, 'Answer', 'Réponse', 'תשובה'))}</Btn>}
      </div>
    </Page>
  )
}

export function CanyonWall({ lang = 'en' }) {
  const [step, setStep] = useState(0)
  const lines = [
    { sum: ['The echo took 1.5 seconds.', 'L’écho a mis 1,5 seconde.', 'ההד לקח 1.5 שניות.'], words: ['Sound goes 343 metres in 1 second.', 'Le son fait 343 mètres en 1 seconde.', 'הקול עובר 343 מטר בשנייה.'] },
    { sum: '343 × 1.5 = 514.5 m', words: ['That is there and back.', 'C’est l’aller et le retour.', 'זה הלוך וחזור.'] },
    { sum: '514.5 ÷ 2 ≈ 257 m', words: ['The wall is about 260 metres away.', 'La paroi est à environ 260 mètres.', 'הקיר נמצא במרחק של בערך 260 מטר.'] },
  ]
  return (
    <Page photo={canyonPic} at="50% 60%" shade="bg-gradient-to-b from-black/60 via-transparent to-black/45" alt={t(lang, 'A visitor sits at the edge of a canyon and looks at the wall of rock on the other side', 'Une visiteuse est assise au bord d’un canyon et regarde la paroi en face', 'מטיילת יושבת על שפת קניון ומסתכלת על קיר הסלע שממול')}>
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <g dangerouslySetInnerHTML={{ __html: arrow(1040, 520, 640, 300, OUT, 10, 34) }} />
        {step >= 1 && <g dangerouslySetInnerHTML={{ __html: arrow(600, 348, 1000, 568, BACK, 20, 52) }} />}
        <text x="872" y="352" fontFamily={FONT} fontSize="42" fontWeight="bold" fill={OUT} stroke="#07111c" strokeWidth="10" paintOrder="stroke" textAnchor="start">{t(lang, 'there', 'aller', 'הלוך')}</text>
        {step >= 1 && <text x="730" y="532" fontFamily={FONT} fontSize="42" fontWeight="bold" fill={BACK} stroke="#07111c" strokeWidth="10" paintOrder="stroke" textAnchor="end">{t(lang, 'and back', 'et retour', 'וחזור')}</text>}
      </svg>
      <Heading lang={lang} eyebrow={t(lang, 'Whiteboards · the trumpet’s real echo', 'Ardoises · le vrai écho de la trompette', 'לוחות מחיקים · ההד האמיתי של החצוצרה')} title={t(lang, 'How Far Is the Canyon Wall?', 'À quelle distance est la paroi ?', 'כמה רחוק קיר הקניון?')} />
      <Foot
        buttons={(
          <>
            {step === 0 && <Btn big tone="purple" icon={Calculator} onClick={() => setStep(1)}>{say(lang, t(lang, 'How far?', 'Quelle distance ?', 'כמה רחוק?'))}</Btn>}
            {step === 1 && <Btn big tone="orange" icon={ChevronRight} onClick={() => setStep(2)}>{say(lang, t(lang, 'And the wall?', 'Et la paroi ?', 'והקיר?'))}</Btn>}
            {step === 2 && <Btn big tone="slate" icon={RotateCcw} onClick={() => setStep(0)}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מהתחלה'))}</Btn>}
          </>
        )}
      >
        <Card lang={lang}>
          {step === 0
            ? <div className="text-[#c25e12] text-[1.15em]">{pick3(lang, lines[0].sum)}</div>
            : <div dir="ltr" className={`text-[#c25e12] text-[1.35em] ${lang === 'he' ? 'text-right' : ''}`}>{lines[step].sum}</div>}
          <div>{pick3(lang, lines[step].words)}</div>
        </Card>
      </Foot>
    </Page>
  )
}

export function Pictures({ lang = 'en' }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const [open, setOpen] = useState(0)
  const two = [
    { src: shipPic, at: '50% 0%', from: ['from a boat', 'depuis un bateau', 'מסירה'], what: ['a ship on the sea floor, and its shadow', 'un bateau au fond de l’eau, et son ombre', 'ספינה על קרקעית הים, והצל שלה'] },
    { src: babyPic, at: '30% 50%', from: ['from a hospital', 'depuis un hôpital', 'מבית חולים'], what: ['a baby, before it is born', 'un bébé, avant sa naissance', 'תינוק, לפני שנולד'] },
  ]
  return (
    <Page className="bg-black">
      <div className="absolute inset-x-0 bottom-0 top-[19%] grid grid-cols-2 gap-1.5">
        {two.map((p, i) => (
          <div key={p.src} className="relative min-h-0 overflow-hidden">
            <img src={p.src} alt={pick3(lang, p.from)} draggable={false} className="h-full w-full object-cover" style={{ objectPosition: p.at }} />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent via-60% to-black/60" />
            <div className="absolute inset-x-[4%] top-[3%] flex items-center gap-[0.5em] font-black text-white text-[clamp(1.2rem,2.4vw,3rem)] short:!text-base" style={SHADOW}>
              <span className="flex aspect-square w-[1.6em] items-center justify-center rounded-full bg-white text-[#5c2483]" style={{ textShadow: 'none' }}>{'AB'[i]}</span>
              <span dir={rtl}>{pick3(lang, p.from)}</span>
            </div>
            {open > i && (
              <div className="absolute inset-x-[4%] bottom-[24%] flex justify-center">
                <span dir={rtl} className="rounded-full bg-[#ffc800] px-[1em] py-[0.3em] text-center font-black text-slate-900 shadow-2xl text-[clamp(1.1rem,2.1vw,2.6rem)] short:!text-base">{pick3(lang, p.what)}</span>
              </div>
            )}
          </div>
        ))}
      </div>
      <Heading lang={lang} eyebrow={t(lang, 'Useful echoes · page 204 · pairs', 'Des échos utiles · page 204 · en binôme', 'הדים שימושיים · עמוד 204 · בזוגות')} title={t(lang, 'Pictures Made with Echoes', 'Des images faites d’échos', 'תמונות שנעשו מהדים')} />
      <Foot
        buttons={(
          <>
            {open < 2 && <Btn big tone="purple" icon={HelpCircle} onClick={() => setOpen(open + 1)}>{say(lang, open ? t(lang, 'What is B?', 'Qu’est-ce que B ?', 'מה זה B?') : t(lang, 'What is A?', 'Qu’est-ce que A ?', 'מה זה A?'))}</Btn>}
            {open === 2 && <Btn big tone="slate" icon={RotateCcw} onClick={() => setOpen(0)}>{say(lang, t(lang, 'Hide', 'Cacher', 'הסתרה'))}</Btn>}
          </>
        )}
      >
        <Card lang={lang}>{t(lang, 'No camera! Sound went out, and the echoes made the picture. What do you see?', 'Pas d’appareil photo ! Le son est parti, et les échos ont fait l’image. Que vois-tu ?', 'בלי מצלמה! הקול יצא, וההדים יצרו את התמונה. מה אתם רואים?')}</Card>
      </Foot>
    </Page>
  )
}

export function TwoMoths({ lang = 'en' }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const [told, setTold] = useState(false)
  const moths = [
    { letter: 'A', time: '0.01', y: 25 },
    { letter: 'B', time: '0.02', y: 62 },
  ]
  return (
    <Page className="bg-black">
      <img src={batPic} alt={t(lang, 'A bat flying at night', 'Une chauve-souris qui vole la nuit', 'עטלף עף בלילה')} draggable={false} className="absolute left-[-3%] top-[12%] h-[92%] w-auto max-w-none" />
      <Heading lang={lang} eyebrow={t(lang, 'Exit question', 'Question de sortie', 'שאלת יציאה')} title={t(lang, 'Two Moths', 'Deux papillons de nuit', 'שני עשים')} />
      {moths.map((m) => (
        <div key={m.letter} className="absolute left-[59%] flex -translate-y-1/2 items-center gap-[6%]" style={{ top: `${m.y}%`, width: '38%' }}>
          <img src={mothPic} alt={t(lang, 'a moth', 'un papillon de nuit', 'עש')} draggable={false} className="w-[40%]" />
          <span dir={rtl} className={`whitespace-nowrap rounded-full px-[0.8em] py-[0.2em] font-black text-[clamp(1rem,2.1vw,2.6rem)] short:!text-base ${told && m.letter === 'A' ? 'bg-[#7ed957] text-slate-900' : 'bg-white text-slate-900'}`}>
            {m.letter} · {t(lang, `${m.time} seconds`, `${m.time.replace('.', ',')} seconde`, `${m.time} שניות`)}
          </span>
        </div>
      ))}
      <Foot buttons={!told && <Btn big tone="purple" icon={HelpCircle} onClick={() => setTold(true)}>{say(lang, t(lang, 'Answer', 'Réponse', 'תשובה'))}</Btn>}>
        <Card lang={lang} big={!told}>
          {told
            ? t(lang, 'Moth A. The echo came back sooner, so the sound went a shorter way, there and back.', 'Le papillon A. L’écho est revenu plus tôt : le son a fait un chemin plus court, aller et retour.', 'עש A. ההד חזר מוקדם יותר, אז הקול עבר דרך קצרה יותר, הלוך וחזור.')
            : t(lang, 'These are the echo times. Which moth is nearer? Why?', 'Voici les temps des échos. Quel papillon est le plus proche ? Pourquoi ?', 'אלה הזמנים של ההדים. איזה עש קרוב יותר? למה?')}
        </Card>
      </Foot>
    </Page>
  )
}
