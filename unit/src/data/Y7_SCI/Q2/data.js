// unit/src/data/Y7_SCI/Q2/data.js — the Science Quarter 2 Review: the paper's 18 questions,
// marked out of its 50 marks, one go, no help (assessment.js). English, French and Hebrew.
// The review went live alone (Bowen, 10 December 2026: "can we get the test up in a few
// minutes for my hebrew student to use?"); the answers walk-through (notes.js) followed.
import { assessment } from './assessment.js'
import { notes } from './notes.js'

export const Q2_DATA = {
  meta: {
    id: 'Q2',
    title: 'Quarter 2 Review',
    desc: 'The Year 7 Science Quarter 2 paper: forces and energy, living things, materials.',
    track: 'Y7_SCI',
    icon: 'ClipboardCheck',
    vietnamese: false,
    hebrew: true,
    audio: false,
  },
  assessment,
  notes: notes,
}
