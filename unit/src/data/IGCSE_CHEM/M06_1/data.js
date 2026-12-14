// unit/src/data/IGCSE_CHEM/M06_1/data.js
// IGCSE Chemistry 6.1 Acids, Bases and Alkalis, a tutoring course (Bowen, 14 December 2026:
// "now do 6.1", after the 6.2 pilot). Cambridge IGCSE Chemistry 0620 (Extended), Wolsey Hall
// Module 6, Topic One: book spreads 11.1 and 11.2 (pages 128-131). English only.
//
// The Dashboard's unit (src/data/IGCSE_CHEM/M06_1/) in the shape 6.2 set. Kept as they were:
// the key words, the drawings and the quiz; the Formulae items with the two acid hints
// shortened (the slot now reads "Positive ion"). The lesson keeps every slide with 13 scored
// blocks instead of 20 (notes.js says which went). Practice, Questions and Source Analysis
// became two step sets: unit/content/IGCSE_CHEM/M06_1/questions.js and challenge.js.
//
// Six tasks (src/data/units.js), 110 XP on offer, the unit stops at 100: the lesson, key
// words, Formulae (`formulaWrite`), Exam questions, Exam challenge, the quiz. Every question
// is new: none is copied from the book's Checkup or a past paper.
import { notes } from './notes.js';
import { formulaWrite } from './formulaWrite.js';
import { assessment } from './assessment.js';

export const M06_1_DATA = {
  meta: {
    id: 'M06_1',
    title: 'Acids, Bases and Alkalis',
    desc: 'Name the lab acids and alkalis, tell a base from an alkali, read litmus, methyl orange, thymolphthalein and universal indicator, use the pH scale, and tell a strong acid from a concentrated one.',
    track: 'IGCSE_CHEM',
    icon: 'FlaskConical',
    vietnamese: false,
    hebrew: false,
    audio: false,
  },

  // The words the exam question is written in: review cards, then a quiz in English.
  realWords: [
    {
      word: 'Acid', isReal: true,
      def: 'A compound that dissolves in water to give hydrogen ions, H⁺. Its solution turns litmus red and has a pH below 7.',
      sent: 'Hydrochloric acid is one of the four acids used in the lab.',
    },
    {
      word: 'Base', isReal: true,
      def: 'An oxide or a hydroxide of a metal. Most bases do not dissolve in water.',
      sent: 'Magnesium oxide is a base.',
    },
    {
      word: 'Alkali', isReal: true,
      def: 'A base that dissolves in water. Its solution contains hydroxide ions, OH⁻, and turns litmus blue.',
      sent: 'Sodium hydroxide is an alkali, but copper(II) oxide is not.',
    },
    {
      word: 'Corrosive', isReal: true,
      def: 'Able to attack and eat away skin, metals and other materials.',
      sent: 'Concentrated acids are corrosive, so they carry a hazard symbol.',
    },
    {
      word: 'Dilute', isReal: true,
      def: 'Describes a solution with only a little of the dissolved substance in a lot of water.',
      sent: 'We use dilute hydrochloric acid in most experiments.',
    },
    {
      word: 'Concentrated', isReal: true,
      def: 'Describes a solution with a lot of the dissolved substance in only a little water.',
      sent: 'Concentrated sulfuric acid must be handled with great care.',
    },
    {
      word: 'Indicator', isReal: true,
      def: 'A substance whose colour shows whether a solution is acidic or alkaline.',
      sent: 'Methyl orange is an indicator that turns yellow in an alkali.',
    },
    {
      word: 'Litmus', isReal: true,
      def: 'A purple dye from lichens, used as a solution or on paper. Acids turn it red and alkalis turn it blue.',
      sent: 'The vinegar turned blue litmus paper red.',
    },
    {
      word: 'Neutral', isReal: true,
      def: 'Neither acidic nor alkaline. A neutral solution has a pH of exactly 7.',
      sent: 'Pure water and sugar solution are both neutral.',
    },
    {
      word: 'pH scale', isReal: true,
      def: 'A scale of numbers from 0 to 14 that shows how acidic or alkaline a solution is. Below 7 is acidic and above 7 is alkaline.',
      sent: 'Lemon juice is near the acidic end of the pH scale.',
    },
    {
      word: 'Universal indicator', isReal: true,
      def: 'A mixture of indicators that changes colour right across the pH scale, so its colour gives the pH.',
      sent: 'The soap solution turned universal indicator blue.',
    },
    {
      word: 'Dissociate', isReal: true,
      def: 'To break up into ions. An acid dissociates in water to give hydrogen ions.',
      sent: 'In water, hydrogen chloride molecules dissociate into H⁺ and Cl⁻ ions.',
    },
    {
      word: 'Strong acid', isReal: true,
      def: 'An acid that is completely dissociated into ions in solution.',
      sent: 'Nitric acid is a strong acid.',
    },
    {
      word: 'Weak acid', isReal: true,
      def: 'An acid that is only partially dissociated into ions in solution. Its dissociation is reversible.',
      sent: 'The citric acid in oranges is a weak acid.',
    },
  ],

  // Formulae (unit/src/tasks/FormulaWrite.jsx): ten acids, alkalis and bases from the
  // charges on their ions. tests/igcse-chem.test.mjs checks each is neutral, in its smallest numbers.
  formulaWrite: { title: 'Formulae', items: formulaWrite },

  notes: notes,
  assessment: assessment,
};
