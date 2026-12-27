// content/y7-science/U06_4/films.jsx
// Two full-page slides with a few seconds of a real film, silent, replaying like a GIF
// (U06_1/filmloop.jsx: YouTube's own buttons never show, and nothing is copied):
//
//   Eruption   slide 13  Anak Krakatau, Indonesia, by day: quiet, then ash and hot rocks
//                        YouTube -5U1p1pOzeA (VolcanoDiscovery)
//   RealSlip   slide 21  a gate in Thazi, Myanmar, 28 March 2025: the camera stood on the line between
//                        two plates, and the ground slips past itself. YouTube 77ubC4bcgRM
//                        (2025 Sagaing Earthquake Archive). The picture is enlarged a little so that
//                        the camera's clock and its name are out of sight
//
// The question comes first, then the film. It gets ready under the cover while the class reads. With no
// internet the cover stays and the question still works.
// RealSlip may be taken out: no other slide speaks of it (plan.js says what to change).
import { useEffect, useRef, useState } from 'react'
import { Play, LoaderCircle, WifiOff, Film } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { FilmLoop } from '../U06_1/filmloop.jsx'
import { Page, Heading, Card, Foot, Ask, Again } from '../U06_2/page.jsx'
import { Cut } from './parts.jsx'
import { land } from './slipland.js'
import { t, say } from './words.js'
import krakatauPic from './images/krakatau.jpg'

function FilmPage({ lang, film, cover, title, eyebrow, badge, before, question, answer, why, extra }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const [on, setOn] = useState(false)
  const [open, setOpen] = useState(false)
  const [state, setState] = useState('loading')
  const ready = state === 'ready'
  const holder = useRef(null)
  // YouTube writes its own subtitles on a silent film ("[music]"): turn them off
  useEffect(() => {
    const id = setInterval(() => holder.current?.querySelectorAll('iframe').forEach((f) => f.contentWindow?.postMessage(JSON.stringify({ event: 'command', func: 'unloadModule', args: ['captions'] }), 'https://www.youtube-nocookie.com')), 700)
    return () => clearInterval(id)
  }, [])
  return (
    <Page className="bg-black">
      <div ref={holder} className="absolute inset-0 overflow-hidden" style={{ containerType: 'size' }}>
        <div className="absolute left-1/2 top-1/2 aspect-video -translate-x-1/2 -translate-y-1/2" style={{ width: 'max(100cqw, 177.8cqh)' }}>
          <FilmLoop film={film} title={title} onChange={setState}>{extra}</FilmLoop>
        </div>
      </div>
      <div className="absolute inset-0 transition-opacity duration-500" style={{ opacity: on && ready ? 0 : 1 }}>{cover}</div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/65 via-transparent to-black/45" />
      <Heading lang={lang} eyebrow={eyebrow} title={title}>
        <span dir={rtl} className={`mt-[1.2vh] inline-flex items-center gap-[0.5em] rounded-full bg-black/70 px-[0.9em] py-[0.25em] font-black text-white text-[clamp(0.8rem,1.4vw,1.75rem)] short:!text-xs ${on ? '' : 'invisible'}`}>
          {ready ? <Film className="h-[1.1em] w-[1.1em] text-[#ffc800]" strokeWidth={2.5} /> : state === 'trouble' ? <WifiOff className="h-[1.1em] w-[1.1em] text-[#ffc800]" strokeWidth={2.5} /> : <LoaderCircle className="h-[1.1em] w-[1.1em] animate-spin text-[#ffc800]" strokeWidth={2.5} />}
          {ready ? badge : state === 'trouble' ? t(lang, 'This film needs the internet', 'Ce film a besoin d’internet', 'הסרט הזה צריך אינטרנט') : t(lang, 'The film is coming…', 'Le film arrive…', 'הסרט מגיע…')}
        </span>
      </Heading>
      <Foot
        button={!on && <Btn big tone="orange" icon={Play} onClick={() => setOn(true)}>{say(lang, t(lang, 'Play the film', 'Voir le film', 'מפעילים את הסרט'))}</Btn>}
        again={<Again lang={lang} dark onClick={() => { setOn(false); setOpen(false) }} disabled={!on} />}
      >
        {on
          ? <Ask lang={lang} open={open} onToggle={() => setOpen((v) => !v)} question={question} why={why}>{answer}</Ask>
          : <Card lang={lang}>{before}</Card>}
      </Foot>
    </Page>
  )
}

export function Eruption({ lang = 'en' }) {
  return (
    <FilmPage lang={lang} film={{ yt: '-5U1p1pOzeA', from: 35.7, to: 51.6 }}
      cover={<img src={krakatauPic} alt={t(lang, 'A volcano at night: red lava shoots out of its top', 'Un volcan la nuit : de la lave rouge jaillit du sommet', 'הר געש בלילה: לבה אדומה פורצת מהפסגה')} draggable={false} className="h-full w-full object-cover" style={{ objectPosition: '50% 40%' }} />}
      eyebrow={t(lang, 'Lesson 2 · real film', 'Leçon 2 · vrai film', 'שיעור 2 · סרט אמיתי')}
      title={t(lang, 'Eruption!', 'Éruption !', 'התפרצות!')}
      badge={t(lang, 'Anak Krakatau, Indonesia · no sound', 'Anak Krakatau, Indonésie · sans son', 'אנאק קרקטאו, אינדונזיה · בלי קול')}
      before={t(lang, 'The film shows this volcano by day. What will come out? Say it, then watch.', 'Le film montre ce volcan de jour. Qu’est-ce qui va sortir ? Dis-le, puis regarde.', 'הסרט מראה את הר הגעש הזה ביום. מה ייצא ממנו? אמרו, ואז הסתכלו.')}
      question={t(lang, 'What comes out?', 'Qu’est-ce qui sort ?', 'מה יוצא ממנו?')}
      why={t(lang, 'Ash is rock in very tiny pieces.', 'La cendre (ash), c’est de la roche en tout petits morceaux.', 'אפר (ash) הוא סלע בחתיכות קטנטנות.')}
      answer={t(lang, 'Ash and hot rocks', 'De la cendre et des roches chaudes', 'אפר וסלעים חמים')} />
  )
}

const BROKEN = land({ u: 65, s: 65 })
export function RealSlip({ lang = 'en' }) {
  return (
    <FilmPage lang={lang} film={{ yt: '77ubC4bcgRM', from: 10.5, to: 20, zoom: 1.35, x: 0.38, y: 1 }}
      extra={<>
        {/* the camera's name, written on the picture, under a patch of the same grey */}
        <defs><filter id="u064-soft" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="1.1" /></filter></defs>
        <rect x="3.5" y="81" width="77" height="7" fill="#b1a693" filter="url(#u064-soft)" />
        <path d="M 114 66 L 104.5 75.5 M 104.5 75.5 l 1 -5 M 104.5 75.5 l 5 -1" fill="none" stroke="#ffd400" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </>}
      cover={<div className="absolute inset-0"><Cut svg={BROKEN} view={[0, 0, 1387, 780]} narrow={[600, 0, 360, 780]} /><div className="absolute inset-0 bg-black/45" /></div>}
      eyebrow={t(lang, 'Real film · watch the line on the ground', 'Vrai film · regarde la ligne au sol', 'סרט אמיתי · הסתכלו על הקו שעל הקרקע')}
      title={t(lang, 'The Land Really Slips', 'Le sol glisse vraiment', 'האדמה באמת מחליקה')}
      badge={t(lang, 'Myanmar, 2025 · no sound', 'Birmanie (Myanmar), 2025 · sans son', 'מיאנמר, 2025 · בלי קול')}
      before={t(lang, 'A camera at a gate in Myanmar, 2025. The land will jump 2.5 metres. Count the seconds!', 'Une caméra près d’un portail, en Birmanie (Myanmar), 2025. Le sol va sauter de 2,5 mètres. Compte les secondes !', 'מצלמה ליד שער במיאנמר, 2025. האדמה תקפוץ 2.5 מטרים. ספרו את השניות!')}
      question={t(lang, 'The land jumped 2.5 metres. How long did it take?', 'Le sol a sauté de 2,5 mètres. En combien de temps ?', 'האדמה קפצה 2.5 מטרים. כמה זמן זה לקח?')}
      why={t(lang, 'The plates were stuck. Then they slipped.', 'Les plaques étaient bloquées. Puis elles ont glissé.', 'הלוחות היו תקועים. ואז הם החליקו.')}
      answer={t(lang, 'About 1 second!', 'Environ 1 seconde !', 'בערך שנייה אחת!')} />
  )
}
