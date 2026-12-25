// SCREEN 2. Four real recordings. Hear one, then tap the part of the photo that moves to make
// it. The right part lights up green and the same thing plays in slow motion (the deck's films,
// embedded, silent). A wrong tap is told what it hit. One mark a sound, half after a miss.
import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Snail } from 'lucide-react'
import { FilmLoop } from '../../../../../../classroom/content/y7-science/U06_1/filmloop.jsx'
import drumPhoto from '../../../../../../classroom/content/y7-science/U06_1/images/drum.jpg'
import guitarPhoto from '../../../../../../classroom/content/y7-science/U06_1/images/guitar.jpg'
import mosquitoPhoto from '../../../../../../classroom/content/y7-science/U06_1/images/mosquito.jpg'
import singerPhoto from '../../../../../../classroom/content/y7-science/U06_1/images/singer.jpg'
import hearDrum from '../../../../../../classroom/content/y7-science/U06_1/images/hear-drum.mp3'
import hearGuitar from '../../../../../../classroom/content/y7-science/U06_1/images/hear-guitar.mp3'
import hearMosquito from '../../../../../../classroom/content/y7-science/U06_1/images/hear-mosquito.mp3'
import hearVoice from '../../../../../../classroom/content/y7-science/U06_1/images/hear-voice.mp3'
import { Frame, Go, SoundBar, Told } from '../../../../components/scenes/kit.jsx'
import { coverBox, pick3, t, useSounds } from '../../../../components/scenes/kit.js'
import { canPlay, peaks, play, stopAll } from '../../../../utils/soundDesk.js'
import { worth } from '../../../../utils/soundMarks.js'

// Places are parts of the photo (0–1 across, 0–1 down), [x, y, rx, ry, turn]. The first is right.
const SOUNDS = [
  {
    id: 'drum', photo: drumPhoto, hear: hearDrum, keep: [0.62, 0.7],
    ask: ['A drum. Tap the part that moves to make the sound.', 'Un tambour. Touche la partie qui bouge et fait le son.', 'תוף. לחצו על החלק שזז ועושה את הקול.'],
    at: [0.73, 0.765, 0.15, 0.24, 0],
    part: ['the skin of the drum', 'la peau du tambour', 'העור של התוף'],
    rate: ['about 80 times a second', 'environ 80 fois par seconde', 'בערך 80 פעמים בשנייה'],
    film: { yt: 'fBZ_DkihTPs', from: 23.05, to: 28.3, zoom: 1.18, x: 0.4, y: 0.5 }, ring: [93, 45, 83, 38, 6],
    near: [[[0.39, 0.06, 0.18, 0.08, 0], ['The stick starts it. Which part goes on moving after the hit?', 'La baguette commence. Quelle partie continue de bouger après le coup ?', 'המקל מתחיל את זה. איזה חלק ממשיך לזוז אחרי המכה?']]],
    miss: ['That part does not make the sound. What did the stick hit?', 'Cette partie ne fait pas le son. Qu’est-ce que la baguette a frappé ?', 'החלק הזה לא עושה את הקול. במה המקל הכה?'],
  },
  {
    id: 'guitar', photo: guitarPhoto, hear: hearGuitar, keep: [0.55, 0.42],
    ask: ['A guitar. Tap the part that moves first.', 'Une guitare. Touche la partie qui bouge en premier.', 'גיטרה. לחצו על החלק שזז ראשון.'],
    at: [0.552, 0.37, 0.042, 0.4, 0],
    part: ['the string', 'la corde', 'המיתר'],
    rate: ['about 100 times a second', 'environ 100 fois par seconde', 'בערך 100 פעמים בשנייה'],
    film: { yt: 'PETuX_pXLNU', from: 9.3, to: 15.6, zoom: 1.4, x: 0.42, y: 0.56 }, ring: [61, 48, 9, 28, 3],
    near: [],
    miss: ['Not that. What does your finger pull?', 'Pas ça. Qu’est-ce que ton doigt pince ?', 'לא זה. על מה האצבע פורטת?'],
  },
  {
    id: 'mosquito', photo: mosquitoPhoto, hear: hearMosquito, keep: [0.5, 0.35],
    ask: ['Zzzzz! Tap the part that makes this sound.', 'Zzzzz ! Touche la partie qui fait ce son.', 'זזזזז! לחצו על החלק שעושה את הקול הזה.'],
    at: [0.55, 0.275, 0.1, 0.1, 8],
    part: ['the wings', 'les ailes', 'הכנפיים'],
    rate: ['about 700 times a second', 'environ 700 fois par seconde', 'בערך 700 פעמים בשנייה'],
    film: { yt: '9uBuKDkyZVY', from: 10.5, to: 15.6, follow: [[10.5, 0, 0], [12.2, -6, 0], [13.4, -13, 2], [14.6, -19, 7], [15.6, -21, 12]] }, ring: [80, 15, 31, 18, 18],
    near: [[[0.37, 0.48, 0.07, 0.12, 0], ['Not its mouth. It makes this sound when it flies.', 'Pas sa bouche. Il fait ce son quand il vole.', 'לא הפה. הוא עושה את הקול הזה כשהוא עף.']]],
    miss: ['Not that. It makes this sound when it flies.', 'Pas ça. Il fait ce son quand il vole.', 'לא זה. הוא עושה את הקול הזה כשהוא עף.'],
  },
  {
    id: 'voice', photo: singerPhoto, hear: hearVoice, keep: [0.72, 0.42],
    ask: ['Put a hand on your neck and say “aaaah”. Now tap the part of the singer that moves.', 'Mets une main sur ton cou et dis « aaaah ». Touche maintenant la partie de la chanteuse qui bouge.', 'שימו יד על הצוואר ואמרו "אאאה". עכשיו לחצו על החלק של הזמרת שזז.'],
    at: [0.738, 0.5, 0.05, 0.075, 0],
    part: ['the vocal cords, in her neck', 'les cordes vocales, dans son cou', 'מיתרי הקול, בתוך הצוואר'],
    rate: ['about 380 times a second', 'environ 380 fois par seconde', 'בערך 380 פעמים בשנייה'],
    film: { yt: '9kHdhbEnhoA', from: 25.2, to: 30.6, shift: -0.11 }, ring: [76, 37, 13, 31, 0],
    near: [
      [[0.727, 0.37, 0.05, 0.09, 0], ['The mouth shapes the sound. Where did your hand feel it?', 'La bouche donne sa forme au son. Où ta main l’a-t-elle senti ?', 'הפה נותן לקול צורה. איפה היד שלכם הרגישה אותו?']],
      [[0.72, 0.75, 0.05, 0.25, 0], ['That is the microphone. Whose voice does it hear?', 'C’est le microphone. Quelle voix entend-il ?', 'זה המיקרופון. את הקול של מי הוא שומע?']],
    ],
    miss: ['Not there. Where did your hand feel it?', 'Pas là. Où ta main l’a-t-elle senti ?', 'לא שם. איפה היד שלכם הרגישה את זה?'],
  },
]
const PHOTO = { w: 1100, h: 619 }
const inside = ([x, y, rx, ry, turn = 0], px, py) => {
  const a = (-turn * Math.PI) / 180
  const dx = px - x
  const dy = py - y
  const u = dx * Math.cos(a) - dy * Math.sin(a)
  const v = dx * Math.sin(a) + dy * Math.cos(a)
  return (u / rx) ** 2 + (v / ry) ** 2 <= 1
}

export function Movers({ lang, done, data, onDone }) {
  const sounds = useSounds(Object.fromEntries(SOUNDS.map((s) => [s.id, s.hear])))
  const [k, setK] = useState(done ? SOUNDS.length - 1 : 0)
  const [misses, setMisses] = useState(0)
  const [told, setTold] = useState(done)
  const [spot, setSpot] = useState(null) // the last wrong tap: { x, y, text }
  const [playing, setPlaying] = useState(null)
  const [films, setFilms] = useState({})
  const marks = useRef(data?.marks || [])
  const s = SOUNDS[k]
  const last = k === SOUNDS.length - 1
  const buffer = sounds[s.id]
  const bars = useMemo(() => (buffer ? peaks(buffer, 34) : Array(34).fill(0.15)), [buffer])

  const listen = () => {
    if (!buffer) return
    stopAll()
    play(buffer, { loud: 1 })
    setPlaying({ at: performance.now(), ms: buffer.duration * 1000 })
  }
  // The next sound plays by itself, once the page may make sound.
  const auto = useRef(null)
  useEffect(() => {
    if (told || !buffer || auto.current === s.id || !canPlay()) return
    auto.current = s.id
    listen()
  })
  useEffect(() => {
    if (!playing) return undefined
    const id = setTimeout(() => setPlaying(null), playing.ms)
    return () => clearTimeout(id)
  }, [playing])

  const tap = (px, py) => {
    if (told) return
    if (inside(s.at, px, py)) {
      setSpot(null); setTold(true)
      marks.current = [...marks.current.slice(0, k), worth(misses)]
      if (last) onDone(marks.current.reduce((a, b) => a + b, 0), { marks: marks.current })
      return
    }
    const hit = s.near.find(([at]) => inside(at, px, py))
    setMisses((m) => m + 1)
    setSpot({ x: px, y: py, text: pick3(lang, hit ? hit[1] : s.miss) })
  }
  const next = () => { stopAll(); setPlaying(null); setTold(false); setMisses(0); setSpot(null); setK(k + 1) }
  const filming = told && films[s.id] === 'ready'
  const loaded = told && !last ? [k, k + 1] : [k]

  return (
    <Frame lang={lang} photo done={done}
      ask={told ? null : pick3(lang, s.ask)}
      say={told
        ? { kind: 'good', text: filming || films[s.id] === 'trouble' ? t(lang, 'In slow motion you can see it move.', 'Au ralenti, on la voit bouger.', 'בהילוך איטי רואים את זה זז.') : t(lang, 'Yes! The slow-motion film is coming…', 'Oui ! Le film au ralenti arrive…', 'כן! הסרט בהילוך איטי בדרך…') }
        : spot ? { kind: 'miss', text: spot.text } : { kind: 'hint', text: t(lang, `Sound ${k + 1} of 4. Listen, then tap the photo.`, `Son ${k + 1} sur 4. Écoute, puis touche la photo.`, `קול ${k + 1} מתוך 4. הקשיבו, ואז לחצו על התמונה.`) }}
      actions={told && !last ? <Go icon={ArrowRight} onClick={next}>{t(lang, 'Next sound', 'Son suivant', 'הקול הבא')}</Go> : null}
      under={(box) => {
        const p = coverBox(PHOTO, box, ...s.keep)
        const px = ([x, y, rx, ry, turn = 0]) => ({ cx: p.x + x * p.w, cy: p.y + y * p.h, rx: rx * p.w, ry: ry * p.h, turn })
        const right = px(s.at)
        const fw = Math.min(box.w, (box.h * 16) / 9)
        const fh = (fw * 9) / 16
        return (
          <>
            <img src={s.photo} alt="" draggable={false} className="absolute max-w-none" style={{ left: p.x, top: p.y, width: p.w, height: p.h, filter: 'blur(14px) brightness(.35)' }} />
            <div className="absolute" style={{ left: (box.w - fw) / 2, top: (box.h - fh) / 2, width: fw, height: fh }}>
              {loaded.map((n) => (
                <div key={SOUNDS[n].id} className="absolute inset-0" style={{ zIndex: n === k ? 1 : 0 }}>
                  <FilmLoop film={SOUNDS[n].film} title={pick3(lang, SOUNDS[n].part)} onChange={(w) => setFilms((f) => ({ ...f, [SOUNDS[n].id]: w }))}>
                    {n === k && filming && <Ring at={s.ring} />}
                  </FilmLoop>
                </div>
              ))}
            </div>
            <div className={`absolute inset-0 z-[2] cursor-crosshair overflow-hidden transition-opacity duration-500 ${filming ? 'pointer-events-none opacity-0' : ''}`}
              onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); tap((e.clientX - r.left - p.x) / p.w, (e.clientY - r.top - p.y) / p.h) }}>
              <img src={s.photo} alt={pick3(lang, s.ask)} draggable={false} className="absolute max-w-none" style={{ left: p.x, top: p.y, width: p.w, height: p.h }} />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/75 via-transparent to-black/55" />
              <svg className="pointer-events-none absolute inset-0 h-full w-full">
                {told && <g transform={`rotate(${right.turn} ${right.cx} ${right.cy})`}><ellipse className="scene-shake" {...right} fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="12" /><ellipse {...right} fill="none" stroke="#7bdc3a" strokeWidth="7" /></g>}
              </svg>
              {spot && !told && (
                <span key={`${spot.x}`} className="pointer-events-none absolute -ml-5 -mt-5 flex h-10 w-10 items-center justify-center rounded-full border-4 border-white bg-black/60 text-xl font-black text-white animate-in zoom-in-50" style={{ left: p.x + spot.x * p.w, top: p.y + spot.y * p.h }}>×</span>
              )}
            </div>
          </>
        )
      }}>
      {(box) => (
        <div className="pointer-events-none flex h-full flex-col items-start justify-end gap-3 p-4 sm:p-6 short:!p-2">
          {filming && (
            <span dir={lang === 'he' ? 'rtl' : undefined} className="absolute end-4 top-4 flex items-center gap-2 rounded-full bg-black/70 px-4 py-1.5 text-sm font-black text-white sm:text-base">
              <Snail className="h-5 w-5 text-[#ffc800]" strokeWidth={2.5} />{t(lang, 'Slow motion · no sound', 'Au ralenti · sans son', 'הילוך איטי · בלי קול')}
            </span>
          )}
          {told && <Told size={Math.max(20, Math.min(44, box.w * 0.032))} small={pick3(lang, s.rate)}>{pick3(lang, s.part)}</Told>}
          {!filming && <div className="pointer-events-auto"><SoundBar bars={bars} playing={playing} onClick={listen} next={!told} width={Math.max(230, Math.min(400, box.w * 0.34))} label={t(lang, 'Listen', 'Écouter', 'האזנה')} /></div>}
        </div>
      )}
    </Frame>
  )
}

function Ring({ at: [cx, cy, rx, ry, turn] }) {
  return (
    <g transform={`rotate(${turn} ${cx} ${cy})`} fill="none">
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} stroke="#000" strokeOpacity=".5" strokeWidth="2.4" />
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} stroke="#7bdc3a" strokeWidth="1.3" />
    </g>
  )
}
