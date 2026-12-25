// The makers of a unit's photos, films and sounds, on the last screen of its activity: a small
// link, and the list it opens. `credits`: [{ what, by, licence, from? }]; `label` other words for the link.
import { useState } from 'react'
import { pick3 } from './kit.js'

const WORDS = ['Who made these films and sounds?', 'Qui a fait ces films et ces sons ?', 'מי עשה את הסרטים והקולות?']

export default function Thanks({ lang, credits, className = '', label = WORDS }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" dir={lang === 'he' ? 'rtl' : undefined} onClick={() => setOpen(true)} className={`shrink-0 self-end px-4 pb-1 text-xs font-bold text-slate-400 underline short:!hidden ${className}`}>{pick3(lang, label)}</button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" onClick={() => setOpen(false)}>
          <ul className="max-h-full w-full max-w-2xl space-y-1.5 overflow-y-auto rounded-2xl bg-white p-6 text-left text-sm font-semibold text-slate-800" dir="ltr">{credits.map((c) => <li key={c.what}><b>{c.what}</b>: {c.by}, {c.licence}, {c.from || 'Wikimedia Commons'}</li>)}</ul>
        </div>
      )}
    </>
  )
}
