// content/y7-science/U06_1/steps.jsx
// THE BUTTONS UNDER A WIDGET, as on slide 3: every button is there from the start, in one
// place, with one set of words. Orange is the one to press next, green gives the answer.
//
//   <Steps steps={[{ icon, label, onClick, next, answer, off }]} />   3, 4 or 5 in a row
//   <Line>    one line of words above them; `answer` turns it into the green answer. It
//             keeps its height, so nothing under it moves
import { useRef } from 'react'
import { Check } from 'lucide-react'
import { useSlideButton } from '../../../src/lib/deckControls.js'

const COLS = { 3: 'grid-cols-3', 4: 'grid-cols-2 sm:grid-cols-4', 5: 'grid-cols-3 sm:grid-cols-5' }
const TONE = {
  plain: 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 dark:hover:bg-slate-600',
  next: 'border-[#a04a0e] bg-[#c25e12] text-white hover:bg-[#d06816]',
  answer: 'border-[#3d7a1c] bg-white text-[#2c5a13] hover:bg-[#eaf5e1] dark:bg-slate-700 dark:text-[#c4e8a8]',
  answerNext: 'border-[#2c5a13] bg-[#3d7a1c] text-white hover:bg-[#478c22]',
}

function Step({ icon: Icon, label, onClick, next, answer, off, rtl, big }) {
  const ref = useRef(null)
  useSlideButton(ref, onClick)
  return (
    <button ref={ref} type="button" onClick={onClick} disabled={off}
      className={`flex min-w-0 items-center justify-center gap-[0.55em] rounded-xl border-2 border-b-[5px] px-2 font-black uppercase leading-[1.1] tracking-wide transition-colors active:translate-y-[2px] active:border-b-2 disabled:pointer-events-none disabled:opacity-35 ${big ? 'min-h-[clamp(2.9rem,7.4vh,5.2rem)] text-[clamp(0.72rem,1.22vw,1.5rem)]' : 'min-h-[3rem] text-[clamp(0.68rem,1.02vw,1rem)]'} short:!min-h-[2.4rem] short:!text-[0.7rem] ${TONE[next ? (answer ? 'answerNext' : 'next') : answer ? 'answer' : 'plain']}`}>
      <Icon className="h-[1.35em] w-[1.35em] shrink-0" strokeWidth={3} />
      <span dir={rtl} className="text-balance">{label}</span>
    </button>
  )
}

export function Steps({ steps, lang = 'en', big = false }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  return (
    <div className={`mx-auto grid w-full shrink-0 gap-[clamp(0.4rem,1vw,1.1rem)] ${COLS[steps.length]} ${steps.length === 3 ? 'max-w-[78%] max-sm:max-w-full' : ''}`}>
      {steps.map((s, i) => <Step key={i} {...s} rtl={rtl} big={big} />)}
    </div>
  )
}

export function Line({ children, answer = false, lang = 'en', big = false, id }) {
  return (
    <div className={`flex shrink-0 items-center justify-center ${big ? 'min-h-[clamp(2.4rem,7.6vh,5.4rem)]' : 'min-h-[2.9rem]'} short:!min-h-[2rem]`}>
      {children && (
        <span key={id} dir={lang === 'he' ? 'rtl' : undefined}
          className={`flex animate-in items-center gap-[0.4em] text-balance text-center font-black leading-[1.15] duration-300 fade-in ${answer ? 'rounded-xl bg-[#3d7a1c] px-[0.8em] py-[0.28em] text-white zoom-in-75' : 'text-slate-900 dark:text-white'} ${big ? 'text-[clamp(1.05rem,min(2.3vw,4.1vh),2.9rem)]' : 'text-[clamp(1rem,1.9vw,1.55rem)]'} short:!text-base`}>
          {answer && <Check className="h-[1em] w-[1em] shrink-0" strokeWidth={4} aria-hidden="true" />}
          <span>{children}</span>
        </span>
      )}
    </div>
  )
}
