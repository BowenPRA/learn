// The quiz questions of 9.3 that are answered on a picture (the quiz's `own` type,
// tasks/Assessment.jsx): piles of comics to count, four dogs with a rule each, and
// four sequences to lay under their rules.
// Each gets { value, onChange, isReviewing, lang }.
import { Check, X } from 'lucide-react'
import { t } from '../../../components/scenes/kit.js'
import { MATCH, PILES, SIGNS_QUIZ, lay, num, pileRight, rule, same, signRight, terms } from '../../../utils/nthMarks.js'
import { Dog } from './pieces.jsx'
import { lookOf, withN } from './words.js'

const edge = (isReviewing, right, on) => (isReviewing ? (right ? 'border-[#3d7a1c] ring-4 ring-[#cfe8bd]' : on ? 'border-[#EA4335]' : 'border-slate-200 opacity-55') : on ? 'border-[#099adf] ring-4 ring-[#bde7fb]' : 'border-slate-300 hover:border-[#1cb0f6]')
const Verdict = ({ right }) => <span className={`absolute end-2 top-2 flex h-8 w-8 items-center justify-center rounded-full text-white ${right ? 'bg-[#3d7a1c]' : 'bg-[#EA4335]'}`}>{right ? <Check className="h-5 w-5" strokeWidth={4} /> : <X className="h-5 w-5" strokeWidth={4} />}</span>

const COVER = ['#d64541', '#2e86ab', '#f3b61f', '#6a4c93', '#e07a5f', '#1f7a8c']
/** Comics lying one on another, seen from the side: each has a cover and white pages between. */
function Pile({ n }) {
  return (
    <svg viewBox="0 0 200 124" className="h-24 w-auto sm:h-28 short:!h-20" aria-hidden="true">
      <path d="M8 119H192" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
      {Array.from({ length: n }, (_, i) => {
        const x = 30 + [0, 7, -5, 4, -8, 6][i], y = 100 - i * 18
        return (
          <g key={i} transform={`translate(${x} ${y})`} stroke="#1f2937" strokeLinejoin="round">
            <rect x="4" y="4" width="134" height="8" fill="#fff" strokeWidth="1.8" /><path d="M10 8H136" stroke="#cbd5e1" strokeWidth="1.6" />
            <path d="M138 0H5Q-3 0 -3 8T5 16H138V12H8Q4 12 4 8T8 4H138Z" fill={COVER[i]} strokeWidth="2.6" />
          </g>
        )
      })}
    </svg>
  )
}
export function Comics({ value, onChange, isReviewing, lang }) {
  return (
    <div className="mx-auto grid w-full max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 short:!grid-cols-4 short:!gap-2" dir="ltr">
      {PILES.piles.map((n) => {
        const id = `p${n}`
        const on = value === id
        return (
          <button key={id} type="button" data-pile={n} onClick={() => onChange(id)} disabled={isReviewing} aria-pressed={on} aria-label={t(lang, `A pile of ${n} comics`, `Une pile de ${n} BD`, `ערימה של ${n} חוברות`)}
            className={`relative flex items-end justify-center rounded-2xl border-[4px] border-b-[7px] bg-slate-50 px-2 pb-2 pt-3 transition-all ${edge(isReviewing, pileRight(id), on)}`}>
            <Pile n={n} />{isReviewing && (pileRight(id) || on) && <Verdict right={pileRight(id)} />}
          </button>
        )
      })}
    </div>
  )
}

export function RuleDogs({ value, onChange, isReviewing }) {
  return (
    <div className="mx-auto grid w-full max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 short:!grid-cols-4 short:!gap-2" dir="ltr">
      {SIGNS_QUIZ.cards.map((c, i) => {
        const id = `s${i}`
        const on = value === id
        const right = signRight(id)
        return (
          <button key={id} type="button" data-sign={i} onClick={() => onChange(id)} disabled={isReviewing} aria-pressed={on} aria-label={rule(c)}
            className={`relative flex flex-col items-center rounded-2xl border-[4px] border-b-[7px] bg-slate-50 px-2 pb-3 pt-2 transition-all ${edge(isReviewing, right, on)}`}>
            <Dog look={lookOf(i ? i + 5 : 1)} i={i} className="h-24 w-auto sm:h-36 short:!h-16" />
            <span className="-mt-5 whitespace-nowrap rounded-xl border-[3px] border-slate-700 bg-white px-3 py-1.5 text-2xl font-black leading-none text-slate-900 shadow sm:-mt-8 sm:text-3xl short:!text-xl">{withN(rule(c), 'card')}</span>
            {isReviewing && (right || on) && <Verdict right={right} />}
          </button>
        )
      })}
    </div>
  )
}

const written = (r) => `${terms(r, 3).map(num).join(', ')}, …`
/** The blue sequence goes under the rule that is tapped; tapping a full rule gives its sequence back. */
export function Match({ value, onChange, isReviewing, lang }) {
  const mine = Array.isArray(value) ? value : MATCH.seqs.map(() => null)
  const now = mine.findIndex((v) => v == null)
  const put = (j) => {
    const i = mine.indexOf(j)
    if (now >= 0) onChange(lay(mine, now, j))
    else if (i >= 0) onChange(mine.map((v, k) => (k === i ? null : v)))
  }
  return (
    <div className="mx-auto w-full max-w-4xl">
      {!isReviewing && (
        <>
          <p dir={lang === 'he' ? 'rtl' : undefined} className="mb-2 min-h-[1.5em] text-base font-bold text-slate-600 dark:text-slate-300 sm:text-lg short:!mb-1 short:!text-sm">{withN(now >= 0 ? t(lang, 'Tap the nth term of the blue sequence.', 'Touche le n-ième terme de la suite bleue.', 'לחצו על האיבר ה-n של הסדרה הכחולה.') : t(lang, 'To change one, tap it.', 'Pour en changer une, touche-la.', 'כדי לשנות, לחצו עליה.'))}</p>
          <div dir="ltr" className="mb-3 grid grid-cols-2 gap-2 sm:mb-5 sm:grid-cols-4 sm:gap-3 short:!mb-2 short:!grid-cols-4">
            {MATCH.seqs.map((s, i) => <span key={rule(s)} className={`flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-xl border-[3px] px-2 text-base font-black tabular-nums transition-all sm:min-h-[54px] sm:text-xl short:!min-h-[34px] short:!text-base ${mine[i] != null ? 'border-dashed border-slate-300 text-transparent' : i === now ? 'border-[#099adf] bg-[#d9f1fd] text-[#075985] ring-4 ring-[#bde7fb]' : 'border-slate-300 bg-white text-slate-900'}`}>{written(s)}</span>)}
          </div>
        </>
      )}
      <div dir="ltr" className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3 short:!grid-cols-4">
        {MATCH.rules.map((r, j) => {
          const i = mine.indexOf(j)
          const right = i >= 0 && same(MATCH.seqs[i], r)
          const look = isReviewing ? (right ? 'border-[#3d7a1c]' : 'border-[#EA4335]') : i >= 0 ? 'border-[#099adf]' : 'border-slate-300 hover:border-[#1cb0f6]'
          return (
            <button key={rule(r)} type="button" data-place={j} disabled={isReviewing} onClick={() => put(j)} aria-label={rule(r)}
              className={`flex flex-col items-center gap-2 rounded-2xl border-[4px] border-b-[7px] bg-slate-50 px-2 pb-2.5 pt-3 transition-all short:!gap-1 short:!py-1.5 ${look}`}>
              <span className="whitespace-nowrap text-2xl font-black leading-none text-slate-900 sm:text-3xl short:!text-xl">{withN(rule(r), 'card')}</span>
              <span className={`flex min-h-[40px] w-full items-center justify-center whitespace-nowrap rounded-xl border-[3px] px-1 text-sm font-black tabular-nums sm:text-lg short:!min-h-[32px] ${i < 0 ? 'border-dashed border-slate-400 bg-white text-transparent' : isReviewing ? (right ? 'border-[#2c5a13] bg-[#3d7a1c] text-white' : 'border-[#c2391b] bg-[#fdeae5] text-[#8f2410]') : 'border-[#099adf] bg-[#d9f1fd] text-[#075985]'}`}>{i < 0 ? '…' : written(MATCH.seqs[i])}</span>
              {isReviewing && !right && <span className="whitespace-nowrap text-sm font-black tabular-nums text-[#2c5a13] sm:text-base">{written(r)}</span>}
            </button>
          )
        })}
      </div>
    </div>
  )
}
