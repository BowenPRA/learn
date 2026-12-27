// SCREEN 10. A picture made of echoes: a real ultrasound scan. Each press sends more sound, and
// the picture gets finer; the student says what it is as soon as they can. (The coarse pictures
// are the scan itself in bigger squares.) Silent: the sound of a scan is too high to hear.
import { useEffect, useRef, useState } from 'react'
import { Radio } from 'lucide-react'
import scan from '../../../../../../classroom/content/y7-science/U06_2/images/baby-scan.jpg'
import { Frame, Go, Tile, Told } from '../../../../components/scenes/kit.jsx'
import { t } from '../../../../components/scenes/kit.js'
import { worth } from '../../../../utils/soundMarks.js'

const SIZE = { w: 1060, h: 805 }
const STEPS = [14, 26, 48, 96, 1060] // squares across, after each press
const SWEEP = 1000 // ms
const CHOICES = [
  { id: 'fish', words: ['a fish in the sea', 'un poisson dans la mer', 'דג בים'] },
  { id: 'cave', words: ['a cave under a hill', 'une grotte sous une colline', 'מערה מתחת לגבעה'] },
  { id: 'baby', words: ['a baby before it is born', 'un bébé avant sa naissance', 'תינוק לפני שנולד'], right: true },
]

/** The scan in `cells` squares across, a sweep of sound bringing each finer picture in from the left. */
function Picture({ step }) {
  const canvas = useRef(null)
  const image = useRef(null)
  const shown = useRef(null)
  const [ready, setReady] = useState(false)
  useEffect(() => { const i = new Image(); i.onload = () => { image.current = i; setReady(true) }; i.src = scan }, [])
  useEffect(() => {
    if (!ready || !step) return undefined
    const c = canvas.current
    const x = c.getContext('2d')
    const cells = STEPS[step - 1]
    const small = document.createElement('canvas')
    small.width = cells; small.height = Math.round((cells * SIZE.h) / SIZE.w)
    small.getContext('2d').drawImage(image.current, 0, 0, small.width, small.height)
    const fine = document.createElement('canvas')
    fine.width = SIZE.w; fine.height = SIZE.h
    const f = fine.getContext('2d')
    f.imageSmoothingEnabled = cells > 500
    f.drawImage(small, 0, 0, SIZE.w, SIZE.h)
    const old = shown.current
    const t0 = performance.now()
    let id
    const draw = () => {
      const k = Math.min(1, (performance.now() - t0) / SWEEP)
      x.fillStyle = '#000'; x.fillRect(0, 0, SIZE.w, SIZE.h)
      if (old) x.drawImage(old, 0, 0)
      const w = Math.max(1, SIZE.w * k)
      x.drawImage(fine, 0, 0, w, SIZE.h, 0, 0, w, SIZE.h)
      if (k < 1) { x.fillStyle = '#ffab3d'; x.fillRect(w - 5, 0, 10, SIZE.h); id = requestAnimationFrame(draw) } else shown.current = fine
    }
    draw()
    return () => { cancelAnimationFrame(id); shown.current = fine }
  }, [step, ready])
  return <canvas ref={canvas} width={SIZE.w} height={SIZE.h} className="h-full w-full bg-black" />
}

export function Scan({ lang, done, onDone }) {
  const [step, setStep] = useState(done ? STEPS.length : 0)
  const [tried, setTried] = useState([])
  const [told, setTold] = useState(done)
  const misses = useRef(0)
  const pick = (c) => {
    if (c.right) { setTold(true); setStep(STEPS.length); if (!done) onDone(worth(misses.current)); return }
    misses.current += 1
    setTried((l) => [...l, c.id])
  }
  const full = step >= STEPS.length
  return (
    <Frame lang={lang} dark done={done || told}
      ask={told ? t(lang, 'A baby, seen with echoes.', 'Un bébé, vu grâce aux échos.', 'תינוק, רואים אותו בעזרת הדים.') : t(lang, 'This picture is made of echoes. What is it?', 'Cette image est faite d’échos. Qu’est-ce que c’est ?', 'התמונה הזאת עשויה מהדים. מה זה?')}
      say={told ? { kind: 'good', text: t(lang, 'The sound goes into the mother’s body. Each part sends back an echo, and a computer draws it. This sound is too high to hear.', 'Le son entre dans le corps de la mère. Chaque partie renvoie un écho, et un ordinateur le dessine. Ce son est trop aigu pour nos oreilles.', 'הקול נכנס לגוף של האם. כל חלק מחזיר הד, ומחשב מצייר אותו. הקול הזה גבוה מכדי לשמוע אותו.') }
        : tried.length ? { kind: 'miss', text: full ? t(lang, 'Look at the round shape on the left. Tap another answer.', 'Regarde la forme ronde à gauche. Touche une autre réponse.', 'הסתכלו על הצורה העגולה משמאל. לחצו על תשובה אחרת.') : tried[tried.length - 1] === 'fish'
          ? t(lang, 'A fish has a tail. Can you see one? Press Send sound and look again.', 'Un poisson a une queue. En vois-tu une ? Appuie sur Envoyer du son et regarde encore.', 'לדג יש זנב. רואים כאן זנב? לחצו על שליחת קול והסתכלו שוב.')
          : t(lang, 'A cave is an empty hole. Is this empty? Press Send sound and look again.', 'Une grotte est un trou vide. Est-ce vide ici ? Appuie sur Envoyer du son et regarde encore.', 'מערה היא חור ריק. האם כאן ריק? לחצו על שליחת קול והסתכלו שוב.') }
          : { kind: 'hint', text: !step ? t(lang, 'Press Send sound.', 'Appuie sur Envoyer du son.', 'לחצו על שליחת קול.') : full ? t(lang, 'Now tap your answer.', 'Maintenant, touche ta réponse.', 'עכשיו לחצו על התשובה.') : t(lang, 'Tap an answer when you know. Or send more sound.', 'Touche une réponse quand tu sais. Ou envoie plus de son.', 'לחצו על תשובה כשאתם יודעים. או שלחו עוד קול.') }}
      actions={told ? null : <Go tone={full ? 'plain' : 'next'} icon={Radio} disabled={full} onClick={() => setStep((s) => s + 1)}>{t(lang, 'Send sound', 'Envoyer du son', 'שליחת קול')}</Go>}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const side = !upright && box.h < 420
        const room = side ? { w: box.w * 0.55, h: box.h - 16 } : { w: box.w - 24, h: box.h - (upright ? 236 : 116) }
        const k = Math.min(room.w / SIZE.w, room.h / SIZE.h)
        return (
          <div className={`flex h-full items-center justify-center gap-3 px-3 sm:gap-4 ${side ? '' : 'flex-col'}`}>
            <div className="relative shrink-0 overflow-hidden rounded-2xl border-2 border-slate-600 bg-black" style={{ width: SIZE.w * k, height: SIZE.h * k }}>
              <Picture step={step} />
              {told && [[['head', 'la tête', 'הראש'], 24, 84], [['body', 'le corps', 'הגוף'], 58, 88]].map(([w, x, y]) => <span key={w[0]} dir={lang === 'he' ? 'rtl' : undefined} className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/75 px-3 py-0.5 text-sm font-black text-white animate-in fade-in delay-700 duration-500 fill-mode-both sm:text-lg" style={{ left: `${x}%`, top: `${y}%` }}>{t(lang, ...w)}</span>)}
              {told && <Told className="!absolute end-2 top-2 sm:end-3 sm:top-3" size={Math.max(17, Math.min(30, SIZE.w * k * 0.045))}>{t(lang, 'a baby', 'un bébé', 'תינוק')}</Told>}
            </div>
            <div dir={lang === 'he' ? 'rtl' : undefined} className={`grid shrink-0 gap-2 sm:gap-4 ${side ? 'min-w-0 !shrink flex-1' : upright ? 'w-full' : 'grid-cols-3'}`}>
              {CHOICES.map((c) => <Tile key={c.id} disabled={!step} state={told ? (c.right ? 'right' : 'faded') : tried.includes(c.id) ? 'wrong' : 'idle'} onClick={() => pick(c)} className={step ? '' : 'opacity-40'}>{t(lang, ...c.words)}</Tile>)}
            </div>
          </div>
        )
      }}
    </Frame>
  )
}
