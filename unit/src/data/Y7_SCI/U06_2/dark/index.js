// "Find It in the Dark" (Science 6.2's activity, tasks/Scenes.jsx): six screens where sound does
// the looking. A bat (how far, then how far and where, then no echo at all), a boat (the shape of
// the sea floor, then a sunken ship), a submarine in a black cave, and a free echo studio.
import deckCredits from '../../../../../../classroom/content/y7-science/U06_2/images/CREDITS.json'
import bathroom from '../../../../../../classroom/content/y7-science/U06_2/images/bathroom.jpg'
import bedroom from '../../../../../../classroom/content/y7-science/U06_2/images/bedroom.jpg'
import canyon from '../../../../../../classroom/content/y7-science/U06_2/images/canyon.jpg'
import carpark from '../../../../../../classroom/content/y7-science/U06_2/images/carpark.jpg'
import cave from '../../../../../../classroom/content/y7-science/U06_2/images/cave-person.jpg'
import moon from '../../../../../../classroom/content/y7-science/U06_2/images/moon.jpg'
import rice from '../../../../../../classroom/content/y7-science/U06_2/images/rice.jpg'
import hearVoice from '../../../../../../classroom/content/y7-science/U06_1/images/hear-voice.mp3'
import blackbird from '../../U06_1/media/blackbird.mp3'
import cannon from '../../U06_1/media/gun.mp3'
import drumHit from '../../U06_1/media/drumhit.mp3'
import { PLACES } from '../../../../utils/echoMarks.js'
import { Bat } from './Bat.jsx'
import { Boat } from './Boat.jsx'
import { Sub } from './Sub.jsx'
import { Places } from './Places.jsx'

const STUDIO = [
  { id: 'cave', pic: cave, keep: '55% 60%', echo: PLACES.cave, name: ['Sơn Đoòng cave', 'Grotte de Sơn Đoòng', 'מערת סון דונג'], say: ['Echoes from every side, for a long time.', 'Des échos de tous les côtés, pendant longtemps.', 'הדים מכל הצדדים, במשך זמן רב.'] },
  { id: 'canyon', pic: canyon, keep: '60% 50%', echo: PLACES.canyon, name: ['A canyon', 'Un canyon', 'קניון'], say: ['One far wall: one clear echo after 1.5 seconds, then a second one.', 'Une paroi lointaine : un écho net après 1,5 seconde, puis un deuxième.', 'קיר רחוק אחד: הד ברור אחרי 1.5 שניות, ואחריו עוד אחד.'] },
  { id: 'carpark', pic: carpark, echo: PLACES.carpark, name: ['An empty car park', 'Un parking vide', 'חניון ריק'], say: ['Large, hard, smooth, flat walls: lots of echoes.', 'Des murs grands, durs, lisses et plats : beaucoup d’échos.', 'קירות גדולים, קשים, חלקים ושטוחים: הרבה הדים.'] },
  { id: 'bathroom', pic: bathroom, echo: PLACES.bathroom, name: ['A bathroom', 'Une salle de bains', 'חדר אמבטיה'], say: ['The walls are near, so the echoes come back very quickly.', 'Les murs sont proches : les échos reviennent très vite.', 'הקירות קרובים, ולכן ההדים חוזרים מהר מאוד.'] },
  { id: 'bedroom', pic: bedroom, echo: PLACES.bedroom, name: ['A bedroom', 'Une chambre', 'חדר שינה'], say: ['Beds and curtains are soft: almost no echo.', 'Les lits et les rideaux sont mous : presque pas d’écho.', 'מיטות ווילונות הם רכים: כמעט אין הד.'] },
  { id: 'rice', pic: rice, echo: PLACES.rice, name: ['A rice field', 'Une rizière', 'שדה אורז'], say: ['Nothing to hit, so nothing comes back.', 'Rien à toucher, donc rien ne revient.', 'אין במה לפגוע, אז שום דבר לא חוזר.'] },
  { id: 'moon', pic: moon, echo: null, name: ['The Moon', 'La Lune', 'הירח'] },
]
const SOUNDS = [
  { id: 'drum', url: drumHit, name: ['Drum', 'Tambour', 'תוף'] },
  { id: 'voice', url: hearVoice, use: [0.35, 1.15], name: ['Singer', 'Chanteuse', 'זמרת'] },
  { id: 'bird', url: blackbird, name: ['Blackbird', 'Merle', 'שחרור'] },
  { id: 'cannon', url: cannon, use: [0, 1.4], name: ['Cannon', 'Canon', 'תותח'] },
]

// The deck's photos and sounds the unit uses, from the deck's own list of who made them.
const WHAT = {
  'cave.jpg': 'Sơn Đoòng cave, photo', 'cave-person.jpg': 'A person in Sơn Đoòng, photo', 'cave-note.mp3': 'Flute note in a cave, sound', 'canyon-view.jpg': 'Dead Horse Point, photo', 'canyon.jpg': 'The canyon and the cliff, photo',
  'hard-room.jpg': 'Room with hard walls, photo', 'soft-room.jpg': 'Room with foam walls, photo', 'bathroom.jpg': 'Bathroom, photo', 'bedroom.jpg': 'Bedroom, photo', 'bat.jpg': 'Bat, photo', 'moth.webp': 'Moth, photo',
  'baby-scan.jpg': 'Ultrasound scan, picture', 'ship-sonar.jpg': 'The Ohio, sonar picture', 'ping.mp3': 'Sonar ping, sound', 'curtain.jpg': 'Curtain, photo', 'glass.jpg': 'Window, photo', 'carpet.jpg': 'Carpet, photo', 'tiles.jpg': 'Tiles, photo',
  'metal.jpg': 'Metal door, photo', 'foam.jpg': 'Foam, photo', 'carpark.jpg': 'Car park, photo', 'rice.jpg': 'Rice field, photo', 'moon.jpg': 'The Moon, photo',
}
const CREDITS = [
  ...deckCredits.filter((c) => WHAT[c.name]).map((c) => ({ what: WHAT[c.name], by: c.artist, licence: c.license })),
  { what: 'Trumpet at a canyon, film', by: 'Kelly Faus', licence: 'shown from YouTube', from: 'youtube.com' },
  { what: 'A balloon in two rooms, film', by: 'ECORE Acoustics', licence: 'shown from YouTube', from: 'youtube.com' },
  { what: 'A bat catching moths, film', by: 'Aaron Corcoran', licence: 'shown from YouTube', from: 'youtube.com' },
  { what: 'Drum, sound', by: 'Clngre', licence: 'CC BY-SA 3.0' },
  { what: 'Singer, sound', by: 'James P. Thomas (voicedoctor.net)', licence: 'CC BY 3.0' },
  { what: 'Blackbird, sound', by: 'Larske', licence: 'CC BY-SA 3.0' },
  { what: 'The Cape Town noon gun, sound', by: 'Discott', licence: 'CC BY-SA 3.0' },
]

export const dark = {
  title: ['Find It in the Dark', 'Trouve-le dans le noir', 'מוצאים בחושך'],
  found: ['You can see with sound.', 'On peut voir avec le son.', 'אפשר לראות בעזרת קול.'],
  list: [
    { id: 'near', C: Bat, of: 2, places: 'line', rounds: [{ at: 'far' }, { at: 'near' }], name: ['The bat: near or far?', 'La chauve-souris : proche ou loin ?', 'העטלף: קרוב או רחוק?'] },
    { id: 'where', C: Bat, of: 2, places: 'fan', rounds: [{ at: '2up' }, { at: null }], name: ['The bat: where is it?', 'La chauve-souris : où est-il ?', 'העטלף: איפה הוא?'] },
    { id: 'valley', C: Boat, of: 1, kind: 'valley', name: ['Under the sea', 'Sous la mer', 'מתחת לים'] },
    { id: 'wreck', C: Boat, of: 1, kind: 'wreck', name: ['The lost ship', 'Le bateau perdu', 'האונייה האבודה'] },
    { id: 'sub', C: Sub, of: 1, name: ['The black cave', 'La grotte noire', 'המערה השחורה'] },
    { id: 'places', C: Places, of: 0, name: ['Echo studio', 'Studio d’échos', 'אולפן ההדים'], places: STUDIO, sounds: SOUNDS, credits: CREDITS },
  ],
}
