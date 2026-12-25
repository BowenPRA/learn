import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, KeyRound, Loader2, Lock, Pencil, Printer, Trash2, Unlock, UserPlus, X } from 'lucide-react'
import { BackLink, Bar, Loading, Notice } from '../components/ui.jsx'
import { api } from '../lib/api.js'
import { CARDS_KEY } from '../lib/cards.js'
import { UNITS, UNIT_XP, unitKey, unitXP } from '../data/units.js'
import { className, splitClass, subjectLook } from '../data/subjects.js'
import { foldName } from '../../supabase/functions/learn-accounts/lib.js'

// A tutor's own students (supabase/learn-tutoring.sql): Bowen, 3 December 2026, "my side
// classes where I can make student accounts and give them courses that I can assign ...
// not visible by anyone other than me". Only a tutor reaches this page, and the database
// gives them only their own students. English only: it is one person's page.

// Every course (units track): the tutoring courses first, then PRA Learn's own.
function allCourses() {
  const by = new Map()
  for (const u of UNITS.filter((x) => !x.hidden)) {
    if (!by.has(u.track)) by.set(u.track, { track: u.track, name: className(u.classKey, 'en'), subject: splitClass(u.classKey)[0], tutoring: !!u.tutoring, units: [] })
    by.get(u.track).units.push(u)
  }
  const list = [...by.values()]
  return [...list.filter((c) => c.tutoring), ...list.filter((c) => !c.tutoring)]
}
const COURSES = allCourses()

const seen = (iso) => {
  if (!iso) return 'never'
  const d = new Date(iso)
  const days = Math.floor((Date.now() - d.getTime()) / 86400000)
  if (days < 1) return 'today'
  if (days < 2) return 'yesterday'
  if (days < 14) return `${days} days ago`
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
}

export default function Tutoring() {
  const navigate = useNavigate()
  const courses = COURSES
  const [data, setData] = useState(null)
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState('')            // what is running: 'add', '<id>:make', …
  const [newName, setNewName] = useState('')

  const load = useCallback(() => api.tutees().then(setData).catch((e) => setErr(e.message)), [])
  useEffect(() => { load() }, [load])

  const run = async (key, fn) => {
    setBusy(key)
    setErr('')
    try { await fn() } catch (e) { setErr(e.message) } finally { setBusy('') }
  }
  // stillIn: the old device could not be signed out.
  const toCards = (cards, stillIn = false, failed = '') => {
    try { sessionStorage.setItem(CARDS_KEY, JSON.stringify({ class_key: 'tutoring', cards: cards.map((c) => ({ ...c, student_id: c.tutee_id })), still_in: stillIn, failed })) } catch { /* ignore */ }
    navigate('/tutoring/cards')
  }

  const add = (e) => {
    e.preventDefault()
    const name = newName.trim()
    if (!name) return
    run('add', async () => { await api.addTutee(name); setNewName(''); await load() })
  }

  if (!data && err) return <div className="mx-auto max-w-3xl p-4"><Notice tone="bad">{err}</Notice></div>
  if (!data) return <Loading />

  // { tuteeId: { unitKey: { task: record } } }
  const progress = {}
  for (const g of data.progress) ((progress[g.tutee_id] ||= {})[g.unit_key] ||= {})[g.part] = { best: Number(g.best) || 0, last: g.last == null ? null : Number(g.last), runs: g.runs }
  const noLogin = data.tutees.filter((s) => s.login === 'none')

  return (
    <main className="mx-auto max-w-5xl px-4 pb-16 pt-6">
      <BackLink to="/">My classes</BackLink>
      <h1 className="page-title mb-1">Tutoring</h1>
      <p className="mb-5 font-semibold text-pra-ink-soft">Your own students and the courses you give them. Only you see this page; they are not in The Current.</p>

      {err && <div className="mb-4"><Notice tone="bad">{err}</Notice></div>}

      <form onSubmit={add} className="card mb-6 flex flex-wrap items-end gap-3 p-4 sm:p-5">
        <label className="min-w-[200px] flex-1">
          <span className="eyebrow mb-1 block">Add a student</span>
          <input className="field" value={newName} onChange={(e) => setNewName(e.target.value)} maxLength={40} placeholder="Their name, as they will see it" />
        </label>
        <button type="submit" className="btn-primary" disabled={!!busy || !newName.trim()}>
          {busy === 'add' ? <Loader2 className="h-5 w-5 animate-spin" /> : <UserPlus className="h-5 w-5" />} Add
        </button>
      </form>

      {data.tutees.length === 0
        ? <Notice>No students yet. Add one above, then make their login.</Notice>
        : (
          <div className="space-y-4">
            {data.tutees.map((s) => (
              <Student key={s.id} s={s} courses={courses} records={progress[s.id] || {}} busy={busy} run={run} load={load} toCards={toCards} />
            ))}
          </div>
        )}

      {noLogin.length > 1 && (
        <button type="button" className="btn-soft mt-4" disabled={!!busy}
          onClick={() => run('makeall', async () => {
            const made = []
            const failed = []
            for (const s of noLogin) {
              try { made.push(await api.tutoring({ action: 'make', tutee_id: s.id })) } catch (e) { failed.push(`${s.name}: ${e.message}`) }
            }
            await load()
            if (failed.length) setErr(failed.join(' '))
            if (made.length) toCards(made, false, failed.join('; '))
          })}>
          {busy === 'makeall' ? <Loader2 className="h-5 w-5 animate-spin" /> : <KeyRound className="h-5 w-5" />} Make logins for all {noLogin.length} without one
        </button>
      )}
      <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-pra-ink-soft"><Printer className="h-4 w-4 shrink-0" /> Making a login or a new code opens their card to print. They sign in at learn.pra.edu.vn with the name and code on it.</p>
    </main>
  )
}

function Student({ s, courses, records, busy, run, load, toCards }) {
  const [renaming, setRenaming] = useState(false)
  const [name, setName] = useState(s.name)
  const [login, setLogin] = useState(foldName(s.name))
  const mine = new Set(s.courses)
  const tutoring = courses.filter((c) => c.tutoring)
  const others = courses.filter((c) => !c.tutoring)
  const key = (what) => `${s.id}:${what}`

  const setCourse = (track, on) => run(key(`c:${track}`), async () => {
    const next = on ? [...mine, track] : [...mine].filter((x) => x !== track)
    await api.updateTutee(s.id, { courses: next })
    await load()
  })
  const rename = (e) => {
    e.preventDefault()
    if (!name.trim() || name.trim() === s.name) { setRenaming(false); return }
    run(key('name'), async () => { await api.updateTutee(s.id, { name: name.trim() }); setRenaming(false); await load() })
  }
  const make = () => run(key('make'), async () => {
    const res = await api.tutoring({ action: 'make', tutee_id: s.id, username: login })
    await load()
    toCards([res])
  })
  const reset = () => run(key('reset'), async () => {
    if (!window.confirm(`Give ${s.name} a new code? The old one stops working, and they will be signed out.`)) return
    const res = await api.tutoring({ action: 'reset', tutee_id: s.id })
    toCards([res], res.signed_out === false)
  })
  const block = (on) => run(key('block'), async () => { await api.tutoring({ action: on ? 'disable' : 'enable', tutee_id: s.id }); await load() })
  const remove = () => {
    if (!window.confirm(`Remove ${s.name}? Their login and all their XP are deleted. This cannot be undone.`)) return
    run(key('remove'), async () => { await api.tutoring({ action: 'remove', tutee_id: s.id }); await load() })
  }

  const chip = (c) => {
    const on = mine.has(c.track)
    const look = subjectLook(c.subject)
    return (
      <button key={c.track} type="button" aria-pressed={on} disabled={!!busy} onClick={() => setCourse(c.track, !on)}
        className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full border-2 px-4 text-sm font-extrabold transition ${on ? 'text-white' : 'border-pra-line bg-white text-pra-ink-soft hover:border-pra-blue-tint'}`}
        style={on ? { background: look.edge, borderColor: look.edge } : undefined}>
        {busy === key(`c:${c.track}`) ? <Loader2 className="h-4 w-4 animate-spin" /> : on ? <Check className="h-4 w-4" strokeWidth={3} /> : null}{c.name}
      </button>
    )
  }

  return (
    <section className="card p-4 sm:p-5" aria-label={s.name}>
      <div className="flex flex-wrap items-start gap-x-4 gap-y-2">
        <div className="min-w-0 flex-1">
          {renaming ? (
            <form onSubmit={rename} className="flex flex-wrap items-center gap-2">
              <input className="field max-w-xs" value={name} onChange={(e) => setName(e.target.value)} maxLength={40} aria-label="Name" />
              <button type="submit" className="btn-soft" disabled={!!busy}><Check className="h-5 w-5" /> Save</button>
              <button type="button" className="btn-ghost" onClick={() => { setRenaming(false); setName(s.name) }}><X className="h-5 w-5" /></button>
            </form>
          ) : (
            <h2 className="flex items-center gap-1 text-2xl font-black text-pra-ink">
              {s.name}
              <button type="button" className="btn-ghost min-h-[36px] px-2" title="Rename" aria-label={`Rename ${s.name}`} onClick={() => setRenaming(true)}><Pencil className="h-4 w-4" /></button>
            </h2>
          )}
          <p className="text-sm font-semibold text-pra-ink-soft">Last seen: {s.login === 'none' ? 'no login yet' : seen(s.last_seen)}</p>
        </div>

        <div className="flex flex-wrap items-center gap-1">
          {s.login === 'none' ? (
            <>
              <input className="field w-36 min-h-[44px] py-1 font-mono" value={login} onChange={(e) => setLogin(e.target.value)} aria-label={`Login name for ${s.name}`} title="Login name" />
              <button type="button" className="btn-primary" onClick={make} disabled={!!busy || !login.trim()}>
                {busy === key('make') ? <Loader2 className="h-5 w-5 animate-spin" /> : <KeyRound className="h-5 w-5" />} Make login
              </button>
            </>
          ) : (
            <>
              <code className={`mr-1 rounded-lg px-2 py-1 font-bold ${s.login === 'off' ? 'bg-slate-100 text-slate-500 line-through' : 'bg-pra-blue-pale text-pra-blue-ink'}`}>{s.username}</code>
              <button type="button" className="btn-ghost min-h-[40px] px-2" title="New code" aria-label={`New code: ${s.name}`} onClick={reset} disabled={!!busy || s.login === 'off'}>
                {busy === key('reset') ? <Loader2 className="h-4 w-4 animate-spin" /> : <KeyRound className="h-4 w-4" />}
              </button>
              <button type="button" className="btn-ghost min-h-[40px] px-2" title={s.login === 'off' ? 'Unblock' : 'Block'} aria-label={`${s.login === 'off' ? 'Unblock' : 'Block'}: ${s.name}`} onClick={() => block(s.login !== 'off')} disabled={!!busy}>
                {s.login === 'off' ? <Unlock className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
              </button>
            </>
          )}
          <button type="button" className="btn-ghost min-h-[40px] px-2 hover:text-[#A8321F]" title="Remove" aria-label={`Remove ${s.name}`} onClick={remove} disabled={!!busy}>
            {busy === key('remove') ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div className="mt-3 border-t-2 border-pra-line pt-3">
        <p className="eyebrow mb-2">Courses</p>
        <div className="flex flex-wrap gap-2">{tutoring.map(chip)}</div>
        {others.length > 0 && (
          <details className="mt-2" open={others.some((c) => mine.has(c.track))}>
            <summary className="cursor-pointer text-sm font-bold text-pra-ink-soft">PRA Learn courses</summary>
            <div className="mt-2 flex flex-wrap gap-2">{others.map(chip)}</div>
          </details>
        )}
      </div>

      {courses.filter((c) => mine.has(c.track)).map((c) => {
        const sums = c.units.map((u) => ({ u, ...unitXP(u, records[unitKey(u)] || {}) }))
        const xp = sums.reduce((n, x) => n + x.xp, 0)
        const max = c.units.length * UNIT_XP
        return (
          <div key={c.track} className="mt-3 rounded-2xl bg-pra-paper p-3">
            <div className="flex items-center gap-3">
              <span className="font-extrabold text-pra-ink">{c.name}</span>
              <Bar value={max ? xp / max : 0} tone={subjectLook(c.subject).face} className="h-3 flex-1" />
              <span className="whitespace-nowrap text-xs font-black tabular-nums text-pra-ink">{xp}<span className="text-slate-500"> / {max} XP</span></span>
            </div>
            <ul className="mt-2 grid grid-cols-1 gap-x-4 gap-y-1 text-sm sm:grid-cols-2">
              {sums.map(({ u, xp: ux, done }) => (
                <li key={unitKey(u)} className="flex items-center gap-2">
                  <span className="w-6 shrink-0 text-right font-black tabular-nums text-pra-ink-soft">{u.label}</span>
                  <span className="min-w-0 flex-1 truncate font-semibold text-pra-ink">{u.title}</span>
                  <span className={`whitespace-nowrap text-xs font-black tabular-nums ${done ? 'text-pra-green-deep' : ux ? 'text-pra-ink' : 'text-slate-500'}`}>{done ? <Check className="mr-0.5 inline h-3.5 w-3.5" strokeWidth={3.5} /> : null}{ux} XP</span>
                </li>
              ))}
            </ul>
          </div>
        )
      })}
    </section>
  )
}
