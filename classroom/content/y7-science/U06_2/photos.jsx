// content/y7-science/U06_2/photos.jsx
// The full-page photo slides:
//
//   BestEcho      four photos, A to D: which gives the best echo in a room?
//   CanyonWall    how far away is the canyon wall? The trumpet's real echo took 1.5
//                 seconds (measured from the film: he stops at 32.9 s, the echo at 34.4)
//   Pictures      two pictures made with echoes: a sunken ship, a baby before it is born
//   TwoMoths      the exit question
import { useState } from 'react'
import { Calculator, Check, X } from 'lucide-react'
import { Answer, Blank } from '../../../src/components/Answers.jsx'
import { useChoice } from '../../../src/lib/answers.js'
import { Btn } from '../U03_models/ui.jsx'
import { FONT, arrow } from './art.js'
import { t, say, pick3 } from './words.js'
import { Page, Heading, Card, Foot, Ask, Again } from './page.jsx'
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
  { src: glassPic, name: ['a glass window', 'une fenêtre en verre', 'חלון זכוכית'] },
  { src: blanketPic, name: ['a wool blanket', 'une couverture en laine', 'שמיכת צמר'] },
]

/** The letter of a choice on a photo: a tick when it is right, a cross when it was tapped and is not. */
function Letter({ state, children }) {
  return (
    <span className={`flex aspect-square w-[1.6em] shrink-0 items-center justify-center rounded-full ${state === 'right' ? 'bg-[#3d7a1c] text-white' : 'bg-white text-[#5c2483]'}`} style={{ textShadow: 'none' }}>
      {state === 'right' ? <Check className="h-[1.1em] w-[1.1em]" strokeWidth={4} /> : state === 'wrong' ? <X className="h-[1.1em] w-[1.1em]" strokeWidth={4} /> : children}
    </span>
  )
}

export function BestEcho({ lang = 'en' }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const q = useChoice(2)
  return (
    <Page className="bg-[#07111c]">
      <div className="absolute inset-x-0 bottom-[max(17%,5.8rem)] top-0 grid grid-cols-2 grid-rows-2 gap-1.5 short:!bottom-[4.4rem] max-sm:bottom-[8.6rem]">
        {THINGS.map((x, i) => {
          const state = q.state(i)
          return (
            <button key={x.src} type="button" data-state={state} onClick={() => q.pick(i)} className="relative min-h-0 overflow-hidden text-start">
              <img src={x.src} alt={pick3(lang, x.name)} draggable={false} className="h-full w-full object-cover transition-opacity duration-500" style={{ opacity: state === 'faded' || state === 'wrong' ? 0.25 : 1 }} />
              {state === 'right' && <span className="absolute inset-0 border-[14px] border-[#58a828]" />}
              <span className={`absolute bottom-[7%] left-[3%] flex items-center gap-[0.5em] rounded-full py-[0.2em] pe-[0.9em] ps-[0.25em] font-black text-white text-[clamp(1.2rem,min(2.5vw,4.4vh),3.1rem)] short:!text-lg ${state === 'right' ? 'bg-[#2c5a13]' : 'bg-black/75'}`}>
                <Letter state={state}>{'ABCD'[i]}</Letter>
                <span dir={rtl}>{pick3(lang, x.name)}</span>
              </span>
            </button>
          )
        })}
      </div>
      <div className="absolute inset-x-0 bottom-0 grid h-[max(17%,5.8rem)] grid-cols-2 items-center gap-4 bg-white px-[2.4%] py-[0.6%] short:!h-[4.4rem] max-sm:h-[8.6rem] max-sm:grid-cols-1 max-sm:grid-rows-[auto_minmax(0,1fr)] max-sm:gap-1 max-sm:py-2">
        <h2 dir={rtl} className="text-balance font-black leading-tight text-slate-900 text-[clamp(1.1rem,min(2.6vw,4.6vh),3.3rem)] short:!text-lg">
          {t(lang, 'Which gives the best echo in a room?', 'Lequel donne le meilleur écho dans une pièce ?', 'מה נותן את ההד הכי טוב בחדר?')}
        </h2>
        <Answer open={q.open} onToggle={q.toggle} lang={lang} big className="h-full min-h-0 !py-0" why={t(lang, 'Large, smooth and flat. The others are soft.', 'Grand, lisse et plat. Les autres sont mous.', 'גדול, חלק ושטוח. האחרים רכים.')}>
          {t(lang, 'C: the glass', 'C : le verre', 'תשובה C: הזכוכית')}
        </Answer>
      </div>
    </Page>
  )
}

export function CanyonWall({ lang = 'en' }) {
  const [step, setStep] = useState(0) // 0 the question · 1 the sum · 2 there and back · 3 the wall
  const line = `whitespace-nowrap text-[1.3em] leading-[1.3] ${lang === 'he' ? 'text-right' : ''}`
  const hide = (on) => (on ? 'animate-in fade-in duration-300' : 'invisible')
  return (
    <Page photo={canyonPic} at="50% 60%" shade="bg-gradient-to-b from-black/60 via-transparent to-black/45" alt={t(lang, 'A visitor sits at the edge of a canyon and looks at the wall of rock on the other side', 'Une visiteuse est assise au bord d’un canyon et regarde la paroi en face', 'מטיילת יושבת על שפת קניון ומסתכלת על קיר הסלע שממול')}>
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <g dangerouslySetInnerHTML={{ __html: arrow(1040, 520, 640, 300, OUT, 10, 34) }} />
        {step >= 2 && <g dangerouslySetInnerHTML={{ __html: arrow(600, 348, 1000, 568, BACK, 20, 52) }} />}
        <text x="872" y="352" fontFamily={FONT} fontSize="42" fontWeight="bold" fill={OUT} stroke="#07111c" strokeWidth="10" paintOrder="stroke" textAnchor="start">{t(lang, 'there', 'aller', 'הלוך')}</text>
        {step >= 2 && <text x="1010" y="640" fontFamily={FONT} fontSize="42" fontWeight="bold" fill={BACK} stroke="#07111c" strokeWidth="10" paintOrder="stroke" textAnchor="end" className="max-sm:hidden">{t(lang, 'and back', 'et retour', 'וחזור')}</text>}
      </svg>
      <Heading lang={lang} eyebrow={t(lang, 'Whiteboards · the trumpet’s real echo', 'Ardoises · le vrai écho de la trompette', 'לוחות מחיקים · ההד האמיתי של החצוצרה')} title={t(lang, 'How Far Is the Canyon Wall?', 'À quelle distance est la paroi ?', 'כמה רחוק קיר הקניון?')} />
      <Foot
        button={step === 0 && <Btn big tone="orange" icon={Calculator} onClick={() => setStep(1)}>{say(lang, t(lang, 'Work it out', 'Calculer', 'מחשבים'))}</Btn>}
        again={<Again lang={lang} dark onClick={() => setStep(0)} disabled={step === 0} />}
      >
        <Card lang={lang}>
          <div className="text-[#c25e12]">{t(lang, 'The echo took 1.5 seconds.', 'L’écho a mis 1,5 seconde.', 'ההד לקח 1.5 שניות.')}</div>
          <div>{t(lang, 'Sound goes 343 metres in 1 second.', 'Le son fait 343 mètres en 1 seconde.', 'הקול עובר 343 מטר בשנייה.')}</div>
          {step >= 1 && (
            <>
              <div dir="ltr" className={line}>
                343 × 1.5 = <Blank open={step >= 2} onToggle={() => setStep(step >= 2 ? 1 : 2)} lang={lang} phone={t(lang, 'First answer', 'Première réponse', 'תשובה ראשונה')}>514.5 m</Blank>
              </div>
              <div className={hide(step >= 2)}>{t(lang, 'That is there and back. Half:', 'C’est l’aller et le retour. La moitié :', 'זה הלוך וחזור. חצי:')}</div>
              <div dir="ltr" className={`${line} ${step >= 2 ? '' : 'invisible'}`}>
                514.5 ÷ 2 ≈ <Blank open={step >= 3} onToggle={() => setStep(step >= 3 ? 2 : 3)} lang={lang} phone={t(lang, 'Second answer', 'Deuxième réponse', 'תשובה שנייה')}>257 m</Blank>
              </div>
              <div className={`text-[#3d7a1c] ${hide(step >= 3)}`}>{t(lang, 'The wall is about 260 metres away.', 'La paroi est à environ 260 mètres.', 'הקיר נמצא במרחק של בערך 260 מטר.')}</div>
            </>
          )}
        </Card>
      </Foot>
    </Page>
  )
}

export function Pictures({ lang = 'en' }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const [open, setOpen] = useState([false, false])
  const two = [
    { src: shipPic, at: '50% 0%', from: ['from a boat', 'depuis un bateau', 'מסירה'], what: ['A ship on the sea floor', 'Un bateau au fond de l’eau', 'ספינה על קרקעית הים'], why: ['The black shape is its shadow.', 'La forme noire est son ombre.', 'הצורה השחורה היא הצל שלה.'] },
    { src: babyPic, at: '30% 50%', from: ['from a hospital', 'depuis un hôpital', 'מבית חולים'], what: ['A baby', 'Un bébé', 'תינוק'], why: ['Before it is born.', 'Avant sa naissance.', 'לפני שנולד.'] },
  ]
  return (
    <Page className="bg-black">
      <div className="absolute inset-0 flex flex-col">
      <Heading still lang={lang} eyebrow={t(lang, 'Useful echoes · page 204 · pairs', 'Des échos utiles · page 204 · en binôme', 'הדים שימושיים · עמוד 204 · בזוגות')} title={t(lang, 'Pictures Made with Echoes', 'Des images faites d’échos', 'תמונות שנעשו מהדים')}>
      <div dir={rtl} className="mt-[0.5%] font-black leading-tight text-white text-[clamp(1rem,min(2vw,3.6vh),2.5rem)] short:!text-sm">
        {t(lang, 'No camera! Sound went out, and the echoes made the picture. What do you see?', 'Pas d’appareil photo ! Le son est parti, et les échos ont fait l’image. Que vois-tu ?', 'בלי מצלמה! הקול יצא, וההדים יצרו את התמונה. מה אתם רואים?')}
      </div>
      </Heading>
      <div className="grid min-h-0 flex-1 grid-cols-2 gap-1.5">
        {two.map((p, i) => (
          <div key={p.src} className="relative min-h-0 overflow-hidden">
            <img src={p.src} alt={pick3(lang, p.from)} draggable={false} className="h-full w-full object-cover" style={{ objectPosition: p.at }} />
            <div className="absolute inset-x-[3%] top-[3%] flex items-center gap-[0.5em] font-black text-white text-[clamp(1.1rem,min(2.2vw,3.9vh),2.8rem)] short:!text-base" style={SHADOW}>
              <Letter state="idle">{'AB'[i]}</Letter>
              <span dir={rtl}>{pick3(lang, p.from)}</span>
            </div>
            <div className="absolute inset-x-[4%] bottom-[5%]">
              <Answer open={open[i]} onToggle={() => setOpen((o) => o.map((v, k) => (k === i ? !v : v)))} lang={lang} big why={pick3(lang, p.why)} phone={t(lang, `Answer ${'AB'[i]}`, `Réponse ${'AB'[i]}`, `תשובה ${'AB'[i]}`)}>{pick3(lang, p.what)}</Answer>
            </div>
          </div>
        ))}
      </div>
      </div>
    </Page>
  )
}

export function TwoMoths({ lang = 'en' }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const q = useChoice(0)
  const moths = [
    { letter: 'A', time: '0.01', y: 25 },
    { letter: 'B', time: '0.02', y: 58 },
  ]
  return (
    <Page className="bg-black">
      <img src={batPic} alt={t(lang, 'A bat flying at night', 'Une chauve-souris qui vole la nuit', 'עטלף עף בלילה')} draggable={false} className="absolute left-[-3%] top-[12%] h-[92%] w-auto max-w-none" />
      <Heading lang={lang} eyebrow={t(lang, 'Exit question', 'Question de sortie', 'שאלת יציאה')} title={t(lang, 'Two Moths', 'Deux papillons de nuit', 'שני עשים')} />
      {moths.map((m, i) => {
        const state = q.state(i)
        return (
          <button key={m.letter} type="button" data-state={state} onClick={() => q.pick(i)} className="absolute left-[59%] flex w-[38%] -translate-y-1/2 items-center gap-[6%] transition-opacity duration-300 max-sm:left-[52%] max-sm:w-[46%] max-sm:flex-col max-sm:gap-1" style={{ top: `${m.y - (i ? 2 : 0)}%`, opacity: state === 'faded' || state === 'wrong' ? 0.3 : 1 }}>
            <img src={mothPic} alt={t(lang, 'a moth', 'un papillon de nuit', 'עש')} draggable={false} className="w-[36%]" />
            <span dir={rtl} className={`flex items-center gap-[0.45em] whitespace-nowrap rounded-full py-[0.2em] pe-[0.8em] ps-[0.25em] font-black transition-transform text-[clamp(1rem,min(2.1vw,3.7vh),2.6rem)] short:!text-base ${state === 'right' ? 'scale-110 bg-[#3d7a1c] text-white ring-4 ring-white' : 'bg-white text-slate-900'}`}>
              <span className={`flex aspect-square w-[1.5em] items-center justify-center rounded-full ${state === 'right' ? 'bg-white text-[#3d7a1c]' : 'bg-[#5c2483] text-white'}`}>{state === 'right' ? <Check className="h-[1em] w-[1em]" strokeWidth={4} /> : state === 'wrong' ? <X className="h-[1em] w-[1em]" strokeWidth={4} /> : m.letter}</span>
              {t(lang, `${m.time} seconds`, `${m.time.replace('.', ',')} seconde`, `${m.time} שניות`)}
            </span>
          </button>
        )
      })}
      <Foot>
        <Ask mid lang={lang} open={q.open} onToggle={q.toggle}
          question={t(lang, 'These are the echo times. Which moth is nearer? Why?', 'Voici les temps des échos. Quel papillon est le plus proche ? Pourquoi ?', 'אלה הזמנים של ההדים. איזה עש קרוב יותר? למה?')}
          why={t(lang, 'Its echo came back sooner: a shorter way, there and back.', 'Son écho est revenu plus tôt : un chemin plus court, aller et retour.', 'ההד שלו חזר מוקדם יותר: דרך קצרה יותר, הלוך וחזור.')}>
          {t(lang, 'Moth A', 'Le papillon A', 'עש A')}
        </Ask>
      </Foot>
    </Page>
  )
}
