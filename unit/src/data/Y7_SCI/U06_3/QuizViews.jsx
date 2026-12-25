// The quiz questions of 6.3 that are answered on a picture (the quiz's `own` type,
// tasks/Assessment.jsx): a boiled egg cut in half, a torn page, and a map of the future.
// Each gets { value, onChange, isReviewing, lang }.
import { useEffect, useState } from 'react'
import { Check, X } from 'lucide-react'
import { FONT, INK, svgText, t } from '../../../components/scenes/kit.js'
import { PlainEarth } from './earth/Earth.jsx'
import { pictures } from './earth/gl.js'
import { turnsAt } from './earth/turns.js'

const look = (on, right, reviewing) => (reviewing
  ? right ? 'border-[#3d7a1c]' : on ? 'border-[#EA4335]' : 'border-slate-200 opacity-50'
  : on ? 'border-[#099adf] ring-4 ring-[#bde7fb]' : 'border-slate-300 hover:border-[#1cb0f6]')

function Badge({ on, right, reviewing, letter }) {
  return (
    <span className={`absolute start-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full text-lg font-black text-white shadow ${reviewing && right ? 'bg-[#3d7a1c]' : reviewing && on ? 'bg-[#EA4335]' : on ? 'bg-[#099adf]' : 'bg-slate-700'}`}>
      {reviewing && right ? <Check className="h-5 w-5" strokeWidth={4} /> : reviewing && on ? <X className="h-5 w-5" strokeWidth={4} /> : letter}
    </span>
  )
}

// ── a boiled egg, cut in half: which part is like the mantle? ───────────────
const EGG = 'M0 -168C78 -168 132 -62 132 22C132 110 74 162 0 162C-74 162 -132 110 -132 22C-132 -62 -78 -168 0 -168Z'
const PARTS = [
  { id: 'shell', at: [-196, -96], to: [-112, -62], words: ['the shell', 'la coquille', 'הקליפה'], end: 'end' },
  { id: 'white', at: [196, -84], to: [84, -40], words: ['the white', 'le blanc', 'החלבון'], end: 'start' },
  { id: 'yolk', at: [196, 96], to: [34, 44], words: ['the yolk', 'le jaune', 'החלמון'], end: 'start' },
]
export function Egg({ value, onChange, isReviewing, lang }) {
  const edge = (id) => (isReviewing ? (id === 'white' ? '#3d7a1c' : value === id ? '#EA4335' : null) : value === id ? '#099adf' : null)
  const press = (id) => (isReviewing ? {} : { role: 'button', tabIndex: 0, 'aria-pressed': value === id, 'aria-label': t(lang, ...PARTS.find((p) => p.id === id).words), className: 'cursor-pointer outline-none', onClick: () => onChange(id), onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onChange(id) } } })
  return (
    <div className="rounded-2xl border-2 border-slate-200 bg-white">
      <svg viewBox="-400 -190 800 376" className="block w-full" style={{ maxHeight: '46vh' }} role="img" aria-label={t(lang, 'A boiled egg cut in half', 'Un œuf dur coupé en deux', 'ביצה קשה חתוכה לשניים')}>
        <g {...press('shell')}><path d={EGG} fill="#e9b98c" stroke={edge('shell') || INK} strokeWidth={edge('shell') ? 16 : 6} /></g>
        <g {...press('white')}><path d={EGG} transform="scale(0.87)" fill="#fffdf6" stroke={edge('white') || '#d8cdb8'} strokeWidth={edge('white') ? 15 : 3} /></g>
        <g {...press('yolk')}><circle cy="32" r="62" fill="#ffc83d" stroke={edge('yolk') || '#d99a12'} strokeWidth={edge('yolk') ? 14 : 5} /></g>
        {PARTS.map((p) => (
          <g key={p.id} {...press(p.id)}>
            <path d={`M${p.at[0]} ${p.at[1]}L${p.to[0]} ${p.to[1]}`} stroke={edge(p.id) || INK} strokeWidth="5" strokeLinecap="round" /><circle cx={p.to[0]} cy={p.to[1]} r="8" fill={edge(p.id) || INK} />
            <rect x={p.end === 'end' ? p.at[0] - 176 : p.at[0]} y={p.at[1] - 29} width="176" height="58" rx="16" fill={edge(p.id) || '#f1f5f9'} stroke={edge(p.id) || '#94a3b8'} strokeWidth="4" />
            <text x={p.at[0] + (p.end === 'end' ? -88 : 88)} y={p.at[1] + 10} fontFamily={FONT} fontSize="29" fontWeight="800" fill={edge(p.id) ? '#fff' : INK} {...svgText(lang, 'middle')}>{t(lang, ...p.words)}</text>
          </g>
        ))}
      </svg>
    </div>
  )
}

// ── a torn page: which piece was joined to this one? ───────────────────────
// Two things must be right, as with the continents: the edge, and the lines that go on across it.
const TEAR = [[0, 0], [16, 30], [-10, 62], [22, 96], [2, 128], [26, 160], [6, 200]]
const OTHER = [[0, 0], [-18, 34], [14, 70], [-14, 104], [18, 140], [-8, 170], [6, 200]]
const LINES = [44, 100, 156]
const PIECES = [
  { id: 'A', edge: OTHER, lines: LINES },
  { id: 'B', edge: TEAR, lines: [22, 74, 128] },
  { id: 'C', edge: TEAR, lines: LINES },
  { id: 'D', edge: OTHER, lines: [22, 74, 128] },
]
const INKS = ['#1a5fa8', '#c2391b', '#3d7a1c']
const side = (edge) => edge.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('')
/** Where the torn edge is at height y. */
const edgeAt = (edge, y) => { const i = Math.max(1, edge.findIndex((p) => p[1] >= y)); const [a, b] = [edge[i - 1], edge[i]]; return a[0] + ((y - a[1]) / (b[1] - a[1] || 1)) * (b[0] - a[0]) }
const Right = ({ edge, lines }) => <g><path d={`${side(edge)}H150V0Z`} fill="#fffaf0" stroke={INK} strokeWidth="4" strokeLinejoin="round" />{lines.map((y, i) => <path key={i} d={`M${edgeAt(edge, y) + 4} ${y}H146`} stroke={INKS[i]} strokeWidth="13" />)}</g>
export function TornPage({ value, onChange, isReviewing, lang }) {
  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
      <svg viewBox="-160 -8 196 216" className="h-40 shrink-0 sm:h-52 short:!h-32" role="img" aria-label={t(lang, 'A torn piece of a page with three coloured lines', 'Un morceau de page déchirée avec trois lignes de couleur', 'חתיכה של דף קרוע עם שלושה קווים צבעוניים')}>
        <path d={`${side(TEAR)}H-150V0Z`} fill="#fffaf0" stroke={INK} strokeWidth="4" strokeLinejoin="round" />{LINES.map((y, i) => <path key={i} d={`M-146 ${y}H${edgeAt(TEAR, y) - 4}`} stroke={INKS[i]} strokeWidth="13" />)}
      </svg>
      <div className="grid w-full max-w-md grid-cols-2 gap-3" dir="ltr">
        {PIECES.map((p) => (
          <button key={p.id} type="button" onClick={() => onChange(p.id)} disabled={isReviewing} aria-pressed={value === p.id} aria-label={t(lang, `Piece ${p.id}`, `Morceau ${p.id}`, `חתיכה ${p.id}`)} className={`relative rounded-2xl border-[4px] border-b-[7px] bg-slate-50 p-2 transition-all ${look(value === p.id, p.id === 'C', isReviewing)}`}>
            <Badge letter={p.id} on={value === p.id} right={p.id === 'C'} reviewing={isReviewing} />
            <svg viewBox="-60 -8 226 216" className="block h-28 w-full sm:h-36 short:!h-24" aria-hidden="true"><Right {...p} /></svg>
          </button>
        ))}
      </div>
    </div>
  )
}

// ── Australia goes north: which map is the future? ─────────────────────────
const TIMES = [60, 0, -50]
const PIC = { cx: 250, cy: 250, r: 244, ball: [122, -6], lit: 0.6, out: '#0b1a2a' }
export function FutureMap({ value, onChange, isReviewing, lang }) {
  const [pics, setPics] = useState(null)
  useEffect(() => {
    let alive = true
    pictures('future', TIMES.map((k) => ({ ...PIC, turns: turnsAt(k) })), 500, 500).then((l) => alive && setPics(l || 'plain'))
    return () => { alive = false }
  }, [])
  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-3" dir="ltr">
      {TIMES.map((k, i) => (
        <button key={k} type="button" onClick={() => onChange('ABC'[i])} disabled={isReviewing} aria-pressed={value === 'ABC'[i]} aria-label={t(lang, `Map ${'ABC'[i]}`, `Carte ${'ABC'[i]}`, `מפה ${'ABC'[i]}`)} className={`relative mx-auto aspect-square w-full max-w-[17rem] overflow-hidden rounded-2xl border-[4px] border-b-[7px] bg-[#0b1a2a] transition-all short:!max-w-[11rem] ${look(value === 'ABC'[i], i === 2, isReviewing)}`}>
          <Badge letter={'ABC'[i]} on={value === 'ABC'[i]} right={i === 2} reviewing={isReviewing} />
          {Array.isArray(pics) && <img src={pics[i]} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover" />}
          {pics === 'plain' && <svg viewBox="0 0 500 500" className="absolute inset-0 h-full w-full"><PlainEarth {...PIC} turns={turnsAt(k)} /></svg>}
        </button>
      ))}
    </div>
  )
}
