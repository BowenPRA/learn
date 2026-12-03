// Additional Maths (ADD_MATH), the first tutoring course: Year 12 Maths Units 1-3 read
// from Year 12's own files, English only, "Bagrut" shown as "exam", seen only by the
// students given it and by a tutor (src/lib/unitsSeen.js).
//
//   npm test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { UNITS, unitSource } from '../src/data/units.js'
import { relabel } from '../unit/src/utils/relabel.js'

const root = new URL('../', import.meta.url)
const addMath = UNITS.filter((u) => u.track === 'ADD_MATH')

test('three units, each reading a Year 12 unit\'s files', () => {
  assert.deepEqual(addMath.map((u) => [u.unit, u.from]), [['U01', 'Y12_MATH/U01'], ['U02', 'Y12_MATH/U02'], ['U03', 'Y12_MATH/U03']])
  for (const u of UNITS.filter((x) => x.from)) {
    assert.ok(existsSync(new URL(`unit/src/data/${unitSource(u)}/data.js`, root)), `${u.track}/${u.unit}: no data.js at ${u.from}`)
    for (const t of u.tasks.filter((x) => x.kind === 'steps')) {
      assert.ok(existsSync(new URL(`unit/content/${unitSource(u)}/${t.set}.js`, root)), `${u.track}/${u.unit}: no ${t.set}.js at ${u.from}`)
    }
  }
})

test('Year 12\'s tasks and XP, in English, with no Bagrut', () => {
  for (const u of addMath) {
    const y12 = UNITS.find((x) => `${x.track}/${x.unit}` === u.from)
    assert.equal(u.tutoring, true)
    assert.equal(u.englishOnly, true)
    assert.equal(u.classKey, 'math:Additional')
    assert.deepEqual(u.tasks.map((t) => [t.id, t.kind, t.xp]), y12.tasks.map((t) => [t.id, t.kind, t.xp]))
    const text = JSON.stringify([u.title, u.subtitle, u.tasks])
    assert.doesNotMatch(text, /Bagrut/)
    assert.doesNotMatch(text, /[֐-׿]/, 'no Hebrew')
  }
  assert.equal(addMath.find((u) => u.unit === 'U03').tasks.find((t) => t.id === 'challenge').title, 'Exam challenge')
})

test('the borrowed files read "exam" where they say "Bagrut"', async () => {
  for (const u of addMath) {
    const mod = await import(new URL(`unit/src/data/${u.from}/data.js`, root))
    const data = Object.entries(mod).find(([k]) => k.endsWith('_DATA'))[1]
    const out = relabel(data, u.relabel)
    const english = JSON.stringify(out).replace(/"[^"]*[֐-׿][^"]*"/g, '""')
    assert.doesNotMatch(english, /Bagrut/, `${u.unit} data`)
    assert.match(JSON.stringify(data), /Bagrut/, 'the Year 12 original is not changed')
    for (const t of u.tasks.filter((x) => x.kind === 'steps')) {
      const set = (await import(new URL(`unit/content/${u.from}/${t.set}.js`, root))).default
      assert.doesNotMatch(JSON.stringify(relabel(set, u.relabel)), /Bagrut/, `${u.unit} ${t.set}`)
    }
  }
})

test('relabel keeps functions and leaves the original alone', () => {
  const fn = () => 1
  const src = { a: 'a Bagrut question', list: ['Bagrut pace', 3], fn, nested: { b: 'Bagrut challenge' } }
  const out = relabel(src, [['Bagrut challenge', 'Exam challenge'], ['Bagrut pace', 'Exam pace'], ['a Bagrut question', 'an exam question']])
  assert.deepEqual(out, { a: 'an exam question', list: ['Exam pace', 3], fn, nested: { b: 'Exam challenge' } })
  assert.equal(src.a, 'a Bagrut question')
  assert.equal(relabel(src, null), src)
})
