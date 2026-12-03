// Additional Maths (ADD_MATH), the first tutoring course, seen only by the students given it
// and by a tutor (src/lib/unitsSeen.js). Units 1 and 2 are its own (Bowen, 3 December 2026:
// Year 12 Maths 1-2 copied in English without the Bagrut, with the Cambridge IGCSE
// Additional Maths 0606 parts added: change of base, log quadratics, the graphs of eˣ and ln,
// straight-line form). Unit 3 still reads Year 12 Maths 3's files, "Bagrut" shown as "exam".
// Every question says Calculator or No calculator; no step gives its answer away.
//
//   npm test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { UNITS, unitSource } from '../src/data/units.js'
import { relabel } from '../unit/src/utils/relabel.js'
import { checkStepPractice } from '../unit/src/stepPractice/check.js'
import { checkFillActivity } from '../unit/src/utils/fracFill.js'
import { fillCalc } from '../unit/src/utils/expFill.js'
import { checkLogItems } from '../unit/src/utils/logs.js'
import { checkExpItems, modelOf } from '../unit/src/utils/expEquations.js'
import { U01_DATA } from '../unit/src/data/ADD_MATH/U01/data.js'
import { U02_DATA } from '../unit/src/data/ADD_MATH/U02/data.js'
import base from '../unit/content/ADD_MATH/U01/base.js'
import mistake from '../unit/content/ADD_MATH/U01/mistake.js'
import challenge1 from '../unit/content/ADD_MATH/U01/challenge.js'
import graphs from '../unit/content/ADD_MATH/U02/graphs.js'
import lines from '../unit/content/ADD_MATH/U02/lines.js'
import challenge2 from '../unit/content/ADD_MATH/U02/challenge.js'

const root = new URL('../', import.meta.url)
const addMath = UNITS.filter((u) => u.track === 'ADD_MATH')
const HEBREW = /[֐-׿]/
const own = [
  { unit: 'U01', data: U01_DATA, sets: { base, mistake, challenge: challenge1 }, slides: 21 },
  { unit: 'U02', data: U02_DATA, sets: { graphs, lines, challenge: challenge2 }, slides: 20 },
]

test('three units: Units 1 and 2 its own, Unit 3 read from Year 12', () => {
  assert.deepEqual(addMath.map((u) => [u.unit, u.from || null]), [['U01', null], ['U02', null], ['U03', 'Y12_MATH/U03']])
  for (const u of addMath) {
    assert.equal(u.tutoring, true)
    assert.equal(u.englishOnly, true)
    assert.equal(u.classKey, 'math:Additional')
    assert.equal(u.tasks.reduce((s, t) => s + t.xp, 0), 135, `${u.unit}: 135 XP on offer`)
    assert.ok(existsSync(new URL(`unit/src/data/${unitSource(u)}/data.js`, root)), `${u.unit}: no data.js`)
    for (const t of u.tasks.filter((x) => x.kind === 'steps')) {
      assert.ok(existsSync(new URL(`unit/content/${unitSource(u)}/${t.set}.js`, root)), `${u.unit}: no ${t.set}.js`)
    }
    const text = JSON.stringify([u.title, u.subtitle, u.tasks])
    assert.doesNotMatch(text, /Bagrut/)
    assert.doesNotMatch(text, HEBREW, 'no Hebrew')
  }
  // Unit 3: Year 12's tasks and XP, in English
  const u3 = addMath.find((u) => u.unit === 'U03')
  const y12 = UNITS.find((x) => `${x.track}/${x.unit}` === u3.from)
  assert.deepEqual(u3.tasks.map((t) => [t.id, t.kind, t.xp]), y12.tasks.map((t) => [t.id, t.kind, t.xp]))
  assert.equal(u3.tasks.find((t) => t.id === 'challenge').title, 'Exam challenge')
  // each own unit's step tasks are the sets tested below
  for (const o of own) {
    const u = addMath.find((x) => x.unit === o.unit)
    assert.deepEqual(u.tasks.filter((t) => t.kind === 'steps').map((t) => t.set).sort(), Object.keys(o.sets).sort(), o.unit)
  }
})

test('Unit 3\'s borrowed files read "exam" where they say "Bagrut"', async () => {
  for (const u of addMath.filter((x) => x.from)) {
    const mod = await import(new URL(`unit/src/data/${u.from}/data.js`, root))
    const data = Object.entries(mod).find(([k]) => k.endsWith('_DATA'))[1]
    const english = JSON.stringify(relabel(data, u.relabel)).replace(/"[^"]*[֐-׿][^"]*"/g, '""')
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

test('Units 1 and 2: English only, no Bagrut, every question badged and sound', () => {
  for (const { unit, data, sets, slides } of own) {
    assert.equal(data.meta.track, 'ADD_MATH')
    assert.equal(data.meta.hebrew, false)
    assert.equal(data.meta.vietnamese, false)
    const all = JSON.stringify([data, sets])
    assert.doesNotMatch(all, HEBREW, `${unit}: no Hebrew`)
    assert.doesNotMatch(all, /Bagrut/, `${unit}: no Bagrut`)
    assert.ok(data.realWords.length >= 12, `${unit}: key words`)

    // the lesson
    assert.equal(data.notes.length, slides, `${unit}: slides`)
    for (const s of data.notes) {
      if (s.check) assert.equal(typeof s.check.calc, 'boolean', `${unit} ${s.title}: check needs calc`)
      if (s.activity) {
        const calc = s.activity.calc ?? (s.activity.type === 'fill' ? fillCalc(s.activity) : undefined)
        assert.equal(typeof calc, 'boolean', `${unit} ${s.title}: activity needs a calculator badge`)
        if (s.activity.type === 'fill') assert.deepEqual(checkFillActivity(s.activity), [], `${unit} ${s.title}`)
      }
    }

    // the quiz
    for (const q of data.assessment.questions) assert.equal(typeof q.calc, 'boolean', `${unit} ${q.id}: quiz question needs calc`)
    for (const q of data.assessment.questions.filter((x) => x.type === 'mcq')) {
      const faces = q.options.map((o) => o.text.replace(/^[A-D]\. /, ''))
      assert.equal(new Set(faces).size, faces.length, `${unit} ${q.id}: two options read the same`)
      assert.ok(q.options.some((o) => o.val === q.correct), `${unit} ${q.id}: the key is an option`)
    }

    // the step sets
    for (const [name, set] of Object.entries(sets)) {
      assert.deepEqual(checkStepPractice(set).filter((p) => !p.startsWith('warning')), [], `${unit} ${name}`)
      for (const item of set.items) {
        for (const s of item.steps) {
          const calc = s.calc ?? item.calc
          assert.equal(typeof calc, 'boolean', `${unit} ${item.id} ${s.title}: step needs calc`)
          if (s.input.tol) assert.equal(calc, true, `${unit} ${item.id} ${s.title}: a 3 s.f. answer needs a calculator`)
        }
      }
    }
  }

  // the engines: sound, and badged
  assert.deepEqual(checkLogItems(U01_DATA.logSimplify.items), [])
  assert.equal(U01_DATA.logSimplify.calc, false, 'Log Simplifier: every answer exact')
  for (const [mode, pool] of [['logs', U02_DATA.takeLogs], ['quad', U02_DATA.hiddenQuad]]) {
    // English only: the shared checker's "needs noteHe" rule is for Year 12's Hebrew pools
    assert.deepEqual(checkExpItems(pool.items, mode).filter((p) => !/needs noteHe/.test(p)), [], pool.title)
    for (const it of pool.items) assert.equal(typeof modelOf(mode, it).calc, 'boolean', `${pool.title} ${it.id}`)
  }
})

test('no step gives its answer away', () => {
  // Bowen, 30 November 2026: "you give away the answer". No step's title, sub or the words
  // around its box show the answer of that step or a later one, nor an intermediate result:
  // a relation in that text is followed by the box ("$2^x =$ [ ]") or is a definition.
  const shown = (s) => [s.title, s.sub, s.input.before, s.input.after].filter(Boolean).join(' ')
  const answerOf = (s) => (s.input.type === 'choice' ? (s.input.options.find((o) => o.id === s.input.answer).text || '').replace(/\$/g, '') : String(s.input.answer))
  const givesAway = (inner) => {
    const t = inner.trim()
    if (!/[=<>]|\\le|\\ge/.test(t)) return false
    // the box follows, maybe straight after a log: "\lg 25 + \lg 4 = \lg [ ]"
    if (/[=<>]\s*(\\lg|\\ln|\\log_\{?[^\s}]+\}?)?\s*$/.test(t)) return false
    return !/^[txy] = 0$/.test(t) && !/^y = [^=]*x[^=]*$/.test(t)
  }
  for (const { unit, sets } of own) {
    for (const [name, set] of Object.entries(sets)) {
      for (const item of set.items) {
        item.steps.forEach((s, i) => {
          for (const span of shown(s).match(/\$[^$]*\$/g) || []) assert.ok(!givesAway(span.slice(1, -1)), `${unit} ${name} ${item.id} step ${i + 1} shows ${span}`)
          for (const later of item.steps.slice(i)) {
            const a = answerOf(later)
            if (a.length < 3 && !/[=<>]/.test(a)) continue // a lone digit or two appears in ordinary words
            assert.ok(!shown(s).replace(/\$/g, '').includes(a), `${unit} ${name} ${item.id} step ${i + 1} shows "${a}"`)
          }
        })
      }
    }
  }
})
