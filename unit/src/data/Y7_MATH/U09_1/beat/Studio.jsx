// THE LAST SCREEN OF "MAKE THE BEAT": four instruments, each with its own first term and rule, and a
// beat that stops after one bar or goes on for ever. "For ever" is the real sequence: the second bar
// is beats 17 to 32, so add 3 moves along, multiply by 2 plays less and less, and a rule that
// subtracts comes to its last term and stops. Nothing is marked. A change is heard at once.
import { useEffect, useMemo, useState } from 'react'
import { ArrowRightToLine, Infinity as Forever, Play as PlayIcon, Shuffle, Square } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { pick3, t } from '../../../../components/scenes/kit.js'
import Thanks from '../../../../components/scenes/Thanks.jsx'
import { BEATS, isTerm, sequence, step } from '../../../../utils/sequenceMarks.js'
import Stepper from './Stepper.jsx'
import { useBeat } from './useBeat.js'
import { VOICES, ready } from './voices.js'

const LANES = ['drum', 'clap', 'bell', 'marimba']
const START = { drum: { first: 1, op: '+', n: 4, on: true }, clap: { first: 5, op: '+', n: 8, on: true }, bell: { first: 3, op: '+', n: 4, on: false }, marimba: { first: 1, op: '+', n: 3, on: false } }
const MIXES = [
  { drum: [1, '+', 4], clap: [5, '+', 8], bell: [3, '+', 4], marimba: [1, '+', 3] },
  { drum: [1, '+', 3], clap: [5, '+', 8], bell: [1, '+', 2], marimba: [16, '−', 3] },
  { drum: [1, '×', 2], clap: [5, '+', 8], bell: [2, '+', 2], marimba: [15, '−', 2] },
  { drum: [1, '+', 5], clap: [4, '+', 4], bell: [1, '+', 3], marimba: [2, '+', 5] },
  { drum: [1, '+', 8], clap: [5, '+', 4], bell: [16, '−', 2], marimba: [1, '×', 2] },
]
const OPS = ['+', '−', '×']
const plays = (x, v) => isTerm(v, x.first, [x.op, x.n])
/** The line in numbers: a rule that subtracts stops at its last term, the others go on. */
const written = (x, ever) => {
  const list = sequence(x.first, [[x.op, x.n]], 16).filter((v) => v >= 1 && (ever || v <= BEATS))
  const on = ever && !(x.op === '−') && step(x.first, [x.op, x.n]) !== x.first
  return `${[...new Set(list)].slice(0, on ? 8 : 16).join(', ')}${on ? ', …' : ''}`
}

export function Studio({ scene, lang, done, onDone }) {
  const [set, setSet] = useState(START)
  const [pick, setPick] = useState('drum')
  const [ever, setEver] = useState(true)
  const [mix, setMix] = useState(0)
  const beat = useBeat()
  const { change } = beat
  useEffect(() => { ready() }, [])
  const hits = useMemo(() => (b, round) => LANES.filter((k) => set[k].on && plays(set[k], round * BEATS + b)).map((k) => ({ voice: k, note: b })), [set])
  useEffect(() => { change(hits) }, [change, hits])
  const run = (forEver = ever) => { beat.start({ hits, rounds: forEver ? 9999 : 1 }); if (!done) onDone(0, null) }
  const put = (k, next) => { setPick(k); setSet((s) => ({ ...s, [k]: { ...s[k], on: true, ...next } })) }
  const surprise = () => {
    const m = MIXES[mix % MIXES.length]
    setMix(mix + 1)
    setSet(Object.fromEntries(LANES.map((k) => [k, { first: m[k][0], op: m[k][1], n: m[k][2], on: true }])))
  }
  const now = set[pick]
  const voice = VOICES[pick]
  const from = beat.round * BEATS // the bar on show starts after this beat
  // the chosen line has played its last term: a rule that subtracts comes to an end
  const over = beat.on && now.on && from >= now.first && (now.op === '−' || (now.op === '×' && now.n === 1))
  return (
    <Frame lang={lang} dark done={done}
      ask={t(lang, 'Your own beat: every line is a sequence.', 'Ton propre rythme : chaque ligne est une suite.', 'הקצב שלכם: כל שורה היא סדרה.')}
      say={{ kind: 'hint', text: over ? t(lang, `${pick3('en', voice.the)} has stopped: ${written(now, true)}. This sequence is finite.`, `${pick3('fr', voice.the)} ne joue plus : ${written(now, true)}. Cette suite est finie.`, `${pick3('he', voice.the)}: נגמר. \u2066${written(now, true)}\u2069. הסדרה הזאת סופית.`)
        : beat.on && ever ? t(lang, `Beats ${from + 1} to ${from + BEATS}. The sequences go on until you press Stop.`, `Temps ${from + 1} à ${from + BEATS}. Les suites continuent jusqu’à ce que tu appuies sur Stop.`, `פעימות ${from + 1} עד ${from + BEATS}. הסדרות נמשכות עד שלוחצים על עצירה.`) : t(lang, 'Tap a line, change its first term and its rule, press Play. No marks here: have fun!', 'Touche une ligne, change son premier terme et sa règle, appuie sur Lire. Rien n’est noté : amuse-toi !', 'לחצו על שורה, שנו את האיבר הראשון ואת הכלל, ולחצו על הפעלה. כאן אין ציונים: תיהנו!') }}
      actions={<>
        <Go tone="plain" icon={Shuffle} onClick={surprise} label={t(lang, 'Surprise me', 'Surprise', 'הפתעה')}><span className="hidden lg:inline">{t(lang, 'Surprise me', 'Surprise', 'הפתעה')}</span></Go>
        {beat.on ? <Go icon={Square} onClick={beat.stop}>{t(lang, 'Stop', 'Stop', 'עצירה')}</Go> : <Go icon={PlayIcon} onClick={() => run()}>{t(lang, 'Play', 'Lire', 'הפעלה')}</Go>}
      </>}>
      {(box) => {
        const low = box.h < 250
        const upright = box.w < box.h * 1.05
        const wide = Math.min(box.w - 16, 1240)
        const name = upright ? 0 : Math.min(170, wide * 0.15)
        const size = low ? 34 : upright ? (box.w > 640 ? 58 : 44) : Math.min(58, box.h * 0.11)
        const tools = upright ? size * 3 + 58 : size + (low ? 8 : 34)
        const foot = low ? 0 : 22
        const lane = Math.min(upright && box.w > 640 ? 150 : 94, (box.h - tools - foot - 14) / 4)
        const cell = (wide - name) / 16
        const bar = upright ? lane * 0.62 : lane * 0.8
        const chip = 'text-sm font-black text-slate-300 sm:text-base short:!text-xs'
        return (
          <div className="flex h-full flex-col items-center justify-between" style={{ paddingTop: low ? 0 : 8 }}>
            <div className="flex flex-col" style={{ width: wide }}>
              {LANES.map((k) => {
                const v = VOICES[k]
                return (
                  <button key={k} type="button" data-lane={k} onClick={() => setPick(k)} aria-pressed={pick === k} dir="ltr" className={`relative flex shrink-0 rounded-xl text-start transition-colors ${upright ? 'flex-col justify-center' : 'items-center'} ${pick === k ? 'bg-white/[0.13]' : 'hover:bg-white/5'}`} style={{ height: lane }}>
                    <span className="flex shrink-0 items-center truncate px-2 font-black capitalize" style={{ width: name || undefined, color: v.hue, opacity: set[k].on ? 1 : 0.45, fontSize: upright ? 13 : Math.min(21, lane * 0.3), height: upright ? lane * 0.34 : undefined }}>{pick3(lang, v.name)}</span>
                    <span className="flex">
                      {Array.from({ length: 16 }, (_, i) => {
                        const b = i + 1
                        const n = from + b
                        const on = plays(set[k], n)
                        const lit = beat.at === b
                        return <span key={b} className="flex items-center justify-center" style={{ width: cell, height: bar }}><span className="flex items-center justify-center rounded-lg font-black tabular-nums leading-none" style={{ width: cell * 0.86, height: bar * 0.9, background: on ? v.hue : i % 4 ? '#1c2735' : '#28374a', opacity: on && !set[k].on ? 0.28 : 1, color: '#0b151d', fontSize: Math.min((cell * 1.3) / Math.max(2, String(n).length) / 1.2, bar * 0.5), outline: lit ? '3px solid #ffffff' : 'none', filter: lit && on && set[k].on ? 'brightness(1.35)' : undefined }}>{on && !(upright && n > 99) ? n : ''}</span></span>
                      })}
                    </span>
                  </button>
                )
              })}
            </div>
            <div dir={lang === 'he' ? 'rtl' : undefined} className="flex flex-wrap items-center justify-center" style={{ gap: upright ? '8px 12px' : '8px 26px' }}>
              <button type="button" onClick={() => setSet((s) => ({ ...s, [pick]: { ...s[pick], on: !s[pick].on } }))} aria-pressed={now.on} className="rounded-xl border-[3px] px-3 text-sm font-black sm:px-4 sm:text-lg short:!text-xs" style={{ height: size, borderColor: voice.hue, background: now.on ? voice.hue : 'transparent', color: now.on ? '#0b151d' : voice.hue }}>{pick3(lang, voice.name)}{t(lang, ':', ' :', ':')} {now.on ? t(lang, 'on', 'oui', 'פועל') : t(lang, 'off', 'non', 'כבוי')}</button>
              <span className="flex items-center gap-2.5"><span className={chip}>{t(lang, 'First', 'Premier', 'ראשון')}</span><Stepper value={now.first} onChange={(first) => put(pick, { first })} height={size} label={t(lang, 'First term', 'Premier terme', 'איבר ראשון')} less={t(lang, 'First term, one less', 'Premier terme, un de moins', 'איבר ראשון, פחות אחד')} more={t(lang, 'First term, one more', 'Premier terme, un de plus', 'איבר ראשון, עוד אחד')} /></span>
              <span className="flex items-center gap-2.5"><span className={chip}>{t(lang, 'Rule', 'Règle', 'כלל')}</span>
                <span dir="ltr" className="flex overflow-hidden rounded-xl border-[3px] border-slate-500">{OPS.map((op) => <button key={op} type="button" data-op={op} aria-pressed={now.op === op} aria-label={op} onClick={() => put(pick, { op })} className={`flex items-center justify-center font-black leading-none ${now.op === op ? 'bg-white text-slate-900' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`} style={{ width: size * 0.78, height: size - 6, fontSize: size * 0.58 }}>{op}</button>)}</span>
                <Stepper value={now.n} max={8} onChange={(n) => put(pick, { n })} height={size} wide={0.9} label={t(lang, 'The number of the rule', 'Le nombre de la règle', 'המספר של הכלל')} less={t(lang, 'Rule, one less', 'Règle, un de moins', 'כלל, פחות אחד')} more={t(lang, 'Rule, one more', 'Règle, un de plus', 'כלל, עוד אחד')} /></span>
              <button type="button" onClick={() => { const e = !ever; setEver(e); if (beat.on) run(e) }} aria-pressed={ever} className={`flex items-center gap-2 rounded-xl border-[3px] px-3 text-sm font-black sm:text-lg short:!text-xs ${ever ? 'border-white bg-white text-slate-900' : 'border-slate-500 text-slate-200'}`} style={{ height: size }}>{ever ? <Forever className="h-[1.3em] w-[1.3em]" strokeWidth={3} aria-hidden="true" /> : <ArrowRightToLine className="h-[1.2em] w-[1.2em]" strokeWidth={3} aria-hidden="true" />}{ever ? t(lang, 'goes on for ever', 'continue toujours', 'נמשך לנצח') : t(lang, 'stops after 16', 's’arrête après 16', 'נעצר אחרי 16')}</button>
            </div>
            {!low && <div className="flex w-full items-center justify-between px-3" style={{ height: foot }}><span dir="ltr" className="truncate text-sm font-black tabular-nums" style={{ color: voice.hue }}>{written(now, ever)}</span><Thanks lang={lang} credits={scene.credits} label={['Who made these sounds and pictures?', 'Qui a fait ces sons et ces images ?', 'מי עשה את הצלילים והתמונות?']} /></div>}
          </div>
        )
      }}
    </Frame>
  )
}
