// tests/trig6.test.mjs — Year 12 Maths 6, Trigonometric Functions: sin, cos and tan in the
// expression engine (unit/src/utils/calcExpr.js) and in the typed lesson lines
// (unit/src/utils/calcFill.js), and the unit's lesson, step sets and quiz, every answer worked
// out in code from the function the question gives.
//
//   npm test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseCalc, deriv, evalCalc, sameFunction, integrate, rootsIn, markCalc, texOf, readAsTex } from '../unit/src/utils/calcExpr.js'
import { checkFillActivity, fillModel } from '../unit/src/utils/fracFill.js'
import { fillCalc } from '../unit/src/utils/expFill.js'
import { calcFillLine, calcHint } from '../unit/src/utils/calcFill.js'
import { checkGraph, crossings, graphModel } from '../unit/src/utils/liveGraph.js'
import { checkStepPractice } from '../unit/src/stepPractice/check.js'
import { markStep, findSlip } from '../unit/src/stepPractice/model.js'
import { U06_DATA } from '../unit/src/data/Y12_MATH/U06/data.js'
import { proofs } from '../unit/src/data/Y12_MATH/U06/assessment.js'
import differentiate from '../unit/content/Y12_MATH/U06/differentiate.js'
import bagrut from '../unit/content/Y12_MATH/U06/bagrut.js'
import { UNITS } from '../src/data/units.js'

const HEBREW = /[֐-׿]/
const SETS = [differentiate, bagrut]
const PI = Math.PI
const item = (set, id) => set.items.find((i) => i.id === id)
const ans = (set, id, sid) => item(set, id).steps.find((s) => s.id === sid).input.answer
const F = (src) => { const t = parseCalc(src); return (x) => evalCalc(t, x) }
const num = (src) => evalCalc(parseCalc(String(src)))
const near = (a, b, tol = 1e-6) => Math.abs(a - b) < tol * Math.max(1, Math.abs(b))
const listOf = (src) => String(src).split(',').map((p) => num(p.trim()))
const area = (top, bottom, a, b) => integrate((x) => Math.abs(top(x) - bottom(x)), a, b, 20000)
const typeAt = (f, x0, h = 1e-3) => {
  const d = (x) => (f(x + 1e-6) - f(x - 1e-6)) / 2e-6
  const l = d(x0 - h); const r = d(x0 + h)
  return l > 0 && r < 0 ? 'max' : l < 0 && r > 0 ? 'min' : 'neither'
}
/** At an end of [a, b]: 'min' if f goes up from it (or comes down to it), else 'max'. */
const endType = (f, x, a, b) => {
  const h = 1e-4
  return x === a ? (f(a + h) > f(a) ? 'min' : 'max') : (f(b - h) > f(b) ? 'min' : 'max')
}
const zerosIn = (f, a, b) => rootsIn(f, a - 1e-9, b + 1e-9, 20000).map((x) => Number(x.toFixed(6)))

test('the engine reads, works out, differentiates and draws sin, cos and tan', () => {
  assert.ok(near(num('sin(pi/6)'), 0.5))
  assert.ok(near(num('cos(pi/3)'), 0.5))
  assert.ok(near(num('tan(pi/4)'), 1))
  assert.ok(Number.isNaN(evalCalc(parseCalc('tan x'), PI / 2)), 'tan does not exist at π/2')
  // sin^2 x is (sin x)^2, sin x^2 is sin(x²), sin 2x is sin(2x)
  assert.ok(sameFunction(parseCalc('sin^2 x'), parseCalc('(sin x)^2')))
  assert.ok(sameFunction(parseCalc('sin x^2'), parseCalc('sin(x^2)')))
  assert.ok(sameFunction(parseCalc('sin 2x'), parseCalc('2sin x cos x')))
  assert.ok(sameFunction(parseCalc('cos^2 x'), parseCalc('1 - sin^2 x')))
  assert.ok(sameFunction(parseCalc('sinx cosx'), parseCalc('sin(2x)/2')))
  // derivatives
  for (const [f, d] of [['sin(3x)', '3cos(3x)'], ['cos(x/2)', '-sin(x/2)/2'], ['tan x', '1/cos^2 x'], ['sin^2 x', 'sin(2x)'], ['x cos x', 'cos x - x sin x'], ['e^x sin x', 'e^x(sin x + cos x)']]) {
    assert.ok(sameFunction(deriv(parseCalc(f)), parseCalc(d)), `(${f})′ = ${d}`)
  }
  // drawn as on paper
  assert.equal(texOf('sin x'), '\\sin x')
  assert.equal(texOf('cos(2x)'), '\\cos\\left(2x\\right)')
  assert.equal(texOf('sin^2 x'), '\\sin^{2} x')
  assert.equal(readAsTex('sinx'), '\\sin x')
  // marking: any form; a decimal for an exact value is a nudge
  assert.ok(markCalc('sin 2x', '2sin x cos x').ok)
  assert.ok(markCalc('-cos(2x)/2 + 7', '-cos(2x)/2', { kind: 'anti' }).ok)
  assert.ok(markCalc('sin^2 x', '-cos(2x)/2', { kind: 'anti' }).ok, 'sin² x and −cos 2x/2 differ by a number')
  assert.equal(markCalc('cos(2x)/2', '-cos(2x)/2', { kind: 'anti' }).ok, false)
  assert.deepEqual(markCalc('0.866', 'sqrt(3)/2', { kind: 'value' }), { nudge: 'decimal' })
  // the lesson's typed lines get a hint that names the rule and never the answer
  for (const line of [{ deriv: 'sin(2x)', show: '2cos(2x)' }, { deriv: 'sin^2 x', show: '2sin x cos x' }, { integ: 'cos(2x)', show: 'sin(2x)/2' }, { integ: '1/cos^2(2x)', show: 'tan(2x)/2' }]) {
    const h = calcHint(calcFillLine(line, 0))
    assert.ok(h.en && HEBREW.test(h.he))
    assert.ok(!h.en.replace(/\s/g, '').includes(line.show.replace(/\s/g, '')))
  }
})

test('every step set: sound, in Hebrew, badged, graphs checked, own answers right, slips caught', () => {
  for (const set of SETS) {
    assert.deepEqual(checkStepPractice(set).filter((p) => !p.startsWith('warning')), [], set.title)
    assert.ok(set.titleHe)
    for (const it of set.items) {
      assert.ok(it.promptHe && HEBREW.test(it.promptHe), `${it.id}: promptHe`)
      if (it.graph) assert.deepEqual(checkGraph(it.graph, it.steps), [], `${it.id}: graph`)
      for (const s of it.steps) {
        assert.equal(s.calc, false, `${it.id} ${s.title}: No calculator`)
        assert.ok(s.titleHe && s.hintHe, `${it.id} ${s.title}: in Hebrew`)
        if (s.sub) assert.ok(s.subHe, `${it.id} ${s.title}: subHe`)
        if (/[a-z]{3,}/i.test(String(s.line).replace(/\$[^$]*\$/g, ''))) assert.ok(s.lineHe, `${it.id} ${s.title}: lineHe`)
        if (s.input.type === 'choice') for (const o of s.input.options) assert.ok(o.textHe || o.svg, `${it.id} ${s.title}: option in Hebrew`)
        for (const sl of s.slips || []) assert.ok(sl.msgHe, `${it.id} ${sl.key}: msgHe`)
        if (s.input.type === 'calc') assert.ok(markStep(s.input, s.input.answer).ok, `${it.id} ${s.title}: accepts its own answer`)
        for (const sl of s.slips || []) {
          if (s.input.type !== 'calc') continue
          assert.ok(!markStep(s.input, sl.value).ok, `${it.id} ${sl.key}: a slip is never right`)
          assert.equal(findSlip(s, sl.value)?.key, sl.key, `${it.id} ${sl.key}: found by its own value`)
        }
      }
    }
  }
  for (const it of bagrut.items) assert.equal(it.level, 'focus')
})

test('nothing given away in the step sets', () => {
  const shown = (s) => [s.title, s.titleHe, s.sub, s.subHe, s.input.before, s.input.after].filter(Boolean).join(' ')
  const answerOf = (s) => (s.input.type === 'choice' ? (s.input.options.find((o) => o.id === s.input.answer).text || '').replace(/\$/g, '') : String(s.input.answer))
  for (const set of SETS) {
    for (const it of set.items) {
      it.steps.forEach((s, i) => {
        for (const span of shown(s).match(/\$[^$]*\$/g) || []) {
          const t = span.slice(1, -1).trim()
          if (/[=<>]|\\le|\\ge/.test(t) && !/[=<>]\s*$/.test(t)) assert.ok(it.prompt.includes(t), `${it.id} step ${i + 1} shows ${span}`)
        }
        for (const later of it.steps.slice(i)) {
          const a = answerOf(later)
          if (a.length < 3) continue
          assert.ok(!shown(s).replace(/\$/g, '').includes(a), `${it.id} step ${i + 1} shows "${a}"`)
        }
      })
    }
  }
})

test('Differentiate: every derivative and value worked out', () => {
  const fns = { d1: ['sin(4x)', PI / 12], d2: ['3cos(x/2)', PI], d3: ['x^2 sin x', PI / 2], d4: ['tan(2x)', PI / 8], d5: ['sin^2 x', PI / 6], d6: ['e^x cos x', 0], d7: ['sin x/(1 + cos x)', PI / 2], d8: ['ln(sin x)', PI / 6] }
  for (const [id, [f, at]] of Object.entries(fns)) {
    const d = deriv(parseCalc(f))
    assert.ok(sameFunction(parseCalc(ans(differentiate, id, 'd')), d), `${id}: f′`)
    assert.ok(near(num(ans(differentiate, id, 'v')), evalCalc(d, at)), `${id}: f′ at the point`)
  }
})

test('Bagrut questions on trig: every answer worked out from the question', () => {
  // t1 sin x + cos x on [0, 2π]
  const f1 = F('sin x + cos x')
  assert.deepEqual(zerosIn(f1, 0, 2 * PI), listOf(ans(bagrut, 't1', 'cut')).map((x) => Number(x.toFixed(6))))
  assert.ok(sameFunction(parseCalc(ans(bagrut, 't1', 'd')), deriv(parseCalc('sin x + cos x'))))
  assert.deepEqual(zerosIn(F('cos x - sin x'), 0, 2 * PI), listOf(ans(bagrut, 't1', 'zero')).map((x) => Number(x.toFixed(6))))
  assert.equal(typeAt(f1, PI / 4), 'max')
  assert.equal(typeAt(f1, 5 * PI / 4), 'min')
  assert.equal(endType(f1, 0, 0, 2 * PI), 'min')
  assert.equal(endType(f1, 2 * PI, 0, 2 * PI), 'max')
  assert.ok(near(area(f1, () => 0, 3 * PI / 4, 7 * PI / 4), num(ans(bagrut, 't1', 'S'))))
  // t2 sin x and sin 2x on [0, π]
  const f = F('sin x'); const g = F('sin(2x)')
  assert.deepEqual(zerosIn((x) => g(x) - f(x), 0, PI), listOf(ans(bagrut, 't2', 'meet')).map((x) => Number(x.toFixed(6))))
  assert.ok(near(area(g, f, 0, PI / 3), num(ans(bagrut, 't2', 'S1'))))
  assert.ok(near(area(f, g, PI / 3, PI), num(ans(bagrut, 't2', 'S2'))))
  assert.ok(near(area(f, g, 0, PI), num(ans(bagrut, 't2', 'S'))))
  assert.ok(near(integrate((x) => f(x) - g(x), 0, PI), 2), 'the slip 2 is the unsplit integral')
  // t3 x + 2cos x on [0, π]
  const f3 = F('x + 2cos x')
  assert.deepEqual(zerosIn(F('1 - 2sin x'), 0, PI), listOf(ans(bagrut, 't3', 'zero')).map((x) => Number(x.toFixed(6))))
  assert.equal(typeAt(f3, PI / 6), 'max')
  assert.equal(typeAt(f3, 5 * PI / 6), 'min')
  assert.ok(near(f3(PI / 6), num(ans(bagrut, 't3', 'ymax'))))
  assert.equal(endType(f3, 0, 0, PI), 'min')
  assert.equal(endType(f3, PI, 0, PI), 'max')
  assert.ok(f3(5 * PI / 6) > 0, 'the graph stays above the x-axis')
  assert.ok(near(area(f3, () => 0, 0, PI), num(ans(bagrut, 't3', 'S'))))
  // t4 1/cos x: the volume to π/3, and a for a volume of π
  const f4 = F('1/cos x')
  const vol = (b) => PI * integrate((x) => f4(x) ** 2, 0, b, 20000)
  assert.ok(near(vol(PI / 3), num(ans(bagrut, 't4', 'V'))))
  assert.ok(near(vol(num(ans(bagrut, 't4', 'a'))), PI))
  // t5 cos² x on [0, π]: extremes, the k for two solutions (k = 1 included), the area
  const f5 = F('cos^2 x')
  assert.ok(sameFunction(parseCalc(ans(bagrut, 't5', 'd')), deriv(parseCalc('cos^2 x'))))
  assert.equal(typeAt(f5, PI / 2), 'min')
  assert.equal(endType(f5, 0, 0, PI), 'max')
  assert.equal(endType(f5, PI, 0, PI), 'max')
  const solutions = (k) => {
    const inner = crossings(f5, k, 1e-6, PI - 1e-6).length
    return inner + (near(f5(0), k) ? 1 : 0) + (near(f5(PI), k) ? 1 : 0)
  }
  assert.equal(solutions(1), 2, 'k = 1: both ends')
  assert.equal(solutions(0.5), 2)
  assert.deepEqual(zerosIn(F('cos x'), 0, PI), [Number((PI / 2).toFixed(6))], 'k = 0: cos² x = 0 at π/2 only')
  assert.ok(sameFunction(deriv(parseCalc('x/2 + sin(2x)/4')), parseCalc('cos^2 x')), 'the given F')
  assert.ok(near(area(f5, () => 0, 0, PI), num(ans(bagrut, 't5', 'S'))))
  // the graphs read
  for (const it of bagrut.items) assert.ok(graphModel(it.graph).view.piStep, `${it.id}: x in multiples of π`)
})

test('Year 12 Maths 6: the unit, the lesson, the words and the quiz', () => {
  const unit = UNITS.find((u) => u.track === 'Y12_MATH' && u.unit === 'U06')
  assert.ok(unit && !unit.hidden, 'listed in src/data/units.js for the student (Bowen: "Ship Unit 6")')
  assert.equal(unit.tasks.reduce((s, t) => s + t.xp, 0), 115)
  assert.ok(unit.titleHe && unit.subtitleHe && unit.tasks.every((t) => !t.title || (t.titleHe && t.noteHe)))
  assert.equal(U06_DATA.meta.hebrew, true)
  assert.equal(U06_DATA.meta.vietnamese, false)
  assert.equal(U06_DATA.realWords.length, 12)
  for (const w of U06_DATA.realWords) assert.ok(HEBREW.test(w.he + w.heDef + w.heSent), w.word)
  assert.equal(U06_DATA.notes.length, 14)
  for (const s of U06_DATA.notes) {
    if (s.title) assert.ok(s.titleHe, `${s.title}: titleHe`)
    if (s.content && /[a-z]{4,}/i.test(s.content.replace(/\$[^$]*\$/g, ''))) assert.ok(s.contentHe, `${s.title}: contentHe`)
    if (s.check) {
      assert.ok(s.check.qHe && s.check.expHe && s.check.calc === false, `${s.title}: check`)
      for (const o of s.check.options) if (/[a-z]{4,}/i.test(o.text.replace(/\$[^$]*\$/g, ''))) assert.ok(o.textHe, `${s.title}: option in Hebrew`)
    }
    for (const n of s.notes || []) assert.ok(n.headHe && n.textHe, `${s.title}: note`)
    if (s.activity) {
      assert.ok(s.activity.promptHe && s.activity.explainHe, `${s.title}: activity`)
      assert.equal(s.activity.calc ?? (s.activity.type === 'fill' ? fillCalc(s.activity) : undefined), false)
      if (s.activity.type === 'fill') {
        assert.deepEqual(checkFillActivity(s.activity), [], s.title)
        for (const b of fillModel(s.activity).boxes) assert.ok(!String(s.activity.prompt).replace(/\s/g, '').includes(String(b.answer).replace(/\s/g, '')), `${s.title}: shows ${b.answer}`)
      }
      for (const o of s.activity.options || []) if (/[a-z]{4,}/i.test(o.name.replace(/\$[^$]*\$/g, ''))) assert.ok(o.nameHe, `${s.title}: option in Hebrew`)
    }
    if (s.widget?.type === 'LiveGraph') assert.deepEqual(checkGraph(s.widget.params.graph), [], `${s.title}: graph`)
  }
  // the lesson's checks, worked out
  assert.ok(near(num('tan(pi/3)'), Math.sqrt(3)))
  assert.deepEqual(zerosIn((x) => Math.cos(2 * x) - 0.5, 0, PI), [PI / 6, 5 * PI / 6].map((x) => Number(x.toFixed(6))))
  assert.ok(near(integrate(Math.sin, 0, PI), 2))
  assert.ok(near(area(Math.sin, Math.cos, PI / 4, 5 * PI / 4), 2 * Math.SQRT2))
  assert.ok(near(PI * integrate((x) => 1 / Math.cos(x) ** 2, 0, PI / 4, 20000), PI))
  const fe = F('sin x + cos x')
  assert.equal(endType(fe, 0, 0, PI), 'min')
  assert.equal(endType(fe, PI, 0, PI), 'min')

  // the quiz
  const qs = U06_DATA.assessment.questions
  assert.equal(qs.length, 10)
  assert.ok(qs.every((q) => typeof q.calc === 'boolean' && q.titleHe && q.expHe))
  assert.equal(qs.filter((q) => q.calc).length, 1)
  for (const q of qs.filter((x) => x.type === 'mcq')) {
    const faces = q.options.map((o) => o.text.replace(/^[A-D]\. /, ''))
    assert.equal(new Set(faces).size, faces.length, `${q.id}: two options read the same`)
    if (q.options.some((o) => /[a-z]{4,}/i.test(o.text.replace(/\$\$[^$]*\$\$/g, '')))) assert.ok(q.optionsHe, `${q.id}: optionsHe`)
  }
  for (const p of proofs.values) {
    assert.ok(near(num(p.expr), num(p.right)), p.id)
    for (const w of p.wrong) assert.ok(!near(num(p.expr), num(w)), `${p.id} ${w}`)
  }
  for (const p of proofs.derivatives) {
    const d = deriv(parseCalc(p.f))
    assert.ok(sameFunction(parseCalc(p.right), d), `${p.id} right`)
    for (const w of p.wrong) assert.ok(!sameFunction(parseCalc(w), d), `${p.id} ${w} should be wrong`)
  }
  for (const p of proofs.antiderivatives) {
    assert.ok(sameFunction(deriv(parseCalc(p.right)), parseCalc(p.f)), `${p.id} right`)
    for (const w of p.wrong) assert.ok(!sameFunction(deriv(parseCalc(w)), parseCalc(p.f)), `${p.id} ${w} should be wrong`)
  }
  assert.ok(near(integrate(F(proofs.definite.f), proofs.definite.from, proofs.definite.to), proofs.definite.right))
  assert.deepEqual(zerosIn(F(proofs.equation.f), proofs.equation.from, proofs.equation.to), proofs.equation.right.map((x) => Number(x.toFixed(6))))
  assert.equal(typeAt(F(proofs.max.f), proofs.max.at), 'max')
  assert.ok(near(area(F(proofs.area.f), () => 0, proofs.area.from, proofs.area.to), proofs.area.right))
  const V = PI * integrate((x) => F(proofs.volume.y)(x) ** 2, proofs.volume.from, proofs.volume.to, 20000)
  assert.equal(Number(V.toFixed(2)), proofs.volume.right)
  assert.equal(new Set([proofs.volume.right, ...proofs.volume.wrong]).size, 4)
})
