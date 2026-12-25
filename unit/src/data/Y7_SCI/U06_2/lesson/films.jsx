// SCREENS 2 and 9: the classroom deck's trumpet at a canyon, and its bat hunting a moth.
import canyonView from '../../../../../../classroom/content/y7-science/U06_2/images/canyon-view.jpg'
import batPic from '../../../../../../classroom/content/y7-science/U06_2/images/bat.jpg'
import { BAT, CANYON } from '../../../../../../classroom/content/y7-science/U06_2/levels.js'
import FilmStrip from './FilmStrip.jsx'
import { BACK, OUT } from './guesses.js'

// He stops at 32.93 s; the canyon plays on, 1.5 seconds behind him, then a second, quieter echo.
const STOP = 32.93
const TRUMPET = {
  film: { id: 'HTZi1MzHSac', from: 27.3, to: 36.3, levels: CANYON, title: ['A trumpet at a canyon', 'Une trompette devant un canyon', 'חצוצרה מול קניון'] },
  photo: { src: canyonView, size: { w: 1280, h: 853 }, keep: [0.5, 0.55], alt: ['A deep canyon with flat red walls of rock', 'Un canyon profond, avec des parois de roche rouge', 'קניון עמוק עם קירות סלע אדומים'] },
  right: [STOP - 0.1, 36.3],
  zones: [[27.3, OUT], [STOP, BACK]],
  mark: { at: STOP, words: ['he stops', 'il s’arrête', 'הוא מפסיק'] },
  words: {
    ready: ['A man plays his trumpet to a canyon. Then he stops.', 'Un homme joue de la trompette devant un canyon. Puis il s’arrête.', 'איש מנגן בחצוצרה מול קניון. ואז הוא מפסיק.'],
    listen: ['Listen. What happens when he stops?', 'Écoute. Que se passe-t-il quand il s’arrête ?', 'הקשיבו. מה קורה כשהוא מפסיק?'],
    label: ['how loud the sound is', 'la force du son', 'כמה חזק הקול'],
    ask: ['Tap the part of the sound that the canyon made.', 'Touche la partie du son faite par le canyon.', 'לחצו על החלק של הקול שהקניון עשה.'],
    help: ['Tap the white sound strip. When did the man stop?', 'Touche la bande blanche. Quand l’homme s’est-il arrêté ?', 'לחצו על הפס הלבן. מתי האיש הפסיק?'],
    early: ['Here the man was still playing. Tap after he stops.', 'Ici, l’homme jouait encore. Touche après son arrêt.', 'כאן האיש עדיין ניגן. לחצו אחרי שהוא מפסיק.'],
    late: ['Tap after he stops.', 'Touche après son arrêt.', 'לחצו אחרי שהוא מפסיק.'],
    answer: ['the canyon', 'le canyon', 'הקניון'],
    told: ['He stopped. The canyon was still playing!', 'Il s’est arrêté. Le canyon jouait encore !', 'הוא הפסיק. הקניון עדיין ניגן!'],
    why: ['The sound of his trumpet hit the wall of rock and came back to him.', 'Le son de sa trompette a touché la paroi de roche et il est revenu.', 'הקול של החצוצרה פגע בקיר הסלע וחזר אליו.'],
  },
}

// From 40.4 s the calls come as fast as they get: the bat is on the moth.
const HUNT = {
  film: { id: 'MgRh_Q_xwys', from: 37.6, to: 44, levels: BAT, zoom: 1.25, filter: 'brightness(1.9) contrast(1.05)', title: ['A bat hunting a moth', 'Une chauve-souris chasse un papillon de nuit', 'עטלף צד עש'] },
  photo: { src: batPic, size: { w: 1300, h: 1241 }, keep: [0.5, 0.2], alt: ['A bat flying at night', 'Une chauve-souris qui vole la nuit', 'עטלף עף בלילה'] },
  right: [40.4, 43.8],
  zones: [[37.6, OUT], [40.4, BACK]],
  words: {
    ready: ['A bat hunts a moth in the dark. It calls, and listens for the echo.', 'Une chauve-souris chasse un papillon de nuit. Elle crie, et écoute l’écho.', 'עטלף צד עש בחושך. הוא קורא, ומקשיב להד.'],
    listen: ['Listen to the calls. What changes?', 'Écoute les cris. Qu’est-ce qui change ?', 'הקשיבו לקריאות. מה משתנה?'],
    label: ['the bat’s calls', 'les cris de la chauve-souris', 'הקריאות של העטלף'],
    ask: ['Tap the calls the bat made when it was very near the moth.', 'Touche les cris faits tout près du papillon.', 'לחצו על הקריאות שהעטלף עשה כשהוא היה קרוב מאוד לעש.'],
    help: ['Tap the sound strip. Each white line is one call.', 'Touche la bande du son. Chaque trait blanc est un cri.', 'לחצו על פס הקול. כל קו לבן הוא קריאה אחת.'],
    early: ['Here it calls slowly: it waits a long time for each echo. Is the moth near or far?', 'Ici, elle crie lentement : elle attend longtemps chaque écho. Le papillon est-il proche ou loin ?', 'כאן הוא קורא לאט: הוא מחכה הרבה זמן לכל הד. העש קרוב או רחוק?'],
    late: ['Here it is quiet: the hunt is over. Tap a little earlier.', 'Ici, c’est le silence : la chasse est finie. Touche un peu avant.', 'כאן שקט: הציד נגמר. לחצו קצת לפני.'],
    answer: ['very near', 'tout près', 'קרוב מאוד'],
    told: ['Nearer and nearer: faster and faster.', 'De plus en plus près : de plus en plus vite.', 'קרוב יותר ויותר: מהר יותר ויותר.'],
    why: ['Near the moth, each echo comes back sooner, so the bat can call again sooner.', 'Près du papillon, chaque écho revient plus tôt : elle peut crier de nouveau plus tôt.', 'קרוב לעש כל הד חוזר מוקדם יותר, ולכן העטלף יכול לקרוא שוב מוקדם יותר.'],
  },
}

export const Trumpet = ({ lang, done, onDone }) => <FilmStrip lang={lang} done={done} onDone={onDone} {...TRUMPET} />
export const Hunt = ({ lang, done, onDone }) => <FilmStrip lang={lang} done={done} onDone={onDone} {...HUNT} />
