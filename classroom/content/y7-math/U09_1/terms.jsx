// content/y7-math/U09_1/terms.jsx
// HOW A MATHS ANSWER APPEARS WHERE THE QUESTION IS (26 December 2026): the six points of
// Science 6.1, used for numbers. Later maths lessons can copy these.
//
//   <Terms>    a row of numbers in big tiles. A missing number is a dashed green slot in the
//              row: press it and the number lands in its own place. The arrows between the tiles
//              carry the rule: hidden, asked, given (orange), or the answer (green)
//   <Working>  a calculation of several steps, one line for each term and one press for each
//              box. A green answer drops down and becomes the first number of the next line
//
// Three rules the row and the working keep, for later lessons to copy:
//   why        a row says WHY as well as what: when the rule opens, it lands on the arrows too
//   given      a number the class was given stays black, even when it lands in a slot (`given`)
//   working    a number on the way to the answer is pale; only a term is solid green (`soft`)
//
//   <Stage>    a white space that measures itself: size(w, h) gives a font size as a share of
//              its width and of its height, so a row always fits, on any screen
//
// Green is the answer and nothing else (the colours of src/components/Answers.jsx). A slot is
// as big closed as it is open. Pressing an open one closes it. Every slot is also a button on
// Mr Bowen's phone. Everything here runs left to right in Hebrew too, as sequences do.
import { useRef } from 'react'
import { useSlideButton } from '../../../src/lib/deckControls.js'
import { ANSWER } from '../../../src/lib/answers.js'
import { apply, show, t } from './words.js'
import { rowWidth } from './size.js'

const CLOSED = 'border-dashed border-[#3d7a1c] bg-[#eaf5e1] text-[#2c5a13] hover:bg-[#dcefcd]'
const OPEN = 'border-solid border-[#2c5a13] bg-[#3d7a1c] text-white'
const SOFT = 'border-solid border-[#3d7a1c] bg-white text-[#2c5a13]'
const PLAIN = 'border-solid border-[#c5d0d9] bg-white text-slate-900'
const LIT = 'border-solid border-[#c25e12] bg-[#fdf1e6] text-slate-900'
const GIVEN = '#c25e12'

/** A white space for a widget's drawing. Its size is what size() measures. */
export function Stage({ children, className = '', flex = 1, plain = false }) {
  return (
    <div className={`relative min-h-0 w-full rounded-2xl ${plain ? '' : 'dark:bg-white'}`} style={{ flex, containerType: 'size' }}>
      <div className={`absolute inset-0 flex flex-col items-center justify-center ${className}`}>{children}</div>
    </div>
  )
}

/**
 * A number in its tile, or the slot it lands in. Options, all off unless a lesson asks:
 *   given    the slot opens black on white. Use it for a number the question already gave, when
 *            the class must still write it (the first of "the first three terms", slide 13)
 *   soft     the slot opens green on white. Use it for a number on the way to the answer, so that
 *            nobody takes it for the answer (12 in 4 × 3 − 2 = 12 − 2 = 10, slide 11)
 *   answer   not a slot, only its green look. Use it inside something that is pressed itself, such
 *            as a vote card, where a second button cannot go (14 on slide 10)
 */
export function Tile({ v, slot = false, open = true, onToggle, phone, lang, lit = false, small = false, given = false, soft = false, answer = false, style }) {
  const ref = useRef(null)
  useSlideButton(ref, slot && onToggle ? onToggle : undefined)
  const look = `absolute flex items-center justify-center rounded-[0.24em] border-[max(3px,0.055em)] font-black leading-none tabular-nums transition-colors duration-200`
  if (!slot) return <span className={`${look} ${answer ? OPEN : lit ? LIT : PLAIN} ${small ? '!border-transparent !bg-slate-100 !text-slate-500' : ''}`} style={style}>{v}</span>
  return (
    <button type="button" data-card onClick={onToggle} aria-expanded={open} className={`${look} ${!open ? CLOSED : given ? PLAIN : soft ? SOFT : OPEN}`} style={style}>
      <span ref={ref} className="sr-only">{open ? t(lang, 'Hide', 'Cacher', 'הסתרה') : phone ?? t(lang, 'Show the number', 'Voir le nombre', 'הצגת המספר')}</span>
      {open ? <span className="animate-in fade-in zoom-in-50 duration-300">{v}</span> : <span aria-hidden="true">?</span>}
    </button>
  )
}

/** A curved arrow from the middle of one tile to the middle of the next, with the rule over it. `step` in em. */
function Arrow({ step, text, state = 'given', back = false, colour, low = false }) {
  if (state === 'off') return null
  const c = colour ?? (state === 'answer' ? ANSWER : state === 'ask' ? '#64748b' : GIVEN)
  const W = step * 100
  const a = 26, b = W - 26
  // the head points down into the tile the arrow goes to
  const [x, k] = back ? [a, 1] : [b, -1]
  return (
    <>
      <span className={`absolute inset-x-0 top-0 text-center font-black leading-none ${state === 'answer' ? 'animate-in fade-in zoom-in-50 duration-300' : ''}`} style={{ fontSize: low ? '0.45em' : '0.56em', color: c }}>{state === 'ask' ? '?' : text}</span>
      <svg viewBox={low ? `0 0 ${W} 30` : `0 0 ${W} 52`} className="absolute inset-x-0 bottom-0 w-full overflow-visible" style={{ height: low ? '0.3em' : '0.52em' }} aria-hidden="true">
        <path d={low ? `M ${a} 27 C ${a + W * 0.14} -4 ${b - W * 0.14} -4 ${b} 23` : `M ${a} 48 C ${a + W * 0.14} -6 ${b - W * 0.14} -6 ${b} 44`} fill="none" stroke={c} strokeWidth="6.5" strokeLinecap="round" />
        <path d={low ? `M ${x + k * 17} 11 L ${x} 28 L ${x - k * 5} 6` : `M ${x + k * 19} 27 L ${x} 49 L ${x - k * 9} 22`} fill="none" stroke={c} strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </>
  )
}

/**
 * `items` [{ v, slot, open, onToggle, phone, lit, small, given, soft, answer, label }]; `arrows` one fewer:
 * [{ text, state: 'off' | 'ask' | 'given' | 'answer', back, colour }]. Sizes are in em: set the
 * font size on `style` (Stage and size()).
 * `low`: flatter tiles and arrows, 2.05 em tall in place of 2.54. Use it when several rows share one
 * slide and each must show its rule on the arrows (slide 7). One row on a slide does not need it.
 */
export function Terms({ items, arrows, wide = 2.2, gap = 0.5, labels = false, dots = false, low = false, lang = 'en', style, className = '' }) {
  const step = wide + gap
  const top = !arrows ? 0 : low ? 0.81 : 1.12
  const TALL = low ? 1.24 : 1.42
  return (
    <div dir="ltr" className={`relative shrink-0 select-none ${className}`} style={{ width: `${rowWidth(items.length, wide, gap) + (dots ? 1.1 : 0)}em`, height: `${top + TALL + (labels ? 0.72 : 0)}em`, ...style }}>
      {arrows?.map((a, i) => (
        <span key={`a${i}`} className="absolute" style={{ left: `${i * step + wide / 2}em`, top: 0, width: `${step}em`, height: `${top - 0.06}em` }}><Arrow step={step} low={low} {...a} /></span>
      ))}
      {items.map((it, i) => (
        <Tile key={i} {...it} lang={lang} style={{ left: `${i * step + (it.small ? wide * 0.12 : 0)}em`, top: `${top + (it.small ? TALL * 0.12 : 0)}em`, width: `${wide * (it.small ? 0.76 : 1)}em`, height: `${TALL * (it.small ? 0.76 : 1)}em` }} />
      ))}
      {dots && <span className="absolute font-black leading-none text-slate-900" style={{ left: `${items.length * step - gap + 0.28}em`, top: `${top + TALL * 0.36}em` }}>…</span>}
      {labels && items.map((it, i) => it.label && (
        <span key={`l${i}`} dir={lang === 'he' ? 'rtl' : undefined} className="absolute whitespace-nowrap text-center font-black leading-none text-slate-600" style={{ left: `calc(${i * step + wide / 2}em - 5em)`, width: '10em', top: `${top + TALL + 0.2}em` }}><span className="block" style={{ fontSize: '0.46em' }}>{it.label}</span></span>
      ))}
    </div>
  )
}

/**
 * Several steps. `first` and `ops` [['×', 3], ['−', 2]] make the numbers; `count` terms in all.
 * `done` boxes are open, counted from the top; press a box to open everything up to it, press
 * an open one to close it and what follows. `colours` one for each operation, the same as the
 * words of the rule. The last column, read downwards, is the sequence.
 * `soft`: the numbers on the way open pale, so that only the terms are solid green. `column`: a word
 * over the last column, on a pale band that runs behind it. Use both whenever the answer is the
 * column of terms, which is every rule of two steps (slide 11).
 */
export function Working({ first, ops, count, done, onDone, colours, names, soft = false, column, lang = 'en', style }) {
  const per = ops.length
  const rows = [{ start: null, steps: [], end: first }]
  for (let i = 1; i < count; i++) {
    const start = rows[i - 1].end
    const steps = []
    ops.reduce((v, [op, n]) => { const r = apply(v, op, n); steps.push(r); return r }, start)
    rows.push({ start, steps, end: steps[per - 1] })
  }
  const press = (i) => onDone(i < done ? i : i + 1)
  // where things stand, in em
  const X = { name: 0, start: 3.3, sum: 4.75, eq: 9.0, mid: 9.95, rest: 11.95, eq2: column ? 13.95 : 14.1, end: 15.05 }
  const ROW = 1.86, TALL = 1.36
  const over = column ? 0.74 : 0 // room for the word over the last column
  const at = (x, y, w, h = TALL) => ({ position: 'absolute', left: `${x}em`, top: `${y}em`, width: w ? `${w}em` : undefined, height: `${h}em` })
  const sign = ([op, n], i) => <span key={i} style={{ color: colours[i] }}>{` ${op} ${n}`}</span>
  return (
    <div dir="ltr" className="relative shrink-0 select-none whitespace-pre font-black tabular-nums leading-none text-slate-900" style={{ width: column ? '17.7em' : '17.5em', height: `${over + ROW * (count - 1) + TALL + (column ? 0.18 : 0)}em`, ...style }}>
      {column && (
        <span className="absolute inset-y-0 right-0 rounded-[0.3em] bg-[#e3edf7] text-center text-[#1a5fa8]" style={{ width: '2.9em' }}>
          <span dir={lang === 'he' ? 'rtl' : undefined} className="block" style={{ fontSize: '0.5em', lineHeight: 1.52 }}>{column}</span>
        </span>
      )}
      {/* the first number is given, so it drops in black; after that an answer drops, in green */}
      <style>{`
        @keyframes u091-first { 0%, 20% { transform: translate(${X.end + 0.4 - X.start}em, -${ROW}em) } 100% { transform: none } }
        @keyframes u091-drop { 0%, 20% { transform: translate(${X.end + 0.4 - X.start}em, -${ROW}em); color: #fff; background: #3d7a1c } 85% { color: #fff; background: #3d7a1c } 100% { transform: none } }
      `}</style>
      {rows.map((r, i) => {
        const y = over + i * ROW
        const base = (i - 1) * per
        const live = i === 0 || done >= base
        return (
          <div key={i}>
            <span dir={lang === 'he' ? 'rtl' : undefined} className="flex items-center" style={{ ...at(X.name, y, 3.05), opacity: live ? 1 : 0.35 }}><span className="w-full whitespace-nowrap text-start text-slate-600" style={{ fontSize: '0.54em' }}>{names[i]}</span></span>
            {i === 0 && <Tile v={show(first)} style={at(X.end, y, 2.4)} />}
            {i > 0 && live && (
              <>
                <span key={`s${done >= base}`} className="flex items-center justify-end rounded-[0.24em]" style={{ ...at(X.start - 0.1, y, 1.5), animation: `${i === 1 ? 'u091-first' : 'u091-drop'} 1.05s cubic-bezier(.4,0,.2,1)` }}>{show(r.start)}</span>
                <span className="flex items-center" style={at(X.sum, y)}>{ops.map(sign)}</span>
                <span className="flex items-center" style={at(X.eq, y)}>=</span>
                <Tile slot soft={soft} v={show(r.steps[0])} open={done > base} onToggle={() => press(base)} lang={lang} phone={`${names[i]} · 1`} style={at(X.mid, y, 1.9)} />
                <span className="flex items-center" style={at(X.rest, y)}>{ops.slice(1).map((o, k) => sign(o, k + 1))}</span>
                <span className="flex items-center" style={at(X.eq2, y)}>=</span>
                <Tile slot v={show(r.end)} open={done > base + 1} onToggle={() => press(base + 1)} lang={lang} phone={`${names[i]} · 2`} style={at(X.end, y, 2.4)} />
              </>
            )}
          </div>
        )
      })}
    </div>
  )
}
