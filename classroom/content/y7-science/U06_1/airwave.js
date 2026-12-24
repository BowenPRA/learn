// content/y7-science/U06_1/airwave.js
// THE SCIENCE BEHIND THE SOUND STAGE (stage.jsx), with no React in it: a
// loudspeaker pushes air, and the push travels to the ear at one steady speed.
//
// Everything on the stage comes from one record of what the speaker did (`log`):
// a place x along the air shows what the speaker did x / SPEED seconds ago. So
// after "Louder" the taller wave starts at the speaker and TRAVELS to the ear,
// and the speaker, the air particles and the graph can never disagree.
//
//   pressure  = amp · cos(phase)          the graph; +1 is where the air is squashed
//   movement  = amp · SWING · sin(phase) / pitch
//                                         how far a particle is from its own place;
//                                         the squashed air is where neighbours have
//                                         moved towards each other (its slope)
//
// SWING is the biggest swing that never lets one particle pass the next.
// Slow motion: about one wave a second; the sound itself has hundreds.

export const X0 = 262 // where the air starts (the speaker's face at rest)
export const X1 = 1300 // where it ends (the ear)
export const LONG = X1 - X0
const ONE_WAVE = LONG / 4 // four waves fit between speaker and ear at pitch 1
const SPEED = 310 // stage units a second
export const SWING = (0.93 * ONE_WAVE) / (2 * Math.PI)

export const newAir = () => ({ clock: 0, phase: 0, amp: 0, pitch: 1, log: [] })

/** Move the clock on by dt seconds, with the speaker heading for this amp and pitch. */
export function tick(air, dt, amp, pitch) {
  const ease = 1 - Math.exp(-dt * 14)
  air.amp += (amp - air.amp) * ease
  if (Math.abs(air.amp - amp) < 0.002) air.amp = amp
  air.pitch += (pitch - air.pitch) * ease
  air.clock += dt
  air.phase += ((2 * Math.PI * SPEED) / ONE_WAVE) * air.pitch * dt
  air.log.push([air.clock, air.phase, air.amp, air.pitch])
  while (air.log.length > 2 && air.log[1][0] < air.clock - LONG / SPEED - 0.1) air.log.shift()
}

/** What the speaker did when the air at each of these places (in rising order) was pushed. */
export function look(air, places) {
  const { log, clock } = air
  let k = log.length - 1
  return places.map((x) => {
    const when = clock - x / SPEED
    while (k > 0 && log[k][0] > when) k -= 1
    const a = log[k]
    const b = log[k + 1]
    if (!a || a[0] > when) return { phase: 0, amp: 0, pitch: 1 }
    if (!b) return { phase: a[1], amp: a[2], pitch: a[3] }
    const f = (when - a[0]) / (b[0] - a[0] || 1)
    return { phase: a[1] + (b[1] - a[1]) * f, amp: a[2] + (b[2] - a[2]) * f, pitch: a[3] + (b[3] - a[3]) * f }
  })
}

export const pressure = (w) => w.amp * Math.cos(w.phase)
export const movement = (w) => (w.amp * SWING * Math.sin(w.phase)) / w.pitch

/** Air particles at rest: even, but not in tidy rows. Sorted from the speaker to the ear. */
export function restingAir(rows, gap, height) {
  const dots = []
  let seed = 7
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
  for (let r = 0; r < rows; r++) {
    for (let x = gap * 0.6; x < LONG - 4; x += gap) {
      dots.push({ x: x + (rnd() - 0.5) * gap * 0.75, y: ((r + 0.5) * height) / rows + (rnd() - 0.5) * (height / rows) * 0.7 })
    }
  }
  return dots.sort((a, b) => a.x - b.x)
}
