// Tailwind for the unit page only (unit.css picks this file with @config). The theme is
// the Dashboard's own (tailwind.config.js beside this file, copied from BowenPRA/Dashboard
// by the sync), so its tasks keep their colours; only the files to scan change, to this
// folder. PRA Learn's tailwind.config.js never sees these files.
import plugin from 'tailwindcss/plugin'
import dashboard from './tailwind.config.js'

// `short:` is a phone held sideways (any screen at most 520px high and at least 560px
// wide). Plugin variants come before the screens in the CSS, so write it with `!`:
// `lg:h-14 short:!h-11`.
const short = plugin(({ addVariant }) => addVariant('short', '@media (max-height: 520px) and (min-width: 560px)'))

export default {
  ...dashboard,
  plugins: [...dashboard.plugins, short],
  content: {
    relative: true,
    files: ['./index.html', './main.jsx', './app/**/*.{js,jsx}', './content/**/*.{js,jsx}', './src/**/*.{js,jsx}',
      // the deck widgets a unit plays as they are: Science 6.1's silent film loop, 6.2's films with sound
      '../classroom/content/y7-science/U06_1/filmloop.jsx', '../classroom/content/y7-science/U06_2/film.jsx'],
  },
}
