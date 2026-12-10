/* eslint-disable react-refresh/only-export-components -- a try kind is a component plus the functions that mark it */
// Question 17 — Element X (a try kind, try.jsx). The paper's table of element X's
// properties. The student marks two rows as evidence that X is a metal (17 (a)) and two as
// evidence that it is a non-metal (17 (b)): each row has a Metal and a Non-metal button,
// and two rows stay unmarked. Check marks each marked row. Solubility and the state at room
// temperature say neither: most non-metals the class met are solid too.
import { ELEMENT_X } from './pictures.js'
import { Mk } from './try.jsx'
import { t, t3 } from './words.js'

const METAL = ['conductivity', 'melting']
const NON = ['appearance', 'ductility', 'malleability', 'density']

function TagPart({ lang, value, set, mark, solved }) {
  const locked = solved || mark?.ok
  const count = (tag) => Object.values(value).filter((x) => x === tag).length
  const tap = (id, tag) => {
    if (locked) return
    set((v) => {
      if (v[id] === tag) { const n = { ...v }; delete n[id]; return n }
      if (Object.values(v).filter((x) => x === tag).length >= 2) return v
      return { ...v, [id]: tag }
    })
  }
  const btn = (id, tag, label) => {
    const on = value[id] === tag
    const full = !on && count(tag) >= 2
    const col = tag === 'metal' ? 'bg-[#1a5fa8] border-[#134a85] text-white' : 'bg-[#5c2483] border-[#43195f] text-white'
    return (
      <button type="button" disabled={locked || full} onClick={() => tap(id, tag)}
        className={`rounded-lg border-2 border-b-4 px-2 py-0.5 text-[12px] lg:text-[13px] font-black whitespace-nowrap transition-colors disabled:cursor-default ${on ? col : full ? 'bg-white border-slate-200 text-slate-300' : 'bg-white border-slate-300 text-slate-600 hover:border-[#1cb0f6]'} ${locked && !on ? 'opacity-30' : ''}`}>
        {label}
      </button>
    )
  }
  const metalLabel = t(lang, 'metal', 'métal', 'מתכת')
  const nonLabel = t(lang, 'non-metal', 'non-métal', 'אל-מתכת')
  return (
    <div className="flex flex-col gap-1.5 w-full max-w-2xl mx-auto">
      <table dir={lang === 'he' ? 'rtl' : 'ltr'} className="w-full border-collapse border-2 border-[#2b2b2b] bg-white text-[#2b2b2b]">
        <thead>
          <tr className="bg-[#e8eef3] text-[13px] lg:text-sm font-black">
            <th className="border border-[#2b2b2b] px-2 py-1.5 text-start">{t(lang, 'property', 'propriété', 'תכונה')}</th>
            <th className="border border-[#2b2b2b] px-2 py-1.5">{t(lang, 'property of element X', 'propriété de l’élément X', 'התכונה של יסוד X')}</th>
            <th className="border border-[#2b2b2b] px-2 py-1.5">{t(lang, 'evidence for', 'preuve pour', 'ראיה ל')}</th>
          </tr>
        </thead>
        <tbody>
          {ELEMENT_X.map((r, i) => {
            const tag = value[r.id]
            const item = tag ? mark?.items?.[r.id] : undefined
            const bg = item === true ? 'bg-[#d7ffb8]' : item === false ? 'bg-[#ffdfe0]' : tag === 'metal' ? 'bg-[#e3eefa]' : tag === 'non' ? 'bg-[#f1e6f8]' : i % 2 ? 'bg-white' : 'bg-[#f6f8fa]'
            return (
              <tr key={r.id} className={bg}>
                <td className="border border-[#2b2b2b] px-2 py-1 text-[13px] lg:text-[15px] font-bold">{t3(lang, r.p)}</td>
                <td className="border border-[#2b2b2b] px-2 py-1 text-[13px] lg:text-[15px] font-black text-center">{t3(lang, r.v)}</td>
                <td className="border border-[#2b2b2b] px-1.5 py-1">
                  <div className="flex items-center justify-center gap-1.5">
                    {btn(r.id, 'metal', metalLabel)}
                    {btn(r.id, 'non', nonLabel)}
                    {item != null && <Mk ok={item} />}
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      {!locked && (
        <p className="text-center text-xs lg:text-sm font-bold text-slate-500 dark:text-slate-400">
          {t(lang, `Metal: ${count('metal')} of 2 · Non-metal: ${count('non')} of 2`, `Métal : ${count('metal')} sur 2 · Non-métal : ${count('non')} sur 2`, `מתכת: ${count('metal')} מתוך 2 · אל-מתכת: ${count('non')} מתוך 2`)}
        </p>
      )}
    </div>
  )
}

export const TAG = {
  init: () => ({}),
  complete: (p, v) => Object.values(v).filter((x) => x === 'metal').length === 2 && Object.values(v).filter((x) => x === 'non').length === 2,
  mark: (p, v) => {
    const items = Object.fromEntries(Object.entries(v).map(([id, tag]) => [id, tag === 'metal' ? METAL.includes(id) : NON.includes(id)]))
    return { ok: TAG.complete(p, v) && Object.values(items).every(Boolean), items }
  },
  answer: () => ({ conductivity: 'metal', melting: 'metal', appearance: 'non', malleability: 'non' }),
  Comp: TagPart,
}
