// What part of the toy a box shows, and how light it is over each place on it (Toy.jsx).
import { ease, sunFrom } from '../../../../utils/eclipseMarks.js'

const RAD = Math.PI / 180

// On a wide screen `tall` is how much of the height is shown (the Moon may go under the words at the
// top), `drop` moves the picture down, and `side` is what the right keeps free for cards, in pixels.
// The Sun may be cut by the left edge. `upright` (a phone or a tablet held upright) is worked out from the
// box unless the screen, whose picture is only a part of it, says so itself.
export function viewOf(box, { tall = 560, drop = 0, side = 0, upright = box.w < box.h * 1.15 } = {}) {
  if (upright) {
    const W = Math.max(806, (760 * box.w) / box.h)
    const H = (W * box.h) / box.w
    return { x: 1194 - W, y: 300 - H / 2, W, H, upright }
  }
  const k = Math.min(box.h / tall, (box.w - side) / 1136)
  const [W, H, free] = [box.w / k, box.h / k, side / k]
  const x = W - free > 1262 ? -66 - (W - free - 1262) / 2 : 1196 + free - W
  return { x: Math.min(60, x), y: 300 - H / 2 - drop, W, H, upright }
}

/** How light it is over a place, 0 to 1, with the Sun on. */
export function lightAt(deg, stop) {
  const day = ease(Math.cos(deg * RAD), -0.18, 0.42)
  if (day <= 0) return 0
  return day * (1 - ease(sunFrom(deg, stop).cover, 0.8, 0.995))
}
