// content/y7-science/U06_2/run.js
// One moving picture at a time. `start(end, rate, lead)` counts the model's
// clock from -lead up to `end` seconds and stops there: rate 1 is real time, so
// the picture and the sound that starts with it keep together; 0.2 is five
// times slower. Leaving the slide stops the picture and the sound.
import { useCallback, useEffect, useRef, useState } from 'react'
import { hush } from './sound.js'

export function useRun() {
  const [time, setTime] = useState(null) // null: nothing has been played yet
  const [ended, setEnded] = useState(false)
  const frame = useRef(0)

  const halt = useCallback(() => {
    cancelAnimationFrame(frame.current)
    hush()
  }, [])
  const clear = useCallback(() => {
    halt()
    setTime(null)
    setEnded(false)
  }, [halt])
  const start = useCallback((end, rate = 1, lead = 0) => {
    halt()
    setEnded(false)
    setTime(-lead)
    let from = null
    const tick = (now) => {
      if (from == null) from = now
      const s = Math.min(end, ((now - from) / 1000) * rate - lead)
      setTime(s)
      if (s < end) frame.current = requestAnimationFrame(tick)
      else setEnded(true)
    }
    frame.current = requestAnimationFrame(tick)
  }, [halt])

  useEffect(() => halt, [halt])
  return { time, ended, start, clear }
}

/** Show the last frame of a step without playing it (pressing Back). */
export const at = (time, end) => Math.max(0, Math.min(end, time ?? 0))
