// "Fix the Film" (Science 6.1's activity): clips whose sound is wrong, then a free studio.
// The jobs go up in tools: first the wave (loudness and pitch), then the time the sound starts,
// then taking a sound out. The last one needs everything. Each says what is right as a range of
// levels, because "how loud is a mosquito" has no one answer.
//
// The sounds are real recordings (media/CREDITS.json and the classroom deck's), except the ship's
// ping of 6.2. A sound's `own` is the pitch level it was recorded at; `real.loud` how loud the
// real thing plays once the job is done.
import { Clip } from './Clip.jsx'
import { Studio } from './Studio.jsx'
import mosquito from '../../../../../../classroom/content/y7-science/U06_1/images/mosquito.jpg'
import dolphin from '../../../../../../classroom/content/y7-science/U06_1/images/dolphin.jpg'
import lightning from '../../../../../../classroom/content/y7-science/U06_1/images/lightning.jpg'
import hearVoice from '../../../../../../classroom/content/y7-science/U06_1/images/hear-voice.mp3'
import hearMosquito from '../../../../../../classroom/content/y7-science/U06_1/images/hear-mosquito.mp3'
import hearDrum from '../../../../../../classroom/content/y7-science/U06_1/images/hear-drum.mp3'
import ping from '../../../../../../classroom/content/y7-science/U06_2/images/ping.mp3'
import thunder from '../media/thunder.mp3'
import birdFilm from '../media/blackbird.mp4'
import birdPoster from '../media/blackbird.jpg'
import birdStrip from '../media/blackbird-strip.jpg'
import birdSong from '../media/blackbird.mp3'
import gunFilm from '../media/gun.mp4'
import gunPoster from '../media/gun.jpg'
import gunStrip from '../media/gun-strip.jpg'
import gunBang from '../media/gun.mp3'
import moonFilm from '../media/moon.mp4'
import moonPoster from '../media/moon.jpg'
import moonStrip from '../media/moon-strip.jpg'

const FILMS = {
  bird: { id: 'bird', name: ['A blackbird', 'Un merle', 'שחרור'], film: birdFilm, poster: birdPoster, strip: birdStrip, secs: 5 },
  mosquito: { id: 'mosquito', name: ['A mosquito', 'Un moustique', 'יתוש'], photo: mosquito, size: { w: 1000, h: 563 }, secs: 5 },
  gun: { id: 'gun', name: ['The noon gun', 'Le canon de midi', 'תותח הצהריים'], film: gunFilm, poster: gunPoster, strip: gunStrip, secs: 5.25, event: { at: 1, words: ['it fires', 'il tire', 'הוא יורה'] } },
  moon: { id: 'moon', name: ['On the Moon', 'Sur la Lune', 'על הירח'], film: moonFilm, poster: moonPoster, strip: moonStrip, secs: 5, event: { at: 2.75, words: ['the hammer lands', 'le marteau tombe', 'הפטיש נוחת'] } },
  dolphin: { id: 'dolphin', name: ['Under the sea', 'Sous la mer', 'מתחת לים'], photo: dolphin, size: { w: 1200, h: 900 }, secs: 5, event: { at: 0.5, words: ['a ship sends a ping', 'un bateau envoie un « ping »', 'אונייה שולחת פינג'] } },
  storm: { id: 'storm', name: ['A storm', 'Un orage', 'סערה'], photo: lightning, size: { w: 1200, h: 675 }, keep: [0.35, 0.5], secs: 8, event: { at: 1, words: ['flash', 'éclair', 'ברק'] }, effects: [{ at: 1, kind: 'flash' }] },
}
const SOUNDS = {
  bird: { id: 'bird', name: ['Blackbird', 'Merle', 'שחרור'], url: birdSong, own: 4 },
  mosquito: { id: 'mosquito', name: ['Mosquito', 'Moustique', 'יתוש'], url: hearMosquito, own: 4, gain: 1.9, from: 0.22 },
  gun: { id: 'gun', name: ['Gun', 'Canon', 'תותח'], url: gunBang, own: 1 },
  drum: { id: 'drum', name: ['Drum', 'Tambour', 'תוף'], url: hearDrum, own: 1, gain: 1.2 },
  ping: { id: 'ping', name: ['Ship’s ping', 'Ping d’un bateau', 'פינג של אונייה'], url: ping, own: 3 },
  voice: { id: 'voice', name: ['Voice', 'Voix', 'קול של זמרת'], url: hearVoice, own: 3, gain: 1.6 },
  thunder: { id: 'thunder', name: ['Thunder', 'Tonnerre', 'רעם'], url: thunder, own: 0, gain: 1.2 },
}

const CLIPS = [
  {
    id: 'bird', film: FILMS.bird, sound: SOUNDS.bird, tools: ['wave'],
    name: ['The blackbird', 'Le merle', 'השחרור'],
    ask: ['A small bird, or a monster? Fix its sound.', 'Un petit oiseau, ou un monstre ? Répare son chant.', 'ציפור קטנה, או מפלצת? תקנו את הקול שלה.'],
    help: ['Change the wave and listen. What does a small bird need?', 'Change l’onde et écoute. De quoi un petit oiseau a-t-il besoin ?', 'שנו את הגל והקשיבו. איזה קול יש לציפור קטנה?'],
    wrong: { loud: 3, pitch: 0, start: 0.5 }, want: { pitch: [3, 4], loud: [1, 4] }, real: { loud: 3 },
    miss: { pitch: ['A blackbird’s voice vibrates about 2600 times a second. More waves!', 'La voix d’un merle vibre environ 2600 fois par seconde. Plus d’ondes !', 'הקול של שחרור רוטט בערך 2600 פעמים בשנייה. יותר גלים!'] },
    told: ['That is its real song.', 'C’est son vrai chant.', 'זו השירה האמיתית שלו.'], answer: ['a higher pitch', 'un son plus aigu', 'צליל גבוה יותר'],
    why: ['More waves in the same time: faster vibrations, a higher pitch.', 'Plus d’ondes dans le même temps : des vibrations plus rapides, un son plus aigu.', 'יותר גלים באותו זמן: רטט מהיר יותר, צליל גבוה יותר.'],
  },
  {
    id: 'mosquito', film: FILMS.mosquito, sound: { ...SOUNDS.mosquito, loop: true }, tools: ['wave'],
    name: ['The mosquito', 'Le moustique', 'היתוש'],
    ask: ['A mosquito, or a lorry? Fix the sound.', 'Un moustique, ou un camion ? Répare le son.', 'יתוש, או משאית? תקנו את הקול.'],
    help: ['Two things are wrong with this one.', 'Deux choses ne vont pas.', 'הפעם שני דברים לא נכונים.'],
    wrong: { loud: 4, pitch: 1, start: 0.5 }, want: { pitch: [3, 4], loud: [0, 1] }, real: { loud: 1 },
    miss: { pitch: ['Its wings beat about 700 times a second. Many more waves!', 'Ses ailes battent environ 700 fois par seconde. Beaucoup plus d’ondes !', 'הכנפיים שלו רוטטות בערך 700 פעמים בשנייה. הרבה יותר גלים!'], loud: ['Tiny wings make tiny pushes. A smaller wave!', 'De petites ailes font de petites poussées. Une onde plus petite !', 'כנפיים קטנות עושות דחיפות קטנות. גל נמוך יותר!'] },
    told: ['Now it is a mosquito. Watch your arm!', 'Voilà un moustique. Attention à ton bras !', 'עכשיו זה יתוש. שימו לב ליד!'], answer: ['quiet and high', 'faible et aigu', 'שקט וגבוה'],
    why: ['Fast wings: many waves, a high pitch. Small wings: a small amplitude, a quiet sound.', 'Des ailes rapides : beaucoup d’ondes, un son aigu. De petites ailes : une petite amplitude, un son faible.', 'כנפיים מהירות: הרבה גלים, צליל גבוה. כנפיים קטנות: משרעת קטנה, קול שקט.'],
  },
  {
    id: 'gun', film: FILMS.gun, sound: SOUNDS.gun, tools: ['wave', 'time'],
    name: ['The noon gun', 'Le canon de midi', 'תותח הצהריים'],
    ask: ['Imagine you film this gun from 686 m away. When do you hear it?', 'Imagine que tu filmes ce canon à 686 m. Quand l’entends-tu ?', 'דמיינו שאתם מצלמים את התותח ממרחק 686 m. מתי שומעים אותו?'],
    fact: ['686 m away · sound goes 343 m in 1 second', 'à 686 m · le son fait 343 m en 1 seconde', 'במרחק 686 m · הקול עובר 343 m בשנייה'],
    help: ['Drag the blue sound along the timeline.', 'Fais glisser le son bleu sur la ligne du temps.', 'גררו את הקול הכחול לאורך ציר הזמן.'],
    wrong: { loud: 3, pitch: 1, start: 1 }, want: { start: 3 }, real: { loud: 3 },
    miss: { start: ['How many seconds does sound need for 686 m? Count from the moment it fires.', 'Combien de secondes faut-il au son pour faire 686 m ? Compte à partir du tir.', 'כמה שניות צריך הקול כדי לעבור 686 m? ספרו מרגע הירי.'] },
    told: ['You see it first, and hear it later.', 'On le voit d’abord, on l’entend après.', 'קודם רואים, אחר כך שומעים.'], answer: ['2 seconds later', '2 secondes plus tard', 'שתי שניות אחר כך'],
    why: ['2 × 343 m = 686 m, so the push needs 2 seconds to reach you.', '2 × 343 m = 686 m : la poussée met 2 secondes pour arriver jusqu’à toi.', '2 × 343 m = 686 m, ולכן הדחיפה מגיעה אליכם אחרי 2 שניות.'],
  },
  {
    id: 'moon', film: FILMS.moon, sound: SOUNDS.drum, tools: ['wave', 'time', 'off'],
    name: ['On the Moon', 'Sur la Lune', 'על הירח'],
    ask: ['The Moon, 1971. An astronaut drops a hammer: BOOM! What is wrong?', 'La Lune, 1971. Un astronaute lâche un marteau : BOUM ! Qu’est-ce qui ne va pas ?', 'הירח, 1971. אסטרונאוט מפיל פטיש: בום! מה לא נכון?'],
    fact: ['a real film from Apollo 15', 'un vrai film d’Apollo 15', 'סרט אמיתי מאפולו 15'],
    help: ['You have a new button. Think before you use it.', 'Tu as un nouveau bouton. Réfléchis avant de l’utiliser.', 'יש לכם כפתור חדש. חשבו לפני שאתם לוחצים.'],
    wrong: { loud: 3, pitch: 1, start: 2.75 }, want: { off: true }, real: { loud: 3 },
    miss: { off: ['Changing the sound does not help. What is there on the Moon to pass the push on?', 'Changer le son n’aide pas. Qu’y a-t-il sur la Lune pour passer la poussée ?', 'לשנות את הקול לא עוזר. מה יש על הירח שיעביר את הדחיפה?'] },
    told: ['Silence. There is no air on the Moon.', 'Le silence. Il n’y a pas d’air sur la Lune.', 'שקט. אין אוויר על הירח.'], answer: ['no sound', 'pas de son', 'אין קול'],
    why: ['A vacuum has no particles to vibrate. Astronauts talk to each other by radio.', 'Dans le vide, il n’y a pas de particules pour vibrer. Les astronautes se parlent par radio.', 'בריק אין חלקיקים שירטטו. אסטרונאוטים מדברים ביניהם ברדיו.'],
  },
  {
    id: 'sea', film: FILMS.dolphin, sound: SOUNDS.ping, tools: ['wave', 'time', 'off'],
    name: ['Under the sea', 'Sous la mer', 'מתחת לים'],
    ask: ['A ship sends a ping to the dolphin. Somebody took the sound out: “It cannot go through water.” Are they right?', 'Un bateau envoie un « ping » au dauphin. Quelqu’un a enlevé le son : « Il ne traverse pas l’eau. » A-t-il raison ?', 'אונייה שולחת פינג לדולפין. מישהו הוציא את הקול: "הוא לא עובר במים". האם הוא צודק?'],
    help: ['Leave it, or change it. Then press Check.', 'Laisse-le, ou change-le. Puis appuie sur Vérifier.', 'השאירו כך, או שנו. אחר כך לחצו על בדיקה.'],
    wrong: { loud: 2, pitch: 3, start: 0.5, off: true }, want: { loud: [0, 4] }, real: { loud: 2 },
    miss: { off: ['Is water a vacuum? What is water made of?', 'L’eau, est-ce le vide ? De quoi l’eau est-elle faite ?', 'האם מים הם ריק? ממה מים עשויים?'] },
    told: ['The dolphin hears it very well.', 'Le dauphin l’entend très bien.', 'הדולפין שומע אותו מצוין.'], answer: ['water is a medium', 'l’eau est un milieu', 'מים הם תווך'],
    why: ['Water has particles, close together. Sound goes through it, even faster than through air.', 'L’eau a des particules, serrées. Le son la traverse, même plus vite que l’air.', 'במים יש חלקיקים, קרובים זה לזה. הקול עובר בהם, אפילו מהר יותר מאשר באוויר.'],
  },
  {
    id: 'storm', film: FILMS.storm, sound: SOUNDS.thunder, tools: ['wave', 'time', 'off'],
    name: ['The last job', 'Le dernier travail', 'העבודה האחרונה'],
    ask: ['Everything is wrong in this one. The storm is 1372 m away.', 'Ici, tout est faux. L’orage est à 1372 m.', 'כאן הכול לא נכון. הסערה במרחק 1372 m.'],
    fact: ['1372 m away · sound goes 343 m in 1 second', 'à 1372 m · le son fait 343 m en 1 seconde', 'במרחק 1372 m · הקול עובר 343 m בשנייה'],
    help: ['Pitch, loudness, time: fix all three.', 'Hauteur du son, intensité, moment : corrige les trois.', 'גובה הצליל, עוצמה, זמן: תקנו את שלושתם.'],
    wrong: { loud: 0, pitch: 4, start: 0 }, want: { pitch: [0, 1], loud: [2, 4], start: 5 }, real: { loud: 4 },
    miss: { pitch: ['Thunder rumbles: slow vibrations, few waves.', 'Le tonnerre gronde : des vibrations lentes, peu d’ondes.', 'רעם מרעים: רטט איטי, מעט גלים.'], start: ['How many seconds for 1372 m? Count from the flash.', 'Combien de secondes pour 1372 m ? Compte à partir de l’éclair.', 'כמה שניות ל-1372 m? ספרו מהברק.'], loud: ['Thunder is a huge push. A taller wave!', 'Le tonnerre est une énorme poussée. Une onde plus haute !', 'רעם הוא דחיפה ענקית. גל גבוה יותר!'] },
    told: ['A real storm. You fixed all three.', 'Un vrai orage. Tu as tout corrigé.', 'סערה אמיתית. תיקנתם את שלושתם.'], answer: ['loud, low, 4 seconds later', 'fort, grave, 4 secondes après', 'חזק, נמוך, 4 שניות אחר כך'],
    why: ['4 × 343 m = 1372 m. A big amplitude is loud; slow vibrations are low.', '4 × 343 m = 1372 m. Une grande amplitude : fort. Des vibrations lentes : grave.', '4 × 343 m = 1372 m. משרעת גדולה היא קול חזק; רטט איטי הוא צליל נמוך.'],
  },
]

const CREDITS = [
  { what: 'Blackbird, film and song', by: 'Larske', licence: 'CC BY-SA 3.0' },
  { what: 'The Cape Town noon gun, film and bang', by: 'Discott', licence: 'CC BY-SA 3.0' },
  { what: 'Apollo 15 hammer and feather, film', by: 'NASA', licence: 'public domain' },
  { what: 'Mosquito, photo', by: 'James Gathany, CDC', licence: 'public domain' },
  { what: 'Mosquito, sound', by: 'Muczek123', licence: 'CC BY-SA 4.0' },
  { what: 'Dolphin, photo', by: 'Alexander Vasenin', licence: 'CC BY-SA 3.0' },
  { what: 'A ship’s sonar pings, sound', by: 'Hydrargyrum', licence: 'CC BY-SA 3.0' },
  { what: 'Storm, photo', by: 'Maxime Raynal', licence: 'CC BY 2.0' },
  { what: 'Thunder, sound', by: 'Jud McCranie', licence: 'CC BY-SA 4.0' },
  { what: 'Drum, sound', by: 'Clngre', licence: 'CC BY-SA 3.0' },
  { what: 'Voice, sound', by: 'James P. Thomas (voicedoctor.net)', licence: 'CC BY 3.0' },
]

export const film = {
  title: ['Fix the Film', 'Répare le film', 'תקנו את הסרט'],
  found: ['Every film has its sound back.', 'Chaque film a retrouvé son son.', 'לכל סרט יש שוב את הקול שלו.'],
  list: [
    ...CLIPS.map((clip) => ({ id: clip.id, C: Clip, of: 1, name: clip.name, clip })),
    { id: 'studio', C: Studio, of: 0, name: ['Your studio', 'Ton studio', 'האולפן שלכם'], films: Object.values(FILMS), sounds: Object.values(SOUNDS), credits: CREDITS },
  ],
}
