/* eslint-disable react-refresh/only-export-components -- a try kind is a component plus the functions that mark it */
// unit/src/data/Y7_SCI/Q2/try.jsx — how every question slide of the answers walk-through
// works (Bowen, 10 December 2026: the old widgets "just automatically show students the
// answers"; he chose "every question" over "widgets only").
//
// The student answers the paper's question again on the right. Check marks each part right
// or wrong. After a wrong check the Watch out (the why) appears; after two, a Show me
// button, so nobody is stuck. Only once it is right (or shown) does the orange Write this
// down box appear on the left. Nothing here is scored: the deck still pays its 50 XP on the
// last slide, and Continue is never blocked. Going Back to a finished slide shows it
// finished (MEMO, for this visit).
//
// A slide is `cfg` = { id, q, passage?, parts, picture?, write, watch?, hint?, left?, side? }.
// `parts` = [{ id, kind, label?, …the kind's own fields }]. A kind is an object:
//   init(part) → the first value          complete(part, v) → can it be checked
//   mark(part, v) → { ok, items }         answer(part) → a right value (Show me)
//   Comp → draws it on the right          Aside → (optional) drawn in the left column
//   self → it marks itself (no Check button: the penguin key, the drop)
// The generic kinds are here: PICK (one option), FILL (blanks in a sentence), CHOOSE (n of
// a bank), SORT (cards into boxes), ORDER (sentences in order). The question-shaped ones
// sit beside their question: signs.jsx, energy.jsx, planets.jsx, key.jsx, drop.jsx,
// breed.jsx, elementx.jsx. English, French and Hebrew; in Hebrew the columns swap sides.
import { Fragment, useEffect, useState } from 'react'
import { Check, X, Eye, Lock, CheckCircle2, AlertCircle } from 'lucide-react'
import { Note } from '../../../components/notes/layouts/primitives.jsx'
import { parseInlineText } from '../../../components/notes/layouts/helpers.jsx'
import { Btn } from './ui.jsx'
import { t, t3, say } from './words.js'

const MEMO = new Map()
// The deck's Note boxes, a size smaller: the left column holds the question as well.
const COMPACT = '[&_p]:!text-[15px] [&_p]:!leading-snug [&>div>div:last-child]:!px-3.5 [&>div>div:last-child]:!py-2.5 [&>div>div:last-child]:!space-y-1'

/** A slide's widget: the try card for `cfg`. */
export function makeTry(cfg) {
  const Try = ({ lang = 'en' }) => <TrySlide lang={lang} cfg={cfg} />
  Try.displayName = `Try_${cfg.id}`
  return Try
}

const fresh = (cfg) => Object.fromEntries(cfg.parts.map((p) => [p.id, p.kind.init(p)]))
const omit = (o, k) => { const n = { ...o }; delete n[k]; return n }

/** Text with **bold** and line breaks. */
export function Rich({ text, className = '' }) {
  return String(text || '').split('\n').filter((l) => l.trim()).map((l, i) => <p key={i} className={className}>{parseInlineText(l)}</p>)
}

export function TrySlide({ lang, cfg }) {
  const memo = MEMO.get(cfg.id)
  const [values, setValues] = useState(() => memo?.values || fresh(cfg))
  const [marks, setMarks] = useState(() => memo?.marks || {})
  const [wrong, setWrong] = useState(() => memo?.wrong || 0)
  const [revealed, setRevealed] = useState(() => memo?.revealed || false)
  const rtl = lang === 'he'

  const checkable = cfg.parts.filter((p) => !p.kind.self)
  const okOf = (p) => (p.kind.self ? p.kind.mark(p, values[p.id]).ok : !!marks[p.id]?.ok)
  const solved = revealed || cfg.parts.every(okOf)
  const ready = checkable.length > 0 && checkable.every((p) => marks[p.id]?.ok || p.kind.complete(p, values[p.id]))

  useEffect(() => {
    if (solved) MEMO.set(cfg.id, { values, marks, wrong, revealed })
  }, [solved, values, marks, wrong, revealed, cfg.id])

  // A change to a part clears its red marks (its green ones are locked and cannot change).
  const setPart = (id) => (v) => {
    setValues((s) => ({ ...s, [id]: typeof v === 'function' ? v(s[id]) : v }))
    setMarks((m) => (m[id] && !m[id].ok ? omit(m, id) : m))
  }
  const check = () => {
    const next = { ...marks }
    let all = true
    for (const p of checkable) {
      if (next[p.id]?.ok) continue
      next[p.id] = p.kind.mark(p, values[p.id])
      if (!next[p.id].ok) all = false
    }
    setMarks(next)
    if (!all) setWrong((w) => w + 1)
  }
  const reveal = () => {
    const vals = { ...values }
    const next = {}
    for (const p of cfg.parts) {
      if (!okOf(p)) vals[p.id] = p.kind.answer(p)
      next[p.id] = p.kind.mark(p, vals[p.id])
    }
    setValues(vals)
    setMarks(next)
    setRevealed(true)
  }

  // A part that marks itself (the drop) can finish with a wrong prediction: say so plainly.
  const missed = cfg.parts.some((p) => p.kind.self && Object.values(p.kind.mark(p, values[p.id]).items || {}).includes(false))
  const status = solved
    ? (revealed
      ? ['The right answers are in green.', 'Les bonnes réponses sont en vert.', 'התשובות הנכונות מסומנות בירוק.']
      : missed
        ? ['Now you have seen what happens.', 'Maintenant tu as vu ce qui se passe.', 'עכשיו ראיתם מה קורה.']
        : ['Right!', 'Juste !', 'נכון!'])
    : wrong > 0
      ? ['Not yet. Fix the red ones, then Check again.', 'Pas encore. Corrige ce qui est en rouge, puis vérifie encore.', 'עוד לא. תקנו את מה שבאדום, ואז בדקו שוב.']
      : cfg.hint || ['Answer, then press Check.', 'Réponds, puis appuie sur Vérifier.', 'ענו, ואז לחצו על בדיקה.']
  const statusTone = solved && missed ? 'text-[#a04a0e] dark:text-[#f0a35e]' : solved ? 'text-[#3e7500] dark:text-[#8fd14f]' : wrong > 0 ? 'text-[#c0392b] dark:text-[#ff8a80]' : 'text-slate-500 dark:text-slate-400'
  const StatusIcon = solved ? CheckCircle2 : AlertCircle
  const partProps = (p) => ({
    lang,
    part: p,
    value: values[p.id],
    set: setPart(p.id),
    mark: p.kind.self ? p.kind.mark(p, values[p.id]) : marks[p.id] || null,
    solved,
    revealed,
    tried: solved || wrong > 0,
  })

  return (
    <div dir={rtl ? 'rtl' : 'ltr'} style={{ '--try-left': cfg.left || '36%' }}
      className="w-full h-full min-h-0 flex flex-col lg:flex-row gap-4 lg:gap-6 overflow-y-auto lg:overflow-visible text-start select-none">
      {/* the question, then (once tried) the why and the answer to copy */}
      <div className="lg:w-[var(--try-left)] shrink-0 flex flex-col gap-3 min-h-0 lg:overflow-y-auto custom-scrollbar lg:pe-1">
        <div className="space-y-1.5 text-[15px] sm:text-base lg:text-[17px] font-bold leading-snug text-slate-800 dark:text-slate-100">
          <Rich text={t3(lang, cfg.q)} />
        </div>
        {cfg.passage && (
          <div className="rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 px-3 py-2 space-y-1 text-[13px] lg:text-sm font-semibold leading-snug text-slate-700 dark:text-slate-300">
            {t3(lang, cfg.passage).map((line, i) => <p key={i}>{line}</p>)}
          </div>
        )}
        {cfg.parts.map((p) => (p.kind.Aside ? <p.kind.Aside key={`aside-${p.id}`} {...partProps(p)} /> : null))}
        <p className={`flex items-center gap-2 font-black text-sm lg:text-base ${statusTone}`}>
          <StatusIcon className="w-5 h-5 shrink-0" strokeWidth={3} />{t3(lang, status)}
        </p>
        {wrong >= 2 && !solved && (
          <div><Btn tone="white" icon={Eye} small onClick={reveal}>{say(lang, t(lang, 'Show me the answer', 'Montre-moi la réponse', 'הראו לי את התשובה'))}</Btn></div>
        )}
        {solved ? <div className={COMPACT}><Note note={cfg.writeNote} lang={lang} /></div> : (
          <div className="flex items-center gap-2.5 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-600 px-3.5 py-3 text-sm font-bold text-slate-400 dark:text-slate-500">
            <Lock className="w-4 h-4 shrink-0" strokeWidth={3} />
            {t(lang, 'The answer to write down appears here once you have tried.', 'La réponse à écrire apparaît ici quand tu as essayé.', 'התשובה להעתקה תופיע כאן אחרי שתנסו.')}
          </div>
        )}
        {cfg.watchNote && (wrong > 0 || solved) && <div className={COMPACT}><Note note={cfg.watchNote} lang={lang} /></div>}
      </div>

      {/* the try */}
      <div className={`flex-1 min-w-0 min-h-0 flex ${cfg.side ? 'flex-col xl:flex-row' : 'flex-col'} gap-3`}>
        {cfg.picture && (
          <div className={`${cfg.side ? 'xl:w-[46%]' : ''} min-h-0 ${cfg.pictureGrow === false ? 'shrink-0' : 'flex-1'} flex items-center justify-center`}>
            <cfg.picture lang={lang} solved={solved} values={values} />
          </div>
        )}
        {/* my-auto, not justify-center: a try taller than its column scrolls from its top
            instead of losing it. A part that grows (a drawing) takes the height instead. */}
        <div className={`${cfg.picture ? 'shrink-0' : 'flex-1'} ${cfg.side ? 'xl:flex-1 xl:self-center' : ''} min-h-0 flex flex-col overflow-y-auto custom-scrollbar`}>
          <div className={`flex flex-col gap-3 ${cfg.parts.some((p) => p.grow) ? 'flex-1 min-h-0' : 'my-auto'}`}>
          {cfg.parts.map((p) => (
            <div key={p.id} className={`flex flex-col gap-2 ${p.grow ? 'flex-1 min-h-0' : 'shrink-0'}`}>
              {p.label && <div className="font-black text-sm lg:text-[15px] leading-snug text-slate-700 dark:text-slate-200"><Rich text={t3(lang, p.label)} /></div>}
              <p.kind.Comp {...partProps(p)} />
            </div>
          ))}
          {checkable.length > 0 && !solved && (
            <div className="flex justify-center pt-1">
              <Btn tone="orange" icon={Check} onClick={check} disabled={!ready}>{say(lang, t(lang, 'Check', 'Vérifier', 'בדיקה'))}</Btn>
            </div>
          )}
          </div>
        </div>
      </div>
    </div>
  )
}

// ── the pieces every kind draws with ──────────────────────────────────────────
const TONE = {
  idle: 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-100 hover:border-[#1cb0f6]',
  picked: 'bg-[#ddf4ff] border-[#1cb0f6] text-[#14507a]',
  right: 'bg-[#d7ffb8] border-[#58a700] text-[#2f5c00]',
  wrong: 'bg-[#ffdfe0] border-[#ea2b2b] text-[#a32d23]',
  dim: 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-400 dark:text-slate-500 opacity-60',
}
/** A tappable answer: an option, a word, a sentence card. */
export function Card({ tone = 'idle', onClick, disabled, className = '', children, title }) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} title={title}
      className={`text-start rounded-xl border-2 border-b-4 font-bold leading-snug transition-colors disabled:cursor-default ${TONE[tone]} ${className}`}>
      {children}
    </button>
  )
}
/** ✓ or ✗ beside a marked answer. */
export function Mk({ ok }) {
  const I = ok ? Check : X
  return <I className={`w-4 h-4 lg:w-5 lg:h-5 shrink-0 ${ok ? 'text-[#58a700]' : 'text-[#ea2b2b]'}`} strokeWidth={4} />
}
/** The tone of one marked piece: right, wrong, or (unmarked) picked / idle. */
export const toneOf = (picked, item) => (item === true ? 'right' : item === false ? 'wrong' : picked ? 'picked' : 'idle')
const textSize = 'text-[14px] lg:text-[15px]'

// ── PICK: one option of the paper's ───────────────────────────────────────────
// part: { options: [{ val, text: [en, fr, he] }], correct: val | [vals], cols?: 2 }
function PickPart({ lang, part, value, set, mark, solved }) {
  const locked = solved || mark?.ok
  const shown = solved ? part.options.filter((o) => o.val === value) : part.options
  return (
    <div className={`grid gap-2 ${part.cols === 2 && !solved ? 'sm:grid-cols-2' : ''}`}>
      {shown.map((o) => {
        const picked = value === o.val
        const tone = picked ? toneOf(true, mark ? mark.ok : undefined) : locked ? 'dim' : 'idle'
        return (
          <Card key={o.val} tone={tone} disabled={locked} onClick={() => set(o.val)} className={`flex items-start gap-2.5 px-3 py-2 ${textSize}`}>
            <span className="font-black opacity-50 text-xs mt-[3px]">{o.val}</span>
            <span className="flex-1">{parseInlineText(t3(lang, o.text))}</span>
            {picked && mark && <Mk ok={mark.ok} />}
          </Card>
        )
      })}
    </div>
  )
}
export const PICK = {
  init: () => null,
  complete: (p, v) => v != null,
  mark: (p, v) => ({ ok: [].concat(p.correct).includes(v) }),
  answer: (p) => [].concat(p.correct)[0],
  Comp: PickPart,
}

// ── FILL: blanks in a sentence, each filled from its own options or a shared bank ──
// part: { segs: [[en, fr, he], …] (one more than the blanks), blanks: [{ correct, options? }],
//         bank?: [{ val, text }], oneOf?: [vals] (the blanks take these, any order) }
function FillPart({ lang, part, value, set, mark, solved }) {
  const [active, setActive] = useState(0)
  const locked = solved || mark?.ok
  const optsOf = (i) => part.blanks[i].options || part.bank
  const shared = !part.blanks[0].options
  const nameOf = (i, v) => t3(lang, optsOf(i).find((o) => o.val === v)?.text || ['', '', ''])
  const fill = (v) => {
    const next = [...value]
    if (shared) next.forEach((x, j) => { if (x === v) next[j] = null })
    next[active] = v
    set(next)
    const empty = next.findIndex((x) => x == null)
    if (empty >= 0) setActive(empty)
  }
  return (
    <div className="flex flex-col gap-3">
      <p className="whitespace-pre-line leading-[2.3] text-[15px] lg:text-[17px] font-semibold text-slate-800 dark:text-slate-100">
        {part.segs.map((s, i) => (
          <Fragment key={i}>
            {t3(lang, s)}
            {i < part.blanks.length && (() => {
              const v = value[i]
              const item = mark?.items?.[i]
              const tone = v == null ? 'idle' : toneOf(true, item)
              return (
                <button type="button" disabled={locked} onClick={() => setActive(i)}
                  className={`inline-flex items-center gap-1.5 align-middle min-w-[6.5rem] justify-center mx-1 px-2.5 py-0.5 rounded-lg border-2 font-black leading-normal ${TONE[tone]} ${v == null ? 'border-dashed' : ''} ${!locked && active === i ? 'ring-4 ring-[#1cb0f6]/40' : ''}`}>
                  {v == null ? '…' : nameOf(i, v)}
                  {item != null && <Mk ok={item} />}
                </button>
              )
            })()}
          </Fragment>
        ))}
      </p>
      {!locked && (
        <div className="flex flex-wrap gap-2">
          {optsOf(active).map((o) => {
            const used = shared && value.includes(o.val) && value[active] !== o.val
            return (
              <Card key={o.val} tone={value[active] === o.val ? 'picked' : used ? 'dim' : 'idle'} onClick={() => fill(o.val)} className={`px-3 py-1.5 ${textSize}`}>
                {t3(lang, o.text)}
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
export const FILL = {
  init: (p) => p.blanks.map(() => null),
  complete: (p, v) => v.every((x) => x != null),
  mark: (p, v) => {
    const items = v.map((x, i) => (p.oneOf ? p.oneOf.includes(x) && v.indexOf(x) === i : x === p.blanks[i].correct))
    return { ok: items.every(Boolean), items }
  },
  answer: (p) => (p.oneOf ? [...p.oneOf] : p.blanks.map((b) => b.correct)),
  Comp: FillPart,
}

// ── CHOOSE: n of a bank (or, with no n, every one that fits) ───────────────────
// part: { bank: [{ val, text }], correct: [vals], n?: number }
function ChoosePart({ lang, part, value, set, mark, solved }) {
  const locked = solved || mark?.ok
  const full = part.n && value.length >= part.n
  const toggle = (v) => set(value.includes(v) ? value.filter((x) => x !== v) : full ? value : [...value, v])
  const shown = solved ? part.bank.filter((o) => value.includes(o.val)) : part.bank
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-2">
        {shown.map((o) => {
          const picked = value.includes(o.val)
          const item = picked ? mark?.items?.[o.val] : undefined
          const tone = picked ? toneOf(true, item) : locked || full ? 'dim' : 'idle'
          return (
            <Card key={o.val} tone={tone} disabled={locked} onClick={() => toggle(o.val)} className={`flex items-center gap-2 px-3 py-2 ${textSize}`}>
              {t3(lang, o.text)}{item != null && <Mk ok={item} />}
            </Card>
          )
        })}
      </div>
      {!solved && part.n && (
        <p className="text-xs lg:text-sm font-bold text-slate-500 dark:text-slate-400">
          {t(lang, `${value.length} of ${part.n} chosen`, `${value.length} sur ${part.n} choisis`, `נבחרו ${value.length} מתוך ${part.n}`)}
        </p>
      )}
      {mark?.missing && (
        <p className="text-sm font-bold text-[#c0392b] dark:text-[#ff8a80]">{t(lang, 'Right so far, but not all of them.', 'Juste pour l’instant, mais il en manque.', 'נכון עד עכשיו, אבל לא כולם.')}</p>
      )}
    </div>
  )
}
export const CHOOSE = {
  init: () => [],
  complete: (p, v) => (p.n ? v.length === p.n : v.length > 0),
  mark: (p, v) => {
    const items = Object.fromEntries(v.map((x) => [x, p.correct.includes(x)]))
    const allIn = v.every((x) => p.correct.includes(x))
    const ok = p.n ? allIn : allIn && v.length === p.correct.length
    return { ok, items, missing: !p.n && allIn && !ok }
  },
  answer: (p) => (p.n ? p.correct.slice(0, p.n) : [...p.correct]),
  Comp: ChoosePart,
}

// ── SORT: cards into boxes (tap a card, then a box) ───────────────────────────
// part: { bank: [{ val, text }], boxes: [{ id, title, cap, Pic? }], correct: { box: [vals] } }
const COLS = { 2: 'grid-cols-2', 3: 'grid-cols-3' }
function SortPart({ lang, part, value, set, mark, solved }) {
  const [sel, setSel] = useState(null)
  const locked = solved || mark?.ok
  const placed = new Set(Object.values(value).flat())
  const nameOf = (v) => t3(lang, part.bank.find((b) => b.val === v).text)
  const put = (box) => {
    if (!sel || locked) return
    const b = part.boxes.find((x) => x.id === box)
    if (value[box].length >= b.cap) return
    set({ ...value, [box]: [...value[box], sel] })
    setSel(null)
  }
  const back = (box, v) => { if (!locked) set({ ...value, [box]: value[box].filter((x) => x !== v) }) }
  return (
    <div className="flex flex-col gap-3">
      <div className={`grid gap-2 lg:gap-3 ${COLS[part.boxes.length]}`}>
        {part.boxes.map((b) => {
          const room = value[b.id].length < b.cap
          return (
            <div key={b.id} onClick={() => put(b.id)} role="button" tabIndex={-1}
              className={`flex flex-col rounded-xl border-2 overflow-hidden bg-slate-50 dark:bg-slate-900/60 ${sel && room ? 'border-[#1cb0f6] ring-4 ring-[#1cb0f6]/30 cursor-pointer' : 'border-slate-300 dark:border-slate-600'}`}>
              <div className="px-2.5 py-1 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-100 font-black text-sm lg:text-[15px] text-center">
                {t3(lang, b.title)} <span className="opacity-60">({b.cap})</span>
              </div>
              {b.Pic && <div className="h-[4.5rem] lg:h-20 flex items-center justify-center bg-white" dir="ltr"><b.Pic /></div>}
              <div className="flex flex-col gap-1.5 p-1.5 min-h-[3rem]">
                {value[b.id].map((v) => {
                  const item = mark?.items?.[v]
                  return (
                    <Card key={v} tone={toneOf(true, item)} disabled={locked} onClick={(e) => { e.stopPropagation(); back(b.id, v) }} className="flex items-start gap-1.5 px-2 py-1.5 text-[13px] lg:text-sm">
                      <span className="flex-1">{nameOf(v)}</span>{item != null && <Mk ok={item} />}
                    </Card>
                  )
                })}
                {Array.from({ length: b.cap - value[b.id].length }, (_, i) => (
                  <div key={i} className="rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-600 h-8" />
                ))}
              </div>
            </div>
          )
        })}
      </div>
      {!locked && (
        <div className="grid gap-2 sm:grid-cols-2">
          {part.bank.filter((o) => !placed.has(o.val)).map((o) => (
            <Card key={o.val} tone={sel === o.val ? 'picked' : 'idle'} onClick={() => setSel(sel === o.val ? null : o.val)} className="px-3 py-1.5 text-[13px] lg:text-sm">
              {t3(lang, o.text)}
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
export const SORT = {
  init: (p) => Object.fromEntries(p.boxes.map((b) => [b.id, []])),
  complete: (p, v) => p.boxes.every((b) => v[b.id].length === b.cap),
  mark: (p, v) => {
    const items = {}
    for (const b of p.boxes) for (const x of v[b.id]) items[x] = p.correct[b.id].includes(x)
    return { ok: SORT.complete(p, v) && Object.values(items).every(Boolean), items }
  },
  answer: (p) => Object.fromEntries(p.boxes.map((b) => [b.id, p.correct[b.id].slice(0, b.cap)])),
  Comp: SortPart,
}

// ── ORDER: tap the sentences in order ─────────────────────────────────────────
// part: { bank: [{ val, text }], correct: [vals in order] }
function OrderPart({ lang, part, value, set, mark, solved }) {
  const locked = solved || mark?.ok
  const n = part.correct.length
  const nameOf = (v) => t3(lang, part.bank.find((b) => b.val === v).text)
  return (
    <div className="flex flex-col gap-2">
      <ol className="flex flex-col gap-1">
        {Array.from({ length: n }, (_, i) => {
          const v = value[i]
          const item = mark?.items?.[i]
          return (
            <li key={i} className="flex items-center gap-2">
              <span className="w-7 h-7 shrink-0 rounded-full bg-[#c25e12] text-white font-black text-sm flex items-center justify-center">{i + 1}</span>
              {v ? (
                <Card tone={toneOf(true, item)} disabled={locked} onClick={() => set(value.filter((x) => x !== v))} className={`flex-1 flex items-start gap-2 px-3 py-1.5 ${textSize}`}>
                  <span className="flex-1">{nameOf(v)}</span>{item != null && <Mk ok={item} />}
                </Card>
              ) : <div className="flex-1 h-8 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-600" />}
            </li>
          )
        })}
      </ol>
      {!locked && (
        <div className="flex flex-col gap-1">
          {part.bank.filter((o) => !value.includes(o.val)).map((o) => (
            <Card key={o.val} disabled={value.length >= n} tone={value.length >= n ? 'dim' : 'idle'} onClick={() => set([...value, o.val])} className={`px-3 py-1 ${textSize}`}>
              {t3(lang, o.text)}
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
export const ORDER = {
  init: () => [],
  complete: (p, v) => v.length === p.correct.length,
  mark: (p, v) => {
    const items = v.map((x, i) => x === p.correct[i])
    return { ok: items.length === p.correct.length && items.every(Boolean), items }
  },
  answer: (p) => [...p.correct],
  Comp: OrderPart,
}
