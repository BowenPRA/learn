// The planet of "The map", seen from above, painted once into a picture (1200 × 560 in the map's own
// units): land with hills and light on it, sea that is darker where it is deep, a pale beach between.
import { MIDDLE } from '../../../../utils/changeMarks.js'

const seed = (x, y, k) => { const v = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return v - Math.floor(v) }
const noise = (x, y, k) => { const a = Math.floor(x), b = Math.floor(y), fx = x - a, fy = y - b, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy); return (seed(a, b, k) * (1 - u) + seed(a + 1, b, k) * u) * (1 - v) + (seed(a, b + 1, k) * (1 - u) + seed(a + 1, b + 1, k) * u) * v }
const many = (x, y) => noise(x / 90, y / 90, 1) * 0.5 + noise(x / 42, y / 42, 2) * 0.28 + noise(x / 18, y / 18, 3) * 0.15 + noise(x / 8, y / 8, 4) * 0.07
/** How far a boundary is off its straight line, so that no edge looks ruled. */
export const wave = (s, k) => 9 * Math.sin(s / 37 + k) + 5 * Math.sin(s / 15 + k * 2)
const [X0, X1] = MIDDLE.x, [Y0, Y1] = MIDDLE.y
const COAST = 352 // the south of the middle plate is sea
/** Land is above 0, in the map's units. */
export function height(x, y) {
  const n = (many(x, y) - 0.5) * 120
  // the ocean plates: everything left of the middle plate and its two diagonals, and everything below
  const left = x - (y < Y0 ? X0 * (y / Y0) : y > Y1 ? X0 * ((560 - y) / (560 - Y1)) : X0) - wave(y, 1) * 0.6 - 12
  const south = COAST + 20 * Math.sin(x / 120) + 58 * Math.max(0, Math.min(1, (x - 690) / 130)) - y
  const down = x > X1 ? Y1 + ((x - X1) / (1200 - X1)) * (560 - Y1) - y : south
  return Math.min(left, x > X1 ? down : south, 110) * 0.9 + n * 0.55 + 14
}
let done = null
export function groundPicture() {
  if (done) return done
  const w = 800, h = 374, s = 1200 / w, c = document.createElement('canvas')
  c.width = w; c.height = h
  const ctx = c.getContext('2d'), img = ctx.createImageData(w, h), H = new Float32Array(w * h)
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) H[j * w + i] = height(i * s, j * s)
  const mix = (a, b, u) => a.map((v, q) => v + (b[q] - v) * Math.max(0, Math.min(1, u)))
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const n = j * w + i, z = H[n], g = many(i * s * 1.7 + 300, j * s * 1.7)
    let p
    if (z < 0) p = mix([86, 184, 206], [22, 84, 136], -z / 46 + g * 0.2)
    else {
      const x = i * s, y = j * s, top = y < Y0 + wave(x, 3) && y < (x < X0 ? x * (Y0 / X0) : x > X1 ? ((1200 - x) / (1200 - X1)) * Y0 : 999), east = !top && x > X1 + wave(y, 2)
      const [a, b] = top ? [[196, 186, 112], [150, 150, 84]] : east ? [[120, 168, 88], [70, 122, 66]] : [[164, 198, 92], [112, 164, 74]]
      p = mix(mix(a, b, g * 1.7 - 0.35), [168, 146, 102], many(x + 900, y * 0.8) * 2.2 - 1.4)
      if (z < 7) p = mix([240, 222, 170], p, z / 7)
      const l = 1 + (many(x + 5, y + 5) - many(x - 5, y - 5)) * 2.1 // light on the hills
      p = p.map((v) => v * Math.max(0.6, Math.min(1.25, l)))
    }
    img.data.set([p[0], p[1], p[2], 255], n * 4)
  }
  ctx.putImageData(img, 0, 0)
  done = c.toDataURL('image/jpeg', 0.92)
  return done
}
