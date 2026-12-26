// content/y7-math/U09_1/art.js
// Colours and drawings several widgets share: the yellow paper and an easing. The dogs are in src/lib/dogs.js.
export const FONT = "Inter, 'Segoe UI', system-ui, sans-serif"
export const INK = '#2b2b2b'
export const RULE = '#c9d3dc'
export const ORANGE = '#c25e12'
export const BLUE = '#1a5fa8'
export const PURPLE = '#5c2483'
export const TEAL = '#0087a8'
export const PAPER = '#ffd966' // the sheet on slides 1, 3 and 19
export const PAPER_BACK = '#f0bf3c'
export const PAPER_EDGE = '#a97a12'

export const ease = (q) => (q < 0.5 ? 2 * q * q : 1 - (-2 * q + 2) ** 2 / 2)
