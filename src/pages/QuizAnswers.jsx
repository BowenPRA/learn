// A marked unit quiz, question by question, for staff: the Science Quarter 2 Review (Bowen,
// 10 December 2026: each student's score and their answer to every question). A row a
// student with their total and each part's mark, the class average under each part, the
// parts most missed, and one student's answers beside the right ones.
//
//   /t/:classKey/answers/:track/:unit/:task      reached from the class page's XP in units
//
// The marks and answers come from the quiz's saved record (unit/src/utils/quizSave.js:
// `last.marks`, `last.answers`). A quiz handed in before 10 December 2026 saved no answers:
// its marks show, its answers say so. Read-only; staff see the rows the staff_read rule allows.
import { useEffect, useMemo, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight, ListChecks, TriangleAlert, X } from 'lucide-react'
import { BackLink, Loading, Notice, SectionHead } from '../components/ui.jsx'
import { api, DEMO } from '../lib/api.js'
import { useT } from '../lib/i18n.jsx'
import { className } from '../data/subjects.js'
import { findTask, findUnit, unitKey, unitSource } from '../data/units.js'
import { loadClassTask } from '../lib/unitProgress.js'
import { lastOf, sittingOf } from '../../unit/src/utils/quizSave.js'

const DATA = import.meta.glob('../../unit/src/data/*/*/data.js')

const TEXT = {
  every: ['Every answer', 'Mọi câu trả lời'],
  handedIn: ['handed in', 'đã nộp'],
  sitting: ['Sitting now', 'Đang làm'],
  none: ['Not started', 'Chưa làm'],
  average: ['Class average', 'Trung bình lớp'],
  missed: ['Most missed', 'Sai nhiều nhất'],
  missedHint: ['The parts with the lowest class average, out of their marks.', 'Các câu có điểm trung bình lớp thấp nhất.'],
  grid: ['Marks', 'Điểm'],
  gridHint: ['Tap a name to see that student’s answers.', 'Bấm vào tên để xem câu trả lời của học viên đó.'],
  student: ['Student', 'Học viên'],
  total: ['Total', 'Tổng'],
  question: ['Question', 'Câu hỏi'],
  theirs: ['Their answer', 'Câu trả lời'],
  right: ['Right answer', 'Đáp án đúng'],
  mark: ['Mark', 'Điểm'],
  noAnswer: ['no answer', 'không trả lời'],
  noAnswers: ['Handed in before answers were saved: only the marks are kept.', 'Nộp trước khi câu trả lời được lưu: chỉ còn điểm.'],
  noAnswersList: ['Handed in before answers were saved (marks only):', 'Nộp trước khi câu trả lời được lưu (chỉ có điểm):'],
  nobody: ['Nobody has handed it in yet.', 'Chưa có học viên nào nộp bài.'],
  prev: ['Previous', 'Trước'],
  next: ['Next', 'Sau'],
  close: ['Close', 'Đóng'],
  avgOf: ['on average', 'trung bình'],
  notQuiz: ['This task has no marked questions.', 'Nhiệm vụ này không có câu hỏi chấm điểm.'],
}

/* ------------------------------------------------------------ answers as words */
const plain = (s) => String(s ?? '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim()
const optText = (opts, v) => plain((opts || []).find((o) => o.val === v)?.text ?? v)
const bankText = (q, v) => plain((q.bank || q.items || []).find((b) => b.val === v)?.text ?? v)
const blankKeys = (q) => Object.keys(q.blanks || {})
// A blank's name: the words just before it when they are short ("Penguin A"), else the
// quiz's own number ("3. What is …" → 3), else its place.
function blankName(q, i) {
  const before = String(q.textParts?.[i] ?? '').split('\n').map((l) => l.trim()).filter(Boolean).pop() || ''
  if (before && before.length <= 12) return before
  return before.match(/^(\d+)\./)?.[1] || String(i + 1)
}
// A question's words without the paper's number in front (the label shows it).
const stem = (q) => plain(q.title).replace(/^\d+\s*(\([a-z]+\))?(\([iv]+\))?\.?\s*/i, '')
const targetName = (t) => plain(t.title || t.alt || t.id).replace(/\s*\(\d+\)$/, '')

// Placed sentences or words: short words on one line ("shiny, malleable"), sentences one
// to a line, an order numbered.
function placed(q, words) {
  if (q.type === 'order') return words.map((w, i) => `${i + 1}. ${w}`)
  return words.some((w) => w.length > 28 || /[.!?]$/.test(w)) ? words : words.join(', ')
}

/** A student's answer as lines of { name, text } (text null = left empty; an array = one item a line). */
function theirLines(q, a) {
  if (q.type === 'mcq') return [{ name: '', text: a == null ? null : optText(q.options, a) }]
  if (q.type === 'inline' || q.type === 'fill_blank') {
    const keys = blankKeys(q)
    return keys.map((k, i) => {
      const v = a?.[k]
      const text = v == null || String(v).trim() === '' ? null : q.type === 'inline' ? optText(q.blanks[k].options, v) : String(v)
      return { name: keys.length > 1 ? blankName(q, i) : '', text }
    })
  }
  const one = (q.targets || []).length === 1
  return (q.targets || []).map((t) => {
    const vals = a?.[t.id] || []
    return { name: one ? '' : targetName(t), text: vals.length ? placed(q, vals.map((v) => bankText(q, v))) : null }
  })
}

/** The right answer as lines of { name, text }. */
function rightLines(q) {
  if (q.type === 'mcq') return [{ name: '', text: optText(q.options, q.correct) }]
  if (q.type === 'inline' || q.type === 'fill_blank') {
    const keys = blankKeys(q)
    const first = q.blanks[keys[0]]?.oneOf
    // The same words in every blank, any order (15 (a): thermal and sound).
    if (first && keys.every((k) => String(q.blanks[k].oneOf) === String(first))) {
      return [{ name: '', text: `${first.map((v) => optText(q.blanks[keys[0]].options, v)).join(' and ')}, in either order` }]
    }
    return keys.map((k, i) => {
      const b = q.blanks[k]
      const text = q.type === 'inline'
        ? (b.oneOf ? b.oneOf.map((v) => optText(b.options, v)).join(' or ') : optText(b.options, b.correct))
        : String(b.correct)
      return { name: keys.length > 1 ? blankName(q, i) : '', text }
    })
  }
  const one = (q.targets || []).length === 1
  return (q.targets || []).map((t) => {
    const set = q.correctSets?.[t.id] || []
    // More right answers than the box holds (3: "state three"): any of them.
    const any = q.type !== 'order' && t.cap && set.length > t.cap ? `any ${t.cap} of` : ''
    const name = [one ? '' : targetName(t), any].filter(Boolean).join(', ')
    return { name, text: placed(q, set.map((v) => bankText(q, v))) }
  })
}

/* ------------------------------------------------------------ demo records */
// Demo mode has no saved quizzes: each student gets a made-up go, the same every time
// (some parts harder than others), one handed in before answers were kept, one part way
// and the last not started.
function rightAnswer(q) {
  if (q.type === 'mcq') return q.correct
  if (q.type === 'inline' || q.type === 'fill_blank') {
    const keys = blankKeys(q)
    return Object.fromEntries(keys.map((k, i) => [k, q.blanks[k].oneOf ? q.blanks[k].oneOf[i % q.blanks[k].oneOf.length] : q.blanks[k].correct]))
  }
  return Object.fromEntries((q.targets || []).map((t) => [t.id, (q.correctSets?.[t.id] || []).slice(0, t.cap || undefined)]))
}
function wrongAnswer(q) {
  if (q.type === 'mcq') return q.options.find((o) => o.val !== q.correct)?.val
  if (q.type === 'fill_blank') return Object.fromEntries(blankKeys(q).map((k) => [k, 'breathing']))
  if (q.type === 'inline') {
    return Object.fromEntries(blankKeys(q).map((k) => {
      const b = q.blanks[k]
      return [k, b.options.find((o) => o.val !== b.correct && !(b.oneOf || []).includes(o.val))?.val]
    }))
  }
  if (q.type === 'order') return { order: [...(q.correctSets?.order || [])].reverse() }
  const used = new Set(Object.values(q.correctSets || {}).flat())
  const spare = (q.bank || []).map((b) => b.val).filter((v) => !used.has(v))
  return Object.fromEntries((q.targets || []).map((t, i) => [t.id, spare.length ? [spare[i % spare.length]] : []]))
}
function demoRecords(students, questions) {
  const ids = questions.map((q) => q.id)
  const of = questions.reduce((s, q) => s + (q.marks || 1), 0)
  const out = {}
  students.forEach((s, i) => {
    if (i === students.length - 1) return
    const answers = {}
    const marks = {}
    questions.forEach((q, j) => {
      const ok = (i * 5 + j * 3) % 7 > j % 4      // some parts harder than others
      const a = ok ? rightAnswer(q) : wrongAnswer(q)
      answers[q.id] = a
      marks[q.id] = typeof q.mark === 'function' ? Math.max(0, Math.min(q.marks || 1, Number(q.mark(a)) || 0)) : ok ? q.marks || 1 : 0
    })
    if (i === students.length - 2) {
      out[s.id] = { saved: { v: 1, sitting: { kind: 'all', ids, answers: {}, idx: 6, timeLeft: 0 } } }
      return
    }
    const got = ids.reduce((n, id) => n + marks[id], 0)
    const right = ids.filter((id) => marks[id] === (questions.find((q) => q.id === id).marks || 1))
    const last = { right, wrong: ids.filter((id) => !right.includes(id)), marks, score: { got, of }, ...(i === 2 ? null : { answers }) }
    out[s.id] = { best: got / of, saved: { v: 1, last } }
  })
  return out
}

/* ------------------------------------------------------------ the page */
const share = (got, max) => (max ? got / max : 0)
const markTone = (got, max) => (got >= max ? 'bg-pra-green-pale text-pra-green-dark'
  : got > 0 ? 'bg-pra-sun-pale text-pra-sun-ink' : 'bg-pra-coral-pale text-pra-coral-deep')
const avgTone = (s) => (s >= 0.75 ? 'text-pra-green-dark' : s >= 0.5 ? 'text-pra-sun-ink' : 'text-pra-coral-deep')
const fmt = (n) => (Math.round(n * 10) / 10).toString()

export default function QuizAnswers() {
  const { classKey: raw, track, unit: unitId, task: taskId } = useParams()
  const classKey = decodeURIComponent(raw)
  const { lang } = useT()
  const t = (k) => TEXT[k][lang === 'vn' ? 1 : 0]
  const u = findUnit(track, unitId)
  const task = findTask(u, taskId)
  const [state, setState] = useState(null)       // { students, questions, records }
  const [err, setErr] = useState('')
  const [pick, setPick] = useState(null)         // the student whose answers are shown
  const detail = useRef(null)

  useEffect(() => {
    if (!u || task?.kind !== 'quiz') return undefined
    let alive = true
    const load = DATA[`../../unit/src/data/${unitSource(u)}/data.js`]
    Promise.all([api.classOverview(classKey), load ? load() : null, loadClassTask(classKey, unitKey(u), task.id)])
      .then(([cls, mod, recs]) => {
        if (!alive) return
        const data = mod && Object.entries(mod).find(([k]) => k.endsWith('_DATA'))?.[1]
        const questions = data?.assessment?.questions || []
        const students = [...(cls?.students || [])].sort((a, b) => String(a.name).localeCompare(String(b.name)))
        setState({ students, questions, records: DEMO ? demoRecords(students, questions) : recs })
      })
      .catch((e) => alive && setErr(e.message))
    return () => { alive = false }
  }, [classKey, u, task])

  const view = useMemo(() => {
    if (!state) return null
    const { students, questions, records } = state
    const ids = questions.map((q) => q.id)
    const of = questions.reduce((s, q) => s + (q.marks || 1), 0)
    const rows = students.map((s) => {
      const saved = records[s.id]?.saved
      const last = lastOf(saved, ids)
      const status = last ? 'in' : sittingOf(saved, ids) ? 'sitting' : 'none'
      const marks = last?.marks || {}
      const got = last ? (last.score?.got ?? ids.reduce((n, id) => n + (Number(marks[id]) || 0), 0)) : null
      return { s, status, last, marks, got, answers: last?.answers || null }
    })
    // Handed in first, best total first; then part way; then not started.
    const rank = { in: 0, sitting: 1, none: 2 }
    rows.sort((a, b) => rank[a.status] - rank[b.status] || (b.got ?? 0) - (a.got ?? 0) || String(a.s.name).localeCompare(String(b.s.name)))
    const done = rows.filter((r) => r.status === 'in')
    const avg = Object.fromEntries(questions.map((q) => [q.id, done.length ? done.reduce((n, r) => n + (Number(r.marks[q.id]) || 0), 0) / done.length : null]))
    const missed = done.length ? questions
      .map((q) => ({ q, avg: avg[q.id], share: share(avg[q.id], q.marks || 1) }))
      .filter((m) => m.share < 1)
      .sort((a, b) => a.share - b.share)
      .slice(0, 5) : []
    const totalAvg = done.length ? done.reduce((n, r) => n + r.got, 0) / done.length : null
    return { rows, done, avg, missed, of, totalAvg, noAnswers: done.filter((r) => !r.answers) }
  }, [state])

  useEffect(() => { if (pick) detail.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }, [pick])

  const back = `/t/${encodeURIComponent(classKey)}`
  if (!u || !task || task.kind !== 'quiz') return <main className="mx-auto max-w-3xl p-4"><BackLink to={back}>{className(classKey, lang)}</BackLink><Notice tone="bad">{t('notQuiz')}</Notice></main>
  if (!state && !err) return <Loading />
  if (!state) return <main className="mx-auto max-w-3xl p-4"><BackLink to={back}>{className(classKey, lang)}</BackLink><Notice tone="bad">{err}</Notice></main>

  const { questions } = state
  if (!questions.length) return <main className="mx-auto max-w-3xl p-4"><BackLink to={back}>{className(classKey, lang)}</BackLink><Notice tone="bad">{t('notQuiz')}</Notice></main>
  const { rows, done, avg, missed, of, totalAvg, noAnswers } = view
  // A part's name: the paper's label, or its chip where two parts share a label (14 and 14).
  const nameOf = (q) => (q.label && questions.filter((x) => x.label === q.label).length === 1 ? q.label : q.chip || q.label)
  const shown = rows.find((r) => r.s.id === pick && r.status === 'in')
  const doneIds = done.map((r) => r.s.id)
  const step = (d) => { const i = doneIds.indexOf(pick); setPick(doneIds[(i + d + doneIds.length) % doneIds.length]) }

  return (
    <main className="mx-auto max-w-[96rem] px-4 pb-16 pt-6">
      <BackLink to={back}>{className(classKey, lang)}</BackLink>
      <h1 className="page-title mb-1">{u.title}</h1>
      <p className="mb-6 font-bold text-pra-ink-soft">
        {t('every')} · {done.length} / {rows.length} {t('handedIn')}
        {totalAvg != null && <> · {t('average')} {fmt(totalAvg)} / {of}</>}
      </p>

      {noAnswers.length > 0 && (
        <div className="mb-6"><Notice>{t('noAnswersList')} {noAnswers.map((r) => r.s.name).join(', ')}.</Notice></div>
      )}

      {done.length === 0 ? <Notice>{t('nobody')}</Notice> : (
        <section className="mb-8" aria-labelledby="h-missed">
          <SectionHead id="h-missed" icon={TriangleAlert} tone="#D2452F" hint={t('missedHint')}>{t('missed')}</SectionHead>
          <ol className="card divide-y-2 divide-pra-line">
            {missed.map(({ q, avg: a, share: s }) => (
              <li key={q.id} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 px-4 py-3">
                <span className="chip bg-pra-blue-pale py-0.5 font-black text-pra-blue-ink">{nameOf(q)}</span>
                <span className={`font-black tabular-nums ${avgTone(s)}`}>{fmt(a)} / {q.marks || 1}</span>
                <span className="text-sm font-bold text-pra-ink-soft">{t('avgOf')}</span>
                <span className="min-w-0 flex-1 basis-64 font-semibold text-pra-ink">{stem(q)}</span>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="mb-8" aria-labelledby="h-grid">
        <SectionHead id="h-grid" icon={ListChecks} tone="#116DFF" hint={t('gridHint')}>{t('grid')}</SectionHead>
        <div className="card overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-pra-paper text-xs font-extrabold uppercase tracking-wide text-pra-ink-soft">
                <th scope="col" className="sticky left-0 z-10 bg-pra-paper px-4 py-2">{t('student')}</th>
                <th scope="col" className="px-2 py-2 text-center">{t('total')}<span className="block font-bold normal-case tracking-normal opacity-70">/ {of}</span></th>
                {questions.map((q) => (
                  <th key={q.id} scope="col" className="px-1 py-2 text-center normal-case" title={plain(q.title)}>{q.chip || q.label}<span className="block font-bold opacity-70">/ {q.marks || 1}</span></th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const on = r.s.id === pick
                return (
                  <tr key={r.s.id} className={`border-t-2 border-pra-line ${on ? 'bg-pra-blue-pale' : ''}`}>
                    <th scope="row" className={`sticky left-0 z-10 whitespace-nowrap px-4 py-1.5 ${on ? 'bg-pra-blue-pale' : 'bg-white'}`}>
                      {r.status === 'in'
                        ? <button type="button" onClick={() => setPick(on ? null : r.s.id)} aria-expanded={on} className="font-extrabold text-pra-blue hover:underline">{r.s.name}</button>
                        : <span className="font-extrabold text-pra-ink">{r.s.name}</span>}
                      {r.status === 'in' && !r.answers && <span className="ml-2 text-xs font-bold text-pra-sun-ink" title={t('noAnswers')}>marks only</span>}
                    </th>
                    {r.status !== 'in' ? (
                      <td colSpan={questions.length + 1} className="px-2 py-1.5 text-sm font-bold text-pra-ink-soft">{t(r.status === 'sitting' ? 'sitting' : 'none')}</td>
                    ) : (
                      <>
                        <td className="px-2 py-1.5 text-center font-black tabular-nums text-pra-ink">{r.got}</td>
                        {questions.map((q) => {
                          const got = Number(r.marks[q.id]) || 0
                          return <td key={q.id} className="px-0.5 py-1.5 text-center"><span className={`inline-block min-w-[1.9rem] rounded-md px-1 py-0.5 text-sm font-extrabold tabular-nums ${markTone(got, q.marks || 1)}`}>{got}</span></td>
                        })}
                      </>
                    )}
                  </tr>
                )
              })}
            </tbody>
            {done.length > 0 && (
              <tfoot>
                <tr className="border-t-4 border-pra-line bg-pra-paper">
                  <th scope="row" className="sticky left-0 z-10 bg-pra-paper px-4 py-2 text-sm font-extrabold text-pra-ink">{t('average')}</th>
                  <td className={`px-2 py-2 text-center text-sm font-black tabular-nums ${avgTone(share(totalAvg, of))}`}>{fmt(totalAvg)}</td>
                  {questions.map((q) => (
                    <td key={q.id} className={`px-0.5 py-2 text-center text-sm font-black tabular-nums ${avgTone(share(avg[q.id], q.marks || 1))}`}>{fmt(avg[q.id])}</td>
                  ))}
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </section>

      {shown && (
        <section ref={detail} className="card scroll-mt-4 overflow-hidden" aria-labelledby="h-one">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-pra-line px-4 py-3">
            <h2 id="h-one" className="text-xl font-black text-pra-ink">{shown.s.name} <span className="ml-1 tabular-nums text-pra-blue">{shown.got} / {of}</span></h2>
            <div className="flex gap-2">
              {doneIds.length > 1 && <>
                <button type="button" onClick={() => step(-1)} className="btn-ghost inline-flex items-center gap-1 px-3 py-1.5 text-sm"><ChevronLeft className="h-4 w-4" aria-hidden />{t('prev')}</button>
                <button type="button" onClick={() => step(1)} className="btn-ghost inline-flex items-center gap-1 px-3 py-1.5 text-sm">{t('next')}<ChevronRight className="h-4 w-4" aria-hidden /></button>
              </>}
              <button type="button" onClick={() => setPick(null)} className="btn-ghost inline-flex items-center gap-1 px-3 py-1.5 text-sm"><X className="h-4 w-4" aria-hidden />{t('close')}</button>
            </div>
          </div>
          {!shown.answers && <div className="px-4 pt-3"><Notice>{t('noAnswers')}</Notice></div>}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[48rem] border-collapse text-left">
              <thead>
                <tr className="bg-pra-paper text-xs font-extrabold uppercase tracking-wide text-pra-ink-soft">
                  <th scope="col" className="w-[34%] px-4 py-2">{t('question')}</th>
                  <th scope="col" className="w-[28%] px-3 py-2">{t('theirs')}</th>
                  <th scope="col" className="w-[28%] px-3 py-2">{t('right')}</th>
                  <th scope="col" className="px-3 py-2 text-center">{t('mark')}</th>
                </tr>
              </thead>
              <tbody>
                {questions.map((q) => {
                  const max = q.marks || 1
                  const got = Number(shown.marks[q.id]) || 0
                  const theirs = shown.answers ? theirLines(q, shown.answers[q.id]) : null
                  return (
                    <tr key={q.id} className="border-t-2 border-pra-line align-top">
                      <td className="px-4 py-2 text-sm text-pra-ink"><span className="mr-1.5 font-black text-pra-blue-ink">{nameOf(q)}</span>{stem(q)}</td>
                      <td className="px-3 py-2 text-sm"><Lines lines={theirs} empty={t('noAnswer')} tone={got >= max ? 'text-pra-green-dark' : 'text-pra-coral-deep'} /></td>
                      <td className="px-3 py-2 text-sm"><Lines lines={rightLines(q)} tone="text-pra-ink" /></td>
                      <td className="px-3 py-2 text-center"><span className={`inline-block min-w-[3rem] rounded-md px-1.5 py-0.5 text-sm font-extrabold tabular-nums ${markTone(got, max)}`}>{got} / {max}</span></td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </main>
  )
}

function Lines({ lines, empty, tone }) {
  if (!lines) return <span className="text-pra-ink-soft">–</span>
  return (
    <ul className="space-y-0.5">
      {lines.map((l, i) => (
        <li key={i}>
          {l.name && <span className="mr-1 font-bold text-pra-ink-soft">{l.name}:</span>}
          {l.text == null ? <span className="italic text-pra-ink-soft">{empty}</span>
            : Array.isArray(l.text) ? l.text.map((x, k) => <span key={k} className={`block font-semibold ${tone}`}>{x}</span>)
              : <span className={`font-semibold ${tone}`}>{l.text}</span>}
        </li>
      ))}
    </ul>
  )
}
