// The parts of learn-tutoring that need no network: the login name, a new secret code,
// the login email and password, and reading a request. Plain JavaScript, so the Edge
// Function (Deno), the tutoring page and the tests (Node, tests/tutoring-fn.test.mjs)
// share one copy. The login scheme is learn-accounts' (../learn-accounts/lib.js), so a
// tutoring student signs in on the same screen as a PRA student; the test checks the two
// agree. It is copied, not imported, because the dashboard editor deploys one folder.

export const LOGIN_DOMAIN = 'learn.pra.edu.vn'
export const CODE_LENGTH = 3
export const PASSWORD_SUFFIX = '-learn'
export const USERNAME_RE = /^[a-z0-9]{2,20}$/

/** Lower-case ASCII letters and digits only: accents dropped, d-stroke -> d, spaces and punctuation gone. */
export function foldName(text) {
  return String(text || '')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
}

export const loginEmail = (username) => `${username}@${LOGIN_DOMAIN}`
export const passwordFor = (pin) => `${pin}${PASSWORD_SUFFIX}`

/**
 * A new secret code: three digits, 100 to 999 (no leading zero to misread). A tutoring
 * student has no PRA student number to make it from. `random` is for the tests.
 */
export function newCode(random = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32) {
  return String(100 + Math.floor(random() * 900))
}

export class Problem extends Error {
  constructor(message, status = 400) { super(message); this.status = status }
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
export const ACTIONS = ['make', 'reset', 'disable', 'enable', 'remove']

/** Read and check a request body: { action, tutee_id, username? }. */
export function parseRequest(body) {
  const b = body && typeof body === 'object' ? body : {}
  const action = String(b.action || '')
  if (!ACTIONS.includes(action)) throw new Problem(`Unknown action. Use ${ACTIONS.join(', ')}.`)
  const id = String(b.tutee_id || '')
  if (!UUID_RE.test(id)) throw new Problem('Say which student: tutee_id.')
  const out = { action, tuteeId: id }
  if (action === 'make' && b.username != null && String(b.username).trim()) {
    const u = foldName(b.username)
    if (!USERNAME_RE.test(u)) throw new Problem('A login name is 2 to 20 letters or digits.')
    out.username = u
  }
  return out
}

/** CORS headers for a request from `origin`: PRA Learn and its dev server only. */
export const ORIGINS = ['https://learn.pra.edu.vn', 'http://localhost:5201']
export function corsFor(origin) {
  return {
    'Access-Control-Allow-Origin': ORIGINS.includes(origin) ? origin : ORIGINS[0],
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    Vary: 'Origin',
  }
}
