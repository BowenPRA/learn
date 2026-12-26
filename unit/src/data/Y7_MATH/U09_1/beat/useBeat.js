// THE CLOCK OF THE DRUM MACHINE. `start({ hits, rounds, step, beats, onEnd })` plays bar after bar:
// hits(beat, round) gives what sounds on a beat, [{ voice, note, loud }]. The sounds are set out a
// little ahead on the browser's own audio clock, so the rhythm is steady however busy the page is;
// `at` is the beat being heard, for the light. Without sound it runs in silence, with the lights.
import { useCallback, useEffect, useRef, useState } from 'react'
import { audio, play, stopAll } from '../../../../utils/soundDesk.js'
import { VOICES, sound } from './voices.js'

export const hit = ({ voice, note, loud = 1 }, when = 0) => play(sound(voice, note), { loud: VOICES[voice].loud * loud, when })

export function useBeat() {
  const [at, setAt] = useState(null)
  const run = useRef(null)
  const stop = useCallback(() => {
    if (!run.current) return
    clearInterval(run.current.timer); cancelAnimationFrame(run.current.frame); clearTimeout(run.current.wait)
    run.current = null
    stopAll(); setAt(null)
  }, [])
  const start = useCallback(({ hits, rounds = 1, step = 0.16, beats = 16, onEnd }) => {
    stop()
    const me = { hits }
    run.current = me
    const c = audio()
    const begin = () => {
      if (run.current !== me || me.on) return
      me.on = true
      const heard = c?.state === 'running'
      const clock = () => (heard ? c.currentTime : performance.now() / 1000)
      const t0 = clock() + 0.09
      const all = rounds * beats
      let k = 0
      const ahead = () => {
        while (k < all && t0 + k * step < clock() + 0.2) {
          if (heard) for (const h of me.hits((k % beats) + 1, Math.floor(k / beats))) hit(h, Math.max(0, t0 + k * step - clock()))
          k += 1
        }
      }
      ahead()
      me.timer = setInterval(ahead, 40)
      const look = () => {
        const n = Math.floor((clock() - t0) / step)
        if (n >= all + 1) { stop(); onEnd?.(); return }
        setAt(n < 0 || n >= all ? null : { beat: (n % beats) + 1, round: Math.floor(n / beats) })
        me.frame = requestAnimationFrame(look)
      }
      me.frame = requestAnimationFrame(look)
    }
    if (!c || c.state === 'running') begin()
    else { c.resume().then(begin, begin); me.wait = setTimeout(begin, 500) }
  }, [stop])
  /** New sounds while it runs (the studio). */
  const change = useCallback((hits) => { if (run.current) run.current.hits = hits }, [])
  useEffect(() => {
    const away = () => { if (document.hidden) stop() }
    document.addEventListener('visibilitychange', away)
    return () => { document.removeEventListener('visibilitychange', away); stop() }
  }, [stop])
  return { at: at?.beat ?? null, round: at?.round ?? 0, on: at != null, start, stop, change }
}
