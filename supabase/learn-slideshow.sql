-- supabase/learn-slideshow.sql
-- Photo slideshows for the classroom TV (classroom/content/games/G08_y7-slideshow), first
-- for the Quarter 2 Showcase, Monday 14 December 2026.
--
-- The photos are children's and are not signed off for public use, so they never go in the
-- repo (it is public) or in a public bucket. They live in the private bucket below, one
-- folder per show (y7-q2/ for Year 7, Quarter 2), with a show.json beside them that orders
-- them and gives each section its title. Staff (the same people who can open a classroom
-- game) read them through signed links; office logins add, change and remove them.
--
-- Run once in the SQL editor. Safe to run again.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('learn-slideshow', 'learn-slideshow', false, 5242880, array['image/jpeg', 'image/webp', 'application/json'])
on conflict (id) do update
  set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists learn_slideshow_read on storage.objects;
create policy learn_slideshow_read on storage.objects for select to authenticated
  using (bucket_id = 'learn-slideshow' and learn_game_staff());
drop policy if exists learn_slideshow_add on storage.objects;
create policy learn_slideshow_add on storage.objects for insert to authenticated
  with check (bucket_id = 'learn-slideshow' and learn_is_office());
drop policy if exists learn_slideshow_change on storage.objects;
create policy learn_slideshow_change on storage.objects for update to authenticated
  using (bucket_id = 'learn-slideshow' and learn_is_office())
  with check (bucket_id = 'learn-slideshow' and learn_is_office());
drop policy if exists learn_slideshow_remove on storage.objects;
create policy learn_slideshow_remove on storage.objects for delete to authenticated
  using (bucket_id = 'learn-slideshow' and learn_is_office());

notify pgrst, 'reload schema';
