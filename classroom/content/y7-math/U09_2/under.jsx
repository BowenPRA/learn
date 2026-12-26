// content/y7-math/U09_2/under.jsx
// Four numbers under four cards, with the rule on the arrows between them: the row of 9.1
// (Terms), but each number stays under the middle of its card at every size of screen. The cards
// are a grid of four with a gap of 1.6%, so the middle of card i is at 11.9% + i × 25.4%.
// `items` and `arrows` are as in Terms (states 'off' | 'ask' | 'answer').
import { Tile } from '../U09_1/terms.jsx'
import { ANSWER } from '../../../src/lib/answers.js'
import { show } from './words.js'

const mid = (i) => `${11.9 + i * 25.4}%`
export function Under({ items, arrows, lang, flex = 0.82 }) {
  return (
    <div className="relative min-h-0 w-full rounded-2xl dark:bg-white" style={{ flex, containerType: 'size' }}>
      <div dir="ltr" className="absolute inset-x-0 top-1/2 h-[2.6em] -translate-y-1/2 select-none" style={{ fontSize: 'min(4.4cqw, 37.6cqh)' }}>
        {arrows.map((a, i) => {
          if (a.state === 'off') return null
          const c = a.state === 'answer' ? ANSWER : '#64748b'
          return (
            <span key={i} className="absolute top-0 h-[1.06em] w-[25.4%]" style={{ left: mid(i) }}>
              <span className={`absolute inset-x-0 top-0 text-center font-black leading-none ${a.state === 'answer' ? 'animate-in fade-in zoom-in-50 duration-300' : ''}`} style={{ fontSize: '0.56em', color: c }}>{a.state === 'ask' ? '?' : a.text}</span>
              <svg viewBox="0 0 100 52" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[0.52em] w-full overflow-visible" aria-hidden="true">
                <path d="M 4 48 C 18 -4 82 -4 96 42" fill="none" stroke={c} strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{ strokeWidth: '0.065em' }} />
              </svg>
              <svg viewBox="-28 0 44 52" className="absolute bottom-0 h-[0.52em] w-[0.44em] overflow-visible" style={{ left: 'calc(96% - 0.28em)' }} aria-hidden="true">
                <path d="M -19 30 L 0 49 L 8 23" fill="none" stroke={c} strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          )
        })}
        {items.map(({ v, ...it }, i) => <Tile key={i} {...it} v={v === '' ? '' : show(v)} lang={lang} style={{ left: `calc(${mid(i)} - 1.1em)`, top: '1.14em', width: '2.2em', height: '1.42em' }} />)}
      </div>
    </div>
  )
}
