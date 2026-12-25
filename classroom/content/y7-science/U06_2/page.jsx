// content/y7-science/U06_2/page.jsx
// The parts of a full-page photo slide (slides.js gives these `layout: ['game']`,
// an array, so the clicker still turns the page), and Photo and Photos: pictures that
// fill the whole frame of an ordinary slide, with no white border round them.
import { useRef } from 'react'
import { Check, RotateCcw } from 'lucide-react'
import { useSlideButton } from '../../../src/lib/deckControls.js'
import { Answer } from '../../../src/components/Answers.jsx'
import { t } from './words.js'
import { SHADOW } from './look.js'

export function Page({ photo, alt, at = '50% 50%', shade = 'bg-gradient-to-b from-black/65 via-transparent to-black/55', className = 'bg-black', children }) {
  return (
    <div dir="ltr" className={`relative min-h-0 flex-1 select-none overflow-hidden ${className}`}>
      {photo && <img src={photo} alt={alt} draggable={false} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: at }} />}
      {photo && <div className={`absolute inset-0 ${shade}`} />}
      {children}
    </div>
  )
}

// `still`: it takes its own room at the top of a column, instead of lying on the picture.
export function Heading({ lang, eyebrow, title, still = false, children }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  return (
    // on the left in every language: the clock, the answers and the deck's own buttons are on the right
    <div dir={rtl} className={`pointer-events-none z-10 ${still ? 'relative shrink-0 px-[3.4%] pb-[1%] pt-[2%]' : 'absolute left-[3.4%] top-[4%] max-w-[74%]'}`}>
      <div className="font-black uppercase tracking-[0.18em] text-white/90 text-[clamp(0.7rem,1.3vw,1.6rem)] short:!text-[0.65rem]" style={SHADOW}>{eyebrow}</div>
      <h2 className="mt-[0.6vh] font-black leading-[1] tracking-tight text-white text-[clamp(2rem,5vw,6.4rem)] short:!text-[2rem]" style={SHADOW}>{title}</h2>
      {children}
    </div>
  )
}

export function Card({ lang, children, big, className = '' }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  return (
    <div dir={rtl} className={`rounded-3xl bg-white/95 px-[2vw] py-[1.5vh] text-start font-black leading-snug text-slate-900 shadow-2xl short:!rounded-xl short:!py-1.5 ${big ? 'text-[clamp(1.2rem,2.6vw,3.2rem)]' : 'text-[clamp(1.05rem,2.1vw,2.6rem)]'} short:!text-lg ${className}`}>
      {children}
    </div>
  )
}

/**
 * Again: a small round button that is always there, always in the same corner. With nothing
 * to do again it is faint and does nothing, so the button beside it never moves.
 */
export function Again({ onClick, lang, disabled = false, dark = false }) {
  const ref = useRef(null)
  useSlideButton(ref, () => { if (!disabled) onClick() })
  const words = t(lang, 'Start again', 'Recommencer', 'מהתחלה')
  return (
    <button type="button" onClick={onClick} disabled={disabled} title={words}
      className={`flex aspect-square w-[clamp(2.6rem,min(4vw,7.4vh),4.6rem)] shrink-0 items-center justify-center rounded-full border-2 transition-opacity disabled:opacity-25 ${dark ? 'border-white/60 bg-black/55 text-white hover:bg-black/80' : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-500 dark:bg-slate-700 dark:text-slate-100'}`}>
      <span ref={ref} className="sr-only">{words}</span>
      <RotateCcw className="h-[46%] w-[46%]" strokeWidth={3} aria-hidden="true" />
    </button>
  )
}

/** The bottom row of a full-page slide: words on the left; the button to press next, then Again, on the right. */
export function Foot({ children, button, again }) {
  return (
    <div className="absolute inset-x-[3.4%] bottom-[3.6%] z-10 flex items-end justify-between gap-4 short:!bottom-2 max-sm:flex-col max-sm:items-stretch max-sm:gap-2">
      <div className="min-w-0 max-w-[66%] max-sm:max-w-full">{children}</div>
      <div className="flex shrink-0 items-center justify-end gap-3">{button}{again}</div>
    </div>
  )
}

/** A question and, right under it, the slot its answer lands in. `narrow` keeps to the left third of the page, `mid` to the left half. */
export function Ask({ question, open, onToggle, why, label, lang, narrow = false, mid = false, children }) {
  return (
    <div className={`flex max-w-full flex-col gap-[clamp(0.25rem,1vh,0.7rem)] ${narrow ? 'w-[30vw]' : mid ? 'w-[51vw]' : 'w-[62vw]'} max-sm:!w-full`}>
      <Card lang={lang}>{question}</Card>
      <Answer open={open} onToggle={onToggle} why={why} label={label} lang={lang} big small={narrow}>{children}</Answer>
    </div>
  )
}

/**
 * The bottom row of an ordinary slide's activity: the question, then beside it one place that
 * holds the button to press next and, later, the answer; then Again. Nothing in it moves.
 * `good` turns the question green: what the class said has just happened. `tall` makes room
 * for an answer of three lines.
 */
export function Bar({ prompt, good = false, tall = false, again, big, lang, children }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  return (
    <div className={`grid ${tall ? (big ? 'h-[clamp(3.8rem,14vh,9rem)]' : 'h-[clamp(3.4rem,11vh,6rem)]') : 'h-[clamp(3.2rem,11.4vh,7.6rem)]'} shrink-0 grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-stretch gap-3 short:!h-14 max-sm:!h-auto max-sm:grid-cols-[minmax(0,1fr)_auto]`}>
      <div dir={rtl} data-card className={`flex items-center justify-center gap-[0.4em] text-balance rounded-2xl px-4 py-1 text-center font-black leading-[1.15] max-sm:col-span-2 max-sm:min-h-[3.4rem] ${good ? 'bg-[#3d7a1c] text-white' : 'bg-[#e3f3f7] text-[#00566b]'} ${big ? 'text-[clamp(1.05rem,min(2vw,3.6vh),2.5rem)]' : 'text-[clamp(1rem,min(1.8vw,2.9vh),1.6rem)]'} short:!text-base`}>
        {good && <Check className="h-[1.1em] w-[1.1em] shrink-0" strokeWidth={4} aria-hidden="true" />}
        <span>{prompt}</span>
      </div>
      <div className="flex min-w-0 items-stretch justify-center max-sm:min-h-[3.4rem] [&>button]:!h-full [&>button]:min-h-0 [&>button]:w-full [&>button]:justify-center [&>button]:!py-0 [&>button]:text-[clamp(1rem,min(1.7vw,3vh),2.1rem)]">{children}</div>
      <div className="flex items-center">{again}</div>
    </div>
  )
}

/** Fill the whole picture frame of a split or compare slide with a photo. */
export function Photo({ src, alt, at = '50% 50%', label, lang = 'en', isDisplayMode: big = false }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  return (
    <div className="absolute inset-0">
      <img src={src} alt={t(lang, ...alt)} draggable={false} className="h-full w-full object-cover" style={{ objectPosition: at }} />
      {label && <Label big={big} rtl={rtl}>{t(lang, ...label)}</Label>}
    </div>
  )
}

function Label({ children, big, rtl }) {
  return (
    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/55 to-transparent px-[4%] pb-[3%] pt-[9%] text-center">
      <span dir={rtl} className={`font-black text-white ${big ? 'text-[clamp(1.1rem,2.1vw,2.6rem)]' : 'text-xl'} short:!text-base`} style={SHADOW}>{children}</span>
    </div>
  )
}

/** Two or four photos that fill the frame together, each with its name on it. */
export function Photos({ list, columns = 2, lang = 'en', isDisplayMode: big = false }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  return (
    <div className="absolute inset-0 grid gap-1.5" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, gridAutoRows: 'minmax(0, 1fr)' }}>
      {list.map((p) => (
        <div key={p.src} className="relative min-h-0 overflow-hidden">
          <img src={p.src} alt={t(lang, ...p.label)} draggable={false} className="h-full w-full object-cover" style={{ objectPosition: p.at }} />
          <Label big={big} rtl={rtl}>{t(lang, ...p.label)}</Label>
        </div>
      ))}
    </div>
  )
}
