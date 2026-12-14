// IGCSE Chemistry (IGCSE_CHEM), a tutoring course: the Dashboard's IGCSE Chemistry track
// brought over in the shape of Additional Maths 2 (Bowen, 14 December 2026: "carefully port
// them over to learn in the new style ... crop some of the busy work", then "Yes, pilot 6.2").
// 6.2 Reactions of Acids and Bases is the first unit: lesson, key words, Equations, Spectator
// Strike, two step sets and the quiz. Every chemistry answer is derived and checked here.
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
import { M06_2_DATA } from '../unit/src/data/IGCSE_CHEM/M06_2/data.js'
import questions from '../unit/content/IGCSE_CHEM/M06_2/questions.js'
import challenge, { equations } from '../unit/content/IGCSE_CHEM/M06_2/challenge.js'

const root = new URL('../', import.meta.url)
const chem = UNITS.filter((u) => u.track === 'IGCSE_CHEM')
const sets = { questions, challenge }
const data = M06_2_DATA
const gcd = (a, b) => (b ? gcd(b, a % b) : a)

test('one unit so far, a tutoring course in English, 130 XP on offer', () => {
  assert.deepEqual(chem.map((u) => u.unit), ['M06_2'])
  const u = chem[0]
  assert.equal(u.tutoring, true)
  assert.equal(u.englishOnly, true)
  assert.equal(u.classKey, 'chemistry:IGCSE')
  assert.equal(className(u.classKey, 'en'), 'IGCSE Chemistry')
  assert.equal(u.tasks.reduce((s, t) => s + t.xp, 0), 130)
  assert.deepEqual(u.tasks.map((t) => t.id), ['lesson', 'words', 'equations', 'ionic', 'questions', 'challenge', 'quiz'])
  assert.ok(existsSync(new URL(`unit/src/data/${unitSource(u)}/data.js`, root)))
  for (const t of u.tasks.filter((x) => x.kind === 'steps')) {
    assert.ok(existsSync(new URL(`unit/content/${unitSource(u)}/${t.set}.js`, root)), `no ${t.set}.js`)
    assert.ok(sets[t.set], `${t.set} is tested below`)
  }
  // the two engines are on the unit page's list
  const engines = readFileSync(new URL('unit/app/engines.js', root), 'utf8')
  for (const t of u.tasks.filter((x) => x.kind === 'engine')) assert.match(engines, new RegExp(`^  ${t.engine}: \\{`, 'm'), t.engine)
})

test('6.2 data: English only, every field there', () => {
  assert.equal(data.meta.track, 'IGCSE_CHEM')
  assert.equal(data.meta.vietnamese, false)
  assert.equal(data.meta.hebrew, false)
  assert.equal(data.meta.audio, false)
  const all = JSON.stringify([data, sets])
  assert.doesNotMatch(all, /"[a-zA-Z]+(Vn|Fr|He)":/, 'no language twins')
  assert.doesNotMatch(all, /[֐-׿]/, 'no Hebrew')
  assert.doesNotMatch(JSON.stringify(sets), /Dashboard|Gate \d/)
  assert.equal(data.realWords.length, 13)
  for (const w of data.realWords) assert.ok(w.word && w.def && w.sent && w.isReal, w.word)
})

test('the lesson: every slide kept, 13 scored, the scored block last', () => {
  assert.equal(data.notes.length, 22)
  const scored = data.notes.filter((s) => s.check || s.activity)
  assert.equal(scored.length, 13)
  for (const s of scored) {
    const keys = Object.keys(s)
    assert.ok(['check', 'activity'].includes(keys[keys.length - 1]), `${s.title}: scored block is not last`)
    if (s.check) assert.ok(s.check.options.some((o) => o.val === s.check.correct), `${s.title}: key is an option`)
    if (s.activity?.type === 'predict') assert.ok(s.activity.options.some((o) => o.val === s.activity.correct), s.title)
  }
  const ids = scored.map((s) => (s.check || s.activity).id)
  assert.equal(new Set(ids).size, ids.length, 'scored ids repeat')
})

test('Equations: every item balances in its smallest whole numbers, with its formulae in the bank', () => {
  const items = data.symbolEq.items
  assert.equal(items.length, 8)
  for (const it of items) {
    assert.deepEqual(checkItem(it), [], it.id)
    const coeffs = [...it.reactants, ...it.products].map((s) => Number(s.coeff) || 1)
    assert.equal(coeffs.reduce(gcd), 1, `${it.id}: the task marks these numbers, so they must be the smallest`)
    assert.ok(it.bank.length > it.reactants.length + it.products.length, `${it.id}: the bank has wrong formulae to pick too`)
  }
})

test('Spectator Strike: every ion, spectator and ionic equation derives and balances', () => {
  assert.equal(data.ionicEq.items.length, 7)
  assert.deepEqual(checkIonicItems(data.ionicEq.items), [])
})

test('the quiz: ten questions, each key an option, no two options alike, the key spread', () => {
  const qs = data.assessment.questions
  assert.equal(qs.length, 10)
  const keys = {}
  for (const q of qs) {
    const faces = q.options.map((o) => o.text.replace(/^[A-D]\. /, ''))
    assert.equal(new Set(faces).size, faces.length, `${q.id}: two options read the same`)
    assert.ok(q.options.some((o) => o.val === q.correct), `${q.id}: the key is an option`)
    keys[q.correct] = (keys[q.correct] || 0) + 1
  }
  assert.deepEqual(Object.keys(keys).sort(), ['A', 'B', 'C', 'D'])
})

test('the step sets: sound, and none asks a quiz question again', () => {
  for (const [name, set] of Object.entries(sets)) {
    assert.deepEqual(checkStepPractice(set).filter((p) => !p.startsWith('warning')), [], name)
    for (const item of set.items) assert.doesNotMatch(JSON.stringify(item), /\$/, `${name} ${item.id}: no $ (formulae are Unicode)`)
  }
  assert.equal(questions.items.length, 6)
  assert.equal(challenge.items.length, 4)
  assert.ok(challenge.items.every((i) => i.level === 'challenge'))
  const quiz = data.assessment.questions.map((q) => q.title.replace(/^\d+\. /, ''))
  for (const item of [...questions.items, ...challenge.items]) assert.ok(!quiz.some((t) => item.prompt.includes(t)), item.id)
  // the lithium question's equation balances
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
    return [String(input.answer)]
  }
  // A step's working line and its slip messages are read before the steps after it are
  // answered, so they must not name a later step's answer either.
  const after = (s) => [s.line, ...(s.slips || []).map((sl) => sl.msg)].filter(Boolean).join(' ').toLowerCase()
  for (const [name, set] of Object.entries(sets)) {
    for (const item of set.items) {
      item.steps.forEach((s, i) => {
        item.steps.forEach((later, j) => {
          if (j < i) return
          for (const a of answers(later)) {
            if (a.length < 4) continue // a lone ion or letter (P, H⁺) appears in ordinary words
            assert.ok(!shown(s).includes(a.toLowerCase()), `${name} ${item.id} step ${i + 1} shows "${a}"`)
            if (j > i && item.level !== 'challenge') assert.ok(!after(s).includes(a.toLowerCase()), `${name} ${item.id} step ${i + 1}'s line or slips show step ${j + 1}'s "${a}"`)
          }
        })
      })
    }
  }
})
