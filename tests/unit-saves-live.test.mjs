// The live save queue (src/lib/unitProgress.js) against a stand-in for Supabase: whose work
// is sent, what a fault of the site does to it, and what a teacher sees.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'

// The two modules that need a browser build are swapped for the stand-in below.
registerHooks({
  resolve(spec, ctx, next) {
    if (/\/(supabase|api)\.js$/.test(spec) && ctx.parentURL?.endsWith('/unitProgress.js')) {
      return { url: `data:text/javascript,${encodeURIComponent('export const DEMO = false; export const supabase = globalThis.__site')}`, shortCircuit: true }
    }
    return next(spec, ctx)
  },
})

const store = new Map()
Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) } })

const student = (id) => ({ id, app_metadata: { role: 'student' } })
const site = { user: null, rows: {}, sent: [], fail: null, loadFails: null }
globalThis.__site = {
  auth: { getSession: async () => ({ data: { session: site.user ? { user: site.user } : null } }) },
  from: () => ({ select: async () => (site.loadFails ? { data: null, ...site.loadFails } : { data: site.user.app_metadata.role === 'student' ? site.rows[site.user.id] || [] : Object.values(site.rows).flat(), error: null, status: 200 }) }),
  rpc: async (_, p) => {
    if (site.fail) return { data: null, ...site.fail }
    site.sent.push({ as: site.user?.id, part: p.p_part, score: p.p_score })
    return { data: { unit_key: p.p_unit, part: p.p_part, best: p.p_score, last: p.p_score, runs: 1, saved: p.p_saved, updated_at: new Date().toISOString() }, error: null, status: 200 }
  },
}
const units = await import('../src/lib/unitProgress.js')
const KEY = 'Y7_SCI/U03_4'
const row = (part, best) => ({ unit_key: KEY, part, best, last: best, runs: 1, saved: { from: best }, updated_at: '2026-12-01T00:00:00Z' })
const boxOf = (id) => JSON.parse(store.get(`learn-unit-outbox:${id}`) || '{}')
const DOWN = { error: { message: 'Could not query the database for the schema cache. Retrying.', code: 'PGRST002' }, status: 503 }

test('a fault of the site keeps every waiting save, and they go when it is back', async () => {
  site.user = student('a')
  await units.loadAllUnits()
  site.fail = DOWN
  await assert.rejects(units.saveUnitTask(KEY, 'lesson', { score: 0.5, finished: true }), { code: 'server' })
  await assert.rejects(units.saveUnitTask(KEY, 'quiz', { score: 0.9, finished: true }), { code: 'server' })
  assert.deepEqual(Object.keys(boxOf('a')[KEY]).sort(), ['lesson', 'quiz'])
  site.fail = null
  await units.sendWaiting()
  assert.deepEqual(site.sent.map((s) => `${s.as} ${s.part}`), ['a lesson', 'a quiz'])
  assert.deepEqual(boxOf('a'), {})
})

test('the next student on a shared computer never sends the last one\'s work', async () => {
  site.fail = { error: { message: 'Failed to fetch' }, status: 0 }
  await assert.rejects(units.saveUnitTask(KEY, 'words', { score: 1, finished: true }), { code: 'offline' })
  site.fail = null
  site.sent = []
  // B signs in, in another tab: A's page tries again.
  site.user = student('b')
  await assert.rejects(units.sendWaiting(), { code: 'signedout' })
  assert.deepEqual(site.sent, [])
  // B's own page: B's records and B's box.
  site.rows = { b: [row('lesson', 0.3)] }
  assert.equal((await units.loadAllUnits())[KEY].lesson.best, 0.3)
  assert.equal((await units.loadAllUnits())[KEY].words, undefined)
  await units.saveUnitTask(KEY, 'quiz', { score: 0.4 })
  assert.deepEqual(site.sent.map((s) => `${s.as} ${s.part}`), ['b quiz'])
  assert.ok(boxOf('a')[KEY].words, 'A\'s work still waits')
  site.user = student('a')
  await units.loadAllUnits()
  await units.sendWaiting()
  assert.deepEqual(site.sent.map((s) => `${s.as} ${s.part}`), ['b quiz', 'a words'])
})

test('a failed load is an error, not a blank unit; once loaded, the page keeps what it knows', async () => {
  site.user = student('c')
  site.rows = { c: [row('lesson', 0.7)] }
  site.loadFails = DOWN
  await assert.rejects(units.loadUnit(KEY), { code: 'server' })
  assert.equal(units.knownUnit(KEY), null)
  site.loadFails = null
  assert.equal((await units.loadUnit(KEY)).lesson.best, 0.7)
  await units.saveUnitTask(KEY, 'lesson', { score: 1, saved: { from: 'later' } })
  site.loadFails = DOWN
  const again = await units.loadUnit(KEY)
  assert.equal(again.lesson.best, 1)
  assert.deepEqual(again.lesson.saved, { from: 'later' })
  site.loadFails = null
})

test('a teacher sees none of their students\' work as their own, and saves nothing', async () => {
  site.user = { id: 't', app_metadata: {} }
  site.sent = []
  assert.deepEqual(await units.loadUnit(KEY), {})
  await units.saveUnitTask(KEY, 'quiz', { score: 0.8 })
  assert.equal((await units.loadUnit(KEY)).quiz.best, 0.8)
  assert.deepEqual(site.sent, [])
  assert.equal(store.has('learn-unit-outbox:t'), false)
})
