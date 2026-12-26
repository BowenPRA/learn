// The words the screens of 9.2 share, the same as on the classroom deck.
import { t } from '../../../components/scenes/kit.js'

export const GUESSES = [
  { id: 'all', n: 40, words: ['40 people', '40 personnes', '40 אנשים'] },
  { id: 'some', n: 30, words: ['30 people', '30 personnes', '30 אנשים'] },
  { id: 'few', n: 22, words: ['22 people', '22 personnes', '22 אנשים'], right: true },
]
/** "pattern 3", "motif 3", "דגם 3". */
export const patternName = (lang, n) => t(lang, `pattern ${n}`, `motif ${n}`, `דגם ${n}`)
export const PATTERN_NUMBER = ['Pattern number', 'Numéro du motif', 'מספר הדגם']
export const PRESS_CHECK = ['Press Check.', 'Appuie sur Vérifier.', 'לחצו על בדיקה.']
export const CHECK = ['Check', 'Vérifier', 'בדיקה']
/** Numbers in a sentence read left to right in Hebrew too. */
export const ltr = (s) => `\u2066${s}\u2069`
