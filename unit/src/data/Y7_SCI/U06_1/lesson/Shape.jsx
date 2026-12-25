// SCREEN 9. Shape the wave. A note plays, with its wave; the student makes the wave of a louder
// one, then of a lower one, and hears both. A wave that changed the wrong way, or in both ways,
// is told which of the two it changed.
import { useRef, useState } from 'react'
import { ArrowRight, Check, Play } from 'lucide-react'
import { Frame, Go, Told } from '../../../../components/scenes/kit.jsx'
import { COUNTS, t } from '../../../../components/scenes/kit.js'
import { WaveBoard, WaveSteps, WaveView } from '../../../../components/scenes/WaveBoard.jsx'
import { stopAll, tone } from '../../../../utils/soundDesk.js'
import { shapeMark, worth } from '../../../../utils/soundMarks.js'

const LOUD = [0.08, 0.2, 0.42, 0.7, 1]
const hear = (v, when = 0, ms = 1100) => tone({ hz: 110 * COUNTS[v.waves], loud: LOUD[v.height], ms, when })
const ROUNDS = [
  { from: { height: 1, waves: 2 }, want: 'louder' },
  { from: { height: 3, waves: 3 }, want: 'lower' },
]

export function Shape({ lang, done, data, onDone }) {
  const [k, setK] = useState(done ? 1 : 0)
  const [mine, setMine] = useState(done ? data?.mine || { height: 3, waves: 1 } : ROUNDS[0].from)
  const [right, setRight] = useState(done)
  const [note, setNote] = useState(null)
  const misses = useRef(0)
  const marks = useRef([])
  const r = ROUNDS[k]
  const change = (v) => { setMine(v); setNote(null) }
  const check = () => {
    stopAll()
    hear(r.from); hear(mine, 1.35)
    const m = shapeMark(r.from, mine, r.want)
    if (m === 'right') {
      marks.current = [...marks.current, worth(misses.current)]
      setRight(true); setNote(null)
      if (k === 1) onDone(marks.current.reduce((a, b) => a + b, 0), { mine })
      return
    }
    misses.current += 1
    const louder = r.want === 'louder'
    setNote({ kind: 'miss', text: {
      same: t(lang, 'That is the same wave, so it is the same sound. Change it.', 'C’est la même onde, donc le même son. Change-la.', 'זה אותו גל, אז זה אותו קול. שנו אותו.'),
      opposite: louder ? t(lang, 'Listen: that one is quieter.', 'Écoute : celui-là est plus faible.', 'הקשיבו: זה שקט יותר.') : t(lang, 'Listen: that one is higher.', 'Écoute : celui-là est plus aigu.', 'הקשיבו: זה גבוה יותר.'),
      other: louder ? t(lang, 'Listen: you changed how high it is, not how loud.', 'Écoute : tu as changé la hauteur du son, pas son intensité.', 'הקשיבו: שיניתם את גובה הצליל, לא את העוצמה.') : t(lang, 'Listen: you changed how loud it is, not how high.', 'Écoute : tu as changé l’intensité, pas la hauteur du son.', 'הקשיבו: שיניתם את העוצמה, לא את גובה הצליל.'),
      both: louder ? t(lang, 'It is louder, but the pitch changed too. Keep the number of waves.', 'C’est plus fort, mais plus aigu ou plus grave aussi. Garde le même nombre d’ondes.', 'זה חזק יותר, אבל גם גובה הצליל השתנה. שמרו על אותו מספר גלים.') : t(lang, 'It is lower, but the loudness changed too. Keep the height of the wave.', 'C’est plus grave, mais l’intensité a changé aussi. Garde des ondes aussi hautes.', 'זה נמוך יותר, אבל גם העוצמה השתנתה. שמרו על אותו גובה של הגל.'),
    }[m] })
  }
  const next = () => { stopAll(); setK(1); setMine(ROUNDS[1].from); setRight(false); setNote(null); misses.current = 0; hear(ROUNDS[1].from) }

  return (
    <Frame lang={lang} done={done}
      ask={k === 0 ? t(lang, 'Shape the wave of a louder sound. Keep the same pitch.', 'Dessine l’onde d’un son plus fort, mais ni plus aigu ni plus grave.', 'עצבו את הגל של קול חזק יותר, באותו גובה צליל.')
        : t(lang, 'Now the wave of a lower sound. Keep it just as loud.', 'Maintenant, l’onde d’un son plus grave, aussi fort.', 'עכשיו הגל של צליל נמוך יותר, באותה עוצמה.')}
      say={right ? { kind: 'good', text: k === 0 ? t(lang, 'Taller, with the same number of waves: louder, at the same pitch.', 'Plus haute, avec le même nombre d’ondes : plus fort, et aussi aigu qu’avant.', 'גל גבוה יותר עם אותו מספר גלים: חזק יותר, באותו גובה צליל.') : t(lang, 'Fewer waves, just as tall: lower, and just as loud.', 'Moins d’ondes, mais aussi hautes : plus grave, et aussi fort.', 'פחות גלים, באותו גובה: צליל נמוך יותר, באותה עוצמה.') }
        : note || { kind: 'hint', text: t(lang, 'Drag the orange wave, or use the buttons. Check plays both sounds.', 'Fais glisser l’onde orange, ou utilise les boutons. Vérifier joue les deux sons.', 'גררו את הגל הכתום, או השתמשו בכפתורים. "בדיקה" משמיעה את שני הקולות.') }}
      actions={right ? (k === 0 ? <Go icon={ArrowRight} onClick={next}>{t(lang, 'Next wave', 'Onde suivante', 'הגל הבא')}</Go> : null) : <Go icon={Check} onClick={check}>{t(lang, 'Check', 'Vérifier', 'בדיקה')}</Go>}>
      {(box) => {
        const wide = box.w > box.h * 1.5
        return (
          <div className="mx-auto flex h-full w-full max-w-6xl flex-col gap-2.5 px-3 py-2.5 sm:gap-4 sm:px-8 sm:py-4 short:!gap-1.5 short:!py-1">
            <div className={`grid min-h-0 flex-1 gap-2.5 sm:gap-5 ${wide ? 'grid-cols-2' : 'grid-rows-2'}`}>
              <button type="button" onClick={() => { stopAll(); hear(r.from) }} className="relative min-h-0 overflow-hidden rounded-2xl border-[3px] border-[#c4d3df] bg-white text-start hover:border-[#1a5fa8]">
                <WaveView value={r.from} colour="#1a5fa8" />
                <span dir={lang === 'he' ? 'rtl' : undefined} className="absolute start-3 top-3 flex items-center gap-2 rounded-full bg-[#1a5fa8] px-4 py-1.5 text-sm font-black text-white sm:text-lg"><Play className="h-4 w-4" fill="currentColor" />{t(lang, 'This sound', 'Ce son', 'הקול הזה')}</span>
              </button>
              <WaveBoard key={k} lang={lang} value={mine} onChange={change} disabled={right} colour={right ? '#3d7a1c' : '#c25e12'} className={right ? '!border-[#3d7a1c]' : ''} label={t(lang, 'Your wave', 'Ton onde', 'הגל שלכם')}>
                <span dir={lang === 'he' ? 'rtl' : undefined} className={`absolute start-3 top-3 rounded-full px-4 py-1.5 text-sm font-black text-white sm:text-lg ${right ? 'bg-[#3d7a1c]' : 'bg-[#c25e12]'}`}>{t(lang, 'Your wave', 'Ton onde', 'הגל שלכם')}</span>
                {right && <span className="absolute inset-x-0 bottom-3 flex justify-center"><Told size={Math.max(18, Math.min(30, box.w * 0.024))}>{k === 0 ? t(lang, 'louder', 'plus fort', 'חזק יותר') : t(lang, 'lower', 'plus grave', 'נמוך יותר')}</Told></span>}
              </WaveBoard>
            </div>
            <WaveSteps lang={lang} value={mine} onChange={change} disabled={right} />
          </div>
        )
      }}
    </Frame>
  )
}
