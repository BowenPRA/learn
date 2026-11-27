# learn-grade-essay: the AI marker for timed writing

Marks one essay a student has handed in and writes the mark into `learn_essays` itself,
with the service role, so the browser never decides a score. Brought over from the
Dashboard's grader (`Y8Science-Backend/api/gradeEssay.js`) on 14 November 2026, with the
GED rubric replaced by a general English one.

| File | What |
|---|---|
| `index.ts` | The function: who may call it, limits, classmates' essays, the Gemini call, saving the mark |
| `rubric.js` | What the marker is told: three parts 0-4 (ideas, organisation, language), the prompt, the answer's shape |
| `marking.js` | The rules around the model, shared with the site's demo marker (`src/lib/essays.js`) and `tests/essays.test.mjs` |

`POST { "essay_id": "…" }` returns the essay row, now `marked`. Only the student who
wrote it can call it. Limits: 8 essays marked a day for each student, 4 tries for each
essay. When Gemini fails, the essay is set to `error` and the student can try again.

The rules in `marking.js`: fewer than 50 words, or half copied from the task, is not
marked; under the task's word count, ideas and organisation are at most 2; too few
paragraphs, organisation at most 2; 3 mistakes in every 100 words (or 10 in all),
language at most 2, and 6 different mistakes in every 100, at most 1. A slip made again
(the same word misspelt twice, every comma splice) is one different mistake
(`slipKey`). Each correction is kept only if its quote is really in the essay. Writing
that matches a classmate's essay on the same task by 30% or more is flagged for the
teacher; it is not capped.

What the marker is told (`rubric.js`), since 27 November 2026: the unit's guideline lines
are a plan shown to the student, not requirements. Ideas is judged on the task sentence;
grammar hints such as "use he / she + -s" never lower a mark; correct English is never a
mistake; the paragraphs asked for are a minimum. Before then, Unit 2's writers lost ideas
marks for writing a part in another tense, and a fourth paragraph was called wrong.

## Marking again

A marked essay is not marked again when its student calls. To re-mark one after the
marker changes (first done 27 November 2026), staff ask for it in the SQL editor:

```sql
update learn_essays set report = report || '{"remark": true}'
 where status = 'marked' and task_id = 'writing' and word_count >= 50 and unit_key = 'UPPER_ENG/U02';
```

and then `POST { "essay_id": "…", "again": true }` for each of those essays. No sign-in
is needed: only an essay with that request is marked, once, because the fresh report
replaces it. Students cannot write `report`, so they cannot ask. The old mark stays in
`report.previous` (total, the three parts, when, how many corrections were done); the
student's corrections start again against the new list; the unit's XP for the task only
goes up. The call answers `{ remarked, before, after }`.

## Before deploying

`supabase/learn-essays.sql` must have been run (it makes `learn_essays`).

## Deploy (Bowen)

1. Supabase dashboard > Edge Functions > Secrets: add `GEMINI_API_KEY` (the same key
   as the Y8 Science backend's on Vercel, or a new one). `GEMINI_MODEL` is optional; the
   default is `gemini-3.8-flash` (Bowen, 27 November 2026: the same price as the
   `gemini-3.6-flash` the Dashboard used, which Google now calls previous-generation).
2. Edge Functions > Deploy a new function > `learn-grade-essay`, pasting `index.ts`,
   `rubric.js` and `marking.js` (or `supabase functions deploy learn-grade-essay`).
3. **Verify JWT off**, as for `learn-accounts`: the project signs logins with ES256 keys
   and the legacy check refuses every caller. The function checks the caller itself.

Nothing is logged but the essay id and its mark.
