// content/y7-science/U06_3/glide.js
// A number that travels smoothly to where it is sent: `const [v, send] = useGlide(225)`,
// then `send(150, 3)` takes it to 150 in 3 seconds. Leaving the slide stops it.
import { useCallback, useEffect, useRef, useState } from 'react'

export function useGlide(start) {
  const [v, setV] = useState(start)
  const now = useRef(start)
  const frame = useRef(0)
  const send = useCallback((to, seconds = 2) => {
    cancelAnimationFrame(frame.current)
    const from = now.current
    if (!seconds || from === to) { now.current = to; setV(to); return }
    let began = null
    const tick = (ms) => {
      if (began == null) began = ms
      const u = Math.min(1, (ms - began) / 1000 / seconds)
      const e = u < 0.5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2
      now.current = from + (to - from) * e
      setV(now.current)
      if (u < 1) frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
  }, [])
  useEffect(() => () => cancelAnimationFrame(frame.current), [])
  return [v, send]
}
