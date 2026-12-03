// The one outside file the step-practice core uses: the maths-answer marker.
// src/utils/mathEquivalence.js imports nothing, so another app copies it beside
// this folder and points this line at it.
export { answersEquivalent, compileExpr } from '../utils/mathEquivalence.js';
// A `formula` step (Upper Secondary Maths 2): a typed side of a formula, any correct form.
export { markTyped } from '../utils/formula.js';
// A `calc` step (Year 12 Maths 3): a function of x with e, ln and roots, a value or a list of values.
export { markCalcBox, texOf, parseCalc, readTyped, readAsTex, toTex } from '../utils/calcExpr.js';
