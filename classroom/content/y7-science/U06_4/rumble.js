// content/y7-science/U06_4/rumble.js
// THE GROUND'S SOUND, made in the browser with the Web Audio API (the pattern of
// U06_1/sound.js): nothing is downloaded and nothing is recorded.
//
//   rumble(seconds, size)   a low rumble: noise between about 45 and 130 Hz, coming and
//                           going, then dying away
//   quiet()                 fade it out now (a widget calls it when its slide closes)
//
// SAFE VOLUME. The loudest moment is 0.4 of full scale, with a soft start.
let ctx = null
let out = null
let now = null

function audio() {
  if (typeof window === 'undefined') return null
  const Ctx = window.AudioContext || window.webkitAudioContext
  if (!Ctx) return null
  if (!ctx) {
    ctx = new Ctx()
    out = ctx.createDynamicsCompressor()
    out.threshold.value = -8
    out.connect(ctx.destination)
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {})
  return ctx
}

export function rumble(seconds = 2.6, size = 1) {
  const c = audio()
  if (!c) return
  quiet()
  const n = Math.round(c.sampleRate * seconds)
  const s = new Float32Array(n)
  // noise, twice through a low filter (130 Hz) and once through a high one (45 Hz: small
  // loudspeakers cannot play lower, they only rattle)
  const low = 1 - Math.exp((-2 * Math.PI * 130) / c.sampleRate), high = Math.exp((-2 * Math.PI * 45) / c.sampleRate)
  let a = 0, b = 0, last = 0, v = 0, peak = 0
  for (let i = 0; i < n; i++) {
    const time = i / c.sampleRate
    a += low * (Math.random() * 2 - 1 - a)
    b += low * (a - b)
    v = high * (v + b - last)
    last = b
    const wave = 0.72 + 0.28 * Math.sin(time * 41) * Math.sin(time * 7.3)
    const env = Math.min(1, time * 9) * Math.exp(-2.4 * Math.max(0, time / seconds - 0.35)) * Math.min(1, (seconds - time) * 5)
    s[i] = v * wave * env
    peak = Math.max(peak, Math.abs(s[i]))
  }
  const buffer = c.createBuffer(1, n, c.sampleRate)
  buffer.copyToChannel(s.map((x) => x / (peak || 1)), 0)
  const src = c.createBufferSource(), gain = c.createGain()
  src.buffer = buffer
  gain.gain.value = 0.4 * size
  src.connect(gain).connect(out)
  src.start()
  now = { src, gain }
}

export function quiet() {
  if (!now || !ctx) return
  const { src, gain } = now
  now = null
  gain.gain.setTargetAtTime(0, ctx.currentTime, 0.05)
  try { src.stop(ctx.currentTime + 0.3) } catch { /* it had already ended */ }
}
