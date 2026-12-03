# learn-tutoring: logins for a tutor's own students

Makes, resets, blocks, unblocks and removes the logins of tutoring students: a tutor's
own students outside PRA's classes (`supabase/learn-tutoring.sql`). Separate from
`learn-accounts` (PRA students' logins), so deploying this cannot change those.

Who may call it: a tutor (a row in `learn_tutors`), for their own students only. It asks
the database as the caller (`learn_owns_tutee`). Office, head teachers and every other
login get 403.

| Body | Returns |
|---|---|
| `{ "action": "make", "tutee_id": "…", "username": "tomb" }` | `{ tutee_id, name, username, pin }`; `username` is optional (the name, folded) |
| `{ "action": "reset", "tutee_id": "…" }` | `{ tutee_id, name, username, pin, signed_out }`: a new random code, every device signed out |
| `{ "action": "disable", "tutee_id": "…" }` | `{ tutee_id, active: false, signed_out }` |
| `{ "action": "enable", "tutee_id": "…" }` | `{ tutee_id, active: true }` |
| `{ "action": "remove", "tutee_id": "…" }` | `{ tutee_id, removed: true }`: the login, the student and their progress deleted |

A login is `<username>@learn.pra.edu.vn` with the password `<code>-learn`, the same
scheme as a PRA student's, so it signs in on the same screen. The code is three random
digits (100-999): a tutoring student has no PRA student number. `app_metadata` is
`{ role: 'student', tutee_id }`; there is no `learn_accounts` row, so the login reaches
no PRA class. A login name must be free among PRA students' and tutoring students'.

## Before deploying

`supabase/learn-tutoring.sql` must have run (after `learn-schema.sql`), and the tutor's
email must be in `learn_tutors`:

```sql
insert into learn_tutors (email) values ('<the tutor''s staff login, lower-case>') on conflict do nothing;
```

## Deploy

In The Current's Supabase project: **Edge Functions → Deploy a new function → Via
Editor**, name it exactly `learn-tutoring`, paste `index.ts`, add a second file `lib.js`
and paste `lib.js`. Deploy, then turn **Verify JWT** off in its settings (it checks every
caller itself, like `learn-accounts`).

## Check

- Signed out: 401. Signed in as anyone but the student's tutor: 403.
- On PRA Learn as the tutor: Tutoring → add a student → Make login → the card shows a
  login name and code; sign in with them in another browser and only the ticked
  courses show.

`lib.js` is tested by `tests/tutoring-fn.test.mjs` (`npm test`), which also checks it
agrees with `learn-accounts/lib.js` on the login scheme.
