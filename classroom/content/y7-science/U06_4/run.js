// content/y7-science/U06_4/run.js
// A stopwatch for the moving pictures. `const [t, run, jump] = useRun()`:
//   run(6)   t goes from 0 to 6 seconds, then stays at 6
//   jump(6)  straight to 6, no movement (Back and Start over use it)
// Leaving the slide stops it. A widget draws scene(k, t), nothing else, so every state can
// be reached by pressing or by jumping and looks the same.
import { useCallback, useEffect, useRef, useState } from 'react'

export function useRun(start = 0) {
  const [t, setT] = useState(start)
  const frame = useRef(0)
  const jump = useCallback((to) => { cancelAnimationFrame(frame.current); setT(to) }, [])
  const run = useCallback((seconds) => {
    cancelAnimationFrame(frame.current)
    setT(0)
    let began = null
    const tick = (ms) => {
      if (began == null) began = ms
      const u = Math.min(seconds, (ms - began) / 1000)
      setT(u)
      if (u < seconds) frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
  }, [])
  useEffect(() => () => cancelAnimationFrame(frame.current), [])
  return [t, run, jump]
}

/** 0 before a, 1 after b, smooth between. */
export const ease = (t, a, b) => { const u = Math.max(0, Math.min(1, (t - a) / (b - a))); return u * u * (3 - 2 * u) }
/** 0 before a, 1 after b, steady between. */
export const ramp = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)))
