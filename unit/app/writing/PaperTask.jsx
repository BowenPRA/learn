// A unit's Writing on paper task (kind 'paper' in src/data/units.js): the second writing
// assignment of every English unit, done in class on the printed sheet and marked out of
// 100 by the teacher. Nothing is written on this screen. Before the piece is typed up it
// shows what the class does (the sheet's prompts from the unit's data.js `paper`, and how
// it is marked); once staff have added it (src/lib/essays.js, task 'paper') it shows the
// piece itself (PaperEssay), marked or waiting for the mark. No XP.
import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, Clock, Hourglass, Loader2, NotebookPen, PenLine } from 'lucide-react'
import TopBar from '../../src/components/TopBar.jsx'
import { PAPER_PARTS, isPaper, myEssays, paperScore, paperState } from '../../../src/lib/essays.js'
import PaperEssay from './PaperEssay.jsx'
import { kindOf } from './frames.js'

const LETTERS = ['A', 'B', 'C', 'D']

export default function PaperTask({ unit, data, onQuit }) {
  const cfg = data.paper || {}
  const prompts = cfg.prompts || []
  const minutes = cfg.minutes || 35
  const plan = cfg.planMinutes || 5
  const kind = kindOf(data.writing?.type)
  const unitKey = `${unit.track}/${unit.unit}`
  const [list, setList] = useState(null)
  const [problem, setProblem] = useState('')

  useEffect(() => {
    let alive = true
    myEssays().then((l) => alive && setList(l)).catch((e) => { if (alive) { setProblem(e.message); setList([]) } })
    return () => { alive = false }
  }, [unitKey])
  useEffect(() => { window.scrollTo(0, 0) }, [])

  const essay = useMemo(() => {
    const mine = (list || []).filter((e) => isPaper(e) && e.unitKey === unitKey)
    return mine.find((e) => paperScore(e)) || mine[0] || null
  }, [list, unitKey])
  const state = paperState(essay)

  const card = 'rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900'
  const head = 'mb-3 text-[11px] font-black uppercase tracking-widest text-slate-500'

  return (
    <div className="min-h-screen bg-slate-50 pb-24 dark:bg-slate-950">
      <TopBar onQuit={onQuit} total={0} progress={state === 'marked' ? 100 : 0} modeTitle={'Writing on paper'} quitLabel={'Back'} />
      <div className="mx-auto max-w-4xl space-y-5 px-4 pt-6 sm:px-6">
        {!list ? (
          <div className="flex justify-center pt-20"><Loader2 className="h-10 w-10 animate-spin text-violet-500" /></div>
        ) : essay ? (
          <>
            {state === 'waiting' && (
              <p className="flex items-start gap-3 rounded-2xl border-2 border-violet-200 bg-violet-50 px-5 py-4 text-[15px] font-bold text-violet-900 dark:border-violet-900 dark:bg-violet-950/40 dark:text-violet-100">
                <Hourglass className="mt-0.5 h-5 w-5 shrink-0 text-violet-500" strokeWidth={2.5} />
                {'Waiting for your mark. Your teacher has your sheet; the mark out of 100 shows here when it is ready.'}
              </p>
            )}
            <PaperEssay essay={essay} studentView fixFrom={`${unit.track}/${unit.unit}/paper`} />
          </>
        ) : (
          <>
            <section className={card}>
              <p className="text-[11px] font-black uppercase tracking-widest text-violet-600 dark:text-violet-400">{`Unit ${unit.label} · ${kind.label} · in class`}</p>
              <h1 className="mt-1 text-3xl font-black leading-tight text-slate-800 sm:text-4xl dark:text-white">{'Writing on paper'}</h1>
              <p className="mt-3 flex items-center gap-2 text-sm font-black uppercase tracking-widest text-slate-400"><NotebookPen className="h-4 w-4" strokeWidth={2.5} />{'Not written yet'}</p>
              <ul className="mt-4 space-y-2 text-[16px] font-semibold text-slate-700 dark:text-slate-200">
                <li className="flex gap-3"><PenLine className="mt-0.5 h-5 w-5 shrink-0 text-violet-500" strokeWidth={2.5} />{'You write this in class, on the printed sheet, with a pen: no computer, phone or AI.'}</li>
                <li className="flex gap-3"><Clock className="mt-0.5 h-5 w-5 shrink-0 text-violet-500" strokeWidth={2.5} />{`${minutes} minutes: ${plan} to plan, ${minutes - plan} to write.${prompts.length > 1 ? ' Choose one prompt.' : ''}`}</li>
                <li className="flex gap-3"><Hourglass className="mt-0.5 h-5 w-5 shrink-0 text-violet-500" strokeWidth={2.5} />{'Your teacher types it up and marks it out of 100. Your mark and your sheet show here.'}</li>
              </ul>
            </section>

            {prompts.length > 0 && (
              <section>
                <p className={`${head} px-1`}>{prompts.length > 1 ? 'The prompts · you choose one' : 'The prompt'}</p>
                <div className="space-y-3">
                  {prompts.map((p, i) => (
                    <div key={p.id} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                      {prompts.length > 1 && <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-lg font-black text-violet-700 dark:bg-violet-900/50 dark:text-violet-200">{LETTERS[i]}</span>}
                      <div className="min-w-0">
                        <h2 className="text-lg font-black text-slate-800 dark:text-white">{p.title}</h2>
                        <p className="mt-1 text-[15px] font-semibold leading-relaxed text-slate-600 dark:text-slate-300">{p.task}</p>
                        {p.paragraphs?.length > 0 && (
                          <ol className="mt-2 space-y-1 text-[14px] font-semibold text-slate-500 dark:text-slate-400">
                            {p.paragraphs.map((line, n) => <li key={n}><span className="font-black text-slate-400">{`Paragraph ${n + 1}:`}</span> {line}</li>)}
                          </ol>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section className={card}>
              <p className={head}>{'How it is marked · out of 100'}</p>
              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {PAPER_PARTS.map(([k, label, max]) => (
                  <li key={k} className="flex items-baseline gap-4 py-2">
                    <span className="w-12 shrink-0 text-lg font-black tabular-nums text-slate-800 dark:text-white">{max}</span>
                    <span className="text-[15px] font-bold text-slate-700 dark:text-slate-200">{label}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm font-semibold text-slate-500 dark:text-slate-400">{'Complete sentences counts the share of your sentences that are complete, so writing more never costs you marks.'}</p>
            </section>
          </>
        )}

        {problem && <p className="rounded-2xl bg-rose-50 p-4 font-bold text-rose-700 dark:bg-rose-950/40 dark:text-rose-300">{problem}</p>}

        <button type="button" onClick={onQuit} className="inline-flex items-center gap-2 rounded-2xl border-2 border-b-4 border-slate-200 bg-white px-5 py-3 font-black text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <ArrowLeft className="h-5 w-5" strokeWidth={3} />{`Back to Unit ${unit.label}`}
        </button>
      </div>
    </div>
  )
}
