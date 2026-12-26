// Maths 9.1's quiz, as the quiz screen (tasks/Assessment.jsx) wants it: the questions of quiz.js, with
// the pictures of the three that are answered on one.
import { questions } from './quiz.js'
import { Lift, Machines, PriceBoard } from './QuizViews.jsx'

const VIEWS = { q1_lift: Lift, q3_board: PriceBoard, q6_machine: Machines }

export const assessment = {
  timeLimit: 600,
  french: true,
  passages: [],
  questions: questions.map((q) => (VIEWS[q.id] ? { ...q, View: VIEWS[q.id] } : q)),
}
