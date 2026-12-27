// content/y7-science/U06_1/upright.js
// Is this widget taller than it is wide (a phone held upright)? Then its drawing can stand in
// two rows. const [ref, tall] = useUpright(); put `ref` on the box that holds the drawing.
import { useLayoutEffect, useRef, useState } from 'react'

export function useUpright() {
  const ref = useRef(null)
  const [tall, setTall] = useState(false)
  useLayoutEffect(() => {
    const el = ref.current
    const read = () => setTall(el.clientWidth > 0 && el.clientWidth < el.clientHeight * 1.1)
    read()
    const watch = new ResizeObserver(read)
    watch.observe(el)
    return () => watch.disconnect()
  }, [])
  return [ref, tall]
}
