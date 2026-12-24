// content/y7-science/U06_2/rooms.jsx
// THE SAME SOUND IN TWO ROOMS, side by side on one time scale. Real films with their
// own sound, and under each one how loud it is, measured from the film (levels.js).
//
//   OnePop   a balloon pops in a room with hard, bare walls, then in a room covered in
//            soft foam (YouTube zq07ZFMvo-c, ECORE Acoustics). The first pop can still
//            be heard 4½ seconds later; the second is gone in a tenth of a second.
//   OneSax   the same saxophone in the same two kinds of room, at the University of
//            Salford (YouTube 6ssGj65U2F8, Hello.Henning). In the hard room each note
//            runs into the next; in the soft room it stops when she stops.
import { useState } from 'react'
import { Play, HelpCircle, RotateCcw } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { t, say, pick3 } from './words.js'
import { POP_HARD, POP_SOFT, SAX_HARD, SAX_SOFT } from './levels.js'
import { SHADOW } from './look.js'
import { Film, Trace } from './film.jsx'
import balloonPic from './images/balloon.jpg'
import saxPic from './images/sax.jpg'
import hardPic from './images/hard-room.jpg'
import softPic from './images/soft-room.jpg'

const BLUE = '#1a5fa8'
const ORANGE = '#c25e12'

const POP = {
  id: 'zq07ZFMvo-c', span: 6, tall: true, ticks: [1, 2, 3, 4, 5], zero: 0.6, cover: balloonPic,
  title: ['A balloon pops', 'Un ballon éclate', 'בלון מתפוצץ'],
  rooms: [
    { film: [6.5, 12.4], levels: POP_HARD, name: ['hard, bare walls', 'des murs durs et nus', 'קירות קשים וחשופים'], done: ['more than 4 seconds', 'plus de 4 secondes', 'יותר מ-4 שניות'] },
    { film: [14.54, 16.05], levels: POP_SOFT, name: ['soft foam on the walls', 'de la mousse sur les murs', 'ספוג רך על הקירות'], done: ['0.1 second', '0,1 seconde', '0.1 שנייה'] },
  ],
  ask: ['Listen to both. What is different?', 'Écoute les deux. Qu’est-ce qui change ?', 'הקשיבו לשניהם. מה שונה?'],
  why: ['Why does the sound last longer in room A?', 'Pourquoi le son dure-t-il plus longtemps dans la salle A ?', 'למה הצליל נמשך יותר זמן בחדר A?'],
  answer: ['Hard walls reflect the sound again and again: an effect on the sound.', 'Les murs durs réfléchissent le son encore et encore : un effet sur le son.', 'קירות קשים מחזירים את הצליל שוב ושוב: השפעה על הצליל.'],
}
const SAX = {
  id: '6ssGj65U2F8', span: 6.4, tall: false, ticks: [], zero: 0, cover: saxPic,
  title: ['A saxophone', 'Un saxophone', 'סקסופון'],
  rooms: [
    { film: [6.1, 12.35], levels: SAX_HARD, name: ['hard, bare walls', 'des murs durs et nus', 'קירות קשים וחשופים'], done: ['the notes mix', 'les notes se mélangent', 'הצלילים מתערבבים'] },
    { film: [24.95, 29.1], levels: SAX_SOFT, name: ['soft foam on the walls', 'de la mousse sur les murs', 'ספוג רך על הקירות'], done: ['clear, then silence', 'net, puis le silence', 'ברור, ואז שקט'] },
  ],
  ask: ['You want to record a song. Which room: A or B?', 'Tu veux enregistrer une chanson. Quelle salle : A ou B ?', 'אתם רוצים להקליט שיר. איזה חדר: A או B?'],
  why: ['Vote: left hand A, right hand B.', 'Vote : main gauche A, main droite B.', 'הצביעו: יד שמאל A, יד ימין B.'],
  answer: ['B. In room A the echoes mix with the music.', 'B. Dans la salle A, les échos se mélangent à la musique.', 'B. בחדר A ההדים מתערבבים עם המוזיקה.'],
}

function TwoRooms({ set, lang, big }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const [on, setOn] = useState(null) // the room whose film is playing
  const [plays, setPlays] = useState(0)
  const [times, setTimes] = useState([null, null])
  const [done, setDone] = useState([false, false])
  const [told, setTold] = useState(false)
  const both = done[0] && done[1]

  const play = (k) => {
    setTimes((l) => l.map((v, i) => (i === k ? null : v)))
    setOn(k); setPlays((n) => n + 1)
  }
  const onTime = (k) => (s) => setTimes((l) => l.map((v, i) => (i === k ? s : v)))
  const end = (k) => () => { setOn(null); setDone((l) => l.map((v, i) => v || i === k)) }
  const restart = () => { setOn(null); setTimes([null, null]); setDone([false, false]); setTold(false) }

  return (
    <div className="flex h-full w-full select-none flex-col gap-3">
      <div className="grid min-h-0 flex-1 grid-cols-2 gap-[2%]">
        {set.rooms.map((r, k) => {
          const color = k ? ORANGE : BLUE
          const [from, to] = r.film
          const still = <img src={set.cover} alt="" draggable={false} className="h-full w-full object-cover" />
          return (
            <div key={from} className="flex min-h-0 flex-col overflow-hidden rounded-2xl border-[4px] bg-[#07111c]" style={{ borderColor: color }}>
              <div dir="ltr" className="flex shrink-0 items-center gap-3 px-[2.5%] py-[0.6%] font-black text-white" style={{ background: color }}>
                <span className={`leading-none ${big ? 'text-[clamp(1.6rem,3vw,3.6rem)]' : 'text-3xl'} short:!text-xl`}>{k ? 'B' : 'A'}</span>
                <span dir={rtl} className={`leading-tight ${big ? 'text-[clamp(1rem,1.9vw,2.4rem)]' : 'text-lg'} short:!text-sm`}>{pick3(lang, r.name)}</span>
              </div>

              <div className="relative flex min-h-0 flex-[3.3] bg-black">
                <div className="relative h-full shrink-0 overflow-hidden" style={set.tall ? { aspectRatio: '0.92' } : { width: '100%' }}>
                  {on === k ? (
                    <Film key={plays} id={set.id} from={from} to={to} lang={lang} zoom={set.tall ? 1.27 : 1.04} top={set.tall ? 57 : 50} title={pick3(lang, set.title)} onTime={onTime(k)} onEnd={end(k)} cover={still} />
                  ) : (
                    <button type="button" onClick={() => play(k)} disabled={on != null} className="group absolute inset-0 block h-full w-full" aria-label={`${t(lang, 'Play room', 'Salle', 'חדר')} ${k ? 'B' : 'A'}`}>
                      {still}
                      <span className="absolute inset-0 bg-black/25" />
                      <span className="absolute left-1/2 top-1/2 flex aspect-square h-[34%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#4a8b23] text-white shadow-2xl ring-[5px] ring-white/90 transition-transform group-hover:scale-105">
                        {done[k] ? <RotateCcw className="h-1/2 w-1/2" strokeWidth={3} /> : <Play className="h-1/2 w-1/2" strokeWidth={3} fill="currentColor" />}
                      </span>
                    </button>
                  )}
                </div>
                {set.tall && (
                  <div className="relative min-w-0 flex-1 overflow-hidden">
                    <img src={k ? softPic : hardPic} alt={pick3(lang, r.name)} draggable={false} className="h-full w-full object-cover opacity-90" />
                    {done[k] && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/55 px-[4%] text-center">
                        <span dir={rtl} className={`font-black leading-tight text-[#ffd54a] ${big ? 'text-[clamp(1.4rem,3vw,3.8rem)]' : 'text-2xl'} short:!text-lg`} style={SHADOW}>{pick3(lang, r.done)}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className={`relative min-h-0 flex-[1.4] border-t-2 border-white/25 ${set.ticks.length ? 'mb-[1.9em]' : ''} ${big ? 'text-[clamp(0.8rem,1.4vw,1.8rem)]' : 'text-sm'}`}>
                <Trace id={`u062-${set.id}-${k}`} levels={r.levels} time={times[k]} span={set.span} zones={[[r.levels[0], k ? '#ffab3d' : '#5cc3ff']]} />
                {!set.tall && done[k] && (
                  <span dir={rtl} className={`absolute right-[2%] top-[6%] rounded-full bg-black/60 px-[0.7em] font-black text-[#ffd54a] ${big ? 'text-[clamp(1rem,2vw,2.5rem)]' : 'text-lg'} short:!text-sm`}>{pick3(lang, r.done)}</span>
                )}
                {set.ticks.map((s) => (
                  <span key={s} className="absolute top-full mt-[0.2em] -translate-x-1/2 whitespace-nowrap font-black text-white/90" style={{ left: `${((s + set.zero) / set.span) * 100}%` }}>{s} s</span>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      <div className="flex shrink-0 flex-wrap items-center justify-center gap-3">
        <span dir={rtl} className={`rounded-xl px-5 py-2 font-black ${told ? 'bg-[#e9f6df] text-[#386a1a]' : 'bg-[#e3f3f7] text-[#00566b]'} ${big ? 'text-[clamp(1.1rem,2vw,2.4rem)]' : 'text-xl'} short:!text-base`}>
          {pick3(lang, told ? set.answer : both ? set.why : set.ask)}
        </span>
        {both && !told && <Btn big={big} tone="purple" icon={HelpCircle} onClick={() => setTold(true)}>{say(lang, t(lang, 'Answer', 'Réponse', 'תשובה'))}</Btn>}
        {!done[0] && on == null && <Btn big={big} tone="blue" icon={Play} onClick={() => play(0)}>{say(lang, t(lang, 'Room A', 'Salle A', 'חדר A'))}</Btn>}
        {done[0] && !done[1] && on == null && <Btn big={big} tone="orange" icon={Play} onClick={() => play(1)}>{say(lang, t(lang, 'Room B', 'Salle B', 'חדר B'))}</Btn>}
        {told && <Btn big={big} tone="slate" icon={RotateCcw} onClick={restart}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מהתחלה'))}</Btn>}
      </div>
    </div>
  )
}

export const OnePop = ({ lang = 'en', isDisplayMode: big = false }) => <TwoRooms set={POP} lang={lang} big={big} />
export const OneSax = ({ lang = 'en', isDisplayMode: big = false }) => <TwoRooms set={SAX} lang={lang} big={big} />
