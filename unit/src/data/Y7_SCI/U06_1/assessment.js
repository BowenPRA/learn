// Science 6.1's quiz: eight questions, about five minutes (ten are given). None of them is in the
// lesson or in Fix the Film: each puts one idea in a new place. Three are answered on a picture
// or a sound (`own`, QuizViews.jsx), one is typed, one is sorted, three are chosen.
//   1 what vibrates · 2 how a particle moves · 3 pitch, by ear · 4 loud and high, as a wave
//   5 the speed of sound · 6 what sound goes through · 7 why helmets work · 8 what travels
import moon from '../../../../../classroom/content/y7-science/U06_1/images/moon.jpg'
import { ShapeIt, WhichMove, WhichPair } from './QuizViews.jsx'
import { isLouderAndHigher } from '../../../utils/soundMarks.js'

export const assessment = {
  timeLimit: 600,
  french: true,
  passages: [],
  questions: [
    {
      id: 'q1_rice', type: 'mcq',
      title: 'You put some rice on a drum and hit it. The rice jumps up. Why?',
      titleFr: 'Tu mets du riz sur un tambour et tu frappes. Le riz saute. Pourquoi ?',
      titleHe: 'שמים אורז על תוף ומכים בו. האורז קופץ. למה?',
      options: [
        { val: 'A', text: 'A. The skin of the drum is vibrating.', textFr: 'A. La peau du tambour vibre.', textHe: 'A. העור של התוף רוטט.' },
        { val: 'B', text: 'B. The rice is making the sound.', textFr: 'B. C’est le riz qui fait le son.', textHe: 'B. האורז הוא שעושה את הקול.' },
        { val: 'C', text: 'C. The air above the drum is a vacuum.', textFr: 'C. Au-dessus du tambour, il y a le vide.', textHe: 'C. מעל התוף יש ריק.' },
        { val: 'D', text: 'D. The drum is getting hot.', textFr: 'D. Le tambour chauffe.', textHe: 'D. התוף מתחמם.' },
      ],
      correct: 'A',
      expEn: 'The skin moves backwards and forwards very quickly and throws the rice up. The same vibration makes the sound.',
      expFr: 'La peau bouge d’avant en arrière très vite et fait sauter le riz. C’est la même vibration qui fait le son.',
      expHe: 'העור זז קדימה ואחורה מהר מאוד ומקפיץ את האורז. אותו רטט עושה את הקול.',
    },
    {
      id: 'q2_particle', type: 'own', View: WhichMove, right: (a) => a === 'along',
      title: 'The bell is ringing. How does the air particle P move?',
      titleFr: 'La cloche sonne. Comment bouge la particule d’air P ?',
      titleHe: 'הפעמון מצלצל. איך זז חלקיק האוויר P?',
      expEn: 'It goes backwards and forwards along the same line as the sound, and stays near its place. Only the push goes on to the ear.',
      expFr: 'Elle va d’avant en arrière, sur la même ligne que le son, et reste près de sa place. Seule la poussée continue jusqu’à l’oreille.',
      expHe: 'הוא זז קדימה ואחורה על אותו קו כמו הקול, ונשאר קרוב למקום שלו. רק הדחיפה ממשיכה עד האוזן.',
    },
    {
      id: 'q3_listen', type: 'own', View: WhichPair, right: (a) => a === 'lower',
      title: 'Listen to two notes, one after the other. Which picture shows them?',
      titleFr: 'Écoute deux notes, l’une après l’autre. Quelle image les montre ?',
      titleHe: 'הקשיבו לשני צלילים, אחד אחרי השני. איזו תמונה מראה אותם?',
      expEn: 'The second note is lower and just as loud: fewer waves, the same height.',
      expFr: 'La deuxième note est plus grave et aussi forte : moins d’ondes, mais aussi hautes.',
      expHe: 'הצליל השני נמוך יותר ובאותה עוצמה: פחות גלים, באותו גובה.',
    },
    {
      id: 'q4_shape', type: 'own', View: ShapeIt, right: isLouderAndHigher,
      title: 'The blue wave is a quiet, low hum. Shape the wave of a scream: louder and higher.',
      titleFr: 'L’onde bleue est un bourdonnement faible et grave. Dessine l’onde d’un cri : plus fort et plus aigu.',
      titleHe: 'הגל הכחול הוא זמזום שקט ונמוך. עצבו את הגל של צרחה: חזקה יותר וגבוהה יותר.',
      expEn: 'Louder: a taller wave (a bigger amplitude). Higher: more waves in the same time.',
      expFr: 'Plus fort : une onde plus haute (une plus grande amplitude). Plus aigu : plus d’ondes dans le même temps.',
      expHe: 'חזק יותר: גל גבוה יותר (משרעת גדולה יותר). גבוה יותר: יותר גלים באותו זמן.',
    },
    {
      id: 'q5_firework', type: 'fill_blank',
      title: 'You see a firework burst. The bang comes 5 seconds later. Sound goes 343 metres every second. How far away is the firework?',
      titleFr: 'Tu vois un feu d’artifice éclater. Le bruit arrive 5 secondes après. Le son parcourt 343 mètres chaque seconde. À quelle distance est-il ?',
      titleHe: 'רואים זיקוק מתפוצץ. הבום מגיע אחרי 5 שניות. הקול עובר 343 מטר בכל שנייה. כמה רחוק הזיקוק?',
      textParts: ['', ' metres'], textPartsFr: ['', ' mètres'], textPartsHe: ['', ' מטרים'],
      blanks: { 1: { correct: '1715', accept: ['1,715', '1 715', '1.715', '1715 m', '1715m'] } },
      expEn: '5 × 343 = 1715 metres. You see the light almost at once; the sound needs 5 seconds.',
      expFr: '5 × 343 = 1715 mètres. On voit la lumière presque tout de suite ; le son met 5 secondes.',
      expHe: '1715 = 343 × 5 מטרים. את האור רואים כמעט מיד; הקול צריך 5 שניות.',
    },
    {
      id: 'q6_through', type: 'dnd',
      title: 'What can sound travel through? Sort them.',
      titleFr: 'Qu’est-ce que le son peut traverser ? Trie-les.',
      titleHe: 'דרך מה קול יכול לעבור? מיינו.',
      bank: [
        { id: 'rail', val: 'rail', text: 'a steel rail', textFr: 'un rail en acier', textHe: 'פס רכבת מפלדה' },
        { id: 'space', val: 'space', text: 'the space between Earth and the Moon', textFr: 'l’espace entre la Terre et la Lune', textHe: 'החלל בין כדור הארץ לירח' },
        { id: 'pool', val: 'pool', text: 'water in a pool', textFr: 'l’eau d’une piscine', textHe: 'מים בבריכה' },
        { id: 'balloon', val: 'balloon', text: 'the air in a balloon', textFr: 'l’air d’un ballon', textHe: 'האוויר בבלון' },
        { id: 'jar', val: 'jar', text: 'a jar with all the air pumped out', textFr: 'un bocal dont on a pompé tout l’air', textHe: 'צנצנת ששאבו ממנה את כל האוויר' },
      ],
      targets: [
        { id: 'yes', title: 'Sound goes through', titleFr: 'Le son passe', titleHe: 'הקול עובר' },
        { id: 'no', title: 'Sound cannot go through', titleFr: 'Le son ne passe pas', titleHe: 'הקול לא עובר' },
      ],
      correctSets: { yes: ['rail', 'pool', 'balloon'], no: ['space', 'jar'] },
      expEn: 'Steel, water and air have particles that pass the push on. Space and the empty jar are vacuums: no particles, no sound.',
      expFr: 'L’acier, l’eau et l’air ont des particules qui passent la poussée. L’espace et le bocal sans air, c’est le vide : pas de particules, pas de son.',
      expHe: 'לפלדה, למים ולאוויר יש חלקיקים שמעבירים את הדחיפה. החלל והצנצנת הריקה הם ריק: אין חלקיקים, אין קול.',
    },
    {
      id: 'q7_helmets', type: 'mcq', image: moon,
      title: 'On the Moon two astronauts turn off their radios. They touch their helmets together, and now they can hear each other. Why?',
      titleFr: 'Sur la Lune, deux astronautes éteignent leur radio. Ils collent leurs casques l’un contre l’autre, et maintenant ils s’entendent. Pourquoi ?',
      titleHe: 'על הירח שני אסטרונאוטים מכבים את הרדיו. הם מצמידים את הקסדות זו לזו, ועכשיו הם שומעים אחד את השני. למה?',
      options: [
        { val: 'A', text: 'A. The helmets make air on the Moon.', textFr: 'A. Les casques fabriquent de l’air sur la Lune.', textHe: 'A. הקסדות יוצרות אוויר על הירח.' },
        { val: 'B', text: 'B. The vibration goes through the solid helmets.', textFr: 'B. La vibration traverse les casques, qui sont solides.', textHe: 'B. הרטט עובר דרך הקסדות המוצקות.' },
        { val: 'C', text: 'C. Light carries their voices.', textFr: 'C. La lumière porte leur voix.', textHe: 'C. האור נושא את הקול שלהם.' },
        { val: 'D', text: 'D. A loud voice can cross a vacuum.', textFr: 'D. Une voix forte traverse le vide.', textHe: 'D. קול חזק יכול לעבור בריק.' },
      ],
      correct: 'B',
      expEn: 'There is no air between them, but the helmets are a solid. Where they touch, the particles pass the vibration from one helmet to the other.',
      expFr: 'Il n’y a pas d’air entre eux, mais les casques sont solides. Là où ils se touchent, les particules passent la vibration d’un casque à l’autre.',
      expHe: 'אין ביניהם אוויר, אבל הקסדות הן מוצק. במקום שבו הן נוגעות, החלקיקים מעבירים את הרטט מקסדה לקסדה.',
    },
    {
      id: 'q8_whale', type: 'mcq',
      title: 'A whale sings. A ship 10 km away hears the song. What travelled from the whale to the ship?',
      titleFr: 'Une baleine chante. Un bateau à 10 km entend le chant. Qu’est-ce qui a voyagé de la baleine au bateau ?',
      titleHe: 'לווייתן שר. אונייה במרחק 10 ק"מ שומעת את השיר. מה עבר מהלווייתן אל האונייה?',
      options: [
        { val: 'A', text: 'A. The water that was next to the whale.', textFr: 'A. L’eau qui était à côté de la baleine.', textHe: 'A. המים שהיו ליד הלווייתן.' },
        { val: 'B', text: 'B. Air from the whale.', textFr: 'B. L’air de la baleine.', textHe: 'B. אוויר מהלווייתן.' },
        { val: 'C', text: 'C. A push, passed on from particle to particle.', textFr: 'C. Une poussée, passée de particule en particule.', textHe: 'C. דחיפה שעברה מחלקיק לחלקיק.' },
        { val: 'D', text: 'D. Nothing: sound cannot go through water.', textFr: 'D. Rien : le son ne traverse pas l’eau.', textHe: 'D. כלום: קול לא עובר במים.' },
      ],
      correct: 'C',
      expEn: 'The water stays where it is. Each particle pushes the next one and comes back: that is a sound wave.',
      expFr: 'L’eau reste où elle est. Chaque particule pousse la suivante et revient : c’est une onde sonore.',
      expHe: 'המים נשארים במקום. כל חלקיק דוחף את הבא וחוזר: זה גל קול.',
    },
  ],
}
