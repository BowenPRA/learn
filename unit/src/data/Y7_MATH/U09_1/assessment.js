// Maths 9.1's quiz, as the quiz screen (tasks/Assessment.jsx) wants it: the questions of quiz.js, with
// the pictures of the five that are answered on one.
import { questions } from './quiz.js'
import { FirstTwo, Lift, Machines, PriceBoard, Sort } from './QuizViews.jsx'

const VIEWS = { q1_lift: Lift, q3_board: PriceBoard, q4_back: FirstTwo, q6_machine: Machines, q7_sort: Sort }

export const assessment = {
  timeLimit: 600,
  french: true,
  passages: [],
  questions: questions.map((q) => (VIEWS[q.id] ? { ...q, View: VIEWS[q.id] } : q)),
}
