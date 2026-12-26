// DRONE SHOW 5. The studio, nothing marked: four groups of eight drones, each with its own rule. The
// lights of the chosen group show where its rule sends it at once; Start sends the groups
// up one after another, each light with its note, and then the dragon breathes fire, as the real one
// does at weekends.
import { useState } from 'react'
import { Minus, Play, Plus, Shuffle } from 'lucide-react'
import Thanks from '../../../../components/scenes/Thanks.jsx'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t } from '../../../../components/scenes/kit.js'
import { SHOW, SHOWS, clampRule, rule, seen, term } from '../../../../utils/nthMarks.js'
import { iso, withN } from '../words.js'
import { HUES, layout, useFlight } from './geo.js'
import { Fleet, Night, Scale } from './sky.jsx'

const GROUPS = ['blue', 'pink', 'yellow', 'violet']
const NAMES = { blue: ['Blue', 'Bleu', 'כחול'], pink: ['Pink', 'Rose', 'ורוד'], yellow: ['Yellow', 'Jaune', 'צהוב'], violet: ['Violet', 'Violet', 'סגול'] }
const KINDS = ['×', '+', '−', 'from']
/** A times rule with 1 is written n. */
const say = (r) => (r[0] === '×' && r[1] === 1 ? 'n' : rule(r))
const IDS = Array.from({ length: SHOW.n }, (_, i) => i + 1)

export function Studio({ scene, lang, done, data, onDone }) {
  const [rules, setRules] = useState(() => (Array.isArray(data?.rules) && data.rules.length === 4 ? data.rules : SHOWS[0]))
  const [on, setOn] = useState(() => data?.on ?? [true, true, false, false])
  const [pick, setPick] = useState(0)
  const [play, setPlay] = useState(false)
  const [fire, setFire] = useState(false)
  const [turn, setTurn] = useState(0)
  const { up, setUp, fly, later, clear } = useFlight()
  const stop = () => { clear(); setPlay(false); setFire(false) }
  const change = (r) => { stop(); setRules((x) => x.map((v, i) => (i === pick ? clampRule(r) : v))); setOn((x) => x.map((v, i) => v || i === pick)); setUp((u) => Object.fromEntries(Object.entries(u).filter(([k]) => !k.startsWith(`${pick}-`)))) }
  const start = () => {
    setUp({}); setPlay(true); setFire(false)
    onDone(0, { rules, on })
    const list = GROUPS.flatMap((_, i) => (on[i] ? IDS.map((k) => [`${i}-${k}`, term(rules[i], k)]) : []))
    fly(list, () => { setFire(true); later(3200, () => { setFire(false); setPlay(false) }) }, 125)
  }
  const mix = () => { stop(); const n = (turn + 1) % SHOWS.length; setTurn(n); setRules(SHOWS[n]); setOn([true, true, true, true]); setUp({}) }
  const [op, a] = rules[pick]
  const step = (d) => change([op, a + d])
  const Round = ({ icon: Icon, d, words, stop: off }) => <button type="button" onClick={() => step(d)} disabled={off} aria-label={words} className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-slate-900 transition-colors hover:bg-sky-100 disabled:opacity-30 sm:h-12 sm:w-12 short:!h-10"><Icon className="h-6 w-6" strokeWidth={3.5} /></button>
  const out = on[pick] ? IDS.filter((k) => typeof seen(rules[pick], k) === 'string') : []
  return (
    <Frame lang={lang} dark done={done}
      ask={t(lang, 'Make your own show. Every group has its own rule.', 'Crée ton spectacle. Chaque groupe a sa règle.', 'צרו מופע משלכם. לכל קבוצה יש כלל משלה.')}
      say={{ kind: 'hint', text: play ? t(lang, 'Listen: a higher light has a higher note.', 'Écoute : une lumière plus haute a une note plus haute.', 'הקשיבו: לאור גבוה יותר יש צליל גבוה יותר.')
        : out.length ? withN(t(lang, `${iso(say(rules[pick]))} sends drone ${out[0]} to ${iso(String(term(rules[pick], out[0])).replace('-', '−'))}: out of the picture.`, `${iso(say(rules[pick]))} envoie le drone ${out[0]} à ${iso(String(term(rules[pick], out[0])).replace('-', '−'))} : hors de l’image.`, `${iso(say(rules[pick]))} שולח את רחפן ${out[0]} ל-${iso(String(term(rules[pick], out[0])).replace('-', '−'))}: מחוץ לתמונה.`))
          : t(lang, 'Tap a colour. Choose its rule. Then press Start.', 'Touche une couleur. Choisis sa règle. Puis appuie sur Lancer.', 'לחצו על צבע. בחרו את הכלל שלו. אחר כך לחצו על התחלה.') }}
      actions={<>
        <Go tone="plain" className="max-sm:!px-3" icon={Shuffle} onClick={mix} label={t(lang, 'Surprise me', 'Surprends-moi', 'תפתיעו אותי')}><span className="hidden sm:inline">{t(lang, 'Surprise me', 'Surprends-moi', 'תפתיעו אותי')}</span></Go>
        <Go className="max-sm:!px-3" icon={Play} disabled={play || !on.some(Boolean)} onClick={start}>{t(lang, 'Start', 'Lancer', 'התחלה')}</Go>
      </>}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const foot = box.w < 700 ? 162 : box.h < 330 ? 52 : box.w < 1000 ? 118 : 70
        const g = layout(box, { n: SHOW.n, top: SHOW.top, boat: false, foot, deep: Math.max(20, box.h * 0.07) })
        const size = Math.min(g.cw * 0.72, Math.max(20, g.level * 1.5), 46)
        const flying = Object.keys(up).length > 0
        const list = GROUPS.flatMap((hue, i) => (on[i] ? IDS.filter((k) => typeof seen(rules[i], k) === 'number').map((k) => ({ id: `${i}-${k}`, k, hue, h: flying ? up[`${i}-${k}`] ?? null : term(rules[i], k), state: flying || i === pick ? undefined : 'dim' })) : []))
        return (
          <>
            <div className="absolute end-0 top-0 z-10"><Thanks lang={lang} credits={scene.credits} className="!pt-1" label={['Who made this?', 'Qui a fait ça ?', 'מי עשה את זה?']} /></div>
            <Night w={box.w} h={box.h} zero={g.zero} fire={fire} /><Scale g={g} step={upright || g.level > 18 ? 2 : 4} />
            <Fleet g={{ ...g, rest: g.zero + 6 }} size={size} drones={flying ? list.filter((d) => d.h != null) : list} plain beams={flying} />
            <div dir="ltr" className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 short:!gap-x-2.5 bg-[#0b1430]/85 px-2 py-2" style={{ minHeight: foot }}>
              <div className="flex gap-1.5">
                {GROUPS.map((hue, i) => (
                  <button key={hue} type="button" data-group={i} aria-pressed={pick === i} aria-label={`${t(lang, ...NAMES[hue])}: ${say(rules[i])}`} onClick={() => { if (pick === i) { stop(); setOn((x) => x.map((v, j) => (j === i ? !v : v))); setUp({}) } else setPick(i) }}
                    className={`h-11 min-w-[4.9rem] rounded-xl border-[3px] px-2 text-lg font-black tabular-nums leading-none text-[#0b1430] transition-all sm:h-12 sm:text-xl short:!h-10 short:!min-w-[4.1rem] short:!px-1 short:!text-base ${pick === i ? 'border-white' : 'border-transparent'} ${on[i] ? '' : 'opacity-40'}`} style={{ background: HUES[hue] }}>{on[i] ? withN(say(rules[i]), 'same') : t(lang, 'off', 'éteint', 'כבוי')}</button>
                ))}
              </div>
              <div className="flex gap-1.5">
                {KINDS.map((k) => { const r = clampRule([k, a]); return <button key={k} type="button" data-kind={k} aria-pressed={op === k} onClick={() => change(r)} className={`h-11 min-w-[4.9rem] rounded-xl border-[3px] bg-white px-2 text-lg font-black tabular-nums leading-none text-slate-900 sm:h-12 sm:text-xl short:!h-10 short:!min-w-[4.1rem] short:!px-1 short:!text-base ${op === k ? 'border-[#099adf] !bg-[#d9f1fd]' : 'border-transparent hover:bg-sky-50'}`}>{withN(say(r), 'card')}</button> })}
              </div>
              <div className="flex items-center gap-1.5">
                {Round({ icon: Minus, d: -1, words: t(lang, 'One less', 'Un de moins', 'אחד פחות'), stop: a <= SHOW.least[op] })}
                <span className="flex h-11 w-14 items-center justify-center rounded-xl bg-white/15 text-2xl font-black tabular-nums text-white sm:h-12 short:!h-10">{a}</span>
                {Round({ icon: Plus, d: 1, words: t(lang, 'One more', 'Un de plus', 'אחד יותר'), stop: a >= SHOW.most[op] })}
              </div>
            </div>
          </>
        )
      }}
    </Frame>
  )
}
