// The one outside file the step-practice core uses: the maths-answer marker.
// src/utils/mathEquivalence.js imports nothing, so another app copies it beside
// this folder and points this line at it.
export { answersEquivalent, compileExpr } from '../utils/mathEquivalence.js';
// A `formula` step (Upper Secondary Maths 2): a typed side of a formula, any correct form.
export { markTyped } from '../utils/formula.js';
