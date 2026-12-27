// SCREEN 10. The book's Activity 6.3.1: two pieces of foam on water. The student chooses where the
// flame goes. Hot water rises over it and spreads out along the top, so only a flame in the middle
// moves the pieces apart; at a side it carries both the same way. Then the parts of the model: tap
// what is like the mantle, the plates, the core.
import { useMemo, useRef, useState } from 'react'
import { Flame, RotateCcw } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { FONT, INK, pick3, svgText, t, unitsFor, useFrames, useLater } from '../../../../components/scenes/kit.js'
import { FLAMES, drift, flow, movedApart, step, worth } from '../../../../utils/earthMarks.js'
import { flame, foam, seeded } from '../art.js'
import { Tag } from '../earth/bits.jsx'

const PARTS = [
  { id: 'water', ask: ['Now think of the Earth. Tap the part that is like the mantle.', 'Pense à la Terre. Touche la partie qui est comme le manteau.', 'עכשיו חשבו על כדור הארץ. לחצו על החלק שדומה למעטפת.'], is: ['the mantle', 'le manteau', 'המעטפת'], miss: ['The mantle flows, and it carries things.', 'Le manteau coule, et il porte des choses.', 'המעטפת זורמת, ונושאת דברים.'] },
  { id: 'foam', ask: ['Tap the part that is like the pieces of crust.', 'Touche la partie qui est comme les morceaux de croûte.', 'לחצו על החלק שדומה לחתיכות של הקרום.'], is: ['the crust', 'la croûte', 'הקרום'], miss: ['The crust is solid and it is on top.', 'La croûte est solide et elle est au-dessus.', 'הקרום מוצק והוא למעלה.'] },
  { id: 'heat', ask: ['Tap the part that is like the heat inside the Earth.', 'Touche la partie qui est comme la chaleur de la Terre.', 'לחצו על החלק שדומה לחום בתוך כדור הארץ.'], is: ['heat inside the Earth', 'la chaleur de la Terre', 'חום בתוך כדור הארץ'], miss: ['The hottest part of the Earth is deep down. Look under the water.', 'La partie la plus chaude de la Terre est tout en bas. Regarde sous l’eau.', 'החלק הכי חם של כדור הארץ נמצא עמוק למטה. הסתכלו מתחת למים.'] },
]

export function Foam({ lang, done, onDone }) {
  const [phase, setPhase] = useState(done ? 'told' : 'place') // place → heat → place … → parts → told
  const [spot, setSpot] = useState(done ? 'middle' : null)
  const [tried, setTried] = useState([])
  const [n, setN] = useState(done ? 3 : 0)
  const [miss, setMiss] = useState(null)
  const [go, setGo] = useState(0) // a new number starts the water afresh
  const misses = useRef(0)
  const got = useRef(0)
  const { later } = useLater()
  const put = (id) => {
    if (phase !== 'place' || tried.includes(id)) return
    setGo((k) => k + 1)
    setSpot(id); setMiss(null); setPhase('heat')
    later(5600, () => {
      if (movedApart(drift(FLAMES[id], 5))) { got.current += worth(misses.current); misses.current = 0; setPhase('parts'); return }
      misses.current += 1
      setTried((l) => [...l, id]); setMiss('place'); setPhase('place')
    })
  }
  const tap = (id) => {
    if (phase !== 'parts') return
    if (id !== PARTS[n].id) { misses.current += 1; setMiss('part'); return }
    setMiss(null); setN(n + 1)
    if (n < 2) return
    got.current += worth(misses.current)
    setPhase('told'); onDone(got.current)
  }
  const told = phase === 'told'
  return (
    <Frame lang={lang} done={done || told}
      ask={told ? t(lang, 'Heat makes the mantle flow. The mantle moves the crust.', 'La chaleur fait couler le manteau. Le manteau fait bouger la croûte.', 'החום גורם למעטפת לזרום. המעטפת מזיזה את הקרום.')
        : phase === 'parts' ? pick3(lang, PARTS[n].ask)
          : phase === 'heat' ? t(lang, 'Watch the water and the foam.', 'Regarde l’eau et la mousse.', 'הסתכלו על המים ועל הקלקר.')
            : t(lang, 'Two pieces of foam on water. Heat it so that they move apart.', 'Deux morceaux de mousse sur l’eau. Chauffe pour les écarter.', 'שתי חתיכות קלקר על מים. חממו כך שהן יתרחקו.')}
      say={told ? { kind: 'good', text: t(lang, 'Look at a bowl of hot soup tonight: the green bits move by themselves!', 'Regarde un bol de soupe chaude ce soir : les herbes bougent toutes seules !', 'הסתכלו הערב על קערת מרק חם: העלים הירוקים זזים לבד!') }
        : miss === 'place' ? { kind: 'miss', text: t(lang, 'Both pieces went the same way, away from the flame. Tap another place.', 'Les deux sont partis du même côté, loin de la flamme. Touche un autre endroit.', 'שתי החתיכות זזו לאותו צד, הרחק מהלהבה. לחצו על מקום אחר.') }
          : miss ? { kind: 'miss', text: pick3(lang, PARTS[n].miss) }
            : phase === 'parts' ? { kind: 'good', text: n ? t(lang, `Yes: ${PARTS[n - 1].is[0]}. ${n === 1 ? 'Two' : 'One'} more.`, `Oui : ${PARTS[n - 1].is[1]}. Encore ${n === 1 ? 'deux' : 'une'}.`, `כן: ${PARTS[n - 1].is[2]}. ${n === 1 ? 'עוד שניים' : 'עוד אחד'}.`) : t(lang, 'They moved apart! Hot water rises, then spreads out.', 'Ils se sont écartés ! L’eau chaude monte, puis s’étale.', 'הן התרחקו! מים חמים עולים, ואז מתפשטים לצדדים.') }
              : { kind: 'hint', text: phase === 'heat' ? t(lang, 'Hot water goes up. Red is hot.', 'L’eau chaude monte. Le rouge est chaud.', 'מים חמים עולים. אדום הוא חם.') : t(lang, 'Tap one of the three orange places under the dish.', 'Touche un des trois endroits orange sous le plat.', 'לחצו על אחד משלושת המקומות הכתומים מתחת לכלי.') }}
      actions={told ? <Go tone="plain" icon={RotateCcw} onClick={() => setGo((k) => k + 1)}>{t(lang, 'Again', 'Encore', 'שוב')}</Go> : null}>
      {(box) => {
        const pad = box.w < 700 ? 10 : 24
        const tall = Math.min(box.h - pad, (box.w - 2 * pad) * 0.95)
        return (
          <div className="flex h-full items-center justify-center" style={{ padding: `${pad * 0.4}px ${pad}px` }}>
            <div className="relative w-full overflow-hidden rounded-3xl border-2 border-slate-300 bg-white dark:border-slate-700" style={{ height: tall }}>
              <Dish box={{ w: box.w - 2 * pad, h: tall }} go={go} apart={done} spot={spot} phase={phase} tried={tried} n={n} onPut={put} onTap={tap} lang={lang} />
            </div>
          </div>
        )
      }}
    </Frame>
  )
}

const DOTS = 170
const START = [-0.13, 0.13]
const COOL = ['#2d76aa', '#8a5a78', '#cd2d14']
function Dish({ box, go, apart, spot, phase, tried, n, onPut, onTap, lang }) {
  const g = useMemo(() => {
    const { W, H } = unitsFor(box, { tall: 600, wide: 720 })
    const L = Math.max(46, W / 2 - 610)
    return { W, H, L, R: W - L, top: H * 0.27, low: H * 0.7, foot: H * 0.93, block: Math.min(190, (W - 2 * L) * 0.2) }
  }, [box.w, box.h]) // eslint-disable-line react-hooks/exhaustive-deps
  const water = useRef(null)
  const refs = useRef({})
  const model = useRef({ at: apart ? [-0.62, 0.62] : [...START], run: apart ? 1 : 0, go: 0 })
  if (!water.current) { const r = seeded(17); water.current = Array.from({ length: DOTS }, () => [r() * 1.94 - 0.97, 0.04 + r() * 0.92]) } // eslint-disable-line react-hooks/refs -- a drawing moved every frame
  const c = FLAMES[spot] ?? 0
  const at = (u) => g.L + ((u + 1) / 2) * (g.R - g.L)
  const last = useRef(0)
  useFrames((s) => {
    const m = model.current
    const dt = Math.min(0.04, Math.max(0, s - last.current))
    last.current = s
    if (m.go !== go) { m.go = go; m.at = [...START]; m.run = 0 }
    if (spot && phase !== 'place') {
      m.run = Math.min(1, m.run + dt / 1.6) // it starts slowly, as the water warms
      water.current = water.current.map(([u, v]) => { const [a, b] = flow(u, v, c); return [Math.max(-0.985, Math.min(0.985, u + a * dt * 0.34 * m.run)), Math.max(0.02, Math.min(0.98, v + b * dt * 0.5 * m.run))] })
      step(m.at, c, dt * m.run)
    } else m.run = 0
    const paths = ['', '', '']
    for (const [u, v] of water.current) {
      const warm = m.run * Math.max(0, 1.2 - Math.abs(u - c) * 1.9 - v * 0.2)
      paths[warm > 0.62 ? 2 : warm > 0.28 ? 1 : 0] += `M${at(u).toFixed(1)} ${(g.low - v * (g.low - g.top)).toFixed(1)}h0`
    }
    paths.forEach((d, i) => refs.current[`d${i}`]?.setAttribute('d', d))
    refs.current.hot?.setAttribute('opacity', m.run.toFixed(2))
    m.at.forEach((u, i) => refs.current[`f${i}`]?.setAttribute('transform', `translate(${at(u).toFixed(1)} ${g.top + Math.sin(s * 2 + i) * 1.5})`))
  })
  const heating = phase !== 'place'
  const part = phase === 'parts'
  const press = (id) => (part ? { role: 'button', tabIndex: 0, 'data-part': id, onClick: () => onTap(id), onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onTap(id) } }, className: 'cursor-pointer outline-none' } : {})
  const known = (id) => n > PARTS.findIndex((p) => p.id === id)
  const beside = Math.min(440, g.W / 2 - 100)
  const named = (id, x, y, width = 260) => known(id) && <Tag x={x} y={y} lang={lang} size={31} width={width}>{pick3(lang, PARTS.find((p) => p.id === id).is)}</Tag>
  return (
    <svg viewBox={`0 0 ${g.W} ${g.H}`} className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'Two pieces of foam on water in a glass dish', 'Deux morceaux de mousse sur l’eau, dans un plat en verre', 'שתי חתיכות קלקר על מים בכלי זכוכית')}>
      <defs>
        <linearGradient id="u063-cold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe3f5" /><stop offset="1" stopColor="#8cc6e6" /></linearGradient>
        <radialGradient id="u063-hot" gradientUnits="userSpaceOnUse" cx={at(c)} cy={g.low + 20} r={(g.low - g.top) * 1.15}><stop offset="0" stopColor="#ff5a2a" stopOpacity="0.95" /><stop offset="0.45" stopColor="#ff9a4d" stopOpacity="0.55" /><stop offset="1" stopColor="#ff9a4d" stopOpacity="0" /></radialGradient>
        <clipPath id="u063-water"><rect x={g.L} y={g.top} width={g.R - g.L} height={g.low - g.top} rx="6" /></clipPath>
      </defs>
      <g {...press('water')}>
        <g clipPath="url(#u063-water)">
          <rect x={g.L} y={g.top} width={g.R - g.L} height={g.low - g.top} fill="url(#u063-cold)" />
          <rect ref={(e) => { refs.current.hot = e }} x={g.L} y={g.top} width={g.R - g.L} height={g.low - g.top} fill="url(#u063-hot)" opacity="0" />
          {COOL.map((f, i) => <path key={f} ref={(e) => { refs.current[`d${i}`] = e }} stroke={f} strokeWidth="16" strokeLinecap="round" fill="none" />)}
        </g>
      </g>
      <path d={`M${g.L} ${g.top - 56}V${g.low + 6}H${g.R}V${g.top - 56}`} fill="none" stroke={INK} strokeWidth="10" strokeLinejoin="round" strokeLinecap="round" className="pointer-events-none" />
      {[0, 1].map((i) => <g key={i} {...press('foam')} ref={(e) => { refs.current[`f${i}`] = e }}><rect x={-g.block / 2 - 8} y="-54" width={g.block + 16} height="100" fill="transparent" /><g dangerouslySetInnerHTML={{ __html: foam(-g.block / 2, -40, Math.round(g.block), 72) }} /></g>)}
      <path d={`M${g.L} ${g.foot + 8}H${g.R}`} stroke="#94a3b8" strokeWidth="8" strokeLinecap="round" />
      {Object.entries(FLAMES).map(([id, u]) => {
        const x = at(u)
        const on = heating && spot === id
        const open = phase === 'place' && !tried.includes(id)
        if (on) return <g key={id} {...press('heat')}><rect x={x - 90} y={g.low + 12} width="180" height={g.H - g.low - 12} fill="transparent" />{[-1, 0, 1].map((d) => <g key={d} dangerouslySetInnerHTML={{ __html: flame(x + d * 42, g.foot, Math.min(1.7, (g.foot - g.low - 14) / 64)) }} />)}</g>
        if (heating) return null
        return (
          <g key={id} role={open ? 'button' : undefined} tabIndex={open ? 0 : undefined} data-flame={id} aria-label={t(lang, ...{ left: ['a flame on the left', 'une flamme à gauche', 'להבה בצד שמאל'], middle: ['a flame in the middle', 'une flamme au milieu', 'להבה באמצע'], right: ['a flame on the right', 'une flamme à droite', 'להבה בצד ימין'] }[id])} className={open ? 'cursor-pointer outline-none' : ''}
            onClick={() => open && onPut(id)} onKeyDown={(e) => { if (open && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onPut(id) } }}>
            <rect x={x - 80} y={g.low + 14} width="160" height={g.H - g.low - 14} fill="transparent" />
            <circle cx={x} cy={(g.low + g.foot) / 2 + 8} r="40" fill={open ? '#c25e12' : '#e2e8f0'} stroke={open ? '#9a470b' : '#cbd5e1'} strokeWidth="6" className={open ? 'animate-pulse' : ''} />
            {open ? <Flame x={x - 23} y={(g.low + g.foot) / 2 - 15} width={46} height={46} color="#fff" strokeWidth={2.5} /> : <path d={`M${x - 14} ${(g.low + g.foot) / 2 - 6}l28 28m0 -28l-28 28`} stroke="#94a3b8" strokeWidth="8" strokeLinecap="round" />}
          </g>
        )
      })}
      {!part && phase !== 'told' && <text x={g.W / 2} y={g.top - 58} fontFamily={FONT} fontSize="30" fontWeight="900" fill={INK} className="pointer-events-none" {...svgText(lang, 'middle')}>{t(lang, 'foam', 'mousse', 'קלקר')}</text>}
      {known('foam') && <path d={`M${g.W / 2 - 70} ${g.top - 62}L${at(-0.72)} ${g.top - 46}M${g.W / 2 + 70} ${g.top - 62}L${at(0.72)} ${g.top - 46}`} stroke="#3d7a1c" strokeWidth="6" strokeLinecap="round" className="animate-in fade-in duration-300" />}
      {named('water', g.W / 2, (g.top + g.low) / 2 + 24)}
      {named('foam', g.W / 2, g.top - 62)}
      {/* long words: beside the flames, or on their feet on a phone held upright */}
      {g.W < 900 ? named('heat', g.W / 2, g.foot + 6, 440) : named('heat', at(c) + 84 + beside / 2, g.foot - 22, beside)}
    </svg>
  )
}
