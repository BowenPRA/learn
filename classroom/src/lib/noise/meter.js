// How loud the class is, from the loudness of the microphone alone. No browser and no
// microphone in this file, so tests/noise.test.mjs can feed it a made-up classroom.
//
// Two answers, because the tide (NoiseTide.jsx) shows two things:
//
//  - `depth`, how high the water stands: the class over the last while. Every half second
//    it takes the QUIETEST fifth of the last four seconds: what is left in the room in the
//    gaps between sounds. One person talking, Mr Bowen beside the laptop above all, leaves
//    gaps, and so do a cough and a door; a whole class talking leaves none. A plain average
//    calls the teacher's voice louder than a noisy class. Then the average of the last 20
//    seconds, or of the last 8 when that is lower: slow to rise, quick to forgive.
//  - `chop`, how rough the surface is: the sound at this moment, any sound, smoothed only
//    enough (a quarter of a second up, about a second down) that it moves like water.
//
// Loudness is in decibels below the loudest the microphone can hear (-90 silence, 0 the
// top), which differs from laptop to laptop, so both are measured from `quiet`: this room
// with the class silent.

const WINDOW_MS = 4000
const STEP_MS = 500
const RISE = 40 // half-second readings: 20 s
const FALL = 16 // 8 s
const UP_MS = 250
const DOWN_MS = 900
// Nothing below this counts: a microphone's own hiss.
const SILENCE = -90

/** What counts as loud, in decibels above the quiet room: the water is full at `span`. */
export const MODES = {
  silent: { span: 16, label: 'Silent work' },
  talk: { span: 30, label: 'Talking' },
  group: { span: 38, label: 'Group work' },
}
// So the room's own ups and downs leave the water flat.
const MARGIN = 3

// Too noisy: the water turns orange (Mr Bowen, 25 December 2026). It follows the height, so the
// average and never the moment, and it turns back only once the class is well below it, so it
// does not flicker at the line.
const TOO_LOUD = 0.85
const CALMER = 0.7
export const isTooLoud = (was, depth) => depth >= (was ? CALMER : TOO_LOUD)

export const clamp01 = (x) => Math.min(1, Math.max(0, x))

/** The value a share `p` (0-1) of the list lies under. */
export function percentile(list, p) {
  const s = [...list].sort((a, b) => a - b)
  return s.length ? s[Math.min(s.length - 1, Math.floor(p * s.length))] : SILENCE
}

/** The loudness of one block of samples (each -1 to 1), in decibels. */
export function decibels(samples) {
  let sum = 0
  for (const x of samples) sum += x * x
  return Math.max(SILENCE, 10 * Math.log10(sum / samples.length + 1e-12))
}

export function createMeter() {
  let blocks = [] // { t, db }, the last four seconds
  let readings = [] // decibels above quiet, one each half second
  let lastStep = -Infinity
  let lastT = null
  let now = null
  let room = null // the last quietest-fifth reading

  const mean = (n) => {
    // Readings not taken yet count as quiet, so the water rises from calm.
    const r = readings.slice(-n)
    return r.reduce((a, b) => a + b, 0) / n
  }

  return {
    /** One block: its loudness and the time in ms. */
    push(db, t, quiet) {
      blocks.push({ t, db })
      while (blocks.length && t - blocks[0].t > WINDOW_MS) blocks.shift()
      const gap = lastT === null ? 50 : Math.min(1000, Math.max(0, t - lastT))
      lastT = t
      if (now === null) now = quiet
      now += (db - now) * (1 - Math.exp(-gap / (db > now ? UP_MS : DOWN_MS)))
      // A second of sound is the least the quietest fifth can be taken from.
      if (t - lastStep >= STEP_MS && blocks.length >= 15) {
        lastStep = t
        room = percentile(blocks.map((b) => b.db), 0.2)
        readings.push(Math.max(0, room - quiet))
        if (readings.length > RISE) readings.shift()
      }
    },
    /** The room between sounds, in decibels, or null before the first reading. */
    get room() { return room },
    /** The two answers, 0 to 1, for a mode of MODES. */
    read(quiet, mode = 'talk') {
      const { span } = MODES[mode] || MODES.talk
      const above = Math.min(mean(RISE), mean(FALL))
      return {
        depth: clamp01((above - MARGIN) / (span - MARGIN)),
        chop: clamp01(((now ?? quiet) - quiet - 2 * MARGIN) / (span + 6)),
      }
    },
    /** Start again from calm: after a film, or a new quiet level. */
    reset() {
      blocks = []
      readings = []
      now = null
      room = null
      lastStep = -Infinity
      lastT = null
    },
  }
}
