// content/y7-math/U09_1/thickness.js
// How thick a sheet of paper is after n folds, and how to write it: 0.1 mm × 2 × 2 × 2 …
const NB = '\u00a0'
export const metres = (n) => 0.0001 * 2 ** n
const group = (v) => (v < 10000 ? String(v) : String(v).replace(/\B(?=(\d{3})+(?!\d))/g, NB))
/** 0.1 mm, 1.3 cm, 1.6 m, 105 m, 13 km, 439 805 km: one decimal while it is small, then whole numbers. */
export function thickness(n) {
  const m = metres(n)
  const [v, unit] = m < 0.0099 ? [m * 1000, 'mm'] : m < 0.99 ? [m * 100, 'cm'] : m < 990 ? [m, 'm'] : [m / 1000, 'km']
  return `${v < 9.95 ? v.toFixed(1).replace(/\.0$/, '') : group(Math.round(v))}${NB}${unit}`
}
