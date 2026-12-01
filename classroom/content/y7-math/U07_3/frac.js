// content/y7-math/U07_3/frac.js
// The arithmetic the widgets share, kept out of the component files so React's
// fast refresh still works there. A fraction is { n, d }. The widgets' words
// (English, French, Hebrew) and the right-to-left helpers are in words.js.

/** A no-break space, for French before ? ! : ; */
export const NB = ' '

export const gcd = (a, b) => (b ? gcd(b, a % b) : a)
export const F = (n, d) => ({ n, d })

/** a × b, before cancelling. */
export const times = (a, b) => F(a.n * b.n, a.d * b.d)

/** The simplest form. */
export const simplest = (f) => {
  const g = gcd(f.n, f.d)
  return F(f.n / g, f.d / g)
}

/** Two fractions are the same amount. */
export const same = (p, q) => p.n * q.d === q.n * p.d
