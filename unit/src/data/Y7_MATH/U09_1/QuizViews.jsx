// The quiz questions of 9.1 that are answered on a picture (the quiz's `own` type,
// tasks/Assessment.jsx): the buttons of a lift, a price board, a row of terms with two to write in,
// four number machines, and six sequences to call finite or infinite.
// Each gets { value, onChange, isReviewing, lang }.
import { Check, X } from 'lucide-react'
import { t } from '../../../components/scenes/kit.js'
import { questions } from './quiz.js'
import { BACK, LIFT, PRICES, QUIZ_MACHINES, machineRight, numberMark, sign } from '../../../utils/sequenceMarks.js'
import { HUE } from './words.js'

const FLOORS = Array.from({ length: LIFT.floors }, (_, i) => i + 1)
/** A lift with 24 floors: three buttons are lit, the student lights the next three. */
export function Lift({ value, onChange, isReviewing, lang }) {
  const mine = Array.isArray(value) ? value : []
  const tap = (v) => {
    if (mine.includes(v)) onChange(mine.length > 1 ? mine.filter((x) => x !== v) : null)
    else if (mine.length < 3) onChange([...mine, v])
  }
  return (
    <div className="mx-auto w-full max-w-xl rounded-3xl border-[5px] border-slate-400 bg-gradient-to-br from-slate-300 to-slate-400 p-3 shadow-inner sm:p-5 lg:flex lg:max-w-2xl lg:items-center lg:gap-5 lg:py-3 short:!flex short:!max-w-4xl short:!items-center short:!gap-3 short:!p-2" dir="ltr">
      <div className="mx-auto mb-3 flex h-12 w-40 shrink-0 items-center justify-center rounded-lg bg-black font-mono text-3xl font-black tabular-nums text-[#ffb020] lg:mx-0 lg:mb-0 lg:h-24 lg:w-32 short:!mx-0 short:!mb-0 short:!h-14 short:!w-20 short:!text-xl">▲ {LIFT.given[LIFT.given.length - 1]}</div>
      <div className="grid grid-cols-6 gap-2 sm:gap-3 lg:flex-1 lg:gap-x-3 lg:gap-y-2 short:!flex-1 short:!grid-cols-12 short:!gap-1.5">
        {FLOORS.map((v) => {
          const given = LIFT.given.includes(v)
          const on = mine.includes(v)
          const want = LIFT.want.includes(v)
          const look = given ? 'border-[#ffb020] bg-[#fff3d1] text-slate-900 shadow-[0_0_12px_#ffb020]'
            : isReviewing && want ? 'border-[#2c5a13] bg-[#3d7a1c] text-white'
              : isReviewing && on ? 'border-[#EA4335] bg-[#fdeae5] text-[#a32d23]'
                : on ? 'border-[#099adf] bg-[#d9f1fd] text-[#075985] ring-4 ring-[#7fd0f5]' : 'border-slate-500 bg-slate-100 text-slate-700 hover:border-[#1cb0f6]'
          return (
            <button key={v} type="button" data-floor={v} disabled={given || isReviewing} onClick={() => tap(v)} aria-pressed={given || on} aria-label={t(lang, `Floor ${v}`, `Étage ${v}`, `קומה ${v}`)}
              className={`mx-auto flex aspect-square w-full max-w-[4.2rem] lg:max-w-[3.4rem] items-center justify-center rounded-full border-[4px] text-lg font-black tabular-nums transition-colors sm:text-2xl short:!max-w-[2.9rem] short:!text-base ${look}`}>{v}</button>
          )
        })}
      </div>
    </div>
  )
}

const Glass = () => <svg viewBox="0 0 22 34" className="h-7 w-auto sm:h-10 lg:h-8 short:!h-6" aria-hidden="true"><path d="M3 9H19L16.5 32H5.5Z" fill="#d6e26a" stroke="#ffffff" strokeWidth="2.2" strokeLinejoin="round" /><path d="M12 13L16 1h4" fill="none" stroke="#ff8f7f" strokeWidth="2.4" strokeLinecap="round" /></svg>
/** A juice stand's price board: every glass costs the same, one price is wrong. Afterwards the wrong
 *  price is crossed out and the right one stands beside it. */
export function PriceBoard({ value, onChange, isReviewing, lang }) {
  return (
    <div className="mx-auto w-full max-w-xl rounded-2xl border-[10px] border-[#8a5a34] bg-[#22352c] px-3 py-3 sm:px-6 sm:py-4 lg:py-2 short:!border-4 short:!py-0.5" dir="ltr">
      <div className="mb-1 text-center text-lg font-black tracking-wide text-[#f4f1d8] sm:text-2xl short:!hidden" lang="vi">Nước mía</div>
      {PRICES.list.map((v, i) => {
        const id = `p${i}`
        const on = value === id
        const right = i === PRICES.wrong
        const look = isReviewing ? (right ? `border-transparent text-[#f4f1d8] line-through decoration-[3px] decoration-[#ff9d8f]` : on ? 'border-[#EA4335] bg-[#fdeae5] text-[#a32d23]' : 'border-transparent text-[#f4f1d8] opacity-60') : on ? 'border-[#7fd0f5] bg-[#d9f1fd] text-[#075985]' : 'border-[#5f7a6b] text-[#f4f1d8] hover:border-[#1cb0f6]'
        return (
          <div key={id} className="flex items-center justify-between gap-2 border-b-2 border-dashed border-white/20 py-1.5 last:border-0 lg:py-1 short:!py-px">
            <span className="flex gap-1">{Array.from({ length: i + 1 }, (_, k) => <Glass key={k} />)}</span>
            <span className="flex flex-wrap items-center justify-end gap-x-2 gap-y-1">
            <button type="button" data-price={i} onClick={() => onChange(id)} disabled={isReviewing} aria-pressed={on} aria-label={t(lang, `${i + 1} glasses: ${v}\u00a0000 đồng`, `${i + 1} verres : ${v}\u00a0000 đồng`, `${i + 1} כוסות: ${v}\u00a0000 đồng`)}
              className={`flex items-center gap-2 rounded-xl border-[3px] px-3 py-1 text-lg font-black tabular-nums transition-colors sm:px-5 sm:text-2xl short:!py-0 short:!text-base ${look}`}>
              {isReviewing && on && <span className="inline-block">{right ? <Check className="h-5 w-5" strokeWidth={4} /> : <X className="h-5 w-5" strokeWidth={4} />}</span>}
              {`${v}\u00a0000 đ`}
            </button>
            {isReviewing && right && <span className="rounded-xl border-[3px] border-[#7bdc3a] bg-[#3d7a1c] px-3 py-1 text-lg font-black tabular-nums text-white sm:px-5 sm:text-2xl short:!text-base">{`${PRICES.list[0] * (i + 1)}\u00a0000 đ`}</span>}
            </span>
          </div>
        )
      })}
    </div>
  )
}

/** Five terms in a row, the first two to write in. Afterwards the arrows go back from 37. */
export function FirstTwo({ value, onChange, isReviewing, lang }) {
  const mine = value || {}
  const tile = 'flex aspect-[1/0.92] w-full items-center justify-center rounded-2xl border-[3px] text-center text-2xl font-black tabular-nums sm:text-4xl short:!aspect-[1/0.6] short:!text-2xl'
  return (
    <div className="mx-auto w-full max-w-2xl" dir="ltr">
      <div className="mx-[10%] grid grid-cols-4 text-center" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={`flex flex-col items-center font-black ${!isReviewing ? 'invisible' : i < 2 ? 'text-[#3d7a1c] dark:text-[#b9e59a]' : 'text-[#1a5fa8] dark:text-[#8cc4ff]'}`}>
            <span className="text-lg sm:text-2xl">{sign([i < 2 ? '−' : '+', 6])}</span>
            <svg viewBox="0 0 100 26" className={`w-[78%] ${i < 2 ? '-scale-x-100' : ''}`}><path d="M6 23Q50 -12 92 20M72 21L93 21L90 2" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-5 gap-2 sm:gap-4">
        {BACK.want.map((v, i) => {
          const typed = String(mine[i + 1] ?? '')
          const ok = numberMark(typed, v) === 'right'
          return (
            <span key={v} className="flex flex-col items-center gap-2">
              <input type="text" inputMode="numeric" autoComplete="off" value={typed} disabled={isReviewing} maxLength={4} onChange={(e) => onChange({ ...mine, [i + 1]: e.target.value })}
                aria-label={i ? t(lang, 'The second term', 'Le deuxième terme', 'האיבר השני') : t(lang, 'The first term', 'Le premier terme', 'האיבר הראשון')}
                className={`${tile} outline-none ${!isReviewing ? 'border-[#099adf] bg-white text-slate-900 focus:ring-4 focus:ring-[#7fd0f5]' : ok ? 'border-[#2c5a13] bg-[#3d7a1c] text-white' : 'border-[#EA4335] bg-[#fdeae5] text-[#a32d23]'}`} />
              {isReviewing && !ok && <span className={`${tile} border-[#2c5a13] bg-[#3d7a1c] text-white`}>{v}</span>}
            </span>
          )
        })}
        {BACK.given.map((v) => <span key={v} className={`${tile} border-slate-300 bg-slate-50 text-slate-900`}>{v}</span>)}
      </div>
    </div>
  )
}

const KINDS = ['finite', 'infinite']
/** Six sequences, each with the two words beside it. Saved as two boxes: { finite: [ids], infinite: [ids] }. */
export function Sort({ value, onChange, isReviewing, lang }) {
  const { bank, targets, correctSets } = questions.find((q) => q.id === 'q7_sort')
  const boxOf = (id) => KINDS.find((k) => value?.[k]?.includes(id))
  const put = (id, kind) => {
    const now = Object.fromEntries(KINDS.map((k) => [k, (value?.[k] || []).filter((x) => x !== id)]))
    onChange({ ...now, [kind]: [...now[kind], id] })
  }
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-2 lg:gap-1.5 short:!grid short:!max-w-4xl short:!grid-cols-2 short:!gap-1.5" dir={lang === 'he' ? 'rtl' : undefined}>
      {bank.map((x) => (
        <div key={x.id} className="flex items-center justify-between gap-2 rounded-2xl border-2 border-slate-200 bg-slate-50 py-1 pe-1 ps-3 dark:border-slate-700 dark:bg-slate-900 sm:ps-5">
          <span className="min-w-0 flex-1 text-base font-black leading-tight text-slate-900 dark:text-white sm:text-xl short:!text-base">{t(lang, x.text, x.textFr, x.textHe)}</span>
          {KINDS.map((k) => {
            const on = boxOf(x.id) === k
            const right = correctSets[k].includes(x.id)
            const w = targets.find((z) => z.id === k)
            const look = isReviewing ? (right ? 'border-[#2c5a13] bg-[#3d7a1c] text-white' : on ? 'border-[#EA4335] bg-[#fdeae5] text-[#a32d23]' : 'border-transparent text-slate-400') : on ? 'border-[#099adf] bg-[#099adf] text-white' : 'border-slate-300 bg-white text-slate-700 hover:border-[#1cb0f6]'
            return (
              <button key={k} type="button" data-sort={`${x.id}-${k}`} onClick={() => put(x.id, k)} disabled={isReviewing} aria-pressed={on}
                className={`flex h-11 w-[5.2rem] shrink-0 items-center justify-center gap-1 rounded-xl border-[3px] text-[15px] font-black lowercase transition-colors sm:w-32 sm:text-lg short:!w-[4.9rem] short:!text-sm ${look}`}>
                {isReviewing && on && <span className={lang === 'he' ? 'hidden sm:block short:!hidden' : ''}>{right ? <Check className="h-4 w-4" strokeWidth={4} /> : <X className="h-4 w-4" strokeWidth={4} />}</span>}{t(lang, w.title, w.titleFr, w.titleHe)}
              </button>
            )
          })}
        </div>
      ))}
    </div>
  )
}

const Block = ({ op, hue }) => (
  <span className="relative flex h-12 w-16 items-center justify-center rounded-xl border-[3px] border-slate-900 text-xl font-black text-white sm:h-16 sm:w-24 sm:text-3xl short:!h-10 short:!w-16 short:!text-lg" style={{ background: hue }}>
    <span className="absolute -top-[9px] h-[7px] w-1/2 rounded-t bg-slate-500" />{sign(op)}
  </span>
)
const Way = () => <svg viewBox="0 0 34 20" className="h-3 w-auto shrink-0 text-slate-500 sm:h-4" aria-hidden="true"><path d="M2 10H30M22 3L31 10L22 17" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
/** Four machines: which one makes 3, 8, 18, 38? */
export function Machines({ value, onChange, isReviewing, lang }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 short:!grid-cols-2 short:!gap-2" dir="ltr">
      {QUIZ_MACHINES.map((m) => {
        const on = value === m.id
        const right = machineRight(m.id)
        const look = isReviewing ? (right ? 'border-[#3d7a1c]' : on ? 'border-[#EA4335]' : 'border-slate-200 opacity-50') : on ? 'border-[#099adf] ring-4 ring-[#bde7fb]' : 'border-slate-300 hover:border-[#1cb0f6]'
        return (
          <button key={m.id} type="button" onClick={() => onChange(m.id)} disabled={isReviewing} aria-pressed={on} aria-label={t(lang, `Machine ${m.id}`, `Machine ${m.id}`, `מכונה ${m.id}`)}
            className={`flex items-center justify-center gap-2 rounded-2xl border-[4px] border-b-[7px] bg-slate-50 px-3 py-3.5 transition-all sm:gap-3 sm:py-5 short:!py-2 ${look}`}>
            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-lg font-black text-white ${isReviewing && right ? 'bg-[#3d7a1c]' : isReviewing && on ? 'bg-[#EA4335]' : on ? 'bg-[#099adf]' : 'bg-slate-700'}`}>{isReviewing && right ? <Check className="h-5 w-5" strokeWidth={4} /> : isReviewing && on ? <X className="h-5 w-5" strokeWidth={4} /> : m.id}</span>
            <Way /><Block op={m.ops[0]} hue={HUE[0]} /><Way /><Block op={m.ops[1]} hue={HUE[1]} /><Way />
          </button>
        )
      })}
    </div>
  )
}
