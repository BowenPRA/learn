// content/y7-math/U07_2a/frac.js
// The arithmetic and the fraction words (English, French, Hebrew) the widgets share, kept out of the
// component files so React's fast refresh still works there. A fraction is
// { n, d }.
export const gcd = (a, b) => (b ? gcd(b, a % b) : a)
export const lcm = (a, b) => (a / gcd(a, b)) * b
export const F = (n, d) => ({ n, d })

/** a + b over the lowest common denominator, then the simplest form and any whole. */
export function add(a, b) {
  const D = lcm(a.d, b.d)
  const na = a.n * (D / a.d)
  const nb = b.n * (D / b.d)
  const N = na + nb
  const g = gcd(N, D)
  const sn = N / g
  const sd = D / g
  return { D, na, nb, N, sn, sd, w: Math.floor(sn / sd), r: sn % sd }
}

const NUM = {
  en: ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'],
  fr: ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze'],
}
// [one, more than one]
const DEN = {
  en: { 2: ['half', 'halves'], 3: ['third', 'thirds'], 4: ['quarter', 'quarters'], 5: ['fifth', 'fifths'], 6: ['sixth', 'sixths'], 7: ['seventh', 'sevenths'], 8: ['eighth', 'eighths'], 9: ['ninth', 'ninths'], 10: ['tenth', 'tenths'], 11: ['eleventh', 'elevenths'], 12: ['twelfth', 'twelfths'] },
  fr: { 2: ['demi', 'demis'], 3: ['tiers', 'tiers'], 4: ['quart', 'quarts'], 5: ['cinquième', 'cinquièmes'], 6: ['sixième', 'sixièmes'], 7: ['septième', 'septièmes'], 8: ['huitième', 'huitièmes'], 9: ['neuvième', 'neuvièmes'], 10: ['dixième', 'dixièmes'], 11: ['onzième', 'onzièmes'], 12: ['douzième', 'douzièmes'] },
}

// Hebrew: [one, more than one, gender]. A half, a third and a quarter are
// masculine and take masculine numbers (שני שלישים, שלושה רבעים); fifths to
// tenths are feminine (שתי שמיניות, חמש שמיניות). "Two" is in its construct
// form before the noun, and one piece is the noun alone (שמינית). Elevenths and
// twelfths have no one-word name in Hebrew: "parts of eleven / twelve".
const HE_NUM = {
  m: ['אפס', 'אחד', 'שני', 'שלושה', 'ארבעה', 'חמישה', 'שישה', 'שבעה', 'שמונה', 'תשעה', 'עשרה', 'אחד עשר', 'שנים עשר'],
  f: ['אפס', 'אחת', 'שתי', 'שלוש', 'ארבע', 'חמש', 'שש', 'שבע', 'שמונה', 'תשע', 'עשר', 'אחת עשרה', 'שתים עשרה'],
}
const HE_DEN = {
  2: ['חצי', 'חצאים', 'm'], 3: ['שליש', 'שלישים', 'm'], 4: ['רבע', 'רבעים', 'm'],
  5: ['חמישית', 'חמישיות', 'f'], 6: ['שישית', 'שישיות', 'f'], 7: ['שביעית', 'שביעיות', 'f'], 8: ['שמינית', 'שמיניות', 'f'],
  9: ['תשיעית', 'תשיעיות', 'f'], 10: ['עשירית', 'עשיריות', 'f'],
  11: ['חלק אחד עשר', 'חלקי אחד עשר', 'm'], 12: ['חלק שנים עשר', 'חלקי שנים עשר', 'm'],
}

/** A fraction said aloud: "three eighths", "trois huitièmes", "שלוש שמיניות". */
export function say(n, d, lang = 'en') {
  if (lang === 'he') {
    const [one, many, g] = HE_DEN[d]
    return n === 1 ? one : `${HE_NUM[g][n]} ${many}`
  }
  const L = lang === 'fr' ? 'fr' : 'en'
  return `${NUM[L][n]} ${DEN[L][d][n === 1 ? 0 : 1]}`
}

/** Only the piece's name: "eighths", "huitièmes", "שמיניות". */
export const piece = (d, lang = 'en') => (lang === 'he' ? HE_DEN[d][1] : DEN[lang === 'fr' ? 'fr' : 'en'][d][1])
