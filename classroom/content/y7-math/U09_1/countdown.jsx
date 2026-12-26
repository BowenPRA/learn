// content/y7-math/U09_1/countdown.jsx
// COUNTDOWN — the last launch of the space shuttle Atlantis (NASA, 8 July 2011), with its own
// sound. The class counts with the man from NASA: 10, 9, 8, 7, 6, 5. While the engines start he
// says something else, so the class says 4 and 3 alone; then 2, 1, 0. Each number comes up when
// it is said (SAID, measured from the film's sound); the second row starts at 4, beside the rocket. Then: does this sequence stop?
import { Fragment, useEffect, useRef, useState } from 'react'
import { Play } from 'lucide-react'
import { Btn } from '../../y7-science/U03_models/ui.jsx'
import { Page, Heading, Foot, Ask, Again, Card } from '../../y7-science/U06_2/page.jsx'
import { SHADOW } from '../../y7-science/U06_2/look.js'
import { t, say } from './words.js'
import film from './images/rocket.mp4'
import pad from './images/pad.jpg'

// seconds into the film for 10, 9, 8 … 0
const SAID = [2.8, 3.55, 4.4, 5.35, 6.3, 7.6, 9.0, 10.35, 11.6, 12.4, 13.25]

export function Countdown({ lang = 'en' }) {
  const video = useRef(null)
  const [phase, setPhase] = useState('ready') // ready → play → ask
  const [k, setK] = useState(-1) // the last number said
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (phase !== 'play') return undefined
    let frame = 0
    const tick = () => {
      const now = video.current?.currentTime ?? 0
      setK(SAID.reduce((m, s, i) => (now >= s ? i : m), -1))
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [phase])

  const play = () => {
    const v = video.current
    setOpen(false); setK(-1); setPhase('play')
    v.currentTime = 0
    v.play().catch(() => setPhase('ask'))
  }
  const again = () => { video.current.pause(); video.current.currentTime = 0; setPhase('ready'); setK(-1); setOpen(false) }

  return (
    <Page className="bg-black">
      <video ref={video} src={film} poster={pad} preload="auto" playsInline onEnded={() => { setPhase('ask'); setK(10) }} className="absolute inset-0 h-full w-full object-cover" aria-label={t(lang, 'A space shuttle on its launch pad, then lifting off', 'Une navette spatiale sur son pas de tir, puis au décollage', 'מעבורת חלל על כן השיגור ואז ממריאה')} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60" />
      <Heading lang={lang} eyebrow={t(lang, 'Real film · speakers on', 'Vrai film · haut-parleurs allumés', 'סרט אמיתי · רמקולים דולקים')} title={t(lang, 'Countdown', 'Le compte à rebours', 'ספירה לאחור')} />

      {k >= 0 && phase === 'play' && (
        <div key={k} dir="ltr" className="pointer-events-none absolute right-[6%] top-[16%] font-black leading-none text-white animate-in zoom-in-50 fade-in duration-200 text-[clamp(7rem,min(26vw,44vh),30rem)] short:!text-[8rem]" style={SHADOW}>{10 - k}</div>
      )}
      <div dir="ltr" className="pointer-events-none absolute inset-x-[3.4%] top-[28%] flex w-[52%] flex-wrap gap-x-[0.45em] gap-y-[0.15em] font-black leading-none text-white text-[clamp(1.6rem,min(4.4vw,7.8vh),5.6rem)] short:!text-3xl" style={SHADOW}>
        {phase !== 'ready' && SAID.map((_, i) => i <= k && <Fragment key={i}>{i === 6 && <span className="basis-full" />}<span className="tabular-nums">{10 - i}{i < 10 ? ',' : ''}</span></Fragment>)}
      </div>

      <Foot
        button={phase === 'ready' && <Btn big tone="orange" icon={Play} onClick={play}>{say(lang, t(lang, 'Play the film', 'Lancer le film', 'הפעלת הסרט'))}</Btn>}
        again={<Again lang={lang} dark onClick={again} disabled={phase === 'ready'} />}
      >
        {phase === 'ready' && <Card lang={lang} big>{t(lang, 'A space shuttle is ready to go. Count with the man from NASA: 10, 9, 8, …', 'Une navette spatiale va partir. Compte avec l’homme de la NASA : 10, 9, 8, …', 'מעבורת חלל מוכנה להמריא. ספרו עם האיש מנאס"א: \u206610, 9, 8, …\u2069')}</Card>}
        {phase === 'ask' && (
          <Ask lang={lang} open={open} onToggle={() => setOpen((v) => !v)}
            question={t(lang, 'What is the rule? Does this sequence stop?', 'Quelle est la règle ? Cette suite s’arrête-t-elle ?', 'מה הכלל? האם הסדרה הזאת נעצרת?')}
            why={t(lang, 'The last term is 0.', 'Le dernier terme est 0.', 'האיבר האחרון הוא 0.')}>
            {t(lang, 'Subtract 1. Yes, it stops.', 'Soustrais 1. Oui, elle s’arrête.', 'החסירו 1. כן, היא נעצרת.')}
          </Ask>
        )}
      </Foot>
    </Page>
  )
}
