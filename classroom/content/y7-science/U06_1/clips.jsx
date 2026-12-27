// content/y7-science/U06_1/clips.jsx
// WHAT IS MOVING? Listen first, then look (Mr Bowen, 24 December 2026). Four sounds, the
// same three steps each time, on four buttons that never move and always work:
//
//   Listen               a REAL recording at normal speed (images/hear-*.mp3, all from
//                        Commons: CREDITS.json), over a photo. The bars are that
//                        recording's own loudness, and they fill as it plays
//   Look in slow motion  the part that moves, filmed in slow motion, replaying like a GIF
//                        with NO sound: slowed down, a sound is a low rumble, so a
//                        slow-motion film can never carry its own. Listen goes back to
//                        the photo, so a sound never plays over a film
//   What moved?          a green line round the part, its name, and the list on the right
//   Next                 the next sound; after the fourth, "What is the same in all four?",
//                        with its answer under it, in the words slide 4 then names: vibrate
//
// Orange marks the button to press next. Green is the answer, and the button that gives it.
//
//   drum      the stick leaves and the skin goes on shaking        YouTube fBZ_DkihTPs
//   guitar    a finger lets the string go and it swings            YouTube PETuX_pXLNU
//   mosquito  a mosquito in the air, both wings beating            YouTube 9uBuKDkyZVY
//   voice     the vocal cords opening and shutting, three times    YouTube 9kHdhbEnhoA
//
// "Times a second" is measured from the recording the class hears, not from the film.
// The films are embedded, never copied (filmloop.jsx), and need the internet; the
// recordings do not.
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Volume2, Eye, Check, ChevronRight, RotateCcw, Snail, Play, LoaderCircle, WifiOff } from 'lucide-react'
import { useSlideButton } from '../../../src/lib/deckControls.js'
import { Answer } from '../../../src/components/Answers.jsx'
import { FilmLoop } from './filmloop.jsx'
import { t, pick3, fit } from './words.js'
import drumPhoto from './images/drum.jpg'
import guitarPhoto from './images/guitar.jpg'
import mosquitoPhoto from './images/mosquito.jpg'
import singerPhoto from './images/singer.jpg'
import hearDrum from './images/hear-drum.mp3'
import hearGuitar from './images/hear-guitar.mp3'
import hearMosquito from './images/hear-mosquito.mp3'
import hearVoice from './images/hear-voice.mp3'

const YT = 'https://www.youtube-nocookie.com'

// bars: the recording's loudness in 44 equal steps, 0–100, read from the file.
// ring: the ellipse round the part that moves, in the film's own 160 × 90.
const SOUNDS = [
  {
    photo: drumPhoto, at: '62% 50%', hear: hearDrum,
    bars: '29 28 82 100 74 66 60 52 44 39 37 33 28 27 26 23 21 19 20 18 17 16 15 16 14 14 14 13 13 13 13 13 13 12 12 12 12 10 9 7 7 6 6 6',
    film: { yt: 'fBZ_DkihTPs', from: 23.05, to: 28.3, zoom: 1.18, x: 0.4, y: 0.5 },
    ring: { cx: 93, cy: 45, rx: 83, ry: 38, turn: 6 },
    name: ['a drum', 'un tambour', 'תוף'],
    ask: ['A drum. Which part moves?', 'Un tambour. Quelle partie bouge ?', 'תוף. איזה חלק זז?'],
    part: ['the skin', 'la peau (skin)', 'העור (skin)'],
    rate: ['about 80 times a second', 'environ 80 fois par seconde', 'בערך 80 פעמים בשנייה'],
  },
  {
    photo: guitarPhoto, at: '50% 50%', hear: hearGuitar,
    bars: '100 85 62 44 34 34 36 36 33 32 30 29 28 26 26 25 21 20 20 19 19 20 20 19 20 19 18 16 15 15 15 15 14 13 12 11 10 9 8 7 6 6 6 6',
    film: { yt: 'PETuX_pXLNU', from: 9.3, to: 15.6, zoom: 1.4, x: 0.42, y: 0.56 },
    ring: { cx: 61, cy: 48, rx: 9, ry: 28, turn: 3 },
    name: ['a guitar', 'une guitare', 'גיטרה'],
    ask: ['A guitar. Which part moves?', 'Une guitare. Quelle partie bouge ?', 'גיטרה. איזה חלק זז?'],
    part: ['the string', 'la corde (string)', 'המיתר (string)'],
    rate: ['about 100 times a second', 'environ 100 fois par seconde', 'בערך 100 פעמים בשנייה'],
  },
  {
    photo: mosquitoPhoto, at: '50% 50%', hear: hearMosquito,
    bars: '8 12 13 13 31 98 96 100 86 95 91 96 75 80 90 80 77 65 55 37 16 77 80 70 72 77 82 71 64 74 82 70 68 78 67 65 66 53 49 46 39 28 19 9',
    film: { yt: '9uBuKDkyZVY', from: 10.5, to: 15.6, follow: [[10.5, 0, 0], [12.2, -6, 0], [13.4, -13, 2], [14.6, -19, 7], [15.6, -21, 12]] },
    lift: 0.075, // the words sit above the film's own credit line
    ring: { cx: 80, cy: 15, rx: 31, ry: 18, turn: 18 },
    name: ['a mosquito', 'un moustique', 'יתוש'],
    ask: ['Zzzzz! Which part makes the sound?', 'Zzzzz ! Quelle partie fait ce son ?', 'זזזזז! איזה חלק משמיע את הקול?'],
    part: ['the wings', 'les ailes (wings)', 'הכנפיים (wings)'],
    rate: ['about 700 times a second', 'environ 700 fois par seconde', 'בערך 700 פעמים בשנייה'],
  },
  {
    photo: singerPhoto, at: '78% 50%', hear: hearVoice,
    bars: '80 100 99 97 95 92 92 89 89 87 88 90 88 90 91 92 93 94 94 90 89 88 91 91 91 90 94 94 97 100 100 99 100 99 99 98 97 100 90 83 71 55 39 22',
    film: { yt: '9kHdhbEnhoA', from: 25.2, to: 30.6, shift: -0.11 },
    ring: { cx: 76, cy: 37, rx: 13, ry: 31, turn: 0 },
    name: ['your voice', 'ta voix', 'הקול שלכם'],
    ask: ['Hand on your neck. Say “aaaah”. What moves?', 'La main sur le cou. Dis « aaaah ». Qu’est-ce qui bouge ?', 'שימו יד על הצוואר. אמרו "אאאה". מה זז?'],
    part: ['the vocal cords', 'les cordes vocales (vocal cords)', 'מיתרי הקול (vocal cords)'],
    rate: ['about 380 times a second', 'environ 380 fois par seconde', 'בערך 380 פעמים בשנייה'],
  },
]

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

/** The size of a box in pixels, measured, so every part and every word scales with it. */
function useBox() {
  const ref = useRef(null)
  const [box, setBox] = useState(null)
  useLayoutEffect(() => {
    const el = ref.current
    const read = () => setBox((b) => (b && b.w === el.clientWidth && b.h === el.clientHeight ? b : { w: el.clientWidth, h: el.clientHeight }))
    read()
    const watch = new ResizeObserver(read)
    watch.observe(el)
    return () => watch.disconnect()
  }, [])
  return [ref, box]
}

/** The four recordings, loaded at once. `playing` is the one sounding now, or null. */
function useRecordings() {
  const list = useRef([])
  const [playing, setPlaying] = useState(null)
  useEffect(() => {
    const made = SOUNDS.map((s, k) => {
      const a = new Audio(s.hear)
      a.preload = 'auto'
      a.onplaying = () => setPlaying(k)
      a.onended = a.onpause = () => setPlaying((p) => (p === k ? null : p))
      return a
    })
    list.current = made
    return () => made.forEach((a) => { a.onplaying = a.onended = a.onpause = null; a.pause() })
  }, [])
  const stop = useCallback(() => list.current.forEach((a) => a.pause()), [])
  const play = useCallback((k) => {
    list.current.forEach((a, n) => { if (n !== k) a.pause() })
    const a = list.current[k]
    if (!a) return
    a.currentTime = 0
    a.play().catch(() => {})
  }, [])
  const part = useCallback((k) => { const a = list.current[k]; return a?.duration ? a.currentTime / a.duration : 0 }, [])
  return { playing, play, stop, part }
}

/** The recording as a voice message: its own loudness as bars, filling as it plays. */
function SoundBar({ k, on, part, onClick, size, label }) {
  const fill = useRef(null)
  useEffect(() => {
    const draw = (v) => { if (fill.current) fill.current.style.clipPath = `inset(0 ${100 - v * 100}% 0 0)` }
    if (!on) { draw(0); return undefined }
    let id
    const step = () => { draw(part(k)); id = requestAnimationFrame(step) }
    step()
    return () => cancelAnimationFrame(id)
  }, [on, k, part])
  const bars = SOUNDS[k].bars.split(' ').map((v, n) => <rect key={n} x={n * 10 + 2} width="6" rx="3" y={50 - v / 2} height={v} />)
  return (
    <button type="button" onClick={onClick} aria-label={label} dir="ltr"
      className="group flex items-center rounded-full bg-black/60 ring-2 ring-white/25 backdrop-blur-sm transition-colors hover:bg-black/75"
      style={{ width: size * 0.6, height: size * 0.092, padding: size * 0.011, gap: size * 0.02 }}>
      <span className={`flex aspect-square h-full shrink-0 items-center justify-center rounded-full text-white transition-colors ${on ? 'bg-[#58a828]' : 'bg-[#c25e12] group-hover:bg-[#d96c1a]'}`}>
        {on ? <Volume2 className="h-[58%] w-[58%]" strokeWidth={2.75} /> : <Play className="ml-[8%] h-[52%] w-[52%]" fill="currentColor" strokeWidth={2.5} />}
      </span>
      <span className="relative block h-[82%] flex-1" style={{ marginRight: size * 0.022 }}>
        <svg viewBox="0 0 440 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full fill-white/50">{bars}</svg>
        <svg ref={fill} viewBox="0 0 440 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full fill-[#9be15d]" style={{ clipPath: 'inset(0 100% 0 0)' }}>{bars}</svg>
      </span>
    </button>
  )
}

/** A green line that draws itself round the part that moves, dark underneath to show on any film. */
function Ring({ cx, cy, rx, ry, turn }) {
  return (
    <g transform={`rotate(${turn} ${cx} ${cy})`} fill="none" strokeLinecap="round">
      {[['#000', 0.5, 2.6], ['#7bdc3a', 1, 1.5]].map(([colour, opacity, width]) => (
        <ellipse key={colour} cx={cx} cy={cy} rx={rx} ry={ry} stroke={colour} strokeOpacity={opacity} strokeWidth={width} pathLength="1" strokeDasharray="1" style={{ animation: 'u061-ring .7s ease-out' }} />
      ))}
    </g>
  )
}

/** One of the four buttons. It keeps its place, its size and its words; orange means "press me next". */
function Step({ icon: Icon, label, next, answer, disabled, onClick, font, tall, wrap, rtl }) {
  const ref = useRef(null)
  useSlideButton(ref, onClick)
  return (
    <button ref={ref} type="button" onClick={onClick} disabled={disabled}
      className={`flex min-w-0 items-center justify-center rounded-xl border-2 border-b-[5px] px-2 font-black uppercase leading-tight tracking-wide transition-colors active:translate-y-[2px] active:border-b-2 disabled:pointer-events-none disabled:opacity-35 ${next ? (answer ? 'border-[#2c5a13] bg-[#3d7a1c] text-white hover:bg-[#478c22]' : 'border-[#a04a0e] bg-[#c25e12] text-white hover:bg-[#d06816]') : answer ? 'border-[#3d7a1c] bg-white text-[#2c5a13] hover:bg-[#eaf5e1] dark:bg-slate-700 dark:text-[#c4e8a8]' : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 dark:hover:bg-slate-600'} ${tall ? 'flex-col gap-1 py-1.5 text-center' : wrap ? '!leading-[1.1]' : 'whitespace-nowrap'}`}
      style={{ fontSize: font, gap: tall ? undefined : font * 0.6 }}>
      <Icon className="shrink-0" style={{ width: font * 1.35, height: font * 1.35 }} strokeWidth={3} />
      <span dir={rtl}>{label}</span>
    </button>
  )
}

export function WhatIsMoving({ lang = 'en' }) {
  const [ref, box] = useBox()
  const sound = useRecordings()
  const [i, setI] = useState(0) // 0–3 the sounds, 4 "What is the same?"
  const [view, setView] = useState('photo') // or 'film'
  const [did, setDid] = useState({ listen: [], look: [], tell: [] })
  const [films, setFilms] = useState({}) // what each film last said: 'loading', 'ready' or 'trouble'
  const [tries, setTries] = useState(0)
  const [same, setSame] = useState(false) // the answer to "What is the same in all four?"
  const rtl = lang === 'he' ? 'rtl' : undefined
  const n = SOUNDS.length
  const end = i === n
  const s = SOUNDS[Math.min(i, n - 1)]
  const told = did.tell.includes(i)
  const word = films[i] ?? 'loading'
  // This film, and once its answer is up the next one too, so that it is there when it is wanted.
  const loaded = end ? [] : told && i + 1 < n ? [i, i + 1] : [i]

  const mark = (what) => setDid((d) => (d[what].includes(i) ? d : { ...d, [what]: [...d[what], i] }))
  const listen = () => { setView('photo'); sound.play(i); mark('listen') }
  const look = () => { sound.stop(); setView('film'); mark('look'); if (word === 'trouble') { setFilms({}); setTries((k) => k + 1) } }
  const tell = () => { sound.stop(); setView('film'); mark('look'); mark('tell') }
  const go = (k) => { sound.stop(); setView('photo'); setI(k) }
  const restart = () => { setDid({ listen: [], look: [], tell: [] }); setSame(false); go(0) }
  const next = end || told ? 'next' : !did.listen.includes(i) ? 'listen' : !did.look.includes(i) ? 'look' : 'tell'

  // ── sizes, all from the measured box ──
  const W = box?.w ?? 0
  const H = box?.h ?? 0
  const upright = W < H * 1.15 // a phone held upright: the list goes under the picture
  const gap = Math.max(6, Math.min(W, H * 1.6) * 0.014)
  const stepH = upright ? 72 : Math.max(38, Math.min(84, H * 0.115))
  const stage = upright ? Math.min(W, (H - stepH - gap * 2 - 110) * (16 / 9)) : Math.min(W * 0.665, (H - stepH - gap * 1.4) * (16 / 9))
  const stageH = (stage * 9) / 16
  const list = upright ? W : Math.min(W - stage - gap, stage * 0.52)
  const group = upright ? W : stage + gap + list
  const rowH = upright ? Math.min(74, (H - stepH - stageH - gap * 3.5) / 2) : (stageH - gap * 3) / 4
  const rowW = upright ? (W - gap) / 2 : list
  const thumb = rowH * (upright ? 0.72 : 1.05)
  const textW = rowW - 8 - thumb - rowH * 0.24 // beside the photo

  const labels = {
    listen: t(lang, 'Listen', 'Écouter', 'הקשיבו'),
    look: t(lang, 'Look in slow motion', 'Voir au ralenti', 'צפו בהילוך איטי'),
    tell: t(lang, 'What moved?', 'Quelle partie ?', 'מה זז?'),
    next: end ? t(lang, 'Start again', 'Encore', 'מהתחלה') : i === n - 1 ? t(lang, 'What is the same?', 'Le point commun ?', 'מה משותף?') : t(lang, 'Next', 'Suivant', 'הבא'),
  }
  const longest = Math.max(...[labels.look, 'What is the same?'].map((l) => l.length))
  const stepFont = upright ? Math.max(10, Math.min(13, W * 0.031)) : Math.min(25, (group / 4 - gap - 46) / (longest * 0.76))
  const wrap = !upright && stepFont < 11 // a phone on its side: a long label takes two lines

  const question = view === 'film' ? t(lang, 'What is moving?', 'Qu’est-ce qui bouge ?', 'מה זז?') : pick3(lang, s.ask)
  const big = (text, max) => fit(text, stage * 0.92, stage * max, 0.56)
  const filming = view === 'film' && word === 'ready'
  const waiting = view === 'film' && word !== 'ready'
  const chip = 'absolute flex items-center rounded-full bg-black/70 font-black text-white'
  // top right in every language: the moving parts are on the left of the films
  const chipSize = { top: stage * 0.02, right: stage * 0.02, fontSize: Math.max(11, stage * 0.0245), padding: `${stage * 0.006}px ${stage * 0.018}px`, gap: stage * 0.01 }

  return (
    <div ref={ref} className="flex h-full w-full select-none flex-col items-center justify-center" style={{ gap: gap * 1.4 }}>
      {box && (
        <>
          <div className={`flex ${upright ? 'flex-col items-center' : ''}`} style={{ gap }}>
            {/* the picture: a photo with its sound, or the film */}
            <div className="relative shrink-0 overflow-hidden rounded-2xl bg-black" style={{ width: stage, height: stageH }}>
              {end ? (
                <>
                  <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-[3px]">
                    {SOUNDS.map((g) => <img key={g.name[0]} src={g.photo} alt="" draggable={false} className="h-full w-full object-cover" style={{ objectPosition: g.at }} />)}
                  </div>
                  <div className="absolute inset-0 bg-black/60" />
                  <div dir={rtl} className="absolute inset-0 flex flex-col items-center justify-center px-[6%] text-center font-black leading-[1.12] text-white" style={{ textWrap: 'balance', gap: stage * 0.045, fontSize: stage * 0.074, textShadow: '0 3px 18px rgba(0,0,0,.8)' }}>
                    {t(lang, 'What is the same in all four?', 'Qu’est-ce qui est pareil dans les quatre ?', 'מה אותו הדבר בכל הארבעה?')}
                    <Answer open={same} onToggle={() => setSame((v) => !v)} lang={lang} big small className="[text-shadow:none]">
                      {t(lang, 'They all move backwards and forwards, very fast.', 'Tout bouge d’avant en arrière, très vite.', 'הכול זז קדימה ואחורה, מהר מאוד.')}
                    </Answer>
                  </div>
                </>
              ) : (
                <>
                  <div className="absolute inset-0 isolate">
                    {loaded.map((k) => (
                      <div key={`${k}-${tries}`} className="absolute inset-0" style={{ zIndex: k === i ? 1 : 0 }}>
                        <FilmLoop film={SOUNDS[k].film} title={pick3(lang, SOUNDS[k].name)} onChange={(w) => setFilms((f) => ({ ...f, [k]: w }))}>
                          {k === i && told && <Ring {...s.ring} />}
                        </FilmLoop>
                      </div>
                    ))}
                  </div>
                  <style>{'@keyframes u061-ring { from { stroke-dashoffset: 1 } to { stroke-dashoffset: 0 } }'}</style>

                  <div className={`absolute inset-0 transition-opacity duration-200 ${filming ? 'pointer-events-none opacity-0' : ''}`}>
                    <img src={s.photo} alt={pick3(lang, s.name)} draggable={false} className="h-full w-full object-cover" style={{ objectPosition: s.at }} />
                  </div>

                  <span dir={rtl} className={chip} style={chipSize}>
                    {view === 'film'
                      ? <><Snail className="text-[#ffc800]" style={{ width: '1.2em', height: '1.2em' }} strokeWidth={2.5} />{t(lang, 'Slow motion · no sound', 'Au ralenti · sans son', 'הילוך איטי · בלי קול')}</>
                      : <><Volume2 className="text-[#9be15d]" style={{ width: '1.2em', height: '1.2em' }} strokeWidth={2.75} />{t(lang, 'Real sound · normal speed', 'Vrai son · vitesse normale', 'קול אמיתי · מהירות רגילה')}</>}
                  </span>

                  <div className="absolute inset-x-0 bottom-0 flex flex-col items-start bg-gradient-to-t from-black/90 via-black/60 to-transparent" style={{ padding: `${stage * 0.05}px ${stage * 0.035}px ${stage * (0.022 + (view === 'film' ? s.lift ?? 0 : 0))}px`, gap: stage * 0.016 }}>
                    {view === 'photo' && <SoundBar k={i} on={sound.playing === i} part={sound.part} onClick={listen} size={stage} label={labels.listen} />}
                    {waiting && (
                      <span dir={rtl} className="flex items-center rounded-full bg-black/70 font-black text-white" style={{ fontSize: stage * 0.026, padding: `${stage * 0.009}px ${stage * 0.022}px`, gap: stage * 0.012 }}>
                        {word === 'trouble'
                          ? <><WifiOff style={{ width: '1.2em', height: '1.2em' }} strokeWidth={2.75} />{t(lang, 'The film needs the internet. Press Look again.', 'Le film a besoin d’internet. Appuie encore sur Voir.', 'הסרט צריך אינטרנט. לחצו שוב על צפו.')}</>
                          : <><LoaderCircle className="animate-spin" style={{ width: '1.2em', height: '1.2em' }} strokeWidth={3} />{t(lang, 'The film is loading…', 'Le film arrive…', 'הסרט נטען…')}</>}
                      </span>
                    )}
                    <span dir={rtl} className="block w-full text-start font-black leading-[1.1] text-white" style={{ textShadow: '0 2px 10px rgba(0,0,0,.9)' }}>
                      {told ? (
                        <span className="flex flex-wrap items-center animate-in fade-in zoom-in-75 duration-300" style={{ columnGap: stage * 0.022, rowGap: stage * 0.01 }}>
                          <span className="flex items-center rounded-xl bg-[#3d7a1c]" style={{ fontSize: fit(pick3(lang, s.part), stage * 0.72, stage * 0.072, 0.56), padding: `${stage * 0.007}px ${stage * 0.02}px`, gap: stage * 0.012, textShadow: 'none' }}>
                            <Check style={{ width: '0.9em', height: '0.9em' }} strokeWidth={4} /><span className="block first-letter:uppercase">{pick3(lang, s.part)}</span>
                          </span>
                          <span style={{ fontSize: stage * 0.034 }}>{pick3(lang, s.rate)}</span>
                        </span>
                      ) : <span className="block" style={{ fontSize: big(question, 0.047) }}>{question}</span>}
                    </span>
                  </div>
                </>
              )}
            </div>

            {/* the list the class fills in */}
            <div className={upright ? 'grid w-full grid-cols-2' : 'flex flex-col'} style={{ gap }}>
              {SOUNDS.map((g, k) => {
                const known = did.tell.includes(k)
                const part = pick3(lang, g.part)
                // too long for one line (French, Hebrew): the English word goes on a second one
                const lines = !upright && fit(part, textW, rowH * 0.29, 0.56) < rowH * 0.2 ? part.split(/ (?=\()/) : [part]
                const partFont = upright ? Math.min(rowH * 0.2, textW * 0.145) : Math.min(...lines.map((l) => fit(l, textW, rowH * (lines.length > 1 ? 0.195 : 0.29), 0.56)))
                const rate = pick3(lang, g.rate)
                return (
                  <button key={g.name[0]} type="button" onClick={() => go(k)}
                    className={`flex items-center overflow-hidden rounded-2xl border-[4px] text-start transition-colors ${k === i || (end && known) ? 'border-[#c25e12] bg-[#fdf1e3]' : 'border-slate-200 bg-white hover:border-[#e2b48c] dark:border-slate-600'}`}
                    style={{ width: rowW, height: rowH, gap: rowH * 0.12, paddingInlineEnd: rowH * 0.08 }}>
                    <img src={g.photo} alt="" draggable={false} className="h-full shrink-0 object-cover" style={{ objectPosition: g.at, width: thumb }} />
                    <span dir={rtl} className="min-w-0 flex-1 leading-[1.12]">
                      <span className="block font-bold text-slate-600" style={{ fontSize: Math.min(rowH * 0.21, textW * (upright ? 0.17 : 0.12)) }}>{pick3(lang, g.name)}</span>
                      {known ? (
                        <>
                          <span className="block font-black text-[#3d7a1c]" style={{ fontSize: partFont }}>{lines.map((l) => <span key={l} className="block">{l}</span>)}</span>
                          {!upright && <span className="block font-bold text-slate-800" style={{ fontSize: fit(rate, textW, rowH * 0.21, 0.54) }}>{rate}</span>}
                        </>
                      ) : <span className="block font-black text-slate-400" style={{ fontSize: rowH * 0.32 }}>?</span>}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* the four steps, always in the same places */}
          <div className="relative grid shrink-0 grid-cols-4" style={{ width: group, height: stepH, gap: gap * 1.6 }}>
            <Step icon={Volume2} label={labels.listen} next={next === 'listen'} disabled={end} onClick={listen} font={wrap ? 10.5 : stepFont} tall={upright} wrap={wrap} rtl={rtl} />
            <Step icon={Snail} label={labels.look} next={next === 'look'} disabled={end} onClick={look} font={wrap ? 10.5 : stepFont} tall={upright} wrap={wrap} rtl={rtl} />
            <Step icon={Eye} label={labels.tell} answer next={next === 'tell'} disabled={end} onClick={tell} font={wrap ? 10.5 : stepFont} tall={upright} wrap={wrap} rtl={rtl} />
            <Step icon={end ? RotateCcw : ChevronRight} label={labels.next} next={next === 'next' && !end} onClick={end ? restart : () => go(i + 1)} font={wrap ? 10.5 : stepFont} tall={upright} wrap={wrap} rtl={rtl} />
          </div>
        </>
      )}
    </div>
  )
}
