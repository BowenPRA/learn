// unit/src/data/Y7_MATH/U09_1/data.js: Maths 9.1 Generating Sequences, the first maths unit in the
// three parts of Science 6.1 (Bowen, 26 December 2026: "a very high quality three task online
// module for math 9.1 like we did with the science units"): a lesson of scenes, Make the Beat, and
// a quiz. unit/README.md.
import { scenes } from './lesson/index.js'
import { beat } from './beat/index.js'
import { assessment } from './assessment.js'

export const U09_1_DATA = {
  meta: { id: 'U09_1', title: 'Generating Sequences', track: 'Y7_MATH', icon: 'ListOrdered', vietnamese: false, hebrew: true, audio: false },
  scenes,
  beat,
  assessment,
}
