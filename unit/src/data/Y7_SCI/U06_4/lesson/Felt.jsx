// SCREEN 9. The small one. Four real earthquakes of 2024 on a map with the plate boundaries: three were
// very big. The small one is far from every red line. Then: what did people in Hội An see that day?
import { useMemo, useRef, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { mapOf } from '../../../../../../classroom/content/y7-science/U06_4/pacific.js'
import { Close } from '../../../../../../classroom/content/y7-science/U06_4/land.jsx'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t } from '../../../../components/scenes/kit.js'
import { FOUR, SMALL, worth } from '../../../../utils/changeMarks.js'
import { Star, Tag } from '../../U06_3/earth/bits.jsx'
import { mapBox } from '../tools.js'

const WIDE = { west: 78, east: 158, north: 36, south: 0 }, NARROW = { west: 97, east: 137, north: 38, south: 0 }
const HOI_AN = [108.33, 15.88], LINE = [119.3, 16.1] // the nearest plate boundary, as on the deck
const mag = (v) => v.toFixed(1)
const SAW = [
  { id: 'none', words: ['Nothing moves.', 'Rien ne bouge.', 'שום דבר לא זז.'], why: ['It was small, but people in Hội An felt it.', 'Il était petit, mais à Hội An on l’a senti.', 'היא הייתה קטנה, אבל בהוי אן הרגישו אותה.'] },
  { id: 'shake', words: ['The cups shake.', 'Les tasses tremblent.', 'הכוסות רועדות.'] },
  { id: 'fly', words: ['The table jumps.', 'La table saute.', 'השולחן קופץ.'], why: ['5.0 is small, and it was far away.', '5.0, c’est petit, et c’était loin.', '5.0 זה קטן, וזה היה רחוק.'] },
]
/** A table with two cups that stand, shake or fly. */
const Table = ({ kind }) => (
  <svg viewBox="0 0 300 200" className="h-full w-full" aria-hidden="true">
    <rect width="300" height="200" fill="#e9f3fa" /><rect y="166" width="300" height="34" fill="#c9a679" />
    <g className={kind === 'fly' ? 'felt-table' : ''}><path d="M66 112 V172 M234 112 V172" stroke="#7a4a24" strokeWidth="13" strokeLinecap="round" /><rect x="42" y="98" width="216" height="18" rx="5" fill="#a86a35" stroke="#1f2937" strokeWidth="4" /></g>
    {[108, 192].map((x, i) => <g key={x} transform={`translate(${x} 76)`}><g className={kind === 'fly' ? `felt-fly${i}` : kind === 'shake' ? 'felt-cup' : ''}><path d="M19 -10 q17 0 14 13 q-3 9 -16 7" fill="none" stroke="#1f2937" strokeWidth="5" /><path d="M-21 -20 H21 L17 21 H-17Z" fill={i ? '#ffd9c2' : '#fff'} stroke="#1f2937" strokeWidth="4" strokeLinejoin="round" /><ellipse cy="-19" rx="18" ry="5" fill="#6b3f22" /></g></g>)}
  </svg>
)
const MOVES = '@keyframes fc{0%,100%{transform:translate(0) rotate(0)}25%{transform:translate(-4px,-1px) rotate(-4deg)}75%{transform:translate(4px,1px) rotate(4deg)}}.felt-cup{animation:fc .2s linear infinite}@keyframes ft{0%,100%{transform:translate(0)}30%{transform:translate(-7px,-24px) rotate(-3deg)}65%{transform:translate(8px,-10px) rotate(3deg)}}.felt-table{animation:ft .5s linear infinite;transform-origin:150px 110px}@keyframes f0{0%,100%{transform:translate(0)}50%{transform:translate(-40px,-50px) rotate(-120deg)}}@keyframes f1{0%,100%{transform:translate(0)}50%{transform:translate(46px,-46px) rotate(140deg)}}.felt-fly0{animation:f0 1s ease-in-out infinite}.felt-fly1{animation:f1 1.1s ease-in-out infinite}'

export function Felt({ lang, done, onDone }) {
  const [phase, setPhase] = useState(done ? 'told' : 'map') // map → found → saw → told
  const [open, setOpen] = useState([])
  const [last, setLast] = useState(null)
  const misses = useRef(0)
  const got = useRef(0)
  const tap = (q) => {
    if (phase !== 'map') return
    setLast(q.id)
    if (q.id !== SMALL) { if (!open.includes(q.id)) { misses.current += 1; setOpen([...open, q.id]) } return }
    got.current += worth(misses.current); setOpen(FOUR.map((x) => x.id)); setPhase('found')
  }
  const say = (id) => {
    setLast(id)
    if (id !== 'shake') { misses.current += 1; setOpen((l) => [...l, id]); return }
    got.current += worth(misses.current); setPhase('told'); onDone(got.current)
  }
  const map = phase === 'map' || phase === 'found'
  const big = FOUR.find((q) => q.id === last)
  return (
    <Frame lang={lang} done={done || phase === 'told'} ask={map ? t(lang, 'Four real earthquakes in 2024. Three were very big. Tap the small one.', 'Quatre vrais tremblements de terre en 2024. Trois étaient très grands. Touche le petit.', 'ארבע רעידות אדמה אמיתיות ב-2024. שלוש היו גדולות מאוד. לחצו על הקטנה.') : t(lang, '28 July 2024: what did people in Hội An see?', '28 juillet 2024 : qu’ont vu les gens à Hội An ?', '28 ביולי 2024: מה ראו אנשים בהוי אן?')}
      say={phase === 'told' ? { kind: 'good', text: t(lang, 'Yes, for about 5 seconds. Hội An is far from a plate boundary.', 'Oui, pendant environ 5 secondes. Hội An est loin d’une limite de plaques.', 'כן, במשך בערך 5 שניות. הוי אן רחוקה מגבול לוחות.') }
        : phase === 'found' ? { kind: 'good', text: t(lang, 'Magnitude 5.0. Magnitude is the size of an earthquake.', 'Magnitude 5.0. La magnitude est la taille d’un tremblement de terre.', 'מגניטודה 5.0. מגניטודה היא הגודל של רעידת אדמה.') }
          : phase === 'map' ? (big ? { kind: 'miss', text: t(lang, `Magnitude ${mag(big.mag)}: very big. It is on a red line.`, `Magnitude ${mag(big.mag)} : très grand. Il est sur une ligne rouge.`, `מגניטודה ${mag(big.mag)}: גדולה מאוד. היא על קו אדום.`) } : { kind: 'hint', text: t(lang, 'Big earthquakes happen at plate boundaries, the red lines.', 'Les grands tremblements de terre ont lieu aux limites des plaques, les lignes rouges.', 'רעידות אדמה גדולות קורות בגבולות הלוחות, הקווים האדומים.') })
            : last && last !== SMALL ? { kind: 'miss', text: t(lang, ...SAW.find((x) => x.id === last).why) } : { kind: 'hint', text: t(lang, 'The magnitude was 5.0, and it was 120 km away.', 'La magnitude était de 5.0, et c’était à 120 km.', 'המגניטודה הייתה 5.0, והיא הייתה במרחק 120 ק"מ.') }}
      actions={phase === 'found' ? <Go icon={ChevronRight} onClick={() => { misses.current = 0; setOpen([]); setLast(null); setPhase('saw') }}>{t(lang, 'Next', 'Suivant', 'הבא')}</Go> : null}>
      {(box) => map ? <Asia box={box} lang={lang} open={open} found={phase === 'found'} tap={tap} /> : (
        <div dir={lang === 'he' ? 'rtl' : undefined} className={`absolute inset-0 grid place-content-center gap-3 p-3 sm:gap-5 ${box.w < box.h * 1.05 ? '' : 'grid-cols-3'}`}>
          <style>{MOVES}</style>
          {SAW.map((x) => { const right = phase === 'told' && x.id === 'shake', off = open.includes(x.id); const w = box.w < box.h * 1.05 ? Math.min(box.w - 24, ((box.h - 60) / 3 - 44) * 1.5) : Math.min((box.w - 70) / 3, (box.h - 90) * 1.5); return (
            <button key={x.id} type="button" data-saw={x.id} disabled={off || phase === 'told'} onClick={() => say(x.id)} className={`overflow-hidden rounded-2xl border-[4px] border-b-[8px] bg-white text-slate-900 shadow-lg ${right ? 'border-[#3d7a1c]' : 'border-slate-300 hover:border-[#1cb0f6]'} ${off || (phase === 'told' && !right) ? 'opacity-45' : ''}`} style={{ width: w }}>
              <span className="block" style={{ height: w / 1.5 }}><Table kind={x.id} /></span>
              <span className={`block px-2 py-1.5 text-lg font-black leading-tight sm:text-2xl short:!py-0.5 short:!text-sm ${right ? 'bg-[#3d7a1c] text-white' : ''}`}>{t(lang, ...x.words)}</span>
            </button>) })}
        </div>
      )}
    </Frame>
  )
}
function Asia({ box, lang, open, found, tap }) {
  const range = box.w < box.h * 1.05 ? NARROW : WIDE
  const { w, h, k } = mapBox(box, range, 8)
  const m = useMemo(() => mapOf({ x: 0, y: 0, w, h, ...range }), [w, h, range])
  const edges = useMemo(() => m.edges(), [m])
  const u = Math.min(1.25, Math.max(0.62, h / 420))
  const [hx, hy] = m.put(...HOI_AN), [lx, ly] = m.put(...LINE)
  return (
    <div dir="ltr" className="absolute overflow-hidden rounded-2xl shadow-lg" style={{ left: (box.w - w) / 2, top: (box.h - h) / 2, width: w, height: h }}>
      <svg viewBox={`0 0 ${w} ${h}`} className="block h-full w-full" role="img" aria-label={t(lang, 'A map of East Asia with the plate boundaries in red', 'Une carte de l’Asie de l’Est avec les limites des plaques en rouge', 'מפה של מזרח אסיה עם גבולות הלוחות באדום')}>
        <Close m={m} box={[0, 0, w, h]} id="felt" />
        <path d={edges} fill="none" stroke="#07111c" strokeOpacity=".5" strokeWidth={k * 0.75} /><path d={edges} fill="none" stroke="#ff4133" strokeWidth={k * 0.42} strokeLinejoin="round" />
        {found && <g className="animate-in fade-in duration-700"><path d={`M${hx} ${hy}L${lx} ${ly}`} stroke="#07111c" strokeWidth={9 * u} strokeLinecap="round" /><path d={`M${hx} ${hy}L${lx} ${ly}`} stroke="#ffd400" strokeWidth={4.5 * u} strokeDasharray={`${11 * u} ${8 * u}`} strokeLinecap="round" /><Tag x={(hx + lx) / 2 + 34 * u} y={hy + 34 * u} lang={lang} size={20 * u} tone="dark">{t(lang, 'about 1200 km', 'environ 1200 km', 'בערך 1200 ק"מ')}</Tag></g>}
        {found && <Star x={hx} y={hy} s={0.62 * u} name="Hội An" lang={lang} side={-1} />}
        {FOUR.map((q) => {
          const [x, y] = m.put(q.lon, q.lat), on = open.includes(q.id), small = q.id === SMALL
          const r = on ? (small ? 15 : 34) * u : 21 * u
          return (
            <g key={q.id} data-quake={q.id} role="button" tabIndex={0} aria-label={t(lang, 'An earthquake', 'Un tremblement de terre', 'רעידת אדמה')} onClick={() => tap(q)} className={found ? '' : 'cursor-pointer'}>
              <circle cx={x} cy={y} r={Math.max(26, 26 * u)} fill="transparent" />
              <circle cx={x} cy={y} r={r} fill="#ffd400" fillOpacity={on ? 0.35 : 0.9} stroke="#07111c" strokeWidth={7 * u} style={{ transition: 'r .4s' }} /><circle cx={x} cy={y} r={r} fill="none" stroke={small && found ? '#3d7a1c' : '#ffd400'} strokeWidth={4 * u} style={{ transition: 'r .4s' }} />
              {on && <Tag x={x + (small ? -48 : q.id === 'taiwan' ? -76 : 0) * u} y={y + (small ? 32 : q.id === 'taiwan' ? -20 : 0) * u} lang={lang} size={24 * u} tone={small ? 'answer' : 'dark'}>{mag(q.mag)}</Tag>}
            </g>
          )
        })}
      </svg>
    </div>
  )
}
