// supabase/learn-tutoring.sql in PGlite: a tutor's own students. Only the tutor who
// added a student sees them and their progress; office, head teachers, other teachers,
// PRA students and strangers see nothing. A tutoring student reads their own row and
// saves only in a course they were given, and never counts as a PRA student.
//
//   npm test
import { test, before } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { PGlite } from '@electric-sql/pglite'

const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8')
let db
const ids = {}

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
// The same, kept.
async function keep(claims, fn) {
  return db.transaction(async (tx) => {
    await tx.query(`select set_config('request.jwt.claims', $1, true)`, [JSON.stringify(claims)])
    await tx.exec('set local role authenticated')
    return fn(async (sql, params) => (await tx.query(sql, params)).rows)
  })
}
const fails = async (p, re) => {
  let err = null
  try { await p } catch (e) { err = e }
  assert.ok(err, 'expected an error')
  if (re) assert.match(err.message, re)
}

const staff = (email, role) => ({ sub: crypto.randomUUID(), role: 'authenticated', email, app_metadata: role ? { role } : {} })
const TUTOR = staff('bowen@pra.edu.vn', 'teacher')
const TUTOR2 = staff('other.tutor@pra.edu.vn', 'teacher')
const DAVID = staff('david@pra.edu.vn', 'teacher')
const OFFICE = staff('yvonne@pra.edu.vn', 'admin')
const HEAD = staff('seth@pra.edu.vn', 'head')
const STRANGER = staff('someone@gmail.com')
const kid = (key) => ({ sub: ids[`u_${key}`], role: 'authenticated', email: `${key}@learn.pra.edu.vn`, app_metadata: { role: 'student', tutee_id: ids[key] } })
const PRA_KID = () => ({ sub: ids.u_ana, role: 'authenticated', email: 'ana@learn.pra.edu.vn', app_metadata: { role: 'student', student_id: ids.ana } })

before(async () => {
  db = new PGlite()
  await db.exec(read('./sql/stubs.sql'))
  await db.exec(read('../supabase/current-hardening.sql'))
  await db.exec(read('../supabase/learn-schema.sql'))
  await db.exec(read('../supabase/learn-units.sql'))
  const sql = read('../supabase/learn-tutoring.sql')
  await db.exec(sql)
  await db.exec(sql) // safe to run again
  const one = async (q, p) => (await db.query(q, p)).rows[0]
  await db.exec(`insert into adm_teachers (email, name, title, role, subjects, homeroom_groups) values
    ('bowen@pra.edu.vn', 'Bowen', 'Mr.', 'teacher', array['math:Year 7'], array[]::text[]),
    ('other.tutor@pra.edu.vn', 'Other', 'Ms.', 'teacher', array['math:Year 5'], array[]::text[]),
    ('david@pra.edu.vn', 'David', 'Mr.', 'teacher', array['math:Year 5'], array[]::text[]),
    ('seth@pra.edu.vn', 'Seth', 'Mr.', 'head', array[]::text[], array[]::text[])`)
  await db.exec(`insert into learn_tutors (email) values ('bowen@pra.edu.vn'), ('other.tutor@pra.edu.vn')`)
  // A PRA student with a login, for "a PRA student is not a tutoring student".
  ids.ana = (await one(`insert into adm_students (full_name, nickname, level, status, active) values ('Ana A', 'Ana', 'Year 5', 'active', true) returning id`)).id
  ids.u_ana = crypto.randomUUID()
  await db.query(`insert into auth.users (id, email) values ($1, 'ana@learn.pra.edu.vn')`, [ids.u_ana])
  await db.query(`insert into learn_accounts (user_id, student_id, username) values ($1, $2, 'ana')`, [ids.u_ana, ids.ana])
  // Two of Bowen's students (one with a login) and one of the other tutor's.
  for (const [key, tutor, courses] of [['tom', 'bowen@pra.edu.vn', '{ADD_MATH}'], ['win', 'bowen@pra.edu.vn', '{}'], ['zed', 'other.tutor@pra.edu.vn', '{ADD_MATH}']]) {
    ids[key] = (await one(`insert into learn_tutees (tutor_email, name, courses) values ($1, $2, $3) returning id`, [tutor, key[0].toUpperCase() + key.slice(1), courses])).id
    ids[`u_${key}`] = crypto.randomUUID()
    await db.query(`insert into auth.users (id, email, last_sign_in_at) values ($1, $2, now())`, [ids[`u_${key}`], `${key}@learn.pra.edu.vn`])
    await db.query(`update learn_tutees set user_id = $1, username = $2 where id = $3`, [ids[`u_${key}`], key, ids[key]])
  }
})

test('the tutor sees only their own students, with logins and courses', async () => {
  await as(TUTOR, async (q) => {
    const [{ list }] = await q('select learn_my_tutees() as list')
    assert.deepEqual(list.map((e) => e.name).sort(), ['Tom', 'Win'])
    const tom = list.find((e) => e.name === 'Tom')
    assert.equal(tom.login, 'on')
    assert.deepEqual(tom.courses, ['ADD_MATH'])
    assert.ok(tom.last_seen)
    assert.equal((await q('select * from learn_tutees')).length, 2)
    assert.equal((await q('select learn_owns_tutee($1) as ok', [ids.zed]))[0].ok, false)
    assert.equal((await q('select learn_is_tutor() as ok'))[0].ok, true)
  })
})

test('office, a head teacher, another teacher, a stranger and anon see nothing', async () => {
  for (const who of [OFFICE, HEAD, DAVID, STRANGER]) {
    await as(who, async (q) => {
      assert.equal((await q('select learn_my_tutees() as list'))[0].list, null)
      assert.equal((await q('select learn_tutees_progress() as list'))[0].list, null)
      assert.equal((await q('select * from learn_tutees')).length, 0)
      assert.equal((await q('select * from learn_tutee_progress')).length, 0)
      assert.equal((await q('select * from learn_tutors')).length, 0)
      assert.equal((await q('select learn_is_tutor() as ok'))[0].ok, false)
      await fails(q(`select learn_tutee_add('Sneaky')`), /Only a tutor/)
      await fails(q('select learn_tutee_update($1, $2)', [ids.tom, 'Renamed']), /not one of your/)
    })
  }
  await as(null, async (q) => {
    await fails(q('select * from learn_tutees'), /permission denied/)
    await fails(q('select learn_my_tutees()'), /permission denied/)
  })
})

test('a tutor cannot see or change another tutor\'s students', async () => {
  await as(TUTOR2, async (q) => {
    const [{ list }] = await q('select learn_my_tutees() as list')
    assert.deepEqual(list.map((e) => e.name), ['Zed'])
    await fails(q('select learn_tutee_update($1, $2)', [ids.tom, 'Mine now']), /not one of your/)
  })
})

test('nobody writes the tables directly', async () => {
  await as(TUTOR, async (q) => {
    await fails(q(`insert into learn_tutees (tutor_email, name) values ('bowen@pra.edu.vn', 'X')`), /permission denied/)
    await fails(q(`update learn_tutees set courses = '{Y7_MATH}' where id = $1`, [ids.tom]), /permission denied/)
    await fails(q(`insert into learn_tutors (email) values ('david@pra.edu.vn')`), /permission denied/)
  })
  await as(kid('tom'), async (q) => {
    await fails(q(`update learn_tutees set courses = '{ADD_MATH,Y7_MATH}' where id = $1`, [ids.tom]), /permission denied/)
    await fails(q(`insert into learn_tutee_progress (tutee_id, unit_key, part, best) values ($1, 'ADD_MATH/U01', 'quiz', 1)`, [ids.tom]), /permission denied/)
  })
})

test('the tutor adds a student, renames them and sets their courses', async () => {
  await as(TUTOR, async (q) => {
    const [{ id }] = await q(`select learn_tutee_add('  Meelo ') as id`)
    const [{ e }] = await q('select learn_tutee_update($1, null, $2) as e', [id, ['ADD_MATH', 'ADD_MATH', 'UPPER_MATH']])
    assert.equal(e.name, 'Meelo')
    assert.deepEqual(e.courses, ['ADD_MATH', 'UPPER_MATH'])
    const [{ e: e2 }] = await q('select learn_tutee_update($1, $2) as e', [id, 'Meelo B'])
    assert.equal(e2.name, 'Meelo B')
    assert.deepEqual(e2.courses, ['ADD_MATH', 'UPPER_MATH'])
    const [{ e: e3 }] = await q('select learn_tutee_update($1, null, $2) as e', [id, []])
    assert.deepEqual(e3.courses, [])
    await fails(q('select learn_tutee_update($1, null, $2)', [id, ['not a course']]), /course/)
    await fails(q(`select learn_tutee_add('')`), /name/)
  })
})

test('a tutoring student reads their own row and saves only in their courses', async () => {
  await keep(kid('tom'), async (q) => {
    const [{ me }] = await q('select learn_tutee_me() as me')
    assert.equal(me.name, 'Tom')
    assert.deepEqual(me.courses, ['ADD_MATH'])
    assert.equal((await q('select learn_me() as id'))[0].id, null)
    assert.equal((await q('select learn_me_info() as m'))[0].m, null)
    const [r] = await q(`select * from learn_tutee_save('ADD_MATH/U01', 'quiz', 0.6, true, '{"a": 1}')`)
    assert.equal(Number(r.best), 0.6)
    const [r2] = await q(`select * from learn_tutee_save('ADD_MATH/U01', 'quiz', 0.4, true, null)`)
    assert.equal(Number(r2.best), 0.6)
    assert.equal(Number(r2.last), 0.4)
    assert.equal(r2.runs, 2)
  })
  await as(kid('tom'), async (q) => {
    await fails(q(`select learn_tutee_save('Y7_MATH/U07_1', 'quiz', 1, true, null)`), /not one of yours/)
    // Not a PRA student: the class units' save keeps nothing for them.
    assert.equal((await q(`select learn_unit_save('ADD_MATH/U01', 'quiz', 1, true, false, null, 'math:Year 12') as r`))[0].r, null)
    assert.equal((await q('select * from learn_tutees')).length, 1)
    assert.equal((await q('select * from learn_tutee_progress')).length, 1)
    assert.equal((await q('select * from learn_accounts')).length, 0)
    assert.equal((await q('select * from learn_unit_progress')).length, 0)
  })
  // Win has no courses: nothing saves.
  await as(kid('win'), async (q) => {
    await fails(q(`select learn_tutee_save('ADD_MATH/U01', 'quiz', 1, true, null)`), /not one of yours/)
    assert.equal((await q('select * from learn_tutee_progress')).length, 0)
  })
  // The tutor sees it; the other tutor does not.
  await as(TUTOR, async (q) => {
    const [{ list }] = await q('select learn_tutees_progress() as list')
    assert.equal(list.length, 1)
    assert.equal(list[0].unit_key, 'ADD_MATH/U01')
    assert.equal((await q('select * from learn_tutee_progress')).length, 1)
  })
  await as(TUTOR2, async (q) => {
    assert.equal((await q('select learn_tutees_progress() as list'))[0].list.length, 0)
    assert.equal((await q('select * from learn_tutee_progress')).length, 0)
  })
})

test('a PRA student is not a tutoring student, and a staff login saves nothing', async () => {
  await as(PRA_KID(), async (q) => {
    assert.equal((await q('select learn_tutee_me() as me'))[0].me, null)
    assert.equal((await q(`select learn_tutee_save('ADD_MATH/U01', 'quiz', 1, true, null) as r`))[0].r, null)
    assert.equal((await q('select * from learn_tutees')).length, 0)
  })
  await as(TUTOR, async (q) => {
    assert.equal((await q(`select learn_tutee_save('ADD_MATH/U01', 'quiz', 1, true, null) as r`))[0].r, null)
  })
})

test('a blocked tutoring login reads and saves nothing', async () => {
  await db.query('update learn_tutees set active = false where id = $1', [ids.win])
  await db.query(`update learn_tutees set courses = '{ADD_MATH}' where id = $1`, [ids.win])
  await as(kid('win'), async (q) => {
    assert.equal((await q('select learn_tutee_me() as me'))[0].me, null)
    assert.equal((await q(`select learn_tutee_save('ADD_MATH/U01', 'quiz', 1, true, null) as r`))[0].r, null)
  })
  await db.query('update learn_tutees set active = true where id = $1', [ids.win])
})

test('a tutoring login never passes a staff check', async () => {
  await as(kid('tom'), async (q) => {
    const [r] = await q('select adm_email() as e, learn_staff_login() as s, learn_is_tutor() as t, learn_is_office() as o')
    assert.deepEqual([r.e, r.s, r.t, r.o], ['', false, false, false])
  })
})

test('only the service role may end a tutoring login\'s sessions', async () => {
  await as(TUTOR, async (q) => {
    await fails(q('select learn_tutee_end_sessions($1)', [ids.u_tom]), /permission denied/)
  })
})
