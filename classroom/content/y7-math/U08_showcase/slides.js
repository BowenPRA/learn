// content/y7-math/U08_showcase/slides.js
// Year 7 Mathematics · the Unit 8 model task, for the Quarter 2 showcase on
// Monday 14 December, 3:30–4:15 (Mr Bowen, 8 December 2026: "students work in
// pairs to create models to show off units 8.1: Reflection, Rotation,
// Quadrilaterals, Circles … a shape made of cardboard that can be folded on its
// symmetry or a star that rotates to show its order of rotation").
//
// A TASK LAUNCH, not a lesson, in the shape of Q1's poster launch
// (T03_poster-showcase): it sets the task, shows what each finished model looks
// like and what it does, deals the pairs out, and rehearses the minute each
// pair will spend in front of a parent. One topic per pair; a second pair on a
// topic builds that topic's model B.
//
// THREE THINGS SHAPE THIS DECK.
//
// 1. A MODEL MOVES. The starter asks how to show symmetry without words;
//    slide 2 asks what the model should do; slide 3 answers: it folds, turns,
//    pushes or rolls. Every topic slide shows the finished model and the
//    sentences that go with it.
//
// 2. QUADRILATERALS ARE THE ONE THAT NEEDS A WIDGET. Fold, turn and roll were
//    shown moving in 8.1 (Mirror Lines, Tracing Paper) and 8.2 (Slide the
//    Line). The push is new: Push the Frame (push.jsx) leans 5.3's square
//    frame into a rhombus and the rectangle into a parallelogram, and shows
//    what changes and what stays.
//
// 3. THE PAIR HAS TO SAY IT, IN ENGLISH. Each topic slide gives that model's
//    four sentences in the order of the frame on slide 14; slide 13 is Mr
//    Bowen saying his own (his 8.1 pizza, on a split pin). The sentences stay
//    English in French and Hebrew too: it is the English they will say on
//    Monday. Slide 14 carries the glosses.
//
// ENGLISH, FRENCH AND HEBREW (as 8.1 and 8.2). Every string has an …Fr and an
// …He twin and no …Vn twin; the diagrams stay English. Hebrew conventions as on
// 8.1: the plural imperative, Mr Bowen = מר בואן. English inside a Hebrew line
// sits in Unicode isolates (ltr below), or its full stop and ! land on the
// wrong end. No Hebrew speaker has checked the Hebrew.
//
// COPY-DOWN: 2 written panels — the one-minute frame (14), my topic, model
// and partner (15). No drawing.
import { DIAGRAMS } from './diagrams.js'
import { PushFrame } from './push.jsx'
import { PairBoard } from './board.jsx'

const TEAL = '#0087a8'
const PURPLE = '#5c2483'
const ORANGE = '#c25e12'
const GREEN = '#4a8b23'
const BLUE = '#1a5fa8'

// a no-break space (French before : ; ? !), and English kept left to right in a Hebrew line
const NB = String.fromCharCode(0xa0)
const ltr = (s) => String.fromCharCode(0x2066) + s + String.fromCharCode(0x2069)
const ltrLines = (s) => s.split('\n').map((l) => (l.trim() ? ltr(l) : l)).join('\n')

const SAY = { tone: 'info', icon: 'MessageSquare', badge: 'Say', badgeFr: 'À dire', badgeHe: 'אומרים' }

// The four sentences a pair says beside each model (English in every language)
const SAY_FOLD =
  '**Watch:** I fold it here. The halves match.\n' +
  '**The key word is** line of symmetry.\n' +
  '**Be careful:** a parallelogram has **no** line of symmetry.\n' +
  '**Now you try:** fold the rectangle corner to corner. Do the halves match?'
const SAY_TURN =
  '**Watch:** I turn it. It fits **5 times** in one full turn.\n' +
  '**The key word is** order. Its order is 5.\n' +
  '**Be careful:** a shape that fits only once has order **1**.\n' +
  '**Now you try:** turn it and count.'
const SAY_PUSH =
  '**Watch:** I push the square. Now it is a **rhombus**.\n' +
  '**The sides** stay the same. **The angles** change.\n' +
  '**Be careful:** a rhombus is **not** a square. It has **2** lines of symmetry, not 4.\n' +
  '**Now you try:** stand it up. What is it now?'
const SAY_ROLL =
  '**Watch:** I roll it. When the spoke points down, it meets the road at **90°**.\n' +
  '**The key words are** radius and tangent.\n' +
  '**Be careful:** a tangent only **touches** the circle.\n' +
  '**Now you try:** where does the road touch the wheel?'
const MR_BOWEN =
  '**This is a model of** rotational symmetry.\n\n' +
  '**Watch:** I turn it. It fits 8 times.\n\n' +
  '**The key word is** order. Its order is 8.\n\n' +
  '**Be careful:** if I eat one slice, the order is 1.\n\n' +
  '**Now you try!**'

export const slides = [
  // ── 1. Hero + starter ─────────────────────────────────────────────────────
  {
    layout: 'hero',
    color: PURPLE,
    icon: 'Hammer',
    brand: 'Year 7 Mathematics',
    brandFr: 'Maths 7e année',
    brandHe: 'מתמטיקה · Year 7',
    eyebrow: 'Unit 8 · Quarter 2 Showcase',
    eyebrowFr: 'Unité 8 · Exposition du 2e trimestre',
    eyebrowHe: 'יחידה 8 · תערוכת רבעון 2',
    title: 'Make a Model',
    titleFr: 'Fabrique une maquette',
    titleHe: 'בונים דגם',
    subtitle: 'Showcase: **Monday 14 December**, 3:30–4:15',
    subtitleFr: `Exposition${NB}: **lundi 14 décembre**, 15h30–16h15`,
    subtitleHe: `תערוכה: **יום שני, 14 בדצמבר**, ${ltr('15:30–16:15')}`,
    card: {
      icon: 'Pencil',
      badge: 'Starter',
      badgeFr: 'Pour commencer',
      badgeHe: 'משימת פתיחה',
      text: 'Your parents were not in our lessons. How could you **show** them shapes and symmetry **without words**? Tell your partner.',
      textFr: `Tes parents n’étaient pas dans nos cours. Comment leur **montrer** les formes et la symétrie **sans mots**${NB}? Dis-le à ton partenaire.`,
      textHe: 'ההורים שלכם לא היו בשיעורים שלנו. איך אפשר **להראות** להם צורות וסימטריה **בלי מילים**? ספרו לבן או לבת הזוג.',
    },
  },

  // ── 2. The task, as a question ────────────────────────────────────────────
  // No answer here: slide 3 is the answer.
  {
    layout: 'statement',
    accent: PURPLE,
    icon: 'Target',
    eyebrow: 'The task',
    eyebrowFr: 'La tâche',
    eyebrowHe: 'המשימה',
    title: 'Your Job',
    titleFr: 'Ton travail',
    titleHe: 'התפקיד שלכם',
    text: 'With a partner, make a **model** of one idea from **Unit 8**.',
    textFr: 'Avec un partenaire, fabrique une **maquette** d’une idée de l’**unité 8**.',
    textHe: 'בזוגות, בנו **דגם** של רעיון אחד מ**יחידה 8**.',
    sub: 'Parents will **touch it** and **try it**. What should your model **do**?',
    subFr: `Les parents vont la **toucher** et l’**essayer**. Que doit **faire** ta maquette${NB}?`,
    subHe: 'ההורים **יגעו** בו **וינסו** אותו. מה הדגם שלכם צריך **לעשות**?',
  },

  // ── 3. The four topics ────────────────────────────────────────────────────
  {
    layout: 'showcase',
    accent: PURPLE,
    icon: 'LayoutGrid',
    eyebrow: 'One topic for each pair',
    eyebrowFr: 'Un thème par paire',
    eyebrowHe: 'נושא אחד לכל זוג',
    title: 'Four Topics',
    titleFr: 'Quatre thèmes',
    titleHe: 'ארבעה נושאים',
    inlineSvg: DIAGRAMS.TOPICS,
    caption: 'Every model **moves**.',
    captionFr: 'Chaque maquette **bouge**.',
    captionHe: 'כל דגם **זז**.',
  },

  // ── 4. Reflection ─────────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'FlipVertical',
    eyebrow: 'Topic 1 · Reflection',
    eyebrowFr: 'Thème 1 · Réflexion',
    eyebrowHe: 'נושא 1 · שיקוף',
    title: 'Fold It',
    titleFr: 'Plier',
    titleHe: 'לקפל',
    ratio: 45,
    inlineSvg: DIAGRAMS.MODEL_FOLD,
    content: 'Card shapes. Fold each one on **every** line of symmetry.\n\n**Second pair:** fold paper, cut half a heart, open it.',
    contentFr: `Des formes en carton. Plie chacune sur **chaque** axe de symétrie.\n\n**Deuxième paire${NB}:** plie du papier, découpe un demi-cœur, ouvre.`,
    contentHe: 'צורות מקרטון. קפלו כל צורה לאורך **כל** ציר סימטריה.\n\n**זוג שני:** קפלו נייר, גזרו חצי לב ופתחו.',
    notes: [{ ...SAY, text: SAY_FOLD, textFr: SAY_FOLD, textHe: ltrLines(SAY_FOLD) }],
  },

  // ── 5. Rotation ───────────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: BLUE,
    icon: 'RotateCcw',
    eyebrow: 'Topic 2 · Rotation',
    eyebrowFr: 'Thème 2 · Rotation',
    eyebrowHe: 'נושא 2 · סיבוב',
    title: 'Turn It',
    titleFr: 'Tourner',
    titleHe: 'לסובב',
    ratio: 45,
    inlineSvg: DIAGRAMS.MODEL_TURN,
    content: 'A card star on a **split pin**, over its own outline.\n\n**Second pair:** a pinwheel.',
    contentFr: `Une étoile en carton sur une **attache parisienne**, au-dessus de son contour.\n\n**Deuxième paire${NB}:** un moulinet.`,
    contentHe: 'כוכב מקרטון על **סיכת פרפר**, מעל קו המתאר שלו.\n\n**זוג שני:** שבשבת.',
    notes: [{ ...SAY, text: SAY_TURN, textFr: SAY_TURN, textHe: ltrLines(SAY_TURN) }],
  },

  // ── 6. Quadrilaterals: the model, working ─────────────────────────────────
  {
    layout: 'showcase',
    accent: PURPLE,
    icon: 'Move',
    eyebrow: 'Topic 3 · Quadrilaterals',
    eyebrowFr: 'Thème 3 · Quadrilatères',
    eyebrowHe: 'נושא 3 · מרובעים',
    title: 'Push the Frame',
    titleFr: 'Pousse le cadre',
    titleHe: 'דחפו את המסגרת',
    widget: PushFrame,
    caption: 'Before each press, say: what will **change**?',
    captionFr: `Avant chaque clic, dis${NB}: qu’est-ce qui va **changer**${NB}?`,
    captionHe: 'לפני כל לחיצה, אמרו: מה **ישתנה**?',
  },

  // ── 7. Quadrilaterals: how to make it ─────────────────────────────────────
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'Square',
    eyebrow: 'Topic 3 · Quadrilaterals',
    eyebrowFr: 'Thème 3 · Quadrilatères',
    eyebrowHe: 'נושא 3 · מרובעים',
    title: 'Push It',
    titleFr: 'Pousser',
    titleHe: 'לדחוף',
    ratio: 45,
    inlineSvg: DIAGRAMS.MODEL_STRIPS,
    content: 'Four card strips the same length, joined by **split pins**.\n\n**Second pair:** a rectangle: two long strips, two short.',
    contentFr: `Quatre bandes de carton de même longueur, reliées par des **attaches parisiennes**.\n\n**Deuxième paire${NB}:** un rectangle${NB}: deux bandes longues, deux courtes.`,
    contentHe: 'ארבע רצועות קרטון באותו אורך, מחוברות ב**סיכות פרפר**.\n\n**זוג שני:** מלבן: שתי רצועות ארוכות ושתיים קצרות.',
    notes: [{ ...SAY, text: SAY_PUSH, textFr: SAY_PUSH, textHe: ltrLines(SAY_PUSH) }],
  },

  // ── 8. Circles ────────────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Circle',
    eyebrow: 'Topic 4 · Circles',
    eyebrowFr: 'Thème 4 · Cercles',
    eyebrowHe: 'נושא 4 · מעגלים',
    title: 'Roll It',
    titleFr: 'Faire rouler',
    titleHe: 'לגלגל',
    ratio: 45,
    inlineSvg: DIAGRAMS.MODEL_ROLL,
    content: 'A card wheel with one **spoke**, on a ruler road.\n\n**Second pair:** a regular hexagon on a paper plate.',
    contentFr: `Une roue en carton avec un **rayon** dessiné, posée sur une règle (la route).\n\n**Deuxième paire${NB}:** un hexagone régulier sur une assiette en carton.`,
    contentHe: 'גלגל מקרטון עם **חישור** אחד, על כביש של סרגל.\n\n**זוג שני:** משושה משוכלל על צלחת נייר.',
    notes: [{ ...SAY, text: SAY_ROLL, textFr: SAY_ROLL, textHe: ltrLines(SAY_ROLL) }],
  },

  // ── 9. What a good model needs ────────────────────────────────────────────
  {
    layout: 'stack',
    variant: 'checklist',
    accent: TEAL,
    icon: 'ListChecks',
    columns: 2,
    eyebrow: 'Check it',
    eyebrowFr: 'Vérifie',
    eyebrowHe: 'בדקו',
    title: 'A Good Model',
    titleFr: 'Une bonne maquette',
    titleHe: 'דגם טוב',
    items: [
      {
        text: 'It **moves**: it folds, turns, pushes or rolls.',
        textFr: `Elle **bouge**${NB}: elle se plie, tourne, se pousse ou roule.`,
        textHe: 'הוא **זז**: מתקפל, מסתובב, נדחף או מתגלגל.',
      },
      {
        text: '**Card**, not paper: it must not tear.',
        textFr: `En **carton**, pas en papier${NB}: elle ne doit pas se déchirer.`,
        textHe: 'מ**קרטון**, לא מנייר: שלא ייקרע.',
      },
      {
        text: '**Big**: parents see it from **2 metres**.',
        textFr: `**Grande**${NB}: on la voit à **2 mètres**.`,
        textHe: '**גדול**: רואים אותו ממרחק **2 מטרים**.',
      },
      {
        text: '**Labels**: the key words in **orange**.',
        textFr: `Des **étiquettes**${NB}: les mots clés en **orange**.`,
        textHe: '**תוויות**: מילות המפתח ב**כתום**.',
      },
      {
        text: 'A **Try it!** card: one question for parents.',
        textFr: `Une carte **Try it!**${NB}: une question pour les parents.`,
        textHe: `כרטיס ${ltr('**Try it!**')}: שאלה אחת להורים.`,
      },
      {
        text: '**Both** partners can explain it.',
        textFr: 'Les **deux** partenaires savent l’expliquer.',
        textHe: '**שני** בני הזוג יודעים להסביר אותו.',
      },
    ],
  },

  // ── 10. Materials ─────────────────────────────────────────────────────────
  {
    layout: 'showcase',
    accent: TEAL,
    icon: 'Hammer',
    eyebrow: 'Materials',
    eyebrowFr: 'Matériel',
    eyebrowHe: 'חומרים',
    title: 'What You Need',
    titleFr: 'Ce qu’il te faut',
    titleHe: 'מה צריך',
    inlineSvg: DIAGRAMS.MATERIALS,
    caption: 'An old box makes good **card**.',
    captionFr: 'Une vieille boîte fait du bon **carton**.',
    captionHe: 'קופסה ישנה היא **קרטון** טוב.',
  },

  // ── 11. Deal the pairs ────────────────────────────────────────────────────
  {
    layout: 'game',
    title: 'Who Builds What?',
    titleFr: `Qui fabrique quoi${NB}?`,
    titleHe: 'מי בונה מה?',
    widget: PairBoard,
  },

  // ── 12. The road to Monday ────────────────────────────────────────────────
  {
    layout: 'steps',
    accent: GREEN,
    icon: 'Timer',
    eyebrow: 'How you make it',
    eyebrowFr: 'Comment la fabriquer',
    eyebrowHe: 'איך בונים',
    title: 'Five Steps to Monday',
    titleFr: 'Cinq étapes jusqu’à lundi',
    titleHe: 'חמישה צעדים עד יום שני',
    steps: [
      {
        text: '**Plan** on paper: draw your model and write its key words.',
        textFr: `**Prépare** sur papier${NB}: dessine ta maquette et écris ses mots clés.`,
        textHe: '**תכננו** על נייר: שרטטו את הדגם וכתבו את מילות המפתח שלו.',
      },
      {
        text: '**Check** the plan with Mr Bowen.',
        textFr: '**Vérifie** ton plan avec M. Bowen.',
        textHe: '**בדקו** את התוכנית עם מר בואן.',
      },
      {
        text: '**Build** it, then **label** it.',
        textFr: '**Fabrique**-la, puis mets les **étiquettes**.',
        textHe: '**בנו** אותו, ואז הוסיפו **תוויות**.',
      },
      {
        text: '**Practise**: explain it to another pair in **one minute**.',
        textFr: `**Entraîne-toi**${NB}: explique-la à une autre paire en **une minute**.`,
        textHe: '**תרגלו**: הסבירו אותו לזוג אחר ב**דקה אחת**.',
      },
      {
        text: '**Showcase**: Monday 14 December, 3:30–4:15.',
        textFr: `**Exposition**${NB}: lundi 14 décembre, 15h30–16h15.`,
        textHe: `**תערוכה**: יום שני, 14 בדצמבר, ${ltr('15:30–16:15')}.`,
      },
    ],
  },

  // ── 13. The minute, modelled ──────────────────────────────────────────────
  // Mr Bowen says this out loud, turning a pizza on a split pin as he goes.
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'MessageSquare',
    eyebrow: 'Listen first',
    eyebrowFr: 'Écoute d’abord',
    eyebrowHe: 'קודם מקשיבים',
    title: 'Mr Bowen Goes First',
    titleFr: 'M. Bowen commence',
    titleHe: 'מר בואן מתחיל',
    ratio: 45,
    inlineSvg: DIAGRAMS.PIZZA_MODEL,
    content: MR_BOWEN,
    contentFr: MR_BOWEN,
    contentHe: ltrLines(MR_BOWEN),
  },

  // ── 14. The minute, as a frame to copy ────────────────────────────────────
  {
    layout: 'callout',
    accent: PURPLE,
    icon: 'MessageSquare',
    eyebrow: 'For your parents',
    eyebrowFr: 'Pour tes parents',
    eyebrowHe: 'בשביל ההורים',
    title: 'Explain It in One Minute',
    titleFr: 'Explique en une minute',
    titleHe: 'מסבירים בדקה אחת',
    content: 'Point at your model as you speak.',
    contentFr: 'Montre ta maquette en parlant.',
    contentHe: 'הצביעו על הדגם בזמן שאתם מדברים.',
    notes: [
      {
        tone: 'write',
        text:
          '**This is a model of** …\n' +
          '**Watch:** I fold / turn / push / roll it.\n' +
          '**The key word is** …\n' +
          '**Be careful:** …\n' +
          '**Now you try!**',
        textFr:
          '**This is a model of** … (C’est une maquette de …)\n' +
          `**Watch:** I fold / turn / push / roll it. (Regardez${NB}: je la plie / tourne / pousse / fais rouler.)\n` +
          '**The key word is** … (Le mot clé est …)\n' +
          `**Be careful:** … (Attention${NB}: …)\n` +
          `**Now you try!** (À vous${NB}!)`,
        textHe:
          `${ltr('**This is a model of** …')} (זה דגם של …)\n` +
          `${ltr('**Watch:** I fold / turn / push / roll it.')} (הסתכלו: לקפל / לסובב / לדחוף / לגלגל)\n` +
          `${ltr('**The key word is** …')} (מילת המפתח היא …)\n` +
          `${ltr('**Be careful:** …')} (זהירות: …)\n` +
          `${ltr('**Now you try!**')} (עכשיו תורכם!)`,
      },
    ],
  },

  // ── 15. The day itself ────────────────────────────────────────────────────
  {
    layout: 'callout',
    accent: ORANGE,
    icon: 'Users',
    eyebrow: 'Monday 14 December',
    eyebrowFr: 'Lundi 14 décembre',
    eyebrowHe: 'יום שני, 14 בדצמבר',
    title: 'Showcase Day',
    titleFr: 'Le jour de l’exposition',
    titleHe: 'יום התערוכה',
    content: 'Stand by your model. Let **every visitor** try it.\n\nSay your minute. Then hand them the **Try it!** card.',
    contentFr: 'Reste à côté de ta maquette. Laisse **chaque visiteur** l’essayer.\n\nDis ta minute. Puis donne la carte **Try it!**',
    contentHe: `עמדו ליד הדגם. תנו ל**כל מבקר** לנסות אותו.\n\nאמרו את הדקה שלכם. ואז תנו להם את כרטיס ${ltr('**Try it!**')}.`,
    notes: [
      {
        tone: 'write',
        text: '**My topic:** ______\n**My model:** ______\n**My partner:** ______\n**Showcase:** Monday 14 December, 3:30–4:15',
        textFr: `**Mon thème${NB}:** ______\n**Ma maquette${NB}:** ______\n**Mon partenaire${NB}:** ______\n**Exposition${NB}:** lundi 14 décembre, 15h30–16h15`,
        textHe: `**הנושא שלי:** ______\n**הדגם שלי:** ______\n**בן או בת הזוג שלי:** ______\n**תערוכה:** יום שני, 14 בדצמבר, ${ltr('15:30–16:15')}`,
      },
    ],
  },

  // ── 16. Close ─────────────────────────────────────────────────────────────
  {
    layout: 'hero',
    color: TEAL,
    icon: 'CheckCircle2',
    brand: 'Year 7 Mathematics',
    brandFr: 'Maths 7e année',
    brandHe: 'מתמטיקה · Year 7',
    title: 'See You on Monday',
    titleFr: 'À lundi',
    titleHe: 'נתראה ביום שני',
    card: {
      icon: 'Pencil',
      badge: 'Check your notebook',
      badgeFr: 'Vérifie ton cahier',
      badgeHe: 'בדקו את המחברת',
      text: 'You should have **2 written panels**: your one-minute script and your model.',
      textFr: `Tu dois avoir **2 encadrés écrits**${NB}: ton texte d’une minute et ta maquette.`,
      textHe: 'צריכות להיות לכם **2 מסגרות כתובות**: הטקסט של הדקה והדגם שלכם.',
    },
  },
]
