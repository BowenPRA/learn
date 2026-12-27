// unit/src/data/Y7_SCI/U06_5/data.js: Science 6.5 Solar and Lunar Eclipses, in the three parts of 6.1
// (Bowen, 27 December 2026): a lesson of scenes, Who Goes Dark?, and a quiz. unit/README.md.
import { scenes } from './lesson/index.js'
import { dark65 } from './eclipse/index.js'
import { assessment } from './assessment.js'

export const U06_5_DATA = {
  meta: { id: 'U06_5', title: 'Solar and Lunar Eclipses', track: 'Y7_SCI', icon: 'Moon', vietnamese: false, hebrew: true, audio: false },
  scenes,
  dark65,
  assessment,
}
