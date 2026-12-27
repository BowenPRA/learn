// content/y7-science/U06_5/glide.js
// One number runs each model of 6.5: the step `s`, which travels smoothly from one press to
// the next (0 → 1 → 2 …). Everything in the picture is worked out from it, so Back plays the
// same movement the other way, and nothing can get out of step.
//   const { k, s, still, go } = useSteps([0, 3, 2])   seconds for the way to each step
import { useId, useState } from 'react'
import { useGlide } from '../U06_3/glide.js'

export { useGlide }

export function useSteps(seconds) {
  const [k, setK] = useState(0)
  const [s, send] = useGlide(0)
  const go = (n) => {
    setK(n)
    if (n === 0 || Math.abs(n - s) > 1.6) { send(n, 0); return }
    send(n, n > k ? seconds[n] : Math.min(1.6, seconds[k]))
  }
  return { k, s, still: Math.abs(s - k) < 0.004, go }
}

/** From 0 to 1 as s goes from a to b (straight: the glide itself is already soft). */
export const part = (s, a, b) => Math.max(0, Math.min(1, (s - a) / (b - a)))
/** A value that has `stops[i]` at step i, straight between. */
export const along = (stops, s) => { const i = Math.max(0, Math.min(stops.length - 2, Math.floor(s))); return stops[i] + (stops[i + 1] - stops[i]) * Math.max(0, Math.min(1, s - i)) }

/** A name of its own for each picture's gradients and clips. */
export const useKey = () => `z${useId().replace(/[^a-z0-9]/gi, '')}`
