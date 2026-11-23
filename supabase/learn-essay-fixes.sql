-- PRA Learn: "Fix your writing", the task on a marked piece of writing done on paper
-- (docs/FIX-YOUR-WRITING-PLAN.md, unit/app/writing/FixWriting.jsx). Run in The Current's
-- Supabase project (SQL editor), after supabase/learn-essays.sql and
-- supabase/learn-paper-writing.sql. Safe to run again.
--
-- The items are set by staff in the SQL editor, as the mark is, in the paper piece's flags:
--
--   update learn_essays set flags = jsonb_set(flags, '{paper,fixes}', $t${ "items": [...], "setBy": "Mr. Bowen", "setAt": "2026-11-23" }$t$::jsonb)
--   where id = '<essay id>' and task_id = 'paper';
--
-- The student's answers go in the row's `revision` column, unused on paper pieces:
--   { answers: { <item id>: { text, ok, tries, fix, shown } }, fixed, done, total, at }
-- and only through learn_essay_fix below: the student whose piece it is, only on a paper
-- piece that has items to fix. It never changes the mark, the flags or the text.

create or replace function learn_essay_fix(p_id uuid, p_progress jsonb)
returns learn_essays
language plpgsql security definer set search_path = public as $$
declare
  me uuid := learn_me();
  r learn_essays;
begin
  if me is null then raise exception 'Only the student who wrote it can fix it.'; end if;
  if p_progress is null or jsonb_typeof(p_progress) <> 'object' then raise exception 'Nothing to save.'; end if;
  if length(p_progress::text) > 40000 then raise exception 'That is too long to save.'; end if;
  update learn_essays set revision = p_progress, updated_at = now()
  where id = p_id and student_id = me and task_id = 'paper'
    and jsonb_typeof(flags #> '{paper,fixes,items}') = 'array'
  returning * into r;
  if not found then raise exception 'That piece of writing has nothing to fix.'; end if;
  return r;
end $$;

revoke all on function learn_essay_fix(uuid, jsonb) from public, anon;
grant execute on function learn_essay_fix(uuid, jsonb) to authenticated;

notify pgrst, 'reload schema';
