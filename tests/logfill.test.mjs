// unit/src/utils/logFill.js — the log lines of the `fill` notes question (Year 12 Maths 1):
// the value of a log, one log then its value, p and q, and given log_a b = k. Every answer
// is worked out exactly; the marking must take what a student would type, the validator
// must refuse a line with no exact answer, and a hint must never give the answer away.
// The unit's own lessons, practice and Log Simplifier items are checked at the end.
//
//   npm test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { fillModel, markFill, fillHint, checkFillActivity } from '../unit/src/utils/fracFill.js'
import { checkLogItems } from '../unit/src/utils/logs.js'
import { checkStepPractice } from '../unit/src/stepPractice/check.js'
import { U01_DATA } from '../unit/src/data/Y12_MATH/U01/data.js'
import domains from '../unit/content/Y12_MATH/U01/domains.js'
import mistake from '../unit/content/Y12_MATH/U01/mistake.js'
import challenge from '../unit/content/Y12_MATH/U01/challenge.js'

const answers = (lines) => fillModel({ lines }).boxes.map((b) => b.answer)

test('the value of a log, with fraction, decimal and root bases and numbers', () => {
  assert.deepEqual(answers([{ log: [2, '1/32'] }, { log: [9, 27] }, { log: ['1/3', 81] }, { log: [8, '4√2'] }, { log: ['√5', 125] }, { log: [10, '0.001'] }]),
    ['-5', '3/2', '-4', '5/6', '6', '-3'])
  assert.match(checkFillActivity({ lines: [{ log: [2, 5] }] }).join(), /not an exact number/)
  assert.match(checkFillActivity({ lines: [{ log: [1, 5] }] }).join(), /base of 1/)
})

test('one log, then its value when it is exact', () => {
  assert.deepEqual(answers([{ combine: { base: 8, terms: [['2/3', 27], [-1, 18]] } }]), ['1/2', '-1/3'])
  assert.deepEqual(answers([{ combine: { base: 10, number: 1, terms: [[1, 3], [-1, 2]] } }]), ['15'])
  assert.match(checkFillActivity({ lines: [{ combine: { base: 3, terms: [[1, 5]] } }] }).join(), /nothing to combine/)
})

test('p and q, and given log_a b = k', () => {
  assert.deepEqual(answers([{ pq: '0.72' }, { pq: '5' }, { pq: '1.5' }, { pq: '45' }]), ['3p + 2q - 2', '1 - p', 'q - p', '2q + 1 - p'])
  assert.match(checkFillActivity({ lines: [{ pq: '7' }] }).join(), /prime factor 7/)
  assert.deepEqual(answers([{ rel: { k: 3, base: [1, 0], arg: [2, -1] } }, { rel: { k: 3, base: [0, 1], arg: [1, 0] } }, { rel: { k: 3, base: [1, 1], arg: [0, 1] } }]), ['-1', '1/3', '3/4'])
})

test('marking takes the forms a student types', () => {
  const m = fillModel({ lines: [{ log: [4, 32] }, { pq: '0.72' }] })
  assert.equal(markFill(m, { '0.0': '2.5', '1.0': '2q+3p-2' }).firstBad, null)
  assert.equal(markFill(m, { '0.0': '5/2', '1.0': '3p + 2q - 2' }).firstBad, null)
  assert.equal(markFill(m, { '0.0': '−5/2', '1.0': '3p + 2q' }).marks['0.0'], 'bad')
})

test('a hint names the move and never the answer', () => {
  const lines = [{ log: [8, '4√2'] }, { combine: { base: 4, terms: [[1, 2], [1, 16]] } }, { rel: { k: 3, base: [0, 1], arg: [1, 0] } }]
  const model = fillModel({ lines })
  model.lines.forEach((line) => {
    const h = fillHint(line)
    assert.ok(h.en && h.he, 'English and Hebrew')
    for (const b of line.boxes) assert.ok(!h.en.includes(` ${b.answer}.`) && !h.en.includes(`${b.answer}?`), `${h.en} gives ${b.answer}`)
  })
})

test('Year 12 Maths 1: every typed question, practice set and Log Simplifier item is sound', () => {
  for (const s of U01_DATA.notes) if (s.activity?.type === 'fill') assert.deepEqual(checkFillActivity(s.activity), [], s.title)
  assert.deepEqual(checkLogItems(U01_DATA.logSimplify.items), [])
  for (const set of [domains, mistake, challenge]) assert.deepEqual(checkStepPractice(set).filter((p) => !p.startsWith('warning')), [], set.title)
  // Every string a student reads on a slide has its Hebrew twin.
  for (const s of U01_DATA.notes) {
    if (s.title) assert.ok(s.titleHe, `${s.title}: titleHe`)
    if (s.check) assert.ok(s.check.qHe && s.check.expHe, `${s.title}: check in Hebrew`)
    if (s.activity) assert.ok(s.activity.promptHe && s.activity.explainHe, `${s.title}: activity in Hebrew`)
  }
})
