// The Drone Show in pixels: where height 0 is, how tall one height is, and where each drone stands.
// Also the flight itself: drones start one after another, each with its marimba note (Maths 9.1's),
// higher for a higher drone. Without sound the lights are the same.
import { useCallback, useEffect, useRef, useState } from 'react'
import { hit } from '../../U09_1/beat/useBeat.js'

export const HUES = { blue: '#5cc3ff', pink: '#ff86c4', yellow: '#ffd84d', violet: '#b79bff' }

/**
 * n drones, heights from `low` to `top`. `boat`: they wait on a boat under height 0; without it they
 * wait in a row at the top. `right` and `foot` keep room for buttons.
 */
export function layout(box, { n = 6, top = 12, low = 0, boat = true, right = 0, foot = 0, deep = 0 } = {}) {
  const upright = box.w < box.h * 1.05
  const side = (upright ? (box.w > 600 ? 50 : 34) : 58) + (low < 0 && upright ? 14 : 0)
  const wide = box.w - side - right - 8
  const cw = Math.min(wide / n, 140)
  const x0 = side + (wide - cw * n) / 2
  const deck = boat ? Math.max(52, Math.min(88, box.h * 0.17)) : deep
  const wait = boat || deep ? 0 : Math.max(50, Math.min(74, box.h * 0.17))
  const head = wait + (boat || deep ? Math.min(40, box.h * 0.09) : 16)
  const levels = top - low
  const level = (box.h - foot - deck - head - (low < 0 ? 14 : 0)) / levels
  const zero = head + top * level
  const size = Math.min(cw * 0.86, Math.max(34, level * 1.7), 66)
  return { box, upright, n, top, low, boat, cw, x0, level, zero, deck, wait, size, side, right, foot, x: (k) => x0 + (k - 0.5) * cw, y: (h) => zero - h * level, rest: boat ? zero + deck * 0.42 : wait * 0.52 }
}

const note = (h) => Math.max(1, Math.min(16, h))
/** `up` is the set of drones in the air; `fly(ids, heightOf, then)` sends them one after another. */
export function useFlight() {
  const [up, setUp] = useState({})
  const timers = useRef([])
  const clear = useCallback(() => { timers.current.forEach(clearTimeout); timers.current = [] }, [])
  useEffect(() => clear, [clear])
  const fly = useCallback((list, then, step = 170) => {
    clear()
    list.forEach(([id, h], i) => timers.current.push(setTimeout(() => {
      setUp((u) => ({ ...u, [id]: h }))
      if (h !== null) hit({ voice: 'marimba', note: note(h), loud: 0.7 })
    }, i * step)))
    timers.current.push(setTimeout(() => then?.(), (list.length - 1) * step + 1050))
  }, [clear])
  const later = useCallback((ms, f) => { timers.current.push(setTimeout(f, ms)) }, [])
  return { up, setUp, fly, later, clear }
}
