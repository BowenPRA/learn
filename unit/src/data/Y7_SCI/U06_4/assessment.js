// Science 6.4's quiz: eight questions, about five minutes (ten are given). None of them is in the lesson
// or in Build a Planet: each puts one idea in a new place. Four are answered on a picture (`own`,
// QuizViews.jsx), one is sorted, three are chosen.
//   1 the oldest layer · 2 where old sea floor goes · 3 magma or lava · 4 four mountains cut in half
//   5 a stone on a stuck boundary, a graph · 6 magnitude is not what people feel · 7 Pinatubo · 8 a quiet city
import { FourMountains, Oldest, QuietCity, StoneGraphs } from './QuizViews.jsx'

export const assessment = {
  timeLimit: 600,
  french: true,
  passages: [],
  questions: [
    {
      id: 'q1_layer', type: 'own', View: Oldest, right: (a) => a === 1,
      title: 'This volcano erupted 4 times. Which layer is the oldest? Tap it.',
      titleFr: 'Ce volcan a eu 4 éruptions. Quelle couche est la plus vieille ? Touche‑la.',
      titleHe: 'הר הגעש הזה התפרץ 4 פעמים. איזו שכבה היא הישנה ביותר? לחצו עליה.',
      expEn: 'The one at the bottom. Every eruption leaves new layers on top of the old ones, so the volcano gets bigger.',
      expFr: 'Celle du bas. Chaque éruption laisse de nouvelles couches sur les anciennes, alors le volcan grandit.',
      expHe: 'השכבה התחתונה. כל התפרצות משאירה שכבות חדשות מעל הישנות, וכך הר הגעש גדל.',
    },
    {
      id: 'q2_floor', type: 'mcq',
      title: 'The oldest rock on land is about 4000 million years old. The oldest sea floor is only about 200 million. Where did the older sea floor go?',
      titleFr: 'La plus vieille roche des terres a environ 4000 millions d’années. Le plus vieux fond de mer n’a que 200 millions d’années. Où est passé le fond plus ancien ?',
      titleHe: 'הסלע הכי ישן ביבשה הוא בן בערך 4000 מיליון שנה. קרקעית הים הכי ישנה היא רק בת בערך 200 מיליון. לאן נעלמה הקרקעית הישנה יותר?',
      options: [
        { val: 'A', text: 'A. The sea turned it into sand.', textFr: 'A. La mer l’a changé en sable.', textHe: 'A. הים הפך אותה לחול.' },
        { val: 'B', text: 'B. It went under other plates, into the mantle.', textFr: 'B. Il est passé sous d’autres plaques, dans le manteau.', textHe: 'B. היא ירדה מתחת ללוחות אחרים, לתוך המעטפת.' },
        { val: 'C', text: 'C. It is all on top of mountains.', textFr: 'C. Il est tout entier au sommet des montagnes.', textHe: 'C. כולה נמצאת על פסגות הרים.' },
        { val: 'D', text: 'D. It melted in the sun.', textFr: 'D. Il a fondu au soleil.', textHe: 'D. היא נמסה בשמש.' },
      ],
      correct: 'B',
      expEn: 'This is subduction: an ocean plate slides under another plate. Only a small part of the sea floor was pushed up into mountains.',
      expFr: 'C’est la subduction : une plaque océanique glisse sous une autre plaque. Seule une petite partie du fond a été poussée dans les montagnes.',
      expHe: 'זאת הפחתה: לוח ים מחליק מתחת ללוח אחר. רק חלק קטן מקרקעית הים נדחף למעלה אל ההרים.',
    },
    {
      id: 'q3_sort', type: 'dnd',
      title: 'Magma or lava? Sort the molten rock.', titleFr: 'Magma ou lave ? Trie la roche en fusion.', titleHe: 'מגמה או לבה? מיינו את הסלע המותך.',
      bank: [
        { id: 'road', val: 'road', text: 'on a road', textFr: 'sur une route', textHe: 'על כביש' },
        { id: 'deep', val: 'deep', text: '12 km under a volcano', textFr: 'à 12 km sous un volcan', textHe: '12 ק"מ מתחת להר געש' },
        { id: 'lake', val: 'lake', text: 'a red lake in the crater', textFr: 'un lac rouge dans le cratère', textHe: 'אגם אדום בלוע' },
        { id: 'vent', val: 'vent', text: 'inside the main vent', textFr: 'dans la cheminée principale', textHe: 'בתוך הארובה הראשית' },
        { id: 'sea', val: 'sea', text: 'falling into the sea', textFr: 'qui tombe dans la mer', textHe: 'נופל לים' },
        { id: 'crack', val: 'crack', text: 'in a crack under the ground', textFr: 'dans une fissure sous le sol', textHe: 'בסדק מתחת לאדמה' },
      ],
      targets: [{ id: 'magma', title: 'Magma', titleFr: 'Magma', titleHe: 'מגמה' }, { id: 'lava', title: 'Lava', titleFr: 'Lave', titleHe: 'לבה' }],
      correctSets: { magma: ['deep', 'vent', 'crack'], lava: ['road', 'lake', 'sea'] },
      expEn: 'Under the ground it is magma. On the surface it is lava. The main vent is inside the volcano: still magma. The lake in the crater is open to the air: lava.',
      expFr: 'Sous le sol, c’est du magma. À la surface, c’est de la lave. La cheminée est dans le volcan : encore du magma. Le lac du cratère est à l’air libre : de la lave.',
      expHe: 'מתחת לאדמה זאת מגמה. על פני האדמה זאת לבה. הארובה הראשית היא בתוך ההר: עדיין מגמה. האגם שבלוע פתוח לאוויר: לבה.',
    },
    {
      id: 'q4_cut', type: 'own', View: FourMountains, right: (a) => a === 'C',
      title: 'Four places, cut in half. Which one is a fold mountain?', titleFr: 'Quatre endroits, coupés en deux. Lequel est une montagne plissée ?', titleHe: 'ארבעה מקומות, חתוכים לשניים. איזה מהם הוא הר קמט?',
      expEn: 'C: two plates pushed and the layers bent. A was cut by a river. B was built by lava. D is broken, not bent.',
      expFr: 'C : deux plaques se sont poussées et les couches se sont pliées. A a été creusé par une rivière. B a été construit par la lave. D est cassé, pas plié.',
      expHe: 'C: שני לוחות נדחפו והשכבות התקמטו. A נחתך על ידי נהר. B נבנה מלבה. D שבור, לא מקומט.',
    },
    {
      id: 'q5_graph', type: 'own', View: StoneGraphs, right: (a) => a === 'B',
      title: 'A stone lies on the line where two plates are stuck. Which graph shows how it moves in 300 years?',
      titleFr: 'Une pierre est sur la ligne où deux plaques sont bloquées. Quel graphique montre son mouvement en 300 ans ?',
      titleHe: 'אבן מונחת על הקו שבו שני לוחות תקועים. איזה גרף מראה איך היא זזה ב-300 שנה?',
      expEn: 'Stuck: the line is flat. An earthquake: a jump, in a few seconds. Then stuck again.',
      expFr: 'Bloquées : la ligne est plate. Un tremblement de terre : un saut, en quelques secondes. Puis de nouveau bloquées.',
      expHe: 'תקועים: הקו שטוח. רעידת אדמה: קפיצה, בכמה שניות. ואז שוב תקועים.',
    },
    {
      id: 'q6_size', type: 'mcq',
      title: 'Which earthquake was the biggest?', titleFr: 'Quel tremblement de terre était le plus grand ?', titleHe: 'איזו רעידת אדמה הייתה הגדולה ביותר?',
      options: [
        { val: 'A', text: 'A. Magnitude 5.2, in the mountains. Tables shook.', textFr: 'A. Magnitude 5.2, dans les montagnes. Les tables ont tremblé.', textHe: 'A. מגניטודה 5.2, בהרים. שולחנות רעדו.' },
        { val: 'B', text: 'B. Magnitude 4.4, in a big city. Everybody woke up.', textFr: 'B. Magnitude 4.4, dans une grande ville. Tout le monde s’est réveillé.', textHe: 'B. מגניטודה 4.4, בעיר גדולה. כולם התעוררו.' },
        { val: 'C', text: 'C. Magnitude 3.1, near a market. Some cups moved.', textFr: 'C. Magnitude 3.1, près d’un marché. Des tasses ont bougé.', textHe: 'C. מגניטודה 3.1, ליד שוק. כמה כוסות זזו.' },
        { val: 'D', text: 'D. Magnitude 6.9, far out at sea. Nobody felt it.', textFr: 'D. Magnitude 6.9, loin en mer. Personne ne l’a senti.', textHe: 'D. מגניטודה 6.9, רחוק בים. אף אחד לא הרגיש.' },
      ],
      correct: 'D',
      expEn: 'Magnitude is the size of the earthquake, not what people feel. 6.9 is the biggest number.',
      expFr: 'La magnitude est la taille du tremblement de terre, pas ce que les gens sentent. 6.9 est le plus grand nombre.',
      expHe: 'מגניטודה היא הגודל של רעידת האדמה, לא מה שאנשים מרגישים. 6.9 הוא המספר הגדול ביותר.',
    },
    {
      id: 'q7_quiet', type: 'mcq',
      title: 'Mount Pinatubo, in the Philippines, was quiet for about 500 years. It erupted in 1991. What was it in 1990?',
      titleFr: 'Le mont Pinatubo, aux Philippines, est resté calme environ 500 ans. Il est entré en éruption en 1991. Qu’était‑il en 1990 ?',
      titleHe: 'הר פינטובו שבפיליפינים היה שקט בערך 500 שנה. הוא התפרץ ב-1991. מה הוא היה ב-1990?',
      options: [
        { val: 'A', text: 'A. dormant', textFr: 'A. endormi', textHe: 'A. רדום' }, { val: 'B', text: 'B. extinct', textFr: 'B. éteint', textHe: 'B. כבוי' },
        { val: 'C', text: 'C. a fold mountain', textFr: 'C. une montagne plissée', textHe: 'C. הר קמט' }, { val: 'D', text: 'D. active every year', textFr: 'D. actif chaque année', textHe: 'D. פעיל בכל שנה' },
      ],
      correct: 'A',
      expEn: 'Quiet for a very long time, but it could erupt: dormant. An extinct volcano never erupts again.',
      expFr: 'Calme depuis très longtemps, mais il pouvait se réveiller : endormi. Un volcan éteint n’a plus jamais d’éruption.',
      expHe: 'שקט הרבה מאוד זמן, אבל יכול להתפרץ: רדום. הר געש כבוי לא מתפרץ שוב לעולם.',
    },
    {
      id: 'q8_city', type: 'own', View: QuietCity, right: (a) => a === 'brasilia',
      title: 'The red lines are plate boundaries. Which city has the fewest big earthquakes? Tap it.',
      titleFr: 'Les lignes rouges sont les limites des plaques. Quelle ville a le moins de grands tremblements de terre ? Touche‑la.',
      titleHe: 'הקווים האדומים הם גבולות הלוחות. באיזו עיר יש הכי מעט רעידות אדמה גדולות? לחצו עליה.',
      expEn: 'Brasília is far from every plate boundary. The other four cities are close to a red line.',
      expFr: 'Brasília est loin de toutes les limites de plaques. Les quatre autres villes sont près d’une ligne rouge.',
      expHe: 'ברזיליה רחוקה מכל גבול לוחות. ארבע הערים האחרות קרובות לקו אדום.',
    },
  ],
}
