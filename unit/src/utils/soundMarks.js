// HOW SCIENCE 6.1'S TASKS ARE MARKED, and the model of the air they draw. No React and no
// sound here, so tests/sound-unit.test.mjs can check every rule.

// ── the air ────────────────────────────────────────────────────────────────
// The speaker's face moves by f(t). Air at distance d does what the speaker did d / speed
// seconds ago, so every particle moves by f(t − d / speed): squashed where neighbours have
// moved together, and always back to where it started.
export const PUSH = { long: 0.9, far: 56 }
export const VIBRATE = { long: 1.2, far: 40 }

/** Where the speaker's face is at second `s`. `events`: [{ kind: 'push' | 'vib', t0, t1? }]. */
export function face(events, s) {
  let f = 0
  for (const e of events) {
    const u = s - e.t0
    if (u < 0) continue
    if (e.kind === 'push') {
      if (u <= PUSH.long) f += PUSH.far * Math.sin((Math.PI * u) / PUSH.long) ** 2
    } else if (e.t1 == null || s <= e.t1) f += VIBRATE.far * Math.sin((2 * Math.PI * u) / VIBRATE.long)
  }
  return f
}

/** Even air that is not in tidy rows, the same every time. */
export function restingAir({ x0, x1, y0, y1, gap = 20, seed = 11 }) {
  let s = seed
  const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647 }
  const rows = Math.max(4, Math.round((y1 - y0) / (gap * 1.4)))
  const dots = []
  for (let r = 0; r < rows; r++) {
    for (let x = x0 + gap * 0.6; x < x1 - 4; x += gap) {
      dots.push({ x: x + (rnd() - 0.5) * gap * 0.7, y: y0 + ((r + 0.5) * (y1 - y0)) / rows + (rnd() - 0.5) * 16 })
    }
  }
  return dots
}

// ── "Where will the red dot be?" ───────────────────────────────────────────
/** `flag` and `home` in the picture's units, `width` of the air. Home, on its way, or at the ear. */
export function flagMark(flag, home, width) {
  const d = (flag - home) / width
  if (Math.abs(d) <= 0.075) return 'home'
  return d > 0.3 ? 'ear' : 'moved'
}

// ── "Move like an air particle" ────────────────────────────────────────────
/**
 * What a finger drew: `points` [{ x, y }] from where it started, sound going along x.
 *   along    backwards and forwards the way the sound goes (right)
 *   across   up and down
 *   round    in a circle
 *   away     off towards the ear, and it did not come back
 *   more     the right line, but not backwards and forwards yet
 *   little   hardly moved
 * `size` is the least distance that counts as a move.
 */
export function gesture(points, size = 24) {
  if (points.length < 2) return 'little'
  const xs = points.map((p) => p.x)
  const ys = points.map((p) => p.y)
  const w = Math.max(...xs) - Math.min(...xs)
  const h = Math.max(...ys) - Math.min(...ys)
  if (Math.max(w, h) < size) return 'little'
  // turns: how many times the finger changed direction along x, ignoring a tremble
  const turnsOf = (vs) => {
    let turns = 0
    let dir = 0
    let edge = vs[0]
    for (const v of vs) {
      if (dir >= 0 && v > edge) { edge = v; if (dir === 0 && v - vs[0] > size * 0.5) dir = 1 } else if (dir <= 0 && v < edge) { edge = v; if (dir === 0 && vs[0] - v > size * 0.5) dir = -1 } else if (Math.abs(v - edge) > size * 0.5) { dir = v > edge ? 1 : -1; edge = v; turns += 1 }
    }
    return turns
  }
  const flat = h < w * 0.5
  const tall = w < h * 0.5
  if (tall) return 'across'
  if (!flat) return 'round'
  if (turnsOf(xs) >= 2) return 'along'
  const end = points[points.length - 1].x - points[0].x
  return Math.abs(end) > size * 5 ? 'away' : 'more'
}

// ── "Shape the wave" ───────────────────────────────────────────────────────
/**
 * `from` and `now` { height, waves } (levels), `want` 'louder' | 'quieter' | 'higher' | 'lower'.
 * Right when the one thing asked for changed the right way and the other did not.
 */
export function shapeMark(from, now, want) {
  const dh = Math.sign(now.height - from.height)
  const dw = Math.sign(now.waves - from.waves)
  if (!dh && !dw) return 'same'
  const loud = want === 'louder' || want === 'quieter'
  const up = want === 'louder' || want === 'higher' ? 1 : -1
  const [asked, other] = loud ? [dh, dw] : [dw, dh]
  if (asked === up && !other) return 'right'
  if (asked === up) return 'both' // right, and something else changed too
  if (asked === -up) return 'opposite'
  return 'other' // the wrong one of the two
}

// The quiz's question 4: from a quiet, low hum to a scream.
export const HUM = { height: 1, waves: 1 }
export const isLouderAndHigher = (v) => !!v && v.height > HUM.height && v.waves > HUM.waves

// ── "Fix the Film" ─────────────────────────────────────────────────────────
/**
 * What is still wrong with a clip's sound. `fix` { loud, pitch, start, off } is what the student
 * set; `want` has only the parts this clip marks: `loud` and `pitch` as the levels that are right,
 * [least, most], `start` in seconds (`near` either side), or `off: true`. The answer names each
 * part still wrong, and which way it has to go: { pitch: 1 } is "higher".
 */
export function filmMark(fix, want, near = 0.3) {
  if (want.off) return fix.off ? {} : { off: true }
  if (fix.off) return { off: true }
  const bad = {}
  for (const k of ['loud', 'pitch']) {
    const range = want[k]
    if (range && (fix[k] < range[0] || fix[k] > range[1])) bad[k] = fix[k] < range[0] ? 1 : -1
  }
  if (want.start != null && Math.abs(fix.start - want.start) > near) bad.start = Math.sign(want.start - fix.start)
  return bad
}

/** How fast a recording plays at a pitch level, `own` being the level it was recorded at. */
export const rateAt = (pitch, own) => 1.75 ** (pitch - own)
/** Ears hear low notes as quieter, so a slowed recording is turned up a little and a fast one down:
 * a change of pitch should not also sound like a change of loudness. */
export const evenRate = (rate) => Math.min(1.3, Math.max(0.6, rate ** -0.45))
/** How loud each level plays. */
export const LOUDNESS = [0.05, 0.16, 0.38, 0.68, 1]

/** What a question is worth after `misses` wrong tries: all of it, then half. */
export const worth = (misses, of = 1) => (misses ? of / 2 : of)
