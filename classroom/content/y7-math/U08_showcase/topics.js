// content/y7-math/U08_showcase/topics.js
// The four topics, each with two models: the first pair on a topic builds
// model A, a second pair model B (a class of ten makes five pairs, so one
// topic gets two). The pair board (board.jsx) reads this list; the topic tiles
// in diagrams.js draw the same four by hand, because svg-audit can only check
// literal <text>.
//
// `id` is the key the board saves under in localStorage. Renaming an id
// silently drops the pairs on that topic on the classroom computer, so change
// the wording, never the id.
export const TOPICS = [
  {
    id: 'reflection',
    unit: '8.1',
    color: '#c25e12',
    name: ['Reflection', 'Réflexion', 'שיקוף'],
    verb: ['Fold it', 'Plier', 'לקפל'],
    models: [
      ['Card shapes', 'Formes en carton', 'צורות מקרטון'],
      ['Fold, cut, open', 'Plie, coupe, ouvre', 'קפלו, גזרו, פתחו'],
    ],
  },
  {
    id: 'rotation',
    unit: '8.1',
    color: '#1a5fa8',
    name: ['Rotation', 'Rotation', 'סיבוב'],
    verb: ['Turn it', 'Tourner', 'לסובב'],
    models: [
      ['Star on a pin', 'Étoile sur une attache', 'כוכב על סיכה'],
      ['Pinwheel', 'Moulinet', 'שבשבת'],
    ],
  },
  {
    id: 'quadrilaterals',
    unit: '5.3 + 8.1',
    color: '#5c2483',
    name: ['Quadrilaterals', 'Quadrilatères', 'מרובעים'],
    verb: ['Push it', 'Pousser', 'לדחוף'],
    models: [
      ['Square frame', 'Cadre carré', 'מסגרת ריבוע'],
      ['Rectangle frame', 'Cadre rectangle', 'מסגרת מלבן'],
    ],
  },
  {
    id: 'circles',
    unit: '8.2',
    color: '#4a8b23',
    name: ['Circles', 'Cercles', 'מעגלים'],
    verb: ['Roll it', 'Faire rouler', 'לגלגל'],
    models: [
      ['Wheel on a road', 'Roue sur une route', 'גלגל על כביש'],
      ['Plate hexagon', 'Hexagone sur une assiette', 'משושה על צלחת'],
    ],
  },
]
