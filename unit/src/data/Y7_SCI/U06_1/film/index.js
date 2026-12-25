// "Fix the Film" (Science 6.1's activity): six short clips, then a free studio. Made simpler on
// 25 December 2026, at Mr Bowen's word: there is no timeline to drag a sound along any more.
//   three with the wrong sound: the blackbird (more waves), the storm (a taller wave), and the
//     mosquito, which needs both. `want` is a range of levels, because "how loud is a mosquito"
//     has no one answer
//   three with no sound: the cannon, the Moon, the sea. Tap an answer and the film plays with it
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
import birdSong from '../media/blackbird.mp3'
import gunFilm from '../media/gun.mp4'
import gunPoster from '../media/gun.jpg'
import gunBang from '../media/gun.mp3'
import moonFilm from '../media/moon.mp4'
import moonPoster from '../media/moon.jpg'

// `cue`: when a sound starts in the studio, in seconds
const FILMS = {
  bird: { id: 'bird', name: ['A blackbird', 'Un merle', 'שחרור'], film: birdFilm, poster: birdPoster, secs: 5, cue: 0.5 },
  mosquito: { id: 'mosquito', name: ['A mosquito', 'Un moustique', 'יתוש'], photo: mosquito, size: { w: 1000, h: 563 }, secs: 5, cue: 0.5 },
  cannon: { id: 'cannon', name: ['The cannon', 'Le canon', 'התותח'], film: gunFilm, poster: gunPoster, secs: 5.25, cue: 1 },
  moon: { id: 'moon', name: ['On the Moon', 'Sur la Lune', 'על הירח'], film: moonFilm, poster: moonPoster, secs: 5, cue: 2.75 },
  dolphin: { id: 'dolphin', name: ['Under the sea', 'Sous la mer', 'מתחת לים'], photo: dolphin, size: { w: 1200, h: 900 }, secs: 5, cue: 0.5 },
  storm: { id: 'storm', name: ['A storm', 'Un orage', 'סערה'], photo: lightning, size: { w: 1200, h: 675 }, keep: [0.35, 0.5], secs: 7, cue: 2.5, effects: [{ at: 0.5, kind: 'flash' }] },
}
const SOUNDS = {
  bird: { id: 'bird', name: ['Blackbird', 'Merle', 'שחרור'], url: birdSong, own: 4 },
  mosquito: { id: 'mosquito', name: ['Mosquito', 'Moustique', 'יתוש'], url: hearMosquito, own: 4, gain: 1.9, from: 0.22 },
  cannon: { id: 'cannon', name: ['Cannon', 'Canon', 'תותח'], url: gunBang, own: 1 },
  drum: { id: 'drum', name: ['Drum', 'Tambour', 'תוף'], url: hearDrum, own: 1, gain: 1.2 },
  ping: { id: 'ping', name: ['Ship’s ping', 'Ping d’un bateau', 'פינג של אונייה'], url: ping, own: 3 },
  voice: { id: 'voice', name: ['Voice', 'Voix', 'קול של זמרת'], url: hearVoice, own: 3, gain: 1.6 },
  thunder: { id: 'thunder', name: ['Thunder', 'Tonnerre', 'רעם'], url: thunder, own: 0, gain: 1.2 },
}

const CLIPS = [
  // ── the sound is wrong ──
  {
    id: 'bird', film: FILMS.bird, sound: SOUNDS.bird, start: FILMS.bird.cue, tools: ['waves'],
    name: ['The blackbird', 'Le merle', 'השחרור'],
    ask: ['This small bird sounds like a monster. Fix its sound.', 'Ce petit oiseau a une voix de monstre. Répare son chant.', 'הציפור הקטנה הזאת נשמעת כמו מפלצת. תקנו את הקול שלה.'],
    help: ['Press − or + to change the number of waves. Listen each time.', 'Appuie sur − ou + pour changer le nombre d’ondes. Écoute à chaque fois.', 'לחצו על − או + כדי לשנות את מספר הגלים. הקשיבו בכל פעם.'],
    ready: ['Does it sound like a small bird now? Then press Check.', 'On dirait un petit oiseau maintenant ? Alors appuie sur Vérifier.', 'עכשיו זה נשמע כמו ציפור קטנה? אז לחצו על בדיקה.'],
    wrong: { loud: 3, pitch: 1 }, want: { pitch: [3, 4] }, real: { loud: 3 },
    miss: { pitch: ['A blackbird’s voice vibrates about 2600 times a second. More waves!', 'La voix d’un merle vibre environ 2600 fois par seconde. Plus d’ondes !', 'הקול של שחרור רוטט בערך 2600 פעמים בשנייה. יותר גלים!'] },
    told: ['That is its real song.', 'C’est son vrai chant.', 'זו השירה האמיתית שלו.'], answer: ['a higher pitch', 'un son plus aigu', 'צליל גבוה יותר'],
    why: ['More waves in the same time: faster vibrations, a higher pitch.', 'Plus d’ondes dans le même temps : des vibrations plus rapides, un son plus aigu.', 'יותר גלים באותו זמן: רטט מהיר יותר, צליל גבוה יותר.'],
  },
  {
    id: 'storm', film: FILMS.storm, sound: SOUNDS.thunder, start: FILMS.storm.cue, tools: ['height'],
    name: ['The storm', 'L’orage', 'הסערה'],
    ask: ['This big storm is too quiet. Fix the thunder.', 'On entend à peine ce gros orage. Répare le tonnerre.', 'הסערה הגדולה הזאת שקטה מדי. תקנו את הרעם.'],
    help: ['Press − or + to change the height of the wave. Listen each time.', 'Appuie sur − ou + pour changer la hauteur de l’onde. Écoute à chaque fois.', 'לחצו על − או + כדי לשנות את גובה הגל. הקשיבו בכל פעם.'],
    ready: ['Does it sound like a big storm now? Then press Check.', 'On dirait un gros orage maintenant ? Alors appuie sur Vérifier.', 'עכשיו זה נשמע כמו סערה גדולה? אז לחצו על בדיקה.'],
    wrong: { loud: 1, pitch: 0 }, want: { loud: [3, 4] }, real: { loud: 4 },
    miss: { loud: ['Thunder is a huge push. A taller wave!', 'Le tonnerre est une énorme poussée. Une onde plus haute !', 'רעם הוא דחיפה ענקית. גל גבוה יותר!'] },
    told: ['Now that is a storm!', 'Voilà un vrai orage !', 'עכשיו זו סערה!'], answer: ['a louder sound', 'un son plus fort', 'קול חזק יותר'],
    why: ['A big amplitude is a big push: a loud sound.', 'Une grande amplitude, c’est une grande poussée : un son fort.', 'משרעת גדולה היא דחיפה גדולה: קול חזק.'],
  },
  {
    id: 'mosquito', film: FILMS.mosquito, sound: { ...SOUNDS.mosquito, loop: true }, start: FILMS.mosquito.cue, tools: ['height', 'waves'],
    name: ['The mosquito', 'Le moustique', 'היתוש'],
    ask: ['This mosquito sounds like a lorry. Fix its sound.', 'Ce moustique fait un bruit de camion. Répare le son.', 'היתוש הזה נשמע כמו משאית. תקנו את הקול שלו.'],
    help: ['Two things are wrong. Change the height and the number of waves.', 'Deux choses ne vont pas. Change la hauteur de l’onde et le nombre d’ondes.', 'שני דברים לא נכונים. שנו את גובה הגל ואת מספר הגלים.'],
    ready: ['Does it sound like a small mosquito now? Then press Check.', 'On dirait un petit moustique maintenant ? Alors appuie sur Vérifier.', 'עכשיו זה נשמע כמו יתוש קטן? אז לחצו על בדיקה.'],
    wrong: { loud: 3, pitch: 1 }, want: { pitch: [3, 4], loud: [0, 1] }, real: { loud: 1 },
    miss: { pitch: ['Its wings beat about 700 times a second. Many more waves!', 'Ses ailes battent environ 700 fois par seconde. Beaucoup plus d’ondes !', 'הכנפיים שלו רוטטות בערך 700 פעמים בשנייה. הרבה יותר גלים!'], loud: ['Tiny wings make tiny pushes. A smaller wave!', 'De petites ailes font de petites poussées. Une onde plus petite !', 'כנפיים קטנות עושות דחיפות קטנות. גל נמוך יותר!'] },
    told: ['Now it is a mosquito. Watch your arm!', 'Voilà un moustique. Attention à ton bras !', 'עכשיו זה יתוש. שימו לב ליד!'], answer: ['quiet and high', 'faible et aigu', 'שקט וגבוה'],
    why: ['Fast wings: many waves, a high pitch. Small wings: a small amplitude, a quiet sound.', 'Des ailes rapides : beaucoup d’ondes, un son aigu. De petites ailes : une petite amplitude, un son faible.', 'כנפיים מהירות: הרבה גלים, צליל גבוה. כנפיים קטנות: משרעת קטנה, קול שקט.'],
  },
  // ── the sound is missing ──
  {
    id: 'gun', film: FILMS.cannon, sound: SOUNDS.cannon,
    name: ['The cannon', 'Le canon', 'התותח'],
    ask: ['You are far from this cannon. When do you hear the BOOM?', 'Tu es loin de ce canon. Quand entends-tu le BOUM ?', 'אתם עומדים רחוק מהתותח. מתי שומעים את הבום?'],
    pick: [
      { id: 'before', words: ['before the smoke', 'avant la fumée', 'לפני העשן'], fix: { start: 0 }, miss: ['The cannon has not pushed the air yet. No push, no sound.', 'Le canon n’a pas encore poussé l’air. Pas de poussée, pas de son.', 'התותח עוד לא דחף את האוויר. אין דחיפה, אין קול.'] },
      { id: 'with', words: ['with the smoke', 'avec la fumée', 'יחד עם העשן'], fix: { start: 1 }, miss: ['That is what you hear right next to it. But you are far away.', 'C’est ce qu’on entend juste à côté. Mais toi, tu es loin.', 'כך שומעים ממש ליד התותח. אבל אתם רחוקים.'] },
      { id: 'after', words: ['after the smoke', 'après la fumée', 'אחרי העשן'], fix: { start: 3 }, right: true },
    ],
    told: ['You see it first, and hear it later.', 'On le voit d’abord, on l’entend après.', 'קודם רואים, אחר כך שומעים.'],
    why: ['Light gets to you almost at once. Sound is slower.', 'La lumière arrive presque tout de suite. Le son est plus lent.', 'האור מגיע אליכם כמעט מיד. הקול איטי יותר.'],
  },
  {
    id: 'moon', film: FILMS.moon, sound: SOUNDS.drum,
    name: ['On the Moon', 'Sur la Lune', 'על הירח'],
    ask: ['An astronaut on the Moon drops a hammer. What do you hear?', 'Sur la Lune, un astronaute lâche un marteau. Qu’entend-on ?', 'אסטרונאוט על הירח מפיל פטיש. מה שומעים?'],
    fact: ['a real film from Apollo 15, 1971', 'un vrai film d’Apollo 15, 1971', 'סרט אמיתי מאפולו 15, 1971'],
    pick: [
      { id: 'nothing', words: ['nothing', 'rien', 'כלום'], fix: { off: true }, right: true },
      { id: 'quiet', words: ['a quiet sound', 'un son faible', 'קול שקט'], fix: { loud: 1, start: 2.75 }, miss: ['Quieter, but still a sound. What is missing on the Moon?', 'Plus faible, mais c’est encore un son. Que manque-t-il sur la Lune ?', 'שקט יותר, אבל זה עדיין קול. מה חסר על הירח?'] },
      { id: 'boom', words: ['a loud BOOM', 'un grand BOUM', 'בום חזק'], fix: { loud: 3, start: 2.75 }, miss: ['Sound needs particles to pass the push on. Is there air on the Moon?', 'Le son a besoin de particules pour passer la poussée. Y a-t-il de l’air sur la Lune ?', 'קול צריך חלקיקים שיעבירו את הדחיפה. יש אוויר על הירח?'] },
    ],
    told: ['Silence. There is no air on the Moon.', 'Le silence. Il n’y a pas d’air sur la Lune.', 'שקט. אין אוויר על הירח.'],
    why: ['A vacuum has no particles to vibrate. Astronauts talk to each other by radio.', 'Dans le vide, il n’y a pas de particules pour vibrer. Les astronautes se parlent par radio.', 'בריק אין חלקיקים שירטטו. אסטרונאוטים מדברים ביניהם ברדיו.'],
  },
  {
    id: 'sea', film: FILMS.dolphin, sound: SOUNDS.ping,
    name: ['Under the sea', 'Sous la mer', 'מתחת לים'],
    ask: ['A ship sends a ping. Does the dolphin hear it under water?', 'Un bateau envoie un « ping ». Le dauphin l’entend-il sous l’eau ?', 'אונייה שולחת פינג. האם הדולפין שומע אותו מתחת למים?'],
    pick: [
      { id: 'no', words: ['no, water stops it', 'non, l’eau l’arrête', 'לא, המים עוצרים אותו'], fix: { off: true }, miss: ['Is water a vacuum? What is water made of?', 'L’eau, est-ce le vide ? De quoi l’eau est-elle faite ?', 'האם מים הם ריק? ממה מים עשויים?'] },
      { id: 'yes', words: ['yes, through the water', 'oui, à travers l’eau', 'כן, דרך המים'], fix: { loud: 2, start: 0.5 }, right: true },
    ],
    told: ['The dolphin hears it very well.', 'Le dauphin l’entend très bien.', 'הדולפין שומע אותו מצוין.'],
    why: ['Water has particles, close together. Sound goes through it, even faster than through air.', 'L’eau a des particules, serrées. Le son la traverse, même plus vite que l’air.', 'במים יש חלקיקים, קרובים זה לזה. הקול עובר בהם, אפילו מהר יותר מאשר באוויר.'],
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
