// THE INSTRUMENTS OF "MAKE THE BEAT". The drum is a real floor tom, the recording of Science 6.1; the
// others are worked out here, sample by sample, the way a drum machine does it: a clap is four
// bursts of noise, a bell is two square waves, a marimba bar is a note with two high ones over it.
//
//   ready()              loads the drum; the others are made when they are first played
//   sound(voice, note)   an AudioBuffer; `note` 1 to 16 for the marimba
import drumUrl from '../../../../../../classroom/content/y7-science/U06_1/images/drumhit.ogg'
import { audio, load } from '../../../../utils/soundDesk.js'

export const VOICES = {
  drum: { name: ['drum', 'tambour', 'תוף'], the: ['The drum', 'Le tambour', 'התוף'], hue: '#38bdf8', loud: 0.72 },
  clap: { name: ['clap', 'clap', 'מחיאת כף'], the: ['The clap', 'Le clap', 'מחיאת הכף'], hue: '#f472b6', loud: 0.36 },
  bell: { name: ['bell', 'cloche', 'פעמון'], the: ['The bell', 'La cloche', 'הפעמון'], hue: '#facc15', loud: 0.2 },
  wood: { name: ['wood block', 'bloc de bois', 'קוביית עץ'], the: ['The wood block', 'Le bloc de bois', 'קוביית העץ'], hue: '#c4a484', loud: 0.38 },
  marimba: { name: ['marimba', 'marimba', 'מרימבה'], the: ['The marimba', 'Le marimba', 'המרימבה'], hue: '#a78bfa', loud: 0.38 },
}

// Sixteen bars, low to high: a scale of five notes (C D E G A), in which any two sound well together.
export const NOTES = Array.from({ length: 16 }, (_, i) => 261.63 * 2 ** (Math.floor(i / 5) + [0, 2, 4, 7, 9][i % 5] / 12))

const made = new Map()
let drum = null
export const ready = () => load(drumUrl).then((b) => { drum = b }).catch(() => {})

/** Samples from f(seconds, sample), then the loudest set to 0.9 and the end faded out. */
function make(secs, f) {
  const c = audio()
  if (!c) return null
  const b = c.createBuffer(1, Math.ceil(secs * c.sampleRate), c.sampleRate)
  const s = b.getChannelData(0)
  let top = 0.001
  for (let i = 0; i < s.length; i++) { s[i] = f(i / c.sampleRate, c.sampleRate); top = Math.max(top, Math.abs(s[i])) }
  for (let i = 0; i < s.length; i++) s[i] *= (0.9 / top) * Math.min(1, (s.length - i) / 400)
  return b
}
/** Noise with only the pitches near `hz` left in it, the same every time. */
function noise(hz, narrow) {
  let seed = 41
  let [x1, x2, y1, y2] = [0, 0, 0, 0]
  let k = null
  return (rate) => {
    if (!k) { const w = (2 * Math.PI * hz) / rate; const a = Math.sin(w) / (2 * narrow); k = [a / (1 + a), (-2 * Math.cos(w)) / (1 + a), (1 - a) / (1 + a)] }
    seed = (seed * 16807) % 2147483647
    const x = seed / 1073741824 - 1
    const y = k[0] * (x - x2) - k[1] * y1 - k[2] * y2
    ;[x2, x1, y2, y1] = [x1, x, y1, y]
    return y
  }
}
const sine = (hz, s) => Math.sin(2 * Math.PI * hz * s)
const square = (hz, s) => Math.sign(sine(hz, s))
const MAKE = {
  // a soft low thump, if the recording did not load
  drum: () => make(0.4, (s) => sine(52 + 70 * Math.exp(-s * 34), s) * Math.exp(-s * 9)),
  clap: () => { const n = noise(1250, 1.1); return make(0.26, (s, r) => n(r) * ([0, 0.011, 0.022].reduce((v, a) => v + (s >= a && s < a + 0.011 ? Math.exp(-(s - a) * 260) : 0), 0) + (s >= 0.032 ? Math.exp(-(s - 0.032) * 24) : 0))) },
  bell: () => make(0.36, (s) => (square(587, s) + 0.8 * square(845, s) + 0.5 * sine(1690, s)) * (0.75 * Math.exp(-s * 42) + 0.25 * Math.exp(-s * 11))),
  wood: () => make(0.14, (s) => (sine(1050, s) + 0.5 * sine(2510, s) * Math.exp(-s * 60)) * Math.exp(-s * 46)),
}
export function sound(voice, note = 1) {
  if (voice === 'drum' && drum) return drum
  const key = voice === 'marimba' ? `m${note}` : voice
  if (!made.has(key)) {
    const hz = NOTES[note - 1]
    const b = voice === 'marimba' ? make(0.95, (s) => (sine(hz, s) + 0.28 * sine(hz * 3.93, s) * Math.exp(-s * 16) + 0.1 * sine(hz * 9.2, s) * Math.exp(-s * 50)) * Math.exp(-s * (3.6 + hz / 420)) * Math.min(1, s * 900)) : MAKE[voice]()
    if (!b) return null
    made.set(key, b)
  }
  return made.get(key)
}
