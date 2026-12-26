// content/y7-math/U09_1/art.js
// Colours and drawings several widgets share: the yellow paper, a cat, and an easing.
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

/** A cat sitting, facing the class. (x, y) is the floor under its middle; 100 tall at scale 1. */
export function cat(x, y, s, [coat, dark, chest], i = 0) {
  const tail = i % 2 ? 'M 24 -8 Q 52 -6 47 -36 Q 44 -50 52 -56' : 'M -24 -8 Q -52 -6 -47 -36 Q -44 -50 -52 -56'
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="${tail}" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="${tail}" fill="none" stroke="${coat}" stroke-width="9" stroke-linecap="round"/>
    <path d="M -27 0 Q -34 -30 -16 -50 H 16 Q 34 -30 27 0 Z" fill="${coat}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M -10 -2 Q -14 -26 0 -40 Q 14 -26 10 -2 Z" fill="${chest}"/>
    <path d="M -15 0 v -14 M 15 0 v -14" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    <path d="M -24 -72 L -26 -100 L -7 -88 H 7 L 26 -100 L 24 -72 Q 26 -46 0 -45 Q -26 -46 -24 -72 Z" fill="${coat}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M -21 -90 L -20 -80 L -13 -86 Z M 21 -90 L 20 -80 L 13 -86 Z" fill="#f3a9a9"/>
    <path d="M -5 -84 v 9 M 0 -85 v 11 M 5 -84 v 9" stroke="${dark}" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="-10" cy="-67" rx="4" ry="5" fill="${INK}"/><ellipse cx="10" cy="-67" rx="4" ry="5" fill="${INK}"/><circle cx="-8.8" cy="-69" r="1.5" fill="#fff"/><circle cx="11.2" cy="-69" r="1.5" fill="#fff"/>
    <path d="M -3.5 -60 H 3.5 L 0 -56 Z" fill="#e58a8a" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/><path d="M 0 -56 Q -4 -50 -8 -53 M 0 -56 Q 4 -50 8 -53" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
    <path d="M -15 -58 L -33 -61 M -15 -55 L -32 -52 M 15 -58 L 33 -61 M 15 -55 L 32 -52" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>
  </g>`
}
export const COATS = [
  ['#e8954a', '#b9621f', '#fbe3c8'], ['#9aa3ad', '#5f6973', '#e9edf0'], ['#4a4f57', '#24282d', '#8a9099'],
  ['#fbf7ef', '#c9bda6', '#ffffff'], ['#b98a5e', '#7c5430', '#efdcc4'],
]
