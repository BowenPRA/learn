// Where the camera of River.jsx looks, and the notes of the lanterns.
import { play } from '../../../../utils/soundDesk.js'
import { sound } from '../../U09_1/beat/voices.js'

/** One soft note for a lantern: the marimba of Make the Beat, higher and higher. */
export const note = (i) => { const b = sound('marimba', 1 + (i % 16)); if (b) play(b, { loud: 0.3 }) }
/** A little run of notes for many lanterns. */
export const run = (n, later) => { for (let i = 0; i < Math.min(8, n); i++) later(i * 85, () => note(3 + i)) }

/** The camera that shows the places x0–x1, y0–y1 in an area { l, t, r, b } of the box. */
export function fitView(ext, area, box, { max = 92, pad = 0.7 } = {}) {
  const w = ext.x1 - ext.x0 + 1 + pad, h = ext.y1 - ext.y0 + 1 + pad
  const cell = Math.min(max, (area.r - area.l) / w, (area.b - area.t) / h)
  return { x: (ext.x0 + ext.x1) / 2, y: (ext.y0 + ext.y1) / 2, cell, ox: (area.l + area.r) / 2, oy: (area.t + area.b) / 2 }
}
/** Where a place is in the box, in pixels. */
export const spotAt = (view, x, y) => ({ left: view.ox + (x - view.x) * view.cell, top: view.oy + (y - view.y) * view.cell })
