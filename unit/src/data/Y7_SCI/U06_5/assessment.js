// Science 6.5's quiz: eight questions, about five minutes (ten are given). None of them is in the
// lesson, in Who Goes Dark? or in the book: each puts one idea in a new place. Three are answered on a
// picture (`own`, QuizViews.jsx), two are sorted, three are chosen.
//   1 a low Sun, a long shadow · 2 opaque or clear · 3 a partial eclipse on Mars · 4 near and far: Venus
//   5 a lunar eclipse from the Moon · 6 the tilted path · 7 a half Moon is not a shadow · 8 eclipse glasses
import { FOUR_MOONS, hits } from '../../../utils/eclipseMarks.js'
import { AstronautSky, BrunoShadow, FourMoons, PHOBOS } from './QuizViews.jsx'

export const assessment = {
  timeLimit: 600,
  french: true,
  passages: [],
  questions: [
    {
      id: 'q1_bruno', type: 'own', View: BrunoShadow, right: (a) => a === 'B',
      title: 'It is evening and the Sun is low, on the left. Which picture shows Bruno’s shadow? Tap it.',
      titleFr: 'C’est le soir et le Soleil est bas, à gauche. Quelle image montre l’ombre de Bruno ? Touche-la.',
      titleHe: 'ערב, והשמש נמוכה, משמאל. איזו תמונה מראה את הצל של ברונו? לחצו עליה.',
      expEn: 'The shadow is on the other side from the Sun, and a low Sun makes it long. A short shadow is for noon, when the Sun is high.',
      expFr: 'L’ombre est de l’autre côté du Soleil, et un Soleil bas la rend longue. Une ombre courte, c’est à midi, quand le Soleil est haut.',
      expHe: 'הצל נמצא בצד השני מהשמש, ושמש נמוכה עושה צל ארוך. צל קצר הוא בצהריים, כשהשמש גבוהה.',
    },
    {
      id: 'q2_clear', type: 'dnd',
      title: 'A lamp shines on these things. Which make a dark shadow?',
      titleFr: 'Une lampe éclaire ces objets. Lesquels font une ombre noire ?',
      titleHe: 'מנורה מאירה על הדברים האלה. מה עושה צל כהה?',
      bank: [
        { id: 'book', val: 'book', text: 'a book', textFr: 'un livre', textHe: 'ספר' },
        { id: 'window', val: 'window', text: 'a clean window', textFr: 'une vitre propre', textHe: 'חלון נקי' },
        { id: 'hand', val: 'hand', text: 'a hand', textFr: 'une main', textHe: 'יד' },
        { id: 'tape', val: 'tape', text: 'a piece of clear tape', textFr: 'un morceau de ruban adhésif transparent', textHe: 'חתיכה של נייר דבק שקוף' },
        { id: 'football', val: 'football', text: 'a football', textFr: 'un ballon', textHe: 'כדורגל' },
        { id: 'bag', val: 'bag', text: 'a clear plastic bag', textFr: 'un sac en plastique transparent', textHe: 'שקית ניילון שקופה' },
      ],
      targets: [
        { id: 'dark', title: 'A dark shadow', titleFr: 'Une ombre noire', titleHe: 'צל כהה' },
        { id: 'none', title: 'Almost no shadow', titleFr: 'Presque pas d’ombre', titleHe: 'כמעט בלי צל' },
      ],
      correctSets: { dark: ['book', 'hand', 'football'], none: ['window', 'tape', 'bag'] },
      expEn: 'Opaque things stop the rays: a book, a hand, a football. Light goes through clean glass and clear plastic.',
      expFr: 'Les objets opaques arrêtent les rayons : un livre, une main, un ballon. La lumière traverse le verre propre et le plastique transparent.',
      expHe: 'דברים אטומים עוצרים את הקרניים: ספר, יד, כדורגל. אור עובר דרך זכוכית נקייה ופלסטיק שקוף.',
    },
    {
      id: 'q3_mars', type: 'mcq', image: PHOBOS,
      title: 'In 2022 a robot on Mars filmed the small moon Phobos in front of the Sun. What does the robot see?',
      titleFr: 'En 2022, un robot sur Mars a filmé la petite lune Phobos devant le Soleil. Que voit le robot ?',
      titleHe: 'ב-2022 רובוט על מאדים צילם את הירח הקטן פובוס לפני השמש. מה הרובוט רואה?',
      options: [
        { val: 'A', text: 'A. A total solar eclipse', textFr: 'A. Une éclipse totale de Soleil', textHe: 'A. ליקוי חמה מלא' },
        { val: 'B', text: 'B. A partial solar eclipse', textFr: 'B. Une éclipse partielle de Soleil', textHe: 'B. ליקוי חמה חלקי' },
        { val: 'C', text: 'C. A lunar eclipse', textFr: 'C. Une éclipse de Lune', textHe: 'C. ליקוי ירח' },
        { val: 'D', text: 'D. Night on Mars', textFr: 'D. La nuit sur Mars', textHe: 'D. לילה על מאדים' },
      ],
      correct: 'B',
      expEn: 'Only a part of the Sun is hidden: partial. Phobos is too small to hide all of it. In a lunar eclipse a shadow falls on a moon.',
      expFr: 'Une partie seulement du Soleil est cachée : partielle. Phobos est trop petite pour le cacher en entier. Dans une éclipse de Lune, une ombre tombe sur une lune.',
      expHe: 'רק חלק מהשמש מוסתר: ליקוי חלקי. פובוס קטן מדי ולא יכול להסתיר את כולה. בליקוי ירח צל נופל על ירח.',
    },
    {
      id: 'q4_venus', type: 'mcq',
      title: 'The planet Venus is wider than our Moon. In 2012 it came between the Sun and the Earth, but people saw only a small black dot on the Sun. Why?',
      titleFr: 'La planète Vénus est plus large que notre Lune. En 2012, elle est passée entre le Soleil et la Terre, mais on a vu seulement un petit point noir sur le Soleil. Pourquoi ?',
      titleHe: 'כוכב הלכת נוגה רחב יותר מהירח שלנו. ב-2012 הוא בא בין השמש לכדור הארץ, אבל אנשים ראו רק נקודה שחורה קטנה על השמש. למה?',
      options: [
        { val: 'A', text: 'A. Venus is not opaque.', textFr: 'A. Vénus n’est pas opaque.', textHe: 'A. נוגה לא אטום.' },
        { val: 'B', text: 'B. Venus has its own light.', textFr: 'B. Vénus a sa propre lumière.', textHe: 'B. לנוגה יש אור משלו.' },
        { val: 'C', text: 'C. Venus was behind the Sun.', textFr: 'C. Vénus était derrière le Soleil.', textHe: 'C. נוגה היה מאחורי השמש.' },
        { val: 'D', text: 'D. Venus was much further from us than the Moon is.', textFr: 'D. Vénus était bien plus loin de nous que la Lune.', textHe: 'D. נוגה היה הרבה יותר רחוק מאיתנו מאשר הירח.' },
      ],
      correct: 'D',
      expEn: 'Near things look big and far things look small, and the Moon is much nearer. The dot was black, so Venus is opaque and has no light of its own.',
      expFr: 'Ce qui est près paraît grand, ce qui est loin paraît petit, et la Lune est bien plus près. Le point était noir : Vénus est donc opaque et n’a pas de lumière à elle.',
      expHe: 'דברים קרובים נראים גדולים ודברים רחוקים נראים קטנים, והירח הרבה יותר קרוב. הנקודה הייתה שחורה, ולכן נוגה אטום ואין לו אור משלו.',
    },
    {
      id: 'q5_astronaut', type: 'own', View: AstronautSky, right: (a) => a === 'C',
      title: 'There is a total lunar eclipse. An astronaut stands on the Moon and looks at the Sun with safe glasses. What is in the sky? Tap the picture.',
      titleFr: 'C’est une éclipse totale de Lune. Un astronaute est sur la Lune et regarde vers le Soleil avec de bonnes lunettes. Qu’y a-t-il dans le ciel ? Touche l’image.',
      titleHe: 'יש ליקוי ירח מלא. אסטרונאוט עומד על הירח ומסתכל אל השמש עם משקפיים בטוחים. מה יש בשמיים? לחצו על התמונה.',
      expEn: 'The astronaut is in the Earth’s shadow, so the Earth hides all of the Sun: the black circle is the Earth. The red ring is light in the Earth’s air.',
      expFr: 'L’astronaute est dans l’ombre de la Terre : la Terre cache tout le Soleil. Le rond noir, c’est la Terre. L’anneau rouge, c’est la lumière dans l’air de la Terre.',
      expHe: 'האסטרונאוט נמצא בצל של כדור הארץ, ולכן כדור הארץ מסתיר את כל השמש: העיגול השחור הוא כדור הארץ. הטבעת האדומה היא אור באוויר של כדור הארץ.',
    },
    {
      id: 'q6_four', type: 'own', View: FourMoons, right: (a) => a === FOUR_MOONS.find((m) => hits(m.up, true)).id,
      title: 'This is the view from the side. One of these four full Moons goes red. Which one? Tap it.',
      titleFr: 'On regarde de côté. Une de ces quatre pleines Lunes devient rouge. Laquelle ? Touche-la.',
      titleHe: 'זה מבט מהצד. אחד מארבעת הירחים המלאים האלה נהיה אדום. איזה? לחצו עליו.',
      expEn: 'The Earth’s shadow goes straight away from the Sun. The other three are over it or under it: the Moon’s path is tilted, so there is no eclipse at most full Moons.',
      expFr: 'L’ombre de la Terre part tout droit, loin du Soleil. Les trois autres sont au-dessus ou au-dessous : le chemin de la Lune est incliné, donc la plupart des pleines Lunes n’ont pas d’éclipse.',
      expHe: 'הצל של כדור הארץ הולך ישר, הרחק מהשמש. שלושת האחרים נמצאים מעליו או מתחתיו: המסלול של הירח נטוי, ולכן ברוב הירחים המלאים אין ליקוי.',
    },
    {
      id: 'q7_half', type: 'mcq',
      title: 'Tonight you see a half Moon. Why is the other half dark?',
      titleFr: 'Ce soir, tu vois une demi-Lune. Pourquoi l’autre moitié est-elle sombre ?',
      titleHe: 'הלילה רואים חצי ירח. למה החצי השני חשוך?',
      options: [
        { val: 'A', text: 'A. The Earth’s shadow is on it.', textFr: 'A. L’ombre de la Terre est dessus.', textHe: 'A. הצל של כדור הארץ עליו.' },
        { val: 'B', text: 'B. The Sun does not light that side.', textFr: 'B. Le Soleil n’éclaire pas ce côté.', textHe: 'B. השמש לא מאירה את הצד הזה.' },
        { val: 'C', text: 'C. The Moon is giving less light.', textFr: 'C. La Lune donne moins de lumière.', textHe: 'C. הירח נותן פחות אור.' },
        { val: 'D', text: 'D. A cloud is in front of it.', textFr: 'D. Un nuage est devant.', textHe: 'D. ענן נמצא לפניו.' },
      ],
      correct: 'B',
      expEn: 'The Sun lights only one half of a ball. The Earth’s shadow is far away from a half Moon, and the Moon never gives light of its own.',
      expFr: 'Le Soleil éclaire seulement une moitié d’une boule. L’ombre de la Terre est loin d’une demi-Lune, et la Lune ne donne jamais sa propre lumière.',
      expHe: 'השמש מאירה רק חצי אחד של כדור. הצל של כדור הארץ רחוק מחצי ירח, ולירח אף פעם אין אור משלו.',
    },
    {
      id: 'q8_glasses', type: 'dnd',
      title: 'You want to look at these. When do you need eclipse glasses?',
      titleFr: 'Tu veux regarder ces choses. Quand faut-il des lunettes d’éclipse ?',
      titleHe: 'רוצים להסתכל על הדברים האלה. מתי צריך משקפי ליקוי?',
      bank: [
        { id: 'red', val: 'red', text: 'a red Moon', textFr: 'une Lune rouge', textHe: 'ירח אדום' },
        { id: 'half', val: 'half', text: 'the Sun, half of it hidden', textFr: 'le Soleil, à moitié caché', textHe: 'השמש, חצי ממנה מוסתר' },
        { id: 'full', val: 'full', text: 'a full Moon', textFr: 'une pleine Lune', textHe: 'ירח מלא' },
        { id: 'thin', val: 'thin', text: 'the Sun, only a thin piece left', textFr: 'le Soleil, il reste un fin morceau', textHe: 'השמש, נשאר רק חלק דק' },
        { id: 'halfmoon', val: 'halfmoon', text: 'a half Moon', textFr: 'une demi-Lune', textHe: 'חצי ירח' },
        { id: 'day', val: 'day', text: 'the Sun on a normal day', textFr: 'le Soleil un jour normal', textHe: 'השמש ביום רגיל' },
      ],
      targets: [
        { id: 'need', title: 'Eclipse glasses', titleFr: 'Lunettes d’éclipse', titleHe: 'משקפי ליקוי' },
        { id: 'free', title: 'No glasses', titleFr: 'Pas de lunettes', titleHe: 'בלי משקפיים' },
      ],
      correctSets: { need: ['half', 'thin', 'day'], free: ['red', 'full', 'halfmoon'] },
      expEn: 'Never look at the Sun without eclipse glasses, not even when nearly all of it is hidden. The Moon is always safe to look at.',
      expFr: 'Ne regarde jamais le Soleil sans lunettes d’éclipse, même quand il est presque tout caché. On peut toujours regarder la Lune.',
      expHe: 'אף פעם לא מסתכלים על השמש בלי משקפי ליקוי, גם לא כשכמעט כולה מוסתרת. על הירח תמיד בטוח להסתכל.',
    },
  ],
}
