// Saving a unit's work so a lost connection or a reload loses nothing (Bowen, 23 November
// 2026): the outbox that keeps live saves in the browser until the server has them
// (src/lib/unitOutbox.js), the step sets' resume and redo rules
// (unit/src/stepPractice/progress.js), the Bus Stop's and the quiz's saved work.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { addPatch, boxAdd, boxDrop, boxHeads, boxCount, overlay } from '../src/lib/unitOutbox.js'
import { queueOf, toFix, fixCount, nowOf, withNow, withResult, summaryOf } from '../unit/src/stepPractice/progress.js'
import { lastOf, sittingOf, mergeResult, quizToFix } from '../unit/src/utils/quizSave.js'

// unitProgress.js's nextRecord, copied: importing it would pull in the Supabase client.
const clamp01 = (n) => Math.max(0, Math.min(1, Number(n) || 0))
const nextRecord = (prev = {}, { score, finished = false, saved } = {}) => {
  const s = score == null ? null : clamp01(score)
  return {
    best: s == null ? prev.best || 0 : Math.max(prev.best || 0, s),
    last: s == null ? prev.last ?? null : s,
    runs: (prev.runs || 0) + (finished ? 1 : 0),
    saved: saved === undefined ? prev.saved ?? null : saved,
  }
}

test('saves during a run fold into one, keeping the best score and the newest work', () => {
  let list = addPatch([], { score: 0.4, saved: { a: 1 }, at: 1, id: 'a' })
  list = addPatch(list, { score: 0.3, saved: { a: 1, b: 1 }, at: 2, id: 'b' })
  assert.equal(list.length, 1)
  assert.equal(list[0].score, 0.4)
  assert.deepEqual(list[0].saved, { a: 1, b: 1 })
  assert.equal(list[0].id, 'b', 'a folded patch takes the new id, so a send in flight knows it changed')
})

test('a finished run is never folded into: each finish counts as a run', () => {
  let list = addPatch([], { score: 1, finished: true, at: 1, id: 'a' })
  list = addPatch(list, { score: 0.2, at: 2, id: 'b' })
  list = addPatch(list, { score: 0.5, finished: true, at: 3, id: 'c' })
  assert.equal(list.length, 2)
  assert.equal(list[1].finished, true)
  assert.equal(list[1].score, 0.5)
})

test('the box keeps each task in order and empties cleanly', () => {
  let box = boxAdd({}, 'Y7_MATH/U07_1', 'quiz', { score: 0.5, finished: true, at: 1, id: 'a' })
  box = boxAdd(box, 'Y7_MATH/U07_1', 'decimals', { score: 0.1, saved: { d1: 1 }, at: 2, id: 'b' })
  assert.equal(boxCount(box), 2)
  assert.deepEqual(boxHeads(box).map((h) => h.part), ['quiz', 'decimals'])
  box = boxDrop(box, 'Y7_MATH/U07_1', 'quiz', 1)
  box = boxDrop(box, 'Y7_MATH/U07_1', 'decimals', 1)
  assert.deepEqual(box, {})
})

test('what is waiting is laid over the server, so a reload opens on the newest work', () => {
  const server = { 'Y7_MATH/U07_1': { decimals: { best: 0.2, last: 0.2, runs: 0, saved: { d1: 1 }, updatedAt: '2026-11-23T08:00:00Z' } } }
  const box = boxAdd({}, 'Y7_MATH/U07_1', 'decimals', { score: 0.3, saved: { d1: 1, d2: 1 }, at: Date.parse('2026-11-23T08:05:00Z'), id: 'a' })
  const { all } = overlay(server, box, nextRecord)
  assert.deepEqual(all['Y7_MATH/U07_1'].decimals.saved, { d1: 1, d2: 1 })
  assert.equal(all['Y7_MATH/U07_1'].decimals.best, 0.3)
})

test('work saved since on another device is not wound back by an old waiting save', () => {
  const server = { 'Y7_MATH/U07_1': { decimals: { best: 0.6, last: 0.6, runs: 0, saved: { d1: 1, d2: 1, d3: 1 }, updatedAt: '2026-11-23T09:00:00Z' } } }
  const box = boxAdd({}, 'Y7_MATH/U07_1', 'decimals', { score: 0.7, saved: { d1: 1 }, at: Date.parse('2026-11-23T08:05:00Z'), id: 'a' })
  const { all, box: kept } = overlay(server, box, nextRecord)
  assert.deepEqual(all['Y7_MATH/U07_1'].decimals.saved, { d1: 1, d2: 1, d3: 1 })
  assert.equal(all['Y7_MATH/U07_1'].decimals.best, 0.7, 'its score still counts')
  assert.equal(kept['Y7_MATH/U07_1'].decimals[0].saved, undefined, 'and it is sent without its old work')
})

// ---- step sets (unit/src/stepPractice/progress.js) -------------------------------------

const items = ['a', 'b', 'c', 'd'].map((id) => ({ id, steps: [{}, {}, {}] }))

test('a step set saved before 23 November reads the same: the items without a 1 are still to do', () => {
  assert.deepEqual(queueOf(items, { a: 1, c: 1 }).map((it) => it.id), ['b', 'd'])
  assert.equal(fixCount(items, { a: 1, c: 1 }), 0, 'nothing to fix while the go is still going')
})

test('an item done with help waits for the redo, and a reload does not put it first', () => {
  let blob = withResult({}, 'a', { helped: true })
  blob = withResult(blob, 'b', { helped: false })
  assert.deepEqual(queueOf(items, blob).map((it) => it.id), ['c', 'd'])
  blob = withResult(withResult(blob, 'c', { helped: false }), 'd', { helped: false })
  assert.deepEqual(queueOf(items, blob), [])
  assert.deepEqual(toFix(items, blob).map((it) => it.id), ['a'])
  assert.equal(fixCount(items, blob), 1)
  assert.equal(summaryOf(items, blob).score, 9, '3 right and 1 with help: 3.5 of 4')
})

test('an item never goes down, and putting one right clears it from the redo', () => {
  let blob = withResult({}, 'a', { helped: false })
  blob = withResult(blob, 'a', { helped: true })
  assert.equal(blob.a, 1)
  assert.equal(blob._help, undefined)
  blob = withResult(withResult({}, 'b', { helped: true }), 'b', { helped: false })
  assert.equal(blob.b, 1)
  assert.equal(blob._help, undefined)
})

test('the item in hand comes back with its run, unless the item has changed', () => {
  const run = { visible: [0, 1, 2], at: 1, status: { 0: 'done' }, lines: [{ step: 0 }] }
  const blob = withNow({ a: 1 }, items[1], run)
  assert.deepEqual(nowOf(blob, items), { id: 'b', run })
  assert.equal(nowOf(blob, [{ id: 'b', steps: [{}, {}] }]), null, 'a step taken out: start the item again')
  assert.equal(withResult(blob, 'b', { helped: false })._now, undefined, 'finishing it clears it')
})

// ---- the quiz (unit/src/utils/quizSave.js) ---------------------------------------------

const qids = ['q1', 'q2', 'q3', 'q4']

test('a fix go keeps what was right and adds what it put right', () => {
  const last = { right: ['q1', 'q3'], wrong: ['q2', 'q4'] }
  const next = mergeResult('fix', last, qids, ['q2', 'q4'], ['q2'])
  assert.deepEqual(next, { right: ['q1', 'q2', 'q3'], wrong: ['q4'] })
  assert.deepEqual(mergeResult('all', last, qids, qids, ['q4']), { right: ['q4'], wrong: ['q1', 'q2', 'q3'] }, 'a whole quiz replaces it')
})

test('the tile counts the last go’s wrong questions, not while a go is open', () => {
  const saved = { v: 1, last: { right: ['q1'], wrong: ['q2', 'q3', 'q4'] } }
  assert.equal(quizToFix(saved, qids), 3)
  assert.equal(quizToFix({ ...saved, sitting: { kind: 'fix', ids: ['q2'], answers: {}, idx: 0, timeLeft: 60 } }, qids), 0)
  assert.equal(quizToFix(undefined, qids), 0, 'a quiz handed in before 23 November saved no answers')
})

test('a saved go or result that no longer fits the quiz is ignored', () => {
  assert.equal(sittingOf({ sitting: { ids: ['q1', 'gone'], answers: {} } }, qids), null)
  assert.equal(lastOf({ last: { right: ['q1'], wrong: ['q2'] } }, qids), null, 'a question added since')
  assert.deepEqual(sittingOf({ sitting: { kind: 'all', ids: qids, answers: { q1: 'A' }, idx: 9, timeLeft: 300 } }, qids).idx, 3)
})
