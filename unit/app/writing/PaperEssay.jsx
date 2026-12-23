// A piece of timed writing done on paper, for the teacher's reader (ClassReader) and, with
// `studentView`, for the student in My Writing (staff-only notes left out): what was
// asked, the date, the mark out of 100 part by part with the sentences to fix, the typed-up
// text (every mistake kept), the plan box and the photos of the sheet. The AI does not mark
// it; the rows, marks and photos are added by staff (supabase/learn-paper-writing.sql,
// essays.js paperScore). When the teacher has set mistakes to fix (essays.js fixesOf), the
// student gets the way into Fix your writing (FixWriting.jsx) under the mark, and the
// teacher sees their answers.
import { useEffect, useState } from 'react'
import { ArrowRight, Check, ImageOff, Loader2, MessageSquare, PenLine, Wrench, X } from 'lucide-react'
import { PAPER_PARTS, fixesOf, paperPhotoUrls, paperScore } from '../../../src/lib/essays.js'
import { measure } from '../../../supabase/functions/learn-grade-essay/marking.js'
import { UNITS } from '../../../src/data/units.js'
import { fmtDate, paperTone, unitLabelOf } from './look.js'

/** A paper piece in a list (My Writing, the class reader): mark out of 100, title, date. */
export function PaperCard({ e, onOpen, unitLabel = '' }) {
  const mark = paperScore(e)?.total ?? null
  const tone = paperTone(mark)
  return (
    <button type="button" onClick={() => onOpen(e.id)}
      className="flex w-full items-center gap-4 rounded-2xl border-2 border-b-4 border-slate-200 bg-white px-4 py-3 text-left transition hover:border-violet-300 active:translate-y-0.5 active:border-b-2 dark:border-slate-800 dark:bg-slate-900">
      <span className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl text-white" style={{ background: tone.face }}>
        <span className="text-lg font-black leading-none">{mark ?? '–'}</span>
        <span className="text-[12px] font-black text-white/80">/100</span>
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-black text-slate-800 dark:text-white">{e.prompt?.title}</span>
        <span className="flex items-center gap-1 truncate text-sm font-semibold text-slate-500">
          <PenLine className="h-3.5 w-3.5 shrink-0" />{unitLabel ? `Unit ${unitLabel} · ` : ''}On paper · {fmtDate(e.submittedAt || e.startedAt)}{mark == null ? ' · not marked yet' : ''}
        </span>
        <FixState e={e} />
      </span>
      {e.teacherNote && <MessageSquare className="h-5 w-5 shrink-0 text-amber-500" strokeWidth={2.5} aria-label="Note from your teacher" />}
      <ArrowRight className="h-5 w-5 shrink-0 text-slate-300" />
    </button>
  )
}

/** Where Fix your writing stands, on a card: "Fix your writing · 3 of 8" or "Fixed". */
function FixState({ e }) {
  const fx = fixesOf(e)
  if (!fx.total) return null
  return fx.done
    ? <span className="mt-0.5 flex items-center gap-1 text-sm font-black text-emerald-600 dark:text-emerald-400"><Check className="h-4 w-4" strokeWidth={3} />Fix your writing · done</span>
    : <span className="mt-0.5 flex items-center gap-1 text-sm font-black text-orange-600 dark:text-orange-400"><Wrench className="h-3.5 w-3.5" strokeWidth={3} />Fix your writing · {fx.count} of {fx.total}</span>
}

/** For the student, under the mark: the way into Fix your writing (/unit/#/writing/<id>/fix). */
function FixLink({ essay, from = '' }) {
  const fx = fixesOf(essay)
  if (!fx.total) return null
  return (
    <a href={`#/writing/${essay.id}/fix${from ? `?from=${from}` : ''}`}
      className="flex items-center gap-4 rounded-[1.5rem] border-b-[5px] px-5 py-4 text-white transition hover:brightness-105 active:translate-y-0.5 active:border-b-2"
      style={{ background: fx.done ? '#58cc02' : '#ff9600', borderColor: fx.done ? '#3e7500' : '#cc7800' }}>
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-black/15">{fx.done ? <Check className="h-6 w-6" strokeWidth={3} /> : <Wrench className="h-6 w-6" strokeWidth={2.5} />}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-xl font-black leading-tight">Fix your writing · {fx.count} of {fx.total}</span>
        <span className="block text-sm font-bold text-white/90">{fx.done ? 'All done. Open it to see your fixed sentences.' : `Your teacher picked ${fx.total} mistakes for you to fix. Fix them all to finish this piece.`}</span>
      </span>
      <ArrowRight className="h-6 w-6 shrink-0" strokeWidth={3} />
    </a>
  )
}

/** For the teacher: each item, the student's own words, their answer, and how it went. */
function FixAnswers({ essay, card, head }) {
  const fx = fixesOf(essay)
  if (!fx.total) return null
  return (
    <section className={card}>
      <p className={head}>Fix your writing · {fx.count} of {fx.total} done{fx.count > fx.fixed ? ` · ${fx.count - fx.fixed} after Show me` : ''}</p>
      <ol className="divide-y divide-slate-100 dark:divide-slate-800">
        {fx.items.map((it, i) => {
          const a = fx.answers[it.id]
          const write = it.kind === 'write'
          return (
            <li key={it.id} className="flex gap-3 px-6 py-3 text-[15px] sm:px-8">
              <span className="mt-0.5 text-xs font-black text-orange-500">{i + 1}</span>
              <div className="min-w-0 flex-1 space-y-1">
                <p><span className="font-black text-orange-600 dark:text-orange-400">{it.label}</span> <span className="font-medium italic text-slate-500 dark:text-slate-400">{write ? it.ask : it.original}</span></p>
                {!a ? <p className="font-bold text-slate-400">Not started.</p> : (
                  <p className="flex gap-2">
                    {a.ok ? <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" strokeWidth={3} aria-label="Done" /> : <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" strokeWidth={3} aria-label="Not yet right" />}
                    <span className="min-w-0">
                      <span className="whitespace-pre-wrap font-semibold text-slate-800 dark:text-slate-100">{a.text}</span>
                      <span className="block text-xs font-bold text-slate-400">
                        {write ? `${a.text ? a.text.trim().split(/\s+/).length : 0} words${a.ok ? '' : `, ${it.minWords} needed`}` : `${a.tries || 0} ${a.tries === 1 ? 'try' : 'tries'}${a.shown ? ', after Show me' : ''}${a.ok ? '' : ', not right yet'}`}
                      </span>
                    </span>
                  </p>
                )}
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

function Breakdown({ score, card, head }) {
  return (
    <section className={card}>
      <p className={head}>The mark, part by part</p>
      <ul className="divide-y divide-slate-100 dark:divide-slate-800">
        {PAPER_PARTS.filter(([k]) => score[k] != null).map(([k, label, max]) => (
          <li key={k} className="flex gap-4 px-6 py-3 sm:px-8">
            <span className="w-16 shrink-0 text-lg font-black tabular-nums text-slate-800 dark:text-white">{score[k]}<span className="text-sm text-slate-400">/{max}</span></span>
            <div className="min-w-0">
              <p className="text-[15px] font-black text-slate-700 dark:text-slate-200">{label}</p>
              {score.notes?.[k] && <p className="text-[14px] font-medium leading-relaxed text-slate-600 dark:text-slate-300">{score.notes[k]}</p>}
            </div>
          </li>
        ))}
      </ul>
      {score.problems?.length > 0 && (
        <>
          <p className={`${head} border-t`}>Sentences to fix · {score.complete} of {score.sentenceCount} complete</p>
          <ol className="divide-y divide-slate-100 dark:divide-slate-800">
            {score.problems.map((x, i) => (
              <li key={i} className="flex gap-3 px-6 py-3 text-[15px] sm:px-8">
                <span className="mt-0.5 text-xs font-black text-rose-500">{i + 1}</span>
                <p className="min-w-0"><span className="font-black text-rose-600 dark:text-rose-400">{x.kind}</span> <span className="font-medium text-slate-700 dark:text-slate-200">{x.quote}</span></p>
              </li>
            ))}
          </ol>
        </>
      )}
    </section>
  )
}

function Photos({ essay }) {
  const [urls, setUrls] = useState(null)
  const [error, setError] = useState('')
  useEffect(() => {
    let alive = true
    paperPhotoUrls(essay).then((u) => alive && setUrls(u)).catch((e) => alive && (setError(e.message || 'The photos did not load.'), setUrls([])))
    return () => { alive = false }
  }, [essay])
  if (!urls) return <div className="flex justify-center py-10"><Loader2 className="h-8 w-8 animate-spin text-violet-500" /></div>
  if (!urls.length) {
    return <p className="flex items-center gap-2 px-6 py-5 text-sm font-bold text-slate-500"><ImageOff className="h-5 w-5" />{error || 'No photos of this sheet.'}</p>
  }
  return (
    <div className="grid gap-4 p-5 sm:grid-cols-2">
      {urls.map(({ url, side }, i) => (
        <a key={url} href={url} target="_blank" rel="noreferrer" className="group block overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800">
          <img src={url} alt={`${side || `Photo ${i + 1}`} of the sheet`} loading="lazy" className="h-auto w-full transition group-hover:opacity-90" />
          <span className="block px-3 py-1.5 text-xs font-black uppercase tracking-widest text-slate-500">{side || `Photo ${i + 1}`} · open full size</span>
        </a>
      ))}
    </div>
  )
}

/** `fixFrom`: where Fix your writing goes back to (main.jsx FixRoute), when opened from a unit's task. */
export default function PaperEssay({ essay, studentView = false, fixFrom = '' }) {
  const p = essay.prompt || {}
  const paper = essay.flags?.paper || {}
  const score = paperScore(essay)
  const mark = score?.total ?? null
  const tone = paperTone(mark)
  const { wordCount, paragraphs } = measure(essay.body || '', p)
  const plan = essay.plan && typeof essay.plan === 'object' ? ['p1', 'p2', 'p3'].map((k) => essay.plan[k] || '') : []
  const card = 'overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900'
  const head = 'border-b border-slate-200 bg-slate-50 px-6 py-3 text-[12px] font-black uppercase tracking-widest text-slate-500 dark:border-slate-800 dark:bg-slate-800/50'
  return (
    <div className="space-y-5">
      <section className={card}>
        <div className="flex flex-wrap items-center gap-5 p-6 sm:p-7">
          <div className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-3xl border-b-[5px] text-white" style={{ background: tone.face, borderColor: tone.edge }}>
            <span className="text-4xl font-black tabular-nums leading-none">{mark ?? '–'}</span>
            <span className="text-xs font-black uppercase tracking-widest text-white/80">/ 100</span>
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[12px] font-black uppercase tracking-widest text-slate-400">{[unitLabelOf(UNITS, essay), 'Writing on paper', fmtDate(essay.submittedAt || essay.startedAt)].filter(Boolean).join(' · ')}</p>
            <h3 className="mt-1 text-2xl font-black leading-tight text-slate-800 dark:text-white">{p.title}</h3>
            <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-bold text-slate-500 dark:text-slate-400">
              <span>{wordCount} words</span>
              <span>{paragraphs} {paragraphs === 1 ? 'paragraph' : 'paragraphs'}</span>
              {essay.minutesAllowed && <span>{essay.minutesAllowed} min, by hand</span>}
            </p>
            <p className="mt-1 text-xs font-bold text-slate-400">{mark == null ? 'Not marked yet.' : studentView ? 'Out of 100. The parts and what to fix are below.' : `Out of 100 on the paper rubric${score.by ? `, by ${score.by}` : ''}.`}</p>
          </div>
        </div>
        {[studentView ? '' : paper.note, score?.notes?.overall].filter(Boolean).map((n) => <p key={n} className="border-t border-slate-200 px-6 py-3 text-[14px] font-semibold text-slate-600 dark:border-slate-800 dark:text-slate-300">{n}</p>)}
      </section>

      {studentView && <FixLink essay={essay} from={fixFrom} />}

      {essay.teacherNote && (
        <section className="rounded-[1.5rem] border-2 border-amber-200 bg-amber-50 p-5 dark:border-amber-900 dark:bg-amber-950/30">
          <p className="mb-1 flex items-center gap-2 text-[12px] font-black uppercase tracking-widest text-amber-700 dark:text-amber-400">
            <MessageSquare className="h-4 w-4" strokeWidth={2.5} /> {studentView ? 'Your teacher' : essay.teacherBy || 'Your note'}
          </p>
          <p className="whitespace-pre-wrap text-[16px] font-semibold leading-relaxed text-amber-900 dark:text-amber-100">{essay.teacherNote}</p>
        </section>
      )}

      {score && <Breakdown score={score} card={card} head={head} />}

      {!studentView && <FixAnswers essay={essay} card={card} head={head} />}

      <section className={card}>
        <p className={head}>{studentView ? 'What you wrote · typed from your sheet, every mistake kept' : 'What the student wrote · typed from the photos, every mistake kept'}</p>
        <p className="whitespace-pre-wrap px-6 py-5 text-[17px] font-medium leading-[1.9] text-slate-800 sm:px-8 dark:text-slate-100">{essay.body}</p>
      </section>

      {plan.some(Boolean) && (
        <section className={card}>
          <p className={head}>{studentView ? 'Your plan' : 'Their plan'}</p>
          <ol className="divide-y divide-slate-100 dark:divide-slate-800">
            {plan.map((line, i) => (
              <li key={i} className="flex gap-3 px-6 py-3 text-[15px] sm:px-8">
                <span className="w-24 shrink-0 font-black text-slate-400">Paragraph {i + 1}</span>
                <span className="font-semibold text-slate-700 dark:text-slate-200">{line || '–'}</span>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className={card}>
        <p className={head}>{studentView ? 'Your sheet' : `The sheet${paper.nameOnSheet ? ` · name written: ${paper.nameOnSheet}` : ''}`}</p>
        <Photos key={essay.id} essay={essay} />
      </section>
    </div>
  )
}
