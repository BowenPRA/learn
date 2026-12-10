// The languages a task screen can show. English is the source; every other
// language is a twin field written beside it, and a missing twin falls back to
// English — never to another translation.
//
//   en  English     always
//   vn  Vietnamese  every track, unless it declares `bilingual: false` — and
//                   not in a unit whose meta says `vietnamese: false`
//   fr  French      tracks that declare `french: true` (Y7_MATH, Y7_SCI)
//   he  Hebrew      a unit whose meta says `hebrew: true` (Maths 7.1, 26 November
//                   2026, for Mr. Bowen's Hebrew-speaking student, as on the 7.2
//                   classroom decks). Right to left: a screen puts dir="rtl" on its
//                   text (isRtl), while maths, diagrams and work boards stay left to
//                   right (unit.css). Its strings are `…He` twins beside the French;
//                   a screen hands its data through heView() so the layouts that
//                   pick by position read the Hebrew, and interface text takes it as
//                   tr()'s fifth argument.
//
// Year 7 is English and French from Maths Unit 4 and Science Unit 3 (October
// 2026), as the classroom decks are: those units set `meta.vietnamese: false`,
// write a `…Fr` twin beside every English string and no `…Vn` one, and their
// screens toggle EN → FR. The units before them keep EN / VN / FR.
//
// Twin names follow the Vietnamese one they sit beside: a `…Vn` suffix becomes
// `…Fr` (`title` / `titleVn` / `titleFr`), and the older `vn…` prefix becomes
// `fr…` (`vnDef` → `frDef`, `vnTranslation` → `frTranslation`, `vn` → `fr`).
// Interface text inside a component takes all three at once:
// `tr(lang, 'Check', 'Kiểm tra', 'Vérifier')`, or an `{ en, vn, fr }` table.
//
// The French matches the course, not France: numbers, decimal points, units
// and every `$…$` span stay exactly as the English has them. The validator
// refuses a French twin whose maths differs (scripts/validate-entry.js).

/**
 * The languages a unit offers, in toggle order. `cfg` is its track's registry
 * entry; `unit` (optional) is the unit's data, whose `meta.vietnamese: false`
 * takes VN off: an EN / VN / FR track becomes EN / FR, and an EN / VN track English
 * alone, or EN / HE with `meta.hebrew` (Year 12 Maths, 27 November 2026).
 */
export function langsFor(cfg, unit) {
  if (cfg?.bilingual === false) return ['en'];
  const langs = cfg?.french ? ['en', 'vn', 'fr'] : ['en', 'vn'];
  const out = isEnFr(unit) ? langs.filter((l) => l !== 'vn') : langs;
  return unit?.meta?.hebrew ? [...out, 'he'] : out;
}

/** Whether `lang` is written right to left (Hebrew). */
export const isRtl = (lang) => lang === 'he';

/** An English / French unit: `meta.vietnamese: false` — it has no Vietnamese. */
export const isEnFr = (unit) => unit?.meta?.vietnamese === false;

/**
 * The translations a screen can show BESIDE the English (Short Answers,
 * Reading, Diagrams, the word card): every language offered but English.
 */
export const besideLangs = (langs) => resolveLangs(langs).filter((l) => l !== 'en');

/**
 * The languages a task screen offers when its host passed `langs` — or, from a
 * host that predates French, only `bilingual` (false → English alone).
 */
export function resolveLangs(langs, bilingual = true) {
  if (Array.isArray(langs) && langs.length) return langs;
  return bilingual === false ? ['en'] : ['en', 'vn'];
}

/** The language after `lang` in `langs`, wrapping round — the TopBar toggle. */
export function nextLang(langs, lang) {
  const i = langs.indexOf(lang);
  return langs[(i + 1) % langs.length] || 'en';
}

/** Choose one of the strings for `lang`, falling back to English. Hebrew comes
 *  last, so every three-language call still works. */
export function tr(lang, en, vn, fr, he) {
  if (lang === 'vn') return vn ?? en;
  if (lang === 'fr') return fr ?? en;
  if (lang === 'he') return he ?? en;
  return en;
}

/** The French twin's key for a Vietnamese key: `textVn` → `textFr`, `vnDef` → `frDef`. */
export function frKeyOf(vnKey) {
  if (/Vn$/.test(vnKey)) return vnKey.replace(/Vn$/, 'Fr');
  if (/^vn(?=[A-Z]|$)/.test(vnKey)) return vnKey.replace(/^vn/, 'fr');
  return null;
}

/** The Hebrew twin's key for a Vietnamese key: `textVn` → `textHe`, `vnDef` → `heDef`. */
export function heKeyOf(vnKey) {
  if (/Vn$/.test(vnKey)) return vnKey.replace(/Vn$/, 'He');
  if (/^vn(?=[A-Z]|$)/.test(vnKey)) return vnKey.replace(/^vn/, 'he');
  return null;
}

/**
 * The `key` field of `obj` in `lang` — `obj.keyVn` / `obj.keyFr` / `obj.keyHe`, else `obj.key`.
 * For a prefix-style twin pass the Vietnamese key as well:
 * `field(word, 'def', lang, 'vnDef')` reads `vnDef` / `frDef`.
 */
export function field(obj, key, lang, vnKey = `${key}Vn`) {
  if (!obj) return undefined;
  return tr(lang, obj[key], obj[vnKey], obj[frKeyOf(vnKey)], obj[heKeyOf(vnKey)]);
}

/**
 * The same data with every Hebrew twin in its English field: `title` takes
 * `titleHe`, `expEn` takes `expHe`, at any depth. A screen showing Hebrew hands
 * its data through this, so code that picks by position (`pick(s.title,
 * s.titleVn, s.titleFr)`, which shows the English field for 'he') shows the
 * Hebrew, and a string with no Hebrew twin stays English. Plain objects and
 * arrays only; components, images and the rest pass through. Cached, so the
 * same data gives the same object.
 */
const HE_CACHE = new WeakMap();
export function heView(x) {
  if (!x || typeof x !== 'object') return x;
  const plain = Array.isArray(x) || Object.getPrototypeOf(x) === Object.prototype;
  if (!plain) return x;
  if (HE_CACHE.has(x)) return HE_CACHE.get(x);
  let out;
  if (Array.isArray(x)) {
    out = x.map(heView);
  } else {
    out = {};
    for (const [k, v] of Object.entries(x)) out[k] = heView(v);
    for (const [k, v] of Object.entries(x)) {
      const m = /^(.+)He$/.exec(k);
      if (!m || v == null) continue;
      out[`${m[1]}En` in x ? `${m[1]}En` : m[1]] = heView(v);
    }
  }
  HE_CACHE.set(x, out);
  return out;
}

/**
 * The same for French: every `…Fr` twin in its English field (`title` takes `titleFr`).
 * The quiz screen shows French question text through this when a quiz says
 * `french: true` (Science Quarter 2 Review, 10 December 2026); quizzes without the flag
 * keep showing English questions with French explanations, as before.
 */
const FR_CACHE = new WeakMap();
export function frView(x) {
  if (!x || typeof x !== 'object') return x;
  const plain = Array.isArray(x) || Object.getPrototypeOf(x) === Object.prototype;
  if (!plain) return x;
  if (FR_CACHE.has(x)) return FR_CACHE.get(x);
  let out;
  if (Array.isArray(x)) {
    out = x.map(frView);
  } else {
    out = {};
    for (const [k, v] of Object.entries(x)) out[k] = frView(v);
    for (const [k, v] of Object.entries(x)) {
      const m = /^(.+)Fr$/.exec(k);
      if (!m || v == null) continue;
      out[`${m[1]}En` in x ? `${m[1]}En` : m[1]] = frView(v);
    }
  }
  FR_CACHE.set(x, out);
  return out;
}

/** A `{ en, vn, fr }` table's entry for `lang`, English when it has none. */
export function pickTable(table, lang) {
  return (table && (table[lang] ?? table.en)) || undefined;
}
