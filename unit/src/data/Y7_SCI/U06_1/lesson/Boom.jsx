// SCREEN 12. The exit question of the classroom deck: a star that really exploded. Did anybody
// hear it? Yes or no, then the reason, in the lesson's own words.
import { useRef, useState } from 'react'
import crab from '../../../../../../classroom/content/y7-science/U06_1/images/crab.jpg'
import { Frame, Tile, Told } from '../../../../components/scenes/kit.jsx'
import { coverBox, t } from '../../../../components/scenes/kit.js'
import Sentences from '../../../../components/scenes/Sentences.jsx'
import { worth } from '../../../../utils/soundMarks.js'

const TILES = [
  { id: 'medium', words: ['medium', 'milieu', 'תווך'], why: ['A medium is what sound goes through. Is there one in space?', 'Un milieu, c’est ce que le son traverse. Y en a-t-il un dans l’espace ?', 'תווך הוא מה שהקול עובר דרכו. יש כזה בחלל?'] },
  { id: 'vacuum', gap: 'a', words: ['vacuum', 'vide', 'ריק'] },
  { id: 'far', words: ['wave', 'onde', 'גל'], why: ['A wave is a push that travels. What do we call a space with nothing in it?', 'Une onde est une poussée qui voyage. Comment appelle-t-on un espace où il n’y a rien ?', 'גל הוא דחיפה שנעה. איך קוראים למקום שאין בו כלום?'] },
  { id: 'part', gap: 'b', words: ['particles', 'particules', 'חלקיקים'] },
]
const LINES = [[['Space is a ', 'L’espace est ', 'החלל הוא '], { gap: 'a', wide: 3.6 }, [': no ', ' : pas de ', ': אין בו '], { gap: 'b', wide: 4 }, [' to pass the push on.', ' pour passer la poussée.', ' שיעבירו את הדחיפה.']]]

export function Boom({ lang, done, data, onDone }) {
  const [phase, setPhase] = useState(done ? 'told' : 'ask') // ask → why → told
  const [miss, setMiss] = useState('')
  const first = useRef(data?.first ?? 0)
  return (
    <Frame lang={lang} photo done={done}
      ask={phase === 'ask' ? t(lang, 'This star exploded. People in China saw it in the year 1054. Did they hear a BOOM?', 'Cette étoile a explosé. En Chine, on l’a vue en 1054. A-t-on entendu un BOUM ?', 'הכוכב הזה התפוצץ. אנשים בסין ראו אותו בשנת 1054. האם הם שמעו בום?')
        : phase === 'why' ? t(lang, 'No! Why not?', 'Non ! Pourquoi ?', 'לא! למה לא?') : t(lang, 'They saw its light. They heard nothing.', 'On a vu sa lumière. On n’a rien entendu.', 'הם ראו את האור שלו. הם לא שמעו כלום.')}
      say={phase === 'told' ? { kind: 'good', text: t(lang, 'What you see is the cloud it left: the Crab Nebula. In films, space battles are loud. In real space they would be silent.', 'Ce que tu vois est le nuage qu’elle a laissé : la nébuleuse du Crabe. Au cinéma, les batailles spatiales sont bruyantes. En vrai, elles seraient silencieuses.', 'מה שרואים הוא הענן שנשאר ממנו: ערפילית הסרטן. בסרטים קרבות בחלל רועשים. בחלל אמיתי היה שקט.') }
        : miss ? { kind: 'miss', text: miss } : { kind: 'hint', text: phase === 'why' ? t(lang, 'Finish the sentence.', 'Complète la phrase.', 'השלימו את המשפט.') : t(lang, 'The last question. Think of the jar.', 'La dernière question. Pense au bocal.', 'השאלה האחרונה. חשבו על הצנצנת.') }}
      under={(box) => {
        const p = coverBox({ w: 1600, h: 1600 }, box, 0.5, 0.48)
        return (
          <>
            <img src={crab} alt={t(lang, 'The Crab Nebula', 'La nébuleuse du Crabe', 'ערפילית הסרטן')} draggable={false} className="absolute max-w-none" style={{ left: p.x, top: p.y, width: p.w, height: p.h }} />
            <div className={`absolute inset-0 transition-colors duration-500 ${phase === 'why' ? 'bg-black/60' : 'bg-gradient-to-b from-black/75 via-transparent to-black/60'}`} />
          </>
        )
      }}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        return (
          <div className="mx-auto flex h-full max-w-5xl flex-col items-center justify-end gap-5 px-4 pb-6 sm:pb-10 short:!pb-2">
            {phase === 'ask' && (
              <div className="grid w-full max-w-2xl grid-cols-2 gap-4">
                <Tile className="!text-2xl sm:!py-5 sm:!text-4xl" onClick={() => { setPhase('why'); setMiss(t(lang, 'They did not hear it. Now find out why.', 'On ne l’a pas entendu. Trouve pourquoi.', 'הם לא שמעו אותו. עכשיו גלו למה.')) }}>{t(lang, 'Yes', 'Oui', 'כן')}</Tile>
                <Tile className="!text-2xl sm:!py-5 sm:!text-4xl" onClick={() => { first.current = 1; setPhase('why') }}>{t(lang, 'No', 'Non', 'לא')}</Tile>
              </div>
            )}
            {phase !== 'ask' && (
              <div className={`w-full rounded-3xl bg-white/95 px-4 py-6 text-slate-900 shadow-2xl animate-in fade-in slide-in-from-bottom-8 duration-500 sm:px-10 sm:py-8 short:!py-3 ${phase === 'told' ? '!w-auto' : ''}`}>
                <Sentences lang={lang} lines={LINES} tiles={TILES} full={phase === 'told'} size={Math.max(20, Math.min(38, box.w * (upright ? 0.052 : 0.03)))} columns={upright ? 'grid-cols-2' : 'grid-cols-4'}
                  onMiss={setMiss} onFill={() => setMiss('')} onAll={(m) => { setPhase('told'); setMiss(''); onDone(first.current + worth(m), { first: first.current }) }} />
              </div>
            )}
            {phase === 'told' && <Told size={Math.max(24, Math.min(46, box.w * 0.04))}>{t(lang, 'silence', 'le silence', 'שקט')}</Told>}
          </div>
        )
      }}
    </Frame>
  )
}
