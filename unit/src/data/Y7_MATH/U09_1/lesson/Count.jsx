// SCREEN 10. A real countdown with its own sound: NASA, 8 July 2011, the last flight of the space
// shuttle Atlantis. Each number comes up when the man says it; the times are the classroom deck's
// (countdown.jsx). Then the two words: finite and infinite.
import { useEffect, useRef, useState } from 'react'
import { Play, RotateCcw } from 'lucide-react'
import film from '../../../../../../classroom/content/y7-math/U09_1/images/rocket.mp4'
import pad from '../../../../../../classroom/content/y7-math/U09_1/images/pad.jpg'
import lift from '../../../../../../classroom/content/y7-math/U09_1/images/rocket.jpg'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t } from '../../../../components/scenes/kit.js'
import Sentences from '../../../../components/scenes/Sentences.jsx'
import { worth } from '../../../../utils/sequenceMarks.js'

const SAID = [2.8, 3.55, 4.4, 5.35, 6.3, 7.6, 9.0, 10.35, 11.6, 12.4, 13.25] // 10, 9, 8 … 0
const LINES = [
  [['\u206610, 9, 8, …, 0\u2069 has a last term. It is ', '\u206610, 9, 8, …, 0\u2069 a un dernier terme. Elle est ', 'ל-\u206610, 9, 8, …, 0\u2069 יש איבר אחרון. היא '], { gap: 'finite', wide: 4 }, ['.', '.', '.']],
  [['\u20661, 2, 3, 4, …\u2069 goes on for ever. It is ', '\u20661, 2, 3, 4, …\u2069 continue toujours. Elle est ', '\u20661, 2, 3, 4, …\u2069 נמשכת לנצח. היא '], { gap: 'infinite', wide: 4.6 }, ['.', '.', '.']],
]
const TILES = [
  { id: 'infinite', gap: 'infinite', words: ['infinite', 'infinie', 'אינסופית'], why: ['“Infinite” means that it never ends. This one stops at 0.', '« Infinie » veut dire qu’elle ne finit jamais. Celle-ci s’arrête à 0.', '"אינסופית" פירושו שהיא אף פעם לא נגמרת. הסדרה הזאת נעצרת ב-0.'] },
  { id: 'missing', words: ['missing', 'manquante', 'חסרה'], why: ['“Missing” means that it is not there.', '« Manquante » veut dire qu’elle n’est pas là.', '"חסרה" פירושו שהיא לא נמצאת שם.'] },
  { id: 'finite', gap: 'finite', words: ['finite', 'finie', 'סופית'] },
]
const SHADOW = { textShadow: '0 4px 24px rgba(0,0,0,.95), 0 1px 3px rgba(0,0,0,.95)' }

export function Count({ lang, done, onDone }) {
  const video = useRef(null)
  const [phase, setPhase] = useState(done ? 'told' : 'ready') // ready → play → words → told
  const [k, setK] = useState(-1)
  const [miss, setMiss] = useState('')
  const [filled, setFilled] = useState(0)
  useEffect(() => {
    if (phase !== 'play') return undefined
    let id
    const tick = () => { const now = video.current?.currentTime ?? 0; setK(SAID.reduce((m, s, i) => (now >= s ? i : m), -1)); id = requestAnimationFrame(tick) }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [phase])
  const run = () => { const v = video.current; setK(-1); setPhase('play'); v.currentTime = 0; v.play().catch(() => setPhase('words')) }
  const words = phase === 'words' || phase === 'told'
  const told = phase === 'told'
  return (
    <Frame lang={lang} photo done={done || told}
      ask={told ? t(lang, 'Some sequences stop. Some go on for ever.', 'Certaines suites s’arrêtent. D’autres continuent toujours.', 'יש סדרות שנעצרות. יש סדרות שנמשכות לנצח.')
        : words ? t(lang, 'The countdown stops at 0. Finish the sentences.', 'Le compte à rebours s’arrête à 0. Complète les phrases.', 'הספירה לאחור נעצרת ב-0. השלימו את המשפטים.')
          : phase === 'play' ? null : t(lang, 'A real countdown: the last flight of a space shuttle.', 'Un vrai compte à rebours : le dernier vol d’une navette spatiale.', 'ספירה לאחור אמיתית: הטיסה האחרונה של מעבורת חלל.')}
      say={told ? { kind: 'good', text: t(lang, 'Three dots at the end mean: it goes on in the same way.', 'Trois points à la fin veulent dire : elle continue de la même façon.', 'שלוש נקודות בסוף אומרות: היא נמשכת באותה דרך.') }
        : miss ? { kind: 'miss', text: miss }
          : { kind: 'hint', text: words ? (filled ? t(lang, 'Good. Now the other one.', 'Bien. Maintenant, l’autre.', 'יפה. עכשיו השנייה.') : t(lang, 'Tap the word that goes in the orange box.', 'Touche le mot qui va dans la case orange.', 'לחצו על המילה שמתאימה לתיבה הכתומה.'))
            : phase === 'play' ? t(lang, 'Count with him. He does not say 4 and 3: say them yourself!', 'Compte avec lui. Il ne dit pas 4 ni 3 : dis-les toi-même !', 'ספרו איתו. הוא לא אומר 4 ו-3: אמרו אותם בעצמכם!') : t(lang, 'Sound on! Press Play the film.', 'Mets le son ! Appuie sur Lancer le film.', 'הדליקו את הקול! לחצו על להפעיל את הסרט.') }}
      actions={phase === 'ready' ? <Go icon={Play} onClick={run}>{t(lang, 'Play the film', 'Lancer le film', 'להפעיל את הסרט')}</Go> : told ? <Go tone="plain" icon={RotateCcw} onClick={() => { run() }}>{t(lang, 'Film again', 'Revoir le film', 'שוב את הסרט')}</Go> : null}
      under={(box) => (
        <>
          <video ref={video} src={film} poster={pad} preload="auto" playsInline onEnded={() => setPhase(done || filled === 2 ? 'told' : 'words')} onError={() => setPhase((p) => (p === 'play' ? 'words' : p))} className="absolute inset-0 h-full w-full object-cover" aria-label={t(lang, 'A space shuttle on its launch pad, then lifting off', 'Une navette spatiale sur son pas de tir, puis au décollage', 'מעבורת חלל על כן השיגור ואז ממריאה')} />
          {words && <img src={lift} alt="" className="absolute inset-0 h-full w-full object-cover" />}
          <div className={`absolute inset-0 ${words ? 'bg-black/60' : 'bg-gradient-to-b from-black/60 via-transparent to-black/20'}`} />
          {phase === 'play' && k >= 0 && <div key={k} dir="ltr" className="absolute font-black leading-none text-white animate-in zoom-in-50 fade-in duration-200" style={{ ...SHADOW, right: box.w * 0.07, top: box.h * 0.06, fontSize: Math.min(box.w * 0.34, box.h * 0.42) }}>{10 - k}</div>}
          {phase === 'play' && k >= 0 && <div dir="ltr" className="absolute left-[5%] flex flex-wrap gap-x-[0.4em] gap-y-[0.1em] font-black leading-tight text-white" style={{ ...SHADOW, bottom: box.h * 0.05, width: box.w * 0.9, fontSize: Math.min(box.w * 0.055, box.h * 0.12) }}>{SAID.map((_, i) => i <= k && <span key={i}>{10 - i}{i < 10 ? ',' : ''}</span>)}</div>}
        </>
      )}>
      {(box) => words && (
        <div className="flex h-full items-center justify-center px-3 sm:px-8">
          <Sentences lang={lang} lines={LINES} tiles={TILES} strict full={told} size={Math.max(17, Math.min(44, box.w * 0.03 + 8, box.h * 0.1))} columns="grid-cols-3"
            onMiss={(w) => setMiss(w)} onFill={() => { setMiss(''); setFilled(1) }}
            onAll={(m) => { setMiss(''); setFilled(2); setPhase('told'); onDone(2 * worth(m)) }} />
        </div>
      )}
    </Frame>
  )
}
