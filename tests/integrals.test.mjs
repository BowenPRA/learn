// tests/integrals.test.mjs — Year 12 Maths 4, Integrals of Exponential and Log Functions:
// antiderivatives in the expression checker (unit/src/utils/calcExpr.js: |x|, + C, kind
// 'anti'), the integral lines of the `fill` question (unit/src/utils/calcFill.js), the Areas
// engine (unit/src/utils/areas.js) and the unit's own lesson, step sets and quiz. Every
// answer is worked out in code: the checker must accept any antiderivative a student would
// type, nudge a missing absolute value, catch each named slip, and refuse an item whose
// written answer is wrong.
//
//   npm test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseCalc, deriv, evalCalc, sameFunction, sameNumber, markCalc, readAsTex, texOf, integrate } from '../unit/src/utils/calcExpr.js'
import { fillModel, markFill, fillHint, checkFillActivity } from '../unit/src/utils/fracFill.js'
import { fillCalc } from '../unit/src/utils/expFill.js'
import { areaModel, checkAreas, markTop, markIntegrand, markAnti, markValue, markMeets, markTangent, workingOf } from '../unit/src/utils/areas.js'
import { checkStepPractice } from '../unit/src/stepPractice/check.js'
import { markStep, findSlip } from '../unit/src/stepPractice/model.js'
import { U04_DATA } from '../unit/src/data/Y12_MATH/U04/data.js'
import { proofs } from '../unit/src/data/Y12_MATH/U04/assessment.js'
import integrateSet from '../unit/content/Y12_MATH/U04/integrate.js'
import volumes from '../unit/content/Y12_MATH/U04/volumes.js'
import challenge from '../unit/content/Y12_MATH/U04/challenge.js'
import { UNITS } from '../src/data/units.js'

const HEBREW = /[֐-׿]/
const SETS = [integrateSet, volumes, challenge]
const step = (set, id, n) => set.items.find((i) => i.id === id).steps[n]
const anti = (typed, answer) => markCalc(typed, answer, { kind: 'anti' })

test('absolute values and + C are read', () => {
  assert.equal(evalCalc(parseCalc('|x - 3|'), 1), 2)
  assert.equal(evalCalc(parseCalc('abs(x - 3)'), 1), 2)
  assert.equal(evalCalc(parseCalc('ln|x|'), -Math.E), 1)
  assert.equal(texOf('ln|2x + 1|'), '\\ln\\left|2x + 1\\right|')
  assert.equal(readAsTex('e^(3x)/3 + C'), '\\dfrac{e^{3x}}{3}')
  assert.equal(readAsTex('e^(3x)/3 + c'), '\\dfrac{e^{3x}}{3}')
  assert.equal(readAsTex('ln|x'), null, 'an open bar cannot be read')
  // |u|′ = u′·u/|u|, so ln|u| differentiates to u′/u on both sides of 0
  assert.ok(sameFunction(deriv(parseCalc('ln|3 - x|')), parseCalc('-1/(3 - x)')))
})

test('an antiderivative: any one is right, the derivative and a lost number are wrong', () => {
  assert.ok(anti('e^(3x)/3', 'e^(3x)/3').ok)
  assert.ok(anti('e^(3x)/3 + 7', 'e^(3x)/3').ok, 'a number added is fine')
  assert.ok(anti('(1/3)e^(3x) + C', 'e^(3x)/3').ok, 'with + C')
  assert.ok(anti('0.5ln(x^2 + 5)', 'ln(x^2 + 5)/2').ok)
  assert.ok(anti('ln(2x)', 'ln x').ok, 'ln 2x = ln 2 + ln x: the same up to a number')
  assert.ok(anti('x ln x - x + 1', 'x ln x - x').ok)
  assert.equal(anti('3e^(3x)', 'e^(3x)/3').ok, false, 'the derivative')
  assert.equal(anti('e^(3x)', 'e^(3x)/3').ok, false, 'not divided')
  assert.equal(anti('5', 'e^(3x)/3').ok, false, 'a number is no antiderivative')
  // ln(x − 3) where ln|x − 3| is wanted: right but for the bars, a nudge
  assert.deepEqual(anti('ln(x - 3)', 'ln|x - 3|'), { nudge: 'abs' })
  assert.ok(anti('ln|x - 3|', 'ln|x - 3|').ok)
  // where the answer needs no bars, they are still fine
  assert.ok(anti('ln|x^2 + 1|', 'ln(x^2 + 1)').ok)
  assert.ok(anti('ln(x^2 + 1)', 'ln(x^2 + 1)').ok)
  assert.ok(Math.abs(integrate((x) => 1 / x, 1, Math.E) - 1) < 1e-10)
})

test('integral lines on a lesson slide: proved, marked in any form, hinted without the answer', () => {
  assert.deepEqual(checkFillActivity({ type: 'fill', prompt: 'p', lines: [{ integ: 'e^(-2x)', show: '-e^(-2x)/2' }] }), [])
  assert.match(checkFillActivity({ type: 'fill', prompt: 'p', lines: [{ integ: 'e^(-2x)', show: 'e^(-2x)/2' }] })[0], /not an antiderivative/)
  assert.match(checkFillActivity({ type: 'fill', prompt: 'p', lines: [{ defint: '1/x', from: '1', to: 'e', show: '2' }] })[0], /not 2/)
  const act = { type: 'fill', prompt: 'p', lines: [{ integ: '6/(3 - x)', show: '-6ln|3 - x|' }, { defint: '3/x', from: '1', to: 'e^2', show: '6' }] }
  const model = fillModel(act)
  assert.equal(fillCalc(act), false, 'integral lines are exact: No calculator')
  const right = markFill(model, { '0.0': '-6 ln|3-x| + C', '1.0': '6' })
  assert.equal(right.firstBad, null, 'any form, with + C')
  const wrong = markFill(model, { '0.0': '6ln|3 - x|', '1.0': '3' })
  assert.equal(wrong.marks['0.0'], 'bad')
  assert.equal(wrong.marks['1.0'], 'bad')
  for (const line of model.lines) {
    const h = fillHint(line)
    assert.ok(h.en && h.he && HEBREW.test(h.he))
    for (const b of line.boxes) assert.ok(!h.en.replace(/\s/g, '').includes(String(b.answer).replace(/\s/g, '')), 'the hint never gives the answer')
  }
  // the box's line keeps "=" with its box, and shows + C after an antiderivative
  assert.deepEqual(model.lines[0].segs.map((g) => Object.keys(g)[0]), ['tex', 'eq', 'box', 'tex'])
})

test('Areas: every region proved, marked, and the named slips caught', () => {
  assert.deepEqual(checkAreas(U04_DATA.areas), [])
  const items = U04_DATA.areas.items
  assert.equal(items.length, 7)
  const byId = Object.fromEntries(items.map((it) => [it.id, areaModel(it)]))
  // the levels cover the curve below the axis, two curves, a curve and a line, a tangent
  assert.equal(byId.a_below.top.id, 'axis')
  assert.equal(byId.a_line.top.id, 'g')
  assert.deepEqual(byId.a_tangent.stages, ['tangent', 'top', 'integrand', 'anti', 'value'])
  assert.deepEqual(byId.a_hidden.stages, ['meet', 'top', 'integrand', 'anti', 'value'])
  assert.deepEqual(byId.a_e2x.stages, ['top', 'integrand', 'anti', 'value'])

  const m = byId.a_hidden
  assert.ok(markMeets(m, 'ln 2, 0').ok, 'any order')
  assert.equal(markMeets(m, '0').missing, 1)
  assert.deepEqual(markMeets(m, '0, 0.69'), { nudge: 'decimal' })
  assert.ok(markTop(m, 'g').ok)
  assert.equal(markTop(m, 'f').ok, false)
  assert.ok(markIntegrand(m, '3e^x - 2 - e^(2x)').ok)
  assert.ok(markIntegrand(m, '(3e^x - 2) - e^(2x)').ok)
  assert.equal(markIntegrand(m, 'e^(2x) - 3e^x + 2').slip, 'flip')
  assert.ok(markAnti(m, '3e^x - 2x - 0.5e^(2x) + C').ok)
  assert.equal(markAnti(m, '3e^x - 2e^(2x)').slip, 'deriv')
  assert.ok(markValue(m, '1.5 - 2ln 2').ok)
  assert.ok(markValue(m, '3/2 - ln 4').ok)
  assert.deepEqual(markValue(m, '0.11'), { nudge: 'decimal' })
  assert.equal(markValue(m, '2ln 2 - 3/2').slip, 'neg')
  assert.equal(markValue(byId.a_below, '4ln 4 - 4').slip, 'fb', 'F(ln 4) alone, F(0) = −1 not taken away')
  assert.ok(markTangent(byId.a_tangent, 'y = ex').ok)
  assert.ok(markTangent(byId.a_tangent, 'e(x - 1) + e').ok)

  // a wrong item is refused
  const bad = (patch) => checkAreas({ items: [{ ...items[3], ...patch }] })
  assert.match(bad({ area: '2' })[0], /the area is/)
  assert.match(bad({ anti: 'e^(2x) + e^(-x)' })[0], /not an antiderivative/)
  assert.match(bad({ integrand: 'e^(-x) - e^(2x)' })[0], /not top minus bottom/)
  assert.match(bad({ bounds: [{ src: '1', kind: 'meet' }, { src: 'ln 2', kind: 'line' }] })[0], /do not meet/)

  // the working names every stage once it is passed, in Hebrew too
  const w = workingOf(byId.a_tangent, Infinity, 'he')
  assert.equal(w.length, 5)
  assert.ok(HEBREW.test(w[0].text))
})

test('the quiz: every right answer right and every distractor wrong', () => {
  for (const p of proofs.derivatives) {
    const d = deriv(parseCalc(p.f))
    assert.ok(sameFunction(parseCalc(p.right), d), `${p.id} right`)
    for (const w of p.wrong) assert.ok(!sameFunction(parseCalc(w), d), `${p.id} ${w} should be wrong`)
  }
  for (const p of proofs.antiderivatives) {
    const f = parseCalc(p.f)
    assert.ok(sameFunction(deriv(parseCalc(p.right)), f), `${p.id} right`)
    for (const w of p.wrong) assert.ok(!sameFunction(deriv(parseCalc(w)), f), `${p.id} ${w} should be wrong`)
  }
  for (const p of proofs.values) {
    const v = integrate((x) => evalCalc(parseCalc(p.f), x), p.from, p.to)
    assert.ok(Math.abs(evalCalc(parseCalc(p.right)) - v) < 1e-9, `${p.id} right`)
    for (const w of p.wrong || []) assert.ok(Math.abs(evalCalc(parseCalc(w)) - v) > 1e-3, `${p.id} ${w} should be wrong`)
  }
  const vol = proofs.volume
  const V = Math.PI * integrate((x) => evalCalc(parseCalc(vol.y), x) ** 2, vol.from, vol.to)
  assert.equal(Number(V.toFixed(2)), vol.right)
  assert.equal(new Set([vol.right, ...vol.wrong]).size, 4, 'four different options')
  const lim = proofs.limit
  assert.ok(Math.abs(integrate(Math.exp, 0, lim.k) - lim.value) < 1e-9)
  for (const w of lim.wrong) assert.ok(Math.abs(integrate(Math.exp, 0, w) - lim.value) > 0.1)
})

test('Year 12 Maths 4: the unit, the lesson, every task item and step sound, badged and in Hebrew', () => {
  const unit = UNITS.find((u) => u.track === 'Y12_MATH' && u.unit === 'U04')
  assert.ok(unit, 'listed in src/data/units.js')
  assert.equal(unit.tasks.reduce((s, t) => s + t.xp, 0), 135)
  assert.ok(unit.titleHe && unit.subtitleHe && unit.tasks.every((t) => !t.title || t.titleHe))
  assert.equal(U04_DATA.meta.vietnamese, false)
  assert.equal(U04_DATA.meta.hebrew, true)
  assert.equal(U04_DATA.realWords.length, 14)
  for (const w of U04_DATA.realWords) assert.ok(HEBREW.test(w.he + w.heDef + w.heSent), `${w.word}: Hebrew`)

  // the lesson
  assert.equal(U04_DATA.notes.length, 18)
  for (const s of U04_DATA.notes) {
    if (s.title) assert.ok(s.titleHe, `${s.title}: titleHe`)
    if (s.content && /[a-z]{4,}/i.test(s.content.replace(/\$[^$]*\$/g, '').replace(/\\[a-z]+/g, ''))) assert.ok(s.contentHe, `${s.title}: words in content need contentHe`)
    if (s.check) {
      assert.ok(s.check.qHe && s.check.expHe, `${s.title}: check in Hebrew`)
      assert.equal(s.check.calc, false, `${s.title}: every lesson check is No calculator`)
    }
    for (const n of s.notes || []) assert.ok(n.headHe && n.textHe, `${s.title}: note in Hebrew`)
    if (s.activity) {
      assert.ok(s.activity.promptHe && s.activity.explainHe, `${s.title}: activity in Hebrew`)
      const calc = s.activity.calc ?? (s.activity.type === 'fill' ? fillCalc(s.activity) : undefined)
      assert.equal(calc, false, `${s.title}: activity is No calculator`)
      if (s.activity.type === 'fill') assert.deepEqual(checkFillActivity(s.activity), [], s.title)
    }
  }
  // a typed slide's prompt never shows one of its answers, nor does any slide before it
  const flat = (t) => String(t || '').replace(/\s+/g, '').replace(/\\dfrac\{([^}]*)\}\{([^}]*)\}/g, '$1/$2').replace(/[{}$\\]/g, '')
  U04_DATA.notes.forEach((s, i) => {
    if (s.activity?.type !== 'fill') return
    const before = U04_DATA.notes.slice(0, i).map((n) => flat(n.content) + flat(n.contentHe) + (n.notes || []).map((x) => flat(x.text)).join('')).join(' ')
    for (const b of fillModel(s.activity).boxes) {
      const a = flat(b.answer)
      // a plain number like 1/2 is everywhere; an answer with e or ln in it is the giveaway
      if (a.length < 3 || !/[a-z]/i.test(a)) continue
      for (const shown of [s.activity.prompt, s.activity.promptHe, s.content]) assert.ok(!flat(shown).includes(a), `${s.title}: the slide shows the answer ${b.answer}`)
      assert.ok(!before.includes(a), `${s.title}: an earlier slide shows the answer ${b.answer}`)
    }
  })

  // the step sets
  for (const set of SETS) {
    assert.deepEqual(checkStepPractice(set).filter((p) => !p.startsWith('warning')), [], set.title)
    assert.ok(set.titleHe)
    for (const item of set.items) {
      assert.ok(item.promptHe, `${item.id}: promptHe`)
      for (const s of item.steps) {
        assert.equal(typeof s.calc, 'boolean', `${item.id} ${s.title}: step needs calc`)
        assert.ok(s.titleHe && s.hintHe, `${item.id} ${s.title}: in Hebrew`)
        if (s.sub) assert.ok(s.subHe, `${item.id} ${s.title}: subHe`)
        if (s.input.type === 'choice') for (const o of s.input.options) assert.ok(o.textHe, `${item.id} ${s.title}: option in Hebrew`)
        for (const sl of s.slips || []) assert.ok(sl.msgHe, `${item.id} ${s.title} ${sl.key}: msgHe`)
        if (s.input.tol) assert.equal(s.calc, true, `${item.id} ${s.title}: a decimal answer needs a calculator`)
        if (s.input.type === 'calc') {
          assert.equal(s.calc, false, `${item.id} ${s.title}: an exact answer needs no calculator`)
          assert.ok(markStep(s.input, s.input.answer).ok, `${item.id} ${s.title}: accepts its own answer`)
        }
        for (const sl of s.slips || []) {
          if (s.input.type !== 'calc' && s.input.type !== 'number') continue
          assert.ok(!markStep(s.input, sl.value).ok, `${item.id} ${sl.key}: a slip is never right`)
          assert.equal(findSlip(s, sl.value)?.key, sl.key, `${item.id} ${sl.key}: found by its own value`)
        }
      }
    }
  }
  // two calculator steps in the whole unit's sets: the two volumes to 2 decimal places
  assert.equal(SETS.flatMap((set) => set.items.flatMap((i) => i.steps)).filter((s) => s.calc).length, 2)

  // Nothing given away (Bowen, 30 November 2026), as Unit 3's test: no step's title, sub or the
  // words around its box show the answer of that step or a later one, nor a result.
  const shown = (s) => [s.title, s.titleHe, s.sub, s.subHe, s.input.before, s.input.after].filter(Boolean).join(' ')
  const answerOf = (s) => (s.input.type === 'choice' ? s.input.options.find((o) => o.id === s.input.answer).text.replace(/\$/g, '') : String(s.input.answer))
  const givesAway = (inner, prompt) => {
    const t = inner.trim()
    if (!/[=<>]|\\le|\\ge/.test(t)) return false
    if (/[=<>]\s*$/.test(t)) return false
    return !prompt.includes(t) && !/^y = k$/.test(t) && !/^x = [a-z]$/.test(t)
  }
  for (const set of SETS) {
    for (const item of set.items) {
      item.steps.forEach((s, i) => {
        for (const span of shown(s).match(/\$[^$]*\$/g) || []) assert.ok(!givesAway(span.slice(1, -1), item.prompt), `${item.id} step ${i + 1} shows ${span}`)
        for (const later of item.steps.slice(i)) {
          const a = answerOf(later)
          if (a.length < 3 && !/[=<>]/.test(a)) continue
          assert.ok(!shown(s).replace(/\$/g, '').includes(a), `${item.id} step ${i + 1} shows "${a}"`)
        }
      })
    }
  }

  // a student's own working is marked right, and the named slips are caught
  assert.ok(markStep(step(integrateSet, 'i6', 1).input, 'x^2/2 + 3 ln|x| + C').ok)
  assert.deepEqual(markStep(step(integrateSet, 'i6', 1).input, 'x^2/2 + 3 ln x'), { nudge: 'abs' })
  assert.equal(findSlip(step(integrateSet, 'i1', 1), '5e^(5x-2) + C').key, 's2.deriv')
  assert.ok(markStep(step(volumes, 'v3', 1).input, 'pi*15/8 + 2pi ln 2').ok)
  assert.ok(markStep(step(volumes, 'v4', 2).input, '13.806').ok)
  assert.equal(findSlip(step(challenge, 'c2', 4), '3ln3 - 4').key, 's5.neg')
  assert.ok(markStep(step(challenge, 'c5', 3).input, '(ln 2)^0.5').ok)

  // the quiz: ten questions, every one badged and in Hebrew, one calculator question
  const qs = U04_DATA.assessment.questions
  assert.equal(qs.length, 10)
  assert.ok(qs.every((q) => typeof q.calc === 'boolean' && q.titleHe && q.expHe))
  assert.equal(qs.filter((q) => q.calc).length, 1)
  for (const q of qs.filter((x) => x.type === 'mcq')) {
    const faces = q.options.map((o) => o.text.replace(/^[A-D]\. /, ''))
    assert.equal(new Set(faces).size, faces.length, `${q.id}: two options read the same`)
  }
  assert.ok(sameNumber(parseCalc('8'), parseCalc(qs.find((q) => q.id === 'z6_definite').blanks[1].correct)))
})
