// src/lib/answers.js
// The colours and the small logic of the answers in components/Answers.jsx.
import { useState } from 'react'

// Green means "this is the answer", and nothing else on a slide that uses these.
export const ANSWER = '#3d7a1c' // carries white text at 5.3:1
export const ANSWER_DARK = '#2c5a13'
export const ANSWER_TINT = '#eaf5e1'

/** A question with choices: `right` is the index of the right one. Tapping a wrong one crosses it out. */
export function useChoice(right) {
  const [open, setOpen] = useState(false)
  const [wrong, setWrong] = useState([])
  return {
    open,
    pick: (i) => { if (i === right) setOpen(true); else if (!open) setWrong((w) => (w.includes(i) ? w : [...w, i])) },
    toggle: () => { setOpen((o) => !o); setWrong([]) },
    state: (i) => (open ? (i === right ? 'right' : 'faded') : wrong.includes(i) ? 'wrong' : 'idle'),
  }
}
