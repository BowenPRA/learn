// MAKE THE BEAT 4. Two instruments, two rules: the bell starts on 1 and adds 3, the clap starts on 4
// and adds 4. On which beats do both play? A wrong pad says who plays there and keeps that light;
// after two mistakes the bell's beats light up. Then both play, and the two beats can be heard.
import { useEffect, useRef, useState } from 'react'
import { Play as PlayIcon } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { pick3, t, useLater } from '../../../../components/scenes/kit.js'
import { PAIR, PLAYS, TOGETHER, togetherMark, worth } from '../../../../utils/sequenceMarks.js'
import { inline, stepWords } from '../words.js'
import Pads from './Pads.jsx'
import { hit, useBeat } from './useBeat.js'
import { VOICES, ready } from './voices.js'

export function Pair({ lang, done, onDone }) {
  const [found, setFound] = useState(done ? TOGETHER : [])
  const [miss, setMiss] = useState(null)
  const [told, setTold] = useState([]) // beats that a mistake has shown to be one voice's
  const [count, setCount] = useState(0) // all the mistakes, for the help
  const misses = useRef(0)
  const got = useRef(0)
  const beat = useBeat()
  const { later } = useLater()
  useEffect(() => { ready() }, [])
  const full = found.length === TOGETHER.length
  const run = () => beat.start({ rounds: 2, hits: (b) => [...(PLAYS[0].list.includes(b) ? [{ voice: 'drum', loud: 0.55 }] : []), ...PAIR.filter((p) => p.list.includes(b)).map((p) => ({ voice: p.voice }))] })
  const tap = (v) => {
    if (full || found.includes(v)) return
    const who = togetherMark(v)
    if (who !== 'both') { misses.current += 1; setCount(count + 1); setMiss({ v, who }); if (who !== 'none') { hit({ voice: who }); setTold([...told, v]) } return }
    PAIR.forEach((p) => hit({ voice: p.voice }))
    got.current += worth(misses.current); misses.current = 0; setMiss(null)
    const now = [...found, v]
    setFound(now)
    if (now.length === TOGETHER.length) { onDone(got.current); later(500, run) }
  }
  const looks = Object.fromEntries(found.map((v) => [v, 'right']))
  if (miss) looks[miss.v] = 'wrong'
  const under = {}
  for (const [i, p] of PAIR.entries()) for (const v of p.list) if (full || (count > 1 && i === 0) || (count > 3 && i === 1) || v === p.first || told.includes(v)) under[v] = [...(under[v] || []), VOICES[p.voice].hue]
  const other = miss && PAIR.find((p) => p.voice !== miss.who)
  return (
    <Frame lang={lang} dark done={done || full}
      ask={full ? t(lang, `Both play on beats ${TOGETHER[0]} and ${TOGETHER[1]}.`, `Les deux jouent aux temps ${TOGETHER[0]} et ${TOGETHER[1]}.`, `שניהם מנגנים בפעימות ${TOGETHER[0]} ו-${TOGETHER[1]}.`) : t(lang, 'On which two beats do both play? Tap them.', 'Sur quels deux temps jouent-ils ensemble ? Touche-les.', 'באילו שתי פעימות שניהם מנגנים? לחצו עליהן.')}
      say={full ? { kind: 'good', text: t(lang, 'Those two numbers are terms of both sequences. Listen for them.', 'Ces deux nombres sont des termes des deux suites. Écoute-les.', 'שני המספרים האלה הם איברים בשתי הסדרות. הקשיבו להם.') }
        : miss ? { kind: 'miss', text: miss.who === 'none' ? t(lang, `Nobody plays on ${miss.v}. Work out the beats of the bell first: 1, …`, `Personne ne joue au temps ${miss.v}. Trouve d’abord les temps de la cloche : 1, …`, `אף אחד לא מנגן ב-${miss.v}. קודם מצאו את הפעימות של הפעמון: ${inline([1, '…'])}`)
          : t(lang, `${pick3('en', VOICES[miss.who].the)} plays on ${miss.v}, but ${pick3('en', VOICES[other.voice].the).toLowerCase()} does not.`, `${pick3('fr', VOICES[miss.who].the)} joue au temps ${miss.v}, mais pas ${pick3('fr', VOICES[other.voice].the).toLowerCase()}.`, `${pick3('he', VOICES[miss.who].the)} בפעימה ${miss.v}, אבל ${pick3('he', VOICES[other.voice].the)} לא.`) }
          : { kind: 'hint', text: found.length ? t(lang, 'Yes! One more.', 'Oui ! Encore un.', 'כן! עוד אחת.') : t(lang, 'First find the beats of the bell, then the beats of the clap. Paper helps.', 'Trouve d’abord les temps de la cloche, puis ceux du clap. Un papier aide.', 'קודם מצאו את הפעימות של הפעמון, ואז את של מחיאת הכף. דף נייר עוזר.') }}
      actions={full ? <Go tone="plain" icon={PlayIcon} disabled={beat.on} onClick={run}>{t(lang, 'Play', 'Lire', 'הפעלה')}</Go> : null}>
      {(box) => {
        const low = box.h < 250
        const cards = low ? 40 : 76
        return (
          <div className="flex h-full flex-col items-center justify-center" style={{ gap: low ? 6 : 20 }}>
            <div dir={lang === 'he' ? 'rtl' : undefined} className="flex w-full max-w-4xl justify-center gap-2.5 px-3 sm:gap-6" style={{ height: cards }}>
              {PAIR.map((p) => (
                <div key={p.voice} className="flex min-w-0 flex-1 flex-col justify-center rounded-2xl border-[3px] bg-[#16202c] px-3 text-center font-black leading-tight sm:px-6" style={{ borderColor: VOICES[p.voice].hue }}>
                  <span className="text-base first-letter:uppercase sm:text-xl short:!text-sm" style={{ color: VOICES[p.voice].hue }}>{pick3(lang, VOICES[p.voice].name)}</span>
                  {full ? <span dir="ltr" className="text-sm text-white sm:text-xl short:!text-xs">{p.list.join(', ')}</span>
                    : <span className="text-sm text-white sm:text-xl short:!text-xs">{t(lang, `first term ${p.first}, ${stepWords('en', p.ops[0])}`, `premier terme ${p.first}, ${stepWords('fr', p.ops[0])}`, `איבר ראשון ${p.first}, ${stepWords('he', p.ops[0])}`)}</span>}
                </div>
              ))}
            </div>
            <Pads box={{ w: box.w - 12, h: box.h - cards - (low ? 12 : 40) }} looks={looks} under={under} at={beat.at} onTap={beat.on || full ? null : tap} lang={lang} />
          </div>
        )
      }}
    </Frame>
  )
}
