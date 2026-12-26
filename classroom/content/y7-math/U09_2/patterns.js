// content/y7-math/U09_2/patterns.js
// THE PATTERNS OF 9.2, as lists of pieces. Each piece knows `b`, the pattern it was added in, so
// any slide can light up what is new. One unit is one square of squared paper. A new kind needs
// only `make(n)`; the rule is given and the count is the length of the list (tested in the
// lesson's checks: count(n) follows the rule for n = 1 to 12).
//
//   kind     what it is                          the numbers
//   pens     squares in a row, made with pens    4, 7, 10     add 3 (two squares share a pen)
//   plus     dots, four arms                     1, 5, 9      add 4
//   arch     squares, a gate that gets taller    6, 8, 10     add 2
//   choc     a chocolate bar, eaten row by row   24, 20, 16   subtract 4
//   pond     tiles round a square fish pond      8, 12, 16    add 4
//   houses   houses in a row, made with sticks   5, 9, 13     add 4
//   tee      squares, a T with a longer leg      4, 5, 6      add 1
//   hexes    hexagons in a row, with sticks      6, 11, 16    add 5
//   flowers  flowers of 7 dots                   7, 14, 21    add 7
//   aitch    squares, an H                       7, 11, 15    add 4
//   eyes, fan, brick   three answers to 2, 5, 8  add 3        (slide 21)
const up = (n) => Array.from({ length: n }, (_, i) => i + 1)
const dot = (x, y, b, k = 'dot') => ({ k, x, y, b })
const sq = (x, y, b, k = 'sq') => ({ k, x, y, b })
const stick = (x1, y1, x2, y2, b) => ({ k: 'stick', x1, y1, x2, y2, b })

const H6 = Math.sqrt(3) / 2
const ROOF = 0.62
const ROWS = 6 // of the chocolate bar in pattern 1, 4 pieces in each

export const KINDS = {
  pens: {
    of: 'pens', op: '+', by: 3, align: 'left', size: (n) => [n, 1],
    make: (n) => [stick(0, 0, 0, 1, 1), ...up(n).flatMap((i) => [stick(i - 1, 0, i, 0, i), stick(i, 0, i, 1, i), stick(i, 1, i - 1, 1, i)])],
  },
  plus: {
    of: 'dots', op: '+', by: 4, size: (n) => [2 * n - 1, 2 * n - 1],
    make: (n) => { const c = n - 1; return [dot(c, c, 1), ...up(n - 1).flatMap((i) => [dot(c, c - i, i + 1), dot(c + i, c, i + 1), dot(c, c + i, i + 1), dot(c - i, c, i + 1)])] },
  },
  arch: {
    of: 'squares', op: '+', by: 2, align: 'foot', size: (n) => [4, n + 1],
    make: (n) => [...[0, 1, 2, 3].map((x) => sq(x, 0, 1)), ...up(n).flatMap((i) => [sq(0, i, i), sq(3, i, i)])],
  },
  choc: {
    of: 'pieces', op: '−', by: 4, align: 'foot', size: () => [4, 6],
    make: (n) => up(ROWS + 1 - n).flatMap((r) => [0, 1, 2, 3].map((x) => sq(x, 6 - r, 0, 'choc'))),
    gone: (n) => (n > 1 ? [0, 1, 2, 3].map((x) => sq(x, n - 2, n, 'gone')) : []),
  },
  pond: {
    of: 'tiles', op: '+', by: 4, align: 'foot', size: (n) => [n + 2, n + 2],
    make: (n) => [
      ...[[0, 0], [n + 1, 0], [0, n + 1], [n + 1, n + 1]].map(([x, y]) => sq(x, y, 1, 'tile')),
      ...up(n).flatMap((i) => [sq(i, 0, i, 'tile'), sq(n + 1, i, i, 'tile'), sq(i, n + 1, i, 'tile'), sq(0, i, i, 'tile')]),
    ],
    under: (n) => [{ k: 'water', x: 1, y: 1, n }],
  },
  houses: {
    of: 'sticks', op: '+', by: 4, align: 'left', size: (n) => [n, 1 + ROOF],
    make: (n) => [stick(0, ROOF, 0, 1 + ROOF, 1), ...up(n).flatMap((i) => [stick(i - 1, 1 + ROOF, i, 1 + ROOF, i), stick(i, ROOF, i, 1 + ROOF, i), stick(i - 1, ROOF, i - 0.5, 0, i), stick(i - 0.5, 0, i, ROOF, i)])],
  },
  tee: {
    of: 'squares', op: '+', by: 1, align: 'top', size: (n) => [3, n + 1],
    make: (n) => [sq(0, 0, 1), sq(1, 0, 1), sq(2, 0, 1), ...up(n).map((i) => sq(1, i, i))],
  },
  hexes: {
    of: 'sticks', op: '+', by: 5, align: 'left', size: (n) => [n * 2 * H6, 2],
    make: (n) => [stick(0, 0.5, 0, 1.5, 1), ...up(n).flatMap((i) => { const a = (i - 1) * 2 * H6, m = a + H6, b = a + 2 * H6; return [stick(a, 0.5, m, 0, i), stick(m, 0, b, 0.5, i), stick(b, 0.5, b, 1.5, i), stick(b, 1.5, m, 2, i), stick(m, 2, a, 1.5, i)] })],
  },
  flowers: {
    of: 'dots', op: '+', by: 7, align: 'left', size: (n) => [n * 3.3 - 0.3, 2.74],
    make: (n) => up(n).flatMap((i) => { const x = (i - 1) * 3.3 + 1, y = 0.87; return [dot(x, y, i, 'heart'), ...[0, 60, 120, 180, 240, 300].map((d) => dot(x + Math.cos((d * Math.PI) / 180), y + Math.sin((d * Math.PI) / 180), i))] }),
  },
  aitch: {
    of: 'squares', op: '+', by: 4, size: (n) => [3, 2 * n + 1],
    make: (n) => { const c = n; return [sq(1, c, 1), sq(0, c, 1), sq(2, c, 1), sq(0, c - 1, 1), sq(0, c + 1, 1), sq(2, c - 1, 1), sq(2, c + 1, 1), ...up(n - 1).flatMap((i) => [sq(0, c - 1 - i, i + 1), sq(2, c - 1 - i, i + 1), sq(0, c + 1 + i, i + 1), sq(2, c + 1 + i, i + 1)])] },
  },
  // slide 21: patterns 1 to 3 only
  eyes: {
    of: 'dots', op: '+', by: 3, size: () => [4.9, 4.6],
    make: (n) => [dot(1.2, 1.7, 1), dot(2.8, 1.7, 1), ...(n > 1 ? [dot(0.75, 3, 2), dot(2, 3.6, 2), dot(3.25, 3, 2)] : []), ...(n > 2 ? [dot(0.8, 0.25, 3), dot(2, 0, 3), dot(3.2, 0.25, 3)] : [])],
  },
  fan: {
    of: 'dots', op: '+', by: 3, size: () => [5, 5.3],
    make: (n) => [dot(2, 2, 1), dot(2, 3, 1), ...up(n - 1).flatMap((i) => [dot(2, 2 - i, i + 1), dot(2 - 0.95 * i, 3 + 0.62 * i, i + 1), dot(2 + 0.95 * i, 3 + 0.62 * i, i + 1)])],
  },
  brick: {
    of: 'dots', op: '+', by: 3, align: 'foot', size: (n) => [3, n],
    make: (n) => [dot(0, 0, 1), dot(1, 0, 1), ...up(n - 1).flatMap((i) => [dot(0, i, i + 1), dot(1, i, i + 1), dot(2, i, i + 1)])],
  },
}

/** How many pieces pattern n has. */
export const count = (kind, n) => KINDS[kind].make(n).length
/** The counts of patterns a to b. */
export const counts = (kind, a, b) => Array.from({ length: b - a + 1 }, (_, i) => count(kind, a + i))
