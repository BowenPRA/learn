// SCREEN 2. Where? A bet on a real map: three taps, then eleven years of real earthquakes drop in and
// every ring counts what it caught. Then three taps for the volcanoes, now that the yellow dots are
// there: a ring with three volcanoes or more is right. At the end the plate boundaries draw themselves.
import { useMemo, useRef, useState } from 'react'
import { ChevronRight, Play } from 'lucide-react'
import { mapOf } from '../../../../../../classroom/content/y7-science/U06_4/pacific.js'
import { useRun } from '../../../../../../classroom/content/y7-science/U06_4/run.js'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t, useLater } from '../../../../components/scenes/kit.js'
import { MAP, RING, caught, caughtAll, quakes, ringMark, sameSpot, volcanoes } from '../../../../utils/changeMarks.js'
import { Land } from '../bits.jsx'
import { mapBox, pressAt } from '../tools.js'

const NARROW = { ...MAP, west: 85, east: 302, north: 66, south: -56 } // a phone held upright: round the Pacific
export function Where({ lang, done, onDone }) {
  const [phase, setPhase] = useState(done ? 'told' : 'bet') // bet → drop → count → vol → rise → fix → told
  const [bets, setBets] = useState([])
  const [rings, setRings] = useState(done ? [[139, 37], [110, -7], [288, -20]].map((at) => ({ at, ok: true })) : [])
  const [far, run, jump] = useRun(done ? 11 : 0) // years since 2014
  const [miss, setMiss] = useState(false)
  const first = useRef(null)
  const { later } = useLater()
  const show = () => { setPhase('drop'); run(4.4); later(4600, () => setPhase('count')) }
  const tap = (at) => {
    if (phase === 'bet' && bets.length < 3) { if (!bets.some((b) => sameSpot(b, at))) setBets([...bets, at]); return }
    if (phase === 'vol') {
      if (rings.some((r) => sameSpot(r.at, at))) return
      const l = [...rings, { at }]
      setRings(l)
      if (l.length === 3) {
        setPhase('rise')
        later(1700, () => { const m = l.map((r) => ({ ...r, ok: ringMark(r.at) === 'right' })); first.current = m.filter((r) => r.ok).length; settle(m) })
      }
      return
    }
    if (phase === 'fix') {
      const good = rings.filter((r) => r.ok)
      if (good.some((r) => sameSpot(r.at, at))) return
      const ok = ringMark(at) === 'right'
      settle([...good, { at, ok }])
    }
  }
  const settle = (l) => {
    setRings(l)
    const n = l.filter((r) => r.ok).length
    setMiss(l.some((r) => !r.ok))
    if (n === 3) { setPhase('told'); onDone(first.current + (3 - first.current) / 2) } else setPhase('fix')
  }
  const more = 3 - rings.filter((r) => r.ok).length
  return (
    <Frame lang={lang} done={done || phase === 'told'}
      ask={['bet', 'drop', 'count'].includes(phase) ? t(lang, 'Where do big earthquakes happen? Tap 3 places.', 'Où y a-t-il de grands tremblements de terre ? Touche 3 endroits.', 'איפה קורות רעידות אדמה גדולות? לחצו על 3 מקומות.')
        : phase === 'told' ? t(lang, 'Volcanoes and earthquakes make the same lines.', 'Les volcans et les tremblements de terre font les mêmes lignes.', 'הרי געש ורעידות אדמה יוצרים אותם קווים.')
          : t(lang, 'Now the volcanoes. Where are they? Tap 3 places.', 'Et les volcans ? Où sont‑ils ? Touche 3 endroits.', 'עכשיו הרי הגעש. איפה הם? לחצו על 3 מקומות.')}
      say={phase === 'told' ? { kind: 'good', text: t(lang, 'These lines are plate boundaries: places where two plates meet.', 'Ces lignes sont les limites des plaques : là où deux plaques se touchent.', 'הקווים האלה הם גבולות לוחות: מקומות שבהם נפגשים שני לוחות.') }
        : phase === 'fix' && miss ? { kind: 'miss', text: t(lang, `Almost no volcanoes in the grey ring. Most are where the yellow dots are. Tap ${more} more.`, `Presque pas de volcans dans l’anneau gris. Ils sont surtout près des points jaunes. Encore ${more}.`, `כמעט אין הרי געש בטבעת האפורה. רובם ליד הנקודות הצהובות. לחצו עוד ${more}.`) }
          : { kind: 'hint', text: phase === 'bet' ? (bets.length < 3 ? t(lang, `Just guess. Tap the map: ${3 - bets.length} more.`, `Devine. Touche la carte : encore ${3 - bets.length}.`, `רק ניחוש. לחצו על המפה: עוד ${3 - bets.length}.`) : t(lang, 'Now press Show 11 years.', 'Maintenant, appuie sur Voir 11 ans.', 'עכשיו לחצו על להראות 11 שנה.'))
            : phase === 'drop' ? t(lang, 'Real earthquakes, from 2014 to 2024…', 'De vrais tremblements de terre, de 2014 à 2024…', 'רעידות אדמה אמיתיות, מ-2014 עד 2024…')
              : phase === 'count' ? t(lang, 'They make lines. Look at the lines, then press The volcanoes.', 'Ils font des lignes. Regarde-les, puis appuie sur Les volcans.', 'הן יוצרות קווים. הסתכלו עליהם, ולחצו על הרי הגעש.') : phase === 'vol' ? t(lang, `Look at the yellow dots, then tap: ${3 - rings.length} more.`, `Regarde les points jaunes, puis touche : encore ${3 - rings.length}.`, `הסתכלו על הנקודות הצהובות ולחצו: עוד ${3 - rings.length}.`) : t(lang, 'Here come the volcanoes…', 'Voici les volcans…', 'הנה הרי הגעש…') }}
      actions={phase === 'bet' ? <Go icon={Play} disabled={bets.length < 3} onClick={show}>{t(lang, 'Show 11 years', 'Voir 11 ans', 'להראות 11 שנה')}</Go>
        : phase === 'count' ? <Go icon={ChevronRight} onClick={() => { jump(11); setPhase('vol') }}>{t(lang, 'The volcanoes', 'Les volcans', 'הרי הגעש')}</Go> : null}>
      {(box) => <Board box={box} lang={lang} phase={phase} bets={bets} rings={rings} far={['bet'].includes(phase) ? 0 : phase === 'drop' ? far * 2.5 : 11} tap={tap} />}
    </Frame>
  )
}
function Board({ box, lang, phase, bets, rings, far, tap }) {
  const range = box.w < box.h * 1.05 ? NARROW : MAP
  const { w, h, k } = mapBox(box, range)
  const m = useMemo(() => mapOf({ x: 0, y: 0, w, h, ...range }), [w, h, range])
  const edges = useMemo(() => m.edges(), [m])
  const inside = (q) => q[0] > range.west && q[0] < range.east && q[1] < range.north && q[1] > range.south
  const seen = quakes.filter(inside)
  const all = caughtAll(seen, bets)
  const shown = ['bet', 'drop', 'count'].includes(phase) ? bets.map((at) => ({ at, blue: true })) : rings
  const vol = ['rise', 'fix', 'told'].includes(phase)
  const dot = Math.max(3, k * 1.35)
  return (
    <div className="absolute" style={{ left: (box.w - w) / 2, top: (box.h - h) / 2, width: w, height: h }}>
      <svg viewBox={`0 0 ${w} ${h}`} className={`block h-full w-full rounded-2xl shadow-lg ${['bet', 'vol', 'fix'].includes(phase) ? 'cursor-crosshair' : ''}`} role="img" aria-label={t(lang, 'A satellite map with the Pacific Ocean in the middle', 'Une carte satellite avec l’océan Pacifique au milieu', 'מפת לוויין עם האוקיינוס השקט באמצע')}
        onClick={(e) => { const [x, y] = pressAt(e); tap([range.west + x / k, range.north - y / k]) }}>
        <Land m={m} w={w} h={h} dim={0.12} />
        {phase === 'told' && <><path d={edges} pathLength="1" fill="none" stroke="#07111c" strokeOpacity=".5" strokeWidth={Math.max(4, k * 1.7)} /><path d={edges} fill="none" stroke="#ff4133" strokeWidth={Math.max(2.4, k * 0.95)} strokeLinejoin="round" className="animate-in fade-in duration-1000" /></>}
        {phase !== 'bet' && seen.filter((q) => q[3] <= far).map((q, i) => <circle key={i} cx={m.put(q[0], q[1])[0]} cy={m.put(q[0], q[1])[1]} r={dot * (q[2] >= 75 ? 1.35 : 0.9)} fill="#ffd400" stroke="#07111c" strokeWidth="1.4" opacity={vol ? 0.55 : 1} className={phase === 'drop' ? 'animate-in zoom-in-[2] duration-300' : undefined} style={{ transformBox: 'fill-box', transformOrigin: 'center' }} />)}
        {vol && volcanoes.filter(inside).map((q, i) => { const [x, y] = m.put(q[0], q[1]), s = Math.max(5, k * 1.9); return <path key={i} d={`M${x - s} ${y + s * 0.8}L${x - s * 0.28} ${y - s}H${x + s * 0.28}L${x + s} ${y + s * 0.8}Z`} fill="#ff6a2b" stroke="#07111c" strokeWidth="1.5" className="animate-in fade-in zoom-in-50 duration-700" style={{ transformBox: 'fill-box', transformOrigin: 'bottom' }} /> })}
        {shown.map((r, i) => {
          const [x, y] = m.put(...r.at), n = r.blue ? caught(seen, r.at) : 0, c = r.ok ? '#3d7a1c' : r.ok === false ? '#94a3b8' : '#1a8fe0'
          return (
            <g key={i} className="pointer-events-none">
              <circle cx={x} cy={y} r={RING * k} fill={c} fillOpacity=".16" stroke="#fff" strokeWidth={Math.max(5, k * 1.9)} /><circle cx={x} cy={y} r={RING * k} fill="none" stroke={c} strokeWidth={Math.max(3, k * 1.15)} />
              {phase === 'count' && r.blue && <g className="animate-in zoom-in-50 duration-300" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}><circle cx={x} cy={y} r={Math.max(15, RING * k * 0.55)} fill="#0d5a86" stroke="#fff" strokeWidth="3" /><text x={x} y={y} dy="0.36em" textAnchor="middle" fontSize={Math.max(17, RING * k * 0.62)} fontWeight="900" fill="#fff">{n}</text></g>}
            </g>
          )
        })}
      </svg>
      {phase === 'count' && <div className={`pointer-events-none absolute inset-x-0 flex justify-center ${range === NARROW ? 'top-full mt-3' : 'bottom-2 px-2'}`}><span dir={lang === 'he' ? 'rtl' : undefined} className="rounded-2xl bg-[#07111c]/85 px-4 py-2 text-center text-base font-black text-white sm:text-2xl short:!text-sm">{t(lang, `Your rings caught ${all} of the ${seen.length} earthquakes on this map.`, `Tes anneaux ont attrapé ${all} des ${seen.length} tremblements de terre de cette carte.`, `הטבעות שלכם תפסו ${all} מתוך ${seen.length} רעידות האדמה במפה הזאת.`)}</span></div>}
      {phase === 'drop' && <span className="pointer-events-none absolute bottom-2 left-3 text-4xl font-black tabular-nums text-[#ffd400] sm:text-6xl" style={{ textShadow: '0 2px 10px #000' }}>{2014 + Math.min(10, Math.floor(far))}</span>}
    </div>
  )
}
