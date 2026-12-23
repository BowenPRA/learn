// My Writing on the student home page (Bowen, 23 November 2026: "a very easy way to have my
// students access their writing", in place of the My results card): a row a unit, newest
// first, with the unit's two writing assignments side by side, each one tap from its report.
//   Online    the timed writing's best piece out of 12, or Start it / Not finished / Waiting for mark
//   On paper  the piece out of 100, with "Fix your writing" while mistakes set to fix are left,
//             or Waiting for mark / Not written yet (which opens the unit's Writing on paper task)
// "See all my writing" opens My Writing (/unit/#/writing). A report opened here goes back
// here (?from=home). Shown when one of the student's units has timed writing. English only,
// like the English track it belongs to.
import { useEffect, useState } from 'react'
import { ArrowRight, Hourglass, NotebookPen, PenLine, Wrench } from 'lucide-react'
import { SectionHead } from './ui.jsx'
import { fixesLeft, markOf, myEssays, paperScore, writingByUnit } from '../lib/essays.js'
import { unitHref } from '../data/units.js'
import { markTone, paperTone } from '../../unit/app/writing/look.js'

const ROWS = 3

/** One assignment: a mark (or an icon) in a square, what it is, and where it stands. */
function Chip({ href, kind, mark, out, tone, icon: Icon, title, state, warn = false }) {
  const marked = mark != null
  return (
    <a href={href} className={`group flex min-w-0 items-center gap-2.5 rounded-2xl border-2 border-b-4 px-2.5 py-2 transition hover:border-pra-blue active:translate-y-0.5 active:border-b-2 ${marked ? 'border-pra-line bg-white' : 'border-dashed border-pra-line bg-pra-paper'}`}>
      <span className="flex h-11 w-12 shrink-0 flex-col items-center justify-center rounded-xl text-white" style={{ background: marked ? tone.face : '#CBD5E1' }}>
        {marked
          ? <><span className="text-lg font-black leading-none tabular-nums">{mark}</span><span className="text-[12px] font-black text-white/85">/{out}</span></>
          : <Icon className="h-5 w-5" strokeWidth={2.6} aria-hidden />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[12px] font-extrabold uppercase tracking-wide text-pra-ink-soft">{kind}</span>
        <span className={`line-clamp-2 text-sm font-extrabold leading-tight ${warn && !marked ? 'text-[#C2410C]' : 'text-pra-ink'}`}>{marked ? title : state}</span>
        {marked && state && <span className={`block truncate text-xs font-bold ${warn ? 'text-[#C2410C]' : 'text-pra-ink-soft'}`}>{state}</span>}
      </span>
    </a>
  )
}

/** `units`: the student's units with timed writing, newest first. */
export default function WritingCard({ units }) {
  const [list, setList] = useState(null)
  useEffect(() => {
    let alive = true
    myEssays().then((l) => alive && setList(l)).catch(() => alive && setList([]))
    return () => { alive = false }
  }, [])
  const search = window.location.search
  const base = `${import.meta.env.BASE_URL}unit/${search}`
  const report = (e) => `${base}#/writing/${e.id}?from=home`
  const rows = writingByUnit(units, list || []).slice(0, ROWS)

  const online = (r) => {
    const task = unitHref(r.unit, search, r.task.id)
    if (r.best) {
      const m = r.best.report?.notMarked ? '–' : markOf(r.best)
      return <Chip href={report(r.best)} kind={'Online'} mark={m} out={12} tone={markTone(markOf(r.best))} title={r.best.prompt?.title} state={r.open?.status === 'draft' ? 'A new try is not finished' : ''} />
    }
    if (r.open?.status === 'draft') return <Chip href={task} kind={'Online'} icon={PenLine} state={'Not finished'} warn />
    if (r.open) return <Chip href={task} kind={'Online'} icon={Hourglass} state={'Waiting for mark'} />
    return <Chip href={task} kind={'Online'} icon={PenLine} state={'Start it'} />
  }
  const paper = (r) => {
    if (!r.paperTask && !r.paper) return <span />
    const e = r.paper
    if (!e) return <Chip href={unitHref(r.unit, search, r.paperTask.id)} kind={'On paper'} icon={NotebookPen} state={'Not written yet'} />
    const score = paperScore(e)
    if (!score) return <Chip href={report(e)} kind={'On paper'} icon={Hourglass} state={'Waiting for mark'} />
    const fix = fixesLeft(e)
    return <Chip href={report(e)} kind={'On paper'} mark={score.total} out={100} tone={paperTone(score.total)} title={e.prompt?.title} state={fix ? 'Fix your writing' : ''} warn={fix} icon={Wrench} />
  }

  return (
    <section className="mb-8" aria-labelledby="h-writing">
      <div className="flex flex-wrap items-end justify-between gap-x-4">
        <SectionHead id="h-writing" icon={PenLine} tone="#7C5CFF">{'My Writing'}</SectionHead>
        <a href={`${base}#/writing`} className="mb-3 inline-flex items-center gap-1.5 rounded-xl px-2 py-1 text-sm font-extrabold text-pra-blue hover:bg-pra-blue-pale">
          {'See all my writing'} <ArrowRight className="h-4 w-4" strokeWidth={3} aria-hidden />
        </a>
      </div>
      <div className="card divide-y-2 divide-pra-line overflow-hidden">
        {!list ? <p className="p-5 font-semibold text-pra-ink-soft">{'Loading your writing…'}</p> : rows.map((r) => (
          <div key={r.key} className="flex flex-col gap-2.5 p-3.5 sm:flex-row sm:items-center sm:gap-4 sm:p-4">
            <a href={unitHref(r.unit, search)} className="min-w-0 flex-1 rounded-lg hover:text-pra-blue">
              <span className="block text-xs font-extrabold uppercase tracking-wider text-[#6D4AFF]">{`Unit ${r.unit.label}`}</span>
              <span className="block text-lg font-extrabold leading-snug text-pra-ink">{r.unit.title}</span>
            </a>
            <div className="grid grid-cols-2 gap-2 sm:w-[28rem] sm:shrink-0">
              {online(r)}
              {paper(r)}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
