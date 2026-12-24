// content/y7-science/U06_2/watch.jsx
// Two full-page films, each with its own real sound and its loudness drawn under it:
//
//   WhoIsAnswering   a man plays the trumpet at the edge of Dead Horse Point, a canyon
//                    in America (YouTube HTZi1MzHSac, 0:22 to 0:36). At 0:32.9 he stops.
//                    The canyon plays on, 1.5 seconds behind him, and a second, quieter
//                    echo comes after that. Blue: the trumpet. Orange: the echo.
//   HearTheBat       a bat hunting a moth in the dark, filmed with infrared light and a
//                    bat microphone, both slowed down (YouTube MgRh_Q_xwys, 0:37.6 to
//                    0:44, Aaron Corcoran, who studies bats). The calls get faster and
//                    faster as it gets close.
import { useState } from 'react'
import { Play, HelpCircle, RotateCcw } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { t, say } from './words.js'
import { CANYON, BAT } from './levels.js'
import { Page, Heading, Card, Foot } from './page.jsx'
import { OUT, BACK } from './look.js'
import { Film, Trace } from './film.jsx'
import canyonPic from './images/canyon-view.jpg'
import batPic from './images/bat.jpg'

const STOP = 32.93 // the trumpet stops
const CANYON_ZONES = [[22, OUT], [25.97, BACK], [27.05, OUT], [STOP, BACK]]

// While the film plays the strip sits at the foot of the page, out of the picture's way.
function Strip({ children, show = true, low }) {
  return (
    <div className={`absolute inset-x-0 z-[5] h-[17%] bg-[#07111c]/80 transition-opacity ${low ? 'bottom-[6%]' : 'bottom-[19%]'} ${show ? 'opacity-100' : 'opacity-0'}`}>
      {children}
    </div>
  )
}

export function WhoIsAnswering({ lang = 'en' }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const [phase, setPhase] = useState('ready') // ready → film → heard → told
  const [time, setTime] = useState(null)
  const [plays, setPlays] = useState(0)
  const play = () => { setTime(null); setPhase('film'); setPlays((n) => n + 1) }
  const stopped = time != null && time >= STOP
  const alt = t(lang, 'A deep canyon with flat red walls of rock', 'Un canyon profond, avec des parois de roche rouge', 'קניון עמוק עם קירות סלע אדומים')

  return (
    <Page photo={canyonPic} at="50% 50%" alt={alt}>
      {phase === 'film' && (
        <Film
          key={plays} id="HTZi1MzHSac" from={22} to={36.3} lang={lang} onTime={setTime} onEnd={() => setPhase('heard')}
          title={t(lang, 'A trumpet at a canyon', 'Une trompette devant un canyon', 'חצוצרה מול קניון')}
          cover={<img src={canyonPic} alt="" draggable={false} className="h-full w-full object-cover" style={{ objectPosition: '50% 50%' }} />}
        />
      )}
      {phase !== 'film' && <Heading lang={lang} eyebrow={t(lang, 'Real film · listen', 'Vrai film · écoute', 'סרט אמיתי · הקשיבו')} title={t(lang, 'Who Is Answering?', 'Qui répond ?', 'מי עונה?')} />}

      <Strip show={phase !== 'ready' && time != null} low={phase === 'film'}>
        <Trace id="u062-canyon" levels={CANYON} time={time} zones={CANYON_ZONES} />
        {time != null && (
          <span dir={rtl} className="absolute bottom-full left-[2%] mb-[0.35em] rounded-full px-[0.9em] py-[0.1em] font-black text-slate-900 shadow-xl text-[clamp(1rem,1.9vw,2.4rem)]" style={{ background: OUT }}>
            {t(lang, 'the trumpet', 'la trompette', 'החצוצרה')}
          </span>
        )}
        {stopped && (
          <div className="absolute inset-y-0 border-l-[5px] border-dashed border-white" style={{ left: `${((STOP - CANYON[0]) / (CANYON[1] - CANYON[0])) * 100}%` }}>
            <span dir={rtl} className="absolute bottom-full left-0 mb-[0.3em] -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-[0.9em] py-[0.15em] font-black text-slate-900 shadow-2xl text-[clamp(1.1rem,2.3vw,2.9rem)]">
              {t(lang, 'He stops!', 'Il s’arrête !', 'הוא מפסיק!')}
            </span>
            <span dir={rtl} className="absolute left-[0.5em] top-full mt-[0.3em] whitespace-nowrap rounded-full px-[0.9em] py-[0.1em] font-black text-slate-900 shadow-xl text-[clamp(1rem,1.9vw,2.4rem)]" style={{ background: BACK }}>
              {phase === 'told' ? t(lang, 'the canyon', 'le canyon', 'הקניון') : '?'}
            </span>
          </div>
        )}
      </Strip>

      {phase !== 'film' && (
        <Foot
          buttons={(
            <>
              {phase === 'ready' && <Btn big tone="green" icon={Play} onClick={play}>{say(lang, t(lang, 'Play the film', 'Voir le film', 'מפעילים את הסרט'))}</Btn>}
              {phase === 'heard' && <Btn big tone="purple" icon={HelpCircle} onClick={() => setPhase('told')}>{say(lang, t(lang, 'Answer', 'Réponse', 'תשובה'))}</Btn>}
              {phase !== 'ready' && <Btn big tone="slate" icon={RotateCcw} onClick={play}>{say(lang, t(lang, 'Again', 'Encore', 'שוב'))}</Btn>}
            </>
          )}
        >
          <Card lang={lang}>
            {phase === 'ready' && t(lang, 'A man plays his trumpet to a canyon. Then he stops. Listen!', 'Un homme joue de la trompette devant un canyon. Puis il s’arrête. Écoute !', 'איש מנגן בחצוצרה מול קניון. ואז הוא מפסיק. הקשיבו!')}
            {phase === 'heard' && t(lang, 'He stopped. Who was still playing?', 'Il s’est arrêté. Qui jouait encore ?', 'הוא הפסיק. מי המשיך לנגן?')}
            {phase === 'told' && t(lang, 'Nobody! His sound hit the wall of rock and came back.', 'Personne ! Son son a touché la paroi de roche et il est revenu.', 'אף אחד! הצליל שלו פגע בקיר הסלע וחזר.')}
          </Card>
        </Foot>
      )}
    </Page>
  )
}

const CATCH = 40.9 // from here on the calls run together

export function HearTheBat({ lang = 'en' }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const [phase, setPhase] = useState('ready') // ready → film → heard → told
  const [time, setTime] = useState(null)
  const [plays, setPlays] = useState(0)
  const play = () => { setTime(null); setPhase('film'); setPlays((n) => n + 1) }
  const share = (s) => `${((s - BAT[0]) / (BAT[1] - BAT[0])) * 100}%`

  return (
    <Page>
      <img src={batPic} alt={t(lang, 'A bat flying at night', 'Une chauve-souris qui vole la nuit', 'עטלף עף בלילה')} draggable={false} className="absolute right-[1%] top-[3%] h-[104%] w-auto max-w-none" />
      {phase === 'film' && (
        <Film
          key={plays} id="MgRh_Q_xwys" from={37.6} to={44} lang={lang} zoom={1.25} filter="brightness(1.9) contrast(1.05)" onTime={setTime} onEnd={() => setPhase('heard')}
          title={t(lang, 'A bat hunting a moth', 'Une chauve-souris chasse un papillon de nuit', 'עטלף צד עש')}
          cover={<img src={batPic} alt="" draggable={false} className="absolute right-[1%] top-[3%] h-[104%] w-auto max-w-none" />}
        />
      )}
      {phase !== 'film' && <Heading lang={lang} eyebrow={t(lang, 'Useful echoes · page 204 · real film, slowed down', 'Des échos utiles · page 204 · vrai film, au ralenti', 'הדים שימושיים · עמוד 204 · סרט אמיתי, מואט')} title={t(lang, 'Hear the Bat Hunt', 'Écoute la chasse', 'הקשיבו לעטלף צד')} />}

      <Strip show={phase !== 'ready' && time != null} low={phase === 'film'}>
        <Trace id="u062-bat" levels={BAT} time={time} zones={[[BAT[0], OUT]]} />
        <span dir={rtl} className="absolute bottom-full left-[2%] mb-[0.35em] rounded-full px-[0.9em] py-[0.1em] font-black text-slate-900 shadow-xl text-[clamp(1rem,1.9vw,2.4rem)]" style={{ background: OUT }}>
          {t(lang, 'the bat’s calls', 'les cris de la chauve-souris', 'הקריאות של העטלף')}
        </span>
        {phase === 'told' && (
          <span dir={rtl} className="absolute bottom-full mb-[0.3em] -translate-x-1/2 whitespace-nowrap rounded-full bg-[#ffc800] px-[0.9em] py-[0.15em] font-black text-slate-900 shadow-2xl text-[clamp(1.1rem,2.1vw,2.6rem)]" style={{ left: share(CATCH + 1.2) }}>
            {t(lang, 'very near!', 'tout près !', 'קרוב מאוד!')}
          </span>
        )}
      </Strip>

      {phase !== 'film' && (
        <Foot
          buttons={(
            <>
              {phase === 'ready' && <Btn big tone="green" icon={Play} onClick={play}>{say(lang, t(lang, 'Play the film', 'Voir le film', 'מפעילים את הסרט'))}</Btn>}
              {phase === 'heard' && <Btn big tone="purple" icon={HelpCircle} onClick={() => setPhase('told')}>{say(lang, t(lang, 'Answer', 'Réponse', 'תשובה'))}</Btn>}
              {phase !== 'ready' && <Btn big tone="slate" icon={RotateCcw} onClick={play}>{say(lang, t(lang, 'Again', 'Encore', 'שוב'))}</Btn>}
            </>
          )}
        >
          <Card lang={lang}>
            {phase === 'ready' && t(lang, 'A bat finds a moth in the dark. It makes a sound and listens for the echo.', 'Une chauve-souris trouve un papillon de nuit dans le noir. Elle crie et écoute l’écho.', 'עטלף מוצא עש בחושך. הוא משמיע קול ומקשיב להד.')}
            {phase === 'heard' && t(lang, 'What happened to the calls? Why?', 'Que s’est-il passé avec les cris ? Pourquoi ?', 'מה קרה לקריאות? למה?')}
            {phase === 'told' && t(lang, 'Faster and faster! Near the moth, the echo comes back very quickly.', 'De plus en plus vite ! Près du papillon, l’écho revient très vite.', 'מהר יותר ויותר! קרוב לעש, ההד חוזר מהר מאוד.')}
          </Card>
        </Foot>
      )}
    </Page>
  )
}
