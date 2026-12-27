// The tasks a unit page can play that are their own screens: the lesson deck, the quiz,
// and each interactive task (`engine` in src/data/units.js). Every one is handed
// { pool, savedData, onProgress(raw, blob), onComplete(raw, blob), onQuit, langs } and
// reports its score out of `nativeMax`. A new interactive task adds one entry to ENGINES.
import { lazy } from 'react'
import { assetUrl, slideAudioUrl } from '../src/utils/assetPaths.js'
import { scenesLeft } from '../src/utils/scenesSave.js'

const TASKS = import.meta.glob('../src/tasks/*.jsx')
const task = (name) => lazy(TASKS[`../src/tasks/${name}.jsx`])

/** The lesson deck (Dashboard NOTES): slide audio and pictures resolved as the registry's buildPool does. */
export const NOTES = {
  nativeMax: 10,
  component: task('Notes'),
  pool: (u, { track, unitId }) =>
    (u.notes || []).map((note, i) => ({
      ...note,
      audio: slideAudioUrl(track, unitId, i + 1),
      ...(note.image ? { image: assetUrl(note.image) } : null),
      ...(Array.isArray(note.columns) && note.columns.some((c) => c?.image)
        ? { columns: note.columns.map((c) => (c?.image ? { ...c, image: assetUrl(c.image) } : c)) } : null),
      ...(Array.isArray(note.items) && note.items.some((it) => it?.image)
        ? { items: note.items.map((it) => (it?.image ? { ...it, image: assetUrl(it.image) } : it)) } : null),
    })),
  props: ({ pool, saved, onComplete, onProgress, onQuit }) => ({ slides: pool, savedData: saved || undefined, onComplete, onProgress, onQuit, bilingual: true }),
}

/** The quiz (Dashboard ASSESSMENT): reports XP out of 20. */
export const ASSESSMENT = {
  nativeMax: 20,
  component: task('Assessment'),
  pool: () => [],
  props: ({ unit, onComplete, onQuit }) => ({ unit, onComplete, onQuit, bilingual: true }),
}

const ours = (load) => lazy(load)
const usual = ({ pool, saved, onComplete, onProgress, onQuit }) => ({ pool, savedData: saved || {}, onComplete, onProgress, onQuit, bilingual: true })

/** The interactive tasks, by the name a unit's task gives in `engine` (src/data/units.js). */
export const ENGINES = {
  // A lesson of scenes (Science 6.1, 25 December 2026): full-window screens the student works
  // on, no two in a row alike. The unit's `scenes`: { title, found, list: [{ id, C, of, name }] }.
  // `finishes`: its save says for itself when it is finished, as the lesson deck's does.
  Scenes: {
    nativeMax: 100,
    finishes: true,
    component: task('Scenes'),
    pool: (u) => u.scenes,
    props: usual,
    toFix: (u, saved) => (saved?.finished ? scenesLeft(saved, u.scenes?.list || []).length : 0),
  },
  // Fix the Film (Science 6.1): clips whose sound is wrong or missing. The
  // same player; the unit's `film` is a list of scenes like `scenes`.
  FixTheFilm: {
    nativeMax: 100,
    finishes: true,
    component: task('Scenes'),
    pool: (u) => u.film,
    props: usual,
    toFix: (u, saved) => (saved?.finished ? scenesLeft(saved, u.film?.list || []).length : 0),
  },
  // Find It in the Dark (Science 6.2): a bat, a boat and a submarine that find things with
  // echoes, then an echo studio. The same player; the unit's `dark` is a list like `scenes`.
  FindInTheDark: {
    nativeMax: 100,
    finishes: true,
    component: task('Scenes'),
    pool: (u) => u.dark,
    props: usual,
    toFix: (u, saved) => (saved?.finished ? scenesLeft(saved, u.dark?.list || []).length : 0),
  },
  // Move the World (Science 6.3): drill to the mantle, put the southern lands back together, catch
  // India, find out which cities move apart, then a time machine. The unit's `move`, like `scenes`.
  MoveTheWorld: {
    nativeMax: 100,
    finishes: true,
    component: task('Scenes'),
    pool: (u) => u.move,
    props: usual,
    toFix: (u, saved) => (saved?.finished ? scenesLeft(saved, u.move?.list || []).length : 0),
  },
  // Who Goes Dark? (Science 6.5): a toy Earth with hens, Bruno and Mr Bowen on its edge. Move the Moon,
  // press Sun on, and its shadow falls on somebody; then a red Moon, Bruno's evening, a year of
  // eclipses and a studio. The unit's `dark65`, like `scenes`.
  WhoGoesDark: {
    nativeMax: 100,
    finishes: true,
    component: task('Scenes'),
    pool: (u) => u.dark65,
    props: usual,
    toFix: (u, saved) => (saved?.finished ? scenesLeft(saved, u.dark65?.list || []).length : 0),
  },
  // Build a Planet (Science 6.4): a block of land between two plates and three buttons, Together,
  // Apart and Past. Make what a card shows, choose the plates, put a shell on a mountain, read a map
  // of five plates, then a planet of one's own. The unit's `planet`, like `scenes`.
  BuildAPlanet: {
    nativeMax: 100,
    finishes: true,
    component: task('Scenes'),
    pool: (u) => u.planet,
    props: usual,
    toFix: (u, saved) => (saved?.finished ? scenesLeft(saved, u.planet?.list || []).length : 0),
  },
  // The Drone Show (Maths 9.3): every drone does the rule to its own number and flies to that height.
  // Tap the drone for a ring, the rule for a line of light, the drones that go under the water, the
  // number where two rules meet, then a studio. The unit's `show`, like `scenes`.
  DroneShow: {
    nativeMax: 100,
    finishes: true,
    component: task('Scenes'),
    pool: (u) => u.show,
    props: usual,
    toFix: (u, saved) => (saved?.finished ? scenesLeft(saved, u.show?.list || []).length : 0),
  },
  // Make the Beat (Maths 9.1): a drum machine played by sequences. Tap a rule's beats, mend a
  // rhythm, copy three tunes, find where two rules meet, then a studio. The unit's `beat`, like `scenes`.
  MakeTheBeat: {
    nativeMax: 100,
    finishes: true,
    component: task('Scenes'),
    pool: (u) => u.beat,
    props: usual,
    toFix: (u, saved) => (saved?.finished ? scenesLeft(saved, u.beat?.list || []).length : 0),
  },
  // Light the River (Maths 9.2): paper lanterns on the water, in patterns that grow by their rule. Put the
  // new ones in, find the wrong one, send the boat with the right number, then a studio. The unit's `river`.
  LightTheRiver: {
    nativeMax: 100,
    finishes: true,
    component: task('Scenes'),
    pool: (u) => u.river,
    props: usual,
    toFix: (u, saved) => (saved?.finished ? scenesLeft(saved, u.river?.list || []).length : 0),
  },
  TideLab: {
    nativeMax: 10,
    component: task('TideLab'),
    pool: (u) => u.tideLab,
    props: usual,
  },
  // Maths 5.3: measure angles with a protractor the student places.
  Protractor: {
    nativeMax: 10,
    component: ours(() => import('./tasks/ProtractorTask.jsx')),
    pool: (u) => u.protractor,
    props: usual,
  },
  // Maths 5.3: a quadrilateral from a sketch, its fourth angle, the 360° check, then on paper.
  QuadCheck: {
    nativeMax: 10,
    component: task('ZeroLine'),
    pool: (u) => u.quads,
    props: usual,
  },
  // Bus stop (short) division (the Dashboard's Year 7 Maths 3.2 task, brought over 20
  // November 2026 and redesigned the same day): Maths 7.1's fractions as decimals, the
  // whole bus stop open from the first problem, help only on request or after a mistake.
  BusStop: {
    nativeMax: 10,
    component: task('ShortDivision'),
    pool: (u) => u.shortDiv,
    props: usual,
  },
  // Maths 7.2: adding fractions on bars. One screen, two pools: the same denominator
  // (add, then finish), and different denominators (find the LCM, change both, add, finish).
  SameDenominator: {
    nativeMax: 10,
    component: task('MakeThemMatch'),
    pool: (u) => u.same,
    props: usual,
  },
  MakeThemMatch: {
    nativeMax: 10,
    component: task('MakeThemMatch'),
    pool: (u) => u.match,
    props: usual,
  },
  // Maths 7.3 (30 November 2026): one screen, src/tasks/CrossCancel.jsx. Cross-cancel runs
  // the stages every time; Multiply asks for the answer alone and opens them on a slip.
  CrossCancel: {
    nativeMax: 10,
    component: task('CrossCancel'),
    pool: (u) => u.cancel,
    props: usual,
  },
  MultiplyFractions: {
    nativeMax: 10,
    component: task('CrossCancel'),
    pool: (u) => u.multiply,
    props: usual,
  },
  // Upper Secondary English: choose the right form inside a short passage.
  GrammarEdit: {
    nativeMax: 20,
    component: task('GrammarEdit'),
    pool: (u) => ({ exercises: u.grammarEdit || [] }),
    props: ({ pool, saved, onComplete, onQuit }) => ({ pool, savedData: saved || {}, onComplete, onQuit }),
  },
  // Upper Secondary English: type a new, correct version of a faulty sentence (a splice, a
  // run-on, a fragment, a missing verb). The checker is rules, not AI: app/tasks/rewrite.js.
  Rewrite: {
    nativeMax: 10,
    component: ours(() => import('./tasks/RewriteTask.jsx')),
    pool: (u) => u.rewrite || [],
    props: ({ pool, saved, onComplete, onProgress, onQuit }) => ({ pool, savedData: saved || {}, onComplete, onProgress, onQuit }),
  },
  // Upper Secondary Maths (21 November 2026): the Dashboard's Balance task. Solve an
  // equation on a beam, one move done to both sides at a time; the written working
  // builds up beside it. The unit's `balance`: [{ id, equation, prompt?, tidy? }].
  Balance: {
    nativeMax: 10,
    component: task('EquationBalance'),
    pool: (u) => u.balance || [],
    props: usual,
  },
  // Upper Secondary Maths 2 (22 November 2026): the Dashboard's Isolate It. Make a letter
  // the subject of a formula on a beam, one move done to both sides at a time, with the
  // lesson's notebook working underneath. The unit's `isolate`: [{ id, formula, for, tex?, prompt? }].
  IsolateIt: {
    nativeMax: 10,
    component: task('IsolateIt'),
    pool: (u) => u.isolate || [],
    props: usual,
  },
  // Year 12 Maths 1 (27 November 2026): the Dashboard's Log Simplifier (Additional Maths
  // 5A), in English and Hebrew. The laws of logs one move at a time on a ladder of levels;
  // every answer derived by utils/logs.js. The unit's `logSimplify`: { title, levels, items }.
  LogSimplify: {
    nativeMax: 10,
    component: task('LogSimplify'),
    pool: (u) => u.logSimplify,
    props: usual,
  },
  // Year 12 Maths 2 (30 November 2026): the Dashboard's Exp Lab (Additional Maths 5B), in
  // English and Hebrew, as two tasks on one screen. Take Logs: a^(px+q) = b, two bases,
  // e^(…) = k, ln(…) = k. Hidden Quadratic: substitute y = aˣ, keep or reject each y, back
  // to x. Every answer, and each item's Calculator / No calculator badge, derived by
  // utils/expEquations.js. The unit's `takeLogs` / `hiddenQuad`: { title, levels, items }.
  TakeLogs: {
    nativeMax: 10,
    component: task('ExpLab'),
    pool: (u) => u.takeLogs,
    props: (args) => ({ ...usual(args), mode: 'logs' }),
  },
  HiddenQuad: {
    nativeMax: 10,
    component: task('ExpLab'),
    pool: (u) => u.hiddenQuad,
    props: (args) => ({ ...usual(args), mode: 'quad' }),
  },
  // Year 12 Maths 3 (3 December 2026): Investigate (חקירת פונקציה), the Bagrut's study of a
  // function: domain, axes, f′, f′ = 0, the sign table, max/min, the ends, f(x) = k, with a
  // sketch drawn to scale as each stage passes. English and Hebrew. Every answer derived by
  // utils/investigate.js. The unit's `investigate`: { title, levels, items }.
  Investigate: {
    nativeMax: 10,
    component: task('Investigate'),
    pool: (u) => u.investigate,
    props: usual,
  },
  // Year 12 Maths 4 (7 December 2026): Areas (שטחים), the Bagrut's area question: the
  // tangent if there is one, where the sides meet, tap the side on top, ∫ₐᵇ(top − bottom)dx,
  // an antiderivative, the exact area, with the region shaded on a to-scale sketch as each
  // stage passes. English and Hebrew. Every answer derived by utils/areas.js. The unit's
  // `areas`: { title, levels, items }.
  Areas: {
    nativeMax: 10,
    component: task('Areas'),
    pool: (u) => u.areas,
    props: usual,
  },
  // IGCSE Chemistry 6.2 (14 December 2026): the Dashboard's Equations (SYMBOL_EQ). Turn a
  // word equation into a balanced symbol equation: a formula from the bank and a number
  // in front for each slot; utils/chemFormula.js counts the atoms. Two tries, then the
  // answer is filled in (½). The unit's `symbolEq`: { title, items }.
  Equations: {
    nativeMax: 10,
    component: task('SymbolEquation'),
    pool: (u) => u.symbolEq,
    props: usual,
  },
  // IGCSE Chemistry 6.1 (14 December 2026): the Dashboard's Formulae (FORMULA_WRITE). A
  // name to a formula: the charge on each ion, then how many of each, with a live charge
  // balance. Two tries, then the answer is filled in (½). The unit's `formulaWrite`: { title, items }.
  Formulae: {
    nativeMax: 10,
    component: task('FormulaWrite'),
    pool: (u) => u.formulaWrite,
    props: usual,
  },
  // IGCSE Chemistry 6.2: the Dashboard's Spectator Strike (IONIC_EQ). The book's three
  // steps for an ionic equation (split into ions, strike out the spectators, what is left)
  // and the kind of reaction it shows; utils/ionicEquation.js derives every ion. The
  // unit's `ionicEq`: { title, items }.
  SpectatorStrike: {
    nativeMax: 10,
    component: task('SpectatorStrike'),
    pool: (u) => u.ionicEq,
    props: usual,
  },
  // Upper Secondary English: find the mistakes in a passage and type the fixes. It is
  // handed the task's XP to show the running total (full XP at 3/4 of the mistakes).
  FindFix: {
    nativeMax: 10,
    component: task('Proofread'),
    pool: (u) => u.proofread || [],
    props: (args) => ({ ...usual(args), xp: args.xp }),
  },
  // Upper Secondary English, from Unit 2 (Bowen, 21 November 2026): a short non-fiction
  // passage with questions on its meaning, its words and how it is built, on the quiz
  // screen. The unit's `reading` is shaped like its `assessment`; `timeLimit: 0` is untimed.
  Reading: {
    nativeMax: 20,
    component: task('Assessment'),
    pool: () => [],
    props: ({ unit, onComplete, onQuit }) => ({
      unit: { ...unit, assessment: unit.reading, passages: [] }, onComplete, onQuit, bilingual: true,
      labels: {
        mode: 'Reading',
        ready: 'Read, then answer',
        blurb: 'The passage stays on the screen beside each question. Read it once all the way through before you start.',
        start: 'Start',
        leave: 'Leave the reading? Your answers will not be saved.',
      },
    }),
  },
}
