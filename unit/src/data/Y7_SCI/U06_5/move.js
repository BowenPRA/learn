// Numbers that travel, for the pictures of 6.5. Someone who asked their device for less movement
// gets the end of each movement at once.
import { useCallback, useEffect, useRef, useState } from 'react'

export const calm = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches

/** `const [v, send] = useGlide(0)`; `send(1, 2)` takes it to 1 in 2 seconds, softly; `send(0, 0)` jumps. */
export function useGlide(start) {
  const [v, setV] = useState(start)
  const now = useRef(start)
  const frame = useRef(0)
  const send = useCallback((to, seconds = 1.5, then) => {
    cancelAnimationFrame(frame.current)
    const from = now.current
    if (!seconds || from === to || calm()) { now.current = to; setV(to); then?.(); return }
    let began = null
    const tick = (ms) => {
      if (began == null) began = ms
      const u = Math.min(1, (ms - began) / 1000 / seconds)
      const e = u < 0.5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2
      now.current = from + (to - from) * e
      setV(now.current)
      if (u < 1) frame.current = requestAnimationFrame(tick); else then?.()
    }
    frame.current = requestAnimationFrame(tick)
  }, [])
  useEffect(() => () => cancelAnimationFrame(frame.current), [])
  return [v, send]
}

/** The Moon on its path: `aim` is the stop it goes to, `at` where it is now. It goes at one speed, a stop in 0.15 s. */
export function useRide(start, speed = 6.5) {
  const [at, setAt] = useState(start)
  const [aim, setAim] = useState(start)
  const goal = useRef(start)
  const now = useRef(start)
  const frame = useRef(0)
  const pace = useRef(speed)
  const run = useCallback(() => {
    cancelAnimationFrame(frame.current)
    if (calm()) { now.current = goal.current; setAt(goal.current); return }
    let last = null
    const tick = (ms) => {
      const dt = last == null ? 0 : Math.min(0.1, (ms - last) / 1000)
      last = ms
      const gap = goal.current - now.current
      const by = pace.current * dt
      now.current = Math.abs(gap) <= by ? goal.current : now.current + Math.sign(gap) * by
      setAt(now.current)
      if (now.current !== goal.current) frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
  }, [])
  const to = useCallback((stop, jump = false, fast = speed) => {
    pace.current = fast
    goal.current = stop
    setAim(stop)
    if (jump) { cancelAnimationFrame(frame.current); now.current = stop; setAt(stop) } else run()
  }, [run, speed])
  // the way it goes: an arrow on the path while a button is touched, and a moment longer
  const [way, setWay] = useState(0)
  const rest = useRef(0)
  const point = useCallback((d) => { clearTimeout(rest.current); if (d) setWay(d); else rest.current = setTimeout(() => setWay(0), 700) }, [])
  useEffect(() => () => clearTimeout(rest.current), [])
  const step = useCallback((d) => { point(d); point(0); to(Math.round(goal.current) + d) }, [to, point])
  useEffect(() => () => cancelAnimationFrame(frame.current), [])
  return { at, aim, to, step, way, point, still: Math.abs(at - aim) < 0.001 }
}
