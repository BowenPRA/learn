// content/y7-science/U05_5/words.js
// The widgets' words in English, French and Hebrew, and the right-to-left
// handling Hebrew needs inside them: the helpers of 5.4 (U05_4/words.js),
// re-exported so this lesson's widgets import them from one place.
export { t, pick3, svgText, ltr, say, fit } from '../U05_4/words.js'

// Break a sentence into at most two lines of about `max` characters, at the
// space that makes the two lines most even.
export const lines = (s, max) => {
  if ([...s].length <= max) return [s]
  const words = s.split(' ')
  let best = [s]
  let bestGap = Infinity
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(' '), b = words.slice(i).join(' ')
    const gap = Math.max([...a].length, [...b].length)
    if (gap < bestGap) { bestGap = gap; best = [a, b] }
  }
  return best
}
