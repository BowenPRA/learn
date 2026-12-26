// content/y7-math/U09_2/words.js
// The widgets' words in English, French and Hebrew: the helpers of 9.1, and the names this lesson adds.
import { pick3, t } from '../U09_1/words.js'

export { t, pick3, svgText, ltr, say, fit, ruleWords, english, show } from '../U09_1/words.js'

/** "pattern 3", "motif 3", "דגם 3". */
export const patternName = (lang, n) => t(lang, `pattern ${n}`, `motif ${n}`, `דגם ${n}`)

const THINGS = {
  pens: ['pens', 'stylos', 'עטים'],
  dots: ['dots', 'points', 'נקודות'],
  squares: ['squares', 'carrés', 'ריבועים'],
  sticks: ['sticks', 'bâtons', 'מקלות'],
  tiles: ['tiles', 'carreaux', 'אריחים'],
  pieces: ['pieces', 'carrés', 'קוביות'],
}
export const thing = (lang, k) => pick3(lang, THINGS[k])
