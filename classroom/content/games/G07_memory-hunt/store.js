// content/games/G07_memory-hunt/store.js
// The hunt for the TV screen (staff only): loaded from and saved to the
// database for every staff login (learn_game_sets, 'memory-hunt'), with a copy
// in this browser for when the database cannot be reached. The first time it
// opens, the starting memories (memories.js) are saved with fresh codes, so the
// phones have a hunt and the codes on the printed signs stay the same.
import { api } from '../../../../src/lib/api.js'
import { newRoomCode } from '../../../src/lib/remote/room.js'
import { MEMORIES, STARTER, START_FINISH, START_FINISH_VN, START_TITLE, START_TITLE_VN } from './memories.js'
import { GAME, newCode, newId, newRound, tidy } from './hunt.js'

const COPY_KEY = 'learn:hunt:list'

// What the first starting list (7 Dec 2026: six memories, saved with no
// `starter`) held, to tell its memories apart from ones staff have edited.
// Keyed by clue (staff never had a reason to change these): the key of the
// memory that takes its place now, its title, the stories it was saved with
// (the first version's and the second's), and where its sign went.
const OLD_TITLE = 'Memory Hunt'
const OLD_TITLE_VN = 'Săn ký ức'
const OLD_FINISH = 'Show this screen at the front desk for your prize.'
const OLD_FINISH_VN = 'Hãy đưa màn hình này cho quầy lễ tân để nhận quà nhé.'
const REMOVED_KINDS = ['prints', 'ruler', 'pose']
const OLD = {
  'Year 7 drew a body on their classroom floor. Go back to the scene of the crime!': {
    key: 'y7-murder',
    title: 'The Year 7 Murder Mystery',
    stories: ['For Halloween, Year 7 built a crime scene: a body on the floor, jars of “organs”, fingerprints and six suspects. The younger classes came in as detectives.'],
    place: 'Year 7 classroom, where the body outline was',
  },
  'Year 7 dropped balls from up high and timed the fall. Where did they stand?': {
    key: 'drop-it',
    title: 'Drop It!',
    stories: [
      'Do heavy things fall faster? Year 7 timed balls dropped from 150 cm and from the balcony. First they found out how fast THEY are, with a falling ruler.',
      'Do heavy things fall faster? Year 7 dropped balls off the balcony to see how they fall, and timed every drop from the grass below.',
    ],
    place: 'The balcony rail above the courtyard, where the balls were dropped',
  },
  'Twice a day, the water climbs a bamboo pole. Find the gate to the river.': {
    key: 'tide-lab',
    title: 'The River Tide Pole',
    stories: ['Rivers have tides too! Year 7 stood a bamboo pole in our river and read the water on it four times a day for two weeks: 44 readings.'],
    place: 'The gate to the river (not at the water’s edge)',
  },
  // Thanksgiving's cooks: its photos went into Thanksgiving Lunch, and its sign
  // (the kitchen) became Mr. Seth's kitchen.
  'Who peeled the potatoes for 100 people? Find the kitchen.': {
    key: 'kitchen',
    changed: true,
    title: 'Thanksgiving: The Cooks',
    stories: ['Our older students helped cook the Thanksgiving lunch. On Wednesday they peeled potatoes and trimmed green beans. On Thursday, Upper Secondary finished the cooking and served the families.'],
    place: 'The kitchen',
  },
  'Where did more than 100 people eat lunch together?': {
    key: 'thanksgiving',
    title: 'Thanksgiving Lunch',
    stories: ['Families came for an American-style Thanksgiving lunch at tables on the grass. Then we played The Price Is Right: the closest guess took home a basket of shopping.'],
    place: 'The courtyard grass',
  },
  'Which class stands on one leg like a tree? Find their room.': {
    key: 'yoga',
    title: 'Year 1 Yoga',
    stories: ['Year 1 do yoga in class. They copy the poses from a video: tree pose, triangle pose, and some upside down!'],
    place: 'Year 1 classroom',
  },
}

/** A memory staff have edited, kept as it is but for a bonus question of a kind that was taken out. */
function keepEdited(m, start) {
  if (!REMOVED_KINDS.includes(m?.challenge?.kind)) return m
  return { ...m, challenge: start ? start.challenge : { kind: 'none' } }
}

/**
 * A hunt saved from an older starting list, brought up to this one (STARTER),
 * or null if it needs nothing. The hunt holds every starting memory, in the
 * starting order, then any memory staff added. A memory already saved keeps its
 * id, its code (so a printed sign still works) and whether it is on:
 *   - untouched (as the old starting list wrote it): it takes the new text,
 *     photos and bonus question, and the new place unless staff moved its sign;
 *   - edited by staff: kept as it is (a removed bonus kind becomes the new
 *     question), or, where its memory changed meaning, kept after the list.
 * A starting memory not yet saved gets a fresh code. Round and room stay.
 */
export function upgradeStarter(raw) {
  if (!raw || !Array.isArray(raw.memories) || (Number(raw.starter) || 0) >= STARTER) return null
  const byKey = new Map(MEMORIES.map((m) => [m.key, m]))
  const taken = new Map()
  const extra = []
  for (const m of raw.memories) {
    const old = OLD[m?.clue]
    const key = byKey.has(m?.key) ? m.key : old?.key
    const start = byKey.get(key)
    if (!start || taken.has(key)) { extra.push(keepEdited(m, null)); continue }
    const untouched = old && m.title === old.title && old.stories.includes(m.story)
    if (untouched) {
      const place = m.place && m.place !== old.place ? m.place : start.place
      taken.set(key, { ...start, id: m.id, code: m.code, on: m.on, place })
    } else if (old?.changed) {
      extra.push(keepEdited(m, null))
    } else {
      taken.set(key, { ...keepEdited(m, start), key })
    }
  }
  const memories = [
    ...MEMORIES.map((s) => taken.get(s.key) || { ...s, id: newId(), code: newCode(), on: true }),
    ...extra,
  ]
  return {
    ...raw,
    starter: STARTER,
    title: raw.title === OLD_TITLE ? START_TITLE : raw.title,
    titleVn: raw.titleVn === OLD_TITLE_VN ? START_TITLE_VN : raw.titleVn,
    finish: raw.finish === OLD_FINISH ? START_FINISH : raw.finish,
    finishVn: raw.finishVn === OLD_FINISH_VN ? START_FINISH_VN : raw.finishVn,
    memories,
  }
}

/** The hunt before anyone has edited it: memories.js with fresh codes. */
export const startingHunt = () => tidy({
  starter: STARTER,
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
    const upgraded = upgradeStarter(row?.data)
    if (upgraded) {
      const hunt = tidy(upgraded)
      return { hunt, ...(await saveHunt(hunt)) }
    }
    const saved = tidy(row?.data)
    if (saved) {
      writeCopy(saved)
      return { hunt: saved, where: 'shared', at: row.updated_at, by: row.updated_by }
    }
    const hunt = laptopCopy() || startingHunt()
    return { hunt, ...(await saveHunt(hunt)) }
  } catch (e) {
    return { hunt: laptopCopy() || startingHunt(), where: 'laptop', error: e?.message || String(e) }
  }
}

/** This browser's copy, brought up to the starting list like a saved hunt. */
function laptopCopy() {
  const copy = readCopy()?.hunt
  return tidy(upgradeStarter(copy) || copy)
}
