// The quiz questions of 6.5 that are answered on a picture (the quiz's `own` type,
// tasks/Assessment.jsx): Bruno's evening shadow, the sky of an astronaut on the Moon, and four full Moons
// from the side. Each gets { value, onChange, isReviewing, lang }. PHOBOS is a picture for a question.
import { Check, X } from 'lucide-react'
import { FONT, INK, svgText, t } from '../../../components/scenes/kit.js'
import { FOUR_MOONS, hits } from '../../../utils/eclipseMarks.js'
import { BRUNO, dogOf } from './art.js'
import { MoonBall, MoonPhase, Pic, SunBall } from './bits.jsx'
import { EarthBall, Light } from './lesson/views.jsx'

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
/** Four pictures, one to tap. `list`: [{ id, name: [en, fr, he], draw }]. */
function Four({ list, right, value, onChange, isReviewing, lang, box, ratio }) {
  return (
    <div className="mx-auto grid max-w-3xl grid-cols-2 gap-2.5 sm:gap-4" dir="ltr">
      {list.map((p) => (
        <button key={p.id} type="button" data-option={p.id} onClick={() => onChange(p.id)} disabled={isReviewing} aria-pressed={value === p.id} aria-label={`${p.id}. ${t(lang, ...p.name)}`}
          className={`relative w-full overflow-hidden rounded-2xl border-[4px] border-b-[7px] transition-all short:!h-[27vh] ${look(value === p.id, p.id === right, isReviewing)}`} style={{ aspectRatio: ratio, maxHeight: '22vh' }}>
          <Badge letter={p.id} on={value === p.id} right={p.id === right} reviewing={isReviewing} />
          <svg viewBox={box} className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{p.draw()}</svg>
        </button>
      ))}
    </div>
  )
}

// ── 1. Bruno in the evening: where is his shadow? ──────────────────────────
const LAWN = <><defs><linearGradient id="q65e" x1="0" x2="1" y1="0" y2="0.4"><stop offset="0" stopColor="#ffd27a" /><stop offset="0.5" stopColor="#f7b98a" /><stop offset="1" stopColor="#9fb4d8" /></linearGradient></defs><rect x="-300" y="-200" width="600" height="400" fill="url(#q65e)" /><circle cx="-138" cy="8" r="42" fill="#ffe89a" opacity="0.6" /><circle cx="-138" cy="8" r="26" fill="#ffdd55" /><path d="M-300 34H300V240H-300Z" fill="#7fbf52" /><path d="M-300 34H300" stroke="#5e9a3a" strokeWidth="3" /></>
const SHAPES = { A: 'M-20 62Q-90 70 -148 56Q-152 48 -138 47Q-80 44 -14 54Z', B: 'M20 62Q92 70 150 56Q154 48 140 47Q82 44 14 54Z', C: 'M20 62Q34 68 48 61Q50 56 44 54Q30 50 14 55Z', D: 'M-34 60a34 9 0 1 0 68 0a34 9 0 1 0 -68 0Z' }
const EVENING = [
  { id: 'A', name: ['a long shadow to the left', 'une longue ombre à gauche', 'צל ארוך שמאלה'] }, { id: 'B', name: ['a long shadow to the right', 'une longue ombre à droite', 'צל ארוך ימינה'] },
  { id: 'C', name: ['a short shadow to the right', 'une ombre courte à droite', 'צל קצר ימינה'] }, { id: 'D', name: ['a round shadow under him', 'une ombre ronde sous lui', 'צל עגול מתחתיו'] },
].map((p) => ({ ...p, draw: () => <g>{LAWN}<path d={SHAPES[p.id]} fill="#23351b" opacity="0.62" /><g transform="translate(0 60) scale(0.92)"><Pic svg={dogOf(BRUNO, 'sit', 1)} /></g></g> }))
export const BrunoShadow = (props) => <Four {...props} list={EVENING} right="B" box="-160 -62 320 166" ratio="320 / 166" />

// ── 5. An astronaut on the Moon, in a total lunar eclipse ──────────────────
const STARS = [[-132, -52], [-96, 18], [-120, 48], [118, -40], [138, 22], [92, 56], [-60, -66], [64, -62], [-34, 66], [146, -8]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="1.8" fill="#fff" opacity="0.85" />)
const GROUND = <path d="M-300 74Q-120 58 -20 66T300 62V240H-300Z" fill="#8d929b" />
const SKIES = [
  { id: 'A', name: ['the whole bright Sun', 'le Soleil entier et brillant', 'השמש כולה, בהירה'], draw: () => <SunBall x={0} y={-8} r={20} glow={2} /> },
  { id: 'B', name: ['the Sun with a small black dot', 'le Soleil avec un petit point noir', 'השמש עם נקודה שחורה קטנה'], draw: () => <><SunBall x={0} y={-8} r={20} glow={2} /><circle cx="6" cy="-12" r="4.4" fill="#05060b" /></> },
  { id: 'C', name: ['a black circle with a thin red ring', 'un rond noir avec un fin anneau rouge', 'עיגול שחור עם טבעת אדומה דקה'], draw: () => <><circle cy="-8" r="57" fill="#ff5a2c" opacity="0.16" /><circle cy="-8" r="50" fill="#020308" stroke="#ff6a35" strokeWidth="4.5" /></> },
  { id: 'D', name: ['a red Moon', 'une Lune rouge', 'ירח אדום'], draw: () => <g transform="translate(0 -8)"><MoonPhase r={42} red={1} /></g> },
].map((p) => ({ ...p, draw: ((inner) => () => <g><rect x="-300" y="-200" width="600" height="400" fill="#05060d" />{STARS}{inner()}{GROUND}</g>)(p.draw) }))
export const AstronautSky = (props) => <Four {...props} list={SKIES} right="C" box="-150 -80 300 170" ratio="300 / 170" />

// ── 6. Four full Moons from the side: which one goes red? ──────────────────
const RIGHT = FOUR_MOONS.find((m) => hits(m.up, true)).id
export function FourMoons({ value, onChange, isReviewing, lang }) {
  return (
    <div className="overflow-hidden rounded-2xl border-2 border-slate-200" style={{ background: '#080d1a' }}>
      <svg viewBox="-60 -214 720 392" className="block w-full" style={{ maxHeight: '48vh' }} role="img" aria-label={t(lang, 'The Sun, the Earth and four full Moons, from the side', 'Le Soleil, la Terre et quatre pleines Lunes, de côté', 'השמש, כדור הארץ וארבעה ירחים מלאים, מהצד')}>
        <Light sun={{ x: -20, y: 0, r: 74 }} far={660} wide={250} />
        <SunBall x={-20} y={0} r={74} glow={1.4} /><text x="-8" y="10" fontFamily={FONT} fontSize="29" fontWeight="900" fill="#5a2f00" {...svgText(lang, 'middle')}>{t(lang, 'Sun', 'Soleil', 'שמש')}</text>
        <EarthBall x={300} y={0} r={54} /><text x="300" y="92" fontFamily={FONT} fontSize="29" fontWeight="900" fill="#fff" stroke="#05080f" strokeWidth="6" paintOrder="stroke" {...svgText(lang, 'middle')}>{t(lang, 'Earth', 'Terre', 'כדור הארץ')}</text>
        {FOUR_MOONS.map((m) => {
          const y = -m.up * 36
          const on = value === m.id
          const right = m.id === RIGHT
          const ring = isReviewing ? (right ? '#8ddb5e' : on ? '#ff5a4a' : null) : on ? '#4fb4ff' : null
          const press = isReviewing ? {} : { role: 'button', tabIndex: 0, 'aria-pressed': on, className: 'cursor-pointer outline-none', onClick: () => onChange(m.id), onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onChange(m.id) } } }
          return (
            <g key={m.id} data-option={m.id} aria-label={t(lang, `Moon ${m.id}`, `Lune ${m.id}`, `ירח ${m.id}`)} {...press}>
              <rect x="478" y={y - 43} width="172" height="86" fill="transparent" />
              <MoonBall x={536} y={y} r={24} red={isReviewing && right ? 1 : 0} />{ring && <circle cx="536" cy={y} r="33" fill="none" stroke={ring} strokeWidth="7" />}
              <circle cx="606" cy={y} r="22" fill={ring || '#ffffff'} stroke={INK} strokeWidth="3" /><text x="606" y={y + 10} fontFamily={FONT} fontSize="28" fontWeight="900" textAnchor="middle" fill={INK}>{m.id}</text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

// ── 3. Phobos in front of the Sun, drawn (the film is NASA's, PIA25179) ────
export const PHOBOS = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 420" width="800" height="420"><defs><radialGradient id="s"><stop offset="0" stop-color="#fffbe8"/><stop offset=".7" stop-color="#ffe9a8"/><stop offset="1" stop-color="#ffc95e"/></radialGradient><radialGradient id="g"><stop offset=".55" stop-color="#e88a3a" stop-opacity=".55"/><stop offset="1" stop-color="#e88a3a" stop-opacity="0"/></radialGradient></defs><rect width="800" height="420" fill="#1c0f0a"/><circle cx="400" cy="210" r="290" fill="url(#g)"/><circle cx="400" cy="210" r="165" fill="url(#s)"/><path d="M432 158Q470 138 506 158Q540 172 534 206Q536 238 502 250Q470 268 438 246Q404 232 410 200Q408 172 432 158Z" fill="#150b08"/></svg>')}`
