// The words and the frame of the picture from the side (Side.jsx).
import { t } from '../../../components/scenes/kit.js'

/** The part of the picture a box shows. Upright only the Earth and the path; the Sun is a slice. */
export function sideView(box, { full = false, tall = 440 } = {}) {
  const upright = box.w < box.h * 1.15
  if (upright) { const W = Math.max(800, (tall * box.w) / box.h); const H = (W * box.h) / box.w; return { x: (full ? 1376 : 1350) - W, y: -H / 2, W, H, upright } }
  const k = Math.min(box.h / tall, box.w / 1366)
  return { x: 702 - box.w / k / 2, y: -box.h / k / 2, W: box.w / k, H: box.h / k, upright }
}

export const tiltNote = (lang) => t(lang, 'not to scale · the tilt is drawn 5 times too big', 'pas à l’échelle · l’inclinaison est 5 fois trop grande', 'לא בקנה מידה · הנטייה מצוירת פי 5 יותר מדי')
const MONTHS = [['Jan', 'janv.', 'ינו׳'], ['Feb', 'févr.', 'פבר׳'], ['Mar', 'mars', 'מרץ'], ['Apr', 'avr.', 'אפר׳'], ['May', 'mai', 'מאי'], ['Jun', 'juin', 'יוני'], ['Jul', 'juil.', 'יולי'], ['Aug', 'août', 'אוג׳'], ['Sep', 'sept.', 'ספט׳'], ['Oct', 'oct.', 'אוק׳'], ['Nov', 'nov.', 'נוב׳'], ['Dec', 'déc.', 'דצמ׳']]
const LONG = [['January', 'janvier', 'בינואר'], ['February', 'février', 'בפברואר'], ['March', 'mars', 'במרץ'], ['April', 'avril', 'באפריל'], ['May', 'mai', 'במאי'], ['June', 'juin', 'ביוני'], ['July', 'juillet', 'ביולי'], ['August', 'août', 'באוגוסט'], ['September', 'septembre', 'בספטמבר'], ['October', 'octobre', 'באוקטובר'], ['November', 'novembre', 'בנובמבר'], ['December', 'décembre', 'בדצמבר']]
const day = (lang, d) => (d === 1 && lang === 'fr' ? '1er' : d)
export const shortDate = (lang, [d, m]) => `${day(lang, d)} ${t(lang, ...MONTHS[m - 1])}`
export const longDate = (lang, [d, m]) => `${day(lang, d)} ${t(lang, ...LONG[m - 1])}`
