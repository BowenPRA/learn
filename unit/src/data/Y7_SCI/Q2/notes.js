// unit/src/data/Y7_SCI/Q2/notes.js
// The Quarter 2 Review's answers walk-through (Bowen, 10 December 2026: "work through the
// questions and explain the results ... 50 for going thru the answers"). Opens once the
// review is handed in (the task's `after`, src/data/units.js).
//
// How it reads (rebuilt 10 December 2026, after Bowen: the first version's widgets "just
// automatically show students the answers"; he chose "every question"):
// - Slide 2 is the student's own mark on each question (marks.jsx).
// - Then one slide for each part of the paper, in its order. The student answers it again
//   (try.jsx: the paper's own options, or a question-shaped try beside its question); Check
//   marks each part; a wrong check brings the Watch out, two bring Show me; only then does
//   the orange Write this down box appear, with the answer that gets the marks.
// - Nothing is scored: the deck pays its 50 XP at the last slide (Notes.jsx: a deck with no
//   checks pays on completion), and Continue is never blocked.
// - The choice answers are the paper's own option text, in all three languages.
// English, French and Hebrew (the review's languages).
import { createElement } from 'react'
import { assessment } from './assessment.js'
import { snakes } from './pictures.js'
import { YourMarks } from './marks.jsx'
import { makeTry, PICK, FILL, CHOOSE, SORT, ORDER } from './try.jsx'
import { MATCH } from './signs.jsx'
import { ENERGY, energyPicture } from './energy.jsx'
import { ElementPic, CompoundPic, AlloyPic } from './atoms.jsx'
import { PLANET, PlanetBars } from './planets.jsx'
import { KEY_WALK } from './key.jsx'
import { DROP } from './drop.jsx'
import { BREED } from './breed.jsx'
import { TAG } from './elementx.jsx'

const TEAL = '#0087a8'      // forces and energy
const GREEN = '#3e8a1e'     // living things
const ORANGE = '#c25e12'    // materials
const PURPLE = '#5c2483'

const Q = Object.fromEntries(assessment.questions.map((q) => [q.id, q]))
const tri = (o, k = 'text') => [o[k], o[`${k}Fr`], o[`${k}He`]]
/** A paper part's question, without its number and part letter: [en, fr, he]. */
const paperQ = (id) => tri(Q[id], 'title').map((s) => String(s)
  .replace(/^\d+\s*\.?\s*/, '').replace(/^\(([a-z]|[א-ת])\)\s*/, '').replace(/^\((i|ii|iii)\)\s*/, ''))
/** A choice question's options, their letters as the `val`: [{ val, text: [en, fr, he] }]. */
const optsOf = (id) => Q[id].options.map((o) => ({ val: o.val, text: tri(o).map((s) => String(s).replace(/^[A-D]\.\s*/, '')) }))
/** The right option of a choice question without its letter: [en, fr, he]. */
const opt = (id) => optsOf(id).find((o) => o.val === Q[id].correct).text
const pick = (id, extra = {}) => ({ id, kind: PICK, options: optsOf(id), correct: Q[id].correct, ...extra })
const bankOf = (id) => Q[id].bank.map((b) => ({ val: b.val, text: tri(b) }))
const svgPic = (draw, label) => {
  const Pic = ({ lang = 'en' }) => createElement('div', {
    role: 'img', 'aria-label': label, dir: 'ltr',
    className: 'w-full h-full flex items-center justify-center [&>svg]:max-h-full [&>svg]:w-full',
    dangerouslySetInnerHTML: { __html: draw(lang) },
  })
  return Pic
}

const HE_PART = { a: 'א', b: 'ב', c: 'ג' }
const heParts = (part) => part.replace(/\(([abc])\)/g, (_, l) => `(${HE_PART[l]})`)
const CFGS = []

/**
 * One question's slide. `ids` are the paper parts it covers (their marks go in the eyebrow);
 * `q`, `title`, `write`, `watch` are [en, fr, he] (`q` defaults to the paper's own wording);
 * `parts` the try (try.jsx).
 */
function ask(cfg) {
  const m = cfg.ids.reduce((s, id) => s + (Q[id].marks || 1), 0)
  const n = parseInt(Q[cfg.ids[0]].label, 10)
  const p = cfg.part ? ` ${cfg.part}` : ''
  const c = { id: cfg.ids.join('+'), q: paperQ(cfg.ids[0]), ...cfg }
  CFGS.push(c)
  return {
    layout: 'split',
    accent: cfg.accent,
    icon: cfg.icon,
    eyebrow: `Question ${n}${p} · ${m} ${m === 1 ? 'mark' : 'marks'}`,
    eyebrowFr: `Question ${n}${p} · ${m} ${m === 1 ? 'point' : 'points'}`,
    eyebrowHe: `שאלה ${n}${heParts(p)} · ${m === 1 ? 'נקודה אחת' : `${m} נקודות`}`,
    title: cfg.title[0], titleFr: cfg.title[1], titleHe: cfg.title[2],
    widget: makeTry(c),
  }
}

// The planet sentences of 12 in the right order: [en, fr, he] of numbered lines.
const planetSteps = () => {
  const q = Q.q12_planet
  const items = q.correctSets.order.map((v) => q.bank.find((b) => b.val === v))
  return ['text', 'textFr', 'textHe'].map((k) => items.map((b, i) => `${i + 1}. ${b[k]}`).join('\n'))
}
// 9's sentence and its two blanks, as the paper has them.
const tidal = () => {
  const q = Q.q09_tidal
  return {
    segs: q.textParts.map((s, i) => [s, q.textPartsFr[i], q.textPartsHe[i]]),
    blanks: ['1', '2'].map((k) => {
      const b = q.blanks[k]
      return { correct: b.correct, options: b.options.map((o, j) => ({ val: o.val, text: [o.text, b.optionsFr[j].text, b.optionsHe[j].text] })) }
    }),
  }
}
// 2 (a)'s four questions, each with its blank on the same line.
const quiz = () => {
  const q = Q.q02a_living
  return q.textParts.map((s, i) => [s, q.textPartsFr[i], q.textPartsHe[i]].map((x) => x.replace(/\n$/, ' ')))
}
const LIVING_BANK = [
  { val: 'movement', text: ['movement', 'mouvement', 'תנועה'] },
  { val: 'respiration', text: ['respiration', 'respiration', 'נשימה תאית'] },
  { val: 'growth', text: ['growth', 'croissance', 'גדילה'] },
  { val: 'breathing', text: ['breathing', 'respirer de l’air', 'נשימת אוויר'] },
  { val: 'sensitivity', text: ['sensitivity', 'sensibilité', 'רגישות'] },
  { val: 'nutrition', text: ['nutrition', 'nutrition', 'תזונה'] },
  { val: 'reproduction', text: ['reproduction', 'reproduction', 'רבייה'] },
]
const passage = (pid) => {
  const s = assessment.passages.find((x) => x.id === pid)
  return [s.text, s.frText, s.textHe]
}

const slides = [
  // 1 ─ Title ──────────────────────────────────────────────────────────────
  {
    layout: 'hero',
    color: PURPLE,
    icon: 'ListChecks',
    brand: 'Year 7 Science',
    brandFr: 'Sciences 7e année',
    brandHe: 'מדעים · Year 7',
    eyebrow: 'Quarter 2 Review',
    eyebrowFr: 'Révision du 2e trimestre',
    eyebrowHe: 'חזרה לרבעון השני',
    title: 'The Answers',
    titleFr: 'Les réponses',
    titleHe: 'התשובות',
    compact: true,
    objective: 'Try every question of the review again. Then copy the answer that gets the marks.',
    objectiveFr: 'Refais chaque question de la révision. Puis recopie la réponse qui rapporte les points.',
    objectiveHe: 'נסו שוב כל שאלה בחזרה. אחר כך העתיקו את התשובה שמקבלת את הנקודות.',
  },

  // 2 ─ Your marks ─────────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'ListChecks',
    eyebrow: 'Before you start',
    eyebrowFr: 'Avant de commencer',
    eyebrowHe: 'לפני שמתחילים',
    title: 'Your Marks',
    titleFr: 'Tes points',
    titleHe: 'הנקודות שלכם',
    ratio: 36,
    widget: YourMarks,
    content: 'Try each question again. Look hardest at the ones in **red**.',
    contentFr: 'Refais chaque question. Regarde surtout celles en **rouge**.',
    contentHe: 'נסו שוב כל שאלה. שימו לב במיוחד לשאלות ב**אדום**.',
  },

  ask({
    ids: ['q01_hazard'], icon: 'ShieldAlert', accent: ORANGE,
    title: ['Hazard Symbols', 'Symboles de danger', 'סמלי סכנה'],
    parts: [{ id: 'match', kind: MATCH, grow: true }],
    write: [
      'Skull: **toxic**.\n**!**: **health hazard**.\nFlame over a circle: **oxidising**.\nLiquid eating a hand: **corrosive**.\nA flame on its own: **highly flammable**.',
      'Tête de mort : **toxique**.\n**!** : **danger pour la santé**.\nFlamme au-dessus d’un cercle : **comburant**.\nLiquide qui ronge une main : **corrosif**.\nUne flamme seule : **très inflammable**.',
      'גולגולת: **רעיל**.\n**!**: **מזיק לבריאות**.\nלהבה מעל עיגול: **מחמצן**.\nנוזל שאוכל יד: **מאכל**.\nלהבה לבד: **דליק מאוד**.',
    ],
    watch: [
      'Two symbols have a flame. The circle under the flame means **oxidising**.',
      'Deux symboles ont une flamme. Le cercle sous la flamme veut dire **comburant**.',
      'בשני סמלים יש להבה. העיגול מתחת ללהבה פירושו **מחמצן**.',
    ],
  }),

  ask({
    ids: ['q02a_living'], part: '(a)', icon: 'Sprout', accent: GREEN,
    title: ['Living Things', 'Les êtres vivants', 'יצורים חיים'],
    parts: [{ id: 'quiz', kind: FILL, segs: quiz(), bank: LIVING_BANK, blanks: ['growth', 'reproduction', 'sensitivity', 'respiration'].map((c) => ({ correct: c })) }],
    write: [
      '2 **growth** · 3 **reproduction** · 4 **sensitivity** · 5 **respiration**',
      '2 **croissance** · 3 **reproduction** · 4 **sensibilité** · 5 **respiration**',
      '2 **גדילה** · 3 **רבייה** · 4 **רגישות** · 5 **נשימה תאית**',
    ],
    watch: [
      '**Respiration** happens in cells: it is not **breathing**.',
      'La **respiration** se fait dans les cellules : ce n’est pas **respirer de l’air**.',
      '**נשימה תאית** קורית בתאים: היא לא **נשימת אוויר**.',
    ],
  }),

  ask({
    ids: ['q02b_virus'], part: '(b)', icon: 'Sprout', accent: GREEN,
    title: ['Is a Virus Living?', 'Un virus est-il vivant ?', 'האם נגיף הוא חי?'],
    parts: [pick('q02b_virus')],
    write: opt('q02b_virus'),
    watch: [
      '"Very small" is not a characteristic. "Can reproduce" says a virus **could** be living.',
      '« Très petit » n’est pas une caractéristique. « Peut se reproduire » dit qu’un virus **pourrait** être vivant.',
      '"קטן מאוד" הוא לא מאפיין. "יכול להתרבות" אומר שנגיף **כן** יכול להיות חי.',
    ],
  }),

  ask({
    ids: ['q03_metals'], icon: 'Hammer', accent: ORANGE,
    title: ['Properties of Metals', 'Propriétés des métaux', 'תכונות של מתכות'],
    parts: [{ id: 'props', kind: CHOOSE, n: 3, bank: bankOf('q03_metals'), correct: Q.q03_metals.correctSets.props }],
    write: [
      'Any three: **shiny**, **malleable**, **high melting point**, **good conductor of heat**, **sonorous**.',
      'Trois parmi : **brillant**, **malléable**, **point de fusion élevé**, **bon conducteur de chaleur**, **sonore**.',
      'שלוש מתוך: **מבריקה**, **ניתנת לריקוע**, **נקודת התכה גבוהה**, **מוליכה חום היטב**, **מצלצלת**.',
    ],
    watch: [
      '**Magnetic** scores 0. Only iron, steel, nickel and cobalt are magnetic.',
      '**Magnétique** vaut 0. Seuls le fer, l’acier, le nickel et le cobalt sont magnétiques.',
      '**מגנטית** שווה 0. רק ברזל, פלדה, ניקל וקובלט מגנטיים.',
    ],
  }),

  ask({
    ids: ['q04a_tv'], part: '(a)', icon: 'Zap', accent: TEAL,
    title: ['The Television', 'La télévision', 'הטלוויזיה'],
    parts: [{ id: 'tv', kind: ENERGY, flow: 'tv', grow: true }],
    write: [
      'In: **electrical** energy.\nOut: **light**, **sound** and **thermal** energy.',
      'Entre : énergie **électrique**.\nSort : énergies **lumineuse**, **sonore** et **thermique**.',
      'נכנסת: אנרגיה **חשמלית**.\nיוצאות: אנרגיית **אור**, אנרגיית **קול** ואנרגיה **תרמית**.',
    ],
    watch: [
      'A TV is plugged in: **electrical** energy goes in. All four boxes for the mark.',
      'Une télé est branchée : c’est de l’énergie **électrique** qui entre. Les quatre cases pour le point.',
      'טלוויזיה מחוברת לחשמל: נכנסת אנרגיה **חשמלית**. כל ארבע התיבות בשביל הנקודה.',
    ],
  }),

  ask({
    ids: ['q04b1_car'], part: '(b)(i)', icon: 'Gauge', accent: TEAL,
    title: ['The Car', 'La voiture', 'המכונית'],
    parts: [{ id: 'car', kind: ENERGY, flow: 'car', grow: true }],
    write: [
      '$100 - 70 - 10 = 20\\ \\text{J}$ of **kinetic** energy.',
      '$100 - 70 - 10 = 20\\ \\text{J}$ d’énergie **cinétique**.',
      '$100 - 70 - 10 = 20\\ \\text{J}$ של אנרגיה **קינטית**.',
    ],
    watch: [
      'Every joule goes somewhere: what is left is kinetic.',
      'Chaque joule va quelque part : ce qui reste est cinétique.',
      'כל ג׳אול הולך לאנשהו: מה שנשאר הוא קינטי.',
    ],
  }),

  ask({
    ids: ['q04b2_car'], part: '(b)(ii)', icon: 'Gauge', accent: TEAL,
    title: ['Where Does It Go?', 'Où va-t-elle ?', 'לאן היא הולכת?'],
    picture: energyPicture('car'),
    parts: [pick('q04b2_car', { cols: 2 })],
    write: [
      'The sound and thermal energy spread out into the surroundings: they are **dissipated**.',
      'Les énergies sonore et thermique se dispersent dans l’environnement : elles sont **dissipées**.',
      'אנרגיית הקול והאנרגיה התרמית מתפזרות לסביבה: הן **מתבזבזות**.',
    ],
    watch: ['Energy is never destroyed.', 'L’énergie n’est jamais détruite.', 'אנרגיה אף פעם לא נהרסת.'],
  }),

  ask({
    ids: ['q05_basin'], icon: 'Flame', accent: ORANGE,
    title: ['Heating Safely', 'Chauffer en sécurité', 'לחמם בבטחה'],
    parts: [pick('q05_basin')],
    write: opt('q05_basin'),
    watch: ['"Be careful" scores 0: say **what** you do.', '« Faire attention » vaut 0 : dis **ce que** tu fais.', '"להיזהר" שווה 0: כתבו **מה** עושים.'],
  }),

  ask({
    ids: ['q06_species'], icon: 'Bug', accent: GREEN,
    title: ['What Is a Species?', 'Qu’est-ce qu’une espèce ?', 'מה זה מין?'],
    parts: [pick('q06_species')],
    write: [
      'A species: they breed together and produce **fertile** offspring (young that can have young).',
      'Une espèce : ils se reproduisent ensemble et ont des petits **féconds** (des petits qui peuvent avoir des petits).',
      'מין: הם מתרבים יחד ומולידים צאצאים **פוריים** (צאצאים שיכולים להוליד צאצאים).',
    ],
    watch: [
      'The young must be able to have young too. Young that cannot (a mule) means two different species.',
      'Les petits doivent pouvoir avoir des petits à leur tour. Des petits qui ne le peuvent pas (une mule), c’est deux espèces différentes.',
      'גם הצאצאים צריכים להיות מסוגלים להוליד צאצאים. צאצאים שלא יכולים (פרד) פירושם שני מינים שונים.',
    ],
  }),

  ask({
    ids: ['q07_alloy'], icon: 'Atom', accent: ORANGE,
    title: ['Element, Compound, Alloy', 'Élément, composé, alliage', 'יסוד, תרכובת, סגסוגת'],
    parts: [{
      id: 'sort', kind: SORT, bank: bankOf('q07_alloy'), correct: Q.q07_alloy.correctSets,
      boxes: [
        { id: 'element', title: ['element', 'élément', 'יסוד'], cap: 1, Pic: ElementPic },
        { id: 'compound', title: ['compound', 'composé', 'תרכובת'], cap: 1, Pic: CompoundPic },
        { id: 'alloy', title: ['alloy', 'alliage', 'סגסוגת'], cap: 1, Pic: AlloyPic },
      ],
    }],
    write: [
      '**Element:** one type of atom.\n**Compound:** different atoms **bonded** together.\n**Alloy:** a mixture of two types of metal atom.',
      '**Élément :** un seul type d’atome.\n**Composé :** des atomes différents **liés** ensemble.\n**Alliage :** un mélange de deux types d’atomes de métal.',
      '**יסוד:** סוג אחד של אטום.\n**תרכובת:** אטומים שונים **קשורים** יחד.\n**סגסוגת:** תערובת של שני סוגי אטומי מתכת.',
    ],
    watch: ['An alloy is mixed, not bonded.', 'Un alliage est mélangé, pas lié.', 'סגסוגת היא תערובת, לא קשר.'],
  }),

  ask({
    ids: ['q08a_gravity'], part: '(a)', icon: 'Earth', accent: TEAL,
    title: ['What Is Gravity?', 'Qu’est-ce que la gravité ?', 'מהו כוח משיכה?'],
    parts: [pick('q08a_gravity')],
    write: ['**A force** that **pulls objects towards each other**.', '**Une force** qui **attire les objets les uns vers les autres**.', '**כוח** ש**מושך עצמים זה אל זה**.'],
    watch: [
      'Weight is what gravity does to a mass. Gravity itself is a **force**.',
      'Le poids, c’est ce que la gravité fait à une masse. La gravité elle-même est une **force**.',
      'משקל זה מה שכוח המשיכה עושה למסה. כוח המשיכה עצמו הוא **כוח**.',
    ],
  }),

  ask({
    ids: ['q08b1_greatest'], part: '(b)(i)', icon: 'Earth', accent: TEAL,
    title: ['Gravity on the Planets', 'La gravité sur les planètes', 'כוח המשיכה בכוכבי הלכת'],
    q: [
      'Look at the information Mr Bowen collects. Which planet has the **greatest** gravity? Tap it.',
      'Regarde les informations que M. Bowen rassemble. Quelle planète a la **plus grande** gravité ? Touche-la.',
      'הסתכלו על המידע שמר בואן אוסף. לאיזה כוכב לכת יש את כוח המשיכה **הגדול ביותר**? לחצו עליו.',
    ],
    parts: [{ id: 'planet', kind: PLANET }],
    write: ['**Jupiter**: 2.4, the greatest gravity.', '**Jupiter** : 2,4, la plus forte gravité.', '**צדק**: 2.4, כוח המשיכה הגדול ביותר.'],
    watch: ['Read the **gravity** column, not the mass.', 'Lis la colonne **gravité**, pas la masse.', 'קראו את עמודת **כוח המשיכה**, לא את המסה.'],
  }),

  ask({
    ids: ['q08b2_conclusion'], part: '(b)(ii)', icon: 'Earth', accent: TEAL,
    title: ['A Conclusion', 'Une conclusion', 'מסקנה'],
    picture: PlanetBars, side: true,
    parts: [pick('q08b2_conclusion')],
    write: opt('q08b2_conclusion'),
    watch: [
      'A conclusion needs a pattern **and** numbers from the table.',
      'Une conclusion a besoin d’une relation **et** de nombres du tableau.',
      'מסקנה צריכה קשר **וגם** מספרים מהטבלה.',
    ],
  }),

  ask({
    ids: ['q09_tidal'], icon: 'Waves', accent: TEAL,
    title: ['Tides', 'Les marées', 'גאות ושפל'],
    parts: [{ id: 'tidal', kind: FILL, ...tidal() }],
    write: [
      'The **gravitational** force of attraction between the Earth, **the Sun and the Moon**.',
      'La force d’attraction **gravitationnelle** entre la Terre, **le Soleil et la Lune**.',
      'כוח המשיכה **הגרביטציוני** שבין כדור הארץ, **השמש והירח**.',
    ],
    watch: [
      'A magnet or friction cannot pull the sea from space. The pull between bodies in space is gravity.',
      'Un aimant ou le frottement ne peut pas tirer la mer depuis l’espace. L’attraction entre les astres, c’est la gravité.',
      'מגנט או חיכוך לא יכולים למשוך את הים מהחלל. המשיכה בין גופים בחלל היא כוח המשיכה.',
    ],
  }),

  ask({
    ids: ['q10a_key'], part: '(a)', icon: 'ScanEye', accent: GREEN, left: '31%',
    title: ['The Penguin Key', 'La clé des manchots', 'המפתח של הפינגווינים'],
    hint: ['Pick a penguin, then answer each question of the key.', 'Choisis un manchot, puis réponds à chaque question de la clé.', 'בחרו פינגווין, ואז ענו על כל שאלה במפתח.'],
    parts: [{ id: 'key', kind: KEY_WALK, grow: true }],
    write: [
      'A **adelie** · B **emperor** · C **chinstrap** · D **african**',
      'A **Adélie** · B **empereur** · C **à jugulaire** · D **du Cap**',
      'A **אדלי** · B **קיסרי** · C **רצועת-סנטר** · D **אפריקני**',
    ],
    watch: [
      'B is more than 0.8 m and **not** less than 1.0 m: emperor, not king.',
      'B mesure plus de 0,8 m et **pas** moins de 1,0 m : empereur, pas royal.',
      'B גבוה מ-0.8 מ׳ ו**לא** נמוך מ-1.0 מ׳: קיסרי, לא מלכותי.',
    ],
  }),

  ask({
    ids: ['q10b_sort', 'q10c_measure'], part: '(b), (c)', icon: 'Ruler', accent: GREEN,
    title: ['Sorting and Measuring', 'Trier et mesurer', 'למיין ולמדוד'],
    q: [
      'Height sorts the penguins into two groups: B (1.2 m) and A, C, D (0.6 m).',
      'La taille trie les manchots en deux groupes : B (1,2 m) et A, C, D (0,6 m).',
      'הגובה ממיין את הפינגווינים לשתי קבוצות: B (1.2 מ׳) ו-A, C, D (0.6 מ׳).',
    ],
    passage: passage('penguins'),
    parts: [
      pick('q10b_sort', { label: ['**(b)** What other information sorts them into the same two groups?', '**(b)** Quelle autre information les trie dans les deux mêmes groupes ?', '**(ב)** איזה מידע אחר ממיין אותם לאותן שתי קבוצות?'] }),
      pick('q10c_measure', { cols: 2, label: ['**(c)** What measures the height of the penguins?', '**(c)** Avec quoi mesure-t-on la taille des manchots ?', '**(ג)** במה מודדים את הגובה של הפינגווינים?'] }),
    ],
    write: [
      '**(b)** The number of eggs: B lays **one** egg each season; A, C and D lay **two**.\n**(c)** A **metre rule** or a **tape measure**.',
      '**(b)** Le nombre d’œufs : B pond **un** œuf par saison ; A, C et D en pondent **deux**.\n**(c)** Un **mètre** (une règle ou un ruban).',
      '**(ב)** מספר הביצים: B מטיל ביצה **אחת** בכל עונה; A, C ו-D מטילים **שתיים**.\n**(ג)** **סרגל מטר** או **סרט מדידה**.',
    ],
    watch: ['A balance measures mass, not height.', 'Une balance mesure la masse, pas la taille.', 'מאזניים מודדים מסה, לא גובה.'],
  }),

  ask({
    ids: ['q11_feather'], id: 'q11a', icon: 'Wind', accent: TEAL, left: '38%',
    title: ['The Stone and the Feather', 'La pierre et la plume', 'האבן והנוצה'],
    q: [
      'Mr Bowen drops a stone and a feather at the same time in a tube of air, then in a vacuum. Choose for each tube, then drop them.',
      'M. Bowen lâche une pierre et une plume en même temps dans un tube d’air, puis dans le vide. Choisis pour chaque tube, puis lâche-les.',
      'מר בואן מפיל אבן ונוצה באותו זמן בצינור עם אוויר, ואחר כך בוואקום. בחרו לכל צינור, ואז הפילו אותן.',
    ],
    hint: ['Choose for both tubes, then press Drop them.', 'Choisis pour les deux tubes, puis appuie sur Les lâcher.', 'בחרו לשני הצינורות, ואז לחצו על להפיל.'],
    parts: [{ id: 'drop', kind: DROP, grow: true }],
    write: [
      '**Observe:** in air, the stone falls faster. In the vacuum, they land together.',
      '**Observer :** dans l’air, la pierre tombe plus vite. Dans le vide, elles arrivent ensemble.',
      '**רואים:** באוויר, האבן נופלת מהר יותר. בוואקום, הן נוחתות יחד.',
    ],
  }),

  ask({
    ids: ['q11_feather'], id: 'q11b', icon: 'Wind', accent: TEAL,
    title: ['Explain It with Forces', 'L’expliquer avec les forces', 'להסביר בעזרת כוחות'],
    q: [
      'Explain what Mr Bowen observes: use ideas about forces. Put each sentence in a box.',
      'Explique ce que M. Bowen observe : utilise des idées sur les forces. Mets chaque phrase dans une case.',
      'הסבירו את מה שמר בואן רואה: השתמשו ברעיונות על כוחות. שימו כל משפט בתיבה.',
    ],
    parts: [{
      id: 'sort', kind: SORT, bank: bankOf('q11_feather'),
      boxes: [
        { id: 'obs', title: ['He observes', 'Il observe', 'הוא רואה'], cap: 2 },
        { id: 'exp', title: ['Explanation', 'Explication', 'הסבר'], cap: 2 },
        { id: 'none', title: ['No marks', 'Aucun point', 'אין נקודות'], cap: 2 },
      ],
      correct: { ...Q.q11_feather.correctSets, none: ['x_heavy', 'x_nograv'] },
    }],
    write: [
      '**Explain:** air resistance slows the feather more. A vacuum has no air, so no air resistance.',
      '**Expliquer :** la résistance de l’air freine plus la plume. Le vide n’a pas d’air, donc pas de résistance de l’air.',
      '**מסבירים:** התנגדות האוויר מאטה את הנוצה יותר. בוואקום אין אוויר, אז אין התנגדות אוויר.',
    ],
    watch: [
      '"The stone is heavier" scores 0. There **is** gravity in a vacuum.',
      '« La pierre est plus lourde » vaut 0. Il **y a** de la gravité dans le vide.',
      '"האבן כבדה יותר" שווה 0. **יש** כוח משיכה בוואקום.',
    ],
  }),

  ask({
    ids: ['q12_planet'], icon: 'Orbit', accent: TEAL,
    title: ['How a Planet Forms', 'Comment une planète se forme', 'איך כוכב לכת נוצר'],
    parts: [{ id: 'order', kind: ORDER, bank: bankOf('q12_planet'), correct: Q.q12_planet.correctSets.order }],
    write: planetSteps(),
    watch: [
      'The Sun’s light does not make planets: that sentence did not belong.',
      'La lumière du Soleil ne fabrique pas de planètes : cette phrase n’avait pas sa place.',
      'אור השמש לא יוצר כוכבי לכת: המשפט הזה לא היה שייך.',
    ],
  }),

  ask({
    ids: ['q13a_living', 'q13b_notliving'], icon: 'Microscope', accent: GREEN,
    title: ['The Cold Virus', 'Le virus du rhume', 'נגיף ההצטננות'],
    q: ['Read the information about the cold virus.', 'Lis les informations sur le virus du rhume.', 'קראו את המידע על נגיף ההצטננות.'],
    passage: passage('cold'),
    parts: [
      pick('q13a_living', { cols: 2, label: ['**(a)** A reason it could be **living**:', '**(a)** Une raison de dire qu’il est **vivant** :', '**(א)** סיבה לחשוב שהוא **חי**:'] }),
      pick('q13b_notliving', { cols: 2, label: ['**(b)** A reason it is **not** living:', '**(b)** Une raison de dire qu’il n’est **pas** vivant :', '**(ב)** סיבה לחשוב שהוא **לא** חי:'] }),
    ],
    write: [
      `**(a)** Living: ${opt('q13a_living')[0]}\n**(b)** Not living: ${opt('q13b_notliving')[0]}`,
      `**(a)** Vivant : ${opt('q13a_living')[1]}\n**(b)** Pas vivant : ${opt('q13b_notliving')[1]}`,
      `**(א)** חי: ${opt('q13a_living')[2]}\n**(ב)** לא חי: ${opt('q13b_notliving')[2]}`,
    ],
    watch: [
      '"It is very small" scores 0: size is not a characteristic of living things.',
      '« Il est très petit » vaut 0 : la taille n’est pas une caractéristique des êtres vivants.',
      '"הוא קטן מאוד" שווה 0: גודל הוא לא מאפיין של יצורים חיים.',
    ],
  }),

  ask({
    ids: ['q14a_ticks'], icon: 'Dna', accent: GREEN,
    title: ['Donkey, Horse, Mule', 'Âne, cheval, mule', 'חמור, סוס, פרד'],
    q: [
      'Donkeys breed and produce young donkeys. Horses breed and produce young horses. A male donkey and a female horse produce a mule. Mules breed but do **not** produce offspring. Tick every **species**.',
      'Les ânes se reproduisent et ont des ânons. Les chevaux se reproduisent et ont des poulains. Un âne mâle et une jument ont une mule. Les mules se reproduisent mais n’ont **pas** de petits. Coche chaque **espèce**.',
      'חמורים מתרבים ומולידים חמורים צעירים. סוסים מתרבים ומולידים סוסים צעירים. חמור זכר וסוסה מולידים פרד. פרדים מתרבים אבל **לא** מולידים צאצאים. סמנו כל **מין**.',
    ],
    parts: [{ id: 'breed', kind: BREED }],
    write: ['The **donkey** and the **horse** are species.', 'L’**âne** et le **cheval** sont des espèces.', '**החמור** ו**הסוס** הם מינים.'],
    watch: [
      'The test is the young: can they have young too?',
      'Le test, ce sont les petits : peuvent-ils avoir des petits à leur tour ?',
      'המבחן הוא הצאצאים: האם גם להם יכולים להיות צאצאים?',
    ],
  }),

  ask({
    ids: ['q14b_explain'], icon: 'Dna', accent: GREEN,
    title: ['Why Not the Mule?', 'Pourquoi pas la mule ?', 'למה לא הפרד?'],
    q: [
      'The donkey and the horse are species; the mule is not. Explain your answer.',
      'L’âne et le cheval sont des espèces ; la mule non. Explique ta réponse.',
      'החמור והסוס הם מינים; הפרד לא. הסבירו את התשובה שלכם.',
    ],
    parts: [pick('q14b_explain')],
    write: opt('q14b_explain'),
    watch: [
      'A donkey and a horse **can** breed: it is their young, the mule, that cannot.',
      'Un âne et un cheval **peuvent** se reproduire : c’est leur petit, la mule, qui ne peut pas.',
      'חמור וסוס **יכולים** להתרבות: הצאצא שלהם, הפרד, הוא זה שלא יכול.',
    ],
  }),

  ask({
    ids: ['q15a_splash'], part: '(a)', icon: 'Droplets', accent: TEAL,
    title: ['The Splash', 'Le plouf', 'ההתזה'],
    q: [
      'Mr Bowen jumps into the water. When he makes a splash, some of his energy is changed into two other forms. Which two?',
      'M. Bowen saute dans l’eau. Quand il fait un plouf, une partie de son énergie devient deux autres formes. Lesquelles ?',
      'מר בואן קופץ למים. כשהוא עושה התזה, חלק מהאנרגיה שלו משתנה לשתי צורות אחרות. אילו שתיים?',
    ],
    parts: [{ id: 'splash', kind: ENERGY, flow: 'splash', grow: true }],
    write: [
      'Some energy is changed into **thermal** energy and some into **sound** energy (either order).',
      'Une partie de l’énergie devient de l’énergie **thermique** et une partie de l’énergie **sonore** (dans n’importe quel ordre).',
      'חלק מהאנרגיה הופך לאנרגיה **תרמית** וחלק לאנרגיית **קול** (בכל סדר).',
    ],
    watch: [
      'The splash is loud, and the water warms up a tiny bit.',
      'Le plouf fait du bruit, et l’eau se réchauffe un tout petit peu.',
      'ההתזה רועשת, והמים מתחממים טיפה.',
    ],
  }),

  ask({
    ids: ['q15b_dissipate'], part: '(b)', icon: 'Droplets', accent: TEAL,
    title: ['Dissipated', 'Dissipée', 'מתבזבזת'],
    picture: energyPicture('splash'),
    parts: [pick('q15b_dissipate', { cols: 2 })],
    write: opt('q15b_dissipate'),
    watch: ['Dissipated energy is not destroyed.', 'L’énergie dissipée n’est pas détruite.', 'אנרגיה שמתבזבזת לא נהרסת.'],
  }),

  ask({
    ids: ['q16_snake'], icon: 'Eye', accent: GREEN,
    title: ['A Key for Snakes', 'Une clé pour les serpents', 'מפתח לנחשים'],
    picture: svgPic(snakes, 'two snakes'),
    parts: [pick('q16_snake', { cols: 2 })],
    write: opt('q16_snake'),
    watch: [
      'A key question gets the same answer from everyone. "Is it darker?" Darker than what?',
      'Une question de clé a la même réponse pour tout le monde. « Est-il plus foncé ? » Plus foncé que quoi ?',
      'שאלה במפתח מקבלת את אותה תשובה מכולם. "האם הוא כהה יותר?" יותר ממה?',
    ],
  }),

  ask({
    ids: ['q17a_metal', 'q17b_nonmetal'], icon: 'Beaker', accent: ORANGE,
    title: ['Element X', 'L’élément X', 'יסוד X'],
    q: [
      'Mr Bowen looks at some data about element **X**. Mark **two** rows that are evidence it is a **metal** (a), and **two** that are evidence it is a **non-metal** (b).',
      'M. Bowen regarde des données sur l’élément **X**. Marque **deux** lignes qui prouvent que c’est un **métal** (a), et **deux** qui prouvent que c’est un **non-métal** (b).',
      'מר בואן מסתכל על נתונים על יסוד **X**. סמנו **שתי** שורות שהן ראיה שהוא **מתכת** (א), ו**שתיים** שהן ראיה שהוא **אל-מתכת** (ב).',
    ],
    parts: [{ id: 'tag', kind: TAG }],
    write: [
      '**(a)** Metal: good **electrical conductivity**, high **melting point**.\n**(b)** Non-metal, any two: **dull**, **brittle**, poor **ductility**, low **density**.',
      '**(a)** Métal : bonne **conductivité électrique**, **point de fusion** élevé.\n**(b)** Non-métal, deux parmi : **terne**, **cassant**, faible **ductilité**, faible **masse volumique**.',
      '**(א)** מתכת: **מוליכות חשמלית** טובה, **נקודת התכה** גבוהה.\n**(ב)** אל-מתכת, שתיים מתוך: **עמום**, **שביר**, **משיכוּת לחוטים** גרועה, **צפיפות** נמוכה.',
    ],
    watch: [
      '"Solid" does not help: most non-metals you met are solid too.',
      '« Solide » n’aide pas : la plupart des non-métaux que tu connais sont solides aussi.',
      '"מוצק" לא עוזר: רוב האל-מתכות שלמדתם מוצקות גם הן.',
    ],
  }),

  ask({
    ids: ['q18_orbit'], icon: 'Sun', accent: TEAL,
    title: ['Held in Orbit', 'Maintenue en orbite', 'מוחזק במסלול'],
    parts: [{
      id: 'force', kind: PICK, cols: 2, correct: 'A',
      options: [
        { val: 'A', text: ['gravity', 'la gravité', 'כוח המשיכה'] },
        { val: 'B', text: ['air resistance', 'la résistance de l’air', 'התנגדות אוויר'] },
        { val: 'C', text: ['magnetism', 'le magnétisme', 'מגנטיות'] },
        { val: 'D', text: ['friction', 'le frottement', 'חיכוך'] },
      ],
    }],
    write: ['**Gravity**: the Sun pulls on the Earth.', '**La gravité** : le Soleil attire la Terre.', '**כוח המשיכה**: השמש מושכת את כדור הארץ.'],
    watch: ['Air resistance or magnetism scores 0. Space has no air.', 'Résistance de l’air ou magnétisme : 0. Il n’y a pas d’air dans l’espace.', 'התנגדות אוויר או מגנטיות שוות 0. בחלל אין אוויר.'],
  }),

  // Last ─ Done ─────────────────────────────────────────────────────────────
  {
    layout: 'hero',
    color: PURPLE,
    icon: 'CheckCircle2',
    title: 'All 18 Questions Done',
    titleFr: 'Les 18 questions, c’est fait',
    titleHe: 'עברתם על כל 18 השאלות',
    subtitle: 'Keep the orange boxes in your notebook: they are what the marks are for.',
    subtitleFr: 'Garde les cadres orange dans ton cahier : c’est ce qui rapporte les points.',
    subtitleHe: 'שמרו את המסגרות הכתומות במחברת: עליהן מקבלים את הנקודות.',
  },
]

// Each slide's Write this down box (numbered) and Watch out box, and the counts on the
// title slide.
function numbered(deck) {
  CFGS.forEach((c, i) => {
    const [en, fr, he] = c.write
    c.writeNote = {
      tone: 'write', text: en, textFr: fr, textHe: he,
      badge: `Write this down · ${i + 1} of ${CFGS.length}`,
      badgeFr: `Écris ceci · ${i + 1} sur ${CFGS.length}`,
      badgeHe: `העתיקו למחברת · ${i + 1} מתוך ${CFGS.length}`,
    }
    c.watchNote = c.watch ? { tone: 'homework', text: c.watch[0], textFr: c.watch[1], textHe: c.watch[2] } : null
  })
  deck[0].chips = [
    { icon: 'Pencil', text: `${CFGS.length} answers to write down`, textFr: `${CFGS.length} réponses à écrire`, textHe: `${CFGS.length} תשובות להעתיק` },
    { icon: 'ListChecks', text: '18 questions', textFr: '18 questions', textHe: '18 שאלות' },
  ]
  return deck
}

export const notes = numbered(slides)
