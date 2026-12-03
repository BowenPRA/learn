// PRA Learn tutoring logins (learn.pra.edu.vn): makes a login for one of a tutor's own
// students, resets its secret code, blocks and unblocks it, and removes the student.
// Logins can only be made with the service role, which must never reach a browser.
// Kept apart from learn-accounts (PRA students' logins), so a change here cannot touch them.
//
// Who may call: a tutor (supabase/learn-tutoring.sql, learn_tutors), for their own
// students only. The function asks the database AS THE CALLER (learn_owns_tutee), the
// same SQL as the row level security. Office and head teachers get 403 like anyone else.
// Deployed with Verify JWT off: it checks every caller itself.
//
// A tutoring login is a PRA Learn student login: <name>@learn.pra.edu.vn, password
// <code>-learn, app_metadata { role: 'student', tutee_id }. It has no learn_accounts
// row, so it reaches no PRA class (learn_me() is null for it), only its own row in
// learn_tutees and the courses its tutor ticked.
//
// POST { action: 'make', tutee_id, username? } -> { tutee_id, name, username, pin }
//   username defaults to the student's name, folded ('Meelo' -> 'meelo').
// POST { action: 'reset', tutee_id }   -> { tutee_id, name, username, pin, signed_out }   a new code
// POST { action: 'disable', tutee_id } -> { tutee_id, active: false, signed_out }
// POST { action: 'enable', tutee_id }  -> { tutee_id, active: true }
// POST { action: 'remove', tutee_id }  -> { tutee_id, removed: true }   login, row and progress gone
//
// Codes are returned for the login card and never logged.
// Secrets: none of its own (SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, SUPABASE_ANON_KEY
// are set by Supabase). Setup: README.md here.

import { createClient } from 'npm:@supabase/supabase-js@2'
import { Problem, USERNAME_RE, corsFor, foldName, loginEmail, newCode, parseRequest, passwordFor } from './lib.js'

type Tutee = { id: string, name: string, username: string | null, user_id: string | null, active: boolean }

Deno.serve(async (req) => {
  const cors = corsFor(req.headers.get('origin') || '')
  const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } })
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  try {
    if (req.method !== 'POST') throw new Problem('Use POST.', 405)
    const url = Deno.env.get('SUPABASE_URL')!
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const anonKey = req.headers.get('apikey') || Deno.env.get('SUPABASE_ANON_KEY') || ''
    const jwt = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '')
    if (!jwt) throw new Problem('Sign in first.', 401)

    const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } })
    const { data: who, error: whoError } = await admin.auth.getUser(jwt)
    if (whoError || !who?.user) throw new Problem('Sign in first.', 401)
    const caller = createClient(url, anonKey, { global: { headers: { Authorization: `Bearer ${jwt}` } }, auth: { persistSession: false } })

    const body = parseRequest(await req.json().catch(() => ({})))
    const { data: owns, error: ownsError } = await caller.rpc('learn_owns_tutee', { p_tutee: body.tuteeId })
    if (ownsError) throw new Problem(`Could not check your account: ${ownsError.message}`, 500)
    if (owns !== true) throw new Problem('Only this student\'s tutor can change their login.', 403)

    const { data: row, error: rowError } = await admin.from('learn_tutees')
      .select('id, name, username, user_id, active').eq('id', body.tuteeId).maybeSingle()
    if (rowError) throw new Problem(`Could not read the student: ${rowError.message}`, 500)
    if (!row) throw new Problem('No such student.', 404)
    const e = row as Tutee
    const now = () => new Date().toISOString()

    // Sign the login out on every device (learn_tutee_end_sessions, service role only).
    const endSessions = async (userId: string) => {
      const { error } = await admin.rpc('learn_tutee_end_sessions', { p_user: userId })
      if (error) console.log(`learn-tutoring ${body.action}: sign-out failed`)
      return { signed_out: !error }
    }

    if (body.action === 'make') {
      if (e.user_id) throw new Problem(`${e.name} already has a login ("${e.username}"). Use Reset code for a new code.`, 409)
      const username = body.username || foldName(e.name)
      if (!USERNAME_RE.test(username)) throw new Problem('That name does not make a login name. Type one: 2 to 20 letters or digits.')
      // Taken by a PRA student or another tutoring student? (The login address is the same
      // for both, so it must be free in both.)
      const [{ data: a }, { data: t }] = await Promise.all([
        admin.from('learn_accounts').select('user_id').eq('username', username).maybeSingle(),
        admin.from('learn_tutees').select('id').eq('username', username).neq('id', e.id).maybeSingle(),
      ])
      if (a || t) throw new Problem(`"${username}" is already someone's login name. Type another one, e.g. "${username.slice(0, 18)}2".`, 409)
      const pin = newCode()
      const { data: created, error: createError } = await admin.auth.admin.createUser({
        email: loginEmail(username),
        password: passwordFor(pin),
        email_confirm: true,                                       // no email is sent
        app_metadata: { role: 'student', tutee_id: e.id },
      })
      if (createError || !created?.user) {
        const reason = createError?.message || 'no user came back'
        throw new Problem(/already|exists|registered/i.test(reason) ? `"${username}" is already a login name. Type another one.` : reason, 409)
      }
      const { error: upError } = await admin.from('learn_tutees')
        .update({ user_id: created.user.id, username, active: true, pin_set_at: now(), updated_at: now() })
        .eq('id', e.id).is('user_id', null)
      if (upError) {
        await admin.auth.admin.deleteUser(created.user.id)          // leave no login without its row
        throw new Problem(upError.code === '23505' ? `"${username}" is already someone's login name.` : upError.message, 409)
      }
      console.log('learn-tutoring make: 1')
      return reply({ tutee_id: e.id, name: e.name, username, pin })
    }

    if (body.action === 'remove') {
      if (e.user_id) {
        const { error } = await admin.auth.admin.deleteUser(e.user_id)
        if (error) throw new Problem(`Could not remove the login: ${error.message}`, 500)
      }
      const { error } = await admin.from('learn_tutees').delete().eq('id', e.id)
      if (error) throw new Problem(`The login is gone but the student is still listed: ${error.message}`, 500)
      console.log('learn-tutoring remove: 1')
      return reply({ tutee_id: e.id, removed: true })
    }

    // reset, disable, enable: a student who already has a login
    if (!e.user_id) throw new Problem(`${e.name} has no login yet. Make one first.`, 404)

    if (body.action === 'reset') {
      const pin = newCode()
      const { error: e1 } = await admin.auth.admin.updateUserById(e.user_id, { password: passwordFor(pin) })
      if (e1) throw new Problem(`Could not set the secret code: ${e1.message}`, 500)
      await admin.from('learn_tutees').update({ pin_set_at: now(), updated_at: now() }).eq('id', e.id)
      const out = await endSessions(e.user_id)
      console.log('learn-tutoring reset: 1')
      return reply({ tutee_id: e.id, name: e.name, username: e.username, pin, ...out })
    }

    const active = body.action === 'enable'
    const { error: e3 } = await admin.auth.admin.updateUserById(e.user_id, { ban_duration: active ? 'none' : '876000h' })
    if (e3) throw new Problem(`Could not ${active ? 'unblock' : 'block'} the login: ${e3.message}`, 500)
    const { error: e4 } = await admin.from('learn_tutees').update({ active, updated_at: now() }).eq('id', e.id)
    if (e4) throw new Problem(`The login changed but was not noted: ${e4.message}`, 500)
    if (active) return reply({ tutee_id: e.id, active })
    const out = await endSessions(e.user_id)
    console.log('learn-tutoring disable: 1')
    return reply({ tutee_id: e.id, active, ...out })
  } catch (err) {
    const status = err instanceof Problem ? err.status : 500
    return reply({ error: err instanceof Error ? err.message : String(err) }, status)
  }
})
