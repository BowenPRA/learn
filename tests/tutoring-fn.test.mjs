// The network-free parts of the learn-tutoring Edge Function
// (supabase/functions/learn-tutoring/lib.js): reading a request, a new code, and the
// login scheme, which must stay the same as learn-accounts' so a tutoring student signs
// in on the same screen.
//
//   npm test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as tut from '../supabase/functions/learn-tutoring/lib.js'
import * as acc from '../supabase/functions/learn-accounts/lib.js'

const ID = '0b6f9a54-6f1c-4a3e-9a51-2f1c3d4e5f60'

test('the login scheme is learn-accounts\'', () => {
  for (const k of ['LOGIN_DOMAIN', 'CODE_LENGTH', 'PASSWORD_SUFFIX']) assert.equal(tut[k], acc[k], k)
  assert.equal(String(tut.USERNAME_RE), String(acc.USERNAME_RE))
  for (const name of ['Meelo', 'Aloys', 'Đức Anh', 'Tom B.', 'Ann-Marie']) {
    assert.equal(tut.foldName(name), acc.foldName(name))
    assert.equal(tut.loginEmail(tut.foldName(name)), acc.loginEmail(acc.foldName(name)))
  }
  assert.equal(tut.passwordFor('123'), acc.passwordFor('123'))
})

test('a new code is three digits, 100 to 999', () => {
  assert.equal(tut.newCode(() => 0), '100')
  assert.equal(tut.newCode(() => 0.999999), '999')
  for (let i = 0; i < 200; i += 1) assert.match(tut.newCode(), /^[1-9]\d{2}$/)
})

test('reading a request', () => {
  assert.deepEqual(tut.parseRequest({ action: 'make', tutee_id: ID }), { action: 'make', tuteeId: ID })
  assert.deepEqual(tut.parseRequest({ action: 'make', tutee_id: ID, username: ' Tom B ' }), { action: 'make', tuteeId: ID, username: 'tomb' })
  assert.deepEqual(tut.parseRequest({ action: 'make', tutee_id: ID, username: '' }), { action: 'make', tuteeId: ID })
  for (const a of ['reset', 'disable', 'enable', 'remove']) assert.deepEqual(tut.parseRequest({ action: a, tutee_id: ID, username: 'x' }), { action: a, tuteeId: ID })
  assert.throws(() => tut.parseRequest({ action: 'make' }), /tutee_id/)
  assert.throws(() => tut.parseRequest({ action: 'delete', tutee_id: ID }), /Unknown action/)
  assert.throws(() => tut.parseRequest({ action: 'make', tutee_id: ID, username: '!' }), /login name/)
  assert.throws(() => tut.parseRequest(null), /Unknown action/)
})

test('CORS: PRA Learn only', () => {
  assert.equal(tut.corsFor('https://learn.pra.edu.vn')['Access-Control-Allow-Origin'], 'https://learn.pra.edu.vn')
  assert.equal(tut.corsFor('https://evil.example')['Access-Control-Allow-Origin'], 'https://learn.pra.edu.vn')
  assert.equal(tut.corsFor('https://current.pra.edu.vn')['Access-Control-Allow-Origin'], 'https://learn.pra.edu.vn')
})
