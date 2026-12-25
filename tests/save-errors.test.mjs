// Which failed saves are kept and which are given up (src/lib/saveErrors.js). Giving up on
// a passing server fault lost students' waiting work.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { saveProblem } from '../src/lib/saveErrors.js'

test('a fault of the site is never a refusal: the work is kept', () => {
  assert.equal(saveProblem({ message: 'Could not query the database for the schema cache. Retrying.', code: 'PGRST002' }, 503), 'server')
  assert.equal(saveProblem({ message: 'Bad Gateway' }, 502), 'server')
  assert.equal(saveProblem({ message: 'Too many requests' }, 429), 'server')
  assert.equal(saveProblem({ message: 'Could not find the function', code: 'PGRST202' }, 404), 'server')
  assert.equal(saveProblem({ message: 'canceling statement due to statement timeout', code: '57014' }, 500), 'offline')
})

test('no connection, in each browser\'s own words', () => {
  for (const message of ['TypeError: Failed to fetch', 'TypeError: Load failed', 'NetworkError when attempting to fetch resource.']) assert.equal(saveProblem({ message }, 0), 'offline')
  assert.equal(saveProblem({ message: 'anything' }, 500, false), 'offline')
})

test('a sign-in that ran out, and a real refusal', () => {
  assert.equal(saveProblem({ message: 'JWT expired', code: 'PGRST301' }, 401), 'signedout')
  assert.equal(saveProblem({ message: 'permission denied for function learn_unit_save', code: '42501' }, 403), 'signedout')
  assert.equal(saveProblem({ message: 'This unit is not for your class.', code: 'P0001' }, 400), 'refused')
  assert.equal(saveProblem({ message: 'violates check constraint', code: '23514' }, 400), 'refused')
})
