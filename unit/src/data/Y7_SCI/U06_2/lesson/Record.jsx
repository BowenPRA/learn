// SCREEN 11. An echo nobody wants. A singer (a real recording) in a bare room: the student hears
// the echo, then puts three soft things in, and after each one she sings again and less comes
// back. Hard, smooth things are crossed out with the reason. The echo is worked out from the
// recording (STUDIO in utils/echoMarks.js), and drawn: blue is her voice, orange the echo.
import { useEffect, useRef, useState } from 'react'
import { Mic } from 'lucide-react'
import hearVoice from '../../../../../../classroom/content/y7-science/U06_1/images/hear-voice.mp3'
import carpet from '../../../../../../classroom/content/y7-science/U06_2/images/carpet.jpg'
import curtain from '../../../../../../classroom/content/y7-science/U06_2/images/curtain.jpg'
import foam from '../../../../../../classroom/content/y7-science/U06_2/images/foam.jpg'
import glass from '../../../../../../classroom/content/y7-science/U06_2/images/glass.jpg'
import metal from '../../../../../../classroom/content/y7-science/U06_2/images/metal.jpg'
import tiles from '../../../../../../classroom/content/y7-science/U06_2/images/tiles.jpg'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { INK, pick3, t, useSounds } from '../../../../components/scenes/kit.js'
import { inPlace, peaks, play, stopAll } from '../../../../utils/soundDesk.js'
import { STUDIO } from '../../../../utils/echoMarks.js'
import { worth } from '../../../../utils/soundMarks.js'
import { SKIN } from '../../U06_1/art.js'
import { BACK, OUT } from './guesses.js'

const USE = [0.35, 1.15] // the part of the recording that is sung each time
const SHOWN = 3.4 // seconds the strip shows
const THINGS = [
  { id: 'glass', pic: glass, words: ['a big window', 'une grande fenêtre', 'חלון גדול'], why: ['Glass is hard and smooth: it reflects the sound. Tap something soft.', 'Le verre est dur et lisse : il réfléchit le son. Touche quelque chose de mou.', 'זכוכית קשה וחלקה: היא מחזירה את הקול. לחצו על משהו רך.'] },
  { id: 'curtain', pic: curtain, good: true, words: ['thick curtains', 'des rideaux épais', 'וילונות עבים'] },
  { id: 'metal', pic: metal, words: ['a metal door', 'une porte en métal', 'דלת מתכת'], why: ['Metal is hard and flat: it reflects the sound. Tap something soft.', 'Le métal est dur et plat : il réfléchit le son. Touche quelque chose de mou.', 'מתכת קשה ושטוחה: היא מחזירה את הקול. לחצו על משהו רך.'] },
  { id: 'foam', pic: foam, good: true, words: ['foam on the walls', 'de la mousse sur les murs', 'ספוג על הקירות'] },
  { id: 'carpet', pic: carpet, good: true, words: ['a carpet', 'un tapis', 'שטיח'] },
  { id: 'tiles', pic: tiles, words: ['shiny tiles', 'du carrelage brillant', 'אריחים מבריקים'], why: ['Tiles are hard and smooth, like in a bathroom. Tap something soft.', 'Le carrelage est dur et lisse, comme dans une salle de bains. Touche quelque chose de mou.', 'אריחים קשים וחלקים, כמו בחדר אמבטיה. לחצו על משהו רך.'] },
]
const GOOD = THINGS.filter((x) => x.good).map((x) => x.id)

export function Record({ lang, done, onDone }) {
  const sounds = useSounds({ voice: hearVoice })
  const [inside, setInside] = useState(done ? GOOD : [])
  const [wrong, setWrong] = useState([])
  const [miss, setMiss] = useState(null)
  const [heard, setHeard] = useState(done)
  const [strip, setStrip] = useState(null) // { bars, n, turn }
  const misses = useRef(0)
  const told = inside.length === GOOD.length
  const alive = useRef(true)
  useEffect(() => { alive.current = true; return () => { alive.current = false } }, [])

  const sing = async (n) => {
    stopAll()
    const sound = await inPlace(sounds.voice, { ...STUDIO[n], use: USE })
    if (!alive.current) return
    const bars = Array(68).fill(0)
    peaks(sound, Math.round((68 * sound.duration) / SHOWN)).forEach((v, i) => { if (i < 68) bars[i] = v ** 0.55 }) // near to how loud it seems to an ear
    stopAll()
    play(sound, { loud: 0.9 })
    setStrip((s) => ({ bars, n, turn: (s?.turn || 0) + 1 }))
    setHeard(true)
  }
  const add = (x) => {
    if (!x.good) { misses.current += 1; setWrong((l) => [...l, x.id]); setMiss(x.why); return }
    const now = [...inside, x.id]
    setInside(now); setMiss(null); sing(now.length)
    if (now.length === GOOD.length) onDone(misses.current ? (misses.current > 1 ? 1 : 1.5) : 2 * worth(0))
  }
  return (
    <Frame lang={lang} dark done={done || told}
      ask={told ? t(lang, 'Now you hear only the singer.', 'Maintenant, on n’entend que la chanteuse.', 'עכשיו שומעים רק את הזמרת.')
        : !heard ? t(lang, 'She wants to record a song in this empty room. Listen first.', 'Elle veut enregistrer une chanson dans cette salle vide. Écoute d’abord.', 'היא רוצה להקליט שיר בחדר הריק הזה. קודם הקשיבו.')
          : t(lang, 'This echo is unwanted: we do not want it. Put three things in the room to stop it.', 'Cet écho est indésirable : on n’en veut pas. Mets trois choses dans la salle pour l’arrêter.', 'ההד הזה לא רצוי: אנחנו לא רוצים אותו. שימו בחדר שלושה דברים שיעצרו אותו.')}
      say={told ? { kind: 'good', text: t(lang, 'Soft things stop echoes. That is why recording rooms and cinemas are full of them.', 'Les choses molles arrêtent les échos. C’est pourquoi les studios et les cinémas en sont pleins.', 'דברים רכים עוצרים הדים. לכן אולפנים ובתי קולנוע מלאים בהם.') }
        : miss ? { kind: 'miss', text: pick3(lang, miss) }
          : { kind: 'hint', text: !heard ? t(lang, 'Sound on! Press Sing.', 'Mets le son ! Appuie sur Chanter.', 'הדליקו את הקול! לחצו על שירה.')
            : inside.length ? t(lang, `Less echo! ${3 - inside.length} more. Tap a photo.`, `Moins d’écho ! Encore ${3 - inside.length}. Touche une photo.`, `פחות הד! עוד ${3 - inside.length}. לחצו על תמונה.`) : t(lang, 'Tap a photo to put it in the room. She sings again.', 'Touche une photo pour la mettre dans la salle. Elle chante encore.', 'לחצו על תמונה כדי לשים אותה בחדר. היא תשיר שוב.') }}
      actions={<Go tone={heard ? 'plain' : 'next'} icon={Mic} disabled={!sounds.voice} onClick={() => sing(inside.length)}>{t(lang, 'Sing', 'Chanter', 'שירה')}</Go>}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const pad = box.w < 700 ? 8 : 20
        const shelf = upright ? { h: Math.min(250, box.h * 0.42), w: box.w } : { w: Math.min(460, box.w * 0.38), h: box.h }
        return (
          <div className={`flex h-full ${upright ? 'flex-col' : ''}`} style={{ padding: `${pad * 0.6}px ${pad}px`, gap: pad * 0.7 }}>
            <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-2xl border-2 border-slate-600">
              <div className="relative min-h-0 flex-1">
              <Room inside={inside} lang={lang} />
              </div>
              <Heard strip={strip} lang={lang} />
            </div>
            <div className={`grid shrink-0 gap-2 ${upright ? 'grid-cols-3' : 'grid-cols-2'}`} style={upright ? { height: shelf.h } : { width: shelf.w }}>
              {THINGS.map((x) => {
                const used = inside.includes(x.id)
                const bad = wrong.includes(x.id)
                return (
                  <button key={x.id} type="button" onClick={() => add(x)} disabled={!heard || used || bad || told} className={`relative min-h-0 overflow-hidden rounded-2xl border-[3px] transition-all ${used ? 'border-[#7bdc3a]' : bad ? 'border-slate-600 opacity-45' : heard && !told ? 'border-white hover:border-[#1cb0f6] active:scale-95' : 'border-slate-600 opacity-60'}`}>
                    <img src={x.pic} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
                    <span dir={lang === 'he' ? 'rtl' : undefined} className={`absolute inset-x-0 bottom-0 px-1.5 py-1 text-center text-[13px] font-black leading-tight text-white sm:text-lg short:!text-[13px] ${used ? 'bg-[#3d7a1c]' : 'bg-black/75'} ${bad ? 'line-through' : ''}`}>{t(lang, ...x.words)}</span>
                  </button>
                )
              })}
            </div>
          </div>
        )
      }}
    </Frame>
  )
}

const SINGER = `<path d="M 470 520 L 462 640 M 502 520 L 512 640" stroke="#334155" stroke-width="22" stroke-linecap="round"/>
  <path d="M 436 540 Q 440 380 486 372 Q 532 380 536 540 Z" fill="#b0307a" stroke="${INK}" stroke-width="5"/>
  <path d="M 520 400 Q 560 420 566 388" fill="none" stroke="${SKIN}" stroke-width="19" stroke-linecap="round"/>
  <path d="M 442 330 Q 436 270 486 266 Q 534 270 530 330 Q 536 380 520 392 L 452 392 Q 436 380 442 330 Z" fill="#2d2a26"/>
  <circle cx="488" cy="326" r="37" fill="${SKIN}" stroke="${INK}" stroke-width="5"/><path d="M 450 318 Q 470 284 526 312 Q 520 280 486 280 Q 456 282 450 318 Z" fill="#2d2a26"/>
  <circle cx="500" cy="322" r="4.5" fill="${INK}"/><ellipse cx="511" cy="343" rx="9" ry="11" fill="#7d2b2b"/>
  <path d="M 566 380 V 640 M 536 640 H 596" stroke="#59626c" stroke-width="9" stroke-linecap="round"/><rect x="549" y="322" width="34" height="58" rx="17" fill="#8d98a3" stroke="${INK}" stroke-width="5"/>`

/** The room from the front, and what has been put in it. */
function Room({ inside, lang }) {
  const has = (id) => inside.includes(id)
  const live = 'animate-in fade-in duration-500'
  return (
      <svg viewBox="0 0 1000 720" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'A singer in a room', 'Une chanteuse dans une salle', 'זמרת בחדר')}>
        <defs>
          <clipPath id="u062-left"><path d="M0 0L190 90V540L0 720Z" /></clipPath><clipPath id="u062-right"><path d="M1000 0L810 90V540L1000 720Z" /></clipPath>
          <clipPath id="u062-floor"><path d="M300 565H700L800 690H200Z" /></clipPath>
        </defs>
        <rect width="1000" height="720" fill="#dfe5ea" />
        <path d="M0 0H1000L810 90H190Z" fill="#f3f6f8" /><path d="M0 0L190 90V540L0 720Z" fill="#cdd6de" /><path d="M1000 0L810 90V540L1000 720Z" fill="#c3cdd6" /><path d="M0 720L190 540H810L1000 720Z" fill="#a9b4be" />
        <path d="M0 0L190 90V540L0 720M1000 0L810 90V540L1000 720M190 90H810M190 540H810" fill="none" stroke="#7b8996" strokeWidth="4" />
        <rect x="600" y="170" width="160" height="200" fill="#9fd0ec" stroke="#5b6b7a" strokeWidth="9" /><path d="M680 170V370M600 270H760" stroke="#5b6b7a" strokeWidth="6" />
        {has('foam') && <g className={live}><image href={foam} x="0" y="0" width="190" height="720" preserveAspectRatio="xMidYMid slice" clipPath="url(#u062-left)" /><image href={foam} x="810" y="0" width="190" height="720" preserveAspectRatio="xMidYMid slice" clipPath="url(#u062-right)" /></g>}
        {has('curtain') && <image className={live} href={curtain} x="196" y="104" width="608" height="426" preserveAspectRatio="xMidYMid slice" />}
        {has('carpet') && <g className={live}><image href={carpet} x="190" y="550" width="620" height="150" preserveAspectRatio="xMidYMid slice" clipPath="url(#u062-floor)" /><path d="M300 565H700L800 690H200Z" fill="none" stroke="#7c1d1d" strokeWidth="6" /></g>}
        <g dangerouslySetInnerHTML={{ __html: SINGER }} />
      </svg>
  )
}

/** What is heard, drawn as it plays: her voice, then the echo. */
function Heard({ strip, lang }) {
  return (
    <div className="relative h-[21%] min-h-[58px] shrink-0 bg-[#07111c]">
      {strip && (
        <div dir="ltr" key={strip.turn} className="absolute inset-0">
          <svg viewBox="0 0 680 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" style={{ animation: `u062-show ${SHOWN}s linear both` }} aria-hidden="true">
            {strip.bars.map((v, i) => { const h = Math.max(2, v * 88); return <rect key={i} x={i * 10 + 2} y={50 - h / 2} width="6.5" height={h} rx="3" fill={(i / 68) * SHOWN < USE[1] ? OUT : BACK} /> })}
          </svg>
          <style>{'@keyframes u062-show { from { clip-path: inset(0 100% 0 0) } to { clip-path: inset(0 0 0 0) } }'}</style>
          <span dir={lang === 'he' ? 'rtl' : undefined} className="absolute bottom-full start-2 mb-1 rounded-full bg-black/70 px-3 py-0.5 text-xs font-black text-[#5cc3ff] sm:text-base">{t(lang, 'her voice', 'sa voix', 'הקול שלה')}</span>
          {strip.n < 3 && <span dir={lang === 'he' ? 'rtl' : undefined} className="absolute bottom-full mb-1 rounded-full bg-black/70 px-3 py-0.5 text-xs font-black text-[#ffab3d] sm:text-base" style={{ left: `${(USE[1] / SHOWN) * 100}%` }}>{t(lang, 'the echo', 'l’écho', 'ההד')}</span>}
        </div>
      )}
    </div>
  )
}
