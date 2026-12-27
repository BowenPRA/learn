// SCREEN 7. What is safe for Mr Bowen's eyes? Tap something on the table: he puts it on, and a window
// shows what he sees through it. Then only a thin piece of the Sun is left: does he take them off?
import { useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t } from '../../../../components/scenes/kit.js'
import { worth } from '../../../../utils/eclipseMarks.js'
import { mrBowenSvg } from '../../../../../../classroom/src/lib/mrBowen.js'
import { at, glasses } from '../art.js'
import { Caption, Pic, SunView } from '../bits.jsx'
import { placeFor, skyAt } from './phanThiet.js'

// 200 wide, 80 high, the middle of the lenses at (100, 46): the deck's sunglasses
const SHADES = `<g stroke="#15171d" stroke-linejoin="round"><path d="M 14 26 L 4 20 M 186 26 L 196 20" stroke-width="8" stroke-linecap="round"/><path d="M 88 32 Q 100 24 112 32" fill="none" stroke-width="8"/><path d="M 14 24 H 88 V 42 Q 84 74 50 74 Q 16 74 14 42 Z M 112 24 H 186 V 42 Q 184 74 150 74 Q 116 74 112 42 Z" fill="#39424f" stroke-width="6"/><path d="M 28 36 L 44 62 M 126 36 L 142 62" stroke="#7d8896" stroke-width="6" stroke-linecap="round"/></g>`
const shades = (x, y, w) => at(x - w / 2, y - (46 * w) / 200, w / 200, SHADES)
const card = (x, y, w) => at(x, y, w / 66, glasses(0, 60))
const THINGS = {
  one: (x, y, w) => shades(x, y, w),
  two: (x, y, w) => `${shades(x + w * 0.03, y - w * 0.2, w)}${shades(x, y, w)}`,
  card: (x, y, w) => card(x, y, w),
}
const PART = skyAt(placeFor(0.4))
const THIN = skyAt(placeFor(0.95))

export function Glasses({ lang, done, onDone }) {
  const [phase, setPhase] = useState(done ? 'told' : 'which') // which → miss | right → thin → off | told
  const [on, setOn] = useState(done ? 'card' : null)
  const [tried, setTried] = useState([])
  const misses = useRef(0)
  const got = useRef(0)
  const second = phase === 'thin' || phase === 'off' || phase === 'told'
  const put = (id) => {
    if (phase !== 'which' && phase !== 'miss') return
    setOn(id)
    if (id !== 'card') { misses.current += 1; setTried((l) => [...l, id]); setPhase('miss'); return }
    got.current += worth(misses.current)
    misses.current = 0
    setPhase('right')
  }
  const choose = (keep) => {
    if (!keep) { misses.current += 1; setOn(null); setPhase('off'); return }
    setOn('card'); got.current += worth(misses.current); setPhase('told'); onDone(got.current)
  }
  const names = { one: t(lang, 'sunglasses', 'des lunettes de soleil', 'משקפי שמש'), two: t(lang, 'two pairs of sunglasses', 'deux paires de lunettes de soleil', 'שני זוגות משקפי שמש'), card: t(lang, 'eclipse glasses', 'des lunettes d’éclipse', 'משקפי ליקוי') }
  const told = phase === 'told'
  const say = told ? { kind: 'good', text: t(lang, 'Never look at the Sun without eclipse glasses, not even at a thin piece of it.', 'Ne regarde jamais le Soleil sans lunettes d’éclipse, même un fin morceau.', 'אף פעם לא מסתכלים על השמש בלי משקפי ליקוי, גם לא על חלק דק ממנה.') }
    : phase === 'right' ? { kind: 'good', text: t(lang, 'Only these are dark enough: eclipse glasses.', 'Seules celles-ci sont assez sombres : les lunettes d’éclipse.', 'רק אלה כהים מספיק: משקפי ליקוי.') }
      : phase === 'off' ? { kind: 'miss', text: t(lang, 'Much too bright! Even a thin piece of the Sun can damage his eyes. What does he do?', 'Bien trop fort ! Même un fin morceau du Soleil peut abîmer ses yeux. Que fait-il ?', 'חזק מדי! גם חלק דק של השמש יכול לפגוע בעיניים שלו. מה הוא עושה?') }
        : phase === 'miss' ? { kind: 'miss', text: on === 'one' ? t(lang, 'Still much too bright. The Sun can damage his eyes for ever. Tap something else.', 'Encore bien trop fort. Le Soleil peut abîmer ses yeux pour toujours. Touche autre chose.', 'עדיין חזק מדי. השמש יכולה לפגוע בעיניים שלו לתמיד. לחצו על משהו אחר.') : t(lang, 'Two pairs are not dark enough. The Sun can still damage his eyes. Tap something else.', 'Deux paires, ce n’est pas assez sombre. Le Soleil peut encore abîmer ses yeux. Touche autre chose.', 'שני זוגות לא כהים מספיק. השמש עדיין יכולה לפגוע בעיניים. לחצו על משהו אחר.') }
          : { kind: 'hint', text: phase === 'thin' ? t(lang, 'Tap what he does.', 'Touche ce qu’il fait.', 'לחצו על מה שהוא עושה.') : t(lang, 'Tap something on the table. Then look at the window.', 'Touche un objet sur la table. Puis regarde la fenêtre.', 'לחצו על משהו על השולחן. אחר כך הסתכלו על החלון.') }
  return (
    <Frame lang={lang} done={done || told} say={say}
      ask={told ? t(lang, 'He keeps them on until the whole Sun is back.', 'Il les garde jusqu’à ce que tout le Soleil soit revenu.', 'הוא נשאר איתם עד שכל השמש חוזרת.') : second ? t(lang, 'Now only a thin piece of the Sun is left. What does he do?', 'Il ne reste qu’un fin morceau du Soleil. Que fait-il ?', 'עכשיו נשאר רק חלק דק מהשמש. מה הוא עושה?') : t(lang, 'Mr Bowen wants to look at the eclipse. What is safe for his eyes? Tap it.', 'M. Bowen veut regarder l’éclipse. Qu’est-ce qui protège ses yeux ? Touche-le.', 'מר בואן רוצה להסתכל על הליקוי. מה בטוח לעיניים שלו? לחצו עליו.')}
      actions={phase === 'right' ? <Go icon={ArrowRight} onClick={() => setPhase('thin')}>{t(lang, 'Next', 'Suivant', 'הבא')}</Go> : null}>
      {(box) => {
        const upright = box.w < box.h * 1.15
        const seen = second ? THIN : PART
        const glare = on !== 'card' // much too bright without the right glasses
        const shut = on == null && !second
        const sees = (
          <div className={`relative overflow-hidden rounded-3xl border-[5px] border-slate-700 shadow-xl dark:border-white ${upright ? 'h-full w-full' : 'aspect-square h-[92%]'}`} data-sees={shut ? 'shut' : glare ? 'glare' : 'safe'}>
            <svg viewBox="-100 -100 200 200" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" role="img" aria-label={shut ? t(lang, 'nothing yet', 'rien encore', 'עדיין כלום') : glare ? t(lang, 'white light, much too bright', 'une lumière blanche, bien trop forte', 'אור לבן, חזק מדי') : t(lang, 'a black window with a small orange Sun, a piece missing', 'une fenêtre noire avec un petit Soleil orange, il en manque un morceau', 'חלון שחור עם שמש כתומה קטנה שחסר בה חלק')}>
              <defs><radialGradient id="g65glare" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="150"><stop offset="0" stopColor="#ffffff" /><stop offset="0.36" stopColor="#ffffff" /><stop offset="0.62" stopColor={on === 'two' ? '#f3dc96' : '#fff0a8'} /><stop offset="1" stopColor={on === 'two' ? '#a8823a' : on === 'one' ? '#d8ac4c' : '#ffcf4a'} /></radialGradient></defs>
              {shut ? <><rect x="-150" y="-150" width="300" height="300" fill="#cbd5e1" /><text y="34" textAnchor="middle" fontSize="96" fontWeight="900" fill="#64748b">?</text></>
                : glare ? <g key="glare" className="animate-in fade-in duration-300"><rect x="-300" y="-300" width="600" height="600" fill="url(#g65glare)" /><g stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity="0.95">{Array.from({ length: 16 }, (_, i) => { const a = (i * Math.PI) / 8; const r = i % 2 ? 118 : 146; return <path key={i} d={`M${46 * Math.cos(a)} ${46 * Math.sin(a)}L${r * Math.cos(a)} ${r * Math.sin(a)}`} /> })}</g></g>
                  : <g key="safe" className="animate-in fade-in duration-500"><rect x="-300" y="-300" width="600" height="600" fill="#05070e" /><g transform="scale(1.35)"><SunView v={seen} r={31} /></g></g>}
            </svg>
            <Caption lang={lang}>{t(lang, 'what he sees', 'ce qu’il voit', 'מה שהוא רואה')}</Caption>
          </div>
        )
        const things = !second && (
          <div dir="ltr" className={`grid gap-2 sm:gap-4 ${upright ? 'grid-cols-3' : 'grid-cols-3'}`}>
            {['one', 'card', 'two'].map((id) => {
              const wrong = tried.includes(id)
              const right = phase === 'right' && id === 'card'
              return (
                <button key={id} type="button" data-thing={id} disabled={wrong || phase === 'right'} onClick={() => put(id)}
                  className={`flex min-h-[92px] flex-col items-center justify-center rounded-2xl border-[4px] border-b-[7px] px-1 py-1.5 transition-colors short:!min-h-0 ${right ? 'border-[#2c5a13] bg-[#3d7a1c] text-white' : on === id && phase === 'miss' ? 'border-[#e2725b] bg-white' : 'border-[#b98a58] bg-[#fdf6ea] hover:border-[#1cb0f6]'} ${wrong ? 'opacity-60' : ''}`}>
                  <svg viewBox="-60 -34 120 66" className="h-[54px] w-full sm:h-[92px] short:!h-[40px]" aria-hidden="true">{on !== id && <Pic svg={THINGS[id](0, id === 'two' ? 8 : 0, 104)} />}</svg>
                  <span dir={lang === 'he' ? 'rtl' : undefined} className={`text-balance text-center text-[13px] font-black leading-tight sm:text-xl short:!text-[11px] ${right ? 'text-white' : 'text-slate-800'}`}>{names[id]}</span>
                </button>
              )
            })}
          </div>
        )
        const choices = second && !told && (
          <div dir={lang === 'he' ? 'rtl' : undefined} className="grid grid-cols-2 gap-3 sm:gap-4">
            {[[false, t(lang, 'He takes them off', 'Il les enlève', 'הוא מוריד אותם')], [true, t(lang, 'He keeps them on', 'Il les garde', 'הוא נשאר איתם')]].map(([keep, words]) => (
              <button key={String(keep)} type="button" data-keep={keep} disabled={!keep && phase === 'off'} onClick={() => choose(keep)} className="min-h-[64px] rounded-2xl border-[4px] border-b-[7px] border-slate-300 bg-white px-3 py-2 text-lg font-black leading-tight text-slate-900 hover:border-[#1cb0f6] disabled:opacity-45 sm:min-h-[84px] sm:text-2xl short:!min-h-[44px] short:!text-sm">{words}</button>
            ))}
          </div>
        )
        const man = (
          <svg viewBox="-90 -48 180 172" className="h-full w-full" preserveAspectRatio="xMidYMid meet" role="img" aria-label={t(lang, 'Mr Bowen', 'M. Bowen', 'מר בואן')}>
            <defs><linearGradient id="g65sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={second ? '#4f7fae' : '#6db1e4'} /><stop offset="1" stopColor={second ? '#a9bfd2' : '#d8ecfa'} /></linearGradient></defs>
            <rect x="-900" y="-300" width="1800" height="700" fill="url(#g65sky)" /><path d="M-900 112Q-300 74 0 92T900 80V500H-900Z" fill="#7cc04c" />
            <Pic svg={mrBowenSvg({ mood: glare && !shut ? 'dizzy' : 'happy', handRight: on ? [60, 60] : undefined })} />
            {on && <g key={on} className="animate-in fade-in zoom-in-90 duration-300"><Pic svg={THINGS[on](0, 30, on === 'card' ? 72 : 76)} /></g>}
          </svg>
        )
        const table = <div className={`rounded-2xl ${second ? '' : `border-t-[10px] border-[#8a6238] bg-[#a97c50] p-2 sm:p-3 short:!border-t-4 short:!p-1`}`}>{things || choices}</div>
        return upright ? (
          <div className="flex h-full flex-col gap-2 px-2 pb-2 pt-2">
            <div className="grid min-h-0 flex-1 grid-rows-[1fr_1fr] gap-2"><div className="min-h-0 overflow-hidden rounded-3xl border-4 border-slate-300">{man}</div><div className="min-h-0">{sees}</div></div>
            <div className="shrink-0">{table}</div>
          </div>
        ) : (
          <div dir="ltr" className="flex h-full items-stretch gap-5 px-5 pb-4 pt-3 short:!gap-2 short:!px-3 short:!pb-1.5 short:!pt-1.5">
            <div className="flex min-w-0 flex-1 flex-col gap-3 short:!gap-1.5"><div className="min-h-0 flex-1 overflow-hidden rounded-3xl border-4 border-slate-300">{man}</div><div className="shrink-0">{table}</div></div>
            <div className="flex shrink-0 items-center" style={{ height: '100%' }}>{sees}</div>
          </div>
        )
      }}
    </Frame>
  )
}
