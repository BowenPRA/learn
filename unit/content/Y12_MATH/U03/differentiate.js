// Year 12 Maths · Unit 3 · Differentiate, played by the step engine (unit/src/stepPractice).
// Ten functions with e and other bases: the chain rule, a product, a quotient, aˣ, and where
// the derivative is zero. Four focus items (each part asked), four practice items (one part
// shown, the derivative and where it is zero asked), two challenge items (the final answer
// first; the parts open on a mistake).
//
// Every derivative is TYPED (input type 'calc'): any correct form is right, checked by
// utils/calcExpr.js at a dozen points; a calculator decimal for an exact answer is a nudge,
// not a try. Each slip is a real wrong derivative (the chain rule's factor left off, e
// treated like x, the product rule as u′v′, the quotient's top turned round, ln a left off),
// recognised in any form.
//
// NOTHING GIVEN AWAY (Bowen, 30 November 2026): a step's title and sub say what to do, never
// the result. The method is in the Hint. No calculator anywhere in this set.
// English and Hebrew; the Hebrew keeps every expression inside $…$. Check: checkStepPractice.

const opt = (id, text, textHe) => ({ id, text, textHe: textHe ?? text });
const N = false;
const fn = (answer, before, extra = {}) => ({ type: 'calc', kind: 'fn', answer, before, ...extra });
const list = (answer, before = '$x =$') => ({ type: 'calc', kind: 'list', answer, before });
const D = "$f'(x) =$";

const items = [
  {
    id: 'd1', level: 'focus',
    prompt: 'Differentiate $f(x) = 3e^{-x^2}$.', promptHe: 'גזרו את $f(x) = 3e^{-x^2}$.',
    steps: [
      {
        id: 'power', calc: N,
        title: 'Differentiate the power', titleHe: 'גזרו את החזקה',
        sub: 'The power is $-x^2$.', subHe: 'החזקה היא $-x^2$.',
        input: fn('-2x', "$(-x^2)' =$"),
        line: "$(-x^2)' = -2x$",
        hint: 'Bring the 2 down and keep the minus.', hintHe: 'הורידו את ה-2 ושמרו על המינוס.',
        slips: [
          { value: '2x', key: 'sign', msg: 'Keep the minus: $(-x^2)\' = -2x$.', msgHe: 'שמרו על המינוס: $(-x^2)\' = -2x$.' },
          { value: '-x', key: 'half', msg: 'The 2 comes down in front: $(x^2)\' = 2x$.', msgHe: 'ה-2 יורד קדימה: $(x^2)\' = 2x$.' },
        ],
      },
      {
        calc: N,
        title: 'Now f′(x)', titleHe: "עכשיו f′(x)",
        sub: 'Use the chain rule with $e$.', subHe: 'השתמשו בכלל השרשרת עם $e$.',
        input: fn('-6x e^(-x^2)', D),
        line: "$f'(x) = -6x\\,e^{-x^2}$",
        hint: "$(e^{g})' = g'e^{g}$, and the 3 in front stays.", hintHe: "$(e^{g})' = g'e^{g}$, וה-3 שבחוץ נשאר.",
        slips: [
          { value: '3e^(-x^2)', key: 'chain', msg: 'Multiply by the derivative of the power.', msgHe: 'כפלו בנגזרת של החזקה.', step: 'power' },
          { value: '-3x^2 e^(-x^2 - 1)', key: 'power', msg: '$e$ is not $x$: the power does not come down.', msgHe: '$e$ הוא לא $x$: החזקה לא יורדת.' },
          { value: '-2x e^(-x^2)', key: 'three', msg: 'The 3 in front stays: $3 \\cdot (-2x)$.', msgHe: 'ה-3 שבחוץ נשאר: $3 \\cdot (-2x)$.' },
        ],
      },
    ],
  },
  {
    id: 'd2', level: 'focus',
    prompt: 'Differentiate $f(x) = 5^{2x}$.', promptHe: 'גזרו את $f(x) = 5^{2x}$.',
    steps: [
      {
        calc: N,
        title: 'Differentiate', titleHe: 'גזרו',
        sub: 'Type $\\ln 5$ as ln 5.', subHe: 'את $\\ln 5$ מקלידים ln 5.',
        input: fn('2 * 5^(2x) ln 5', D),
        line: "$f'(x) = 2 \\cdot 5^{2x}\\ln 5$",
        hint: "$(a^{g})' = g' \\cdot a^{g}\\ln a$.", hintHe: "$(a^{g})' = g' \\cdot a^{g}\\ln a$.",
        slips: [
          { value: '2 * 5^(2x)', key: 'noLn', msg: 'Another base brings $\\ln 5$.', msgHe: 'בסיס אחר מביא $\\ln 5$.' },
          { value: '2x * 5^(2x - 1)', key: 'power', msg: '$5^{2x}$ is not a power of $x$: the power does not come down.', msgHe: '$5^{2x}$ היא לא חזקה של $x$: החזקה לא יורדת.' },
          { value: '2 * 5^(2x)/ln 5', key: 'divLn', msg: 'Multiply by $\\ln 5$, do not divide.', msgHe: 'כופלים ב-$\\ln 5$, לא מחלקים.' },
          { value: '5^(2x) ln 5', key: 'chain', msg: 'The power $2x$ brings its derivative, 2.', msgHe: 'החזקה $2x$ מביאה את הנגזרת שלה, 2.' },
        ],
      },
    ],
  },
  {
    id: 'd3', level: 'focus',
    prompt: 'Differentiate $f(x) = xe^{3x}$.', promptHe: 'גזרו את $f(x) = xe^{3x}$.',
    steps: [
      {
        id: 'v', calc: N,
        title: 'Differentiate the e part', titleHe: 'גזרו את החלק של e',
        input: fn('3e^(3x)', "$(e^{3x})' =$"),
        line: "$(e^{3x})' = 3e^{3x}$",
        hint: 'The derivative of the power, times the same power of $e$.', hintHe: 'הנגזרת של החזקה, כפול אותה חזקה של $e$.',
        slips: [{ value: 'e^(3x)', key: 'chain', msg: 'The power $3x$ brings a 3.', msgHe: 'החזקה $3x$ מביאה 3.' }],
      },
      {
        calc: N,
        title: 'Use the product rule', titleHe: 'השתמשו בנגזרת של מכפלה',
        input: fn('e^(3x)(1 + 3x)', D),
        line: "$f'(x) = e^{3x} + 3xe^{3x} = e^{3x}(1 + 3x)$",
        hint: "$(uv)' = u'v + uv'$ with $u = x$, $v = e^{3x}$.", hintHe: "$(uv)' = u'v + uv'$ עם $u = x$, $v = e^{3x}$.",
        slips: [
          { value: '3e^(3x)', key: 'product', msg: "Not $u'v'$: the product rule is $u'v + uv'$.", msgHe: "לא $u'v'$: נגזרת של מכפלה היא $u'v + uv'$." },
          { value: 'e^(3x)(1 + x)', key: 'chain', msg: "$(e^{3x})' = 3e^{3x}$.", msgHe: "$(e^{3x})' = 3e^{3x}$.", step: 'v' },
          { value: '3x e^(3x)', key: 'half', msg: "Both parts: $u'v$ as well as $uv'$.", msgHe: "שני החלקים: גם $u'v$ וגם $uv'$." },
        ],
      },
    ],
  },
  {
    id: 'd4', level: 'focus',
    prompt: 'Differentiate $f(x) = \\dfrac{e^x}{x + 1}$.', promptHe: 'גזרו את $f(x) = \\dfrac{e^x}{x + 1}$.',
    steps: [
      {
        id: 'top', calc: N,
        title: 'The top of the quotient rule', titleHe: 'המונה של נגזרת המנה',
        sub: "Work out $u'v - uv'$ and simplify.", subHe: "חשבו את $u'v - uv'$ ופשטו.",
        input: fn('x e^x', "$u'v - uv' =$"),
        line: "$e^x(x + 1) - e^x \\cdot 1 = xe^x$",
        hint: "$u = e^x$, $v = x + 1$: $u' = e^x$, $v' = 1$.", hintHe: "$u = e^x$, $v = x + 1$: $u' = e^x$, $v' = 1$.",
        slips: [{ value: '-x e^x', key: 'order', msg: "The order matters: $u'v$ first, then minus $uv'$.", msgHe: "הסדר חשוב: קודם $u'v$, ואז מינוס $uv'$." }],
      },
      {
        calc: N,
        title: 'Now f′(x)', titleHe: "עכשיו f′(x)",
        sub: 'A fraction: put the top and the bottom in brackets.', subHe: 'שבר: שימו את המונה ואת המכנה בסוגריים.',
        input: fn('x e^x/(x + 1)^2', D),
        line: "$f'(x) = \\dfrac{xe^x}{(x + 1)^2}$",
        hint: "$\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}$.", hintHe: "$\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}$.",
        slips: [
          { value: 'x e^x/(x + 1)', key: 'square', msg: 'The bottom is $v^2$: $(x + 1)^2$.', msgHe: 'המכנה הוא $v^2$: $(x + 1)^2$.' },
          { value: 'e^x', key: 'divide', msg: 'Not one derivative over the other: use the quotient rule.', msgHe: 'לא נגזרת חלקי נגזרת: השתמשו בנגזרת של מנה.' },
        ],
      },
    ],
  },
  {
    id: 'd5', level: 'practice',
    prompt: 'Differentiate $f(x) = (x^2 + 1)e^{-x}$. Where is $f\'(x) = 0$?', promptHe: 'גזרו את $f(x) = (x^2 + 1)e^{-x}$. איפה $f\'(x) = 0$?',
    steps: [
      {
        calc: N,
        title: 'Which rule?', titleHe: 'איזה כלל?',
        input: { type: 'choice', options: [opt('product', 'The product rule', 'נגזרת של מכפלה'), opt('quotient', 'The quotient rule', 'נגזרת של מנה'), opt('chain', 'The chain rule only', 'כלל השרשרת בלבד')], answer: 'product', shuffle: true },
        line: 'Product rule: $u = x^2 + 1$, $v = e^{-x}$', lineHe: 'נגזרת של מכפלה: $u = x^2 + 1$, $v = e^{-x}$',
        hint: 'Two functions of $x$ multiplied together.', hintHe: 'שתי פונקציות של $x$ מוכפלות זו בזו.',
        slips: [{ value: 'chain', key: 'chain', msg: 'There are two factors with $x$ in them.', msgHe: 'יש שני גורמים שיש בהם $x$.' }],
      },
      {
        key: true, calc: N,
        title: 'Differentiate', titleHe: 'גזרו',
        input: fn('-e^(-x)(x - 1)^2', D),
        line: "$f'(x) = 2xe^{-x} - (x^2 + 1)e^{-x} = -e^{-x}(x - 1)^2$",
        hint: "$(e^{-x})' = -e^{-x}$. Then take $e^{-x}$ out.", hintHe: "$(e^{-x})' = -e^{-x}$. אחר כך הוציאו את $e^{-x}$.",
        slips: [
          { value: 'e^(-x)(x^2 + 2x + 1)', key: 'chain', msg: "$(e^{-x})' = -e^{-x}$: the minus from the power.", msgHe: "$(e^{-x})' = -e^{-x}$: המינוס מהחזקה." },
          { value: '-2x e^(-x)', key: 'product', msg: "Not $u'v'$: the product rule is $u'v + uv'$.", msgHe: "לא $u'v'$: נגזרת של מכפלה היא $u'v + uv'$." },
        ],
      },
      {
        calc: N,
        title: "Where is f′(x)\u00a0=\u00a00?", titleHe: "איפה f′(x)\u00a0=\u00a00?",
        sub: 'Separate values with commas.', subHe: 'הפרידו ערכים בפסיקים.',
        input: list('1'),
        line: '$x = 1$',
        hint: '$e^{-x}$ is never 0.', hintHe: '$e^{-x}$ אף פעם לא 0.',
        slips: [{ value: '1, -1', key: 'square', msg: '$(x - 1)^2 = 0$ only at $x = 1$.', msgHe: '$(x - 1)^2 = 0$ רק ב-$x = 1$.' }],
      },
    ],
  },
  {
    id: 'd6', level: 'practice',
    prompt: "Differentiate $f(x) = \\dfrac{e^x + e^{-x}}{2}$. Where is $f'(x) = 0$?", promptHe: "גזרו את $f(x) = \\dfrac{e^x + e^{-x}}{2}$. איפה $f'(x) = 0$?",
    steps: [
      {
        calc: N,
        title: 'Differentiate the second term', titleHe: 'גזרו את האיבר השני',
        input: fn('-e^(-x)', "$(e^{-x})' =$"),
        line: "$(e^{-x})' = -e^{-x}$",
        hint: 'The power $-x$ brings $-1$.', hintHe: 'החזקה $-x$ מביאה $-1$.',
        slips: [{ value: 'e^(-x)', key: 'chain', msg: 'The power $-x$ brings $-1$.', msgHe: 'החזקה $-x$ מביאה $-1$.' }],
      },
      {
        key: true, calc: N,
        title: 'Differentiate', titleHe: 'גזרו',
        input: fn('(e^x - e^(-x))/2', D),
        line: "$f'(x) = \\dfrac{e^x - e^{-x}}{2}$",
        hint: 'Differentiate each term; the half stays.', hintHe: 'גזרו כל איבר; החצי נשאר.',
        slips: [{ value: '(e^x + e^(-x))/2', key: 'chain', msg: "$(e^{-x})' = -e^{-x}$.", msgHe: "$(e^{-x})' = -e^{-x}$." }],
      },
      {
        calc: N,
        title: "Where is f′(x)\u00a0=\u00a00?", titleHe: "איפה f′(x)\u00a0=\u00a00?",
        input: list('0'),
        line: '$e^x = e^{-x}$, so $x = 0$', lineHe: '$e^x = e^{-x}$, ולכן $x = 0$',
        hint: '$e^x = e^{-x}$ means the powers are equal.', hintHe: '$e^x = e^{-x}$ אומר שהחזקות שוות.',
        slips: [{ value: '1', key: 'one', msg: '$e^1 \\ne e^{-1}$: the powers must be equal, $x = -x$.', msgHe: '$e^1 \\ne e^{-1}$: החזקות צריכות להיות שוות, $x = -x$.' }],
      },
    ],
  },
  {
    id: 'd7', level: 'practice',
    prompt: "Differentiate $f(x) = x \\cdot 3^x$. Where is $f'(x) = 0$?", promptHe: "גזרו את $f(x) = x \\cdot 3^x$. איפה $f'(x) = 0$?",
    steps: [
      {
        calc: N,
        title: 'Differentiate the power of 3', titleHe: 'גזרו את החזקה של 3',
        input: fn('3^x ln 3', "$(3^x)' =$"),
        line: "$(3^x)' = 3^x\\ln 3$",
        hint: "$(a^x)' = a^x\\ln a$.", hintHe: "$(a^x)' = a^x\\ln a$.",
        slips: [{ value: 'x 3^(x - 1)', key: 'power', msg: '$3^x$ is not a power of $x$.', msgHe: '$3^x$ היא לא חזקה של $x$.' }],
      },
      {
        key: true, calc: N,
        title: 'Differentiate', titleHe: 'גזרו',
        input: fn('3^x(1 + x ln 3)', D),
        line: "$f'(x) = 3^x + x \\cdot 3^x\\ln 3 = 3^x(1 + x\\ln 3)$",
        hint: "$(uv)' = u'v + uv'$.", hintHe: "$(uv)' = u'v + uv'$.",
        slips: [
          { value: '3^x(1 + x)', key: 'noLn', msg: "$(3^x)' = 3^x\\ln 3$.", msgHe: "$(3^x)' = 3^x\\ln 3$." },
          { value: '3^x ln 3', key: 'product', msg: "Not $u'v'$: the product rule is $u'v + uv'$.", msgHe: "לא $u'v'$: נגזרת של מכפלה היא $u'v + uv'$." },
        ],
      },
      {
        calc: N,
        title: "Where is f′(x)\u00a0=\u00a00?", titleHe: "איפה f′(x)\u00a0=\u00a00?",
        sub: 'Exact: leave ln in.', subHe: 'מדויק: השאירו את ln.',
        input: list('-1/ln 3'),
        line: '$x = -\\dfrac{1}{\\ln 3}$',
        hint: '$3^x > 0$, so the bracket is 0.', hintHe: '$3^x > 0$, ולכן הסוגריים מתאפסים.',
        slips: [{ value: '-ln 3', key: 'flip', msg: '$x\\ln 3 = -1$: divide by $\\ln 3$.', msgHe: '$x\\ln 3 = -1$: חלקו ב-$\\ln 3$.' }],
      },
    ],
  },
  {
    id: 'd8', level: 'practice',
    prompt: "Differentiate $f(x) = e^{x^2 - 4x}$. Where is $f'(x) = 0$?", promptHe: "גזרו את $f(x) = e^{x^2 - 4x}$. איפה $f'(x) = 0$?",
    steps: [
      {
        calc: N,
        title: 'Differentiate the power', titleHe: 'גזרו את החזקה',
        input: fn('2x - 4', "$(x^2 - 4x)' =$"),
        line: "$(x^2 - 4x)' = 2x - 4$",
        hint: 'Term by term.', hintHe: 'איבר אחרי איבר.',
        slips: [{ value: '2x', key: 'four', msg: '$-4x$ has derivative $-4$.', msgHe: 'הנגזרת של $-4x$ היא $-4$.' }],
      },
      {
        key: true, calc: N,
        title: 'Differentiate', titleHe: 'גזרו',
        input: fn('(2x - 4)e^(x^2 - 4x)', D),
        line: "$f'(x) = (2x - 4)e^{x^2 - 4x}$",
        hint: "$(e^{g})' = g'e^{g}$.", hintHe: "$(e^{g})' = g'e^{g}$.",
        slips: [{ value: 'e^(x^2 - 4x)', key: 'chain', msg: 'Multiply by the derivative of the power.', msgHe: 'כפלו בנגזרת של החזקה.' }],
      },
      {
        calc: N,
        title: "Where is f′(x)\u00a0=\u00a00?", titleHe: "איפה f′(x)\u00a0=\u00a00?",
        input: list('2'),
        line: '$x = 2$',
        hint: 'e to a power is never 0.', hintHe: 'חזקה של e אף פעם לא 0.',
        slips: [{ value: '0, 4', key: 'f', msg: 'Those make the power 0. Set $f\'(x)$ to 0, not the power.', msgHe: 'אלה מאפסים את החזקה. השוו את $f\'(x)$ ל-0, לא את החזקה.' }],
      },
    ],
  },
  {
    id: 'd9', level: 'challenge',
    prompt: 'Find where $f(x) = x^2e^{-2x}$ has $f\'(x) = 0$.', promptHe: 'מצאו איפה ל-$f(x) = x^2e^{-2x}$ מתקיים $f\'(x) = 0$.',
    steps: [
      {
        id: 'v', calc: N,
        title: 'Differentiate the e part', titleHe: 'גזרו את החלק של e',
        input: fn('-2e^(-2x)', "$(e^{-2x})' =$"),
        line: "$(e^{-2x})' = -2e^{-2x}$",
        hint: 'The power $-2x$ brings $-2$.', hintHe: 'החזקה $-2x$ מביאה $-2$.',
        slips: [{ value: 'e^(-2x)', key: 'chain', msg: 'The power $-2x$ brings $-2$.', msgHe: 'החזקה $-2x$ מביאה $-2$.' }],
      },
      {
        id: 'd', calc: N,
        title: 'Differentiate', titleHe: 'גזרו',
        input: fn('2x e^(-2x)(1 - x)', D),
        line: "$f'(x) = 2xe^{-2x} - 2x^2e^{-2x} = 2xe^{-2x}(1 - x)$",
        hint: "$(uv)' = u'v + uv'$, then take $2xe^{-2x}$ out.", hintHe: "$(uv)' = u'v + uv'$, ואז הוציאו את $2xe^{-2x}$.",
        slips: [{ value: '-4x e^(-2x)', key: 'product', msg: "Not $u'v'$: the product rule is $u'v + uv'$.", msgHe: "לא $u'v'$: נגזרת של מכפלה היא $u'v + uv'$." }],
      },
      {
        calc: N,
        title: "Where is f′(x)\u00a0=\u00a00?", titleHe: "איפה f′(x)\u00a0=\u00a00?",
        sub: 'Separate values with commas.', subHe: 'הפרידו ערכים בפסיקים.',
        input: list('0, 1'),
        line: '$x = 0$ or $x = 1$', lineHe: '$x = 0$ או $x = 1$',
        hint: 'Set each factor that can be 0 to 0.', hintHe: 'השוו ל-0 כל גורם שיכול להתאפס.',
        slips: [
          { value: '1', key: 'zero', msg: 'The factor $x$ is 0 at $x = 0$ too.', msgHe: 'גם הגורם $x$ מתאפס, ב-$x = 0$.', step: 'd' },
          { value: '0, -1', key: 'sign', msg: 'Check the derivative of $e^{-2x}$: it brings $-2$.', msgHe: 'בדקו את הנגזרת של $e^{-2x}$: היא מביאה $-2$.', step: 'v' },
        ],
      },
    ],
  },
  {
    id: 'd10', level: 'challenge',
    prompt: 'Differentiate $f(x) = \\dfrac{e^x}{1 + e^x}$.', promptHe: 'גזרו את $f(x) = \\dfrac{e^x}{1 + e^x}$.',
    steps: [
      {
        id: 'top', calc: N,
        title: 'The top of the quotient rule', titleHe: 'המונה של נגזרת המנה',
        sub: "Work out $u'v - uv'$ and simplify.", subHe: "חשבו את $u'v - uv'$ ופשטו.",
        input: fn('e^x', "$u'v - uv' =$"),
        line: "$e^x(1 + e^x) - e^x \\cdot e^x = e^x$",
        hint: '$e^x \\cdot e^x = e^{2x}$, and it cancels.', hintHe: '$e^x \\cdot e^x = e^{2x}$, והוא מתבטל.',
        slips: [{ value: 'e^x + 2e^(2x)', key: 'plus', msg: "It is $u'v$ minus $uv'$.", msgHe: "זה $u'v$ פחות $uv'$." }],
      },
      {
        calc: N,
        title: 'Now f′(x)', titleHe: "עכשיו f′(x)",
        sub: 'A fraction: put the top and the bottom in brackets.', subHe: 'שבר: שימו את המונה ואת המכנה בסוגריים.',
        input: fn('e^x/(1 + e^x)^2', D),
        line: "$f'(x) = \\dfrac{e^x}{(1 + e^x)^2}$",
        hint: "$\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}$.", hintHe: "$\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}$.",
        slips: [
          { value: 'e^x/(1 + e^x)', key: 'square', msg: 'The bottom is $v^2$: $(1 + e^x)^2$.', msgHe: 'המכנה הוא $v^2$: $(1 + e^x)^2$.', step: 'top' },
          { value: '1', key: 'divide', msg: 'Not one derivative over the other: use the quotient rule.', msgHe: 'לא נגזרת חלקי נגזרת: השתמשו בנגזרת של מנה.', step: 'top' },
        ],
      },
    ],
  },
];

// Slip keys are made unique per step (s1.chain, s2.chain) for the class report.
const keyed = (item) => ({
  ...item,
  steps: item.steps.map((s, i) => ({ ...s, slips: (s.slips || []).map((sl) => ({ ...sl, key: `s${i + 1}.${sl.key}` })) })),
});

export default {
  title: 'Differentiate',
  titleHe: 'גזירה',
  items: items.map(keyed),
};
