import React, { useState, useEffect, useRef } from 'react';
import { 
  CheckCircle2, XCircle, Clock, BookOpen, Target,
  ChevronRight, ChevronDown, ChevronUp, RefreshCcw, 
  PlayCircle, Award, AlertTriangle, ArrowRight, 
  Check, MapPin, Edit3, GripVertical, CornerDownRight 
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import TopBar from '../components/TopBar';
import CalcBadge from '../components/CalcBadge';
import useLang from '../hooks/useLang';
import { tr, heView, frView, isRtl } from '../utils/lang';
import { lastOf, sittingOf, blobOf, mergeResult } from '../utils/quizSave';

// --- MATH & TEXT RENDERING UTILITIES ---

const SafeMath = ({ math, block = false, className = "" }) => {
  const containerRef = useRef(null);
  
  useEffect(() => {
    if (containerRef.current) {
      try {
        const cleanMath = math.replace(/[\u200B-\u200D\uFEFF]/g, '');
        katex.render(cleanMath, containerRef.current, {
          throwOnError: false,
          displayMode: block,
          strict: false,
          output: 'html'
        });
      } catch {
        containerRef.current.textContent = math;
        containerRef.current.className = "text-rose-500 font-mono text-sm px-1";
      }
    }
  }, [math, block]);
  
  return (
    <span 
      ref={containerRef} 
      className={`${block ? "my-3 flex justify-center w-full overflow-x-auto custom-scrollbar text-xl sm:text-2xl" : "mx-0.5 inline-block"} ${className}`} 
    />
  );
};

// A typed blank is matched forgivingly on form, never on content: case, stray
// spaces, and the typeset minus a phone keyboard offers ("−3", "- 3" = "-3").
// The authored `accept` list of alternative answers is honoured too — it was
// being written in the data and never read.
const normBlank = (s) => String(s ?? '')
  .replace(/[−–]/g, '-').trim().toLowerCase().replace(/\s+/g, ' ').replace(/^-\s+/, '-');
// A blank with `fuzzy: true` (Science Quarter 2 Review, 10 December 2026: a science word
// spelt so it is still clear, "sensativity", keeps its mark, as on the paper) also takes a
// word one letter off, or two in a word of nine letters or more. Short words stay exact.
const editDistance = (a, b) => {
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = row;
  }
  return prev[b.length];
};
const blankMatches = (typed, def) => {
  const all = [def?.correct, ...(def?.accept || [])].filter((a) => a != null).map(normBlank);
  const t = normBlank(typed);
  if (all.includes(t)) return true;
  if (!def?.fuzzy || !t) return false;
  return all.some((a) => a.length >= 5 && editDistance(a, t) <= (a.length >= 9 ? 2 : 1));
};

const parseText = (text) => {
  if (!text || typeof text !== 'string') return null;
  // strictly match ONLY block-style delimiters ($$) to prevent syntax bleeding 
  // into standard currency values (e.g., "$20 sign-up fee")
  const parts = text.split(/(\$\$[\s\S]+?\$\$)/g);
  
  return parts.map((part, i) => {
    if (part.startsWith('$$') && part.endsWith('$$')) {
      return <SafeMath key={i} math={part.slice(2, -2).trim()} block={false} className="text-[1.15em] mx-1" />;
    }
    // **bold** (the quizzes' explanations used it for years and it printed its asterisks).
    const bits = part.split(/(\*\*[^*]+?\*\*)/g);
    if (bits.length === 1) return <span key={i} className="whitespace-pre-line">{part}</span>;
    return (
      <span key={i} className="whitespace-pre-line">
        {bits.map((b, j) => (b.startsWith('**') && b.endsWith('**') && b.length > 4 ? <strong key={j} className="font-black">{b.slice(2, -2)}</strong> : b))}
      </span>
    );
  });
};

// --- QUESTION TYPE RENDERERS ---

const MCQQuestion = ({ question, value, onChange, isReviewing }) => {
  return (
    <div className="flex flex-col gap-3 w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      {(question.options || []).map((opt) => {
        const isSelected = value === opt.val;
        const isCorrectOption = opt.val === question.correct;
        
        let containerStyle = "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-[0_4px_0_0_#e2e8f0] dark:shadow-[0_4px_0_0_#334155] hover:bg-slate-50 dark:hover:bg-slate-700/50 active:translate-y-[4px] active:shadow-none";
        let markerStyle = "border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 group-hover:border-slate-400";
        
        if (isReviewing) {
          if (isCorrectOption) {
            containerStyle = "bg-[#D7FFD7] dark:bg-[#D7FFD7]/20 border-[#58A700] shadow-[0_4px_0_0_#46A802]";
            markerStyle = "border-[#58A700] bg-[#58A700] text-white";
          } else if (isSelected && !isCorrectOption) {
            containerStyle = "bg-[#FFE5E5] dark:bg-[#FFE5E5]/10 border-[#EA4335] shadow-[0_4px_0_0_#C5221F]";
            markerStyle = "border-[#EA4335] bg-[#EA4335] text-white";
          } else {
            containerStyle = "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 opacity-60";
          }
        } else if (isSelected) {
          containerStyle = "bg-[#1CB0F6]/10 border-[#1CB0F6] shadow-[0_4px_0_0_#1899D6] translate-y-0 active:translate-y-[4px] active:shadow-none";
          markerStyle = "border-[#1CB0F6] bg-[#099adf] text-white";
        }

        return (
          <button
            key={opt.val}
            onClick={() => !isReviewing && onChange(opt.val)}
            disabled={isReviewing}
            className={`relative w-full p-4 sm:p-5 rounded-2xl border-2 text-start transition-all duration-200 ease-out flex items-center group ${containerStyle}`}
          >
            <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 flex items-center justify-center me-4 shrink-0 transition-colors shadow-sm ${markerStyle}`}>
              <div className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-white transition-transform ${(isSelected || (isReviewing && isCorrectOption)) ? 'scale-100' : 'scale-0'}`} />
            </div>
            <div className={`font-bold text-base sm:text-lg lg:text-xl ${isReviewing && isCorrectOption ? 'text-[#3E7500] dark:text-[#a3e635]' : isReviewing && isSelected ? 'text-[#A32D23] dark:text-[#f87171]' : 'text-slate-700 dark:text-slate-200'}`}>
              {parseText(opt.text.replace(/^[A-D]\.\s*/, ''))}
            </div>
            {isReviewing && isCorrectOption && <CheckCircle2 className="w-6 h-6 ms-auto text-[#58A700] shrink-0" strokeWidth={3} />}
            {isReviewing && isSelected && !isCorrectOption && <XCircle className="w-6 h-6 ms-auto text-[#EA4335] shrink-0" strokeWidth={3} />}
          </button>
        );
      })}
    </div>
  );
};

const InlineQuestion = ({ question, value, onChange, isReviewing }) => {
  const currentAnswers = value || {};
  
  const handleSelect = (blankIndex, val) => {
    onChange({ ...currentAnswers, [blankIndex]: val });
  };

  return (
    <div className="text-slate-700 dark:text-slate-200 text-lg sm:text-xl lg:text-2xl font-medium leading-[2.5] sm:leading-[2.5] lg:leading-[2.5] animate-in fade-in slide-in-from-bottom-4 duration-500 bg-white dark:bg-slate-900 p-6 rounded-3xl border-2 border-slate-200 dark:border-slate-800 shadow-sm">
      {(question.textParts || []).map((part, i) => {
        const blankIndex = (i + 1).toString();
        const blankDef = question.blanks?.[blankIndex];
        const selectedVal = currentAnswers[blankIndex] || '';

        let selectStyle = selectedVal 
          ? 'bg-[#1CB0F6]/10 border-[#1CB0F6] text-[#1CB0F6] shadow-[0_3px_0_0_#1899D6]' 
          : 'bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-500 shadow-[0_3px_0_0_#cbd5e1] dark:shadow-[0_3px_0_0_#475569] hover:border-slate-400';
        let showCorrection = false;

        if (isReviewing && blankDef) {
          // `oneOf`: two blanks that may come in either order ("thermal … sound").
          const isCorrect = blankDef.oneOf ? blankDef.oneOf.includes(selectedVal) : selectedVal === blankDef.correct;
          if (isCorrect) {
            selectStyle = 'bg-[#D7FFD7] dark:bg-[#D7FFD7]/20 border-[#58A700] text-[#3E7500] dark:text-[#a3e635] shadow-[0_3px_0_0_#46A802]';
          } else {
            selectStyle = 'bg-[#FFE5E5] dark:bg-[#FFE5E5]/10 border-[#EA4335] text-[#A32D23] dark:text-[#f87171] shadow-[0_3px_0_0_#C5221F]';
            showCorrection = true;
          }
        }

        return (
          <React.Fragment key={i}>
            {parseText(part)}
            {blankDef && (
              <span className="inline-flex items-center mx-2 align-middle -mt-1.5">
                <div className="relative inline-block">
                  <select
                    value={selectedVal}
                    onChange={(e) => handleSelect(blankIndex, e.target.value)}
                    disabled={isReviewing}
                    className={`appearance-none font-bold outline-none cursor-pointer pr-10 pl-4 py-2 rounded-xl border-2 transition-all ${selectStyle}`}
                  >
                    <option value="" disabled>{isReviewing ? 'Blank' : '...'}</option>
                    {(blankDef.options || []).map((opt) => (
                      <option key={opt.val} value={opt.val}>{opt.text}</option>
                    ))}
                  </select>
                  <ChevronDown className={`absolute right-3 top-[45%] -translate-y-1/2 w-5 h-5 pointer-events-none ${selectedVal ? 'text-current' : 'text-slate-400'}`} strokeWidth={3} />
                </div>
                {showCorrection && (
                  <span className="ml-2 px-3 py-1 rounded-lg text-sm font-black tracking-widest uppercase bg-[#D7FFD7] text-[#3E7500] border-2 border-[#58A700] shadow-sm">
                    {blankDef.options.find(o => o.val === blankDef.correct)?.text}
                  </span>
                )}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

const DndQuestion = ({ question, value, onChange, isReviewing, lang = 'en' }) => {
  const [selectedBankItem, setSelectedBankItem] = useState(null);
  const [draggedItem, setDraggedItem] = useState(null);
  const placements = value || {}; 
  
  const placedItemVals = Object.values(placements).flat();
  const availableBank = (question.bank || []).filter(item => !placedItemVals.includes(item.val));

  const handleBankClick = (item) => {
    if (isReviewing) return;
    if (selectedBankItem?.val === item.val) setSelectedBankItem(null);
    else setSelectedBankItem(item);
  };

  // A target with a `cap` holds no more than that many ("State three": three boxes).
  const capOf = (targetId) => (question.targets || []).find((t) => t.id === targetId)?.cap || Infinity;

  const handleTargetClick = (targetId) => {
    if (isReviewing || !selectedBankItem) return;
    const currentTargetItems = placements[targetId] || [];
    if (currentTargetItems.length >= capOf(targetId)) return;
    onChange({ ...placements, [targetId]: [...currentTargetItems, selectedBankItem.val] });
    setSelectedBankItem(null);
  };

  const handleRemoveFromTarget = (targetId, itemVal) => {
    if (isReviewing) return;
    const currentTargetItems = placements[targetId] || [];
    onChange({ ...placements, [targetId]: currentTargetItems.filter(val => val !== itemVal) });
    if (selectedBankItem?.val === itemVal) setSelectedBankItem(null);
  };

  const handleDragStart = (e, item) => {
    if (isReviewing) return;
    setDraggedItem(item);
    e.dataTransfer.setData('text/plain', item.val);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDrop = (e, targetId) => {
    e.preventDefault();
    if (isReviewing || !draggedItem) return;
    const newPlacements = { ...placements };
    Object.keys(newPlacements).forEach(tId => {
      newPlacements[tId] = newPlacements[tId].filter(val => val !== draggedItem.val);
    });

    const currentTargetItems = newPlacements[targetId] || [];
    if (currentTargetItems.length >= capOf(targetId)) { setDraggedItem(null); return; }
    newPlacements[targetId] = [...currentTargetItems, draggedItem.val];
    onChange(newPlacements);
    setDraggedItem(null);
    setSelectedBankItem(null);
  };

  return (
    // dir="ltr": an order of size reads left to right, smallest first, in Hebrew too.
    <div dir="ltr" className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {!isReviewing && (
        <div dir={lang === 'he' ? 'rtl' : undefined} className="bg-[#1CB0F6]/10 border-2 border-[#1CB0F6]/30 rounded-xl p-3 flex items-center text-[#1899D6] text-xs sm:text-sm font-black uppercase tracking-widest shadow-sm">
          <Target className="w-5 h-5 me-3 shrink-0" strokeWidth={2.5} />
          {tr(lang, 'Drag an item or tap to select, then tap an empty box to place it.', null, 'Fais glisser un élément, ou touche-le puis touche une case vide.', 'גררו פריט, או לחצו עליו ואז על התיבה הריקה.')}
        </div>
      )}

      {!isReviewing && (
        <div className="bg-slate-100 dark:bg-slate-800/50 border-2 border-slate-200 dark:border-slate-700 border-dashed rounded-2xl p-4 sm:p-6 min-h-[120px] flex flex-wrap gap-3 items-center justify-center shadow-inner">
          {availableBank.length === 0 ? (
            <span className="text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest text-sm flex items-center">
              <Check className="w-5 h-5 me-2" /> {tr(lang, 'All items placed', null, 'Tout est placé', 'הכול במקום')}
            </span>
          ) : (
            availableBank.map(item => (
              <button
                key={item.id}
                onClick={() => handleBankClick(item)}
                draggable={!isReviewing}
                onDragStart={(e) => handleDragStart(e, item)}
                className={`
                  flex items-center px-4 sm:px-5 py-3 rounded-xl border-2 font-bold transition-all duration-200 ease-out cursor-grab active:cursor-grabbing
                  ${selectedBankItem?.val === item.val 
                    ? 'bg-[#099adf] border-[#077cb3] text-white shadow-[0_4px_0_0_#1899D6] scale-105' 
                    : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 shadow-[0_4px_0_0_#cbd5e1] dark:shadow-[0_4px_0_0_#475569] hover:-translate-y-1 hover:shadow-[0_6px_0_0_#cbd5e1] dark:hover:shadow-[0_6px_0_0_#475569] active:translate-y-[4px] active:shadow-none'}
                `}
              >
                <GripVertical className="w-4 h-4 mr-2 opacity-40" strokeWidth={3} />
                {parseText(item.text)}
              </button>
            ))
          )}
        </div>
      )}

      <div className="flex flex-col gap-4">
        {(question.targets || []).map(target => {
          const placedVals = placements[target.id] || [];
          const isTargetActive = !!selectedBankItem && !isReviewing;

          return (
            <div 
              key={target.id}
              onClick={() => handleTargetClick(target.id)}
              onDragOver={(e) => { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; }}
              onDrop={(e) => handleDrop(e, target.id)}
              className={`
                relative flex flex-col sm:flex-row items-stretch bg-white dark:bg-slate-800 rounded-2xl border-2 transition-all duration-300 overflow-hidden shadow-sm
                ${isTargetActive ? 'border-[#1CB0F6] cursor-pointer ring-4 ring-[#1CB0F6]/20 shadow-lg scale-[1.01]' : 'border-slate-200 dark:border-slate-700'}
              `}
            >
              <div className="bg-slate-50 dark:bg-slate-900 border-b-2 sm:border-b-0 sm:border-r-2 border-slate-200 dark:border-slate-700 p-4 flex flex-col gap-2 items-center justify-center sm:w-1/3 shrink-0">
                {/* A target can be a picture (a hazard sign), with or without words under it. */}
                {target.image && <img src={target.image} alt={target.alt || ''} className="w-20 h-20 sm:w-24 sm:h-24 object-contain" draggable={false} />}
                {target.title && (
                  <span dir={lang === 'he' ? 'rtl' : undefined} className="font-black text-slate-500 dark:text-slate-400 text-center uppercase tracking-widest text-sm">
                    {parseText(target.title)}
                  </span>
                )}
              </div>
              
              <div className="flex-1 p-4 min-h-[90px] flex flex-wrap gap-2 items-center bg-slate-50/30 dark:bg-slate-800/30">
                {placedVals.length === 0 && !isReviewing && (
                  <div className={`flex items-center justify-center w-full font-black uppercase tracking-widest transition-opacity text-sm ${isTargetActive ? 'text-[#1CB0F6] opacity-100 animate-pulse' : 'text-slate-300 dark:text-slate-600 opacity-50'}`}>
                    <CornerDownRight className="w-5 h-5 mr-2" />
                    {isTargetActive ? tr(lang, 'Tap Here To Place', null, 'Touche ici', 'לחצו כאן כדי להניח') : tr(lang, 'Drop Items Here', null, 'Pose-les ici', 'הניחו כאן')}
                  </div>
                )}
                {placedVals.length === 0 && isReviewing && (
                  <div className="text-rose-400 font-bold text-sm uppercase tracking-widest w-full text-center">{tr(lang, 'Left Blank', null, null, 'לא נענה')}</div>
                )}
                
                {placedVals.map((val, idx) => {
                  const bankItem = question.bank.find(b => b.val === val);
                  
                  let itemStyle = "border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200";
                  let isCorrectInSlot = false;

                  if (isReviewing) {
                    const expectedArr = question.correctSets?.[target.id] || [];
                    isCorrectInSlot = question.type === 'order' ? expectedArr[idx] === val : expectedArr.includes(val);
                    
                    if (isCorrectInSlot) {
                      itemStyle = "bg-[#D7FFD7] border-[#58A700] text-[#3E7500] dark:bg-[#D7FFD7]/20 dark:text-[#a3e635]";
                    } else {
                      itemStyle = "bg-[#FFE5E5] border-[#EA4335] text-[#A32D23] dark:bg-[#FFE5E5]/10 dark:text-[#f87171]";
                    }
                  }

                  return bankItem ? (
                    <button
                      key={val}
                      onClick={(e) => { e.stopPropagation(); handleRemoveFromTarget(target.id, val); }}
                      disabled={isReviewing}
                      className={`group px-4 py-2 rounded-xl border-2 font-bold transition-all shadow-sm flex items-center gap-2 ${itemStyle} ${!isReviewing ? 'hover:border-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/20 hover:text-rose-600 active:scale-95' : ''}`}
                    >
                      {parseText(bankItem.text)}
                      {!isReviewing && <XCircle className="w-5 h-5 text-rose-400 opacity-50 group-hover:opacity-100 transition-opacity" />}
                      {isReviewing && isCorrectInSlot && <CheckCircle2 className="w-5 h-5 text-[#58A700]" strokeWidth={3} />}
                      {isReviewing && !isCorrectInSlot && <XCircle className="w-5 h-5 text-[#EA4335]" strokeWidth={3} />}
                    </button>
                  ) : null;
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// `fraction: true` on a fill_blank question (Maths 7.3, 1 December 2026: the typed answers
// read "= ▢ over ▢"): blanks 1 and 2 are the top and the bottom of one stacked fraction,
// a bar between them, with textParts[0] before it and the last part after it ("m²").
// Each box is marked on its own in review, its correction beside it. A question without
// the flag never reaches this.
const FractionBlank = ({ question, value, onChange, isReviewing }) => {
  const answers = value || {};
  const parts = question.textParts || [];
  const before = parts[0] || '';
  const after = parts.length > 1 ? parts[parts.length - 1] : '';
  const cell = (k) => {
    const def = question.blanks?.[k];
    const val = answers[k] || '';
    let style = 'border-slate-300 dark:border-slate-600 focus:border-[#1CB0F6] bg-slate-50 dark:bg-slate-800';
    let wrong = false;
    if (isReviewing && def) {
      if (blankMatches(val, def)) style = 'border-[#58A700] bg-[#D7FFD7] text-[#3E7500] dark:bg-[#D7FFD7]/20 dark:text-[#a3e635]';
      else { style = 'border-[#EA4335] bg-[#FFE5E5] text-[#A32D23] dark:bg-[#FFE5E5]/10 dark:text-[#f87171]'; wrong = true; }
    }
    return (
      <>
        <input
          type="text"
          inputMode="numeric"
          value={val}
          onChange={(e) => onChange({ ...answers, [k]: e.target.value })}
          disabled={isReviewing}
          aria-label={k === '1' ? 'top' : 'bottom'}
          className={`w-20 sm:w-28 border-b-4 border-t-2 border-x-2 rounded-xl outline-none text-center transition-colors font-bold pb-1 pt-1.5 shadow-sm ${style}`}
          placeholder="..."
        />
        <span>
          {wrong && (
            <span className="px-3 py-1 rounded-lg text-sm font-black tracking-widest uppercase bg-[#D7FFD7] text-[#3E7500] border-2 border-[#58A700] shadow-sm">
              {def.correct}
            </span>
          )}
        </span>
      </>
    );
  };
  return (
    <div dir="ltr" className="text-slate-700 dark:text-slate-200 text-lg sm:text-xl lg:text-2xl font-medium flex flex-wrap items-center gap-x-3 gap-y-2 bg-white dark:bg-slate-900 p-6 rounded-3xl border-2 border-slate-200 dark:border-slate-800 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
      {before && <span>{parseText(before)}</span>}
      <span className="inline-grid grid-cols-[auto_auto] items-center gap-x-2 gap-y-1.5">
        {cell('1')}
        <span className="h-[3px] rounded-full bg-slate-700 dark:bg-slate-200" />
        <span />
        {cell('2')}
      </span>
      {after && <span>{parseText(after)}</span>}
    </div>
  );
};

const FillBlankQuestion = ({ question, value, onChange, isReviewing }) => {
  if (question.fraction) return <FractionBlank question={question} value={value} onChange={onChange} isReviewing={isReviewing} />;
  const currentAnswers = value || {};
  return (
    // Left to right for maths; a question of words in Hebrew says `textDirHe: 'rtl'`.
    <div dir={question.textDir || 'ltr'} className="text-slate-700 dark:text-slate-200 text-lg sm:text-xl lg:text-2xl font-medium leading-[2.5] bg-white dark:bg-slate-900 p-6 rounded-3xl border-2 border-slate-200 dark:border-slate-800 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
      {(question.textParts || []).map((part, i) => {
          const blankIndex = (i + 1).toString();
          const blankDef = question.blanks?.[blankIndex];
          const selectedVal = currentAnswers[blankIndex] || '';

          let inputStyle = "border-slate-300 dark:border-slate-600 focus:border-[#1CB0F6] bg-slate-50 dark:bg-slate-800";
          let showCorrection = false;

          if (isReviewing && blankDef) {
            const isCorrect = blankMatches(selectedVal, blankDef);
            if (isCorrect) {
              inputStyle = "border-[#58A700] bg-[#D7FFD7] text-[#3E7500] dark:bg-[#D7FFD7]/20 dark:text-[#a3e635]";
            } else {
              inputStyle = "border-[#EA4335] bg-[#FFE5E5] text-[#A32D23] dark:bg-[#FFE5E5]/10 dark:text-[#f87171]";
              showCorrection = true;
            }
          }

          return (
            <React.Fragment key={i}>
              {parseText(part)}
              {blankDef && (
                <span className="inline-flex items-center">
                  <input 
                    type="text"
                    value={selectedVal}
                    onChange={(e) => onChange({...currentAnswers, [blankIndex]: e.target.value})}
                    disabled={isReviewing}
                    className={`mx-2 w-32 border-b-4 border-t-2 border-x-2 rounded-xl outline-none text-center transition-colors font-bold pb-1 pt-1.5 shadow-sm ${inputStyle}`}
                    placeholder="..."
                  />
                  {showCorrection && (
                    <span className="ml-1 px-3 py-1 rounded-lg text-sm font-black tracking-widest uppercase bg-[#D7FFD7] text-[#3E7500] border-2 border-[#58A700] shadow-sm">
                      {blankDef.correct}
                    </span>
                  )}
                </span>
              )}
            </React.Fragment>
          )
      })}
    </div>
  );
};

const HotSpotQuestion = () => {
  return (
    <div className="w-full p-10 border-4 border-dashed border-slate-300 dark:border-slate-700 rounded-[2rem] flex flex-col items-center justify-center text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/50 shadow-inner">
      <MapPin className="w-16 h-16 mb-4 text-slate-300 dark:text-slate-600" strokeWidth={2} />
      <span className="font-black uppercase tracking-widest text-lg text-slate-500">Interactive Hotspot Map</span>
      <span className="text-sm text-center mt-2 max-w-xs leading-relaxed font-bold">Vector coordinate selection logic currently requires spatial definitions in the configuration.</span>
    </div>
  );
};

// A question's passageId may name one of the assessment's own passages or one
// of the unit's reading passages, so both lists are searched. The assessment's
// win on a shared id. (It used to take the unit's list OR the assessment's, so a
// unit with reading passages silently hid every passage its quiz authored.)
const mergePassages = (...lists) => {
  const seen = new Set();
  return lists.flatMap((l) => (Array.isArray(l) ? l : [])).filter((p) => {
    if (!p?.id || seen.has(p.id)) return false;
    seen.add(p.id);
    return true;
  });
};

// A quiz passage's text is authored either as one string with line breaks or
// as an array of paragraphs (every GED English quiz uses the array). Calling
// .split on the array crashed the quiz on its first passage question.
const passageParagraphs = (text) =>
  (Array.isArray(text) ? text : String(text || '').split('\n')).filter((p) => String(p).trim());

// --- MAIN ASSESSMENT COMPONENT ---

const tryWrong = (lang, n) => tr(lang,
  n === 1 ? 'Try the one I got wrong' : `Try the ${n} I got wrong`, null,
  n === 1 ? 'Refaire celle que j’ai ratée' : `Refaire les ${n} que j’ai ratées`,
  n === 1 ? 'לנסות שוב את השאלה שטעיתי בה' : `לנסות שוב את ${n} השאלות שטעיתי בהן`);

export default function Assessment(props) {
  const { onComplete, onQuit } = props;
  // A screen that is not the unit quiz (the English reading task) names itself:
  // `labels` = { mode, ready, blurb, start, leave }, in English. Unset, it is the quiz.
  const L = props.labels || {};

  let extractedQuestions = [];
  let extractedTimeLimit = 0;
  let extractedPassages = [];

  if (props.unit?.assessment?.questions && Array.isArray(props.unit.assessment.questions)) {
    extractedQuestions = props.unit.assessment.questions;
    extractedTimeLimit = props.unit.assessment.timeLimit || 0;
    extractedPassages = mergePassages(props.unit.assessment.passages, props.unit.passages);
  } else if (Array.isArray(props.questions)) {
    extractedQuestions = props.questions;
    extractedTimeLimit = props.timeLimit || 0;
    extractedPassages = props.passages || [];
  } else if (props.assessment?.questions && Array.isArray(props.assessment.questions)) {
    extractedQuestions = props.assessment.questions;
    extractedTimeLimit = props.assessment.timeLimit || 0;
    extractedPassages = mergePassages(props.assessment.passages, props.passages);
  } else {
    for (const key in props) {
      if (props[key] && typeof props[key] === 'object') {
        if (Array.isArray(props[key].questions)) {
          extractedQuestions = props[key].questions;
          extractedTimeLimit = props[key].timeLimit || 0;
          extractedPassages = props[key].passages || [];
          break;
        } else if (props[key].assessment && Array.isArray(props[key].assessment.questions)) {
          extractedQuestions = props[key].assessment.questions;
          extractedTimeLimit = props[key].assessment.timeLimit || 0;
          extractedPassages = mergePassages(props[key].assessment.passages, props[key].passages);
          break;
        }
      }
    }
  }

  // The unit quiz saves as it goes (Bowen, 23 November 2026: "if they get kicked out or
  // dc they can easily continue … easier to reattempt … focusing on the things they
  // missed"). The host hands `savedData` and `onProgress`; a screen without them (the
  // English reading task) works as before.
  //   blob = { v: 1, sitting?: { kind: 'all' | 'fix', ids, answers, idx, timeLeft },
  //            last?: { right: [ids], wrong: [ids] } }
  // The sitting is saved a moment after every answer and every 15 seconds, so a reload
  // carries on with the answers and the time left (the clock waits while they are away).
  // The score is saved the moment the quiz is handed in. "Try the 3 I got wrong" runs only
  // those, with the same time a question; one put right counts in full, like the lesson.
  const saving = typeof props.onProgress === 'function';
  const allIds = extractedQuestions.map((q) => q.id);
  const [lastRes, setLastRes] = useState(() => (saving ? lastOf(props.savedData, allIds) : null));
  const [sitting] = useState(() => (saving ? sittingOf(props.savedData, allIds) : null));
  const [round, setRound] = useState(null);   // { kind, ids } while testing and on the results
  const [phase, setPhase] = useState('setup');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(extractedTimeLimit);
  const perQuestion = extractedTimeLimit && extractedQuestions.length ? extractedTimeLimit / extractedQuestions.length : 0;
  // EN/VN, or EN/VN/FR on Year 7 (`langs` from the host); an English-only
  // track (`bilingual: false` in the task registry) gets no toggle.
  const { lang, toggleLang } = useLang({ langs: props.langs, bilingual: props.bilingual });
  // A content twin in the current language — an empty or missing one shows English.
  const twin = (en, vn, fr) => tr(lang, en, vn || en, fr || en);
  // Hebrew (Maths 7.1): the questions with their …He twins in the English fields
  // (utils/lang.js heView); the screen is right to left, the maths left to right.
  const rtl = isRtl(lang);
  if (rtl) {
    extractedQuestions = heView(extractedQuestions);
    extractedPassages = heView(extractedPassages);
  }
  // The quiz's own settings (Science Quarter 2 Review, 10 December 2026):
  //   french  the questions have French twins (titleFr, textFr …), shown in French
  //   oneGo   the first go handed in is the score: no "Try the ones I got wrong", no
  //           second go ("no help"); the host's `next` leads on to the answers
  const quizSrc = props.unit?.assessment || props.assessment || null;
  const oneGo = !!quizSrc?.oneGo;
  if (lang === 'fr' && quizSrc?.french) {
    extractedQuestions = frView(extractedQuestions);
    extractedPassages = frView(extractedPassages);
  }
  // Marked out of marks, like a paper (the same quiz): a question's `marks` (1 when unset)
  // and its own `mark(answer)` for part marks. A quiz with neither counts questions, as before.
  const marked = extractedQuestions.some((q) => q.marks || typeof q.mark === 'function');
  const maxOf = (q) => q.marks || 1;
  const allMarks = extractedQuestions.reduce((s, q) => s + maxOf(q), 0);
  
  const [scoreData, setScoreData] = useState(null);
  const [expandedReviewId, setExpandedReviewId] = useState(null);
  const [activeGlossaryTerm, setActiveGlossaryTerm] = useState(null);

  // Reset the clock when a different assessment loads. Adjusting state during
  // render rather than in an effect means the first paint already shows the new
  // limit — the effect version rendered the previous unit's clock for a frame.
  const [clockSetFor, setClockSetFor] = useState(extractedTimeLimit);
  if (clockSetFor !== extractedTimeLimit) {
    setClockSetFor(extractedTimeLimit);
    setTimeLeft(extractedTimeLimit);
  }

  // `submitAssessment` is a hoisted function declaration, not a const, so the
  // run-out-of-time branch below can name it despite it being written further
  // down the file. As a `const` it sat in the temporal dead zone at this point
  // and only worked because effects run after the body finishes evaluating.
  useEffect(() => {
    if (phase !== 'testing') return undefined;
    if (timeLeft > 0) {
      const timerId = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
      return () => clearInterval(timerId);
    }
    // `submitAssessment` is a hoisted function declaration, so there is no
    // temporal dead zone here; the rule only sees that it is written further
    // down the file.
    // eslint-disable-next-line react-hooks/immutability
    if (extractedTimeLimit > 0) submitAssessment();
    return undefined;
  }, [phase, timeLeft, extractedTimeLimit]); // eslint-disable-line react-hooks/exhaustive-deps

  // Save the sitting a moment after it changes, every 15 seconds of the clock, and at once
  // when the page is hidden.
  const saveSitting = useRef(null);
  useEffect(() => {
    saveSitting.current = () => {
      if (!saving || phase !== 'testing' || !round) return;
      props.onProgress(null, blobOf(lastRes, { kind: round.kind, ids: round.ids, answers, idx: currentIdx, timeLeft }));
    };
  });
  const clockTick = Math.floor(timeLeft / 15);
  useEffect(() => {
    if (!saving || phase !== 'testing') return undefined;
    const id = setTimeout(() => saveSitting.current?.(), 600);
    return () => clearTimeout(id);
  }, [saving, phase, round, answers, currentIdx, clockTick]);
  useEffect(() => {
    if (!saving) return undefined;
    const now = () => saveSitting.current?.();
    const hide = () => { if (document.visibilityState === 'hidden') now(); };
    window.addEventListener('pagehide', now);
    document.addEventListener('visibilitychange', hide);
    return () => { window.removeEventListener('pagehide', now); document.removeEventListener('visibilitychange', hide); };
  }, [saving]);

  if (!extractedQuestions || extractedQuestions.length === 0) {
    return (
      <div className="h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-500 font-sans">
        <div className="w-24 h-24 bg-rose-100 dark:bg-rose-900/30 rounded-full flex items-center justify-center mb-6 shadow-inner border-4 border-white dark:border-slate-800">
          <AlertTriangle className="w-12 h-12 text-rose-500 dark:text-rose-400" strokeWidth={2.5} />
        </div>
        <h2 className="text-4xl font-black text-slate-800 dark:text-slate-100 mb-3 tracking-tight">Assessment Unavailable</h2>
        <p className="text-slate-500 dark:text-slate-400 font-bold mb-8 max-w-sm text-lg leading-relaxed">
          We could not locate any questions for this specific module format.
        </p>
        <button onClick={onQuit} className="px-10 py-5 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 rounded-2xl font-black uppercase tracking-widest text-lg hover:bg-slate-50 active:translate-y-[4px] border-b-[6px] active:border-b-[2px] shadow-sm transition-all">
          Back to the unit
        </button>
      </div>
    );
  }

  // The questions of the go in hand: all of them, or only the ones a fix go is putting right.
  const allTotal = extractedQuestions.length;
  const qs = round ? extractedQuestions.filter((q) => round.ids.includes(q.id)) : extractedQuestions;
  const totalQuestions = qs.length;
  // The results' score is out of the whole quiz when it saves (a fix go adds to the last one).
  const scoreTotal = saving ? allTotal : totalQuestions;
  // How much of the quiz a go got: by marks on a quiz marked out of marks.
  const scoreShare = !scoreData ? 0 : marked ? (scoreData.marksGot / (scoreData.marksOf || 1)) : scoreData.correctCount / scoreTotal;
  // A one-go quiz once handed in: its score stands, and the start screen says so.
  const handedIn = oneGo && saving && !!lastRes && !sitting;
  const currentQ = qs[currentIdx] || qs[0];
  const currentPassage = currentQ ? extractedPassages.find(p => p.id === currentQ.passageId) : null;

  const hasGraphic = !!currentQ.inlineSvg || !!currentQ.image || !!currentQ.imageUrl;
  const hasPassage = !!currentPassage;
  const hasLHS = hasGraphic || hasPassage;

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleNext = () => {
    if (currentIdx < totalQuestions - 1) {
      setCurrentIdx(prev => prev + 1);
      setActiveGlossaryTerm(null);
    } else {
      submitAssessment();
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(prev => prev - 1);
      setActiveGlossaryTerm(null);
    }
  };

  const calculateScore = () => {
    let correctCount = 0;
    let marksGot = 0;
    const results = qs.map(q => {
      const userAns = answers[q.id];
      let isCorrect = false;
      const max = maxOf(q);

      if (!userAns) return { ...q, isCorrect: false, userAns: null, got: 0, max };

      // `own` (Science 6.1): a question with its own picture to answer on (`View`), and its own
      // `right(answer)`. It counts as one question, like the others.
      if (q.type === 'own') {
        isCorrect = !!q.right(userAns);
      }
      else if (q.type === 'mcq') {
        isCorrect = userAns === q.correct;
      } 
      else if (q.type === 'inline' || q.type === 'fill_blank') {
        const blankKeys = Object.keys(q.blanks || {});
        isCorrect = blankKeys.length > 0 && blankKeys.every(k => {
            if (q.type === 'fill_blank') {
                return blankMatches(userAns[k], q.blanks[k]);
            }
            return userAns[k] === q.blanks[k].correct;
        });
      }
      else if (q.type === 'dnd' || q.type === 'order') {
        const targetKeys = (q.targets || []).map(t => t.id);
        isCorrect = targetKeys.length > 0 && targetKeys.every(k => {
          const uArr = userAns[k] || [];
          const cArr = q.correctSets[k] || [];
          if (q.type === 'order') {
            return uArr.length === cArr.length && uArr.every((v, i) => v === cArr[i]);
          } else {
            if (uArr.length !== cArr.length) return false;
            const unmatched = [...cArr];
            for (const val of uArr) {
                const idx = unmatched.indexOf(val);
                if (idx !== -1) unmatched.splice(idx, 1);
                else return false;
            }
            return true;
          }
        });
      }

      let got = isCorrect ? max : 0;
      // `perBlank`: a mark for each blank right (the paper's quiz in 2 (a): 1 mark each).
      if (q.perBlank && (q.type === 'inline' || q.type === 'fill_blank')) {
        got = Math.min(max, Object.keys(q.blanks || {}).filter((k) => (q.type === 'fill_blank'
          ? blankMatches(userAns[k], q.blanks[k])
          : (q.blanks[k].oneOf ? q.blanks[k].oneOf.includes(userAns[k]) : userAns[k] === q.blanks[k].correct))).length);
        isCorrect = got === max;
      }
      if (typeof q.mark === 'function') {
        got = Math.max(0, Math.min(max, Number(q.mark(userAns)) || 0));
        isCorrect = got === max;
      }
      if (isCorrect) correctCount++;
      marksGot += got;
      return { ...q, isCorrect, userAns, got, max };
    });

    return { correctCount, results, marksGot, marksOf: results.reduce((s, r) => s + r.max, 0) };
  };

  // Declared with `function` so the timer effect above can call it — see there.
  function submitAssessment() {
    const scored = calculateScore();
    if (saving) {
      // The score is saved now, before the results are even read: closing the tab on the
      // results screen loses nothing. A fix go adds what it put right to what was right.
      const kind = round?.kind || 'all';
      const correct = scored.results.filter((r) => r.isCorrect).map((r) => r.id);
      const last = mergeResult(kind, lastRes, allIds, qs.map((q) => q.id), correct);
      if (marked) {
        // The marks each question earned; a fix go keeps a question's better mark.
        const marks = { ...(kind === 'fix' ? lastRes?.marks : null) };
        for (const r of scored.results) marks[r.id] = Math.max(kind === 'fix' ? Number(marks[r.id]) || 0 : 0, r.got);
        const got = allIds.reduce((s, id) => s + (Number(marks[id]) || 0), 0);
        last.marks = marks;
        last.score = { got, of: allMarks };
        // The answers themselves, for the teacher's breakdown (Bowen, 10 December 2026:
        // each student's answer to every question). A fix go replaces only its own answers.
        last.answers = { ...(kind === 'fix' ? lastRes?.answers : null) };
        for (const r of scored.results) if (r.userAns != null) last.answers[r.id] = r.userAns; else delete last.answers[r.id];
        setLastRes(last);
        setScoreData({ ...scored, correctCount: last.right.length, roundCorrect: scored.correctCount, marksGot: got, marksOf: allMarks });
        // Not rounded: 37 of 50 is 0.74 of the task's XP, not 15/20.
        props.onProgress((got / allMarks) * 20, blobOf(last, null), { finished: true });
      } else {
        setLastRes(last);
        setScoreData({ ...scored, correctCount: last.right.length, roundCorrect: scored.correctCount });
        props.onProgress(Math.round((last.right.length / allTotal) * 20), blobOf(last, null), { finished: true });
      }
    } else {
      setScoreData(scored);
    }
    setPhase('review');
    window.scrollTo(0, 0);
  }

  const finishAndExit = () => {
    // The unit quiz saved its score when it was handed in.
    if (saving) { if (typeof onQuit === 'function') onQuit(); return; }
    const scorePct = scoreData.correctCount / totalQuestions;
    const earnedXP = Math.round(scorePct * 20);
    if (typeof onComplete === 'function') onComplete(earnedXP);
  };

  // A go: the whole quiz, only the questions got wrong last time, or the one saved part way.
  const begin = (kind, ids, { answers: a = {}, idx = 0, time } = {}) => {
    setRound({ kind, ids });
    setAnswers(a);
    setCurrentIdx(idx);
    setTimeLeft(time ?? (kind === 'fix' ? Math.round(perQuestion * ids.length) : extractedTimeLimit));
    setScoreData(null);
    setExpandedReviewId(null);
    setPhase('testing');
    window.scrollTo(0, 0);
  };
  const startAll = () => begin('all', allIds);
  const startFix = () => { if (lastRes?.wrong.length) begin('fix', lastRes.wrong); };
  const carryOn = () => sitting && begin(sitting.kind, sitting.ids, { answers: sitting.answers, idx: sitting.idx, time: sitting.timeLeft });

  // The unit quiz keeps a go part way, so leaving it loses nothing. A screen that does
  // not save (the reading task) asks first, because an unfinished go is not a score.
  const quitTest = () => {
    if (phase === 'testing' && saving) { saveSitting.current?.(); if (typeof onQuit === 'function') onQuit(); return; }
    if (phase === 'testing') {
      const ok = window.confirm(L.leave || tr(lang,
        'Leave the quiz? This attempt will not be saved.',
        'Thoát bài đánh giá? Lần làm này sẽ không được lưu.',
        'Quitter le quiz ? Cette tentative ne sera pas enregistrée.',
        'לצאת מהבוחן? הניסיון הזה לא יישמר.'));
      if (!ok) return;
    }
    if (typeof onQuit === 'function') onQuit();
  };

  const renderPassageWithGlossary = (text) => {
    if (!text || typeof text !== 'string') return null;
    const parts = text.split(/\{([^}]+)\}/g);
    return parts.map((part, i) => {
      if (i % 2 !== 0) {
        const cleanWord = part.toLowerCase();
        const termData = currentPassage?.glossary?.[cleanWord];
        if (!termData) return <span key={i} className="font-black text-slate-800 dark:text-slate-200">{part}</span>;
        return (
          <button 
            key={i} 
            onClick={() => setActiveGlossaryTerm({ word: part, ...termData })}
            className="text-[#1CB0F6] font-black border-b-[3px] border-dotted border-[#1CB0F6] hover:bg-[#099adf]/10 transition-colors mx-0.5 rounded px-1 active:translate-y-[2px]"
          >
            {part}
          </button>
        );
      }
      return <span key={i}>{part}</span>;
    });
  };

  // --- DERIVE DYNAMIC ANSWERS ---
  const currentAnswer = answers[currentQ?.id];
  let isAnswered = false;
  if (currentQ) {
    if (currentQ.type === 'mcq' || currentQ.type === 'own') isAnswered = !!currentAnswer;
    // `full(answer)`, optional on an `own` question: Next waits until every part is answered (Maths 9.1).
    if (currentQ.type === 'own' && isAnswered && currentQ.full) isAnswered = !!currentQ.full(currentAnswer);
    if (currentQ.type === 'inline' || currentQ.type === 'fill_blank') {
      const totalBlanks = Object.keys(currentQ.blanks || {}).length;
      isAnswered = currentAnswer && Object.keys(currentAnswer).length === totalBlanks && Object.values(currentAnswer).every(v => String(v).trim() !== '');
    }
    if (currentQ.type === 'dnd' || currentQ.type === 'order') {
      let totalTargets = 0;
      // A box that holds fewer than its right answers (`cap`: "state three" of five) is full
      // at its cap (Science Quarter 2 Review 3 and 17 (b) could not be passed, 10 December 2026).
      (currentQ.targets || []).forEach(t => {
        const need = currentQ.correctSets?.[t.id]?.length || 1;
        totalTargets += t.cap ? Math.min(t.cap, need) : need;
      });
      const placedCount = Object.values(currentAnswer || {}).flat().length;
      isAnswered = placedCount === totalTargets;
    }
    if (currentQ.type === 'hot_spot') {
      isAnswered = !!currentAnswer;
    }
  }

  const handleAnswerChange = (val) => {
    setAnswers(prev => ({ ...prev, [currentQ.id]: val }));
  };

  return (
    <div className="h-screen supports-[height:100dvh]:h-[100dvh] flex flex-col bg-slate-50 dark:bg-slate-950 font-sans text-slate-800 dark:text-slate-100 overflow-hidden selection:bg-indigo-100">
      
      <TopBar 
        onQuit={phase === 'review' ? finishAndExit : quitTest}
        quitLabel={phase === 'testing' && !saving ? tr(lang, 'Exit', 'Thoát', 'Quitter', 'יציאה') : undefined}
        modeTitle={phase === 'review' ? tr(lang, 'Results', 'Kết Quả', 'Résultats', 'תוצאות') : (L.mode || tr(lang, 'Quiz', 'Bài Đánh Giá', 'Quiz', 'בוחן'))}
        current={phase === 'review' ? scoreData?.correctCount : (phase === 'testing' ? currentIdx + 1 : undefined)}
        total={phase === 'setup' ? undefined : phase === 'review' ? allTotal : totalQuestions}
        progress={phase === 'testing' ? ((currentIdx) / totalQuestions) * 100 : (phase === 'review' ? 100 : undefined)}
        timeLeft={phase === 'testing' ? timeLeft : undefined}
        lang={lang}
        onLangToggle={toggleLang}
      />

      <div dir={rtl ? 'rtl' : undefined} lang={rtl ? 'he' : undefined} className="flex-1 overflow-hidden flex flex-col relative min-h-0 w-full">
        
        {phase === 'setup' && (
          <div className="h-full overflow-y-auto flex flex-col items-center justify-center p-6 short:!justify-start short:!p-3 max-w-3xl mx-auto w-full text-center">
            <div className="w-32 h-32 short:!hidden bg-[#1CB0F6]/10 rounded-[2.5rem] flex items-center justify-center mb-8 shadow-inner border-4 border-[#1CB0F6]/20">
              <Edit3 className="w-16 h-16 text-[#1CB0F6]" strokeWidth={2.5} />
            </div>
            
            <h1 className="text-4xl sm:text-5xl short:!mb-1 short:!text-3xl font-black mb-4 tracking-tight drop-shadow-sm text-slate-800 dark:text-white">
              {handedIn ? tr(lang, 'Handed in', null, 'Rendu', 'הוגש') : L.ready || tr(lang, 'Ready?', 'Sẵn Sàng Chưa?', 'On commence ?', 'מוכנים?')}
            </h1>

            <p className="text-lg sm:text-xl font-bold text-slate-500 dark:text-slate-400 mb-10 short:!mb-3 max-w-xl leading-relaxed">
              {handedIn ? (marked && lastRes.score
                ? tr(lang, `You scored ${lastRes.score.got} of ${lastRes.score.of} marks. That is your XP for the review: it counts once.`, null,
                  `Tu as eu ${lastRes.score.got} points sur ${lastRes.score.of}. C’est ton XP pour la révision : elle compte une seule fois.`,
                  `קיבלתם ${lastRes.score.got} נקודות מתוך ${lastRes.score.of}. זה ה-XP שלכם על החזרה: היא נספרת פעם אחת.`)
                : tr(lang, `You got ${lastRes.right.length} of ${allTotal} right. It counts once.`, null,
                  `Tu as eu ${lastRes.right.length} sur ${allTotal}. Ça compte une seule fois.`,
                  `עניתם נכון על ${lastRes.right.length} מתוך ${allTotal}. זה נספר פעם אחת.`))
              : sitting ? tr(lang,
                `You have answered ${Object.keys(sitting.answers).filter((id) => sitting.ids.includes(id)).length} of ${sitting.ids.length}.${extractedTimeLimit ? ` ${formatTime(sitting.timeLeft)} left.` : ''}`, null,
                `Tu as répondu à ${Object.keys(sitting.answers).filter((id) => sitting.ids.includes(id)).length} sur ${sitting.ids.length}.${extractedTimeLimit ? ` Il reste ${formatTime(sitting.timeLeft)}.` : ''}`,
                `עניתם על ${Object.keys(sitting.answers).filter((id) => sitting.ids.includes(id)).length} מתוך ${sitting.ids.length}.${extractedTimeLimit ? ` נשארו ${formatTime(sitting.timeLeft)}.` : ''}`)
                : lastRes?.wrong.length ? tr(lang, `Last time: ${lastRes.right.length} of ${allTotal} right.`, null, `La dernière fois : ${lastRes.right.length} sur ${allTotal} justes.`, `בפעם הקודמת: ${lastRes.right.length} מתוך ${allTotal} נכונות.`)
                  : L.blurb || tr(lang,
                    'Answer every question, then see what you got right.',
                    'Kiểm tra kiến thức của bạn. Trả lời cẩn thận và xem lại kết quả chi tiết ở cuối bài.',
                    'Réponds à chaque question, puis regarde ce que tu as juste.',
                    'ענו על כל השאלות, ואז תראו מה עניתם נכון.')}
            </p>

            {!handedIn && <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mb-12 short:!mb-4 w-full justify-center">
              <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 short:!px-5 short:!py-3 flex items-center shadow-sm w-full sm:w-auto">
                <div className="w-14 h-14 bg-indigo-100 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center mr-5 shadow-inner">
                  <Target className="w-7 h-7 text-indigo-500 dark:text-indigo-400" strokeWidth={2.5} />
                </div>
                <div className="text-left">
                  <div className="text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-1">
                    {marked ? tr(lang, 'Marks', null, 'Points', 'נקודות') : tr(lang, 'Total Questions', 'Tổng câu hỏi', 'Nombre de questions', 'מספר השאלות')}
                  </div>
                  <div className="text-3xl font-black text-slate-700 dark:text-white">{marked ? allMarks : totalQuestions}</div>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 short:!px-5 short:!py-3 flex items-center shadow-sm w-full sm:w-auto">
                <div className="w-14 h-14 bg-amber-100 dark:bg-amber-900/30 rounded-2xl flex items-center justify-center mr-5 shadow-inner">
                  <Clock className="w-7 h-7 text-amber-500 dark:text-amber-400" strokeWidth={2.5} />
                </div>
                <div className="text-left">
                  <div className="text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-1">
                    {tr(lang, 'Time Limit', 'Thời gian', 'Temps limite', 'זמן')}
                  </div>
                  <div className="text-3xl font-black font-mono text-slate-700 dark:text-white">
                    {extractedTimeLimit ? formatTime(extractedTimeLimit) : tr(lang, 'None', null, 'Aucun', 'ללא')}
                  </div>
                </div>
              </div>
            </div>}

            <div className="flex flex-col-reverse sm:flex-row sm:flex-wrap sm:justify-center gap-4 w-full sm:w-auto mt-4">
              <button
                  onClick={onQuit}
                  className="px-8 py-4 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 rounded-2xl font-black uppercase tracking-widest text-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-all border-b-[6px] active:border-b-[2px] active:translate-y-[4px] shadow-sm"
              >
                {tr(lang, 'Later', 'Thoát', 'Plus tard', 'אחר כך')}
              </button>
              {handedIn && props.next && (
                <button onClick={props.next.go}
                  className="px-12 py-4 bg-[#47a602] border-[#46A802] hover:bg-[#409602] text-white rounded-2xl font-black uppercase tracking-widest text-lg transition-all border-b-[6px] active:border-b-0 active:translate-y-[6px] shadow-sm flex items-center justify-center">
                  {props.next.label} <ArrowRight className="w-7 h-7 ms-3 rtl:-scale-x-100" strokeWidth={3} />
                </button>
              )}
              {!handedIn && !sitting && lastRes?.wrong.length > 0 && (
                <button onClick={startAll}
                  className="px-8 py-4 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 rounded-2xl font-black uppercase tracking-widest text-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-all border-b-[6px] active:border-b-[2px] active:translate-y-[4px] shadow-sm">
                  {tr(lang, 'The whole quiz again', null, 'Tout le quiz', 'כל הבוחן שוב')}
                </button>
              )}
              {!handedIn && <button
                  onClick={sitting ? carryOn : lastRes?.wrong.length ? startFix : startAll}
                  className={`px-12 py-4 ${!sitting && lastRes?.wrong.length ? 'sm:order-first sm:basis-full bg-[#e06c00] border-[#b85c00] hover:bg-[#e68700]' : 'bg-[#47a602] border-[#46A802] hover:bg-[#409602]'} text-white rounded-2xl font-black uppercase tracking-widest text-lg transition-all border-b-[6px] active:border-b-0 active:translate-y-[6px] shadow-sm flex items-center justify-center`}
              >
                {!sitting && lastRes?.wrong.length ? <RefreshCcw className="w-7 h-7 mr-3" /> : <PlayCircle className="w-7 h-7 mr-3" />}
                {sitting ? tr(lang, 'Carry on', null, 'Continuer', 'להמשיך')
                  : lastRes?.wrong.length ? tryWrong(lang, lastRes.wrong.length)
                    : L.start || tr(lang, 'Start the quiz', 'Bắt Đầu', 'Commencer', 'להתחיל את הבוחן')}
              </button>}
            </div>
          </div>
        )}

        {phase === 'testing' && (
          <div className="h-full flex flex-col">
            {/* A chip a question: answered ones filled, the one in hand ringed; tap one to go back to it. */}
            {totalQuestions > 1 && (
              <div className="shrink-0 px-3 pt-3 pb-2 short:!py-1 flex flex-col items-center gap-2 bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800">
                {round?.kind === 'fix' && (
                  <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200 px-3 py-1 text-xs font-black uppercase tracking-widest">
                    <RefreshCcw className="w-3.5 h-3.5" strokeWidth={3} /> {tr(lang, 'Putting right what you got wrong', null, 'Tu corriges tes erreurs', 'מתקנים את מה שטעיתם בו')}
                  </div>
                )}
                <ol className="flex flex-wrap justify-center gap-1.5" aria-label="questions">
                  {qs.map((q, i) => {
                    const a = answers[q.id];
                    const has = a != null && (typeof a !== 'object' || Object.values(a).some((v) => (Array.isArray(v) ? v.length : String(v ?? '').trim())));
                    const here = i === currentIdx;
                    return (
                      <li key={q.id}>
                        <button type="button" onClick={() => { setCurrentIdx(i); setActiveGlossaryTerm(null); }} aria-current={here ? 'step' : undefined}
                          className={`grid place-items-center rounded-full font-black tabular-nums border-2 transition-all h-8 text-xs sm:h-9 sm:text-sm ${q.chip ? 'min-w-8 px-1.5 sm:min-w-9' : 'w-8 sm:w-9'} ${here ? 'border-[#1CB0F6] bg-white dark:bg-slate-900 text-[#1899D6] ring-4 ring-[#1CB0F6]/25' : has ? 'border-[#077cb3] bg-[#099adf] text-white' : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400'}`}>
                          {q.chip || extractedQuestions.indexOf(q) + 1}
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>
            )}
            <div className="flex-1 overflow-hidden flex flex-col lg:flex-row short:!flex-row min-h-0">
              {hasLHS && (
                <div className="flex-none lg:flex-1 w-full lg:w-1/2 h-[40%] min-h-[250px] lg:h-full short:!h-full short:!min-h-0 short:!w-1/2 short:!border-b-0 short:!p-3 bg-slate-100 dark:bg-slate-900 border-b-2 lg:border-b-0 lg:border-r-2 border-slate-200 dark:border-slate-800 flex flex-col p-4 sm:p-6 lg:p-10 relative overflow-y-auto custom-scrollbar shrink-0">
                  {hasPassage && (
                    <div className={`w-full max-w-2xl mx-auto bg-white dark:bg-slate-800 p-6 sm:p-8 lg:p-10 short:!p-4 rounded-3xl shadow-sm border-2 border-slate-200 dark:border-slate-700 mb-6 ${hasGraphic ? 'shrink-0' : ''}`}>
                      <h2 className="text-2xl sm:text-3xl font-black text-slate-800 dark:text-slate-100 tracking-tight mb-6 leading-tight">
                        {twin(currentPassage.title, currentPassage.vnTitle, currentPassage.frTitle)}
                      </h2>
                      {currentPassage.meta && (
                        <div className="inline-block px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 font-black uppercase tracking-widest text-xs mb-6">
                          {currentPassage.meta}
                        </div>
                      )}
                      <div className="space-y-4 text-slate-700 dark:text-slate-300 text-lg leading-relaxed font-medium">
                        {passageParagraphs(twin(currentPassage.text, currentPassage.vnText, currentPassage.frText)).map((p, i) => (
                          <p key={i}>{renderPassageWithGlossary(p)}</p>
                        ))}
                      </div>
                    </div>
                  )}

                  {hasGraphic && (
                    <div className="w-full h-full max-w-2xl mx-auto flex items-center justify-center bg-white dark:bg-slate-800 rounded-3xl shadow-sm border-2 border-slate-200 dark:border-slate-700 p-4 lg:p-8 overflow-hidden min-h-[250px]">
                      {currentQ.inlineSvg ? (
                        <div className="w-full h-full flex items-center justify-center [&>svg]:w-full [&>svg]:h-full drop-shadow-sm" dangerouslySetInnerHTML={{ __html: currentQ.inlineSvg }} />
                      ) : (
                        <img src={currentQ.image || currentQ.imageUrl} alt="Reference" className="max-w-full max-h-full object-contain drop-shadow-sm rounded-xl" />
                      )}
                    </div>
                  )}
                </div>
              )}

              <div className={`flex-1 overflow-y-auto custom-scrollbar flex justify-center bg-white dark:bg-slate-950 ${hasLHS ? 'lg:w-1/2 short:!w-1/2' : 'w-full'}`}>
                <div className={`w-full max-w-4xl p-6 sm:p-8 lg:p-10 short:!p-3 flex flex-col min-h-full`}>
                  <div className="mb-8 lg:mb-10 short:!mb-3">
                    {/* Calculator / No calculator (Year 12 Maths 2): only where the question sets `calc`. */}
                    {(currentQ.calc === true || currentQ.calc === false) && <div className="mb-3 -ms-2"><CalcBadge calc={currentQ.calc} lang={lang} big /></div>}
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl short:!text-xl font-black text-slate-800 dark:text-white leading-snug tracking-tight">
                      {parseText(currentQ.title)}
                    </h2>
                  </div>

                  <div className="flex-1">
                    {currentQ.type === 'own' && <currentQ.View key={currentQ.id} value={currentAnswer} onChange={handleAnswerChange} isReviewing={false} lang={lang} />}
                    {currentQ.type === 'mcq' && <MCQQuestion question={currentQ} value={currentAnswer} onChange={handleAnswerChange} isReviewing={false} />}
                    {currentQ.type === 'inline' && <InlineQuestion question={currentQ} value={currentAnswer} onChange={handleAnswerChange} isReviewing={false} />}
                    {currentQ.type === 'fill_blank' && <FillBlankQuestion question={currentQ} value={currentAnswer} onChange={handleAnswerChange} isReviewing={false} />}
                    {(currentQ.type === 'dnd' || currentQ.type === 'order') && <DndQuestion question={currentQ} value={currentAnswer} onChange={handleAnswerChange} isReviewing={false} lang={lang} />}
                    {currentQ.type === 'hot_spot' && <HotSpotQuestion question={currentQ} value={currentAnswer} onChange={handleAnswerChange} isReviewing={false} />}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border-t-2 border-slate-200 dark:border-slate-800 p-3 sm:px-6 sm:py-3.5 short:!p-1.5 z-30 shrink-0 flex items-center justify-between shadow-[0_-4px_10px_rgba(0,0,0,0.02)] relative">
              <button 
                onClick={handlePrev}
                disabled={currentIdx === 0}
                className="min-h-[48px] px-5 sm:px-6 py-3 short:!min-h-[40px] short:!py-1 rounded-2xl border-2 border-slate-200 dark:border-slate-700 font-black text-slate-500 dark:text-slate-300 uppercase tracking-widest text-sm sm:text-base hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors active:scale-95 disabled:opacity-30 disabled:pointer-events-none"
              >
                {tr(lang, 'Previous', 'Quay Lại', 'Précédent', 'הקודמת')}
              </button>

              <button 
                onClick={handleNext}
                disabled={!isAnswered}
                className={`
                  px-8 sm:px-14 py-3 rounded-2xl font-black uppercase tracking-widest text-lg sm:text-xl short:!py-1 short:!text-base short:!border-b-[3px] transition-all border-b-[6px] flex items-center shadow-sm
                  ${isAnswered 
                    ? 'bg-[#099adf] border-[#077cb3] text-white hover:bg-[#088bc9] active:border-b-0 active:translate-y-[6px]' 
                    : 'bg-slate-200 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-400 dark:text-slate-600 pointer-events-none'}
                `}
              >
                <span className="hidden sm:inline">
                  {currentIdx === totalQuestions - 1 ? tr(lang, 'Submit', 'Nộp Bài', 'Valider', 'הגשה') : tr(lang, 'Continue', 'Tiếp Theo', 'Continuer', 'המשך')}
                </span>
                <span className="sm:hidden">
                  {currentIdx === totalQuestions - 1 ? tr(lang, 'Submit', 'Nộp Bài', 'Valider', 'הגשה') : tr(lang, 'Next', 'Tiếp', 'Suivant', 'הבא')}
                </span>
                {currentIdx !== totalQuestions - 1 && <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7 ms-2 -me-2 rtl:-scale-x-100" strokeWidth={3} />}
              </button>
            </div>
          </div>
        )}

        {phase === 'review' && (
          <div className="h-full flex flex-col">
            <div className="flex-1 overflow-y-auto custom-scrollbar">
              <div className={`p-8 sm:p-12 border-b-[6px] text-center text-white shrink-0 ${scoreShare >= 0.7 ? 'bg-[#47a602] border-[#46A802]' : 'bg-[#e06c00] border-[#b85c00]'}`}>
                <div className="w-24 h-24 bg-white/20 rounded-[2.5rem] flex items-center justify-center mx-auto mb-6 shadow-inner border-[4px] border-white/30">
                  {scoreShare >= 0.7 ? <Award className="w-12 h-12" strokeWidth={2.5} /> : <RefreshCcw className="w-12 h-12" strokeWidth={2.5} />}
                </div>
                <h1 className="text-4xl sm:text-6xl font-black mb-3 tracking-tight drop-shadow-md">
                  {scoreShare >= 0.7 ? tr(lang, 'Outstanding!', 'Tuyệt Vời!', 'Excellent !', 'מצוין!') : tr(lang, 'Keep Practicing', 'Cần Cố Gắng', 'Encore un effort', 'תמשיכו לתרגל')}
                </h1>
                <div className="inline-flex items-center bg-black/10 px-6 py-2.5 rounded-2xl font-black text-xl sm:text-3xl mt-2 border border-white/20 shadow-sm">
                  <span className="opacity-90 me-3">{tr(lang, 'Score:', 'Điểm:', 'Score :', 'ציון:')}</span>
                  <span>{marked ? `${scoreData.marksGot} / ${scoreData.marksOf}` : `${scoreData.correctCount} / ${scoreTotal}`}</span>
                </div>
                {round?.kind === 'fix' && (
                  <p className="mt-4 font-bold text-white/90">{tr(lang, `You put right ${scoreData.roundCorrect} of ${totalQuestions}.`, null, `Tu en as corrigé ${scoreData.roundCorrect} sur ${totalQuestions}.`, `תיקנתם ${scoreData.roundCorrect} מתוך ${totalQuestions}.`)}</p>
                )}
              </div>

              <div className="p-4 sm:p-8 max-w-5xl mx-auto w-full space-y-4">
                {scoreData.results.map((r0) => ({ ...(extractedQuestions.find((q) => q.id === r0.id) || r0), isCorrect: r0.isCorrect, userAns: r0.userAns, got: r0.got, max: r0.max }))
                  // What to look at first: the wrong ones. A marked paper keeps its own order.
                  .sort((a, b) => (marked ? 0 : Number(a.isCorrect) - Number(b.isCorrect))).map((res, i) => (
                  <div key={res.id} className={`bg-white dark:bg-slate-900 border-2 rounded-3xl overflow-hidden shadow-sm transition-all ${res.isCorrect ? 'border-slate-200 dark:border-slate-800' : 'border-rose-200 dark:border-rose-900/50'}`}>
                      <button 
                        onClick={() => setExpandedReviewId(expandedReviewId === res.id ? null : res.id)}
                        className={`w-full p-4 sm:p-6 flex items-start gap-4 sm:gap-6 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors ${expandedReviewId === res.id ? 'bg-slate-50 dark:bg-slate-800/50' : ''}`}
                      >
                        <div className={`mt-0.5 shrink-0 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full border-4 shadow-sm ${res.isCorrect ? 'bg-[#47a602] border-[#D7FFD7] dark:border-[#58A700]/30 text-white' : marked && res.got > 0 ? 'bg-[#e06c00] border-amber-100 dark:border-amber-700/30 text-white' : 'bg-[#EA4335] border-[#FFE5E5] dark:border-[#C5221F]/30 text-white'}`}>
                          {res.isCorrect ? <CheckCircle2 className="w-6 h-6" strokeWidth={3} /> : <XCircle className="w-6 h-6" strokeWidth={3} />}
                        </div>
                        <div className="flex-1">
                          <div className="font-black text-xs sm:text-sm text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1 flex flex-wrap items-center gap-2">
                            <span className={res.label ? 'normal-case' : undefined}>{tr(lang, 'Question', 'Câu hỏi', 'Question', 'שאלה')} {res.label || extractedQuestions.findIndex((q) => q.id === res.id) + 1 || i + 1}</span>
                            {marked && (
                              <span className={`normal-case tracking-normal rounded-full px-2.5 py-0.5 text-xs font-black ${res.got === res.max ? 'bg-[#D7FFD7] text-[#3E7500]' : res.got > 0 ? 'bg-amber-100 text-amber-800' : 'bg-[#FFE5E5] text-[#A32D23]'}`}>
                                {tr(lang, `${res.got} of ${res.max} ${res.max === 1 ? 'mark' : 'marks'}`, null, `${res.got} sur ${res.max} ${res.max === 1 ? 'point' : 'points'}`, `${res.got} מתוך ${res.max}`)}
                              </span>
                            )}
                          </div>
                          <div className="font-bold text-lg sm:text-xl text-slate-700 dark:text-slate-200 leading-relaxed">
                            {parseText(res.title)}
                          </div>
                        </div>
                        <div className="shrink-0 text-slate-500 dark:text-slate-400 mt-2 bg-slate-100 dark:bg-slate-800 p-2 rounded-full">
                          {expandedReviewId === res.id ? <ChevronUp className="w-6 h-6" strokeWidth={3} /> : <ChevronDown className="w-6 h-6" strokeWidth={3} />}
                        </div>
                      </button>

                      {expandedReviewId === res.id && (
                        <div className="p-4 sm:p-8 lg:p-10 border-t-2 border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 space-y-8 shadow-inner">
                          {(res.inlineSvg || res.image || res.imageUrl) && (
                            <div className="w-full max-w-xl mx-auto bg-white dark:bg-slate-800 p-4 sm:p-8 rounded-3xl border-2 border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-center">
                              {res.inlineSvg ? (
                                <div className="w-full h-full flex items-center justify-center [&>svg]:w-full [&>svg]:h-auto" dangerouslySetInnerHTML={{__html: res.inlineSvg}} />
                              ) : (
                                <img src={res.image || res.imageUrl} alt="Diagram" className="max-w-full h-auto object-contain rounded-xl" />
                              )}
                            </div>
                          )}

                          <div className="max-w-3xl mx-auto">
                            {res.type === 'own' && <res.View value={res.userAns} isReviewing={true} lang={lang} />}
                            {res.type === 'mcq' && <MCQQuestion question={res} value={res.userAns} isReviewing={true} />}
                            {res.type === 'inline' && <InlineQuestion question={res} value={res.userAns} isReviewing={true} />}
                            {res.type === 'fill_blank' && <FillBlankQuestion question={res} value={res.userAns} isReviewing={true} />}
                            {(res.type === 'dnd' || res.type === 'order') && <DndQuestion question={res} value={res.userAns} isReviewing={true} lang={lang} />}
                          </div>

                          {twin(res.expEn, res.expVn, res.expFr) && (
                            <div className="max-w-3xl mx-auto bg-[#1CB0F6]/10 border-2 border-[#1CB0F6]/30 rounded-3xl p-6 sm:p-8 text-[#1899D6] dark:text-[#38bdf8] shadow-sm">
                              <div className="flex items-center font-black uppercase tracking-widest text-sm mb-4">
                                <BookOpen className="w-6 h-6 mr-3" strokeWidth={3} />
                                {tr(lang, 'Explanation', 'Giải Thích', 'Explication', 'הסבר')}
                              </div>
                              <div className="font-bold text-lg sm:text-xl leading-relaxed text-slate-800 dark:text-slate-200">
                                {parseText(twin(res.expEn, res.expVn, res.expFr))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 sm:p-6 border-t-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col-reverse sm:flex-row gap-3 justify-center z-10 shrink-0 shadow-[0_-4px_10px_rgba(0,0,0,0.02)]">
              {saving && !oneGo && lastRes?.wrong.length > 0 && (
                <button onClick={startFix}
                  className="w-full sm:w-auto px-8 py-5 bg-[#e06c00] border-[#b85c00] text-white rounded-2xl font-black uppercase tracking-widest text-lg hover:bg-[#e68700] transition-all border-b-[6px] active:border-b-0 active:translate-y-[6px] shadow-sm flex items-center justify-center">
                  <RefreshCcw className="w-6 h-6 mr-3" strokeWidth={3} /> {tryWrong(lang, lastRes.wrong.length)}
                </button>
              )}
              <button
                onClick={finishAndExit}
                className="w-full sm:w-auto px-12 py-5 bg-[#099adf] border-[#077cb3] text-white rounded-2xl font-black uppercase tracking-widest text-lg sm:text-xl hover:bg-[#088bc9] transition-all border-b-[6px] active:border-b-0 active:translate-y-[6px] shadow-sm flex items-center justify-center"
              >
                {props.next && oneGo ? tr(lang, 'Back to the unit', null, 'Retour à l’unité', 'חזרה ליחידה') : tr(lang, 'Finish & Continue', 'Hoàn Thành', 'Terminer', 'סיום והמשך')}
                {!(props.next && oneGo) && <ArrowRight className="w-7 h-7 ms-3 rtl:-scale-x-100" strokeWidth={3} />}
              </button>
              {saving && oneGo && props.next && (
                <button onClick={async () => { await props.next.go(); }}
                  className="w-full sm:w-auto px-10 py-5 bg-[#47a602] border-[#46A802] text-white rounded-2xl font-black uppercase tracking-widest text-lg sm:text-xl hover:bg-[#409602] transition-all border-b-[6px] active:border-b-0 active:translate-y-[6px] shadow-sm flex items-center justify-center">
                  {props.next.label} <ArrowRight className="w-7 h-7 ms-3 rtl:-scale-x-100" strokeWidth={3} />
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {activeGlossaryTerm && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4 animate-in fade-in duration-200" onClick={() => setActiveGlossaryTerm(null)}>
          <div className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-[2rem] shadow-2xl border-2 border-slate-200 dark:border-slate-700 p-6 sm:p-8 animate-in zoom-in-95 slide-in-from-bottom-8 sm:slide-in-from-bottom-0" onClick={e => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100 capitalize">{activeGlossaryTerm.word}</h3>
              <button onClick={() => setActiveGlossaryTerm(null)} className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-500 hover:text-slate-700">
                <XCircle className="w-6 h-6" />
              </button>
            </div>
            <p className="text-lg font-medium text-slate-600 dark:text-slate-300 leading-relaxed">
              {twin(activeGlossaryTerm.def, activeGlossaryTerm.vnDef, activeGlossaryTerm.frDef)}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}