// THE RIVER AT NIGHT, seen from above, painted on one canvas: dark water, paper lanterns with a flame, the roofs
// of the old town when the camera is high enough. A lantern is painted once for each colour and size and
// then only copied, so a few hundred of them stay smooth on an old laptop or phone.
export const HUES = {
  yellow: ['#ffc93c', '#8a5a06', '255,186,60'], red: ['#ff5b49', '#7d1a14', '255,84,52'], pink: ['#ff93c6', '#8d2560', '255,112,182'],
  blue: ['#66c6ff', '#155a86', '84,176,255'], violet: ['#b79bff', '#4b2f9a', '158,126,255'],
}
const sprites = new Map()
const surface = (w, h) => { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return c }

/** One lantern on a canvas three places wide. `out`: its flame is out. */
function sprite(hue, size, out) {
  const key = `${hue}${size}${out ? 'x' : ''}`
  if (sprites.has(key)) return sprites.get(key)
  const c = surface(size * 3, size * 3)
  const g = c.getContext('2d')
  const [face, line, glow] = HUES[hue]
  g.translate(size * 1.5, size * 1.5)
  if (!out) {
    const light = g.createRadialGradient(0, 0, size * 0.1, 0, 0, size * 1.45)
    light.addColorStop(0, `rgba(${glow},.62)`); light.addColorStop(0.42, `rgba(${glow},.24)`); light.addColorStop(1, `rgba(${glow},0)`)
    g.fillStyle = light; g.fillRect(-size * 1.5, -size * 1.5, size * 3, size * 3)
  }
  g.lineWidth = Math.max(0.6, size * 0.028); g.strokeStyle = out ? '#5d7288' : line
  for (const [n, far, long, wide, turn] of [[8, 0.25, 0.2, 0.115, 0], [6, 0.13, 0.14, 0.085, 0.3]]) {
    for (let i = 0; i < n; i++) {
      g.save(); g.rotate(turn + (i * Math.PI * 2) / n)
      g.beginPath(); g.ellipse(size * far, 0, size * long, size * wide, 0, 0, Math.PI * 2)
      g.fillStyle = out ? '#2c4258' : face; g.fill(); g.stroke(); g.restore()
    }
  }
  if (!out) {
    const fire = g.createRadialGradient(0, 0, 0, 0, 0, size * 0.25)
    fire.addColorStop(0, '#fffdf0'); fire.addColorStop(0.45, 'rgba(255,240,170,.95)'); fire.addColorStop(1, 'rgba(255,220,120,0)')
    g.fillStyle = fire; g.beginPath(); g.arc(0, 0, size * 0.25, 0, Math.PI * 2); g.fill()
  }
  sprites.set(key, c)
  return c
}
/** Copy a lantern to (x, y), `cell` pixels a place, `big` times its size. */
export function lantern(g, hue, x, y, cell, { big = 1, alpha = 1, out = false } = {}) {
  if (alpha <= 0 || big <= 0) return
  const size = cell > 60 ? 96 : cell > 26 ? 48 : 24
  const w = cell * 3 * big
  g.globalAlpha = alpha
  g.drawImage(sprite(hue, size, out), x - w / 2, y - w / 2, w, w)
  g.globalAlpha = 1
}

const rnd = (i, n) => { const v = Math.sin(i * 127.1 + n * 311.7) * 43758.5453; return v - Math.floor(v) }
/** Water, and the two banks at `banks` = [y above, y below] (pixels), with roofs `cell` pixels to a place. */
export function background(g, w, h, { banks, cell, lit, x0 }) {
  const water = g.createLinearGradient(0, 0, w * 0.4, h)
  water.addColorStop(0, '#0a2338'); water.addColorStop(0.55, '#0b2c46'); water.addColorStop(1, '#071b2d')
  g.fillStyle = water; g.fillRect(0, 0, w, h)
  if (!banks) return
  const deep = Math.max(26, cell * 2.6)
  banks.forEach((y, side) => {
    const up = side === 0
    if (up ? y < -4 : y > h + 4) return
    const way = up ? -1 : 1
    const path = Math.max(8, cell * 0.7)
    g.fillStyle = lit ? '#6b5236' : '#34343d'; g.fillRect(0, up ? y - path : y, w, path) // the street by the river
    g.fillStyle = '#97a3ab'; g.fillRect(0, y - 1.5, w, 3)
    for (let row = 0; row < 7; row++) {
      const near = y + way * (path + row * deep * 1.08)
      if (up ? near < -deep : near > h + deep) break
      const from = Math.floor(-x0 / (deep * 1.25)) - 2
      for (let i = from; ; i++) {
        const x = x0 + i * deep * 1.25 + rnd(i, row + side * 9) * deep * 0.1
        if (x > w + deep) break
        const wide = deep * (1.02 + rnd(i, 3 + row) * 0.16)
        const top = up ? near - deep : near
        g.fillStyle = ['#6a3524', '#7a3f28', '#59301f', '#70402c'][Math.floor(rnd(i, row + 5) * 4)]
        g.fillRect(x, top, wide, deep)
        g.fillStyle = 'rgba(0,0,0,.26)'; g.fillRect(x, up ? top : top + deep / 2, wide, deep / 2) // the side away from the moon
        g.strokeStyle = 'rgba(0,0,0,.22)'; g.lineWidth = 1; g.beginPath()
        for (let k = 1; k < 9; k++) { g.moveTo(x + (wide * k) / 9, top); g.lineTo(x + (wide * k) / 9, top + deep) }
        g.stroke()
        g.strokeStyle = '#a7694a'; g.lineWidth = Math.max(1.5, deep * 0.05); g.beginPath(); g.moveTo(x, top + deep / 2); g.lineTo(x + wide, top + deep / 2); g.stroke()
      }
    }
    for (let i = 0; i < w / (deep * 0.8) + 1; i++) { // lights along the street
      const x = i * deep * 0.8 + rnd(i, side) * 9, ly = up ? y - path / 2 : y + path / 2, r = lit ? deep * 0.62 : deep * 0.26
      const light = g.createRadialGradient(x, ly, 0, x, ly, r)
      light.addColorStop(0, lit ? 'rgba(255,214,120,.95)' : 'rgba(255,196,110,.55)'); light.addColorStop(1, 'rgba(255,180,80,0)')
      g.fillStyle = light; g.fillRect(x - r, ly - r, 2 * r, 2 * r)
    }
  })
}
/** Glints of the moon, moving slowly down the river. */
export function glints(g, w, h, s) {
  g.lineCap = 'round'
  for (let i = 0; i < 26; i++) {
    const long = 14 + rnd(i, 1) * 34
    const x = ((rnd(i, 2) * w + s * (5 + rnd(i, 3) * 7)) % (w + 80)) - 40
    g.strokeStyle = `rgba(160,205,235,${0.07 + 0.09 * (1 + Math.sin(s * 0.8 + i))})`
    g.lineWidth = 2
    g.beginPath(); g.moveTo(x, rnd(i, 4) * h); g.lineTo(x + long, rnd(i, 4) * h); g.stroke()
  }
}
/** The lantern seller's wooden boat from above, `long` pixels, its front to the right. */
export function boat(g, x, y, long, hue) {
  g.save(); g.translate(x, y)
  const half = long / 2, fat = long * 0.17
  g.beginPath(); g.moveTo(half, 0); g.quadraticCurveTo(half * 0.5, -fat * 1.15, -half * 0.7, -fat); g.quadraticCurveTo(-half * 1.05, 0, -half * 0.7, fat); g.quadraticCurveTo(half * 0.5, fat * 1.15, half, 0); g.closePath()
  g.fillStyle = '#7b4a26'; g.fill(); g.lineWidth = Math.max(2, long * 0.02); g.strokeStyle = '#2e1a0c'; g.stroke()
  g.beginPath(); g.ellipse(half * 0.02, 0, half * 0.7, fat * 0.66, 0, 0, Math.PI * 2); g.fillStyle = '#a56a3a'; g.fill()
  g.restore()
  if (hue) for (let i = 0; i < 5; i++) lantern(g, hue, x + long * (0.02 + (i % 3) * 0.1), y + long * (i < 3 ? -0.045 : 0.055), long * 0.13)
  g.save(); g.translate(x - long * 0.27, y)
  g.beginPath(); g.arc(0, 0, long * 0.105, 0, Math.PI * 2); g.fillStyle = '#ecd9a8'; g.fill(); g.lineWidth = Math.max(1.5, long * 0.014); g.strokeStyle = '#8d7236'; g.stroke()
  g.beginPath(); g.arc(0, 0, long * 0.062, 0, Math.PI * 2); g.stroke(); g.beginPath(); g.arc(0, 0, long * 0.016, 0, Math.PI * 2); g.fillStyle = '#8d7236'; g.fill()
  g.restore()
}
