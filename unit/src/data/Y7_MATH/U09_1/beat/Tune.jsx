// MAKE THE BEAT 3. Three tunes on a marimba, five notes each. The student hears one and sees which
// bars it hits, 1 to 5; then sets the first term, then the rule, and plays their own under it. Up
// (add 3), down (subtract 2), and jumps that grow (multiply by 2).
import { useEffect, useRef, useState } from 'react'
import { ChevronRight, Ear, Play as PlayIcon } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t } from '../../../../components/scenes/kit.js'
import { TUNES, sequence, tuneMark, worth } from '../../../../utils/sequenceMarks.js'
import { inline, stepWords } from '../words.js'
import Marimba from './Marimba.jsx'
import Stepper from './Stepper.jsx'
import { hit, useBeat } from './useBeat.js'
import { ready } from './voices.js'

const OPS = ['+', '−', '×']
const START = [4, 11, 4].map((first) => ({ first, op: '+', n: 1 })) // a few taps from the right one
const GAP = 2 // beats from one note to the next

export function Tune({ lang, done, onDone }) {
  const [n, setN] = useState(done ? TUNES.length - 1 : 0)
  const [heard, setHeard] = useState(done)
  const [set, setSet] = useState(done ? { first: TUNES[2].first, op: TUNES[2].ops[0][0], n: TUNES[2].ops[0][1] } : START[0])
  const [mine, setMine] = useState(done ? TUNES[2].list : []) // the student's notes that have been played
  const [how, setHow] = useState(done ? 'right' : null)
  const [who, setWho] = useState(null) // whose tune is playing
  const misses = useRef(0)
  const got = useRef(0)
  const beat = useBeat()
  useEffect(() => { ready() }, [])
  const tune = TUNES[n]
  const last = n === TUNES.length - 1
  const right = how === 'right'
  const moved = set.first !== START[n].first // the first term is set: now the rule
  const touched = moved || set.op !== '+' || set.n !== 1
  const own = sequence(set.first, [[set.op, set.n]], 5)
  const line = (list) => ({ beats: list.length * GAP + 1, step: 0.21, hits: (b) => { const v = (b - 1) % GAP === 0 ? list[(b - 1) / GAP] : null; return v >= 1 && v <= 16 ? [{ voice: 'marimba', note: v }] : [] } })
  const listen = () => { setWho('tune'); beat.start({ ...line(tune.list), onEnd: () => { setWho(null); setHeard(true) } }) }
  const playMine = () => {
    const mark = tuneMark(tune, set.first, [set.op, set.n])
    setWho('mine'); setMine(own); setHow(null)
    beat.start({ ...line(own), onEnd: () => {
      setWho(null); setHow(mark)
      if (mark !== 'right') { misses.current += 1; return }
      got.current += worth(misses.current); misses.current = 0
      if (last) onDone(got.current)
    } })
  }
  const change = (next) => { beat.stop(); setWho(null); setSet({ ...set, ...next }); setMine([]); setHow(null) }
  const go = () => { beat.stop(); setN(n + 1); setHeard(false); setSet(START[n + 1]); setMine([]); setHow(null) }
  const k = beat.at == null ? -1 : Math.floor((beat.at - 1) / GAP) // which note is sounding
  const now = who === 'mine' ? own[k] : who === 'tune' ? tune.list[k] : null
  const shown = who === 'mine' ? own.slice(0, k + 1) : mine
  const seen = heard || who === 'mine' ? tune.list : who === 'tune' ? tune.list.slice(0, k + 1) : []
  const off = mine.map((v, i) => (v === tune.list[i] ? -1 : i)).filter((i) => i >= 0)
  return (
    <Frame lang={lang} dark done={done || (right && last)}
      ask={right ? t(lang, `The same tune! ${inline(tune.list)}`, `Le même air ! ${inline(tune.list)}`, `אותה מנגינה! ${inline(tune.list)}`)
        : heard ? t(lang, 'Make the same tune: set the first term and the rule.', 'Fais le même air : choisis le premier terme et la règle.', 'צרו אותה מנגינה: קבעו את האיבר הראשון ואת הכלל.')
          : t(lang, `Tune ${n + 1} of ${TUNES.length}. Listen, and watch the bars.`, `Air ${n + 1} sur ${TUNES.length}. Écoute et regarde les lames.`, `מנגינה ${n + 1} מתוך ${TUNES.length}. הקשיבו והסתכלו על הקלידים.`)}
      say={right ? { kind: 'good', text: [t(lang, 'Add: the tune goes up in equal jumps. Press Next tune.', 'Ajouter : l’air monte par sauts égaux. Appuie sur Air suivant.', 'חיבור: המנגינה עולה בקפיצות שוות. לחצו על למנגינה הבאה.'), t(lang, 'Subtract: the tune goes down. Press Next tune.', 'Soustraire : l’air descend. Appuie sur Air suivant.', 'חיסור: המנגינה יורדת. לחצו על למנגינה הבאה.'), t(lang, 'Multiply: every jump is bigger than the one before.', 'Multiplier : chaque saut est plus grand que le précédent.', 'כפל: כל קפיצה גדולה מהקודמת.')][n] }
        : how ? { kind: 'miss', text: { first: t(lang, `Your tune starts on ${set.first}. Where is note 1 of this tune?`, `Ton air commence à ${set.first}. Où est la note 1 de cet air ?`, `המנגינה שלכם מתחילה ב-${set.first}. איפה צליל 1 של המנגינה הזאת?`), way: t(lang, 'This tune goes the other way. Follow the notes 1, 2, 3.', 'Cet air va dans l’autre sens. Suis les notes 1, 2, 3.', 'המנגינה הזאת הולכת לכיוון השני. עקבו אחרי הצלילים \u20661, 2, 3\u2069.'), rule: t(lang, `The first note is right. Now the jump: from ${tune.list[0]} to ${tune.list[1]}, then from ${tune.list[1]} to ${tune.list[2]}.`, `La première note est juste. Maintenant le saut : de ${tune.list[0]} à ${tune.list[1]}, puis de ${tune.list[1]} à ${tune.list[2]}.`, `הצליל הראשון נכון. עכשיו הקפיצה: מ-${tune.list[0]} ל-${tune.list[1]}, ואז מ-${tune.list[1]} ל-${tune.list[2]}.`) }[how] }
          : { kind: 'hint', text: heard ? moved ? t(lang, 'Now set the rule. Then press Play mine.', 'Maintenant, choisis la règle. Puis appuie sur Lire le mien.', 'עכשיו קבעו את הכלל. אחר כך לחצו על להפעיל את שלי.') : t(lang, 'Where is note 1? Set the first term with − and +.', 'Où est la note 1 ? Choisis le premier terme avec − et +.', 'איפה צליל 1? קבעו את האיבר הראשון עם − ו-+.') : t(lang, 'Press Listen. The numbers in the circles are the order of the notes.', 'Appuie sur Écouter. Les numéros dans les ronds sont l’ordre des notes.', 'לחצו על להקשיב. המספרים בעיגולים הם סדר הצלילים.') }}
      actions={<>
        <Go tone={heard ? 'plain' : 'next'} icon={Ear} disabled={beat.on} onClick={listen}>{t(lang, 'Listen', 'Écouter', 'להקשיב')}</Go>
        {heard && !right && <Go tone={touched ? 'next' : 'plain'} icon={PlayIcon} disabled={beat.on} onClick={playMine}>{t(lang, 'Play mine', 'Lire le mien', 'להפעיל את שלי')}</Go>}
        {right && !last && <Go icon={ChevronRight} onClick={go}>{t(lang, 'Next tune', 'Air suivant', 'למנגינה הבאה')}</Go>}
      </>}>
      {(box) => {
        const low = box.h < 250
        const upright = box.w < box.h * 1.05
        const size = low ? 38 : upright ? (box.w > 640 ? 60 : 46) : Math.min(62, box.h * 0.12)
        const tools = upright ? size * 2 + 34 : size + (low ? 12 : 40)
        const chip = 'text-sm font-black text-slate-300 sm:text-lg short:!text-xs'
        return (
          <div className="flex h-full flex-col items-center justify-between" style={{ paddingBottom: low ? 4 : 14, paddingTop: low ? 0 : 8 }}>
            <Marimba box={{ w: Math.min(box.w - 16, 1280), h: box.h - tools - (low ? 6 : 34) }} given={seen} mine={shown} wrong={who === 'mine' ? shown.map((v, i) => (v === tune.list[i] ? -1 : i)) : off} lit={now} lang={lang} onTap={beat.on ? null : (v) => hit({ voice: 'marimba', note: v })} />
            <div dir={lang === 'he' ? 'rtl' : undefined} className={`flex flex-wrap items-center justify-center rounded-2xl transition-opacity ${heard ? '' : 'pointer-events-none opacity-30'}`} style={{ gap: upright ? '10px 14px' : '10px 40px' }}>
              <span className="flex items-center gap-3"><span className={chip}>{t(lang, 'First term', 'Premier terme', 'איבר ראשון')}</span>
                <Stepper value={set.first} onChange={(first) => change({ first })} height={size} next={heard && !moved && !right && !how} disabled={right || !heard} label={t(lang, 'First term', 'Premier terme', 'איבר ראשון')} less={t(lang, 'First term, one less', 'Premier terme, un de moins', 'איבר ראשון, פחות אחד')} more={t(lang, 'First term, one more', 'Premier terme, un de plus', 'איבר ראשון, עוד אחד')} look={right ? 'border-[#7bdc3a] bg-[#3d7a1c] text-white' : ''} /></span>
              <span className="flex items-center gap-3"><span className={chip}>{t(lang, 'Rule', 'Règle', 'כלל')}</span>
                <span dir="ltr" className="flex overflow-hidden rounded-xl border-[3px] border-slate-500">
                  {OPS.map((op) => <button key={op} type="button" data-op={op} disabled={right || !heard} aria-pressed={set.op === op} aria-label={stepWords(lang, [op, ''])} onClick={() => change({ op })} className={`flex items-center justify-center font-black leading-none ${set.op === op ? right ? 'bg-[#3d7a1c] text-white' : 'bg-white text-slate-900' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`} style={{ width: size * 0.82, height: size - 6, fontSize: size * 0.6 }}>{op}</button>)}
                </span>
                <Stepper value={set.n} max={8} onChange={(v) => change({ n: v })} height={size} wide={0.9} disabled={right || !heard} label={t(lang, 'The number of the rule', 'Le nombre de la règle', 'המספר של הכלל')} less={t(lang, 'Rule, one less', 'Règle, un de moins', 'כלל, פחות אחד')} more={t(lang, 'Rule, one more', 'Règle, un de plus', 'כלל, עוד אחד')} look={right ? 'border-[#7bdc3a] bg-[#3d7a1c] text-white' : ''} /></span>
            </div>
          </div>
        )
      }}
    </Frame>
  )
}
