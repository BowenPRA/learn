// The three quiz questions answered on a picture or a sound (the quiz's `own` type,
// tasks/Assessment.jsx): which particle moves the right way, which picture shows the two notes
// just played, and a wave to shape. Each gets { value, onChange, isReviewing, lang }.
import { useEffect } from 'react'
import { Check, Volume2, X } from 'lucide-react'
import { COUNTS, FONT, svgText, t } from '../../../components/scenes/kit.js'
import { WaveBoard, WaveSteps, WaveView } from '../../../components/scenes/WaveBoard.jsx'
import { stopAll, tone } from '../../../utils/soundDesk.js'
import { HUM, isLouderAndHigher } from '../../../utils/soundMarks.js'
import { ear, electricBell, wavePath } from './art.js'

const look = (on, right, reviewing) => (reviewing
  ? right ? 'border-[#3d7a1c] bg-[#eaf5e1]' : on ? 'border-[#EA4335] bg-[#FFE5E5]' : 'border-slate-200 bg-white opacity-50'
  : on ? 'border-[#099adf] bg-[#e3f5fe]' : 'border-slate-300 bg-white hover:border-[#1cb0f6]')

function Card({ on, right, reviewing, onClick, letter, label, children, className = '' }) {
  return (
    <button type="button" onClick={onClick} disabled={reviewing} aria-pressed={on} aria-label={label} className={`relative overflow-hidden rounded-2xl border-[4px] border-b-[7px] text-slate-900 transition-colors ${look(on, right, reviewing)} ${className}`}>
      <span className={`absolute start-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full font-black text-white ${reviewing && right ? 'bg-[#3d7a1c]' : reviewing && on ? 'bg-[#EA4335]' : on ? 'bg-[#099adf]' : 'bg-slate-600'}`}>
        {reviewing && right ? <Check className="h-5 w-5" strokeWidth={4} /> : reviewing && on ? <X className="h-5 w-5" strokeWidth={4} /> : letter}
      </span>
      {children}
    </button>
  )
}

// ── how does the particle move? ────────────────────────────────────────────
const MOVES = {
  round: ['uq-round 1.5s linear infinite', ['in a circle', 'en rond', 'במעגל']],
  across: ['uq-across .55s ease-in-out infinite alternate', ['up and down', 'de haut en bas', 'למעלה ולמטה']],
  away: ['uq-away 2.2s linear infinite', ['all the way to the ear', 'jusqu’à l’oreille', 'עד האוזן']],
  along: ['uq-along .55s ease-in-out infinite alternate', ['backwards and forwards, along the sound', 'd’avant en arrière, dans le sens du son', 'קדימה ואחורה, בכיוון הקול']],
}
const MOVE_IDS = Object.keys(MOVES)

export function WhichMove({ value, onChange, isReviewing, lang }) {
  return (
    <div className="space-y-4">
      <style>{'@keyframes uq-round { to { transform: rotate(360deg) } } @keyframes uq-across { from { transform: translateY(-34px) } to { transform: translateY(34px) } } @keyframes uq-away { from { transform: translateX(-78px) } to { transform: translateX(120px) } } @keyframes uq-along { from { transform: translateX(-34px) } to { transform: translateX(34px) } }'}</style>
      <div className="rounded-2xl border-2 border-slate-200 bg-[#eef6fb] p-2">
        <svg viewBox="0 0 900 190" className="w-full [@media(max-height:800px)]:max-h-32" role="img" aria-label={t(lang, 'A bell, the air, and an ear', 'Une cloche, l’air et une oreille', 'פעמון, אוויר ואוזן')}>
          <g dangerouslySetInnerHTML={{ __html: electricBell(80, 106, 0.95) + ear(836, 98, 0.72) }} />
          <path d="M 170 28 H 720" stroke="#1a5fa8" strokeWidth="6" /><path d="M 744 28 l -28 -15 v 30 z" fill="#1a5fa8" />
          {Array.from({ length: 24 }, (_, c) => [0, 1, 2, 3].map((r) => <circle key={`${c}${r}`} cx={172 + c * 25 + ((r * 11 + c * 7) % 11)} cy={64 + r * 32 + ((c * 5) % 7)} r="7" fill="#5f7f96" />))}
          <circle cx="455" cy="112" r="21" fill="#c25e12" stroke="#1f2937" strokeWidth="4" /><text x="455" y="122" fontFamily={FONT} fontSize="28" fontWeight="800" fill="#fff" {...svgText('en', 'middle')}>P</text>
        </svg>
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {MOVE_IDS.map((id, i) => (
          <Card key={id} letter={'ABCD'[i]} label={t(lang, ...MOVES[id][1])} on={value === id} right={id === 'along'} reviewing={isReviewing} onClick={() => onChange(id)} className="h-36 sm:h-40 [@media(max-height:800px)]:sm:h-28 short:!h-28">
            <svg viewBox="-110 -80 220 160" className="absolute inset-0 h-full w-full"><g style={{ animation: MOVES[id][0] }}><circle cx={id === 'round' ? 38 : 0} r="17" fill="#c25e12" stroke="#1f2937" strokeWidth="4" /></g></svg>
          </Card>
        ))}
      </div>
    </div>
  )
}

// ── two notes, four pictures ───────────────────────────────────────────────
// Each picture is two waves: [height, waves] then [height, waves].
const PAIRS = {
  louder: [[1, 2], [4, 2]],
  higher: [[3, 0], [3, 3]],
  lower: [[3, 3], [3, 0]],
  quieter: [[4, 2], [1, 2]],
}
const PAIR_IDS = Object.keys(PAIRS)
const LOUD = [0.08, 0.2, 0.42, 0.7, 1]
const playPair = (id) => { stopAll(); PAIRS[id].forEach(([h, w], i) => tone({ hz: 110 * COUNTS[w], loud: LOUD[h], ms: 900, when: i * 1.15 })) }

export function WhichPair({ value, onChange, isReviewing, lang }) {
  useEffect(() => () => stopAll(), [])
  return (
    <div className="space-y-4">
      <button type="button" onClick={() => playPair('lower')} className="flex w-full items-center justify-center gap-3 rounded-2xl border-b-[6px] border-[#9a470b] bg-[#c25e12] px-6 py-4 text-xl font-black text-white transition-all hover:bg-[#d06816] active:translate-y-1 active:border-b-2">
        <Volume2 className="h-7 w-7" strokeWidth={3} />{t(lang, 'Play the two notes', 'Jouer les deux notes', 'להשמיע את שני הצלילים')}
      </button>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {PAIR_IDS.map((id, i) => (
          <Card key={id} letter={'ABCD'[i]} label={t(lang, `Picture ${'ABCD'[i]}`, `Image ${'ABCD'[i]}`, `תמונה ${'ABCD'[i]}`)} on={value === id} right={id === 'lower'} reviewing={isReviewing} onClick={() => onChange(id)} className="h-24 sm:h-36 [@media(max-height:800px)]:sm:h-24 short:!h-24">
            <svg viewBox="0 0 640 170" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <path d="M 30 85 H 610" stroke="#9db0c0" strokeWidth="2" strokeDasharray="9 7" />
              <path d="M 330 12 V 158" stroke="#cbd5e1" strokeWidth="3" />
              {PAIRS[id].map(([h, w], k) => <path key={k} d={wavePath(k ? 350 : 78, 85, k ? 212 : 232, [12, 24, 38, 54, 70][h], COUNTS[w])} fill="none" stroke={k ? '#c25e12' : '#1a5fa8'} strokeWidth="5.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />)}
            </svg>
          </Card>
        ))}
      </div>
    </div>
  )
}

// ── shape a louder, higher note ────────────────────────────────────────────
export function ShapeIt({ value, onChange, isReviewing, lang }) {
  const v = value || HUM
  const ok = isLouderAndHigher(value)
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="relative h-32 overflow-hidden rounded-2xl border-[3px] border-[#c4d3df] bg-white sm:h-44 short:!h-28"><WaveView value={HUM} colour="#1a5fa8" /><span className="absolute start-3 top-2 rounded-full bg-[#1a5fa8] px-3 py-0.5 text-sm font-black text-white">{t(lang, 'the hum', 'le bourdonnement', 'הזמזום')}</span></div>
        <WaveBoard lang={lang} value={v} onChange={onChange} disabled={isReviewing} colour={isReviewing ? (ok ? '#3d7a1c' : '#EA4335') : '#c25e12'} className="h-32 sm:h-44 short:!h-28" label={t(lang, 'Your wave', 'Ton onde', 'הגל שלכם')}><span className="absolute start-3 top-2 rounded-full bg-[#c25e12] px-3 py-0.5 text-sm font-black text-white">{t(lang, 'your wave', 'ton onde', 'הגל שלכם')}</span></WaveBoard>
      </div>
      {!isReviewing && <WaveSteps lang={lang} value={v} onChange={onChange} />}
    </div>
  )
}
