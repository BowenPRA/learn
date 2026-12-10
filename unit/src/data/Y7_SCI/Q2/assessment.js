// unit/src/data/Y7_SCI/Q2/assessment.js
// The Quarter 2 Review: the Year 7 Science Quarter 2 paper's 18 questions, in its order and
// its wording (Bowen, 10 December 2026: "exact same questions is fine ... use the same
// wording"; the repo is to go private), marked out of its 50 marks with its own part marks.
// 1 mark = 1 XP. One go, no help (`oneGo`): nothing is marked until it is handed in.
//
// The paper is written; this is on a screen, so each part is answered the nearest way a
// screen can mark (Bowen approved the plan, 10 December 2026):
//   - a word to write (2a, 4b(i), 8b(i), 18) is typed; a clear misspelling still scores, as
//     on the paper (`fuzzy`), and the French or Hebrew word counts in those languages;
//   - "draw a line to match" (1, 7) is drag each description onto its box;
//   - "state three", "write down two pieces of evidence" (3, 17) are drag three / two into
//     boxes that hold no more;
//   - an explanation (2b, 4b(ii), 5, 8a, 8b(ii), 10b, 13, 14, 15b, 16) is choosing the best
//     answer, where every wrong option is an answer the mark scheme gives 0 (8b(ii) gives 1
//     mark for a relationship with no data, as the scheme does);
//   - 11 and 12 (observations and explanation; how a planet forms) are sentences to drag
//     into the right box, or into order.
// The mark scheme is the paper's (Y7Tests/Science/Q2-Assessment, teacher copy); a part
// that changed form keeps the paper's marks.
import toxic from '../../../../../classroom/content/y7-science/U05_5/images/ghs-toxic.svg'
import health from '../../../../../classroom/content/y7-science/U05_5/images/ghs-health.svg'
import oxidising from '../../../../../classroom/content/y7-science/U05_5/images/ghs-oxidising.svg'
import corrosive from '../../../../../classroom/content/y7-science/U05_5/images/ghs-corrosive.svg'
import flammable from '../../../../../classroom/content/y7-science/U05_5/images/ghs-flammable.svg'
import { tv, butterfly, planets, penguinKey, tubes, pool, snakes, elementX, svg3 } from './pictures.js'

export const SIGNS = { toxic, health, oxidising, corrosive, flammable }

// ── marking helpers ────────────────────────────────────────────────────────────
/** How many of a target's placed items are in `ok`, at most `cap`. */
const placedOk = (ans, target, ok, cap = Infinity) =>
  Math.min(cap, (ans?.[target] || []).filter((v) => ok.includes(v)).length)
/** How many targets hold exactly their one right item. */
const oneEach = (ans, right) =>
  Object.entries(right).filter(([t, v]) => (ans?.[t] || []).length === 1 && ans[t][0] === v).length

const ACC = (en, fr, he) => ({ accept: en, acceptFr: [...en, ...fr], acceptHe: [...en, ...he] })

export const assessment = {
  timeLimit: 0, // no clock: the paper is 60 minutes; this is done alone, at home or in class
  french: true,
  oneGo: true,
  passages: [
    {
      id: 'penguins',
      title: 'Read the information about different species of penguin.',
      frTitle: 'Lis les informations sur différentes espèces de manchots.',
      titleHe: 'קראו את המידע על מינים שונים של פינגווינים.',
      text: [
        'Penguin A: white ring around eye · average height 0.6 m · feeds mainly on fish · lays two eggs each breeding season',
        'Penguin B: orange glow on cheeks · average height 1.2 m · feeds on fish and krill · only lays one egg each breeding season',
        'Penguin C: small black band running under chin · average height 0.6 m · feeds on krill and fish · lays two eggs each breeding season',
        'Penguin D: black speckle on chest · average height 0.6 m · feeds on small fish and squid · lays two eggs each breeding season',
      ],
      frText: [
        'Manchot A : anneau blanc autour de l’œil · taille moyenne 0,6 m · se nourrit surtout de poissons · pond deux œufs à chaque saison de reproduction',
        'Manchot B : reflet orange sur les joues · taille moyenne 1,2 m · se nourrit de poissons et de krill · ne pond qu’un œuf à chaque saison de reproduction',
        'Manchot C : petite bande noire sous le menton · taille moyenne 0,6 m · se nourrit de krill et de poissons · pond deux œufs à chaque saison de reproduction',
        'Manchot D : taches noires sur la poitrine · taille moyenne 0,6 m · se nourrit de petits poissons et de calmars · pond deux œufs à chaque saison de reproduction',
      ],
      textHe: [
        'פינגווין A: טבעת לבנה סביב העין · גובה ממוצע 0.6 מ׳ · ניזון בעיקר מדגים · מטיל שתי ביצים בכל עונת רבייה',
        'פינגווין B: זוהר כתום על הלחיים · גובה ממוצע 1.2 מ׳ · ניזון מדגים ומקְריל · מטיל רק ביצה אחת בכל עונת רבייה',
        'פינגווין C: פס שחור קטן מתחת לסנטר · גובה ממוצע 0.6 מ׳ · ניזון מקְריל ומדגים · מטיל שתי ביצים בכל עונת רבייה',
        'פינגווין D: נקודות שחורות על החזה · גובה ממוצע 0.6 מ׳ · ניזון מדגים קטנים ומדיונונים · מטיל שתי ביצים בכל עונת רבייה',
      ],
    },
    {
      id: 'cold',
      title: 'Read the information about the cold virus.',
      frTitle: 'Lis les informations sur le virus du rhume.',
      titleHe: 'קראו את המידע על נגיף ההצטננות.',
      text: [
        'The virus that causes common colds is very small. It is not made of cells. It cannot move itself, but it can get into the body through your nose if you breathe it in from the air.',
        'It enters cells in the nose, or in the tubes leading down to the lungs. Once it is inside a cell, it reproduces to produce more viruses. This kills the cells and makes you feel ill.',
      ],
      frText: [
        'Le virus qui cause le rhume est très petit. Il n’est pas fait de cellules. Il ne peut pas se déplacer seul, mais il peut entrer dans le corps par le nez si tu le respires dans l’air.',
        'Il entre dans les cellules du nez, ou des tubes qui descendent vers les poumons. Une fois dans une cellule, il se reproduit pour produire d’autres virus. Cela tue les cellules et te rend malade.',
      ],
      textHe: [
        'הנגיף שגורם להצטננות קטן מאוד. הוא לא בנוי מתאים. הוא לא יכול לזוז בעצמו, אבל הוא יכול להיכנס לגוף דרך האף אם נושמים אותו מהאוויר.',
        'הוא נכנס לתאים באף, או בצינורות שמובילים למטה אל הריאות. ברגע שהוא בתוך תא, הוא מתרבה ויוצר עוד נגיפים. זה הורג את התאים וגורם לך להרגיש חולה.',
      ],
    },
  ],
  questions: [
    // 1 ── hazard symbols [4] (Unit 5.5) ─────────────────────────────────────────
    {
      id: 'q01_hazard', label: '1', chip: '1', type: 'dnd', marks: 4,
      title: '1. Hazard symbols warn about the dangers of a substance. Match each **hazard symbol** to its correct **description**.',
      titleFr: '1. Les symboles de danger avertissent des dangers d’une substance. Associe chaque **symbole de danger** à sa bonne **description**.',
      titleHe: '1. סמלי סכנה מזהירים מפני הסכנות של חומר. התאימו כל **סמל סכנה** ל**תיאור** הנכון שלו.',
      bank: [
        { id: 'h1', val: 'oxidising', text: 'oxidising', textFr: 'comburant', textHe: 'מחמצן' },
        { id: 'h2', val: 'toxic', text: 'toxic', textFr: 'toxique', textHe: 'רעיל' },
        { id: 'h3', val: 'health', text: 'health hazard', textFr: 'danger pour la santé', textHe: 'מזיק לבריאות' },
        { id: 'h4', val: 'flammable', text: 'highly flammable', textFr: 'très inflammable', textHe: 'דליק מאוד' },
        { id: 'h5', val: 'corrosive', text: 'corrosive', textFr: 'corrosif', textHe: 'מאכל' },
      ],
      targets: [
        { id: 'toxic', image: toxic, cap: 1, alt: 'skull and crossbones' },
        { id: 'health', image: health, cap: 1, alt: 'exclamation mark' },
        { id: 'oxidising', image: oxidising, cap: 1, alt: 'flame over a circle' },
        { id: 'corrosive', image: corrosive, cap: 1, alt: 'liquid eating a hand and metal' },
        { id: 'flammable', image: flammable, cap: 1, alt: 'flame' },
      ],
      correctSets: { toxic: ['toxic'], health: ['health'], oxidising: ['oxidising'], corrosive: ['corrosive'], flammable: ['flammable'] },
      // The paper's: all five right 4, three or four 3, two 2, one 1.
      mark: (a) => [0, 1, 2, 3, 3, 4][oneEach(a, { toxic: 'toxic', health: 'health', oxidising: 'oxidising', corrosive: 'corrosive', flammable: 'flammable' })],
      expEn: 'Skull: toxic. **!**: health hazard. Flame over a circle: oxidising. Liquid eating a hand: corrosive. A flame alone: highly flammable. The two flames are the trap.',
      expFr: 'Tête de mort : toxique. **!** : danger pour la santé. Flamme au-dessus d’un cercle : comburant. Liquide qui ronge une main : corrosif. Une flamme seule : très inflammable. Le piège, ce sont les deux flammes.',
      expHe: 'גולגולת: רעיל. **!**: מזיק לבריאות. להבה מעל עיגול: מחמצן. נוזל שאוכל יד: מאכל. להבה לבד: דליק מאוד. שתי הלהבות הן המלכודת.',
    },

    // 2 ── the characteristics of living organisms (Units 4.1, 4.2) ───────────────
    {
      id: 'q02a_living', label: '2 (a)', chip: '2a', type: 'fill_blank', marks: 4, perBlank: true, textDirHe: 'rtl',
      title: '2 (a) There are seven characteristics of living organisms. Complete Mr Bowen’s quiz. One question has been done for you: 1. What is the process of getting rid of waste? **excretion**',
      titleFr: '2 (a) Il y a sept caractéristiques des êtres vivants. Complète le quiz de M. Bowen. Une question est déjà faite : 1. Quel est le processus qui consiste à se débarrasser des déchets ? **excrétion**',
      titleHe: '2 (א) יש שבעה מאפיינים של יצורים חיים. השלימו את החידון של מר בואן. שאלה אחת כבר נעשתה: 1. מהו התהליך של סילוק פסולת? **הפרשה**',
      textParts: [
        '2. What is the process of increasing the size or mass of an organism?\n',
        '\n3. What is the process of making more of the same type organism?\n',
        '\n4. What is the process of detecting changes in the surroundings?\n',
        '\n5. What is the process of getting energy from food?\n',
        '',
      ],
      textPartsFr: [
        '2. Quel est le processus qui augmente la taille ou la masse d’un organisme ?\n',
        '\n3. Quel est le processus qui produit d’autres organismes du même type ?\n',
        '\n4. Quel est le processus qui détecte les changements dans l’environnement ?\n',
        '\n5. Quel est le processus qui tire de l’énergie de la nourriture ?\n',
        '',
      ],
      textPartsHe: [
        '2. מהו התהליך של הגדלת הגודל או המסה של אורגניזם?\n',
        '\n3. מהו התהליך של יצירת עוד אורגניזמים מאותו סוג?\n',
        '\n4. מהו התהליך של זיהוי שינויים בסביבה?\n',
        '\n5. מהו התהליך של קבלת אנרגיה ממזון?\n',
        '',
      ],
      blanks: {
        1: { correct: 'growth', fuzzy: true, ...ACC(['growing', 'grow'], ['croissance', 'grandir', 'croître'], ['גדילה', 'צמיחה', 'גידול']) },
        2: { correct: 'reproduction', fuzzy: true, ...ACC(['reproducing', 'reproduce', 'breeding', 'breed'], ['reproduction', 'se reproduire'], ['רבייה', 'רביה', 'התרבות']) },
        3: { correct: 'sensitivity', fuzzy: true, ...ACC(['sensing', 'irritability', 'sensitive'], ['sensibilité', 'sensibilite', 'sensation'], ['רגישות', 'חישה']) },
        4: { correct: 'respiration', fuzzy: true, ...ACC(['respiring', 'respire', 'cellular respiration', 'aerobic respiration'], ['respiration', 'respiration cellulaire'], ['נשימה תאית', 'נשימה תאית אירובית']) },
      },
      expEn: '2 growth, 3 reproduction, 4 sensitivity, 5 respiration. Respiration happens in cells: **breathing** is not the answer to 5.',
      expFr: '2 croissance, 3 reproduction, 4 sensibilité, 5 respiration. La respiration se fait dans les cellules : **respirer de l’air** (breathing) n’est pas la réponse au 5.',
      expHe: '2 גדילה, 3 רבייה, 4 רגישות, 5 נשימה תאית. נשימה תאית קורית בתאים: **נשימת אוויר** (breathing) היא לא התשובה ל-5.',
    },
    {
      id: 'q02b_virus', label: '2 (b)', chip: '2b', type: 'mcq', marks: 1,
      title: '2 (b) Choose **one** reason why viruses could be considered non-living.',
      titleFr: '2 (b) Choisis **une** raison pour laquelle on pourrait considérer que les virus ne sont pas vivants.',
      titleHe: '2 (ב) בחרו סיבה **אחת** לכך שאפשר להחשיב נגיפים כלא חיים.',
      options: [
        { val: 'A', text: 'A. Viruses are very small.', textFr: 'A. Les virus sont très petits.', textHe: 'A. נגיפים קטנים מאוד.' },
        { val: 'B', text: 'B. Viruses can reproduce.', textFr: 'B. Les virus peuvent se reproduire.', textHe: 'B. נגיפים יכולים להתרבות.' },
        { val: 'C', text: 'C. Viruses do not respire, grow or excrete.', textFr: 'C. Les virus ne respirent pas, ne grandissent pas et n’excrètent pas.', textHe: 'C. נגיפים לא נושמים נשימה תאית, לא גדלים ולא מפרישים.' },
        { val: 'D', text: 'D. Viruses make you ill.', textFr: 'D. Les virus te rendent malade.', textHe: 'D. נגיפים גורמים לך לחלות.' },
      ],
      correct: 'C',
      expEn: 'A living thing shows all seven characteristics. A virus does not respire, grow or excrete. Size (A) is not a characteristic, and B is a reason it **could** be living.',
      expFr: 'Un être vivant montre les sept caractéristiques. Un virus ne respire pas, ne grandit pas et n’excrète pas. La taille (A) n’est pas une caractéristique, et B est une raison de dire qu’il **pourrait** être vivant.',
      expHe: 'יצור חי מראה את כל שבעת המאפיינים. נגיף לא נושם נשימה תאית, לא גדל ולא מפריש. גודל (A) הוא לא מאפיין, ו-B היא סיבה לחשוב שהוא **כן** חי.',
    },

    // 3 ── properties of metals [3] (Unit 5.1) ────────────────────────────────────
    {
      id: 'q03_metals', label: '3', chip: '3', type: 'dnd', marks: 3,
      title: '3. Metals are electrical conductors. State **three** other properties of most metals.',
      titleFr: '3. Les métaux sont des conducteurs d’électricité. Donne **trois** autres propriétés de la plupart des métaux.',
      titleHe: '3. מתכות הן מוליכות חשמל. כתבו **שלוש** תכונות אחרות של רוב המתכות.',
      bank: [
        { id: 'm1', val: 'shiny', text: 'shiny', textFr: 'brillant', textHe: 'מבריקה' },
        { id: 'm2', val: 'brittle', text: 'brittle', textFr: 'cassant', textHe: 'שבירה' },
        { id: 'm3', val: 'malleable', text: 'malleable', textFr: 'malléable', textHe: 'ניתנת לריקוע' },
        { id: 'm4', val: 'magnetic', text: 'magnetic', textFr: 'magnétique', textHe: 'מגנטית' },
        { id: 'm5', val: 'highmp', text: 'high melting point', textFr: 'point de fusion élevé', textHe: 'נקודת התכה גבוהה' },
        { id: 'm6', val: 'dull', text: 'dull', textFr: 'terne', textHe: 'עמומה' },
        { id: 'm7', val: 'heat', text: 'good conductor of heat', textFr: 'bon conducteur de chaleur', textHe: 'מוליכה חום היטב' },
        { id: 'm8', val: 'lowmp', text: 'low melting point', textFr: 'point de fusion bas', textHe: 'נקודת התכה נמוכה' },
        { id: 'm9', val: 'sonorous', text: 'sonorous', textFr: 'sonore', textHe: 'מצלצלת' },
      ],
      targets: [{ id: 'props', title: 'Properties of most metals (3)', titleFr: 'Propriétés de la plupart des métaux (3)', titleHe: 'תכונות של רוב המתכות (3)', cap: 3 }],
      correctSets: { props: ['shiny', 'malleable', 'highmp', 'heat', 'sonorous'] },
      mark: (a) => placedOk(a, 'props', ['shiny', 'malleable', 'highmp', 'heat', 'sonorous'], 3),
      expEn: 'Any three of: shiny, malleable, high melting point, good conductor of heat, sonorous (ductile, hard and strong count too). **Magnetic** is 0: only iron, steel, nickel and cobalt are.',
      expFr: 'Trois parmi : brillant, malléable, point de fusion élevé, bon conducteur de chaleur, sonore (ductile, dur et solide comptent aussi). **Magnétique** vaut 0 : seuls le fer, l’acier, le nickel et le cobalt le sont.',
      expHe: 'שלוש מתוך: מבריקה, ניתנת לריקוע, נקודת התכה גבוהה, מוליכה חום היטב, מצלצלת (גם ניתנת למשיכה לחוטים, קשה וחזקה). **מגנטית** שווה 0: רק ברזל, פלדה, ניקל וקובלט.',
    },

    // 4 ── energy transfers [3] (Units 3.5–3.7) ───────────────────────────────────
    {
      id: 'q04a_tv', label: '4 (a)', chip: '4a', type: 'dnd', marks: 1,
      title: '4 (a) Energy is transferred from one form into another. The diagram shows a television. Complete the energy transfer for the television.',
      titleFr: '4 (a) L’énergie est transférée d’une forme à une autre. Le schéma montre une télévision. Complète le transfert d’énergie de la télévision.',
      titleHe: '4 (א) אנרגיה עוברת מצורה אחת לאחרת. בתרשים יש טלוויזיה. השלימו את העברת האנרגיה של הטלוויזיה.',
      ...svg3(() => tv()),
      bank: [
        { id: 'e1', val: 'electrical', text: 'electrical energy', textFr: 'énergie électrique', textHe: 'אנרגיה חשמלית' },
        { id: 'e2', val: 'light', text: 'light energy', textFr: 'énergie lumineuse', textHe: 'אנרגיית אור' },
        { id: 'e3', val: 'chemical', text: 'chemical energy', textFr: 'énergie chimique', textHe: 'אנרגיה כימית' },
        { id: 'e4', val: 'sound', text: 'sound energy', textFr: 'énergie sonore', textHe: 'אנרגיית קול' },
        { id: 'e5', val: 'kinetic', text: 'kinetic energy', textFr: 'énergie cinétique', textHe: 'אנרגיה קינטית' },
        { id: 'e6', val: 'thermal', text: 'thermal energy', textFr: 'énergie thermique', textHe: 'אנרגיה תרמית' },
      ],
      targets: [
        { id: 'in', title: 'Energy in (1)', titleFr: 'Énergie qui entre (1)', titleHe: 'אנרגיה נכנסת (1)', cap: 1 },
        { id: 'out', title: 'Energy out (3)', titleFr: 'Énergie qui sort (3)', titleHe: 'אנרגיה יוצאת (3)', cap: 3 },
      ],
      correctSets: { in: ['electrical'], out: ['light', 'sound', 'thermal'] },
      expEn: 'Electrical energy in; light, sound and thermal energy out. All four for the mark.',
      expFr: 'Énergie électrique qui entre ; énergies lumineuse, sonore et thermique qui sortent. Les quatre pour le point.',
      expHe: 'אנרגיה חשמלית נכנסת; אנרגיית אור, קול ואנרגיה תרמית יוצאות. כל הארבע בשביל הנקודה.',
    },
    {
      id: 'q04b1_car', label: '4 (b)(i)', chip: '4bi', type: 'fill_blank', marks: 1,
      title: '4 (b) A car transfers chemical energy in gasoline (petrol) into thermal energy, sound energy and kinetic energy **only**. The car transfers 100 J of chemical energy into 70 J of thermal energy and 10 J of sound energy.\n(i) Calculate how much chemical energy is transferred into kinetic energy.',
      titleFr: '4 (b) Une voiture transfère l’énergie chimique de l’essence en énergie thermique, énergie sonore et énergie cinétique **seulement**. La voiture transfère 100 J d’énergie chimique en 70 J d’énergie thermique et 10 J d’énergie sonore.\n(i) Calcule combien d’énergie chimique est transférée en énergie cinétique.',
      titleHe: '4 (ב) מכונית מעבירה אנרגיה כימית שבדלק לאנרגיה תרמית, אנרגיית קול ואנרגיה קינטית **בלבד**. המכונית מעבירה 100 J של אנרגיה כימית ל-70 J של אנרגיה תרמית ול-10 J של אנרגיית קול.\n(i) חשבו כמה אנרגיה כימית עוברת לאנרגיה קינטית.',
      textParts: ['', ' J'],
      blanks: { 1: { correct: '20', accept: ['20j', '20 j', '20 joules', '20.0'] } },
      expEn: '100 − 70 − 10 = **20 J**. Every joule goes somewhere.',
      expFr: '100 − 70 − 10 = **20 J**. Chaque joule va quelque part.',
      expHe: '100 − 70 − 10 = **20 J**. כל ג׳אול הולך לאנשהו.',
    },
    {
      id: 'q04b2_car', label: '4 (b)(ii)', chip: '4bii', type: 'mcq', marks: 1,
      title: '4 (b)(ii) Describe what happens to the sound and thermal energy.',
      titleFr: '4 (b)(ii) Décris ce qui arrive à l’énergie sonore et à l’énergie thermique.',
      titleHe: '4 (ב)(ii) תארו מה קורה לאנרגיית הקול ולאנרגיה התרמית.',
      options: [
        { val: 'A', text: 'A. It is destroyed.', textFr: 'A. Elle est détruite.', textHe: 'A. היא נהרסת.' },
        { val: 'B', text: 'B. It changes back into chemical energy.', textFr: 'B. Elle redevient de l’énergie chimique.', textHe: 'B. היא חוזרת להיות אנרגיה כימית.' },
        { val: 'C', text: 'C. It spreads out into the surroundings (it is dissipated).', textFr: 'C. Elle se disperse dans l’environnement (elle est dissipée).', textHe: 'C. היא מתפזרת לסביבה (היא מתבזבזת).' },
        { val: 'D', text: 'D. It is stored in the engine.', textFr: 'D. Elle est stockée dans le moteur.', textHe: 'D. היא נאגרת במנוע.' },
      ],
      correct: 'C',
      expEn: 'It spreads out into the air around the car: it is **dissipated**. Energy is never destroyed.',
      expFr: 'Elle se disperse dans l’air autour de la voiture : elle est **dissipée**. L’énergie n’est jamais détruite.',
      expHe: 'היא מתפזרת לאוויר סביב המכונית: היא **מתבזבזת**. אנרגיה אף פעם לא נהרסת.',
    },

    // 5 ── heating safely [1] (Unit 5.4) ──────────────────────────────────────────
    {
      id: 'q05_basin', label: '5', chip: '5', type: 'mcq', marks: 1,
      title: '5. Choose **one** safety measure that you should take when heating an evaporating basin of a solution of copper sulfate to get copper sulfate crystals.',
      titleFr: '5. Choisis **une** mesure de sécurité à prendre quand tu chauffes une capsule d’évaporation contenant une solution de sulfate de cuivre pour obtenir des cristaux de sulfate de cuivre.',
      titleHe: '5. בחרו אמצעי בטיחות **אחד** שצריך לנקוט כשמחממים קערית אידוי עם תמיסה של נחושת גופרתית כדי לקבל גבישי נחושת גופרתית.',
      options: [
        { val: 'A', text: 'A. Be careful.', textFr: 'A. Faire attention.', textHe: 'A. להיזהר.' },
        { val: 'B', text: 'B. Wear safety glasses, because the hot solution can spit.', textFr: 'B. Porter des lunettes de protection, car la solution chaude peut gicler.', textHe: 'B. להרכיב משקפי מגן, כי התמיסה החמה יכולה להתיז.' },
        { val: 'C', text: 'C. Hold the basin in your hand to keep it still.', textFr: 'C. Tenir la capsule à la main pour qu’elle ne bouge pas.', textHe: 'C. להחזיק את הקערית ביד כדי שלא תזוז.' },
        { val: 'D', text: 'D. Look down into the basin to see the crystals form.', textFr: 'D. Regarder dans la capsule pour voir les cristaux se former.', textHe: 'D. להסתכל לתוך הקערית כדי לראות את הגבישים נוצרים.' },
      ],
      correct: 'B',
      expEn: 'Safety glasses, because the solution spits. Using tongs on the hot basin, or stopping when it starts to spit, also scores. "Be careful" says nothing you do: 0.',
      expFr: 'Des lunettes de protection, car la solution gicle. Prendre la capsule chaude avec une pince, ou arrêter quand ça commence à gicler, compte aussi. « Faire attention » ne dit pas quoi faire : 0.',
      expHe: 'משקפי מגן, כי התמיסה מתיזה. גם להחזיק את הקערית החמה במלקחיים, או להפסיק כשמתחילה התזה, נותן נקודה. "להיזהר" לא אומר מה עושים: 0.',
    },

    // 6 ── species [1] (Unit 4.3) ─────────────────────────────────────────────────
    {
      id: 'q06_species', label: '6', chip: '6', type: 'mcq', marks: 1,
      title: '6. The diagram shows a species of butterfly. Choose the correct description of the word **species**.',
      titleFr: '6. Le schéma montre une espèce de papillon. Choisis la bonne description du mot **espèce**.',
      titleHe: '6. בתרשים יש מין של פרפר. בחרו את התיאור הנכון של המילה **מין**.',
      ...svg3(() => butterfly()),
      options: [
        { val: 'A', text: 'A. The butterflies breed together and all their offspring are female.', textFr: 'A. Les papillons se reproduisent ensemble et tous leurs petits sont femelles.', textHe: 'A. הפרפרים מתרבים יחד וכל הצאצאים שלהם נקבות.' },
        { val: 'B', text: 'B. The butterflies breed together but do not produce offspring.', textFr: 'B. Les papillons se reproduisent ensemble mais n’ont pas de petits.', textHe: 'B. הפרפרים מתרבים יחד אבל לא מולידים צאצאים.' },
        { val: 'C', text: 'C. The butterflies breed together and produce fertile offspring.', textFr: 'C. Les papillons se reproduisent ensemble et ont des petits féconds.', textHe: 'C. הפרפרים מתרבים יחד ומולידים צאצאים פוריים.' },
        { val: 'D', text: 'D. The butterflies breed together and produce offspring that are not fertile.', textFr: 'D. Les papillons se reproduisent ensemble et ont des petits qui ne sont pas féconds.', textHe: 'D. הפרפרים מתרבים יחד ומולידים צאצאים שאינם פוריים.' },
      ],
      correct: 'C',
      expEn: 'One species: they breed together and their young can have young too (**fertile**). D is the mule: not one species.',
      expFr: 'Une seule espèce : ils se reproduisent ensemble et leurs petits peuvent aussi avoir des petits (**féconds**). D, c’est la mule : pas une seule espèce.',
      expHe: 'מין אחד: הם מתרבים יחד והצאצאים שלהם יכולים גם הם להוליד צאצאים (**פוריים**). D זה הפרד: לא מין אחד.',
    },

    // 7 ── alloy, compound, element [3] (Unit 5.3) ────────────────────────────────
    {
      id: 'q07_alloy', label: '7', chip: '7', type: 'dnd', marks: 3,
      title: '7. This question is about materials. Match each **material** to its correct **description**.',
      titleFr: '7. Cette question porte sur les matériaux. Associe chaque **matériau** à sa bonne **description**.',
      titleHe: '7. השאלה הזאת עוסקת בחומרים. התאימו כל **חומר** ל**תיאור** הנכון שלו.',
      bank: [
        { id: 'd1', val: 'same', text: 'a pure substance containing the same type of atom', textFr: 'une substance pure qui contient le même type d’atome', textHe: 'חומר טהור שמכיל סוג אחד של אטום' },
        { id: 'd2', val: 'bonded', text: 'a pure substance containing different types of atoms bonded together', textFr: 'une substance pure qui contient différents types d’atomes liés ensemble', textHe: 'חומר טהור שמכיל סוגים שונים של אטומים קשורים יחד' },
        { id: 'd3', val: 'metals', text: 'a mixture containing two different types of metal atoms', textFr: 'un mélange qui contient deux types différents d’atomes de métal', textHe: 'תערובת שמכילה שני סוגים שונים של אטומי מתכת' },
        { id: 'd4', val: 'impure', text: 'an impure substance containing the same type of atom', textFr: 'une substance impure qui contient le même type d’atome', textHe: 'חומר לא טהור שמכיל סוג אחד של אטום' },
        { id: 'd5', val: 'free', text: 'a substance containing atoms that are free to move', textFr: 'une substance qui contient des atomes libres de bouger', textHe: 'חומר שמכיל אטומים שחופשיים לזוז' },
      ],
      targets: [
        { id: 'alloy', title: 'alloy', titleFr: 'alliage', titleHe: 'סגסוגת', cap: 1 },
        { id: 'compound', title: 'compound', titleFr: 'composé', titleHe: 'תרכובת', cap: 1 },
        { id: 'element', title: 'element', titleFr: 'élément', titleHe: 'יסוד', cap: 1 },
      ],
      correctSets: { alloy: ['metals'], compound: ['bonded'], element: ['same'] },
      mark: (a) => oneEach(a, { alloy: 'metals', compound: 'bonded', element: 'same' }),
      expEn: 'Alloy: a mixture of two types of metal atoms. Compound: different atoms **bonded** together. Element: one type of atom. An alloy is mixed, not bonded.',
      expFr: 'Alliage : un mélange de deux types d’atomes de métal. Composé : des atomes différents **liés** ensemble. Élément : un seul type d’atome. Un alliage est mélangé, pas lié.',
      expHe: 'סגסוגת: תערובת של שני סוגי אטומי מתכת. תרכובת: אטומים שונים **קשורים** יחד. יסוד: סוג אחד של אטום. סגסוגת היא תערובת, לא קשר.',
    },

    // 8 ── gravity [5] (Unit 3.1) ────────────────────────────────────────────────
    {
      id: 'q08a_gravity', label: '8 (a)', chip: '8a', type: 'mcq', marks: 2,
      title: '8. Mr Bowen collects some information about gravity on different planets in the Solar System.\n(a) What is gravity?',
      titleFr: '8. M. Bowen rassemble des informations sur la gravité sur différentes planètes du système solaire.\n(a) Qu’est-ce que la gravité ?',
      titleHe: '8. מר בואן אוסף מידע על כוח המשיכה בכוכבי לכת שונים במערכת השמש.\n(א) מהו כוח משיכה?',
      options: [
        { val: 'A', text: 'A. The weight of an object.', textFr: 'A. Le poids d’un objet.', textHe: 'A. המשקל של עצם.' },
        { val: 'B', text: 'B. A force that pulls objects towards each other.', textFr: 'B. Une force qui attire les objets les uns vers les autres.', textHe: 'B. כוח שמושך עצמים זה אל זה.' },
        { val: 'C', text: 'C. The air pressing down on everything.', textFr: 'C. L’air qui appuie sur tout.', textHe: 'C. האוויר שלוחץ על הכול כלפי מטה.' },
        { val: 'D', text: 'D. A force that pushes objects away from each other.', textFr: 'D. Une force qui pousse les objets loin les uns des autres.', textHe: 'D. כוח שדוחף עצמים זה מזה.' },
      ],
      correct: 'B',
      mark: (a) => (a === 'B' ? 2 : 0),
      expEn: '**A force** (1 mark) **that pulls objects towards each other** (1 mark). Weight is what gravity does to a mass; air has nothing to do with it.',
      expFr: '**Une force** (1 point) **qui attire les objets les uns vers les autres** (1 point). Le poids, c’est ce que la gravité fait à une masse ; l’air n’y est pour rien.',
      expHe: '**כוח** (נקודה אחת) **שמושך עצמים זה אל זה** (נקודה אחת). משקל זה מה שכוח המשיכה עושה למסה; לאוויר אין קשר לזה.',
    },
    {
      id: 'q08b1_greatest', label: '8 (b)(i)', chip: '8bi', type: 'fill_blank', marks: 1, textDirHe: 'rtl',
      title: '8 (b) Look at the information Mr Bowen collects.\n(i) Write down the name of the planet that has the **greatest** gravity.',
      titleFr: '8 (b) Regarde les informations que M. Bowen rassemble.\n(i) Écris le nom de la planète qui a la **plus grande** gravité.',
      titleHe: '8 (ב) הסתכלו על המידע שמר בואן אוסף.\n(i) כתבו את שם כוכב הלכת שיש לו כוח המשיכה **הגדול ביותר**.',
      ...svg3(planets),
      textParts: ['', ''],
      blanks: { 1: { correct: 'Jupiter', fuzzy: true, ...ACC([], ['Jupiter'], ['צדק', 'יופיטר']) } },
      expEn: 'Jupiter: 2.4, the biggest number in the gravity column.',
      expFr: 'Jupiter : 2,4, le plus grand nombre de la colonne gravité.',
      expHe: 'צדק: 2.4, המספר הגדול ביותר בעמודת כוח המשיכה.',
    },
    {
      id: 'q08b2_conclusion', label: '8 (b)(ii)', chip: '8bii', type: 'mcq', marks: 2,
      title: '8 (b)(ii) Choose the best conclusion about the relationship between mass of planet and gravity. It should include information from the table.',
      titleFr: '8 (b)(ii) Choisis la meilleure conclusion sur la relation entre la masse de la planète et la gravité. Elle doit utiliser des informations du tableau.',
      titleHe: '8 (ב)(ii) בחרו את המסקנה הטובה ביותר על הקשר בין המסה של כוכב הלכת לבין כוח המשיכה. היא צריכה לכלול מידע מהטבלה.',
      ...svg3(planets),
      options: [
        { val: 'A', text: 'A. The bigger the mass, the bigger the gravity.', textFr: 'A. Plus la masse est grande, plus la gravité est grande.', textHe: 'A. ככל שהמסה גדולה יותר, כוח המשיכה גדול יותר.' },
        { val: 'B', text: 'B. Jupiter is the biggest planet.', textFr: 'B. Jupiter est la plus grande planète.', textHe: 'B. צדק הוא כוכב הלכת הגדול ביותר.' },
        { val: 'C', text: 'C. The bigger the mass, the bigger the gravity, for most planets: Jupiter has the most mass (318) and the most gravity (2.4).', textFr: 'C. Plus la masse est grande, plus la gravité est grande, pour la plupart des planètes : Jupiter a la plus grande masse (318) et la plus grande gravité (2,4).', textHe: 'C. ככל שהמסה גדולה יותר, כוח המשיכה גדול יותר, ברוב כוכבי הלכת: לצדק יש הכי הרבה מסה (318) והכי הרבה כוח משיכה (2.4).' },
        { val: 'D', text: 'D. Planets with more mass have less gravity.', textFr: 'D. Les planètes qui ont plus de masse ont moins de gravité.', textHe: 'D. לכוכבי לכת עם יותר מסה יש פחות כוח משיכה.' },
      ],
      correct: 'C',
      // The paper's: a relationship 1, with data from the table 1.
      mark: (a) => (a === 'C' ? 2 : a === 'A' ? 1 : 0),
      expEn: 'A relationship (1 mark) **and** numbers from the table (1 mark): C. A has no data, so it gets 1 of 2. Uranus breaks the pattern: 15 times Earth’s mass but less gravity.',
      expFr: 'Une relation (1 point) **et** des nombres du tableau (1 point) : C. A n’a pas de données, donc 1 sur 2. Uranus casse la règle : 15 fois la masse de la Terre mais moins de gravité.',
      expHe: 'קשר (נקודה אחת) **וגם** מספרים מהטבלה (נקודה אחת): C. ב-A אין נתונים, אז היא מקבלת 1 מתוך 2. אורנוס שובר את הדפוס: פי 15 מהמסה של כדור הארץ אבל פחות כוח משיכה.',
    },

    // 9 ── tidal forces [2] (Unit 3.4) ────────────────────────────────────────────
    {
      id: 'q09_tidal', label: '9', chip: '9', type: 'inline', marks: 2, perBlank: true,
      title: '9. Complete the sentence about tidal forces on Earth.',
      titleFr: '9. Complète la phrase sur les forces de marée sur la Terre.',
      titleHe: '9. השלימו את המשפט על כוחות הגאות בכדור הארץ.',
      textParts: ['Tidal forces on Earth are due to the ', ' force of attraction between the Earth, ', '.'],
      textPartsFr: ['Les forces de marée sur la Terre sont dues à la force d’attraction ', ' entre la Terre, ', '.'],
      textPartsHe: ['כוחות הגאות בכדור הארץ נובעים מכוח המשיכה ', ' שבין כדור הארץ, ', '.'],
      blanks: {
        1: {
          correct: 'grav',
          options: [{ val: 'mag', text: 'magnetic' }, { val: 'grav', text: 'gravitational' }, { val: 'elec', text: 'electrical' }, { val: 'fric', text: 'frictional' }],
          optionsFr: [{ val: 'mag', text: 'magnétique' }, { val: 'grav', text: 'gravitationnelle' }, { val: 'elec', text: 'électrique' }, { val: 'fric', text: 'de frottement' }],
          optionsHe: [{ val: 'mag', text: 'המגנטי' }, { val: 'grav', text: 'הגרביטציוני' }, { val: 'elec', text: 'החשמלי' }, { val: 'fric', text: 'של החיכוך' }],
        },
        2: {
          correct: 'sunmoon',
          options: [{ val: 'sunmars', text: 'the Sun and Mars' }, { val: 'moonstars', text: 'the Moon and the stars' }, { val: 'sunmoon', text: 'the Sun and the Moon' }, { val: 'marsvenus', text: 'Mars and Venus' }],
          optionsFr: [{ val: 'sunmars', text: 'le Soleil et Mars' }, { val: 'moonstars', text: 'la Lune et les étoiles' }, { val: 'sunmoon', text: 'le Soleil et la Lune' }, { val: 'marsvenus', text: 'Mars et Vénus' }],
          optionsHe: [{ val: 'sunmars', text: 'השמש ומאדים' }, { val: 'moonstars', text: 'הירח והכוכבים' }, { val: 'sunmoon', text: 'השמש והירח' }, { val: 'marsvenus', text: 'מאדים ונוגה' }],
        },
      },
      expEn: 'The **gravitational** force between the Earth, the **Sun and the Moon**. The Moon pulls the most; the Sun helps.',
      expFr: 'La force d’attraction **gravitationnelle** entre la Terre, **le Soleil et la Lune**. La Lune tire le plus ; le Soleil aide.',
      expHe: 'כוח המשיכה **הגרביטציוני** שבין כדור הארץ, **השמש והירח**. הירח מושך הכי הרבה; השמש עוזרת.',
    },

    // 10 ── the penguin key [4] (Unit 4.4) ────────────────────────────────────────
    {
      id: 'q10a_key', label: '10 (a)', chip: '10a', type: 'inline', marks: 2, passageId: 'penguins',
      title: '10 (a) Use the information and the dichotomous key to identify the **four** different species of penguin.',
      titleFr: '10 (a) Utilise les informations et la clé dichotomique pour identifier les **quatre** espèces de manchots.',
      titleHe: '10 (א) השתמשו במידע ובמפתח הדיכוטומי כדי לזהות את **ארבעת** המינים של הפינגווינים.',
      ...svg3((l) => penguinKey(l)),
      textParts: ['Penguin A ', '\nPenguin B ', '\nPenguin C ', '\nPenguin D ', ''],
      textPartsFr: ['Manchot A ', '\nManchot B ', '\nManchot C ', '\nManchot D ', ''],
      textPartsHe: ['פינגווין A ', '\nפינגווין B ', '\nפינגווין C ', '\nפינגווין D ', ''],
      blanks: Object.fromEntries(['adelie', 'emperor', 'chinstrap', 'african'].map((c, i) => [String(i + 1), {
        correct: c,
        options: [{ val: 'king', text: 'king' }, { val: 'emperor', text: 'emperor' }, { val: 'adelie', text: 'adelie' }, { val: 'african', text: 'african' }, { val: 'chinstrap', text: 'chinstrap' }],
        optionsFr: [{ val: 'king', text: 'royal' }, { val: 'emperor', text: 'empereur' }, { val: 'adelie', text: 'Adélie' }, { val: 'african', text: 'du Cap' }, { val: 'chinstrap', text: 'à jugulaire' }],
        optionsHe: [{ val: 'king', text: 'מלכותי' }, { val: 'emperor', text: 'קיסרי' }, { val: 'adelie', text: 'אדלי' }, { val: 'african', text: 'אפריקני' }, { val: 'chinstrap', text: 'רצועת-סנטר' }],
      }])),
      // The paper's: all four 2, two or three 1, one 0.
      mark: (a) => {
        const n = ['adelie', 'emperor', 'chinstrap', 'african'].filter((c, i) => a?.[String(i + 1)] === c).length
        return n === 4 ? 2 : n >= 2 ? 1 : 0
      },
      expEn: 'A adelie (white ring). B emperor: more than 0.8 m, and **not** less than 1.0 m. C chinstrap and D african: no white ring, so the speckles decide.',
      expFr: 'A Adélie (anneau blanc). B empereur : plus de 0,8 m, et **pas** moins de 1,0 m. C à jugulaire et D du Cap : pas d’anneau blanc, donc les taches décident.',
      expHe: 'A אדלי (טבעת לבנה). B קיסרי: יותר מ-0.8 מ׳, ו**לא** פחות מ-1.0 מ׳. C רצועת-סנטר ו-D אפריקני: אין טבעת לבנה, אז הנקודות מכריעות.',
    },
    {
      id: 'q10b_sort', label: '10 (b)', chip: '10b', type: 'mcq', marks: 1, passageId: 'penguins',
      title: '10 (b) The four different species of penguin have been sorted into two groups using their height. What other information can be used to sort the penguins into these two groups?',
      titleFr: '10 (b) Les quatre espèces de manchots ont été triées en deux groupes selon leur taille. Quelle autre information permet de trier les manchots dans ces deux groupes ?',
      titleHe: '10 (ב) ארבעת המינים של הפינגווינים מוינו לשתי קבוצות לפי הגובה שלהם. איזה מידע אחר אפשר להשתמש בו כדי למיין את הפינגווינים לאותן שתי קבוצות?',
      options: [
        { val: 'A', text: 'A. What it feeds on.', textFr: 'A. Ce qu’il mange.', textHe: 'A. ממה הוא ניזון.' },
        { val: 'B', text: 'B. How many eggs it lays each breeding season.', textFr: 'B. Combien d’œufs il pond à chaque saison de reproduction.', textHe: 'B. כמה ביצים הוא מטיל בכל עונת רבייה.' },
        { val: 'C', text: 'C. Whether it has a white ring around its eye.', textFr: 'C. S’il a un anneau blanc autour de l’œil.', textHe: 'C. אם יש לו טבעת לבנה סביב העין.' },
        { val: 'D', text: 'D. Whether it has a black band under its chin.', textFr: 'D. S’il a une bande noire sous le menton.', textHe: 'D. אם יש לו פס שחור מתחת לסנטר.' },
      ],
      correct: 'B',
      expEn: 'The groups are B (tall) and A, C, D (short). B lays **one** egg; the others lay two. The white ring or the black band picks out one penguin, not the same two groups.',
      expFr: 'Les groupes sont B (grand) et A, C, D (petits). B pond **un** œuf ; les autres en pondent deux. L’anneau blanc ou la bande noire désigne un seul manchot, pas les deux mêmes groupes.',
      expHe: 'הקבוצות הן B (גבוה) ו-A, C, D (נמוכים). B מטיל ביצה **אחת**; האחרים מטילים שתיים. הטבעת הלבנה או הפס השחור מזהים פינגווין אחד, לא את אותן שתי קבוצות.',
    },
    {
      id: 'q10c_measure', label: '10 (c)', chip: '10c', type: 'mcq', marks: 1,
      title: '10 (c) What piece of equipment is used to measure the height of the penguins?',
      titleFr: '10 (c) Quel instrument sert à mesurer la taille des manchots ?',
      titleHe: '10 (ג) באיזה מכשיר משתמשים כדי למדוד את הגובה של הפינגווינים?',
      options: [
        { val: 'A', text: 'A. A balance', textFr: 'A. Une balance', textHe: 'A. מאזניים' },
        { val: 'B', text: 'B. A thermometer', textFr: 'B. Un thermomètre', textHe: 'B. מדחום' },
        { val: 'C', text: 'C. A metre rule or a tape measure', textFr: 'C. Un mètre (règle ou ruban)', textHe: 'C. סרגל מטר או סרט מדידה' },
        { val: 'D', text: 'D. A stopwatch', textFr: 'D. Un chronomètre', textHe: 'D. שעון עצר' },
      ],
      correct: 'C',
      expEn: 'Height is a length: a metre rule or a tape measure. A balance measures mass.',
      expFr: 'La taille est une longueur : un mètre (règle ou ruban). Une balance mesure la masse.',
      expHe: 'גובה הוא אורך: סרגל מטר או סרט מדידה. מאזניים מודדים מסה.',
    },

    // 11 ── the stone and the feather [3] (Units 3.1, 3.3) ────────────────────────
    {
      id: 'q11_feather', label: '11', chip: '11', type: 'dnd', marks: 3,
      title: '11. Mr Bowen investigates forces. He drops a stone and a feather at the same time in a tube of air, then drops the same stone and feather at the same time in a vacuum. Write down what Mr Bowen observes. Explain his observations: use ideas about forces.',
      titleFr: '11. M. Bowen étudie les forces. Il lâche une pierre et une plume en même temps dans un tube d’air, puis il lâche la même pierre et la même plume en même temps dans le vide. Écris ce que M. Bowen observe. Explique ses observations : utilise des idées sur les forces.',
      titleHe: '11. מר בואן חוקר כוחות. הוא מפיל אבן ונוצה באותו זמן בצינור עם אוויר, ואחר כך מפיל את אותה אבן ואותה נוצה באותו זמן בוואקום. כתבו מה מר בואן רואה. הסבירו את מה שהוא רואה: השתמשו ברעיונות על כוחות.',
      ...svg3(tubes),
      bank: [
        { id: 'f1', val: 'o_air', text: 'In air, the stone falls faster than the feather.', textFr: 'Dans l’air, la pierre tombe plus vite que la plume.', textHe: 'באוויר, האבן נופלת מהר יותר מהנוצה.' },
        { id: 'f2', val: 'x_heavy', text: 'The stone falls faster because it is heavier.', textFr: 'La pierre tombe plus vite parce qu’elle est plus lourde.', textHe: 'האבן נופלת מהר יותר כי היא כבדה יותר.' },
        { id: 'f3', val: 'e_air', text: 'In air, the feather has more air resistance than the stone.', textFr: 'Dans l’air, la plume subit plus de résistance de l’air que la pierre.', textHe: 'באוויר, על הנוצה פועלת יותר התנגדות אוויר מאשר על האבן.' },
        { id: 'f4', val: 'o_vac', text: 'In the vacuum, they fall at the same speed and land together.', textFr: 'Dans le vide, elles tombent à la même vitesse et arrivent ensemble.', textHe: 'בוואקום, הן נופלות באותה מהירות ונוחתות יחד.' },
        { id: 'f5', val: 'x_nograv', text: 'In the vacuum, there is no gravity.', textFr: 'Dans le vide, il n’y a pas de gravité.', textHe: 'בוואקום, אין כוח משיכה.' },
        { id: 'f6', val: 'e_vac', text: 'In the vacuum, there is no air resistance.', textFr: 'Dans le vide, il n’y a pas de résistance de l’air.', textHe: 'בוואקום, אין התנגדות אוויר.' },
      ],
      targets: [
        { id: 'obs', title: 'He observes (2)', titleFr: 'Il observe (2)', titleHe: 'הוא רואה (2)', cap: 2 },
        { id: 'exp', title: 'Explanation (2)', titleFr: 'Explication (2)', titleHe: 'הסבר (2)', cap: 2 },
      ],
      correctSets: { obs: ['o_air', 'o_vac'], exp: ['e_air', 'e_vac'] },
      // The paper's: any three of the four points.
      mark: (a) => Math.min(3, placedOk(a, 'obs', ['o_air', 'o_vac']) + placedOk(a, 'exp', ['e_air', 'e_vac'])),
      expEn: 'Observe: in air the stone falls faster; in the vacuum they land together. Explain: air resistance slows the feather more; a vacuum has no air, so no air resistance. "Heavier" is the old mistake, and there **is** gravity in a vacuum.',
      expFr: 'Observer : dans l’air la pierre tombe plus vite ; dans le vide elles arrivent ensemble. Expliquer : la résistance de l’air freine plus la plume ; le vide n’a pas d’air, donc pas de résistance de l’air. « Plus lourde », c’est la vieille erreur, et il **y a** de la gravité dans le vide.',
      expHe: 'רואים: באוויר האבן נופלת מהר יותר; בוואקום הן נוחתות יחד. מסבירים: התנגדות האוויר מאטה את הנוצה יותר; בוואקום אין אוויר, אז אין התנגדות אוויר. "כבדה יותר" זו הטעות הישנה, ו**יש** כוח משיכה בוואקום.',
    },

    // 12 ── how a planet forms [3] (Unit 3.2) ─────────────────────────────────────
    {
      id: 'q12_planet', label: '12', chip: '12', type: 'order', marks: 3,
      title: '12. Describe how scientists think that a planet forms. Put the sentences in order (one of them does not belong).',
      titleFr: '12. Décris comment les scientifiques pensent qu’une planète se forme. Mets les phrases dans l’ordre (une d’elles n’a pas sa place).',
      titleHe: '12. תארו איך מדענים חושבים שכוכב לכת נוצר. סדרו את המשפטים לפי הסדר (אחד מהם לא שייך).',
      bank: [
        { id: 'p3', val: 's3', text: 'As the clump gets more mass, its gravity gets stronger.', textFr: 'Quand l’amas prend de la masse, sa gravité devient plus forte.', textHe: 'ככל שלגוש יש יותר מסה, כוח המשיכה שלו חזק יותר.' },
        { id: 'p1', val: 's1', text: 'It starts as a cloud of dust and gas (a nebula).', textFr: 'Au début, c’est un nuage de poussière et de gaz (une nébuleuse).', textHe: 'זה מתחיל כענן של אבק וגז (ערפילית).' },
        { id: 'px', val: 'x', text: 'The Sun’s light melts rock into a ball.', textFr: 'La lumière du Soleil fait fondre la roche en boule.', textHe: 'אור השמש ממיס סלע לכדור.' },
        { id: 'p4', val: 's4', text: 'It pulls in even more material, until it is a planet.', textFr: 'Il attire encore plus de matière, jusqu’à devenir une planète.', textHe: 'הוא מושך אליו עוד יותר חומר, עד שהוא כוכב לכת.' },
        { id: 'p2', val: 's2', text: 'Gravity pulls the dust particles together into a clump.', textFr: 'La gravité rassemble les particules de poussière en un amas.', textHe: 'כוח המשיכה מושך את חלקיקי האבק יחד לגוש.' },
      ],
      targets: [{ id: 'order', title: 'In order (4)', titleFr: 'Dans l’ordre (4)', titleHe: 'לפי הסדר (4)', cap: 4 }],
      correctSets: { order: ['s1', 's2', 's3', 's4'] },
      // One mark for each step that follows the step before it: the right four in order = 3.
      mark: (a) => {
        const seq = a?.order || []
        let n = 0
        for (let i = 1; i < seq.length; i++) if (seq[i - 1] !== 'x' && seq[i - 1] === `s${Number(seq[i]?.slice(1)) - 1}`) n++
        return n
      },
      expEn: 'A cloud of dust and gas (1); gravity pulls the dust together (1); more mass, stronger gravity, so it pulls in more (1). Sunlight does not make planets.',
      expFr: 'Un nuage de poussière et de gaz (1) ; la gravité rassemble la poussière (1) ; plus de masse, plus de gravité, donc il attire plus de matière (1). La lumière du Soleil ne fabrique pas de planètes.',
      expHe: 'ענן של אבק וגז (1); כוח המשיכה מושך את האבק יחד (1); יותר מסה, כוח משיכה חזק יותר, אז הוא מושך עוד חומר (1). אור השמש לא יוצר כוכבי לכת.',
    },

    // 13 ── the cold virus [2] (Unit 4.2) ─────────────────────────────────────────
    {
      id: 'q13a_living', label: '13 (a)', chip: '13a', type: 'mcq', marks: 1, passageId: 'cold',
      title: '13 (a) Choose **one** piece of information that could be a reason for classifying the cold virus as a living thing.',
      titleFr: '13 (a) Choisis **une** information qui pourrait être une raison de classer le virus du rhume parmi les êtres vivants.',
      titleHe: '13 (א) בחרו פרט מידע **אחד** שיכול להיות סיבה לסווג את נגיף ההצטננות כיצור חי.',
      options: [
        { val: 'A', text: 'A. It is very small.', textFr: 'A. Il est très petit.', textHe: 'A. הוא קטן מאוד.' },
        { val: 'B', text: 'B. Inside a cell, it reproduces to produce more viruses.', textFr: 'B. Dans une cellule, il se reproduit pour produire d’autres virus.', textHe: 'B. בתוך תא, הוא מתרבה ויוצר עוד נגיפים.' },
        { val: 'C', text: 'C. It is not made of cells.', textFr: 'C. Il n’est pas fait de cellules.', textHe: 'C. הוא לא בנוי מתאים.' },
        { val: 'D', text: 'D. It cannot move itself.', textFr: 'D. Il ne peut pas se déplacer seul.', textHe: 'D. הוא לא יכול לזוז בעצמו.' },
      ],
      correct: 'B',
      expEn: 'Reproduction is one of the seven characteristics. C and D point the other way; size (A) is not a characteristic.',
      expFr: 'La reproduction est l’une des sept caractéristiques. C et D vont dans l’autre sens ; la taille (A) n’est pas une caractéristique.',
      expHe: 'רבייה היא אחד משבעת המאפיינים. C ו-D מראים את ההפך; גודל (A) הוא לא מאפיין.',
    },
    {
      id: 'q13b_notliving', label: '13 (b)', chip: '13b', type: 'mcq', marks: 1, passageId: 'cold',
      title: '13 (b) Choose **one** piece of information that suggests that the cold virus is **not** a living thing.',
      titleFr: '13 (b) Choisis **une** information qui laisse penser que le virus du rhume n’est **pas** un être vivant.',
      titleHe: '13 (ב) בחרו פרט מידע **אחד** שמרמז שנגיף ההצטננות **אינו** יצור חי.',
      options: [
        { val: 'A', text: 'A. It reproduces to produce more viruses.', textFr: 'A. Il se reproduit pour produire d’autres virus.', textHe: 'A. הוא מתרבה ויוצר עוד נגיפים.' },
        { val: 'B', text: 'B. It enters cells in the nose.', textFr: 'B. Il entre dans les cellules du nez.', textHe: 'B. הוא נכנס לתאים באף.' },
        { val: 'C', text: 'C. It makes you feel ill.', textFr: 'C. Il te rend malade.', textHe: 'C. הוא גורם לך להרגיש חולה.' },
        { val: 'D', text: 'D. It is not made of cells.', textFr: 'D. Il n’est pas fait de cellules.', textHe: 'D. הוא לא בנוי מתאים.' },
      ],
      correct: 'D',
      expEn: 'Every living thing is made of cells. "It cannot move itself" also scores. "It is very small" does not: size is not a characteristic.',
      expFr: 'Tout être vivant est fait de cellules. « Il ne peut pas se déplacer seul » compte aussi. « Il est très petit », non : la taille n’est pas une caractéristique.',
      expHe: 'כל יצור חי בנוי מתאים. גם "הוא לא יכול לזוז בעצמו" נותן נקודה. "הוא קטן מאוד" לא: גודל הוא לא מאפיין.',
    },

    // 14 ── the mule [2] (Unit 4.3) ───────────────────────────────────────────────
    {
      id: 'q14a_ticks', label: '14', chip: '14a', type: 'dnd', marks: 1,
      title: '14. Donkeys breed and produce young donkeys. Horses breed and produce young horses. A male donkey and a female horse breed and produce a mule. Mules breed but do **not** produce offspring. Which of the animals are **species**? Put every species in the box.',
      titleFr: '14. Les ânes se reproduisent et ont des ânons. Les chevaux se reproduisent et ont des poulains. Un âne mâle et une jument se reproduisent et ont une mule. Les mules se reproduisent mais n’ont **pas** de petits. Lesquels de ces animaux sont des **espèces** ? Mets chaque espèce dans la case.',
      titleHe: '14. חמורים מתרבים ומולידים חמורים צעירים. סוסים מתרבים ומולידים סוסים צעירים. חמור זכר וסוסה מתרבים ומולידים פרד. פרדים מתרבים אבל **לא** מולידים צאצאים. אילו מבעלי החיים הם **מינים**? שימו כל מין בתיבה.',
      bank: [
        { id: 'a1', val: 'donkey', text: 'donkey', textFr: 'âne', textHe: 'חמור' },
        { id: 'a2', val: 'horse', text: 'horse', textFr: 'cheval', textHe: 'סוס' },
        { id: 'a3', val: 'mule', text: 'mule', textFr: 'mule', textHe: 'פרד' },
      ],
      targets: [{ id: 'species', title: 'Species', titleFr: 'Espèces', titleHe: 'מינים' }],
      correctSets: { species: ['donkey', 'horse'] },
      expEn: 'Donkey and horse: each breeds and has young that can breed. The mule cannot have young, so it is not a species.',
      expFr: 'L’âne et le cheval : chacun se reproduit et a des petits qui peuvent se reproduire. La mule ne peut pas avoir de petits, donc ce n’est pas une espèce.',
      expHe: 'חמור וסוס: כל אחד מתרבה ומוליד צאצאים שיכולים להתרבות. הפרד לא יכול להוליד צאצאים, אז הוא לא מין.',
    },
    {
      id: 'q14b_explain', label: '14', chip: '14b', type: 'mcq', marks: 1,
      title: '14. Explain your answer.',
      titleFr: '14. Explique ta réponse.',
      titleHe: '14. הסבירו את התשובה שלכם.',
      options: [
        { val: 'A', text: 'A. The mule is bigger than a donkey.', textFr: 'A. La mule est plus grande qu’un âne.', textHe: 'A. הפרד גדול יותר מחמור.' },
        { val: 'B', text: 'B. A species produces fertile offspring; the mule cannot produce offspring.', textFr: 'B. Une espèce a des petits féconds ; la mule ne peut pas avoir de petits.', textHe: 'B. מין מוליד צאצאים פוריים; הפרד לא יכול להוליד צאצאים.' },
        { val: 'C', text: 'C. A donkey and a horse can breed together.', textFr: 'C. Un âne et un cheval peuvent se reproduire ensemble.', textHe: 'C. חמור וסוס יכולים להתרבות יחד.' },
        { val: 'D', text: 'D. The mule has two parents.', textFr: 'D. La mule a deux parents.', textHe: 'D. לפרד יש שני הורים.' },
      ],
      correct: 'B',
      expEn: 'Fertile offspring is the test. A donkey and a horse **can** breed (C), but their young cannot: so they are two species, and the mule is neither.',
      expFr: 'Des petits féconds : c’est le critère. Un âne et un cheval **peuvent** se reproduire (C), mais leur petit ne peut pas : ce sont donc deux espèces, et la mule n’en est aucune.',
      expHe: 'צאצאים פוריים זה המבחן. חמור וסוס **יכולים** להתרבות (C), אבל הצאצא שלהם לא יכול: אז הם שני מינים, והפרד לא שייך לאף אחד מהם.',
    },

    // 15 ── the splash [3] (Units 3.6, 3.7) ───────────────────────────────────────
    {
      id: 'q15a_splash', label: '15 (a)', chip: '15a', type: 'inline', marks: 2, textDirHe: 'rtl',
      title: '15. During an activity there are changes in energy. Mr Bowen climbs up the steps, walks along the platform and jumps into the water.\n(a) Complete the sentence to describe the changes in energy. Choose from the list.',
      titleFr: '15. Pendant une activité, il y a des changements d’énergie. M. Bowen monte les marches, marche sur la plateforme et saute dans l’eau.\n(a) Complète la phrase pour décrire les changements d’énergie. Choisis dans la liste.',
      titleHe: '15. במהלך פעילות יש שינויים באנרגיה. מר בואן עולה במדרגות, הולך לאורך הבמה וקופץ למים.\n(א) השלימו את המשפט כדי לתאר את השינויים באנרגיה. בחרו מהרשימה.',
      ...svg3(pool),
      textParts: ['When Mr Bowen makes a splash in the water, some of his energy is changed into ', ' energy and some into ', ' energy.'],
      textPartsFr: ['Quand M. Bowen fait un plouf dans l’eau, une partie de son énergie devient de l’énergie ', ' et une partie de l’énergie ', '.'],
      textPartsHe: ['כשמר בואן עושה התזה במים, חלק מהאנרגיה שלו משתנה לאנרגיה ', ' וחלק לאנרגיה ', '.'],
      blanks: Object.fromEntries(['1', '2'].map((k) => [k, {
        correct: k === '1' ? 'thermal' : 'sound', oneOf: ['thermal', 'sound'],
        options: [{ val: 'chemical', text: 'chemical' }, { val: 'electrical', text: 'electrical' }, { val: 'sound', text: 'sound' }, { val: 'thermal', text: 'thermal' }],
        optionsFr: [{ val: 'chemical', text: 'chimique' }, { val: 'electrical', text: 'électrique' }, { val: 'sound', text: 'sonore' }, { val: 'thermal', text: 'thermique' }],
        optionsHe: [{ val: 'chemical', text: 'כימית' }, { val: 'electrical', text: 'חשמלית' }, { val: 'sound', text: 'של קול' }, { val: 'thermal', text: 'תרמית' }],
      }])),
      // Thermal and sound, in either order, 1 each.
      mark: (a) => new Set([a?.['1'], a?.['2']].filter((v) => v === 'thermal' || v === 'sound')).size,
      expEn: 'Thermal and sound, in either order: the splash is loud, and the water and air warm up a tiny bit.',
      expFr: 'Thermique et sonore, dans n’importe quel ordre : le plouf fait du bruit, et l’eau et l’air se réchauffent un tout petit peu.',
      expHe: 'תרמית ושל קול, בכל סדר: ההתזה רועשת, והמים והאוויר מתחממים טיפה.',
    },
    {
      id: 'q15b_dissipate', label: '15 (b)', chip: '15b', type: 'mcq', marks: 1,
      title: '15 (b) Energy dissipates during an activity. What does this mean?',
      titleFr: '15 (b) L’énergie se dissipe pendant une activité. Qu’est-ce que cela veut dire ?',
      titleHe: '15 (ב) אנרגיה מתבזבזת במהלך פעילות. מה זה אומר?',
      options: [
        { val: 'A', text: 'A. Energy is destroyed.', textFr: 'A. L’énergie est détruite.', textHe: 'A. אנרגיה נהרסת.' },
        { val: 'B', text: 'B. Energy is made.', textFr: 'B. De l’énergie est fabriquée.', textHe: 'B. נוצרת אנרגיה.' },
        { val: 'C', text: 'C. Energy spreads out and is transferred to less useful forms.', textFr: 'C. L’énergie se disperse et passe à des formes moins utiles.', textHe: 'C. אנרגיה מתפזרת ועוברת לצורות פחות שימושיות.' },
        { val: 'D', text: 'D. Energy is stored in Mr Bowen.', textFr: 'D. L’énergie est stockée dans M. Bowen.', textHe: 'D. אנרגיה נאגרת במר בואן.' },
      ],
      correct: 'C',
      expEn: 'Dissipated energy spreads out, mostly as thermal energy in the surroundings, where it is no longer useful. It is not destroyed.',
      expFr: 'L’énergie dissipée se disperse, surtout en énergie thermique dans l’environnement, où elle n’est plus utile. Elle n’est pas détruite.',
      expHe: 'אנרגיה שמתבזבזת מתפזרת, בעיקר כאנרגיה תרמית בסביבה, שם היא כבר לא שימושית. היא לא נהרסת.',
    },

    // 16 ── a key question [1] (Unit 4.5) ─────────────────────────────────────────
    {
      id: 'q16_snake', label: '16', chip: '16', type: 'mcq', marks: 1,
      title: '16. Mr Bowen is writing a key to identify several species of snake. The drawings show two of the snake species in his key. Choose a question Mr Bowen could put into the key that distinguishes between these two snake species.',
      titleFr: '16. M. Bowen écrit une clé pour identifier plusieurs espèces de serpents. Les dessins montrent deux des espèces de sa clé. Choisis une question que M. Bowen pourrait mettre dans la clé pour distinguer ces deux espèces.',
      titleHe: '16. מר בואן כותב מפתח לזיהוי כמה מינים של נחשים. בציורים יש שניים ממיני הנחשים שבמפתח שלו. בחרו שאלה שמר בואן יכול לשים במפתח כדי להבחין בין שני המינים האלה.',
      ...svg3(snakes),
      options: [
        { val: 'A', text: 'A. Is it darker?', textFr: 'A. Est-il plus foncé ?', textHe: 'A. האם הוא כהה יותר?' },
        { val: 'B', text: 'B. Is it a rattlesnake?', textFr: 'B. Est-ce un crotale ?', textHe: 'B. האם הוא עכסן?' },
        { val: 'C', text: 'C. Does it have dark bands across its body?', textFr: 'C. A-t-il des bandes foncées en travers du corps ?', textHe: 'C. האם יש לו פסים כהים לרוחב הגוף?' },
        { val: 'D', text: 'D. Is it dangerous?', textFr: 'D. Est-il dangereux ?', textHe: 'D. האם הוא מסוכן?' },
      ],
      correct: 'C',
      expEn: 'A good key question gets the same answer from everyone and splits the two: bands, yes or no. "Darker" compares (darker than what?); both are rattlesnakes.',
      expFr: 'Une bonne question de clé a la même réponse pour tout le monde et sépare les deux : des bandes, oui ou non. « Plus foncé » compare (plus foncé que quoi ?) ; les deux sont des crotales.',
      expHe: 'שאלה טובה במפתח מקבלת את אותה תשובה מכולם ומפרידה בין השניים: פסים, כן או לא. "כהה יותר" משווה (יותר ממה?); שניהם עכסנים.',
    },

    // 17 ── element X [4] (Units 5.1, 5.2) ────────────────────────────────────────
    {
      id: 'q17a_metal', label: '17 (a)', chip: '17a', type: 'dnd', marks: 2,
      title: '17. Mr Bowen investigates the properties of metals and non-metals. He looks at some data about element **X**.\n(a) Mr Bowen makes this hypothesis: "Element X is a metal because it has the properties of a metal." Choose **two** pieces of evidence that support this hypothesis.',
      titleFr: '17. M. Bowen étudie les propriétés des métaux et des non-métaux. Il regarde des données sur l’élément **X**.\n(a) M. Bowen fait cette hypothèse : « L’élément X est un métal parce qu’il a les propriétés d’un métal. » Choisis **deux** preuves qui soutiennent cette hypothèse.',
      titleHe: '17. מר בואן חוקר את התכונות של מתכות ואל-מתכות. הוא מסתכל על נתונים על יסוד **X**.\n(א) מר בואן מעלה את ההשערה: "יסוד X הוא מתכת כי יש לו התכונות של מתכת." בחרו **שתי** ראיות שתומכות בהשערה הזאת.',
      ...svg3(elementX),
      bank: ELEMENT_BANK(),
      targets: [{ id: 'metal', title: 'Evidence it is a metal (2)', titleFr: 'Preuves que c’est un métal (2)', titleHe: 'ראיות שזו מתכת (2)', cap: 2 }],
      correctSets: { metal: ['conductivity', 'melting'] },
      mark: (a) => placedOk(a, 'metal', ['conductivity', 'melting'], 2),
      expEn: 'Good electrical conductivity and a high melting point: properties of a metal. "Solid" does not help: most non-metals the class met are solid too.',
      expFr: 'Bonne conductivité électrique et point de fusion élevé : des propriétés d’un métal. « Solide » n’aide pas : la plupart des non-métaux vus en classe sont solides aussi.',
      expHe: 'מוליכות חשמלית טובה ונקודת התכה גבוהה: תכונות של מתכת. "מוצק" לא עוזר: רוב האל-מתכות שלמדנו מוצקות גם הן.',
    },
    {
      id: 'q17b_nonmetal', label: '17 (b)', chip: '17b', type: 'dnd', marks: 2,
      title: '17 (b) Mr Bowen makes another hypothesis: "Element X is a non-metal because it has the properties of a non-metal." Choose **two** pieces of evidence that support this hypothesis.',
      titleFr: '17 (b) M. Bowen fait une autre hypothèse : « L’élément X est un non-métal parce qu’il a les propriétés d’un non-métal. » Choisis **deux** preuves qui soutiennent cette hypothèse.',
      titleHe: '17 (ב) מר בואן מעלה השערה נוספת: "יסוד X הוא אל-מתכת כי יש לו התכונות של אל-מתכת." בחרו **שתי** ראיות שתומכות בהשערה הזאת.',
      ...svg3(elementX),
      bank: ELEMENT_BANK(),
      targets: [{ id: 'nonmetal', title: 'Evidence it is a non-metal (2)', titleFr: 'Preuves que c’est un non-métal (2)', titleHe: 'ראיות שזו אל-מתכת (2)', cap: 2 }],
      correctSets: { nonmetal: ['appearance', 'ductility', 'malleability', 'density'] },
      mark: (a) => placedOk(a, 'nonmetal', ['appearance', 'ductility', 'malleability', 'density'], 2),
      expEn: 'Any two of: dull, brittle, poor ductility, low density. A metal is shiny and bends; X does neither.',
      expFr: 'Deux parmi : terne, cassant, faible ductilité, faible masse volumique. Un métal brille et se plie ; X ne fait ni l’un ni l’autre.',
      expHe: 'שתיים מתוך: עמום, שביר, משיכוּת גרועה, צפיפות נמוכה. מתכת מבריקה ומתכופפת; X לא עושה אף אחד מהם.',
    },

    // 18 ── orbit [1] (Unit 3.3) ─────────────────────────────────────────────────
    {
      id: 'q18_orbit', label: '18', chip: '18', type: 'fill_blank', marks: 1, textDirHe: 'rtl',
      title: '18. The Earth and the Moon are held in orbit in the Solar System. Name the force that holds the Earth in orbit around the Sun.',
      titleFr: '18. La Terre et la Lune sont maintenues en orbite dans le système solaire. Nomme la force qui maintient la Terre en orbite autour du Soleil.',
      titleHe: '18. כדור הארץ והירח מוחזקים במסלול במערכת השמש. כתבו את שם הכוח שמחזיק את כדור הארץ במסלול סביב השמש.',
      textParts: ['', ''],
      blanks: {
        1: {
          correct: 'gravity', fuzzy: true,
          ...ACC(['gravitational force', 'gravitational', 'force of gravity', 'the force of gravity', 'gravitational pull', 'gravity force', 'the gravitational force'],
            ['gravité', 'gravite', 'gravitation', 'la gravité', 'force gravitationnelle', 'attraction gravitationnelle', 'pesanteur'],
            ['כוח המשיכה', 'כוח משיכה', 'כבידה', 'גרביטציה', 'כוח הכבידה']),
        },
      },
      expEn: 'Gravity: the Sun’s pull on the Earth. Air resistance or magnetism is 0.',
      expFr: 'La gravité : l’attraction du Soleil sur la Terre. Résistance de l’air ou magnétisme : 0.',
      expHe: 'כוח המשיכה: המשיכה של השמש את כדור הארץ. התנגדות אוויר או מגנטיות: 0.',
    },
  ],
}

/** Element X's eight rows as cards to drag (17 (a) and (b)). */
function ELEMENT_BANK() {
  const rows = [
    ['appearance', 'appearance: dull', 'aspect : terne', 'מראה: עמום'],
    ['density', 'density: low', 'masse volumique : faible', 'צפיפות: נמוכה'],
    ['ductility', 'ductility: poor', 'ductilité : faible', 'משיכוּת לחוטים: גרועה'],
    ['conductivity', 'electrical conductivity: good', 'conductivité électrique : bonne', 'מוליכות חשמלית: טובה'],
    ['malleability', 'malleability: brittle', 'malléabilité : cassant', 'ריקוּעוּת: שביר'],
    ['melting', 'melting point: high', 'point de fusion : élevé', 'נקודת התכה: גבוהה'],
    ['solubility', 'solubility in water: insoluble', 'solubilité dans l’eau : insoluble', 'מסיסות במים: לא מסיס'],
    ['state', 'state at room temperature: solid', 'état à température ambiante : solide', 'מצב צבירה בטמפרטורת החדר: מוצק'],
  ]
  return rows.map(([val, text, textFr, textHe], i) => ({ id: `x${i + 1}`, val, text, textFr, textHe }))
}
