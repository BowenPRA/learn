// IGCSE Chemistry (IGCSE_CHEM), a tutoring course: the Dashboard's IGCSE Chemistry track
// brought over in the shape of Additional Maths 2 (Bowen, 14 December 2026: "carefully port
// them over to learn in the new style ... crop some of the busy work", then "Yes, pilot 6.2"
// and "now do 6.1"). Each unit: lesson, key words, the topic's own task(s), two step sets and
// the quiz. Every chemistry answer is derived and checked here.
//
//   npm test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { UNITS, unitSource } from '../src/data/units.js'
import { className } from '../src/data/subjects.js'
import { checkStepPractice } from '../unit/src/stepPractice/check.js'
import { checkItem, balanceReport } from '../unit/src/utils/chemFormula.js'
import { checkIonicItems } from '../unit/src/utils/ionicEquation.js'
import { M06_1_DATA } from '../unit/src/data/IGCSE_CHEM/M06_1/data.js'
import { M06_2_DATA } from '../unit/src/data/IGCSE_CHEM/M06_2/data.js'
import questions61 from '../unit/content/IGCSE_CHEM/M06_1/questions.js'
import challenge61 from '../unit/content/IGCSE_CHEM/M06_1/challenge.js'
import questions62 from '../unit/content/IGCSE_CHEM/M06_2/questions.js'
import challenge62, { equations } from '../unit/content/IGCSE_CHEM/M06_2/challenge.js'

const root = new URL('../', import.meta.url)
const chem = UNITS.filter((u) => u.track === 'IGCSE_CHEM')
const gcd = (a, b) => (b ? gcd(b, a % b) : a)

// What each unit should hold: its data, its sets, its slides, scored blocks, words and XP.
const UNIT_FACTS = [
  { unit: 'M06_1', data: M06_1_DATA, sets: { questions: questions61, challenge: challenge61 }, slides: 21, scored: 13, words: 14, xp: 110,
    tasks: ['lesson', 'words', 'formulae', 'questions', 'challenge', 'quiz'], counts: { questions: 6, challenge: 4 } },
  { unit: 'M06_2', data: M06_2_DATA, sets: { questions: questions62, challenge: challenge62 }, slides: 22, scored: 13, words: 13, xp: 130,
    tasks: ['lesson', 'words', 'equations', 'ionic', 'questions', 'challenge', 'quiz'], counts: { questions: 6, challenge: 4 } },
]

test('the units, in teaching order, a tutoring course in English', () => {
  assert.deepEqual(chem.map((u) => u.unit), UNIT_FACTS.map((f) => f.unit))
  const engines = readFileSync(new URL('unit/app/engines.js', root), 'utf8')
  for (const f of UNIT_FACTS) {
    const u = chem.find((x) => x.unit === f.unit)
    assert.equal(u.tutoring, true)
    assert.equal(u.englishOnly, true)
    assert.equal(u.classKey, 'chemistry:IGCSE')
    assert.equal(className(u.classKey, 'en'), 'IGCSE Chemistry')
    assert.equal(u.tasks.reduce((s, t) => s + t.xp, 0), f.xp, `${f.unit}: XP on offer`)
    assert.ok(f.xp >= 110, `${f.unit}: room to skip a task`)
    assert.deepEqual(u.tasks.map((t) => t.id), f.tasks)
    assert.ok(existsSync(new URL(`unit/src/data/${unitSource(u)}/data.js`, root)))
    for (const t of u.tasks.filter((x) => x.kind === 'steps')) {
      assert.ok(existsSync(new URL(`unit/content/${unitSource(u)}/${t.set}.js`, root)), `${f.unit}: no ${t.set}.js`)
      assert.ok(f.sets[t.set], `${f.unit} ${t.set} is tested below`)
    }
    for (const t of u.tasks.filter((x) => x.kind === 'engine')) assert.match(engines, new RegExp(`^  ${t.engine}: \\{`, 'm'), t.engine)
  }
})

test('data: English only, every field there', () => {
  for (const { unit, data, sets, words } of UNIT_FACTS) {
    assert.equal(data.meta.track, 'IGCSE_CHEM')
    assert.equal(data.meta.id, unit)
    assert.equal(data.meta.vietnamese, false)
    assert.equal(data.meta.hebrew, false)
    assert.equal(data.meta.audio, false)
    const all = JSON.stringify([data, sets])
    assert.doesNotMatch(all, /"[a-zA-Z]+(Vn|Fr|He)":/, `${unit}: no language twins`)
    assert.doesNotMatch(all, /[֐-׿]/, `${unit}: no Hebrew`)
    assert.doesNotMatch(JSON.stringify(sets), /Dashboard|Gate \d/)
    assert.doesNotMatch(JSON.stringify(data.notes), /Every class is an English class/)
    assert.equal(data.realWords.length, words, `${unit}: key words`)
    for (const w of data.realWords) assert.ok(w.word && w.def && w.sent && w.isReal, w.word)
  }
})

test('the lesson: every slide kept, 13 scored, the scored block last', () => {
  for (const { unit, data, slides, scored: n } of UNIT_FACTS) {
    assert.equal(data.notes.length, slides, `${unit}: slides`)
    const scored = data.notes.filter((s) => s.check || s.activity)
    assert.equal(scored.length, n, `${unit}: scored`)
    for (const s of scored) {
      const keys = Object.keys(s)
      assert.ok(['check', 'activity'].includes(keys[keys.length - 1]), `${unit} ${s.title}: scored block is not last`)
      if (s.check) assert.ok(s.check.options.some((o) => o.val === s.check.correct), `${unit} ${s.title}: key is an option`)
      if (s.activity?.type === 'predict') assert.ok(s.activity.options.some((o) => o.val === s.activity.correct), s.title)
    }
    const ids = scored.map((s) => (s.check || s.activity).id)
    assert.equal(new Set(ids).size, ids.length, `${unit}: scored ids repeat`)
    // A slide whose estimate or predict was its whole point keeps it (6.1's stomach pH).
    for (const s of data.notes.filter((x) => x.layout === 'statement')) assert.ok(s.activity, `${unit} ${s.title}: a question slide with nothing to answer`)
  }
})

test('6.1 Formulae: every compound neutral, in its smallest numbers, its formula from its own ions', () => {
  const items = M06_1_DATA.formulaWrite.items
  assert.equal(items.length, 10)
  for (const it of items) {
    const [c, a] = it.formula
    assert.equal(c.symbol, it.cation.symbol, it.id)
    assert.equal(a.symbol, it.anion.symbol, it.id)
    assert.equal(it.cation.mag * c.count, it.anion.mag * a.count, `${it.id}: not neutral`)
    assert.equal(gcd(c.count, a.count), 1, `${it.id}: not the smallest numbers`)
    assert.ok([1, 2, 3].includes(it.cation.mag) && [1, 2, 3].includes(it.anion.mag), `${it.id}: a charge the task cannot set`)
    assert.ok(c.count <= 6 && a.count <= 6, `${it.id}: a count the task cannot set`)
    assert.doesNotMatch(it.hint, /not a metal/, `${it.id}: the slot reads "Positive ion" now`)
  }
})

test('6.2 Equations: every item balances in its smallest whole numbers, with its formulae in the bank', () => {
  const items = M06_2_DATA.symbolEq.items
  assert.equal(items.length, 8)
  for (const it of items) {
    assert.deepEqual(checkItem(it), [], it.id)
    const coeffs = [...it.reactants, ...it.products].map((s) => Number(s.coeff) || 1)
    assert.equal(coeffs.reduce(gcd), 1, `${it.id}: the task marks these numbers, so they must be the smallest`)
    assert.ok(it.bank.length > it.reactants.length + it.products.length, `${it.id}: the bank has wrong formulae to pick too`)
  }
})

test('6.2 Spectator Strike: every ion, spectator and ionic equation derives and balances', () => {
  assert.equal(M06_2_DATA.ionicEq.items.length, 7)
  assert.deepEqual(checkIonicItems(M06_2_DATA.ionicEq.items), [])
})

test('the quiz: ten questions, each key an option, no two options alike, the key spread', () => {
  for (const { unit, data } of UNIT_FACTS) {
    const qs = data.assessment.questions
    assert.equal(qs.length, 10, unit)
    const keys = {}
    for (const q of qs) {
      const faces = q.options.map((o) => o.text.replace(/^[A-D]\. /, ''))
      assert.equal(new Set(faces).size, faces.length, `${unit} ${q.id}: two options read the same`)
      assert.ok(q.options.some((o) => o.val === q.correct), `${unit} ${q.id}: the key is an option`)
      keys[q.correct] = (keys[q.correct] || 0) + 1
    }
    assert.deepEqual(Object.keys(keys).sort(), ['A', 'B', 'C', 'D'], unit)
  }
})

test('the step sets: sound, and none asks a quiz question again', () => {
  for (const { unit, data, sets, counts } of UNIT_FACTS) {
    for (const [name, set] of Object.entries(sets)) {
      assert.deepEqual(checkStepPractice(set).filter((p) => !p.startsWith('warning')), [], `${unit} ${name}`)
      assert.equal(set.items.length, counts[name], `${unit} ${name}: items`)
      for (const item of set.items) assert.doesNotMatch(JSON.stringify(item), /\$/, `${unit} ${name} ${item.id}: no $ (formulae are Unicode)`)
    }
    assert.ok(sets.challenge.items.every((i) => i.level === 'challenge'), `${unit}: the challenge set is all challenge`)
    const quiz = data.assessment.questions.map((q) => q.title.replace(/^\d+\. /, ''))
    for (const item of [...sets.questions.items, ...sets.challenge.items]) assert.ok(!quiz.some((t) => item.prompt.includes(t)), `${unit} ${item.id}`)
  }
  // 6.2's lithium question: its equation balances
  assert.equal(balanceReport(equations.lithium.reactants, equations.lithium.products).balanced, true)
})

test('no step gives its answer away', () => {
  // Bowen, 30 November 2026: a step's title and sub say what to do, never the result.
  const shown = (s) => [s.title, s.sub].filter(Boolean).join(' ').toLowerCase()
  const answers = (s) => {
    const { input } = s
    if (input.type === 'choice') return [input.options.find((o) => o.id === input.answer).text]
    if (input.type === 'multi') return input.answer.map((id) => input.options.find((o) => o.id === id).text)
    if (input.type === 'gap') return input.answers.flat()
    if (input.type === 'order') return []
    return [String(input.answer)]
  }
  // A step's working line and its slip messages are read before the steps after it are
  // answered, so they must not name a later step's answer either.
  const after = (s) => [s.line, ...(s.slips || []).map((sl) => sl.msg)].filter(Boolean).join(' ').toLowerCase()
  for (const { unit, sets } of UNIT_FACTS) {
    for (const [name, set] of Object.entries(sets)) {
      for (const item of set.items) {
        // A slip that opens an earlier step is shown above that step, so it must not
        // answer it (14 December 2026: "P is the acid" above "What is in bottle P?").
        for (const s of item.steps) {
          for (const sl of s.slips || []) {
            if (sl.step == null) continue
            const target = typeof sl.step === 'number' ? item.steps[sl.step - 1] : item.steps.find((x) => x.id === sl.step)
            for (const a of answers(target)) {
              if (a.length < 4 || item.prompt.toLowerCase().includes(a.toLowerCase())) continue
              assert.ok(!sl.msg.toLowerCase().includes(a.toLowerCase()), `${unit} ${name} ${item.id}: the slip that opens "${target.title}" says its answer "${a}"`)
            }
          }
        }
        item.steps.forEach((s, i) => {
          item.steps.forEach((later, j) => {
            if (j < i) return
            for (const a of answers(later)) {
              if (a.length < 4) continue // a lone ion or letter (P, H⁺) appears in ordinary words
              if (item.prompt.toLowerCase().includes(a.toLowerCase())) continue // the question itself gives it
              assert.ok(!shown(s).includes(a.toLowerCase()), `${unit} ${name} ${item.id} step ${i + 1} shows "${a}"`)
              if (j > i && item.level !== 'challenge') assert.ok(!after(s).includes(a.toLowerCase()), `${unit} ${name} ${item.id} step ${i + 1}'s line or slips show step ${j + 1}'s "${a}"`)
            }
          })
        })
      }
    }
  }
})
