// A student's timed writing, kept attempt by attempt (supabase/learn-essays.sql).
//
//   essay = { id, unitKey, taskId, classKey, promptId, prompt, status, body, plan,
//             minutesAllowed, secondsUsed, wordCount, flags, report, score, revision,
//             teacherScore, teacherNote, teacherBy, teacherAt, startedAt, submittedAt,
//             markedAt, error }
//
// status: draft (being written), submitted (waiting for the marker), marked, error.
// The live site saves through learn_essay_save / learn_essay_revise and is marked by the
// learn-grade-essay Edge Function, which writes the mark itself. Demo mode keeps essays
// in this browser and marks them with demoMark() below: a stand-in that finds a few
// common mistakes by rule, so the whole flow can be tried without the AI.
import { saveProblem } from './saveErrors.js'
import { DEMO } from './api.js'
import { supabase } from './supabase.js'
import { findUnit, unitKey } from '../data/units.js'
import { buildReport, measure, usableRevisions, words } from '../../supabase/functions/learn-grade-essay/marking.js'

const DEMO_KEY = 'learn-demo-essays'

const fromRow = (r) => r && ({
  id: r.id, studentId: r.student_id, unitKey: r.unit_key, taskId: r.task_id, classKey: r.class_key, promptId: r.prompt_id,
  prompt: r.prompt || {}, status: r.status, body: r.body || '', plan: r.plan || null,
  minutesAllowed: r.minutes_allowed, secondsUsed: r.seconds_used, wordCount: r.word_count || 0, flags: r.flags || {},
  report: r.report || null, score: r.score, revision: r.revision || null,
  teacherScore: r.teacher_score, teacherNote: r.teacher_note || '', teacherBy: r.teacher_by || '', teacherAt: r.teacher_at,
  startedAt: r.started_at, submittedAt: r.submitted_at, markedAt: r.marked_at, updatedAt: r.updated_at, error: r.error || '',
})

/** The mark that counts: the teacher's when they gave one, else the marker's. */
export const markOf = (e) => (e?.teacherScore ?? e?.score ?? null)

// Writing done on paper (supabase/learn-paper-writing.sql): a row added by staff with this
// task id, the transcript as its body and photos of the sheet in a private bucket. The AI
// does not mark it. Its mark is out of 100, set in the SQL editor in flags.paper.score:
//   { total, plan /5, prompt /20, paragraphs /20, sentences /35, grammar /20,
//     complete, sentenceCount, notes: { overall, plan, prompt, … }, problems: [{ kind, quote }], by }
// Complete sentences is 35 × the share of the student's sentences that are complete, so
// writing more does not cost marks. Every English unit has a Writing on paper task with
// this id (src/data/units.js, kind 'paper'; its prompts in the unit's data.js `paper`).
// Students see their own on that task, in My Writing and on the home page; it never
// counts as unfinished writing and gives no XP.
export const PAPER_TASK = 'paper'
export const PAPER_BUCKET = 'learn-essay-photos'
export const isPaper = (e) => e?.taskId === PAPER_TASK
export const paperScore = (e) => (isPaper(e) ? e.flags?.paper?.score || null : null)

/** The paper rubric, out of 100: [key, name, most]. */
export const PAPER_PARTS = [
  ['plan', 'Plan', 5],
  ['prompt', 'Answers the prompt', 20],
  ['paragraphs', 'Paragraphs', 20],
  ['sentences', 'Complete sentences', 35],
  ['grammar', 'Grammar, spelling, punctuation', 20],
]

/** Where a unit's writing on paper is for the student: 'none' (not written yet), 'waiting' (typed up, not marked) or 'marked'. */
export const paperState = (e) => (!e ? 'none' : paperScore(e) ? 'marked' : 'waiting')

/** Writing still to finish or waiting for the marker: never a piece on paper. */
export const unfinished = (e) => !isPaper(e) && e?.status !== 'marked'

/** The mark a grid or list shows: out of 100 on paper; on screen out of 12, once a real mark is in. */
export const markShown = (e) => (isPaper(e) ? paperScore(e)?.total ?? null : e?.status === 'marked' && !e.report?.notMarked ? markOf(e) : null)

// 'abc/back.jpg' -> 'Back'; a demo picture (a data: link) has no name.
const sideOf = (path) => { const m = /\/([a-z]+)\.(?:jpe?g|png|webp)$/i.exec(String(path)); return m ? m[1][0].toUpperCase() + m[1].slice(1) : '' }

/** The photos of a paper piece, in its order: [{ url, side }], side 'Front' or 'Back' from the file name. Links last an hour. */
export async function paperPhotoUrls(e) {
  const paths = e?.flags?.paper?.photos || []
  if (!paths.length) return []
  if (DEMO) return paths.map((url, i) => ({ url, side: ['Front', 'Back'][i] || '' }))
  const { data, error } = await supabase.storage.from(PAPER_BUCKET).createSignedUrls(paths, 3600)
  if (error) throw error
  return (data || []).map((d, i) => ({ url: d.signedUrl, side: sideOf(d.path || paths[i]) })).filter((x) => x.url)
}

export const newEssayId = () => (globalThis.crypto?.randomUUID?.() || 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, () => ((Math.random() * 16) | 0).toString(16)))

/* ---- demo mode --------------------------------------------------------- */

const readDemo = () => { try { return JSON.parse(localStorage.getItem(DEMO_KEY) || 'null') } catch { return null } }
const writeDemo = (list) => { try { localStorage.setItem(DEMO_KEY, JSON.stringify(list)) } catch { /* private window */ } }

const daysAgo = (n, h = 10) => { const d = new Date(Date.now() - n * 86400000); d.setHours(h, 0, 0, 0); return d.toISOString() }

// Three earlier essays, so My Writing has a history to show in the demo.
function demoSeed() {
  const prompt = (id, title, task) => ({
    id, title, task, type: 'narrative', minWords: 150, paragraphs: 3,
    focus: { label: 'Complete sentences', look: 'fragments, run-on sentences and comma splices' },
    guidelines: ['Tell what happened in order.', 'Write three paragraphs.'],
  })
  const seed = [
    { n: 21, id: 'u1w1', title: 'A day that went wrong', score: [2, 1, 1], body: 'Last year I go to the beach with my family, we was very happy. Because the sun was hot. My brother lost his shoe in the water, he cry a lot.\nWe look for it for one hour. Then my father find it.' },
    { n: 12, id: 'u1w2', title: 'Someone who helped me', score: [2, 2, 2], body: 'My grandmother help me learn to cook. Every Sunday she show me one new dish, I watched her hands carefully.\nThe first time I made soup it was too salty. She laughed, she said I will do better next time.\nNow I can cook for my family. Because of her I love cooking.' },
    { n: 4, id: 'u1w3', title: 'My first time', score: [3, 3, 2], body: 'Last year my uncle taught me to ride his motorbike on a quiet road near the river. I was nervous because the bike was heavy and loud.\nAt first I pressed the brake too hard and nearly fell. My uncle laughed, he told me to look ahead and not at my hands. After an hour I could ride slowly to the end of the road and back.\nNow I feel proud when I ride with my family. That day taught me that being scared is part of learning something new.' },
  ]
  const kinds = [['Comma splice', 'Join two sentences with a full stop, not a comma.'], ['Verb tense', 'Tell a past story in the past tense.'], ['Fragment', 'A because-clause cannot stand alone.']]
  return seed.map((s) => {
    const report = {
      version: 1, traits: { ideas: s.score[0], organisation: s.score[1], language: s.score[2] },
      total: s.score[0] + s.score[1] + s.score[2],
      feedback: { ideas: 'You answer the task with one clear event.', organisation: 'Your paragraphs follow the order of events.', language: 'Watch for commas that join two sentences.' },
      nextStep: 'End each sentence with a full stop before you start the next idea.',
      focus: { label: 'Complete sentences', count: 2, note: 'Two comma splices are left to fix.' },
      strengths: ['A clear opening line'],
      revisions: kinds.slice(0, 3 - s.score[2] + 1).map(([kind, rule]) => ({ quote: '', correction: '', kind, why: '', rule, focus: kind !== 'Verb tense' })),
      wordCount: words(s.body).length, paragraphs: s.body.split('\n').length, copied: 0, classmateMatch: 0, scoreNotes: [], notMarked: '', harmful: false,
    }
    return {
      id: `demo-essay-${s.id}`, unitKey: 'UPPER_ENG/U01', taskId: 'writing', classKey: 'english:Upper Secondary', promptId: s.id,
      prompt: prompt(s.id, s.title, `Write about ${s.title.toLowerCase()}.`), status: 'marked', body: s.body, plan: null,
      minutesAllowed: 30, secondsUsed: 1500 + s.n * 10, wordCount: report.wordCount, flags: { tabAways: s.n === 21 ? 2 : 0, pasteTries: 0 },
      report, score: report.total, revision: { fixed: 2, total: 3 },
      teacherScore: null, teacherNote: s.n === 4 ? 'Good detail about the heavy, loud bike. Now fix that last comma splice.' : '', teacherBy: s.n === 4 ? 'Mr. Bowen' : '', teacherAt: s.n === 4 ? daysAgo(3) : null,
      startedAt: daysAgo(s.n), submittedAt: daysAgo(s.n, 11), markedAt: daysAgo(s.n, 11), error: '', demoSample: true,
    }
  })
}

function demoList() {
  let list = readDemo()
  if (!list) { list = [...demoSeed(), demoPaperEssay({ id: 'mine', name: 'You' }, 2, 'english:Upper Secondary')]; writeDemo(list) }
  // A demo kept from before Fix your writing gets its items.
  const paper = list.find((e) => e.id === 'demo-paper-mine')
  if (paper?.flags?.paper?.score && !paper.flags.paper.fixes) { paper.flags.paper.fixes = DEMO_FIXES; writeDemo(list) }
  return list
}

// The stand-in marker's rules: each finds one kind of mistake and says how to fix it.
// A comma splice is only guessed at when the words before the comma could be a sentence: at
// least four of them, not opening with a word like "When" (After school, I ... is fine).
const SPLICE_VERBS = 'was|were|went|had|felt|saw|could|did|said|is|are|am|have|has|go|goes|like|likes|love|loves|play|plays|played|eat|eats|ate|want|wants|wanted|can|will|think|thought|feel|get|got|see|watch|watched|live|lives|lived|come|came|make|made|need|needs|help|helped|walk|walked'
const OPENERS = /^(because|when|after|before|although|though|if|while|since|as|once|until|in|on|at|for|during)\b/i
const sentenceBefore = (text, at) => text.slice(Math.max(text.lastIndexOf('.', at), text.lastIndexOf('!', at), text.lastIndexOf('?', at), text.lastIndexOf('\n', at)) + 1, at).trim()
const RULES = [
  { re: new RegExp(`,\\s(I|we|he|she|they|it|you|my \\w+|our \\w+|the \\w+)\\s(${SPLICE_VERBS})\\b`, 'g'), kind: 'Comma splice', focus: true,
    when: (m, text) => { const s = sentenceBefore(text, m.index); return s.split(/\s+/).length >= 4 && !OPENERS.test(s) },
    fix: (m, who, verb) => `. ${who.charAt(0).toUpperCase()}${who.slice(1)} ${verb}`, why: 'A comma cannot join two full sentences.', rule: 'Two sentences: use a full stop.' },
  // "...friends. Because it is big." -> "...friends because it is big."
  { re: /([.!?])\s+(Because [^.!?]{3,60}[.!?])/g, kind: 'Fragment', focus: true,
    fix: (m, stop, frag) => ` b${frag.slice(1)}`, why: 'A because-clause cannot stand alone as a sentence.', rule: 'Join a because-clause to the sentence before it.' },
  { re: /\bi\b/g, kind: 'Capital letter', fix: () => 'I', why: 'The word I is always a capital letter.', rule: 'Always write I as a capital.' },
  { re: /\balot\b/gi, kind: 'Spelling', fix: () => 'a lot', why: 'A lot is two words.', rule: 'A lot is two words.' },
  { re: /\b(dont|cant|wont|didnt|isnt)\b/gi, kind: 'Apostrophe', fix: (m) => ({ dont: "don't", cant: "can't", wont: "won't", didnt: "didn't", isnt: "isn't" }[m.toLowerCase()]), why: 'A short form needs an apostrophe.', rule: "Short forms take an apostrophe: don't." },
  { re: /\b(we|they|you) was\b/gi, kind: 'Subject-verb agreement', fix: (m, who) => `${who} were`, why: 'We, they and you take were.', rule: 'We, they, you + were.' },
]

/** A stand-in for the AI marker in demo mode: rule-found mistakes and marks from length and paragraphs. */
export function demoMark(text, prompt = {}) {
  const raw = []
  for (const r of RULES) {
    for (const m of text.matchAll(r.re)) {
      if (r.when && !r.when(m, text)) continue
      const start = Math.max(0, text.lastIndexOf(' ', Math.max(0, m.index - 2)) + 1)
      const quote = text.slice(start, m.index + m[0].length)
      const correction = text.slice(start, m.index) + r.fix(...m)
      raw.push({ quote, correction, kind: r.kind, why: r.why, rule: r.rule, focus: !!r.focus })
    }
  }
  const counts = measure(text, prompt)
  const { wordCount, paragraphs } = counts
  const found = usableRevisions(raw, text).length
  const min = Number(prompt.minWords) || 150
  const ideas = wordCount >= min * 1.5 ? 4 : wordCount >= min ? 3 : 2
  const wanted = prompt.paragraphs || 1
  const organisation = prompt.practice ? (paragraphs === 1 ? 3 : 2) : paragraphs >= wanted + 1 ? 4 : paragraphs >= wanted ? 3 : 2
  const language = Math.max(1, 4 - Math.floor(found / 2))
  const focusFound = raw.filter((r) => r.focus)
  const ai = {
    ideas, organisation, language, revisions: raw,
    strengths: [words(text).slice(0, 6).join(' ') + '…'],
    ideasFeedback: ideas >= 3 ? 'You answer the task with real detail.' : 'Add more specific detail: names, places, what you saw and felt.',
    organisationFeedback: prompt.practice
      ? (organisation >= 3 ? 'One paragraph, in a clear order.' : 'Keep it to one paragraph: a topic sentence, two or three details, a closing sentence.')
      : (organisation >= 3 ? 'Your paragraphs are in a clear order.' : `Use ${wanted} paragraphs: a beginning, a middle and an end.`),
    languageFeedback: found ? `There ${found === 1 ? 'is 1 mistake' : `are ${found} mistakes`} to fix; look at the list below.` : 'Your sentences are complete and correct.',
    focusNote: focusFound.length ? `${focusFound.length === 1 ? 'One sentence does not end where it should' : `${focusFound.length} sentences do not end where they should`}: ${[...new Set(focusFound.map((r) => r.kind.toLowerCase()))].join(' and ')}.` : 'Every sentence ends where it should.',
    nextStep: found ? 'Read each sentence alone: if it is two sentences, use a full stop.' : 'Try joining some short sentences with because, when or although.',
  }
  return buildReport(ai, text, prompt, counts)
}

/* ---- reading ----------------------------------------------------------- */

/** Every essay of the signed-in student, newest first (drafts and writing on paper included).
 *  None for staff: they may read their classes' essays, and the best of those would show as
 *  the teacher's own mark. */
export async function myEssays() {
  if (DEMO) return demoList().slice().sort((a, b) => String(b.startedAt).localeCompare(String(a.startedAt)))
  const user = (await supabase.auth.getSession()).data.session?.user
  if (user && user.app_metadata?.role !== 'student') return []
  const { data, error } = await supabase.from('learn_essays').select('*').order('started_at', { ascending: false }).limit(300)
  if (error) throw notReady(error)
  return (data || []).map(fromRow)
}

/** One essay by id. */
export async function getEssay(id) {
  if (DEMO) return demoList().find((e) => e.id === id) || null
  const { data, error } = await supabase.from('learn_essays').select('*').eq('id', id).maybeSingle()
  if (error) throw notReady(error)
  return fromRow(data)
}

const WHY = {
  offline: 'There is no internet connection.',
  signedout: 'Your sign-in has run out. Sign in again on the PRA Learn page.',
  server: 'The site is not answering right now.',
}
// The database's own reason (`refused`) is written for people: "This essay is too long to save."
const notReady = (e) => {
  const code = saveProblem(e, 0, typeof navigator === 'undefined' || navigator.onLine !== false)
  return Object.assign(new Error(WHY[code] || e?.message || WHY.server), { cause: e, code })
}

/* ---- writing ----------------------------------------------------------- */

/**
 * Start, save or hand in an essay. `e` carries id, unitKey, taskId, classKey, promptId,
 * prompt, minutesAllowed, body, plan, flags; `submit` hands it in. Returns the essay as
 * saved; the server may have handed it in itself if time had run out.
 */
export async function saveEssay(e, { submit = false } = {}) {
  if (DEMO) {
    const list = demoList()
    const i = list.findIndex((x) => x.id === e.id)
    const now = new Date().toISOString()
    const prev = i >= 0 ? list[i] : { startedAt: now, status: 'draft', flags: {} }
    if (prev.status !== 'draft') return prev
    const next = {
      ...prev, ...e, flags: { ...prev.flags, ...(e.flags || {}) }, wordCount: words(e.body).length, status: submit ? 'submitted' : 'draft',
      ...(submit ? { submittedAt: now, secondsUsed: Math.min(e.minutesAllowed * 60, Math.round((Date.now() - Date.parse(prev.startedAt)) / 1000)) } : {}),
    }
    if (i >= 0) list[i] = next; else list.push(next)
    writeDemo(list)
    return next
  }
  const { data, error } = await supabase.rpc('learn_essay_save', {
    p_id: e.id, p_unit: e.unitKey, p_task: e.taskId, p_class: e.classKey, p_prompt_id: e.promptId, p_prompt: e.prompt,
    p_minutes: e.minutesAllowed, p_body: e.body || '', p_plan: e.plan || null, p_flags: e.flags || {}, p_submit: !!submit,
  })
  if (error) throw notReady(error)
  return fromRow(data)
}

/** Have a handed-in essay marked. Returns the marked essay, or throws with the marker's reason. */
export async function markEssay(id) {
  if (DEMO) {
    await new Promise((r) => setTimeout(r, 1800))
    const list = demoList()
    const i = list.findIndex((x) => x.id === id)
    if (i < 0) throw new Error('No such essay.')
    const report = demoMark(list[i].body, list[i].prompt)
    list[i] = { ...list[i], status: 'marked', report, score: report.total, markedAt: new Date().toISOString() }
    writeDemo(list)
    return list[i]
  }
  const { data, error } = await supabase.functions.invoke('learn-grade-essay', { body: { essay_id: id } })
  if (error) {
    let message = 'The marker is not working right now. Your writing is saved; try again soon.'
    try { const b = await error.context?.json?.(); if (b?.error) message = b.error } catch { /* keep the plain message */ }
    throw new Error(message)
  }
  return fromRow(data)
}

/** Save the student's corrections: { fixed, total, revisedText }. */
export async function saveRevision(id, revision) {
  if (DEMO) {
    const list = demoList()
    const i = list.findIndex((x) => x.id === id)
    if (i >= 0) { list[i] = { ...list[i], revision }; writeDemo(list) }
    return list[i]
  }
  const { data, error } = await supabase.rpc('learn_essay_revise', { p_id: id, p_revision: revision })
  if (error) throw notReady(error)
  return fromRow(data)
}

/* ---- fix your writing (on paper) ---------------------------------------- */

// The teacher picks the key mistakes in a marked paper piece and sets them in the SQL editor,
// as the mark is (supabase/learn-essay-fixes.sql): flags.paper.fixes = { items, setBy, setAt }.
// An item is a Fix it your way item (unit/app/tasks/rewrite.js) plus `original`, the
// student's own words, and `para`; or { id, kind: 'write', label, ask, minWords } for a part
// the student did not write. Setting items makes the task required: a piece with items left
// shows as not finished until every one is done. It never changes the mark.
// The student's answers are kept in `revision` (unit/app/writing/FixWriting.jsx):
//   { answers: { [itemId]: { text, ok, tries, fix, shown } }, fixed, done, total, at }

/**
 * Where a paper piece's fixes stand: { items, answers, count, fixed, total, done }.
 *   count  items done (a right answer typed, or a write item long enough)
 *   fixed  of those, the ones done without "Show me"
 *   done   true once every item is done (false when there are none)
 */
export function fixesOf(e) {
  const items = isPaper(e) ? (e.flags?.paper?.fixes?.items || []).filter((it) => it?.id) : []
  const answers = (items.length && e.revision?.answers) || {}
  const ok = items.filter((it) => answers[it.id]?.ok)
  return { items, answers, count: ok.length, fixed: ok.filter((it) => !answers[it.id].shown).length, total: items.length, done: items.length > 0 && ok.length === items.length }
}

/** A paper piece with items to fix that are not all done yet. */
export const fixesLeft = (e) => { const f = fixesOf(e); return f.total > 0 && !f.done }

/** Save the student's answers on their paper piece `essay` (`answers`, as in fixesOf); the counts are added here. Returns the essay. */
export async function saveFixes(essay, answers) {
  const f = fixesOf({ ...essay, revision: { answers } })
  const progress = { answers, fixed: f.fixed, done: f.count, total: f.total, at: new Date().toISOString() }
  if (DEMO) {
    const list = demoList()
    const i = list.findIndex((x) => x.id === essay.id)
    if (i < 0) throw new Error('No such essay.')
    list[i] = { ...list[i], revision: progress }
    writeDemo(list)
    return list[i]
  }
  const { data, error } = await supabase.rpc('learn_essay_fix', { p_id: essay.id, p_progress: progress })
  if (error) throw Object.assign(new Error(/nothing to fix|Only the student/.test(error.message || '') ? error.message : 'Your answer could not be saved. Check your connection and try again.'), { cause: error })
  return fromRow(data)
}

/* ---- for staff ---------------------------------------------------------- */

// A made-up class's writing for the demo: two Unit 1 prompts, built from a few stock
// paragraphs with each student's own slips, marked by the demo marker. The same every time.
const DEMO_CLASS_KEY = 'learn-demo-class-essays'
const STOCK = {
  u1w1: ['A day that went wrong', [
    'Last month i went to the night market with my cousin, we wanted to buy new shoes.',
    'It started to rain very hard. Because we forgot our umbrella. We ran into a small shop and waited for an hour.',
    'The shop owner gave us hot tea, she was very kind. In the end the rain stopped and we found the shoes. I learned that a bad day can still end well.',
  ]],
  u1w2: ['Someone who helped me', [
    'My English teacher helped me when I was afraid to speak in class.',
    'Every day she asked me one easy question, I answered quietly. She never laughed at my mistakes, she smiled and helped me fix them.',
    'Now I can speak in front of the whole class. I dont feel scared anymore. I will always remember her because she believed in me.',
  ]],
}
const SLIPS = [(t) => t, (t) => t.replace(/\. I /g, ', I '), (t) => t.replace(/were/g, 'was'), (t) => t.replace(/a lot/g, 'alot'), (t) => t + ' We was tired but happy.']

// Writing done on paper, for the demo: a made-up transcript, and a drawn page for each photo.
const PAPER_STOCK = [
  'My first time cooking dinner for my family was last summer. I was nervous because i never cook before.',
  'First I washed the rice, then I cut the vegetables. The oil was too hot, it jumped on my hand. My sister helped me turn down the fire.',
  'In the end the food was a little salty. But everyone ate it all. Now I cook every Sunday.',
]
const demoPage = (side) => `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800"><rect width="600" height="800" fill="#fbfaf5"/>${Array.from({ length: 26 }, (_, i) => `<line x1="40" x2="560" y1="${110 + i * 26}" y2="${110 + i * 26}" stroke="#c9d6e3"/>`).join('')}<line x1="70" x2="70" y1="60" y2="780" stroke="#e8b4b4"/><text x="300" y="60" text-anchor="middle" font-family="sans-serif" font-size="22" fill="#64748b">Demo photo: the ${side} of the sheet</text></svg>`,
)}`

function demoPaperScore(i) {
  const complete = 6 - (i % 3)
  const parts = { plan: i % 4 ? 5 : 2, prompt: 15, paragraphs: 17, sentences: Math.round((35 * complete) / 8), grammar: i % 3 ? 15 : 10 }
  return {
    ...parts, total: Object.values(parts).reduce((a, b) => a + b, 0), complete, sentenceCount: 8, by: 'Mr. Bowen',
    notes: {
      plan: i % 4 ? 'Notes for all three paragraphs.' : 'Notes for one paragraph only.',
      prompt: 'All three jobs done; some specific detail (the hot oil, her sister).',
      paragraphs: 'Three paragraphs on new lines, each with a topic sentence; the middle one has no closing sentence.',
      sentences: `${complete} of 8 complete.`,
      grammar: 'Some mistakes, no pattern.',
    },
    problems: [{ kind: 'Comma splice', quote: 'The oil was too hot, it jumped on my hand.' }, { kind: 'Fragment', quote: 'But everyone ate it all.' }].slice(0, 8 - complete),
  }
}

// Fix your writing, for the demo: one of each kind of item, from the made-up transcript above.
const DEMO_FIXES = {
  setBy: 'Mr. Bowen', setAt: '2026-11-23',
  items: [
    { id: 'd1', label: 'Comma splice', para: 2, original: 'The oil was too hot, it jumped on my hand.', given: 'The oil was too hot, it jumped on my hand.',
      a: 'The oil was too hot', b: 'it jumped on my hand', fanboys: ['so'], weak: ['and'], subs: [{ w: 'because', dep: 'a' }],
      model: 'The oil was too hot, so it jumped on my hand.', also: 'The oil was too hot. It jumped on my hand.' },
    { id: 'd2', kind: 'exact', label: 'Past tense', para: 1, original: 'I was nervous because i never cook before.', given: 'I was nervous because I never cook before.',
      right: 'I was nervous because I had never cooked before.', accept: ['I was nervous because I never cooked before.'],
      hint: 'This happened before that night. Change "cook" to the past.', note: 'Tell a past story in the past tense: "never cook" becomes "had never cooked".' },
    { id: 'd3', kind: 'write', label: 'Finish your essay', para: 3, minWords: 30,
      ask: 'Your last paragraph is very short. Write it again with more: what do you cook now, and who eats it? Write 3 to 5 complete sentences.' },
  ],
}
// A made-up class's answers: every item done, one started, or none.
const DEMO_FIX_ANSWERS = [
  { d1: { text: 'The oil was too hot, so it jumped on my hand.', ok: true, tries: 1, fix: 'fanboys' },
    d2: { text: 'I was nervous because I never cooked before.', ok: true, tries: 3, shown: true },
    d3: { text: 'Now I cook rice and soup every Sunday. My parents and my sister eat it. Sometimes my grandmother comes too. She says my soup is better now. I am proud of my cooking.', ok: true, tries: 1 } },
  { d1: { text: 'The oil was too hot it jumped on my hand.', ok: false, tries: 2 } },
]

function demoPaperEssay(st, i, classKey) {
  const at = daysAgo(2, 11)
  const body = PAPER_STOCK.map((para, n) => SLIPS[(i + n) % SLIPS.length](para)).join('\n\n')
  return {
    id: `demo-paper-${st.id}`, studentId: st.id, unitKey: 'UPPER_ENG/U01', taskId: PAPER_TASK, classKey, promptId: 'u1w3',
    prompt: { id: 'u1w3', title: 'My first time', task: 'Write about the first time you did something new.', type: 'narrative', paragraphs: 3 },
    status: 'submitted', body, plan: { p1: 'cooking dinner, nervous', p2: 'rice, vegetables, hot oil', p3: 'salty, now every Sunday' },
    minutesAllowed: 35, secondsUsed: null, wordCount: words(body).length,
    flags: { paper: { photos: [demoPage('front'), demoPage('back')], nameOnSheet: st.name, ...(i % 6 === 4 ? {} : { score: demoPaperScore(i), fixes: DEMO_FIXES }) } },
    report: null, score: null, revision: null,
    teacherScore: null, teacherNote: '', teacherBy: '', teacherAt: null,
    startedAt: at, submittedAt: at, markedAt: null, error: '',
  }
}

function demoClassEssays(classKey, students) {
  try { const kept = JSON.parse(localStorage.getItem(DEMO_CLASS_KEY) || 'null'); if (kept?.classKey === classKey && kept.v === 2) return kept.list } catch { /* make it again */ }
  const list = []
  students.forEach((st, i) => {
    if (st.id === 'demo-s-A') return
    Object.entries(STOCK).forEach(([pid, [title, paras]], k) => {
      if ((i + k) % 5 === 4) return
      const body = paras.map((para, n) => (n === 2 && i === 7 && k === 0 ? '' : SLIPS[(i + n + k) % SLIPS.length](para))).filter(Boolean).join('\n')
      const prompt = { id: pid, title, task: `Write about ${title.toLowerCase()}.`, type: 'narrative', minWords: 150, paragraphs: 3, focus: { label: 'Complete sentences', look: 'fragments, run-on sentences and comma splices' } }
      const report = demoMark(body, prompt)
      if (i === 3 && k === 0) report.classmateMatch = 0.42
      const at = daysAgo(9 - k * 5 + (i % 3), 9 + (i % 4))
      list.push({
        id: `demo-ce-${st.id}-${pid}`, studentId: st.id, unitKey: 'UPPER_ENG/U01', taskId: 'writing', classKey, promptId: pid, prompt,
        status: 'marked', body, plan: null, minutesAllowed: 30, secondsUsed: 1100 + ((i * 97 + k * 31) % 700), wordCount: report.wordCount,
        flags: { tabAways: (i * 7 + k) % 6 === 0 ? 3 : (i + k) % 4 === 0 ? 1 : 0, pasteTries: i === 5 && k === 1 ? 2 : 0, bigInserts: 0, timedOut: (i + k) % 7 === 0 },
        report, score: report.total, revision: (i + k) % 3 ? { fixed: report.revisions.length, total: report.revisions.length } : null,
        teacherScore: null, teacherNote: '', teacherBy: '', teacherAt: null, startedAt: at, submittedAt: at, markedAt: at, error: '',
      })
    })
    if (i % 2 === 0) {
      const paper = demoPaperEssay(st, i, classKey)
      const answers = paper.flags.paper.fixes ? DEMO_FIX_ANSWERS[(i / 2) % 3] : null
      list.push(answers ? { ...paper, revision: { answers } } : paper)
    }
  })
  try { localStorage.setItem(DEMO_CLASS_KEY, JSON.stringify({ classKey, list, v: 2 })) } catch { /* private window */ }
  return list
}

/**
 * A class's writing, for staff: every essay handed in (drafts left out), newest first.
 * `students` is the class page's list; in demo mode it is used to make the class up,
 * with the demo student's own essays in it.
 */
export async function classEssays(classKey, students = []) {
  if (DEMO) {
    const mine = demoList().filter((e) => e.classKey === classKey).map((e) => ({ ...e, studentId: 'demo-s-A' }))
    return [...demoClassEssays(classKey, students), ...mine]
      .filter((e) => e.status !== 'draft')
      .sort((a, b) => String(b.submittedAt || b.startedAt).localeCompare(String(a.submittedAt || a.startedAt)))
  }
  const { data, error } = await supabase.from('learn_essays').select('*').eq('class_key', classKey).neq('status', 'draft').order('submitted_at', { ascending: false }).limit(2000)
  if (error) throw notReady(error)
  return (data || []).map(fromRow)
}

/** A teacher's own mark (0-12, or null to use the marker's) and note on an essay. Returns the essay. */
export async function noteEssay(id, { score = null, note = '', by = '' } = {}) {
  const patch = { teacherScore: score == null || score === '' ? null : Number(score), teacherNote: String(note || '').trim(), teacherBy: by, teacherAt: new Date().toISOString() }
  if (DEMO) {
    for (const key of [DEMO_KEY, DEMO_CLASS_KEY]) {
      let kept
      try { kept = JSON.parse(localStorage.getItem(key) || 'null') } catch { kept = null }
      const list = key === DEMO_KEY ? kept : kept?.list
      const i = (list || []).findIndex((e) => e.id === id)
      if (i < 0) continue
      list[i] = { ...list[i], ...patch }
      try { localStorage.setItem(key, JSON.stringify(key === DEMO_KEY ? list : { ...kept, list })) } catch { /* private window */ }
      return list[i]
    }
    throw new Error('No such essay.')
  }
  const { data, error } = await supabase.rpc('learn_essay_note', { p_id: id, p_score: patch.teacherScore, p_note: patch.teacherNote })
  if (error) throw Object.assign(new Error(error.message || 'The note could not be saved.'), { cause: error })
  return fromRow(data)
}

/** Whether an essay is worth a teacher's look: flags that warn, a classmate match, or not marked. */
export function needsALook(e) {
  const f = e?.flags || {}
  return (f.tabAways >= 3) || f.pasteTries > 0 || f.bigInserts > 0 || f.addOns?.length > 0 || f.late || (e?.report?.classmateMatch >= 0.3) || !!e?.report?.notMarked || e?.status === 'error'
}

/* ---- what is shown ------------------------------------------------------ */

/**
 * False for writing from a task since taken off its unit (English 1's One paragraph,
 * 20 November 2026). It stays in the database; nobody is shown it.
 */
export function onItsUnit(e) {
  if (isPaper(e)) return true
  const [track, unit] = String(e?.unitKey || '').split('/')
  const u = findUnit(track, unit)
  return !u || u.tasks.some((t) => t.id === e.taskId && t.kind === 'writing')
}

// A real mark beats "not marked", which beats waiting to be marked; then the higher mark;
// then the later piece.
const rank = (e) => (e.status !== 'marked' ? 0 : e.report && !e.report.notMarked ? 2 : 1)
const when = (e) => String(e.submittedAt || e.startedAt || '')
const beats = (a, b) => (rank(a) - rank(b)) || (rank(a) === 2 ? markOf(a) - markOf(b) : 0) || when(a).localeCompare(when(b))

/** The piece that counts out of one student's writing for one task (null for none). */
export const bestOf = (list = []) => list.reduce((top, e) => (!top || beats(e, top) > 0 ? e : top), null)

/**
 * The writing students and teachers are shown (Bowen, 20 November 2026): of each student's
 * marked writing for a unit's task only the best piece, so English 1's three prompts show
 * as one; writing from a task taken off its unit not at all. Drafts and writing waiting to
 * be marked stay, so they can be finished. Order is kept. Nothing is deleted.
 */
export function shownEssays(list = []) {
  const best = new Map()
  const keep = new Set()
  for (const e of list) {
    if (!onItsUnit(e)) continue
    if (e.status !== 'marked') { keep.add(e); continue }
    const k = `${e.studentId || ''}|${e.unitKey}|${e.taskId}`
    if (!best.has(k) || beats(e, best.get(k)) > 0) best.set(k, e)
  }
  for (const e of best.values()) keep.add(e)
  return list.filter((e) => keep.has(e))
}

/**
 * One student's two writing assignments in each unit that has timed writing, in the order
 * the units are given (the home page, My Writing): { unit, key, task, best, tries, open,
 * paperTask, paper }.
 *   task   the unit's timed writing task; `best` its best marked piece (null for none), of `tries`
 *   open   timed writing still to finish or waiting for its mark, the newest (null for none)
 *   paper  the unit's piece on paper, a marked one first (null for none); `paperTask` the
 *          unit's Writing on paper task (null when the unit has none)
 */
export function writingByUnit(units = [], list = []) {
  return units.filter((u) => u.tasks.some((t) => t.kind === 'writing')).map((u) => {
    const key = unitKey(u)
    const task = u.tasks.find((t) => t.kind === 'writing')
    const mine = list.filter((e) => e.unitKey === key && e.taskId === task.id)
    const marked = mine.filter((e) => e.status === 'marked')
    const papers = list.filter((e) => isPaper(e) && e.unitKey === key)
    return {
      unit: u, key, task, best: bestOf(marked), tries: marked.length,
      open: mine.find(unfinished) || null,
      paperTask: u.tasks.find((t) => t.kind === 'paper') || null,
      paper: papers.find((e) => paperScore(e)) || papers[0] || null,
    }
  })
}

/**
 * Corrections still to make on a marked piece: true when it has mistakes to fix and the
 * student never did the corrections, or left some unfixed (`revision` { fixed, total }).
 */
export function correctionsLeft(e) {
  if (e?.status !== 'marked' || !e.report || e.report.notMarked) return false
  if (!(e.report.revisions || []).some((r) => r.quote)) return false
  return !e.revision || (Number(e.revision.fixed) || 0) < (Number(e.revision.total) || 0)
}

/* ---- what the essays add up to ---------------------------------------- */

/**
 * The marked essays, oldest first, for a trend. A short practice paragraph (`prompt.practice`)
 * is left out unless `withPractice`: its mark is not comparable with a 30-minute essay's.
 */
export const markedOldestFirst = (list = [], withPractice = false) =>
  list.filter((e) => e.status === 'marked' && e.report && !e.report.notMarked && (withPractice || !e.prompt?.practice))
    .sort((a, b) => String(a.submittedAt || a.startedAt).localeCompare(String(b.submittedAt || b.startedAt)))

/** The kinds of mistake across essays, most common first: [{ kind, count, essays, focus }]. */
export function mistakeKinds(list = []) {
  const map = new Map()
  for (const e of list) {
    const seen = new Set()
    for (const r of e.report?.revisions || []) {
      const k = r.kind || 'Correction'
      const cur = map.get(k) || { kind: k, count: 0, essays: 0, rule: r.rule, focus: r.focus }
      cur.count++
      if (!seen.has(k)) { cur.essays++; seen.add(k) }
      map.set(k, cur)
    }
  }
  return [...map.values()].sort((a, b) => b.essays - a.essays || b.count - a.count)
}

/** Headline numbers: how many marked, the latest mark, the best, and the change from the one before. */
export function essayStats(list = []) {
  const marked = markedOldestFirst(list)
  const marks = marked.map(markOf)
  const latest = marks.at(-1) ?? null
  const before = marks.at(-2) ?? null
  return { count: marked.length, latest, best: marks.length ? Math.max(...marks) : null, change: latest != null && before != null ? latest - before : null }
}
