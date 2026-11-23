-- PRA Learn: timed writing done on paper (the printed sheet, handouts/upper-english-timed-writing/),
-- photographed and typed up by staff. Run in The Current's Supabase project (SQL editor), after
-- supabase/learn-essays.sql. Safe to run again.
--
-- A paper piece is a learn_essays row with task_id 'paper', never the unit's own writing task,
-- so it never hides the student's online piece and never shows on their Timed writing screen
-- as unfinished. It is added by staff in the SQL editor:
--
--   task_id 'paper', status 'submitted' (the AI does not mark it; the teacher's mark counts),
--   body    the transcript, every mistake kept, paragraphs split by a blank line,
--   plan    the plan box on the front, { p1, p2, p3 },
--   flags   { paper: { photos: ['<essay id>/front.jpg', '<essay id>/back.jpg'], nameOnSheet, note } }
--
-- The photos live in the private bucket below, one folder per essay id. Staff who teach the
-- essay's class, and the operator, add and open them; the student opens their own (shown with
-- the mark in My Writing and on the unit's Timed writing task).

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('learn-essay-photos', 'learn-essay-photos', false, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

-- A folder is a paper essay's id: the staff of that essay's class may change it, and they and
-- the student whose essay it is may read it.
create or replace function learn_can_change_essay_folder(p_folder text) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select learn_can_teach(e.class_key) or learn_is_operator()
                     from learn_essays e where e.id::text = p_folder and e.task_id = 'paper'), false)
$$;
revoke all on function learn_can_change_essay_folder(text) from public, anon;
grant execute on function learn_can_change_essay_folder(text) to authenticated, service_role;

create or replace function learn_can_see_essay_folder(p_folder text) returns boolean
language sql stable security definer set search_path = public as $$
  select learn_can_change_essay_folder(p_folder)
      or coalesce((select e.student_id = learn_me()
                     from learn_essays e where e.id::text = p_folder and e.task_id = 'paper'), false)
$$;
revoke all on function learn_can_see_essay_folder(text) from public, anon;
grant execute on function learn_can_see_essay_folder(text) to authenticated, service_role;

drop policy if exists learn_essay_photos_read on storage.objects;
create policy learn_essay_photos_read on storage.objects for select to authenticated
  using (bucket_id = 'learn-essay-photos' and learn_can_see_essay_folder((storage.foldername(name))[1]));
drop policy if exists learn_essay_photos_add on storage.objects;
create policy learn_essay_photos_add on storage.objects for insert to authenticated
  with check (bucket_id = 'learn-essay-photos' and learn_can_change_essay_folder((storage.foldername(name))[1]));
drop policy if exists learn_essay_photos_change on storage.objects;
create policy learn_essay_photos_change on storage.objects for update to authenticated
  using (bucket_id = 'learn-essay-photos' and learn_can_change_essay_folder((storage.foldername(name))[1]))
  with check (bucket_id = 'learn-essay-photos' and learn_can_change_essay_folder((storage.foldername(name))[1]));
drop policy if exists learn_essay_photos_remove on storage.objects;
create policy learn_essay_photos_remove on storage.objects for delete to authenticated
  using (bucket_id = 'learn-essay-photos' and learn_can_change_essay_folder((storage.foldername(name))[1]));

notify pgrst, 'reload schema';
