// content/y7-science/U06_5/films.jsx
// Three full-page slides with a few seconds of a real film, silent, replaying (U06_1/filmloop.jsx:
// YouTube's own buttons never show, and nothing is copied). The page is 6.3's (U06_3/films.jsx).
//   LightComesBack  slide 9: a crowd in Burlington, USA, 8 April 2024, 3:26 in the afternoon. The
//                   film runs from dark to light: it goes dark in its first 6 seconds, too early for
//                   the player, which needs 4.5 seconds before the first one shown   oqwzF0X9StA
//   BlackSpot       slide 13: the same eclipse from the space station                 fyLC0mXmosg
//   RedMoon         slide 22: the lunar eclipse of January 2019                       LK_44AbfH2Q
// The film gets ready under the photo while the class reads, so it is there the moment "Play the
// film" is pressed. Without the internet the photo stays and the question still works.
import { useEffect, useRef, useState } from 'react'
import { Camera, Play, LoaderCircle, WifiOff, Film } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { FilmLoop } from '../U06_1/filmloop.jsx'
import { Page, Heading, Card, Foot, Ask, Again } from '../U06_2/page.jsx'
import { t, say } from './words.js'
import crowdPic from './images/crowd.jpg'
import spotPic from './images/earth-shadow.jpg'
import redPic from './images/lunar-total.jpg'

/** `whole`: a photo on black, shown whole and not cut. `still`: what the photo is, when it is not the place of the film. */
function FilmPage({ lang, still, film, photo, whole, alt, title, eyebrow, badge, before, question, answer, why }) {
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
  const Sign = ready ? Film : state === 'trouble' ? WifiOff : LoaderCircle
  return (
    <Page className="bg-black">
      <div ref={holder} className="absolute inset-0 overflow-hidden" style={{ containerType: 'size' }}>
        <div className="absolute left-1/2 top-1/2 aspect-video -translate-x-1/2 -translate-y-1/2" style={{ width: 'max(100cqw, 177.8cqh)' }}><FilmLoop film={film} title={title} onChange={setState} /></div>
      </div>
      <div className="absolute inset-0 bg-black transition-opacity duration-500" style={{ opacity: on && ready ? 0 : 1 }}>
        <img src={photo} alt={alt} draggable={false} className={`absolute h-full w-full ${whole ? 'object-contain sm:left-[15%]' : 'object-cover'}`} />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/40" />
      <Heading lang={lang} eyebrow={eyebrow} title={title}>
        <span dir={rtl} className={`mt-[1.2vh] inline-flex items-center gap-[0.5em] rounded-full bg-black/70 px-[0.9em] py-[0.25em] font-black text-white text-[clamp(0.8rem,1.4vw,1.75rem)] short:!text-xs ${on || still ? '' : 'invisible'}`}>
          {on ? <Sign className={`h-[1.1em] w-[1.1em] text-[#ffc800] ${state === 'loading' ? 'animate-spin' : ''}`} strokeWidth={2.5} /> : <Camera className="h-[1.1em] w-[1.1em] text-[#ffc800]" strokeWidth={2.5} />}
          {!on ? still : ready ? badge : state === 'trouble' ? t(lang, 'This film needs the internet', 'Ce film a besoin d’internet', 'הסרט הזה צריך אינטרנט') : t(lang, 'The film is coming…', 'Le film arrive…', 'הסרט מגיע…')}
        </span>
      </Heading>
      <Foot
        button={!on && <Btn big tone="orange" icon={Play} onClick={() => setOn(true)}>{say(lang, t(lang, 'Play the film', 'Voir le film', 'מפעילים את הסרט'))}</Btn>}
        again={<Again lang={lang} dark onClick={() => { setOn(false); setOpen(false) }} disabled={!on} />}>
        {on ? <Ask lang={lang} open={open} onToggle={() => setOpen((v) => !v)} question={question} why={why}>{answer}</Ask> : <Card lang={lang}>{before}</Card>}
      </Foot>
    </Page>
  )
}

export function LightComesBack({ lang = 'en' }) {
  return (
    <FilmPage lang={lang} photo={crowdPic} still={t(lang, 'Photo: Montréal, Canada', 'Photo : Montréal, Canada', 'צילום: מונטריאול, קנדה')} film={{ yt: 'oqwzF0X9StA', from: 23, to: 36.5, zoom: 1.2, x: 0, y: 0 }}
      alt={t(lang, 'A big crowd outside in the dark, looking up at the hidden Sun', 'Une grande foule dehors dans le noir, qui regarde le Soleil caché', 'קהל גדול בחוץ בחושך, מסתכל על השמש המוסתרת')}
      eyebrow={t(lang, 'Real film · 8 April 2024', 'Vrai film · 8 avril 2024', 'סרט אמיתי · 8 באפריל 2024')}
      title={t(lang, '3:26 in the Afternoon', '15 h 26, l’après-midi', '3:26 אחר הצהריים')}
      badge={t(lang, 'Burlington, USA · speeded up · no sound', 'Burlington, États-Unis · accéléré · sans son', 'ברלינגטון, ארצות הברית · מואץ · בלי קול')}
      before={t(lang, 'It is the middle of the afternoon, and it is dark. Watch the sky and the people.', 'C’est le milieu de l’après-midi, et il fait noir. Regarde le ciel et les gens.', 'אמצע אחר הצהריים, וחשוך. הסתכלו על השמיים ועל האנשים.')}
      question={t(lang, 'After 3 minutes the light comes back. Why?', 'Après 3 minutes, la lumière revient. Pourquoi ?', 'אחרי 3 דקות האור חוזר. למה?')}
      why={t(lang, 'Its shadow moves on too, away from the town.', 'Son ombre avance aussi et quitte la ville.', 'גם הצל שלו ממשיך לזוז, הרחק מהעיר.')}
      answer={t(lang, 'The Moon moves on', 'La Lune continue', 'הירח ממשיך לזוז')} />
  )
}

export function BlackSpot({ lang = 'en' }) {
  return (
    <FilmPage lang={lang} photo={spotPic} whole film={{ yt: 'fyLC0mXmosg', from: 4.8, to: 14.4, zoom: 1.25, x: 0.3, y: 0.9 }}
      alt={t(lang, 'The Earth from space, with a dark place on it', 'La Terre vue de l’espace, avec un endroit sombre', 'כדור הארץ מהחלל, ועליו מקום כהה')}
      eyebrow={t(lang, 'Real film · from the space station, 2024', 'Vrai film · depuis la station spatiale, 2024', 'סרט אמיתי · מתחנת החלל, 2024')}
      title={t(lang, 'The Black Spot', 'La tache noire', 'הכתם השחור')}
      badge={t(lang, 'The Earth, 8 April 2024 · no sound', 'La Terre, 8 avril 2024 · sans son', 'כדור הארץ, 8 באפריל 2024 · בלי קול')}
      before={t(lang, 'This is the Earth, in a total eclipse. Look for the black spot.', 'Voici la Terre, pendant une éclipse totale. Cherche la tache noire.', 'זה כדור הארץ בזמן ליקוי מלא. חפשו את הכתם השחור.')}
      question={t(lang, 'Why does one place wait so long for a total eclipse?', 'Pourquoi un endroit attend-il si longtemps une éclipse totale ?', 'למה מקום אחד מחכה כל כך הרבה זמן לליקוי מלא?')}
      why={t(lang, 'It is dark only in this spot, not on the rest of the Earth.', 'Il fait noir seulement dans cette tache, pas sur le reste de la Terre.', 'חשוך רק בכתם הזה, לא בשאר כדור הארץ.')}
      answer={t(lang, 'The dark shadow is small', 'L’ombre noire est petite', 'הצל הכהה קטן')} />
  )
}

export function RedMoon({ lang = 'en' }) {
  return (
    <FilmPage lang={lang} photo={redPic} whole film={{ yt: 'LK_44AbfH2Q', from: 5, to: 20.5, zoom: 2 }}
      alt={t(lang, 'A dark red Moon', 'Une Lune rouge sombre', 'ירח אדום כהה')}
      eyebrow={t(lang, 'Exit question · whiteboards', 'Question de sortie · ardoises', 'שאלת יציאה · לוחות מחיקים')}
      title={t(lang, 'New Year’s Eve, 2028', 'Le 31 décembre 2028', 'ליל השנה החדשה, 2028')}
      badge={t(lang, 'Real film, 2019 · speeded up', 'Vrai film, 2019 · accéléré', 'סרט אמיתי, 2019 · מואץ')}
      before={t(lang, 'Just before midnight, the Moon over Hội An will go red. It will look like this.', 'Juste avant minuit, la Lune sera rouge à Hội An. Elle sera comme ça.', 'רגע לפני חצות, הירח מעל הוי אן יהיה אדום. הוא ייראה כך.')}
      question={t(lang, 'Draw the Sun, the Earth and the Moon in the right order.', 'Dessine le Soleil, la Terre et la Lune dans le bon ordre.', 'ציירו את השמש, את כדור הארץ ואת הירח בסדר הנכון.')}
      why={t(lang, 'A total lunar eclipse: the Earth is in the middle.', 'Une éclipse de Lune totale : la Terre est au milieu.', 'ליקוי ירח מלא: כדור הארץ באמצע.')}
      answer={t(lang, 'Sun, Earth, Moon', 'Soleil, Terre, Lune', 'שמש, כדור הארץ, ירח')} />
  )
}
