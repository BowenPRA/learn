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
// The hunt's names before it was the Memory Photo Safari (lists 1 to 4): a
// saved title still one of these was never typed by staff, so it takes the new name.
const OLD_TITLES = ['Memory Hunt', 'Quarter 2 Memory Hunt']
const OLD_TITLES_VN = ['Săn ký ức', 'Săn ký ức Quý 2']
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

// The second, third and fourth starting lists (7 and 10 Dec 2026, `starter: 2`, 3 and 4):
// a fingerprint of every field of each memory as that list wrote it, in FIELDS
// order. A saved field with the same fingerprint was never edited, so it takes
// the new list's wording; a field staff changed on the TV (a sign's place, a
// title) stays.
const FIELDS = ['title', 'titleVn', 'tag', 'when', 'place', 'clue', 'clueVn', 'story', 'storyVn', 'photos', 'challenge', 'links']
const SECOND = {
  'y7-murder': '5fx4to 17x4zro urn9fl 1qf726o br9mp1 cua6wo zr7jjy e63l5y 1oj9gkj womrtj 19cfjla 1brhpd3',
  'drop-it': '1d8fb1a f6p0yl 10p41r3 13ucjkt wkjx0y 1kfr7nd 1mspsz9 rw3cnw qm9xct 16lbov6 1dldclt 127wb2v',
  'tide-lab': '1d6cwdl 1p2gfwx 10p41r3 169dfmy cgjbc3 1kddrbe 8h6bl0 mi1rlu qz6onp 109vtkb zzfksf 1bm7cnb',
  yoga: '1nhrwbr 14b6fu2 tmhf8h d24f23 50x1na 1weykn 36lcjf r70z9l 186iadu b6o9gt dkhofc 1h4kd7y',
  thanksgiving: '1ipp7zo 15l0tk7 1dbwxda 2g1cpp 1hgmlct 1mzejxq 6siusz joz6x9 xbx14v 3okyr1 1h3s6nw 1hqcshv',
  kitchen: '12h2oby fnavn6 tmhf8h gel9fn 1lt6foa 1lg1w0g n95b7c 1ul1ifq 1ba30yr 1olk91w 28jwv0 jkwens',
  carnival: 'v0hqrr rw0fwc 1dbwxda 125fd4d 1p3lol7 171asdk 17yjfah edjee7 lbenqy 19rk6p7 1cymw5v iqc9ys',
  'dress-up': 'jgickl bhcshe 1dbwxda fx4z4m ym7zqt 1fsa33m 62u7rd kh6xxx xw1256 qanbjg 185e19i 1brhpd3',
  'stay-and-play': '1r0rk58 ybimq0 1gkzc91 en9kkz 10cv0cs 1w5b66f 7mztm3 s73nf3 i837hf xvi5aa 1ceehz9 1h4kd7y',
  'vn-pride': '1iiah08 1q6rgmp 1dbwxda 1vwoz3c 16ac1af 1fwtedl 6v0hst 15swxke 28lngv jygpjp 16k1paw 1cyki77',
  'kindness-wall': '1pxzzn 1m1aku1 1wibirr 1jhoz8b l3xnv5 4e1cw veleio hre9el sh5cyi 3pof6r vbgysh 1h4kd7y',
  'bottle-snake': '1xpknkq 1gx3bsv 1wibirr d24f23 a2b8ok 18wgulb 1nrom6j 1xgj6hu 1f0ro79 1bq7ngf 1fdfnpc 16d9d69',
  ornaments: '1ueekx8 177wqmq 1wibirr 12vdzpq 1r0ymy4 1vw8jth 8w40in y1en2x b6kic5 2rj5zo 1md5fgj jkwens',
  mobius: '1rzjfnk 1kxp4u7 tmhf8h 12vdzpq f35x1p lx2fga ifsc0h 4d87u2 m27ejg 1o442zu jiykjs jkwens',
  'haunted-house': 'y542o9 1kwzawb 1fm5cbs 1e9nt5v 1ih21ce 14lt8kc 1apfn6s 11i3okz 12kqzbg qvpl62 1czfd23 1brhpd3',
  'nursery-plants': '1g0t7xi 1t7vx4c 1cgaln7 1e9nt5v 1gqqhcs egcxcu 1m8g2q0 1aex402 3s5ziu jxufec 1ubvdf9 1pd20ob',
  butterflies: 'j0ausi 15cb4dq 1cgaln7 d24f23 t4slkb 1gehhpn 1173kwm 12j3s89 17dcczl 1vfti7o 10ejpbj 1ydjioo',
  chia: '1wl9nwf 1w79fxq smxhld 1e9nt5v monjqa gb74ew 19urpll vsv2vf 1e3bzep 1ddmjft 1m7ex9n 1pd20ob',
  'kg-science': 'zcv81q 6q6fsc smxhld 1yk2nsc i6a24t dcdkho 113yh99 x7b0h3 1kne99r kk73rm 11ksl4u 1jhpwe9',
  'ey-cooks': '87hm8z 1o6okl4 4phbe8 lxkafa 1313eaj u148m xdl7xa 15x05ct kkluw9 1xvpsen 1lxk54c 1174mnb',
}
const THIRD = {
  'y7-murder': '5fx4to 17x4zro urn9fl 1qf726o br9mp1 cua6wo zr7jjy e63l5y 1oj9gkj womrtj 19cfjla 1brhpd3',
  'drop-it': '1d8fb1a f6p0yl 10p41r3 13ucjkt wkjx0y 1kfr7nd 1mspsz9 rw3cnw qm9xct 16lbov6 1dldclt 127wb2v',
  'tide-lab': '1d6cwdl 1p2gfwx 10p41r3 169dfmy cgjbc3 1kddrbe 8h6bl0 mi1rlu qz6onp 109vtkb zzfksf 1bm7cnb',
  yoga: '1nhrwbr 14b6fu2 1wibirr d24f23 50x1na 1p4eabl 1qjhqgs 18qbmbp e23bnz b6o9gt 1pthwdu 1h4kd7y',
  thanksgiving: '1ipp7zo 15l0tk7 1dbwxda 2g1cpp 1hgmlct 1mzejxq 6siusz 1f1xiy8 1qs8wlk 3okyr1 18bg42u 1hqcshv',
  kitchen: '12h2oby fnavn6 tmhf8h gel9fn 1lt6foa 19f3oi6 snmn8h lxzxlk 1bawzzg 1olk91w vedwb7 jkwens',
  carnival: 'v0hqrr rw0fwc 1dbwxda 125fd4d 1p3lol7 hklvds 1b4dpvo 99guhy 7b70er 19rk6p7 15ui1zm iqc9ys',
  'dress-up': 'jgickl bhcshe 1dbwxda fx4z4m ym7zqt bdtwxy v4j34i y6o06u 1r60oeo qanbjg 1p93wiy 1brhpd3',
  'stay-and-play': '1r0rk58 ybimq0 1gkzc91 en9kkz 10cv0cs 1pkjfvj rggo5 rehmmz 1hn3gqo xvi5aa 8320ed 1h4kd7y',
  'vn-pride': '1iiah08 1q6rgmp 1dbwxda 1vwoz3c 16ac1af 1fwtedl 6v0hst w42i84 8thsrb jygpjp 5zvob3 1cyki77',
  'kindness-wall': '1pxzzn 1m1aku1 1wibirr 1jhoz8b l3xnv5 1tqvulc 1hpni3l 1smyunm 1qfqj8p 3pof6r 3cq43v 1h4kd7y',
  'bottle-snake': '1xpknkq 1gx3bsv 1wibirr d24f23 a2b8ok zhog8 ugtw9c 1h2i8rp hxku4z 1bq7ngf 7g8vvv 16d9d69',
  ornaments: '1ueekx8 177wqmq 1wibirr 12vdzpq 1r0ymy4 1b0oyvb p9a7v9 1x4ifbs f0odrz 2rj5zo 7g8vvv jkwens',
  mobius: '1rzjfnk 1kxp4u7 tmhf8h 12vdzpq f35x1p r8kz3j 49sonj 14vg3kn 193en9b 1o442zu 7g8vvv jkwens',
  'haunted-house': 'y542o9 1kwzawb 1fm5cbs 1e9nt5v 1ih21ce 1vgx5bo gka016 1mxmal0 1h0o0cw qvpl62 7g8vvv 1brhpd3',
  'nursery-plants': '1g0t7xi 1t7vx4c 1cgaln7 1e9nt5v 1gqqhcs 1n8ls2u 45pbzc ko54c7 1vsfpbz jxufec 7g8vvv 1pd20ob',
  butterflies: 'j0ausi 15cb4dq 1cgaln7 d24f23 t4slkb 1mlix7h 1ifoldo oppdfx 11xs30n 1vfti7o 7g8vvv 1ydjioo',
  chia: '1wl9nwf 1w79fxq smxhld 1e9nt5v monjqa fbk6d8 1c27t4p 3f626 1earb8g 1ddmjft 7g8vvv 1pd20ob',
  'kg-science': 'zcv81q 6q6fsc smxhld 1yk2nsc i6a24t 9400rv 19t9v9e 19ewm23 sji6o7 kk73rm 7g8vvv 1jhpwe9',
  'ey-cooks': '87hm8z 1o6okl4 4phbe8 lxkafa 15de3k9 bqztwr 105xhfg l1u29h 1tq8t16 1xvpsen 7g8vvv 1174mnb',
}
const FOURTH = {
  'y7-murder': '5fx4to 17x4zro urn9fl 1qf726o br9mp1 j8urh agnfz8 e63l5y 1oj9gkj womrtj nfc5o6 1brhpd3',
  'drop-it': '1d8fb1a f6p0yl 10p41r3 13ucjkt wkjx0y 1kfr7nd 1mspsz9 rw3cnw qm9xct 16lbov6 1dldclt 127wb2v',
  'tide-lab': '1d6cwdl 1p2gfwx 10p41r3 169dfmy cgjbc3 1kddrbe 8h6bl0 mi1rlu qz6onp 109vtkb stdq65 1bm7cnb',
  yoga: '1nhrwbr 14b6fu2 1wibirr d24f23 50x1na 1p4eabl 1qjhqgs 18qbmbp e23bnz b6o9gt 1pthwdu 1h4kd7y',
  thanksgiving: '1ipp7zo 15l0tk7 1dbwxda 2g1cpp 1hgmlct 1mzejxq 6siusz 1f1xiy8 1qs8wlk 3okyr1 18bg42u 1hqcshv',
  kitchen: '12h2oby fnavn6 tmhf8h gel9fn 1lt6foa 19f3oi6 snmn8h lxzxlk 1bawzzg 1olk91w vedwb7 jkwens',
  carnival: 'v0hqrr rw0fwc 1dbwxda 125fd4d 1p3lol7 hklvds 1b4dpvo 99guhy 7b70er 19rk6p7 15ui1zm iqc9ys',
  'dress-up': 'jgickl bhcshe 1dbwxda fx4z4m ym7zqt bdtwxy v4j34i y6o06u 1r60oeo qanbjg 1p93wiy 1brhpd3',
  'stay-and-play': '1r0rk58 ybimq0 1gkzc91 en9kkz 10cv0cs 1pkjfvj rggo5 rehmmz 1hn3gqo xvi5aa 8320ed 1h4kd7y',
  'vn-pride': '1iiah08 1q6rgmp 1dbwxda 1vwoz3c 16ac1af 1fwtedl 6v0hst w42i84 8thsrb jygpjp 5zvob3 1cyki77',
  'kindness-wall': '1pxzzn 1m1aku1 1wibirr 1jhoz8b l3xnv5 1tqvulc 1hpni3l 1smyunm 1qfqj8p 3pof6r 3cq43v 1h4kd7y',
  'bottle-snake': '1xpknkq 1gx3bsv 1wibirr d24f23 a2b8ok zhog8 ugtw9c 1h2i8rp hxku4z 1bq7ngf 7g8vvv 16d9d69',
  ornaments: '1ueekx8 177wqmq 1wibirr 12vdzpq 1r0ymy4 1b0oyvb p9a7v9 1x4ifbs f0odrz 2rj5zo 7g8vvv jkwens',
  mobius: '1rzjfnk 1kxp4u7 tmhf8h 12vdzpq f35x1p r8kz3j 49sonj 14vg3kn 193en9b 1o442zu 7g8vvv jkwens',
  'haunted-house': 'y542o9 1kwzawb 1fm5cbs 1e9nt5v 1ih21ce 1vgx5bo gka016 1mxmal0 1h0o0cw qvpl62 7g8vvv 1brhpd3',
  'nursery-plants': '1g0t7xi 1t7vx4c 1cgaln7 1e9nt5v 1gqqhcs 1n8ls2u 45pbzc ko54c7 1vsfpbz jxufec 7g8vvv 1pd20ob',
  butterflies: 'j0ausi 15cb4dq 1cgaln7 d24f23 t4slkb 1mlix7h 1ifoldo oppdfx 11xs30n 1vfti7o 7g8vvv 1ydjioo',
  chia: '1wl9nwf 1w79fxq smxhld 1e9nt5v monjqa fbk6d8 1c27t4p 3f626 1earb8g 1ddmjft 7g8vvv 1pd20ob',
  'kg-science': 'zcv81q 6q6fsc smxhld 1yk2nsc i6a24t 9400rv 19t9v9e 19ewm23 sji6o7 kk73rm 7g8vvv 1jhpwe9',
  'ey-cooks': '87hm8z 1o6okl4 4phbe8 lxkafa 15de3k9 bqztwr 105xhfg l1u29h 1tq8t16 1xvpsen 7g8vvv 1174mnb',
}
// List 5 changed only the hunt's name: its memories are list 4's.
const PRINTS = { 2: SECOND, 3: THIRD, 4: FOURTH, 5: FOURTH }
// Fields Bowen rewrote himself in list 4 (10 Dec 2026): coming from list 2 or 3
// they replace what the TV holds even where staff had edited it. A list-4 hunt
// already has his wording, and an edit made since then stays.
const FORCE = { 'y7-murder': ['clue', 'clueVn', 'challenge'], 'tide-lab': ['challenge'] }
const FORCE_BEFORE = 4

/** The hunt's name, renamed if it is still an old starting name; a name staff typed stays. */
function renamed(raw) {
  const t = String(raw.title ?? '').trim()
  const tVn = String(raw.titleVn ?? '').trim()
  return {
    title: OLD_TITLES.includes(t) ? START_TITLE : raw.title,
    titleVn: OLD_TITLES_VN.includes(tVn) ? START_TITLE_VN : raw.titleVn,
  }
}

/** A value with its key order, spacing and empty fields evened out, so a saved copy compares equal to the list it came from. */
function canon(v) {
  if (typeof v === 'string') return v.replace(/\s+/g, ' ').trim()
  if (Array.isArray(v)) return v.map(canon)
  if (v && typeof v === 'object') {
    const out = {}
    for (const k of Object.keys(v).sort()) {
      const c = canon(v[k])
      if (c !== '' && c !== undefined && c !== null) out[k] = c
    }
    return out
  }
  return v
}

/** A short fingerprint of a field (FNV-1a over its evened-out JSON). */
function sig(v) {
  const s = JSON.stringify(canon(v === undefined ? '' : v)) ?? ''
  let h = 0x811c9dc5
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0 }
  return h.toString(36)
}

/**
 * A hunt saved from the second, third or fourth starting list, brought up to
 * this one field by field: every field still as that list wrote it takes the
 * new wording (a bonus question taken away included), and so does every FORCE
 * field from a list before FORCE_BEFORE; every other field staff edited stays.
 * Ids, codes, which memories are on, their order, memories staff added, and the
 * hunt's round and room all stay; its title too, unless it is still an old
 * starting name.
 */
function fromList(raw, from) {
  const prints = PRINTS[from]
  const force = from < FORCE_BEFORE ? FORCE : {}
  const byKey = new Map(MEMORIES.map((m) => [m.key, m]))
  const memories = raw.memories.map((m) => {
    const start = byKey.get(m?.key)
    const was = prints[m?.key]?.split(' ')
    if (!start || !was) return m
    const out = { ...m }
    FIELDS.forEach((f, i) => {
      if (sig(m[f]) === was[i] || force[m.key]?.includes(f)) out[f] = start[f] === undefined ? '' : start[f]
    })
    return out
  })
  return { ...raw, starter: STARTER, ...renamed(raw), memories }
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
 * A hunt saved from the second, third or fourth list goes field by field instead (fromList).
 */
export function upgradeStarter(raw) {
  if (!raw || !Array.isArray(raw.memories) || (Number(raw.starter) || 0) >= STARTER) return null
  if (PRINTS[Number(raw.starter)]) return fromList(raw, Number(raw.starter))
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
    ...renamed(raw),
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
