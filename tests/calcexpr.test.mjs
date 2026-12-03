// tests/calcexpr.test.mjs — Year 12 Maths 3, Derivatives of Exponential Functions: the
// expression checker (unit/src/utils/calcExpr.js), the derivative lines of the `fill`
// question (unit/src/utils/calcFill.js), the Investigate engine (unit/src/utils/investigate.js)
// and the unit's own lesson, step sets and quiz. Every answer is worked out in code: the
// checker must accept any correct form a student would type, catch each named slip, and
// refuse an item whose written answer is wrong. The Bagrut challenge's ranges of k are proved
// by the same engine that runs Investigate.
//
//   npm test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseCalc, deriv, evalCalc, sameFunction, sameNumber, markCalc, markCalcList, readAsTex } from '../unit/src/utils/calcExpr.js'
import { fillModel, markFill, fillHint, checkFillActivity } from '../unit/src/utils/fracFill.js'
import { fillCalc } from '../unit/src/utils/expFill.js'
import { investigateModel, checkInvestigate, markDeriv, markPoints, markEnds, markK, markAxes, signTableTex, workingOf } from '../unit/src/utils/investigate.js'
import { checkStepPractice } from '../unit/src/stepPractice/check.js'
import { markStep, findSlip } from '../unit/src/stepPractice/model.js'
import { U03_DATA } from '../unit/src/data/Y12_MATH/U03/data.js'
import { proofs } from '../unit/src/data/Y12_MATH/U03/assessment.js'
import differentiate from '../unit/content/Y12_MATH/U03/differentiate.js'
import tangents from '../unit/content/Y12_MATH/U03/tangents.js'
import challenge from '../unit/content/Y12_MATH/U03/challenge.js'
import { UNITS } from '../src/data/units.js'

const HEBREW = /[֐-׿]/
// the tangent to f at a, as an expression the checker reads: (m)x + (c)
const tangentAt = (f, a) => parseCalc(`(${evalCalc(deriv(f), a)})x + (${evalCalc(f, a) - evalCalc(deriv(f), a) * a})`)
const SETS = [differentiate, tangents, challenge]
const step = (set, id, n) => set.items.find((i) => i.id === id).steps[n]

test('the checker reads what a student types, in any correct form', () => {
  const same = (a, b, v) => sameFunction(parseCalc(a, v), parseCalc(b, v))
  assert.ok(same('-xe^(-x)', '-x*e^-x'))
  assert.ok(same('-x/e^x', '-x e^(-x)'))
  assert.ok(same('e^(-x) - (x+1)e^(-x)', '-x e^(-x)'), 'unsimplified is still right')
  assert.ok(same('(xe^x - 2e^x)/(x^2-2x+1)', 'e^x(x-2)/(x-1)^2'), 'expanded top and bottom')
  assert.ok(same('0.5(t+1)^2 e^-t', '(t+1)^2/(2e^t)', 't'), 'another letter')
  assert.ok(!same('xe^(-x)', '-xe^(-x)'))
  for (const [a, b] of [['(ln 2)/2', '1/2 ln 2'], ['ln2/2', '0.5ln2'], ['5ln3', 'ln 243'], ['2/e', '2e^-1'], ['ln(sqrt2)', '(ln 2)/2']]) {
    assert.ok(sameNumber(parseCalc(a), parseCalc(b)), `${a} = ${b}`)
  }
  assert.throws(() => parseCalc('2e^(2x) - 4e^(x'), /expected/)
  assert.throws(() => parseCalc('2y + 1'), 'a letter other than x is not read')
})

test('exact answers: a decimal is a nudge, not a wrong try; lists in any order', () => {
  assert.deepEqual(markCalc('0.693', 'ln 2', { kind: 'value' }), { nudge: 'decimal' })
  assert.deepEqual(markCalc('ln(2)', 'ln 2', { kind: 'value' }), { ok: true })
  assert.deepEqual(markCalc('log 2', 'ln 2', { kind: 'value' }), { nudge: 'unread' })
  assert.deepEqual(markCalc('', 'ln 2', { kind: 'value' }), { nudge: 'empty' })
  assert.equal(markCalc('x', 'ln 2', { kind: 'value' }).ok, false, 'a value has no x')
  assert.ok(markCalcList('ln 3, 0', ['0', 'ln 3']).ok)
  assert.ok(markCalcList('x=0 or x=ln(3)', ['0', 'ln 3']).ok)
  assert.ok(!markCalcList('0', ['0', 'ln 3']).ok, 'one missing')
  assert.ok(!markCalcList('0, 0', ['0', 'ln 3']).ok, 'one value twice is not two')
})

test('the read-as line under a box shows what the marker understood', () => {
  assert.equal(readAsTex('e^x(x-2)/(x-1)^2'), '\\dfrac{e^{x}\\left(x - 2\\right)}{\\left(x - 1\\right)^{2}}')
  assert.equal(readAsTex("f'(x) = -xe^(-x)"), '-xe^{-x}', 'whatever comes after the last =')
  assert.equal(readAsTex('x=0 or x=ln(3)', { list: true }), '0,\\ \\ln 3')
  assert.equal(readAsTex('(t+1'), null, 'cannot be read')
  assert.equal(readAsTex('   '), '')
})

test('the derivative and its named slips', () => {
  const d = (src, slip) => deriv(parseCalc(src), slip)
  const is = (t, src) => sameFunction(t, parseCalc(src))
  assert.ok(is(d('e^(3x^2)'), '6x e^(3x^2)'))
  assert.ok(is(d('5^(2x)'), '2 ln 5 5^(2x)'))
  assert.ok(is(d('x e^(3x)'), 'e^(3x)(1 + 3x)'))
  assert.ok(is(d('e^x/(x+1)'), 'x e^x/(x+1)^2'))
  // the slips are the mistakes students make, each a different wrong answer
  assert.ok(is(d('e^(3x^2)', 'chain'), 'e^(3x^2)'))
  assert.ok(is(d('5^(2x)', 'noLn'), '2 * 5^(2x)'))
  assert.ok(is(d('x e^(3x)', 'product'), '3e^(3x)'))
  // where a slip applies it is never the right derivative
  assert.ok(!is(d('x e^(-2x)', 'chain'), 'e^(-2x)(1 - 2x)'))
  assert.ok(!is(d('e^x/(x+2)', 'square'), 'e^x(x + 1)/(x + 2)^2'))
  assert.ok(!is(d('3^(2x)', 'divLn'), '2 ln 3 3^(2x)'))
})

test('derivative, point and tangent lines on a lesson slide', () => {
  const activity = { lines: [
    { deriv: 'x e^(-2x)', show: 'e^(-2x)(1 - 2x)' },
    { point: '(x - 3)e^x', type: 'min', at: '2', y: '-e^2' },
    { tangent: 'e^(2x)', at: '0', show: '2x + 1' },
  ] }
  const m = fillModel(activity)
  assert.deepEqual(m.boxes.map((b) => b.answer), ['e^(-2x)(1 - 2x)', '2', '-e^2', '2x + 1'])
  assert.equal(markFill(m, { '0.0': 'e^(-2x) - 2xe^(-2x)', '1.0': '2', '1.1': '-e^2', '2.0': '1+2x' }).firstBad, null, 'any form')
  const bad = markFill(m, { '0.0': 'e^(-2x)', '1.0': '2', '1.1': '0', '2.0': '2x' })
  assert.equal(bad.marks['0.0'], 'bad')
  assert.equal(bad.marks['1.1'], 'bad', "f'(2) is not the y")
  // a wrong key cannot ship
  assert.match(checkFillActivity({ lines: [{ deriv: 'x e^x', show: 'e^x' }] }).join(), /not the derivative/)
  assert.match(checkFillActivity({ lines: [{ point: 'x e^x', type: 'max', at: '-1', y: '-1/e' }] }).join(), /min, not a max/)
  assert.match(checkFillActivity({ lines: [{ point: 'x e^x', type: 'min', at: '-1', y: '1/e' }] }).join(), /is not 1\/e/)
  assert.match(checkFillActivity({ lines: [{ tangent: 'e^x', at: '1', show: 'ex' }] }).join() + checkFillActivity({ lines: [{ tangent: 'e^x', at: '1', show: 'x + 1' }] }).join(), /not the tangent/)
  // the hint names the rule, in Hebrew too, never the answer
  for (const line of m.lines) {
    const h = fillHint(line)
    assert.ok(h.en && HEBREW.test(h.he))
    for (const b of line.boxes) assert.ok(!h.en.includes(b.answer), `${h.en} gives ${b.answer}`)
  }
  assert.equal(fillCalc(activity), false, 'derivative lines are exact: No calculator')
})

test('Investigate: the engine works out the sign table, the points, the ends and k', () => {
  const m = investigateModel({ id: 't', f: 'x^3 e^x', df: 'x^2 e^x(x + 3)', zeros: ['-3', '0'], ys: ['-27/e^3', '0'], axes: true, xInts: ['0'] })
  assert.deepEqual(m.zeros.map((z) => z.type), ['min', 'none'], 'x = 0 is not a turn: f′ is + either side')
  assert.deepEqual(m.intervals.map((i) => i.sign), [-1, 1, 1])
  assert.deepEqual(m.ends.map((e) => e.answer), ['0', 'inf'])
  assert.ok(markPoints(m, ['min', 'none'], ['-27/e^3', '0']).ok)
  assert.equal(markPoints(m, ['min', 'min'], ['-27/e^3', '0']).ok, false)
  assert.ok(markEnds(m, { left: '0', right: 'inf' }).ok)
  assert.ok(markAxes(m, '0', '0').ok)
  assert.ok(markDeriv(m, 'e^x(x^3 + 3x^2)').ok)
  assert.ok(markDeriv(m, '3x^2 e^x').slip, 'u′v′ is the product slip')
  assert.match(signTableTex(m), /\\nearrow/)
  for (const lang of ['en', 'he']) assert.ok(workingOf(m, m.stages.length, lang).length > 3)

  const g = investigateModel({ id: 'g', f: 'e^x/x', df: 'e^x(x - 1)/x^2', zeros: ['1'], ys: ['e'], gaps: ['0'] })
  assert.deepEqual(g.ends.map((e) => [e.id, e.answer]), [['left', '0'], ['0-', '-inf'], ['0+', 'inf'], ['right', 'inf']])
  assert.deepEqual(g.asym.v.map((a) => a.x), [0])

  const k = investigateModel({ id: 'k', f: 'x e^(-x)', df: 'e^(-x)(1 - x)', zeros: ['1'], ys: ['1/e'], k: { lo: '0', hi: '1/e' } })
  assert.ok(markK(k, '0', '1/e').ok)
  assert.ok(!markK(k, '0', '1').ok)

  // wrong keys are refused
  const bad = (item) => checkInvestigate({ title: 'x', titleHe: 'א', levels: { 1: 'a' }, levelsHe: { 1: 'א' }, items: [{ id: 'b', level: 1, view: { x: [-5, 5], y: [-5, 5] }, ...item }] }).join()
  assert.match(bad({ f: 'x e^x', df: 'e^x', zeros: ['-1'], ys: ['-1/e'] }), /not the derivative/)
  assert.match(bad({ f: 'x e^x', df: 'e^x(x + 1)', zeros: ['-1'], ys: ['1/e'] }), /is not 1\/e/)
  assert.match(bad({ f: '(x^2 - 3)e^x', df: 'e^x(x + 3)(x - 1)', zeros: ['1'], ys: ['-2e'] }), /missing/)
  assert.match(bad({ f: 'x e^(-x)', df: 'e^(-x)(1 - x)', zeros: ['1'], ys: ['1/e'], k: { lo: '0', hi: '1' } }), /solutions/)
})

test('the Bagrut challenge: each range of k and each answer proved by the engine', () => {
  // b1: (x + 1)e^(−x), max (0, 1), y = 0 on the right: two solutions for 0 < k < 1
  investigateModel({ id: 'b1', f: '(x + 1)e^(-x)', df: '-x e^(-x)', zeros: ['0'], ys: ['1'], k: { lo: '0', hi: '1' } })
  // b2: (x + a)e^(−x) has f′(3) = 0 only for a = −2; then max (3, e^(−3)), tangent at 0 is 3x − 2
  const f2 = '(x - 2)e^(-x)'
  const m2 = investigateModel({ id: 'b2', f: f2, df: 'e^(-x)(3 - x)', zeros: ['3'], ys: ['e^(-3)'] })
  assert.equal(m2.zeros[0].type, 'max')
  assert.ok(Math.abs(evalCalc(deriv(parseCalc('(x + 2)e^(-x)')), 3)) > 0.01, 'a = 2 does not give an extreme at 3')
  assert.ok(sameFunction(parseCalc('3x - 2'), tangentAt(parseCalc(f2), 0)))
  // b3: e^(2x) − 4eˣ + 3 meets the x-axis at 0 and ln 3, min (ln 2, −1), y = 3 on the left
  const m3 = investigateModel({ id: 'b3', f: 'e^(2x) - 4e^x + 3', df: '2e^x(e^x - 2)', zeros: ['ln 2'], ys: ['-1'], axes: true, xInts: ['0', 'ln 3'], k: { lo: '-1', hi: '3' } })
  assert.equal(m3.ends[0].answer, '3')
  // b4: eˣ/(x − 1): min (2, e²); no solution for 0 ≤ k < e², one for k < 0, two for k > e²
  const m4 = investigateModel({ id: 'b4', f: 'e^x/(x - 1)', df: 'e^x(x - 2)/(x - 1)^2', zeros: ['2'], ys: ['e^2'], gaps: ['1'], k: { lo: '0', hi: 'e^2', count: 0 } })
  assert.equal(m4.zeros[0].type, 'min')
  assert.equal(m4.ends[0].answer, '0')
  // b5: S(t) = ½(t + 1)²e^(−t) is largest at t = 1, where it is 2/e
  const S = parseCalc('(t + 1)^2 e^(-t)/2', 't')
  assert.ok(Math.abs(evalCalc(deriv(S), 1)) < 1e-12)
  assert.ok(evalCalc(S, 0.9) < evalCalc(S, 1) && evalCalc(S, 1.1) < evalCalc(S, 1))
  assert.ok(sameNumber(parseCalc(String(evalCalc(S, 1))), parseCalc('2/e')))
  // b6: 100e^(0.2t) = 300 at t = 5 ln 3 = 5.49
  assert.equal(Number((5 * Math.log(3)).toPrecision(3)), 5.49)
})

test('the quiz: every right answer right and every distractor wrong', () => {
  for (const p of proofs.derivatives) {
    const d = deriv(parseCalc(p.f))
    assert.ok(sameFunction(parseCalc(p.right), d), `${p.id} right`)
    for (const w of p.wrong) assert.ok(!sameFunction(parseCalc(w), d), `${p.id} ${w} should be wrong`)
  }
  const e = proofs.extreme
  assert.equal(investigateModel({ id: e.id, f: e.f, df: '(2x + 1)e^x', zeros: [e.at], ys: [e.y] }).zeros[0].type, e.type)
  assert.ok(Math.abs(evalCalc(deriv(parseCalc(proofs.zero.f)), evalCalc(parseCalc(proofs.zero.at)))) < 1e-12)
  const t = proofs.tangent
  const line = tangentAt(parseCalc(t.f), evalCalc(parseCalc(t.at)))
  assert.ok(sameFunction(parseCalc(t.right), line))
  for (const w of t.wrong) assert.ok(!sameFunction(parseCalc(w), line), `${t.id} ${w}`)
  const lim = parseCalc(proofs.limits.f)
  assert.ok(Math.abs(evalCalc(lim, -40) - proofs.limits.left) < 1e-9 && Math.abs(evalCalc(lim, 40) - proofs.limits.right) < 1e-9)
  investigateModel({ id: 'k', f: proofs.k.f, df: 'e^(-x)(1 - x)', zeros: ['1'], ys: ['1/e'], k: { lo: proofs.k.lo, hi: proofs.k.hi } })
  const r = proofs.rate
  assert.ok(Math.abs(0.15 * r.n(r.t) - 300) < 1e-6, 'N′(t) = 300 at the keyed t')
})

test('Year 12 Maths 3: the unit, the lesson, every task item and step sound, badged and in Hebrew', () => {
  const unit = UNITS.find((u) => u.track === 'Y12_MATH' && u.unit === 'U03')
  assert.ok(unit, 'listed in src/data/units.js')
  assert.equal(unit.tasks.reduce((s, t) => s + t.xp, 0), 135)
  assert.ok(unit.titleHe && unit.subtitleHe && unit.tasks.every((t) => !t.title || t.titleHe))
  assert.equal(U03_DATA.meta.vietnamese, false)
  assert.equal(U03_DATA.meta.hebrew, true)
  for (const w of U03_DATA.realWords) assert.ok(HEBREW.test(w.he + w.heDef + w.heSent), `${w.word}: Hebrew`)

  // the lesson
  assert.equal(U03_DATA.notes.length, 18)
  for (const s of U03_DATA.notes) {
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
  // a typed slide's prompt or format example never shows one of its answers (3 December 2026:
  // "like -e^2 or 4/e^2" was two of slide 10's answers), nor does the title slide's example
  const flat = (t) => String(t || '').replace(/\s+/g, '').replace(/\\dfrac\{([^}]*)\}\{([^}]*)\}/g, '$1/$2').replace(/[{}$]/g, '')
  const intro = U03_DATA.notes.map((s) => flat(s.text) + flat(s.textHe)).join(' ')
  for (const s of U03_DATA.notes.filter((n) => n.activity?.type === 'fill')) {
    for (const b of fillModel(s.activity).boxes) {
      const a = flat(b.answer)
      if (a.length < 3) continue
      for (const shown of [s.activity.prompt, s.activity.promptHe]) assert.ok(!flat(shown).includes(a), `${s.title}: the prompt shows the answer ${b.answer}`)
      assert.ok(!intro.includes(a), `${s.title}: a slide's text shows the answer ${b.answer}`)
    }
  }

  // Investigate
  assert.deepEqual(checkInvestigate(U03_DATA.investigate), [])
  assert.equal(U03_DATA.investigate.items.length, 7)
  const types = U03_DATA.investigate.items.flatMap((it) => investigateModel(it).zeros.map((z) => z.type))
  assert.ok(['max', 'min', 'none'].every((t) => types.includes(t)), 'a max, a min and a point that is not a turn')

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
        for (const sl of s.slips || []) assert.ok(sl.msgHe, `${item.id} ${s.title} ${sl.key}: msgHe`)
        if (s.input.tol) assert.equal(s.calc, true, `${item.id} ${s.title}: a 3 s.f. answer needs a calculator`)
        if (s.input.type === 'calc') assert.equal(s.calc, false, `${item.id} ${s.title}: an exact answer needs no calculator`)
      }
    }
  }

  // Nothing given away (Bowen, 30 November 2026): no step's title, sub or the words around its
  // box show the answer of that step or a later one, nor an intermediate result. A relation
  // that is followed by the box ("$f'(x) =$ [ ]"), or that the question itself gives
  // ("$t > 0$", "$y = k$"), or that names a letter ("$x = a$"), is not a result.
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

  // the challenge: a student's own working is marked right, and the named slips are caught
  assert.ok(markStep(step(challenge, 'b4', 1).input, '(xe^x - 2e^x)/(x^2-2x+1)').ok)
  assert.equal(findSlip(step(challenge, 'b4', 1), 'e^x(x-2)/(x-1)').key, 's2.square')
  assert.equal(findSlip(step(challenge, 'b5', 5), '4/e').key, 's6.half')
  assert.deepEqual(markStep(step(challenge, 'b6', 2).input, '5.49'), { nudge: 'decimal' }, 'exact wanted: a decimal is a nudge')
  assert.ok(markStep(step(challenge, 'b6', 3).input, '5.493').ok)

  // the quiz: ten questions, every one badged and in Hebrew, one calculator question
  const qs = U03_DATA.assessment.questions
  assert.equal(qs.length, 10)
  assert.ok(qs.every((q) => typeof q.calc === 'boolean' && q.titleHe && q.expHe))
  assert.equal(qs.filter((q) => q.calc).length, 1)
  for (const q of qs.filter((x) => x.type === 'mcq')) {
    const faces = q.options.map((o) => o.text.replace(/^[A-D]\. /, ''))
    assert.equal(new Set(faces).size, faces.length, `${q.id}: two options read the same`)
  }
})
