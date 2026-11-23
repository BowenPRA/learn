# Plan: "Fix your writing", a task on each marked essay

Written 23 Nov 2026 for another Claude session to build. Bowen asked for a task where three
students fix their essays: "We have the transcribed essays. Identify key mistakes and have them
fix it. Make this into a task that we will use for essays going forward."

This file holds no student names or writing, because the repo is public. Which students, and
their mistakes (already chosen and checked), are outside the repo in
`C:\Users\sbowe\Downloads\paper-essays\fix-items.json`. Student data reaches the portal only
through the database.

## Read first

- `CLAUDE.md`, `docs/FEATURES.md`, `docs/THE-CURRENT.md`, and the "Timed writing and My
  Writing" section of `unit/README.md`.
- How a paper essay is stored: `supabase/learn-paper-writing.sql` and the comment at the top
  of `src/lib/essays.js` (`PAPER_TASK`, `paperScore`). A paper essay is a `learn_essays` row
  with `task_id = 'paper'`. Its mark out of 100 is in `flags.paper.score`, and its `problems`
  list holds the quoted sentences to fix.
- The checker to reuse: `unit/app/tasks/rewrite.js`. `checkRewrite(item, typed)` judges one
  answer and `checkRewriteItems(items)` checks a list of items. It is "Fix it your way" in
  every Upper Secondary English unit (`unit/app/tasks/RewriteTask.jsx`, items in
  `unit/src/data/UPPER_ENG/U01/data.js` under `rewrite`). It uses no AI.
- What the student sees today: `unit/app/writing/PaperEssay.jsx` (`PaperCard`, and
  `studentView`), `MyWriting.jsx`, and `WritingTask.jsx` (the "Your writing on paper"
  section).
- The online essays' own correction step, `RevisionWorkshop.jsx`, is a different, older
  design: the student copies a given correction. This task asks the student to choose their
  own fix, like Fix it your way.

**Another session may be changing the same screens.** "Polish the Upper Secondary English
writing UI" is reworking My Writing, the unit's Timed writing task and the home page, and may
add a Writing tab. Before you start, run `git log` and `git status`, and read what it changed.
Put the entry points below into whatever screens exist by then. Touch only your own lines.

## What the student does

1. On a marked essay, they see **Fix your writing · 0 of 8** under the mark: in the essay
   view, on the essay's card on the unit's Timed writing task, and in My Writing.
2. They open a screen at `/unit/#/writing/<essay id>/fix` that shows one mistake at a time:
   - **Your sentence:** their own words (`original`), quoted, in a muted style.
   - **What is wrong:** the label (Comma splice, Run-on, Fragment, Past tense, Missing verb)
     and, for exact items, the item's `note`.
   - **A box, already filled in with `given`:** the same sentence with every other mistake
     already corrected, so only this one is left. A line above the box says so: "We fixed
     the other mistakes in this sentence. Fix where it should end."
   - **Check:** `checkRewrite(item, typed)`.
     - Right: "Right. You used a full stop." (from `fixName`), then "Another way:" followed by
       `also`, so they see a second correct fix.
     - Wrong: the checker's hint. After three wrong tries, offer "Show me", which shows the
       `model` answer. The student then types it themselves to move on, as the Revision
       workshop does.
3. A `write` item is a text box with `ask` above it and a word count. It is done once it
   reaches `minWords`; nothing marks it, and the teacher reads it. For example, "Your essay
   stopped before paragraph 3. Write it now."
4. At the end they see "You fixed 7 of 8" and the list of their fixed sentences, each under
   its original. Progress is saved after every check, so they can stop and come back.

The look matches Fix it your way. Reuse its pieces from `RewriteTask.jsx` wherever you can.
The track is English only and has no Vietnamese text.

## What the teacher sees

- In the class reader (`unit/app/writing/ClassReader.jsx`, paper essays): "Fix your writing:
  5 of 8 done", and for each item the original, the student's answer, whether it was right,
  and how many tries it took. The `write` answers appear in full.
- On the class page's "On paper" column: a small tick on the cell when every item is done.

## Data

- **The items:** `flags.paper.fixes = { items: [...], setBy, setAt }`. They're added in the SQL
  editor, as the marks are. An item is a Fix it your way item (`id`, `label`, `given`, `a`,
  `b`, `fanboys`, `weak`, `subs`, `allow`, `accept`, `model`, `also`, or `kind: 'exact'` with
  `right`, `accept`, `hint`, `note`) plus:
  - `original`: the student's own words.
  - `para`: the paragraph it comes from.
  - `kind: 'write'`, with `ask` and `minWords`.
- **The student's progress:** in the essay's `revision` column, which exists and is unused on
  paper essays: `{ answers: { [itemId]: { text, ok, tries, fix, shown } }, fixed, total,
  done, at }`.
- **New SQL**, `supabase/learn-essay-fixes.sql`, which Bowen runs himself: put it on his
  clipboard. The Supabase account in the built-in browser can't reach the project.
  - It adds `learn_essay_fix(p_id uuid, p_progress jsonb)`, security definer. Only the essay's
    own student can call it, only on a `task_id = 'paper'` essay that has `flags.paper.fixes`,
    and with a size limit. It writes only `revision` and `updated_at`, never the mark or the
    flags. Grant it to authenticated.
  - Add tests to `tests/essays.test.mjs`, using PGlite as the other tests there do: the owner
    saves, another student and a teacher can't, and an online essay can't be changed this
    way.
- **Client:** add `saveFixes(id, progress)` to `src/lib/essays.js`, with demo mode keeping it
  in the browser like `saveRevision`. Also add a `fixesOf(e)` helper that returns
  `{ items, answers, fixed, total, done }`.

## Choosing the key mistakes: the method for every essay from now on

When a paper essay is marked, the person marking it, whether Claude or Bowen, also writes its
`fixes`. Use 5 to 8 items:

1. **Sentence boundaries first**, since they're the unit's focus. Make one item for each
   comma splice, run-on or fragment, taking the clearest ones and spreading them across the
   paragraphs, up to 5 or 6. A long run-on becomes one item per join: two ideas, `a` and `b`.
2. **The student's most repeated grammar pattern**, such as past tense, a missing verb or a
   missing subject: 1 or 2 `exact` items, each with `hint` and `note`.
3. **An unfinished essay** gets one `write` item that asks for the missing part.
4. **`given`** is the student's sentence with every other mistake corrected. Keep their
   ideas and their words wherever you can, and never add an idea they didn't write. `a` and
   `b` must appear in `given` exactly as written.
5. **The joining words must fit the meaning.** Put the fitting ones in `fanboys` and `subs`.
   Put "and" in `weak` when a better word exists. Give `exact` items an `accept` list of every
   other correct answer.
6. **Check before loading.** Every item must pass `checkRewriteItems`, every `model` and
   `also` must pass `checkRewrite`, and every `given` must fail it.
   `C:\Users\sbowe\Downloads\paper-essays\check-fix-items.mjs` does this: run it with `node`
   from the repo folder. It imports `unit/app/tasks/rewrite.js` and runs those three checks on
   each item in `fix-items.json`.
7. Load the items with SQL that Bowen runs:
   `update learn_essays set flags = jsonb_set(flags, '{paper,fixes}', $t$…$t$::jsonb) where id = '<essay id>' and task_id = 'paper';`

Online essays already get a correction step from the AI report (the Revision workshop). Using
this task for them too is a later step and is not part of this build.

## This first batch

`C:\Users\sbowe\Downloads\paper-essays\fix-items.json` holds 8 items for each of the three
students, with their essay ids. `fix-items-to-check.md` beside it is the same list to read:
what each student wrote, the sentence they fix, and one right answer. Bowen should read it once
before loading.

All three lists follow the method above: sentence boundaries first, then each student's
repeated grammar pattern, and a `write` item for the one unfinished essay. On 23 Nov all 23
checkable items passed `checkRewriteItems`, with each `model` and `also` right and each
`given` wrong.

## Build order

1. **SQL file and tests.** Hand the SQL to Bowen.
2. **`essays.js` helpers**, and demo items: give the demo student's paper essay
   (`demoPaperEssay` in `essays.js`) three made-up items, so the whole task can be walked in
   `?demo`.
3. **The fix screen and the route.**
4. **Entry points** on the essay view, the cards and My Writing, plus the teacher's view.
5. **Checks:** lint, `node --test tests/essays.test.mjs`, `npm run build`,
   `npm run check:features`. Walk the demo as a student (all three item kinds: right, wrong,
   Show me, come back later) and as a teacher. Update `docs/FEATURES.md` and `unit/README.md`.
6. **Show Bowen**, then commit and deploy **only when he asks**. Commit only your own files.
   Deploy from a clean worktree (`docs/TRAPS.md`, "Deploy"). Order: he runs the function
   SQL, then the items SQL, then you deploy. Check on the live site that the three students'
   essays show the task. You can't sign in as a student, so check from Bowen's teacher view
   and in demo.

## Questions for Bowen before building (my recommendation first)

1. **Should fixing earn XP?** Recommended: 5 XP for finishing, as its own line under the
   unit, without touching the unit's finish rule. The alternative is no XP.
2. **Does an unfinished fix task show as "Not finished"** in My Writing and on the home card?
   Recommended: yes, until every item is done.
3. **Does fixing change the mark out of 100?** Recommended: no. The mark stays, and the
   teacher sees the fixes next to it.
4. **"Show me" after three wrong tries:** keep it? Recommended: yes. The student still has to
   type the answer.
