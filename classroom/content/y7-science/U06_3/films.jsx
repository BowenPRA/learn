// content/y7-science/U06_3/films.jsx
// Three full-page slides with a few seconds of a real film, silent, replaying like a GIF
// (U06_1/filmloop.jsx: YouTube's own buttons never show, and nothing is copied):
//
//   MoltenRiver   a river of lava on Kīlauea, Hawaii, in daylight        YouTube 6J6X9PsAR5w
//   LavaLake      the black crust of a lava lake, Erta Ale, Ethiopia, speeded up: it is broken into
//                 pieces that move, open and sink, like the plates       YouTube PZjPGdXMMso
//   IcelandCrack  the exit question: a diver in Silfra, a crack in Iceland where two plates
//                 move apart                                             YouTube tliU5A8m7Lg
//
// The film gets ready under the photo while the class reads the question, so it is there the
// moment "Play the film" is pressed. Without the internet the photo stays and the question
// still works.
import { useEffect, useRef, useState } from 'react'
import { Play, LoaderCircle, WifiOff, Film } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { FilmLoop } from '../U06_1/filmloop.jsx'
import { Page, Heading, Card, Foot, Ask, Again } from '../U06_2/page.jsx'
import { t, say } from './words.js'
import riverPic from './images/lava-river.jpg'
import lakePic from './images/lava-lake.jpg'
import crackPic from './images/iceland-crack.jpg'

function FilmPage({ lang, film, photo, at, alt, title, eyebrow, badge, before, question, answer, why, extra }) {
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
          <FilmLoop film={film} title={title} onChange={setState} />
        </div>
      </div>
      <img src={photo} alt={alt} draggable={false} className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500" style={{ objectPosition: at, opacity: on && ready ? 0 : 1 }} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/65 via-transparent to-black/45" />
      <Heading lang={lang} eyebrow={eyebrow} title={title}>
        <span dir={rtl} className={`mt-[1.2vh] inline-flex items-center gap-[0.5em] rounded-full bg-black/70 px-[0.9em] py-[0.25em] font-black text-white text-[clamp(0.8rem,1.4vw,1.75rem)] short:!text-xs ${on ? '' : 'invisible'}`}>
          {ready ? <Film className="h-[1.1em] w-[1.1em] text-[#ffc800]" strokeWidth={2.5} /> : state === 'trouble' ? <WifiOff className="h-[1.1em] w-[1.1em] text-[#ffc800]" strokeWidth={2.5} /> : <LoaderCircle className="h-[1.1em] w-[1.1em] animate-spin text-[#ffc800]" strokeWidth={2.5} />}
          {ready ? badge : state === 'trouble' ? t(lang, 'This film needs the internet', 'Ce film a besoin d’internet', 'הסרט הזה צריך אינטרנט') : t(lang, 'The film is coming…', 'Le film arrive…', 'הסרט מגיע…')}
        </span>
      </Heading>
      {on && ready && extra?.(open)}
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

export function MoltenRiver({ lang = 'en' }) {
  return (
    <FilmPage lang={lang} photo={riverPic} at="50% 55%" film={{ yt: '6J6X9PsAR5w', from: 50.2, to: 58.6 }}
      alt={t(lang, 'An orange river of lava between black rocks', 'Une rivière de lave orange entre des roches noires', 'נהר לבה כתום בין סלעים שחורים')}
      eyebrow={t(lang, 'Real film · page 212', 'Vrai film · page 212', 'סרט אמיתי · עמוד 212')}
      title={t(lang, 'A Strange River', 'Une drôle de rivière', 'נהר מוזר')}
      badge={t(lang, 'Kīlauea, Hawaii · no sound', 'Kīlauea, Hawaï · sans son', 'קילוואה, הוואי · בלי קול')}
      before={t(lang, 'This river is hotter than 1000 °C. Watch it move.', 'Cette rivière est à plus de 1000 °C. Regarde-la couler.', 'הנהר הזה חם יותר מ-1000 מעלות. הסתכלו איך הוא זז.')}
      question={t(lang, 'What is this river made of?', 'De quoi est faite cette rivière ?', 'ממה עשוי הנהר הזה?')}
      why={t(lang, 'It is so hot that it is liquid: molten rock.', 'Elle est si chaude qu’elle est liquide : de la roche en fusion (molten).', 'הוא כל כך חם שהוא נוזל: סלע מותך (molten).')}
      answer={t(lang, 'Rock!', 'De roche !', 'מסלע!')} />
  )
}

export function LavaLake({ lang = 'en' }) {
  return (
    <FilmPage lang={lang} photo={lakePic} at="50% 60%" film={{ yt: 'PZjPGdXMMso', from: 12, to: 24.5, zoom: 1.42, x: 0.5, y: 0.56 }}
      alt={t(lang, 'A lake of lava at night. Its black top is broken into pieces', 'Un lac de lave la nuit. Sa surface noire est cassée en morceaux', 'אגם לבה בלילה. פני האגם השחורים שבורים לחתיכות')}
      eyebrow={t(lang, 'Real film · a lake of molten rock in Ethiopia', 'Vrai film · un lac de roche en fusion en Éthiopie', 'סרט אמיתי · אגם של סלע מותך באתיופיה')}
      title={t(lang, 'What Moves the Land?', 'Qu’est-ce qui fait bouger la terre ?', 'מה מזיז את היבשה?')}
      badge={t(lang, 'Speeded up · no sound', 'Accéléré · sans son', 'מואץ · בלי קול')}
      before={t(lang, 'The black pieces are solid rock. The bright lines are molten rock. Watch one black piece.', 'Les morceaux noirs sont de la roche solide. Les lignes brillantes sont de la roche en fusion. Suis un morceau noir.', 'החתיכות השחורות הן סלע מוצק. הקווים הבהירים הם סלע מותך. עקבו אחרי חתיכה שחורה אחת.')}
      question={t(lang, 'Why do the black pieces move?', 'Pourquoi les morceaux noirs bougent-ils ?', 'למה החתיכות השחורות זזות?')}
      why={t(lang, 'The Earth’s crust is broken into pieces too, on hot rock that flows.', 'La croûte terrestre est aussi cassée en morceaux, sur de la roche chaude qui coule.', 'גם הקרום של כדור הארץ שבור לחתיכות, על סלע חם שזורם.')}
      answer={t(lang, 'Hot rock moves under them', 'La roche chaude bouge dessous', 'סלע חם זז מתחתן')} />
  )
}

export function IcelandCrack({ lang = 'en' }) {
  return (
    <FilmPage lang={lang} photo={crackPic} at="50% 45%" film={{ yt: 'tliU5A8m7Lg', from: 27.4, to: 33.7 }}
      alt={t(lang, 'Deep blue water in a crack between two walls of rock', 'De l’eau très bleue dans une fissure entre deux parois de roche', 'מים כחולים עמוקים בסדק בין שני קירות סלע')}
      eyebrow={t(lang, 'Exit question · page 213', 'Question de sortie · page 213', 'שאלת יציאה · עמוד 213')}
      title={t(lang, 'The Crack That Grows', 'La fissure qui grandit', 'הסדק שגדל')}
      badge={t(lang, 'Silfra, Iceland · no sound', 'Silfra, Islande · sans son', 'סילפרה, איסלנד · בלי קול')}
      before={t(lang, 'People dive in this crack in Iceland. Watch the two walls of rock.', 'On plonge dans cette fissure en Islande. Regarde les deux parois de roche.', 'אנשים צוללים בסדק הזה באיסלנד. הסתכלו על שני קירות הסלע.')}
      question={t(lang, 'Iceland gets about 2 cm wider every year. Why? Use the words tectonic plates.', 'L’Islande s’élargit d’environ 2 cm chaque année. Pourquoi ? Utilise les mots plaques tectoniques.', 'איסלנד מתרחבת בערך 2 ס"מ בכל שנה. למה? השתמשו במילים לוחות טקטוניים.')}
      why={t(lang, 'The hot rock of the mantle flows under them.', 'La roche chaude du manteau coule en dessous.', 'הסלע החם של המעטפת זורם מתחתם.')}
      answer={t(lang, 'Two tectonic plates move apart', 'Deux plaques tectoniques s’écartent', 'שני לוחות טקטוניים מתרחקים')} />
  )
}
