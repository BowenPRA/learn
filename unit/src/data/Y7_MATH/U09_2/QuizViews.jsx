// The quiz questions of 9.2 that are answered on a picture (the quiz's `own` type, tasks/Assessment.jsx): four
// long dogs of squares, a table with two boxes to write in, six numbers to call in or not in the
// sequence, and bags of pegs. Each gets { value, onChange, isReviewing, lang }.
import { Check, X } from 'lucide-react'
import { pick3, t } from '../../../components/scenes/kit.js'
import { ANTS, DOG_PICKS, LEGS, TABLE, around, numberMark, pegs, pieces } from '../../../utils/patternMarks.js'
import { PATTERN_NUMBER, patternName } from './words.js'

const Squares = ({ list, unit, green }) => {
  const a = around(list)
  return (
    <svg width={a.w * unit} height={a.h * unit} viewBox={`${a.x0 * 10 - 0.5} ${a.y0 * 10 - 0.5} ${a.w * 10 + 1} ${a.h * 10 + 1}`} className="max-w-full shrink-0" aria-hidden="true">
      {list.map((p, i) => <rect key={i} x={p.x * 10 + 0.5} y={p.y * 10 + 0.5} width="9" height="9" rx="1.2" fill={green ? '#8cc46a' : '#7fb2e0'} stroke={green ? '#2c5a13' : '#1a4f8a'} strokeWidth="0.9" />)}
    </svg>
  )
}
const Mark = ({ right, on }) => (right ? <Check className="h-5 w-5" strokeWidth={4} /> : on ? <X className="h-5 w-5" strokeWidth={4} /> : null)
const edge = (isReviewing, right, on) => (isReviewing ? (right ? 'border-[#3d7a1c] bg-[#f1f9ea]' : on ? 'border-[#EA4335] bg-[#fdeae5]' : 'border-slate-200 bg-white opacity-50') : on ? 'border-[#099adf] bg-white ring-4 ring-[#bde7fb]' : 'border-slate-300 bg-white hover:border-[#1cb0f6]')

/** Patterns 1 to 3 of a dog that gets longer; which picture is pattern 4? */
export function LongDogs({ value, onChange, isReviewing, lang }) {
  const px = typeof window === 'undefined' ? 15 : Math.max(9, Math.min(20, window.innerWidth * 0.03, window.innerHeight * 0.0265))
  return (
    <div className="mx-auto w-full max-w-3xl" dir="ltr">
      <div className="mb-3 flex items-end justify-center gap-4 sm:gap-10 short:!mb-1.5">
        {[1, 2, 3].map((n) => (
          <span key={n} className="flex flex-col items-center gap-1"><Squares list={pieces('longdog', n)} unit={px} />
            <span dir={lang === 'he' ? 'rtl' : undefined} className="text-sm font-black text-slate-600 dark:text-slate-300 sm:text-lg short:!text-xs">{patternName(lang, n)}</span></span>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2 sm:gap-3 short:!grid-cols-4 short:!gap-1.5">
        {Object.entries(DOG_PICKS).map(([id, list]) => {
          const on = value === id
          const right = id === 'C'
          return (
            <button key={id} type="button" data-dog={id} onClick={() => onChange(id)} disabled={isReviewing} aria-pressed={on} aria-label={t(lang, `Dog ${id}`, `Chien ${id}`, `כלב ${id}`)}
              className={`flex items-end justify-center gap-2 rounded-2xl border-[4px] border-b-[7px] px-2 py-2 transition-colors sm:gap-4 sm:py-3 short:!py-1 ${edge(isReviewing, right, on)}`}>
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center self-center rounded-full text-base font-black text-white ${isReviewing && right ? 'bg-[#3d7a1c]' : isReviewing && on ? 'bg-[#EA4335]' : on ? 'bg-[#099adf]' : 'bg-slate-700'}`}>{isReviewing && (right || on) ? <Mark right={right} on={on} /> : id}</span>
              <Squares list={list} unit={px} green={isReviewing && right} />
            </button>
          )
        })}
      </div>
    </div>
  )
}

/** A table to go on with, and one sentence for each way of asking. */
export function TwoBoxes({ value, onChange, isReviewing, lang }) {
  const mine = value || {}
  const rtl = lang === 'he' ? 'rtl' : undefined
  const cell = 'flex h-12 items-center justify-center border-l-[3px] border-slate-400 text-xl font-black tabular-nums text-slate-900 sm:h-16 sm:text-3xl short:!h-9 short:!text-lg'
  const head = 'flex w-[30%] shrink-0 items-center justify-center bg-slate-200 px-1.5 text-center text-xs font-black leading-tight text-slate-900 sm:text-lg short:!text-xs'
  const box = (k) => {
    const ok = numberMark(String(mine[k] ?? ''), TABLE.want[k]) === 'right'
    return (
      <span className="mx-1 inline-flex items-center gap-1.5 align-middle" dir="ltr">
        <input type="text" inputMode="numeric" autoComplete="off" data-box={k} value={mine[k] ?? ''} disabled={isReviewing} maxLength={4} onChange={(e) => onChange({ ...mine, [k]: e.target.value })} aria-label={t(lang, 'Write the number here', 'Écris le nombre ici', 'כתבו כאן את המספר')}
          className={`h-12 w-[3.4rem] rounded-xl border-[3px] text-center text-xl font-black tabular-nums outline-none sm:h-14 sm:w-20 sm:text-3xl short:!h-10 short:!text-lg ${!isReviewing ? 'border-[#099adf] bg-white text-slate-900 focus:ring-4 focus:ring-[#7fd0f5]' : ok ? 'border-[#2c5a13] bg-[#3d7a1c] text-white' : 'border-[#EA4335] bg-[#fdeae5] text-[#a32d23]'}`} />
        {isReviewing && !ok && <span className="flex h-12 min-w-12 items-center justify-center rounded-xl border-[3px] border-[#2c5a13] bg-[#3d7a1c] px-2 text-xl font-black text-white sm:h-14 sm:text-3xl short:!h-10">{TABLE.want[k]}</span>}
      </span>
    )
  }
  const text = 'text-xl font-black leading-[1.7] text-slate-900 dark:text-white sm:text-3xl sm:leading-[2.1] short:!text-lg short:!leading-[2]'
  return (
    <div className="mx-auto w-full max-w-3xl">
      <div dir="ltr" className="mb-4 overflow-hidden rounded-xl border-[3px] border-slate-400 bg-white short:!mb-1.5">
        <div className="flex"><span dir={rtl} className={head}>{pick3(lang, PATTERN_NUMBER)}</span>{TABLE.list.map((_, i) => <span key={i} className={`${cell} flex-1 bg-slate-100`}>{i + 1}</span>)}</div>
        <div className="flex border-t-[3px] border-slate-400"><span dir={rtl} className={head}>{t(lang, 'Number of dots', 'Nombre de points', 'מספר הנקודות')}</span>{TABLE.list.map((v, i) => <span key={i} className={`${cell} flex-1 ${i > 2 && isReviewing ? 'bg-[#e5f3da] !text-[#2c5a13]' : ''}`}>{i < 3 || isReviewing ? v : ''}</span>)}</div>
      </div>
      <div dir={rtl} className={`flex flex-col items-center gap-1 text-center ${text} short:!flex-row short:!flex-wrap short:!justify-center short:!gap-x-8`}>
        <p>{t(lang, 'Pattern 4 has', 'Le motif 4 a', 'בדגם 4 יש')} {box('dots')} {t(lang, 'dots.', 'points.', 'נקודות.')}</p>
        <p>{t(lang, 'Pattern', 'Le motif', 'בדגם')} {box('pattern')} {t(lang, 'has 22 dots.', 'a 22 points.', 'יש 22 נקודות.')}</p>
      </div>
    </div>
  )
}

/** An ant with its six legs. */
const Ant = () => (
  <svg viewBox="0 0 66 44" className="h-7 w-auto sm:h-11 short:!h-7" aria-hidden="true">
    <path d="M26 20L16 6M32 19L32 4M38 20L48 6M26 26L16 40M32 27L32 42M38 26L48 40" stroke="#5a2a18" strokeWidth="3" strokeLinecap="round" />
    <ellipse cx="15" cy="23" rx="12" ry="8.5" fill="#8f4526" stroke="#4a1f10" strokeWidth="2" /><ellipse cx="33" cy="23" rx="8" ry="6" fill="#8f4526" stroke="#4a1f10" strokeWidth="2" /><circle cx="49" cy="23" r="8" fill="#8f4526" stroke="#4a1f10" strokeWidth="2" /><circle cx="52" cy="21" r="1.8" fill="#fff" />
  </svg>
)
const WORDS = { yes: ['yes', 'oui', 'כן'], no: ['no', 'non', 'לא'] }
/** Six numbers of legs, each with yes and no beside it. Saved as { yes: [..], no: [..] }. */
export function Ants({ value, onChange, isReviewing, lang }) {
  const put = (v, k) => {
    const now = Object.fromEntries(['yes', 'no'].map((x) => [x, (value?.[x] || []).filter((y) => y !== v)]))
    onChange({ ...now, [k]: [...now[k], v] })
  }
  return (
    <div className="mx-auto w-full max-w-3xl">
      <div dir="ltr" className="mb-3 flex items-end justify-center gap-3 sm:gap-10 short:!mb-1.5">
        {[1, 2, 3].map((n) => <span key={n} className="flex flex-col items-center"><span className="flex rounded-xl bg-[#e9dcc3] px-1 py-1">{Array.from({ length: n }, (_, i) => <Ant key={i} />)}</span><span className="text-lg font-black tabular-nums text-slate-800 dark:text-slate-100 sm:text-2xl short:!text-base">{n * 6}</span></span>)}
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3 short:!grid-cols-2 short:!gap-1.5" dir={lang === 'he' ? 'rtl' : undefined}>
        {ANTS.map((v) => (
          <div key={v} className="flex items-center justify-between gap-2 rounded-2xl border-2 border-slate-200 bg-slate-50 py-1 pe-1 ps-4 dark:border-slate-700 dark:bg-slate-900">
            <span className="flex-1 text-2xl font-black tabular-nums text-slate-900 dark:text-white short:!text-lg">{v}</span>
            {['yes', 'no'].map((k) => {
              const on = value?.[k]?.includes(v)
              const right = LEGS[k].includes(v)
              const look = isReviewing ? (right ? 'border-[#2c5a13] bg-[#3d7a1c] text-white' : on ? 'border-[#EA4335] bg-[#fdeae5] text-[#a32d23]' : 'border-transparent text-slate-400') : on ? 'border-[#099adf] bg-[#099adf] text-white' : 'border-slate-300 bg-white text-slate-700 hover:border-[#1cb0f6]'
              return <button key={k} type="button" data-sort={`${v}-${k}`} onClick={() => put(v, k)} disabled={isReviewing} aria-pressed={!!on} className={`flex h-11 w-[5.6rem] shrink-0 items-center justify-center gap-1 rounded-xl border-[3px] text-lg font-black transition-colors short:!h-10 short:!text-base ${look}`}>{isReviewing && on && <Mark right={right} on />}{pick3(lang, WORDS[k])}</button>
            })}
          </div>
        ))}
      </div>
    </div>
  )
}

const SHIRTS = ['#d9483b', '#f2b632', '#4c8bd0']
/** Three shirts on a line with four pegs, and four bags to choose from. */
export function Pegs({ value, onChange, isReviewing, lang }) {
  return (
    <div className="mx-auto w-full max-w-3xl" dir="ltr">
      <svg viewBox="0 0 520 176" className="mx-auto mb-3 block h-[min(30vh,220px)] w-full short:!mb-1 short:!h-[24vh]" role="img" aria-label={t(lang, '3 shirts on a line, held by 4 pegs', '3 tee-shirts sur un fil, tenus par 4 pinces', '3 חולצות על חבל, 4 אטבים')}>
        <rect width="520" height="176" rx="16" fill="#d9eefa" />
        <path d="M0 34Q260 48 520 34" fill="none" stroke="#6b7280" strokeWidth="4" />
        {SHIRTS.map((c, i) => <g key={c} transform={`translate(${74 + i * 124} 40)`}><path d="M2 0H46Q62 20 78 0H122L118 46L98 42V122H26V42L6 46Z" fill={c} stroke="#1f2937" strokeWidth="3" strokeLinejoin="round" /></g>)}
        {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${74 + i * 124} 26)`}><rect x="-6" width="12" height="34" rx="4" fill="#c98b45" stroke="#6d4417" strokeWidth="2.6" /><path d="M-6 13H6" stroke="#6d4417" strokeWidth="3.4" /></g>)}
      </svg>
      <div className="grid grid-cols-4 gap-2 sm:gap-4">
        {[12, 13, 14, 24].map((v) => {
          const on = value === v
          const right = v === pegs(12)
          return (
            <button key={v} type="button" data-pegs={v} onClick={() => onChange(v)} disabled={isReviewing} aria-pressed={on} aria-label={t(lang, `${v} pegs`, `${v} pinces`, `${v} אטבים`)}
              className={`flex flex-col items-center justify-center rounded-2xl border-[4px] border-b-[7px] py-1.5 transition-colors short:!py-0.5 ${edge(isReviewing, right, on)}`}>
              <svg viewBox="0 0 80 84" className="h-16 w-auto sm:h-24 short:!h-12" aria-hidden="true">
                {[26, 36, 46, 56].map((x, i) => <rect key={x} x={x - 4} y={4 + (i % 2) * 4} width="8" height="26" rx="3" fill="#c98b45" stroke="#6d4417" strokeWidth="2" />)}
                <path d="M14 22H66L74 74Q74 80 68 80H12Q6 80 6 74Z" fill={isReviewing && right ? '#3d7a1c' : '#7f8ea0'} stroke="#334155" strokeWidth="3" strokeLinejoin="round" />
                <text x="40" y="63" fontFamily="Segoe UI, sans-serif" fontSize="34" fontWeight="900" fill="#fff" textAnchor="middle">{v}</text>
              </svg>
              {isReviewing && (right || on) && <span className={right ? 'text-[#2c5a13]' : 'text-[#a32d23]'}><Mark right={right} on={on} /></span>}
            </button>
          )
        })}
      </div>
    </div>
  )
}
