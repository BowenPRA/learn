// The deck's languages. English is the source; every other language is a
// twin field written beside it (`title` / `titleVn` / `titleFr` / `titleHe`),
// and a missing twin falls back to English — never to another translation.
//
//   en  English      always
//   vn  Vietnamese   every bilingual course, unless the lesson sets
//                    `meta.vietnamese: false` (Year 7 from Unit 4, 15 Oct 2026)
//   fr  French       lessons that set `meta.french: true`
//   he  Hebrew       lessons that set `meta.hebrew: true` (Maths 7.2 Parts 1
//                    and 2, Nov 2026). Right to left: the deck puts dir="rtl" on
//                    the slide (isRtl), while diagrams, widget stages and maths
//                    stay left to right.
//   en+fr            English with the French underneath, on lessons that also
//                    set `meta.enFr: true`. tr() and field() read it as English,
//                    so only a widget that checks for it (isEnFr) shows both.

/** The languages a deck offers, in toggle order. */
export function deckLangs(course, lesson) {
  if (course?.bilingual === false) return ['en']
  const langs = ['en']
  if (lesson?.vietnamese !== false) langs.push('vn')
  if (lesson?.french) langs.push('fr')
  if (lesson?.hebrew) langs.push('he')
  if (lesson?.french && lesson?.enFr) langs.push('en+fr')
  return langs
}

/** Whether `lang` is the EN+FR setting (English first, French under it). */
export const isEnFr = (lang) => lang === 'en+fr'

/** Whether `lang` is written right to left (Hebrew). */
export const isRtl = (lang) => lang === 'he'

/** Choose one of the strings for `lang`, falling back to English. The Hebrew
 *  argument comes last, so every three-language call still works. */
export function tr(lang, en, vn, fr, he) {
  if (lang === 'vn') return vn || en
  if (lang === 'fr') return fr || en
  if (lang === 'he') return he || en
  return en
}

/** The `key` field of `obj` in `lang`: `obj.keyVn` / `obj.keyFr` / `obj.keyHe`, else `obj.key`. */
export function field(obj, key, lang) {
  if (!obj) return undefined
  return tr(lang, obj[key], obj[`${key}Vn`], obj[`${key}Fr`], obj[`${key}He`])
}
