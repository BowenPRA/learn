/* eslint-disable react-refresh/only-export-components -- a try kind is a component plus the functions that mark it */
// Question 8 — Mr Bowen's table of the planets' mass and gravity.
//   PLANET (a try kind, try.jsx): 8 (b)(i). The student taps the row of the planet with the
//   greatest gravity. Once it is right, a bar grows beside each row for its gravity, and
//   the pattern the next part asks about is there to see.
//   planetBars: the table with its bars, beside 8 (b)(ii)'s conclusions. Once that part is
//   answered, Uranus and Saturn are outlined: the two that break the pattern (less gravity
//   than the planet above them), which is why the conclusion says "for most planets".
// The table is the paper's, in its order (down the table, the mass gets bigger).
import { PLANETS, num } from './pictures.js'
import { Mk } from './try.jsx'
import { t } from './words.js'

const MAX_G = 2.6
const ODD = new Set(['uranus', 'saturn'])

function PlanetTable({ lang, bars, value, onPick, item, compact = false, odd = false }) {
  const rtl = lang === 'he'
  const name = (p) => (lang === 'fr' ? p.fr : lang === 'he' ? p.he : p.en)
  const cell = compact ? 'px-1.5 py-1 text-[13px]' : 'px-2.5 py-1.5 text-[14px] lg:text-[15px]'
  return (
    <table dir={rtl ? 'rtl' : 'ltr'} className="w-full border-collapse border-2 border-[#2b2b2b] bg-white text-[#2b2b2b] font-bold">
      <thead>
        <tr className="bg-[#e8eef3]">
          <th className={`${cell} border border-[#2b2b2b] text-start`}>{t(lang, 'planet', 'planète', 'כוכב לכת')}</th>
          <th className={`${cell} border border-[#2b2b2b] leading-tight`}>{t(lang, 'mass', 'masse', 'מסה')}<br /><span className="text-[11px] font-semibold">{t(lang, '(Earth = 1)', '(Terre = 1)', '(כדור הארץ = 1)')}</span></th>
          <th className={`${cell} border border-[#2b2b2b] leading-tight`}>{t(lang, 'gravity', 'gravité', 'כוח משיכה')}<br /><span className="text-[11px] font-semibold">{t(lang, '(Earth = 1)', '(Terre = 1)', '(כדור הארץ = 1)')}</span></th>
          <th className={`${cell} border border-[#2b2b2b] w-[34%]`} aria-hidden />
        </tr>
      </thead>
      <tbody>
        {PLANETS.map((p, i) => {
          const picked = value === p.id
          const tone = picked ? (item === true ? 'bg-[#d7ffb8] text-[#2f5c00]' : item === false ? 'bg-[#ffdfe0] text-[#a32d23]' : 'bg-[#ddf4ff] text-[#14507a]') : i % 2 ? 'bg-white' : 'bg-[#f6f8fa]'
          const big = p.id === 'jupiter'
          return (
            <tr key={p.id} onClick={onPick ? () => onPick(p.id) : undefined} className={`${tone} ${onPick ? 'cursor-pointer hover:bg-[#eef8ff]' : ''}`}>
              <td className={`${cell} border border-[#2b2b2b]`}>
                <span className="inline-flex items-center gap-1.5">{name(p)}{picked && item != null && <Mk ok={item} />}</span>
              </td>
              <td className={`${cell} border border-[#2b2b2b] text-center tabular-nums`} dir="ltr">{num(p.mass)}</td>
              <td className={`${cell} border border-[#2b2b2b] text-center tabular-nums font-black`} dir="ltr">{num(p.g, true)}</td>
              <td className={`${cell} border border-[#2b2b2b]`}>
                <div className="h-4 lg:h-5 rounded-md transition-[width] duration-700 ease-out"
                  style={{ width: bars ? `${(p.g / MAX_G) * 100}%` : '0%', transitionDelay: `${i * 80}ms`, backgroundColor: big ? '#c25e12' : odd && ODD.has(p.id) ? '#f3c5bf' : '#7fb2d6', outline: odd && ODD.has(p.id) ? '3px solid #c0392b' : 'none' }} />
              </td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

function PlanetPart({ lang, value, set, mark, solved }) {
  const locked = solved || mark?.ok
  return (
    <div className="w-full max-w-2xl mx-auto">
      <PlanetTable lang={lang} bars={solved} value={value} item={mark ? mark.ok : undefined} onPick={locked ? null : set} />
      {solved && (
        <p className="mt-1.5 text-center text-sm font-bold text-slate-600 dark:text-slate-300">
          {t(lang, 'The bars: each planet’s gravity.', 'Les barres : la gravité de chaque planète.', 'העמודות: כוח המשיכה של כל כוכב לכת.')}
        </p>
      )}
    </div>
  )
}

export const PLANET = {
  init: () => null,
  complete: (p, v) => v != null,
  mark: (p, v) => ({ ok: v === 'jupiter' }),
  answer: () => 'jupiter',
  Comp: PlanetPart,
}

/** The table with its bars, the picture beside 8 (b)(ii). */
export function PlanetBars({ lang = 'en', solved = false }) {
  return (
    <div className="w-full">
      <PlanetTable lang={lang} bars compact odd={solved} />
      {solved && (
        <p className="mt-1 text-center text-xs lg:text-sm font-bold text-[#a3281c] dark:text-[#ff8a80]">
          {t(lang, 'Uranus and Saturn: less gravity than the planet above.', 'Uranus et Saturne : moins de gravité que la planète au-dessus.', 'אורנוס ושבתאי: פחות כוח משיכה מכוכב הלכת שמעליהם.')}
        </p>
      )}
    </div>
  )
}
