-- PRA Learn tutoring: a tutor's own students outside PRA's classes, with logins and the
-- courses the tutor gives them (Bowen, 3 December 2026: "my side classes where I can make
-- student accounts and give them courses that I can assign ... not visible by anyone
-- other than me"). Run in The Current's Supabase project (SQL editor), after
-- supabase/learn-schema.sql. Safe to run again.
--
-- Nothing here touches The Current's adm_* tables. A tutoring student is not a PRA
-- student: no adm_students row, no learn_accounts row. Their login is an ordinary
-- PRA Learn student login (role 'student', <name>@learn.pra.edu.vn), so The Current's
-- staff checks never pass for it (current-hardening.sql), and because it has no
-- learn_accounts row, learn_me() is null for it: no class's packs, units, writing or
-- arcade. It reaches only its own row here and the courses its tutor ticked.
--
--   learn_tutors          who may tutor: an email a row. Added by hand in the SQL editor,
--                         so no address is written in this public repo.
--   learn_tutees          a tutor's students: name, login name, courses ('ADD_MATH')
--   learn_tutee_progress  their unit progress, task by task, as learn_unit_progress
--
-- Who sees what: a tutor sees only their own students and their progress. Office, head
-- teachers and every other teacher see nothing (there is no office rule here on purpose).
-- A tutoring student reads their own row and progress, and saves only through
-- learn_tutee_save, only for a course they were given. Logins are made, reset, blocked
-- and removed by the learn-tutoring Edge Function (service role), which asks
-- learn_owns_tutee as the caller first.

-- ================================================================
-- 1. The tables
-- ================================================================

create table if not exists learn_tutors (
  email text primary key,                        -- the tutor's PRA staff login, lower-case
  added_at timestamptz not null default now()
);
alter table learn_tutors drop constraint if exists learn_tutors_email_check;
alter table learn_tutors add constraint learn_tutors_email_check
  check (email = lower(trim(email)) and email like '%_@_%' and email not like '%@learn.pra.edu.vn');

-- A course is a units track: 'ADD_MATH'.
create or replace function learn_courses_ok(p text[]) returns boolean
language sql immutable as $$
  select cardinality(coalesce(p, '{}')) <= 20
     and coalesce((select bool_and(c ~ '^[A-Z][A-Z0-9_]{1,30}$') from unnest(p) c), true)
$$;

create table if not exists learn_tutees (
  id uuid primary key default gen_random_uuid(),
  tutor_email text not null references learn_tutors(email) on delete cascade,
  name text not null,                            -- what the child sees and the card prints
  username text unique,                          -- the login name, once a login is made
  user_id uuid unique,                           -- auth.users.id, once a login is made
  courses text[] not null default '{}',          -- units tracks: 'ADD_MATH'
  active boolean not null default true,          -- false = login blocked
  created_at timestamptz not null default now(),
  pin_set_at timestamptz,
  updated_at timestamptz
);
alter table learn_tutees drop constraint if exists learn_tutees_name_check;
alter table learn_tutees add constraint learn_tutees_name_check check (length(trim(name)) between 1 and 40);
alter table learn_tutees drop constraint if exists learn_tutees_username_check;
alter table learn_tutees add constraint learn_tutees_username_check check (username ~ '^[a-z0-9]{2,20}$');
alter table learn_tutees drop constraint if exists learn_tutees_courses_check;
alter table learn_tutees add constraint learn_tutees_courses_check check (learn_courses_ok(courses));
create index if not exists learn_tutees_tutor on learn_tutees (tutor_email);
do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'learn_tutees_user_fk') then
    alter table learn_tutees add constraint learn_tutees_user_fk foreign key (user_id)
      references auth.users(id) on delete set null deferrable initially immediate;
  end if;
end $$;

create table if not exists learn_tutee_progress (
  tutee_id uuid not null references learn_tutees(id) on delete cascade,
  unit_key text not null,                        -- '<TRACK>/<UNIT>', e.g. 'ADD_MATH/U01'
  part text not null,                            -- the task's id, e.g. 'lesson', 'quiz'
  best numeric(5, 4) not null default 0 check (best between 0 and 1),
  last numeric(5, 4) check (last between 0 and 1),
  runs integer not null default 0,               -- finished runs
  saved jsonb,                                   -- the task's own resume blob
  started_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (tutee_id, unit_key, part)
);
alter table learn_tutee_progress drop constraint if exists learn_tutee_progress_key_check;
alter table learn_tutee_progress add constraint learn_tutee_progress_key_check
  check (unit_key ~ '^[A-Z0-9_]+/[A-Za-z0-9_]+$' and part ~ '^[a-z][a-z0-9_]{0,39}$');

-- ================================================================
-- 2. Who is who
-- ================================================================

-- The signed-in staff login is on the tutors list.
create or replace function learn_is_tutor() returns boolean
language sql stable security definer set search_path = public as $$
  select learn_staff_login() and exists (select 1 from learn_tutors t where t.email = adm_email())
$$;

-- The signed-in tutor owns this tutoring student.
create or replace function learn_owns_tutee(p_tutee uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select learn_is_tutor() and exists (select 1 from learn_tutees e where e.id = p_tutee and e.tutor_email = adm_email())
$$;

-- The tutoring student signed in, while their login is active. Null for anyone else.
create or replace function learn_me_tutee() returns uuid
language sql stable security definer set search_path = public as $$
  select e.id from learn_tutees e
   where e.user_id = auth.uid() and e.active
     and coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'student'
$$;

-- ================================================================
-- 3. What the portal asks for
-- ================================================================

-- The signed-in tutoring student: { tutee_id, name, username, courses }. Null for anyone else.
create or replace function learn_tutee_me() returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('tutee_id', e.id, 'name', e.name, 'username', e.username, 'courses', to_jsonb(e.courses))
    from learn_tutees e where e.id = learn_me_tutee()
$$;

-- Save one task for the signed-in tutoring student, only in a course they were given.
-- Anyone else gets null (a tutor previewing a unit saves nothing).
create or replace function learn_tutee_save(
  p_unit text, p_part text, p_score numeric, p_finished boolean, p_saved jsonb)
returns learn_tutee_progress
language plpgsql security definer set search_path = public as $$
declare
  me uuid := learn_me_tutee();
  sc numeric := case when p_score is null then null else greatest(0, least(1, p_score)) end;
  r learn_tutee_progress;
begin
  if me is null then return null; end if;
  if p_unit is null or p_unit !~ '^[A-Z0-9_]+/[A-Za-z0-9_]+$' then raise exception 'Not a unit: %', p_unit; end if;
  if p_part is null or p_part !~ '^[a-z][a-z0-9_]{0,39}$' then raise exception 'Not a task: %', p_part; end if;
  if not exists (select 1 from learn_tutees e where e.id = me and split_part(p_unit, '/', 1) = any(e.courses)) then
    raise exception 'This course is not one of yours.';
  end if;
  if p_saved is not null and length(p_saved::text) > 200000 then raise exception 'Saved work is too large.'; end if;
  insert into learn_tutee_progress as u (tutee_id, unit_key, part, best, last, runs, saved)
  values (me, p_unit, p_part, coalesce(sc, 0), sc, case when p_finished then 1 else 0 end, p_saved)
  on conflict (tutee_id, unit_key, part) do update set
    best = greatest(u.best, coalesce(excluded.last, u.best)),
    last = coalesce(excluded.last, u.last),
    runs = u.runs + case when p_finished then 1 else 0 end,
    saved = coalesce(p_saved, u.saved),
    updated_at = now()
  returning * into r;
  return r;
end $$;

-- The tutor's students, oldest first, with their login and when they last signed in.
-- Null for anyone who is not a tutor.
create or replace function learn_my_tutees() returns jsonb
language sql stable security definer set search_path = public as $$
  select case when learn_is_tutor() then coalesce((
    select jsonb_agg(jsonb_build_object(
             'id', e.id, 'name', e.name, 'username', e.username, 'courses', to_jsonb(e.courses),
             'login', case when e.user_id is null then 'none' when e.active then 'on' else 'off' end,
             'last_seen', u.last_sign_in_at, 'created_at', e.created_at)
           order by e.created_at, e.name)
      from learn_tutees e left join auth.users u on u.id = e.user_id
     where e.tutor_email = adm_email()), '[]'::jsonb) end
$$;

-- Add a student to the signed-in tutor's list. Returns the new id.
create or replace function learn_tutee_add(p_name text) returns uuid
language plpgsql security definer set search_path = public as $$
declare
  id uuid;
begin
  if not learn_is_tutor() then raise exception 'Only a tutor can add tutoring students.'; end if;
  if length(trim(coalesce(p_name, ''))) not between 1 and 40 then raise exception 'Give a name of 1 to 40 letters.'; end if;
  insert into learn_tutees (tutor_email, name) values (adm_email(), trim(p_name)) returning learn_tutees.id into id;
  return id;
end $$;

-- Rename a student or change their courses (null leaves that one as it is).
create or replace function learn_tutee_update(p_tutee uuid, p_name text default null, p_courses text[] default null)
returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  e learn_tutees;
begin
  if not learn_owns_tutee(p_tutee) then raise exception 'This is not one of your tutoring students.'; end if;
  if p_name is not null and length(trim(p_name)) not between 1 and 40 then raise exception 'Give a name of 1 to 40 letters.'; end if;
  if p_courses is not null and not learn_courses_ok(p_courses) then raise exception 'Not a course list.'; end if;
  update learn_tutees set
    name = coalesce(trim(p_name), name),
    courses = case when p_courses is null then courses
                   else coalesce((select array_agg(distinct c order by c) from unnest(p_courses) c), '{}') end,
    updated_at = now()
  where id = p_tutee
  returning * into e;
  return jsonb_build_object('id', e.id, 'name', e.name, 'courses', to_jsonb(e.courses));
end $$;

-- The tutor's students' unit progress (row level security would give the same rows;
-- this is one call for the tutoring page). Null for anyone who is not a tutor.
create or replace function learn_tutees_progress() returns jsonb
language sql stable security definer set search_path = public as $$
  select case when learn_is_tutor() then coalesce((
    select jsonb_agg(jsonb_build_object('tutee_id', g.tutee_id, 'unit_key', g.unit_key, 'part', g.part,
                                        'best', g.best, 'last', g.last, 'runs', g.runs, 'updated_at', g.updated_at))
      from learn_tutee_progress g join learn_tutees e on e.id = g.tutee_id
     where e.tutor_email = adm_email()), '[]'::jsonb) end
$$;

-- For the learn-tutoring function (service role only): sign a tutoring login out on
-- every device, as learn_end_sessions does for a PRA student's.
create or replace function learn_tutee_end_sessions(p_user uuid) returns integer
language plpgsql volatile security definer set search_path = '' as $$
declare
  n integer := 0;
begin
  if p_user is null or not exists (select 1 from public.learn_tutees e where e.user_id = p_user) then
    raise exception 'Only a tutoring login can be signed out here.';
  end if;
  if to_regclass('auth.refresh_tokens') is not null then
    execute 'delete from auth.refresh_tokens where user_id = $1' using p_user::text;
  end if;
  if to_regclass('auth.sessions') is not null then
    execute 'delete from auth.sessions where user_id = $1' using p_user;
    get diagnostics n = row_count;
  end if;
  return n;
end $$;

-- ================================================================
-- 4. Row level security and grants
-- ================================================================

alter table learn_tutors enable row level security;
alter table learn_tutees enable row level security;
alter table learn_tutee_progress enable row level security;

revoke all on learn_tutors, learn_tutees, learn_tutee_progress from public, anon, authenticated;
grant select on learn_tutors, learn_tutees, learn_tutee_progress to authenticated;
grant all on learn_tutors, learn_tutees, learn_tutee_progress to service_role;

-- Nobody writes these tables directly but the service role; everything else goes
-- through the functions above.
drop policy if exists own_read on learn_tutors;
create policy own_read on learn_tutors for select to authenticated
  using (learn_staff_login() and email = adm_email());

drop policy if exists own_read on learn_tutees;
create policy own_read on learn_tutees for select to authenticated
  using (user_id = auth.uid() and coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'student');
drop policy if exists tutor_read on learn_tutees;
create policy tutor_read on learn_tutees for select to authenticated
  using (learn_is_tutor() and tutor_email = adm_email());

drop policy if exists own_read on learn_tutee_progress;
create policy own_read on learn_tutee_progress for select to authenticated
  using (tutee_id = learn_me_tutee());
drop policy if exists tutor_read on learn_tutee_progress;
create policy tutor_read on learn_tutee_progress for select to authenticated
  using (learn_owns_tutee(tutee_id));

do $$
declare
  f text;
begin
  foreach f in array array[
    'learn_is_tutor()', 'learn_owns_tutee(uuid)', 'learn_me_tutee()', 'learn_tutee_me()',
    'learn_tutee_save(text, text, numeric, boolean, jsonb)', 'learn_my_tutees()', 'learn_tutee_add(text)',
    'learn_tutee_update(uuid, text, text[])', 'learn_tutees_progress()'
  ] loop
    execute format('revoke all on function %s from public, anon', f);
    execute format('grant execute on function %s to authenticated, service_role', f);
  end loop;
end $$;
revoke all on function learn_tutee_end_sessions(uuid) from public, anon, authenticated;
grant execute on function learn_tutee_end_sessions(uuid) to service_role;

notify pgrst, 'reload schema';

-- ================================================================
-- 5. The test (everything it adds is undone: the block ends by raising, and the
--    exception handler swallows only that one message)
-- ================================================================
-- A made-up tutor with one student, a made-up PRA teacher and office login. Then:
-- the tutor sees their student; office and the teacher see nothing; the student
-- reads their own row, saves in their course and not in another; a PRA student
-- login is not a tutoring student.
do $$
declare
  tutor text := 'selftest-tutor@pra-selftest.invalid';
  te uuid;
  tu uuid := gen_random_uuid();
  n integer;
  r learn_tutee_progress;
  refused boolean;
begin
  begin
    insert into learn_tutors (email) values (tutor);
    insert into learn_tutees (tutor_email, name, courses) values (tutor, 'Selftest', array['SELFTEST_A']) returning id into te;
    execute 'set constraints learn_tutees_user_fk deferred';
    update learn_tutees set user_id = tu, username = 'selftesttu01' where id = te;

    -- The tutor.
    perform set_config('request.jwt.claims', json_build_object('sub', gen_random_uuid(), 'role', 'authenticated', 'email', tutor,
      'app_metadata', json_build_object('role', 'teacher'))::text, true);
    execute 'set local role authenticated';
    select count(*) into n from learn_tutees where id = te;
    if n <> 1 or jsonb_array_length(learn_my_tutees()) < 1 then raise exception 'selftest: the tutor cannot see their student'; end if;
    execute 'reset role';

    -- Office (any office login) and a teacher who is not a tutor.
    perform set_config('request.jwt.claims', json_build_object('sub', gen_random_uuid(), 'role', 'authenticated', 'email', 'selftest-office@pra-selftest.invalid',
      'app_metadata', json_build_object('role', 'super_admin'))::text, true);
    execute 'set local role authenticated';
    select count(*) into n from learn_tutees where id = te;
    if n <> 0 or learn_my_tutees() is not null or learn_owns_tutee(te) then raise exception 'selftest: office can see a tutor''s student'; end if;
    execute 'reset role';

    -- The tutoring student.
    perform set_config('request.jwt.claims', json_build_object('sub', tu, 'role', 'authenticated', 'email', 'selftesttu01@learn.pra.edu.vn',
      'app_metadata', json_build_object('role', 'student', 'tutee_id', te))::text, true);
    execute 'set local role authenticated';
    if learn_tutee_me() ->> 'name' <> 'Selftest' then raise exception 'selftest: the student cannot read their own row'; end if;
    if learn_me() is not null then raise exception 'selftest: a tutoring student counts as a PRA student'; end if;
    r := learn_tutee_save('SELFTEST_A/U01', 'quiz', 0.5, true, null);
    if r.best <> 0.5 or r.runs <> 1 then raise exception 'selftest: progress was not saved'; end if;
    refused := false;
    begin
      perform learn_tutee_save('OTHER/U01', 'quiz', 1, true, null);
    exception when others then refused := true;
    end;
    if not refused then raise exception 'selftest: a student saved in a course they were not given'; end if;
    execute 'reset role';

    raise exception 'selftest-ok';
  exception when others then
    if sqlerrm <> 'selftest-ok' then raise; end if;
  end;
end $$;

-- The SQL editor shows the last result only.
select 'PRA Learn tutoring is set up: ' || (select count(*) from learn_tutors) || ' tutor(s), '
    || (select count(*) from learn_tutees) || ' tutoring student(s).' as result;
