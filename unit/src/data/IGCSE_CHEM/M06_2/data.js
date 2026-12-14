// unit/src/data/IGCSE_CHEM/M06_2/data.js
// IGCSE Chemistry 6.2 Reactions of Acids and Bases, a tutoring course (Bowen, 14 December
// 2026: "look for the chemistry units ... carefully port them over to learn in the new
// style ... crop some of the busy work, because I feel like those units were a little
// monotonous", then "Yes, pilot 6.2"). Cambridge IGCSE Chemistry 0620 (Extended), Wolsey
// Hall Module 6, Topic Two: book spreads 11.3 and 11.4 (pages 132-135). English only.
//
// The Dashboard's unit (src/data/IGCSE_CHEM/M06_2/) in the shape of Additional Maths 2.
// Kept as they were: the key words, the two tasks' items, the drawings and the quiz. The
// lesson keeps every slide with 13 scored blocks instead of 20 (notes.js says which went).
// Practice (12 questions), Questions (5 written answers, marked by how close the letters
// came to a model answer) and Source Analysis (3) became two step sets that mark each
// part: unit/content/IGCSE_CHEM/M06_2/questions.js and challenge.js. Games went: the
// Arcade is on the course page.
//
// Seven tasks (src/data/units.js), 130 XP on offer, the unit stops at 100: the lesson,
// key words, Equations (`symbolEq`), Spectator Strike (`ionicEq`), Exam questions, Exam
// challenge, the quiz. Every question is new: none is copied from the book's Checkup or a
// past paper. Worked examples in the deck are the book's own, as the student has the book.
import { notes } from './notes.js';
import { symbolEq } from './symbolEq.js';
import { ionicEq } from './ionicEq.js';
import { assessment } from './assessment.js';

export const M06_2_DATA = {
  meta: {
    id: 'M06_2',
    title: 'Reactions of Acids and Bases',
    desc: 'Name the salt an acid makes, write the three typical acid reactions as word and symbol equations, say which ones are neutralisations, and write the ionic equation that shows where the water comes from.',
    track: 'IGCSE_CHEM',
    icon: 'FlaskConical',
    vietnamese: false,
    hebrew: false,
    audio: false,
  },

  // The words the exam question is written in: review cards, then a quiz in English.
  realWords: [
    {
      word: 'Salt', isReal: true,
      def: 'An ionic compound formed when an acid reacts with a metal, a base or a carbonate. Its name comes from the metal and the acid.',
      sent: 'Zinc sulfate is the salt made from zinc and sulfuric acid.',
    },
    {
      word: 'Displace', isReal: true,
      def: 'To push something out and take its place. A metal displaces hydrogen from an acid.',
      sent: 'Iron displaces hydrogen from dilute sulfuric acid.',
    },
    {
      word: 'Base', isReal: true,
      def: 'A metal oxide or metal hydroxide. It reacts with an acid to give only a salt and water.',
      sent: 'Copper(II) oxide is a base that does not dissolve in water.',
    },
    {
      word: 'Alkali', isReal: true,
      def: 'A base that dissolves in water. Its solution contains hydroxide ions and turns litmus blue.',
      sent: 'Potassium hydroxide is an alkali.',
    },
    {
      word: 'Carbonate', isReal: true,
      def: 'A compound containing the carbonate ion, CO₃²⁻. With an acid it gives a salt, water and carbon dioxide.',
      sent: 'Marble is mostly calcium carbonate, so it fizzes in acid.',
    },
    {
      word: 'Neutralisation', isReal: true,
      def: 'A reaction with an acid that gives water as well as a salt. The reaction of an acid with a metal is not a neutralisation.',
      sent: 'The neutralisation of nitric acid by sodium hydroxide gives sodium nitrate and water.',
    },
    {
      word: 'Ionic equation', isReal: true,
      def: 'An equation that shows just the ions that take part in a reaction, with the spectator ions left out.',
      sent: 'The ionic equation for neutralisation by an alkali is H⁺ + OH⁻ → H₂O.',
    },
    {
      word: 'Spectator ion', isReal: true,
      def: 'An ion that is present in the solution but does not take part in the reaction. It appears unchanged on both sides of the equation.',
      sent: 'In this reaction the nitrate ion is a spectator ion.',
    },
    {
      word: 'Proton', isReal: true,
      def: 'A positive particle in the nucleus of an atom. A hydrogen ion, H⁺, is just a proton.',
      sent: 'When a hydrogen atom loses its electron, only a proton is left.',
    },
    {
      word: 'Proton donor', isReal: true,
      def: 'A substance that gives protons (hydrogen ions, H⁺) to another substance. Acids are proton donors.',
      sent: 'Sulfuric acid acts as a proton donor.',
    },
    {
      word: 'Proton acceptor', isReal: true,
      def: 'A substance that takes protons (hydrogen ions, H⁺) from another substance. Bases are proton acceptors.',
      sent: 'The oxide ion in magnesium oxide is a proton acceptor.',
    },
    {
      word: 'Indigestion', isReal: true,
      def: 'Pain caused by too much hydrochloric acid in the stomach. It is treated with a base that neutralises the extra acid.',
      sent: 'A tablet of magnesium hydroxide can relieve indigestion.',
    },
    {
      word: 'Slaked lime', isReal: true,
      def: 'The everyday name for calcium hydroxide, Ca(OH)₂. Farmers spread it on soil that is too acidic.',
      sent: 'The farmer spread slaked lime to raise the pH of the soil.',
    },
  ],

  // Equations (unit/src/tasks/SymbolEquation.jsx): eight fresh reactions, word equation to
  // balanced symbol equation. chemFormula.checkItem holds each one (tests/igcse-chem.test.mjs).
  symbolEq: { title: 'Equations', items: symbolEq },
  // Spectator Strike (unit/src/tasks/SpectatorStrike.jsx): seven reactions; every ion,
  // spectator and ionic equation comes from utils/ionicEquation.js.
  ionicEq: ionicEq,

  notes: notes,
  assessment: assessment,
};
