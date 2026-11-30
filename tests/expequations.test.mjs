// tests/expequations.test.mjs — Year 12 Maths 2, Exponential Equations, e and ln: the
// Exp Lab engine (unit/src/utils/expEquations.js, Take Logs and Hidden Quadratic), the
// exponential lines of the `fill` question (unit/src/utils/expFill.js) and the calculator
// badge (Bowen, 30 November 2026: "identify clearly which problems require calculators").
// Every answer is worked out in code: the engine must agree with the hand-worked values
// below, accept what a student would type, refuse an item a student could not finish, and
// say Calculator exactly when an answer is a decimal to 3 significant figures. The unit's
// own lesson, tasks, quiz and step sets are checked at the end, in English and Hebrew.
//
//   npm test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { modelOf, checkExpItems, judgeSf, sfString, workingOf } from '../unit/src/utils/expEquations.js'
import { fillModel, markFill, fillHint, checkFillActivity } from '../unit/src/utils/fracFill.js'
import { fillCalc } from '../unit/src/utils/expFill.js'
import { checkStepPractice } from '../unit/src/stepPractice/check.js'
import { U02_DATA } from '../unit/src/data/Y12_MATH/U02/data.js'
import growth from '../unit/content/Y12_MATH/U02/growth.js'
import challenge, { answers } from '../unit/content/Y12_MATH/U02/challenge.js'
import { UNITS } from '../src/data/units.js'

const answers_ = (lines) => fillModel({ lines }).boxes.map((b) => b.answer)
const HEBREW = /[֐-׿]/

test('Take Logs: the answers by hand, and the calculator badge from the answer', () => {
  const m = (item) => modelOf('logs', { id: 't', ...item })
  // 3^(2x − 1) = 40: 2x − 1 = lg 40 / lg 3 = 3.3577…, x = 2.18
  assert.equal(m({ kind: 'exp', base: 3, power: [2, -1], rhs: 40 }).answerLatex, 'x = 2.18')
  // 4 × 2^(x + 2) − 6 = 50: 2^(x + 2) = 14, x = 1.81
  assert.equal(m({ kind: 'exp', base: 2, power: [1, 2], rhs: 50, coef: 4, add: -6 }).answerLatex, 'x = 1.81')
  // 5^(2x − 1) = 2^(3x + 1): x = 1 / lg 3.125 = 2.02
  assert.equal(m({ kind: 'exp2', left: { base: 5, power: [2, -1] }, right: { base: 2, power: [3, 1] } }).answerLatex, 'x = 2.02')
  // e^(2 − x) = 6, exact: x = 2 − ln 6, and no calculator
  const exact = m({ kind: 'exp', base: 'e', power: [-1, 2], rhs: 6, give: 'exact' })
  assert.equal(exact.answerLatex, 'x = 2 - \\ln 6')
  assert.equal(exact.calc, false)
  assert.equal(m({ kind: 'ln', arg: [2, 1], rhs: '2.5' }).calc, true)
  // a power that would have to be negative is refused
  assert.match(checkExpItems([{ id: 'n', kind: 'exp', base: 2, power: [1, 0], rhs: 1, coef: 3, add: 5 }], 'logs').join(), /never zero or negative/)
  // a right-hand side that is an exact power needs no logs
  assert.match(checkExpItems([{ id: 'p', kind: 'exp', base: 2, power: [1, 0], rhs: 32 }], 'logs').join(), /exact power/)
})

test('Hidden Quadratic: keep or reject, exact answers, and 2^(3 − x) = 8/y', () => {
  const q = (item) => modelOf('quad', { id: 'q', ...item })
  const a = q({ base: 2, lhs: [[1, 1, 1, 4], [-17, 1, 0], 4], rhs: [0] })
  assert.deepEqual(a.coefs, [4, -17, 4])
  assert.equal(a.answerLatex, 'x = -2 \\text{ or } x = 2')
  assert.equal(a.calc, false)
  // 2^x + 2^(3 − x) = 9: the shifted minus-x power is 8/y, not 1/y
  const b = q({ base: 2, lhs: [[1, 1, 0], [1, -1, 3]], rhs: [9] })
  assert.deepEqual(b.coefs, [1, -9, 8])
  assert.ok(b.stages.find((s) => s.id === 'rewrite').hints.some((h) => h.includes('\\dfrac{8}{y}')))
  // e^x − 14e^(−x) = 5: y = −2 rejected, x = ln 7 to 3 s.f., so a calculator
  const c = q({ base: 'e', lhs: [[1, 1, 0], [-14, -1, 0]], rhs: [5] })
  assert.deepEqual(c.kept.map((k) => k.rS), ['7'])
  assert.equal(c.calc, true)
  // no positive root: refused unless the item says so, and then it reads "No solutions"
  assert.match(checkExpItems([{ id: 'n', base: 5, lhs: [[1, 2, 0], [4, 1, 0], 3], rhs: [0] }], 'quad').join(), /expectNone/)
  assert.equal(q({ base: 5, lhs: [[1, 2, 0], [4, 1, 0], 3], rhs: [0], expectNone: true }).answerWords, 'No solutions')
})

test('Hebrew: every model builds, its words are Hebrew and no Hebrew goes inside KaTeX', () => {
  for (const [mode, pool] of [['logs', U02_DATA.takeLogs], ['quad', U02_DATA.hiddenQuad]]) {
    for (const item of pool.items) {
      const he = modelOf(mode, item, 'he')
      assert.ok(HEBREW.test(he.register), `${item.id}: register in Hebrew`)
      for (const s of he.stages) {
        assert.ok(HEBREW.test(s.title), `${item.id} ${s.id}: title in Hebrew`)
        for (const o of s.options || []) if (!o.ok) assert.ok(!o.why || HEBREW.test(o.why), `${item.id} ${s.id} ${o.id}: why in Hebrew`)
      }
      const tex = workingOf(he, Infinity, 'he').map((l) => (typeof l === 'string' ? l : l.tex || ''))
      tex.push(he.questionLatex, he.answerLatex, ...he.stages.flatMap((s) => (s.options || []).map((o) => o.tex || '')))
      for (const t of tex) assert.ok(!HEBREW.test(t), `${item.id}: Hebrew inside KaTeX: ${t}`)
    }
  }
})

test('3 significant figures: the trailing zero, too many figures, cut off, the wrong sign', () => {
  assert.equal(sfString(1.2979), '1.30')
  assert.equal(sfString(0.024668), '0.0247')
  assert.ok(judgeSf('1.30', 1.2979).ok)
  assert.ok(judgeSf('1.3', 1.2979).note, 'right, with a note about the zero')
  assert.ok(judgeSf('1.2979', 1.2979).nudge)
  assert.match(judgeSf('1.29', 1.2979).why, /cut the number off/)
  assert.match(judgeSf('-1.30', 1.2979).why, /wrong sign/)
  assert.match(judgeSf('-1.30', 1.2979, { lang: 'he' }).why, HEBREW)
})

test('fill lines: 3 s.f., a hidden quadratic in either order, exact values with e and ln', () => {
  assert.deepEqual(answers_([{ sf: { kind: 'exp', base: 2, power: [3, -1], rhs: 50 } }, { meet: { a: [20000, '0.03'], b: [35000, '0.01'] } }]), ['2.21', '28.0'])
  assert.deepEqual(answers_([{ hidden: { base: 2, lhs: [[1, 2, 1], [-9, 1, 0], 4], rhs: [0] } }]), ['-1', '2'])
  assert.deepEqual(answers_([{ undo: { terms: [[-2, 5]] } }, { lnE: [3, '1/2'] }, { undo: { terms: [['1/2', 81]] } }]), ['1/25', '7/2', '9'])
  const m = fillModel({ lines: [{ hidden: { base: 2, lhs: [[1, 2, 1], [-9, 1, 0], 4], rhs: [0] } }, { sf: { kind: 'exp', base: 2, power: [3, -1], rhs: 50 } }] })
  assert.equal(markFill(m, { '0.0': '2', '0.1': '-1', '1.0': '2.2146' }).firstBad, null, 'either order, and more figures')
  assert.equal(markFill(m, { '0.0': '2', '0.1': '2', '1.0': '2.21' }).marks['0.1'], 'bad', 'one value twice is not two')
  assert.equal(markFill(m, { '0.0': '-1', '0.1': '2', '1.0': '2.2' }).marks['1.0'], 'bad', 'two figures are not three')
  // refused: an x that is not exact on a no-calculator line, a root inside a log
  assert.match(checkFillActivity({ lines: [{ hidden: { base: 3, lhs: [[1, 1, 0, 9], [-1, 1, 2], 18], rhs: [0] } }] }).join(), /not exact/)
  assert.match(checkFillActivity({ lines: [{ undo: { terms: [['1/2', 5]] } }] }).join(), /root/)
  // a hint names the move, in Hebrew too, and never the answer
  for (const line of m.lines) {
    const h = fillHint(line)
    assert.ok(h.en && HEBREW.test(h.he))
    for (const b of line.boxes) assert.ok(!h.en.includes(b.answer), `${h.en} gives ${b.answer}`)
  }
})

test('the calculator badge of a lesson question comes from its lines', () => {
  assert.equal(fillCalc({ lines: [{ sf: { kind: 'exp', base: 2, power: [3, -1], rhs: 50 } }, { undo: { terms: [[2, 3]] } }] }), true)
  assert.equal(fillCalc({ lines: [{ lnE: [-4] }, { hidden: { base: 2, lhs: [[1, 2, 0], [-12, 1, 0], 32], rhs: [0] } }] }), false)
  assert.equal(fillCalc({ lines: ['3/5 = [12]/20'] }), undefined, 'other units: no badge')
})

test('Year 12 Maths 2: every lesson question, task item, step and quiz question is sound and badged', () => {
  const unit = UNITS.find((u) => u.track === 'Y12_MATH' && u.unit === 'U02')
  assert.ok(unit, 'listed in src/data/units.js')
  assert.equal(unit.tasks.reduce((s, t) => s + t.xp, 0), 135)
  assert.equal(U02_DATA.meta.vietnamese, false)
  assert.equal(U02_DATA.meta.hebrew, true)

  // the lesson
  assert.equal(U02_DATA.notes.length, 18)
  for (const s of U02_DATA.notes) {
    if (s.title) assert.ok(s.titleHe, `${s.title}: titleHe`)
    if (s.check) {
      assert.ok(s.check.qHe && s.check.expHe, `${s.title}: check in Hebrew`)
      assert.equal(typeof s.check.calc, 'boolean', `${s.title}: check needs calc`)
    }
    if (s.activity) {
      assert.ok(s.activity.promptHe && s.activity.explainHe, `${s.title}: activity in Hebrew`)
      const calc = s.activity.calc ?? (s.activity.type === 'fill' ? fillCalc(s.activity) : undefined)
      assert.equal(typeof calc, 'boolean', `${s.title}: activity needs a calculator badge`)
      if (s.activity.type === 'fill') assert.deepEqual(checkFillActivity(s.activity), [], s.title)
    }
  }

  // the two Exp Lab tasks: sound, both kinds of badge in each, levels and notes in Hebrew
  for (const [mode, pool] of [['logs', U02_DATA.takeLogs], ['quad', U02_DATA.hiddenQuad]]) {
    assert.deepEqual(checkExpItems(pool.items, mode), [], pool.title)
    const calcs = pool.items.map((it) => modelOf(mode, it).calc)
    assert.ok(calcs.includes(true) && calcs.includes(false), `${pool.title}: both kinds`)
    for (const lv of Object.keys(pool.levels)) assert.ok(pool.levelsHe[lv], `${pool.title} level ${lv} in Hebrew`)
  }
  assert.equal(U02_DATA.takeLogs.items.length, 20)
  assert.equal(U02_DATA.hiddenQuad.items.length, 21)

  // the step sets: sound, every step badged and in Hebrew
  for (const set of [growth, challenge]) {
    assert.deepEqual(checkStepPractice(set).filter((p) => !p.startsWith('warning')), [], set.title)
    for (const item of set.items) {
      assert.ok(item.promptHe, `${item.id}: promptHe`)
      for (const s of item.steps) {
        assert.equal(typeof s.calc, 'boolean', `${item.id} ${s.title}: step needs calc`)
        assert.ok(s.titleHe && s.hintHe, `${item.id} ${s.title}: in Hebrew`)
        // a step that wants 3 s.f. is a calculator step
        if (s.input.tol) assert.equal(s.calc, true, `${item.id} ${s.title}: a 3 s.f. answer needs a calculator`)
      }
    }
  }
  assert.ok(growth.items.every((it) => it.steps.some((s) => s.calc)), 'every growth problem uses a calculator somewhere')

  // Nothing given away (Bowen, 30 November 2026: "you give away the answer"): no step's title,
  // sub or the words before and after its box show the answer of that step or a later one.
  const shown = (s) => [s.title, s.titleHe, s.sub, s.subHe, s.input.before, s.input.beforeHe, s.input.after].filter(Boolean).join(' ')
  const answerOf = (s) => (s.input.type === 'choice' ? s.input.options.find((o) => o.id === s.input.answer).text.replace(/\$/g, '') : String(s.input.answer))
  // Nor an intermediate result: a relation in that text is either followed by the box
  // ("$2^x =$ [ ]") or is a definition ("$t = 0$", "Let $y = 2^x$").
  const givesAway = (inner) => {
    const t = inner.trim()
    if (!/[=<>]|\\le|\\ge/.test(t)) return false
    if (/[=<>]\s*$/.test(t)) return false
    return !/^t = 0$/.test(t) && !/^y = [^=]*x[^=]*$/.test(t)
  }
  for (const set of [growth, challenge]) {
    for (const item of set.items) {
      item.steps.forEach((s, i) => {
        for (const span of shown(s).match(/\$[^$]*\$/g) || []) assert.ok(!givesAway(span.slice(1, -1)), `${item.id} step ${i + 1} shows ${span}`)
        for (const later of item.steps.slice(i)) {
          const a = answerOf(later)
          if (a.length < 3 && !/[=<>]/.test(a)) continue // a lone digit or two appears in ordinary words
          assert.ok(!shown(s).replace(/\$/g, '').includes(a), `${item.id} step ${i + 1} shows "${a}"`)
        }
      })
    }
  }
  assert.deepEqual(answers, { c1x: '3', c2: '4.51', c4x: '7/2', c4y: '3/4', c6x: '1.39', c7: '4.42', ln4: '1.39' })

  // the quiz: ten questions, every one badged, five of each, in Hebrew
  const qs = U02_DATA.assessment.questions
  assert.equal(qs.length, 10)
  assert.ok(qs.every((q) => typeof q.calc === 'boolean' && q.titleHe && q.expHe))
  assert.equal(qs.filter((q) => q.calc).length, 5)
  for (const q of qs.filter((x) => x.type === 'mcq')) {
    const faces = q.options.map((o) => o.text.replace(/^[A-D]\. /, ''))
    assert.equal(new Set(faces).size, faces.length, `${q.id}: two options read the same`)
  }
})
