// Maths 7.2 Adding Fractions (26 November 2026): the sums behind the Same Denominator
// and Make Them Match tasks (unit/src/utils/addFractions.js), every problem in both
// tasks, the fill-in lines that add (unit/src/utils/fracFill.js reads + since 7.2),
// and the Mixed Numbers step set.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { addModel, checkAddItem, finishOptions, simplifyOk, mixedOk, toMixed, simplest, formOf, workingTex, soloSlip } from '../unit/src/utils/addFractions.js'
import { checkFillActivity, parseFillLine, sidesOf, fillModel, fillHint } from '../unit/src/utils/fracFill.js'
import { checkStepPractice } from '../unit/src/stepPractice/check.js'
import { SUMS } from '../unit/src/data/Y7_MATH/U07_2/sums.js'
import mixed from '../unit/content/Y7_MATH/U07_2/mixed.js'

test('2/3 + 1/4: the LCM, the changes, the sum and the times tables up to 2 × the LCM', () => {
  const m = addModel({ a: [2, 3], b: [1, 4] })
  assert.equal(m.L, 12)
  assert.deepEqual(m.mults, [4, 3])
  assert.deepEqual(m.tops, [8, 3])
  assert.equal(m.sumTop, 11)
  assert.deepEqual(m.rows[0], [3, 6, 9, 12, 15, 18, 21, 24])
  assert.deepEqual(m.rows[1], [4, 8, 12, 16, 20, 24])
  assert.deepEqual(m.final, formOf(11, 12))
  assert.equal(workingTex(m), '\\dfrac{2}{3} + \\dfrac{1}{4} = \\dfrac{8}{12} + \\dfrac{3}{12} = \\dfrac{11}{12}')
})

test('finishing: more than 1, then the simplest form, by either road', () => {
  const sum = formOf(18, 12)
  assert.deepEqual(finishOptions(sum), { mixed: true, simplify: true, done: false })
  assert.deepEqual(toMixed(sum), formOf(6, 12, 1))
  assert.deepEqual(simplest(toMixed(sum)), formOf(1, 2, 1))
  assert.ok(simplifyOk(sum, 9, 6), 'any common factor is a fine step')
  assert.ok(simplifyOk(sum, 3, 2))
  assert.ok(!simplifyOk(sum, 9, 7))
  assert.ok(!simplifyOk(sum, 18, 12), 'the same numbers are not simpler')
  assert.ok(mixedOk(formOf(19, 12), 1, 7))
  assert.ok(!mixedOk(formOf(19, 12), 1, 19))
  assert.deepEqual(finishOptions(formOf(11, 12)), { mixed: false, simplify: false, done: true })
  assert.deepEqual(addModel({ a: [3, 4], b: [5, 12] }).final, formOf(1, 6, 1))
})

test('every Same Denominator and Make Them Match problem fits the screen', () => {
  for (const [key, mode] of [['same', 'same'], ['match', 'different']]) {
    const pool = SUMS[key]
    assert.equal(pool.mode, mode)
    const ids = pool.items.map((it) => it.id)
    assert.equal(new Set(ids).size, ids.length, `${key}: ids repeat`)
    for (const it of pool.items) assert.deepEqual(checkAddItem(it, mode), [], `${key} ${it.id}`)
    for (const lv of new Set(pool.items.map((it) => it.level))) assert.ok(pool.levels[lv]?.he, `${key}: level ${lv} needs its Hebrew`)
  }
  // Trimmed 27 November 2026: 6 and 9, each kept problem with its old id so done work still counts.
  assert.equal(SUMS.same.items.length, 6)
  assert.equal(SUMS.match.items.length, 9)
  for (const [key, was] of [['same', 10], ['match', 12]]) {
    const prefix = key === 'same' ? 's' : 'm'
    for (const it of SUMS[key].items) assert.ok(Number(it.id.slice(1)) <= was && it.id[0] === prefix, `${key} ${it.id}: a new id`)
    for (const lv of [1, 2, 3]) assert.ok(SUMS[key].items.filter((it) => it.level === lv).length >= 2, `${key}: level ${lv} needs two problems`)
  }
  for (const it of SUMS.match.items.filter((x) => x.context)) {
    assert.ok(it.contextFr && it.contextHe, `${it.id}: the story needs French and Hebrew`)
    for (const [n, d] of [it.a, it.b]) for (const c of [it.context, it.contextFr, it.contextHe]) assert.ok(c.includes(`\\dfrac{${n}}{${d}}`), `${it.id}: the story says ${n}/${d}`)
  }
})

test('on your own (level 3): the finished answer, and the slip a wrong one shows', () => {
  const m = addModel({ a: [5, 8], b: [5, 6] }) // 15/24 + 20/24 = 35/24 = 1 11/24
  assert.equal(soloSlip(m, 1, 11, 24), 'right')
  assert.equal(soloSlip(m, 0, 35, 24), 'unfinished', 'the right amount, not a mixed number')
  assert.equal(soloSlip(m, 0, 11, 24), 'whole', 'the whole lost')
  assert.equal(soloSlip(m, 0, 10, 14), 'bottoms', '5 + 5 over 8 + 6')
  assert.equal(soloSlip(m, 0, 5, 7), 'bottoms', 'the bottoms added, then simplified')
  assert.equal(soloSlip(m, 1, 1, 24), 'other')
  const s = addModel({ a: [9, 10], b: [3, 10] }) // 12/10 = 1 2/10 = 1 1/5
  assert.equal(soloSlip(s, 1, 1, 5), 'right')
  assert.equal(soloSlip(s, 1, 2, 10), 'unfinished', 'not in its simplest form')
  assert.equal(soloSlip(s, 0, 6, 5), 'unfinished')
  assert.equal(soloSlip(s, 0, 12, 20), 'bottoms')
  for (const it of [...SUMS.same.items, ...SUMS.match.items].filter((x) => x.level === 3)) {
    const f = addModel(it).final
    assert.equal(soloSlip(addModel(it), f.w, f.n, f.d), 'right', it.id)
  }
})

test('a fill-in line adds: sums on either side of =, and a chain of =', () => {
  const terms = parseFillLine('1/4 + 3/8 = [5]/8')
  const { sides, signs } = sidesOf(terms)
  assert.equal(signs.length, 1)
  assert.equal(sides[0][0] * 8, sides[0][1] * 5)
  assert.deepEqual(checkFillActivity({ lines: ['1/4 + 3/8 = [5]/8', '7/12 + 11/12 = [18]/12 = [1] [1]/[2]', '2 3/8 + 1 5/8 = 3 + [8]/8 = [4]'] }), [])
  assert.match(checkFillActivity({ lines: ['1/4 + 3/8 = [4]/12'] })[0], /not true/)
  const [same] = fillModel({ lines: ['3/8 + 2/8 = [5]/8'] }).lines
  assert.match(fillHint(same).en, /same bottom/)
  const [diff] = fillModel({ lines: ['1/3 + 1/4 = [7]/12'] }).lines
  assert.match(fillHint(diff).en, /LCM of 3 and 4/)
})

test('the Mixed Numbers step set passes the checker', () => {
  assert.deepEqual(checkStepPractice(mixed, { fr: true }).filter((p) => !p.startsWith('warning')), [])
  assert.equal(mixed.items.length, 10)
  for (const it of mixed.items) for (const s of it.steps) assert.ok(s.titleHe && s.hintHe, `${it.id}: ${s.title} needs its Hebrew`)
})
