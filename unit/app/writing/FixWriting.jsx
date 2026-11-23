// Fix your writing (/unit/#/writing/<essay id>/fix): the key mistakes the teacher picked in a
// marked piece of writing on paper, one at a time (docs/FIX-YOUR-WRITING-PLAN.md). Each
// shows the student's own sentence, what is wrong with it, and a box holding the same
// sentence with every other mistake already corrected, so only this one is left. The
// student fixes it their own way and it is checked as Fix it your way checks
// (unit/app/tasks/rewrite.js, no AI). After three wrong tries, "Show me" gives one right
// sentence, which the student then types. A `write` item asks for a part they did not
// write; it is done at its word count and the teacher reads it. The answers are saved after
// every check (src/lib/essays.js saveFixes), so a student can stop and come back. The mark
// out of 100 never changes. English only.
import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Lightbulb, Loader2, Trophy } from 'lucide-react'
import TopBar from '../../src/components/TopBar.jsx'
import { fixesOf, getEssay, saveFixes } from '../../../src/lib/essays.js'
import { checkRewrite, fixName } from '../tasks/rewrite.js'
import { NO_ADDONS } from './noAddOns.js'
import { bare, countWords, tidy } from './revision.js'

const KEY = '#ff9600', KEY_DARK = '#cc7800', GREEN = '#58cc02'
const btn = 'rounded-xl font-black uppercase tracking-widest border-b-[4px] active:border-b-0 active:translate-y-[4px] transition-all disabled:opacity-40 disabled:pointer-events-none'
const small = 'text-[11px] font-black uppercase tracking-widest text-slate-400'
const SHOW_AFTER = 3

// What is wrong, for a join item (an exact item says it in its own `note`).
const WRONG = {
  'Comma splice': 'Two sentences are joined with only a comma.',
  'Run-on': 'Two sentences run together with nothing between them.',
}
// The four fixes from the unit, under every join item.
const FOUR = [['Full stop', '.'], ['Semicolon', ';'], ['Comma + FANBOYS', ', so'], ['Subordinator', 'because']]
const kindOf = (item) => (item.kind === 'write' || item.kind === 'exact' ? item.kind : 'join')
const modelOf = (item) => item.model || item.right || ''
// The words and their capitals, without punctuation: did we fix anything else in the sentence?
const wordsOf = (s) => tidy(s).replace(/[^A-Za-z0-9\s]/g, '').replace(/\s+/g, ' ').trim()

function Original({ item }) {
  return (
    <div>
      <p className={small}>Your sentence{item.para ? ` · paragraph ${item.para}` : ''}</p>
      <p className="mt-1 border-l-4 border-slate-200 pl-3 text-[17px] font-medium italic leading-relaxed text-slate-500 dark:border-slate-700 dark:text-slate-400">“{item.original}”</p>
    </div>
  )
}

function Header({ item, index, total }) {
  return (
    <div className="px-4 py-2 text-white flex items-center gap-3" style={{ backgroundColor: KEY }}>
      <div className="text-[11px] font-black uppercase tracking-widest">{item.kind === 'write' ? 'Writing' : 'Sentence'} {index + 1} of {total}</div>
      <div className="text-[11px] font-black uppercase tracking-widest rounded-full bg-white/25 px-2.5 py-0.5">{item.label}</div>
    </div>
  )
}

function NextButton({ onNext, isLast }) {
  return (
    <div className="flex justify-end pt-1">
      <button type="button" onClick={onNext} className={`px-6 py-3 text-white text-sm ${btn}`} style={{ backgroundColor: KEY, borderColor: KEY_DARK }}>
        {isLast ? 'Finish' : 'Next'} <ArrowRight className="w-4 h-4 inline ml-1 -mt-0.5" strokeWidth={3} />
      </button>
    </div>
  )
}

/** One sentence to fix: a join (comma splice, run-on) or an exact item (a verb, a subject). */
function SentenceItem({ item, index, total, saved, onAnswer, onNext, isLast }) {
  const kind = kindOf(item)
  const [text, setText] = useState(saved?.text || item.given)
  const [tries, setTries] = useState(saved?.tries || 0)
  const [shown, setShown] = useState(!!saved?.shown)
  const [msg, setMsg] = useState('')
  const [result, setResult] = useState(saved?.ok ? checkRewrite(item, saved.text) : null)
  const model = modelOf(item)
  const othersFixed = wordsOf(item.original) !== wordsOf(item.given)

  const check = () => {
    if (result?.ok || !text.trim()) return
    const r = checkRewrite(item, text)
    const n = tries + 1
    setTries(n)
    onAnswer(item.id, { text: text.trim(), ok: r.ok, tries: n, fix: r.ok ? r.fix || '' : '', shown })
    if (r.ok) { setResult(r); setMsg('') } else setMsg(r.hint)
  }
  const showMe = () => {
    setShown(true)
    onAnswer(item.id, { text: text.trim(), ok: false, tries, fix: '', shown: true })
  }
  const used = result?.ok && kind === 'join' ? fixName(result) : ''
  const other = item.also && bare(item.also) !== bare(text) ? item.also : model && bare(model) !== bare(text) ? model : ''

  return (
    <div className="rounded-2xl border-2 bg-white dark:bg-slate-900 shadow-sm overflow-hidden" style={{ borderColor: KEY }}>
      <Header item={item} index={index} total={total} />
      <div className="p-4 sm:p-6 space-y-4">
        <Original item={item} />
        <div>
          <p className={small}>What is wrong</p>
          <p className="mt-1 text-[16px] font-semibold leading-relaxed text-slate-700 dark:text-slate-200">
            <span className="font-black text-rose-600 dark:text-rose-400">{item.label}.</span> {kind === 'exact' ? item.note : WRONG[item.label] || ''}
          </p>
          {kind === 'join' && (
            <ul aria-label="Four ways to fix it" className="mt-2 flex flex-wrap gap-2">
              {FOUR.map(([name, mark]) => (
                <li key={name} className="flex items-center gap-2 rounded-lg bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-[13px] font-bold text-slate-600 dark:text-slate-300">
                  {name} <span className="font-black text-slate-900 dark:text-white">{mark}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <p className="text-lg font-black text-slate-800 dark:text-slate-100 leading-snug">
            {othersFixed ? 'We fixed the other mistakes in this sentence. ' : ''}{kind === 'join' ? 'Fix where it should end.' : 'Fix this mistake.'}
          </p>
          <textarea
            value={text}
            onChange={(e) => { setText(e.target.value); setMsg('') }}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); check() } }}
            readOnly={!!result?.ok}
            rows={3}
            autoFocus
            {...NO_ADDONS}
            aria-label="Your fixed sentence"
            className="mt-3 w-full resize-none rounded-xl border-2 border-b-[4px] border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-4 py-3 text-xl font-bold leading-relaxed text-slate-800 dark:text-slate-100 focus:outline-none focus:border-[#ff9600] read-only:bg-slate-50 dark:read-only:bg-slate-900" />
        </div>

        {!result?.ok && (
          <>
            {msg && <p role="alert" className="rounded-xl border-2 border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-900/30 p-3 text-base font-bold text-rose-700 dark:text-rose-200">{msg}</p>}
            {shown && (
              <div className="rounded-xl border-2 border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/30 p-3 text-base font-semibold text-amber-900 dark:text-amber-100">
                <p className="font-black">One right sentence:</p>
                <p className="mt-1 text-lg font-bold">{model}</p>
                <p className="mt-1 text-sm">Type it in the box, then Check.</p>
              </div>
            )}
            <div className="flex flex-wrap items-center justify-between gap-3">
              {tries >= SHOW_AFTER && !shown ? (
                <button type="button" onClick={showMe}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl border-2 border-amber-300 dark:border-amber-700 text-[11px] font-black uppercase tracking-widest text-amber-600 dark:text-amber-400">
                  <Lightbulb className="w-4 h-4" strokeWidth={2.5} /> Show me
                </button>
              ) : <span />}
              <button type="button" onClick={check} disabled={!text.trim()} className={`px-6 py-3 text-white text-sm ${btn}`} style={{ backgroundColor: GREEN, borderColor: '#3e7500' }}>Check</button>
            </div>
          </>
        )}

        {result?.ok && (
          <div className="rounded-2xl border-2 overflow-hidden" style={{ borderColor: GREEN }}>
            <div className="px-4 py-2.5 flex items-center gap-3 text-white" style={{ backgroundColor: GREEN }}>
              <Trophy className="w-5 h-5 shrink-0" strokeWidth={2.5} />
              <div className="font-black">{used ? `Right. You used ${used}.` : 'Right.'}</div>
            </div>
            <div className="bg-white dark:bg-slate-900 p-4 space-y-2 text-base font-semibold text-slate-700 dark:text-slate-200">
              {result.note && <p className="text-amber-700 dark:text-amber-300">{result.note}</p>}
              {!shown && other && <p><span className="font-black">Another way:</span> {other}</p>}
              <NextButton onNext={onNext} isLast={isLast} />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

/** A part the student did not write: a box with a word count; done at `minWords`. */
function WriteItem({ item, index, total, saved, onAnswer, onNext, isLast, keepRef }) {
  const [text, setText] = useState(saved?.text || '')
  const [done, setDone] = useState(!!saved?.ok)
  const [said, setSaid] = useState('')
  const min = Number(item.minWords) || 0
  const n = countWords(text)
  const save = () => {
    const ok = n >= min && n > 0
    onAnswer(item.id, { text: text.trim(), ok, tries: (saved?.tries || 0) + 1 })
    if (ok) setDone(true)
    else setSaid(`Saved. Write at least ${min} words to finish this one.`)
  }
  // Leaving with words in the box keeps them.
  useEffect(() => {
    keepRef.current = () => { if (!done && text.trim() && text.trim() !== (saved?.text || '')) onAnswer(item.id, { text: text.trim(), ok: n >= min && n > 0, tries: saved?.tries || 0 }) }
    return () => { keepRef.current = null }
  })
  return (
    <div className="rounded-2xl border-2 bg-white dark:bg-slate-900 shadow-sm overflow-hidden" style={{ borderColor: KEY }}>
      <Header item={item} index={index} total={total} />
      <div className="p-4 sm:p-6 space-y-3">
        <p className="text-lg font-black text-slate-800 dark:text-slate-100 leading-snug">{item.ask}</p>
        <textarea
          value={text}
          onChange={(e) => { setText(e.target.value); setSaid('') }}
          readOnly={done}
          rows={8}
          autoFocus
          {...NO_ADDONS}
          aria-label="Your writing"
          className="w-full resize-y rounded-xl border-2 border-b-[4px] border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-4 py-3 text-lg font-medium leading-relaxed text-slate-800 dark:text-slate-100 focus:outline-none focus:border-[#ff9600] read-only:bg-slate-50 dark:read-only:bg-slate-900" />
        {done ? (
          <div className="rounded-2xl border-2 overflow-hidden" style={{ borderColor: GREEN }}>
            <div className="px-4 py-2.5 flex items-center gap-3 text-white" style={{ backgroundColor: GREEN }}>
              <Check className="w-5 h-5 shrink-0" strokeWidth={3} />
              <div className="font-black">Done. Your teacher will read it.</div>
            </div>
            <div className="bg-white dark:bg-slate-900 p-4"><NextButton onNext={onNext} isLast={isLast} /></div>
          </div>
        ) : (
          <>
            {said && <p role="status" className="rounded-xl bg-amber-50 dark:bg-amber-950/30 p-3 text-base font-bold text-amber-800 dark:text-amber-200">{said}</p>}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className={`text-sm font-black tabular-nums ${n >= min ? 'text-emerald-600' : 'text-slate-500'}`}>{n} / {min} words</span>
              <button type="button" onClick={save} disabled={!text.trim()} className={`px-6 py-3 text-white text-sm ${btn}`} style={{ backgroundColor: n >= min ? GREEN : KEY, borderColor: n >= min ? '#3e7500' : KEY_DARK }}>
                {n >= min ? 'Done' : 'Save for now'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

/** The end: how many were fixed, and each fixed sentence under the student's own. */
function Finished({ fx, onBack }) {
  const shown = fx.count - fx.fixed
  return (
    <div className="space-y-5">
      <section className="flex flex-col items-center rounded-[2rem] border-2 border-b-4 border-slate-200 bg-white p-6 text-center dark:border-slate-800 dark:bg-slate-900">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl text-white" style={{ background: GREEN }}><Trophy className="h-8 w-8" strokeWidth={2.5} /></span>
        <h1 className="mt-3 text-3xl font-black text-slate-800 dark:text-white">{fx.fixed === fx.total ? `You fixed all ${fx.total}` : `You fixed ${fx.fixed} of ${fx.total}`}</h1>
        {shown > 0 && <p className="mt-1 font-bold text-slate-500">{shown === 1 ? 'And 1 after Show me.' : `And ${shown} after Show me.`}</p>}
      </section>
      <ol className="space-y-3">
        {fx.items.map((it) => {
          const a = fx.answers[it.id] || {}
          return (
            <li key={it.id} className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-[11px] font-black uppercase tracking-widest text-orange-600 dark:text-orange-400">{it.label}{a.shown ? ' · after Show me' : ''}</p>
              {it.kind === 'write'
                ? <p className="mt-1 text-[15px] font-semibold italic text-slate-500 dark:text-slate-400">{it.ask}</p>
                : <p className="mt-1 text-[15px] font-medium italic text-slate-500 dark:text-slate-400">“{it.original}”</p>}
              <p className="mt-1 flex gap-2 text-[17px] font-bold leading-relaxed text-slate-800 dark:text-slate-100">
                <Check className="mt-1 h-5 w-5 shrink-0 text-emerald-500" strokeWidth={3} /><span className="whitespace-pre-wrap">{a.text}</span>
              </p>
            </li>
          )
        })}
      </ol>
      <button type="button" onClick={onBack} className="inline-flex items-center gap-2 rounded-2xl border-2 border-b-4 border-slate-200 bg-white px-5 py-3 font-black text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        <ArrowLeft className="h-5 w-5" strokeWidth={3} />Back to your writing
      </button>
    </div>
  )
}

export default function FixWriting({ id, onBack }) {
  const [essay, setEssay] = useState(undefined)   // undefined loading, null not found
  const [answers, setAnswers] = useState({})
  const [pos, setPos] = useState(null)
  const [error, setError] = useState('')
  const queue = useRef(Promise.resolve())
  const keepRef = useRef(null)
  const latest = useRef({})   // the answers as last given, for the next save

  useEffect(() => {
    let alive = true
    getEssay(id).then((e) => {
      if (!alive) return
      const fx = fixesOf(e)
      setEssay(e || null)
      setAnswers(fx.answers)
      latest.current = fx.answers
      const first = fx.items.findIndex((it) => !fx.answers[it.id]?.ok)
      setPos(first < 0 ? fx.items.length : first)
    }).catch((e) => { if (alive) { setError(e.message); setEssay(null) } })
    return () => { alive = false }
  }, [id])
  useEffect(() => { document.title = 'Fix your writing · PRA Learn'; window.scrollTo(0, 0) }, [pos])

  const fx = useMemo(() => fixesOf(essay ? { ...essay, revision: { answers } } : null), [essay, answers])

  // Each answer is saved as it is given, one save after another.
  const onAnswer = (itemId, answer) => {
    const all = { ...latest.current, [itemId]: answer }
    latest.current = all
    setAnswers(all)
    queue.current = queue.current.then(() => saveFixes(essay, all)).then(() => setError(''), (e) => setError(e.message || 'Not saved.'))
  }
  const quit = async () => {
    keepRef.current?.()
    await queue.current
    onBack()
  }
  const next = () => {
    const after = fx.items.findIndex((it, i) => i > pos && !answers[it.id]?.ok)
    const before = fx.items.findIndex((it) => !answers[it.id]?.ok)
    setPos(after >= 0 ? after : before >= 0 ? before : fx.items.length)
  }

  const item = essay && pos != null ? fx.items[pos] : null
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 font-sans">
      <TopBar onQuit={quit} modeTitle="Fix your writing" current={fx.count} total={fx.total} quitLabel="Back" />
      <main className="flex-1 w-full max-w-3xl mx-auto p-3 sm:p-5 pb-16 space-y-4">
        {essay === undefined ? (
          <div className="flex justify-center pt-20"><Loader2 className="h-10 w-10 animate-spin text-orange-500" /></div>
        ) : !fx.total ? (
          <div className="pt-16 text-center">
            <p className="font-bold text-slate-500">{essay ? 'There is nothing to fix on this piece of writing.' : error || 'That piece of writing is not here.'}</p>
            <button type="button" onClick={onBack} className={`mt-5 px-6 py-3 text-white text-sm ${btn}`} style={{ backgroundColor: KEY, borderColor: KEY_DARK }}>Back</button>
          </div>
        ) : !item ? (
          <Finished fx={fx} onBack={quit} />
        ) : (
          <>
            {pos === 0 && fx.count === 0 && (
              <p className="rounded-2xl border-2 border-orange-200 bg-orange-50 px-5 py-4 text-[15px] font-bold text-orange-900 dark:border-orange-900 dark:bg-orange-950/40 dark:text-orange-100">
                {`Your teacher picked ${fx.total} mistakes from “${essay.prompt?.title || 'your writing'}”. Fix each one. Your answers are saved as you go.`}
              </p>
            )}
            {item.kind === 'write'
              ? <WriteItem key={item.id} item={item} index={pos} total={fx.total} saved={answers[item.id]} onAnswer={onAnswer} onNext={next} isLast={fx.count === fx.total} keepRef={keepRef} />
              : <SentenceItem key={item.id} item={item} index={pos} total={fx.total} saved={answers[item.id]} onAnswer={onAnswer} onNext={next} isLast={fx.count === fx.total} />}
          </>
        )}
        {error && fx.total > 0 && <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm font-bold text-rose-700 dark:bg-rose-950/40 dark:text-rose-300">{error}</p>}
      </main>
    </div>
  )
}
