// The real backend: The Current's Supabase project, through row level security and
// the learn_* functions in supabase/learn-schema.sql. Every method here has the
// same shape in the demo backend (demo/backend.js).
import { supabase, setSharedDevice } from './supabase.js'
import { CODE_LENGTH, LOGIN_DOMAIN, PASSWORD_SUFFIX, USERNAME_RE, foldName } from '../../supabase/functions/learn-accounts/lib.js'
import { isLearnClass } from '../data/subjects.js'

const PACK_FIELDS = 'id, slug, class_key, title, title_vn, content, status, opens_on, due_on, version, published_at, request_id'
import { problem } from './problem.js'
const offline = (e) => /fetch|network|failed to|load failed/i.test(e?.message || '')
// A sign-in that failed: a wrong name or code, too many tries, the site not answering, or no
// connection (which has no status).
const signInProblem = (e) => problem(e.status === 400 ? 'wrong' : e.status === 429 ? 'tooMany' : e.status >= 500 ? 'server' : 'offline', e.message)
const must = ({ data, error }) => {
  if (error) throw problem(offline(error) ? 'offline' : 'server', error.message)
  return data
}

export const live = {
  demo: false,

  async session() {
    const { data } = await supabase.auth.getSession()
    return data.session
  },
  onChange(cb) {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => cb(session))
    return () => data.subscription.unsubscribe()
  },

  /** Nickname + secret code (the student number, 3 digits), as on the old Dashboard. */
  async signInStudent(username, pin, shared) {
    const u = foldName(username)
    const p = String(pin || '').replace(/\D/g, '')
    if (!USERNAME_RE.test(u) || p.length < CODE_LENGTH) throw problem('wrong')
    setSharedDevice(!!shared)
    const { data, error } = await supabase.auth.signInWithPassword({ email: `${u}@${LOGIN_DOMAIN}`, password: `${p}${PASSWORD_SUFFIX}` })
    if (error) throw signInProblem(error)
    if (data.user?.app_metadata?.role !== 'student') {
      await supabase.auth.signOut({ scope: 'local' })
      throw problem('notStudent')
    }
  },

  /** The Current's login: email + password, or a short name mapped as The Current maps it. */
  async signInStaff(identifier, password) {
    let email = String(identifier || '').trim()
    let pw = String(password || '')
    if (!email.includes('@')) { email = `${email.toLowerCase()}@science.local`; pw = `${pw.trim()}-y8s` }
    setSharedDevice(false)
    const { error } = await supabase.auth.signInWithPassword({ email, password: pw })
    if (error) throw signInProblem(error)
  },

  // This device only: Supabase's default signs the person out everywhere.
  async signOut() {
    await supabase.auth.signOut({ scope: 'local' })
    setSharedDevice(false)
  },

  /**
   * Who is signed in: { kind: 'student', name, year_group, username } | { kind: 'staff', name, classes, tutor } | { kind: 'none' }.
   * A tutoring student (supabase/learn-tutoring.sql) is a student with `tutee: true` and
   * the `courses` their tutor gave them, and no year group.
   */
  async me(session) {
    if (!session) return null
    if (session.user?.app_metadata?.role === 'student') {
      if (session.user.app_metadata.tutee_id) {
        const info = must(await supabase.rpc('learn_tutee_me'))
        return info ? { kind: 'student', tutee: true, year_group: null, extra_classes: [], ...info } : { kind: 'none' }
      }
      const info = must(await supabase.rpc('learn_me_info'))
      return info ? { kind: 'student', ...info } : { kind: 'none' }
    }
    // learn_is_tutor fails until learn-tutoring.sql has run: then nobody is a tutor.
    const [classes, name, tutor] = await Promise.all([supabase.rpc('learn_my_classes'), supabase.rpc('learn_who'), supabase.rpc('learn_is_tutor')])
    const list = (must(classes) || []).filter((c) => isLearnClass(c.class_key))
    const isTutor = !tutor.error && tutor.data === true
    return list.length || isTutor ? { kind: 'staff', name: must(name) || '', classes: list, tutor: isTutor } : { kind: 'none' }
  },

  /** A student's open packs (row level security leaves only theirs) and their progress. */
  async myPacks() {
    const [packs, progress] = await Promise.all([
      supabase.from('learn_packs').select(PACK_FIELDS).eq('status', 'published').order('published_at', { ascending: false }),
      supabase.from('learn_progress').select('*'),
    ])
    return { packs: must(packs) || [], progress: must(progress) || [] }
  },

  /** One pack by its link, with the signed-in student's progress on it (none for staff). */
  async pack(slug) {
    const row = must(await supabase.from('learn_packs').select(PACK_FIELDS).eq('slug', slug).maybeSingle())
    if (!row) return null
    // A teacher may read the whole class's rows; one of those would open as their own.
    const { data: s } = await supabase.auth.getSession()
    if (s.session?.user?.app_metadata?.role !== 'student') return { pack: row, progress: [] }
    const progress = must(await supabase.from('learn_progress').select('*').eq('pack_id', row.id))
    return { pack: row, progress: progress || [] }
  },

  async save(packId, part, items, done) {
    return must(await supabase.rpc('learn_save', { p_pack: packId, p_part: part, p_items: items, p_done: !!done }))
  },

  /** The staff member's classes in PRA Learn's learning areas only (LEARN_SUBJECTS). */
  async classes() { return (must(await supabase.rpc('learn_my_classes')) || []).filter((c) => isLearnClass(c.class_key)) },
  async classOverview(classKey) { return must(await supabase.rpc('learn_class_overview', { p_class: classKey })) },
  async misses(packId) { return must(await supabase.rpc('learn_pack_misses', { p_pack: packId })) || [] },

  /** Open, hide or date a pack (a teacher of the class may change only these). */
  async updatePack(packId, patch) {
    const allowed = Object.fromEntries(Object.entries(patch).filter(([k]) => ['status', 'opens_on', 'due_on'].includes(k)))
    return must(await supabase.from('learn_packs').update(allowed).eq('id', packId).select('id, status, opens_on, due_on').single())
  },

  /** The learn-accounts Edge Function: make / reset / disable / enable. */
  async accounts(body) {
    const { data, error } = await supabase.functions.invoke('learn-accounts', { body })
    if (error) {
      let msg = error.message
      try { msg = (await error.context?.json())?.error || msg } catch { /* not JSON */ }
      throw problem('server', msg)
    }
    return data
  },

  /**
   * Tutoring (supabase/learn-tutoring.sql), for a tutor only: their own students
   * [{ id, name, username, courses, login: 'none' | 'on' | 'off', last_seen }] and those
   * students' unit progress [{ tutee_id, unit_key, part, best, last, runs }].
   */
  async tutees() {
    const [list, progress] = await Promise.all([supabase.rpc('learn_my_tutees'), supabase.rpc('learn_tutees_progress')])
    return { tutees: must(list) || [], progress: must(progress) || [] }
  },
  async addTutee(name) { return must(await supabase.rpc('learn_tutee_add', { p_name: name })) },
  /** Rename a student and/or set their courses (['ADD_MATH']); leave one out to keep it. */
  async updateTutee(id, { name = null, courses = null } = {}) {
    return must(await supabase.rpc('learn_tutee_update', { p_tutee: id, p_name: name, p_courses: courses }))
  },
  /** The learn-tutoring Edge Function: make / reset / disable / enable / remove one student's login. */
  async tutoring(body) {
    const { data, error } = await supabase.functions.invoke('learn-tutoring', { body })
    if (error) {
      let msg = error.message
      try { msg = (await error.context?.json())?.error || msg } catch { /* not JSON */ }
      throw problem('server', msg)
    }
    return data
  },

  /** Signed links (an hour) for a pack's pictures: { 'lift.webp': 'https://…' }. */
  async assetUrls(packId, names) {
    if (!names.length) return {}
    const { data, error } = await supabase.storage.from('learn-packs').createSignedUrls(names.map((n) => `${packId}/${n}`), 3600)
    if (error) return {}
    return Object.fromEntries((data || []).filter((d) => d.signedUrl).map((d) => [d.path.split('/').slice(1).join('/'), d.signedUrl]))
  },

  /** A classroom game's list as its host edited it (supabase/learn-games.sql), staff only:
   *  { data, updated_at, updated_by }, or null when nobody has saved one yet. */
  async gameSet(game) { return must(await supabase.rpc('learn_game_set', { p_game: game })) },
  /** Save a game's list for every staff login. Returns when it was saved. */
  async saveGameSet(game, data) { return must(await supabase.rpc('learn_save_game_set', { p_game: game, p_data: data })) },
  /** Memory Hunt on a family's phone, no login (supabase/learn-hunt.sql): each memory's
   *  clue only, or null before the hunt has been opened on the TV. */
  async huntBook() { return must(await supabase.rpc('learn_hunt_book')) },
  /** One memory for the secret code on its QR sign, or null. */
  async huntMemory(code) { return must(await supabase.rpc('learn_hunt_memory', { p_code: code })) },
  /** Every memory switched on, for the page anyone with the link can open
   *  (learn.pra.edu.vn/memories): no codes, no sign places. Null before the TV saved a hunt. */
  async huntGallery() { return must(await supabase.rpc('learn_hunt_gallery')) },
}
