// The class noise tide's microphone, one per open deck (Deck.jsx).
//
// The sound never leaves this file: each block of samples becomes one loudness number and is
// written over by the next. Nothing is recorded, kept or sent. What is saved, on this
// laptop only, is how loud the quiet room is and which level is chosen.
//
// Off until the teacher turns it on; then on for every deck opened in this tab, as the phone
// remote is. Staff only (Deck.jsx).
import { useSyncExternalStore } from 'react'
import { MODES, createMeter, decibels, isTooLoud, percentile } from './meter.js'

const SAVED_KEY = 'classroom:noise'
const ON_KEY = 'classroom:noise:on' // sessionStorage: this tab only
const BLOCK_MS = 50
const SETTING_MS = 3000
// Before "The class is quiet now" has ever been pressed: a common quiet room, then the
// quietest this one has been.
const QUIET_GUESS = -55
const QUIET_MIN = -80
const QUIET_MAX = -25

const readSaved = () => {
  try {
    const s = JSON.parse(localStorage.getItem(SAVED_KEY) || '{}')
    return { quiet: Number.isFinite(s.quiet) ? s.quiet : null, mode: MODES[s.mode] ? s.mode : 'talk' }
  } catch { return { quiet: null, mode: 'talk' } }
}
const save = (s) => { try { localStorage.setItem(SAVED_KEY, JSON.stringify(s)) } catch { /* storage blocked */ } }
const keepOn = (on) => {
  try {
    if (on) sessionStorage.setItem(ON_KEY, '1')
    else sessionStorage.removeItem(ON_KEY)
  } catch { /* storage blocked: on for this deck only */ }
}

// Why the microphone did not open, from the browser's own names for it.
const WHY = {
  NotAllowedError: 'refused', SecurityError: 'refused',
  NotFoundError: 'missing', OverconstrainedError: 'missing',
  NotReadableError: 'busy', AbortError: 'busy',
}

/**
 * @returns a small store: `get()` / `subscribe()` for what the panel and buttons show, and
 *   `live` (`depth`, `chop`, `loud`, `resting`), read by the water on every frame without a render.
 *   status: 'off' | 'asking' | 'on' | 'silent' (on, but the microphone sends nothing) |
 *   'refused' | 'missing' | 'busy' | 'lost' | 'unsupported'
 */
export function createNoise() {
  const saved = readSaved()
  let state = { status: 'off', mode: saved.mode, measured: saved.quiet !== null, setting: false }
  let quiet = saved.quiet ?? QUIET_GUESS
  const live = { depth: 0, chop: 0, loud: false, resting: false }
  const calm = () => Object.assign(live, { depth: 0, chop: 0, loud: false })
  const listeners = new Set()
  const set = (patch) => {
    state = { ...state, ...patch }
    listeners.forEach((fn) => fn())
  }

  const meter = createMeter()
  let isResting = () => false
  let mic = null // { stream, ctx, timer, wake }
  let turn = 0 // bumped by every start and stop, so a late answer is ignored
  let taking = null // the blocks of "The class is quiet now"

  const close = () => {
    turn += 1
    if (mic) {
      clearInterval(mic.timer)
      mic.stream.getTracks().forEach((t) => { t.onended = null; t.stop() })
      window.removeEventListener('pointerdown', mic.wake, true)
      window.removeEventListener('keydown', mic.wake, true)
      mic.ctx?.close().catch(() => {})
      mic = null
    }
    taking = null
    meter.reset()
    calm()
    live.resting = false
  }

  const listen = (stream) => {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    // Voices only: no fan or projector hum below, no hiss above. Never connected to the
    // speakers.
    const low = new BiquadFilterNode(ctx, { type: 'highpass', frequency: 250 })
    const high = new BiquadFilterNode(ctx, { type: 'lowpass', frequency: 4000 })
    const ear = new AnalyserNode(ctx, { fftSize: 2048 })
    ctx.createMediaStreamSource(stream).connect(low).connect(high).connect(ear)
    const samples = new Float32Array(ear.fftSize)
    // A page opened without a click starts with its sound engine asleep.
    const wake = () => { if (ctx.state === 'suspended') ctx.resume().catch(() => {}) }
    window.addEventListener('pointerdown', wake, true)
    window.addEventListener('keydown', wake, true)

    let heardAt = performance.now()
    let restAt = 0
    const timer = setInterval(() => {
      const t = performance.now()
      if (ctx.state !== 'running') { heardAt = t; return }
      ear.getFloatTimeDomainData(samples)
      const nothing = samples.every((x) => x === 0)
      if (!nothing) heardAt = t
      const status = t - heardAt > 4000 ? 'silent' : 'on'
      if (state.status !== status) set({ status })
      if (nothing) { calm(); return }

      const db = decibels(samples)
      if (taking) {
        taking.blocks.push(db)
        if (t - taking.from >= SETTING_MS) {
          quiet = Math.min(QUIET_MAX, Math.max(QUIET_MIN, percentile(taking.blocks, 0.2)))
          taking = null
          save({ quiet: Math.round(quiet * 10) / 10, mode: state.mode })
          meter.reset()
          set({ setting: false, measured: true })
        }
        return
      }
      // A film on the slide is not the class.
      if (t - restAt > 400) {
        restAt = t
        const rest = isResting()
        if (rest && !live.resting) meter.reset()
        live.resting = rest
      }
      if (live.resting) { calm(); return }
      meter.push(db, t, quiet)
      if (!state.measured && meter.room !== null && meter.room < quiet) quiet = Math.max(QUIET_MIN, meter.room)
      Object.assign(live, meter.read(quiet, state.mode))
      live.loud = isTooLoud(live.loud, live.depth)
    }, BLOCK_MS)
    return { stream, ctx, timer, wake }
  }

  const start = async () => {
    close()
    const mine = turn
    if (!navigator.mediaDevices?.getUserMedia || !(window.AudioContext || window.webkitAudioContext)) {
      set({ status: 'unsupported' })
      return
    }
    set({ status: 'asking', setting: false })
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        // The browser's own volume control would turn a quiet class up and a loud one down.
        // Echo cancelling takes out what this laptop is playing.
        audio: { echoCancellation: true, noiseSuppression: false, autoGainControl: false },
      })
      if (mine !== turn) { stream.getTracks().forEach((t) => t.stop()); return }
      mic = listen(stream)
      stream.getAudioTracks()[0].onended = () => { close(); set({ status: 'lost', setting: false }) }
      keepOn(true)
      set({ status: 'on' })
    } catch (e) {
      if (mine !== turn) return
      close()
      set({ status: WHY[e?.name] || 'busy', setting: false })
    }
  }

  const stop = () => {
    close()
    keepOn(false)
    set({ status: 'off', setting: false })
  }

  // A microphone plugged in (again) is used at once.
  const onDevices = () => { if (state.status === 'lost' || state.status === 'missing') start() }

  return {
    get: () => state,
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn) },
    live,
    start,
    stop,
    toggle: () => (isOn(state.status) || state.status === 'asking' ? stop() : start()),
    setMode(mode) {
      if (!MODES[mode] || mode === state.mode) return
      set({ mode })
      save({ quiet: state.measured ? Math.round(quiet * 10) / 10 : null, mode })
    },
    /** The next three seconds are what quiet sounds like in this room. */
    takeQuiet() {
      if (state.status !== 'on' || taking) return
      taking = { from: performance.now(), blocks: [] }
      set({ setting: true })
    },
    /** While a deck is open. `resting()` says a film is on the slide. Comes back on by itself
     *  when it was on in this tab, but never asks for the microphone by itself. */
    open(resting) {
      isResting = resting
      navigator.mediaDevices?.addEventListener?.('devicechange', onDevices)
      let alive = true
      let was = false
      try { was = sessionStorage.getItem(ON_KEY) === '1' } catch { /* storage blocked */ }
      if (was && state.status === 'off') {
        Promise.resolve(navigator.permissions?.query({ name: 'microphone' })).then(
          (p) => { if (alive && p?.state === 'granted' && state.status === 'off') start() },
          () => {},
        )
      }
      return () => {
        alive = false
        navigator.mediaDevices?.removeEventListener?.('devicechange', onDevices)
        close()
        if (state.status !== 'off') set({ status: 'off', setting: false })
      }
    },
  }
}

/** Whether the microphone is open. */
export const isOn = (status) => status === 'on' || status === 'silent'

/** What went wrong, for the teacher, or '' when nothing did. */
export const TROUBLE = {
  silent: 'The microphone is on but sends no sound. It may be muted in Windows or on the keyboard.',
  refused: 'Chrome is not allowed to use the microphone here. Press the icon at the left of the address bar, allow the microphone, and try again.',
  missing: 'No microphone was found. Plug one in, or check it in Windows sound settings.',
  busy: 'The microphone could not be opened. Another program may be using it.',
  lost: 'The microphone was unplugged or switched off.',
  unsupported: 'This browser cannot use a microphone here.',
}

export const useNoise = (noise) => useSyncExternalStore(noise.subscribe, noise.get)
