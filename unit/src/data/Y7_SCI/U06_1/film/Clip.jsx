// ONE JOB OF "FIX THE FILM", of two kinds:
//   the sound is wrong (`wrong`, `want`, `tools`): play it, change its wave, hand it in. What is
//     still wrong is named, and what is right by now is said too
//   the sound is missing (`pick`): tap an answer, and the film plays with it
// Full marks for the first try handed in, half after that. When it is right the clip plays with
// its real sound.
import { useRef, useState } from 'react'
import { Check, Play } from 'lucide-react'
import { Frame, Go, Tile, Told } from '../../../../components/scenes/kit.jsx'
import { pick3, t } from '../../../../components/scenes/kit.js'
import { filmMark, worth } from '../../../../utils/soundMarks.js'
import Editor from './Editor.jsx'

const TOO = {
  pitch: { 1: ['It is too low: it needs faster vibrations.', 'C’est trop grave : il faut des vibrations plus rapides.', 'זה נמוך מדי: צריך רטט מהיר יותר.'], '-1': ['It is too high: it needs slower vibrations.', 'C’est trop aigu : il faut des vibrations plus lentes.', 'זה גבוה מדי: צריך רטט איטי יותר.'] },
  loud: { 1: ['It is too quiet.', 'C’est trop faible.', 'זה שקט מדי.'], '-1': ['It is too loud.', 'C’est trop fort.', 'זה חזק מדי.'] },
}
const FINE = {
  pitch: ['The pitch is right.', 'La hauteur du son est bonne.', 'גובה הצליל נכון.'],
  loud: ['The loudness is right.', 'L’intensité est bonne.', 'העוצמה נכונה.'],
}

const Fact = ({ clip, lang }) => clip.fact && <span dir={lang === 'he' ? 'rtl' : undefined} className="absolute start-3 top-3 max-w-[90%] rounded-xl bg-black/75 px-3.5 py-1.5 text-sm font-black text-white sm:text-lg short:!px-2 short:!py-0.5 short:!text-[11px]">{pick3(lang, clip.fact)}</span>

export function Clip(props) {
  return props.scene.clip.pick ? <PickSound {...props} /> : <MendWave {...props} />
}

/** The wave is wrong: shape it. */
function MendWave({ scene, lang, done, data, onDone }) {
  const { clip } = scene
  const truth = { loud: clip.real.loud, pitch: clip.sound.own, start: clip.start }
  const [fix, setFix] = useState(done ? truth : { ...clip.wrong, start: clip.start })
  const [right, setRight] = useState(done)
  const [seen, setSeen] = useState(done)
  const [touched, setTouched] = useState(false)
  const [note, setNote] = useState(null)
  const [marks, setMarks] = useState({})
  const misses = useRef(data?.misses || 0)
  const editor = useRef(null)

  const change = (f) => { setFix(f); setTouched(true); setNote(null); setMarks({}) }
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
    const asked = ['pitch', 'loud'].filter((k) => clip.want[k])
    const fine = asked.filter((k) => !bad[k])
    setMarks(Object.fromEntries(asked.map((k) => [k, bad[k] ? 'bad' : 'ok'])))
    const own = clip.miss?.[wrong[0]]
    // the last hint gives the clip's own reason; before that, what the ear should notice
    setNote([...fine.map((k) => pick3(lang, FINE[k])), pick3(lang, own && misses.current > 1 ? own : TOO[wrong[0]][bad[wrong[0]]])].join(' '))
  }

  return (
    <Frame lang={lang} dark done={done || right} ask={pick3(lang, right ? clip.told : clip.ask)}
      say={right ? { kind: 'good', text: pick3(lang, clip.why) }
        : note ? { kind: 'miss', text: note }
          : { kind: 'hint', text: !seen ? t(lang, 'Press Play and listen to the sound.', 'Appuie sur Lire et écoute le son.', 'לחצו על הפעלה והקשיבו לקול.') : pick3(lang, touched ? clip.ready : clip.help) }}
      actions={<>
        <Go tone={seen ? 'plain' : 'next'} icon={Play} onClick={() => { setSeen(true); editor.current?.run() }}>{t(lang, 'Play', 'Lire', 'הפעלה')}</Go>
        {!right && seen && <Go icon={Check} disabled={!touched} onClick={check}>{t(lang, 'Check', 'Vérifier', 'בדיקה')}</Go>}
      </>}>
      {(box) => (
        <Editor ref={editor} box={box} lang={lang} film={clip.film} sound={clip.sound} fix={fix} onFix={change} tools={clip.tools} locked={right || !seen} next={!touched} marks={marks} right={right}
          over={<>
            <Fact clip={clip} lang={lang} />
            {right && <Told className="!absolute bottom-3 start-3" size={Math.max(18, Math.min(34, box.w * 0.024))}>{pick3(lang, clip.answer)}</Told>}
          </>} />
      )}
    </Frame>
  )
}

/** The sound is missing: which one belongs? A tap plays the film with it. */
function PickSound({ scene, lang, done, data, onDone }) {
  const { clip } = scene
  const best = clip.pick.find((p) => p.right)
  const silent = { loud: 3, pitch: clip.sound.own, start: 0, off: true }
  const heard = (p) => ({ ...silent, off: false, ...p.fix })
  const [right, setRight] = useState(done)
  const [tried, setTried] = useState([])
  const misses = useRef(data?.misses || 0)
  const editor = useRef(null)
  const last = clip.pick.find((p) => p.id === tried[tried.length - 1])

  const tap = (p) => {
    editor.current?.run(heard(p))
    if (p.right) { setRight(true); onDone(worth(misses.current), { misses: misses.current }); return }
    misses.current += 1
    setTried([...tried, p.id])
  }
  return (
    <Frame lang={lang} dark done={done || right} ask={pick3(lang, right ? clip.told : clip.ask)}
      say={right ? { kind: 'good', text: pick3(lang, clip.why) }
        : last ? { kind: 'miss', text: `${pick3(lang, last.miss)} ${t(lang, 'Tap another answer.', 'Touche une autre réponse.', 'לחצו על תשובה אחרת.')}` }
          : { kind: 'hint', text: t(lang, 'Tap the right answer. The film plays with that sound.', 'Touche la bonne réponse. Le film se joue avec ce son.', 'לחצו על התשובה הנכונה. הסרט יופעל עם הקול הזה.') }}
      actions={<Go tone="plain" icon={Play} onClick={() => editor.current?.run(right ? heard(best) : last ? heard(last) : silent)}>{t(lang, 'Play', 'Lire', 'הפעלה')}</Go>}>
      {(box) => (
        <Editor ref={editor} box={box} lang={lang} film={clip.film} sound={clip.sound} fix={silent} auto={!done} over={<Fact clip={clip} lang={lang} />}>
          {clip.pick.map((p) => (
            <Tile key={p.id} state={right ? (p.right ? 'right' : 'faded') : tried.includes(p.id) ? 'wrong' : 'idle'} onClick={() => tap(p)} className="sm:min-w-[12rem] sm:!text-2xl short:!min-w-0 short:!text-base">{pick3(lang, p.words)}</Tile>
          ))}
        </Editor>
      )}
    </Frame>
  )
}
