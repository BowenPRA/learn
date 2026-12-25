// A class's XP in its units, for staff (the class page). First one grid: a row a student, a
// column a unit, each unit's XP out of 100. Pressing a unit opens its own table under the
// grid: a column a task with the XP held out of the XP it is worth. Read-only.
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, ListChecks, Loader2, Trophy } from 'lucide-react'
import { SectionHead } from './ui.jsx'
import { loadClassUnits } from '../lib/unitProgress.js'
import { UNITS, UNIT_XP, taskDone, taskTitle, taskXP, unitHref, unitKey, unitXP } from '../data/units.js'

const TEXT = {
  title: ['XP in units', 'XP theo chủ đề'],
  hint: ['The XP each student holds in every task, out of the XP the task is worth.', 'Số XP mỗi học viên đang có ở từng nhiệm vụ, trên số XP tối đa của nhiệm vụ.'],
  student: ['Student', 'Học viên'],
  total: ['Total', 'Tổng'],
  none: ['Nobody has started this unit yet.', 'Chưa có học viên nào bắt đầu chủ đề này.'],
  open: ['Open the unit', 'Mở chủ đề'],
  answers: ['See every answer', 'Xem mọi câu trả lời'],
  pick: ['XP out of 100. Press a unit to see its tasks.', 'XP trên 100. Bấm vào một chủ đề để xem từng nhiệm vụ.'],
  failed: ['The units did not load. Check the internet and open the page again.', 'Chưa tải được các chủ đề. Kiểm tra mạng rồi mở lại trang.'],
  unit: ['Unit', 'Chủ đề'],
}

/** `students` = the class page's list ({ id, name }). Shows nothing for a class with no units. */
export default function UnitXPTable({ classKey, students, lang }) {
  const units = UNITS.filter((u) => u.classKey === classKey && !u.hidden)
  const [rows, setRows] = useState(null)
  const [failed, setFailed] = useState(false)
  const [open, setOpen] = useState(null)
  useEffect(() => {
    if (!units.length) return undefined
    let alive = true
    loadClassUnits(classKey, students).then((r) => alive && setRows(r)).catch(() => alive && setFailed(true))
    return () => { alive = false }
    // The units of a class never change while the page is open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [classKey, students])
  const t = (k) => TEXT[k][lang === 'vn' ? 1 : 0]
  if (!units.length) return null
  if (failed) return <p className="card mb-8 p-5 font-semibold text-pra-ink-soft">{t('failed')}</p>
  if (!rows) return <div className="mb-8 flex justify-center p-8"><Loader2 className="h-8 w-8 animate-spin text-pra-blue" aria-label="Loading" /></div>
  const sorted = [...students].sort((a, b) => String(a.name).localeCompare(String(b.name)))
  // The unit whose tasks are open: the one pressed, else the newest one anybody has started.
  const begun = [...units].reverse().find((u) => sorted.some((s) => rows[s.id]?.[unitKey(u)]))
  const shown = units.find((u) => unitKey(u) === open) || begun || units[units.length - 1]

  return (
    <section className="mb-8" aria-labelledby="h-unit-xp">
      <SectionHead id="h-unit-xp" icon={Trophy} tone="#F5A623" hint={units.length > 1 ? t('pick') : t('hint')}>{t('title')}</SectionHead>
      {units.length > 1 && (
        <div className="card mb-4 overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-pra-paper align-bottom">
                <th scope="col" className="sticky left-0 z-10 bg-pra-paper px-4 py-2 text-xs font-extrabold uppercase tracking-wide text-pra-ink-soft">{t('student')}</th>
                {units.map((u) => {
                  const on = u === shown
                  return (
                    <th key={unitKey(u)} scope="col" className="p-1.5">
                      <button type="button" onClick={() => setOpen(unitKey(u))} aria-pressed={on} title={u.title}
                        className={`flex min-h-[56px] w-full min-w-[6.5rem] flex-col items-center justify-center rounded-xl border-2 px-2 py-1 text-center transition ${on ? 'border-pra-blue bg-pra-blue text-white' : 'border-pra-line bg-white text-pra-ink hover:border-pra-blue'}`}>
                        <span className="text-xs font-extrabold opacity-80">{t('unit')} {u.label}</span>
                        <span className="line-clamp-2 max-w-[9rem] text-[13px] font-extrabold leading-tight">{lang === 'vn' ? u.titleVn || u.title : u.title}</span>
                      </button>
                    </th>
                  )
                })}
              </tr>
            </thead>
            <tbody>
              {sorted.map((s) => (
                <tr key={s.id} className="border-t-2 border-pra-line">
                  <th scope="row" className="sticky left-0 z-10 whitespace-nowrap bg-white px-4 py-1.5 font-extrabold text-pra-ink">{s.name}</th>
                  {units.map((u) => {
                    const recs = rows[s.id]?.[unitKey(u)]
                    const sum = recs ? unitXP(u, recs) : null
                    const tone = !sum ? 'text-slate-300' : sum.done ? 'bg-pra-green-pale text-pra-green-dark' : sum.xp >= 50 ? 'bg-pra-blue-pale text-pra-blue-deep' : 'bg-pra-sun-pale text-pra-sun-ink'
                    return <td key={unitKey(u)} className="px-2 py-1.5 text-center"><span className={`inline-block min-w-[3.25rem] rounded-lg px-2 py-1 text-sm font-extrabold tabular-nums ${tone}`}>{sum ? sum.xp : '–'}</span></td>
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div className="space-y-4">
        {[shown].map((u) => {
          const key = unitKey(u)
          const started = sorted.filter((s) => rows[s.id]?.[key])
          return (
            <div key={key} className="card overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-pra-line px-4 py-3">
                <h3 className="text-lg font-extrabold text-pra-ink"><span className="mr-2 text-pra-blue">{u.label}</span>{u.title}</h3>
                <span className="flex flex-wrap gap-x-4 gap-y-1">
                  {/* A marked quiz (`breakdown`, the Science Quarter 2 Review): every student's marks and answers. */}
                  {u.tasks.filter((task) => task.breakdown).map((task) => (
                    <Link key={task.id} to={`/t/${encodeURIComponent(classKey)}/answers/${u.track}/${u.unit}/${task.id}`} className="inline-flex items-center gap-1 text-sm font-extrabold text-pra-blue hover:underline">
                      <ListChecks className="h-4 w-4" aria-hidden />{t('answers')}
                    </Link>
                  ))}
                  <a href={unitHref(u, window.location.search)} className="text-sm font-extrabold text-pra-blue hover:underline">{t('open')}</a>
                </span>
              </div>
              {started.length === 0 ? <p className="px-4 py-4 font-semibold text-pra-ink-soft">{t('none')}</p> : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[34rem] border-collapse text-left">
                    <thead>
                      <tr className="bg-pra-paper text-xs font-extrabold uppercase tracking-wide text-pra-ink-soft">
                        <th scope="col" className="sticky left-0 z-10 bg-pra-paper px-4 py-2">{t('student')}</th>
                        {u.tasks.filter((task) => task.xp > 0).map((task) => (
                          <th key={task.id} scope="col" className="px-2 py-2 text-center">{taskTitle(task, lang)}<span className="block font-bold normal-case tracking-normal">/ {task.xp}</span></th>
                        ))}
                        <th scope="col" className="px-4 py-2 text-right">{t('total')}<span className="block font-bold normal-case tracking-normal">/ {UNIT_XP}</span></th>
                      </tr>
                    </thead>
                    <tbody>
                      {sorted.map((s) => {
                        const recs = rows[s.id]?.[key] || {}
                        const sum = unitXP(u, recs)
                        return (
                          <tr key={s.id} className="border-t-2 border-pra-line">
                            <th scope="row" className="sticky left-0 z-10 whitespace-nowrap bg-white px-4 py-2 font-extrabold text-pra-ink">{s.name}</th>
                            {u.tasks.filter((task) => task.xp > 0).map((task) => {
                              const r = recs[task.id]
                              const xp = taskXP(task, r)
                              const tone = !r ? 'text-pra-ink-soft' : xp >= task.xp ? 'bg-pra-green-pale text-pra-green-dark' : taskDone(r) ? 'bg-pra-blue-pale text-pra-blue-deep' : 'bg-pra-sun-pale text-pra-sun-ink'
                              return <td key={task.id} className="px-2 py-2 text-center"><span className={`inline-block min-w-[2.5rem] rounded-lg px-2 py-1 text-sm font-extrabold tabular-nums ${tone}`}>{r ? xp : '–'}</span></td>
                            })}
                            <td className="px-4 py-2 text-right font-black tabular-nums text-pra-ink">
                              {sum.done && <Check className="mr-1 inline h-4 w-4 text-pra-green-deep" strokeWidth={3.5} aria-label="finished" />}{sum.xp}
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
