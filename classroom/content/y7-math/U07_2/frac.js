// content/y7-math/U07_2/frac.js
// The arithmetic the widgets share, kept out of the component files so React's
// fast refresh still works there. A mixed number is { w, n, d } (n < d).
export const gcd = (a, b) => (b ? gcd(b, a % b) : a)
export const lcm = (a, b) => (a / gcd(a, b)) * b
export const M = (w, n, d) => ({ w, n, d })

/**
 * a + b, worked the way the deck teaches it: the wholes, then the fractions over
 * one denominator D, then any whole the fractions make, then the simplest form.
 */
export function work(a, b) {
  const D = lcm(a.d, b.d)
  const na = a.n * (D / a.d)
  const nb = b.n * (D / b.d)
  const N = na + nb
  const W = a.w + b.w
  const carry = Math.floor(N / D)
  const r = N % D
  const g = r ? gcd(r, D) : 1
  return { D, na, nb, N, W, carry, r, g, total: M(W + carry, r / g, D / g) }
}

/** A mixed number or a fraction as plain text: "3 4/5", "7/5", "4". */
export const txt = (v) => {
  if (!v.n) return `${v.w}`
  return v.w ? `${v.w} ${v.n}/${v.d}` : `${v.n}/${v.d}`
}

/** Two values are the same amount. */
export const same = (p, q) => (p.w * p.d + p.n) * q.d === (q.w * q.d + q.n) * p.d
