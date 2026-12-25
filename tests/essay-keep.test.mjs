// Which draft a student goes on from after a lost connection (src/lib/essayKeep.js).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { newestDraft } from '../src/lib/essayKeep.js'

const site = { id: 'e', body: 'one two three', plan: { a: 1 }, flags: { tabAways: 1 }, updatedAt: 'T1' }

test('the text this browser kept is the one to go on from when the site has nothing newer', () => {
  const e = newestDraft(site, { body: 'one two', plan: null, flags: { tabAways: 2 }, base: 'T1' })
  assert.equal(e.body, 'one two', 'a deletion is work too')
  assert.deepEqual([e.plan, e.flags], [{ a: 1 }, { tabAways: 2 }])
})

test('carried on somewhere else since: the longer one', () => {
  assert.equal(newestDraft({ ...site, updatedAt: 'T2' }, { body: 'one two', base: 'T1' }).body, 'one two three')
  assert.equal(newestDraft({ ...site, updatedAt: 'T2' }, { body: 'one two three four five', base: 'T1' }).body, 'one two three four five')
})

test('nothing kept: the site\'s', () => {
  assert.equal(newestDraft(site, null), site)
  assert.equal(newestDraft(site, {}), site)
})
