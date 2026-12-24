// content/y7-science/U06_1/jar.jsx
// TAKE THE AIR AWAY. First the question, with a drawing of the jar: an alarm
// rings inside; a pump takes the air out. Louder, quieter or the same? The class
// votes (1, 2 or 3 fingers). Then the real film, with its own sound: Edwards
// Vacuum, "What happens to sound in a vacuum chamber" (YouTube oY_9hKdTG8o,
// embedded, never copied). From 0:44 the microphone goes in, the air is pumped
// out and the alarm fades (about 1:24), then the air goes back in and the sound
// comes back (1:40). The presenter speaks English over it.
import { useState } from 'react'
import { Play, HelpCircle, RotateCcw } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { FONT, INK, KEY, WOOD, WOOD_DARK, arrow, jar, electricBell } from './art.js'
import { t, say, svgText } from './words.js'
import { YouTubeFilm } from './clips.jsx'

const CHOICES = [
  ['louder', 'plus fort', 'חזק יותר'],
  ['quieter', 'moins fort', 'שקט יותר'],
  ['the same', 'pareil', 'אותו דבר'],
]
const pick = (lang, three) => t(lang, three[0], three[1], three[2])

const JAR = `
  <rect x="40" y="420" width="420" height="26" rx="6" fill="${WOOD}" stroke="${INK}" stroke-width="4"/>
  <path d="M 80 446 V 500 M 420 446 V 500" stroke="${WOOD_DARK}" stroke-width="14"/>
  ${electricBell(250, 372, 1.15, 0)}
  <path d="M 196 286 q -26 30 0 60 M 176 276 q -34 40 0 80 M 304 286 q 26 30 0 60 M 324 276 q 34 40 0 80" fill="none" stroke="${KEY}" stroke-width="6" stroke-linecap="round"/>
  ${jar(250, 420, 1)}
  <path d="M 380 404 C 430 404 440 404 470 404" fill="none" stroke="#59626c" stroke-width="16" stroke-linecap="round"/>
  ${arrow(390, 380, 470, 380, '#d83a2e', 7, 22)}`

export function TakeTheAirAway({ lang = 'en', isDisplayMode: big = false }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const [phase, setPhase] = useState('ask') // ask → film → told
  const [plays, setPlays] = useState(0)
  const play = () => { setPhase('film'); setPlays((n) => n + 1) }

  return (
    <div className="flex h-full w-full flex-col gap-3 select-none">
      <div className="flex min-h-0 flex-1 items-stretch justify-center">
        {phase === 'ask' ? (
          <div className="flex h-full w-full items-stretch gap-[2%]">
            <svg viewBox="0 0 520 520" className="h-full w-[40%]" role="img" aria-label={t(lang, 'An alarm in a glass jar, and the pipe to the pump', 'Une alarme dans un bocal en verre, et le tuyau de la pompe', 'שעון מעורר בצנצנת זכוכית, והצינור למשאבה')}>
              <g dangerouslySetInnerHTML={{ __html: JAR }} />
              <text x="470" y="352" fontFamily={FONT} fontSize="30" fontWeight="bold" fill="#d83a2e" {...svgText(lang, 'end')}>{t(lang, 'air out', 'l’air sort', 'האוויר יוצא')}</text>
              <text x="250" y="40" fontFamily={FONT} fontSize="34" fontWeight="bold" fill={KEY} {...svgText(lang, 'middle')}>{t(lang, 'an alarm in a glass jar', 'une alarme dans un bocal', 'שעון מעורר בצנצנת זכוכית')}</text>
            </svg>
            <div dir={rtl} className="flex min-w-0 flex-1 flex-col justify-center gap-[3%]">
              <div className={`font-black leading-tight text-slate-900 dark:text-white ${big ? 'text-[clamp(1.4rem,3vw,3.6rem)]' : 'text-3xl'}`}>
                {t(lang, 'A pump takes the air out of the jar. The sound gets…', 'Une pompe enlève l’air du bocal. Le son devient…', 'משאבה מוציאה את האוויר מהצנצנת. הקול נעשה…')}
              </div>
              {CHOICES.map((c, k) => (
                <div key={c[0]} className={`flex items-center gap-[3%] rounded-2xl border-4 border-[#5c2483]/30 bg-white px-[3%] py-[1.6%] font-black text-slate-900 ${big ? 'text-[clamp(1.3rem,2.7vw,3.2rem)]' : 'text-2xl'}`}>
                  <span className="flex aspect-square w-[1.6em] shrink-0 items-center justify-center rounded-full bg-[#5c2483] text-white">{k + 1}</span>
                  {pick(lang, c)}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="relative h-full overflow-hidden rounded-2xl bg-black" style={{ aspectRatio: '16 / 9', maxWidth: '100%' }}>
            <YouTubeFilm key={plays} id="oY_9hKdTG8o" from={44} to={118} title={t(lang, 'An alarm in a vacuum chamber', 'Une alarme dans une chambre à vide', 'שעון מעורר בתא ריק')} />
          </div>
        )}
      </div>
      <div className="flex shrink-0 flex-wrap items-center justify-center gap-3">
        {phase === 'ask' && (
          <span dir={rtl} className={`rounded-xl bg-[#efe6f5] px-5 py-2 font-black text-[#5c2483] ${big ? 'text-[clamp(1.1rem,2vw,2.3rem)]' : 'text-xl'}`}>
            {t(lang, 'Vote: show 1, 2 or 3 fingers.', 'Vote : montre 1, 2 ou 3 doigts.', 'הצבעה: הראו 1, 2 או 3 אצבעות.')}
          </span>
        )}
        {phase === 'told' && (
          <span dir={rtl} className={`rounded-xl bg-[#e9f6df] px-5 py-2 font-black text-[#386a1a] ${big ? 'text-[clamp(1.1rem,2vw,2.3rem)]' : 'text-xl'}`}>
            {t(lang, '2: quieter and quieter. No air, no sound.', '2 : de moins en moins fort. Pas d’air, pas de son.', '2: שקט יותר ויותר. אין אוויר, אין קול.')}
          </span>
        )}
        {phase === 'ask' && <Btn big={big} tone="green" icon={Play} onClick={play}>{say(lang, t(lang, 'Play the film', 'Voir le film', 'מפעילים את הסרט'))}</Btn>}
        {phase === 'film' && <Btn big={big} tone="purple" icon={HelpCircle} onClick={() => setPhase('told')}>{say(lang, t(lang, 'Answer', 'Réponse', 'תשובה'))}</Btn>}
        {phase !== 'ask' && <Btn big={big} tone="slate" icon={RotateCcw} onClick={() => setPhase('ask')}>{say(lang, t(lang, 'The question', 'La question', 'השאלה'))}</Btn>}
      </div>
    </div>
  )
}
