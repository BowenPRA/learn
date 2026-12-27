// Science 6.2's quiz: eight questions, about five minutes (ten are given). None of them is in the
// lesson or in Find It in the Dark: each puts one idea in a new place. Three are answered on a
// picture or a sound (`own`, QuizViews.jsx), one is typed, one is sorted, three are chosen.
//   1 what an echo is · 2 which place, by ear · 3 which surface · 4 there and back, typed
//   5 a shorter time is nearer · 6 stop it or keep it · 7 how sonar works, in order of time · 8 no air
import moon from '../../../../../classroom/content/y7-science/U06_2/images/moon.jpg'
import { NearerFish, WhichPlace, WhichSurface } from './QuizViews.jsx'

export const assessment = {
  timeLimit: 600,
  french: true,
  passages: [],
  questions: [
    {
      id: 'q1_well', type: 'mcq',
      title: 'You say “Hello!” into a deep, empty well. A moment later you hear “Hello!” again. Why?',
      titleFr: 'Tu dis « Bonjour ! » dans un puits profond et vide. Un instant après, tu entends encore « Bonjour ! ». Pourquoi ?',
      titleHe: 'אומרים "שלום!" לתוך באר עמוקה וריקה. רגע אחר כך שומעים שוב "שלום!". למה?',
      options: [
        { val: 'A', text: 'A. The air in the well keeps your voice and lets it go later.', textFr: 'A. L’air du puits garde ta voix et la rend plus tard.', textHe: 'A. האוויר בבאר שומר את הקול ומשחרר אותו אחר כך.' },
        { val: 'B', text: 'B. The sound is reflected from the bottom of the well.', textFr: 'B. Le son est réfléchi par le fond du puits.', textHe: 'B. הקול מוחזר מתחתית הבאר.' },
        { val: 'C', text: 'C. Your voice goes round and round in your ears.', textFr: 'C. Ta voix tourne dans tes oreilles.', textHe: 'C. הקול מסתובב בתוך האוזניים.' },
        { val: 'D', text: 'D. There is a vacuum in the well.', textFr: 'D. Il y a le vide dans le puits.', textHe: 'D. יש ריק בבאר.' },
      ],
      correct: 'B',
      expEn: 'The sound goes down, hits the hard bottom and comes back up. A reflected sound is an echo.',
      expFr: 'Le son descend, touche le fond dur et remonte. Un son réfléchi est un écho.',
      expHe: 'הקול יורד, פוגע בתחתית הקשה וחוזר למעלה. קול מוחזר הוא הד.',
    },
    {
      id: 'q2_listen', type: 'own', View: WhichPlace, right: (a) => a === 'tunnel',
      title: 'Listen to the bird. Where is it?',
      titleFr: 'Écoute l’oiseau. Où est-il ?',
      titleHe: 'הקשיבו לציפור. איפה היא?',
      expEn: 'The sound goes on for a long time after the bird stops. The hard walls of the tunnel reflect it again and again. Beds, carpets and soft seats stop echoes.',
      expFr: 'Le son continue longtemps après l’arrêt de l’oiseau. Les murs durs du tunnel le réfléchissent encore et encore. Les lits, les tapis et les fauteuils mous arrêtent les échos.',
      expHe: 'הקול נמשך זמן רב אחרי שהציפור מפסיקה. הקירות הקשים של המנהרה מחזירים אותו שוב ושוב. מיטות, שטיחים ומושבים רכים עוצרים הדים.',
    },
    {
      id: 'q3_surface', type: 'own', View: WhichSurface, right: (a) => a === 'concrete',
      title: 'You clap in front of each of these. Which one gives the loudest echo?',
      titleFr: 'Tu tapes dans tes mains devant chaque surface. Laquelle donne l’écho le plus fort ?',
      titleHe: 'מוחאים כף מול כל אחד מאלה. מי נותן את ההד החזק ביותר?',
      expEn: 'Concrete is hard, and this wall is large, smooth and flat. The other three are soft.',
      expFr: 'Le béton est dur, et ce mur est grand, lisse et plat. Les trois autres sont mous.',
      expHe: 'בטון הוא קשה, והקיר הזה גדול, חלק ושטוח. שלושת האחרים רכים.',
    },
    {
      id: 'q4_depth', type: 'fill_blank',
      title: 'In water, sound goes 1500 metres in 1 second. A ship sends a ping to the sea floor. The echo comes back after 2 seconds. How deep is the sea?',
      titleFr: 'Dans l’eau, le son fait 1500 mètres en 1 seconde. Un bateau envoie un « ping » vers le fond. L’écho revient après 2 secondes. Quelle est la profondeur ?',
      titleHe: 'במים הקול עובר 1500 מטר בשנייה אחת. אונייה שולחת פינג לקרקעית הים. ההד חוזר אחרי 2 שניות. מה עומק הים?',
      textParts: ['', ' metres'], textPartsFr: ['', ' mètres'], textPartsHe: ['', ' מטרים'],
      blanks: { 1: { correct: '1500', accept: ['1,500', '1 500', '1.500', '1500 m', '1500m'] } },
      expEn: 'In 2 seconds the sound goes 3000 metres, but that is there and back. Take half: the sea is 1500 metres deep.',
      expFr: 'En 2 secondes, le son fait 3000 mètres, mais c’est l’aller et le retour. Prends la moitié : la mer a 1500 mètres de profondeur.',
      expHe: 'ב-2 שניות הקול עובר 3000 מטר, אבל זה הלוך וחזור. קחו חצי: עומק הים 1500 מטר.',
    },
    {
      id: 'q5_fish', type: 'own', View: NearerFish, right: (a) => a === 'B',
      title: 'Two fishing boats find fish with echoes. Which boat is nearer to its fish?',
      titleFr: 'Deux bateaux de pêche trouvent des poissons grâce aux échos. Quel bateau est le plus près de ses poissons ?',
      titleHe: 'שתי סירות דיג מוצאות דגים בעזרת הדים. איזו סירה קרובה יותר לדגים שלה?',
      expEn: 'Boat B: 0.04 s is the shorter time, so the sound went a shorter way there and back.',
      expFr: 'Le bateau B : 0,04 s est le temps le plus court, donc le son a fait un trajet plus court, aller et retour.',
      expHe: 'סירה B: הזמן 0.04 s קצר יותר, ולכן הקול עבר דרך קצרה יותר, הלוך וחזור.',
    },
    {
      id: 'q6_sort', type: 'dnd',
      title: 'Is the echo useful here, or unwanted (we do not want it)? Sort them.',
      titleFr: 'Ici, l’écho est-il utile ou indésirable (on n’en veut pas) ? Trie.',
      titleHe: 'כאן ההד שימושי, או לא רצוי? מיינו.',
      bank: [
        { id: 'theatre', val: 'theatre', text: 'people listen to a play in a theatre', textFr: 'des gens écoutent une pièce au théâtre', textHe: 'אנשים מקשיבים להצגה בתיאטרון' },
        { id: 'dolphin', val: 'dolphin', text: 'a dolphin looks for fish in dark water', textFr: 'un dauphin cherche des poissons dans l’eau sombre', textHe: 'דולפין מחפש דגים במים חשוכים' },
        { id: 'doctor', val: 'doctor', text: 'a doctor looks at a baby before it is born', textFr: 'un médecin regarde un bébé avant sa naissance', textHe: 'רופאה מסתכלת על תינוק לפני שנולד' },
        { id: 'podcast', val: 'podcast', text: 'you record a podcast in an empty room', textFr: 'tu enregistres un podcast dans une salle vide', textHe: 'מקליטים פודקאסט בחדר ריק' },
        { id: 'fishing', val: 'fishing', text: 'a boat looks for the bottom of the sea', textFr: 'un bateau cherche le fond de la mer', textHe: 'סירה מחפשת את קרקעית הים' },
      ],
      targets: [
        { id: 'useful', title: 'Useful', titleFr: 'Utile', titleHe: 'שימושי' },
        { id: 'unwanted', title: 'Unwanted', titleFr: 'Indésirable', titleHe: 'לא רצוי' },
      ],
      correctSets: { useful: ['dolphin', 'doctor', 'fishing'], unwanted: ['theatre', 'podcast'] },
      expEn: 'Dolphins, doctors and boats use echoes to find things. In a theatre or a recording, echoes mix with the words, so soft surfaces are used to stop them.',
      expFr: 'Les dauphins, les médecins et les bateaux utilisent les échos pour trouver des choses. Au théâtre ou dans un enregistrement, les échos se mélangent aux mots : on les arrête avec des surfaces molles.',
      expHe: 'דולפינים, רופאים וסירות משתמשים בהדים כדי למצוא דברים. בתיאטרון או בהקלטה ההדים מתערבבים עם המילים, ולכן עוצרים אותם במשטחים רכים.',
    },
    {
      id: 'q7_walk', type: 'mcq',
      title: 'You clap at a big wall and hear the echo. You walk nearer to the wall and clap again. What changes?',
      titleFr: 'Tu tapes dans tes mains devant un grand mur et tu entends l’écho. Tu t’approches du mur et tu recommences. Qu’est-ce qui change ?',
      titleHe: 'מוחאים כף מול קיר גדול ושומעים את ההד. מתקרבים לקיר ומוחאים שוב. מה משתנה?',
      options: [
        { val: 'A', text: 'A. The echo comes back sooner.', textFr: 'A. L’écho revient plus tôt.', textHe: 'A. ההד חוזר מוקדם יותר.' },
        { val: 'B', text: 'B. The echo comes back later.', textFr: 'B. L’écho revient plus tard.', textHe: 'B. ההד חוזר מאוחר יותר.' },
        { val: 'C', text: 'C. The wall becomes smoother.', textFr: 'C. Le mur devient plus lisse.', textHe: 'C. הקיר נעשה חלק יותר.' },
        { val: 'D', text: 'D. Sound travels faster near a wall.', textFr: 'D. Le son va plus vite près d’un mur.', textHe: 'D. הקול נע מהר יותר ליד קיר.' },
      ],
      correct: 'A',
      expEn: 'The sound has a shorter way to go, there and back, at the same speed. So it takes less time.',
      expFr: 'Le son a un trajet plus court, aller et retour, à la même vitesse. Il met donc moins de temps.',
      expHe: 'לקול יש דרך קצרה יותר, הלוך וחזור, באותה מהירות. לכן זה לוקח פחות זמן.',
    },
    {
      id: 'q8_moon', type: 'mcq', image: moon,
      title: 'An astronaut stands in front of a huge, smooth, flat rock on the Moon and claps. Is there an echo?',
      titleFr: 'Sur la Lune, un astronaute se tient devant un énorme rocher lisse et plat, et tape dans ses mains. Y a-t-il un écho ?',
      titleHe: 'אסטרונאוט עומד על הירח מול סלע ענק, חלק ושטוח, ומוחא כף. האם יש הד?',
      options: [
        { val: 'A', text: 'A. Yes: the rock is large, hard, smooth and flat.', textFr: 'A. Oui : le rocher est grand, dur, lisse et plat.', textHe: 'A. כן: הסלע גדול, קשה, חלק ושטוח.' },
        { val: 'B', text: 'B. Yes, but it comes back very slowly.', textFr: 'B. Oui, mais il revient très lentement.', textHe: 'B. כן, אבל הוא חוזר לאט מאוד.' },
        { val: 'C', text: 'C. No: there is no air, so there is no sound to reflect.', textFr: 'C. Non : il n’y a pas d’air, donc pas de son à réfléchir.', textHe: 'C. לא: אין אוויר, ולכן אין קול שיוחזר.' },
        { val: 'D', text: 'D. No: rock never reflects sound.', textFr: 'D. Non : la roche ne réfléchit jamais le son.', textHe: 'D. לא: סלע אף פעם לא מחזיר קול.' },
      ],
      correct: 'C',
      expEn: 'It is a very good surface for an echo, but sound needs particles to travel through, and the Moon has no air.',
      expFr: 'C’est une très bonne surface pour un écho, mais le son a besoin de particules pour voyager, et la Lune n’a pas d’air.',
      expHe: 'זה משטח מצוין להד, אבל קול צריך חלקיקים כדי לעבור דרכם, ולירח אין אוויר.',
    },
  ],
}
