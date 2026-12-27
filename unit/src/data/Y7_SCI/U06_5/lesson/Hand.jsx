// SCREEN 3. Away from the screen: a light, a hand, a wall. Nothing marked. Then two pictures: when was
// the shadow bigger? Both shadows are drawn at their true sizes. With no lamp at home the student goes
// straight to the pictures.
import { useState } from 'react'
import { Check, X } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t } from '../../../../components/scenes/kit.js'
import { flatShadow, hand, phone } from '../../../../../../classroom/content/y7-science/U06_5/art.js'
import { Pic } from '../bits.jsx'
import { useKey } from '../pics.js'

const LIGHT = 84
const WALLX = 420
const SIZE = 0.39
const LIT = '#fff3c4'
/** The deck's picture (TwoHands): the light, the hand at x, the wall from the side and from the front. */
function OneHand({ x, open, mark = false }) {
  const id = useKey()
  const big = (WALLX - LIGHT) / (x - LIGHT)
  const [top, low] = [-112 * SIZE, 76 * SIZE]
  return (
    <svg viewBox="0 0 620 300" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs><linearGradient id={`${id}b`} x1="0" x2="1"><stop offset="0" stopColor={LIT} /><stop offset="1" stopColor={LIT} stopOpacity="0.6" /></linearGradient><clipPath id={`${id}w`}><rect x="450" y="10" width="160" height="280" rx="10" /></clipPath></defs>
      <path d={`M${LIGHT} 150L${WALLX} 10V290Z`} fill={`url(#${id}b)`} />
      {open && <path d={`M${x} ${150 + top}L${WALLX} ${150 + top * big}V${150 + low * big}L${x} ${150 + low}Z`} fill="#0d111c" className="animate-in fade-in duration-500" />}
      <Pic svg={phone(LIGHT - 5, 150, 0.95)} /><Pic svg={hand(x, 150, SIZE)} />
      <rect x={WALLX} y="10" width="16" height="280" fill="#fff" stroke="#2b2b2b" strokeWidth="3" />
      <g clipPath={`url(#${id}w)`}><rect x="450" y="10" width="160" height="280" fill={LIT} />{open && <g className="animate-in fade-in duration-500"><Pic svg={flatShadow(hand(530 + big * 3, 150, SIZE * big), '#23283a')} /></g>}</g>
      {mark && <rect x="452" y="12" width="156" height="276" rx="10" fill="none" stroke="#8ddb5e" strokeWidth="9" />}
    </svg>
  )
}

export function Hand({ lang, done, onDone }) {
  const [step, setStep] = useState(done ? 3 : 0) // 0 the light · 1 the hand · 2 which? · 3 told
  const [pick, setPick] = useState(done ? 1 : null)
  const rtl = lang === 'he' ? 'rtl' : undefined
  const tap = (i) => { if (step !== 2) return; setPick(i); setStep(3); onDone(0) }
  const told = step === 3
  const names = [t(lang, 'near the wall', 'près du mur', 'קרוב לקיר'), t(lang, 'near the light', 'près de la lumière', 'קרוב לאור')]
  return (
    <Frame lang={lang} dark done={done || told}
      ask={told ? t(lang, 'Near the light the shadow is bigger.', 'Près de la lumière, l’ombre est plus grande.', 'קרוב לאור הצל גדול יותר.') : step === 2 ? t(lang, 'When was the shadow bigger? Tap the picture.', 'Quand l’ombre était-elle plus grande ? Touche l’image.', 'מתי הצל היה גדול יותר? לחצו על התמונה.') : t(lang, 'Make a shadow with your hand.', 'Fais une ombre avec ta main.', 'תעשו צל עם היד.')}
      sub={step === 0 ? t(lang, 'Are you on your phone now? Any lamp works.', 'Tu es sur ton téléphone ? N’importe quelle lampe marche.', 'אתם עכשיו בטלפון? כל מנורה מתאימה.') : undefined}
      say={told ? { kind: 'good', text: t(lang, 'Near the light the hand stops more of the light.', 'Près de la lumière, la main arrête plus de lumière.', 'קרוב לאור היד עוצרת יותר אור.') }
        : { kind: 'hint', text: step === 0 ? t(lang, 'Is your light on? Press Ready.', 'Ta lumière est allumée ? Appuie sur Prêt.', 'האור שלכם דולק? לחצו על מוכנים.') : step === 1 ? t(lang, 'Look at the wall. Then press Done.', 'Regarde le mur. Puis appuie sur C’est fait.', 'הסתכלו על הקיר. אחר כך לחצו על עשיתי.') : t(lang, 'Tap one of the two pictures.', 'Touche une des deux images.', 'לחצו על אחת משתי התמונות.') }}
      actions={step < 2 ? <>
        {step === 0 && <Go tone="plain" onClick={() => setStep(2)}>{t(lang, 'No lamp here', 'Pas de lampe ici', 'אין פה מנורה')}</Go>}
        <Go onClick={() => setStep(step + 1)}>{step ? t(lang, 'Done', 'C’est fait', 'עשיתי') : t(lang, 'Ready', 'Prêt', 'מוכנים')}</Go>
      </> : null}>
      {(box) => {
        const upright = box.w < box.h * 1.15
        if (step < 2) {
          return (
            <div className="flex h-full flex-col items-center justify-center gap-4 px-4 pb-4 pt-3 sm:gap-6 short:!gap-1.5 short:!pb-1 short:!pt-1">
              <div className="min-h-0 w-full max-w-4xl shrink overflow-hidden rounded-3xl border-4 border-white/80 bg-[#0d111c]" style={{ aspectRatio: upright ? '900 / 440' : '900 / 380' }}>
                <Demo step={step} />
              </div>
              <ol dir={rtl} className="grid shrink-0 gap-1.5 text-start text-lg font-black leading-snug text-white sm:text-2xl short:!gap-0 short:!text-sm">
                {(step === 0 ? [t(lang, 'Make the room dark.', 'Fais le noir dans la pièce.', 'החשיכו את החדר.'), t(lang, 'Put a phone light or a lamp on a table. It shines on the wall.', 'Pose la lampe d’un téléphone ou une lampe sur une table. Elle éclaire le mur.', 'שימו פנס של טלפון או מנורה על שולחן. האור על הקיר.')]
                  : [t(lang, 'Hold your hand near the wall.', 'Mets ta main près du mur.', 'החזיקו את היד קרוב לקיר.'), t(lang, 'Then move it slowly to the light.', 'Puis approche-la lentement de la lumière.', 'אחר כך קרבו אותה לאט אל האור.')]).map((w, i) => <li key={w} className="flex items-center gap-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-lg text-slate-900 short:!h-5 short:!w-5 short:!text-xs">{i + 1}</span>{w}</li>)}
              </ol>
              <p dir={rtl} className="shrink-0 text-sm font-bold text-[#ffd9a8] sm:text-lg short:!hidden">{t(lang, 'Do not shine it in anyone’s eyes.', 'Ne l’envoie dans les yeux de personne.', 'לא מאירים לאף אחד בעיניים.')}</p>
            </div>
          )
        }
        return (
          <div dir="ltr" className={`mx-auto grid h-full max-w-[90rem] content-center gap-3 px-3 pb-3 sm:gap-5 sm:px-6 sm:pb-5 ${upright ? '' : 'grid-cols-2'}`}>
            {[352, 196].map((x, i) => (
              <button key={x} type="button" data-hand={i ? 'light' : 'wall'} disabled={told} onClick={() => tap(i)} style={{ aspectRatio: '620 / 372' }} className={`relative flex min-h-0 max-h-full flex-col overflow-hidden rounded-3xl border-[6px] bg-[#0d111c] transition-colors ${told ? i ? 'border-[#5fae2f]' : 'border-white/30' : 'border-white/80 hover:border-[#4fb4ff]'}`}>
                <span dir={rtl} className={`flex shrink-0 items-center justify-center gap-2 py-1.5 text-lg font-black text-white sm:py-3 sm:text-3xl short:!py-0.5 short:!text-sm ${told && i ? 'bg-[#3d7a1c]' : ''}`}>{told && (i ? <Check className="h-[1em] w-[1em]" strokeWidth={4} /> : pick === 0 && <X className="h-[1em] w-[1em] text-[#ff8a73]" strokeWidth={4} />)}{names[i]}</span>
                <span className="block min-h-0 flex-1 p-1 sm:p-3"><OneHand x={x} open={told} mark={told && i === 1} /></span>
              </button>
            ))}
          </div>
        )
      }}
    </Frame>
  )
}

/** The room at home: a light on a table that shines on the wall; then the hand goes from the wall to the light. */
function Demo({ step }) {
  const id = useKey()
  const [a, b] = [560, 330]
  return (
    <svg viewBox="0 -10 900 380" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs><linearGradient id={`${id}b`} x1="0" x2="1"><stop offset="0" stopColor={LIT} stopOpacity="0.95" /><stop offset="1" stopColor={LIT} stopOpacity="0.55" /></linearGradient></defs>
      <path d="M190 190L760 14V330Z" fill={`url(#${id}b)`} /><rect x="760" y="-200" width="24" height="700" fill="#fff" stroke="#2b2b2b" strokeWidth="4" />
      <rect x="-60" y="246" width="330" height="18" rx="5" fill="#a97c50" stroke="#2b2b2b" strokeWidth="4" /><path d="M20 264V400M230 264V400" stroke="#8a6238" strokeWidth="16" />
      <Pic svg={phone(186, 190, 0.98)} />
      {step === 1 && (
        <g><g><Pic svg={hand(a, 190, 0.62)} /><animateTransform attributeName="transform" type="translate" values={`0 0;0 0;${b - a} 0;${b - a} 0;0 0`} keyTimes="0;0.15;0.6;0.8;1" dur="5s" repeatCount="indefinite" /></g>
          <path d={`M${a - 20} 312H${b + 30}`} stroke="#ff9a3d" strokeWidth="12" strokeLinecap="round" /><path d={`M${b + 6} 312l34 -20v40Z`} fill="#ff9a3d" /></g>
      )}
    </svg>
  )
}
