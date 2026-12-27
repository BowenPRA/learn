// SCREEN 3. The four sounds again: what is the same? Two tiles finish the sentence, the four
// photos start to shake, and the word for it appears: vibrate.
import { useState } from 'react'
import drumPhoto from '../../../../../../classroom/content/y7-science/U06_1/images/drum.jpg'
import guitarPhoto from '../../../../../../classroom/content/y7-science/U06_1/images/guitar.jpg'
import mosquitoPhoto from '../../../../../../classroom/content/y7-science/U06_1/images/mosquito.jpg'
import singerPhoto from '../../../../../../classroom/content/y7-science/U06_1/images/singer.jpg'
import { Frame, Told } from '../../../../components/scenes/kit.jsx'
import { pick3, t } from '../../../../components/scenes/kit.js'
import Sentences from '../../../../components/scenes/Sentences.jsx'
import { worth } from '../../../../utils/soundMarks.js'

const FOUR = [
  { photo: drumPhoto, at: '92% 90%', part: ['skin', 'peau', 'עור'], n: 80 },
  { photo: guitarPhoto, at: '55% 30%', part: ['string', 'corde', 'מיתר'], n: 100 },
  { photo: mosquitoPhoto, at: '55% 20%', part: ['wings', 'ailes', 'כנפיים'], n: 700 },
  { photo: singerPhoto, at: '78% 40%', part: ['vocal cords', 'cordes vocales', 'מיתרי קול'], n: 380 },
]
const TILES = [
  { id: 'round', words: ['round and round', 'en rond', 'סביב סביב'], why: ['Think of the string. It did not go round.', 'Pense à la corde. Elle ne tournait pas.', 'חשבו על המיתר. הוא לא הסתובב.'] },
  { id: 'bf', gap: 'how', words: ['backwards and forwards', 'd’avant en arrière', 'קדימה ואחורה'] },
  { id: 'slow', words: ['slowly', 'lentement', 'לאט'], why: ['The film was slowed down. Look at the numbers: how many times a second?', 'Le film était ralenti. Regarde les nombres : combien de fois par seconde ?', 'הסרט הואט. הסתכלו על המספרים: כמה פעמים בשנייה?'] },
  { id: 'quick', gap: 'fast', words: ['very quickly', 'très vite', 'מהר מאוד'] },
]
const LINES = [
  [['They all move ', 'Elles bougent toutes ', 'כולם זזים '], { gap: 'how', wide: 7 }, [',', ',', ',']],
  [['and they do it ', 'et elles le font ', 'והם עושים את זה '], { gap: 'fast', wide: 4.5 }, ['.', '.', '.']],
]

export function Same({ lang, done, onDone }) {
  const [told, setTold] = useState(done)
  const [miss, setMiss] = useState('')
  return (
    <Frame lang={lang} done={done} ask={told ? null : t(lang, 'What is the same in all four?', 'Qu’est-ce qui est pareil dans les quatre ?', 'מה אותו הדבר בכל הארבעה?')}
      say={told ? { kind: 'good', text: t(lang, 'Every sound starts with something that vibrates.', 'Chaque son commence par quelque chose qui vibre.', 'כל קול מתחיל במשהו שרוטט.') }
        : miss ? { kind: 'miss', text: miss } : { kind: 'hint', text: t(lang, 'Tap two tiles to finish the sentence.', 'Touche deux étiquettes pour finir la phrase.', 'לחצו על שתי תוויות כדי להשלים את המשפט.') }}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const size = Math.max(19, Math.min(40, box.w * (upright ? 0.052 : 0.031), box.h * 0.075))
        return (
          <div className="mx-auto flex h-full max-w-6xl flex-col items-center justify-center gap-[clamp(0.8rem,3vh,2rem)] px-4 py-3 sm:px-8">
            <div className={`grid min-h-0 w-full flex-1 gap-2.5 sm:gap-4 ${upright ? 'grid-cols-2 grid-rows-2' : 'grid-cols-4'}`} style={{ maxHeight: upright ? box.h * 0.46 : box.h * 0.42 }}>
              {FOUR.map((f, i) => (
                <div key={f.n} className="relative min-h-0 overflow-hidden rounded-2xl bg-black">
                  <img src={f.photo} alt="" draggable={false} className={`absolute inset-0 h-full w-full scale-[1.06] object-cover ${told ? 'scene-shake' : ''}`} style={{ objectPosition: f.at, animationDelay: `${i * -40}ms` }} />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-2 pb-2 pt-8 text-center text-white" dir={lang === 'he' ? 'rtl' : undefined}>
                    <div className="text-base font-black leading-tight sm:text-xl">{pick3(lang, f.part)}</div>
                    <div className="text-xs font-bold sm:text-base">{t(lang, `${f.n} times a second`, `${f.n} fois par seconde`, `${f.n} פעמים בשנייה`)}</div>
                  </div>
                </div>
              ))}
            </div>
            <Sentences lang={lang} lines={LINES} tiles={TILES} full={told} size={size} columns={upright ? 'grid-cols-2' : 'grid-cols-4'}
              onMiss={setMiss} onFill={() => setMiss('')} onAll={(m) => { setTold(true); onDone(worth(m)) }} />
            {told && <Told size={size * 1.35} small={t(lang, 'to move backwards and forwards very quickly', 'bouger d’avant en arrière très vite', 'לזוז קדימה ואחורה מהר מאוד')}>{t(lang, 'to vibrate', 'vibrer (vibrate)', 'לרטוט (vibrate)')}</Told>}
          </div>
        )
      }}
    </Frame>
  )
}
