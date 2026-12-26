// Maths 9.2's quiz, as the quiz screen (tasks/Assessment.jsx) wants it: the questions of quiz.js, with
// the pictures of the four that are answered on one.
import { questions } from './quiz.js'
import { Ants, LongDogs, Pegs, TwoBoxes } from './QuizViews.jsx'

const VIEWS = { q1_dog: LongDogs, q3_table: TwoBoxes, q4_ants: Ants, q7_pegs: Pegs }

export const assessment = {
  timeLimit: 600,
  french: true,
  passages: [],
  questions: questions.map((q) => (VIEWS[q.id] ? { ...q, View: VIEWS[q.id] } : q)),
}
