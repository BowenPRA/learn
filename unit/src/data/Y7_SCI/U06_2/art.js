// The drawings of the 6.2 unit, as SVG strings. The brick wall, the ball and the Hội An boat are
// the classroom deck's own (classroom/content/y7-science/U06_2/art.js), copied so the unit does
// not load three decks' art for them. No words in them.
import { INK } from '../../../components/scenes/kit.js'
import { SKIN } from '../U06_1/art.js'

export { speaker } from '../U06_1/art.js'

const f1 = (v) => Number(v).toFixed(1)
const at = (x, y, s, inner) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">${inner}</g>`
const RED = '#d83a2e'
const BLUE = '#1a5fa8'
const TEAL = '#0087a8'

/** The lines of a brick wall, for a shape filled with '#d99a78'. */
export function bricks(x, y, w, h, bh = 24) {
  let d = ''
  for (let r = 0; r * bh < h; r++) {
    if (r) d += `M ${f1(x)} ${f1(y + r * bh)} h ${f1(w)} `
    const step = bh * 2.1
    for (let c = (r % 2 ? step / 2 : step); c < w; c += step) d += `M ${f1(x + c)} ${f1(y + r * bh)} v ${f1(Math.min(bh, h - r * bh))} `
  }
  return d
}
export const brick = (x, y, w, h, bh = 24) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="#d99a78"/><path d="${bricks(x, y, w, h, bh)}" stroke="#a9684a" stroke-width="3"/><rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="none" stroke="${INK}" stroke-width="4"/>`

export const ball = (r = 24) => `<g transform="scale(${f1((r / 24) * 10) / 10})"><circle r="24" fill="#f0883a" stroke="${INK}" stroke-width="3.5"/><path d="M -24 0 H 24 M 0 -24 V 24 M -17 -17 Q -4 0 -17 17 M 17 -17 Q 4 0 17 17" fill="none" stroke="${INK}" stroke-width="2.6"/></g>`

/** A drummer standing on y = 0, the drum on the right; `hit` 0–1 brings the stick down. About 210 wide, 270 high. */
export const drummer = (x, y, s = 1, hit = 0) => at(x, y, s, `
  <path d="M -48 -104 L -58 0 M -30 -104 L -24 0" stroke="#334155" stroke-width="17" stroke-linecap="round"/>
  <rect x="-66" y="-206" width="54" height="110" rx="20" fill="${TEAL}" stroke="${INK}" stroke-width="4"/>
  <circle cx="-36" cy="-238" r="29" fill="${SKIN}" stroke="${INK}" stroke-width="4"/>
  <path d="M -65 -240 Q -63 -273 -32 -269 Q -9 -265 -9 -248 Q -34 -257 -44 -236 Z" fill="#2d2a26"/><circle cx="-19" cy="-240" r="3.6" fill="${INK}"/>
  <path d="M 28 -92 L 14 0 M 108 -92 L 122 0" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
  <path d="M 10 -126 V -66 Q 68 -40 126 -66 V -126 Z" fill="${RED}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M 10 -112 L 32 -58 L 54 -100 L 76 -50 L 98 -104 L 126 -66" fill="none" stroke="#f0b429" stroke-width="4"/>
  <ellipse cx="68" cy="-126" rx="58" ry="18" fill="#f7ecd2" stroke="${INK}" stroke-width="4"/>
  <g transform="rotate(${f1(hit * 34 - 34)} -34 -186)"><path d="M -34 -186 L 26 -166" stroke="${SKIN}" stroke-width="16" stroke-linecap="round"/><path d="M 18 -168 L 78 -132" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><circle cx="78" cy="-132" r="8" fill="#8a5a2b"/></g>`)

/** A Hội An fishing boat facing right, the water line at y = 0; about 260 wide. */
export const boat = (x, y, s = 1) => at(x, y, s, `
  <path d="M -30 -80 V -142" stroke="${INK}" stroke-width="5"/><path d="M -28 -142 H 22 V -112 H -28 Z" fill="#da251d" stroke="${INK}" stroke-width="2.5"/>
  <path d="M -3 -138 L 0 -130 L 8 -130 L 2 -125 L 4 -117 L -3 -122 L -10 -117 L -8 -125 L -14 -130 L -6 -130 Z" fill="#ffde00"/>
  <rect x="-86" y="-84" width="84" height="56" rx="4" fill="#ffffff" stroke="${INK}" stroke-width="4"/><path d="M -96 -84 H 10 L 4 -96 H -92 Z" fill="${TEAL}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <rect x="-74" y="-72" width="26" height="22" fill="#bfe0ee" stroke="${INK}" stroke-width="3"/><rect x="-40" y="-72" width="26" height="22" fill="#bfe0ee" stroke="${INK}" stroke-width="3"/>
  <path d="M -132 -40 Q -60 -24 20 -26 Q 92 -30 144 -72 Q 134 -20 112 18 Q 104 30 84 30 H -92 Q -110 30 -116 14 Z" fill="${BLUE}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M -132 -40 Q -60 -24 20 -26 Q 92 -30 144 -72 L 140 -56 Q 92 -16 20 -12 Q -60 -10 -128 -26 Z" fill="${RED}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M -116 14 L -108 30 H 100 L 114 14 Z" fill="#b5483f" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <ellipse cx="100" cy="-14" rx="18" ry="10" transform="rotate(-22 100 -14)" fill="#ffffff" stroke="${INK}" stroke-width="3"/><circle cx="103" cy="-15" r="6" fill="${INK}"/>`)

/** Three arcs of a wave about (cx, cy), their fronts `r` away, opening right (1) or left (-1). */
export function arcs(cx, cy, r, dir, tall = 92, gap = 26) {
  let d = ''
  for (const k of [0, gap, 2 * gap]) {
    const q = r - k
    if (q < 14) continue
    const a = Math.min(0.62, tall / q)
    d += `M${f1(cx + dir * q * Math.cos(a))} ${f1(cy - q * Math.sin(a))}A${f1(q)} ${f1(q)} 0 0 ${dir > 0 ? 1 : 0} ${f1(cx + dir * q * Math.cos(a))} ${f1(cy + q * Math.sin(a))}`
  }
  return d
}
