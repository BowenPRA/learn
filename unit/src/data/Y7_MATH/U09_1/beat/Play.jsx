// MAKE THE BEAT 1. A first term and a rule, and the student taps the beats: the drum on 1, add 4, then
// the clap on 5, add 8. Each right beat sounds at once and lands in the sequence over the pads; when
// they are all there the bar plays.
import { useEffect, useRef, useState } from 'react'
import { ChevronRight, Play as PlayIcon } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { pick3, t, useLater } from '../../../../components/scenes/kit.js'
import NumberRow from '../../../../components/scenes/NumberRow.jsx'
import { PLAYS, sign, worth } from '../../../../utils/sequenceMarks.js'
import { ruleWords } from '../words.js'
import Pads from './Pads.jsx'
import { hit, useBeat } from './useBeat.js'
import { VOICES, ready } from './voices.js'

export function Play({ lang, done, onDone }) {
  const [n, setN] = useState(done ? 1 : 0)
  const [found, setFound] = useState(done ? PLAYS[1].list : [PLAYS[0].first])
  const [miss, setMiss] = useState(null)
  const misses = useRef(0)
  const got = useRef(0)
  const beat = useBeat()
  const { later, clear } = useLater()
  useEffect(() => { ready() }, [])
  const job = PLAYS[n]
  const voice = VOICES[job.voice]
  const full = found.length === job.list.length
  const hits = (b) => PLAYS.slice(0, n + 1).filter((p) => p.list.includes(b)).map((p) => ({ voice: p.voice }))
  const run = () => beat.start({ hits, rounds: 2 })
  const tap = (v) => {
    if (full || found.includes(v)) { hit({ voice: job.voice }); return }
    if (!job.list.includes(v)) { misses.current += 1; setMiss({ v, from: Math.max(0, ...found.filter((x) => x < v)) }); return }
    hit({ voice: job.voice })
    const now = [...found, v].sort((a, b) => a - b)
    setMiss(null); setFound(now)
    if (now.length === job.list.length) {
      got.current += worth(misses.current); misses.current = 0
      if (n === 1) onDone(got.current)
      later(500, run)
    }
  }
  const next = () => { clear(); beat.stop(); setN(1); setFound([PLAYS[1].first]); setMiss(null) }
  const looks = Object.fromEntries(found.map((v) => [v, v === job.first ? voice.hue : 'right']))
  if (miss) looks[miss.v] = 'wrong'
  const under = n ? Object.fromEntries(PLAYS[0].list.map((v) => [v, [VOICES.drum.hue]])) : {}
  const rule = ruleWords(lang, job.ops)
  return (
    <Frame lang={lang} dark done={done || (full && n === 1)}
      ask={<><span style={{ color: voice.hue }}>{pick3(lang, voice.the)}</span>{t(lang, ` starts on beat ${job.first}. The rule: ${rule}. Tap ${n ? 'its other beat' : 'its other beats'}.`, ` commence au temps ${job.first}. La règle : ${rule}. Touche ${n ? 'son autre temps' : 'ses autres temps'}.`, `: הפעימה הראשונה היא ${job.first}. הכלל: ${rule}. לחצו על ${n ? 'הפעימה השנייה' : 'שאר הפעימות'}.`)}</>}
      say={full ? { kind: 'good', text: n ? t(lang, 'Drum and clap: your first beat! Hear it again, or go on.', 'Tambour et clap : ton premier rythme ! Réécoute, ou continue.', 'תוף ומחיאת כף: הקצב הראשון שלכם! שמעו שוב, או המשיכו.') : t(lang, 'A lot of dance music has this drum. Now press Add a clap.', 'Beaucoup de musiques pour danser ont ce tambour. Appuie sur Ajouter un clap.', 'בהרבה מוזיקת ריקודים יש תוף כזה. לחצו על להוסיף מחיאת כף.') }
        : miss ? { kind: 'miss', text: miss.v < job.first ? t(lang, `It starts on beat ${job.first}. The others come after it.`, `Il commence au temps ${job.first}. Les autres viennent après.`, `הוא מתחיל בפעימה ${job.first}. האחרות באות אחריה.`) : t(lang, `${miss.v} is ${miss.v - miss.from} after ${miss.from}. The rule is ${rule}.`, `${miss.v}, c’est ${miss.v - miss.from} après ${miss.from}. La règle est : ${rule}.`, `${miss.v} הוא ${miss.v - miss.from} אחרי ${miss.from}. הכלל הוא ${rule}.`) }
          : { kind: 'hint', text: n ? t(lang, 'Sixteen pads, sixteen beats. Tap one.', 'Seize touches, seize temps. Touches-en une.', '16 כפתורים, 16 פעימות. לחצו על אחד.') : t(lang, 'Sound on! These 16 pads are one bar of music. Tap a pad.', 'Mets le son ! Ces 16 touches sont une mesure de musique. Touches-en une.', 'הדליקו את הקול! 16 הכפתורים הם תיבה אחת של מוזיקה. לחצו על כפתור.') }}
      actions={full ? <>
        {(n === 1 || !beat.on) && <Go tone="plain" icon={PlayIcon} onClick={run}>{t(lang, 'Play', 'Lire', 'הפעלה')}</Go>}
        {n === 0 && <Go icon={ChevronRight} onClick={next}>{t(lang, 'Add a clap', 'Ajouter un clap', 'להוסיף מחיאת כף')}</Go>}
      </> : null}>
      {(box) => {
        const low = box.h < 250
        const most = low ? 40 : Math.min(84, box.h * 0.13)
        const items = job.list.map((v, i) => (found.includes(v) ? { v, state: i ? 'right' : 'given' } : { v: '', state: 'wait' }))
        const rowH = most * 1.52 + (low ? 8 : 26)
        return (
          <div className="flex h-full flex-col items-center justify-center" style={{ gap: low ? 6 : 22 }}>
            <NumberRow lang={lang} width={Math.min(box.w - 30, 520)} most={most} items={items} dark arrows={job.list.slice(1).map((v) => ({ text: sign(job.ops[0]), state: found.includes(v) ? 'right' : 'given' }))} gap={0.4} />
            <Pads box={{ w: box.w - 12, h: box.h - rowH - 12 }} looks={looks} under={under} at={beat.at} onTap={beat.on ? null : tap} lang={lang} />
          </div>
        )
      }}
    </Frame>
  )
}
