// content/y7-science/U06_1/clips.jsx
// WHAT IS MOVING? Listen first, then look (Mr Bowen, 24 December 2026).
//
//   1  Listen        a REAL recording of the sound at normal speed (images/hear-*.ogg,
//                    all from Commons: CREDITS.json). Which part moves?
//   2  Look closer   a few seconds of a slow-motion film, looping, with NO sound,
//                    labelled "too slow to hear": a slowed-down sound is a low rumble,
//                    so a slow-motion film can never carry its own sound
//   3  What moved?   the answer goes in the list on the right
//
//   drum      a stick hits a wet drum: the skin throws the water up   YouTube fBZ_DkihTPs
//   guitar    a finger pulls a string and lets it go                  YouTube PETuX_pXLNU
//   mosquito  a mosquito in the air, filmed with a Phantom            YouTube 9uBuKDkyZVY
//   voice     high-speed film of the vocal cords                      YouTube 9kHdhbEnhoA
//
// The films are copyrighted, so they are embedded, never copied: the YouTube player
// replays the seconds in FILMS, muted, and a dark cover hides YouTube's title and
// buttons while they show (see YouTubeLoop). It needs the internet; the recordings do not.
import { useEffect, useRef, useState } from 'react'
import { Volume2, Eye, ChevronRight, RotateCcw, Snail } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { t, pick3, say } from './words.js'
import drumPhoto from './images/drum.jpg'
import guitarPhoto from './images/guitar.jpg'
import mosquitoPhoto from './images/mosquito.jpg'
import singerPhoto from './images/singer.jpg'
import hearDrum from './images/hear-drum.ogg'
import hearGuitar from './images/hear-guitar.ogg'
import hearMosquito from './images/hear-mosquito.ogg'
import hearVoice from './images/hear-voice.ogg'

const YT = 'https://www.youtube-nocookie.com'

const FILMS = [
  {
    photo: drumPhoto, at: '62% 50%', hear: hearDrum, yt: 'fBZ_DkihTPs', from: 46, to: 51.5,
    name: ['a drum', 'un tambour', 'תוף'],
    ask: ['Listen: a drum. Which part moves?', 'Écoute : un tambour. Quelle partie bouge ?', 'הקשיבו: תוף. איזה חלק זז?'],
    part: ['the skin', 'la peau (skin)', 'העור (skin)'],
    rate: ['about 200 times a second', 'environ 200 fois par seconde', 'בערך 200 פעמים בשנייה'],
  },
  {
    photo: guitarPhoto, hear: hearGuitar, yt: 'PETuX_pXLNU', from: 6, to: 13,
    name: ['a guitar', 'une guitare', 'גיטרה'],
    ask: ['Listen: a guitar. Which part moves?', 'Écoute : une guitare. Quelle partie bouge ?', 'הקשיבו: גיטרה. איזה חלק זז?'],
    part: ['the string', 'la corde (string)', 'המיתר (string)'],
    rate: ['about 80 times a second', 'environ 80 fois par seconde', 'בערך 80 פעמים בשנייה'],
  },
  {
    photo: mosquitoPhoto, hear: hearMosquito, yt: '9uBuKDkyZVY', from: 3, to: 9,
    name: ['a mosquito', 'un moustique', 'יתוש'],
    ask: ['Listen: zzzzz! Which part makes the sound?', 'Écoute : zzzzz ! Quelle partie fait ce son ?', 'הקשיבו: זזזזז! איזה חלק משמיע את הקול?'],
    part: ['the wings', 'les ailes (wings)', 'הכנפיים (wings)'],
    rate: ['about 700 times a second', 'environ 700 fois par seconde', 'בערך 700 פעמים בשנייה'],
  },
  {
    photo: singerPhoto, at: '78% 50%', hear: hearVoice, yt: '9kHdhbEnhoA', from: 9, to: 16,
    name: ['your voice', 'ta voix', 'הקול שלכם'],
    ask: ['Hand on your neck. Say “aaaah”. What moves inside?', 'La main sur le cou. Dis « aaaah ». Qu’est-ce qui bouge dedans ?', 'שימו יד על הצוואר. אמרו "אאאה". מה זז בפנים?'],
    part: ['the vocal cords', 'les cordes vocales (vocal cords)', 'מיתרי הקול (vocal cords)'],
    rate: ['about 200 times a second', 'environ 200 fois par seconde', 'בערך 200 פעמים בשנייה'],
  },
]

/**
 * A YouTube film, muted, replaying from `from` to `to`, like a GIF. YouTube shows its
 * title, a pause symbol and "more videos" for about three seconds after every start
 * or jump, so each replay starts LEAD seconds early behind a dark cover, and the
 * cover lifts only on the clean picture. A second cover keeps YouTube's buttons away.
 */
const LEAD = 3.4
function YouTubeLoop({ id, from, to, title, lang, photo, at }) {
  const ref = useRef(null)
  const [clear, setClear] = useState(false)
  const rtl = lang === 'he' ? 'rtl' : undefined
  useEffect(() => {
    let jumped = performance.now()
    let playing = null // when it started playing after the last jump
    const tell = (func, args = []) => ref.current?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args }), YT)
    const hello = setInterval(() => ref.current?.contentWindow?.postMessage(JSON.stringify({ event: 'listening' }), YT), 400)
    const hear = (e) => {
      if (e.origin !== YT || e.source !== ref.current?.contentWindow) return
      if (typeof e.data !== 'string' || e.data[0] !== '{') return
      const m = JSON.parse(e.data)
      if (m.event === 'infoDelivery' || m.event === 'initialDelivery') clearInterval(hello)
      if (m.info?.playerState === 1 && playing == null) playing = performance.now()
      const now = m.info?.currentTime
      if (typeof now !== 'number') return
      if (now >= to || m.info?.playerState === 0) {
        setClear(false)
        tell('seekTo', [Math.max(0, from - LEAD), true]); tell('playVideo')
        jumped = performance.now(); playing = null
        return
      }
      const settled = playing != null && performance.now() - Math.max(jumped, playing) > (LEAD - 0.4) * 1000
      setClear(settled && now >= from - 0.3)
    }
    window.addEventListener('message', hear)
    return () => { clearInterval(hello); window.removeEventListener('message', hear) }
  }, [from, to])
  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      <iframe
        ref={ref}
        className="absolute left-1/2 top-1/2 h-[118%] w-[118%] -translate-x-1/2 -translate-y-1/2"
        src={`${YT}/embed/${id}?start=${Math.floor(Math.max(0, from - LEAD))}&autoplay=1&mute=1&controls=0&disablekb=1&fs=0&rel=0&playsinline=1&iv_load_policy=3&enablejsapi=1`}
        title={title}
        tabIndex={-1}
        referrerPolicy="strict-origin-when-cross-origin"
        allow="autoplay; encrypted-media"
      />
      <div className={`absolute inset-0 flex items-center justify-center bg-black transition-opacity duration-300 ${clear ? 'opacity-0' : 'opacity-100'}`}>
        <img src={photo} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover opacity-30" style={{ objectPosition: at }} />
        <span dir={rtl} className="relative flex items-center gap-3 font-black text-white/80 text-[clamp(1rem,2vw,2.4rem)]">
          <Snail className="h-[1.3em] w-[1.3em] text-[#ffc800]" strokeWidth={2.5} />
          {t(lang, 'Slow motion…', 'Au ralenti…', 'הילוך איטי…')}
        </span>
      </div>
    </div>
  )
}

/** A film that plays with its own sound (the jar on slide 19). */
export function YouTubeFilm({ id, from, to, title }) {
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
      if (typeof now === 'number' && now >= to) tell('pauseVideo')
    }
    window.addEventListener('message', hear)
    return () => { clearInterval(hello); window.removeEventListener('message', hear) }
  }, [to])
  return (
    <iframe
      ref={ref}
      className="h-full w-full"
      src={`${YT}/embed/${id}?start=${Math.floor(from)}&autoplay=1&rel=0&playsinline=1&iv_load_policy=3&enablejsapi=1`}
      title={title}
      referrerPolicy="strict-origin-when-cross-origin"
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      allowFullScreen
    />
  )
}

export function WhatIsMoving({ lang = 'en', isDisplayMode: big = false }) {
  const [i, setI] = useState(0)
  const [phase, setPhase] = useState('listen') // listen → heard → look → told
  const [told, setTold] = useState([])
  const sound = useRef(null)
  const f = FILMS[i]
  const rtl = lang === 'he' ? 'rtl' : undefined
  const last = i === FILMS.length - 1
  const allTold = told.length === FILMS.length

  useEffect(() => () => sound.current?.pause(), [])
  const listen = () => {
    sound.current?.pause()
    sound.current = new Audio(f.hear)
    sound.current.play().catch(() => {})
    setPhase((p) => (p === 'listen' ? 'heard' : p))
  }
  const look = () => { sound.current?.pause(); setPhase('look') }
  const tell = () => { setPhase('told'); setTold((l) => (l.includes(i) ? l : [...l, i])) }
  const go = (k) => { sound.current?.pause(); setI(k); setPhase('listen') }
  const restart = () => { setTold([]); go(0) }
  const filming = phase === 'look' || phase === 'told'

  return (
    <div className="flex h-full w-full flex-col gap-3 select-none">
      <div className="flex min-h-0 flex-1 items-stretch justify-center gap-[1.6%]">
        {/* the photo and its question, or the slow-motion loop */}
        <div className="relative h-full overflow-hidden rounded-2xl bg-black" style={{ aspectRatio: '16 / 9', maxWidth: '66%' }}>
          {filming ? (
            <>
              <YouTubeLoop key={`y${i}`} id={f.yt} from={f.from} to={f.to} title={pick3(lang, f.name)} lang={lang} photo={f.photo} at={f.at} />
              <span dir={rtl} className={`absolute start-[3%] top-[4%] flex items-center gap-2 rounded-full bg-black/75 px-4 py-1.5 font-black text-white ${big ? 'text-[clamp(0.9rem,1.6vw,1.9rem)]' : 'text-base'}`}>
                <Snail className="h-[1.2em] w-[1.2em] text-[#ffc800]" strokeWidth={2.5} />
                {t(lang, 'Slow motion · too slow to hear', 'Au ralenti · trop lent pour l’entendre', 'הילוך איטי · איטי מדי כדי לשמוע')}
              </span>
            </>
          ) : (
            <button type="button" onClick={listen} className="group absolute inset-0 block h-full w-full text-start" aria-label={t(lang, 'Listen', 'Écouter', 'הקשיבו')}>
              <img src={f.photo} alt={pick3(lang, f.name)} draggable={false} className="h-full w-full object-cover" style={{ objectPosition: f.at }} />
              <span className="absolute left-1/2 top-[40%] flex aspect-square w-[15%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#4a8b23] text-white shadow-2xl ring-[6px] ring-white/90 transition-transform group-hover:scale-105">
                <Volume2 className="h-1/2 w-1/2" strokeWidth={2.5} />
              </span>
              <span dir={rtl} className="absolute inset-x-0 bottom-0 block bg-gradient-to-t from-black/90 via-black/70 to-transparent px-[4%] pb-[3%] pt-[9%] font-black leading-tight text-white text-[clamp(1.05rem,2.5vw,3.1rem)] short:!text-lg">
                {pick3(lang, f.ask)}
              </span>
            </button>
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
                      <span className={`block font-black leading-[1.05] text-[#c25e12] short:!text-sm ${pick3(lang, g.part).length > 18 ? 'text-[clamp(0.8rem,1.5vw,1.9rem)]' : 'text-[clamp(0.95rem,2vw,2.5rem)]'}`}>{pick3(lang, g.part)}</span>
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
            {t(lang, 'What is the same in all four?', 'Qu’est-ce qui est pareil dans les quatre ?', 'מה אותו הדבר בכל הארבעה?')}
          </span>
        )}
        <Btn big={big} tone={phase === 'listen' ? 'green' : 'blue'} icon={Volume2} onClick={listen}>
          {say(lang, phase === 'listen' ? t(lang, 'Listen', 'Écouter', 'הקשיבו') : t(lang, 'Listen again', 'Réécouter', 'שוב'))}
        </Btn>
        {phase === 'heard' && <Btn big={big} tone="orange" icon={Snail} onClick={look}>{say(lang, t(lang, 'Look in slow motion', 'Voir au ralenti', 'צפו בהילוך איטי'))}</Btn>}
        {phase === 'look' && <Btn big={big} tone="orange" icon={Eye} onClick={tell}>{say(lang, t(lang, 'What moved?', 'Qu’est-ce qui a bougé ?', 'מה זז?'))}</Btn>}
        {phase === 'told' && !last && <Btn big={big} tone="orange" icon={ChevronRight} onClick={() => go(i + 1)}>{say(lang, t(lang, 'Next', 'Suivant', 'הבא'))}</Btn>}
        {phase === 'told' && last && <Btn big={big} tone="slate" icon={RotateCcw} onClick={restart}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מהתחלה'))}</Btn>}
      </div>
    </div>
  )
}
