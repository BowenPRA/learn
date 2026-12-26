// The quiz questions of 9.1 that are answered on a picture (the quiz's `own` type,
// tasks/Assessment.jsx): the buttons of a lift, a price board, and four number machines.
// Each gets { value, onChange, isReviewing, lang }.
import { Check, X } from 'lucide-react'
import { t } from '../../../components/scenes/kit.js'
import { LIFT, PRICES, QUIZ_MACHINES, machineRight, sign } from '../../../utils/sequenceMarks.js'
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
    <div className="mx-auto w-full max-w-xl rounded-3xl border-[5px] border-slate-400 bg-gradient-to-br from-slate-300 to-slate-400 p-3 shadow-inner sm:p-5" dir="ltr">
      <div className="mx-auto mb-3 flex h-12 w-40 items-center justify-center rounded-lg bg-black font-mono text-3xl font-black tabular-nums text-[#ffb020] short:!h-9 short:!text-xl">▲ {LIFT.given[LIFT.given.length - 1]}</div>
      <div className="grid grid-cols-6 gap-2 sm:gap-3">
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
              className={`mx-auto flex aspect-square w-full max-w-[4.2rem] items-center justify-center rounded-full border-[4px] text-lg font-black tabular-nums transition-colors sm:text-2xl short:!max-w-[2.9rem] short:!text-base ${look}`}>{v}</button>
          )
        })}
      </div>
    </div>
  )
}

const Glass = () => <svg viewBox="0 0 22 34" className="h-7 w-auto sm:h-10 short:!h-6" aria-hidden="true"><path d="M3 9H19L16.5 32H5.5Z" fill="#d6e26a" stroke="#ffffff" strokeWidth="2.2" strokeLinejoin="round" /><path d="M12 13L16 1h4" fill="none" stroke="#ff8f7f" strokeWidth="2.4" strokeLinecap="round" /></svg>
/** A juice stand's price board: every glass costs the same, one price is wrong. */
export function PriceBoard({ value, onChange, isReviewing, lang }) {
  return (
    <div className="mx-auto w-full max-w-xl rounded-2xl border-[10px] border-[#8a5a34] bg-[#22352c] px-3 py-3 sm:px-6 sm:py-4" dir="ltr">
      <div className="mb-1 text-center text-lg font-black tracking-wide text-[#f4f1d8] sm:text-2xl short:!text-base" lang="vi">Nước mía</div>
      {PRICES.list.map((v, i) => {
        const id = `p${i}`
        const on = value === id
        const right = i === PRICES.wrong
        const look = isReviewing ? (right ? 'border-[#7bdc3a] bg-[#3d7a1c] text-white' : on ? 'border-[#EA4335] bg-[#fdeae5] text-[#a32d23]' : 'border-transparent text-[#f4f1d8] opacity-60') : on ? 'border-[#7fd0f5] bg-[#d9f1fd] text-[#075985]' : 'border-[#5f7a6b] text-[#f4f1d8] hover:border-[#1cb0f6]'
        return (
          <div key={id} className="flex items-center justify-between gap-2 border-b-2 border-dashed border-white/20 py-1.5 last:border-0 short:!py-0.5">
            <span className="flex gap-1">{Array.from({ length: i + 1 }, (_, k) => <Glass key={k} />)}</span>
            <button type="button" data-price={i} onClick={() => onChange(id)} disabled={isReviewing} aria-pressed={on} aria-label={t(lang, `${i + 1} glasses: ${v}\u00a0000 đồng`, `${i + 1} verres : ${v}\u00a0000 đồng`, `${i + 1} כוסות: ${v}\u00a0000 đồng`)}
              className={`flex items-center gap-2 rounded-xl border-[3px] px-3 py-1 text-lg font-black tabular-nums transition-colors sm:px-5 sm:text-2xl short:!text-base ${look}`}>
              {isReviewing && right && <Check className="h-5 w-5" strokeWidth={4} />}{isReviewing && on && !right && <X className="h-5 w-5" strokeWidth={4} />}
              {`${v}\u00a0000 đ`}
            </button>
          </div>
        )
      })}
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
