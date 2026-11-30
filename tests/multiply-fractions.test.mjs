// Maths 7.3 Multiplying Fractions (30 November 2026): the arithmetic behind the
// Cross-cancel and Multiply tasks (unit/src/utils/multiplyFractions.js), every problem in
// both, the fill-in lines that multiply (unit/src/utils/fracFill.js reads × and "of" since
// 7.3), the lesson's typed questions and the quiz.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { register } from 'node:module'
import {
  crossModel, openPairs, judgePair, judgeAnswer, divided, workingTex, longWayTex, checkPool, pairKind, startNums,
} from '../unit/src/utils/multiplyFractions.js'
import { checkFillActivity, fillModel, fillHint, sidesOf, parseFillLine } from '../unit/src/utils/fracFill.js'
import { CANCEL, MULTIPLY } from '../unit/src/data/Y7_MATH/U07_3/sums.js'
import { assessment } from '../unit/src/data/Y7_MATH/U07_3/assessment.js'
import { UNITS } from '../src/data/units.js'

// The lesson imports the deck's photographs; in Node a picture is just its name.
register('data:text/javascript,' + encodeURIComponent(`
  export async function load(url, context, next) {
    if (/\\.(jpe?g|png|webp|svg)$/.test(url)) return { format: 'module', source: 'export default ' + JSON.stringify(url), shortCircuit: true }
    return next(url, context)
  }`))

test('6/7 × 2/9: 6 and 9 ÷ 3, then 4/21; the long way is 12/63', () => {
  const m = crossModel({ a: [6, 7], b: [2, 9] })
  assert.deepEqual(m.pairs, [{ top: 'a.n', bottom: 'b.d', g: 3 }])
  assert.deepEqual(m.kinds, ['factor'])
  assert.deepEqual(m.after, { 'a.n': 2, 'a.d': 7, 'b.n': 2, 'b.d': 3 })
  assert.deepEqual(m.answer, [4, 21])
  assert.deepEqual(m.product, [12, 63])
  assert.equal(workingTex({ a: [6, 7], b: [2, 9] }, m), '\\dfrac{6}{7} \\times \\dfrac{2}{9} = \\dfrac{2}{7} \\times \\dfrac{2}{3} = \\dfrac{4}{21}')
  assert.equal(longWayTex(m), '\\dfrac{12}{63} = \\dfrac{4}{21}')
})

test('two pairs, both crosses; "of" becomes × in the working', () => {
  const m = crossModel({ a: [10, 21], b: [14, 15] })
  assert.equal(m.pairs.length, 2)
  assert.deepEqual(m.answer, [4, 9])
  const of = { a: [1, 4], b: [8, 9], of: true }
  assert.equal(workingTex(of, crossModel(of)), '\\dfrac{1}{4} \\text{ of } \\dfrac{8}{9} = \\dfrac{1}{4} \\times \\dfrac{8}{9} = \\dfrac{1}{1} \\times \\dfrac{2}{9} = \\dfrac{2}{9}')
  assert.equal(pairKind(2, 2), 'same')
  assert.equal(pairKind(2, 8), 'into')
  assert.equal(pairKind(6, 9), 'factor')
})

test('a tapped pair: a top with the bottom across the ×, sharing a factor', () => {
  const nums = startNums({ a: [6, 7], b: [2, 9] })
  assert.equal(judgePair(nums, 'a.n', 'b.d'), 'ok')
  assert.equal(judgePair(nums, 'b.d', 'a.n'), 'ok')
  assert.equal(judgePair(nums, 'a.n', 'b.n'), 'twoTops')
  assert.equal(judgePair(nums, 'a.d', 'b.d'), 'twoBottoms')
  assert.equal(judgePair(nums, 'a.n', 'a.d'), 'sameFrac')
  assert.equal(judgePair(nums, 'b.n', 'a.d'), 'noCommon')
  assert.equal(judgePair(nums, 'a.n', 'a.n'), 'again')
  // a smaller common factor first leaves the pair open
  const n2 = divided(startNums({ a: [8, 15], b: [5, 12] }), { top: 'a.n', bottom: 'b.d' }, 2)
  assert.deepEqual(openPairs(n2).map((p) => p.g), [2, 5])
})

test('a typed answer: any fraction of the right amount is right; slips are named', () => {
  const m = crossModel({ a: [6, 7], b: [2, 9] })
  assert.deepEqual(judgeAnswer(m, [4, 21]), { verdict: 'right', simplest: true })
  assert.deepEqual(judgeAnswer(m, [12, 63]), { verdict: 'right', simplest: false })
  assert.equal(judgeAnswer(m, [8, 16]).verdict, 'added')
  assert.equal(judgeAnswer(m, [12, 16]).verdict, 'added')
  assert.equal(judgeAnswer(m, [54, 14]).verdict, 'divided')
  assert.equal(judgeAnswer(m, [0, 21]).verdict, 'zero')
  assert.equal(judgeAnswer(m, [5, 21]).verdict, 'other')
})

test('every Cross-cancel and Multiply problem is sound, new and in its level', () => {
  assert.deepEqual(checkPool(CANCEL), [])
  assert.deepEqual(checkPool(MULTIPLY), [])
  assert.equal(CANCEL.items.length, 9)
  assert.equal(MULTIPLY.items.length, 10)
  // the general task has a problem where nothing cancels, "of" problems and word problems
  assert.ok(MULTIPLY.items.some((it) => !crossModel(it).pairs.length))
  assert.ok(MULTIPLY.items.some((it) => it.of))
  assert.ok(MULTIPLY.items.some((it) => it.unit === 'm²'))
  // none repeats a sum from the deck or the lesson
  const used = ['2/3×1/2', '4/5×1/4', '3/7×7/8', '6/7×2/9', '3/10×5/7', '8/9×3/10', '5/6×1/5', '2/9×9/11', '6/11×1/6', '5/8×8/9', '4/9×3/8', '5/6×3/5', '3/4×4/5', '2/3×3/8', '4/7×1/2']
  const key = (it) => `${it.a.join('/')}×${it.b.join('/')}`
  for (const it of [...CANCEL.items, ...MULTIPLY.items]) assert.ok(!used.includes(key(it)), key(it))
  const all = [...CANCEL.items, ...MULTIPLY.items].map(key)
  assert.equal(new Set(all).size, all.length, 'no sum twice')
})

test('fill lines multiply with × and "of"; a side may not mix + and ×', () => {
  assert.deepEqual(checkFillActivity({ lines: ['2/3 × 3/8 = [6]/[24] = [1]/[4]', '1/2 of 1/8 = [1]/[16]', '1/2 × 10 = [5]'] }), [])
  assert.match(checkFillActivity({ lines: ['2/3 × 3/8 = [6]/[24] = [1]/[3]'] }).join(), /not true/)
  assert.match(checkFillActivity({ lines: ['1/4 + 1/4 × 2/3 = [5]/12'] }).join(), /mixes/)
  assert.deepEqual(sidesOf(parseFillLine('2/3 × 3/8 = [6]/[24]')).sides, [[6, 24], [6, 24]])
  const hint = fillHint(fillModel({ lines: ['1/2 of 1/8 = [1]/[16]'] }).lines[0])
  assert.match(hint.en, /^Of means ×/)
  assert.doesNotMatch(hint.en, /16/, 'the hint never gives the answer')
})

test('the lesson: 19 slides, 5 to write down, every typed line true, English and French', async () => {
  const { U07_3_DATA } = await import('../unit/src/data/Y7_MATH/U07_3/data.js')
  const notes = U07_3_DATA.notes
  assert.equal(notes.length, 19)
  assert.equal(U07_3_DATA.meta.vietnamese, false)
  const writes = notes.flatMap((s) => s.notes || []).filter((n) => n.tone === 'write')
  assert.equal(writes.length, 5)
  for (const s of notes) {
    if (s.title) assert.ok(s.titleFr, `${s.title}: titleFr`)
    if (s.content) assert.ok(s.contentFr, `${s.title}: contentFr`)
    for (const n of s.notes || []) assert.ok(n.textFr, `${s.title}: note in French`)
    if (s.check) {
      assert.ok(s.check.qFr && s.check.expFr, `${s.title}: check in French`)
      for (const o of s.check.options) if (!/^\$.*\$$/.test(o.text)) assert.ok(o.textFr, `${s.title}: option "${o.text}" in French`)
      assert.ok(s.check.options.some((o) => o.val === s.check.correct), `${s.title}: the right answer is an option`)
    }
    if (s.activity) {
      assert.ok(s.activity.promptFr && s.activity.explainFr, `${s.title}: activity in French`)
      if (s.activity.type === 'fill') assert.deepEqual(checkFillActivity(s.activity), [], s.title)
    }
  }
  // the quiz: ten questions, every typed answer a whole number, every explanation in French
  assert.equal(assessment.questions.length, 10)
  for (const q of assessment.questions) {
    assert.ok(q.expEn && q.expFr, q.id)
    if (q.type === 'mcq') assert.ok(q.options.some((o) => o.val === q.correct), q.id)
    if (q.type === 'fill_blank') for (const b of Object.values(q.blanks)) assert.match(b.correct, /^\d+$/, q.id)
  }
})

test('the unit: four tasks, 105 XP on offer, English and French', () => {
  const u = UNITS.find((x) => x.track === 'Y7_MATH' && x.unit === 'U07_3')
  assert.ok(u)
  assert.deepEqual(u.tasks.map((t) => t.id), ['lesson', 'cancel', 'multiply', 'quiz'])
  assert.equal(u.tasks.reduce((s, t) => s + t.xp, 0), 105)
  assert.deepEqual(u.classroom, { course: 'y7-math', slug: 'U07_3' })
})
