import { Calculator, PenLine } from 'lucide-react';
import { tr } from '../utils/lang';

/**
 * "Calculator" or "No calculator" beside a question (Bowen, 30 November 2026, Year 12
 * Maths 2: "identify clearly which problems require calculators"). A question sets
 * `calc: true` (an answer to 3 significant figures, with the ln, lg or eˣ keys) or
 * `calc: false` (an exact answer); one that sets neither shows nothing, so no other unit
 * changes. Drawn on a lesson question (Notes.jsx CheckBlock, ActivityBlock's header), a
 * step (stepPractice/ItemRunner.jsx), a quiz question (tasks/Assessment.jsx) and an
 * ExpLab item, where it comes from the model's answer.
 */
export default function CalcBadge({ calc, lang = 'en', big = false }) {
  if (calc !== true && calc !== false) return null;
  const label = calc
    ? tr(lang, 'Calculator', 'Máy tính', 'Calculatrice', 'מחשבון')
    : tr(lang, 'No calculator', 'Không dùng máy tính', 'Sans calculatrice', 'בלי מחשבון');
  const Icon = calc ? Calculator : PenLine;
  const tone = calc
    ? 'bg-amber-100 dark:bg-amber-900/40 text-amber-900 dark:text-amber-100 border-amber-300 dark:border-amber-700'
    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-600';
  return (
    <span data-calc={calc ? 'yes' : 'no'}
      className={`ms-2 inline-flex items-center gap-1 rounded-full border normal-case tracking-normal font-black leading-tight whitespace-nowrap ${big ? 'px-2.5 py-1 text-xs' : 'px-2 py-0.5 text-[11px]'} ${tone}`}>
      <Icon className={big ? 'w-3.5 h-3.5 shrink-0' : 'w-3 h-3 shrink-0'} strokeWidth={3} />
      {label}
    </span>
  );
}
