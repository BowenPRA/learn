// Question 10 — Walk the Key. Pick a penguin card; the key asks its first question with
// the card's fact beside it, and the student answers Yes or No. A wrong answer is pointed
// out (the fact says otherwise) and not taken; a right one lights the branch and moves on,
// until the penguin is named. Every answer is worked out from the card's facts (its height,
// its eye ring, its speckles), so the path drawn is always the one the key gives.
import { useState } from 'react'
import { Check, X, RotateCcw } from 'lucide-react'
import { Btn, FONT } from './ui.jsx'
import { t, t3, say } from './words.js'
import { PENGUINS, PENGUIN_NAMES, KEY_TREE, penguinKey } from './pictures.js'

// What each card says for each question, and the answer it gives.
const FACT = {
  A: { h: 0.6, ring: true, speck: false },
  B: { h: 1.2, ring: false, speck: false },
  C: { h: 0.6, ring: false, speck: false },
  D: { h: 0.6, ring: false, speck: true },
}
const ASK = {
  q1: (f) => f.h > 0.8,
  q2: (f) => f.h < 1.0,
  q3: (f) => f.ring,
  q4: (f) => f.speck,
}
// The card's line that answers each question (its index in PENGUINS[].facts).
const LINE = { q1: 1, q2: 1, q3: 0, q4: 0 }
const QTEXT = {
  q1: ['Is the average height of the penguin more than 0.8 m?', 'La taille moyenne du manchot est-elle de plus de 0,8 m ?', 'האם הגובה הממוצע של הפינגווין יותר מ-0.8 מ׳?'],
  q2: ['Is the average height of the penguin less than 1.0 m?', 'La taille moyenne du manchot est-elle de moins de 1,0 m ?', 'האם הגובה הממוצע של הפינגווין פחות מ-1.0 מ׳?'],
  q3: ['Does the penguin have a white ring around its eyes?', 'Le manchot a-t-il un anneau blanc autour des yeux ?', 'האם יש לפינגווין טבעת לבנה סביב העיניים?'],
  q4: ['Does the penguin have black speckles on its chest?', 'Le manchot a-t-il des taches noires sur la poitrine ?', 'האם יש לפינגווין נקודות שחורות על החזה?'],
}
const branchOf = (q) => KEY_TREE.find((b) => b.from === q)

export function WalkTheKey({ lang = 'en' }) {
  const [card, setCard] = useState(null)
  const [path, setPath] = useState([]) // [{ q, yes }]
  const [miss, setMiss] = useState(false)
  const [named, setNamed] = useState({})
  const at = path.length ? (() => { const last = path[path.length - 1]; const b = branchOf(last.q); return last.yes ? b.yes : b.no })() : 'q1'
  const done = card && !at.startsWith('q')
  const f = card ? FACT[card] : null
  const lit = card ? {
    boxes: new Set(['q1', ...path.map((p) => { const b = branchOf(p.q); return p.yes ? b.yes : b.no })]),
    edges: new Set(path.map((p) => `${p.q}:${p.yes ? 'yes' : 'no'}`)),
  } : null

  const choose = (id) => { setCard(id); setPath([]); setMiss(false) }
  const answer = (yes) => {
    if (!card || done) return
    if (ASK[at](f) !== yes) { setMiss(true); return }
    setMiss(false)
    const next = [...path, { q: at, yes }]
    setPath(next)
    const b = branchOf(at)
    const to = yes ? b.yes : b.no
    if (!to.startsWith('q')) setNamed((n) => ({ ...n, [card]: to }))
  }
  const penguin = PENGUINS.find((p) => p.id === card)

  return (
    <div className="w-full h-full flex flex-col gap-2 select-none">
      <div className="flex flex-wrap justify-center gap-2">
        {PENGUINS.map((p) => (
          <button key={p.id} type="button" onClick={() => choose(p.id)}
            className={`rounded-xl border-2 border-b-4 px-3 py-1.5 font-black text-sm sm:text-base transition-all ${card === p.id ? 'border-[#c25e12] bg-orange-50 text-[#a04a0e]' : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'}`}>
            {say(lang, `${t(lang, 'Penguin', 'Manchot', 'פינגווין')} ${p.id}`)}{named[p.id] ? ` · ${t3(lang, PENGUIN_NAMES[named[p.id]])}` : ''}
          </button>
        ))}
      </div>
      <div className="flex-1 min-h-0 flex items-center justify-center" dangerouslySetInnerHTML={{ __html: penguinKey(lang, lit).replace('<svg ', '<svg class="w-full h-full" preserveAspectRatio="xMidYMid meet" ') }} />
      <div dir={lang === 'he' ? 'rtl' : undefined} className="mx-auto w-full max-w-3xl rounded-2xl border-2 border-slate-200 bg-slate-50 px-4 py-2.5 text-center">
        {!card && <p className="font-bold text-slate-600 text-sm sm:text-base">{t(lang, 'Pick a penguin card. Then answer each question of the key.', 'Choisis une carte de manchot. Puis réponds à chaque question de la clé.', 'בחרו כרטיס של פינגווין. אחר כך ענו על כל שאלה במפתח.')}</p>}
        {card && !done && (
          <>
            <p className="font-black text-slate-800 text-sm sm:text-base lg:text-lg">{t3(lang, QTEXT[at])}</p>
            <p className="font-bold text-sm sm:text-base" style={{ color: '#a04a0e', fontFamily: FONT }}>
              {t(lang, `Card ${card}: `, `Carte ${card} : `, `כרטיס ${card}: `)}{t3(lang, penguin.facts[LINE[at]])}
            </p>
            {miss && <p className="font-bold text-sm text-rose-700">{t(lang, 'Look at the card again: it says otherwise.', 'Relis la carte : elle dit le contraire.', 'הסתכלו שוב על הכרטיס: כתוב בו אחרת.')}</p>}
          </>
        )}
        {done && (
          <p className="font-black text-base sm:text-lg text-[#2f6a16]">
            {t(lang, `Penguin ${card} is the ${t3('en', PENGUIN_NAMES[at])}.`, `Le manchot ${card} est le ${t3('fr', PENGUIN_NAMES[at])}.`, `פינגווין ${card} הוא ${t3('he', PENGUIN_NAMES[at])}.`)}
          </p>
        )}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Btn tone="green" icon={Check} onClick={() => answer(true)} disabled={!card || done}>{say(lang, t(lang, 'Yes', 'Oui', 'כן'))}</Btn>
        <Btn tone="orange" icon={X} onClick={() => answer(false)} disabled={!card || done}>{say(lang, t(lang, 'No', 'Non', 'לא'))}</Btn>
        {card && <Btn tone="white" icon={RotateCcw} small onClick={() => choose(card)}>{say(lang, t(lang, 'Start this card again', 'Recommencer cette carte', 'להתחיל שוב את הכרטיס'))}</Btn>}
      </div>
    </div>
  )
}
