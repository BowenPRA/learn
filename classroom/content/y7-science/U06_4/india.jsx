// content/y7-science/U06_4/india.jsx
// INDIA HITS ASIA (slide 12): the satellite land of 6.3 (landmap.jsx), Asia standing still, India
// moving with the plate model of Müller et al. (2019).
//   0  70 million years ago. Together, apart or past? (the class shows it with their hands)
//   1  the answer, in green     2  India moves north to today, then: what did it make? The Himalayas
import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Answer } from '../../../src/components/Answers.jsx'
import { Btn } from '../U03_models/ui.jsx'
import { Again } from '../U06_2/page.jsx'
import { SHADOW } from '../U06_2/look.js'
import { MapPage, Named } from '../U06_3/bits.jsx'
import { LandMap } from '../U06_3/landmap.jsx'
import { usePhone } from '../U06_3/phone.js'
import { useGlide } from '../U06_3/glide.js'
import { ortho, relative, spot, turn } from '../U06_3/geo.js'
import { arrow } from '../U06_3/art.js'
import { t, say } from './words.js'

const FROM = 70, BALL = [82, -1], BLOCKS = ['SIB', 'NCH', 'SCH', 'INC', 'IRN', 'EUR', 'ARA', 'AFR', 'IND', 'AUS', 'MAD']
const BOX = [1600, 780], NARROW = [760, 780]

export function IndiaMap({ lang = 'en', isDisplayMode: big = false }) {
  const phone = usePhone()
  const [k, setK] = useState(0)
  const [open, setOpen] = useState(false)
  const [time, send] = useGlide(FROM)
  const [cx, cy, r] = phone ? [380, 430, 520] : [930, 425, 570]
  const map = ortho(cx, cy, r, ...BALL)
  const india = map.dot(turn(relative('IND', 'SIB', time), spot(78.5, 20)))
  const peaks = map.dot(spot(86, 28.5))
  const here = k === 2 && time < 0.4
  const years = Math.round(time / 5) * 5
  const slot = 'h-full min-h-0 !py-0 short:[&>span]:!text-sm'
  const again = () => { setK(0); setOpen(false); send(FROM, 0) }
  const prompt = [
    t(lang, 'India moves north to Asia. Show it with your hands: together, apart or past?', 'L’Inde va vers le nord. Montre avec tes mains : elles se poussent, s’écartent ou glissent ?', 'הודו זזה צפונה אל אסיה. הראו עם הידיים: זה אל זה, זה מזה או זה לצד זה?'),
    t(lang, 'Together! India pushes into Asia.', 'Elles se poussent ! L’Inde pousse contre l’Asie.', 'זה אל זה! הודו נדחפת לתוך אסיה.'),
    here ? t(lang, 'India still pushes today. What did it make?', 'L’Inde pousse encore aujourd’hui. Qu’est-ce que cela a fait ?', 'הודו דוחפת גם היום. מה זה יצר?')
      : t(lang, 'Watch the land where they meet.', 'Regarde l’endroit où elles se touchent.', 'הסתכלו על המקום שבו הן נפגשות.'),
  ][k]
  return (
    <MapPage lang={lang} big={big}
      eyebrow={t(lang, 'Whiteboards · end of lesson 1', 'Ardoises · fin de la leçon 1', 'לוחות מחיקים · סוף שיעור 1')}
      title={t(lang, 'India Hits Asia', 'L’Inde heurte l’Asie', 'הודו פוגעת באסיה')}
      prompt={prompt} good={k === 1}
      again={<Again lang={lang} dark onClick={again} disabled={k === 0} />}
      action={k === 0 ? <Answer open={false} onToggle={() => setK(1)} lang={lang} big={big} small className={slot}>{t(lang, 'Together', 'Elles se poussent', 'זה אל זה')}</Answer>
        : here ? <Answer open={open} onToggle={() => setOpen((v) => !v)} lang={lang} big={big} small className={slot} why={t(lang, 'The highest fold mountains in the world.', 'Les plus hautes montagnes plissées du monde.', 'הרי הקמט הגבוהים בעולם.')}>{t(lang, 'The Himalayas', 'L’Himalaya', 'הרי ההימלאיה')}</Answer>
          : <Btn big={big} tone="orange" icon={ChevronRight} disabled={k === 2} onClick={() => { setK(2); send(0, 7) }}>{say(lang, t(lang, 'Go to today', 'Aller à aujourd’hui', 'עוברים להיום'))}</Btn>}
    >
      <LandMap box={phone ? NARROW : BOX} cx={cx} cy={cy} r={r} ball={BALL} time={time} from="SIB" only={BLOCKS} label={t(lang, 'India and Asia from space', 'L’Inde et l’Asie vues de l’espace', 'הודו ואסיה מהחלל')}>
        {k < 2 && <g dangerouslySetInnerHTML={{ __html: arrow(india[0], india[1] - 90, india[0] + 22, india[1] - 210, '#ffffff', 18, 52) }} />}
        <Named at={india} dx={phone ? 140 : 230} dy={64} size={48} lang={lang}>{t(lang, 'India', 'Inde', 'הודו')}</Named>
        {open && <Named at={peaks} dx={phone ? 40 : 330} dy={phone ? -90 : -34} size={48} lang={lang} tone="answer">{t(lang, 'Himalayas', 'Himalaya', 'הימלאיה')}</Named>}
      </LandMap>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[30%] bg-gradient-to-b from-black/60 to-transparent" />
      <div dir={lang === 'he' ? 'rtl' : undefined} className="pointer-events-none absolute left-[3.4%] top-[34%] w-[20%] text-left max-sm:top-auto max-sm:bottom-[2%] max-sm:w-[46%]" style={SHADOW}>
        <div className={`font-black leading-none tabular-nums text-[#ffab3d] ${years ? 'text-[clamp(2.6rem,min(8vw,15vh),10rem)]' : 'text-[clamp(1.4rem,min(3.1vw,5.5vh),3.9rem)]'} short:!text-4xl`}>{years || t(lang, 'Today', 'Aujourd’hui', 'היום')}</div>
        <div className={`mt-[0.3em] font-black leading-tight text-white text-[clamp(1rem,min(2.1vw,3.7vh),2.6rem)] short:!text-sm ${years ? '' : 'invisible'}`}>{t(lang, 'million years ago', 'millions d’années avant nous', 'מיליון שנה לפני זמננו')}</div>
      </div>
    </MapPage>
  )
}
