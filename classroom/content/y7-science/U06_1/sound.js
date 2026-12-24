// content/y7-science/U06_1/sound.js
// THE LESSON'S REAL SOUND. Everything 6.1 plays is made here, in the browser,
// with the Web Audio API: nothing is downloaded and nothing is recorded.
//
//   toneOn({ hz, amp })   a steady pure tone; call again to change it
//   toneOff()             fade it out
//   beep({ hz, amp, ms }) one short tone (a promise that ends with it)
//   pluck, hit, buzz, sing, smash   a guitar string, a drum, a mosquito, a voice, a glass
//   bell({ amp })         an electric bell; call again to change how loud
//   bellOff()
//   silence()             stop everything (a widget calls it when its slide closes)
//
// SAFE VOLUME. `amp` runs from 0 to 1 and 1 is a third of full scale, so the
// loudest sound here is moderate at a normal classroom volume. Every start and
// stop is a short fade, so there are no clicks.
//
// ONE CHANGE AT A TIME. Ears are less sensitive to low notes, so at the same
// size a 220 Hz tone sounds quieter than a 660 Hz one. `even(hz)` turns the
// higher notes down to match, so a change of PITCH does not also sound like a
// change of LOUDNESS. The wave on the screen shows the amplitude the class
// asked for.

const TOP = 0.33
let ctx = null
let out = null
let tone = null
let ring = null

function audio() {
  if (typeof window === 'undefined') return null
  const Ctx = window.AudioContext || window.webkitAudioContext
  if (!Ctx) return null
  if (!ctx) {
    ctx = new Ctx()
    out = ctx.createDynamicsCompressor()
    out.threshold.value = -6
    out.connect(ctx.destination)
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {})
  return ctx
}

/** How much to turn a note down so that it sounds as loud as 220 Hz. */
export const even = (hz) => Math.min(1, Math.max(0.3, (220 / hz) ** 0.62))

export function toneOn({ hz, amp }) {
  const c = audio()
  if (!c) return
  const now = c.currentTime
  if (!tone) {
    const osc = c.createOscillator()
    const gain = c.createGain()
    osc.type = 'sine'
    osc.frequency.value = hz
    gain.gain.value = 0
    osc.connect(gain).connect(out)
    osc.start()
    tone = { osc, gain }
  }
  tone.osc.frequency.setTargetAtTime(hz, now, 0.03)
  tone.gain.gain.cancelScheduledValues(now)
  tone.gain.gain.setTargetAtTime(amp * TOP * even(hz), now, 0.03)
}

export function toneOff() {
  if (!tone || !ctx) return
  const { osc, gain } = tone
  tone = null
  const now = ctx.currentTime
  gain.gain.cancelScheduledValues(now)
  gain.gain.setTargetAtTime(0, now, 0.03)
  osc.stop(now + 0.25)
}

/** One short tone. Resolves when it is over. */
export function beep({ hz, amp, ms = 900 }) {
  const c = audio()
  if (c) {
    const now = c.currentTime
    const end = now + ms / 1000
    const osc = c.createOscillator()
    const gain = c.createGain()
    osc.frequency.value = hz
    gain.gain.setValueAtTime(0, now)
    gain.gain.linearRampToValueAtTime(amp * TOP * even(hz), now + 0.03)
    gain.gain.setValueAtTime(amp * TOP * even(hz), end - 0.06)
    gain.gain.linearRampToValueAtTime(0, end)
    osc.connect(gain).connect(out)
    osc.start(now)
    osc.stop(end + 0.02)
  }
  return new Promise((done) => setTimeout(done, ms))
}

// A buffer of samples, played once.
function play(samples, amp) {
  const c = audio()
  if (!c) return
  const b = c.createBuffer(1, samples.length, c.sampleRate)
  b.copyToChannel(samples, 0)
  const src = c.createBufferSource()
  const gain = c.createGain()
  gain.gain.value = amp
  src.buffer = b
  src.connect(gain).connect(out)
  src.start()
}

/** A plucked guitar string (Karplus–Strong). */
export function pluck(hz = 196) {
  const c = audio()
  if (!c) return
  const n = Math.round(c.sampleRate / hz)
  const line = Float32Array.from({ length: n }, () => Math.random() * 2 - 1)
  const s = new Float32Array(Math.round(c.sampleRate * 1.9))
  for (let i = 0; i < s.length; i++) {
    const k = i % n
    s[i] = line[k]
    line[k] = 0.4985 * (line[k] + line[(k + 1) % n])
  }
  for (let i = 0; i < 2000; i++) s[s.length - 1 - i] *= i / 2000
  play(s, 0.4)
}

/** A big drum: a low note that falls and dies away. */
export function hit() {
  const c = audio()
  if (!c) return
  const s = new Float32Array(Math.round(c.sampleRate * 1.1))
  let phase = 0
  for (let i = 0; i < s.length; i++) {
    const time = i / c.sampleRate
    phase += (2 * Math.PI * (92 + 90 * Math.exp(-time * 22))) / c.sampleRate
    const skin = Math.sin(phase) * Math.exp(-time * 5) + 0.45 * Math.sin(phase * 1.59) * Math.exp(-time * 9)
    s[i] = skin * 0.75 + (Math.random() * 2 - 1) * Math.exp(-time * 90) * 0.4
  }
  play(s, 0.45)
}

/** A mosquito: wings at about 500 beats a second, coming and going. */
export function buzz() {
  const c = audio()
  if (!c) return
  const s = new Float32Array(Math.round(c.sampleRate * 1.9))
  let phase = 0
  for (let i = 0; i < s.length; i++) {
    const time = i / c.sampleRate
    phase += (2 * Math.PI * (500 + 28 * Math.sin(time * 5) + 9 * Math.sin(time * 31))) / c.sampleRate
    const near = Math.sin((Math.PI * i) / s.length)
    s[i] = near * (0.6 * Math.sin(phase) + 0.3 * Math.sin(2 * phase) + 0.18 * Math.sin(3 * phase))
  }
  play(s, 0.2)
}

/** A voice singing "ah": a low buzz from the vocal cords, shaped by the mouth. */
export function sing() {
  const c = audio()
  if (!c) return
  const s = new Float32Array(Math.round(c.sampleRate * 1.6))
  let phase = 0
  for (let i = 0; i < s.length; i++) {
    const time = i / c.sampleRate
    const hz = 175 + 3.5 * Math.sin(time * 33)
    phase += (2 * Math.PI * hz) / c.sampleRate
    let v = 0
    for (let k = 1; k <= 12; k++) {
      const f = k * 175
      v += Math.sin(k * phase) * (Math.exp(-(((f - 730) / 260) ** 2)) + 0.6 * Math.exp(-(((f - 1150) / 260) ** 2)) + 0.35 / k)
    }
    s[i] = v * 0.3 * Math.min(1, time * 12) * Math.min(1, (1.6 - time) * 8)
  }
  play(s, 0.42)
}

/** An electric bell: a hammer hitting a metal bell about 13 times a second. */
export function bell({ amp }) {
  const c = audio()
  if (!c) return
  if (!ring) {
    const hits = 13
    const s = new Float32Array(c.sampleRate)
    const PARTS = [[1480, 1, 5], [2310, 0.6, 7], [3520, 0.35, 10], [4460, 0.18, 14]]
    for (let h = 0; h < hits; h++) {
      const at = Math.round((h * s.length) / hits)
      for (let i = 0; i < s.length; i++) {
        const time = i / c.sampleRate
        let v = 0
        for (const [hz, a, fade] of PARTS) v += a * Math.sin(2 * Math.PI * hz * time) * Math.exp(-time * fade)
        s[(at + i) % s.length] += v * 0.16
      }
    }
    const b = c.createBuffer(1, s.length, c.sampleRate)
    b.copyToChannel(s, 0)
    const src = c.createBufferSource()
    const gain = c.createGain()
    src.buffer = b
    src.loop = true
    gain.gain.value = 0
    src.connect(gain).connect(out)
    src.start()
    ring = { src, gain }
  }
  ring.gain.gain.setTargetAtTime(amp * 0.75, c.currentTime, 0.12)
}

export function bellOff() {
  if (!ring || !ctx) return
  const { src, gain } = ring
  ring = null
  gain.gain.setTargetAtTime(0, ctx.currentTime, 0.05)
  src.stop(ctx.currentTime + 0.4)
}

export function silence() {
  toneOff()
  bellOff()
}

/** A glass breaking: many small, high, short rings. */
export function smash() {
  const c = audio()
  if (!c) return
  const s = new Float32Array(Math.round(c.sampleRate * 1.1))
  for (let k = 0; k < 34; k++) {
    const at = Math.round(c.sampleRate * (k < 9 ? k * 0.006 : 0.06 + Math.random() * 0.6))
    const hz = 2300 + Math.random() * 4800
    const size = k < 9 ? 0.3 : 0.12
    for (let i = 0; at + i < s.length && i < c.sampleRate * 0.25; i++) {
      s[at + i] += size * Math.sin((2 * Math.PI * hz * i) / c.sampleRate) * Math.exp((-i / c.sampleRate) * 34)
    }
  }
  play(s, 0.3)
}
