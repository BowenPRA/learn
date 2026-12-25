// ONE JOB OF "FIX THE FILM": a clip whose sound is wrong. Play it, change the sound, play it
// again, and hand it in. What is still wrong is named, and what is right by now is said too.
// Full marks for the first try handed in, half after that. When it is right the clip plays with
// its real sound.
import { useRef, useState } from 'react'
import { Check, Play } from 'lucide-react'
import { Frame, Go, Told } from '../../../../components/scenes/kit.jsx'
import { pick3, t } from '../../../../components/scenes/kit.js'
import { filmMark, worth } from '../../../../utils/soundMarks.js'
import Editor from './Editor.jsx'

const TOO = {
  pitch: { 1: ['It is too low: it needs faster vibrations.', 'C’est trop grave : il faut des vibrations plus rapides.', 'זה נמוך מדי: צריך רטט מהיר יותר.'], '-1': ['It is too high: it needs slower vibrations.', 'C’est trop aigu : il faut des vibrations plus lentes.', 'זה גבוה מדי: צריך רטט איטי יותר.'] },
  loud: { 1: ['It is too quiet.', 'C’est trop faible.', 'זה שקט מדי.'], '-1': ['It is too loud.', 'C’est trop fort.', 'זה חזק מדי.'] },
  start: { 1: ['The sound comes too early.', 'Le son arrive trop tôt.', 'הקול מגיע מוקדם מדי.'], '-1': ['The sound comes too late.', 'Le son arrive trop tard.', 'הקול מגיע מאוחר מדי.'] },
}
const FINE = {
  pitch: ['The pitch is right.', 'La hauteur du son est bonne.', 'גובה הצליל נכון.'],
  loud: ['The loudness is right.', 'L’intensité est bonne.', 'העוצמה נכונה.'],
  start: ['It starts at the right time.', 'Il commence au bon moment.', 'הוא מתחיל בזמן הנכון.'],
}

export function Clip({ scene, lang, done, data, onDone }) {
  const { clip } = scene
  const truth = { loud: clip.real.loud, pitch: clip.sound.own, start: clip.want.start ?? clip.wrong.start ?? 0, off: !!clip.want.off }
  const [fix, setFix] = useState(done ? truth : { off: false, start: 0, ...clip.wrong })
  const [right, setRight] = useState(done)
  const [seen, setSeen] = useState(done)
  const [note, setNote] = useState(null)
  const [marks, setMarks] = useState({})
  const misses = useRef(data?.misses || 0)
  const editor = useRef(null)

  const change = (f) => { setFix(f); setNote(null); setMarks({}) }
  const check = () => {
    const bad = filmMark(fix, clip.want)
    const wrong = Object.keys(bad)
    if (!wrong.length) {
      setFix(truth); setRight(true); setNote(null); setMarks({})
      editor.current?.run(truth)
      onDone(worth(misses.current), { misses: misses.current })
      return
    }
    misses.current += 1
    if (bad.off) { setNote(pick3(lang, clip.miss?.off || ['Listen again. Can there be a sound here?', 'Écoute encore. Peut-il y avoir un son ici ?', 'הקשיבו שוב. יכול להיות כאן קול?'])); return }
    const asked = ['pitch', 'loud', 'start'].filter((k) => clip.want[k] != null)
    const fine = asked.filter((k) => !bad[k])
    setMarks(Object.fromEntries(asked.map((k) => [k, bad[k] ? 'bad' : 'ok'])))
    const own = clip.miss?.[wrong[0]]
    // the last hint gives the clip's own reason; before that, what the ear should notice
    setNote([...fine.map((k) => pick3(lang, FINE[k])), pick3(lang, own && misses.current > 1 ? own : TOO[wrong[0]][bad[wrong[0]]])].join(' '))
  }

  return (
    <Frame lang={lang} dark done={done || right} ask={right ? pick3(lang, clip.told) : pick3(lang, clip.ask)}
      say={right ? { kind: 'good', text: pick3(lang, clip.why) }
        : note ? { kind: 'miss', text: note }
          : { kind: 'hint', text: !seen ? t(lang, 'Play it first.', 'Regarde-le d’abord.', 'קודם הפעילו אותו.') : pick3(lang, clip.help) }}
      actions={<>
        <Go tone={seen ? 'plain' : 'next'} icon={Play} onClick={() => { setSeen(true); editor.current?.run() }}>{t(lang, 'Play', 'Lire', 'הפעלה')}</Go>
        {!right && seen && <Go icon={Check} onClick={check}>{t(lang, 'Check', 'Vérifier', 'בדיקה')}</Go>}
      </>}>
      {(box) => (
        <Editor ref={editor} box={box} lang={lang} film={clip.film} sound={clip.sound} fix={fix} onFix={change} tools={clip.tools} locked={right || !seen} marks={marks} right={right}
          over={<>
            {clip.fact && <span dir={lang === 'he' ? 'rtl' : undefined} className="absolute start-3 top-3 max-w-[90%] rounded-xl bg-black/75 px-3.5 py-1.5 text-sm font-black text-white sm:text-lg short:!px-2 short:!py-0.5 short:!text-[11px]">{pick3(lang, clip.fact)}</span>}
            {right && <Told className="!absolute bottom-3 start-3" size={Math.max(18, Math.min(34, box.w * 0.024))}>{pick3(lang, clip.answer)}</Told>}
          </>} />
      )}
    </Frame>
  )
}
