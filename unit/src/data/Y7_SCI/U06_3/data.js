// unit/src/data/Y7_SCI/U06_3/data.js: Science 6.3 Structure of the Earth, in the three parts of 6.1
// (Bowen, 25 December 2026): a lesson of scenes, Move the World, and a quiz. unit/README.md.
import { scenes } from './lesson/index.js'
import { move } from './move/index.js'
import { assessment } from './assessment.js'

export const U06_3_DATA = {
  meta: { id: 'U06_3', title: 'Structure of the Earth', track: 'Y7_SCI', icon: 'Globe', vietnamese: false, hebrew: true, audio: false },
  scenes,
  move,
  assessment,
}
