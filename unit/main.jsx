/* eslint-disable react-refresh/only-export-components -- the page's entry file: nothing imports it */
// PRA Learn's unit page (/unit/#/<TRACK>/<UNIT>[/<task>]): a unit is a list of tasks,
// each worth its own XP, as on Mr. Bowen's Dashboard (src/data/units.js, README.md
// here). It asks for a PRA Learn sign-in, and Back goes to the PRA Learn home.
import { StrictMode, Suspense, lazy, useCallback, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Navigate, Route, Routes, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import './unit.css'
import PageGuard from '../src/components/PageGuard.jsx'
import { api } from '../src/lib/api.js'
import { knownUnit, loadUnit, onWaiting, saveUnitTask } from '../src/lib/unitProgress.js'
import { findTask, findUnit, taskDone, taskTitle, unitKey, unitSource, unitXP } from '../src/data/units.js'
import { className } from '../src/data/subjects.js'
import { langsFor } from './src/utils/lang.js'
import { relabel } from './src/utils/relabel.js'
import { ASSESSMENT, ENGINES, NOTES } from './app/engines.js'
import UnitHome from './app/UnitHome.jsx'
import { UnitRecords } from './app/unitRecords.js'
import CourseHome from './app/CourseHome.jsx'
import LoadFailed from './app/LoadFailed.jsx'
import { notesToFix } from './src/utils/notesReview.js'
import { fixCount as stepsToFix } from './src/stepPractice/progress.js'
import { quizToFix } from './src/utils/quizSave.js'
import { loadArcade } from '../src/lib/arcade.js'
import { loadAllUnits } from '../src/lib/unitProgress.js'
import { goldBalance, unitsFor } from './app/arcade/economy.js'

// The arcade and its two games load only when someone opens them.
const Arcade = lazy(() => import('./app/Arcade.jsx'))
import Words from './app/Words.jsx'
import Workbook from './app/Workbook.jsx'

// Timed writing and My Writing load only when opened.
const WritingTask = lazy(() => import('./app/writing/WritingTask.jsx'))
const PaperTask = lazy(() => import('./app/writing/PaperTask.jsx'))
const MyWriting = lazy(() => import('./app/writing/MyWriting.jsx'))
const ClassReader = lazy(() => import('./app/writing/ClassReader.jsx'))
const FixWriting = lazy(() => import('./app/writing/FixWriting.jsx'))

const DATA = import.meta.glob('./src/data/*/*/data.js')
const SETS = import.meta.glob('./content/*/*/*.js')

// The saves still on their way (one unit page, one queue): each waits for the one before.
const saves = { last: Promise.resolve() }
const queueSave = (run) => { saves.last = saves.last.then(run); return saves.last }
const savesDone = () => saves.last
// The unit whose records were last fetched, and when.
const fetched = { key: '', at: 0 }
const justFetched = (key) => { fetched.key = key; fetched.at = Date.now() }

const home = () => window.location.assign(import.meta.env.BASE_URL + window.location.search)

function ToLearn() {
  useEffect(() => { window.location.replace(import.meta.env.BASE_URL + window.location.search) }, [])
  return null
}

function Spinner() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-slate-950" role="status" aria-label="Loading">
      <Loader2 className="h-10 w-10 animate-spin text-[#1cb0f6]" />
    </div>
  )
}

/** Only for someone signed in to PRA Learn (a student or staff, or demo mode). */
function SignedIn({ children }) {
  const [state, setState] = useState('checking')
  useEffect(() => {
    let alive = true
    api.session().then((s) => alive && setState(s ? 'in' : 'out')).catch(() => alive && setState('out'))
    return () => { alive = false }
  }, [])
  if (state === 'out') return <ToLearn />
  return state === 'in' ? children : <Spinner />
}

/**
 * The unit's own data ({ meta, notes, realWords, assessment, … }) and its step-practice
 * sets: from its own folder, or from the unit it borrows them from (`from`, with the
 * unit's `relabel` words changed: Additional Maths reads Year 12 Maths).
 */
function useUnitData(u) {
  const [got, setGot] = useState(null)
  useEffect(() => {
    if (!u) return
    let alive = true
    const src = unitSource(u)
    const load = DATA[`./src/data/${src}/data.js`]
    const sets = u.tasks.filter((t) => t.kind === 'steps')
    Promise.all([load ? load() : null, ...sets.map((t) => SETS[`./content/${src}/${t.set}.js`]?.())]).then(([mod, ...mods]) => {
      if (!alive) return
      const data = mod && Object.entries(mod).find(([k]) => k.endsWith('_DATA'))?.[1]
      setGot({
        data: relabel(data || null, u.relabel),
        sets: Object.fromEntries(sets.map((t, i) => [t.id, relabel(mods[i]?.default || mods[i]?.workbook || null, u.relabel)])),
      })
    }).catch((e) => alive && setGot({ failed: e }))
    return () => { alive = false }
  }, [u])
  return got
}

function UnitRoute() {
  const { track, unit: unitId, task: taskId } = useParams()
  const navigate = useNavigate()
  const u = findUnit(track, unitId)
  const got = useUnitData(u)
  const [records, setRecords] = useState(null)
  const [gained, setGained] = useState(0)
  const [gold, setGold] = useState(null)
  const [error, setError] = useState(null)   // an Error from unitProgress, with its code
  // The unit page's language, remembered on this device; the tasks open in it (Hebrew on
  // Maths 7.1 would otherwise mean two presses of the switch in every task).
  const [lang, setLangState] = useState(() => { try { return localStorage.getItem('pra-unit-lang') || 'en' } catch { return 'en' } })
  const setLang = (v) => {
    setLangState(v)
    try { localStorage.setItem('pra-unit-lang', v) } catch { /* private mode: not remembered */ }
  }
  const [paper, setPaper] = useState(undefined)   // the unit's writing on paper: undefined loading, null none
  const key = u ? unitKey(u) : ''

  const clearGain = useCallback(() => setGained(0), [])
  const [failed, setFailed] = useState(false)   // the records could not be fetched, and none are known
  const refresh = useCallback(() => loadUnit(key).then((r) => {
    justFetched(key)
    setRecords(r)
    setFailed(false)
  }).catch(() => setFailed(true)), [key])
  // Work kept on this device for want of a connection or a sign-in: the message goes
  // once it has all been sent.
  useEffect(() => onWaiting((n) => {
    if (!n) setError((e) => (e && (e.code === 'offline' || e.code === 'signedout' || e.code === 'server') ? null : e))
  }), [])
  useEffect(() => () => { fetched.key = '' }, [])   // leaving the unit: the next visit fetches again
  // Fetched when the unit opens, and each time its page shows again. Back in the browser or on
  // a phone leaves a task without its Quit, and the records from before the task would then
  // open it where it was, and save that over the newer work.
  useEffect(() => {
    if (!u || (fetched.key === key && (taskId || Date.now() - fetched.at < 1500))) return
    savesDone().then(() => {
      const now = knownUnit(key)
      if (now) setRecords(now)
      return refresh()
    })
  }, [u, key, taskId, refresh])
  // A unit with a Writing on paper task: the student's piece, for its tile (essays.js, loaded
  // only for such units). Fetched again each time the unit page shows.
  const hasPaper = !!u?.tasks.some((t) => t.kind === 'paper')
  useEffect(() => {
    if (!hasPaper || taskId) return undefined
    let alive = true
    import('../src/lib/essays.js').then(async (m) => {
      const mine = (await m.myEssays()).filter((e) => m.isPaper(e) && e.unitKey === key)
      if (alive) setPaper({ essay: mine.find((e) => m.paperScore(e)) || mine[0] || null, score: m.paperScore, fixesOf: m.fixesOf })
    }).catch(() => alive && setPaper(null))
    return () => { alive = false }
  }, [hasPaper, key, taskId])
  // The gold to spend in the arcade: the XP across the student's units, less what is spent.
  // A tutoring student's comes from their own progress and wallet (src/lib/arcade.js).
  useEffect(() => {
    if (!records) return undefined
    let alive = true
    ;(async () => {
      const me = await api.me(await api.session())
      const [all, arcade] = await Promise.all([loadAllUnits(), loadArcade()])
      if (alive) setGold(goldBalance(unitsFor(me), all, arcade.spent))
    })().catch(() => alive && setGold(null))
    return () => { alive = false }
  }, [records])
  useEffect(() => { if (u) document.title = `${u.label} ${u.title} · PRA Learn` }, [u])

  if (!u) return <ToLearn />
  if (got?.failed) throw got.failed   // PageGuard: a new version of the site, or no connection
  if (failed && !records) return <LoadFailed lang={lang} onAgain={refresh} onBack={() => navigate(`/${track}`)} />
  if (!got || !records) return <Spinner />
  if (!got.data) return <ToLearn />

  const data = got.data
  // Where the unit's files are (its recordings, a task's own extras): Year 12's for Additional Maths.
  const [srcTrack, srcUnit] = unitSource(u).split('/')
  // Year 7 is English and French; Upper Secondary English is English only (an English class,
  // not one adapted for Vietnamese learners: Bowen, 15 November 2026), and so is Upper
  // Secondary Maths (21 November 2026). Year 12 Maths is English and Hebrew (27 November
  // 2026): its units say vietnamese: false and hebrew: true.
  // A unit that says `englishOnly` (Additional Maths, which reads Year 12's English and
  // Hebrew files) is English only too.
  const offered = langsFor(track.startsWith('UPPER_') || u.englishOnly ? { bilingual: false } : { bilingual: true, french: track.startsWith('Y7_') }, data)
  // The language the page shows (one this unit offers), and the tasks' languages with it first.
  const uiLang = offered.includes(lang) ? lang : offered[0]
  const langs = [uiLang, ...offered.filter((l) => l !== uiLang)]
  const view = { ...u, groupLabel: className(u.classKey, 'en') }
  // A lesson task's slides: the data's `notes`, or the field the task names (Maths 7.2's
  // second lesson reads `notes2`).
  const notesOf = (t) => data[t.notes || 'notes']
  // What is in each task, in a word or two, for its tile.
  const count = (n, en, fr, he) => (n ? (uiLang === 'fr' ? `${n} ${fr}` : uiLang === 'he' ? `${n} ${he}` : `${n} ${en}`) : '')
  const notes = Object.fromEntries(u.tasks.map((t) => [t.id,
    (uiLang === 'fr' ? t.noteFr || t.note : uiLang === 'vn' ? t.noteVn || t.note : uiLang === 'he' ? t.noteHe || t.note : t.note)
    || (t.kind === 'notes' ? count(notesOf(t)?.length, 'slides', 'diapos', 'שקופיות')
      : t.kind === 'words' ? count((data.realWords || []).filter((w) => w.isReal !== false).length, 'words', 'mots', 'מילים')
        : t.kind === 'quiz' ? count(data.assessment?.questions?.length, 'questions', 'questions', 'שאלות')
          : t.kind === 'steps' ? count(got.sets[t.id]?.items?.length, 'questions', 'questions', 'שאלות') : '')]))
  // A save is kept on this device at once (live: unitProgress's outbox) and sent in order;
  // going back to the unit waits for the sends, so the unit page shows the XP just earned.
  const save = (id, patch) => {
    const sent = saveUnitTask(key, id, patch).catch((e) => setError(e))
    queueSave(() => sent)
  }
  const errorText = !error ? ''
    : error.code === 'offline' ? (uiLang === 'fr' ? 'Ton travail est enregistré sur cet appareil. Il sera envoyé quand tu seras de nouveau en ligne.' : uiLang === 'he' ? 'העבודה שלכם שמורה במכשיר הזה. היא תישלח כשתחזרו להיות מחוברים.' : error.message)
      : error.code === 'signedout' ? (uiLang === 'fr' ? 'Ton travail est enregistré sur cet appareil. Reconnecte-toi pour l’envoyer.' : uiLang === 'he' ? 'העבודה שלכם שמורה במכשיר הזה. התחברו שוב כדי לשלוח אותה.' : error.message)
        : error.code === 'server' && uiLang === 'fr' ? 'Ton travail est enregistré sur cet appareil. Le site ne répond pas ; il sera renvoyé bientôt.'
          : error.message
  // What a finished task still has to fix, for its tile ("Fix 3"): a lesson's wrong
  // answers, a step set's or the Bus Stop's problems done with help, the quiz's wrong
  // questions from its last go (23 November 2026).
  const fixOf = (t) => {
    const r = records[t.id]
    if (!r) return 0
    if (t.kind === 'notes') return notesToFix(notesOf(t), { current: Math.round((r.best || 0) * t.xp), answers: r.saved }, t.xp)
    if (t.kind === 'steps') return stepsToFix((got.sets[t.id]?.items || []).filter((it) => it?.id && it.steps?.length), r.saved)
    // A quiz that counts once (`oneGo`) has nothing to fix: its answers are another task.
    if (t.kind === 'quiz') return data.assessment?.oneGo ? 0 : quizToFix(r.saved, (data.assessment?.questions || []).map((q) => q.id))
    if (t.kind === 'engine' && t.engine === 'BusStop') {
      const ids = (data.shortDiv?.items || []).map((it) => it.id)
      const s = r.saved || {}
      return ids.length && ids.every((id) => Number(s[id]) > 0) ? ids.filter((id) => Number(s[id]) < 1).length : 0
    }
    if (t.kind === 'engine') return ENGINES[t.engine]?.toFix?.(data, r.saved) || 0
    return 0
  }
  const fixes = Object.fromEntries(u.tasks.map((t) => [t.id, fixOf(t)]))
  // A task with no XP shows where it stands on its tile instead (Writing on paper, out of 100),
  // with the mistakes left to fix in it (Fix your writing) as its "Fix n".
  const marks = {}
  for (const t of u.tasks.filter((x) => x.kind === 'paper')) {
    const e = paper?.essay
    const total = e ? paper.score(e)?.total : null
    const fx = e ? paper.fixesOf(e) : null
    if (fx?.total) fixes[t.id] = fx.total - fx.count
    marks[t.id] = paper === undefined ? { label: '…', value: 0 }
      : total != null ? { label: `${total} / 100`, value: total / 100 }
        : { label: e ? 'Waiting for mark' : 'Not written yet', value: 0 }
  }
  // Back to the unit page with the new records, and the XP just won to show.
  const toUnit = async () => {
    await savesDone()
    const before = unitXP(u, records).xp
    const now = await loadUnit(key).catch(() => knownUnit(key) || records)
    justFetched(key)
    setRecords(now)
    setGained(Math.max(0, unitXP(u, now).xp - before))
    navigate(`/${track}/${unitId}`, { replace: true })
  }
  const finish = (id, patch) => { save(id, patch); toUnit() }

  if (!taskId) {
    return (
      <UnitHome unit={view} records={records} notes={notes} fixes={fixes} marks={marks} gold={gold} onArcade={() => navigate('/arcade')} gained={gained} onGainSeen={clearGain} lang={uiLang} langs={offered} error={errorText}
        onLang={() => setLang(offered[(offered.indexOf(uiLang) + 1) % offered.length] || 'en')}
        onOpen={(id) => navigate(`/${track}/${unitId}/${id}`)} onBack={() => navigate(`/${track}`)} />
    )
  }
  const task = findTask(u, taskId)
  if (!task) return <ToLearn />
  // A task that opens only once another is handed in (`after`: the Quarter 2 Review's
  // answers) goes back to the unit page until then.
  if (task.after && !taskDone(records[task.after])) return <Navigate to={`/${track}/${unitId}`} replace />
  const rec = records[task.id]
  const name = (l) => taskTitle(task, l)

  if (task.kind === 'words') {
    return <Words unit={data} track={srcTrack} unitId={srcUnit} task={task} record={rec} langs={offered}
      onSave={(patch) => save(task.id, patch)} onQuit={toUnit} />
  }
  if (task.kind === 'writing') {
    return (
      <Suspense fallback={<Spinner />}>
        <WritingTask unit={u} data={data} task={task} langs={langs} record={rec}
          onSave={(patch) => save(task.id, patch)} onQuit={toUnit} onOpenEssay={(id) => navigate(`/writing/${id}?from=${track}/${unitId}/${task.id}`)} />
      </Suspense>
    )
  }
  if (task.kind === 'paper') {
    return (
      <Suspense fallback={<Spinner />}>
        <PaperTask unit={u} data={data} task={task} onQuit={toUnit} />
      </Suspense>
    )
  }
  if (task.kind === 'steps') {
    const set = got.sets[task.id]
    if (!set) return <ToLearn />
    // key: a fresh screen for each set, so one set's answers never show in the next.
    return <Workbook key={task.id} set={set} record={rec} langs={langs} title={name}
      onSave={(patch) => save(task.id, patch)} onDone={toUnit} onQuit={toUnit} />
  }

  // The tasks that are their own screens: the lesson deck, the quiz, an interactive task.
  const t = task.kind === 'notes' ? NOTES : task.kind === 'quiz' ? ASSESSMENT : ENGINES[task.engine]
  if (!t) return <ToLearn />
  const scoreOf = (raw) => Math.max(0, Math.min(1, (Number(raw) || 0) / t.nativeMax))
  // The lesson deck says for itself when it is finished (its last slide); the others
  // are finished when they hand in. The quiz saves its go part way with no score
  // (raw null) and its score the moment it is handed in ({ finished: true }), 23 November 2026.
  const done = (blob) => (task.kind === 'notes' ? !!blob?.finished : true)
  const onProgress = task.kind === 'quiz'
    ? (raw, blob, meta) => save(task.id, { score: raw == null ? null : scoreOf(raw), saved: blob, finished: !!meta?.finished })
    : (raw, blob) => save(task.id, { score: scoreOf(raw), saved: blob, finished: (task.kind === 'notes' || !!t.finishes) && !!blob?.finished })
  const onComplete = (raw, blob) => finish(task.id, { score: scoreOf(raw), finished: done(blob), ...(task.kind === 'quiz' && blob === undefined ? {} : { saved: blob }) })
  const pool = t.pool(task.kind === 'notes' && task.notes ? { ...data, notes: data[task.notes] } : data, { track: srcTrack, unitId: srcUnit })
  const Comp = t.component
  // The quiz's own saving (engines.js gives it only the unit and the way out).
  // A quiz task that names `then` (the Quarter 2 Review: "Go through the answers") leads
  // straight on to that task once it is handed in.
  const thenTask = task.then ? findTask(u, task.then) : null
  const next = thenTask ? {
    label: taskTitle(thenTask, uiLang),
    go: async () => {
      await savesDone()
      const now = await loadUnit(key).catch(() => knownUnit(key) || records)
      setRecords(now)
      navigate(`/${track}/${unitId}/${thenTask.id}`, { replace: true })
    },
  } : null
  const quizSaving = task.kind === 'quiz' ? { savedData: rec?.saved || undefined, onProgress, next } : null
  return (
    <Suspense fallback={<Spinner />}>
      <UnitRecords.Provider value={records}>
        <Comp langs={langs} {...t.props({ pool, unit: data, saved: rec?.saved, xp: task.xp, onQuit: toUnit, onProgress, onComplete })} {...quizSaving} />
      </UnitRecords.Provider>
    </Suspense>
  )
}

function ArcadeRoute() {
  const navigate = useNavigate()
  // Back goes where the student came from (a unit or a course), else to PRA Learn.
  return <Arcade onBack={() => (window.history.length > 1 ? navigate(-1) : home())} />
}

// A piece opened from somewhere else goes back there: ?from=home (the PRA Learn home page)
// or ?from=<TRACK>/<UNIT>/<task> (a unit's task). Otherwise a piece goes back to the list.
const FROM_TASK = /^[A-Za-z0-9_]+\/[A-Za-z0-9_]+\/[a-z0-9_]+$/

function WritingRoute() {
  const { id } = useParams()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const from = params.get('from') || ''
  const back = () => (from === 'home' ? home() : FROM_TASK.test(from) ? navigate(`/${from}`) : id ? navigate('/writing') : home())
  return <MyWriting id={id} onOpen={(eid) => navigate(eid ? `/writing/${eid}` : '/writing')} onBack={back} />
}

/** Fix your writing on a marked piece on paper; back to where it was opened from (?from= as above), or to the piece. */
function FixRoute() {
  const { id } = useParams()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const from = params.get('from') || ''
  return <FixWriting id={id} onBack={() => (FROM_TASK.test(from) ? navigate(`/${from}`) : window.history.state?.idx > 0 ? navigate(-1) : navigate(`/writing/${id}`))} />
}

/** A teacher reading a class's writing: one essay, or one student's writing over time. */
function ClassWritingRoute() {
  const { classKey, id, studentId } = useParams()
  const navigate = useNavigate()
  const base = `/writing/class/${encodeURIComponent(classKey)}`
  return <ClassReader key={classKey} classKey={classKey} id={id} studentId={studentId}
    onOpen={(eid) => navigate(`${base}/${eid}`)} onStudent={(sid) => navigate(`${base}/student/${sid}`)} />
}

function CourseRoute() {
  const { track } = useParams()
  const navigate = useNavigate()
  return (
    <CourseHome key={track} track={track} onBack={home} onArcade={() => navigate('/arcade')}
      onOpenUnit={(u) => navigate(`/${u.track}/${u.unit}`)} onOpenTask={(u, id) => navigate(`/${u.track}/${u.unit}/${id}`)} />
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PageGuard>
    <HashRouter>
      <Routes>
        <Route path="/arcade" element={<SignedIn><Suspense fallback={<Spinner />}><ArcadeRoute /></Suspense></SignedIn>} />
        <Route path="/writing" element={<SignedIn><Suspense fallback={<Spinner />}><WritingRoute /></Suspense></SignedIn>} />
        <Route path="/writing/:id" element={<SignedIn><Suspense fallback={<Spinner />}><WritingRoute /></Suspense></SignedIn>} />
        <Route path="/writing/:id/fix" element={<SignedIn><Suspense fallback={<Spinner />}><FixRoute /></Suspense></SignedIn>} />
        <Route path="/writing/class/:classKey/student/:studentId" element={<SignedIn><Suspense fallback={<Spinner />}><ClassWritingRoute /></Suspense></SignedIn>} />
        <Route path="/writing/class/:classKey/:id" element={<SignedIn><Suspense fallback={<Spinner />}><ClassWritingRoute /></Suspense></SignedIn>} />
        <Route path="/:track" element={<SignedIn><CourseRoute /></SignedIn>} />
        <Route path="/:track/:unit" element={<SignedIn><UnitRoute /></SignedIn>} />
        <Route path="/:track/:unit/:task" element={<SignedIn><UnitRoute /></SignedIn>} />
        <Route path="*" element={<ToLearn />} />
      </Routes>
    </HashRouter>
    </PageGuard>
  </StrictMode>,
)
