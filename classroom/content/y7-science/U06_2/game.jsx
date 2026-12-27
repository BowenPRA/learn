// content/y7-science/U06_2/game.jsx
// ECHO OR NO ECHO? A standing game: a real photo of a place fills the slide. You clap
// once. Arms up: an echo. Arms down: no echo. Then the answer and its reason. Wrong:
// sit down. No sound plays (there is no real recording of these places).
// The rice field and the Moon are the traps: nothing to hit, and no air.
import { useState } from 'react'
import { Check, ChevronRight } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { t, say, pick3 } from './words.js'
import { Page, Heading, Foot, Ask, Again } from './page.jsx'
import { SHADOW } from './look.js'
import tunnelPic from './images/tunnel.jpg'
import bedroomPic from './images/bedroom.jpg'
import carparkPic from './images/carpark.jpg'
import cinemaPic from './images/cinema.jpg'
import bathroomPic from './images/bathroom.jpg'
import ricePic from './images/rice.jpg'
import cavePic from './images/cave.jpg'
import moonPic from './images/moon.jpg'

const PLACES = [
  { src: tunnelPic, name: ['a long tunnel', 'un long tunnel', 'מנהרה ארוכה'], echo: true, why: ['Hard stone walls on every side.', 'Des murs de pierre durs de tous les côtés.', 'קירות אבן קשים מכל צד.'] },
  { src: bedroomPic, name: ['a bedroom', 'une chambre', 'חדר שינה'], echo: false, why: ['A soft bed, carpet and curtains.', 'Un lit, un tapis et des rideaux : c’est mou.', 'מיטה רכה, שטיח ווילונות.'] },
  { src: carparkPic, name: ['an empty car park', 'un parking vide', 'חניון ריק'], echo: true, why: ['A large, flat, smooth floor and ceiling.', 'Un sol et un plafond grands, plats et lisses.', 'רצפה ותקרה גדולות, שטוחות וחלקות.'] },
  { src: cinemaPic, name: ['a cinema', 'un cinéma', 'אולם קולנוע'], echo: false, why: ['Soft seats, and soft walls made to stop echoes.', 'Des sièges et des murs mous, faits pour arrêter les échos.', 'מושבים רכים, וקירות רכים שעוצרים הדים.'] },
  { src: bathroomPic, name: ['a bathroom', 'une salle de bain', 'חדר אמבטיה'], echo: true, why: ['Smooth, flat tiles. That is why people sing here!', 'Du carrelage lisse et plat. C’est pour ça qu’on y chante !', 'אריחים חלקים ושטוחים. בגלל זה שרים כאן!'] },
  { src: ricePic, at: '50% 60%', name: ['a rice field', 'une rizière', 'שדה אורז'], echo: false, why: ['There is no wall. The sound goes away and hits nothing.', 'Il n’y a pas de mur. Le son part et ne touche rien.', 'אין קיר. הקול הולך ולא פוגע בכלום.'] },
  { src: cavePic, name: ['a big cave', 'une grande grotte', 'מערה גדולה'], echo: true, why: ['Large walls of hard rock.', 'De grandes parois de roche dure.', 'קירות גדולים של סלע קשה.'] },
  { src: moonPic, at: '50% 55%', name: ['the Moon', 'la Lune', 'הירח'], echo: false, why: ['No air! There is no sound at all.', 'Pas d’air ! Il n’y a aucun son.', 'אין אוויר! אין שום קול.'] },
]

/** A person with arms up or down: the two answers. */
function Arms({ up }) {
  return (
    <svg viewBox="0 0 60 80" className="h-[2.1em] w-auto" aria-hidden="true">
      <g fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="30" cy="16" r="8" fill="#fff" stroke="none" />
        <path d={up ? 'M30 32V52M30 34L10 8M30 34L50 8M30 52L18 76M30 52L42 76' : 'M30 32V52M30 34L13 56M30 34L47 56M30 52L20 76M30 52L40 76'} />
      </g>
    </svg>
  )
}

export function EchoOrNot({ lang = 'en' }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const [i, setI] = useState(0)
  const [told, setTold] = useState(false)
  const p = PLACES[i]
  const last = i === PLACES.length - 1
  const next = () => { setI(i + 1); setTold(false) }
  const restart = () => { setI(0); setTold(false) }
  // orange is the echo in this lesson
  const choices = [
    { up: true, bg: '#b85f0d', words: t(lang, 'Echo', 'Écho', 'הד') },
    { up: false, bg: '#4a6378', words: t(lang, 'No echo', 'Pas d’écho', 'אין הד') },
  ]

  return (
    <Page photo={p.src} at={p.at} alt={pick3(lang, p.name)}>
      <Heading lang={lang} eyebrow={t(lang, `A game · everyone stands · ${i + 1} of ${PLACES.length}`, `Un jeu · tout le monde debout · ${i + 1} sur ${PLACES.length}`, `משחק · כולם עומדים · ${i + 1} מתוך ${PLACES.length}`)} title={t(lang, 'Echo or No Echo?', 'Écho ou pas d’écho ?', 'הד או לא הד?')} />
      <div dir="ltr" className="absolute right-[3.4%] top-[15%] flex flex-col gap-3">
        {choices.map((c) => {
          const right = told && c.up === p.echo
          return (
            <div key={c.words} className={`flex items-center gap-[0.6em] rounded-2xl px-[0.9em] py-[0.35em] font-black text-white shadow-2xl transition-all text-[clamp(1.2rem,2.6vw,3.2rem)] short:!text-lg ${told && !right ? 'opacity-25' : ''} ${right ? 'scale-110 ring-[5px] ring-white' : ''}`} style={{ background: right ? '#3d7a1c' : c.bg }}>
              <Arms up={c.up} />
              <span dir={rtl}>{c.words}</span>
              {right && <Check className="h-[1.1em] w-[1.1em]" strokeWidth={4} aria-hidden="true" />}
            </div>
          )
        })}
      </div>
      <Foot
        button={told && !last && <Btn big tone="orange" icon={ChevronRight} onClick={next}>{say(lang, t(lang, 'Next place', 'Lieu suivant', 'המקום הבא'))}</Btn>}
        again={<Again lang={lang} dark onClick={restart} disabled={i === 0 && !told} />}
      >
        <div dir={rtl} className="mb-2 font-black leading-none text-white text-[clamp(1.6rem,min(4vw,7vh),5rem)] short:!text-xl" style={SHADOW}>{pick3(lang, p.name)}</div>
        <Ask lang={lang} open={told} onToggle={() => setTold((v) => !v)}
          question={t(lang, 'You clap once. What do you hear?', 'Tu tapes une fois dans tes mains. Qu’entends-tu ?', 'מוחאים כף פעם אחת. מה שומעים?')}
          why={pick3(lang, p.why)}>
          {p.echo ? t(lang, 'An echo!', 'Un écho !', 'הד!') : t(lang, 'No echo!', 'Pas d’écho !', 'אין הד!')}
        </Ask>
      </Foot>
    </Page>
  )
}
