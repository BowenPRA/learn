// content/y7-math/U08_1/diagrams.js
// Teaching diagrams for 8.1 Identifying the symmetry of 2D shapes.
//
// House rules (docs/LESSON-PLAYBOOK.md §5): every diagram opens with a white
// plate; every <text> is written out literally, so svg-audit measures it;
// `split` diagrams are 840 x 560. Light teal is a shape, orange dashes are a
// line of symmetry or a folded copy, grey is a shape on the page under
// tracing paper (the widgets use the same colours).
//
//   PIC_LINE / PIC_TURN / PIC_ORDER   the three goals on "Today you will…"
//   KEY_LINE        a house shape, its line of symmetry, the halves
//   DIRECTIONS      T (vertical), E (horizontal), square (diagonal)
//   RECT_ASK        the rectangle, before Mirror Lines (no lines drawn)
//   VOTE_A / VOTE_B parallelogram + a diagonal / kite + its vertical line
//   PARA_FOLD       the parallelogram folded on that diagonal: no fit
//   SHAPES4         a arrow, b rhombus, c equilateral triangle, d right-angled
//                   triangle: lines (slide 9), then order (slide 13)
//   PIZZA           a 8 equal slices, b one slice eaten
//
// Written by a generator in the build session's scratchpad (gen.py); edit
// the numbers here directly.

const FONT = "Inter, 'Segoe UI', system-ui, sans-serif"

export const DIAGRAMS = {
  PIC_LINE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    <rect x="0" y="0" width="480" height="300" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="478.5" height="298.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <polygon points="240.0,39.5 345.0,128.8 345.0,260.0 135.0,260.0 135.0,128.8" fill="#bfe3ee" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"/>
    <line x1="240.0" y1="20.0" x2="240.0" y2="285.0" stroke="#c25e12" stroke-width="5" stroke-dasharray="14 9" stroke-linecap="round"/>
  </svg>`,

  PIC_TURN: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    <rect x="0" y="0" width="480" height="300" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="478.5" height="298.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <polygon points="100.0,82.0 340.0,82.0 340.0,218.0 100.0,218.0" fill="#c9d1d6" stroke="#5b6770" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="100.0,82.0 340.0,82.0 340.0,218.0 100.0,218.0" fill="none" stroke="#1a5fa8" stroke-width="5" stroke-linejoin="round" transform="rotate(25 220 150)"/>
    <circle cx="220" cy="150" r="8" fill="#2b2b2b"/>
    <path d="M 360 70 A 150 150 0 0 1 400 200" fill="none" stroke="#c25e12" stroke-width="7" stroke-linecap="round"/><path d="M 384 190 L 401 214 L 416 186" fill="none" stroke="#c25e12" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  PIC_ORDER: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    <rect x="0" y="0" width="480" height="300" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="478.5" height="298.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <circle cx="240" cy="150" r="118" fill="none" stroke="#cfd8dc" stroke-width="6"/>
    <polygon points="182.0,92.0 298.0,92.0 298.0,208.0 182.0,208.0" fill="#c9d1d6" stroke="#5b6770" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="358.0" cy="150.0" r="16" fill="#2f6b12"/><circle cx="240.0" cy="268.0" r="16" fill="#2f6b12"/><circle cx="122.0" cy="150.0" r="16" fill="#2f6b12"/><circle cx="240.0" cy="32.0" r="16" fill="#2f6b12"/>
  </svg>`,

  KEY_LINE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <polygon points="330.0,91.0 330.0,490.0 140.0,490.0 140.0,252.5" fill="#bfe3ee" stroke="none" stroke-width="0" stroke-linejoin="round"/>
    <polygon points="330.0,91.0 520.0,252.5 520.0,490.0 140.0,490.0 140.0,252.5" fill="none" stroke="#2b2b2b" stroke-width="6" stroke-linejoin="round"/>
    <line x1="330.0" y1="40.0" x2="330.0" y2="520.0" stroke="#c25e12" stroke-width="7" stroke-dasharray="14 9" stroke-linecap="round"/>
    <line x1="560" y1="140" x2="345" y2="140" stroke="#c25e12" stroke-width="4"/><circle cx="340" cy="140" r="7" fill="#c25e12"/>
    <text x="570" y="132" font-family="${FONT}" font-size="40" font-weight="900" fill="#c25e12" text-anchor="start">line of</text>
    <text x="570" y="180" font-family="${FONT}" font-size="40" font-weight="900" fill="#c25e12" text-anchor="start">symmetry</text>
  </svg>`,

  DIRECTIONS: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <polygon points="59.2,155.0 220.8,155.0 220.8,196.8 160.9,196.8 160.9,345.0 119.1,345.0 119.1,196.8 59.2,196.8" fill="#bfe3ee" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"/>
    <line x1="140.0" y1="120.0" x2="140.0" y2="380.0" stroke="#c25e12" stroke-width="5" stroke-dasharray="14 9" stroke-linecap="round"/>
    <polygon points="358.2,155.0 481.8,155.0 481.8,193.0 399.1,193.0 399.1,231.0 462.8,231.0 462.8,269.0 399.1,269.0 399.1,307.0 481.8,307.0 481.8,345.0 358.2,345.0" fill="#bfe3ee" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"/>
    <line x1="320.0" y1="250.0" x2="520.0" y2="250.0" stroke="#c25e12" stroke-width="5" stroke-dasharray="14 9" stroke-linecap="round"/>
    <polygon points="615.0,165.0 785.0,165.0 785.0,335.0 615.0,335.0" fill="#bfe3ee" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"/>
    <line x1="590.0" y1="360.0" x2="810.0" y2="140.0" stroke="#c25e12" stroke-width="5" stroke-dasharray="14 9" stroke-linecap="round"/>
    <text x="140" y="470" font-family="${FONT}" font-size="40" font-weight="900" fill="#c25e12" text-anchor="middle">vertical</text>
    <text x="420" y="470" font-family="${FONT}" font-size="40" font-weight="900" fill="#c25e12" text-anchor="middle">horizontal</text>
    <text x="700" y="470" font-family="${FONT}" font-size="40" font-weight="900" fill="#c25e12" text-anchor="middle">diagonal</text>
  </svg>`,

  RECT_ASK: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <polygon points="165.0,135.5 675.0,135.5 675.0,424.5 165.0,424.5" fill="#bfe3ee" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"/>
  </svg>`,

  VOTE_A: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    <rect x="0" y="0" width="720" height="320" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="718.5" height="318.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <polygon points="234.0,70.0 546.0,70.0 486.0,250.0 174.0,250.0" fill="#bfe3ee" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"/>
    <line x1="174.0" y1="250.0" x2="546.0" y2="70.0" stroke="#c25e12" stroke-width="5" stroke-dasharray="14 9" stroke-linecap="round"/>
  </svg>`,

  VOTE_B: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    <rect x="0" y="0" width="720" height="320" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="718.5" height="318.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <polygon points="360.0,22.5 453.8,116.2 360.0,297.5 266.2,116.2" fill="#bfe3ee" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"/>
    <line x1="360.0" y1="10.0" x2="360.0" y2="310.0" stroke="#c25e12" stroke-width="5" stroke-dasharray="14 9" stroke-linecap="round"/>
  </svg>`,

  PARA_FOLD: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <polygon points="262.5,157.5 652.5,157.5 577.5,382.5 187.5,382.5" fill="#bfe3ee" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="410.5,463.3 652.5,157.5 429.5,76.7 187.5,382.5" fill="#c25e12" stroke="#c25e12" stroke-width="4" stroke-linejoin="round" fill-opacity="0.2" stroke-dasharray="12 8"/>
    <line x1="152.6" y1="399.4" x2="687.4" y2="140.6" stroke="#c8102e" stroke-width="5" stroke-dasharray="14 9" stroke-linecap="round"/>
    <text x="420" y="535" font-family="${FONT}" font-size="30" font-weight="800" fill="#c25e12" text-anchor="middle">Folded copy: orange</text>
  </svg>`,

  SHAPES4: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <polygon points="77.0,119.6 243.2,119.6 243.2,74.0 343.0,150.0 243.2,226.0 243.2,180.4 77.0,180.4" fill="#bfe3ee" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"/>
    <text x="25" y="60" font-family="${FONT}" font-size="40" font-weight="900" fill="#5b6770" text-anchor="start">a</text>
    <polygon points="630.0,34.5 703.5,150.0 630.0,265.5 556.5,150.0" fill="#bfe3ee" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"/>
    <text x="445" y="60" font-family="${FONT}" font-size="40" font-weight="900" fill="#5b6770" text-anchor="start">b</text>
    <polygon points="210.0,284.0 319.1,473.0 100.9,473.0" fill="#bfe3ee" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"/>
    <text x="25" y="320" font-family="${FONT}" font-size="40" font-weight="900" fill="#5b6770" text-anchor="start">c</text>
    <polygon points="525.0,488.8 745.5,488.8 525.0,331.2" fill="#bfe3ee" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"/>
    <text x="445" y="320" font-family="${FONT}" font-size="40" font-weight="900" fill="#5b6770" text-anchor="start">d</text>
    <line x1="420" y1="30" x2="420" y2="530" stroke="#e2e8f0" stroke-width="3"/><line x1="30" y1="280" x2="810" y2="280" stroke="#e2e8f0" stroke-width="3"/>
  </svg>`,

  PIZZA: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <path d="M 215 265 L 215.0 95.0 A 170 170 0 0 1 335.2 144.8 Z" fill="#ffd66e" stroke="#d9963f" stroke-width="7" stroke-linejoin="round"/>
    <path d="M 215 265 L 335.2 144.8 A 170 170 0 0 1 385.0 265.0 Z" fill="#ffd66e" stroke="#d9963f" stroke-width="7" stroke-linejoin="round"/>
    <path d="M 215 265 L 385.0 265.0 A 170 170 0 0 1 335.2 385.2 Z" fill="#ffd66e" stroke="#d9963f" stroke-width="7" stroke-linejoin="round"/>
    <path d="M 215 265 L 335.2 385.2 A 170 170 0 0 1 215.0 435.0 Z" fill="#ffd66e" stroke="#d9963f" stroke-width="7" stroke-linejoin="round"/>
    <path d="M 215 265 L 215.0 435.0 A 170 170 0 0 1 94.8 385.2 Z" fill="#ffd66e" stroke="#d9963f" stroke-width="7" stroke-linejoin="round"/>
    <path d="M 215 265 L 94.8 385.2 A 170 170 0 0 1 45.0 265.0 Z" fill="#ffd66e" stroke="#d9963f" stroke-width="7" stroke-linejoin="round"/>
    <path d="M 215 265 L 45.0 265.0 A 170 170 0 0 1 94.8 144.8 Z" fill="#ffd66e" stroke="#d9963f" stroke-width="7" stroke-linejoin="round"/>
    <path d="M 215 265 L 94.8 144.8 A 170 170 0 0 1 215.0 95.0 Z" fill="#ffd66e" stroke="#d9963f" stroke-width="7" stroke-linejoin="round"/>
    <path d="M 625 265 L 625.0 95.0 A 170 170 0 0 1 745.2 144.8 Z" fill="#ffd66e" stroke="#d9963f" stroke-width="7" stroke-linejoin="round"/>
    <path d="M 625 265 L 795.0 265.0 A 170 170 0 0 1 745.2 385.2 Z" fill="#ffd66e" stroke="#d9963f" stroke-width="7" stroke-linejoin="round"/>
    <path d="M 625 265 L 745.2 385.2 A 170 170 0 0 1 625.0 435.0 Z" fill="#ffd66e" stroke="#d9963f" stroke-width="7" stroke-linejoin="round"/>
    <path d="M 625 265 L 625.0 435.0 A 170 170 0 0 1 504.8 385.2 Z" fill="#ffd66e" stroke="#d9963f" stroke-width="7" stroke-linejoin="round"/>
    <path d="M 625 265 L 504.8 385.2 A 170 170 0 0 1 455.0 265.0 Z" fill="#ffd66e" stroke="#d9963f" stroke-width="7" stroke-linejoin="round"/>
    <path d="M 625 265 L 455.0 265.0 A 170 170 0 0 1 504.8 144.8 Z" fill="#ffd66e" stroke="#d9963f" stroke-width="7" stroke-linejoin="round"/>
    <path d="M 625 265 L 504.8 144.8 A 170 170 0 0 1 625.0 95.0 Z" fill="#ffd66e" stroke="#d9963f" stroke-width="7" stroke-linejoin="round"/>
    <text x="215" y="520" font-family="${FONT}" font-size="44" font-weight="900" fill="#5b6770" text-anchor="middle">a</text>
    <text x="625" y="520" font-family="${FONT}" font-size="44" font-weight="900" fill="#5b6770" text-anchor="middle">b</text>
  </svg>`,

}
