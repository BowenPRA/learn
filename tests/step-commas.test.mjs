// Commas typed in numbers, and gaps left empty, in both copies of the step marking.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as unit from '../unit/src/stepPractice/model.js'
import * as pack from '../src/stepPractice/model.js'

for (const [name, { markStep }] of [['units', unit], ['lesson packs', pack]]) {
  const number = (answer, typed) => markStep({ type: 'number', answer }, typed)
  test(`${name}: a decimal comma is a reminder, never a wrong try`, () => {
    for (const [want, typed] of [[2.5, '2,5'], [-1.4, '-1,4'], [-1.4, '−1,4'], [0.135, '0,135'], [0.0021, '0,0021']]) assert.deepEqual(number(want, typed), { nudge: 'comma' }, typed)
  })
  test(`${name}: a thousands comma is right, and a wrong number is still wrong`, () => {
    assert.deepEqual(number(4660, '4,660'), { ok: true })
    assert.deepEqual(number(4660, '4660'), { ok: true })
    assert.deepEqual(number(4660, '4661'), { ok: false })
  })
  test(`${name}: Enter with a gap still empty asks for it, whichever gap it is`, () => {
    const input = { type: 'gap', text: 'He ___ and she ___.', answers: [['runs'], ['walks']] }
    const holes = []
    holes[1] = 'walks'
    assert.deepEqual(markStep(input, ['runs']), { nudge: 'gaps' })
    assert.deepEqual(markStep(input, holes), { nudge: 'gaps' })
    assert.equal(markStep(input, ['runs', 'walks']).ok, true)
  })
}
