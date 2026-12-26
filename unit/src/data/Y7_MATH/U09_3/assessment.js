// Maths 9.3's quiz, as the quiz screen (tasks/Assessment.jsx) wants it: the questions of quiz.js, with
// the pictures of the three that are answered on one.
import { questions } from './quiz.js'
import { Comics, Match, RuleDogs } from './QuizViews.jsx'

const VIEWS = { q4_comics: Comics, q6_signs: RuleDogs, q7_match: Match }

export const assessment = {
  timeLimit: 600,
  french: true,
  passages: [],
  questions: questions.map((q) => (VIEWS[q.id] ? { ...q, View: VIEWS[q.id] } : q)),
}
