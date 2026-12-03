// supabase/learn-tutee-arcade.sql in PGlite: a tutoring student pays for plays and banks
// scores through the functions only, on a board of their tutor's students by name; a PRA
// student never sees them there, and they never reach the PRA students' arcade.
//
//   npm test
import { test, before } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { PGlite } from '@electric-sql/pglite'

const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8')
let db
const ids = {}

// Each call runs in a transaction that is rolled back.
async function as(claims, fn) {
  return db.transaction(async (tx) => {
    await tx.query(`select set_config('request.jwt.claims', $1, true)`, [claims ? JSON.stringify(claims) : ''])
    await tx.exec(`set local role ${claims ? 'authenticated' : 'anon'}`)
    try {
      return await fn(async (sql, params) => {
        await tx.exec('savepoint q')
        try {
          const rows = (await tx.query(sql, params)).rows
          await tx.exec('release savepoint q')
          return rows
        } catch (e) {
          await tx.exec('rollback to savepoint q')
          throw e
        }
      })
    } finally { await tx.rollback() }
  })
}
const fails = async (p, re) => {
  let err = null
  try { await p } catch (e) { err = e }
  assert.ok(err, 'expected an error')
  assert.match(err.message, re)
}

const staff = (email, role) => ({ sub: crypto.randomUUID(), role: 'authenticated', email, app_metadata: role ? { role } : {} })
const TUTOR = staff('bowen@pra.edu.vn', 'teacher')
const TUTOR2 = staff('other.tutor@pra.edu.vn', 'teacher')
const DAVID = staff('david@pra.edu.vn', 'teacher')
const STRANGER = staff('someone@gmail.com')
const kid = (key) => ({ sub: ids[`u_${key}`], role: 'authenticated', email: `${key}@learn.pra.edu.vn`, app_metadata: { role: 'student', tutee_id: ids[key] } })
const PRA_KID = () => ({ sub: ids.u_ana, role: 'authenticated', email: 'ana@learn.pra.edu.vn', app_metadata: { role: 'student', student_id: ids.ana } })

before(async () => {
  db = new PGlite()
  await db.exec(read('./sql/stubs.sql'))
  await db.exec(read('../supabase/current-hardening.sql'))
  await db.exec(read('../supabase/learn-schema.sql'))
  await db.exec(read('../supabase/learn-units.sql'))
  await db.exec(read('../supabase/learn-tutoring.sql'))
  await db.exec(read('../supabase/learn-arcade.sql'))
  const sql = read('../supabase/learn-tutee-arcade.sql')
  await db.exec(sql)
  await db.exec(sql) // safe to run again
  const one = async (q, p) => (await db.query(q, p)).rows[0]
  await db.exec(`insert into adm_teachers (email, name, title, role, subjects, homeroom_groups) values
    ('bowen@pra.edu.vn', 'Bowen', 'Mr.', 'teacher', array['math:Year 7'], array[]::text[]),
    ('other.tutor@pra.edu.vn', 'Other', 'Ms.', 'teacher', array['math:Year 5'], array[]::text[]),
    ('david@pra.edu.vn', 'David', 'Mr.', 'teacher', array['math:Year 5'], array[]::text[])`)
  await db.exec(`insert into learn_tutors (email) values ('bowen@pra.edu.vn'), ('other.tutor@pra.edu.vn')`)
  // A PRA student with a login and a score on the PRA board.
  ids.ana = (await one(`insert into adm_students (full_name, nickname, level, status, active) values ('Ana A', 'Ana', 'Year 5', 'active', true) returning id`)).id
  ids.u_ana = crypto.randomUUID()
  await db.query(`insert into auth.users (id, email) values ($1, 'ana@learn.pra.edu.vn')`, [ids.u_ana])
  await db.query(`insert into learn_accounts (user_id, student_id, username) values ($1, $2, 'ana')`, [ids.u_ana, ids.ana])
  await db.query(`insert into learn_arcade_scores (student_id, level, game, best, plays) values ($1, 'L1', 'td', 900, 1)`, [ids.ana])
  // Three of Bowen's students (Blk blocked) and one of the other tutor's, each with a score.
  for (const [key, tutor, best, active] of [['tom', 'bowen@pra.edu.vn', 500, true], ['win', 'bowen@pra.edu.vn', 700, true], ['blk', 'bowen@pra.edu.vn', 990, false], ['zed', 'other.tutor@pra.edu.vn', 800, true]]) {
    ids[key] = (await one(`insert into learn_tutees (tutor_email, name, courses, active) values ($1, $2, '{ADD_MATH}', $3) returning id`, [tutor, key[0].toUpperCase() + key.slice(1), active])).id
    ids[`u_${key}`] = crypto.randomUUID()
    await db.query(`insert into auth.users (id, email) values ($1, $2)`, [ids[`u_${key}`], `${key}@learn.pra.edu.vn`])
    await db.query(`update learn_tutees set user_id = $1, username = $2 where id = $3`, [ids[`u_${key}`], key, ids[key]])
    await db.query(`insert into learn_tutee_arcade_scores (tutee_id, level, game, best, plays) values ($1, 'L1', 'td', $2, 1)`, [ids[key], best])
  }
})

test('a tutoring student pays for plays and banks their best; silly values are refused', async () => {
  await as(kid('tom'), async (q) => {
    assert.equal((await q('select learn_tutee_arcade_spend(25) as t'))[0].t, 25)
    assert.equal((await q('select learn_tutee_arcade_spend(25) as t'))[0].t, 50)
    await fails(q('select learn_tutee_arcade_spend(0)'), /Not a price/)
    assert.equal((await q(`select learn_tutee_arcade_score('L1', 'td', 300) as b`))[0].b, 500)
    assert.equal((await q(`select learn_tutee_arcade_score('L1', 'td', 650) as b`))[0].b, 650)
    assert.equal((await q(`select learn_tutee_arcade_score('L2', 'survivor', 40) as b`))[0].b, 40)
    await fails(q(`select learn_tutee_arcade_score('bad level!', 'td', 1)`), /Not a level/)
    await fails(q(`select learn_tutee_arcade_score('L1', 'chess', 1)`), /Not a game/)
    await fails(q(`select learn_tutee_arcade_score('L1', 'td', -1)`), /Not a score/)
    const [w] = await q('select spent from learn_tutee_arcade_wallet')
    assert.equal(w.spent, 50)
  })
})

test('a tutoring student reads only their own rows and cannot write the tables', async () => {
  await as(kid('tom'), async (q) => {
    assert.equal((await q('select * from learn_tutee_arcade_scores')).length, 1)
    await fails(q(`insert into learn_tutee_arcade_wallet (tutee_id, spent) values ($1, 0)`, [ids.tom]), /permission denied/)
    await fails(q(`update learn_tutee_arcade_scores set best = 99999`), /permission denied/)
  })
  // A blocked login pays and banks nothing.
  await as(kid('blk'), async (q) => {
    assert.equal((await q('select learn_tutee_arcade_spend(25) as t'))[0].t, null)
    assert.equal((await q('select * from learn_tutee_arcade_scores')).length, 0)
  })
})

test('the board: the tutor\'s students by name, best first, blocked left off', async () => {
  const board = async (who) => as(who, async (q) => (await q(`select name, score from learn_tutee_arcade_board('L1', 'td')`)).map((r) => [r.name, r.score]))
  assert.deepEqual(await board(kid('tom')), [['Win', 700], ['Tom', 500]])
  assert.deepEqual(await board(TUTOR), [['Win', 700], ['Tom', 500]])
  assert.deepEqual(await board(kid('zed')), [['Zed', 800]])
  assert.deepEqual(await board(TUTOR2), [['Zed', 800]])
  for (const who of [PRA_KID(), DAVID, STRANGER, kid('blk')]) assert.deepEqual(await board(who), [])
  await as(null, async (q) => fails(q(`select * from learn_tutee_arcade_board('L1', 'td')`), /permission denied/))
})

test('the two arcades stay apart', async () => {
  // A tutoring student is not on the PRA board, sees none of it, and saves nothing there.
  await as(PRA_KID(), async (q) => {
    const rows = await q(`select name from learn_arcade_board('L1', 'td')`)
    assert.deepEqual(rows.map((r) => r.name), ['Ana'])
    assert.equal((await q('select learn_tutee_arcade_spend(25) as t'))[0].t, null)
    assert.equal((await q(`select learn_tutee_arcade_score('L1', 'td', 5) as b`))[0].b, null)
  })
  await as(kid('tom'), async (q) => {
    assert.deepEqual(await q(`select * from learn_arcade_board('L1', 'td')`), [])
    assert.equal((await q('select learn_arcade_spend(25) as t'))[0].t, null)
    assert.equal((await q('select * from learn_arcade_scores')).length, 0)
  })
})
