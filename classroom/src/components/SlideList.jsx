// Every slide of the deck in a list, to jump straight to one: opened from the 4/19
// counter or with G. Only on screen while open, so Next stays the page's last button
// (the check scripts press the last one).
import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { field, isRtl, tr } from '../lib/lang.js'
import { resolveSlide } from './layouts/index.js'
import { parseInlineText, toHex } from './layouts/helpers.jsx'

/** What a slide is called here: its title, or the words it shows when it has none. */
const nameOf = (s, lang) => String(['title', 'text', 'content', 'label', 'eyebrow'].map((k) => field(s, k, lang)).find(Boolean) || '').split('\n')[0]

export default function SlideList({ slides, index, lang, onGo, onClose }) {
  const here = useRef(null)
  // Opens on the slide being shown, and gives the focus back to where it was on closing.
  useEffect(() => {
    const back = document.activeElement
    here.current?.scrollIntoView({ block: 'center' })
    here.current?.focus({ preventScroll: true })
    return () => back?.focus?.({ preventScroll: true })
  }, [])
  useEffect(() => {
    // Caught on the way down and kept here: a game or a widget on the slide behind listens
    // for Enter, Space, Esc and the arrows too. The button in focus still gets its press.
    const onKey = (e) => {
      e.stopPropagation()
      if (e.key === 'Escape') { e.preventDefault(); onClose() }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [onClose])
  const heading = tr(lang, 'All slides', 'Tất cả các trang', 'Toutes les diapos', 'כל השקופיות')
  return (
    <div className="absolute inset-0 z-[55] flex items-end justify-center bg-slate-900/60 sm:items-center sm:p-6 animate-in fade-in duration-200" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={heading} dir={isRtl(lang) ? 'rtl' : undefined} lang={isRtl(lang) ? lang : undefined} onClick={(e) => e.stopPropagation()}
        className="flex max-h-[85%] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl border-2 border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900 sm:rounded-3xl short:!max-h-full">
        <div className="flex shrink-0 items-center justify-between border-b-2 border-slate-200 py-2 pe-2 ps-5 dark:border-slate-700">
          <h2 className="text-lg font-black tracking-tight text-slate-800 dark:text-slate-100">{heading}</h2>
          <button onClick={onClose} title={tr(lang, 'Close (Esc)', 'Đóng (Esc)', 'Fermer (Échap)', 'סגירה (Esc)')}
            className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
            <X className="h-6 w-6" strokeWidth={3} />
          </button>
        </div>
        <ol className="custom-scrollbar grid gap-2 overflow-y-auto p-3 sm:grid-cols-2 sm:p-4 lg:grid-cols-3">
          {slides.map((raw, i) => {
            const s = resolveSlide(raw)
            const on = i === index
            return (
              <li key={i}>
                <button ref={on ? here : null} onClick={() => onGo(i)} aria-current={on ? 'true' : undefined}
                  className={`flex min-h-[56px] w-full items-center gap-3 rounded-2xl border-2 p-2 pe-3 text-start transition-colors ${on ? 'border-[#1cb0f6] bg-[#1cb0f6]/10' : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800'}`}>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-black tabular-nums text-white" style={{ backgroundColor: toHex(s.accent || s.color, '#64748b') }}>{i + 1}</span>
                  <span className="line-clamp-2 min-w-0 text-[15px] font-bold leading-snug text-slate-700 dark:text-slate-200">{parseInlineText(nameOf(s, lang))}</span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}
