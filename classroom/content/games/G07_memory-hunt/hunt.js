// content/games/G07_memory-hunt/hunt.js
// The hunt's data and where it is kept, shared by the TV screen (board.jsx,
// editor.jsx, signs.jsx) and the families' phones (phone.jsx).
//
// THE HUNT (edited on the TV, saved for every staff login in learn_game_sets as
// the 'memory-hunt' row, with a copy in this browser):
//   { v: 1, starter, title, titleVn, finish, finishVn, round, room, memories: [memory] }
//   memory: { id, code, on, key?, title, titleVn, tag, when, place, clue, clueVn,
//             story, storyVn, photos: [{ src, alt }], challenge, links: [{ label, labelVn, url, urlVn }] }
//   challenge: the bonus question: { kind: 'choice' | 'none', q, qVn,
//                options: [{ t, tVn }], answer, after, afterVn }
//
// `code` is the secret on a memory's QR sign: a phone collects a memory only by
// scanning (or typing) it. `place` is where the sign goes, for staff. `round`
// changes when staff start a new hunt: every phone's book starts again empty.
// `room` names the realtime channel the phones report to the TV on. `starter`
// is the starting list the hunt was last brought up to (memories.js STARTER),
// and a starting memory's `key` names it for that (store.js).
//
// Loading and saving the hunt for staff is store.js, which alone holds the
// starting memories, so a phone's download carries no memory it has not found.
//
// THE PHONES read the hunt with no login, through supabase/learn-hunt.sql:
// learn_hunt_book() (each memory's clue, nothing more) and learn_hunt_memory(code).
// THE SHARED PAGE (learn.pra.edu.vn/memories, gallery.jsx) reads every memory
// switched on through learn_hunt_gallery(): never a code or where a sign is.
// In demo mode (?demo) the demo backend cuts the same views from this browser's copy.
import { api } from '../../../../src/lib/api.js'
import { newRoomCode } from '../../../src/lib/remote/room.js'

export const GAME = 'memory-hunt'
// Its name (Bowen, 10 Dec 2026: "rename it memory photo safari"; it was the
// Quarter 2 Memory Hunt). The game key, the folder and the /hunt addresses kept
// the old name: the printed QR signs and the saved hunt depend on them.
export const TITLE = 'Memory Photo Safari'
export const TITLE_VN = 'Săn ảnh kỷ niệm'
export const FIND_PTS = 100 // for finding a memory: where the points come from
export const CHALLENGE_PTS = 50 // for the bonus question's right answer
export const KINDS = ['choice', 'none']
export const KIND_NAMES = { choice: 'A multiple-choice question', none: 'No bonus question' }
export const TOPIC = (room) => `memory-hunt-${room}`
export const SHORT_ADDRESS = 'learn.pra.edu.vn/hunt'
export const MEMORIES_MAX = 30
export const PHOTOS_MAX = 8
export const LINKS_MAX = 4

const CODE_LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

export const newId = () => Math.random().toString(36).slice(2, 10)
export const newRound = () => `r${Date.now().toString(36)}`
export const newCode = () => Array.from({ length: 6 }, () => CODE_LETTERS[Math.floor(Math.random() * CODE_LETTERS.length)]).join('')
/** What a person typed or a QR carried, as a code: capitals and digits only. */
export const cleanCode = (s) => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12)

const line = (s, max = 120) => String(s ?? '').replace(/\s+/g, ' ').trim().slice(0, max)
const para = (s, max = 600) => String(s ?? '').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, max)
const https = (s) => (/^https:\/\/[^\s"'<>]+$/.test(String(s || '').trim()) ? String(s).trim().slice(0, 500) : '')

function tidyChallenge(c) {
  const kind = KINDS.includes(c?.kind) ? c.kind : 'none'
  const out = { kind, q: line(c?.q, 240), qVn: line(c?.qVn, 240), after: para(c?.after, 400), afterVn: para(c?.afterVn, 400) }
  if (kind === 'choice') {
    out.options = (Array.isArray(c?.options) ? c.options : []).slice(0, 4).map((o) => ({ t: line(o?.t, 60), tVn: line(o?.tVn, 60) }))
    const n = Number.parseInt(c?.answer, 10)
    out.answer = Number.isFinite(n) && n >= 0 && n < out.options.length ? n : 0
  }
  return out
}

/** One memory, made safe. `forPhone` leaves out the code and where the sign is. */
export function tidyMemory(m, forPhone = false) {
  const out = {
    id: String(m?.id || newId()).replace(/[^a-z0-9]/gi, '').slice(0, 12) || newId(),
    on: m?.on !== false,
    title: line(m?.title, 80),
    titleVn: line(m?.titleVn, 80),
    tag: line(m?.tag, 40),
    when: line(m?.when, 60),
    clue: line(m?.clue, 200),
    clueVn: line(m?.clueVn, 200),
    story: para(m?.story),
    storyVn: para(m?.storyVn),
    photos: (Array.isArray(m?.photos) ? m.photos : []).map((p) => ({ src: https(p?.src), alt: line(p?.alt, 200) })).filter((p) => p.src).slice(0, PHOTOS_MAX),
    challenge: tidyChallenge(m?.challenge),
    links: (Array.isArray(m?.links) ? m.links : [])
      .map((l) => ({ label: line(l?.label, 90), labelVn: line(l?.labelVn, 90), url: https(l?.url), urlVn: https(l?.urlVn) }))
      .filter((l) => l.url).slice(0, LINKS_MAX),
  }
  if (!forPhone) {
    const code = cleanCode(m?.code)
    out.code = code.length >= 4 ? code : newCode()
    out.place = line(m?.place, 120)
    const key = line(m?.key, 30)
    if (key) out.key = key
  }
  return out
}

/** Any saved hunt, made safe: the right fields, trimmed, every code different. */
export function tidy(raw) {
  if (!raw || !Array.isArray(raw.memories)) return null
  const seen = new Set()
  const memories = raw.memories.slice(0, MEMORIES_MAX).map((m) => {
    const t = tidyMemory(m)
    while (seen.has(t.code)) t.code = newCode()
    seen.add(t.code)
    return t
  })
  return {
    v: 1,
    starter: Number.isInteger(raw.starter) && raw.starter > 0 ? raw.starter : 0,
    title: line(raw.title, 60) || TITLE,
    titleVn: line(raw.titleVn, 60),
    finish: para(raw.finish, 300),
    finishVn: para(raw.finishVn, 300),
    round: /^[a-z0-9]{2,20}$/i.test(raw.round || '') ? raw.round : newRound(),
    room: /^[A-Z0-9]{4}$/.test(raw.room || '') ? raw.room : newRoomCode(),
    memories,
  }
}

/** Whether a memory can be played: switched on, with a title, a clue and a photo. */
export const playable = (m) => m.on && Boolean(m.title) && Boolean(m.clue) && m.photos.length > 0

// ── Phones: only what a family has earned ─────────────────────────────────

/** The hunt as a phone sees it, or null if nobody has opened it on the TV yet. */
export async function fetchBook() {
  const raw = await api.huntBook()
  if (!raw || !Array.isArray(raw.memories)) return null
  return {
    title: line(raw.title, 60) || TITLE,
    titleVn: line(raw.titleVn, 60),
    finish: para(raw.finish, 300),
    finishVn: para(raw.finishVn, 300),
    round: String(raw.round || ''),
    room: String(raw.room || ''),
    memories: raw.memories.map((m) => ({ id: String(m?.id || ''), clue: line(m?.clue, 200), clueVn: line(m?.clueVn, 200) })).filter((m) => m.id),
  }
}

/** One memory for the code on its sign, or null for a code that is not one. */
export async function fetchMemory(code) {
  const c = cleanCode(code)
  if (c.length < 4) return null
  const raw = await api.huntMemory(c)
  return raw ? tidyMemory(raw, true) : null
}

/** Every memory switched on, for the page anyone with the link can open: { title, titleVn, memories }, or null before the TV has saved a hunt. */
export async function fetchGallery() {
  const raw = await api.huntGallery()
  if (!raw || !Array.isArray(raw.memories)) return null
  return {
    title: line(raw.title, 60) || TITLE,
    titleVn: line(raw.titleVn, 60),
    memories: raw.memories.map((m) => tidyMemory(m, true)),
  }
}

// ── Addresses ──────────────────────────────────────────────────────────────

/** Where a QR sends a phone: the start (no code) or one memory. Short on the live site. */
export function huntUrl(code = '') {
  const { origin, search, hostname } = window.location
  if (hostname === 'learn.pra.edu.vn') return code ? `${origin}/hunt/#${code}` : `${origin}/hunt/`
  return `${origin}/classroom/${search}#/hunt${code ? `/${code}` : ''}`
}

/** The page anyone with the link can open (gallery.jsx). Short on the live site. */
export function galleryUrl() {
  const { origin, search, hostname } = window.location
  if (hostname === 'learn.pra.edu.vn') return `${origin}/memories`
  return `${origin}/classroom/${search}#/memories`
}

/** A Palm River Post photo at phone size (the newsletter keeps an 800 px copy of each). */
export const smaller = (src) => String(src || '').replace(/-1600\.jpg$/, '-800.jpg')

// ── A family's book, kept on its phone ─────────────────────────────────────

const ME_KEY = 'learn:hunt:me'
const BOOK_KEY = 'learn:hunt:book'

function readKey(key, round) {
  try {
    const v = JSON.parse(localStorage.getItem(key))
    return v && v.round === round ? v : null
  } catch {
    return null
  }
}
function writeKey(key, v) {
  try { localStorage.setItem(key, JSON.stringify(v)) } catch { /* private window: this visit only */ }
}

/** The team on this phone for this round: { round, id, name, emoji, color }, or null. */
export const readMe = (round) => readKey(ME_KEY, round)
export const writeMe = (me) => writeKey(ME_KEY, me)

/** This phone's book for this round: { round, found: { [id]: { at, memory, ch } } } (ch: the bonus question's answer). */
export const readFound = (round) => readKey(BOOK_KEY, round) || { round, found: {} }
export const writeFound = (book) => writeKey(BOOK_KEY, book)

/** A family's points: 100 a memory found, and 50 for each bonus question answered right. */
export function pointsOf(found, ids) {
  return Object.entries(found || {}).reduce((sum, [id, f]) => (ids && !ids.includes(id) ? sum : sum + FIND_PTS + (f?.ch?.pts || 0)), 0)
}
