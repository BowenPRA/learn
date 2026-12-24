// content/y7-science/U06_1/clock.js
// A seconds clock for the moving pictures: runs while `on` is true, and stops
// when the slide closes.
import { useEffect, useState } from 'react'

export function useClock(on) {
  const [time, setTime] = useState(0)
  useEffect(() => {
    if (!on) return undefined
    let frame = 0
    let start = null
    const tick = (now) => {
      if (start == null) start = now
      setTime((now - start) / 1000)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [on])
  return on ? time : 0
}
