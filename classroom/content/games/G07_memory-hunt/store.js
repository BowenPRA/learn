// content/games/G07_memory-hunt/store.js
// The hunt for the TV screen (staff only): loaded from and saved to the
// database for every staff login (learn_game_sets, 'memory-hunt'), with a copy
// in this browser for when the database cannot be reached. The first time it
// opens, the starting memories (memories.js) are saved with fresh codes, so the
// phones have a hunt and the codes on the printed signs stay the same.
import { api } from '../../../../src/lib/api.js'
import { newRoomCode } from '../../../src/lib/remote/room.js'
import { MEMORIES, START_FINISH, START_FINISH_VN, START_TITLE, START_TITLE_VN } from './memories.js'
import { GAME, newCode, newId, newRound, tidy } from './hunt.js'

const COPY_KEY = 'learn:hunt:list'
// What the first version (live 7 Dec 2026, morning) saved, before Bowen asked for
// find-and-collect with one bonus question: its name, and its challenge kinds.
const OLD_TITLE = 'Memory Hunt'
const OLD_TITLE_VN = 'Săn ký ức'
const REMOVED_KINDS = ['prints', 'ruler', 'pose']

/**
 * A hunt saved by the first version, brought up to date, or null if it needs
 * nothing. Every memory keeps its id, its code (so printed signs still work),
 * whether it is on, and where its sign goes. If the hunt is still the untouched
 * starting list (the old name, the same titles and clues), each memory takes
 * the new starting text, photos and bonus question; otherwise only a challenge
 * of a removed kind is swapped for the starting bonus question of the memory
 * with the same clue, or none.
 */
export function upgradeOld(raw) {
  if (!raw || !Array.isArray(raw.memories)) return null
  const oldKinds = raw.memories.some((m) => REMOVED_KINDS.includes(m?.challenge?.kind))
  if (!oldKinds && raw.title !== OLD_TITLE) return null
  const byClue = new Map(MEMORIES.map((m) => [m.clue, m]))
  const untouched = raw.title === OLD_TITLE && raw.memories.length === MEMORIES.length
    && raw.memories.every((m, i) => m?.title === MEMORIES[i].title && m?.clue === MEMORIES[i].clue)
  const memories = raw.memories.map((m) => {
    const start = byClue.get(m?.clue)
    if (untouched && start) return { ...start, id: m.id, code: m.code, on: m.on, place: m.place || start.place }
    if (REMOVED_KINDS.includes(m?.challenge?.kind)) return { ...m, challenge: start ? start.challenge : { kind: 'none' } }
    return m
  })
  return {
    ...raw,
    title: raw.title === OLD_TITLE ? START_TITLE : raw.title,
    titleVn: raw.titleVn === OLD_TITLE_VN ? START_TITLE_VN : raw.titleVn,
    memories,
  }
}

/** The hunt before anyone has edited it: memories.js with fresh codes. */
export const startingHunt = () => tidy({
  title: START_TITLE,
  titleVn: START_TITLE_VN,
  finish: START_FINISH,
  finishVn: START_FINISH_VN,
  round: newRound(),
  room: newRoomCode(),
  memories: MEMORIES.map((m) => ({ ...m, id: newId(), code: newCode(), on: true })),
})

function readCopy() {
  try {
    const saved = JSON.parse(localStorage.getItem(COPY_KEY))
    return saved?.hunt ? saved : null
  } catch {
    return null
  }
}

function writeCopy(hunt) {
  try { localStorage.setItem(COPY_KEY, JSON.stringify({ hunt, at: Date.now() })) } catch { /* storage blocked */ }
}

/** Save the hunt: { where: 'shared' } once the database has it, else { where: 'laptop', error }. */
export async function saveHunt(hunt) {
  writeCopy(hunt)
  try {
    const at = await api.saveGameSet(GAME, hunt)
    return { where: 'shared', at }
  } catch (e) {
    return { where: 'laptop', error: e?.message || String(e) }
  }
}

/**
 * The hunt for the TV: { hunt, where, error }. `where` is 'shared' (in the
 * database, so the phones can read it) or 'laptop' (the database could not be
 * read or written: this browser's copy). The first time it opens, the starting
 * memories are saved, so the phones have a hunt and the codes on the signs stay.
 */
export async function loadHunt() {
  try {
    const row = await api.gameSet(GAME)
    const upgraded = upgradeOld(row?.data)
    if (upgraded) {
      const hunt = tidy(upgraded)
      return { hunt, ...(await saveHunt(hunt)) }
    }
    const saved = tidy(row?.data)
    if (saved) {
      writeCopy(saved)
      return { hunt: saved, where: 'shared', at: row.updated_at, by: row.updated_by }
    }
    const hunt = tidy(readCopy()?.hunt) || startingHunt()
    return { hunt, ...(await saveHunt(hunt)) }
  } catch (e) {
    return { hunt: tidy(readCopy()?.hunt) || startingHunt(), where: 'laptop', error: e?.message || String(e) }
  }
}
