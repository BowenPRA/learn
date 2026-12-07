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
