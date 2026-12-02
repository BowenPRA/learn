// content/y7-math/U07_4/frac.js
// The arithmetic the widgets share, kept out of the component files so React's
// fast refresh still works there. A fraction is { n, d }. The widgets' words
// (English, French, Hebrew) and the right-to-left helpers are in words.js.

/** A no-break space, for French before ? ! : ; */
export const NB = ' '

export const gcd = (a, b) => (b ? gcd(b, a % b) : a)
export const F = (n, d) => ({ n, d })

/** a × b, before cancelling. */
export const times = (a, b) => F(a.n * b.n, a.d * b.d)

/** The fraction turned upside down: its reciprocal. */
export const flip = (f) => F(f.d, f.n)

/** a ÷ b = a × (b upside down), before cancelling. */
export const divide = (a, b) => times(a, flip(b))

/** The simplest form. */
export const simplest = (f) => {
  const g = gcd(f.n, f.d)
  return F(f.n / g, f.d / g)
}

/** Two fractions are the same amount. */
export const same = (p, q) => p.n * q.d === q.n * p.d

/** A fraction as text, "3/4", or "6" when the bottom is 1. */
export const txt = (f) => (f.d === 1 ? String(f.n) : `${f.n}/${f.d}`)
