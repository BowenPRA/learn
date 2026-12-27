// SCREEN 4. Back to the cave. Somebody stands in Sơn Đoòng (a real photo): tap them and the flute
// note goes out to the rock and comes back. Then the two key words go into two sentences, and the
// first guess from screen 1 comes back.
import { useRef, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import personPic from '../../../../../../classroom/content/y7-science/U06_2/images/cave-person.jpg'
import caveNote from '../../../../../../classroom/content/y7-science/U06_2/images/cave-note.mp3'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { coverBox, pick3, t, useFrames, useLater, useScene, useSounds } from '../../../../components/scenes/kit.js'
import Sentences from '../../../../components/scenes/Sentences.jsx'
import { play, stopAll } from '../../../../utils/soundDesk.js'
import { worth } from '../../../../utils/soundMarks.js'
import { BACK, GUESSES, OUT } from './guesses.js'

const AT = [0.553, 0.616] // the person, as parts of the photo
const LINES = [
  [['The sound hits the rock and is ', 'Le son touche la roche et il est ', 'הקול פוגע בסלע ו'], { gap: 'reflected', wide: 5 }, ['.', '.', '.']],
  [['A sound that comes back is called an ', 'Un son qui revient s’appelle un ', 'לקול שחוזר קוראים '], { gap: 'echo', wide: 4 }, ['.', '.', '.']],
]
const TILES = [
  { id: 'echo', gap: 'echo', words: ['echo', 'écho', 'הד'] },
  { id: 'absorbed', words: ['stopped', 'arrêté', 'נעצר'], why: ['If the rock stopped the sound, nothing would come back.', 'Si la roche arrêtait le son, rien ne reviendrait.', 'אם הסלע היה עוצר את הקול, שום דבר לא היה חוזר.'] },
  { id: 'reflected', gap: 'reflected', words: ['reflected', 'réfléchi', 'מוחזר'] },
  { id: 'vacuum', words: ['vacuum', 'vide', 'ריק'], why: ['A vacuum is empty space. The cave is full of air.', 'Le vide, c’est un espace sans rien. La grotte est pleine d’air.', 'ריק הוא מקום בלי כלום. המערה מלאה באוויר.'] },
]

/** Rings that go out from the person to the rock (blue) and come back (orange). */
function Rings({ x, y, r, t0 }) {
  const g = useRef(null)
  useFrames(() => {
    const s = t0.current == null ? 9 : (performance.now() - t0.current) / 1000
    ;[...(g.current?.children || [])].forEach((c, i) => {
      const u = s - i * 0.13
      const on = u > 0.02 && u < 2.5
      const home = u > 1.25
      c.setAttribute('r', on ? Math.max(4, (home ? 2.5 - u : u) * (r / 1.25)).toFixed(1) : 0)
      c.setAttribute('stroke', home ? BACK : OUT)
      c.setAttribute('stroke-width', home ? 9 : 4)
    })
  })
  return <g ref={g} fill="none">{[0, 1, 2].map((i) => <circle key={i} cx={x} cy={y} r="0" />)}</g>
}

export function Echo({ lang, done, onDone }) {
  const { notes } = useScene()
  const sounds = useSounds({ note: caveNote })
  const [phase, setPhase] = useState(done ? 'told' : 'tap') // tap → ring → fill → told
  const [miss, setMiss] = useState('')
  const [next, setNext] = useState(0)
  const { later, clear } = useLater()
  const t0 = useRef(null)
  const guess = GUESSES.find((g) => g.id === notes.guess)
  const call = () => {
    stopAll(); clear()
    play(sounds.note, { loud: 1 })
    t0.current = performance.now()
    if (phase === 'tap') { setPhase('ring'); later(2700, () => setPhase('fill')) }
  }
  const open = phase === 'tap' || phase === 'ring'
  return (
    <Frame lang={lang} photo done={done}
      ask={open ? t(lang, 'Somebody is standing in a huge cave. Tap them!', 'Quelqu’un est debout dans une grotte immense. Touche cette personne !', 'מישהו עומד במערה ענקית. לחצו עליו!')
        : phase === 'fill' ? t(lang, 'One note, and the cave answers. Finish the two sentences.', 'Une note, et la grotte répond. Complète les deux phrases.', 'צליל אחד, והמערה עונה. השלימו את שני המשפטים.')
          : t(lang, 'That is why you hear your voice again in a cave.', 'Voilà pourquoi tu entends encore ta voix dans une grotte.', 'לכן אתם שומעים שוב את הקול שלכם במערה.')}
      say={phase === 'told'
        ? { kind: 'good', text: guess ? (guess.right
          ? t(lang, 'Your first guess was right: the cave sends the sound back.', 'Ta première idée était juste : la grotte renvoie le son.', 'הניחוש הראשון שלכם היה נכון: המערה מחזירה את הקול.')
          : t(lang, `Your first guess was “${pick3(lang, guess.words)}”. Now you know: the cave sends the sound back.`, `Ta première idée : « ${pick3(lang, guess.words)} ». Maintenant tu sais : la grotte renvoie le son.`, `הניחוש הראשון שלכם היה "${pick3(lang, guess.words)}". עכשיו אתם יודעים: המערה מחזירה את הקול.`))
          : t(lang, 'An echo is a reflected sound.', 'Un écho est un son réfléchi.', 'הד הוא קול מוחזר.') }
        : miss ? { kind: 'miss', text: miss }
          : { kind: 'hint', text: phase === 'tap' ? t(lang, 'Look for a very small person on a rock.', 'Cherche une toute petite personne sur un rocher.', 'חפשו אדם קטן מאוד על סלע.')
            : phase === 'ring' ? t(lang, 'Blue goes out. Orange comes back.', 'Le bleu part. L’orange revient.', 'הכחול יוצא. הכתום חוזר.')
              : next ? t(lang, 'Good. Now tap the word for the second sentence.', 'Bien. Touche maintenant le mot de la deuxième phrase.', 'יפה. עכשיו לחצו על המילה למשפט השני.') : t(lang, 'Tap the word that goes in the orange box.', 'Touche le mot qui va dans la case orange.', 'לחצו על המילה שמתאימה לתיבה הכתומה.') }}
      actions={open ? null : <Go tone="plain" icon={RotateCcw} onClick={call}>{t(lang, 'Hear it again', 'Réécouter', 'לשמוע שוב')}</Go>}
      under={(box) => {
        const p = coverBox({ w: 1300, h: 965 }, box, AT[0], 0.56)
        const [x, y] = [p.x + p.w * AT[0], p.y + p.h * AT[1]]
        return (
          <>
            <img src={personPic} alt={t(lang, 'A very small person on a rock inside Sơn Đoòng cave', 'Une toute petite personne sur un rocher dans la grotte de Sơn Đoòng', 'אדם קטן מאוד על סלע בתוך מערת סון דונג')} draggable={false} className="absolute max-w-none" style={{ left: p.x, top: p.y, width: p.w, height: p.h }} />
            <div className={`absolute inset-0 transition-colors duration-500 ${open ? 'bg-gradient-to-b from-black/75 via-transparent to-black/20' : 'bg-black/60'}`} />
            <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true"><Rings x={x} y={y} r={Math.min(box.w, box.h) * 0.42} t0={t0} /></svg>
            {phase === 'tap' && (
              <button type="button" onClick={call} disabled={!sounds.note} aria-label={t(lang, 'The person in the cave', 'La personne dans la grotte', 'האדם במערה')} className="absolute z-[20] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ left: x, top: y, width: 84, height: 84 }}>
                <span className="scene-ping absolute inset-1 rounded-full border-[5px] border-[#ffc800]" />
              </button>
            )}
          </>
        )
      }}>
      {(box) => {
        if (open) return null
        const size = Math.max(20, Math.min(46, box.w * (lang === 'fr' ? 0.029 : 0.032) + 6, box.h * 0.1))
        return (
          <div className="flex h-full items-center justify-center px-3 animate-in fade-in duration-500 sm:px-10">
            <Sentences lang={lang} lines={LINES} tiles={TILES} full={phase === 'told'} size={size} columns="grid-cols-2 sm:grid-cols-4 short:!grid-cols-4"
              onMiss={setMiss} onFill={() => { setMiss(''); setNext(1) }} onAll={(m) => { setMiss(''); setPhase('told'); onDone(2 * worth(m)) }} />
          </div>
        )
      }}
    </Frame>
  )
}
