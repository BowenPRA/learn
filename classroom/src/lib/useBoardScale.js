import { useLayoutEffect } from 'react'

// The screen every deck is checked at in full screen (project-check.mjs): on it nothing changes.
const W = 1366
const H = 768

/** How many times bigger than the checked screen this one is; a smaller screen counts as 1. */
export const boardScale = (w, h) => Math.max(1, Math.min(w / W, h / H))

/**
 * In full screen, everything measured in rem grows with the screen, so a slide on a
 * 1920×1080 projector looks as it does on a 1366×768 one, only bigger. The layouts size
 * their type as clamp(…, vw, …rem), and without this the rem cap stops it growing at
 * about 1366 wide: on a bigger board the words were smaller for the back row.
 */
export function useBoardScale(on) {
  useLayoutEffect(() => {
    if (!on) return undefined
    const root = document.documentElement
    const fit = () => { root.style.fontSize = `${(boardScale(window.innerWidth, window.innerHeight) * 100).toFixed(2)}%` }
    fit()
    window.addEventListener('resize', fit)
    return () => {
      window.removeEventListener('resize', fit)
      root.style.fontSize = ''
    }
  }, [on])
}
