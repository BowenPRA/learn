-- PRA Learn's Memory Hunt (classroom/content/games/G07_memory-hunt/): what a
-- family's phone may read with no login. Run in The Current's Supabase project
-- (SQL editor), after supabase/learn-games.sql. Safe to run again.
--
-- Staff edit the hunt on the TV screen (Edit memories). It is kept as the
-- 'memory-hunt' row of learn_game_sets, which only staff can read or save
-- (learn-games.sql). The phones have no login, so they read it through the two
-- functions below, and only the part a family has earned:
--
--  - learn_hunt_book(): the hunt's name, its round and room, the message at the
--    end, and for each memory that is switched on only its id and its clue.
--    No titles, stories, photos, codes or where the QR codes are.
--  - learn_hunt_memory(code): one memory, whole, for the secret code printed on
--    its QR sign. Its code and where it is posted (`place`) stay out.

create or replace function learn_hunt_book() returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'title', g.data->'title',
    'titleVn', g.data->'titleVn',
    'round', g.data->'round',
    'room', g.data->'room',
    'finish', g.data->'finish',
    'finishVn', g.data->'finishVn',
    'memories', coalesce((
      select jsonb_agg(jsonb_build_object('id', m->'id', 'clue', m->'clue', 'clueVn', m->'clueVn') order by e.n)
        from jsonb_array_elements(case when jsonb_typeof(g.data->'memories') = 'array' then g.data->'memories' else '[]'::jsonb end)
             with ordinality as e(m, n)
       where coalesce(m->>'on', 'true') <> 'false'
    ), '[]'::jsonb))
  from learn_game_sets g
  where g.game = 'memory-hunt'
$$;

create or replace function learn_hunt_memory(p_code text) returns jsonb
language sql stable security definer set search_path = public as $$
  select m - 'code' - 'place'
    from learn_game_sets g,
         jsonb_array_elements(case when jsonb_typeof(g.data->'memories') = 'array' then g.data->'memories' else '[]'::jsonb end) m
   where g.game = 'memory-hunt'
     and coalesce(m->>'on', 'true') <> 'false'
     and length(coalesce(p_code, '')) between 4 and 12
     and upper(m->>'code') = upper(trim(p_code))
   limit 1
$$;

revoke all on function learn_hunt_book() from public;
revoke all on function learn_hunt_memory(text) from public;
grant execute on function learn_hunt_book() to anon, authenticated, service_role;
grant execute on function learn_hunt_memory(text) to anon, authenticated, service_role;
