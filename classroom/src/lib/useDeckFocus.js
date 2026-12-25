import { useEffect } from 'react'

/**
 * Keeps the keys (and a clicker, which is a keyboard) driving the deck after the mouse has
 * been somewhere else:
 *
 *  - A click on an embedded film moves the focus into the film's own page, where the deck
 *    hears no key at all. The focus comes back a moment later; the click itself has already
 *    reached the film. Not while the film itself fills the screen.
 *  - A slider keeps the focus after a drag, and then takes the arrows and Page Down for
 *    itself. It lets go when the mouse or finger does. Reached with Tab, it keeps them.
 */
export function useDeckFocus() {
  useEffect(() => {
    let timer
    const onBlur = () => {
      clearTimeout(timer)
      timer = setTimeout(() => {
        const el = document.activeElement
        if (el?.tagName !== 'IFRAME' || document.fullscreenElement === el) return
        el.blur()
        window.focus()
      }, 400)
    }
    const onUp = () => {
      const el = document.activeElement
      if (el?.tagName === 'INPUT' && el.type === 'range') el.blur()
    }
    window.addEventListener('blur', onBlur)
    window.addEventListener('pointerup', onUp)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('blur', onBlur)
      window.removeEventListener('pointerup', onUp)
    }
  }, [])
}
