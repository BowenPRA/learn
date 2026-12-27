// The small sums the screens of 6.4 share.
/** Where a press on an SVG fell, in its own units. */
export function pressAt(e) { const m = e.currentTarget.getScreenCTM().inverse(); return [m.a * e.clientX + m.e, m.d * e.clientY + m.f] }

/** The size of a map that shows west to east and north to south in a box, degrees as wide as they are high. */
export function mapBox(box, { west, east, north, south }, pad = 10) {
  const k = Math.min((box.w - 2 * pad) / (east - west), (box.h - 2 * pad) / (north - south))
  return { w: (east - west) * k, h: (north - south) * k, k }
}
/** A card's look: which answer was right, which were tried. */
export const cardState = (id, { right, tried = [], open = true }) => (right === id ? 'right' : tried.includes(id) ? 'wrong' : open ? 'idle' : 'busy')
