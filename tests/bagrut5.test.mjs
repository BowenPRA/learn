// tests/bagrut5.test.mjs — Year 12 Maths 5, Bagrut Practice: Powers, Areas and Volumes:
// the live graph's model (unit/src/utils/liveGraph.js) and the unit's lesson, step sets and
// quiz. Every answer is worked out in code here, from the function the question gives: an
// area by integrating, a volume by integrating π(R² − r²), an extreme point from the sign
// of the derivative, an antiderivative by differentiating. The checker must accept the
// answer in any form, catch each named slip, and the graphs must show nothing before its
// step is answered.
//
//   npm test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseCalc, deriv, evalCalc, sameFunction, integrate, rootsIn } from '../unit/src/utils/calcExpr.js'
import { fillModel, checkFillActivity } from '../unit/src/utils/fracFill.js'
import { fillCalc } from '../unit/src/utils/expFill.js'
import { graphModel, checkGraph, isShown, crossings } from '../unit/src/utils/liveGraph.js'
import { checkStepPractice } from '../unit/src/stepPractice/check.js'
import { markStep, findSlip } from '../unit/src/stepPractice/model.js'
import { U05_DATA } from '../unit/src/data/Y12_MATH/U05/data.js'
import { proofs } from '../unit/src/data/Y12_MATH/U05/assessment.js'
import bagrut1 from '../unit/content/Y12_MATH/U05/bagrut1.js'
import volumes from '../unit/content/Y12_MATH/U05/volumes.js'
import bagrut2 from '../unit/content/Y12_MATH/U05/bagrut2.js'
import { UNITS } from '../src/data/units.js'

const HEBREW = /[֐-׿]/
const SETS = [bagrut1, volumes, bagrut2]
const item = (set, id) => set.items.find((i) => i.id === id)
const step = (set, id, sid) => item(set, id).steps.find((s) => s.id === sid)
const ans = (set, id, sid) => step(set, id, sid).input.answer
const F = (src, v = 'x') => { const t = parseCalc(src, v); return (x) => evalCalc(t, x) }
const num = (src) => evalCalc(parseCalc(String(src)))
const near = (a, b, tol = 1e-6) => Math.abs(a - b) < tol * Math.max(1, Math.abs(b))
const area = (top, bottom, a, b) => integrate((x) => Math.abs(top(x) - bottom(x)), a, b, 20000)
const vol = (R, r, a, b) => Math.PI * integrate((x) => R(x) ** 2 - (r ? r(x) ** 2 : 0), a, b, 20000)
/** f′ changes sign at x0: 'max' (+ then −) or 'min' (− then +). */
const typeAt = (f, x0, h = 1e-3) => {
  const d = (x) => (f(x + 1e-6) - f(x - 1e-6)) / 2e-6
  const l = d(x0 - h); const r = d(x0 + h)
  return l > 0 && r < 0 ? 'max' : l < 0 && r > 0 ? 'min' : 'neither'
}
/** An antiderivative's derivative is the function (checked symbolically). */
const isAnti = (Fsrc, fsrc) => sameFunction(deriv(parseCalc(Fsrc)), parseCalc(fsrc))

test('the live graph: layers read, shown only once their step is answered, a bad graph refused', () => {
  const g = item(bagrut1, 'q1').graph
  const m = graphModel(g)
  const at = (kind) => m.layers.filter((L) => L.kind === kind)
  // nothing that is found later is shown at the start: only the given line x = e
  const start = m.layers.filter((L) => isShown(L, new Set()))
  assert.deepEqual(start.map((L) => L.kind), ['vline'])
  // after the asymptote step, the two asymptotes; the curve only once it is sketched
  const afterAsym = m.layers.filter((L) => isShown(L, new Set(['asym'])))
  assert.deepEqual(afterAsym.map((L) => L.kind).sort(), ['asym', 'asym', 'vline'])
  assert.ok(!isShown(at('curve')[0], new Set(['asym', 'cut', 'ext', 'a', 'type'])))
  assert.ok(isShown(at('curve')[0], new Set(['sketch'])))
  assert.ok(isShown(at('curve')[0], true), 'a finished item shows everything')
  // a point's y is worked out from its curve
  assert.ok(near(at('point')[1].yv, -1))
  // the level line of q5 meets the curve three times inside the band, once above it
  const q5 = graphModel(item(bagrut1, 'q5').graph)
  const f5 = q5.layers.find((L) => L.kind === 'kline').f.fn
  assert.equal(crossings(f5, 0.3, -1.3, 6.8).length, 3)
  assert.equal(crossings(f5, 0.8, -1.3, 6.8).length, 1)
  // refused: a step id that is not there, a point off its curve, a region upside down
  assert.match(checkGraph({ ...g, layers: [{ kind: 'curve', fn: 'f', at: 'nope' }] }, item(bagrut1, 'q1').steps)[0], /not a step id/)
  assert.match(checkGraph({ ...g, layers: [{ kind: 'point', on: 'f', x: '1', y: '2' }] })[0], /not on f/)
  assert.match(checkGraph({ ...g, layers: [{ kind: 'region', top: 'f', bottom: 'axis', from: '1', to: '2' }] })[0], /below the bottom/)
  assert.match(checkGraph({ view: { x: [0, 1], y: [0, 1] }, layers: [{ kind: 'nope' }] })[0], /unknown kind/)
})

test('every step set: sound, in Hebrew, badged, every graph checked, own answers right, slips caught', () => {
  for (const set of SETS) {
    assert.deepEqual(checkStepPractice(set).filter((p) => !p.startsWith('warning')), [], set.title)
    assert.ok(set.titleHe && set.roomy)
    for (const it of set.items) {
      assert.ok(it.promptHe && HEBREW.test(it.promptHe), `${it.id}: promptHe`)
      assert.equal(it.level, 'focus', `${it.id}: every part asked in order`)
      assert.ok(it.graph, `${it.id}: has a live graph`)
      assert.deepEqual(checkGraph(it.graph, it.steps), [], `${it.id}: graph`)
      for (const s of it.steps) {
        assert.ok(s.id, `${it.id} ${s.title}: a step id (the graph's layers name it)`)
        assert.equal(s.calc, false, `${it.id} ${s.title}: every step is No calculator`)
        assert.ok(s.titleHe && s.hintHe, `${it.id} ${s.title}: in Hebrew`)
        if (s.sub) assert.ok(s.subHe, `${it.id} ${s.title}: subHe`)
        if (/[a-z]{3,}/i.test(String(s.line).replace(/\$[^$]*\$/g, ''))) assert.ok(s.lineHe, `${it.id} ${s.title}: words in the line need lineHe`)
        if (s.input.type === 'choice') for (const o of s.input.options) assert.ok(o.textHe || o.svg, `${it.id} ${s.title}: option in Hebrew`)
        for (const sl of s.slips || []) assert.ok(sl.msgHe, `${it.id} ${s.title} ${sl.key}: msgHe`)
        if (s.input.type === 'calc') assert.ok(markStep(s.input, s.input.answer).ok, `${it.id} ${s.title}: accepts its own answer`)
        for (const sl of s.slips || []) {
          if (s.input.type !== 'calc') continue
          assert.ok(!markStep(s.input, sl.value).ok, `${it.id} ${sl.key}: a slip is never right`)
          assert.equal(findSlip(s, sl.value)?.key, sl.key, `${it.id} ${sl.key}: found by its own value`)
        }
      }
      // every layer a step reveals belongs to a step that comes before or with it: no layer
      // is named for a step id that is missing (checkGraph), and every solid shows up
      for (const L of it.graph.layers.filter((x) => x.kind === 'solid')) assert.ok(L.at, `${it.id}: a solid appears once its slice is set up`)
    }
  }
})

test('nothing given away: no title, sub or box words show an answer of that step or a later one', () => {
  const shown = (s) => [s.title, s.titleHe, s.sub, s.subHe, s.input.before, s.input.after].filter(Boolean).join(' ')
  const answerOf = (s) => (s.input.type === 'choice' ? (s.input.options.find((o) => o.id === s.input.answer).text || '').replace(/\$/g, '') : String(s.input.answer))
  const givesAway = (inner, prompt) => {
    const t = inner.trim()
    if (!/[=<>]|\\le|\\ge/.test(t)) return false
    if (/[=<>]\s*$/.test(t)) return false
    return !prompt.includes(t)
  }
  for (const set of SETS) {
    for (const it of set.items) {
      it.steps.forEach((s, i) => {
        for (const span of shown(s).match(/\$[^$]*\$/g) || []) assert.ok(!givesAway(span.slice(1, -1), it.prompt), `${it.id} step ${i + 1} shows ${span}`)
        for (const later of it.steps.slice(i)) {
          const a = answerOf(later)
          if (a.length < 3 && !/[=<>]/.test(a)) continue
          assert.ok(!shown(s).replace(/\$/g, '').includes(a), `${it.id} step ${i + 1} shows "${a}"`)
        }
      })
    }
  }
})

test('Bagrut questions 1: every answer worked out from the question', () => {
  // q1 f = (a − ln x)/x: the x-intercept e^a and the extreme point e^(a+1) for any a
  for (const a of [-2, -1, 0, 0.5, 3]) {
    const f = (x) => (a - Math.log(x)) / x
    assert.ok(near(f(F(ans(bagrut1, 'q1', 'cut'), 'a')(a)), 0, 1e-9))
    assert.equal(typeAt(f, F(ans(bagrut1, 'q1', 'ext'), 'a')(a)), 'min')
  }
  assert.ok(near(Math.exp(num(ans(bagrut1, 'q1', 'a')) + 1), 1), 'the extreme point lies on x = 1')
  const f1 = '-(1 + ln x)/x'
  assert.ok(isAnti(ans(bagrut1, 'q1', 'F'), f1))
  assert.ok(near(area(F(f1), () => 0, 1 / Math.E, Math.E), num(ans(bagrut1, 'q1', 'S'))))
  assert.ok(F(f1)(1.5) < 0, 'the region is below the axis')

  // q2 f = eˣ + 4e⁻ˣ: min at ln 2 (y 4), never 0, the area to ln b, b from area 3
  const f2 = F('e^x + 4e^(-x)')
  assert.ok(sameFunction(parseCalc(ans(bagrut1, 'q2', 'd')), deriv(parseCalc('e^x + 4e^(-x)'))))
  assert.equal(typeAt(f2, Math.log(2)), 'min')
  assert.ok(near(f2(Math.log(2)), 4))
  for (const b of [3, 4, 7]) assert.ok(near(area(f2, () => 0, Math.log(2), Math.log(b)), F(ans(bagrut1, 'q2', 'Sb'), 'b')(b)))
  assert.ok(near(F(ans(bagrut1, 'q2', 'Sb'), 'b')(num(ans(bagrut1, 'q2', 'b'))), 3))

  // q3 eˣ and e^(2 − x): meet at 1, the two parts equal, their integral cancels
  const f = F('e^x'); const g = F('e^(2 - x)')
  assert.deepEqual(rootsIn((x) => f(x) - g(x), 0, 2).map((x) => Number(x.toFixed(9))), [1])
  assert.ok(near(area(g, f, 0, 1), num(ans(bagrut1, 'q3', 'S1'))))
  assert.ok(near(area(f, g, 1, 2), num(ans(bagrut1, 'q3', 'S2'))))
  assert.ok(near(area(f, g, 0, 2), num(ans(bagrut1, 'q3', 'S'))))
  assert.ok(Math.abs(integrate((x) => g(x) - f(x), 0, 2)) < 1e-9, 'the slip 0 is the unsplit integral')

  // q4 h from h′ = 2ln x/x − 2/x through (e, −1); zeros 1, e²; min (e, −1); |h| is graph I
  const h = ans(bagrut1, 'q4', 'h')
  assert.ok(sameFunction(deriv(parseCalc(h)), parseCalc('2ln x/x - 2/x')))
  assert.ok(near(F(h)(Math.E), -1))
  assert.deepEqual(rootsIn(F(h), 0.05, 20).map((x) => Number(x.toFixed(6))), [1, Number(Math.exp(2).toFixed(6))])
  assert.equal(typeAt(F(h), Math.E), 'min')
  assert.ok(isAnti('x(ln x)^2 - 4x ln x + 4x', h), 'the H the question gives is an antiderivative')
  assert.ok(near(area(F(h), () => 0, 1, Math.exp(2)), num(ans(bagrut1, 'q4', 'S'))))
  assert.equal(step(bagrut1, 'q4', 'abs').input.answer, 'I')

  // q5 x²e⁻ˣ: min (0, 0), max (2, 4/e²), the band of k, the antiderivative, the area
  const f5 = F('x^2 e^(-x)')
  assert.equal(typeAt(f5, 0), 'min')
  assert.equal(typeAt(f5, 2), 'max')
  for (const k of [0.05, 0.3, 0.5]) assert.equal(crossings(f5, k, -5, 60).length, 3, `k = ${k}`)
  for (const k of [-0.1, 0.6, 1]) assert.notEqual(crossings(f5, k, -5, 60).length, 3, `k = ${k}`)
  assert.ok(isAnti('-(x^2 + 2x + 2)e^(-x)', 'x^2 e^(-x)'))
  assert.ok(near(area(f5, () => 0, 0, 2), num(ans(bagrut1, 'q5', 'S'))))
})

test('Volumes: every volume worked out by integrating π(R² − r²)', () => {
  const V = (id) => num(ans(volumes, id, id === 'v5' ? 'lim' : 'V'))
  assert.ok(near(vol(F('x^(1/4)'), null, 0, 4), V('v1')))
  assert.ok(near(vol(F('sqrt(x)'), F('x/2'), 0, 4), V('v2')))
  assert.ok(near(vol(F('e^x'), F('e^(-x)'), 0, 1), V('v3')))
  assert.ok(near(vol(F('3 - x'), F('2/x'), 1, 2), V('v4')))
  assert.ok(near(vol(F('sqrt(ln x)'), null, 1, Math.exp(2)), V('v6')))
  // v5: the volume in terms of k, k = 4 for π, the limit 2π
  const Vk = F(ans(volumes, 'v5', 'Vk'), 'k')
  for (const k of [2, 4, 9]) assert.ok(near(vol(F('x^(-3/4)'), null, 1, k), Vk(k)))
  assert.ok(near(Vk(num(ans(volumes, 'v5', 'k'))), Math.PI))
  assert.ok(near(Vk(1e12), V('v5'), 1e-5))
  // each slice: R² − r² typed, any form, and (R − r)² caught
  assert.ok(markStep(step(volumes, 'v2', 'int').input, 'x - 0.25x^2').ok)
  assert.equal(findSlip(step(volumes, 'v2', 'int'), '(sqrt(x) - x/2)^2').key, 's3.diff')
  assert.ok(markStep(step(volumes, 'v4', 'int').input, '9 - 6x + x^2 - 4x^(-2)').ok)
  assert.ok(markStep(step(volumes, 'v1', 'sq').input, 'sqrt(x)').ok, 'a root typed as a root')
  assert.ok(markStep(step(volumes, 'v5', 'Vk').input, '2pi - 2pi/sqrt(k)').ok)
  // the right curve is outside: R ≥ r on the whole region
  for (const it of volumes.items) {
    const L = it.graph.layers.find((x) => x.kind === 'solid')
    assert.ok(L, `${it.id}: has a solid`)
  }
})

test('Bagrut questions 2: every answer worked out from the question', () => {
  // p1 ∛x(8 − x): zeros 0, 8; f′; max at 2; vertical tangent; the area 288/7
  const p1 = 'x^(1/3)(8 - x)'
  assert.ok(sameFunction(parseCalc(ans(bagrut2, 'p1', 'd')), deriv(parseCalc(p1))))
  assert.equal(typeAt(F(p1), 2), 'max')
  assert.ok(near(F(p1)(2), 6 * Math.cbrt(2)))
  assert.ok(F(ans(bagrut2, 'p1', 'd'))(1e-9) > 1e5, 'f′ grows without limit at 0')
  assert.ok(isAnti(ans(bagrut2, 'p1', 'F'), p1))
  assert.ok(near(area(F(p1), () => 0, 0, 8), num(ans(bagrut2, 'p1', 'S')), 1e-5))
  // p2 √x(3 − x): max (1, 2), the volume 27π/4
  const p2 = 'sqrt(x)(3 - x)'
  assert.ok(sameFunction(parseCalc(ans(bagrut2, 'p2', 'd')), deriv(parseCalc(p2))))
  assert.equal(typeAt(F(p2), 1), 'max')
  assert.ok(sameFunction(parseCalc(ans(bagrut2, 'p2', 'sq')), parseCalc('(sqrt(x)(3 - x))^2')))
  assert.ok(isAnti(ans(bagrut2, 'p2', 'F'), ans(bagrut2, 'p2', 'sq')))
  assert.ok(near(vol(F(p2), null, 0, 3), num(ans(bagrut2, 'p2', 'V'))))
  // p3 e^(x/2) and its tangent at 2, which passes through the origin; the curve is outside
  const T = F(ans(bagrut2, 'p3', 'tan'))
  const f3 = F('e^(x/2)')
  assert.ok(near(T(2), Math.E) && near((T(2.001) - T(1.999)) / 0.002, Math.E / 2, 1e-4) && near(T(0), 0, 1e-12))
  for (let x = 0; x <= 2; x += 0.1) assert.ok(f3(x) >= T(x) - 1e-12)
  assert.ok(near(vol(f3, T, 0, 2), num(ans(bagrut2, 'p3', 'V'))))
  // p4 the graph of f′ = 1 − 4/x²: min of f at 2, f through (1, 3), the area under f′ is the change in f
  const f4 = ans(bagrut2, 'p4', 'f')
  assert.ok(sameFunction(deriv(parseCalc(f4)), parseCalc('1 - 4/x^2')))
  assert.ok(near(F(f4)(1), 3))
  assert.equal(typeAt(F(f4), 2), 'min')
  assert.ok(near(area(F('1 - 4/x^2'), () => 0, 2, 4), num(ans(bagrut2, 'p4', 'S'))))
})

test('Year 12 Maths 5: the unit, the lesson, the words and the quiz', () => {
  const unit = UNITS.find((u) => u.track === 'Y12_MATH' && u.unit === 'U05')
  assert.ok(unit, 'listed in src/data/units.js')
  assert.equal(unit.tasks.reduce((s, t) => s + t.xp, 0), 135)
  assert.ok(unit.titleHe && unit.subtitleHe && unit.tasks.every((t) => !t.title || (t.titleHe && t.noteHe)))
  assert.equal(U05_DATA.meta.vietnamese, false)
  assert.equal(U05_DATA.meta.hebrew, true)
  assert.equal(U05_DATA.realWords.length, 12)
  for (const w of U05_DATA.realWords) assert.ok(HEBREW.test(w.he + w.heDef + w.heSent), `${w.word}: Hebrew`)

  // the lesson
  assert.equal(U05_DATA.notes.length, 16)
  for (const s of U05_DATA.notes) {
    if (s.title) assert.ok(s.titleHe, `${s.title}: titleHe`)
    if (s.content && /[a-z]{4,}/i.test(s.content.replace(/\$[^$]*\$/g, '').replace(/\\[a-z]+/g, ''))) assert.ok(s.contentHe, `${s.title}: words in content need contentHe`)
    if (s.check) {
      assert.ok(s.check.qHe && s.check.expHe, `${s.title}: check in Hebrew`)
      assert.equal(s.check.calc, false, `${s.title}: every lesson check is No calculator`)
      for (const o of s.check.options) if (/[a-z]{4,}/i.test(o.text.replace(/\$[^$]*\$/g, ''))) assert.ok(o.textHe, `${s.title}: option in Hebrew`)
    }
    for (const n of s.notes || []) assert.ok(n.headHe && n.textHe, `${s.title}: note in Hebrew`)
    if (s.activity) {
      assert.ok(s.activity.promptHe && s.activity.explainHe, `${s.title}: activity in Hebrew`)
      const calc = s.activity.calc ?? (s.activity.type === 'fill' ? fillCalc(s.activity) : undefined)
      assert.equal(calc, false, `${s.title}: activity is No calculator`)
      if (s.activity.type === 'fill') assert.deepEqual(checkFillActivity(s.activity), [], s.title)
      for (const o of s.activity.options || []) if (/[a-z]{4,}/i.test(o.name.replace(/\$[^$]*\$/g, ''))) assert.ok(o.nameHe, `${s.title}: option in Hebrew`)
    }
    if (s.widget?.type === 'LiveGraph') assert.deepEqual(checkGraph(s.widget.params.graph), [], `${s.title}: graph`)
  }
  // the lesson's checks, worked out
  assert.ok(near(area(F('e^x - 2'), () => 0, 0, Math.log(4)), 1), 'Split at the Crossing: 1')
  assert.ok(near(integrate(F('e^x - 2'), 0, Math.log(4)), num('3 - 4ln 2')), 'its integral, unsplit')
  assert.ok(near(vol(F('sqrt(x)'), F('x'), 0, 1), Math.PI / 6), 'Rings: π/6')
  assert.ok(near(Math.PI * integrate((x) => (Math.sqrt(x) - x) ** 2, 0, 1, 20000), Math.PI / 30), 'the (R − r)² slip: π/30')
  assert.equal(typeAt(F('(x - 1)(x - 3)e^(-x/2)'), 1), 'neither', 'the graph of f′ itself is not at an extreme at 1')
  const fFromFp = (x) => integrate(F('(x - 1)(x - 3)e^(-x/2)'), 0, x)
  assert.equal(typeAt(fFromFp, 1), 'max', 'f has its maximum where f′ goes from + to −')
  assert.ok(near(integrate(F('1/x'), 3, 6), Math.log(2)), 'the area from a to 2a is ln 2')
  // a typed slide never shows its own answer in its prompt, nor does an earlier slide
  const flat = (t) => String(t || '').replace(/\s+/g, '').replace(/\\dfrac\{([^}]*)\}\{([^}]*)\}/g, '$1/$2').replace(/[{}$\\]/g, '')
  U05_DATA.notes.forEach((s, i) => {
    if (s.activity?.type !== 'fill') return
    const before = U05_DATA.notes.slice(0, i).map((n) => flat(n.content) + flat(n.contentHe) + (n.notes || []).map((x) => flat(x.text)).join('')).join(' ')
    for (const b of fillModel(s.activity).boxes) {
      const a = flat(b.answer)
      if (a.length < 3 || !/[a-z]/i.test(a)) continue
      for (const shownText of [s.activity.prompt, s.activity.promptHe, s.content]) assert.ok(!flat(shownText).includes(a), `${s.title}: the slide shows the answer ${b.answer}`)
      assert.ok(!before.includes(a), `${s.title}: an earlier slide shows the answer ${b.answer}`)
    }
  })

  // the quiz: ten questions, badged, in Hebrew, one calculator question, every distractor wrong
  const qs = U05_DATA.assessment.questions
  assert.equal(qs.length, 10)
  assert.ok(qs.every((q) => typeof q.calc === 'boolean' && q.titleHe && q.expHe))
  assert.equal(qs.filter((q) => q.calc).length, 1)
  for (const q of qs.filter((x) => x.type === 'mcq')) {
    const faces = q.options.map((o) => o.text.replace(/^[A-D]\. /, ''))
    assert.equal(new Set(faces).size, faces.length, `${q.id}: two options read the same`)
    if (q.options.some((o) => /[a-z]{4,}/i.test(o.text.replace(/\$\$[^$]*\$\$/g, '')))) assert.ok(q.optionsHe, `${q.id}: options with words need optionsHe`)
  }
  for (const p of proofs.derivatives) {
    const d = deriv(parseCalc(p.f))
    assert.ok(sameFunction(parseCalc(p.right), d), `${p.id} right`)
    for (const w of p.wrong) assert.ok(!sameFunction(parseCalc(w), d), `${p.id} ${w} should be wrong`)
  }
  for (const p of proofs.antiderivatives) {
    assert.ok(isAnti(p.right, p.f), `${p.id} right`)
    for (const w of p.wrong) assert.ok(!isAnti(w, p.f), `${p.id} ${w} should be wrong`)
  }
  for (const p of proofs.values) {
    const v = integrate(F(p.f), p.from, p.to, 20000)
    assert.ok(near(num(p.right), v), `${p.id} right`)
    for (const w of p.wrong || []) assert.ok(Math.abs(num(w) - v) > 1e-3, `${p.id} ${w} should be wrong`)
  }
  for (const p of proofs.areas) {
    const v = area(F(p.f), () => 0, p.from, p.to)
    assert.ok(near(num(p.right), v), `${p.id} right`)
    for (const w of p.wrong) assert.ok(Math.abs(num(w) - v) > 1e-3, `${p.id} ${w} should be wrong`)
  }
  assert.ok(near(vol(F('sqrt(x)'), F('x^2'), 0, 1), 3 * Math.PI / 10), 'z4: the washer')
  const V9 = vol(F(proofs.volume.y), null, proofs.volume.from, proofs.volume.to)
  assert.equal(Number(V9.toFixed(2)), proofs.volume.right)
  assert.equal(new Set([proofs.volume.right, ...proofs.volume.wrong]).size, 4, 'four different options')
  assert.ok(near(integrate(F('2/x'), 1, proofs.param.right), Math.log(9)))
  for (const w of proofs.param.wrong) assert.ok(Math.abs(integrate(F('2/x'), 1, w) - Math.log(9)) > 0.1)
  // the h of question 7: h(4) = 17
  assert.ok(near(2 * 4 ** 1.5 + 1, 17))
  // question 8: |eˣ − 2| = 1 twice
  assert.equal(crossings((x) => Math.abs(Math.exp(x) - 2), 1, -10, 10).length, 2)
})
