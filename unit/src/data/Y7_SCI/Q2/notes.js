// unit/src/data/Y7_SCI/Q2/notes.js
// The Quarter 2 Review's answers walk-through (Bowen, 10 December 2026: "work through the
// questions and explain the results ... 50 for going thru the answers"). Opens once the
// review is handed in (the task's `after`, src/data/units.js).
//
// How it reads:
// - Slide 2 is the student's own mark on each question (marks.jsx), so they know where to
//   look hardest. Then one slide a paper question, in its order: the answer that gets the
//   marks in the orange "Write this down" box, and a Watch out only for a real trap (the
//   mistake the mark scheme gives 0).
// - The finished widgets of this folder sit beside the question they explain; questions
//   with none are plain slides (Bowen approved, 10 December 2026), two with the paper's
//   own picture (16, 17).
// - No check questions: the review tested them, so the deck pays its 50 XP at the last
//   slide (Notes.jsx: a deck with no checks pays on completion).
// - The choice answers are the paper's own option text (`opt`), in all three languages.
// English, French and Hebrew (the review's languages).
import { createElement } from 'react'
import { assessment } from './assessment.js'
import { snakes, elementX } from './pictures.js'
import { YourMarks } from './marks.jsx'
import { MatchSigns } from './signs.jsx'
import { EnergyTV, EnergyCar, EnergySplash } from './energy.jsx'
import { SpeciesButterfly, SpeciesMule } from './breed.jsx'
import { LookAtTheAtoms } from './atoms.jsx'
import { ReadTheTable } from './planets.jsx'
import { MoveTheMoon } from './tides.jsx'
import { WalkTheKey } from './key.jsx'
import { DropThem } from './drop.jsx'

const TEAL = '#0087a8'      // forces and energy
const GREEN = '#3e8a1e'     // living things
const ORANGE = '#c25e12'    // materials
const PURPLE = '#5c2483'

const Q = Object.fromEntries(assessment.questions.map((q) => [q.id, q]))
// A paper question's marks: its parts added up.
const marksOf = (n) => assessment.questions.filter((q) => parseInt(q.label, 10) === n).reduce((s, q) => s + (q.marks || 1), 0)
// The right option of a choice question without its letter: [en, fr, he].
const opt = (id) => {
  const q = Q[id]
  const o = q.options.find((x) => x.val === q.correct)
  return [o.text, o.textFr, o.textHe].map((s) => String(s).replace(/^[A-D]\.\s*/, ''))
}
// The planet sentences of 12 in the right order: [en, fr, he] of numbered lines.
const planetSteps = () => {
  const q = Q.q12_planet
  const items = q.correctSets.order.map((v) => q.bank.find((b) => b.val === v))
  return ['text', 'textFr', 'textHe'].map((k) => items.map((b, i) => `${i + 1}. ${b[k]}`).join('\n'))
}
// The paper's picture as a widget, so it follows the deck's language (Media shows a plain
// inlineSvg in one language only).
const picture = (draw, label) => {
  const Pic = ({ lang = 'en' }) => createElement('div', {
    role: 'img', 'aria-label': label,
    className: 'w-full h-full flex items-center justify-center [&>svg]:max-h-full [&>svg]:w-full',
    dangerouslySetInnerHTML: { __html: draw(lang) },
  })
  return Pic
}
const Snakes = picture(snakes, 'two snakes')
const ElementX = picture(elementX, 'data about element X')

const HE_PART = { a: 'א', b: 'ב', c: 'ג' }
const heParts = (part) => part.replace(/\(([abc])\)/g, (_, l) => `(${HE_PART[l]})`)
const three = (x) => (Array.isArray(x) ? x : [x, x, x])

/**
 * One question's slide. `title`, `content`, `write`, `watch` are [en, fr, he]; `part` an
 * English part label ('(a)'), `widget` a component beside the text.
 */
function ask({ n, part = '', title, icon, accent, content, write, watch, widget }) {
  const m = marksOf(n)
  const p = part ? ` ${part}` : ''
  const [en, fr, he] = three(write)
  return {
    layout: 'split',
    accent,
    icon,
    eyebrow: `Question ${n}${p} · ${m} ${m === 1 ? 'mark' : 'marks'}`,
    eyebrowFr: `Question ${n}${p} · ${m} ${m === 1 ? 'point' : 'points'}`,
    eyebrowHe: `שאלה ${n}${heParts(p)} · ${m === 1 ? 'נקודה אחת' : `${m} נקודות`}`,
    title: title[0], titleFr: title[1], titleHe: title[2],
    ...(content ? { content: content[0], contentFr: content[1], contentHe: content[2] } : null),
    ...(widget ? { widget, ratio: 36 } : null),
    notes: [
      { tone: 'write', text: en, textFr: fr, textHe: he },
      ...(watch ? [{ tone: 'homework', text: watch[0], textFr: watch[1], textHe: watch[2] }] : []),
    ],
  }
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
    objective: 'Every question of the review: the answer that gets the marks, and the mistakes that lose them.',
    objectiveFr: 'Chaque question de la révision : la réponse qui rapporte les points, et les erreurs qui les font perdre.',
    objectiveHe: 'כל שאלה בחזרה: התשובה שמקבלת את הנקודות, והטעויות שמפסידות אותן.',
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
    content: 'One slide for each question. Look hardest at the ones in **red**.',
    contentFr: 'Une diapo par question. Regarde surtout celles en **rouge**.',
    contentHe: 'שקף אחד לכל שאלה. שימו לב במיוחד לשאלות ב**אדום**.',
  },

  ask({
    n: 1, icon: 'ShieldAlert', accent: ORANGE, widget: MatchSigns,
    title: ['Hazard Symbols', 'Symboles de danger', 'סמלי סכנה'],
    content: ['Match each symbol to its description.', 'Associe chaque symbole à sa description.', 'התאימו כל סמל לתיאור שלו.'],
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
    n: 2, icon: 'Sprout', accent: GREEN,
    title: ['Living Things', 'Les êtres vivants', 'יצורים חיים'],
    content: [
      '**(a)** Name each characteristic. **(b)** Why could a virus be non-living?',
      '**(a)** Nomme chaque caractéristique. **(b)** Pourquoi un virus pourrait-il être non vivant ?',
      '**(א)** כתבו את שם כל מאפיין. **(ב)** למה אפשר להחשיב נגיף כלא חי?',
    ],
    write: [
      `**(a)** 2 growth · 3 reproduction · 4 sensitivity · 5 respiration\n**(b)** ${opt('q02b_virus')[0]}`,
      `**(a)** 2 croissance · 3 reproduction · 4 sensibilité · 5 respiration\n**(b)** ${opt('q02b_virus')[1]}`,
      `**(א)** 2 גדילה · 3 רבייה · 4 רגישות · 5 נשימה תאית\n**(ב)** ${opt('q02b_virus')[2]}`,
    ],
    watch: [
      '**Respiration** happens in cells: it is not **breathing**. "Very small" is not a characteristic.',
      'La **respiration** se fait dans les cellules : ce n’est pas **respirer de l’air**. « Très petit » n’est pas une caractéristique.',
      '**נשימה תאית** קורית בתאים: היא לא **נשימת אוויר**. "קטן מאוד" הוא לא מאפיין.',
    ],
  }),

  ask({
    n: 3, icon: 'Hammer', accent: ORANGE,
    title: ['Properties of Metals', 'Propriétés des métaux', 'תכונות של מתכות'],
    content: ['Metals conduct electricity. Give **three** other properties.', 'Les métaux conduisent l’électricité. Donne **trois** autres propriétés.', 'מתכות מוליכות חשמל. כתבו **שלוש** תכונות אחרות.'],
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
    n: 4, part: '(a)', icon: 'Zap', accent: TEAL, widget: EnergyTV,
    title: ['The Television', 'La télévision', 'הטלוויזיה'],
    content: ['What energy goes in, and what comes out?', 'Quelle énergie entre, et laquelle sort ?', 'איזו אנרגיה נכנסת, ואיזו יוצאת?'],
    write: [
      'In: **electrical** energy.\nOut: **light**, **sound** and **thermal** energy.',
      'Entre : énergie **électrique**.\nSort : énergies **lumineuse**, **sonore** et **thermique**.',
      'נכנסת: אנרגיה **חשמלית**.\nיוצאות: אנרגיית **אור**, אנרגיית **קול** ואנרגיה **תרמית**.',
    ],
    watch: ['All four are needed for the mark.', 'Il faut les quatre pour le point.', 'צריך את כל הארבע בשביל הנקודה.'],
  }),

  ask({
    n: 4, part: '(b)', icon: 'Gauge', accent: TEAL, widget: EnergyCar,
    title: ['The Car', 'La voiture', 'המכונית'],
    content: [
      '100 J of chemical energy goes in: 70 J thermal, 10 J sound, the rest kinetic.',
      '100 J d’énergie chimique entrent : 70 J thermique, 10 J sonore, le reste cinétique.',
      '100 J של אנרגיה כימית נכנסים: 70 J תרמית, 10 J קול, והשאר קינטית.',
    ],
    write: [
      '**(i)** $100 - 70 - 10 = 20\\ \\text{J}$ of kinetic energy.\n**(ii)** The sound and thermal energy spread out into the surroundings: they are **dissipated**.',
      '**(i)** $100 - 70 - 10 = 20\\ \\text{J}$ d’énergie cinétique.\n**(ii)** Les énergies sonore et thermique se dispersent dans l’environnement : elles sont **dissipées**.',
      '**(i)** $100 - 70 - 10 = 20\\ \\text{J}$ של אנרגיה קינטית.\n**(ii)** אנרגיית הקול והאנרגיה התרמית מתפזרות לסביבה: הן **מתבזבזות**.',
    ],
    watch: ['Energy is never destroyed.', 'L’énergie n’est jamais détruite.', 'אנרגיה אף פעם לא נהרסת.'],
  }),

  ask({
    n: 5, icon: 'Flame', accent: ORANGE,
    title: ['Heating Safely', 'Chauffer en sécurité', 'לחמם בבטחה'],
    content: [
      'One safety measure when you heat an evaporating basin of copper sulfate solution.',
      'Une mesure de sécurité quand tu chauffes une capsule d’évaporation de solution de sulfate de cuivre.',
      'אמצעי בטיחות אחד כשמחממים קערית אידוי עם תמיסה של נחושת גופרתית.',
    ],
    write: opt('q05_basin'),
    watch: ['"Be careful" scores 0: say **what** you do.', '« Faire attention » vaut 0 : dis **ce que** tu fais.', '"להיזהר" שווה 0: כתבו **מה** עושים.'],
  }),

  ask({
    n: 6, icon: 'Bug', accent: GREEN, widget: SpeciesButterfly,
    title: ['What Is a Species?', 'Qu’est-ce qu’une espèce ?', 'מה זה מין?'],
    write: [
      'A species: they breed together and produce **fertile** offspring (young that can have young).',
      'Une espèce : ils se reproduisent ensemble et ont des petits **féconds** (des petits qui peuvent avoir des petits).',
      'מין: הם מתרבים יחד ומולידים צאצאים **פוריים** (צאצאים שיכולים להוליד צאצאים).',
    ],
  }),

  ask({
    n: 7, icon: 'Atom', accent: ORANGE, widget: LookAtTheAtoms,
    title: ['Element, Compound, Alloy', 'Élément, composé, alliage', 'יסוד, תרכובת, סגסוגת'],
    write: [
      '**Element:** one type of atom.\n**Compound:** different atoms **bonded** together.\n**Alloy:** a mixture of two types of metal atom.',
      '**Élément :** un seul type d’atome.\n**Composé :** des atomes différents **liés** ensemble.\n**Alliage :** un mélange de deux types d’atomes de métal.',
      '**יסוד:** סוג אחד של אטום.\n**תרכובת:** אטומים שונים **קשורים** יחד.\n**סגסוגת:** תערובת של שני סוגי אטומי מתכת.',
    ],
    watch: ['An alloy is mixed, not bonded.', 'Un alliage est mélangé, pas lié.', 'סגסוגת היא תערובת, לא קשר.'],
  }),

  ask({
    n: 8, icon: 'Earth', accent: TEAL, widget: ReadTheTable,
    title: ['Gravity on the Planets', 'La gravité sur les planètes', 'כוח המשיכה בכוכבי הלכת'],
    write: [
      `**(a)** **A force** that **pulls objects towards each other**.\n**(b)(i)** **Jupiter**: 2.4, the greatest gravity.\n**(b)(ii)** ${opt('q08b2_conclusion')[0]}`,
      `**(a)** **Une force** qui **attire les objets les uns vers les autres**.\n**(b)(i)** **Jupiter** : 2,4, la plus forte gravité.\n**(b)(ii)** ${opt('q08b2_conclusion')[1]}`,
      `**(א)** **כוח** ש**מושך עצמים זה אל זה**.\n**(ב)(i)** **צדק**: 2.4, כוח המשיכה הגדול ביותר.\n**(ב)(ii)** ${opt('q08b2_conclusion')[2]}`,
    ],
    watch: [
      'A conclusion needs a pattern **and** numbers from the table.',
      'Une conclusion a besoin d’une relation **et** de nombres du tableau.',
      'מסקנה צריכה קשר **וגם** מספרים מהטבלה.',
    ],
  }),

  ask({
    n: 9, icon: 'Waves', accent: TEAL, widget: MoveTheMoon,
    title: ['Tides', 'Les marées', 'גאות ושפל'],
    content: ['Tidal forces on Earth are due to …', 'Les forces de marée sur la Terre sont dues à …', 'כוחות הגאות בכדור הארץ נובעים מ…'],
    write: [
      'The **gravitational** force of attraction between the Earth, **the Sun and the Moon**.',
      'La force d’attraction **gravitationnelle** entre la Terre, **le Soleil et la Lune**.',
      'כוח המשיכה **הגרביטציוני** שבין כדור הארץ, **השמש והירח**.',
    ],
  }),

  ask({
    n: 10, part: '(a)', icon: 'ScanEye', accent: GREEN, widget: WalkTheKey,
    title: ['The Penguin Key', 'La clé des manchots', 'המפתח של הפינגווינים'],
    content: ['Use the key to name the four penguins.', 'Utilise la clé pour nommer les quatre manchots.', 'השתמשו במפתח כדי לזהות את ארבעת הפינגווינים.'],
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
    n: 10, part: '(b), (c)', icon: 'Ruler', accent: GREEN,
    title: ['Sorting and Measuring', 'Trier et mesurer', 'למיין ולמדוד'],
    content: [
      'Height splits the penguins into B (1.2 m) and A, C, D (0.6 m).',
      'La taille sépare les manchots en B (1,2 m) et A, C, D (0,6 m).',
      'הגובה מחלק את הפינגווינים ל-B (1.2 מ׳) ול-A, C, D (0.6 מ׳).',
    ],
    write: [
      '**(b)** The number of eggs: B lays **one** egg each season; A, C and D lay **two**.\n**(c)** A **metre rule** or a **tape measure**.',
      '**(b)** Le nombre d’œufs : B pond **un** œuf par saison ; A, C et D en pondent **deux**.\n**(c)** Un **mètre** (une règle ou un ruban).',
      '**(ב)** מספר הביצים: B מטיל ביצה **אחת** בכל עונה; A, C ו-D מטילים **שתיים**.\n**(ג)** **סרגל מטר** או **סרט מדידה**.',
    ],
    watch: ['A balance measures mass, not height.', 'Une balance mesure la masse, pas la taille.', 'מאזניים מודדים מסה, לא גובה.'],
  }),

  ask({
    n: 11, icon: 'Wind', accent: TEAL, widget: DropThem,
    title: ['The Stone and the Feather', 'La pierre et la plume', 'האבן והנוצה'],
    write: [
      '**Observe:** in air, the stone falls faster. In the vacuum, they land together.\n**Explain:** air resistance slows the feather more. A vacuum has no air, so no air resistance.',
      '**Observer :** dans l’air, la pierre tombe plus vite. Dans le vide, elles arrivent ensemble.\n**Expliquer :** la résistance de l’air freine plus la plume. Le vide n’a pas d’air, donc pas de résistance de l’air.',
      '**רואים:** באוויר, האבן נופלת מהר יותר. בוואקום, הן נוחתות יחד.\n**מסבירים:** התנגדות האוויר מאטה את הנוצה יותר. בוואקום אין אוויר, אז אין התנגדות אוויר.',
    ],
    watch: [
      '"The stone is heavier" scores 0. There **is** gravity in a vacuum.',
      '« La pierre est plus lourde » vaut 0. Il **y a** de la gravité dans le vide.',
      '"האבן כבדה יותר" שווה 0. **יש** כוח משיכה בוואקום.',
    ],
  }),

  ask({
    n: 12, icon: 'Orbit', accent: TEAL,
    title: ['How a Planet Forms', 'Comment une planète se forme', 'איך כוכב לכת נוצר'],
    write: planetSteps(),
    watch: [
      'The Sun’s light does not make planets: that sentence did not belong.',
      'La lumière du Soleil ne fabrique pas de planètes : cette phrase n’avait pas sa place.',
      'אור השמש לא יוצר כוכבי לכת: המשפט הזה לא היה שייך.',
    ],
  }),

  ask({
    n: 13, icon: 'Microscope', accent: GREEN,
    title: ['The Cold Virus', 'Le virus du rhume', 'נגיף ההצטננות'],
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
    n: 14, icon: 'Dna', accent: GREEN, widget: SpeciesMule,
    title: ['Donkey, Horse, Mule', 'Âne, cheval, mule', 'חמור, סוס, פרד'],
    write: [
      `The **donkey** and the **horse** are species.\n${opt('q14b_explain')[0]}`,
      `L’**âne** et le **cheval** sont des espèces.\n${opt('q14b_explain')[1]}`,
      `**החמור** ו**הסוס** הם מינים.\n${opt('q14b_explain')[2]}`,
    ],
  }),

  ask({
    n: 15, icon: 'Droplets', accent: TEAL, widget: EnergySplash,
    title: ['The Splash', 'Le plouf', 'ההתזה'],
    content: ['Mr Bowen jumps into the water.', 'M. Bowen saute dans l’eau.', 'מר בואן קופץ למים.'],
    write: [
      `**(a)** Some energy is changed into **thermal** energy and some into **sound** energy (either order).\n**(b)** ${opt('q15b_dissipate')[0]}`,
      `**(a)** Une partie de l’énergie devient de l’énergie **thermique** et une partie de l’énergie **sonore** (dans n’importe quel ordre).\n**(b)** ${opt('q15b_dissipate')[1]}`,
      `**(א)** חלק מהאנרגיה הופך לאנרגיה **תרמית** וחלק לאנרגיית **קול** (בכל סדר).\n**(ב)** ${opt('q15b_dissipate')[2]}`,
    ],
    watch: ['Dissipated energy is not destroyed.', 'L’énergie dissipée n’est pas détruite.', 'אנרגיה שמתבזבזת לא נהרסת.'],
  }),

  ask({
    n: 16, icon: 'Eye', accent: GREEN, widget: Snakes,
    title: ['A Key for Snakes', 'Une clé pour les serpents', 'מפתח לנחשים'],
    content: ['A key question that splits these two snakes:', 'Une question de clé qui sépare ces deux serpents :', 'שאלה במפתח שמפרידה בין שני הנחשים האלה:'],
    write: opt('q16_snake'),
    watch: [
      'A key question gets the same answer from everyone. "Is it darker?" Darker than what?',
      'Une question de clé a la même réponse pour tout le monde. « Est-il plus foncé ? » Plus foncé que quoi ?',
      'שאלה במפתח מקבלת את אותה תשובה מכולם. "האם הוא כהה יותר?" יותר ממה?',
    ],
  }),

  ask({
    n: 17, icon: 'Beaker', accent: ORANGE, widget: ElementX,
    title: ['Element X', 'L’élément X', 'יסוד X'],
    content: ['Which evidence says metal, and which says non-metal?', 'Quelles preuves disent métal, et lesquelles disent non-métal ?', 'אילו ראיות אומרות מתכת, ואילו אומרות אל-מתכת?'],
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
    n: 18, icon: 'Sun', accent: TEAL,
    title: ['Held in Orbit', 'Maintenue en orbite', 'מוחזק במסלול'],
    content: ['What holds the Earth in orbit around the Sun?', 'Qu’est-ce qui maintient la Terre en orbite autour du Soleil ?', 'מה מחזיק את כדור הארץ במסלול סביב השמש?'],
    write: ['**Gravity**: the Sun pulls on the Earth.', '**La gravité** : le Soleil attire la Terre.', '**כוח המשיכה**: השמש מושכת את כדור הארץ.'],
    watch: ['Air resistance or magnetism scores 0. Space has no air.', 'Résistance de l’air ou magnétisme : 0. Il n’y a pas d’air dans l’espace.', 'התנגדות אוויר או מגנטיות שוות 0. בחלל אין אוויר.'],
  }),

  // Last ─ Done ─────────────────────────────────────────────────────────────
  {
    layout: 'hero',
    color: PURPLE,
    icon: 'CheckCircle2',
    title: 'All 18 Answers Done',
    titleFr: 'Les 18 réponses, c’est fait',
    titleHe: 'עברתם על כל 18 התשובות',
    subtitle: 'Keep the orange boxes in your notebook: they are what the marks are for.',
    subtitleFr: 'Garde les cadres orange dans ton cahier : c’est ce qui rapporte les points.',
    subtitleHe: 'שמרו את המסגרות הכתומות במחברת: עליהן מקבלים את הנקודות.',
  },
]

// Number the "Write this down" boxes and put the counts on the title slide.
function numbered(deck) {
  const writes = deck.flatMap((s) => s.notes || []).filter((n) => n.tone === 'write')
  writes.forEach((n, i) => {
    n.badge = `Write this down · ${i + 1} of ${writes.length}`
    n.badgeFr = `Écris ceci · ${i + 1} sur ${writes.length}`
    n.badgeHe = `העתיקו למחברת · ${i + 1} מתוך ${writes.length}`
  })
  deck[0].chips = [
    { icon: 'Pencil', text: `${writes.length} answers to write down`, textFr: `${writes.length} réponses à écrire`, textHe: `${writes.length} תשובות להעתיק` },
    { icon: 'ListChecks', text: '18 questions', textFr: '18 questions', textHe: '18 שאלות' },
  ]
  return deck
}

export const notes = numbered(slides)
