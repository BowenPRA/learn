// unit/src/data/Y7_SCI/U06_2/data.js: Science 6.2 Reflections of Sound, in the three parts of 6.1
// (Bowen, 25 December 2026): a lesson of scenes, Find It in the Dark, and a quiz. unit/README.md.
import { scenes } from './lesson/index.js'
import { dark } from './dark/index.js'
import { assessment } from './assessment.js'

export const U06_2_DATA = {
  meta: { id: 'U06_2', title: 'Reflections of Sound', track: 'Y7_SCI', icon: 'Waves', vietnamese: false, hebrew: true, audio: false },
  scenes,
  dark,
  assessment,
}
