// Non-component helpers shared by the layout components: markdown-lite text
// rendering, the Cambridge design tokens, note-tone tokens, and colour parsing.
// Ported from the Lessons project (BowenPRA/classroom) so the GED Notes decks
// can use the same classroom slide language, adapted for autonomous self-study.
// Kept out of primitives.jsx so each component file only exports components
// (fast-refresh / eslint clean).
import { Pencil, XCircle, CheckCircle2 } from 'lucide-react';
import { SafeInlineMath, SafeBlockMath } from '../SafeMath.jsx';
import { splitInlineMath } from '../splitInlineMath.js';

// ── Cambridge Learner's Book palette ────────────────────────────────────────
// Sampled from the printed Lower Secondary books: teal section rules, purple
// activity boxes, red question numbers, orange key words, green reflection
// arrows. Every value is dark enough to carry white text at 4.5:1, so header
// strips stay legible on a projector.
export const CAMBRIDGE = {
  teal: '#0087a8', tealDark: '#00697f', tealTint: '#e2f2f6',
  purple: '#5c2483', purpleTint: '#f2ecf7',
  red: '#c8102e', redTint: '#fdecee',
  orange: '#c25e12', orangeInk: '#b4530c', orangeTint: '#fdf1e3',
  green: '#4a8b23', greenTint: '#eef6e6',
  blue: '#1a5fa8', blueTint: '#e9f1fa',
  ink: '#2b2b2b', rule: '#a7b6bd',
};

const STRONG_DEFAULT = 'font-black text-slate-900 dark:text-slate-100';

// `**bold**`, `$inline$` / `$$block$$` KaTeX, `>` note bumper, blank line =
// spacer. `strongClass` recolours the **bold** runs — used to give key words the
// textbook's orange (or a note's own accent) instead of plain black.
export function parseInlineText(text, { strongClass = STRONG_DEFAULT } = {}) {
  if (!text) return null;
  const parts = String(text).split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={`b-${i}`} className={strongClass}>
          {splitInlineMath(part.slice(2, -2)).map((m, j) =>
            m.math !== undefined
              ? <SafeInlineMath key={`m-${j}`} math={m.math} />
              : <span key={`t-${j}`}>{m.text}</span>,
          )}
        </strong>
      );
    }
    return splitInlineMath(part).map((m, j) =>
      m.math !== undefined
        ? <SafeInlineMath key={`m-${i}-${j}`} math={m.math} />
        : <span key={`t-${i}-${j}`}>{italicise(m.text, `${i}-${j}`)}</span>,
    );
  });
}

// `*italic*` inside a plain-text run. The classroom decks write quoted words
// and sentence frames this way (*"This is …"*), and until now the asterisks
// printed literally. Single asterisks with no closing partner are left alone,
// and a run never crosses a line break, so a stray `*` in prose stays a `*`.
function italicise(text, key) {
  if (!text || !text.includes('*')) return text;
  const parts = text.split(/(\*[^*\n]+?\*)/g);
  if (parts.length === 1) return text;
  return parts.map((p, k) =>
    p.length > 2 && p.startsWith('*') && p.endsWith('*')
      ? <em key={`i-${key}-${k}`}>{p.slice(1, -1)}</em>
      : p,
  );
}

// ── Example sentences ───────────────────────────────────────────────────────
// A line that starts with ✗ or ✓ is an example sentence, not explanation: it
// gets its own strip, red for wrong and green for right, so a student can tell
// the rule from the example and the wrong one from the fixed one at a glance.
// **Bold** inside a strip marks the part that matters: the mistake on a ✗ line
// (wavy red underline), the fix on a ✓ line (green). Text after a final " | "
// is a small tag on the strip ("comma + FANBOYS"). Written for the English
// track (20 November 2026); no other deck starts a line with ✗ or ✓.
const STRIP = {
  bad: {
    box: 'bg-[#fdecee] dark:bg-rose-950/40 border-[#f0bcc3] dark:border-rose-800/60',
    icon: 'text-[#c8102e] dark:text-rose-400',
    strong: 'font-black text-[#c8102e] dark:text-rose-300 bg-[#c8102e]/10 dark:bg-rose-400/15 rounded px-[2px] underline decoration-wavy decoration-2 decoration-[#c8102e]/50 dark:decoration-rose-400/60 underline-offset-[5px]',
    tag: 'bg-[#c8102e]/10 text-[#a50d26] dark:bg-rose-400/15 dark:text-rose-200',
  },
  good: {
    box: 'bg-[#eef6e6] dark:bg-green-950/40 border-[#c4dcae] dark:border-green-800/60',
    icon: 'text-[#4a8b23] dark:text-green-400',
    strong: 'font-black text-[#3d731c] dark:text-green-300 bg-[#4a8b23]/15 dark:bg-green-400/20 rounded px-[2px]',
    tag: 'bg-[#4a8b23]/10 text-[#3d731c] dark:bg-green-400/15 dark:text-green-200',
  },
};

/** True when a line is an example sentence (starts with ✗ or ✓). */
export function isStripLine(line) {
  const t = String(line || '').trim();
  return t.startsWith('✗') || t.startsWith('✓');
}

/** True when any line of `text` is an example sentence. */
export function hasStrips(text) {
  return String(text || '').split('\n').some(isStripLine);
}

/** One example sentence as a red (✗) or green (✓) strip. */
export function renderStrip(line, key, { isDisplayMode = false, tight = false } = {}) {
  const t = String(line).trim();
  const look = t.startsWith('✗') ? STRIP.bad : STRIP.good;
  const Icon = t.startsWith('✗') ? XCircle : CheckCircle2;
  let body = t.slice(1).trim();
  let tag = null;
  const bar = body.lastIndexOf(' | ');
  if (bar > 0) { tag = body.slice(bar + 3).trim(); body = body.slice(0, bar).trim(); }
  return (
    <div key={key} className={`flex items-start gap-2.5 rounded-xl border-2 ${look.box} ${isDisplayMode ? 'px-[clamp(1rem,1.5vw,1.5rem)] py-[clamp(0.6rem,1vw,1rem)]' : tight ? 'px-3 py-1.5' : 'px-3 sm:px-3.5 py-2 sm:py-2.5'}`}>
      <Icon className={`shrink-0 ${look.icon} ${isDisplayMode ? 'w-7 h-7 mt-0.5' : 'w-5 h-5 mt-[3px]'}`} strokeWidth={2.75} />
      <div className={`flex-1 min-w-0 flex flex-wrap items-baseline gap-x-3 gap-y-1 ${isDisplayMode ? 'text-[clamp(1.1rem,1.8vw,1.65rem)]' : 'text-[15px] sm:text-base lg:text-[17px]'}`}>
        <span className="font-semibold text-slate-800 dark:text-slate-100 leading-snug">{parseInlineText(body, { strongClass: look.strong })}</span>
        {tag && (
          <span className={`ms-auto shrink-0 rounded-md px-2 py-0.5 font-black uppercase tracking-wider ${look.tag} ${isDisplayMode ? 'text-[clamp(0.7rem,1vw,1rem)]' : 'text-[10px] sm:text-[11px]'}`}>{tag}</span>
        )}
      </div>
    </div>
  );
}

// The `>` bumper: the "copy this into your notebook" cue. Styled as the
// textbook's orange key-word rule so it reads as the same instruction
// everywhere it appears (body copy, reveals, steps).
const BUMPER_STRONG = 'font-black text-[#b4530c] dark:text-amber-300';

// `lead`: the slide's text over its question in the focus column (SplitLayout),
// a size up and darker, so the maths is the biggest thing on the slide.
export function renderContent(text, { isDisplayMode = false, isExample = false, lead = false } = {}) {
  if (!text || typeof text !== 'string') return null;
  const blockParts = text.split(/(\$\$[\s\S]+?\$\$)/g);
  const elements = [];
  let bumpers = [];

  const flush = () => {
    if (bumpers.length) {
      elements.push(
        <div key={`bump-${elements.length}`} className={`my-4 bg-[#fdf1e3] dark:bg-amber-950/30 border-2 border-[#e8c9a6] dark:border-amber-800/50 border-s-[7px] border-s-[#c25e12] dark:border-s-[#e0842a] p-4 sm:p-5 rounded-e-xl relative animate-in fade-in ${isDisplayMode ? 'ms-[clamp(1rem,1.5vw,1.5rem)]' : 'ms-0'}`}>
          <div className={`absolute ${isDisplayMode ? '-start-[19px]' : '-start-[15px]'} top-4 p-1.5 bg-[#c25e12] text-white rounded-full shadow-sm border-2 border-white dark:border-slate-900 z-10`}>
            <Pencil className={isDisplayMode ? 'w-5 h-5' : 'w-4 h-4'} strokeWidth={3} />
          </div>
          <div className="space-y-3 ms-3">
            {bumpers.map((line, idx) => (
              <p key={idx} className={`text-slate-800 dark:text-amber-50 font-semibold leading-relaxed ${isDisplayMode ? 'text-[clamp(1.15rem,1.8vw,1.6rem)]' : 'text-sm sm:text-base lg:text-lg'}`}>
                {parseInlineText(line, { strongClass: BUMPER_STRONG })}
              </p>
            ))}
          </div>
        </div>,
      );
      bumpers = [];
    }
  };

  blockParts.forEach((block, i) => {
    if (block.startsWith('$$') && block.endsWith('$$')) {
      flush();
      elements.push(
        <div key={`mb-${i}`} className={`w-full text-slate-800 dark:text-slate-100 ${isDisplayMode ? 'text-4xl' : 'text-xl lg:text-2xl'}`}>
          <SafeBlockMath math={block.slice(2, -2).trim()} />
        </div>,
      );
    } else {
      block.split('\n').forEach((line, j) => {
        if (!line.trim()) {
          flush();
          elements.push(<div key={`sp-${i}-${j}`} className={isDisplayMode ? 'h-[clamp(0.75rem,1.5vh,1.5rem)]' : 'h-3'} />);
        } else if (line.trim().startsWith('>')) {
          bumpers.push(line.replace('>', '').trim());
        } else if (isStripLine(line)) {
          flush();
          elements.push(<div key={`ex-${i}-${j}`} className={isDisplayMode ? 'mb-3' : 'mb-2'}>{renderStrip(line, `s-${i}-${j}`, { isDisplayMode })}</div>);
        } else {
          flush();
          elements.push(
            <p key={`p-${i}-${j}`} className={`${isExample ? 'mb-1' : 'mb-3'} font-medium ${lead ? 'text-slate-800 dark:text-slate-100' : 'text-slate-700 dark:text-slate-300'} ${isDisplayMode ? `${lead ? 'text-[clamp(1.2rem,2.2vw,2rem)]' : 'text-[clamp(1rem,1.8vw,1.6rem)]'} leading-relaxed tracking-tight` : lead ? 'text-lg sm:text-xl lg:text-2xl leading-relaxed' : 'text-[15px] sm:text-base lg:text-lg leading-relaxed'}`}>
              {parseInlineText(line)}
            </p>,
          );
        }
      });
    }
  });
  flush();
  return elements;
}

// ── Typed note cards ────────────────────────────────────────────────────────
// Each tone mirrors one of the Learner's Book panels: a solid colour header
// strip over a tinted body with a matching hairline border. `strong` recolours
// the **key word** inside the card the way the book prints its glossary terms.
export const NOTE_TONES = {
  write: {
    accent: '#c25e12',
    card: 'bg-[#fdf1e3] dark:bg-amber-950/30',
    border: 'border-[#e8c9a6] dark:border-amber-800/60',
    text: 'text-slate-800 dark:text-amber-50',
    strong: 'font-black text-[#b4530c] dark:text-amber-300',
    icon: 'Pencil', label: 'Write This Down', labelVn: 'Chép vào vở', labelFr: 'À recopier', labelHe: 'העתיקו למחברת',
  },
  task: {
    accent: '#5c2483',
    card: 'bg-[#f2ecf7] dark:bg-violet-950/35',
    border: 'border-[#d3c1e2] dark:border-violet-800/60',
    text: 'text-slate-800 dark:text-violet-50',
    strong: 'font-black text-[#5c2483] dark:text-violet-300',
    icon: 'Hourglass', label: 'Try This', labelVn: 'Thử làm', labelFr: 'À toi de jouer', labelHe: 'נסו בעצמכם',
  },
  plant: {
    accent: '#4a8b23',
    card: 'bg-[#eef6e6] dark:bg-green-950/35',
    border: 'border-[#c4dcae] dark:border-green-800/60',
    text: 'text-slate-800 dark:text-green-50',
    strong: 'font-black text-[#3d731c] dark:text-green-300',
    icon: 'Leaf', label: 'Remember', labelVn: 'Ghi nhớ', labelFr: 'À retenir', labelHe: 'זכרו',
  },
  homework: {
    accent: '#c8102e',
    card: 'bg-[#fdecee] dark:bg-rose-950/35',
    border: 'border-[#f0bcc3] dark:border-rose-800/60',
    text: 'text-slate-800 dark:text-rose-50',
    strong: 'font-black text-[#c8102e] dark:text-rose-300',
    icon: 'AlertTriangle', label: 'Watch Out', labelVn: 'Cẩn thận', labelFr: 'Attention', labelHe: 'שימו לב',
  },
  theory: {
    accent: '#1a5fa8',
    card: 'bg-[#e9f1fa] dark:bg-blue-950/35',
    border: 'border-[#bcd3ea] dark:border-blue-800/60',
    text: 'text-slate-800 dark:text-blue-50',
    strong: 'font-black text-[#1a5fa8] dark:text-blue-300',
    icon: 'Sparkles', label: 'Think Deeper', labelVn: 'Suy nghĩ sâu hơn', labelFr: 'Pour aller plus loin', labelHe: 'חשבו לעומק',
  },
  // A quiet reminder: a list or a tip worth keeping, but not a warning and not
  // the thing to copy. Lets "Watch Out" mean a real trap (English track).
  tip: {
    accent: '#1a5fa8',
    card: 'bg-[#e9f1fa] dark:bg-blue-950/35',
    border: 'border-[#bcd3ea] dark:border-blue-800/60',
    text: 'text-slate-800 dark:text-blue-50',
    strong: 'font-black text-[#1a5fa8] dark:text-blue-300',
    icon: 'Lightbulb', label: 'Remember', labelVn: 'Ghi nhớ', labelFr: 'À retenir', labelHe: 'זכרו',
  },
  info: {
    accent: '#0087a8',
    card: 'bg-[#e2f2f6] dark:bg-cyan-950/35',
    border: 'border-[#b3d9e3] dark:border-cyan-800/60',
    text: 'text-slate-800 dark:text-cyan-50',
    strong: 'font-black text-[#00697f] dark:text-cyan-300',
    icon: 'Info', label: 'Note', labelVn: 'Ghi chú', labelFr: 'Remarque', labelHe: 'הערה',
  },
};

/** Extract a raw hex from an accent hex or a `bg-[#hex]` string. */
export function toHex(value, fallback = '#0087a8') {
  if (!value) return fallback;
  const m = /#([0-9a-fA-F]{3,8})/.exec(value);
  return m ? `#${m[1]}` : fallback;
}

// The renderable layout names. Kept here (a helpers/constants module) rather than
// in index.jsx so that file can export only its component and stay fast-refresh
// clean. Notes.jsx branches on isLayout() to decide whether a slide is a layout.
export const LAYOUT_NAMES = [
  'hero', 'statement', 'split', 'showcase', 'compare', 'stack', 'steps', 'callout', 'gallery', 'work',
];

/** True when `name` is a renderable layout. */
export function isLayout(name) {
  return typeof name === 'string' && LAYOUT_NAMES.includes(name);
}
