// A unit that borrows another unit's content (`from` in src/data/units.js) can change a
// few words in it (`relabel`: [[from, to], …]): Additional Maths reads Year 12 Maths'
// files and says "exam" where Year 12 says "Bagrut" (Bowen, 3 December 2026). Every
// string in the data is changed; functions, React elements and class instances are kept
// as they are, and the original module is never changed.
export function relabel(value, pairs) {
  if (!pairs?.length) return value
  const seen = new WeakMap()
  const walk = (v) => {
    if (typeof v === 'string') return pairs.reduce((s, [a, b]) => s.split(a).join(b), v)
    if (!v || typeof v !== 'object') return v
    if (seen.has(v)) return seen.get(v)
    if (Array.isArray(v)) {
      const out = []
      seen.set(v, out)
      for (const x of v) out.push(walk(x))
      return out
    }
    if (v.$$typeof || Object.getPrototypeOf(v) !== Object.prototype) return v
    const out = {}
    seen.set(v, out)
    for (const [k, x] of Object.entries(v)) out[k] = walk(x)
    return out
  }
  return walk(value)
}
