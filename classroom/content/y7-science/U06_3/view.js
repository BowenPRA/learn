// content/y7-science/U06_3/view.js
// Where Hội An is on the title photo, in % of the picture. The camera was above
// EPIC's own "centroid" for this picture (epic_1b_20240420042159), so the place is a sum, not a guess.
import { HOI_AN } from './world.js'

const CAMERA = { lon: 111.401, lat: 17.974, disc: 1524 / 1560 } // disc: the Earth's width as a share of the picture's
const RAD = Math.PI / 180
const [lon, lat] = HOI_AN
export const EARTH_VIEW = {
  x: 50 + 50 * CAMERA.disc * Math.cos(lat * RAD) * Math.sin((lon - CAMERA.lon) * RAD),
  y: 50 - 50 * CAMERA.disc * (Math.cos(CAMERA.lat * RAD) * Math.sin(lat * RAD) - Math.sin(CAMERA.lat * RAD) * Math.cos(lat * RAD) * Math.cos((lon - CAMERA.lon) * RAD)),
}
