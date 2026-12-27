// The small things on the block of land, as pictures a canvas can draw: made once from SVG strings.
// ax, ay is the point that stands on the ground, w and h the size, all as shares of `size`.
import { BRUNO, dog } from '../../../../../../classroom/src/lib/dogs.js'

const INK = '#1f2937'
/** The deck's sea shell, its hinge down: about 100 wide. */
const shellArt = `<g transform="translate(50 92) scale(1.72)"><path d="M -5 0 Q -30 -8 -27 -26 Q -14 -45 0 -45 Q 14 -45 27 -26 Q 30 -8 5 0 Z" fill="#ffd9c2" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M 0 -2 V -42 M -3 -3 L -14 -39 M 3 -3 L 14 -39 M -4 -4 L -23 -30 M 4 -4 L 23 -30" stroke="#c9643a" stroke-width="3" stroke-linecap="round"/></g>`
const boneArt = `<path d="M24 40 Q8 40 10 24 Q14 10 28 16 Q34 4 46 12 Q54 22 46 32 L72 58 Q84 50 92 60 Q98 72 86 78 Q90 92 76 94 Q60 94 62 78 L36 48 Q30 44 24 40 Z" fill="#fffaf0" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`
const flagArt = `<path d="M22 100 V8" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M26 10 L88 26 L26 50 Z" fill="#1a5fa8" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`
const treeArt = `<path d="M50 98 V58" stroke="#6b4423" stroke-width="13" stroke-linecap="round"/><path d="M50 6 Q74 4 78 26 Q96 34 86 52 Q82 70 60 66 Q50 74 38 66 Q16 70 14 50 Q6 34 24 26 Q28 6 50 6 Z" fill="#3f8f45" stroke="#1d3b22" stroke-width="5" stroke-linejoin="round"/><path d="M34 26 Q42 16 54 18" stroke="#8ccf7e" stroke-width="7" fill="none" stroke-linecap="round"/>`
const pineArt = `<path d="M50 98 V74" stroke="#6b4423" stroke-width="13" stroke-linecap="round"/><path d="M50 4 L72 38 H62 L82 66 H70 L88 84 H12 L30 66 H18 L38 38 H28 Z" fill="#2f7a4a" stroke="#1d3b22" stroke-width="5" stroke-linejoin="round"/>`
const brunoArt = `<g transform="translate(50 98) scale(0.92)">${dog(0, 0, 1, BRUNO)}</g>`
/** The same as SVG strings, 100 × 100, for the buttons. */
export const ART = { shell: shellArt, bone: boneArt, flag: flagArt, tree: treeArt, bruno: brunoArt }
const LIST = {
  shell: [shellArt, 0.5, 0.94], bone: [boneArt, 0.5, 0.9], flag: [flagArt, 0.22, 0.99], tree: [treeArt, 0.5, 0.97], pine: [pineArt, 0.5, 0.97], bruno: [brunoArt, 0.5, 0.98],
}
const made = {}
const waiting = new Set()
/** Call `f` when the pictures are ready (they are made in the browser, so at once, but not in the same frame). */
export const whenReady = (f) => { waiting.add(f); return () => waiting.delete(f) }
export function sprite(name) {
  if (made[name]) return made[name].ok ? made[name] : null
  const [art, ax, ay] = LIST[name]
  const img = new Image()
  made[name] = { img, ax, ay, w: 1, h: 1, ok: false }
  img.onload = () => { made[name].ok = true; waiting.forEach((f) => f()) }
  img.src = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 100 100">${art}</svg>`)}`
  return null
}
