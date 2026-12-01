// unit/src/data/Y7_MATH/U07_3/pictures.js
// The sums three lesson questions are about, drawn big (Bowen, 1 December 2026: the sum was
// body-size text at the top left, smaller than the answer buttons). No words, in the deck's
// stacked-fraction style (classroom/content/y7-math/U07_3/diagrams.js, SUMS_A): a white
// plate, Inter 900, every <text> written out. Made by a generator in the 1 December
// session's scratchpad; edit the numbers here directly if you need to.
//
//   SUM_QUARTER_SIXTH   slide 4:  1/4 × 1/6
//   SUM_SHORT_CUT       slide 9:  2/3 × 1/2, the long way under it (= 2/6 = 1/3); nothing
//                       crossed out, since the question asks which two numbers cross out
//   SUM_CANCEL_FIRST    slide 12: 6/7 × 2/9

const FONT = "Inter, 'Segoe UI', system-ui, sans-serif"

export const PICTURES = {
  SUM_QUARTER_SIXTH: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 340" class="w-full h-full">
    <rect x="0" y="0" width="560" height="340" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="558.5" height="338.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="163.9" y="150.8" font-family="${FONT}" font-size="110" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text><line x1="116.1" y1="174.9" x2="211.8" y2="174.9" stroke="#2b2b2b" stroke-width="7.7" stroke-linecap="round"/><text x="163.9" y="269.5" font-family="${FONT}" font-size="110" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text>
    <text x="280" y="210.1" font-family="${FONT}" font-size="101.2" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text>
    <text x="396.1" y="150.8" font-family="${FONT}" font-size="110" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text><line x1="348.2" y1="174.9" x2="443.9" y2="174.9" stroke="#2b2b2b" stroke-width="7.7" stroke-linecap="round"/><text x="396.1" y="269.5" font-family="${FONT}" font-size="110" font-weight="900" fill="#2b2b2b" text-anchor="middle">6</text>
  </svg>`,

  SUM_SHORT_CUT: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 440" class="w-full h-full">
    <rect x="0" y="0" width="600" height="440" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="598.5" height="438.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="190.3" y="109.9" font-family="${FONT}" font-size="104" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text><line x1="145" y1="132.8" x2="235.5" y2="132.8" stroke="#2b2b2b" stroke-width="7.3" stroke-linecap="round"/><text x="190.3" y="222.2" font-family="${FONT}" font-size="104" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <text x="300" y="166.1" font-family="${FONT}" font-size="95.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text>
    <text x="409.7" y="109.9" font-family="${FONT}" font-size="104" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text><line x1="364.5" y1="132.8" x2="455" y2="132.8" stroke="#2b2b2b" stroke-width="7.3" stroke-linecap="round"/><text x="409.7" y="222.2" font-family="${FONT}" font-size="104" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text>
    <rect x="40" y="262" width="520" height="150" rx="16" fill="#fbf6ee" stroke="#e6d6bd" stroke-width="3"/>
    <text x="181.2" y="361.1" font-family="${FONT}" font-size="60.7" font-weight="900" fill="#5b6770" text-anchor="middle">=</text>
    <text x="250.8" y="325.4" font-family="${FONT}" font-size="66" font-weight="900" fill="#5b6770" text-anchor="middle">2</text><line x1="222.1" y1="340" x2="279.5" y2="340" stroke="#5b6770" stroke-width="4.6" stroke-linecap="round"/><text x="250.8" y="396.7" font-family="${FONT}" font-size="66" font-weight="900" fill="#5b6770" text-anchor="middle">6</text>
    <text x="320.5" y="361.1" font-family="${FONT}" font-size="60.7" font-weight="900" fill="#5b6770" text-anchor="middle">=</text>
    <text x="390.1" y="325.4" font-family="${FONT}" font-size="66" font-weight="900" fill="#2f6b12" text-anchor="middle">1</text><line x1="361.4" y1="340" x2="418.8" y2="340" stroke="#2f6b12" stroke-width="4.6" stroke-linecap="round"/><text x="390.1" y="396.7" font-family="${FONT}" font-size="66" font-weight="900" fill="#2f6b12" text-anchor="middle">3</text>
  </svg>`,

  SUM_CANCEL_FIRST: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 340" class="w-full h-full">
    <rect x="0" y="0" width="560" height="340" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="558.5" height="338.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="163.9" y="150.8" font-family="${FONT}" font-size="110" font-weight="900" fill="#2b2b2b" text-anchor="middle">6</text><line x1="116.1" y1="174.9" x2="211.8" y2="174.9" stroke="#2b2b2b" stroke-width="7.7" stroke-linecap="round"/><text x="163.9" y="269.5" font-family="${FONT}" font-size="110" font-weight="900" fill="#2b2b2b" text-anchor="middle">7</text>
    <text x="280" y="210.1" font-family="${FONT}" font-size="101.2" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text>
    <text x="396.1" y="150.8" font-family="${FONT}" font-size="110" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text><line x1="348.2" y1="174.9" x2="443.9" y2="174.9" stroke="#2b2b2b" stroke-width="7.7" stroke-linecap="round"/><text x="396.1" y="269.5" font-family="${FONT}" font-size="110" font-weight="900" fill="#2b2b2b" text-anchor="middle">9</text>
  </svg>`,
}
