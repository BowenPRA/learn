// content/y7-science/U06_1/photos.jsx
// Two full-page photo slides (slides.js gives them `layout: ['game']`, so the
// clicker still turns the page):
//
//   StormCount   How Far Is the Storm? The lightning photo fills the slide. Press:
//                a flash, the count 1, 2, 3 in big numbers, then REAL thunder
//                (images/thunder.mp3, a recording from Commons). Then the sum, with a
//                box where the answer goes: 3 × 343 m = [1029 m], about 1 kilometre.
//   Boom         the exit question: the Crab Nebula, a star that really exploded
//                (seen from China in 1054). Would you hear it?
import { useEffect, useRef, useState } from 'react'
import { Zap, Calculator, RotateCcw } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { Answer, Blank } from '../../../src/components/Answers.jsx'
import { t, say } from './words.js'
import stormPic from './images/lightning.jpg'
import thunderSound from './images/thunder.mp3'
import crabPic from './images/crab.jpg'

const SHADOW = { textShadow: '0 4px 24px rgba(0,0,0,.85), 0 1px 3px rgba(0,0,0,.9)' }

function Heading({ lang, eyebrow, title }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  return (
    <div dir={rtl} className="absolute inset-x-[3.4%] top-[4%]">
      <div className="font-black uppercase tracking-[0.18em] text-white/90 text-[clamp(0.7rem,1.3vw,1.6rem)] short:!text-[0.65rem]" style={SHADOW}>{eyebrow}</div>
      <h2 className="mt-[0.6vh] font-black leading-[1] tracking-tight text-white text-[clamp(2rem,5.2vw,6.6rem)] short:!text-[2.2rem]" style={SHADOW}>{title}</h2>
    </div>
  )
}

function Card({ lang, children, big, balance }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  return (
    <div dir={rtl} className={`rounded-3xl bg-white/95 px-[2.2vw] py-[1.6vh] text-start font-black leading-snug text-slate-900 shadow-2xl short:!rounded-xl short:!py-1.5 ${balance ? 'text-balance' : ''} ${big ? 'text-[clamp(1.2rem,2.7vw,3.3rem)]' : 'text-[clamp(1.05rem,2.2vw,2.7rem)]'} short:!text-lg`}>
      {children}
    </div>
  )
}

export function StormCount({ lang = 'en' }) {
  const [phase, setPhase] = useState('ready') // ready → count → heard → sum → told
  const [count, setCount] = useState(0)
  const [boom, setBoom] = useState(0)
  const timers = useRef([])
  const sound = useRef(null)
  const stop = () => { timers.current.forEach(clearTimeout); timers.current = []; sound.current?.pause() }
  useEffect(() => stop, [])

  const strike = () => {
    stop()
    setPhase('count'); setCount(0)
    if (!sound.current) sound.current = new Audio(thunderSound)
    sound.current.load()
    const later = (ms, f) => timers.current.push(setTimeout(f, ms))
    later(1000, () => setCount(1))
    later(2000, () => setCount(2))
    later(3000, () => {
      setCount(3)
      sound.current.currentTime = 0
      sound.current.play().catch(() => {})
      setBoom((b) => b + 1)
    })
    later(5200, () => setPhase('heard'))
  }

  return (
    <div className="relative min-h-0 flex-1 overflow-hidden bg-[#1b1530]">
      <style>{`
        @keyframes u061-flash { 0% { opacity: 0 } 6% { opacity: .95 } 14% { opacity: .1 } 22% { opacity: .8 } 40% { opacity: 0 } 100% { opacity: 0 } }
        @keyframes u061-shake { 0%,100% { transform: translate(0,0) scale(1.03) } 10% { transform: translate(-14px,6px) scale(1.03) } 25% { transform: translate(12px,-8px) scale(1.03) } 40% { transform: translate(-9px,4px) scale(1.03) } 60% { transform: translate(6px,-3px) scale(1.03) } 80% { transform: translate(-3px,2px) scale(1.03) } }
        @keyframes u061-pop { from { transform: scale(.4); opacity: 0 } to { transform: scale(1); opacity: 1 } }
      `}</style>
      <img key={`p${boom}`} src={stormPic} alt={t(lang, 'Lightning over the sea at night', 'Des éclairs sur la mer, la nuit', 'ברקים מעל הים בלילה')} draggable={false}
        className="absolute inset-0 h-full w-full object-cover" style={{ animation: boom ? 'u061-shake 1.1s ease-out' : undefined, transform: 'scale(1.03)' }} />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/50" />
      {phase !== 'ready' && <div key={`f${count === 0 ? 'go' : 'x'}`} className="pointer-events-none absolute inset-0 bg-white" style={{ opacity: 0, animation: count === 0 ? 'u061-flash 0.9s ease-out' : undefined }} />}

      <Heading lang={lang} eyebrow={t(lang, 'Speed of sound · page 194', 'Vitesse du son · page 194', 'מהירות הקול · עמוד 194')} title={t(lang, 'How Far Is the Storm?', 'À quelle distance est l’orage ?', 'כמה רחוקה הסערה?')} />

      {phase !== 'ready' && (
        <div dir="ltr" className={`absolute inset-x-0 flex items-baseline justify-center gap-[5vw] transition-all duration-300 ${phase === 'sum' || phase === 'told' ? 'top-[21%]' : 'top-[30%]'}`}>
          {[1, 2, 3].map((k) => (
            <span key={k} className="font-black leading-none text-white text-[clamp(5rem,min(15vw,25vh),19rem)] [@media(max-height:700px)]:text-[6.2rem] short:!text-[6rem]" style={{ ...SHADOW, opacity: count >= k ? 1 : 0, animation: count === k ? 'u061-pop .35s ease-out' : undefined }}>{k}</span>
          ))}
        </div>
      )}
      {(phase === 'count' || phase === 'heard') && count === 3 && (
        <div key={`b${boom}`} className="absolute inset-x-0 top-[57%] text-center font-black italic tracking-tight text-[#ffd54a] text-[clamp(2.5rem,7vw,9rem)] short:!text-[3rem]" style={{ ...SHADOW, animation: 'u061-pop .3s ease-out' }}>
          {t(lang, 'BOOM!', 'BOUM !', 'בום!')}
        </div>
      )}

      <div className="absolute inset-x-[3.4%] bottom-[3.6%] flex flex-wrap items-end justify-between gap-3 short:!bottom-2">
        <div className="min-w-0 max-w-[68%]">
          {phase === 'ready' && <Card lang={lang} big balance>{t(lang, 'See the flash. Count the seconds to the thunder.', 'Regarde l’éclair. Compte les secondes jusqu’au tonnerre.', 'ראו את הברק. ספרו את השניות עד הרעם.')}</Card>}
          {phase === 'heard' && <Card lang={lang} big>{t(lang, '3 seconds. How far away is the storm?', '3 secondes. À quelle distance est l’orage ?', '3 שניות. כמה רחוקה הסערה?')}</Card>}
          {(phase === 'sum' || phase === 'told') && (
            <Card lang={lang}>
              <div>{t(lang, 'Sound goes about 343 metres every second.', 'Le son parcourt environ 343 mètres par seconde.', 'הקול עובר בערך 343 מטר בכל שנייה.')}</div>
              <div dir="ltr" className={`my-[0.25em] whitespace-nowrap text-[1.45em] leading-[1.2] ${lang === 'he' ? 'text-end' : ''}`}>
                3 × 343 m = <Blank open={phase === 'told'} onToggle={() => setPhase((p) => (p === 'told' ? 'sum' : 'told'))} lang={lang}>1029 m</Blank>
              </div>
              <div className={phase === 'told' ? 'animate-in fade-in duration-500' : 'invisible'}><span className="text-[1.15em] text-[#3d7a1c]">{t(lang, 'About 1 kilometre.', 'Environ 1 kilomètre.', 'בערך קילומטר אחד.')}</span> {t(lang, 'Light is much faster.', 'La lumière est bien plus rapide.', 'האור מהיר הרבה יותר.')}</div>
            </Card>
          )}
        </div>
        <div className="flex flex-wrap gap-3">
          {phase === 'ready' && <Btn big tone="orange" icon={Zap} onClick={strike}>{say(lang, t(lang, 'Lightning!', 'Éclair !', 'ברק!'))}</Btn>}
          {phase === 'heard' && <Btn big tone="orange" icon={Calculator} onClick={() => setPhase('sum')}>{say(lang, t(lang, 'Work it out', 'Calculer', 'מחשבים'))}</Btn>}
          {(phase === 'heard' || phase === 'sum' || phase === 'told') && <Btn big tone="slate" icon={RotateCcw} onClick={strike}>{say(lang, t(lang, 'Again', 'Encore', 'שוב'))}</Btn>}
        </div>
      </div>
    </div>
  )
}

export function Boom({ lang = 'en' }) {
  const [told, setTold] = useState(false)
  return (
    <div className="relative min-h-0 flex-1 overflow-hidden bg-black">
      <img src={crabPic} alt={t(lang, 'The Crab Nebula: the cloud left by a star that exploded', 'La nébuleuse du Crabe : le nuage laissé par une étoile qui a explosé', 'ערפילית הסרטן: הענן שנשאר מכוכב שהתפוצץ')} draggable={false}
        className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: '50% 50%' }} />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/20 to-transparent" />
      <Heading lang={lang} eyebrow={t(lang, 'Exit question · use the word particles', 'Question de sortie · utilise le mot particules', 'שאלת יציאה · השתמשו במילה חלקיקים')} title={t(lang, 'BOOM?', 'BOUM ?', 'בום?')} />
      <span dir={lang === 'he' ? 'rtl' : undefined} className={`absolute bottom-[3.6%] ${lang === 'he' ? 'left-[2.4%]' : 'right-[2.4%]'} rounded-full bg-black/65 px-[1.1em] py-[0.35em] font-black text-white text-[clamp(0.85rem,1.7vw,2.1rem)] max-sm:bottom-auto max-sm:top-[26%] short:!bottom-2 short:!text-sm`}>
        {t(lang, 'what is left of the star', 'ce qui reste de l’étoile', 'מה שנשאר מהכוכב')}
      </span>
      <div className="absolute inset-x-[3.4%] bottom-[3.6%] flex flex-col items-start gap-3 short:!bottom-2">
        <div className="max-w-[62%]">
          <Card lang={lang} big>
            {t(lang, 'This star really exploded. People in China saw it in the year 1054. Did they hear the BOOM?', 'Cette étoile a vraiment explosé. En Chine, on l’a vue en 1054. A-t-on entendu le BOUM ?', 'הכוכב הזה באמת התפוצץ. אנשים בסין ראו אותו בשנת 1054. האם הם שמעו את הבום?')}
          </Card>
        </div>
        <div className="w-full max-w-[62%] shadow-2xl">
          <Answer open={told} onToggle={() => setTold((v) => !v)} lang={lang} big
            why={t(lang, 'Space is a vacuum: no particles to vibrate. They saw its light, but heard nothing.', 'L’espace est vide : pas de particules pour vibrer. On a vu sa lumière, mais on n’a rien entendu.', 'החלל הוא ריק: אין חלקיקים שירטטו. הם ראו את האור שלו, אבל לא שמעו כלום.')}>
            {t(lang, 'No!', 'Non !', 'לא!')}
          </Answer>
        </div>
      </div>
    </div>
  )
}
