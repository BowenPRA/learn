/* eslint-disable react-refresh/only-export-components -- a try kind is a component plus the functions that mark it */
// Question 10 (a) — Walk the Key (a try kind that marks itself, try.jsx). The student
// picks a penguin card; the key asks its first question with the card's fact beside it, and
// the student answers Yes or No. A wrong answer is refused, with the fact that says
// otherwise; a right one lights the branch and moves on, until the penguin is named. When
// all four are named the answer to copy appears. The card, the question and the buttons sit
// in the left column (Aside), so the key itself gets the whole right side. Every answer is
// worked out from the card's facts, so the path drawn is always the one the key gives.
import { Check, X, RotateCcw } from 'lucide-react'
import { Btn } from './ui.jsx'
import { t, t3, say } from './words.js'
import { PENGUINS, PENGUIN_NAMES, KEY_TREE, penguinKey } from './pictures.js'

const FACT = {
  A: { h: 0.6, ring: true, speck: false },
  B: { h: 1.2, ring: false, speck: false },
  C: { h: 0.6, ring: false, speck: false },
  D: { h: 0.6, ring: false, speck: true },
}
const ASK = { q1: (f) => f.h > 0.8, q2: (f) => f.h < 1.0, q3: (f) => f.ring, q4: (f) => f.speck }
// The card's line that answers each question (its index in PENGUINS[].facts).
const LINE = { q1: 1, q2: 1, q3: 0, q4: 0 }
const QTEXT = {
  q1: ['Is the average height of the penguin more than 0.8 m?', 'La taille moyenne du manchot est-elle de plus de 0,8 m ?', 'האם הגובה הממוצע של הפינגווין יותר מ-0.8 מ׳?'],
  q2: ['Is the average height of the penguin less than 1.0 m?', 'La taille moyenne du manchot est-elle de moins de 1,0 m ?', 'האם הגובה הממוצע של הפינגווין פחות מ-1.0 מ׳?'],
  q3: ['Does the penguin have a white ring around its eyes?', 'Le manchot a-t-il un anneau blanc autour des yeux ?', 'האם יש לפינגווין טבעת לבנה סביב העיניים?'],
  q4: ['Does the penguin have black speckles on its chest?', 'Le manchot a-t-il des taches noires sur la poitrine ?', 'האם יש לפינגווין נקודות שחורות על החזה?'],
}
const IDS = ['A', 'B', 'C', 'D']
const branchOf = (q) => KEY_TREE.find((b) => b.from === q)
const atOf = (path) => {
  if (!path.length) return 'q1'
  const last = path[path.length - 1]
  const b = branchOf(last.q)
  return last.yes ? b.yes : b.no
}

function KeyAside({ lang, value, set }) {
  const { card, path, named, miss } = value
  const at = atOf(path)
  const done = card && !at.startsWith('q')
  const penguin = PENGUINS.find((p) => p.id === card)
  const choose = (id) => set({ ...value, card: id, path: [], miss: false })
  // Once all four are named the answer box says it: the cards step aside.
  if (IDS.every((id) => named[id])) return null
  const answer = (yes) => {
    if (!card || done) return
    if (ASK[at](FACT[card]) !== yes) { set({ ...value, miss: true }); return }
    const b = branchOf(at)
    const to = yes ? b.yes : b.no
    set({ ...value, miss: false, path: [...path, { q: at, yes }], named: to.startsWith('q') ? named : { ...named, [card]: to } })
  }
  return (
    <div className="flex flex-col gap-2">
      <div className="grid grid-cols-4 gap-1.5">
        {PENGUINS.map((p) => (
          <button key={p.id} type="button" onClick={() => choose(p.id)}
            className={`rounded-xl border-2 border-b-4 px-1.5 py-1 text-center font-black text-[12px] lg:text-[13px] leading-tight transition-colors ${card === p.id ? 'border-[#c25e12] bg-orange-50 text-[#a04a0e]' : named[p.id] ? 'border-[#58a700] bg-[#effbe5] text-[#2f5c00]' : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-100'}`}>
            {t(lang, 'Penguin', 'Manchot', 'פינגווין')} {p.id}
            {named[p.id] && <span className="block font-bold text-[11px]">✓</span>}
          </button>
        ))}
      </div>
      {card && !done && (
        <div className="rounded-xl border-2 border-[#c25e12]/50 bg-orange-50 dark:bg-slate-900 px-3 py-2 space-y-1">
          <p className="font-black text-[14px] lg:text-[15px] leading-snug text-slate-800 dark:text-slate-100">{t3(lang, QTEXT[at])}</p>
          <p className="font-bold text-[13px] lg:text-sm text-[#a04a0e] dark:text-[#f0a35e]">
            {t(lang, `Card ${card}: `, `Carte ${card} : `, `כרטיס ${card}: `)}{t3(lang, penguin.facts[LINE[at]])}
          </p>
          {miss && <p className="font-bold text-[13px] text-[#c0392b] dark:text-[#ff8a80]">{t(lang, 'No: read the card’s fact again.', 'Non : relis ce que dit la carte.', 'לא: קראו שוב מה כתוב בכרטיס.')}</p>}
          <div className="flex flex-wrap gap-2 pt-1">
            <Btn tone="green" icon={Check} small onClick={() => answer(true)}>{say(lang, t(lang, 'Yes', 'Oui', 'כן'))}</Btn>
            <Btn tone="orange" icon={X} small onClick={() => answer(false)}>{say(lang, t(lang, 'No', 'Non', 'לא'))}</Btn>
          </div>
        </div>
      )}
      {done && (
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-black text-[14px] lg:text-[15px] text-[#2f5c00] dark:text-[#8fd14f]">
            {t(lang, `Penguin ${card} is the ${t3('en', PENGUIN_NAMES[at])}.`, `Le manchot ${card} est le ${t3('fr', PENGUIN_NAMES[at])}.`, `פינגווין ${card} הוא ${t3('he', PENGUIN_NAMES[at])}.`)}
          </p>
          <Btn tone="white" icon={RotateCcw} small onClick={() => choose(card)}>{say(lang, t(lang, 'Again', 'Recommencer', 'שוב'))}</Btn>
        </div>
      )}
    </div>
  )
}

function KeyPart({ lang, value }) {
  const { card, path } = value
  const lit = card ? {
    boxes: new Set(['q1', ...path.map((p) => { const b = branchOf(p.q); return p.yes ? b.yes : b.no })]),
    edges: new Set(path.map((p) => `${p.q}:${p.yes ? 'yes' : 'no'}`)),
  } : null
  return (
    <div className="flex-1 min-h-0 flex items-center justify-center" dir="ltr"
      dangerouslySetInnerHTML={{ __html: penguinKey(lang, lit).replace('<svg ', '<svg class="w-full h-full" preserveAspectRatio="xMidYMid meet" ') }} />
  )
}

export const KEY_WALK = {
  self: true,
  init: () => ({ card: null, path: [], named: {}, miss: false }),
  complete: (p, v) => IDS.every((id) => v.named[id]),
  mark: (p, v) => ({ ok: IDS.every((id) => v.named[id]) }),
  answer: () => ({ card: null, path: [], named: { A: 'adelie', B: 'emperor', C: 'chinstrap', D: 'african' }, miss: false }),
  Comp: KeyPart,
  Aside: KeyAside,
}
