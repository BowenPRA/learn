// What the unit quiz saves (src/tasks/Assessment.jsx), so a reload carries on and a second
// go can be only the questions got wrong (Bowen, 23 November 2026).
//
//   blob = { v: 1,
//            sitting?: { kind: 'all' | 'fix', ids, answers, idx, timeLeft },   a go part way
//            last?: { right: [ids], wrong: [ids], marks?, score?, answers? } }  the last handed in
//
// A quiz handed in before 23 November saved nothing here, so it has no `last`.

const isObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);

/** The last handed-in result, if it still fits the quiz as written: { right, wrong }. */
export function lastOf(saved, ids) {
  const l = isObj(saved) && isObj(saved.last) ? saved.last : null;
  if (!l || !Array.isArray(l.right) || !Array.isArray(l.wrong)) return null;
  const right = ids.filter((id) => l.right.includes(id));
  const wrong = ids.filter((id) => !right.includes(id));
  if (right.length + l.wrong.filter((id) => ids.includes(id)).length !== ids.length) return null;
  // A quiz marked out of its marks (Science Quarter 2 Review) also keeps the marks each
  // question earned and the total: { marks: { [id]: n }, score: { got, of } }, and from
  // 10 December 2026 the answers handed in: { answers: { [id]: answer } } (the teacher's
  // breakdown, src/pages/QuizAnswers.jsx). One handed in before then has no answers.
  return {
    right, wrong,
    ...(isObj(l.marks) ? { marks: l.marks } : null),
    ...(isObj(l.score) ? { score: l.score } : null),
    ...(isObj(l.answers) ? { answers: l.answers } : null),
  };
}

/** A go saved part way, if its questions are still in the quiz. */
export function sittingOf(saved, ids) {
  const s = isObj(saved) && isObj(saved.sitting) ? saved.sitting : null;
  if (!s || !Array.isArray(s.ids) || !s.ids.length || !s.ids.every((id) => ids.includes(id))) return null;
  return {
    kind: s.kind === 'fix' ? 'fix' : 'all', ids: s.ids, answers: isObj(s.answers) ? s.answers : {},
    idx: Math.min(Math.max(Number(s.idx) || 0, 0), s.ids.length - 1), timeLeft: Math.max(0, Number(s.timeLeft) || 0),
  };
}

export const blobOf = (last, sitting) => ({ v: 1, ...(last ? { last } : null), ...(sitting ? { sitting } : null) });

/**
 * The result after a go: a whole quiz replaces the last result; a fix go keeps what was
 * right and adds what it put right. `correct` = ids answered right on this go.
 */
export function mergeResult(kind, last, ids, roundIds, correct) {
  const right = kind === 'fix' && last
    ? ids.filter((id) => last.right.includes(id) || (roundIds.includes(id) && correct.includes(id)))
    : ids.filter((id) => correct.includes(id));
  return { right, wrong: ids.filter((id) => !right.includes(id)) };
}

/** For the unit page's tile: how many questions the last go got wrong (none while a go is open). */
export const quizToFix = (saved, ids) => (sittingOf(saved, ids) ? 0 : lastOf(saved, ids)?.wrong.length || 0);
