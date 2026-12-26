// SCREEN 4. The heart of the unit: what the letter n is. The student hangs numbers on a dog in the
// place of n and sees what it says; then n comes back, and dog n says 6 × n. The × goes away: 6n.
// Then 8 goes in, and the × opens again between the 6 and the 8, so that "6n is 6 × n" is seen.
import { useState } from 'react'
import { Frame } from '../../../../components/scenes/kit.jsx'
import { t, useLater } from '../../../../components/scenes/kit.js'
import { FRIENDS } from '../../../../../../classroom/src/lib/dogs.js'
import { OPENS, SIX, TAGS, num, put, term } from '../../../../utils/nthMarks.js'
import { useMarks } from '../marks.js'
import { Dog } from '../pieces.jsx'
import { iso, withN } from '../words.js'

// play → ask → shut (6 × n closes to 6n) → open (tap 8) → opening → told
export function Meet({ lang, done, onDone }) {
  const [step, setStep] = useState(done ? 'told' : 'play')
  const [on, setOn] = useState(null) // the number on the dog
  const [tried, setTried] = useState([])
  const [bad, setBad] = useState([])
  const [got, setGot] = useState(0)
  const marks = useMarks()
  const { later, clear } = useLater()
  const hang = (v) => {
    clear(); setOn(v)
    const now = tried.includes(v) ? tried : [...tried, v]
    setTried(now)
    if (now.length === TAGS.length) later(2000, () => { setOn(null); setStep('ask') })
  }
  const answer = (id) => {
    if (id !== 'right') { marks.miss(); setBad([...bad, id]); return }
    setGot(marks.right(2)); setBad([]); setStep('shut')
    later(2300, () => setStep('open'))
  }
  const open = () => { setStep('opening'); later(1500, () => { setStep('told'); onDone(got) }) }
  const told = step === 'told'
  const last = bad[bad.length - 1]
  const shut = t(lang, `We write ${iso('6 × n')} like this: ${iso('6n')}.`, `On écrit ${iso('6 × n')} comme ça : ${iso('6n')}.`, `כותבים ${iso('6 × n')} כך: ${iso('6n')}.`)
  const means = t(lang, `${iso('6n')} means ${iso('6 × n')}.`, `${iso('6n')} veut dire ${iso('6 × n')}.`, `הפירוש של ${iso('6n')} הוא ${iso('6 × n')}.`)
  const ask = {
    play: t(lang, 'The letter n can be any position number.', 'La lettre n peut être n’importe quel numéro de position.', 'האות n יכולה להיות כל מספר מקום.'),
    ask: t(lang, 'What does dog n say? Tap it.', 'Que dit le chien n ? Touche la réponse.', 'מה אומר כלב n? לחצו על התשובה.'),
    shut, open: shut, opening: means, told: means,
  }
  const say = told ? { kind: 'good', text: withN(t(lang, '6n is the nth term. Say “enth”, like “tenth”.', '6n est le n-ième terme. En anglais : nth, « enth », comme « tenth ».', `${iso('6n')} הוא האיבר ה-n. באנגלית: ${iso('nth')}, אומרים "enth", כמו "tenth".`)) }
    : step === 'ask' && last ? { kind: 'miss', text: withN(last === 'alphabet' ? t(lang, 'n is letter 14 of the alphabet, but here it can be any number.', 'n est la lettre 14 de l’alphabet, mais ici c’est n’importe quel nombre.', 'n היא אות מספר 14 באנגלית, אבל כאן היא יכולה להיות כל מספר.') : t(lang, 'Dog 100 says that. n can be any dog.', 'Ça, c’est le chien 100. n peut être n’importe quel chien.', 'את זה אומר כלב 100. n יכול להיות כל כלב.')) }
      : { kind: 'hint', text: withN({
        play: tried.length ? t(lang, 'Now tap another number.', 'Touche un autre numéro.', 'עכשיו לחצו על מספר אחר.') : t(lang, 'Tap a number. It takes the place of n.', 'Touche un numéro. Il prend la place de n.', 'לחצו על מספר. הוא נכנס במקום n.'),
        ask: t(lang, 'n is back. This can be any dog.', 'n est revenu. C’est n’importe quel chien.', 'n חזרה. זה יכול להיות כל כלב.'),
        shut: t(lang, 'The × goes away.', 'Le × s’en va.', 'סימן הכפול נעלם.'),
        open: t(lang, 'Tap 8. Look for the ×.', 'Touche 8. Cherche le ×.', 'לחצו על 8. חפשו את סימן הכפול.'),
        opening: t(lang, 'The × is back.', 'Le × est revenu.', 'סימן הכפול חזר.'),
      }[step]) }
  return (
    <Frame lang={lang} done={told} ask={withN(ask[step])} say={say}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const d = Math.min(upright ? box.w * 0.62 : box.w * 0.34, box.h * (upright ? 0.42 : 0.86), 400)
        const fs = Math.min(upright ? box.w * 0.105 : box.w * 0.062, box.h * 0.17, 76)
        const eight = step === 'opening' || told
        return (
          <div dir="ltr" className={`flex h-full items-center justify-center ${upright ? 'flex-col-reverse' : ''}`} style={{ gap: upright ? 6 : box.w * 0.03 }}>
            <Dog key={on ?? (eight ? 'eight' : 'n')} look={FRIENDS[0]} v={eight ? OPENS : on} n={on == null && !eight} width={d} className="animate-in zoom-in-95 duration-200" />
            <div className="flex flex-col items-center" style={{ gap: Math.min(box.h * 0.06, 34), width: upright ? '100%' : Math.min(box.w * 0.56, 620) }}>
              {step === 'ask' ? (
                <div className={`grid gap-3 ${upright ? 'grid-cols-3' : 'w-full'}`} style={{ fontSize: fs * (upright ? 0.62 : 0.72) }}>
                  {[['dog100', '600'], ['alphabet', '6 × 14'], ['right', '6 × n']].map(([id, w]) => (
                    <Bubble key={id} as="button" data-says={id} upright={upright} disabled={bad.includes(id)} onClick={() => answer(id)} state={bad.includes(id) ? 'off' : 'tap'}>{withN(w, 'card')}</Bubble>
                  ))}
                </div>
              ) : (
                <Bubble upright={upright} style={{ fontSize: fs, minWidth: fs * 6.6, minHeight: fs * 2 }} state={step === 'shut' || told ? 'right' : 'plain'}>
                  {step === 'play' ? (on == null ? <span className="text-slate-400">?</span> : <span key={on} className="animate-in fade-in duration-300">{put(SIX, on)} = {num(term(SIX, on))}</span>)
                    : <Six key={eight ? 'open' : 'shut'} open={eight} />}
                </Bubble>
              )}
              {(step === 'play' || step === 'open') && (
                <div className="flex gap-3 sm:gap-5">
                  {(step === 'play' ? TAGS : [OPENS]).map((v) => (
                    <button key={v} type="button" data-tag={v} onClick={() => (step === 'play' ? hang(v) : open())}
                      className={`relative flex min-h-[52px] min-w-[74px] items-center justify-center rounded-xl border-[3px] border-b-[6px] px-4 text-2xl font-black tabular-nums transition-transform active:translate-y-[2px] sm:min-h-[68px] sm:min-w-[104px] sm:text-4xl short:!min-h-[46px] short:!text-2xl ${step === 'open' ? 'scene-ready border-[#9a470b] bg-[#c25e12] text-white' : on === v ? 'border-[#7a3ea8] bg-[#f3e8fb] text-[#5b2a82]' : tried.includes(v) ? 'border-slate-300 bg-white text-slate-500' : 'border-slate-400 bg-white text-slate-900 hover:border-[#1cb0f6]'}`}>{v}</button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )
      }}
    </Frame>
  )
}

/** 6 × n closing to 6n, and opening again for a number: the × and its room slide out and in. */
function Six({ open }) {
  return (
    <span className="inline-flex items-baseline tabular-nums">
      6
      <span aria-hidden="true" className="inline-flex justify-center overflow-hidden" style={{ animation: open ? 'u093-open .9s .5s ease-in-out both' : 'u093-shut .9s .9s ease-in-out both' }}>×</span>
      {open ? <span className="animate-in fade-in slide-in-from-top-4 duration-300">{OPENS}</span> : <i className="font-serif font-bold">n</i>}
      {open && <span className="ms-[0.3em]" style={{ animation: 'u093-in .4s 1.3s both' }}>= {num(term(SIX, OPENS))}</span>}
      <style>{'@keyframes u093-shut { from { width: 1.5em; opacity: 1 } to { width: 0; opacity: 0 } } @keyframes u093-open { from { width: 0; opacity: 0 } to { width: 1.5em; opacity: 1 } } @keyframes u093-in { from { opacity: 0 } to { opacity: 1 } }'}</style>
    </span>
  )
}

const SHAPE = { plain: 'border-slate-400 bg-white text-slate-900', right: 'border-[#2c5a13] bg-[#3d7a1c] text-white', tap: 'border-slate-400 bg-white text-slate-900 hover:border-[#1cb0f6] hover:bg-[#f2fbff] active:translate-y-[2px]', off: 'border-slate-200 bg-slate-100 text-slate-400 line-through decoration-2' }
/** What the dog says: the tail points at the dog, which is on the left, or under it on a phone. */
function Bubble({ as: As = 'div', state, upright, children, className = '', ...rest }) {
  const edge = { plain: '#94a3b8', tap: '#94a3b8', right: '#2c5a13', off: '#e2e8f0' }[state]
  return (
    <As {...(As === 'button' ? { type: 'button' } : {})} className={`relative flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-[0.6em] border-[4px] px-[0.7em] py-[0.35em] font-black tabular-nums leading-none transition-colors ${SHAPE[state]} ${className}`} {...rest}>
      <svg viewBox="0 0 20 20" className="absolute h-[0.42em] w-[0.42em]" style={upright ? { bottom: '-0.44em', left: '46%' } : { left: '-0.44em', top: '40%' }} aria-hidden="true"><path d={upright ? 'M1 0L10 18L19 0' : 'M20 1L2 10L20 19'} fill={edge} /></svg>
      <span className="whitespace-pre">{children}</span>
    </As>
  )
}
