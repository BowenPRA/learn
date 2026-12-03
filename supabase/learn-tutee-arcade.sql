-- PRA Learn arcade for tutoring students (supabase/learn-tutoring.sql): the gold a tutoring
-- student has spent, their best score on each game level, and a leaderboard of tutoring
-- students only (Bowen, 3 December 2026: "they just go on a tutoring kids leader board").
-- PRA students' arcade (supabase/learn-arcade.sql) is not touched: no PRA student sees a
-- tutoring student on a board, and no tutoring student sees a PRA student.
-- Run in The Current's Supabase project (SQL editor), after learn-tutoring.sql. Safe to
-- run again.
--
-- As for PRA students, gold EARNED is not stored: it is the XP a tutoring student holds in
-- their units (learn_tutee_progress), one coin an XP. Only what was SPENT is kept.
-- Tutoring students write only through the functions below, their own rows. The board
-- shows the ten best of the caller's tutor's students by the name their tutor gave them,
-- to that tutor and those students; nobody else gets a row.

create table if not exists learn_tutee_arcade_wallet (
  tutee_id uuid primary key references learn_tutees(id) on delete cascade,
  spent integer not null default 0 check (spent >= 0),
  updated_at timestamptz not null default now()
);

create table if not exists learn_tutee_arcade_scores (
  tutee_id uuid not null references learn_tutees(id) on delete cascade,
  level text not null check (level ~ '^[A-Za-z0-9_]{1,40}$'),   -- the arcade level's id
  game text not null check (game in ('td', 'survivor')),         -- Tower Defense, Swarm Survivor
  best integer not null default 0 check (best >= 0),
  plays integer not null default 0,
  updated_at timestamptz not null default now(),
  primary key (tutee_id, level, game)
);
create index if not exists learn_tutee_arcade_scores_board on learn_tutee_arcade_scores (level, game, best desc);

alter table learn_tutee_arcade_wallet enable row level security;
alter table learn_tutee_arcade_scores enable row level security;
revoke all on learn_tutee_arcade_wallet, learn_tutee_arcade_scores from public, anon, authenticated;
grant select on learn_tutee_arcade_wallet, learn_tutee_arcade_scores to authenticated;

drop policy if exists own_read on learn_tutee_arcade_wallet;
create policy own_read on learn_tutee_arcade_wallet for select to authenticated using (tutee_id = learn_me_tutee());
drop policy if exists own_read on learn_tutee_arcade_scores;
create policy own_read on learn_tutee_arcade_scores for select to authenticated using (tutee_id = learn_me_tutee());

-- Pay for one play. Returns the gold spent so far; null for anyone but a tutoring student.
create or replace function learn_tutee_arcade_spend(p_cost integer) returns integer
language plpgsql security definer set search_path = public as $$
declare
  me uuid := learn_me_tutee();
  total integer;
begin
  if me is null then return null; end if;
  if p_cost is null or p_cost < 1 or p_cost > 100 then raise exception 'Not a price: %', p_cost; end if;
  insert into learn_tutee_arcade_wallet as w (tutee_id, spent) values (me, p_cost)
  on conflict (tutee_id) do update set spent = w.spent + p_cost, updated_at = now()
  returning spent into total;
  return total;
end $$;

-- Bank the score of a finished run. Returns the best so far; null for anyone but a
-- tutoring student.
create or replace function learn_tutee_arcade_score(p_level text, p_game text, p_score integer) returns integer
language plpgsql security definer set search_path = public as $$
declare
  me uuid := learn_me_tutee();
  top integer;
begin
  if me is null then return null; end if;
  if p_level is null or p_level !~ '^[A-Za-z0-9_]{1,40}$' then raise exception 'Not a level: %', p_level; end if;
  if p_game is null or p_game not in ('td', 'survivor') then raise exception 'Not a game: %', p_game; end if;
  if p_score is null or p_score < 0 or p_score > 100000000 then raise exception 'Not a score: %', p_score; end if;
  insert into learn_tutee_arcade_scores as s (tutee_id, level, game, best, plays) values (me, p_level, p_game, p_score, 1)
  on conflict (tutee_id, level, game) do update set best = greatest(s.best, p_score), plays = s.plays + 1, updated_at = now()
  returning best into top;
  return top;
end $$;

-- The tutoring students' board of one level and game: the ten best of the caller's tutor's
-- students (a tutor: of their own), each once, by the name their tutor gave them. A
-- blocked student is left off. Any other login gets no rows.
create or replace function learn_tutee_arcade_board(p_level text, p_game text)
returns table (id uuid, name text, score integer)
language sql stable security definer set search_path = public as $$
  select e.id, e.name, g.best
    from learn_tutee_arcade_scores g
    join learn_tutees e on e.id = g.tutee_id
   where g.level = p_level and g.game = p_game and g.best > 0 and e.active
     and (e.tutor_email = (select m.tutor_email from learn_tutees m where m.id = learn_me_tutee())
          or (learn_is_tutor() and e.tutor_email = adm_email()))
   order by g.best desc, g.updated_at
   limit 10
$$;

revoke all on function learn_tutee_arcade_spend(integer) from public, anon;
revoke all on function learn_tutee_arcade_score(text, text, integer) from public, anon;
revoke all on function learn_tutee_arcade_board(text, text) from public, anon;
grant execute on function learn_tutee_arcade_spend(integer) to authenticated, service_role;
grant execute on function learn_tutee_arcade_score(text, text, integer) to authenticated, service_role;
grant execute on function learn_tutee_arcade_board(text, text) to authenticated, service_role;
