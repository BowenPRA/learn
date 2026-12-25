// unit/src/data/Y7_SCI/U06_1/data.js: Science 6.1 Sound Waves, the first unit in three parts
// (Bowen, 25 December 2026): a lesson of scenes, Fix the Film, and a quiz. unit/README.md.
import { scenes } from './lesson/index.js'
import { film } from './film/index.js'
import { assessment } from './assessment.js'

export const U06_1_DATA = {
  meta: { id: 'U06_1', title: 'Sound Waves', track: 'Y7_SCI', icon: 'Waves', vietnamese: false, hebrew: true, audio: false },
  scenes,
  film,
  assessment,
}
