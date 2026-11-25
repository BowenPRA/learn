// Upper Secondary Maths Unit 2, Formulas (22 November 2026): every Isolate It formula is
// solved by the engine's own "Show me" in its target moves, every step set passes its
// checker, every worked example and typed lesson question proves, the typed-formula
// marker accepts any correct form and names the slips, and the unit's XP adds up.
//
//   npm test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseFormula, suggestMove, applyMove, isDone, parMoves, markTyped, solveFormula, evalSide, checkRearrange } from '../unit/src/utils/formula.js'
import { checkFormulaWorking, formulaWorkingModel } from '../unit/src/utils/working.js'
import { checkStepPractice } from '../unit/src/stepPractice/check.js'
import { checkFillActivity, fillModel, boxOk } from '../unit/src/utils/fracFill.js'
import { checkActivity } from '../unit/src/utils/activity.js'
import { U02_DATA } from '../unit/src/data/UPPER_MATH/U02/data.js'
import rearrange from '../unit/content/UPPER_MATH/U02/rearrange.js'
import mistake from '../unit/content/UPPER_MATH/U02/mistake.js'
import use from '../unit/content/UPPER_MATH/U02/use.js'
import { UNITS, unitXP } from '../src/data/units.js'

test('Isolate It: every formula is made the subject by Show me in its target moves', () => {
  assert.equal(U02_DATA.isolate.length, 12)
  for (const it of U02_DATA.isolate) {
    assert.deepEqual(checkRearrange(it.formula, it.for), [], it.id)
    let eq = parseFormula(it.formula)
    const par = parMoves(eq, it.for)
    assert.ok(par > 0, `${it.id}: no moves`)
    let n = 0
    let guard = 0
    while (!isDone(eq, it.for) && guard++ < 12) {
      const m = suggestMove(eq, it.for)
      assert.ok(m, `${it.id} ${it.formula}: Show me has no move`)
      if (m.kind !== 'swap') n += 1
      eq = applyMove(eq, m)
    }
    assert.ok(isDone(eq, it.for), `${it.id} ${it.formula} is not solved`)
    assert.equal(n, par, it.id)
  }
  // a quarter from Unit 1: three equations in x with numbers only
  assert.equal(U02_DATA.isolate.filter((it) => /From Unit 1/.test(it.prompt)).length, 3)
})

test('the engine undoes a fraction in front by multiplying first, and keeps π and roots exact', () => {
  const c = solveFormula('C = 5/9(F - 32)', 'F')
  assert.deepEqual(c.steps.filter((s) => s.move.kind !== 'swap').map((s) => s.move.kind), ['mul', 'div', 'add'])
  assert.equal(c.answer, 'F = \\dfrac{9 C}{5} + 32')
  assert.equal(solveFormula('A = pi r^2', 'r').answer, 'r = \\sqrt{\\dfrac{A}{\\pi}}')
  assert.equal(solveFormula('s = d/t', 't').plain, 'd/s')
  assert.equal(evalSide(c.end.right, { C: 25 }), 77)
})

test('a typed formula: any correct form is right, small letters too; slips are wrong', () => {
  const ok = (typed, want, target) => markTyped(typed, want, { target }).ok === true
  assert.ok(ok('(P - 2w)/2', '(P - 2w)/2', 'l'))
  assert.ok(ok('P/2 - w', '(P - 2w)/2', 'l'))
  assert.ok(ok('l = (p-2w)/2', '(P - 2w)/2', 'l'))
  assert.ok(ok('st', 'st', 'd'))
  assert.ok(ok('d = st', 'st', 't'))
  assert.ok(ok('t = d ÷ s', 'd/s', 't'))
  assert.ok(ok('4 - 2x/3', '(12 - 2x)/3', 'y'))
  assert.ok(ok('sqrt(A/pi)', 'sqrt(A/pi)', 'r'))
  assert.ok(!ok('P/2 - 2w', '(P - 2w)/2', 'l'))
  assert.ok(!ok('s/d', 'd/s', 't'))
  assert.equal(markTyped('t = d/t', 'd/s', { target: 't' }).code, 'wrong')
  assert.equal(markTyped('', 'd/s', { target: 't' }).code, 'empty')
})

test('the three step sets pass their checker (warnings only)', () => {
  for (const set of [rearrange, mistake, use]) {
    const problems = checkStepPractice(set).filter((p) => !p.startsWith('warning'))
    assert.deepEqual(problems, [], set.title)
  }
  assert.equal(rearrange.items.length, 10)
  assert.equal(mistake.items.length, 6)
  assert.equal(use.items.length, 7)
})

test('the lesson: every worked example and typed question proves; the counts are on the title slide', () => {
  const notes = U02_DATA.notes
  assert.equal(notes.length, 18)
  for (const s of notes.filter((x) => x.layout === 'work')) {
    for (const spec of [].concat(s.work)) assert.deepEqual(checkFormulaWorking(spec), [], s.title)
  }
  for (const s of notes.filter((x) => x.activity)) {
    assert.deepEqual(checkActivity(s.activity, { bilingual: false }), [], s.title)
    if (s.activity.type === 'fill') {
      assert.deepEqual(checkFillActivity(s.activity), [], s.title)
      // every box accepts its own answer
      for (const b of fillModel(s.activity).boxes) assert.ok(boxOk(b, b.answer), `${s.title}: ${b.answer}`)
    }
  }
  // the checks with numbers come out whole
  for (const s of notes.filter((x) => x.work && !Array.isArray(x.work) && x.work.try)) {
    const m = formulaWorkingModel(s.work)
    assert.ok(Number.isInteger(m.check.value), s.title)
  }
  assert.ok(notes.every((s) => !/\$[^$]*\$[^$]*\$/.test(s.title || '')), 'no stray $ in titles')
  assert.match(notes[0].chips[0].text, /^8 things/)
  assert.match(notes[0].chips[1].text, /^11 questions/)
})

test('the quiz: the typed answers are what the formulas give', () => {
  const q = Object.fromEntries(U02_DATA.assessment.questions.map((x) => [x.id, x]))
  assert.equal(U02_DATA.assessment.questions.length, 10)
  assert.equal(q.q2_substitute.blanks[1].correct, String(evalSide(solveFormula('A = lw', 'A').end.right, { l: 12, w: 5 })))
  assert.equal(q.q7_use_speed.blanks[1].correct, String(evalSide(solveFormula('d = st', 't').end.right, { d: 240, s: 60 })))
  assert.equal(q.q8_use_temperature.blanks[1].correct, String(evalSide(solveFormula('C = 5/9(F - 32)', 'F').end.right, { C: 20 })))
})

test('Unit 2 offers 135 XP and stops at 100', () => {
  const u = UNITS.find((x) => x.track === 'UPPER_MATH' && x.unit === 'U02')
  assert.equal(u.classKey, 'math:Upper Secondary')
  const full = Object.fromEntries(u.tasks.map((t) => [t.id, { best: 1, runs: 1 }]))
  assert.deepEqual(unitXP(u, full), { xp: 100, offer: 135, done: true })
  assert.deepEqual(u.tasks.map((t) => [t.id, t.xp]), [['lesson', 15], ['words', 10], ['isolate', 30], ['rearrange', 25], ['mistake', 15], ['use', 20], ['quiz', 20]])
})
