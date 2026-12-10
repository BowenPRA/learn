// supabase/learn-hunt.sql in PGlite: the Memory Photo Safari's phones have no
// login, so they read the hunt through functions. learn_hunt_book() gives the
// clues and nothing a family has not earned; learn_hunt_memory(code) gives one
// memory for the code on its QR sign, without its code or where the sign is;
// learn_hunt_gallery() gives every memory switched on for the page anyone with
// the link can open, never a code or where a sign is.
//
//   npm test
import { test, before } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { PGlite } from '@electric-sql/pglite'

const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8')
let db

async function as(claims, fn) {
  return db.transaction(async (tx) => {
    await tx.query(`select set_config('request.jwt.claims', $1, true)`, [claims ? JSON.stringify(claims) : ''])
    await tx.exec(`set local role ${claims ? 'authenticated' : 'anon'}`)
    return fn(async (sql, params) => {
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
  })
}
const OFFICE = { sub: crypto.randomUUID(), role: 'authenticated', email: 'admin@palmriveracademy.edu.vn', app_metadata: { role: 'admin' } }

const HUNT = {
  v: 1, title: 'Memory Hunt', titleVn: 'Săn ký ức', round: 'r1', room: 'ABCD', finish: 'Prize at the desk', finishVn: 'Quà ở quầy',
  memories: [
    { id: 'm1', key: 'drop-it', code: 'K7QX2M', on: true, title: 'Drop It!', place: 'The balcony', clue: 'Look up!', clueVn: 'Nhìn lên!', story: 'Balls fell.', photos: [{ src: 'https://x/a.jpg', alt: 'a' }], challenge: { kind: 'choice' } },
    { id: 'm2', code: 'P4RT8N', on: false, title: 'Hidden', place: 'Office', clue: 'Not yet', photos: [] },
    { id: 'm3', code: 'Z9WW3B', title: 'Yoga', place: 'Year 1 room', clue: 'One leg', clueVn: 'Một chân', photos: [{ src: 'https://x/b.jpg', alt: 'b' }] },
  ],
}

before(async () => {
  db = new PGlite()
  await db.exec(read('./sql/stubs.sql'))
  await db.exec(read('../supabase/current-hardening.sql'))
  await db.exec(read('../supabase/learn-schema.sql'))
  await db.exec(read('../supabase/learn-games.sql'))
  const sql = read('../supabase/learn-hunt.sql')
  await db.exec(sql)
  await db.exec(sql) // safe to run again
})

test('before the hunt is saved, a phone reads nothing', async () => {
  await as(null, async (q) => {
    assert.equal((await q('select learn_hunt_book() as b'))[0].b, null)
    assert.equal((await q(`select learn_hunt_memory('K7QX2M') as m`))[0].m, null)
    assert.equal((await q('select learn_hunt_gallery() as g'))[0].g, null)
  })
})

test('a phone with no login reads the clues of the memories switched on, and nothing more', async () => {
  await as(OFFICE, (q) => q(`select learn_save_game_set('memory-hunt', $1::jsonb)`, [JSON.stringify(HUNT)]))
  await as(null, async (q) => {
    const book = (await q('select learn_hunt_book() as b'))[0].b
    assert.equal(book.title, 'Memory Hunt')
    assert.equal(book.round, 'r1')
    assert.equal(book.room, 'ABCD')
    assert.equal(book.finish, 'Prize at the desk')
    assert.deepEqual(book.memories, [
      { id: 'm1', clue: 'Look up!', clueVn: 'Nhìn lên!' },
      { id: 'm3', clue: 'One leg', clueVn: 'Một chân' },
    ])
    const text = JSON.stringify(book)
    for (const secret of ['K7QX2M', 'Z9WW3B', 'balcony', 'Drop It!', 'Balls fell', 'a.jpg']) assert.ok(!text.includes(secret), secret)
  })
})

test('a code opens its memory, without the code or where the sign is', async () => {
  await as(null, async (q) => {
    const m = (await q(`select learn_hunt_memory($1) as m`, [' k7qx2m ']))[0].m
    assert.equal(m.id, 'm1')
    assert.equal(m.title, 'Drop It!')
    assert.equal(m.story, 'Balls fell.')
    assert.equal(m.code, undefined)
    assert.equal(m.place, undefined)
  })
})

test('a wrong code, a switched-off memory or a too-short code opens nothing', async () => {
  await as(null, async (q) => {
    for (const code of ['AAAAAA', 'P4RT8N', 'K7', '', null]) {
      assert.equal((await q(`select learn_hunt_memory($1) as m`, [code]))[0].m, null, String(code))
    }
  })
})

test('the phones still cannot read or write the table itself', async () => {
  await as(null, async (q) => {
    let err = null
    try { await q('select * from learn_game_sets') } catch (e) { err = e }
    assert.ok(err)
    err = null
    try { await q(`select learn_save_game_set('memory-hunt', '{}'::jsonb)`) } catch (e) { err = e }
    assert.ok(err)
  })
})

test('the shared page (no login) gets every memory switched on, whole, but never a code or where a sign is', async () => {
  await as(null, async (q) => {
    const g = (await q('select learn_hunt_gallery() as g'))[0].g
    assert.equal(g.title, 'Memory Hunt')
    assert.equal(g.titleVn, 'Săn ký ức')
    assert.deepEqual(g.memories.map((m) => m.id), ['m1', 'm3'])
    assert.equal(g.memories[0].title, 'Drop It!')
    assert.equal(g.memories[0].story, 'Balls fell.')
    assert.equal(g.memories[0].photos[0].src, 'https://x/a.jpg')
    for (const m of g.memories) {
      assert.equal(m.code, undefined)
      assert.equal(m.place, undefined)
      assert.equal(m.key, undefined)
    }
    const text = JSON.stringify(g)
    for (const secret of ['K7QX2M', 'Z9WW3B', 'P4RT8N', 'balcony', 'Year 1 room', 'Office', 'Hidden', 'round', 'ABCD']) assert.ok(!text.includes(secret), secret)
  })
})

test('the one line in learn-hunt.sql takes the shared page down, and running the file again puts it back', async () => {
  await db.exec('revoke execute on function learn_hunt_gallery() from anon, authenticated')
  for (const who of [null, OFFICE]) {
    await as(who, async (q) => {
      let err = null
      try { await q('select learn_hunt_gallery()') } catch (e) { err = e }
      assert.match(err?.message || '', /permission denied/)
      // The phones still play.
      assert.equal((await q(`select learn_hunt_memory('K7QX2M') as m`))[0].m.id, 'm1')
    })
  }
  await db.exec(read('../supabase/learn-hunt.sql'))
  await as(null, async (q) => {
    assert.equal((await q('select learn_hunt_gallery() as g'))[0].g.memories.length, 2)
  })
})
