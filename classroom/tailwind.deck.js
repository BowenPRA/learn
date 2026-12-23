// Tailwind for the classroom page only (deck.css picks this file with @config).
// The theme is the classroom's own (tailwind.config.js beside this file, moved from
// BowenPRA/classroom on 10 Nov 2026), so the decks keep their colours and fonts; only the
// files to scan change, to this folder. PRA Learn's tailwind.config.js never sees
// these files, and this config never sees PRA Learn's.
import plugin from 'tailwindcss/plugin'
import classroom from './tailwind.config.js'

// `short:` is a phone held sideways (any screen at most 520px high and at least 560px
// wide). Plugin variants come before the screens in the CSS, so write it with `!`:
// `lg:h-14 short:!h-11`.
const short = plugin(({ addVariant }) => addVariant('short', '@media (max-height: 520px) and (min-width: 560px)'))

export default {
  ...classroom,
  plugins: [...classroom.plugins, short],
  content: {
    relative: true,
    files: ['./index.html', './main.jsx', './src/**/*.{js,jsx}', './content/**/*.{js,jsx}'],
  },
}
