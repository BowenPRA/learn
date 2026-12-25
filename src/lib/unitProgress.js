// A student's progress in PRA Learn's units (src/data/units.js), task by task.
//
//   record = { best, last, runs, saved, updatedAt }
//     best   the best score so far, 0..1 (a task's XP is best x its XP)
//     last   the latest score, 0..1
//     runs   finished runs (0 while the first is still going)
//     saved  the task's own resume blob (where it stopped, answers so far)
//
// A record is kept under the task's id (the table's `part` column). The table also has
// a `bonus` column from the first version of units; nothing reads it now.
//
// Demo mode keeps it in this browser. The live site keeps it in learn_unit_progress
// through learn_unit_save (supabase/learn-units.sql; until its 10 November 2026 version is
// run, a task id that is not one of the first five names fails to save, with a clear message).
//
// Every live save goes into this browser first (the outbox, ./unitOutbox.js, one per
// student) and is sent from there in order (Bowen, 23 November 2026). A save that cannot be
// sent (no connection, the sign-in ran out) waits and goes when it can: on the next save,
// when the connection comes back, when the page is shown again, and every 20 seconds.
// Loading lays what is still waiting over what the server has, so the student picks up
// where they really stopped.
//
// The outbox belongs to the student whose work is on the page, never simply to whoever is
// signed in now: on a shared computer the next student may have signed in since. A teacher
// has no progress of their own: a unit opens empty for them and their tries stay on the page.
import { DEMO } from './api.js'
import { supabase } from './supabase.js'
import { UNITS, unitKey } from '../data/units.js'
import { boxAdd, boxCount, boxDrop, boxHeads, overlay } from './unitOutbox.js'
import { saveProblem } from './saveErrors.js'

const DEMO_KEY = 'learn-demo-units'
const readDemo = () => { try { return JSON.parse(localStorage.getItem(DEMO_KEY) || '{}') } catch { return {} } }
const writeDemo = (all) => { try { localStorage.setItem(DEMO_KEY, JSON.stringify(all)) } catch { /* private window: memory only */ } }

const clamp01 = (n) => Math.max(0, Math.min(1, Number(n) || 0))

/** The next record after a save, given the last one. */
export function nextRecord(prev = {}, { score, finished = false, saved } = {}) {
  const s = score == null ? null : clamp01(score)
  return {
    best: s == null ? prev.best || 0 : Math.max(prev.best || 0, s),
    last: s == null ? prev.last ?? null : s,
    runs: (prev.runs || 0) + (finished ? 1 : 0),
    saved: saved === undefined ? prev.saved ?? null : saved,
    updatedAt: new Date().toISOString(),
  }
}

const notReady = (e) => Object.assign(new Error('Your XP could not be saved: units are not fully set up on the live site yet.'), { cause: e, code: 'units' })

// Why a send failed: no connection, no sign-in, or the live site itself (the message above).
const offline = (e) => Object.assign(new Error('Your work is saved on this device. It will be sent when you are online again.'), { cause: e, code: 'offline' })
const signedOut = (e) => Object.assign(new Error('Your work is saved on this device. Sign in again to send it.'), { cause: e, code: 'signedout' })
// The site answered with a fault of its own: the work waits here, as when offline.
const serverDown = (e) => Object.assign(new Error('Your work is saved on this device. The site is not answering, so it will be sent again soon.'), { cause: e, code: 'server' })
const WHY = { offline, signedout: signedOut, refused: notReady, server: serverDown }
const whyFailed = (e, status) => WHY[saveProblem(e, status, typeof navigator === 'undefined' || navigator.onLine !== false)](e)

/* ------------------------------------------------------------ the outbox (live only) */
let who = null                                   // the student whose work is on this page, and whose box it is
// A tutoring student (supabase/learn-tutoring.sql) saves to learn_tutee_progress through
// learn_tutee_save, and only in the courses their tutor gave them.
let tutee = false
let staff = false                                // a staff login: nothing is read, kept or sent
let tries = {}                                   // what staff tried on this page, gone with it
let known = null                                 // the last records the server gave for `who`, kept up to date
let serial = 0
const BOX = (id) => `learn-unit-outbox:${id}`
const readBox = () => { if (!who) return {}; try { return JSON.parse(localStorage.getItem(BOX(who)) || '{}') } catch { return {} } }
const writeBox = (box) => {
  if (!who) return
  try { if (boxCount(box)) localStorage.setItem(BOX(who), JSON.stringify(box)); else localStorage.removeItem(BOX(who)) } catch { /* private window: nothing kept */ }
}
const signedIn = async () => { try { return (await supabase.auth.getSession()).data.session?.user || null } catch { return null } }
/** Whoever is signed in now becomes the page's student. With nobody signed in the last one
 *  stays, so work done after a sign-in runs out still goes in their own box. */
async function learnWho() {
  const user = await signedIn()
  if (!user) return who
  if (user.id !== who) known = null
  who = user.id
  tutee = !!user.app_metadata?.tutee_id
  staff = user.app_metadata?.role !== 'student'
  return who
}
const toRecord = (r) => ({ best: Number(r.best) || 0, last: r.last == null ? null : Number(r.last), runs: r.runs, saved: r.saved, updatedAt: r.updated_at })

// async, so it hands back a real Promise: supabase's request builder is only a thenable
// (it has .then and no .catch), and sendAll's .catch on it threw on every save.
const send = async (key, part, patch) => (tutee
  ? supabase.rpc('learn_tutee_save', {
    p_unit: key, p_part: part,
    p_score: patch.score == null ? null : clamp01(patch.score),
    p_finished: !!patch.finished,
    p_saved: patch.saved === undefined ? null : patch.saved,
  })
  : supabase.rpc('learn_unit_save', {
    p_unit: key, p_part: part, p_class: UNITS.find((u) => unitKey(u) === key)?.classKey || null,
    p_score: patch.score == null ? null : clamp01(patch.score),
    p_finished: !!patch.finished, p_bonus: false,
    p_saved: patch.saved === undefined ? null : patch.saved,
  }))

const listeners = new Set()
const tell = () => { const n = boxCount(readBox()); listeners.forEach((cb) => cb(n)) }

// Send what is waiting, oldest first, until the box is empty or the connection or the
// sign-in fails. A save the live site itself refuses (the old table's five task names)
// cannot be helped by waiting: it is dropped, as before the outbox, and said at the end.
async function sendAll() {
  if (!who) await learnWho()
  if (staff) return null
  let last = null
  let refused = null
  for (;;) {
    const [head] = boxHeads(readBox())
    if (!head) { if (refused) throw refused; return last }
    // Someone else has signed in on this computer since (in another tab, or this one): their
    // login must not carry this work. It waits for its own student.
    const now = await signedIn()
    if (now && now.id !== who) throw signedOut(null)
    const { data, error, status } = await send(head.key, head.part, head.patch).catch((e) => ({ error: e }))
    if (error) {
      const why = whyFailed(error, status)
      if (why.code !== 'units') throw why
      refused = why
      writeBox(boxDrop(readBox(), head.key, head.part, 1))
      continue
    }
    // No sign-in, or a blocked login: the function answers null, which may arrive as a row of nulls.
    if (!data?.unit_key) throw signedOut(null)
    // A save made meanwhile may have folded into the patch just sent (a new id): then it
    // stays and goes again; otherwise it comes off.
    const box = readBox()
    if (box[head.key]?.[head.part]?.[0]?.id === head.patch.id) writeBox(boxDrop(box, head.key, head.part, 1))
    if (known) known = { ...known, [head.key]: { ...known[head.key], [head.part]: toRecord(data) } }
    last = data
  }
}

let chain = Promise.resolve()
let retry = null
/** Send everything waiting, one send at a time. Resolves with the last record the server returned; throws why it stopped. */
export function sendWaiting() {
  if (DEMO) return Promise.resolve(null)
  const go = chain.catch(() => {}).then(sendAll)
  chain = go
  go.catch(() => {}).finally(() => {
    if (chain !== go) return
    tell()
    clearTimeout(retry)
    if (boxCount(readBox())) retry = setTimeout(() => { sendWaiting().catch(() => {}) }, 20000)
  })
  return go
}

if (typeof window !== 'undefined' && !DEMO) {
  window.addEventListener('online', () => { sendWaiting().catch(() => {}) })
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') sendWaiting().catch(() => {}) })
}

/** How many saves are waiting to be sent, now and whenever it changes. Returns the unsubscribe. */
export function onWaiting(cb) {
  listeners.add(cb)
  cb(DEMO ? 0 : boxCount(readBox()))
  return () => { listeners.delete(cb) }
}

/** Every unit's records for the signed-in student: { 'Y7_SCI/U03_4': { lesson: record, … } }, by task id.
 *  Empty for staff: the staff_read rule would hand them their students' rows, and one of those
 *  would open as the teacher's own work, on the board. Throws when the records cannot be
 *  fetched and this page has never had them: never `{}`, which means "nothing done yet". */
export async function loadAllUnits() {
  if (DEMO) return readDemo()
  await learnWho()
  if (staff) return tries
  const { data, error, status } = await supabase.from(tutee ? 'learn_tutee_progress' : 'learn_unit_progress').select('unit_key, part, best, last, runs, saved, updated_at')
  if (error && !known) throw whyFailed(error, status)
  if (!error) {
    known = {}
    for (const r of data || []) (known[r.unit_key] ||= {})[r.part] = toRecord(r)
  }
  // What this device saved and could not send yet counts too, and goes now.
  const box = readBox()
  if (!boxCount(box)) return known
  const laid = overlay(known, box, nextRecord)
  if (laid.box !== box) writeBox(laid.box)
  sendWaiting().catch(() => {})
  return laid.all
}

/** One unit's records as this page already knows them, without asking the site; null when it does not. */
export function knownUnit(key) {
  if (DEMO) return readDemo()[key] || {}
  if (staff) return tries[key] || {}
  return known ? overlay(known, readBox(), nextRecord).all[key] || {} : null
}

/** One unit's records. */
export async function loadUnit(key) {
  return (await loadAllUnits())[key] || {}
}

/**
 * Save one task: `{ score (0..1), finished, saved }`. Live, it is kept in this browser
 * before this returns (once the student is known: loadAllUnits learns who they are) and
 * then sent in order; the promise says whether it reached the server.
 */
export function saveUnitTask(key, part, patch) {
  if (DEMO) {
    const all = readDemo()
    const unit = (all[key] ||= {})
    unit[part] = nextRecord(unit[part], patch)
    writeDemo(all)
    return Promise.resolve(unit[part])
  }
  if (staff) {
    const unit = { ...tries[key], [part]: nextRecord(tries[key]?.[part], patch) }
    tries = { ...tries, [key]: unit }
    return Promise.resolve(unit[part])
  }
  const keep = () => { writeBox(boxAdd(readBox(), key, part, { ...patch, at: Date.now(), id: `${Date.now()}-${(serial += 1)}` })); tell() }
  if (who) { keep(); return sendWaiting() }
  return learnWho().then(() => (staff ? saveUnitTask(key, part, patch) : (keep(), sendWaiting())))
}

/**
 * A class's unit progress, for staff: { [studentId]: { [unitKey]: { [taskId]: record } } }.
 * The live rows are the ones the staff_read rule lets this login see. In demo mode it is
 * made up from the students handed in, the same every time.
 */
export async function loadClassUnits(classKey, students = []) {
  const out = {}
  if (DEMO) {
    const units = UNITS.filter((u) => u.classKey === classKey)
    students.forEach((s, i) => {
      for (const u of units) {
        u.tasks.filter((t) => t.xp > 0).forEach((t, k) => {
          if ((i + k) % 4 === 3 || k > (i % (u.tasks.length + 1))) return
          const best = [1, 0.8, 0.6, 1][(i + k) % 4]
          ;((out[s.id] ||= {})[unitKey(u)] ||= {})[t.id] = { best, last: best, runs: (i + k) % 3 ? 1 : 0, saved: null }
        })
      }
    })
    return out
  }
  const { data, error } = await supabase.from('learn_unit_progress').select('student_id, unit_key, part, best, last, runs').eq('class_key', classKey)
  if (error) throw notReady(error)
  for (const r of data || []) ((out[r.student_id] ||= {})[r.unit_key] ||= {})[r.part] = { best: Number(r.best) || 0, last: r.last == null ? null : Number(r.last), runs: r.runs }
  return out
}

/**
 * One task's records in a class, for staff, with what each student saved: { [studentId]:
 * { best, last, runs, saved, updatedAt } }. The Science Quarter 2 Review's breakdown
 * (src/pages/QuizAnswers.jsx) reads each student's marks and answers from `saved`. The
 * staff_read rule decides which rows come back. Demo mode has none (the page makes some up).
 */
export async function loadClassTask(classKey, key, part) {
  if (DEMO) return {}
  const { data, error } = await supabase.from('learn_unit_progress').select('student_id, best, last, runs, saved, updated_at')
    .eq('class_key', classKey).eq('unit_key', key).eq('part', part)
  if (error) throw notReady(error)
  const out = {}
  for (const r of data || []) out[r.student_id] = { best: Number(r.best) || 0, last: r.last == null ? null : Number(r.last), runs: r.runs, saved: r.saved, updatedAt: r.updated_at }
  return out
}
