// Science 6.3's quiz: eight questions, about five minutes (ten are given). None of them is in the
// lesson or in Move the World: each puts one idea in a new place. Three are answered on a picture
// (`own`, QuizViews.jsx), one is typed, one is sorted, three are chosen.
//   1 the layers in an egg · 2 molten rock · 3 how thick the crust is · 4 a torn page, two clues
//   5 how far a plate moves, typed · 6 the future · 7 no heat, no moving plates · 8 which layer
import river from '../../../../../classroom/content/y7-science/U06_3/images/lava-river.jpg'
import crack from '../../../../../classroom/content/y7-science/U06_3/images/iceland-crack.jpg'
import { Egg, FutureMap, TornPage } from './QuizViews.jsx'

export const assessment = {
  timeLimit: 600,
  french: true,
  passages: [],
  questions: [
    {
      id: 'q1_egg', type: 'own', View: Egg, right: (a) => a === 'white',
      title: 'A boiled egg is a model of the Earth. Which part is like the mantle? Tap it.',
      titleFr: 'Un œuf dur est un modèle de la Terre. Quelle partie est comme le manteau ? Touche-la.',
      titleHe: 'ביצה קשה היא מודל של כדור הארץ. איזה חלק דומה למעטפת? לחצו עליו.',
      expEn: 'The white is the thick layer under the shell, like the mantle. The thin shell is like the crust, and the yolk is like the core.',
      expFr: 'Le blanc est la couche épaisse sous la coquille, comme le manteau. La fine coquille est comme la croûte, et le jaune est comme le noyau.',
      expHe: 'החלבון הוא השכבה העבה שמתחת לקליפה, כמו המעטפת. הקליפה הדקה דומה לקרום, והחלמון דומה לליבה.',
    },
    {
      id: 'q2_river', type: 'mcq', image: river,
      title: 'This river in Hawaii is hotter than 1000 °C. What is it?',
      titleFr: 'Cette rivière à Hawaï est à plus de 1000 °C. Qu’est-ce que c’est ?',
      titleHe: 'הנהר הזה בהוואי חם יותר מ-1000 מעלות. מה הוא?',
      options: [
        { val: 'A', text: 'A. Molten iron from the core', textFr: 'A. Du fer en fusion venu du noyau', textHe: 'A. ברזל מותך מהליבה' },
        { val: 'B', text: 'B. Molten rock', textFr: 'B. De la roche en fusion', textHe: 'B. סלע מותך' },
        { val: 'C', text: 'C. Hot water with red mud', textFr: 'C. De l’eau chaude avec de la boue rouge', textHe: 'C. מים חמים עם בוץ אדום' },
        { val: 'D', text: 'D. Burning grass', textFr: 'D. De l’herbe qui brûle', textHe: 'D. עשב בוער' },
      ],
      correct: 'B',
      expEn: 'It is molten rock: so hot that it is liquid. Under the ground we call it magma. The iron of the core is about 2900 km down: it never comes out.',
      expFr: 'C’est de la roche en fusion : si chaude qu’elle est liquide. Sous le sol, on l’appelle magma. Le fer du noyau est à environ 2900 km : il ne sort jamais.',
      expHe: 'זה סלע מותך: כל כך חם שהוא נוזלי. מתחת לאדמה קוראים לו מגמה. הברזל של הליבה נמצא בעומק של בערך 2900 ק"מ, והוא אף פעם לא יוצא.',
    },
    {
      id: 'q3_drill', type: 'mcq',
      title: 'You drill 20 km straight down from Hà Nội. What does the drill bring up from the bottom?',
      titleFr: 'Tu creuses à 20 km sous Hanoï. Que remonte la foreuse du fond ?',
      titleHe: 'קודחים 20 ק"מ ישר למטה מהאנוי. מה המקדח מעלה מהתחתית?',
      options: [
        { val: 'A', text: 'A. Molten metal', textFr: 'A. Du métal en fusion', textHe: 'A. מתכת מותכת' },
        { val: 'B', text: 'B. Molten rock', textFr: 'B. De la roche en fusion', textHe: 'B. סלע מותך' },
        { val: 'C', text: 'C. Solid rock from the crust', textFr: 'C. De la roche solide de la croûte', textHe: 'C. סלע מוצק מהקרום' },
        { val: 'D', text: 'D. Nothing: it is empty', textFr: 'D. Rien : c’est vide', textHe: 'D. כלום: שם ריק' },
      ],
      correct: 'C',
      expEn: 'Under the land the crust is about 35 km thick. After 20 km you are still in solid crust.',
      expFr: 'Sous les terres, la croûte fait environ 35 km. À 20 km, on est encore dans la croûte solide.',
      expHe: 'מתחת ליבשה עובי הקרום הוא בערך 35 ק"מ. אחרי 20 ק"מ עדיין נמצאים בקרום המוצק.',
    },
    {
      id: 'q4_page', type: 'own', View: TornPage, right: (a) => a === 'C',
      title: 'Somebody tore a page in two. Which piece was joined to this one?',
      titleFr: 'Quelqu’un a déchiré une page en deux. Quel morceau était collé à celui-ci ?',
      titleHe: 'מישהו קרע דף לשניים. איזו חתיכה הייתה מחוברת לחתיכה הזאת?',
      expEn: 'In C the edge fits and the lines go on. Wegener used the same two clues: the shapes of the continents fit, and the rocks match.',
      expFr: 'En C, le bord s’emboîte et les lignes continuent. Wegener a utilisé les mêmes deux indices : les formes des continents s’emboîtent et les roches sont les mêmes.',
      expHe: 'ב-C הקצה מתאים והקווים ממשיכים. וגנר השתמש באותם שני רמזים: צורות היבשות מתאימות, והסלעים זהים.',
    },
    {
      id: 'q5_crack', type: 'fill_blank', image: crack,
      title: 'In Iceland two plates move apart by 2 cm every year. How much further apart are they after 50 years?',
      titleFr: 'En Islande, deux plaques s’écartent de 2 cm chaque année. De combien se sont-elles écartées après 50 ans ?',
      titleHe: 'באיסלנד שני לוחות מתרחקים 2 ס"מ בכל שנה. בכמה הם מתרחקים אחרי 50 שנה?',
      textParts: ['', ' cm'], textPartsFr: ['', ' cm'], textPartsHe: ['', ' ס"מ'],
      blanks: { 1: { correct: '100', accept: ['100 cm', '100cm', '1 m', '1m'] } },
      expEn: '50 × 2 cm = 100 cm. That is 1 metre in 50 years.',
      expFr: '50 × 2 cm = 100 cm. Cela fait 1 mètre en 50 ans.',
      expHe: '50 × 2 ס"מ = 100 ס"מ. זה מטר אחד ב-50 שנה.',
    },
    {
      id: 'q6_future', type: 'own', View: FutureMap, right: (a) => a === 'C',
      title: 'Australia moves north by 7 cm every year. Which map shows the Earth in 50 million years?',
      titleFr: 'L’Australie avance vers le nord de 7 cm chaque année. Quelle carte montre la Terre dans 50 millions d’années ?',
      titleHe: 'אוסטרליה נעה צפונה 7 ס"מ בכל שנה. איזו מפה מראה את כדור הארץ בעוד 50 מיליון שנה?',
      expEn: 'North is up. On map C Australia is further north and it touches Asia. Map B is today, and map A is 60 million years ago.',
      expFr: 'Le nord est en haut. Sur la carte C, l’Australie est plus au nord et touche l’Asie. La carte B, c’est aujourd’hui ; la carte A, il y a 60 millions d’années.',
      expHe: 'צפון הוא למעלה. במפה C אוסטרליה צפונית יותר ונוגעת באסיה. מפה B היא היום, ומפה A היא לפני 60 מיליון שנה.',
    },
    {
      id: 'q7_moon', type: 'mcq',
      title: 'The Moon is much colder inside than the Earth. Its crust does not move in plates. Why?',
      titleFr: 'L’intérieur de la Lune est bien plus froid que celui de la Terre. Sa croûte ne bouge pas en plaques. Pourquoi ?',
      titleHe: 'הירח קר הרבה יותר מכדור הארץ בפנים. הקרום שלו לא זז בלוחות. למה?',
      options: [
        { val: 'A', text: 'A. No hot rock flows under its crust.', textFr: 'A. Aucune roche chaude ne coule sous sa croûte.', textHe: 'A. שום סלע חם לא זורם מתחת לקרום שלו.' },
        { val: 'B', text: 'B. It has no oceans to push the crust.', textFr: 'B. Il n’y a pas d’océans pour pousser la croûte.', textHe: 'B. אין לו אוקיינוסים שידחפו את הקרום.' },
        { val: 'C', text: 'C. It has no wind.', textFr: 'C. Il n’y a pas de vent.', textHe: 'C. אין שם רוח.' },
        { val: 'D', text: 'D. It has no crust.', textFr: 'D. Elle n’a pas de croûte.', textHe: 'D. אין לו קרום.' },
      ],
      correct: 'A',
      expEn: 'On the Earth, heat makes the rock of the mantle flow, and that moves the plates. Water and wind do not move them.',
      expFr: 'Sur la Terre, la chaleur fait couler la roche du manteau, et cela fait bouger les plaques. L’eau et le vent ne les font pas bouger.',
      expHe: 'בכדור הארץ החום גורם לסלע של המעטפת לזרום, וזה מזיז את הלוחות. מים ורוח לא מזיזים אותם.',
    },
    {
      id: 'q8_sort', type: 'dnd',
      title: 'Crust, mantle or core? Sort them.',
      titleFr: 'Croûte, manteau ou noyau ? Trie.',
      titleHe: 'קרום, מעטפת או ליבה? מיינו.',
      bank: [
        { id: 'iron', val: 'iron', text: 'made of iron and nickel', textFr: 'fait de fer et de nickel', textHe: 'עשוי מברזל ומניקל' },
        { id: 'floor', val: 'floor', text: 'the rock at the bottom of the sea', textFr: 'la roche au fond de la mer', textHe: 'הסלע בקרקעית הים' },
        { id: 'biggest', val: 'biggest', text: 'the biggest part of the Earth', textFr: 'la plus grande partie de la Terre', textHe: 'החלק הגדול ביותר של כדור הארץ' },
        { id: 'pieces', val: 'pieces', text: 'broken into plates', textFr: 'cassé en plaques', textHe: 'שבור ללוחות' },
        { id: 'flows', val: 'flows', text: 'hot rock that flows slowly', textFr: 'de la roche chaude qui coule lentement', textHe: 'סלע חם שזורם לאט' },
        { id: 'hottest', val: 'hottest', text: 'the hottest part', textFr: 'la partie la plus chaude', textHe: 'החלק הכי חם' },
      ],
      targets: [
        { id: 'crust', title: 'Crust', titleFr: 'Croûte', titleHe: 'קרום' },
        { id: 'mantle', title: 'Mantle', titleFr: 'Manteau', titleHe: 'מעטפת' },
        { id: 'core', title: 'Core', titleFr: 'Noyau', titleHe: 'ליבה' },
      ],
      correctSets: { crust: ['floor', 'pieces'], mantle: ['biggest', 'flows'], core: ['iron', 'hottest'] },
      expEn: 'The crust is the thin outside, at the bottom of the sea too, and it is broken into plates. The mantle is hot rock, and the biggest part. The core is metal, and the hottest part.',
      expFr: 'La croûte est la fine couche du dehors, au fond de la mer aussi, et elle est cassée en plaques. Le manteau est de la roche chaude, et c’est la plus grande partie. Le noyau est en métal, et c’est la partie la plus chaude.',
      expHe: 'הקרום הוא השכבה הדקה בחוץ, גם בקרקעית הים, והוא שבור ללוחות. המעטפת היא סלע חם, והיא החלק הגדול ביותר. הליבה היא מתכת, והיא החלק הכי חם.',
    },
  ],
}
