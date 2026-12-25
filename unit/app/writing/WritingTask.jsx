// A unit's timed writing task (kind 'writing' in src/data/units.js): the unit's one
// prompt, plan, write against the clock, have it marked, then fix every mistake in the
// revision workshop. Every attempt is kept (src/lib/essays.js); the student is shown their
// best one here and in My Writing (/unit/#/writing). Once they have a mark it is the first
// thing on this screen, with "Finish your corrections" while corrections are left on it,
// and the button to write again says the best mark counts (Bowen, 23 November 2026). The
// unit's writing on paper is its own task (PaperTask.jsx).
//
// The rules while writing, as on the Dashboard and stricter:
//   - paste, cut, copy and drag-and-drop are blocked, and spell check, autocomplete and
//     writing add-ons (Grammarly, LanguageTool, Chrome's suggestions) off (noAddOns.js);
//   - leaving the page, paste tries and big blocks of text appearing at once are counted
//     and shown to the teacher (and the student) beside the essay;
//   - the clock is the server's: it starts when the essay is started and keeps running if
//     the student leaves. At 0:00 the writing is handed in as it is.
//
// The task's XP: 8 parts for the mark out of 12, 2 for fixing the mistakes (marking.js
// essayScore). Saved when the mark arrives, and again after the corrections.
import { useEffect, useMemo, useRef, useState } from 'react'
import { AlertTriangle, ArrowRight, Bot, CheckCircle2, ClipboardList, Clock, EyeOff, Lock, PenLine, Redo2, RotateCcw, ScrollText, Sparkles, Undo2 } from 'lucide-react'
import TopBar from '../../src/components/TopBar.jsx'
import { essayScore } from '../../../supabase/functions/learn-grade-essay/marking.js'
import { bestOf, correctionsLeft, markEssay, markOf, mistakeKinds, myEssays, newEssayId, saveEssay, saveRevision, shownEssays } from '../../../src/lib/essays.js'
import { dropWriting, keepWriting, keptWriting, newestDraft } from '../../../src/lib/essayKeep.js'
import EssayReport from './EssayReport.jsx'
import { NO_ADDONS, addNames } from './noAddOns.js'
import { useAddOnWatch } from './useAddOnWatch.js'
import RevisionWorkshop from './RevisionWorkshop.jsx'
import { FramesPane, Planner } from './Planner.jsx'
import { kindOf } from './frames.js'
import { fmtDate, markTone } from './look.js'

const countWords = (s) => String(s || '').trim().split(/\s+/).filter(Boolean).length
const MIN_TO_SEND = 50          // the marker will not mark less (marking.js NON_SCORABLE_WORDS)
const BIG_INSERT = 60           // characters arriving in one change: counted as a block
const AUTOSAVE_MS = 12000
const HISTORY = 120

const mmss = (s) => `${String(Math.floor(Math.max(0, s) / 60)).padStart(2, '0')}:${String(Math.max(0, s) % 60).padStart(2, '0')}`

/** The prompt as saved with the essay: what the marker reads, and the title for lists. */
function promptRecord(cfg, p) {
  return {
    id: p.id, title: p.title, task: p.task, guidelines: p.guidelines || [],
    type: cfg.type, focus: cfg.focus ? { label: cfg.focus.label, look: cfg.focus.look } : null,
    minWords: cfg.minWords || 150, paragraphs: cfg.paragraphs || 1, practice: !!cfg.practice,
  }
}

function Button({ children, onClick, disabled, tone = 'violet', className = '' }) {
  const tones = {
    violet: 'bg-violet-600 hover:bg-violet-700 border-violet-800',
    green: 'bg-[#47a602] hover:bg-[#409602] border-[#398501]',
    amber: 'bg-amber-500 hover:bg-amber-600 border-amber-700',
  }
  return (
    <button type="button" onClick={onClick} disabled={disabled}
      className={`flex items-center justify-center rounded-2xl border-b-[5px] px-8 py-4 text-lg font-black uppercase tracking-widest text-white transition-all active:translate-y-[5px] active:border-b-0 disabled:opacity-50 disabled:active:translate-y-0 disabled:active:border-b-[5px] ${tones[tone]} ${className}`}>
      {children}
    </button>
  )
}

export default function WritingTask({ unit, data, task, record: progress, onSave, onQuit, onOpenEssay }) {
  // A unit's end-of-unit writing is `writing`; a short practice write (`practice: true`) is
  // named by its task (`task.writing`), may be shorter than 30 minutes, and is left out of
  // the marks-over-time line (essays.js markedOldestFirst).
  const cfg = useMemo(() => data[task.writing] || data.writing || {}, [data, task.writing])
  const kind = kindOf(cfg.type)
  const unitKey = `${unit.track}/${unit.unit}`
  const minutes = Math.max(cfg.practice ? 5 : 30, cfg.minutes || 30)
  const planMinutes = cfg.practice ? 2 : 5
  const paras = cfg.paragraphs || 1
  const lengthLine = `At least ${cfg.minWords || 150} words in ${paras === 1 ? 'one paragraph' : `${paras} paragraphs`}.`

  const [stage, setStage] = useState('loading')   // loading start plan write marking report revise error
  const [mine, setMine] = useState([])
  const [essay, setEssay] = useState(null)          // the saved row being written or read
  const [body, setBody] = useState('')
  const [plan, setPlan] = useState({})
  const [pane, setPane] = useState('task')
  const [paneOpen, setPaneOpen] = useState(false)   // below lg the panel is a closed bar over the writing box
  const [deadline, setDeadline] = useState(0)
  const [now, setNow] = useState(() => Date.now())
  const [problem, setProblem] = useState('')
  const [notIn, setNotIn] = useState('')            // the hand-in itself did not get through: 'time' at 0:00, 'early' before
  const [hist, setHist] = useState({ stack: [''], i: 0 })

  const flags = useRef({ pasteTries: 0, tabAways: 0, secondsAway: 0, bigInserts: 0 })
  const hiddenAt = useRef(0)
  const lastSaved = useRef('')
  const boxRef = useRef(null)
  const inserting = useRef(false)
  const histTimer = useRef(null)
  const submitting = useRef(false)
  const base = useRef(null)          // the site's time stamp of the last save that got through
  // The latest handIn and saveDraft, for the clock and the autosave timers.
  const latest = useRef({})

  const attempts = useMemo(() => mine.filter((e) => e.unitKey === unitKey && e.taskId === task.id), [mine, unitKey, task.id])
  const marked = attempts.filter((e) => e.status === 'marked')
  const best = bestOf(marked)
  const watch = useMemo(() => mistakeKinds(shownEssays(mine).filter((e) => e.status === 'marked').slice(0, 5)).slice(0, 3), [mine])
  // One prompt a unit (Bowen, 20 November 2026). Writing begun on an earlier prompt is
  // finished on its own, from the prompt saved with it.
  const current = cfg.prompt || null

  /* ---- loading: past attempts, and a draft or unmarked essay to go back to ---- */
  useEffect(() => {
    let alive = true
    myEssays().then((list) => {
      if (!alive) return
      setMine(list)
      setStage('start')
      // Marked after the page was closed: the mark is there, but its XP was never saved.
      const top = bestOf(list.filter((e) => e.unitKey === unitKey && e.taskId === task.id && e.status === 'marked'))
      if (top && !progress?.runs) onSave?.({ score: essayScore(top.report, top.revision), finished: true, saved: { essay: top.id } })
    }).catch((e) => { if (alive) { setProblem(e.message); setStage('start') } })
    return () => { alive = false }
  }, [unitKey, task.id]) // eslint-disable-line react-hooks/exhaustive-deps -- once, with the record the task opened with

  const pending = attempts.find((e) => e.status === 'draft' || e.status === 'submitted' || e.status === 'error')
  const running = stage === 'plan' || stage === 'write'
  const secondsLeft = deadline ? Math.ceil((deadline - now) / 1000) : minutes * 60

  /* ---- the clock ---- */
  useEffect(() => {
    if (!running) return undefined
    const id = setInterval(() => setNow(Date.now()), 500)
    return () => clearInterval(id)
  }, [running])

  const record = (patch = {}) => ({
    id: essay?.id, unitKey, taskId: task.id, classKey: unit.classKey, promptId: essay?.promptId || current?.id,
    prompt: essay?.prompt || promptRecord(cfg, current), minutesAllowed: minutes, body, plan, flags: { ...flags.current }, ...patch,
  })

  /* ---- marking ---- */
  const sendForMarking = async (id) => {
    setStage('marking')
    setProblem('')
    try {
      const marked = await markEssay(id)
      setEssay(marked)
      setMine((list) => [marked, ...list.filter((e) => e.id !== marked.id)])
      onSave?.({ score: essayScore(marked.report, null), finished: true, saved: { essay: marked.id } })
      setStage('report')
    } catch (e) {
      setProblem(e.message)
      setStage('error')
    }
  }

  const handIn = async (timedOut = false) => {
    if (submitting.current) return
    submitting.current = true
    try {
      if (timedOut) flags.current.timedOut = true
      const saved = await saveEssay(record({ flags: { ...flags.current } }), { submit: true })
      if (!saved) throw new Error('Your sign-in has run out. Sign in again on the PRA Learn page.')
      dropWriting(saved.id, 'essay')
      setNotIn('')
      setEssay(saved)
      await sendForMarking(saved.id)
    } catch (e) {
      // Not handed in: the text is still in this box and kept in this browser, and Try again
      // hands it in. (It used to ask for a mark, which a draft never gets.)
      setNotIn(flags.current.timedOut ? 'time' : 'early')
      setProblem(e.message)
      setStage('error')
    } finally {
      submitting.current = false
    }
  }

  // At 0:00 the writing is handed in as it is.
  useEffect(() => {
    if (running && deadline && secondsLeft <= 0) latest.current.handIn?.(true)
  }, [running, deadline, secondsLeft])

  /* ---- saving as they write ---- */
  const saveDraft = async () => {
    // A hand-in on its way carries the text itself; a draft saved behind it would come back
    // "handed in" and send the essay to be marked twice.
    if (!essay?.id || !running || submitting.current) return
    const sig = `${body}\u0000${JSON.stringify(plan)}\u0000${JSON.stringify(flags.current)}`
    if (sig === lastSaved.current) return
    try {
      const saved = await saveEssay(record())
      if (!saved) throw new Error('Your sign-in has run out. Sign in again on the PRA Learn page.')
      lastSaved.current = sig
      base.current = saved.updatedAt
      setProblem('')
      if (saved.status === 'draft' && latest.current.body === body) dropWriting(essay.id, 'essay')
      if (submitting.current) return
      // Past the server's deadline it hands the essay in itself: go straight to marking.
      if (saved && saved.status !== 'draft') { setEssay(saved); sendForMarking(saved.id) }
    } catch (e) { setProblem(e.message) }
  }
  useEffect(() => { latest.current = { handIn, saveDraft, body } })
  // Every change is kept in this browser until the site has it (src/lib/essayKeep.js), so a
  // dropped connection, a closed tab or a flat battery loses nothing.
  useEffect(() => {
    if (running && essay?.id && (body || Object.keys(plan).length)) keepWriting(essay.id, 'essay', { body, plan, flags: { ...flags.current }, base: base.current })
  }, [running, essay?.id, body, plan])

  useEffect(() => {
    if (!running) return undefined
    const id = setInterval(() => latest.current.saveDraft?.(), AUTOSAVE_MS)
    return () => clearInterval(id)
  }, [running])

  // Leaving the page: counted, and the draft saved on the way out.
  useEffect(() => {
    if (!running) return undefined
    const onVis = () => {
      if (document.visibilityState === 'hidden') {
        flags.current.tabAways += 1
        hiddenAt.current = Date.now()
        latest.current.saveDraft?.()
      } else if (hiddenAt.current) {
        flags.current.secondsAway += Math.round((Date.now() - hiddenAt.current) / 1000)
        hiddenAt.current = 0
      }
    }
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [running])

  // A writing add-on working in the box anyway (Grammarly, LanguageTool): the student
  // is told to turn it off, and it is noted for the teacher (flags.addOns).
  const addOns = useAddOnWatch(boxRef, stage === 'write')
  useEffect(() => {
    if (addOns.length) flags.current.addOns = addNames(flags.current.addOns || [], addOns)
  }, [addOns])

  /* ---- starting and going back ---- */
  const start = async () => {
    setProblem('')
    flags.current = { pasteTries: 0, tabAways: 0, secondsAway: 0, bigInserts: 0 }
    setBody(''); setPlan({}); setHist({ stack: [''], i: 0 }); lastSaved.current = ''
    try {
      const fresh = { id: newEssayId(), unitKey, taskId: task.id, classKey: unit.classKey, promptId: current.id, prompt: promptRecord(cfg, current), minutesAllowed: minutes, body: '', plan: {}, flags: { ...flags.current } }
      const saved = await saveEssay(fresh)
      if (!saved) throw new Error('This login cannot save writing.')
      base.current = saved.updatedAt
      setEssay(saved)
      // It starts now, on this device's own clock: a clock that is wrong used to hand in an
      // empty essay at once, or show time the site was not giving.
      setDeadline(Date.now() + minutes * 60000)
      setNow(Date.now())
      setStage('plan')
    } catch (e) { setProblem(e.message) }
  }

  const resume = async (found) => {
    if (found.status !== 'draft') { setEssay(found); sendForMarking(found.id); return }
    // What this browser kept, sent at once; the answer also says what time it is at the site.
    let e = newestDraft(found, keptWriting(found.id, 'essay'))
    let ahead = 0   // how far this device's clock is ahead of the site's
    try {
      const saved = await saveEssay(e)
      if (saved && saved.status !== 'draft') { dropWriting(saved.id, 'essay'); setEssay(saved); sendForMarking(saved.id); return }
      if (saved?.updatedAt) { ahead = Date.now() - Date.parse(saved.updatedAt); base.current = saved.updatedAt }
      if (saved) { e = saved; dropWriting(e.id, 'essay') }
    } catch (err) { base.current = found.updatedAt; setProblem(err.message) }
    const end = Date.parse(e.startedAt) + e.minutesAllowed * 60000 + ahead
    flags.current = { pasteTries: 0, tabAways: 0, secondsAway: 0, bigInserts: 0, ...e.flags }
    setEssay(e); setBody(e.body || ''); setPlan(e.plan || {}); setHist({ stack: [e.body || ''], i: 0 })
    setDeadline(end); setNow(Date.now())
    if (end <= Date.now()) {
      flags.current.timedOut = true
      try { const saved = await saveEssay({ ...e, flags: { ...flags.current } }, { submit: true }); setEssay(saved); sendForMarking(saved.id) } catch (err) { setNotIn('time'); setProblem(err.message); setStage('error') }
      return
    }
    setStage('write')
  }

  const quit = async () => {
    if (running) await saveDraft()
    onQuit?.()
  }

  /* ---- the writing box ---- */
  const pushHist = (val) => setHist((h) => (h.stack[h.i] === val ? h : { stack: h.stack.slice(0, h.i + 1).concat(val).slice(-HISTORY), i: Math.min(h.i + 1, HISTORY - 1) }))
  const change = (val) => {
    if (!inserting.current && val.length - body.length > BIG_INSERT) flags.current.bigInserts += 1
    inserting.current = false
    setBody(val)
    clearTimeout(histTimer.current)
    histTimer.current = setTimeout(() => pushHist(val), 500)
  }
  useEffect(() => () => clearTimeout(histTimer.current), [])
  const undo = () => {
    clearTimeout(histTimer.current)
    let { stack, i } = hist
    if (stack[i] !== body) { stack = stack.slice(0, i + 1).concat(body).slice(-HISTORY); i = stack.length - 1 }
    if (i <= 0) { setHist({ stack, i }); return }
    setHist({ stack, i: i - 1 }); setBody(stack[i - 1])
  }
  const redo = () => { if (hist.i < hist.stack.length - 1) { setHist({ ...hist, i: hist.i + 1 }); setBody(hist.stack[hist.i + 1]) } }
  const onKeyDown = (e) => {
    if (!(e.ctrlKey || e.metaKey)) return
    const k = e.key.toLowerCase()
    if (k === 'z' && !e.shiftKey) { e.preventDefault(); undo() } else if ((k === 'z' && e.shiftKey) || k === 'y') { e.preventDefault(); redo() } else if (k === 'v') { e.preventDefault(); flags.current.pasteTries += 1 }
  }
  const block = (e) => { e.preventDefault(); if (e.type === 'paste' || e.type === 'drop') flags.current.pasteTries += 1 }
  const onBeforeInput = (e) => {
    const t = e.nativeEvent?.inputType || ''
    if (t === 'insertFromPaste' || t === 'insertFromDrop' || t === 'insertFromPasteAsQuotation') { e.preventDefault(); flags.current.pasteTries += 1 }
  }
  const insertFrame = (text) => {
    const box = boxRef.current
    const startAt = box ? box.selectionStart ?? body.length : body.length
    const endAt = box ? box.selectionEnd ?? startAt : startAt
    const before = body.slice(0, startAt)
    const lead = before && !/\s$/.test(before) ? ' ' : ''
    const next = `${before}${lead}${text}${body.slice(endAt)}`
    inserting.current = true
    setBody(next); pushHist(next)
    const caret = before.length + lead.length + text.length
    setTimeout(() => { boxRef.current?.focus(); boxRef.current?.setSelectionRange(caret, caret) }, 0)
  }

  /* ---- after the mark ---- */
  const finishRevision = async (revision) => {
    try {
      const saved = await saveRevision(essay.id, revision)
      if (saved) setEssay(saved)
      dropWriting(essay.id, 'fixes')
      onSave?.({ score: essayScore(essay.report, revision), finished: false, saved: { essay: essay.id } })
    } catch (e) {
      // Stay: the sentences are still on the screen (and kept in this browser), and Finish tries again.
      setProblem(e.message)
      return
    }
    setProblem('')
    onQuit?.()
  }

  /* ---- screens ---- */
  const words = countWords(body)
  const minWords = cfg.minWords || 150
  const p = essay?.prompt || (current ? promptRecord(cfg, current) : {})
  const taskText = (pr) => pr.task
  const guide = (pr) => pr.guidelines || []
  // The prompt as written in the data (it has the plan's examples), or as saved with the essay.
  const promptSrc = current && current.id === p.id ? current : p
  const quitLabel = running ? 'Save & leave' : stage === 'start' ? 'Back' : 'Done'
  const top = (
    <TopBar onQuit={quit} current={0} total={0} progress={running ? Math.min(100, 100 - (secondsLeft / (minutes * 60)) * 100) : stage === 'report' || stage === 'revise' ? 100 : 0}
      modeTitle={cfg.practice ? 'One paragraph' : 'Timed writing'} timeLeft={running ? Math.max(0, secondsLeft) : undefined}
      quitLabel={quitLabel} />
  )

  // While writing: the last save did not get through. The clock and the writing go on.
  const unsaved = running && problem && (
    <p role="status" className="mx-auto mt-3 flex w-fit max-w-[92%] items-start gap-2 rounded-2xl bg-amber-100 px-4 py-2 text-sm font-bold text-amber-900 dark:bg-amber-950/60 dark:text-amber-200">
      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2.5} />{problem} Keep writing: your words are kept on this computer and sent when it can.
    </p>
  )

  if (stage === 'loading') return <div className="min-h-screen bg-slate-50 dark:bg-slate-950">{top}</div>

  if (!current) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950">{top}
        <p className="mx-auto mt-16 max-w-xl text-center text-lg font-bold text-slate-500">This unit has no writing task yet.</p>
      </div>
    )
  }

  if (stage === 'start') {
    return (
      <div className="min-h-screen bg-slate-50 pb-24 dark:bg-slate-950">
        {top}
        <div className="mx-auto max-w-4xl space-y-5 px-4 pt-6 sm:px-6">
          {best && (
            <section className="rounded-[1.5rem] border-2 border-b-4 border-violet-200 bg-white p-5 sm:p-6 dark:border-violet-900 dark:bg-slate-900">
              <p className="mb-3 text-[12px] font-black uppercase tracking-widest text-violet-600 dark:text-violet-400">{marked.length > 1 ? `Your mark · best of ${marked.length}` : 'Your mark'}</p>
              <button type="button" onClick={() => onOpenEssay?.(best.id)} className="group flex w-full items-center gap-4 text-left">
                <span className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl border-b-4 text-white" style={{ background: markTone(markOf(best)).face, borderColor: markTone(markOf(best)).edge }}>
                  <span className="text-2xl font-black leading-none tabular-nums">{best.report?.notMarked ? '–' : markOf(best)}</span>
                  <span className="text-[12px] font-black text-white/85">/ 12</span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-lg font-black text-slate-800 dark:text-white">{best.prompt?.title}</span>
                  <span className="block text-sm font-semibold text-slate-500">{fmtDate(best.submittedAt)} · {best.wordCount} words</span>
                </span>
                <span className="hidden items-center gap-1.5 text-sm font-black text-violet-600 group-hover:underline sm:flex dark:text-violet-400">{'Open the report'} <ArrowRight className="h-4 w-4" strokeWidth={3} /></span>
                <ArrowRight className="h-5 w-5 shrink-0 text-violet-500 sm:hidden" strokeWidth={3} />
              </button>
              {correctionsLeft(best) && (
                <div className="mt-4 flex flex-col items-start justify-between gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center dark:border-slate-800">
                  <span className="text-[15px] font-bold text-slate-600 dark:text-slate-300">{'Your corrections are not finished. They earn the last of this task’s XP.'}</span>
                  <Button tone="amber" onClick={() => { setEssay(best); setStage('revise') }} className="!px-5 !py-2.5 !text-sm">{'Finish your corrections'}</Button>
                </div>
              )}
            </section>
          )}

          <section className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-[12px] font-black uppercase tracking-widest text-violet-600 dark:text-violet-400">{kind.label} · {minutes} minutes</p>
            <h1 className="mt-1 text-3xl font-black leading-tight text-slate-800 sm:text-4xl dark:text-white">{current.title}</h1>
            <p className="mt-4 text-lg font-bold leading-relaxed text-slate-700 dark:text-slate-200">{taskText(current)}</p>
            {guide(current).length > 0 && (
              <ul className="mt-4 space-y-1.5">
                {guide(current).map((g, i) => <li key={i} className="flex items-start gap-3 text-[15px] font-semibold text-slate-600 dark:text-slate-300"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-violet-500" />{g}</li>)}
              </ul>
            )}
            <p className="mt-5 border-t border-slate-100 pt-4 text-sm font-bold text-slate-500 dark:border-slate-800 dark:text-slate-400">
              {lengthLine}
              {cfg.focus && <> This unit: <span className="text-violet-600 dark:text-violet-400">{cfg.focus.label}</span>.</>}
            </p>
          </section>

          <section className="rounded-[1.5rem] border-2 border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <p className="mb-3 text-[12px] font-black uppercase tracking-widest text-slate-500">The rules</p>
            <ul className="grid gap-3 text-[15px] font-semibold text-slate-700 sm:grid-cols-2 dark:text-slate-200">
              <li className="flex gap-3"><Clock className="h-5 w-5 shrink-0 text-violet-500" strokeWidth={2.5} />{`${minutes} minutes, with about ${planMinutes} to plan. The clock keeps going if you leave.`}</li>
              <li className="flex gap-3"><Lock className="h-5 w-5 shrink-0 text-violet-500" strokeWidth={2.5} />No copy and paste, no spell check, no Grammarly or other add-ons.</li>
              <li className="flex gap-3"><EyeOff className="h-5 w-5 shrink-0 text-violet-500" strokeWidth={2.5} />Leaving this page is noted for your teacher.</li>
              <li className="flex gap-3"><PenLine className="h-5 w-5 shrink-0 text-violet-500" strokeWidth={2.5} />At 0:00 your writing is handed in as it is.</li>
            </ul>
          </section>

          {watch.length > 0 && (
            <section className="rounded-[1.5rem] border border-amber-200 bg-amber-50 p-5 dark:border-amber-900 dark:bg-amber-950/30">
              <p className="mb-2 text-[12px] font-black uppercase tracking-widest text-amber-700 dark:text-amber-400">Watch for these: they keep coming back</p>
              <ul className="space-y-1 text-[15px] font-semibold text-amber-900 dark:text-amber-100">
                {watch.map((w) => <li key={w.kind}><b>{w.kind}</b>{w.rule ? `: ${w.rule}` : ''}</li>)}
              </ul>
            </section>
          )}

          {problem && <p className="flex items-start gap-2 rounded-2xl bg-rose-50 p-4 font-bold text-rose-700 dark:bg-rose-950/40 dark:text-rose-300"><AlertTriangle className="h-5 w-5 shrink-0" />{problem}</p>}

          {pending ? (
            <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border-2 border-amber-200 bg-amber-50 px-5 py-4 sm:flex-row dark:border-amber-800 dark:bg-amber-900/20">
              <span className="text-sm font-bold text-amber-800 dark:text-amber-300">
                {pending.status === 'draft'
                  ? `You have unfinished writing: "${pending.prompt?.title}", ${countWords(pending.body)} words.`
                  : `"${pending.prompt?.title}" was handed in but not marked yet.`}
              </span>
              <span className="flex shrink-0 flex-wrap justify-end gap-2">
                {/* An essay the marker cannot mark must not stop the student writing another. */}
                {pending.status !== 'draft' && <button type="button" onClick={start} className="rounded-2xl border-2 border-amber-300 bg-white px-4 py-2.5 text-sm font-black text-amber-800 dark:border-amber-700 dark:bg-slate-900 dark:text-amber-300">Write a new one</button>}
                <Button tone="amber" onClick={() => resume(pending)} className="!px-5 !py-2.5 !text-sm">
                  {pending.status === 'draft' ? 'Go back to it' : 'Mark it now'}
                </Button>
              </span>
            </div>
          ) : (
            <div className="flex flex-col items-end gap-2 sm:flex-row sm:items-center sm:justify-end sm:gap-4">
              {best && <span className="text-sm font-bold text-slate-500">{'Your best mark counts.'}</span>}
              <Button onClick={start}>{best ? `Write it again: ${minutes} minutes` : `Start: ${minutes} minutes`} <ArrowRight className="ml-3 h-6 w-6" /></Button>
            </div>
          )}
        </div>
      </div>
    )
  }

  if (stage === 'plan') {
    return (
      <div className="min-h-screen bg-slate-50 pb-24 dark:bg-slate-950">
        {top}
        {unsaved}
        <div className="mx-auto grid max-w-6xl gap-6 px-4 pt-6 sm:px-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <section className="h-fit rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-24 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-[12px] font-black uppercase tracking-widest text-slate-400">{p.title}</p>
            <p className="mt-2 text-[17px] font-bold leading-relaxed text-slate-800 dark:text-white">{taskText(promptSrc)}</p>
            <ul className="mt-3 space-y-1">{guide(promptSrc).map((g, i) => <li key={i} className="text-[14px] font-semibold text-slate-500 dark:text-slate-400">· {g}</li>)}</ul>
          </section>
          <Planner type={cfg.type} minutes={planMinutes} examples={promptSrc.plan} plan={plan} onChange={setPlan} onStart={() => { setStage('write'); setTimeout(() => boxRef.current?.focus(), 50) }} />
        </div>
      </div>
    )
  }

  if (stage === 'write') {
    const panes = [['task', ScrollText, 'Task'], ['frames', Sparkles, 'Frames'], ['plan', ClipboardList, 'My plan']]
    const low = secondsLeft <= 300
    return (
      <div className="min-h-screen bg-slate-50 pb-24 dark:bg-slate-950">
        {top}
        {unsaved}
        <div className="mx-auto flex max-w-[92rem] flex-col gap-6 px-4 pt-6 sm:px-6 lg:flex-row">
          <aside className="w-full lg:w-[38%]">
            <div className="flex max-h-[calc(100vh-8rem)] flex-col overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-sm lg:sticky lg:top-24 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex gap-1 border-b border-slate-200 bg-slate-50 px-3 py-2.5 dark:border-slate-800 dark:bg-slate-800/50">
                {panes.map(([id, Icon, label]) => (
                  <button key={id} type="button" onClick={() => { setPaneOpen(!paneOpen || pane !== id); setPane(id) }}
                    className={`flex items-center rounded-lg px-3 py-1.5 text-[12px] font-black uppercase tracking-widest transition ${pane === id ? 'bg-violet-600 text-white' : 'text-slate-500 hover:bg-white dark:text-slate-400 dark:hover:bg-slate-800'}`}>
                    <Icon className="mr-1.5 h-3.5 w-3.5" strokeWidth={2.5} />{label}
                  </button>
                ))}
              </div>
              <div className={`overflow-y-auto ${paneOpen ? '' : 'hidden lg:block'}`}>
                {pane === 'task' && (
                  <div className="px-6 py-5">
                    <p className="text-[12px] font-black uppercase tracking-widest text-slate-400">{p.title}</p>
                    <p className="mt-2 text-[17px] font-bold leading-relaxed text-slate-800 dark:text-white">{taskText(promptSrc)}</p>
                    <ul className="mt-3 space-y-1.5">{guide(promptSrc).map((g, i) => <li key={i} className="flex gap-2 text-[15px] font-semibold text-slate-600 dark:text-slate-300"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />{g}</li>)}</ul>
                    <p className="mt-4 border-t border-slate-100 pt-3 text-xs font-bold text-slate-400 dark:border-slate-800">{paras === 1 ? lengthLine : `${lengthLine} Press Enter to start a new paragraph.`}</p>
                  </div>
                )}
                {pane === 'frames' && <FramesPane type={cfg.type} extra={cfg.frames} onInsert={insertFrame} />}
                {pane === 'plan' && <div className="px-6 py-5"><Planner type={cfg.type} examples={promptSrc.plan} plan={plan} onChange={setPlan} compact /></div>}
              </div>
            </div>
          </aside>

          <section className="w-full lg:w-[62%]">
            <div className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-800/50">
                <div className="flex items-center gap-1">
                  <button type="button" onClick={undo} title="Undo (Ctrl+Z)" className="rounded-lg p-2 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700"><Undo2 className="h-4 w-4" strokeWidth={2.5} /></button>
                  <button type="button" onClick={redo} title="Redo (Ctrl+Y)" className="rounded-lg p-2 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700"><Redo2 className="h-4 w-4" strokeWidth={2.5} /></button>
                  <span className="mx-1.5 h-5 w-px bg-slate-200 dark:bg-slate-700" />
                  <span className="flex items-center text-[12px] font-black uppercase tracking-widest text-slate-400"><Lock className="mr-1.5 h-3.5 w-3.5" strokeWidth={2.5} />No paste · no spell check · no add-ons</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-[12px] font-black uppercase tracking-widest tabular-nums ${words >= minWords ? 'text-emerald-600' : 'text-slate-400'}`}>{words} / {minWords}</span>
                  <span className={`flex items-center rounded-xl border-2 px-3 py-1 text-sm font-black tabular-nums ${low ? 'border-rose-300 bg-rose-100 text-rose-600 dark:border-rose-800 dark:bg-rose-950/40' : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}>
                    <Clock className="mr-1.5 h-4 w-4" strokeWidth={3} />{mmss(secondsLeft)}
                  </span>
                </div>
              </div>
              {addOns.length > 0 && (
                <div role="alert" className="flex items-start gap-2 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-sm font-bold text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-200">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2.5} />
                  <span>{`${addOns.join(' and ')} ${addOns.length > 1 ? 'are' : 'is'} working in this box. Turn it off for this site: your writing must be your own. Your teacher sees this on the report.`}</span>
                </div>
              )}
              <textarea
                ref={boxRef}
                data-role="response"
                value={body}
                onChange={(e) => change(e.target.value)}
                onKeyDown={onKeyDown}
                onBeforeInput={onBeforeInput}
                onPaste={block} onCopy={block} onCut={block} onDrop={block} onDragOver={(e) => e.preventDefault()}
                onContextMenu={(e) => e.preventDefault()}
                {...NO_ADDONS}
                placeholder={'Start writing here…'}
                className="h-[28rem] w-full resize-none bg-transparent px-6 py-6 text-lg font-medium leading-[1.9] text-slate-800 placeholder:text-slate-400 focus:outline-none sm:px-8 dark:text-slate-100"
              />
            </div>
            <div className="mt-5 flex flex-col items-center justify-between gap-3 sm:flex-row">
              <span className={`text-sm font-bold ${words >= minWords ? 'text-emerald-600' : 'text-slate-400'}`}>
                {words < MIN_TO_SEND
                  ? `${MIN_TO_SEND - words} more words before you can hand in.`
                  : words < minWords
                    ? `You can hand in, but ${minWords}+ words scores better.`
                    : 'Read it through once, then hand it in.'}
              </span>
              <Button onClick={() => handIn(false)} disabled={words < MIN_TO_SEND}>Hand in <ArrowRight className="ml-3 h-6 w-6" /></Button>
            </div>
          </section>
        </div>
      </div>
    )
  }

  if (stage === 'marking') {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
        {top}
        <div className="mx-auto mt-16 flex max-w-md flex-col items-center rounded-[2rem] border border-slate-200 bg-white p-10 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <span className="mb-4 rounded-full bg-violet-100 p-4 dark:bg-violet-900/40"><Bot className="h-9 w-9 animate-bounce text-violet-600" /></span>
          <h2 className="text-xl font-black text-slate-800 dark:text-white">Your writing is being marked…</h2>
          <p className="mt-2 text-sm font-semibold text-slate-500">This takes up to a minute. Your writing is already saved.</p>
        </div>
      </div>
    )
  }

  if (stage === 'error') {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
        {top}
        <div className="mx-auto mt-16 max-w-lg rounded-[1.5rem] border border-orange-200 bg-orange-50 p-8 dark:border-orange-900 dark:bg-orange-950/30">
          <h2 className="flex items-center gap-2 text-xl font-black text-orange-800 dark:text-orange-300"><AlertTriangle className="h-6 w-6" />{notIn ? 'Not handed in yet' : 'Not marked yet'}</h2>
          <p className="mt-2 font-semibold text-orange-800 dark:text-orange-300">{problem}</p>
          <p className="mt-1 text-sm font-semibold text-orange-700/80 dark:text-orange-400">{notIn ? 'Your writing is kept on this computer. Hand it in again when the internet is back.' : 'Your writing is saved. You can try again now or later from this task.'}</p>
          {essay?.id && <Button tone="amber" className="mt-5" onClick={() => (notIn ? handIn(notIn === 'time') : sendForMarking(essay.id))}><RotateCcw className="mr-2 h-5 w-5" />{notIn ? 'Hand it in' : 'Try again'}</Button>}
          {notIn === 'early' && <button type="button" onClick={() => { setNotIn(''); setStage('write') }} className="mt-3 block font-black text-orange-800 underline underline-offset-4 dark:text-orange-300">Back to my writing</button>}
        </div>
      </div>
    )
  }

  if (stage === 'revise') {
    return (
      <div className="min-h-screen bg-slate-50 pb-24 dark:bg-slate-950">
        {top}
        {problem && <p role="alert" className="mx-auto mt-3 flex w-fit max-w-[92%] items-start gap-2 rounded-2xl bg-amber-100 px-4 py-2 text-sm font-bold text-amber-900 dark:bg-amber-950/60 dark:text-amber-200"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2.5} />{problem} Your corrections are kept on this computer. Press Finish again when it is back.</p>}
        <RevisionWorkshop keepId={essay.id} originalText={essay.body} revisions={essay.report?.revisions || []} onBackToScore={() => setStage('report')} onFinish={finishRevision} />
      </div>
    )
  }

  // The report, then Part 2.
  const r = essay?.report
  const n = r?.revisions?.length || 0
  return (
    <div className="min-h-screen bg-slate-50 pb-24 dark:bg-slate-950">
      {top}
      <div className="mx-auto max-w-5xl px-4 pt-6 sm:px-6">
        <EssayReport essay={essay} />
        {r && !r.notMarked ? (
          <section className="mt-8 rounded-[1.5rem] border-2 border-violet-200 bg-white p-6 shadow-sm sm:p-8 dark:border-violet-900 dark:bg-slate-900">
            <p className="mb-2 text-[12px] font-black uppercase tracking-widest text-violet-600 dark:text-violet-400">Part 2 of 2 · Corrections</p>
            <h2 className="mb-2 text-2xl font-black text-slate-800 dark:text-white">
              {n ? `Now fix the ${n} mistake${n === 1 ? '' : 's'}` : 'No mistakes to fix'}
            </h2>
            <p className="mb-6 max-w-2xl text-[15px] font-medium text-slate-500 dark:text-slate-400">
              {n ? 'One sentence at a time: you see what is wrong and what to write instead, and you type the sentence again. Fixing them earns the last of this task’s XP.' : 'Collect the last of this task’s XP.'}
            </p>
            <div className="flex justify-end"><Button onClick={() => setStage('revise')}>{n ? 'Start corrections' : 'Finish'} <ArrowRight className="ml-3 h-6 w-6" /></Button></div>
          </section>
        ) : (
          <div className="mt-8 flex justify-end"><Button onClick={onQuit}>Back to the unit</Button></div>
        )}
      </div>
    </div>
  )
}
