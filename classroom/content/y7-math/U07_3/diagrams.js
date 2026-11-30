// content/y7-math/U07_3/diagrams.js
// Teaching diagrams for 7.3 Multiplying fractions.
//
// House rules (docs/LESSON-PLAYBOOK.md §5):
//  · every diagram opens with a white plate, so it reads on a light OR dark slide;
//  · every <text> is written out literally, so svg-audit measures all of them;
//  · `split` diagrams are about 840 wide.
//
// The picture language of 7.1 and 7.2, so the class never has to translate: a
// pizza is one whole, a BAR is one whole cut into equal parts, fractions are
// written stacked. New in 7.3, the cake grid: one whole square cut one way
// (ink lines), the first fraction taken in teal, then cut the other way
// (orange lines) and the part of the part in green. Green is the answer.
//
//   PIC_PART / PIC_GRID / PIC_SIMPLE   the three goals on "Today you will…"
//   ANS_10 / ANS_24       vote 1 (1/4 × 1/6) — A 1/10, B 1/24
//   QUARTER_SIXTH         its answer: 1/4 of 1/6 is 1 piece of 24
//   MULTIPLY_RULE         2/3 × 4/5 = (2 × 4)/(3 × 5) = 8/15, tops and bottoms
//   SUMS_A / SUMS_B       the two whiteboard slides, no words
//   CANCEL                3/4 × 1/6 = 3/24 = 1/8 (÷ 3)
//   CAKE_LEFT             Mr Bowen's cake after he ate 1/5: 4/5 left
//   ANS_56 / ANS_56X34    vote 2 — A 5/6, B 5/6 × 3/4
//   SMALLER               5/6 of a bar, then 3/4 of that = 5/8: shorter
//   AREA_DRAW             a 1 m square; the table 4/5 m by 2/3 m = 8/15 m²
//   BOOK_WORDS            of, not, the rest, in its simplest form
//   PATTERN               2/3 × 3/4 × … predict the answer
//   CROSS_RULE            2/3 × 1/2 with both 2s crossed out (each becomes 1) = 1/3;
//                         the long way under it: 2/6 = 1/3
//   SUMS_C                cross-cancel whiteboards: the same number cancels, no words
//   ANS_NO / ANS_YES      vote 3 (can you cancel 6/7 × 2/9 first?) — A no, B yes
//
// Written by a generator that computes the coordinates (kept in the build
// session's scratchpad); edit the numbers here directly if you need to.
// The four cross-cancel diagrams (30 November) came from a second generator,
// also in its session's scratchpad.

const FONT = "Inter, 'Segoe UI', system-ui, sans-serif"

export const DIAGRAMS = {
  PIC_PART: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    <rect x="0" y="0" width="480" height="300" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="478.5" height="298.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <path d="M 240 268 L 149.7 50 A 236 236 0 0 1 240 32 Z" fill="#6cbfd4" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 240 268 L 240 32 A 236 236 0 0 1 330.3 50 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 240 268 L 243.5 65.1 A 202.96 202.96 0 0 1 314.4 79.2 Z" fill="#ffd66e"/>
    <circle cx="267" cy="129" r="9" fill="#c8442f"/>
    <line x1="240" y1="268" x2="240" y2="32" stroke="#c25e12" stroke-width="6" stroke-linecap="round"/>
  </svg>`,

  PIC_GRID: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    <rect x="0" y="0" width="480" height="300" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="478.5" height="298.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <rect x="150" y="40" width="220" height="220" fill="#f3d9a4"/>
    <rect x="150" y="40" width="44" height="73.3" fill="#8cc56b"/>
    <rect x="150" y="113.3" width="44" height="73.3" fill="#8cc56b"/>
    <rect x="150" y="186.7" width="44" height="73.3" fill="#6cbfd4"/>
    <rect x="194" y="40" width="44" height="73.3" fill="#8cc56b"/>
    <rect x="194" y="113.3" width="44" height="73.3" fill="#8cc56b"/>
    <rect x="194" y="186.7" width="44" height="73.3" fill="#6cbfd4"/>
    <rect x="238" y="40" width="44" height="73.3" fill="#8cc56b"/>
    <rect x="238" y="113.3" width="44" height="73.3" fill="#8cc56b"/>
    <rect x="238" y="186.7" width="44" height="73.3" fill="#6cbfd4"/>
    <rect x="282" y="40" width="44" height="73.3" fill="#8cc56b"/>
    <rect x="282" y="113.3" width="44" height="73.3" fill="#8cc56b"/>
    <rect x="282" y="186.7" width="44" height="73.3" fill="#6cbfd4"/>
    <line x1="194" y1="40" x2="194" y2="260" stroke="#2b2b2b" stroke-width="3"/>
    <line x1="238" y1="40" x2="238" y2="260" stroke="#2b2b2b" stroke-width="3"/>
    <line x1="282" y1="40" x2="282" y2="260" stroke="#2b2b2b" stroke-width="3"/>
    <line x1="326" y1="40" x2="326" y2="260" stroke="#2b2b2b" stroke-width="3"/>
    <line x1="150" y1="113.3" x2="370" y2="113.3" stroke="#c25e12" stroke-width="4"/>
    <line x1="150" y1="186.7" x2="370" y2="186.7" stroke="#c25e12" stroke-width="4"/>
    <rect x="150" y="40" width="220" height="220" fill="none" stroke="#2b2b2b" stroke-width="5"/>
  </svg>`,

  PIC_SIMPLE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    <rect x="0" y="0" width="480" height="300" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="478.5" height="298.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="150" y="141.5" font-family="${FONT}" font-size="84" font-weight="900" fill="#5b6770" text-anchor="middle">6</text><line x1="87.4" y1="160" x2="212.6" y2="160" stroke="#5b6770" stroke-width="6" stroke-linecap="round"/><text x="150" y="232.2" font-family="${FONT}" font-size="84" font-weight="900" fill="#5b6770" text-anchor="middle">12</text>
    <text x="240" y="188" font-family="${FONT}" font-size="80" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="330" y="141.5" font-family="${FONT}" font-size="84" font-weight="900" fill="#2f6b12" text-anchor="middle">1</text><line x1="293.5" y1="160" x2="366.5" y2="160" stroke="#2f6b12" stroke-width="6" stroke-linecap="round"/><text x="330" y="232.2" font-family="${FONT}" font-size="84" font-weight="900" fill="#2f6b12" text-anchor="middle">2</text>
    <path d="M 190 76 Q 240 44 290 76" fill="none" stroke="#c25e12" stroke-width="5" stroke-linecap="round"/>
    <path d="M 190 244 Q 240 276 290 244" fill="none" stroke="#c25e12" stroke-width="5" stroke-linecap="round"/>
    <text x="240" y="40" font-family="${FONT}" font-size="32" font-weight="900" fill="#c25e12" text-anchor="middle">÷ 6</text>
    <text x="240" y="294" font-family="${FONT}" font-size="32" font-weight="900" fill="#c25e12" text-anchor="middle">÷ 6</text>
  </svg>`,

  ANS_10: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    <rect x="0" y="0" width="720" height="320" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="718.5" height="318.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <g transform="translate(192 76) scale(-7 7)" fill="none" stroke="#1a5fa8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></g>
    <text x="470" y="140.5" font-family="${FONT}" font-size="116" font-weight="900" fill="#1a5fa8" text-anchor="middle">1</text><line x1="383.6" y1="166" x2="556.4" y2="166" stroke="#1a5fa8" stroke-width="8.3" stroke-linecap="round"/><text x="470" y="265.8" font-family="${FONT}" font-size="116" font-weight="900" fill="#1a5fa8" text-anchor="middle">10</text>
  </svg>`,

  ANS_24: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    <rect x="0" y="0" width="720" height="320" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="718.5" height="318.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <g transform="translate(130 76) scale(7)" fill="none" stroke="#c25e12" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></g>
    <text x="470" y="140.5" font-family="${FONT}" font-size="116" font-weight="900" fill="#c25e12" text-anchor="middle">1</text><line x1="383.6" y1="166" x2="556.4" y2="166" stroke="#c25e12" stroke-width="8.3" stroke-linecap="round"/><text x="470" y="265.8" font-family="${FONT}" font-size="116" font-weight="900" fill="#c25e12" text-anchor="middle">24</text>
  </svg>`,

  ANS_56: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    <rect x="0" y="0" width="720" height="320" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="718.5" height="318.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <g transform="translate(192 76) scale(-7 7)" fill="none" stroke="#1a5fa8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></g>
    <text x="470" y="140.5" font-family="${FONT}" font-size="116" font-weight="900" fill="#1a5fa8" text-anchor="middle">5</text><line x1="419.5" y1="166" x2="520.5" y2="166" stroke="#1a5fa8" stroke-width="8.3" stroke-linecap="round"/><text x="470" y="265.8" font-family="${FONT}" font-size="116" font-weight="900" fill="#1a5fa8" text-anchor="middle">6</text>
  </svg>`,

  ANS_56X34: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    <rect x="0" y="0" width="720" height="320" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="718.5" height="318.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <g transform="translate(130 76) scale(7)" fill="none" stroke="#c25e12" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></g>
    <text x="377.1" y="145.8" font-family="${FONT}" font-size="92" font-weight="900" fill="#c25e12" text-anchor="middle">5</text><line x1="337.1" y1="166" x2="417.1" y2="166" stroke="#c25e12" stroke-width="6.6" stroke-linecap="round"/><text x="377.1" y="245.1" font-family="${FONT}" font-size="92" font-weight="900" fill="#c25e12" text-anchor="middle">6</text><text x="470" y="195.4" font-family="${FONT}" font-size="84.6" font-weight="900" fill="#c25e12" text-anchor="middle">×</text><text x="562.9" y="145.8" font-family="${FONT}" font-size="92" font-weight="900" fill="#c25e12" text-anchor="middle">3</text><line x1="522.9" y1="166" x2="602.9" y2="166" stroke="#c25e12" stroke-width="6.6" stroke-linecap="round"/><text x="562.9" y="245.1" font-family="${FONT}" font-size="92" font-weight="900" fill="#c25e12" text-anchor="middle">4</text>
  </svg>`,

  QUARTER_SIXTH: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <rect x="70" y="96" width="480" height="320" fill="#f3d9a4"/>
    <rect x="70" y="96" width="80" height="80" fill="#8cc56b"/>
    <rect x="70" y="176" width="80" height="80" fill="#6cbfd4"/>
    <rect x="70" y="256" width="80" height="80" fill="#6cbfd4"/>
    <rect x="70" y="336" width="80" height="80" fill="#6cbfd4"/>
    <line x1="150" y1="96" x2="150" y2="416" stroke="#2b2b2b" stroke-width="3"/>
    <line x1="230" y1="96" x2="230" y2="416" stroke="#2b2b2b" stroke-width="3"/>
    <line x1="310" y1="96" x2="310" y2="416" stroke="#2b2b2b" stroke-width="3"/>
    <line x1="390" y1="96" x2="390" y2="416" stroke="#2b2b2b" stroke-width="3"/>
    <line x1="470" y1="96" x2="470" y2="416" stroke="#2b2b2b" stroke-width="3"/>
    <line x1="70" y1="176" x2="550" y2="176" stroke="#c25e12" stroke-width="3.5"/>
    <line x1="70" y1="256" x2="550" y2="256" stroke="#c25e12" stroke-width="3.5"/>
    <line x1="70" y1="336" x2="550" y2="336" stroke="#c25e12" stroke-width="3.5"/>
    <rect x="70" y="96" width="480" height="320" fill="none" stroke="#2b2b2b" stroke-width="5"/>
    <path d="M 74 84 Q 74 68 110 68 Q 146 68 146 84" fill="none" stroke="#c25e12" stroke-width="3.5"/>
    <text x="110" y="32.5" font-family="${FONT}" font-size="34" font-weight="900" fill="#c25e12" text-anchor="middle">1</text><line x1="95.2" y1="40" x2="124.8" y2="40" stroke="#c25e12" stroke-width="3" stroke-linecap="round"/><text x="110" y="69.2" font-family="${FONT}" font-size="34" font-weight="900" fill="#c25e12" text-anchor="middle">6</text>
    <line x1="150" y1="136" x2="590" y2="136" stroke="#2f6b12" stroke-width="2.5" stroke-dasharray="6 5"/>
    <circle cx="110" cy="136" r="7" fill="#2f6b12"/>
    <text x="600" y="130" font-family="${FONT}" font-size="30" font-weight="900" fill="#2f6b12" text-anchor="start">1/4 of it</text>
    <text x="600" y="166" font-family="${FONT}" font-size="30" font-weight="bold" fill="#2f6b12" text-anchor="start">= 1 piece</text>
    <text x="600" y="326" font-family="${FONT}" font-size="30" font-weight="900" fill="#2b2b2b" text-anchor="start">24 pieces</text>
    <text x="600" y="362" font-family="${FONT}" font-size="30" font-weight="bold" fill="#2b2b2b" text-anchor="start">in the whole</text>
    <text x="207.5" y="484.3" font-family="${FONT}" font-size="44" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text><line x1="188.3" y1="494" x2="226.6" y2="494" stroke="#2b2b2b" stroke-width="3.1" stroke-linecap="round"/><text x="207.5" y="531.8" font-family="${FONT}" font-size="44" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text><text x="251.9" y="508.1" font-family="${FONT}" font-size="40.5" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text><text x="296.4" y="484.3" font-family="${FONT}" font-size="44" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text><line x1="277.2" y1="494" x2="315.5" y2="494" stroke="#2b2b2b" stroke-width="3.1" stroke-linecap="round"/><text x="296.4" y="531.8" font-family="${FONT}" font-size="44" font-weight="900" fill="#2b2b2b" text-anchor="middle">6</text><text x="340.8" y="508.1" font-family="${FONT}" font-size="40.5" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text><text x="398.9" y="484.3" font-family="${FONT}" font-size="44" font-weight="900" fill="#2f6b12" text-anchor="middle">1</text><line x1="366.1" y1="494" x2="431.7" y2="494" stroke="#2f6b12" stroke-width="3.1" stroke-linecap="round"/><text x="398.9" y="531.8" font-family="${FONT}" font-size="44" font-weight="900" fill="#2f6b12" text-anchor="middle">24</text>
  </svg>`,

  MULTIPLY_RULE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 480" class="w-full h-full">
    <rect x="0" y="0" width="840" height="480" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="478.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="110" y="235.9" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text><line x1="82.2" y1="250" x2="137.8" y2="250" stroke="#2b2b2b" stroke-width="4.6" stroke-linecap="round"/><text x="110" y="305" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <text x="190" y="272" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text>
    <text x="270" y="235.9" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text><line x1="242.2" y1="250" x2="297.8" y2="250" stroke="#2b2b2b" stroke-width="4.6" stroke-linecap="round"/><text x="270" y="305" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <text x="350" y="272" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="500" y="235.9" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">2 × 4</text>
    <line x1="410" y1="250" x2="590" y2="250" stroke="#2b2b2b" stroke-width="5" stroke-linecap="round"/>
    <text x="500" y="305" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">3 × 5</text>
    <text x="650" y="272" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="750" y="235.9" font-family="${FONT}" font-size="64" font-weight="900" fill="#2f6b12" text-anchor="middle">8</text><line x1="702.3" y1="250" x2="797.7" y2="250" stroke="#2f6b12" stroke-width="4.6" stroke-linecap="round"/><text x="750" y="305" font-family="${FONT}" font-size="64" font-weight="900" fill="#2f6b12" text-anchor="middle">15</text>
    <path d="M 110 150 Q 110 96 300 96 L 700 96 Q 750 96 750 150" fill="none" stroke="#1a5fa8" stroke-width="4" stroke-dasharray="9 7"/>
    <path d="M 110 356 Q 110 410 300 410 L 700 410 Q 750 410 750 356" fill="none" stroke="#c25e12" stroke-width="4" stroke-dasharray="9 7"/>
    <text x="420" y="80" font-family="${FONT}" font-size="36" font-weight="900" fill="#1a5fa8" text-anchor="middle">tops</text>
    <text x="420" y="450" font-family="${FONT}" font-size="36" font-weight="900" fill="#c25e12" text-anchor="middle">bottoms</text>
  </svg>`,

  SUMS_A: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <circle cx="46" cy="84" r="22" fill="#4a8b23"/>
    <text x="46" y="94" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">a</text>
    <text x="125.2" y="71.2" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text><line x1="100" y1="84" x2="150.5" y2="84" stroke="#2b2b2b" stroke-width="4.1" stroke-linecap="round"/><text x="125.2" y="133.9" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text><text x="183.8" y="102.6" font-family="${FONT}" font-size="53.4" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text><text x="242.4" y="71.2" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text><line x1="217.2" y1="84" x2="267.6" y2="84" stroke="#2b2b2b" stroke-width="4.1" stroke-linecap="round"/><text x="242.4" y="133.9" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">7</text><text x="301" y="102.6" font-family="${FONT}" font-size="53.4" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text><rect x="334.3" y="31.8" width="170" height="104.4" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
    <circle cx="46" cy="212" r="22" fill="#4a8b23"/>
    <text x="46" y="222" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">b</text>
    <text x="125.2" y="199.2" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text><line x1="100" y1="212" x2="150.5" y2="212" stroke="#2b2b2b" stroke-width="4.1" stroke-linecap="round"/><text x="125.2" y="261.9" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text><text x="183.8" y="230.6" font-family="${FONT}" font-size="53.4" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text><text x="242.4" y="199.2" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text><line x1="217.2" y1="212" x2="267.6" y2="212" stroke="#2b2b2b" stroke-width="4.1" stroke-linecap="round"/><text x="242.4" y="261.9" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text><text x="301" y="230.6" font-family="${FONT}" font-size="53.4" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text><rect x="334.3" y="159.8" width="170" height="104.4" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
    <circle cx="46" cy="340" r="22" fill="#4a8b23"/>
    <text x="46" y="350" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">c</text>
    <text x="125.2" y="327.2" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text><line x1="100" y1="340" x2="150.5" y2="340" stroke="#2b2b2b" stroke-width="4.1" stroke-linecap="round"/><text x="125.2" y="389.9" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">8</text><text x="183.8" y="358.6" font-family="${FONT}" font-size="53.4" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text><text x="242.4" y="327.2" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text><line x1="217.2" y1="340" x2="267.6" y2="340" stroke="#2b2b2b" stroke-width="4.1" stroke-linecap="round"/><text x="242.4" y="389.9" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text><text x="301" y="358.6" font-family="${FONT}" font-size="53.4" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text><rect x="334.3" y="287.8" width="170" height="104.4" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
    <circle cx="46" cy="468" r="22" fill="#4a8b23"/>
    <text x="46" y="478" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">d</text>
    <text x="125.2" y="455.2" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text><line x1="100" y1="468" x2="150.5" y2="468" stroke="#2b2b2b" stroke-width="4.1" stroke-linecap="round"/><text x="125.2" y="517.9" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">6</text><text x="183.8" y="486.6" font-family="${FONT}" font-size="53.4" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text><text x="242.4" y="455.2" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text><line x1="217.2" y1="468" x2="267.6" y2="468" stroke="#2b2b2b" stroke-width="4.1" stroke-linecap="round"/><text x="242.4" y="517.9" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">7</text><text x="301" y="486.6" font-family="${FONT}" font-size="53.4" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text><rect x="334.3" y="415.8" width="170" height="104.4" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
  </svg>`,

  SUMS_B: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <circle cx="46" cy="84" r="22" fill="#4a8b23"/>
    <text x="46" y="94" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">a</text>
    <text x="125.2" y="71.2" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text><line x1="100" y1="84" x2="150.5" y2="84" stroke="#2b2b2b" stroke-width="4.1" stroke-linecap="round"/><text x="125.2" y="133.9" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text><text x="183.8" y="102.6" font-family="${FONT}" font-size="53.4" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text><text x="242.4" y="71.2" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text><line x1="217.2" y1="84" x2="267.6" y2="84" stroke="#2b2b2b" stroke-width="4.1" stroke-linecap="round"/><text x="242.4" y="133.9" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">8</text><text x="301" y="102.6" font-family="${FONT}" font-size="53.4" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text><rect x="334.3" y="31.8" width="170" height="104.4" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
    <circle cx="46" cy="212" r="22" fill="#4a8b23"/>
    <text x="46" y="222" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">b</text>
    <text x="125.2" y="199.2" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text><line x1="100" y1="212" x2="150.5" y2="212" stroke="#2b2b2b" stroke-width="4.1" stroke-linecap="round"/><text x="125.2" y="261.9" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">7</text><text x="183.8" y="230.6" font-family="${FONT}" font-size="53.4" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text><text x="242.4" y="199.2" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text><line x1="217.2" y1="212" x2="267.6" y2="212" stroke="#2b2b2b" stroke-width="4.1" stroke-linecap="round"/><text x="242.4" y="261.9" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text><text x="301" y="230.6" font-family="${FONT}" font-size="53.4" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text><rect x="334.3" y="159.8" width="170" height="104.4" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
    <circle cx="46" cy="340" r="22" fill="#4a8b23"/>
    <text x="46" y="350" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">c</text>
    <text x="125.2" y="327.2" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text><line x1="100" y1="340" x2="150.5" y2="340" stroke="#2b2b2b" stroke-width="4.1" stroke-linecap="round"/><text x="125.2" y="389.9" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">6</text><text x="183.8" y="358.6" font-family="${FONT}" font-size="53.4" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text><text x="260.4" y="327.2" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text><line x1="217.2" y1="340" x2="303.6" y2="340" stroke="#2b2b2b" stroke-width="4.1" stroke-linecap="round"/><text x="260.4" y="389.9" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">10</text><text x="336.9" y="358.6" font-family="${FONT}" font-size="53.4" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text><rect x="370.3" y="287.8" width="170" height="104.4" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
    <circle cx="46" cy="468" r="22" fill="#4a8b23"/>
    <text x="46" y="478" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">d</text>
    <text x="125.2" y="455.2" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text><line x1="100" y1="468" x2="150.5" y2="468" stroke="#2b2b2b" stroke-width="4.1" stroke-linecap="round"/><text x="125.2" y="517.9" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text><text x="183.8" y="486.6" font-family="${FONT}" font-size="53.4" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text><text x="242.4" y="455.2" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text><line x1="217.2" y1="468" x2="267.6" y2="468" stroke="#2b2b2b" stroke-width="4.1" stroke-linecap="round"/><text x="242.4" y="517.9" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">9</text><text x="301" y="486.6" font-family="${FONT}" font-size="53.4" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text><rect x="334.3" y="415.8" width="170" height="104.4" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
  </svg>`,

  CANCEL: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="284.9" y="107.2" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text><line x1="259.6" y1="120" x2="310.1" y2="120" stroke="#2b2b2b" stroke-width="4.1" stroke-linecap="round"/><text x="284.9" y="169.9" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text><text x="343.4" y="138.6" font-family="${FONT}" font-size="53.4" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text><text x="402" y="107.2" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text><line x1="376.8" y1="120" x2="427.2" y2="120" stroke="#2b2b2b" stroke-width="4.1" stroke-linecap="round"/><text x="402" y="169.9" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">6</text><text x="460.6" y="138.6" font-family="${FONT}" font-size="53.4" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text><text x="537.2" y="107.2" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text><line x1="494" y1="120" x2="580.4" y2="120" stroke="#2b2b2b" stroke-width="4.1" stroke-linecap="round"/><text x="537.2" y="169.9" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">24</text>
    <rect x="30" y="220" width="780" height="310" rx="16" fill="#fbf6ee" stroke="#e6d6bd" stroke-width="3"/>
    <text x="270" y="362.4" font-family="${FONT}" font-size="80" font-weight="900" fill="#5b6770" text-anchor="middle">3</text><line x1="210.4" y1="380" x2="329.6" y2="380" stroke="#5b6770" stroke-width="5.7" stroke-linecap="round"/><text x="270" y="448.8" font-family="${FONT}" font-size="80" font-weight="900" fill="#5b6770" text-anchor="middle">24</text>
    <text x="420" y="408" font-family="${FONT}" font-size="80" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="570" y="362.4" font-family="${FONT}" font-size="80" font-weight="900" fill="#2f6b12" text-anchor="middle">1</text><line x1="535.2" y1="380" x2="604.8" y2="380" stroke="#2f6b12" stroke-width="5.7" stroke-linecap="round"/><text x="570" y="448.8" font-family="${FONT}" font-size="80" font-weight="900" fill="#2f6b12" text-anchor="middle">8</text>
    <path d="M 320 290 Q 420 240 520 290" fill="none" stroke="#c25e12" stroke-width="5" stroke-linecap="round"/>
    <path d="M 508 278 L 522 292 L 503 296" fill="none" stroke="#c25e12" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M 320 470 Q 420 520 520 470" fill="none" stroke="#c25e12" stroke-width="5" stroke-linecap="round"/>
    <path d="M 503 464 L 522 468 L 508 482" fill="none" stroke="#c25e12" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="420" y="258" font-family="${FONT}" font-size="36" font-weight="900" fill="#c25e12" text-anchor="middle">÷ 3</text>
    <text x="420" y="520" font-family="${FONT}" font-size="36" font-weight="900" fill="#c25e12" text-anchor="middle">÷ 3</text>
  </svg>`,

  CAKE_LEFT: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <path d="M 300 290 L 300 80 A 210 210 0 0 1 499.7 225.1 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 300 290 L 499.7 225.1 A 210 210 0 0 1 423.4 459.9 Z" fill="#f3d9a4" stroke="#b9824a" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 300 290 L 461.5 243.7 A 168.0 168.0 0 0 1 403.4 422.4 Z" fill="#fbeee0"/>
    <circle cx="409.8" cy="325.7" r="10" fill="#c8442f"/>
    <path d="M 300 290 L 423.4 459.9 A 210 210 0 0 1 176.6 459.9 Z" fill="#f3d9a4" stroke="#b9824a" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 300 290 L 393.9 429.3 A 168.0 168.0 0 0 1 206.1 429.3 Z" fill="#fbeee0"/>
    <circle cx="300" cy="405.5" r="10" fill="#c8442f"/>
    <path d="M 300 290 L 176.6 459.9 A 210 210 0 0 1 100.3 225.1 Z" fill="#f3d9a4" stroke="#b9824a" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 300 290 L 196.6 422.4 A 168.0 168.0 0 0 1 138.5 243.7 Z" fill="#fbeee0"/>
    <circle cx="190.2" cy="325.7" r="10" fill="#c8442f"/>
    <path d="M 300 290 L 100.3 225.1 A 210 210 0 0 1 300 80 Z" fill="#f3d9a4" stroke="#b9824a" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 300 290 L 142.1 232.5 A 168.0 168.0 0 0 1 294.1 122.1 Z" fill="#fbeee0"/>
    <circle cx="232.1" cy="196.6" r="10" fill="#c8442f"/>
    <line x1="388.2" y1="168.6" x2="600" y2="110" stroke="#5b6770" stroke-width="2.5"/>
    <circle cx="388.2" cy="168.6" r="6" fill="#5b6770"/>
    <text x="612" y="102" font-family="${FONT}" font-size="30" font-weight="900" fill="#5b6770" text-anchor="start">Mr Bowen</text>
    <text x="612" y="138" font-family="${FONT}" font-size="30" font-weight="bold" fill="#5b6770" text-anchor="start">ate this</text>
    <text x="680" y="286.8" font-family="${FONT}" font-size="60" font-weight="900" fill="#c25e12" text-anchor="middle">4</text><line x1="653.9" y1="300" x2="706.1" y2="300" stroke="#c25e12" stroke-width="4.3" stroke-linecap="round"/><text x="680" y="351.6" font-family="${FONT}" font-size="60" font-weight="900" fill="#c25e12" text-anchor="middle">5</text>
    <text x="680" y="400" font-family="${FONT}" font-size="36" font-weight="900" fill="#c25e12" text-anchor="middle">left</text>
  </svg>`,

  SMALLER: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <rect x="60" y="70" width="600" height="70" fill="#ffffff"/>
    <rect x="60" y="70" width="600" height="70" fill="#f1f4f6"/>
    <rect x="60" y="70" width="600" height="70" fill="none" stroke="#2b2b2b" stroke-width="4"/>
    <text x="684" y="118" font-family="${FONT}" font-size="44" font-weight="900" fill="#2b2b2b" text-anchor="start">1</text>
    <rect x="60" y="210" width="600" height="70" fill="#ffffff"/>
    <rect x="60" y="210" width="500" height="70" fill="#6cbfd4"/>
    <line x1="160" y1="210" x2="160" y2="280" stroke="#2b2b2b" stroke-width="2.5"/>
    <line x1="260" y1="210" x2="260" y2="280" stroke="#2b2b2b" stroke-width="2.5"/>
    <line x1="360" y1="210" x2="360" y2="280" stroke="#2b2b2b" stroke-width="2.5"/>
    <line x1="460" y1="210" x2="460" y2="280" stroke="#2b2b2b" stroke-width="2.5"/>
    <line x1="560" y1="210" x2="560" y2="280" stroke="#2b2b2b" stroke-width="2.5"/>
    <rect x="60" y="210" width="600" height="70" fill="none" stroke="#2b2b2b" stroke-width="4"/>
    <text x="710" y="236.2" font-family="${FONT}" font-size="40" font-weight="900" fill="#0087a8" text-anchor="middle">5</text><line x1="692.6" y1="245" x2="727.4" y2="245" stroke="#0087a8" stroke-width="3" stroke-linecap="round"/><text x="710" y="279.4" font-family="${FONT}" font-size="40" font-weight="900" fill="#0087a8" text-anchor="middle">6</text>
    <rect x="60" y="370" width="600" height="70" fill="#ffffff"/>
    <rect x="60" y="370" width="375" height="70" fill="#8cc56b"/>
    <line x1="85" y1="370" x2="85" y2="440" stroke="#2b2b2b" stroke-width="2.5"/>
    <line x1="110" y1="370" x2="110" y2="440" stroke="#2b2b2b" stroke-width="2.5"/>
    <line x1="135" y1="370" x2="135" y2="440" stroke="#2b2b2b" stroke-width="2.5"/>
    <line x1="160" y1="370" x2="160" y2="440" stroke="#2b2b2b" stroke-width="2.5"/>
    <line x1="185" y1="370" x2="185" y2="440" stroke="#2b2b2b" stroke-width="2.5"/>
    <line x1="210" y1="370" x2="210" y2="440" stroke="#2b2b2b" stroke-width="2.5"/>
    <line x1="235" y1="370" x2="235" y2="440" stroke="#2b2b2b" stroke-width="2.5"/>
    <line x1="260" y1="370" x2="260" y2="440" stroke="#2b2b2b" stroke-width="2.5"/>
    <line x1="285" y1="370" x2="285" y2="440" stroke="#2b2b2b" stroke-width="2.5"/>
    <line x1="310" y1="370" x2="310" y2="440" stroke="#2b2b2b" stroke-width="2.5"/>
    <line x1="335" y1="370" x2="335" y2="440" stroke="#2b2b2b" stroke-width="2.5"/>
    <line x1="360" y1="370" x2="360" y2="440" stroke="#2b2b2b" stroke-width="2.5"/>
    <line x1="385" y1="370" x2="385" y2="440" stroke="#2b2b2b" stroke-width="2.5"/>
    <line x1="410" y1="370" x2="410" y2="440" stroke="#2b2b2b" stroke-width="2.5"/>
    <line x1="435" y1="370" x2="435" y2="440" stroke="#2b2b2b" stroke-width="2.5"/>
    <line x1="460" y1="370" x2="460" y2="440" stroke="#2b2b2b" stroke-width="2.5"/>
    <line x1="485" y1="370" x2="485" y2="440" stroke="#2b2b2b" stroke-width="2.5"/>
    <line x1="510" y1="370" x2="510" y2="440" stroke="#2b2b2b" stroke-width="2.5"/>
    <line x1="535" y1="370" x2="535" y2="440" stroke="#2b2b2b" stroke-width="2.5"/>
    <line x1="560" y1="370" x2="560" y2="440" stroke="#2b2b2b" stroke-width="2.5"/>
    <line x1="585" y1="370" x2="585" y2="440" stroke="#2b2b2b" stroke-width="2.5"/>
    <line x1="610" y1="370" x2="610" y2="440" stroke="#2b2b2b" stroke-width="2.5"/>
    <line x1="635" y1="370" x2="635" y2="440" stroke="#2b2b2b" stroke-width="2.5"/>
    <rect x="60" y="370" width="600" height="70" fill="none" stroke="#2b2b2b" stroke-width="4"/>
    <text x="710" y="396.2" font-family="${FONT}" font-size="40" font-weight="900" fill="#2f6b12" text-anchor="middle">5</text><line x1="692.6" y1="405" x2="727.4" y2="405" stroke="#2f6b12" stroke-width="3" stroke-linecap="round"/><text x="710" y="439.4" font-family="${FONT}" font-size="40" font-weight="900" fill="#2f6b12" text-anchor="middle">8</text>
    <text x="60" y="170" font-family="${FONT}" font-size="28" font-weight="bold" fill="#0087a8" text-anchor="start">Take 5/6 of the bar</text>
    <text x="60" y="330" font-family="${FONT}" font-size="28" font-weight="bold" fill="#2f6b12" text-anchor="start">Take 3/4 of that</text>
    <line x1="435" y1="470" x2="560" y2="470" stroke="#c25e12" stroke-width="5" stroke-linecap="round"/>
    <text x="439" y="514" font-family="${FONT}" font-size="32" font-weight="900" fill="#c25e12" text-anchor="start">smaller</text>
  </svg>`,

  AREA_DRAW: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <rect x="160" y="100" width="400" height="400" fill="#ffffff"/>
    <rect x="160" y="100" width="320" height="266.7" fill="#8cc56b"/>
    <line x1="240" y1="100" x2="240" y2="500" stroke="#5b6770" stroke-width="2" stroke-dasharray="6 5"/>
    <line x1="320" y1="100" x2="320" y2="500" stroke="#5b6770" stroke-width="2" stroke-dasharray="6 5"/>
    <line x1="400" y1="100" x2="400" y2="500" stroke="#5b6770" stroke-width="2" stroke-dasharray="6 5"/>
    <line x1="480" y1="100" x2="480" y2="500" stroke="#5b6770" stroke-width="2" stroke-dasharray="6 5"/>
    <line x1="160" y1="233.3" x2="560" y2="233.3" stroke="#5b6770" stroke-width="2" stroke-dasharray="6 5"/>
    <line x1="160" y1="366.7" x2="560" y2="366.7" stroke="#5b6770" stroke-width="2" stroke-dasharray="6 5"/>
    <rect x="160" y="100" width="320" height="266.7" fill="none" stroke="#2f6b12" stroke-width="6"/>
    <rect x="160" y="100" width="400" height="400" fill="none" stroke="#2b2b2b" stroke-width="4"/>
    <text x="360" y="546" font-family="${FONT}" font-size="32" font-weight="900" fill="#2b2b2b" text-anchor="middle">1 m</text>
    <text x="580" y="312" font-family="${FONT}" font-size="32" font-weight="900" fill="#2b2b2b" text-anchor="start">1 m</text>
    <line x1="160" y1="78" x2="480" y2="78" stroke="#c25e12" stroke-width="3.5"/>
    <line x1="160" y1="68" x2="160" y2="88" stroke="#c25e12" stroke-width="3.5"/>
    <line x1="480" y1="68" x2="480" y2="88" stroke="#c25e12" stroke-width="3.5"/>
    <text x="302" y="28.5" font-family="${FONT}" font-size="34" font-weight="900" fill="#c25e12" text-anchor="middle">4</text><line x1="287.2" y1="36" x2="316.8" y2="36" stroke="#c25e12" stroke-width="3" stroke-linecap="round"/><text x="302" y="65.2" font-family="${FONT}" font-size="34" font-weight="900" fill="#c25e12" text-anchor="middle">5</text>
    <text x="326" y="54" font-family="${FONT}" font-size="32" font-weight="900" fill="#c25e12" text-anchor="start">m</text>
    <line x1="136" y1="100" x2="136" y2="366.7" stroke="#c25e12" stroke-width="3.5"/>
    <line x1="126" y1="100" x2="146" y2="100" stroke="#c25e12" stroke-width="3.5"/>
    <line x1="126" y1="366.7" x2="146" y2="366.7" stroke="#c25e12" stroke-width="3.5"/>
    <text x="60" y="225.9" font-family="${FONT}" font-size="34" font-weight="900" fill="#c25e12" text-anchor="middle">2</text><line x1="45.2" y1="233.3" x2="74.8" y2="233.3" stroke="#c25e12" stroke-width="3" stroke-linecap="round"/><text x="60" y="262.6" font-family="${FONT}" font-size="34" font-weight="900" fill="#c25e12" text-anchor="middle">3</text>
    <text x="84" y="245.3" font-family="${FONT}" font-size="32" font-weight="900" fill="#c25e12" text-anchor="start">m</text>
    <text x="320" y="229.3" font-family="${FONT}" font-size="34" font-weight="900" fill="#2f6b12" text-anchor="middle">8 of 15</text>
    <text x="320" y="269.3" font-family="${FONT}" font-size="30" font-weight="bold" fill="#2f6b12" text-anchor="middle">pieces</text>
  </svg>`,

  BOOK_WORDS: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <rect x="24" y="40" width="792" height="112" rx="12" fill="#fdf6ee" stroke="#e6d6bd" stroke-width="2"/>
    <text x="48" y="90" font-family="${FONT}" font-size="36" font-weight="900" fill="#c25e12" text-anchor="start">of</text>
    <text x="48" y="134" font-family="${FONT}" font-size="30" font-weight="bold" fill="#2b2b2b" text-anchor="start">means ×</text>
    <rect x="24" y="168" width="792" height="112" rx="12" fill="#ffffff" stroke="#e6d6bd" stroke-width="2"/>
    <text x="48" y="218" font-family="${FONT}" font-size="36" font-weight="900" fill="#c25e12" text-anchor="start">not</text>
    <text x="48" y="262" font-family="${FONT}" font-size="30" font-weight="bold" fill="#2b2b2b" text-anchor="start">means 1 − the fraction</text>
    <rect x="24" y="296" width="792" height="112" rx="12" fill="#fdf6ee" stroke="#e6d6bd" stroke-width="2"/>
    <text x="48" y="346" font-family="${FONT}" font-size="36" font-weight="900" fill="#c25e12" text-anchor="start">the rest</text>
    <text x="48" y="390" font-family="${FONT}" font-size="30" font-weight="bold" fill="#2b2b2b" text-anchor="start">means what is left</text>
    <rect x="24" y="424" width="792" height="112" rx="12" fill="#ffffff" stroke="#e6d6bd" stroke-width="2"/>
    <text x="48" y="474" font-family="${FONT}" font-size="36" font-weight="900" fill="#c25e12" text-anchor="start">in its simplest form</text>
    <text x="48" y="518" font-family="${FONT}" font-size="30" font-weight="bold" fill="#2b2b2b" text-anchor="start">means cancel</text>
  </svg>`,

  PATTERN: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <circle cx="44" cy="80" r="20" fill="#1a5fa8"/>
    <text x="44" y="90" font-family="${FONT}" font-size="26" font-weight="900" fill="#ffffff" text-anchor="middle">1</text>
    <text x="105.8" y="69" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text><line x1="84" y1="80" x2="127.5" y2="80" stroke="#2b2b2b" stroke-width="3.6" stroke-linecap="round"/><text x="105.8" y="123" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text><text x="156.2" y="96" font-family="${FONT}" font-size="46" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text><text x="206.8" y="69" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text><line x1="185" y1="80" x2="228.5" y2="80" stroke="#2b2b2b" stroke-width="3.6" stroke-linecap="round"/><text x="206.8" y="123" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text><text x="257.2" y="96" font-family="${FONT}" font-size="46" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="292" y="30" width="120" height="100" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
    <circle cx="44" cy="206" r="20" fill="#1a5fa8"/>
    <text x="44" y="216" font-family="${FONT}" font-size="26" font-weight="900" fill="#ffffff" text-anchor="middle">2</text>
    <text x="105.8" y="195" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text><line x1="84" y1="206" x2="127.5" y2="206" stroke="#2b2b2b" stroke-width="3.6" stroke-linecap="round"/><text x="105.8" y="249" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text><text x="156.2" y="222" font-family="${FONT}" font-size="46" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text><text x="206.8" y="195" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text><line x1="185" y1="206" x2="228.5" y2="206" stroke="#2b2b2b" stroke-width="3.6" stroke-linecap="round"/><text x="206.8" y="249" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text><text x="257.2" y="222" font-family="${FONT}" font-size="46" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text><text x="307.8" y="195" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text><line x1="286" y1="206" x2="329.5" y2="206" stroke="#2b2b2b" stroke-width="3.6" stroke-linecap="round"/><text x="307.8" y="249" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text><text x="358.2" y="222" font-family="${FONT}" font-size="46" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="393" y="156" width="120" height="100" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
    <circle cx="44" cy="332" r="20" fill="#1a5fa8"/>
    <text x="44" y="342" font-family="${FONT}" font-size="26" font-weight="900" fill="#ffffff" text-anchor="middle">3</text>
    <text x="105.8" y="321" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text><line x1="84" y1="332" x2="127.5" y2="332" stroke="#2b2b2b" stroke-width="3.6" stroke-linecap="round"/><text x="105.8" y="375" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text><text x="156.2" y="348" font-family="${FONT}" font-size="46" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text><text x="206.8" y="321" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text><line x1="185" y1="332" x2="228.5" y2="332" stroke="#2b2b2b" stroke-width="3.6" stroke-linecap="round"/><text x="206.8" y="375" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text><text x="257.2" y="348" font-family="${FONT}" font-size="46" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text><text x="307.8" y="321" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text><line x1="286" y1="332" x2="329.5" y2="332" stroke="#2b2b2b" stroke-width="3.6" stroke-linecap="round"/><text x="307.8" y="375" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text><text x="358.2" y="348" font-family="${FONT}" font-size="46" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text><text x="408.8" y="321" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text><line x1="387" y1="332" x2="430.5" y2="332" stroke="#2b2b2b" stroke-width="3.6" stroke-linecap="round"/><text x="408.8" y="375" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">6</text><text x="459.2" y="348" font-family="${FONT}" font-size="46" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="494" y="282" width="120" height="100" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
    <circle cx="44" cy="458" r="20" fill="#c25e12"/>
    <text x="44" y="468" font-family="${FONT}" font-size="26" font-weight="900" fill="#ffffff" text-anchor="middle">4</text>
    <text x="105.8" y="447" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text><line x1="84" y1="458" x2="127.5" y2="458" stroke="#2b2b2b" stroke-width="3.6" stroke-linecap="round"/><text x="105.8" y="501" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text><text x="156.2" y="474" font-family="${FONT}" font-size="46" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text><text x="206.8" y="447" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text><line x1="185" y1="458" x2="228.5" y2="458" stroke="#2b2b2b" stroke-width="3.6" stroke-linecap="round"/><text x="206.8" y="501" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text><text x="257.2" y="474" font-family="${FONT}" font-size="46" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text><text x="286" y="474" font-family="${FONT}" font-size="45" font-weight="900" fill="#2b2b2b" text-anchor="start">…</text><text x="342.8" y="474" font-family="${FONT}" font-size="46" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text><text x="408.8" y="447" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">9</text><line x1="371.5" y1="458" x2="446" y2="458" stroke="#2b2b2b" stroke-width="3.6" stroke-linecap="round"/><text x="408.8" y="501" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">10</text><text x="474.8" y="474" font-family="${FONT}" font-size="46" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="509.5" y="408" width="120" height="100" rx="10" fill="#fff4e8" stroke="#c25e12" stroke-width="3" stroke-dasharray="10 7"/>
  </svg>`,

  CROSS_RULE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <line x1="198.6" y1="179.7" x2="341.4" y2="233.6" stroke="#c25e12" stroke-width="4.5" stroke-dasharray="11 8" stroke-linecap="round"/>
    <text x="150" y="191.5" font-family="${FONT}" font-size="84" font-weight="900" fill="#9aa5b1" text-anchor="middle">2</text><line x1="113.5" y1="210" x2="186.5" y2="210" stroke="#2b2b2b" stroke-width="6" stroke-linecap="round"/><text x="150" y="282.2" font-family="${FONT}" font-size="84" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <line x1="116" y1="195.3" x2="184" y2="127.3" stroke="#c25e12" stroke-width="6" stroke-linecap="round"/>
    <text x="182" y="115.3" font-family="${FONT}" font-size="52" font-weight="900" fill="#c25e12" text-anchor="start">1</text>
    <text x="270" y="237" font-family="${FONT}" font-size="76" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text>
    <text x="390" y="191.5" font-family="${FONT}" font-size="84" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text><line x1="353.5" y1="210" x2="426.5" y2="210" stroke="#2b2b2b" stroke-width="6" stroke-linecap="round"/><text x="390" y="282.2" font-family="${FONT}" font-size="84" font-weight="900" fill="#9aa5b1" text-anchor="middle">2</text>
    <line x1="356" y1="286" x2="424" y2="218" stroke="#c25e12" stroke-width="6" stroke-linecap="round"/>
    <text x="422" y="344" font-family="${FONT}" font-size="52" font-weight="900" fill="#c25e12" text-anchor="start">1</text>
    <text x="510" y="237" font-family="${FONT}" font-size="76" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="578" y="98" width="124" height="214" rx="16" fill="#e4f1da" stroke="#2f6b12" stroke-width="4"/>
    <text x="640" y="191.5" font-family="${FONT}" font-size="84" font-weight="900" fill="#2f6b12" text-anchor="middle">1</text><line x1="603.5" y1="210" x2="676.5" y2="210" stroke="#2f6b12" stroke-width="6" stroke-linecap="round"/><text x="640" y="282.2" font-family="${FONT}" font-size="84" font-weight="900" fill="#2f6b12" text-anchor="middle">3</text>
    <rect x="30" y="396" width="780" height="146" rx="16" fill="#fbf6ee" stroke="#e6d6bd" stroke-width="3"/>
    <text x="56" y="436" font-family="${FONT}" font-size="28" font-weight="bold" fill="#5b6770" text-anchor="start">the long way</text>
    <text x="190" y="475.9" font-family="${FONT}" font-size="46" font-weight="900" fill="#5b6770" text-anchor="middle">2</text><line x1="170" y1="486" x2="210" y2="486" stroke="#5b6770" stroke-width="3.3" stroke-linecap="round"/><text x="190" y="525.6" font-family="${FONT}" font-size="46" font-weight="900" fill="#5b6770" text-anchor="middle">3</text>
    <text x="252" y="501" font-family="${FONT}" font-size="42" font-weight="900" fill="#5b6770" text-anchor="middle">×</text>
    <text x="314" y="475.9" font-family="${FONT}" font-size="46" font-weight="900" fill="#5b6770" text-anchor="middle">1</text><line x1="294" y1="486" x2="334" y2="486" stroke="#5b6770" stroke-width="3.3" stroke-linecap="round"/><text x="314" y="525.6" font-family="${FONT}" font-size="46" font-weight="900" fill="#5b6770" text-anchor="middle">2</text>
    <text x="376" y="501" font-family="${FONT}" font-size="42" font-weight="900" fill="#5b6770" text-anchor="middle">=</text>
    <text x="438" y="475.9" font-family="${FONT}" font-size="46" font-weight="900" fill="#5b6770" text-anchor="middle">2</text><line x1="418" y1="486" x2="458" y2="486" stroke="#5b6770" stroke-width="3.3" stroke-linecap="round"/><text x="438" y="525.6" font-family="${FONT}" font-size="46" font-weight="900" fill="#5b6770" text-anchor="middle">6</text>
    <text x="500" y="501" font-family="${FONT}" font-size="42" font-weight="900" fill="#5b6770" text-anchor="middle">=</text>
    <text x="562" y="475.9" font-family="${FONT}" font-size="46" font-weight="900" fill="#2f6b12" text-anchor="middle">1</text><line x1="542" y1="486" x2="582" y2="486" stroke="#2f6b12" stroke-width="3.3" stroke-linecap="round"/><text x="562" y="525.6" font-family="${FONT}" font-size="46" font-weight="900" fill="#2f6b12" text-anchor="middle">3</text>
    <text x="612" y="501" font-family="${FONT}" font-size="32" font-weight="900" fill="#c25e12" text-anchor="start">÷ 2</text>
  </svg>`,

  SUMS_C: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <circle cx="46" cy="84" r="22" fill="#c25e12"/>
    <text x="46" y="94" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">a</text>
    <text x="125.2" y="71.2" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text><line x1="100" y1="84" x2="150.5" y2="84" stroke="#2b2b2b" stroke-width="4.1" stroke-linecap="round"/><text x="125.2" y="133.9" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">6</text><text x="183.8" y="102.6" font-family="${FONT}" font-size="53.4" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text><text x="242.4" y="71.2" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text><line x1="217.2" y1="84" x2="267.6" y2="84" stroke="#2b2b2b" stroke-width="4.1" stroke-linecap="round"/><text x="242.4" y="133.9" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text><text x="301" y="102.6" font-family="${FONT}" font-size="53.4" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text><rect x="334.4" y="31.8" width="170" height="104.4" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
    <circle cx="46" cy="212" r="22" fill="#c25e12"/>
    <text x="46" y="222" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">b</text>
    <text x="125.2" y="199.2" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text><line x1="100" y1="212" x2="150.5" y2="212" stroke="#2b2b2b" stroke-width="4.1" stroke-linecap="round"/><text x="125.2" y="261.9" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">9</text><text x="183.8" y="230.6" font-family="${FONT}" font-size="53.4" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text><text x="260.4" y="199.2" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">9</text><line x1="217.2" y1="212" x2="303.6" y2="212" stroke="#2b2b2b" stroke-width="4.1" stroke-linecap="round"/><text x="260.4" y="261.9" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">11</text><text x="337" y="230.6" font-family="${FONT}" font-size="53.4" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text><rect x="370.4" y="159.8" width="170" height="104.4" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
    <circle cx="46" cy="340" r="22" fill="#c25e12"/>
    <text x="46" y="350" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">c</text>
    <text x="143.2" y="327.2" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">6</text><line x1="100" y1="340" x2="186.4" y2="340" stroke="#2b2b2b" stroke-width="4.1" stroke-linecap="round"/><text x="143.2" y="389.9" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">11</text><text x="219.7" y="358.6" font-family="${FONT}" font-size="53.4" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text><text x="278.4" y="327.2" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text><line x1="253.1" y1="340" x2="303.6" y2="340" stroke="#2b2b2b" stroke-width="4.1" stroke-linecap="round"/><text x="278.4" y="389.9" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">6</text><text x="337" y="358.6" font-family="${FONT}" font-size="53.4" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text><rect x="370.4" y="287.8" width="170" height="104.4" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
    <circle cx="46" cy="468" r="22" fill="#c25e12"/>
    <text x="46" y="478" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">d</text>
    <text x="125.2" y="455.2" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text><line x1="100" y1="468" x2="150.5" y2="468" stroke="#2b2b2b" stroke-width="4.1" stroke-linecap="round"/><text x="125.2" y="517.9" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">8</text><text x="183.8" y="486.6" font-family="${FONT}" font-size="53.4" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text><text x="242.4" y="455.2" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">8</text><line x1="217.2" y1="468" x2="267.6" y2="468" stroke="#2b2b2b" stroke-width="4.1" stroke-linecap="round"/><text x="242.4" y="517.9" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">9</text><text x="301" y="486.6" font-family="${FONT}" font-size="53.4" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text><rect x="334.4" y="415.8" width="170" height="104.4" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
  </svg>`,

  ANS_NO: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    <rect x="0" y="0" width="720" height="320" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="718.5" height="318.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <g transform="translate(192 76) scale(-7 7)" fill="none" stroke="#1a5fa8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></g>
    <text x="470" y="206" font-family="${FONT}" font-size="130" font-weight="900" fill="#1a5fa8" text-anchor="middle">No</text>
  </svg>`,

  ANS_YES: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    <rect x="0" y="0" width="720" height="320" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="718.5" height="318.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <g transform="translate(130 76) scale(7)" fill="none" stroke="#c25e12" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></g>
    <text x="470" y="206" font-family="${FONT}" font-size="130" font-weight="900" fill="#c25e12" text-anchor="middle">Yes</text>
  </svg>`,

}
