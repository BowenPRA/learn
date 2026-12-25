// src/components/Answers.jsx
// ANSWERS THAT APPEAR WHERE THE QUESTION IS (Mr Bowen, 25 December 2026: the old answer box
// was "a tiny little answer off on the left"). Three pieces, for widgets:
//
//   <Answer>   a dashed green slot under the question. Press it: the answer fills it, white on
//              green, the biggest words on the slide, with the reason smaller underneath
//   <Blank>    the same slot inside a sentence: "[The push] travels to your ear."
//   <Choice>   one of several choices. The right one turns green and grows, the others fade
//
// Green means "this is the answer" and is used for nothing else on the slide. A slot is as big
// closed as it is open, so nothing jumps. Pressing an open answer hides it again. Each one is a
// button on Mr Bowen's phone too. The logic of choices is useChoice in lib/answers.js.
//
// These sit beside the older `reveal` box (layouts/primitives.jsx), which every other lesson
// still uses. First used in Science 6.1 (content/y7-science/U06_1).
import { useRef } from 'react'
import { Check, X } from 'lucide-react'
import { useSlideButton } from '../lib/deckControls.js'
import { tr } from '../lib/lang.js'

const show = (lang) => tr(lang, 'Show the answer', 'Hiện đáp án', 'Voir la réponse', 'הצגת התשובה')
const hide = (lang) => tr(lang, 'Hide the answer', 'Ẩn đáp án', 'Cacher la réponse', 'הסתרת התשובה')

const CLOSED = 'border-dashed border-[#3d7a1c] bg-[#eaf5e1] text-[#2c5a13] hover:bg-[#dcefcd] dark:bg-[#1d3312] dark:text-[#c4e8a8] dark:border-[#7dbb52]'
const OPEN = 'border-solid border-[#2c5a13] bg-[#3d7a1c] text-white'

/**
 * `children` the answer, `why` the reason (optional), `label` what the closed slot says
 * (default "Show the answer"), `phone` its name on the phone when several share a slide,
 * `small` for a long answer in a slot that sits beside its question.
 */
export function Answer({ open, onToggle, children, why, label, phone, lang = 'en', big = false, small = false, className = '' }) {
  const ref = useRef(null)
  useSlideButton(ref, onToggle)
  const rtl = lang === 'he' ? 'rtl' : undefined
  const words = label ?? show(lang)
  return (
    <button type="button" data-card onClick={onToggle} aria-expanded={open} dir={rtl}
      className={`grid w-full shrink-0 place-items-center rounded-2xl border-[4px] px-[clamp(0.6rem,1.4vw,1.8rem)] py-[clamp(0.25rem,0.9vh,0.9rem)] text-center font-black leading-[1.12] transition-colors duration-200 ${open ? OPEN : CLOSED} ${className}`}>
      <span ref={ref} className="sr-only">{`${open ? hide(lang) : phone ?? words}`}</span>
      <span className={`col-start-1 row-start-1 flex items-center justify-center gap-[0.45em] ${small ? (big ? 'text-[clamp(1.15rem,min(2.2vw,3.9vh),2.8rem)]' : 'text-[clamp(1rem,min(1.9vw,3vh),1.7rem)]') : big ? 'text-[clamp(1.5rem,min(3.1vw,5.5vh),3.9rem)]' : 'text-[clamp(1.1rem,min(2.6vw,4vh),2.4rem)]'} short:!text-xl ${open ? 'animate-in fade-in zoom-in-75 duration-300' : 'invisible'}`}>
        <Check className="h-[1.05em] w-[1.05em] shrink-0" strokeWidth={4} aria-hidden="true" />
        <span>
          <span className="block">{children}</span>
          {why && <span className={`mt-[0.2em] block font-bold leading-[1.2] ${small ? 'text-[0.76em]' : 'text-[0.62em]'}`}>{why}</span>}
        </span>
      </span>
      {!open && (
        <span aria-hidden="true" className={`col-start-1 row-start-1 flex items-center gap-[0.5em] ${big ? 'text-[clamp(1.05rem,1.8vw,2.2rem)]' : 'text-[clamp(1rem,1.7vw,1.5rem)]'} short:!text-base`}>
          <span className="text-[1.5em] leading-none">?</span>{words && <span>{words}</span>}
        </span>
      )}
    </button>
  )
}

/** A missing word in a sentence. The sentence sets the size. `phone` names it on the phone. */
export function Blank({ open, onToggle, children, phone, lang = 'en' }) {
  const ref = useRef(null)
  useSlideButton(ref, onToggle)
  return (
    <button type="button" data-card onClick={onToggle} aria-expanded={open}
      className={`mx-[0.1em] inline-grid place-items-center rounded-[0.25em] border-[4px] px-[0.35em] py-[0.02em] align-baseline font-black transition-colors duration-200 ${open ? OPEN : CLOSED}`}>
      <span ref={ref} className="sr-only">{open ? hide(lang) : phone ?? show(lang)}</span>
      <span className={`col-start-1 row-start-1 ${open ? 'animate-in fade-in zoom-in-75 duration-300' : 'invisible'}`}>{children}</span>
      {!open && <span aria-hidden="true" className="col-start-1 row-start-1">?</span>}
    </button>
  )
}

// White in dark mode too: what is drawn in a choice has dark outlines.
const LOOK = {
  idle: 'border-slate-300 bg-white text-slate-900 hover:border-slate-500',
  wrong: 'border-slate-200 bg-white text-slate-900 opacity-40',
  faded: 'border-slate-200 bg-white text-slate-900 opacity-25',
  right: 'z-10 scale-[1.04] border-[#3d7a1c] bg-[#eaf5e1] text-[#2c5a13] shadow-xl',
}

/** One choice: `state` from useChoice, `letter` its badge. What is drawn in it can use currentColor. */
export function Choice({ state = 'idle', letter, onClick, children, big = false, className = '' }) {
  const Tag = onClick ? 'button' : 'div'
  return (
    <Tag {...(onClick ? { type: 'button', onClick } : {})} data-card data-state={state}
      className={`relative min-h-0 min-w-0 rounded-2xl border-[5px] text-start font-black transition-all duration-300 ${LOOK[state]} ${className}`}>
      <span className={`absolute start-[clamp(0.4rem,0.9vw,1.1rem)] top-[clamp(0.3rem,0.8vw,1rem)] z-10 flex aspect-square w-[1.65em] items-center justify-center rounded-full text-white ${big ? 'text-[clamp(1.1rem,2.1vw,2.7rem)]' : 'text-[clamp(1rem,1.8vw,1.6rem)]'} short:!text-base ${state === 'right' ? 'bg-[#3d7a1c]' : 'bg-slate-700'}`}>
        {state === 'right' ? <Check className="h-[1.1em] w-[1.1em]" strokeWidth={4} /> : state === 'wrong' ? <X className="h-[1.1em] w-[1.1em]" strokeWidth={4} /> : letter}
      </span>
      {children}
    </Tag>
  )
}
