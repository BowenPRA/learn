// MAKE THE BEAT 2. Somebody else's sequence, with one beat in the wrong place. Hear it, tap the wrong
// beat, then tap where it should be. After a mistake the row shows how big each jump really is, the
// two wrong ones in red. A
// bell that adds 4, then a wood block that multiplies by 2.
import { useEffect, useRef, useState } from 'react'
import { ChevronRight, Play as PlayIcon } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { pick3, t, useLater } from '../../../../components/scenes/kit.js'
import NumberRow from '../../../../components/scenes/NumberRow.jsx'
import { BROKEN, PLAYS, sign, worth } from '../../../../utils/sequenceMarks.js'
import { ruleWords } from '../words.js'
import Pads from './Pads.jsx'
import { hit, useBeat } from './useBeat.js'
import { VOICES, ready } from './voices.js'

/** The jump written on an arrow: how far it is, or × 2 where that is true. */
const jump = (a, b, times) => (times ? (b === a * 2 ? '×\u00a02' : '?') : `+\u00a0${b - a}`)

export function Mend({ lang, done, onDone }) {
  const [n, setN] = useState(done ? 1 : 0)
  const [phase, setPhase] = useState(done ? 'right' : 'hear') // hear → find → place → right
  const [miss, setMiss] = useState(null)
  const [help, setHelp] = useState(false)
  const misses = useRef(0)
  const got = useRef(0)
  const beat = useBeat()
  const { later, clear } = useLater()
  useEffect(() => { ready() }, [])
  const job = BROKEN[n]
  const voice = VOICES[job.voice]
  const right = phase === 'right'
  const wrongAt = job.heard[job.at]
  const list = right ? job.list : job.heard
  const times = job.ops[0][0] === '×'
  const run = (notes, then) => beat.start({ rounds: 2, onEnd: then, hits: (b) => [...PLAYS.filter((p) => p.list.includes(b)).map((p) => ({ voice: p.voice, loud: 0.5 })), ...(notes.includes(b) ? [{ voice: job.voice }] : [])] })
  const hear = () => { clear(); run(list, () => setPhase((p) => (p === 'hear' ? 'find' : p))) }
  const mark = () => { got.current += worth(misses.current); misses.current = 0; setMiss(null); setHelp(false) }
  const tap = (v) => {
    if (phase === 'find') {
      if (!job.heard.includes(v)) return
      hit({ voice: job.voice })
      if (v === wrongAt) { mark(); setPhase('place'); return }
      misses.current += 1; setHelp(true); setMiss(v)
      return
    }
    if (phase !== 'place') return
    if (v !== job.list[job.at]) { misses.current += 1; setMiss(v); return }
    mark(); setPhase('right'); hit({ voice: job.voice })
    if (n === 1) onDone(got.current)
    later(450, () => run(job.list))
  }
  const next = () => { clear(); beat.stop(); setN(1); setPhase('hear'); setMiss(null); setHelp(false) }
  const looks = Object.fromEntries(list.map((v) => [v, voice.hue]))
  if (phase === 'place') looks[wrongAt] = 'gone'
  if (right) looks[job.list[job.at]] = 'right'
  if (miss && phase === 'place') looks[miss] = 'wrong'
  const before = job.list[job.at - 1]
  const near = (i) => i === job.at - 1 || i === job.at // the jumps on both sides of the wrong beat
  const the = pick3(lang, voice.the)
  const rule = ruleWords(lang, job.ops)
  return (
    <Frame lang={lang} dark done={done || (right && n === 1)}
      ask={right ? t(lang, `Fixed! The rule: ${rule}.`, `Réparé ! La règle : ${rule}.`, `תוקן! הכלל: ${rule}.`)
        : phase === 'place' ? t(lang, `Yes, ${wrongAt} is wrong. Which beat should it be? Tap it.`, `Oui, ${wrongAt} est faux. Quel temps faut-il ? Touche-le.`, `כן, ${wrongAt} לא נכון. איזו פעימה צריכה להיות? לחצו עליה.`)
          : <><span style={{ color: voice.hue }}>{the}</span>{t(lang, ' has one beat in the wrong place.', ' a un temps au mauvais endroit.', ': פעימה אחת במקום הלא נכון.')}</>}
      say={right ? { kind: 'good', text: n ? t(lang, 'Each jump is twice as long as the one before: you can hear it.', 'Chaque saut est deux fois plus long que le précédent : cela s’entend.', 'כל קפיצה ארוכה פי 2 מהקודמת: אפשר לשמוע את זה.') : t(lang, 'Now every jump is the same, and it sounds right. Press Next one.', 'Maintenant, tous les sauts sont égaux et ça sonne bien. Appuie sur Suivant.', 'עכשיו כל הקפיצות שוות, וזה נשמע טוב. לחצו על לבא.') }
        : miss != null ? { kind: 'miss', text: phase === 'place' ? t(lang, `Not ${miss}. The rule is ${rule}. Start from ${before}.`, `Pas ${miss}. La règle est : ${rule}. Pars de ${before}.`, `לא ${miss}. הכלל הוא ${rule}. התחילו מ-${before}.`)
          : t(lang, `Not ${miss}. The two red jumps are wrong. Which beat is between them?`, `Pas ${miss}. Les deux sauts rouges sont faux. Quel temps est entre les deux ?`, `לא ${miss}. שתי הקפיצות האדומות לא נכונות. איזו פעימה ביניהן?`) }
          : { kind: 'hint', text: phase === 'hear' ? t(lang, 'Press Play and listen.', 'Appuie sur Lire et écoute.', 'לחצו על הפעלה והקשיבו.') : phase === 'find' ? t(lang, 'Every jump must have the same rule. Tap the wrong beat.', 'Chaque saut doit suivre la même règle. Touche le mauvais temps.', 'לכל קפיצה צריך להיות אותו כלל. לחצו על הפעימה הלא נכונה.') : t(lang, 'Every jump must have the same rule. Tap a pad.', 'Chaque saut doit suivre la même règle. Touche une case.', 'לכל קפיצה צריך להיות אותו כלל. לחצו על כפתור.') }}
      actions={<>
        {phase !== 'place' && <Go tone={phase === 'hear' ? 'next' : 'plain'} icon={PlayIcon} disabled={beat.on} onClick={hear}>{t(lang, 'Play', 'Lire', 'הפעלה')}</Go>}
        {right && n === 0 && <Go icon={ChevronRight} onClick={next}>{t(lang, 'Next one', 'Suivant', 'לבא')}</Go>}
      </>}>
      {(box) => {
        const low = box.h < 250
        const most = low ? 40 : Math.min(84, box.h * 0.13)
        const items = list.map((v, i) => (phase === 'place' && i === job.at ? { v: '?', state: 'ask' } : { v, state: right && i === job.at ? 'right' : 'given' }))
        return (
          <div className="flex h-full flex-col items-center justify-center" style={{ gap: low ? 6 : 22 }}>
            <NumberRow lang={lang} width={Math.min(box.w - 30, 560)} most={most} items={items} dark gap={0.4}
              arrows={list.slice(1).map((v, i) => (right ? { text: sign(job.ops[0]), state: 'right' } : help && phase === 'find' ? { text: jump(list[i], v, times), state: near(i) ? 'wrong' : 'given' } : phase === 'place' && !near(i) ? { text: sign(job.ops[0]), state: 'given' } : { state: 'ask' }))} />
            <Pads box={{ w: box.w - 12, h: box.h - most * 1.52 - (low ? 20 : 38) }} looks={looks} at={beat.at} onTap={beat.on || phase === 'hear' || right ? null : tap} lang={lang} />
          </div>
        )
      }}
    </Frame>
  )
}
