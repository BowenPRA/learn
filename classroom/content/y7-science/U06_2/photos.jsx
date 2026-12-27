// content/y7-science/U06_2/photos.jsx
// The full-page photo slides:
//
//   BestEcho      four photos, A to D: which gives the best echo? (not the four things of the book's question 2)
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
import { t, say, pick3, dec, svgText } from './words.js'
import { Page, Heading, Card, Foot, Ask, Again } from './page.jsx'
import { SHADOW, OUT, BACK } from './look.js'
import curtainPic from './images/curtain.jpg'
import foamPic from './images/foam.jpg'
import tilesPic from './images/tiles.jpg'
import blanketPic from './images/blanket.jpg'
import canyonPic from './images/canyon.jpg'
import shipPic from './images/ship-sonar.jpg'
import babyPic from './images/baby-scan.jpg'
import batPic from './images/bat.jpg'
import mothPic from './images/moth.webp'

const THINGS = [
  { src: curtainPic, name: ['soft curtains', 'des rideaux doux', 'וילונות רכים'] },
  { src: foamPic, name: ['soft foam', 'de la mousse', 'ספוג רך'] },
  { src: tilesPic, name: ['a tiled wall', 'un mur carrelé', 'קיר אריחים'] },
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
          {t(lang, 'Which gives the best echo?', 'Lequel donne le meilleur écho ?', 'מה נותן את ההד הכי טוב?')}
        </h2>
        <Answer open={q.open} onToggle={q.toggle} lang={lang} big className="h-full min-h-0 !py-0" why={t(lang, 'Large, hard, smooth and flat.', 'Grand, dur, lisse et plat.', 'גדול, קשה, חלק ושטוח.')}>
          {t(lang, 'C: the tiles', 'C : le mur carrelé', 'תשובה C: קיר האריחים')}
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
        {step >= 3 && (
          <g className="animate-in fade-in duration-300">
            <rect x="592" y="206" width="196" height="74" rx="14" fill="#3d7a1c" stroke="#fff" strokeWidth="5" />
            <text x="690" y="260" fontFamily={FONT} fontSize="50" fontWeight="bold" fill="#fff" textAnchor="middle">257 m</text>
          </g>
        )}
      </svg>
      <Heading lang={lang} eyebrow={t(lang, 'Whiteboards', 'Ardoises', 'לוחות מחיקים')} title={t(lang, 'How Far Is the Canyon Wall?', 'À quelle distance est la paroi ?', 'כמה רחוק קיר הקניון?')} />
      <Foot
        button={step === 0 && <Btn big tone="orange" icon={Calculator} onClick={() => setStep(1)}>{say(lang, t(lang, 'Work it out', 'Calculer', 'מחשבים'))}</Btn>}
        again={<Again lang={lang} dark onClick={() => setStep(0)} disabled={step === 0} />}
      >
        <Card lang={lang}>
          <div className="text-[#c25e12]">{t(lang, 'The trumpet’s echo took 1.5 seconds.', 'L’écho de la trompette a mis 1,5 seconde.', 'ההד של החצוצרה לקח 1.5 שניות.')}</div>
          <div>{t(lang, 'Sound goes 343 metres in 1 second.', 'Le son fait 343 mètres en 1 seconde.', 'הקול עובר 343 מטר בשנייה.')}</div>
          {step >= 1 && (
            <>
              <div dir="ltr" className={line}>
                {dec(lang, '343 × 1.5 =')} <Blank open={step >= 2} onToggle={() => setStep(step >= 2 ? 1 : 2)} lang={lang} phone={t(lang, 'First answer', 'Première réponse', 'תשובה ראשונה')}>{dec(lang, '514.5 m')}</Blank>
              </div>
              <div className={hide(step >= 2)}>{t(lang, 'That is there and back. Half:', 'C’est l’aller et le retour. La moitié :', 'זה הלוך וחזור. חצי:')}</div>
              <div dir="ltr" className={`${line} ${step >= 2 ? '' : 'invisible'}`}>
                {dec(lang, '514.5 ÷ 2 ≈')} <Blank open={step >= 3} onToggle={() => setStep(step >= 3 ? 2 : 3)} lang={lang} phone={t(lang, 'Second answer', 'Deuxième réponse', 'תשובה שנייה')}>257 m</Blank>
              </div>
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

// The bat and the scale of slide 14: 209 units a metre from the bat's mouth. Until the answer
// opens both moths are equally far; then each glides to where its echo time puts it.
const MOUTH = [338, 452]
const MOTHS = [
  { letter: 'A', time: '0.02', start: -13, angle: -10, far: 717 },
  { letter: 'B', time: '0.01', start: 8, angle: 8, far: 358 },
]
const place = (angle, r) => [MOUTH[0] + r * Math.cos((angle * Math.PI) / 180), MOUTH[1] + r * Math.sin((angle * Math.PI) / 180)]

export function TwoMoths({ lang = 'en' }) {
  const q = useChoice(1)
  const [narrow] = useState(() => window.matchMedia?.('(max-width: 639px)').matches ?? false) // a phone held upright: closer
  return (
    <Page className="bg-black">
      <svg viewBox={narrow ? '190 40 1060 640' : '0 46 1600 900'} preserveAspectRatio="xMidYMid meet" className={`absolute inset-x-0 w-full ${narrow ? 'top-[16%] h-[44%]' : 'top-0 h-full'}`} role="group" aria-label={t(lang, 'A bat and two moths in the dark', 'Une chauve-souris et deux papillons dans le noir', 'עטלף ושני עשים בחושך')}>
        <image href={batPic} x="-110" y="128" width="820" height="783" style={{ mixBlendMode: 'screen' }} opacity="0.95" />
        {MOTHS.map((m, i) => {
          const state = q.state(i)
          const [x, y] = q.open ? place(m.angle, m.far) : place(m.start, 640)
          const words = t(lang, `${m.time} seconds`, `${dec('fr', m.time)} seconde`, `${m.time} שניות`)
          return (
            <g key={m.letter}>
              {/* there, thin and blue; back, wide and orange */}
              <g transform={`translate(${MOUTH[0]} ${MOUTH[1]}) rotate(${m.angle})`} style={{ opacity: q.open ? 1 : 0, transition: q.open ? 'opacity .4s .9s' : 'none' }}
                dangerouslySetInnerHTML={{ __html: arrow(64, -14, m.far - 96, -14, OUT, 7, 26) + arrow(m.far - 96, 15, 64, 15, BACK, 15, 38) }} />
              <g role="button" tabIndex={0} data-state={state} aria-label={`${m.letter}: ${words}`} onClick={() => q.pick(i)} onKeyDown={(e) => { if (e.key === 'Enter') q.pick(i) }}
                className="cursor-pointer outline-none" style={{ transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`, transition: 'transform .9s ease-in-out, opacity .3s', opacity: state === 'wrong' ? 0.35 : state === 'faded' ? 0.75 : 1 }}>
                <image href={mothPic} x="-105" y="-84" width="210" height="168" transform="rotate(-70)" />
                <g transform={narrow ? `translate(${i ? -200 : -230} ${i ? 104 : -190})` : 'translate(118 -39)'}>
                  <rect width="392" height="78" rx="39" fill={state === 'right' ? '#3d7a1c' : '#fff'} stroke="#fff" strokeWidth={state === 'right' ? 6 : 0} />
                  <circle cx="40" cy="39" r="30" fill={state === 'right' ? '#fff' : '#5c2483'} />
                  {state === 'right'
                    ? <path d="M26 40L36 50L55 29" fill="none" stroke="#3d7a1c" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
                    : state === 'wrong'
                      ? <path d="M29 28L51 50M51 28L29 50" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
                      : <text x="40" y="54" fontFamily={FONT} fontSize="42" fontWeight="bold" fill="#fff" textAnchor="middle">{m.letter}</text>}
                  <text x="82" y="55" fontFamily={FONT} fontSize="46" fontWeight="bold" fill={state === 'right' ? '#fff' : '#0f172a'} {...svgText(lang)}>{words}</text>
                </g>
              </g>
            </g>
          )
        })}
      </svg>
      <Heading lang={lang} eyebrow={t(lang, 'Exit question', 'Question de sortie', 'שאלת יציאה')} title={t(lang, 'Two Moths', 'Deux papillons de nuit', 'שני עשים')} />
      <Foot>
        <Ask mid lang={lang} open={q.open} onToggle={q.toggle}
          question={t(lang, 'These are the echo times. Which moth is nearer? Why?', 'Voici les temps des échos. Quel papillon est le plus proche ? Pourquoi ?', 'אלה הזמנים של ההדים. איזה עש קרוב יותר? למה?')}
          why={t(lang, 'Its echo came back sooner: a shorter way, there and back.', 'Son écho est revenu plus tôt : un chemin plus court, aller et retour.', 'ההד שלו חזר מוקדם יותר: דרך קצרה יותר, הלוך וחזור.')}>
          {t(lang, 'Moth B', 'Le papillon B', 'עש B')}
        </Ask>
      </Foot>
    </Page>
  )
}
