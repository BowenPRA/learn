// THE UNITS' SOUNDS (Science 6.1 and 6.2): tones, a plucked string and a bell made in the browser,
// and real recordings whose loudness, pitch and start can be changed, or that are put in a
// place with echoes.
//
//   tone({ hz, loud, ms })      one steady note; `loud` 0 to 1
//   pluck({ hz, loud })         a guitar string
//   bell(loud) · bellOff()      an electric bell; call again to change how loud
//   chirp({ from, to, ms, loud, when })   a note that slides, as a bat's call does
//   inPlace(buffer, place)      a promise of a new recording: the same sound with a place's echoes
//   load(url)                   a recording, ready to play (kept: asking again is free)
//   play(buffer, { rate, loud, when, offset, ms, loop })   `rate` 2 = twice the vibrations a second
//   peaks(buffer, n)            its real loudness in n steps, 0 to 1, for drawing it
//   stopAll()                   everything off (each screen calls it when it closes)
//   canPlay()                   true once the browser lets the page make sound (after a tap)
//
// SAFE VOLUME: a compressor sits at the end, a tone at `loud` 1 is a third of full scale, and
// every start and stop is a short fade. ONE CHANGE AT A TIME: a low note sounds quieter than a
// high one of the same size, so `even` turns high notes down (as in the classroom deck's sound.js).
const TOP = 0.33
let ctx = null
let out = null
let ring = null
const live = new Set()
const kept = new Map()

export function audio() {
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
export const canPlay = () => ctx?.state === 'running' || !!navigator.userActivation?.hasBeenActive

export const even = (hz) => Math.min(1, Math.max(0.3, (220 / hz) ** 0.62))

/** Keep a source until it ends, so stopAll can fade it. */
function track(src, gain) {
  const one = {
    stop(fade = 0.04) {
      if (!live.delete(one)) return
      const now = ctx.currentTime
      gain.gain.cancelScheduledValues(now)
      gain.gain.setTargetAtTime(0, now, fade)
      try { src.stop(now + fade * 5) } catch { /* it has ended */ }
    },
  }
  live.add(one)
  src.onended = () => live.delete(one)
  return one
}

export function tone({ hz, loud = 0.7, ms = 1200, when = 0 }) {
  const c = audio()
  if (!c) return null
  const start = c.currentTime + when
  const end = start + ms / 1000
  const size = loud * TOP * even(hz)
  const osc = c.createOscillator()
  const gain = c.createGain()
  osc.frequency.value = hz
  gain.gain.setValueAtTime(0, start)
  gain.gain.linearRampToValueAtTime(size, start + 0.03)
  gain.gain.setValueAtTime(size, end - 0.07)
  gain.gain.linearRampToValueAtTime(0, end)
  osc.connect(gain).connect(out)
  osc.start(start)
  osc.stop(end + 0.02)
  return track(osc, gain)
}

/** A note that slides from one pitch to another: a bat's call, slowed down until we can hear it. */
export function chirp({ from = 2600, to = 1300, ms = 160, loud = 0.6, when = 0 }) {
  const c = audio()
  if (!c) return null
  const start = c.currentTime + when
  const end = start + ms / 1000
  const osc = c.createOscillator()
  const gain = c.createGain()
  osc.type = 'triangle'
  osc.frequency.setValueAtTime(from, start)
  osc.frequency.exponentialRampToValueAtTime(to, end)
  gain.gain.setValueAtTime(0, start)
  gain.gain.linearRampToValueAtTime(loud * TOP * 0.6, start + 0.012)
  gain.gain.setValueAtTime(loud * TOP * 0.6, Math.max(start + 0.012, end - 0.05))
  gain.gain.linearRampToValueAtTime(0, end)
  osc.connect(gain).connect(out)
  osc.start(start)
  osc.stop(end + 0.02)
  return track(osc, gain)
}

/** A plucked string (Karplus–Strong): a burst of noise that settles into the string's note. */
export function pluck({ hz, loud = 0.7 }) {
  const c = audio()
  if (!c) return null
  const n = Math.round(c.sampleRate / hz)
  // two passes of smoothing: a finger, not a metal pick
  let line = Float32Array.from({ length: n }, () => Math.random() * 2 - 1)
  for (let p = 0; p < 2; p++) line = line.map((v, i) => 0.5 * (v + line[(i + 1) % n]))
  const top = line.reduce((m, v) => Math.max(m, Math.abs(v)), 0.001)
  const buf = c.createBuffer(1, Math.round(c.sampleRate * 2.2), c.sampleRate)
  const s = buf.getChannelData(0)
  for (let i = 0; i < s.length; i++) {
    const k = i % n
    s[i] = line[k] / top
    line[k] = 0.4988 * (line[k] + line[(k + 1) % n])
  }
  for (let i = 0; i < 2400; i++) s[s.length - 1 - i] *= i / 2400
  return play(buf, { loud: loud * 0.75 })
}

/** An electric bell: a hammer hitting a metal bell about 13 times a second. */
export function bell(loud) {
  const c = audio()
  if (!c) return
  if (!ring) {
    const hits = 13
    const s = new Float32Array(c.sampleRate)
    for (let h = 0; h < hits; h++) {
      const at = Math.round((h * s.length) / hits)
      for (let i = 0; i < s.length; i++) {
        const time = i / c.sampleRate
        let v = 0
        for (const [hz, a, fade] of [[1480, 1, 5], [2310, 0.6, 7], [3520, 0.35, 10], [4460, 0.18, 14]]) v += a * Math.sin(2 * Math.PI * hz * time) * Math.exp(-time * fade)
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
  ring.gain.gain.setTargetAtTime(loud * 0.6, c.currentTime, 0.12)
}
export function bellOff() {
  if (!ring || !ctx) return
  const { src, gain } = ring
  ring = null
  gain.gain.setTargetAtTime(0, ctx.currentTime, 0.05)
  src.stop(ctx.currentTime + 0.4)
}

export function load(url) {
  if (!kept.has(url)) {
    const c = audio()
    const got = c
      ? fetch(url).then((r) => { if (!r.ok) throw new Error(`sound ${r.status}`); return r.arrayBuffer() }).then((a) => c.decodeAudioData(a))
      : Promise.reject(new Error('no sound here'))
    got.catch(() => kept.delete(url)) // a failed one is asked for again next time
    kept.set(url, got)
  }
  return kept.get(url)
}

/** `rate` changes the pitch, as it does on a tape: twice as fast is twice the vibrations a second. */
export function play(buffer, { rate = 1, loud = 1, when = 0, offset = 0, ms = null, loop = false } = {}) {
  const c = audio()
  if (!c || !buffer) return null
  const src = c.createBufferSource()
  const gain = c.createGain()
  const start = c.currentTime + when
  src.buffer = buffer
  src.playbackRate.value = rate
  src.loop = loop
  if (loop) { src.loopStart = offset; src.loopEnd = buffer.duration - 0.12 }
  gain.gain.setValueAtTime(loud, start)
  src.connect(gain).connect(out)
  src.start(start, offset)
  if (ms) {
    const end = start + ms / 1000
    gain.gain.setValueAtTime(loud, Math.max(start, end - 0.12))
    gain.gain.linearRampToValueAtTime(0, end)
    src.stop(end + 0.02)
  }
  return track(src, gain)
}

/**
 * The same recording somewhere else, worked out before it is played, so it can be drawn too.
 *   echoes  [[seconds, loudness 0–1], …]  come back one by one: a far wall, a canyon
 *   tail    { secs, loud, wait }          so many echoes that they run together: a room, a cave.
 *           `secs` is how long until it has died away
 *   dull    the highest pitch the walls send back (Hz): soft or far ones lose the high notes
 *   use     [from, seconds]               only that part of the recording
 */
export async function inPlace(buffer, { echoes = [], tail = null, dull = 6000, use = [0, buffer.duration] } = {}) {
  const Off = window.OfflineAudioContext || window.webkitOfflineAudioContext
  const [from, own] = [use[0], Math.min(use[1], buffer.duration - use[0])]
  const rate = buffer.sampleRate
  const long = own + Math.max(0.05, ...echoes.map(([s]) => s + 0.05), tail ? tail.wait + tail.secs : 0)
  const c = new Off(1, Math.ceil(long * rate), rate)
  const src = c.createBufferSource()
  const cut = c.createGain() // the part used ends in a short fade, not a click
  const back = c.createBiquadFilter()
  src.buffer = buffer
  cut.gain.setValueAtTime(1, Math.max(0, own - 0.05))
  cut.gain.linearRampToValueAtTime(0, own)
  back.type = 'lowpass'
  back.frequency.value = dull
  src.connect(cut).connect(c.destination)
  back.connect(c.destination)
  for (const [s, loud] of echoes) {
    const wait = c.createDelay(Math.max(1, s + 0.1))
    const gain = c.createGain()
    wait.delayTime.value = s
    gain.gain.value = loud
    cut.connect(wait).connect(gain).connect(back)
  }
  if (tail?.loud) {
    // thousands of echoes at random moments, each quieter than the last: noise that dies away
    const wash = c.createBuffer(1, Math.ceil((tail.wait + tail.secs) * rate), rate)
    const v = wash.getChannelData(0)
    let seed = 97
    for (let i = Math.floor(tail.wait * rate); i < v.length; i++) {
      seed = (seed * 16807) % 2147483647
      v[i] = (seed / 1073741824 - 1) * 10 ** ((-3 * (i / rate - tail.wait)) / tail.secs)
    }
    const room = c.createConvolver()
    const gain = c.createGain()
    room.buffer = wash
    gain.gain.value = tail.loud
    cut.connect(room).connect(gain).connect(back)
  }
  src.start(0, from, own)
  const ready = new Promise((done) => { c.oncomplete = (e) => done(e.renderedBuffer) })
  const promise = c.startRendering()
  return promise?.then ? promise : ready
}

export function peaks(buffer, n) {
  const s = buffer.getChannelData(0)
  const step = s.length / n
  const all = Array.from({ length: n }, (_, k) => {
    let m = 0
    for (let i = Math.floor(k * step); i < (k + 1) * step; i += 4) m = Math.max(m, Math.abs(s[i] || 0))
    return m
  })
  const top = Math.max(0.001, ...all)
  return all.map((v) => v / top)
}

export function stopAll() {
  bellOff()
  for (const one of [...live]) one.stop()
}
