import { useState } from 'react'
import { ArrowLeft, Loader2, RotateCw, WifiOff } from 'lucide-react'

const WORDS = {
  en: { title: 'Your work did not load', text: 'It is safe. Check the internet, then try again.', again: 'Try again', back: 'Back' },
  fr: { title: 'Ton travail ne s’est pas chargé', text: 'Il n’est pas perdu. Vérifie la connexion, puis réessaie.', again: 'Réessayer', back: 'Retour' },
}

/** Instead of a unit or course whose progress could not be fetched. A blank unit in its place
 *  looked like nothing had been done, and the next answer then replaced the real work. */
export default function LoadFailed({ lang = 'en', onAgain, onBack }) {
  const [busy, setBusy] = useState(false)
  const w = WORDS[lang] || WORDS.en
  const again = async () => {
    setBusy(true)
    try { await onAgain() } finally { setBusy(false) }
  }
  return (
    <div role="alert" className="flex min-h-screen flex-col items-center justify-center gap-3 bg-slate-50 p-6 text-center dark:bg-slate-950">
      <WifiOff className="h-12 w-12 text-slate-400" strokeWidth={2.25} />
      <h1 className="text-2xl font-black text-slate-800 dark:text-white">{w.title}</h1>
      <p className="max-w-sm text-base font-semibold text-slate-500 dark:text-slate-400">{w.text}</p>
      <div className="mt-3 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={onBack} className="flex h-12 items-center gap-2 rounded-xl border-2 border-slate-200 bg-white px-5 font-black text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"><ArrowLeft className="h-5 w-5" strokeWidth={3} />{w.back}</button>
        <button type="button" onClick={again} disabled={busy} className="flex h-12 items-center gap-2 rounded-xl border-b-4 border-[#077cb3] bg-[#099adf] px-6 font-black text-white active:translate-y-1 active:border-b-0">
          {busy ? <Loader2 className="h-5 w-5 animate-spin" strokeWidth={3} /> : <RotateCw className="h-5 w-5" strokeWidth={3} />}{w.again}
        </button>
      </div>
    </div>
  )
}
