// The small shared things of the block's screens that are not components.
export const PRESS = 3 // seconds for one press
export const MOVE_WORDS = { together: ['Together', 'Ensemble', 'זה אל זה'], apart: ['Apart', 'S’écarter', 'זה מזה'], past: ['Past', 'Glisser', 'זה לצד זה'] }
let count = 0
/** A new number for every run of the block. */
export const newId = () => { count += 1; return count }
/** How everything lies in a box: the buttons under the block, or beside it on a phone on its side. `bodies`: the moon and the planet, never behind words. */
export function layout(box) {
  const upright = box.w < box.h * 1.05, flat = box.h < 330
  if (flat) return { upright: false, flat, size: { w: 152, h: Math.min(76, (box.h - 52) / 3) }, low: 0, head: 34, right: 164, bodies: { card: { moon: [0.24, 0.24], ring: [0.42, 0.24] }, clock: { moon: [0.4, 0.22], ring: [0.62, 0.24] } } }
  const h = upright ? 104 : Math.min(118, box.h * 0.23)
  return { upright, flat, size: { w: upright ? Math.min(150, (box.w - 40) / 3) : 190, h }, low: h + 14, head: upright ? 96 : 52, right: 0, bodies: upright ? { card: { moon: [0.57, 0.2], ring: [0.13, 0.44] }, clock: { moon: [0.62, 0.2], ring: [0.85, 0.2] } } : { card: { moon: [0.34, 0.2], ring: [0.68, 0.2] }, clock: { moon: [0.7, 0.18], ring: [0.87, 0.19] } } }
}
