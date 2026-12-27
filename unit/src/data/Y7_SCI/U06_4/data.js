// unit/src/data/Y7_SCI/U06_4/data.js: Science 6.4 Changes in the Earth, in the three parts of 6.1:
// a lesson of scenes, Build a Planet, and a quiz (Bowen, 27 December 2026). unit/README.md.
import { scenes } from './lesson/index.js'
import { planet } from './planet/index.js'
import { assessment } from './assessment.js'

export const U06_4_DATA = {
  meta: { id: 'U06_4', title: 'Changes in the Earth', track: 'Y7_SCI', icon: 'Mountain', vietnamese: false, hebrew: true, audio: false },
  scenes,
  planet,
  assessment,
}
