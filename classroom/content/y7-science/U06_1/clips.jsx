// content/y7-science/U06_1/clips.jsx
// WHAT IS MOVING? Four real things that make a sound, filmed. The class says
// which part moves; Play shows it in slow motion with its sound; "What moved?"
// writes the answer in the list on the right. The list fills up line by line,
// and the last question is what all four have in common (the next slide).
//
//   drum      a stick hits a wet drum: the skin throws the water up  YouTube fBZ_DkihTPs
//   guitar    a finger pulls a string and lets it go            YouTube PETuX_pXLNU
//   mosquito  a mosquito in the air, filmed with a Phantom      YouTube 9uBuKDkyZVY
//   voice     a woman's vocal cords, from a doctor's camera     images/voice.webm (CC BY 3.0)
//
// The three YouTube films are copyrighted, so they are embedded, never copied:
// only the seconds named in FILMS play, again and again, without sound. The
// sound the class hears is made by the computer (sound.js). They need the
// internet; the voice film does not, and its sound is the woman's own voice.
import { useEffect, useRef, useState } from 'react'
import { Play, Eye, ChevronRight, RotateCcw } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { t, pick3, say } from './words.js'
import { hit, pluck, buzz, silence } from './sound.js'
import drumPhoto from './images/drum.jpg'
import guitarPhoto from './images/guitar.jpg'
import mosquitoPhoto from './images/mosquito.jpg'
import singerPhoto from './images/singer.jpg'
import voiceFilm from './images/voice.webm'

const YT = 'https://www.youtube-nocookie.com'

const FILMS = [
  {
    photo: drumPhoto, at: '62% 50%', yt: 'fBZ_DkihTPs', from: 42, to: 52.2, sound: hit,
    name: ['a drum', 'un tambour', 'תוף'],
    ask: ['You hit a drum. Which part moves?', 'Tu frappes un tambour. Quelle partie bouge ?', 'מכים בתוף. איזה חלק זז?'],
    part: ['the skin', 'la peau (skin)', 'העור (skin)'],
    rate: ['about 200 times a second', 'environ 200 fois par seconde', 'בערך 200 פעמים בשנייה'],
    play: ['Hit it', 'Frapper', 'מכים בו'],
  },
  {
    photo: guitarPhoto, yt: 'PETuX_pXLNU', from: 9, to: 27, sound: () => pluck(82.4),
    name: ['a guitar', 'une guitare', 'גיטרה'],
    ask: ['You play a guitar. Which part moves?', 'Tu joues de la guitare. Quelle partie bouge ?', 'מנגנים בגיטרה. איזה חלק זז?'],
    part: ['the string', 'la corde (string)', 'המיתר (string)'],
    rate: ['about 80 times a second', 'environ 80 fois par seconde', 'בערך 80 פעמים בשנייה'],
    play: ['Pull the string', 'Pincer la corde', 'פורטים על המיתר'],
  },
  {
    photo: mosquitoPhoto, yt: '9uBuKDkyZVY', from: 5, to: 20, sound: buzz,
    name: ['a mosquito', 'un moustique', 'יתוש'],
    ask: ['Zzzzz! Which part makes the sound?', 'Zzzzz ! Quelle partie fait ce son ?', 'זזזזז! איזה חלק משמיע את הקול?'],
    part: ['the wings', 'les ailes (wings)', 'הכנפיים (wings)'],
    rate: ['about 500 times a second', 'environ 500 fois par seconde', 'בערך 500 פעמים בשנייה'],
    play: ['Let it fly', 'Le laisser voler', 'נותנים לו לעוף'],
  },
  {
    photo: singerPhoto, at: '78% 50%', src: voiceFilm,
    name: ['your voice', 'ta voix', 'הקול שלכם'],
    ask: ['Hand on your neck. Say “aaaah”. What moves inside?', 'La main sur le cou. Dis « aaaah ». Qu’est-ce qui bouge dedans ?', 'שימו יד על הצוואר. אמרו "אאאה". מה זז בפנים?'],
    part: ['the vocal cords', 'les cordes vocales (vocal cords)', 'מיתרי הקול (vocal cords)'],
    rate: ['about 200 times a second', 'environ 200 fois par seconde', 'בערך 200 פעמים בשנייה'],
    play: ['Look inside', 'Regarder dedans', 'מסתכלים בפנים'],
  },
]

/** The named seconds of a YouTube film, over and over (the player's own messages say where it is). */
function YouTubeLoop({ id, from, to, title }) {
  const ref = useRef(null)
  useEffect(() => {
    const tell = (func, args = []) => ref.current?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args }), YT)
    const hello = setInterval(() => ref.current?.contentWindow?.postMessage(JSON.stringify({ event: 'listening' }), YT), 400)
    const hear = (e) => {
      if (e.origin !== YT || e.source !== ref.current?.contentWindow) return
      if (typeof e.data !== 'string' || e.data[0] !== '{') return
      const m = JSON.parse(e.data)
      const now = m.info?.currentTime
      if (m.event === 'infoDelivery' || m.event === 'initialDelivery') clearInterval(hello)
      if ((typeof now === 'number' && now >= to) || m.info?.playerState === 0) {
        tell('seekTo', [from, true])
        tell('playVideo')
      }
    }
    window.addEventListener('message', hear)
    return () => { clearInterval(hello); window.removeEventListener('message', hear) }
  }, [from, to])
  return (
    <iframe
      ref={ref}
      className="h-full w-full"
      src={`${YT}/embed/${id}?start=${Math.floor(from)}&autoplay=1&mute=1&controls=0&rel=0&playsinline=1&iv_load_policy=3&enablejsapi=1`}
      title={title}
      referrerPolicy="strict-origin-when-cross-origin"
      allow="autoplay; encrypted-media; picture-in-picture"
    />
  )
}

export function WhatIsMoving({ lang = 'en', isDisplayMode: big = false }) {
  const [i, setI] = useState(0)
  const [phase, setPhase] = useState('ask') // ask → film → told
  const [told, setTold] = useState([])
  const [plays, setPlays] = useState(0)
  const f = FILMS[i]
  const rtl = lang === 'he' ? 'rtl' : undefined
  const last = i === FILMS.length - 1
  const allTold = told.length === FILMS.length

  useEffect(() => silence, [])

  const play = () => { setPhase('film'); setPlays((n) => n + 1); f.sound?.() }
  const tell = () => { setPhase('told'); setTold((l) => (l.includes(i) ? l : [...l, i])) }
  const go = (k) => { setI(k); setPhase('ask') }
  const restart = () => { setTold([]); go(0) }

  return (
    <div className="flex h-full w-full flex-col gap-3 select-none">
      <div className="flex min-h-0 flex-1 items-stretch justify-center gap-[1.6%]">
        {/* the film, or the photo with its question */}
        <div className="relative h-full overflow-hidden rounded-2xl bg-black" style={{ aspectRatio: '16 / 9', maxWidth: '66%' }}>
          {phase === 'ask' ? (
            <button type="button" onClick={play} className="group absolute inset-0 block h-full w-full text-start" aria-label={pick3(lang, f.play)}>
              <img src={f.photo} alt={pick3(lang, f.name)} draggable={false} className="h-full w-full object-cover" />
              <span className="absolute left-1/2 top-[40%] flex aspect-square w-[15%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#4a8b23] text-white shadow-2xl ring-[6px] ring-white/90 transition-transform group-hover:scale-105">
                <Play className="ml-[8%] h-1/2 w-1/2" fill="currentColor" strokeWidth={1} />
              </span>
              <span dir={rtl} className="absolute inset-x-0 bottom-0 block bg-gradient-to-t from-black/90 via-black/70 to-transparent px-[4%] pb-[3%] pt-[9%] font-black leading-tight text-white text-[clamp(1.05rem,2.5vw,3.1rem)] short:!text-lg">
                {pick3(lang, f.ask)}
              </span>
            </button>
          ) : f.src ? (
            <video key={`v${i}-${plays}`} src={f.src} autoPlay loop playsInline className="h-full w-full object-contain" aria-label={pick3(lang, f.name)} />
          ) : (
            <YouTubeLoop key={`y${i}-${plays}`} id={f.yt} from={f.from} to={f.to} title={pick3(lang, f.name)} />
          )}
        </div>

        {/* the list the class fills in */}
        <div className="flex min-w-0 flex-1 flex-col gap-[2.4%]">
          {FILMS.map((g, k) => {
            const done = told.includes(k)
            const now = k === i
            return (
              <button
                key={g.name[0]}
                type="button"
                onClick={() => go(k)}
                className={`flex min-h-0 flex-1 items-center gap-[4%] overflow-hidden rounded-2xl border-[4px] text-start transition-colors ${now ? 'border-[#c25e12] bg-[#fdf1e3]' : 'border-slate-200 bg-white'}`}
              >
                <img src={g.photo} alt="" draggable={false} className="h-full w-[32%] shrink-0 object-cover" style={{ objectPosition: g.at }} />
                <span dir={rtl} className="min-w-0 flex-1 px-2 leading-tight">
                  <span className="block font-bold text-slate-600 text-[clamp(0.8rem,1.5vw,1.8rem)] short:!text-xs">{pick3(lang, g.name)}</span>
                  {done ? (
                    <>
                      <span className="block font-black text-[#c25e12] text-[clamp(0.95rem,2vw,2.5rem)] short:!text-sm">{pick3(lang, g.part)}</span>
                      <span className="block font-bold text-slate-800 text-[clamp(0.7rem,1.3vw,1.6rem)] short:!hidden">{pick3(lang, g.rate)}</span>
                    </>
                  ) : (
                    <span className="block font-black text-slate-400 text-[clamp(1.1rem,2.3vw,2.8rem)] short:!text-base">?</span>
                  )}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex shrink-0 flex-wrap items-center justify-center gap-3">
        {allTold && phase === 'told' && (
          <span dir={rtl} className={`rounded-xl bg-[#e3f3f7] px-5 py-2 font-black text-[#00566b] ${big ? 'text-[clamp(1.1rem,1.9vw,2.2rem)]' : 'text-lg'}`}>
            {t(lang, 'What is the same in all four?', 'Qu’est-ce qui est pareil dans les quatre ?', 'מה אותו הדבר בכל הארבעה?')}
          </span>
        )}
        {phase === 'ask' && <Btn big={big} tone="green" icon={Play} onClick={play}>{say(lang, pick3(lang, f.play))}</Btn>}
        {phase === 'film' && <Btn big={big} tone="orange" icon={Eye} onClick={tell}>{say(lang, t(lang, 'What moved?', 'Qu’est-ce qui a bougé ?', 'מה זז?'))}</Btn>}
        {phase !== 'ask' && <Btn big={big} tone="blue" icon={RotateCcw} onClick={play}>{say(lang, t(lang, 'Play again', 'Revoir', 'שוב'))}</Btn>}
        {phase === 'told' && !last && <Btn big={big} tone="orange" icon={ChevronRight} onClick={() => go(i + 1)}>{say(lang, t(lang, 'Next', 'Suivant', 'הבא'))}</Btn>}
        {phase === 'told' && last && <Btn big={big} tone="slate" icon={RotateCcw} onClick={restart}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מהתחלה'))}</Btn>}
      </div>
    </div>
  )
}
