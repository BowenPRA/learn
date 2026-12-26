// The words the screens of 9.3 share. The names are the classroom deck's: position number, term,
// "the 100th term", "nth term = 6n" (in English in every language, as the Workbook writes it).
// The letter n is always violet and in italics; orange is only the button to press next.
import { createElement } from 'react'
import { t } from '../../../components/scenes/kit.js'
import { BRUNO, FRIENDS } from '../../../../../classroom/src/lib/dogs.js'
import { rule } from '../../../utils/nthMarks.js'

export const VIOLET = '#7a3ea8'
const TONE = { page: 'text-[#7a3ea8] dark:text-[#cfa8ea]', card: 'text-[#7a3ea8]', dark: 'text-[#dcb8ff]', same: '' }
/** Words with each lone n (and the n of nth) in italics: `tone` page, card (white in the dark too), dark, or same. */
export const withN = (s, tone = 'page') => String(s).split(/(?<!\p{L})(n)(?=th\b|[^\p{L}’]|$)/u).map((p, i) => (p === 'n' ? createElement('i', { key: i, className: `font-serif font-bold ${TONE[tone]}` }, 'n') : p))
/** A rule or a sum inside a sentence: left to right in Hebrew too, and a short one stays on one line. */
export const iso = (s) => `\u2066${s.length < 18 ? s.replace(/ /g, '\u00a0') : s}\u2069`
/** "nth term = 21n", for a sentence. */
export const nth = (r) => iso(`nth term = ${rule(r)}`)

const suffix = (k) => (k % 100 > 10 && k % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][k % 10] ?? 'th')
/** "3rd term", "3e terme", "האיבר ה-3". */
export const theTerm = (lang, k) => t(lang, `${k}${suffix(k)} term`, `${k}${k === 1 ? 'er' : 'e'} terme`, `האיבר ה-${k}`)
export const position = (lang) => t(lang, 'Position number', 'Numéro de position', 'מספר המקום')
export const termWord = (lang) => t(lang, 'Term', 'Terme', 'איבר')
export const dogName = (lang, k) => t(lang, `dog ${k}`, `chien ${k}`, `כלב ${k}`)
/** Dog 1 is Bruno; every other number has its own friend, as at the vet. */
export const lookOf = (k) => (k === 1 ? BRUNO : FRIENDS[(k * 2 + 3) % FRIENDS.length])
// The last dog's ticket: the first guess, and the answer.
export const BLUE_TICKET = { fill: '#1a7fc1', ink: '#ffffff', edge: '#0d4f7c' }
export const GREEN_TICKET = { fill: '#3d7a1c', ink: '#ffffff', edge: '#2c5a13' }
