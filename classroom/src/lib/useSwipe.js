import { useRef } from 'react'

// Where a finger is doing something else: a widget or game, a control, a zoomed page.
const BUSY = '[data-no-swipe], button, a, input, textarea, select, canvas, [draggable="true"], [role="slider"]'

/** Swipe left for the next slide, right for the one before. Touch only; a mouse, a pen and
 *  two fingers do nothing, and neither does a swipe that starts on a widget or in a
 *  box that scrolls sideways. Returns the handlers for the slide's own box. */
export function useSwipe({ onNext, onPrev, enabled = true }) {
  const from = useRef(null)
  const scrollsSideways = (el, stop) => {
    for (let n = el; n && n !== stop; n = n.parentElement) {
      if (n.scrollWidth > n.clientWidth + 4 && /auto|scroll/.test(getComputedStyle(n).overflowX)) return true
    }
    return false
  }
  return {
    onTouchStart: (e) => {
      from.current = null
      if (!enabled || e.touches.length !== 1 || (window.visualViewport?.scale || 1) > 1.05) return
      // The first few pixels at either side are the phone's own back gesture.
      if (e.touches[0].clientX < 16 || e.touches[0].clientX > window.innerWidth - 16) return
      if (e.target.closest?.(BUSY) || scrollsSideways(e.target, e.currentTarget)) return
      from.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, t: e.timeStamp }
    },
    onTouchMove: (e) => { if (e.touches.length > 1) from.current = null },
    onTouchEnd: (e) => {
      const a = from.current
      from.current = null
      if (!a) return
      const dx = e.changedTouches[0].clientX - a.x
      const dy = e.changedTouches[0].clientY - a.y
      // The touch's own times, not the clock: a slow phone may hand both events over late.
      if (e.timeStamp - a.t > 800 || Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.8) return
      if (dx < 0) onNext()
      else onPrev()
    },
  }
}
