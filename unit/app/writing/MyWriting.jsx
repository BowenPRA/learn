// My Writing (/unit/#/writing): the student's writing, unit by unit (Bowen, 23 November 2026),
// newest unit first. Each unit has two assignments side by side: the timed writing on the
// site, out of 12 (its best piece: essays.js shownEssays and writingByUnit; the others are
// kept, not shown), and the writing on paper, out of 100. An assignment with nothing yet
// says where it stands and, for the student, opens its task. Under each unit, work still to
// do: a new try not finished, mistakes on paper left to fix (Fix your writing, required once
// set). Then the timed writing's marks over time and the mistakes that keep coming back.
// A piece opens with its report and any note from the teacher (/unit/#/writing/<id>).
// Reads src/lib/essays.js; never writes.
import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, ChevronLeft, Clock, Hourglass, Loader2, MessageSquare, Moon, NotebookPen, PenLine, Sun, Wrench } from 'lucide-react'
import useDarkMode from '../../src/hooks/useDarkMode.js'
import { fixesOf, isPaper, markOf, markedOldestFirst, mistakeKinds, myEssays, shownEssays, writingByUnit } from '../../../src/lib/essays.js'
import { UNITS, unitHref } from '../../../src/data/units.js'
import EssayReport from './EssayReport.jsx'
import PaperEssay, { PaperCard } from './PaperEssay.jsx'
import { TRAITS, fmtDate, fmtMinutes, markTone } from './look.js'

const VIOLET = { face: '#7C5CFF', edge: '#4B2FCF' }


/** The marks over time: the total out of 12 as a line, each part as a faint line under it. */
function Trend({ essays }) {
  const [showParts, setShowParts] = useState(false)
  if (essays.length < 2) {
    return <p className="text-[15px] font-semibold text-slate-500 dark:text-slate-400">Your marks will show here as a line once you have two pieces of writing.</p>
  }
  const W = 640, H = 220, L = 34, R = 34, T = 14, B = 34
  const x = (i) => L + (essays.length === 1 ? 0 : (i * (W - L - R)) / (essays.length - 1))
  const y = (v, max = 12) => T + (1 - v / max) * (H - T - B)
  const path = (vals, max) => vals.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v, max).toFixed(1)}`).join(' ')
  const totals = essays.map(markOf)
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={'Marks over time'}>
        {[0, 3, 6, 9, 12].map((v) => (
          <g key={v}>
            <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="currentColor" className="text-slate-200 dark:text-slate-800" strokeWidth="1" />
            <text x={L - 8} y={y(v) + 4} textAnchor="end" fontSize="11" fontWeight="700" fill="currentColor" className="text-slate-400">{v}</text>
          </g>
        ))}
        {showParts && TRAITS.map((t) => (
          <path key={t.key} d={path(essays.map((e) => e.report.traits[t.key] * 3), 12)} fill="none" stroke={t.ink} strokeWidth="2" strokeDasharray="4 4" opacity="0.8" />
        ))}
        <path d={path(totals, 12)} fill="none" stroke={VIOLET.face} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
        {totals.map((v, i) => (
          <g key={i}>
            <circle cx={x(i)} cy={y(v)} r="7" fill={markTone(v).face} stroke="white" strokeWidth="2.5" />
            <text x={x(i)} y={H - 12} textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor" className="text-slate-400">{fmtDate(essays[i].submittedAt).replace(/ \d{4}$/, '')}</text>
          </g>
        ))}
      </svg>
      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-bold text-slate-500">
        <span className="flex items-center gap-1.5"><span className="h-1 w-5 rounded-full" style={{ background: VIOLET.face }} />Mark out of 12</span>
        {showParts && TRAITS.map((t) => <span key={t.key} className="flex items-center gap-1.5"><span className="h-0.5 w-5 border-t-2 border-dashed" style={{ borderColor: t.ink }} />{t.label}</span>)}
        <button type="button" onClick={() => setShowParts((s) => !s)} className="ml-auto rounded-lg px-2 py-1 font-black uppercase tracking-widest text-violet-600 hover:bg-violet-50 dark:text-violet-400 dark:hover:bg-violet-950/40">
          {showParts ? 'Hide the three parts' : 'Show the three parts'}
        </button>
      </div>
    </div>
  )
}

/** A marked piece of timed writing in a list: mark out of 12, title, date, words, time. */
function EssayRow({ e, onOpen, tries = 1 }) {
  const mark = markOf(e)
  return (
    <button type="button" onClick={() => onOpen(e.id)}
      className="flex w-full items-center gap-4 rounded-2xl border-2 border-b-4 border-slate-200 bg-white px-4 py-3 text-left transition hover:border-violet-300 active:translate-y-0.5 active:border-b-2 dark:border-slate-800 dark:bg-slate-900">
      <span className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl text-white" style={{ background: markTone(mark).face }}>
        <span className="text-lg font-black leading-none">{e.report?.notMarked ? '–' : mark}</span>
        <span className="text-[12px] font-black text-white/80">/12</span>
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-black text-slate-800 dark:text-white">{e.prompt?.title}</span>
        <span className="block truncate text-sm font-semibold text-slate-500">
          {fmtDate(e.submittedAt || e.startedAt)} · {e.wordCount} words
          {e.secondsUsed != null && <> · <Clock className="-mt-0.5 inline h-3.5 w-3.5" /> {fmtMinutes(e.secondsUsed)}</>}
          {tries > 1 && ` · best of ${tries}`}
        </span>
      </span>
      {e.teacherNote && <MessageSquare className="h-5 w-5 shrink-0 text-amber-500" strokeWidth={2.5} aria-label={'Note from your teacher'} />}
      <ArrowRight className="h-5 w-5 shrink-0 text-slate-300" />
    </button>
  )
}

/** An assignment with nothing to show yet: what it is and where it stands; a link for the student. */
function Empty({ href, icon: Icon, text, warn = false }) {
  const cls = `flex min-h-[4.5rem] items-center gap-3 rounded-2xl border-2 border-dashed px-4 py-3 text-[15px] font-bold ${warn ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-300' : 'border-slate-200 text-slate-500 dark:border-slate-700 dark:text-slate-400'}`
  const body = <><Icon className="h-5 w-5 shrink-0" strokeWidth={2.5} /><span className="flex-1">{text}</span>{href && <ArrowRight className="h-5 w-5 shrink-0 opacity-60" />}</>
  return href ? <a href={href} className={`${cls} transition hover:border-violet-300`}>{body}</a> : <p className={cls}>{body}</p>
}

/**
 * The student's own writing, or, for a teacher, one student's (`essays` handed in, with
 * `title` the student's name): the same page without the parts only the writer can use.
 */
export default function MyWriting({ id, onOpen, onBack, essays = null, title = '' }) {
  const [isDark, toggleDark] = useDarkMode()
  const [fetched, setFetched] = useState(null)
  const [error, setError] = useState('')
  const teacher = !!essays
  useEffect(() => {
    if (essays) return undefined
    let alive = true
    myEssays().then((l) => alive && setFetched(l)).catch((e) => { if (alive) { setError(e.message); setFetched([]) } })
    return () => { alive = false }
  }, [essays])
  const all = essays || fetched
  const list = useMemo(() => (all ? shownEssays(all) : null), [all])
  useEffect(() => { document.title = `${title || 'My Writing'} · PRA Learn`; window.scrollTo(0, 0) }, [id, title])

  const marked = useMemo(() => markedOldestFirst(list || []), [list])
  // The mistakes that keep coming back count every marked piece, practice paragraphs too.
  const kinds = useMemo(() => mistakeKinds(markedOldestFirst(list || [], true).slice(-5)).slice(0, 5), [list])
  // Each unit's two assignments, newest unit first (essays.js writingByUnit).
  const units = useMemo(() => writingByUnit([...UNITS].reverse().filter((u) => !u.hidden), all || []), [all])
  const one = id ? (all || []).find((e) => e.id === id) : null
  const search = window.location.search

  const header = (
    <header className="sticky top-0 z-20 border-b-2 border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3">
        <button type="button" onClick={onBack} aria-label={'Back'} className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"><ChevronLeft className="h-6 w-6" strokeWidth={3} /></button>
        <span className="flex h-10 w-10 items-center justify-center rounded-xl text-white" style={{ background: VIOLET.face }}><PenLine className="h-5 w-5" strokeWidth={2.5} /></span>
        <h1 className="flex-1 truncate text-xl font-black tracking-tight text-slate-800 dark:text-white">{title || 'My Writing'}</h1>
        <button type="button" onClick={toggleDark} aria-label="Light or dark" className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">{isDark ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5" />}</button>
      </div>
    </header>
  )

  if (!list) {
    return <div className="min-h-screen bg-slate-50 dark:bg-slate-950">{header}<div className="flex justify-center pt-24"><Loader2 className="h-10 w-10 animate-spin text-violet-500" /></div></div>
  }

  if (id) {
    return (
      <div className="min-h-screen bg-slate-50 pb-20 dark:bg-slate-950">
        {header}
        <main className="mx-auto max-w-5xl px-4 pt-6">
          {one && isPaper(one) ? <PaperEssay essay={one} studentView /> : one?.report ? <EssayReport essay={one} /> : <p className="pt-16 text-center font-bold text-slate-500">That piece of writing is not here.</p>}
          <button type="button" onClick={() => onOpen(null)} className="mt-8 inline-flex items-center gap-2 rounded-2xl border-2 border-b-4 border-slate-200 bg-white px-5 py-3 font-black text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            <ChevronLeft className="h-5 w-5" strokeWidth={3} />All my writing
          </button>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20 dark:bg-slate-950">
      {header}
      <main className="mx-auto max-w-5xl space-y-5 px-4 pt-6">
        {error && <p className="rounded-2xl bg-rose-50 p-4 font-bold text-rose-700 dark:bg-rose-950/40 dark:text-rose-300">{error}</p>}

        {/* Unit by unit: the timed writing (out of 12) and the writing on paper (out of 100). */}
        {units.map((r) => {
          const fx = r.paper ? fixesOf(r.paper) : null
          return (
            <section key={r.key} className="rounded-[2rem] border-2 border-b-4 border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1 px-1">
                <h2 className="min-w-0 text-lg font-black text-slate-800 sm:text-xl dark:text-white"><span className="mr-2 text-violet-600 dark:text-violet-400">{`Unit ${r.unit.label}`}</span>{r.unit.title}</h2>
                {!teacher && <a href={unitHref(r.unit, search)} className="ml-auto text-sm font-black text-violet-600 hover:underline dark:text-violet-400">{'Open the unit'}</a>}
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                <div>
                  <p className="mb-1.5 px-1 text-[12px] font-black uppercase tracking-widest text-slate-400">{'Timed writing · online · out of 12'}</p>
                  {r.best ? <EssayRow e={r.best} onOpen={onOpen} tries={r.tries} />
                    : !teacher && r.open?.status === 'draft' ? <Empty href={unitHref(r.unit, search, r.task.id)} icon={PenLine} text={`Not finished: ${r.open.wordCount} words so far`} warn />
                      : r.open ? <Empty href={teacher ? '' : unitHref(r.unit, search, r.task.id)} icon={Hourglass} text={'Handed in, waiting for the mark'} />
                        : <Empty href={teacher ? '' : unitHref(r.unit, search, r.task.id)} icon={PenLine} text={teacher ? 'Not written yet' : 'Not written yet · start it'} />}
                </div>
                <div>
                  <p className="mb-1.5 px-1 text-[12px] font-black uppercase tracking-widest text-slate-400">{'Writing on paper · in class · out of 100'}</p>
                  {r.paper ? <PaperCard e={r.paper} onOpen={onOpen} />
                    : <Empty href={teacher || !r.paperTask ? '' : unitHref(r.unit, search, r.paperTask.id)} icon={NotebookPen} text={'Not written yet'} />}
                </div>
              </div>
              {/* Work still to do here: a new try at the timed writing, mistakes on paper to fix. */}
              {!teacher && r.best && r.open?.status === 'draft' && (
                <a href={unitHref(r.unit, search, r.task.id)} className="mt-3 flex items-center gap-3 rounded-2xl border-2 border-b-4 border-amber-200 bg-amber-50 px-4 py-2.5 text-sm font-black text-amber-800 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-300">
                  <PenLine className="h-5 w-5 shrink-0" />{`A new try is not finished: ${r.open.wordCount} words so far`}<ArrowRight className="ml-auto h-5 w-5" />
                </a>
              )}
              {!teacher && fx?.total > 0 && !fx.done && (
                <a href={`#/writing/${r.paper.id}/fix`} className="mt-3 flex items-center gap-3 rounded-2xl border-2 border-b-4 border-orange-200 bg-orange-50 px-4 py-2.5 text-sm font-black text-orange-800 dark:border-orange-900 dark:bg-orange-950/30 dark:text-orange-300">
                  <Wrench className="h-5 w-5 shrink-0" />{`Fix your writing on paper: ${fx.count} of ${fx.total} fixed`}<ArrowRight className="ml-auto h-5 w-5" />
                </a>
              )}
            </section>
          )
        })}

        {marked.length >= 2 && (
          <section className="rounded-[2rem] border-2 border-b-4 border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="mb-4 text-lg font-black text-slate-800 dark:text-white">{teacher ? 'Marks over time · timed writing' : 'Your marks over time · timed writing'}</h2>
            <Trend essays={marked} />
          </section>
        )}

        {kinds.length > 0 && (
          <section className="rounded-[2rem] border-2 border-b-4 border-amber-200 bg-amber-50 p-5 sm:p-6 dark:border-amber-900 dark:bg-amber-950/30">
            <h2 className="text-lg font-black text-amber-900 dark:text-amber-100">What keeps coming back</h2>
            <p className="mb-3 text-sm font-semibold text-amber-800/80 dark:text-amber-300/80">{`In ${teacher ? 'the' : 'your'} last ${Math.min(5, marked.length) === 1 ? 'piece' : `${Math.min(5, marked.length)} pieces`} of timed writing.`}</p>
            <ul className="space-y-2">
              {kinds.map((k) => (
                <li key={k.kind} className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 rounded-2xl bg-white/70 px-4 py-2.5 dark:bg-slate-900/50">
                  <span className="font-black text-slate-800 dark:text-white">{k.kind}</span>
                  <span className="text-sm font-bold text-amber-700 dark:text-amber-400">{`in ${k.essays} of ${Math.min(5, marked.length)}`}</span>
                  {k.rule && <span className="w-full text-sm font-semibold text-slate-500 dark:text-slate-400">{k.rule}</span>}
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </div>
  )
}
