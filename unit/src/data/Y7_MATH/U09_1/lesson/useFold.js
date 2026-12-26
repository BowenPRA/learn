// The folding of screens 1 and 2 as a number that runs: paper.jsx draws it.
import { useEffect, useRef, useState } from 'react'

/** `n` folds made, `p` 0 to 1 during one. `fold(then)` makes the next, `again()` shows the last one again. */
export function useFold(start = 0, ms = 1050) {
  const [n, setN] = useState(start)
  const [p, setP] = useState(null)
  const frame = useRef(0)
  const count = useRef(start)
  useEffect(() => () => cancelAnimationFrame(frame.current), [])
  const fold = (then, long = ms) => {
    cancelAnimationFrame(frame.current)
    let began = null
    const tick = (now) => {
      began ??= now
      const q = Math.min(1, (now - began) / long)
      if (q < 1) { setP(q); frame.current = requestAnimationFrame(tick); return }
      count.current += 1
      setP(null); setN(count.current); then?.(count.current)
    }
    setP(0)
    frame.current = requestAnimationFrame(tick)
  }
  const again = () => { count.current -= 1; setN(count.current); fold(undefined, 1700) }
  return { n, p, fold, again }
}
