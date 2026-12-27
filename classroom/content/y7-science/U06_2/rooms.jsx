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
import { useEffect, useRef, useState } from 'react'
import { Check, Play, RotateCcw } from 'lucide-react'
import { useSlideButton } from '../../../src/lib/deckControls.js'
import { Answer } from '../../../src/components/Answers.jsx'
import { Btn } from '../U03_models/ui.jsx'
import { t, say, pick3 } from './words.js'
import { POP_HARD, POP_SOFT, SAX_HARD, SAX_SOFT } from './levels.js'
import { SHADOW, OUT, BACK } from './look.js'
import { Again, Bar } from './page.jsx'
import { Films, Trace } from './film.jsx'
import balloonPic from './images/balloon.jpg'
import saxPic from './images/sax.jpg'
import hardPic from './images/hard-room.jpg'
import softPic from './images/soft-room.jpg'

const FRAME = '#1f4e79' // the same for both rooms: blue is the sound, orange its echoes, green the answer

const POP = {
  id: 'zq07ZFMvo-c', span: 6, tall: true, ticks: [1, 2, 3, 4, 5], zero: 0.6, cover: balloonPic,
  pop: 7.32, // the bang itself is over; what is heard after it is echoes
  title: ['A balloon pops', 'Un ballon éclate', 'בלון מתפוצץ'],
  rooms: [
    { film: [6.5, 12.4], levels: POP_HARD, name: ['hard walls', 'des murs durs', 'קירות קשים'], done: ['more than 4 seconds', 'plus de 4 secondes', 'יותר מ-4 שניות'] },
    { film: [14.54, 16.05], levels: POP_SOFT, name: ['soft foam on the walls', 'de la mousse sur les murs', 'ספוג רך על הקירות'], done: ['0.1 second', '0,1 seconde', '0.1 שנייה'] },
  ],
  ask: ['Listen to both. What is different?', 'Écoute les deux. Qu’est-ce qui change ?', 'הקשיבו לשניהם. מה שונה?'],
  then: ['Why does the sound last longer in room A?', 'Pourquoi le son dure-t-il plus longtemps dans la salle A ?', 'למה הצליל נמשך יותר זמן בחדר A?'],
  answer: ['Hard walls reflect the sound again and again', 'Les murs durs réfléchissent le son encore et encore', 'קירות קשים מחזירים את הצליל שוב ושוב'],
  why: ['An effect on the sound: it is changed.', 'Un effet sur le son : il est changé.', 'השפעה על הצליל: הוא משתנה.'],
}
const SAX = {
  id: '6ssGj65U2F8', span: 6.4, tall: false, ticks: [], zero: 0, cover: saxPic,
  title: ['A saxophone', 'Un saxophone', 'סקסופון'],
  rooms: [
    { film: [6.1, 12.35], levels: SAX_HARD, name: ['hard walls', 'des murs durs', 'קירות קשים'], done: ['the notes mix', 'les notes se mélangent', 'הצלילים מתערבבים'] },
    { film: [24.95, 29.1], levels: SAX_SOFT, name: ['soft foam on the walls', 'de la mousse sur les murs', 'ספוג רך על הקירות'], done: ['clear, then silence', 'net, puis le silence', 'ברור, ואז שקט'] },
  ],
  ask: ['You want to record a song. Which room: A or B?', 'Tu veux enregistrer une chanson. Quelle salle : A ou B ?', 'אתם רוצים להקליט שיר. איזה חדר: A או B?'],
  then: ['Vote! Where do you record? Left hand A, right hand B.', 'Vote ! Où enregistres-tu ? Main gauche A, main droite B.', 'הצביעו! איפה מקליטים? יד שמאל A, יד ימין B.'],
  right: 1,
  answer: ['Room B', 'La salle B', 'חדר B'],
  why: ['In room A the echoes mix with the music.', 'Dans la salle A, les échos se mélangent à la musique.', 'בחדר A ההדים מתערבבים עם המוזיקה.'],
}

/** The round button on a room's picture. Orange is the one to press next. */
function PlayRoom({ onClick, disabled, done, next, words }) {
  const ref = useRef(null)
  useSlideButton(ref, () => { if (!disabled) onClick() })
  return (
    <button type="button" onClick={onClick} disabled={disabled} className="group absolute inset-0 block h-full w-full">
      <span ref={ref} className="sr-only">{words}</span>
      <span aria-hidden="true" className={`absolute left-1/2 top-1/2 flex aspect-square h-[34%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-white shadow-2xl ring-[5px] ring-white/90 transition-all group-hover:scale-105 ${next ? 'bg-[#c25e12]' : 'bg-slate-700'} ${disabled ? 'opacity-0' : ''}`}>
        {done ? <RotateCcw className="h-1/2 w-1/2" strokeWidth={3} /> : <Play className="h-1/2 w-1/2" strokeWidth={3} fill="currentColor" />}
      </span>
    </button>
  )
}

function TwoRooms({ set, lang, big }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const [on, setOn] = useState(null) // the room whose film is playing
  const [plays, setPlays] = useState(0)
  const [times, setTimes] = useState([null, null])
  const [done, setDone] = useState([false, false])
  const [open, setOpen] = useState(false) // the answer
  const both = done[0] && done[1]
  const next = on != null ? 1 - on : done[0] && !done[1] ? 1 : 0 // the film to get ready

  // One pair of players serves both rooms: it is laid over the picture of the room it is for.
  const wrap = useRef(null)
  const pictures = useRef([null, null])
  const [boxes, setBoxes] = useState(null)
  useEffect(() => {
    const read = () => {
      const w = wrap.current.getBoundingClientRect()
      const scale = w.width / wrap.current.offsetWidth || 1
      setBoxes(pictures.current.map((el) => {
        const b = el.getBoundingClientRect()
        return { left: (b.left - w.left) / scale, top: (b.top - w.top) / scale, width: b.width / scale, height: b.height / scale }
      }))
    }
    read()
    const watch = new ResizeObserver(read)
    watch.observe(wrap.current)
    pictures.current.forEach((el) => watch.observe(el))
    return () => watch.disconnect()
  }, [])

  const play = (k) => {
    setTimes((l) => l.map((v, i) => (i === k ? null : v)))
    setOpen(false); setOn(k); setPlays((n) => n + 1)
  }
  const onTime = (s, k) => setTimes((l) => l.map((v, i) => (i === k ? s : v)))
  const end = (k) => { setOn(null); setDone((l) => l.map((v, i) => v || i === k)) }
  const restart = () => { setTimes([null, null]); setDone([false, false]); setOpen(false) }
  const roomName = (k) => (k ? t(lang, 'Room B', 'Salle B', 'חדר B') : t(lang, 'Room A', 'Salle A', 'חדר A'))

  return (
    <div className="flex h-full w-full select-none flex-col gap-3">
      <div ref={wrap} className="relative grid min-h-0 flex-1 grid-cols-2 gap-[2%]">
        {set.rooms.map((r, k) => {
          const good = open && set.right === k
          const tail = open && set.pop && k === 0 // the answer: in room A the sound after the pop is echoes
          const faded = open && set.right != null && set.right !== k
          return (
            <div key={k} className={`relative flex min-h-0 flex-col overflow-hidden rounded-2xl border-[5px] bg-[#07111c] transition-opacity duration-300 ${faded ? 'opacity-60' : ''}`} style={{ borderColor: good ? '#3d7a1c' : FRAME }}>
              <div dir="ltr" className="flex shrink-0 items-center gap-3 px-[2.5%] py-[0.6%] font-black text-white transition-colors" style={{ background: good ? '#3d7a1c' : FRAME }}>
                <span className={`leading-none ${big ? 'text-[clamp(1.4rem,min(3vw,5vh),3.6rem)]' : 'text-[clamp(1.2rem,4vh,1.9rem)]'} short:!text-xl`}>{k ? 'B' : 'A'}</span>
                <span dir={rtl} className={`min-w-0 flex-1 leading-tight ${big ? 'text-[clamp(1rem,min(1.9vw,3.3vh),2.4rem)]' : 'text-[clamp(0.9rem,2.4vh,1.15rem)]'} short:!text-sm`}>{pick3(lang, r.name)}</span>
                {good && <Check className="h-[2em] w-[2em]" strokeWidth={4} aria-hidden="true" />}
              </div>

              <div className="relative flex min-h-0 flex-[3.3] bg-black">
                <div ref={(el) => { pictures.current[k] = el }} className="relative h-full shrink-0 overflow-hidden" style={set.tall ? { aspectRatio: '0.92' } : { width: '100%' }}>
                  <img src={set.cover} alt="" draggable={false} className="h-full w-full object-cover" />
                  <span className="absolute inset-0 bg-black/25" />
                  <PlayRoom onClick={() => play(k)} disabled={on != null} done={done[k]} next={!done[k] && (k === 0 || done[0])} words={roomName(k)} />
                </div>
                {set.tall && (
                  <div className="relative min-w-0 flex-1 overflow-hidden">
                    <img src={k ? softPic : hardPic} alt={pick3(lang, r.name)} draggable={false} className="h-full w-full object-cover opacity-90" />
                    {done[k] && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/55 px-[4%] text-center">
                        <span dir={rtl} className={`font-black leading-tight text-[#ffd54a] ${big ? 'text-[clamp(1.4rem,min(3vw,5vh),3.8rem)]' : 'text-[clamp(1.1rem,3.4vh,1.6rem)]'} short:!text-lg`} style={SHADOW}>{pick3(lang, r.done)}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className={`relative min-h-0 flex-[1.4] border-t-2 border-white/25 ${set.ticks.length ? 'mb-[1.9em]' : ''} ${big ? 'text-[clamp(0.8rem,1.4vw,1.8rem)]' : 'text-sm'}`}>
                <Trace id={`u062-${set.id}-${k}`} levels={r.levels} time={times[k]} span={set.span} zones={tail ? [[r.levels[0], OUT], [set.pop, BACK]] : [[r.levels[0], OUT]]} />
                {tail && (
                  <span dir={rtl} className={`absolute left-[62%] top-[6%] animate-in fade-in rounded-full px-[0.8em] font-black text-slate-900 duration-300 ${big ? 'text-[clamp(1rem,min(2vw,3.4vh),2.5rem)]' : 'text-[clamp(0.9rem,2.4vh,1.15rem)]'} short:!text-sm`} style={{ background: BACK }}>{t(lang, 'echoes', 'des échos', 'הדים')}</span>
                )}
                {!set.tall && open && (
                  <span dir={rtl} className={`absolute right-[2%] top-[6%] rounded-full bg-black/60 px-[0.7em] font-black text-[#ffd54a] ${big ? 'text-[clamp(1rem,min(2vw,3.4vh),2.5rem)]' : 'text-[clamp(0.9rem,2.4vh,1.15rem)]'} short:!text-sm`}>{pick3(lang, r.done)}</span>
                )}
                {set.ticks.map((s) => (
                  <span key={s} className="absolute top-full mt-[0.2em] -translate-x-1/2 whitespace-nowrap font-black text-white/90" style={{ left: `${((s + set.zero) / set.span) * 100}%` }}>{s} s</span>
                ))}
              </div>
            </div>
          )
        })}
        {boxes && (
          <Films
            id={set.id} clips={set.rooms.map((r) => ({ from: r.film[0], to: r.film[1] }))} on={on} run={plays} next={next} boxes={boxes} lang={lang}
            zoom={set.tall ? 1.27 : 1.04} top={set.tall ? 57 : 50} title={pick3(lang, set.title)} onTime={onTime} onEnd={end}
          />
        )}
      </div>

      <Bar tall prompt={pick3(lang, both ? set.then : set.ask)} lang={lang} big={big} again={<Again lang={lang} onClick={restart} disabled={on != null || (!done[0] && !done[1])} />}>
        {both
          ? <Answer open={open} onToggle={() => setOpen((o) => !o)} lang={lang} big={big} small why={pick3(lang, set.why)}>{pick3(lang, set.answer)}</Answer>
          : <Btn big={big} tone="orange" icon={Play} disabled={on != null} onClick={() => play(done[0] ? 1 : 0)}>{say(lang, done[0] ? t(lang, 'Play room B', 'Jouer la salle B', 'משמיעים את חדר B') : t(lang, 'Play room A', 'Jouer la salle A', 'משמיעים את חדר A'))}</Btn>}
      </Bar>
    </div>
  )
}

export const OnePop = ({ lang = 'en', isDisplayMode: big = false }) => <TwoRooms set={POP} lang={lang} big={big} />
export const OneSax = ({ lang = 'en', isDisplayMode: big = false }) => <TwoRooms set={SAX} lang={lang} big={big} />
