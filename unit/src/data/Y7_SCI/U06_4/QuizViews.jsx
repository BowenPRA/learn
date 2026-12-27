// The quiz questions of 6.4 that are answered on a picture (the quiz's `own` type, tasks/Assessment.jsx):
// the oldest layer of a volcano, four mountains cut in half, four graphs of a stuck stone, five cities on
// a map. Each gets { value, onChange, isReviewing, lang }.
import { useMemo } from 'react'
import { Check, X } from 'lucide-react'
import { folds } from '../../../../../classroom/content/y7-science/U06_4/cuts.js'
import { mapOf } from '../../../../../classroom/content/y7-science/U06_4/pacific.js'
import { layerSpot, volcano } from '../../../../../classroom/content/y7-science/U06_4/volc.js'
import { FONT, INK, svgText, t } from '../../../components/scenes/kit.js'
import { Full, Land } from './bits.jsx'
import { pressAt } from './tools.js'

const edge = (on, right, reviewing) => (reviewing ? (right ? '#3d7a1c' : on ? '#EA4335' : null) : on ? '#099adf' : null)
const look = (on, right, reviewing) => (reviewing ? (right ? 'border-[#3d7a1c]' : on ? 'border-[#EA4335]' : 'border-slate-200 opacity-50') : on ? 'border-[#099adf] ring-4 ring-[#bde7fb]' : 'border-slate-300 hover:border-[#1cb0f6]')
const Mark = ({ on, right, reviewing, letter }) => (
  <span className={`absolute start-1.5 top-1.5 z-10 flex h-8 w-8 items-center justify-center rounded-full text-base font-black text-white shadow ${reviewing && right ? 'bg-[#3d7a1c]' : reviewing && on ? 'bg-[#EA4335]' : on ? 'bg-[#099adf]' : 'bg-slate-700'}`}>
    {reviewing && right ? <Check className="h-5 w-5" strokeWidth={4} /> : reviewing && on ? <X className="h-5 w-5" strokeWidth={4} /> : letter}
  </span>
)

// ── which layer is the oldest? ─────────────────────────────────────────────
// [layer, how far down its side, which side]: far enough from each other for a finger on a phone
const LAYERS = [[4, 0.52, -1], [2, 0.36, -1], [1, 0.3, 1], [3, 0.46, 1]]
export function Oldest({ value, onChange, isReviewing, lang }) {
  const svg = useMemo(() => volcano({ n: 4, sky: '#d5eaf6' }), [])
  return (
    <div className="overflow-hidden rounded-2xl border-2 border-slate-200">
      <svg viewBox="215 96 660 330" className="block w-full" style={{ maxHeight: '46vh' }} role="img" aria-label={t(lang, 'A volcano cut in half, with four layers of lava', 'Un volcan coupé en deux, avec quatre couches de lave', 'הר געש חתוך לשניים, עם ארבע שכבות של לבה')}>
        <g dangerouslySetInnerHTML={{ __html: svg }} />
        {LAYERS.map(([k, far, side]) => {
          const [left, y] = layerSpot(k, far), x = side < 0 ? left : 1090 - left, c = edge(value === k, k === 1, isReviewing)
          return (
            <g key={k} data-layer={k} role="button" tabIndex={0} aria-pressed={value === k} aria-label={t(lang, `Layer ${k} from the bottom`, `Couche ${k} depuis le bas`, `שכבה ${k} מלמטה`)} className={isReviewing ? '' : 'cursor-pointer outline-none'} onClick={isReviewing ? undefined : () => onChange(k)} onKeyDown={(e) => { if (!isReviewing && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onChange(k) } }}>
              <circle cx={x} cy={y} r="42" fill="transparent" /><circle cx={x} cy={y} r={c ? 17 : 13} fill={c || '#ffffff'} stroke={c ? '#fff' : INK} strokeWidth="5" />
            </g>
          )
        })}
      </svg>
    </div>
  )
}

// ── four mountains, cut in half: which one is a fold mountain? ──────────────
const ROCKS = ['#d7b98a', '#b5794c', '#e3cfa4', '#9b6a55', '#c79a63']
const SKY = '<rect width="300" height="200" fill="#d5eaf6"/>'
const VALLEY = `${SKY}<clipPath id="q64v"><path d="M0 60 L70 56 Q110 58 126 104 Q146 158 158 158 Q172 158 190 106 Q206 60 236 56 L300 60 V200 H0Z"/></clipPath><g clip-path="url(#q64v)">${ROCKS.map((c, i) => `<rect y="${50 + i * 31}" width="300" height="32" fill="${c}" stroke="${INK}" stroke-width="3"/>`).join('')}</g><path d="M0 60 L70 56 Q110 58 126 104 Q146 158 158 158 Q172 158 190 106 Q206 60 236 56 L300 60" fill="none" stroke="#5f9440" stroke-width="7"/><path d="M140 146 Q158 154 176 146 L170 158 H146Z" fill="#3f9bd0" stroke="${INK}" stroke-width="2"/>`
const layersAt = (y) => ROCKS.map((c, i) => `<rect x="-20" y="${y + i * 31}" width="340" height="32" fill="${c}" stroke="${INK}" stroke-width="3"/>`).join('')
const BROKEN = `${SKY}<clipPath id="q64a"><path d="M0 0 H176 L116 200 H0Z"/></clipPath><clipPath id="q64b"><path d="M176 0 H300 V200 H116Z"/></clipPath><g clip-path="url(#q64a)">${layersAt(44)}</g><g clip-path="url(#q64b)">${layersAt(98)}</g><path d="M0 44 H163" stroke="#5f9440" stroke-width="7"/><path d="M147 98 H300" stroke="#5f9440" stroke-width="7"/><path d="M164 40 L116 200" stroke="${INK}" stroke-width="5"/>`
export function FourMountains({ value, onChange, isReviewing, lang }) {
  const pics = useMemo(() => [{ id: 'A', svg: VALLEY, view: [0, 0, 300, 200] }, { id: 'B', svg: volcano({ n: 4, sky: '#d5eaf6' }), view: [225, 100, 640, 290] }, { id: 'C', svg: folds(1, { sea: 0, snow: 0 }), view: [416, 16, 620, 280] }, { id: 'D', svg: BROKEN, view: [0, 0, 300, 200] }], [])
  return (
    <div className="mx-auto grid max-w-2xl grid-cols-2 gap-3" dir="ltr">
      {pics.map((p) => (
        <button key={p.id} type="button" data-pick={p.id} onClick={() => onChange(p.id)} disabled={isReviewing} aria-pressed={value === p.id} aria-label={t(lang, `Mountain ${p.id}`, `Montagne ${p.id}`, `הר ${p.id}`)} className={`relative overflow-hidden rounded-2xl border-[4px] border-b-[7px] bg-white transition-all ${look(value === p.id, p.id === 'C', isReviewing)}`} style={{ height: 'clamp(104px, 21vh, 190px)' }}>
          <Mark letter={p.id} on={value === p.id} right={p.id === 'C'} reviewing={isReviewing} /><Full svg={p.svg} view={p.view} />
        </button>
      ))}
    </div>
  )
}

// ── a stone on the line where two plates are stuck: which graph? ────────────
const GRAPHS = [{ id: 'A', d: 'M40 150 L270 34' }, { id: 'B', d: 'M40 150 H112 V112 H188 V74 H262 V40 H274' }, { id: 'C', d: 'M40 118 H272' }, { id: 'D', d: 'M40 118 Q59 40 78 84 T116 92 T154 84 T192 92 T230 84 T270 90' }]
export function StoneGraphs({ value, onChange, isReviewing, lang }) {
  return (
    <div className="mx-auto grid max-w-2xl grid-cols-2 gap-3" dir="ltr">
      {GRAPHS.map((g) => (
        <button key={g.id} type="button" data-pick={g.id} onClick={() => onChange(g.id)} disabled={isReviewing} aria-pressed={value === g.id} aria-label={t(lang, `Graph ${g.id}`, `Graphique ${g.id}`, `גרף ${g.id}`)} className={`relative rounded-2xl border-[4px] border-b-[7px] bg-white transition-all ${look(value === g.id, g.id === 'B', isReviewing)}`} style={{ height: 'clamp(108px, 21vh, 190px)' }}>
          <Mark letter={g.id} on={value === g.id} right={g.id === 'B'} reviewing={isReviewing} />
          <svg viewBox="0 0 300 190" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <path d="M40 150 V22 M40 150 H284" stroke={INK} strokeWidth="4" strokeLinecap="round" fill="none" /><path d="M33 32 L40 18 L47 32Z M276 143 L290 150 L276 157Z" fill={INK} />
            <path d={g.d} fill="none" stroke="#c2391b" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
            <text x="160" y="178" fontFamily={FONT} fontSize="19" fontWeight="800" fill="#475569" {...svgText(lang, 'middle')}>{t(lang, '300 years', '300 ans', '300 שנה')}</text>
            <text x="22" y="92" transform="rotate(-90 22 92)" fontFamily={FONT} fontSize="19" fontWeight="800" fill="#475569" {...svgText(lang, 'middle')}>{t(lang, 'how far', 'distance', 'מרחק')}</text>
          </svg>
        </button>
      ))}
    </div>
  )
}

// ── which city has the fewest big earthquakes? ──────────────────────────────
const RANGE = { west: 90, east: 336, north: 52, south: -48 }, W = 984, H = 400, K = 4
const CITIES = [
  { id: 'tokyo', lon: 139.7, lat: 35.7, name: ['Tokyo', 'Tokyo', 'טוקיו'] }, { id: 'manila', lon: 121, lat: 14.6, name: ['Manila', 'Manille', 'מנילה'] }, { id: 'jakarta', lon: 106.8, lat: -6.2, name: ['Jakarta', 'Jakarta', 'ג׳קרטה'] },
  { id: 'santiago', lon: 289.3, lat: -33.4, name: ['Santiago', 'Santiago', 'סנטיאגו'], left: true }, { id: 'brasilia', lon: 312.1, lat: -15.8, name: ['Brasília', 'Brasília', 'ברזיליה'], left: true },
]
export function QuietCity({ value, onChange, isReviewing, lang }) {
  const m = useMemo(() => mapOf({ x: 0, y: 0, w: W, h: H, ...RANGE }), [])
  const edges = useMemo(() => m.edges(), [m])
  const tap = (e) => { const [x, y] = pressAt(e); const near = CITIES.map((c) => { const [a, b] = m.put(c.lon, c.lat); return { id: c.id, d: Math.min(Math.hypot(a - x, b - y), Math.hypot(a + (c.left ? -70 : 70) - x, b - y)) } }).sort((a, b) => a.d - b.d)[0]; if (near.d < 80) onChange(near.id) }
  return (
    <div className="overflow-hidden rounded-2xl border-2 border-slate-200" dir="ltr">
      <svg viewBox={`0 0 ${W} ${H}`} onClick={isReviewing ? undefined : tap} className={`block w-full ${isReviewing ? '' : 'cursor-pointer'}`} style={{ maxHeight: '48vh' }} role="img" aria-label={t(lang, 'A map with the plate boundaries in red and five cities', 'Une carte avec les limites des plaques en rouge et cinq villes', 'מפה עם גבולות הלוחות באדום וחמש ערים')}>
        <Land m={m} w={W} h={H} dim={0.12} />
        <path d={edges} fill="none" stroke="#07111c" strokeOpacity=".5" strokeWidth="8" /><path d={edges} fill="none" stroke="#ff4133" strokeWidth={K} strokeLinejoin="round" />
        {CITIES.map((c) => {
          const [x, y] = m.put(c.lon, c.lat), col = edge(value === c.id, c.id === 'brasilia', isReviewing)
          return (
            <g key={c.id} data-city={c.id} role="button" tabIndex={0} aria-label={t(lang, ...c.name)} aria-pressed={value === c.id} onKeyDown={(e) => { if (!isReviewing && e.key === 'Enter') onChange(c.id) }}>
              <circle cx={x} cy={y} r={col ? 16 : 12} fill={col || '#fff'} stroke="#07111c" strokeWidth="5" />
              <text x={x + (c.left ? -22 : 22)} y={y + 11} fontFamily={FONT} fontSize="33" fontWeight="900" fill={col ? '#ffe04a' : '#fff'} stroke="#07111c" strokeWidth="8" paintOrder="stroke" strokeLinejoin="round" textAnchor={c.left ? 'end' : 'start'}>{t(lang, ...c.name)}</text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
