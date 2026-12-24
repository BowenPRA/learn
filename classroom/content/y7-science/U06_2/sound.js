// content/y7-science/U06_2/sound.js
// THE LESSON'S REAL SOUND, made in the browser with the Web Audio API (as in
// 6.1): nothing is downloaded and nothing is recorded.
//
//   clap({ at, amp, far })   one clap, `at` seconds from now; `far` dulls it, as
//                            a long way through air dulls a real echo
//   ring({ at, seconds, amp }) the wash of hundreds of small echoes in a room
//                            with hard walls: noise that fades away
//   ping({ at, amp })        a boat's sonar ping
//   squeak({ at, amp })      a bat's call, made low enough for people to hear
//   hush()                   stop everything (every widget calls it on closing)
//
// SAFE VOLUME: amp runs from 0 to 1, and 1 is a third of full scale, the same
// ceiling as 6.1. Nothing plays until a button is pressed.
const TOP = 0.33
let ctx = null
let out = null
let hands = null
const live = new Set()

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

/** Samples of one hand clap: four tiny bursts of noise, then a short body. */
export function clapSamples(rate) {
  const s = new Float32Array(Math.round(rate * 0.22))
  const HITS = [[0, 0.75], [0.009, 0.6], [0.019, 0.8], [0.028, 1]]
  // a noise source through two resonances, about 1.1 and 2.3 kHz
  const band = (hz, q) => {
    const w = (2 * Math.PI * hz) / rate
    const a = Math.sin(w) / (2 * q)
    let x1 = 0, x2 = 0, y1 = 0, y2 = 0
    return (x) => {
      const y = (a * x - a * x2 + 2 * Math.cos(w) * y1 - (1 - a) * y2) / (1 + a)
      x2 = x1; x1 = x; y2 = y1; y1 = y
      return y
    }
  }
  const low = band(1100, 1.1), high = band(2300, 1.4)
  let top = 0
  for (let i = 0; i < s.length; i++) {
    const time = i / rate
    let e = 0
    HITS.forEach(([at, a], k) => {
      if (time >= at) e += a * Math.exp(-(time - at) * (k === HITS.length - 1 ? 38 : 260))
    })
    const x = (Math.random() * 2 - 1) * e
    s[i] = low(x) + 0.7 * high(x)
    top = Math.max(top, Math.abs(s[i]))
  }
  for (let i = 0; i < s.length; i++) s[i] /= top || 1
  return s
}

// One buffer, played once through its own volume (and a dulling filter).
function play(c, samples, { at = 0, amp = 1, dull = 0 }) {
  const b = c.createBuffer(1, samples.length, c.sampleRate)
  b.copyToChannel(samples, 0)
  const src = c.createBufferSource()
  const gain = c.createGain()
  gain.gain.value = amp * TOP
  src.buffer = b
  if (dull) {
    const f = c.createBiquadFilter()
    f.type = 'lowpass'
    f.frequency.value = dull
    src.connect(f).connect(gain).connect(out)
  } else src.connect(gain).connect(out)
  src.start(c.currentTime + 0.02 + at)
  live.add(src)
  src.onended = () => live.delete(src)
}

export function clap({ at = 0, amp = 1, far = false } = {}) {
  const c = audio()
  if (!c) return
  if (!hands) hands = clapSamples(c.sampleRate)
  play(c, hands, { at, amp: amp * 2.2, dull: far ? 2600 : 0 }) // a clap is so short that it sounds quiet: 2.2 times the size of a tone
}

export function ring({ at = 0, seconds = 1, amp = 0.4 } = {}) {
  const c = audio()
  if (!c) return
  const s = new Float32Array(Math.round(c.sampleRate * seconds))
  for (let i = 0; i < s.length; i++) {
    const time = i / c.sampleRate
    s[i] = (Math.random() * 2 - 1) * Math.min(1, time * 60) * Math.exp((-time * 6.2) / seconds)
  }
  play(c, s, { at, amp: amp * 1.7, dull: 2400 })
}

export function ping({ at = 0, amp = 1 } = {}) {
  const c = audio()
  if (!c) return
  const s = new Float32Array(Math.round(c.sampleRate * 0.6))
  for (let i = 0; i < s.length; i++) {
    const time = i / c.sampleRate
    s[i] = Math.sin(2 * Math.PI * 1150 * time) * Math.min(1, time * 200) * Math.exp(-time * 8)
  }
  play(c, s, { at, amp: amp * 0.55 })
}

export function squeak({ at = 0, amp = 1 } = {}) {
  const c = audio()
  if (!c) return
  const s = new Float32Array(Math.round(c.sampleRate * 0.09))
  let phase = 0
  for (let i = 0; i < s.length; i++) {
    const k = i / s.length
    phase += (2 * Math.PI * (4600 - 2700 * k)) / c.sampleRate
    s[i] = Math.sin(phase) * Math.sin(Math.PI * k)
  }
  play(c, s, { at, amp: amp * 0.45 })
}

export function hush() {
  for (const src of live) {
    try { src.stop() } catch { /* it had not started */ }
  }
  live.clear()
}
