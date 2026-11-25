// content/y7-math/U07_2/diagrams.js
// Teaching diagrams for 7.2 Adding mixed numbers.
//
// House rules (docs/LESSON-PLAYBOOK.md §5):
//  · every diagram opens with a white plate, so it reads on a light OR dark slide;
//  · every <text> is written out literally, so svg-audit measures all of them;
//  · no <tspan>: two colours in one line are two <text> elements;
//  · `split` diagrams are about 840 wide; `showcase` diagrams are 1120×440.
//
// The picture language of 7.1, so the class never has to translate: a pizza is
// one whole, its filled slices are pizza and its empty ones dashed; the first
// number's slices have a red topping and the second's a green one; a BAR is one
// whole cut into equal parts; fractions are written stacked. Whole numbers sit
// in blue-grey boxes and fractions in orange ones, as in the Workbook's split
// diagrams. Orange lines are new cuts; green is the answer.
//
//   PIC_SPLIT / PIC_NEWWHOLE / PIC_SAMEBOTTOM   the three goals on "Today you will…"
//   SPLIT_METHOD     1 1/5 + 3 2/5 = 4 3/5 in the Workbook's split boxes
//   ESTIMATE         2 1/8 + 3 3/8: 2 + 3 = 5, both less than a half: between 5 and 6
//   PLAIN_SUMS / CARRY_SUMS / DIFF_SUMS   the three whiteboard slides, no words
//   SIMPLEST         6/10 = 3/5 on bars (÷ 2 top and bottom); 2 6/10 = 2 3/5
//   MORE_THAN_ONE    4/5 + 4/5 = 8/5: one whole pizza and 3/5 = 1 3/5
//   STARTER_PIZZAS   the starter: 1 3/4 and 2 3/4 pizzas, = ?
//   ANS_446 / ANS_513  vote 1 (3 2/3 + 1 2/3) — A 4 4/6, B 5 1/3
//   THIRDS_WORKING   its answer, worked big: 4, then 4/3 = 1 1/3, then 5 1/3
//   ANS_26 / ANS_34    vote 2 (1/2 + 1/4) — A 2/6, B 3/4
//   SAME_BOTTOM      1/2 = 2/4 (an orange cut), + 1/4 = 3/4, on bars of the same size pieces
//   BOOK_WORDS       the Workbook's question words and what they ask for
//   DRAW_THIS        5 3/5 + 2 4/5 in the split boxes: 7 and 7/5 = 1 2/5, so 8 2/5
//   FENCE            the cat's triangle garden: 2 1/3 m, 2 1/3 m and 1 2/3 m
//
// Written by a generator that computes the coordinates; edit the numbers here
// directly if you need to.

const FONT = "Inter, 'Segoe UI', system-ui, sans-serif"

export const DIAGRAMS = {
  PIC_SPLIT: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    <rect x="0" y="0" width="480" height="300" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="478.5" height="298.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <path d="M 180 80 L 180 28 A 52 52 0 0 1 232 80 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 180 80 L 180.8 36.3 A 43.7 43.7 0 0 1 223.7 79.2 Z" fill="#ffd66e"/>
    <circle cx="200.2" cy="59.8" r="5.7" fill="#c8442f"/>
    <path d="M 180 80 L 232 80 A 52 52 0 0 1 180 132 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 180 80 L 223.7 80.8 A 43.7 43.7 0 0 1 180.8 123.7 Z" fill="#ffd66e"/>
    <circle cx="200.2" cy="100.2" r="5.7" fill="#c8442f"/>
    <path d="M 180 80 L 180 132 A 52 52 0 0 1 128 80 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 180 80 L 179.2 123.7 A 43.7 43.7 0 0 1 136.3 80.8 Z" fill="#ffd66e"/>
    <circle cx="159.8" cy="100.2" r="5.7" fill="#c8442f"/>
    <path d="M 180 80 L 128 80 A 52 52 0 0 1 180 28 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 180 80 L 136.3 79.2 A 43.7 43.7 0 0 1 179.2 36.3 Z" fill="#ffd66e"/>
    <circle cx="159.8" cy="59.8" r="5.7" fill="#c8442f"/>
    <path d="M 300 80 L 300 28 A 52 52 0 0 1 352 80 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 300 80 L 300.8 36.3 A 43.7 43.7 0 0 1 343.7 79.2 Z" fill="#ffd66e"/>
    <circle cx="320.2" cy="59.8" r="5.7" fill="#c8442f"/>
    <path d="M 300 80 L 352 80 A 52 52 0 0 1 300 132 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 300 80 L 343.7 80.8 A 43.7 43.7 0 0 1 300.8 123.7 Z" fill="#ffd66e"/>
    <circle cx="320.2" cy="100.2" r="5.7" fill="#c8442f"/>
    <path d="M 300 80 L 300 132 A 52 52 0 0 1 248 80 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 300 80 L 299.2 123.7 A 43.7 43.7 0 0 1 256.3 80.8 Z" fill="#ffd66e"/>
    <circle cx="279.8" cy="100.2" r="5.7" fill="#c8442f"/>
    <path d="M 300 80 L 248 80 A 52 52 0 0 1 300 28 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <line x1="200" y1="140" x2="142" y2="178.1" stroke="#5b6770" stroke-width="4" stroke-linecap="round"/>
    <path d="M 130 186 L 139.2 170.6 L 147.8 183.6 Z" fill="#5b6770"/>
    <line x1="280" y1="140" x2="338" y2="178.1" stroke="#5b6770" stroke-width="4" stroke-linecap="round"/>
    <path d="M 350 186 L 332.2 183.6 L 340.8 170.6 Z" fill="#5b6770"/>
    <rect x="50" y="190" width="160" height="100" rx="14" fill="#eef4f9" stroke="#c9dbe6" stroke-width="3"/>
    <path d="M 130 240 L 130 198 A 42 42 0 0 1 172 240 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 130 240 L 130.6 204.7 A 35.3 35.3 0 0 1 165.3 239.4 Z" fill="#ffd66e"/>
    <circle cx="146.3" cy="223.7" r="4.6" fill="#c8442f"/>
    <path d="M 130 240 L 172 240 A 42 42 0 0 1 130 282 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 130 240 L 165.3 240.6 A 35.3 35.3 0 0 1 130.6 275.3 Z" fill="#ffd66e"/>
    <circle cx="146.3" cy="256.3" r="4.6" fill="#c8442f"/>
    <path d="M 130 240 L 130 282 A 42 42 0 0 1 88 240 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 130 240 L 129.4 275.3 A 35.3 35.3 0 0 1 94.7 240.6 Z" fill="#ffd66e"/>
    <circle cx="113.7" cy="256.3" r="4.6" fill="#c8442f"/>
    <path d="M 130 240 L 88 240 A 42 42 0 0 1 130 198 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 130 240 L 94.7 239.4 A 35.3 35.3 0 0 1 129.4 204.7 Z" fill="#ffd66e"/>
    <circle cx="113.7" cy="223.7" r="4.6" fill="#c8442f"/>
    <rect x="270" y="190" width="160" height="100" rx="14" fill="#fbf6ee" stroke="#e6d6bd" stroke-width="3"/>
    <path d="M 350 240 L 350 198 A 42 42 0 0 1 392 240 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 350 240 L 350.6 204.7 A 35.3 35.3 0 0 1 385.3 239.4 Z" fill="#ffd66e"/>
    <circle cx="366.3" cy="223.7" r="4.6" fill="#c8442f"/>
    <path d="M 350 240 L 392 240 A 42 42 0 0 1 350 282 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 350 240 L 385.3 240.6 A 35.3 35.3 0 0 1 350.6 275.3 Z" fill="#ffd66e"/>
    <circle cx="366.3" cy="256.3" r="4.6" fill="#c8442f"/>
    <path d="M 350 240 L 350 282 A 42 42 0 0 1 308 240 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 350 240 L 349.4 275.3 A 35.3 35.3 0 0 1 314.7 240.6 Z" fill="#ffd66e"/>
    <circle cx="333.7" cy="256.3" r="4.6" fill="#c8442f"/>
    <path d="M 350 240 L 308 240 A 42 42 0 0 1 350 198 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
  </svg>`,

  PIC_NEWWHOLE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    <rect x="0" y="0" width="480" height="300" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="478.5" height="298.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <path d="M 90 100 L 90 44 A 56 56 0 0 1 146 100 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 90 100 L 90.8 53 A 47 47 0 0 1 137 99.2 Z" fill="#ffd66e"/>
    <circle cx="111.8" cy="78.2" r="6.2" fill="#c8442f"/>
    <path d="M 90 100 L 146 100 A 56 56 0 0 1 90 156 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 90 100 L 137 100.8 A 47 47 0 0 1 90.8 147 Z" fill="#ffd66e"/>
    <circle cx="111.8" cy="121.8" r="6.2" fill="#c8442f"/>
    <path d="M 90 100 L 90 156 A 56 56 0 0 1 34 100 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 90 100 L 89.2 147 A 47 47 0 0 1 43 100.8 Z" fill="#ffd66e"/>
    <circle cx="68.2" cy="121.8" r="6.2" fill="#c8442f"/>
    <path d="M 90 100 L 34 100 A 56 56 0 0 1 90 44 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <text x="170" y="122" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <path d="M 250 100 L 250 44 A 56 56 0 0 1 306 100 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 250 100 L 250.8 53 A 47 47 0 0 1 297 99.2 Z" fill="#ffd66e"/>
    <circle cx="271.8" cy="78.2" r="6.2" fill="#3f8f3a"/>
    <path d="M 250 100 L 306 100 A 56 56 0 0 1 250 156 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 250 100 L 297 100.8 A 47 47 0 0 1 250.8 147 Z" fill="#ffd66e"/>
    <circle cx="271.8" cy="121.8" r="6.2" fill="#3f8f3a"/>
    <path d="M 250 100 L 250 156 A 56 56 0 0 1 194 100 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 250 100 L 249.2 147 A 47 47 0 0 1 203 100.8 Z" fill="#ffd66e"/>
    <circle cx="228.2" cy="121.8" r="6.2" fill="#3f8f3a"/>
    <path d="M 250 100 L 194 100 A 56 56 0 0 1 250 44 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <line x1="240" y1="170" x2="240" y2="185.6" stroke="#5b6770" stroke-width="4" stroke-linecap="round"/>
    <path d="M 240 200 L 232.2 183.8 L 247.8 183.8 Z" fill="#5b6770"/>
    <path d="M 170 240 L 170 190 A 50 50 0 0 1 220 240 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 170 240 L 170.7 198 A 42 42 0 0 1 212 239.3 Z" fill="#ffd66e"/>
    <circle cx="189.4" cy="220.6" r="5.5" fill="#c8442f"/>
    <path d="M 170 240 L 220 240 A 50 50 0 0 1 170 290 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 170 240 L 212 240.7 A 42 42 0 0 1 170.7 282 Z" fill="#ffd66e"/>
    <circle cx="189.4" cy="259.4" r="5.5" fill="#c8442f"/>
    <path d="M 170 240 L 170 290 A 50 50 0 0 1 120 240 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 170 240 L 169.3 282 A 42 42 0 0 1 128 240.7 Z" fill="#ffd66e"/>
    <circle cx="150.6" cy="259.4" r="5.5" fill="#c8442f"/>
    <path d="M 170 240 L 120 240 A 50 50 0 0 1 170 190 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 170 240 L 128 239.3 A 42 42 0 0 1 169.3 198 Z" fill="#ffd66e"/>
    <circle cx="150.6" cy="220.6" r="5.5" fill="#3f8f3a"/>
    <path d="M 310 240 L 310 190 A 50 50 0 0 1 360 240 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 310 240 L 310.7 198 A 42 42 0 0 1 352 239.3 Z" fill="#ffd66e"/>
    <circle cx="329.4" cy="220.6" r="5.5" fill="#3f8f3a"/>
    <path d="M 310 240 L 360 240 A 50 50 0 0 1 310 290 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 310 240 L 352 240.7 A 42 42 0 0 1 310.7 282 Z" fill="#ffd66e"/>
    <circle cx="329.4" cy="259.4" r="5.5" fill="#3f8f3a"/>
    <path d="M 310 240 L 310 290 A 50 50 0 0 1 260 240 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 310 240 L 260 240 A 50 50 0 0 1 310 190 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <circle cx="170" cy="240" r="58" fill="none" stroke="#4a8b23" stroke-width="5"/>
  </svg>`,

  PIC_SAMEBOTTOM: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    <rect x="0" y="0" width="480" height="300" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="478.5" height="298.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <path d="M 110 150 L 110 74 A 76 76 0 0 1 186 150 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 110 150 L 111.1 86.2 A 63.8 63.8 0 0 1 173.8 148.9 Z" fill="#ffd66e"/>
    <circle cx="139.6" cy="120.4" r="8.4" fill="#c8442f"/>
    <path d="M 110 150 L 186 150 A 76 76 0 0 1 110 226 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 110 150 L 173.8 151.1 A 63.8 63.8 0 0 1 111.1 213.8 Z" fill="#ffd66e"/>
    <circle cx="139.6" cy="179.6" r="8.4" fill="#c8442f"/>
    <path d="M 110 150 L 110 226 A 76 76 0 0 1 34 150 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 110 150 L 34 150 A 76 76 0 0 1 110 74 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <line x1="110" y1="150" x2="186" y2="150" stroke="#c25e12" stroke-width="5" stroke-linecap="round"/>
    <line x1="110" y1="150" x2="34" y2="150" stroke="#c25e12" stroke-width="5" stroke-linecap="round"/>
    <text x="240" y="172" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <path d="M 370 150 L 370 74 A 76 76 0 0 1 446 150 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 370 150 L 371.1 86.2 A 63.8 63.8 0 0 1 433.8 148.9 Z" fill="#ffd66e"/>
    <circle cx="399.6" cy="120.4" r="8.4" fill="#3f8f3a"/>
    <path d="M 370 150 L 446 150 A 76 76 0 0 1 370 226 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 370 150 L 370 226 A 76 76 0 0 1 294 150 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 370 150 L 294 150 A 76 76 0 0 1 370 74 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
  </svg>`,

  SPLIT_METHOD: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 460" class="w-full h-full">
    <rect x="0" y="0" width="840" height="460" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="458.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <rect x="20" y="50" width="150" height="104" rx="8" fill="#ffffff" stroke="#2b2b2b" stroke-width="3"/>
    <text x="60.2" y="123.1" font-family="${FONT}" font-size="69.6" font-weight="900" fill="#2b2b2b" text-anchor="start">1</text>
    <text x="116.8" y="91.5" font-family="${FONT}" font-size="29.8" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text>
    <line x1="103.9" y1="98" x2="129.8" y2="98" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="116.8" y="123.6" font-family="${FONT}" font-size="29.8" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <text x="195" y="118" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <rect x="220" y="50" width="150" height="104" rx="8" fill="#ffffff" stroke="#2b2b2b" stroke-width="3"/>
    <text x="260.2" y="123.1" font-family="${FONT}" font-size="69.6" font-weight="900" fill="#2b2b2b" text-anchor="start">3</text>
    <text x="316.8" y="91.5" font-family="${FONT}" font-size="29.8" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text>
    <line x1="303.9" y1="98" x2="329.8" y2="98" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="316.8" y="123.6" font-family="${FONT}" font-size="29.8" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <line x1="95" y1="156" x2="60.6" y2="202.4" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <path d="M 52 214 L 55.4 196.3 L 67.9 205.6 Z" fill="#2b2b2b"/>
    <line x1="95" y1="156" x2="129.4" y2="202.4" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <path d="M 138 214 L 122.1 205.6 L 134.6 196.3 Z" fill="#2b2b2b"/>
    <line x1="295" y1="156" x2="260.6" y2="202.4" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <path d="M 252 214 L 255.4 196.3 L 267.9 205.6 Z" fill="#2b2b2b"/>
    <line x1="295" y1="156" x2="329.4" y2="202.4" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <path d="M 338 214 L 322.1 205.6 L 334.6 196.3 Z" fill="#2b2b2b"/>
    <rect x="20" y="216" width="64" height="110" rx="6" fill="#c9d6e3" stroke="#2b2b2b" stroke-width="3"/>
    <text x="52" y="290" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text>
    <rect x="106" y="216" width="64" height="110" rx="6" fill="#fbe7d3" stroke="#2b2b2b" stroke-width="3"/>
    <text x="138" y="263.1" font-family="${FONT}" font-size="36" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text>
    <line x1="122.3" y1="271" x2="153.7" y2="271" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="138" y="302" font-family="${FONT}" font-size="36" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <rect x="220" y="216" width="64" height="110" rx="6" fill="#c9d6e3" stroke="#2b2b2b" stroke-width="3"/>
    <text x="252" y="290" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <rect x="306" y="216" width="64" height="110" rx="6" fill="#fbe7d3" stroke="#2b2b2b" stroke-width="3"/>
    <text x="338" y="263.1" font-family="${FONT}" font-size="36" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text>
    <line x1="322.3" y1="271" x2="353.7" y2="271" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="338" y="302" font-family="${FONT}" font-size="36" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <path d="M 386 260.9 L 413.5 260.9 L 413.5 248 L 436 271 L 413.5 294 L 413.5 281.1 L 386 281.1 Z" fill="#9aa5b1"/>
    <text x="452" y="118" font-family="${FONT}" font-size="26" font-weight="bold" fill="#c25e12" text-anchor="start">wholes</text>
    <rect x="452" y="150" width="64" height="92" rx="6" fill="#c9d6e3" stroke="#2b2b2b" stroke-width="3"/>
    <text x="484" y="214" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text>
    <rect x="552" y="150" width="64" height="92" rx="6" fill="#c9d6e3" stroke="#2b2b2b" stroke-width="3"/>
    <text x="584" y="214" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <rect x="652" y="150" width="64" height="92" rx="6" fill="#e4f1da" stroke="#2b2b2b" stroke-width="3"/>
    <text x="684" y="214" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text>
    <text x="536" y="212" font-family="${FONT}" font-size="42" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="636" y="212" font-family="${FONT}" font-size="42" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="452" y="268" width="64" height="110" rx="6" fill="#fbe7d3" stroke="#2b2b2b" stroke-width="3"/>
    <text x="484" y="315.1" font-family="${FONT}" font-size="36" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text>
    <line x1="468.3" y1="323" x2="499.7" y2="323" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="484" y="354" font-family="${FONT}" font-size="36" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <rect x="552" y="268" width="64" height="110" rx="6" fill="#fbe7d3" stroke="#2b2b2b" stroke-width="3"/>
    <text x="584" y="315.1" font-family="${FONT}" font-size="36" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text>
    <line x1="568.3" y1="323" x2="599.7" y2="323" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="584" y="354" font-family="${FONT}" font-size="36" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <rect x="652" y="268" width="64" height="110" rx="6" fill="#e4f1da" stroke="#2b2b2b" stroke-width="3"/>
    <text x="684" y="315.1" font-family="${FONT}" font-size="36" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <line x1="668.3" y1="323" x2="699.7" y2="323" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="684" y="354" font-family="${FONT}" font-size="36" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <text x="536" y="338" font-family="${FONT}" font-size="42" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="636" y="338" font-family="${FONT}" font-size="42" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="452" y="412" font-family="${FONT}" font-size="26" font-weight="bold" fill="#c25e12" text-anchor="start">fractions</text>
    <line x1="718" y1="196" x2="738.7" y2="248.6" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <path d="M 744 262 L 730.8 249.8 L 745.3 244.1 Z" fill="#2b2b2b"/>
    <line x1="718" y1="323" x2="734.7" y2="303" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <path d="M 744 292 L 739.6 309.4 L 727.6 299.4 Z" fill="#2b2b2b"/>
    <rect x="746" y="222" width="76" height="110" rx="8" fill="#e4f1da" stroke="#2f6b12" stroke-width="4"/>
    <text x="755" y="290.9" font-family="${FONT}" font-size="58" font-weight="900" fill="#2f6b12" text-anchor="start">4</text>
    <text x="802.2" y="264.5" font-family="${FONT}" font-size="24.8" font-weight="900" fill="#2f6b12" text-anchor="middle">3</text>
    <line x1="791.4" y1="270" x2="813" y2="270" stroke="#2f6b12" stroke-width="3" stroke-linecap="round"/>
    <text x="802.2" y="291.3" font-family="${FONT}" font-size="24.8" font-weight="900" fill="#2f6b12" text-anchor="middle">5</text>
  </svg>`,

  ESTIMATE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1120 440" class="w-full h-full">
    <rect x="0" y="0" width="1120" height="440" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="1118.5" height="438.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="36" y="154.6" font-family="${FONT}" font-size="107.3" font-weight="900" fill="#2b2b2b" text-anchor="start">2</text>
    <text x="123.3" y="105.9" font-family="${FONT}" font-size="45.9" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text>
    <line x1="103.3" y1="116" x2="143.3" y2="116" stroke="#2b2b2b" stroke-width="3.3" stroke-linecap="round"/>
    <text x="123.3" y="155.5" font-family="${FONT}" font-size="45.9" font-weight="900" fill="#2b2b2b" text-anchor="middle">8</text>
    <text x="214" y="146" font-family="${FONT}" font-size="72" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="268" y="154.6" font-family="${FONT}" font-size="107.3" font-weight="900" fill="#2b2b2b" text-anchor="start">3</text>
    <text x="355.3" y="105.9" font-family="${FONT}" font-size="45.9" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <line x1="335.3" y1="116" x2="375.3" y2="116" stroke="#2b2b2b" stroke-width="3.3" stroke-linecap="round"/>
    <text x="355.3" y="155.5" font-family="${FONT}" font-size="45.9" font-weight="900" fill="#2b2b2b" text-anchor="middle">8</text>
    <text x="36" y="268" font-family="${FONT}" font-size="58" font-weight="900" fill="#1a5fa8" text-anchor="start">2 + 3 = 5</text>
    <text x="36" y="340" font-family="${FONT}" font-size="32" font-weight="bold" fill="#5b6770" text-anchor="start">both fractions are</text>
    <text x="36" y="380" font-family="${FONT}" font-size="32" font-weight="bold" fill="#5b6770" text-anchor="start">less than a half</text>
    <text x="765" y="178" font-family="${FONT}" font-size="38" font-weight="900" fill="#0087a8" text-anchor="middle">between 5 and 6</text>
    <line x1="460" y1="300" x2="1070" y2="300" stroke="#2b2b2b" stroke-width="6" stroke-linecap="round"/>
    <line x1="480" y1="276" x2="480" y2="324" stroke="#2b2b2b" stroke-width="6" stroke-linecap="round"/>
    <line x1="575" y1="287" x2="575" y2="313" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="670" y1="276" x2="670" y2="324" stroke="#2b2b2b" stroke-width="6" stroke-linecap="round"/>
    <line x1="765" y1="287" x2="765" y2="313" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="860" y1="276" x2="860" y2="324" stroke="#2b2b2b" stroke-width="6" stroke-linecap="round"/>
    <line x1="955" y1="287" x2="955" y2="313" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="1050" y1="276" x2="1050" y2="324" stroke="#2b2b2b" stroke-width="6" stroke-linecap="round"/>
    <rect x="670" y="224" width="190" height="48" rx="8" fill="#6cbfd4" stroke="#0087a8" stroke-width="3"/>
    <text x="480" y="376" font-family="${FONT}" font-size="54" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text>
    <text x="670" y="376" font-family="${FONT}" font-size="54" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <text x="860" y="376" font-family="${FONT}" font-size="54" font-weight="900" fill="#2b2b2b" text-anchor="middle">6</text>
    <text x="1050" y="376" font-family="${FONT}" font-size="54" font-weight="900" fill="#2b2b2b" text-anchor="middle">7</text>
  </svg>`,

  PLAIN_SUMS: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <circle cx="46" cy="78" r="22" fill="#4a8b23"/>
    <text x="46" y="88" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">a</text>
    <text x="100" y="107.2" font-family="${FONT}" font-size="81.2" font-weight="900" fill="#2b2b2b" text-anchor="start">3</text>
    <text x="166.1" y="70.4" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text>
    <line x1="151" y1="78" x2="181.2" y2="78" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="166.1" y="107.9" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">7</text>
    <text x="229.2" y="100" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="277.2" y="107.2" font-family="${FONT}" font-size="81.2" font-weight="900" fill="#2b2b2b" text-anchor="start">2</text>
    <text x="343.2" y="70.4" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text>
    <line x1="328.1" y1="78" x2="358.3" y2="78" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="343.2" y="107.9" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">7</text>
    <text x="406.3" y="100" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="454.3" y="28" width="150" height="100" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
    <circle cx="46" cy="206" r="22" fill="#4a8b23"/>
    <text x="46" y="216" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">b</text>
    <text x="100" y="235.2" font-family="${FONT}" font-size="81.2" font-weight="900" fill="#2b2b2b" text-anchor="start">4</text>
    <text x="166.1" y="198.4" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text>
    <line x1="151" y1="206" x2="181.2" y2="206" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="166.1" y="235.9" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <text x="229.2" y="228" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="277.2" y="235.2" font-family="${FONT}" font-size="81.2" font-weight="900" fill="#2b2b2b" text-anchor="start">1</text>
    <text x="343.2" y="198.4" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text>
    <line x1="328.1" y1="206" x2="358.3" y2="206" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="343.2" y="235.9" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <text x="406.3" y="228" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="454.3" y="156" width="150" height="100" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
    <circle cx="46" cy="334" r="22" fill="#4a8b23"/>
    <text x="46" y="344" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">c</text>
    <text x="100" y="363.2" font-family="${FONT}" font-size="81.2" font-weight="900" fill="#2b2b2b" text-anchor="start">2</text>
    <text x="176.8" y="326.4" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <line x1="151" y1="334" x2="202.7" y2="334" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="176.8" y="363.9" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">10</text>
    <text x="250.7" y="356" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="298.7" y="363.2" font-family="${FONT}" font-size="81.2" font-weight="900" fill="#2b2b2b" text-anchor="start">5</text>
    <text x="375.5" y="326.4" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text>
    <line x1="349.7" y1="334" x2="401.4" y2="334" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="375.5" y="363.9" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">10</text>
    <text x="449.4" y="356" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="497.4" y="284" width="150" height="100" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
    <circle cx="46" cy="462" r="22" fill="#4a8b23"/>
    <text x="46" y="472" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">d</text>
    <text x="100" y="491.2" font-family="${FONT}" font-size="81.2" font-weight="900" fill="#2b2b2b" text-anchor="start">1</text>
    <text x="166.1" y="454.4" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text>
    <line x1="151" y1="462" x2="181.2" y2="462" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="166.1" y="491.9" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">9</text>
    <text x="229.2" y="484" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="277.2" y="491.2" font-family="${FONT}" font-size="81.2" font-weight="900" fill="#2b2b2b" text-anchor="start">6</text>
    <text x="343.2" y="454.4" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <line x1="328.1" y1="462" x2="358.3" y2="462" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="343.2" y="491.9" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">9</text>
    <text x="406.3" y="484" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="454.3" y="412" width="150" height="100" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
  </svg>`,

  SIMPLEST: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="90" y="82.3" font-family="${FONT}" font-size="44" font-weight="900" fill="#2b2b2b" text-anchor="middle">6</text>
    <line x1="57.2" y1="92" x2="122.8" y2="92" stroke="#2b2b2b" stroke-width="3.1" stroke-linecap="round"/>
    <text x="90" y="129.8" font-family="${FONT}" font-size="44" font-weight="900" fill="#2b2b2b" text-anchor="middle">10</text>
    <rect x="180" y="50" width="62" height="64" fill="#6cbfd4"/>
    <rect x="242" y="50" width="62" height="64" fill="#6cbfd4"/>
    <rect x="304" y="50" width="62" height="64" fill="#6cbfd4"/>
    <rect x="366" y="50" width="62" height="64" fill="#6cbfd4"/>
    <rect x="428" y="50" width="62" height="64" fill="#6cbfd4"/>
    <rect x="490" y="50" width="62" height="64" fill="#6cbfd4"/>
    <rect x="552" y="50" width="62" height="64" fill="#ffffff"/>
    <rect x="614" y="50" width="62" height="64" fill="#ffffff"/>
    <rect x="676" y="50" width="62" height="64" fill="#ffffff"/>
    <rect x="738" y="50" width="62" height="64" fill="#ffffff"/>
    <line x1="242" y1="50" x2="242" y2="114" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="304" y1="50" x2="304" y2="114" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="366" y1="50" x2="366" y2="114" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="428" y1="50" x2="428" y2="114" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="490" y1="50" x2="490" y2="114" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="552" y1="50" x2="552" y2="114" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="614" y1="50" x2="614" y2="114" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="676" y1="50" x2="676" y2="114" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="738" y1="50" x2="738" y2="114" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <rect x="180" y="50" width="620" height="64" fill="none" stroke="#2b2b2b" stroke-width="4"/>
    <text x="90" y="212.3" font-family="${FONT}" font-size="44" font-weight="900" fill="#2f6b12" text-anchor="middle">3</text>
    <line x1="70.9" y1="222" x2="109.1" y2="222" stroke="#2f6b12" stroke-width="3.1" stroke-linecap="round"/>
    <text x="90" y="259.8" font-family="${FONT}" font-size="44" font-weight="900" fill="#2f6b12" text-anchor="middle">5</text>
    <rect x="180" y="180" width="124" height="64" fill="#a8d58c"/>
    <rect x="304" y="180" width="124" height="64" fill="#a8d58c"/>
    <rect x="428" y="180" width="124" height="64" fill="#a8d58c"/>
    <rect x="552" y="180" width="124" height="64" fill="#ffffff"/>
    <rect x="676" y="180" width="124" height="64" fill="#ffffff"/>
    <line x1="304" y1="180" x2="304" y2="244" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="428" y1="180" x2="428" y2="244" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="552" y1="180" x2="552" y2="244" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="676" y1="180" x2="676" y2="244" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <rect x="180" y="180" width="620" height="64" fill="none" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="552" y1="34" x2="552" y2="262" stroke="#2b2b2b" stroke-width="4" stroke-linecap="round" stroke-dasharray="10 7"/>
    <line x1="40" y1="300" x2="800" y2="300" stroke="#cfd8dc" stroke-width="2" stroke-linecap="round"/>
    <text x="250" y="416.2" font-family="${FONT}" font-size="72" font-weight="900" fill="#2b2b2b" text-anchor="middle">6</text>
    <line x1="196.4" y1="432" x2="303.6" y2="432" stroke="#2b2b2b" stroke-width="5.1" stroke-linecap="round"/>
    <text x="250" y="493.9" font-family="${FONT}" font-size="72" font-weight="900" fill="#2b2b2b" text-anchor="middle">10</text>
    <line x1="318" y1="368" x2="483.6" y2="368" stroke="#c25e12" stroke-width="4" stroke-linecap="round"/>
    <path d="M 498 368 L 481.8 375.8 L 481.8 360.2 Z" fill="#c25e12"/>
    <text x="408" y="350" font-family="${FONT}" font-size="32" font-weight="900" fill="#c25e12" text-anchor="middle">÷ 2</text>
    <line x1="318" y1="470" x2="483.6" y2="470" stroke="#c25e12" stroke-width="4" stroke-linecap="round"/>
    <path d="M 498 470 L 481.8 477.8 L 481.8 462.2 Z" fill="#c25e12"/>
    <text x="408" y="516" font-family="${FONT}" font-size="32" font-weight="900" fill="#c25e12" text-anchor="middle">÷ 2</text>
    <text x="570" y="416.2" font-family="${FONT}" font-size="72" font-weight="900" fill="#2f6b12" text-anchor="middle">3</text>
    <line x1="538.7" y1="432" x2="601.3" y2="432" stroke="#2f6b12" stroke-width="5.1" stroke-linecap="round"/>
    <text x="570" y="493.9" font-family="${FONT}" font-size="72" font-weight="900" fill="#2f6b12" text-anchor="middle">5</text>
  </svg>`,

  MORE_THAN_ONE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <path d="M 160 100 L 160 32 A 68 68 0 0 1 224.7 79 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 160 100 L 161 42.9 A 57.1 57.1 0 0 1 214 81.4 Z" fill="#ffd66e"/>
    <circle cx="182" cy="69.7" r="7.5" fill="#c8442f"/>
    <path d="M 160 100 L 224.7 79 A 68 68 0 0 1 200 155 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 160 100 L 214.6 83.3 A 57.1 57.1 0 0 1 194.4 145.6 Z" fill="#ffd66e"/>
    <circle cx="195.6" cy="111.6" r="7.5" fill="#c8442f"/>
    <path d="M 160 100 L 200 155 A 68 68 0 0 1 120 155 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 160 100 L 192.8 146.8 A 57.1 57.1 0 0 1 127.2 146.8 Z" fill="#ffd66e"/>
    <circle cx="160" cy="137.4" r="7.5" fill="#c8442f"/>
    <path d="M 160 100 L 120 155 A 68 68 0 0 1 95.3 79 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 160 100 L 125.6 145.6 A 57.1 57.1 0 0 1 105.4 83.3 Z" fill="#ffd66e"/>
    <circle cx="124.4" cy="111.6" r="7.5" fill="#c8442f"/>
    <path d="M 160 100 L 95.3 79 A 68 68 0 0 1 160 32 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <text x="310" y="124" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <path d="M 460 100 L 460 32 A 68 68 0 0 1 524.7 79 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 460 100 L 461 42.9 A 57.1 57.1 0 0 1 514 81.4 Z" fill="#ffd66e"/>
    <circle cx="482" cy="69.7" r="7.5" fill="#3f8f3a"/>
    <path d="M 460 100 L 524.7 79 A 68 68 0 0 1 500 155 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 460 100 L 514.6 83.3 A 57.1 57.1 0 0 1 494.4 145.6 Z" fill="#ffd66e"/>
    <circle cx="495.6" cy="111.6" r="7.5" fill="#3f8f3a"/>
    <path d="M 460 100 L 500 155 A 68 68 0 0 1 420 155 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 460 100 L 492.8 146.8 A 57.1 57.1 0 0 1 427.2 146.8 Z" fill="#ffd66e"/>
    <circle cx="460" cy="137.4" r="7.5" fill="#3f8f3a"/>
    <path d="M 460 100 L 420 155 A 68 68 0 0 1 395.3 79 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 460 100 L 425.6 145.6 A 57.1 57.1 0 0 1 405.4 83.3 Z" fill="#ffd66e"/>
    <circle cx="424.4" cy="111.6" r="7.5" fill="#3f8f3a"/>
    <path d="M 460 100 L 395.3 79 A 68 68 0 0 1 460 32 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <text x="160" y="207.2" font-family="${FONT}" font-size="40" font-weight="900" fill="#1a5fa8" text-anchor="middle">4</text>
    <line x1="142.6" y1="216" x2="177.4" y2="216" stroke="#1a5fa8" stroke-width="3" stroke-linecap="round"/>
    <text x="160" y="250.4" font-family="${FONT}" font-size="40" font-weight="900" fill="#1a5fa8" text-anchor="middle">5</text>
    <text x="460" y="207.2" font-family="${FONT}" font-size="40" font-weight="900" fill="#c25e12" text-anchor="middle">4</text>
    <line x1="442.6" y1="216" x2="477.4" y2="216" stroke="#c25e12" stroke-width="3" stroke-linecap="round"/>
    <text x="460" y="250.4" font-family="${FONT}" font-size="40" font-weight="900" fill="#c25e12" text-anchor="middle">5</text>
    <text x="610" y="124" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="710" y="89.7" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">8</text>
    <line x1="685.6" y1="102" x2="734.4" y2="102" stroke="#2b2b2b" stroke-width="4" stroke-linecap="round"/>
    <text x="710" y="150.2" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <line x1="40" y1="282" x2="800" y2="282" stroke="#cfd8dc" stroke-width="2" stroke-linecap="round"/>
    <path d="M 160 386 L 160 318 A 68 68 0 0 1 224.7 365 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 160 386 L 161 328.9 A 57.1 57.1 0 0 1 214 367.4 Z" fill="#ffd66e"/>
    <circle cx="182" cy="355.7" r="7.5" fill="#c8442f"/>
    <path d="M 160 386 L 224.7 365 A 68 68 0 0 1 200 441 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 160 386 L 214.6 369.3 A 57.1 57.1 0 0 1 194.4 431.6 Z" fill="#ffd66e"/>
    <circle cx="195.6" cy="397.6" r="7.5" fill="#c8442f"/>
    <path d="M 160 386 L 200 441 A 68 68 0 0 1 120 441 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 160 386 L 192.8 432.8 A 57.1 57.1 0 0 1 127.2 432.8 Z" fill="#ffd66e"/>
    <circle cx="160" cy="423.4" r="7.5" fill="#c8442f"/>
    <path d="M 160 386 L 120 441 A 68 68 0 0 1 95.3 365 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 160 386 L 125.6 431.6 A 57.1 57.1 0 0 1 105.4 369.3 Z" fill="#ffd66e"/>
    <circle cx="124.4" cy="397.6" r="7.5" fill="#c8442f"/>
    <path d="M 160 386 L 95.3 365 A 68 68 0 0 1 160 318 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 160 386 L 106 367.4 A 57.1 57.1 0 0 1 159 328.9 Z" fill="#ffd66e"/>
    <circle cx="138" cy="355.7" r="7.5" fill="#3f8f3a"/>
    <text x="310" y="410" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <path d="M 460 386 L 460 318 A 68 68 0 0 1 524.7 365 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 460 386 L 461 328.9 A 57.1 57.1 0 0 1 514 367.4 Z" fill="#ffd66e"/>
    <circle cx="482" cy="355.7" r="7.5" fill="#3f8f3a"/>
    <path d="M 460 386 L 524.7 365 A 68 68 0 0 1 500 441 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 460 386 L 514.6 369.3 A 57.1 57.1 0 0 1 494.4 431.6 Z" fill="#ffd66e"/>
    <circle cx="495.6" cy="397.6" r="7.5" fill="#3f8f3a"/>
    <path d="M 460 386 L 500 441 A 68 68 0 0 1 420 441 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 460 386 L 492.8 432.8 A 57.1 57.1 0 0 1 427.2 432.8 Z" fill="#ffd66e"/>
    <circle cx="460" cy="423.4" r="7.5" fill="#3f8f3a"/>
    <path d="M 460 386 L 420 441 A 68 68 0 0 1 395.3 365 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 460 386 L 395.3 365 A 68 68 0 0 1 460 318 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <circle cx="160" cy="386" r="78" fill="none" stroke="#4a8b23" stroke-width="6"/>
    <text x="160" y="506" font-family="${FONT}" font-size="30" font-weight="bold" fill="#2f6b12" text-anchor="middle">1 whole</text>
    <text x="460" y="491.4" font-family="${FONT}" font-size="30" font-weight="900" fill="#c25e12" text-anchor="middle">3</text>
    <line x1="446.9" y1="498" x2="473.1" y2="498" stroke="#c25e12" stroke-width="3" stroke-linecap="round"/>
    <text x="460" y="523.8" font-family="${FONT}" font-size="30" font-weight="900" fill="#c25e12" text-anchor="middle">5</text>
    <text x="610" y="410" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="669.4" y="407.2" font-family="${FONT}" font-size="81.2" font-weight="900" fill="#2f6b12" text-anchor="start">1</text>
    <text x="735.5" y="370.4" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2f6b12" text-anchor="middle">3</text>
    <line x1="720.4" y1="378" x2="750.6" y2="378" stroke="#2f6b12" stroke-width="3" stroke-linecap="round"/>
    <text x="735.5" y="407.9" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2f6b12" text-anchor="middle">5</text>
  </svg>`,

  STARTER_PIZZAS: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="70" y="144.4" font-family="${FONT}" font-size="89.9" font-weight="900" fill="#1a5fa8" text-anchor="start">1</text>
    <text x="143.1" y="103.5" font-family="${FONT}" font-size="38.4" font-weight="900" fill="#1a5fa8" text-anchor="middle">3</text>
    <line x1="126.4" y1="112" x2="159.9" y2="112" stroke="#1a5fa8" stroke-width="3" stroke-linecap="round"/>
    <text x="143.1" y="145.1" font-family="${FONT}" font-size="38.4" font-weight="900" fill="#1a5fa8" text-anchor="middle">4</text>
    <path d="M 330 120 L 330 58 A 62 62 0 0 1 392 120 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 330 120 L 330.9 67.9 A 52.1 52.1 0 0 1 382.1 119.1 Z" fill="#ffd66e"/>
    <circle cx="354.1" cy="95.9" r="6.8" fill="#c8442f"/>
    <path d="M 330 120 L 392 120 A 62 62 0 0 1 330 182 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 330 120 L 382.1 120.9 A 52.1 52.1 0 0 1 330.9 172.1 Z" fill="#ffd66e"/>
    <circle cx="354.1" cy="144.1" r="6.8" fill="#c8442f"/>
    <path d="M 330 120 L 330 182 A 62 62 0 0 1 268 120 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 330 120 L 329.1 172.1 A 52.1 52.1 0 0 1 277.9 120.9 Z" fill="#ffd66e"/>
    <circle cx="305.9" cy="144.1" r="6.8" fill="#c8442f"/>
    <path d="M 330 120 L 268 120 A 62 62 0 0 1 330 58 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 330 120 L 277.9 119.1 A 52.1 52.1 0 0 1 329.1 67.9 Z" fill="#ffd66e"/>
    <circle cx="305.9" cy="95.9" r="6.8" fill="#c8442f"/>
    <path d="M 470 120 L 470 58 A 62 62 0 0 1 532 120 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 470 120 L 470.9 67.9 A 52.1 52.1 0 0 1 522.1 119.1 Z" fill="#ffd66e"/>
    <circle cx="494.1" cy="95.9" r="6.8" fill="#c8442f"/>
    <path d="M 470 120 L 532 120 A 62 62 0 0 1 470 182 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 470 120 L 522.1 120.9 A 52.1 52.1 0 0 1 470.9 172.1 Z" fill="#ffd66e"/>
    <circle cx="494.1" cy="144.1" r="6.8" fill="#c8442f"/>
    <path d="M 470 120 L 470 182 A 62 62 0 0 1 408 120 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 470 120 L 469.1 172.1 A 52.1 52.1 0 0 1 417.9 120.9 Z" fill="#ffd66e"/>
    <circle cx="445.9" cy="144.1" r="6.8" fill="#c8442f"/>
    <path d="M 470 120 L 408 120 A 62 62 0 0 1 470 58 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <text x="34" y="318" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="70" y="322.4" font-family="${FONT}" font-size="89.9" font-weight="900" fill="#c25e12" text-anchor="start">2</text>
    <text x="143.1" y="281.5" font-family="${FONT}" font-size="38.4" font-weight="900" fill="#c25e12" text-anchor="middle">3</text>
    <line x1="126.4" y1="290" x2="159.9" y2="290" stroke="#c25e12" stroke-width="3" stroke-linecap="round"/>
    <text x="143.1" y="323.1" font-family="${FONT}" font-size="38.4" font-weight="900" fill="#c25e12" text-anchor="middle">4</text>
    <path d="M 330 300 L 330 238 A 62 62 0 0 1 392 300 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 330 300 L 330.9 247.9 A 52.1 52.1 0 0 1 382.1 299.1 Z" fill="#ffd66e"/>
    <circle cx="354.1" cy="275.9" r="6.8" fill="#3f8f3a"/>
    <path d="M 330 300 L 392 300 A 62 62 0 0 1 330 362 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 330 300 L 382.1 300.9 A 52.1 52.1 0 0 1 330.9 352.1 Z" fill="#ffd66e"/>
    <circle cx="354.1" cy="324.1" r="6.8" fill="#3f8f3a"/>
    <path d="M 330 300 L 330 362 A 62 62 0 0 1 268 300 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 330 300 L 329.1 352.1 A 52.1 52.1 0 0 1 277.9 300.9 Z" fill="#ffd66e"/>
    <circle cx="305.9" cy="324.1" r="6.8" fill="#3f8f3a"/>
    <path d="M 330 300 L 268 300 A 62 62 0 0 1 330 238 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 330 300 L 277.9 299.1 A 52.1 52.1 0 0 1 329.1 247.9 Z" fill="#ffd66e"/>
    <circle cx="305.9" cy="275.9" r="6.8" fill="#3f8f3a"/>
    <path d="M 470 300 L 470 238 A 62 62 0 0 1 532 300 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 470 300 L 470.9 247.9 A 52.1 52.1 0 0 1 522.1 299.1 Z" fill="#ffd66e"/>
    <circle cx="494.1" cy="275.9" r="6.8" fill="#3f8f3a"/>
    <path d="M 470 300 L 532 300 A 62 62 0 0 1 470 362 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 470 300 L 522.1 300.9 A 52.1 52.1 0 0 1 470.9 352.1 Z" fill="#ffd66e"/>
    <circle cx="494.1" cy="324.1" r="6.8" fill="#3f8f3a"/>
    <path d="M 470 300 L 470 362 A 62 62 0 0 1 408 300 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 470 300 L 469.1 352.1 A 52.1 52.1 0 0 1 417.9 300.9 Z" fill="#ffd66e"/>
    <circle cx="445.9" cy="324.1" r="6.8" fill="#3f8f3a"/>
    <path d="M 470 300 L 408 300 A 62 62 0 0 1 470 238 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 470 300 L 417.9 299.1 A 52.1 52.1 0 0 1 469.1 247.9 Z" fill="#ffd66e"/>
    <circle cx="445.9" cy="275.9" r="6.8" fill="#3f8f3a"/>
    <path d="M 610 300 L 610 238 A 62 62 0 0 1 672 300 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 610 300 L 610.9 247.9 A 52.1 52.1 0 0 1 662.1 299.1 Z" fill="#ffd66e"/>
    <circle cx="634.1" cy="275.9" r="6.8" fill="#3f8f3a"/>
    <path d="M 610 300 L 672 300 A 62 62 0 0 1 610 362 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 610 300 L 662.1 300.9 A 52.1 52.1 0 0 1 610.9 352.1 Z" fill="#ffd66e"/>
    <circle cx="634.1" cy="324.1" r="6.8" fill="#3f8f3a"/>
    <path d="M 610 300 L 610 362 A 62 62 0 0 1 548 300 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 610 300 L 609.1 352.1 A 52.1 52.1 0 0 1 557.9 300.9 Z" fill="#ffd66e"/>
    <circle cx="585.9" cy="324.1" r="6.8" fill="#3f8f3a"/>
    <path d="M 610 300 L 548 300 A 62 62 0 0 1 610 238 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <line x1="40" y1="410" x2="800" y2="410" stroke="#cfd8dc" stroke-width="2" stroke-linecap="round"/>
    <text x="70" y="500" font-family="${FONT}" font-size="80" font-weight="900" fill="#2b2b2b" text-anchor="start">= ?</text>
  </svg>`,

  ANS_446: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    <rect x="0" y="0" width="720" height="320" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="718.5" height="318.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <g transform="translate(192 76) scale(-7 7)" fill="none" stroke="#1a5fa8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></g>
    <text x="390.3" y="207.4" font-family="${FONT}" font-size="159.5" font-weight="900" fill="#1a5fa8" text-anchor="start">4</text>
    <text x="520" y="135" font-family="${FONT}" font-size="68.2" font-weight="900" fill="#1a5fa8" text-anchor="middle">4</text>
    <line x1="490.4" y1="150" x2="549.7" y2="150" stroke="#1a5fa8" stroke-width="4.9" stroke-linecap="round"/>
    <text x="520" y="208.7" font-family="${FONT}" font-size="68.2" font-weight="900" fill="#1a5fa8" text-anchor="middle">6</text>
  </svg>`,

  ANS_513: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    <rect x="0" y="0" width="720" height="320" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="718.5" height="318.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <g transform="translate(130 76) scale(7)" fill="none" stroke="#c25e12" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></g>
    <text x="390.3" y="207.4" font-family="${FONT}" font-size="159.5" font-weight="900" fill="#c25e12" text-anchor="start">5</text>
    <text x="520" y="135" font-family="${FONT}" font-size="68.2" font-weight="900" fill="#c25e12" text-anchor="middle">1</text>
    <line x1="490.4" y1="150" x2="549.7" y2="150" stroke="#c25e12" stroke-width="4.9" stroke-linecap="round"/>
    <text x="520" y="208.7" font-family="${FONT}" font-size="68.2" font-weight="900" fill="#c25e12" text-anchor="middle">3</text>
  </svg>`,

  THIRDS_WORKING: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <rect x="30" y="40" width="780" height="120" rx="14" fill="#eef4f9" stroke="#c9dbe6" stroke-width="3"/>
    <text x="60" y="122" font-family="${FONT}" font-size="64" font-weight="900" fill="#1a5fa8" text-anchor="start">3 + 1 = 4</text>
    <rect x="30" y="190" width="780" height="160" rx="14" fill="#fbf6ee" stroke="#e6d6bd" stroke-width="3"/>
    <text x="100" y="256.8" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text>
    <line x1="73.9" y1="270" x2="126.1" y2="270" stroke="#2b2b2b" stroke-width="4.3" stroke-linecap="round"/>
    <text x="100" y="321.6" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <text x="180" y="290" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="260" y="256.8" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text>
    <line x1="233.9" y1="270" x2="286.1" y2="270" stroke="#2b2b2b" stroke-width="4.3" stroke-linecap="round"/>
    <text x="260" y="321.6" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <text x="340" y="290" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="420" y="256.8" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text>
    <line x1="393.9" y1="270" x2="446.1" y2="270" stroke="#2b2b2b" stroke-width="4.3" stroke-linecap="round"/>
    <text x="420" y="321.6" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <text x="500" y="290" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="583.6" y="295.4" font-family="${FONT}" font-size="92.8" font-weight="900" fill="#2b2b2b" text-anchor="start">1</text>
    <text x="659.1" y="253.3" font-family="${FONT}" font-size="39.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text>
    <line x1="641.9" y1="262" x2="676.4" y2="262" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="659.1" y="296.1" font-family="${FONT}" font-size="39.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <rect x="30" y="380" width="780" height="150" rx="14" fill="#e4f1da" stroke="#2f6b12" stroke-width="4"/>
    <text x="60" y="482" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="start">4 +</text>
    <text x="200" y="483.4" font-family="${FONT}" font-size="92.8" font-weight="900" fill="#2b2b2b" text-anchor="start">1</text>
    <text x="275.5" y="441.3" font-family="${FONT}" font-size="39.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text>
    <line x1="258.2" y1="450" x2="292.8" y2="450" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="275.5" y="484.1" font-family="${FONT}" font-size="39.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <text x="370" y="482" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="440" y="487.6" font-family="${FONT}" font-size="104.4" font-weight="900" fill="#2f6b12" text-anchor="start">5</text>
    <text x="524.9" y="440.2" font-family="${FONT}" font-size="44.6" font-weight="900" fill="#2f6b12" text-anchor="middle">1</text>
    <line x1="505.5" y1="450" x2="544.4" y2="450" stroke="#2f6b12" stroke-width="3.2" stroke-linecap="round"/>
    <text x="524.9" y="488.4" font-family="${FONT}" font-size="44.6" font-weight="900" fill="#2f6b12" text-anchor="middle">3</text>
  </svg>`,

  CARRY_SUMS: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <circle cx="46" cy="78" r="22" fill="#4a8b23"/>
    <text x="46" y="88" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">a</text>
    <text x="100" y="107.2" font-family="${FONT}" font-size="81.2" font-weight="900" fill="#2b2b2b" text-anchor="start">2</text>
    <text x="166.1" y="70.4" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <line x1="151" y1="78" x2="181.2" y2="78" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="166.1" y="107.9" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">8</text>
    <text x="229.2" y="100" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="277.2" y="107.2" font-family="${FONT}" font-size="81.2" font-weight="900" fill="#2b2b2b" text-anchor="start">3</text>
    <text x="343.2" y="70.4" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <line x1="328.1" y1="78" x2="358.3" y2="78" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="343.2" y="107.9" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">8</text>
    <text x="406.3" y="100" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="454.3" y="28" width="150" height="100" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
    <circle cx="46" cy="206" r="22" fill="#4a8b23"/>
    <text x="46" y="216" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">b</text>
    <text x="100" y="235.2" font-family="${FONT}" font-size="81.2" font-weight="900" fill="#2b2b2b" text-anchor="start">1</text>
    <text x="166.1" y="198.4" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text>
    <line x1="151" y1="206" x2="181.2" y2="206" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="166.1" y="235.9" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <text x="229.2" y="228" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="277.2" y="235.2" font-family="${FONT}" font-size="81.2" font-weight="900" fill="#2b2b2b" text-anchor="start">4</text>
    <text x="343.2" y="198.4" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text>
    <line x1="328.1" y1="206" x2="358.3" y2="206" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="343.2" y="235.9" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <text x="406.3" y="228" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="454.3" y="156" width="150" height="100" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
    <circle cx="46" cy="334" r="22" fill="#4a8b23"/>
    <text x="46" y="344" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">c</text>
    <text x="100" y="363.2" font-family="${FONT}" font-size="81.2" font-weight="900" fill="#2b2b2b" text-anchor="start">3</text>
    <text x="166.1" y="326.4" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <line x1="151" y1="334" x2="181.2" y2="334" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="166.1" y="363.9" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">6</text>
    <text x="229.2" y="356" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="277.2" y="363.2" font-family="${FONT}" font-size="81.2" font-weight="900" fill="#2b2b2b" text-anchor="start">2</text>
    <text x="343.2" y="326.4" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <line x1="328.1" y1="334" x2="358.3" y2="334" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="343.2" y="363.9" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">6</text>
    <text x="406.3" y="356" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="454.3" y="284" width="150" height="100" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
    <circle cx="46" cy="462" r="22" fill="#4a8b23"/>
    <text x="46" y="472" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">d</text>
    <text x="100" y="491.2" font-family="${FONT}" font-size="81.2" font-weight="900" fill="#2b2b2b" text-anchor="start">6</text>
    <text x="176.8" y="454.4" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">7</text>
    <line x1="151" y1="462" x2="202.7" y2="462" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="176.8" y="491.9" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">10</text>
    <text x="250.7" y="484" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="298.7" y="491.2" font-family="${FONT}" font-size="81.2" font-weight="900" fill="#2b2b2b" text-anchor="start">1</text>
    <text x="375.5" y="454.4" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">9</text>
    <line x1="349.7" y1="462" x2="401.4" y2="462" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="375.5" y="491.9" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">10</text>
    <text x="449.4" y="484" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="497.4" y="412" width="150" height="100" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
  </svg>`,

  ANS_26: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    <rect x="0" y="0" width="720" height="320" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="718.5" height="318.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <g transform="translate(192 76) scale(-7 7)" fill="none" stroke="#1a5fa8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></g>
    <text x="470" y="140.5" font-family="${FONT}" font-size="116" font-weight="900" fill="#1a5fa8" text-anchor="middle">2</text>
    <line x1="419.5" y1="166" x2="520.5" y2="166" stroke="#1a5fa8" stroke-width="8.3" stroke-linecap="round"/>
    <text x="470" y="265.8" font-family="${FONT}" font-size="116" font-weight="900" fill="#1a5fa8" text-anchor="middle">6</text>
  </svg>`,

  ANS_34: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    <rect x="0" y="0" width="720" height="320" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="718.5" height="318.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <g transform="translate(130 76) scale(7)" fill="none" stroke="#c25e12" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></g>
    <text x="470" y="140.5" font-family="${FONT}" font-size="116" font-weight="900" fill="#c25e12" text-anchor="middle">3</text>
    <line x1="419.5" y1="166" x2="520.5" y2="166" stroke="#c25e12" stroke-width="8.3" stroke-linecap="round"/>
    <text x="470" y="265.8" font-family="${FONT}" font-size="116" font-weight="900" fill="#c25e12" text-anchor="middle">4</text>
  </svg>`,

  SAME_BOTTOM: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 500" class="w-full h-full">
    <rect x="0" y="0" width="840" height="500" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="498.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="70" y="97" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text>
    <line x1="48.2" y1="108" x2="91.8" y2="108" stroke="#2b2b2b" stroke-width="3.6" stroke-linecap="round"/>
    <text x="70" y="151" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text>
    <text x="140" y="124" font-family="${FONT}" font-size="48" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="210" y="97" font-family="${FONT}" font-size="50" font-weight="900" fill="#c25e12" text-anchor="middle">2</text>
    <line x1="188.2" y1="108" x2="231.8" y2="108" stroke="#c25e12" stroke-width="3.6" stroke-linecap="round"/>
    <text x="210" y="151" font-family="${FONT}" font-size="50" font-weight="900" fill="#c25e12" text-anchor="middle">4</text>
    <rect x="290" y="62" width="130" height="76" fill="#6cbfd4"/>
    <rect x="420" y="62" width="130" height="76" fill="#6cbfd4"/>
    <rect x="550" y="62" width="130" height="76" fill="#ffffff"/>
    <rect x="680" y="62" width="130" height="76" fill="#ffffff"/>
    <line x1="420" y1="62" x2="420" y2="138" stroke="#c25e12" stroke-width="4" stroke-linecap="round" stroke-dasharray="9 6"/>
    <line x1="550" y1="62" x2="550" y2="138" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="680" y1="62" x2="680" y2="138" stroke="#c25e12" stroke-width="4" stroke-linecap="round" stroke-dasharray="9 6"/>
    <rect x="290" y="62" width="520" height="76" fill="none" stroke="#2b2b2b" stroke-width="4"/>
    <text x="70" y="288" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="210" y="257" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text>
    <line x1="188.2" y1="268" x2="231.8" y2="268" stroke="#2b2b2b" stroke-width="3.6" stroke-linecap="round"/>
    <text x="210" y="311" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text>
    <rect x="290" y="222" width="130" height="76" fill="#f3b98a"/>
    <rect x="420" y="222" width="130" height="76" fill="#ffffff"/>
    <rect x="550" y="222" width="130" height="76" fill="#ffffff"/>
    <rect x="680" y="222" width="130" height="76" fill="#ffffff"/>
    <line x1="420" y1="222" x2="420" y2="298" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="550" y1="222" x2="550" y2="298" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="680" y1="222" x2="680" y2="298" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <rect x="290" y="222" width="520" height="76" fill="none" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="40" y1="360" x2="800" y2="360" stroke="#cfd8dc" stroke-width="2" stroke-linecap="round"/>
    <text x="140" y="452" font-family="${FONT}" font-size="48" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="210" y="423" font-family="${FONT}" font-size="50" font-weight="900" fill="#2f6b12" text-anchor="middle">3</text>
    <line x1="188.2" y1="434" x2="231.8" y2="434" stroke="#2f6b12" stroke-width="3.6" stroke-linecap="round"/>
    <text x="210" y="477" font-family="${FONT}" font-size="50" font-weight="900" fill="#2f6b12" text-anchor="middle">4</text>
    <rect x="290" y="390" width="130" height="76" fill="#6cbfd4"/>
    <rect x="420" y="390" width="130" height="76" fill="#6cbfd4"/>
    <rect x="550" y="390" width="130" height="76" fill="#f3b98a"/>
    <rect x="680" y="390" width="130" height="76" fill="#ffffff"/>
    <line x1="420" y1="390" x2="420" y2="466" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="550" y1="390" x2="550" y2="466" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="680" y1="390" x2="680" y2="466" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <rect x="290" y="390" width="520" height="76" fill="none" stroke="#2b2b2b" stroke-width="4"/>
  </svg>`,

  DIFF_SUMS: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <circle cx="46" cy="78" r="22" fill="#4a8b23"/>
    <text x="46" y="88" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">a</text>
    <text x="100" y="107.2" font-family="${FONT}" font-size="81.2" font-weight="900" fill="#2b2b2b" text-anchor="start">1</text>
    <text x="166.1" y="70.4" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text>
    <line x1="151" y1="78" x2="181.2" y2="78" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="166.1" y="107.9" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text>
    <text x="229.2" y="100" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="277.2" y="107.2" font-family="${FONT}" font-size="81.2" font-weight="900" fill="#2b2b2b" text-anchor="start">4</text>
    <text x="343.2" y="70.4" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <line x1="328.1" y1="78" x2="358.3" y2="78" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="343.2" y="107.9" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">8</text>
    <text x="406.3" y="100" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="454.3" y="28" width="150" height="100" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
    <circle cx="46" cy="206" r="22" fill="#4a8b23"/>
    <text x="46" y="216" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">b</text>
    <text x="100" y="235.2" font-family="${FONT}" font-size="81.2" font-weight="900" fill="#2b2b2b" text-anchor="start">2</text>
    <text x="166.1" y="198.4" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text>
    <line x1="151" y1="206" x2="181.2" y2="206" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="166.1" y="235.9" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <text x="229.2" y="228" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="277.2" y="235.2" font-family="${FONT}" font-size="81.2" font-weight="900" fill="#2b2b2b" text-anchor="start">3</text>
    <text x="343.2" y="198.4" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text>
    <line x1="328.1" y1="206" x2="358.3" y2="206" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="343.2" y="235.9" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">9</text>
    <text x="406.3" y="228" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="454.3" y="156" width="150" height="100" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
    <circle cx="46" cy="334" r="22" fill="#4a8b23"/>
    <text x="46" y="344" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">c</text>
    <text x="100" y="363.2" font-family="${FONT}" font-size="81.2" font-weight="900" fill="#2b2b2b" text-anchor="start">4</text>
    <text x="166.1" y="326.4" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <line x1="151" y1="334" x2="181.2" y2="334" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="166.1" y="363.9" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text>
    <text x="229.2" y="356" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="277.2" y="363.2" font-family="${FONT}" font-size="81.2" font-weight="900" fill="#2b2b2b" text-anchor="start">1</text>
    <text x="343.2" y="326.4" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <line x1="328.1" y1="334" x2="358.3" y2="334" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="343.2" y="363.9" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">8</text>
    <text x="406.3" y="356" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="454.3" y="284" width="150" height="100" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
    <circle cx="46" cy="462" r="22" fill="#4a8b23"/>
    <text x="46" y="472" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">d</text>
    <text x="100" y="491.2" font-family="${FONT}" font-size="81.2" font-weight="900" fill="#2b2b2b" text-anchor="start">1</text>
    <text x="166.1" y="454.4" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text>
    <line x1="151" y1="462" x2="181.2" y2="462" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="166.1" y="491.9" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text>
    <text x="229.2" y="484" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="277.2" y="491.2" font-family="${FONT}" font-size="81.2" font-weight="900" fill="#2b2b2b" text-anchor="start">2</text>
    <text x="343.2" y="454.4" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text>
    <line x1="328.1" y1="462" x2="358.3" y2="462" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="343.2" y="491.9" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <text x="406.3" y="484" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="454.3" y="412" width="150" height="100" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
    <text x="624.3" y="472" font-family="${FONT}" font-size="26" font-weight="bold" fill="#c25e12" text-anchor="start">sixths</text>
  </svg>`,

  BOOK_WORDS: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <rect x="24" y="40" width="792" height="112" rx="12" fill="#fdf6ee" stroke="#e6d6bd" stroke-width="2"/>
    <text x="48" y="86" font-family="${FONT}" font-size="32" font-weight="900" fill="#c25e12" text-anchor="start">Write down an estimate first.</text>
    <text x="48" y="132" font-family="${FONT}" font-size="28" font-weight="bold" fill="#2b2b2b" text-anchor="start">Add the whole numbers. Between which two?</text>
    <rect x="24" y="168" width="792" height="112" rx="12" fill="#ffffff" stroke="#e6d6bd" stroke-width="2"/>
    <text x="48" y="214" font-family="${FONT}" font-size="32" font-weight="900" fill="#c25e12" text-anchor="start">Write it in its simplest form.</text>
    <text x="48" y="260" font-family="${FONT}" font-size="28" font-weight="bold" fill="#2b2b2b" text-anchor="start">Divide the top and the bottom.</text>
    <rect x="24" y="296" width="792" height="112" rx="12" fill="#fdf6ee" stroke="#e6d6bd" stroke-width="2"/>
    <text x="48" y="342" font-family="${FONT}" font-size="32" font-weight="900" fill="#c25e12" text-anchor="start">Is he correct? Explain your answer.</text>
    <text x="48" y="388" font-family="${FONT}" font-size="28" font-weight="bold" fill="#2b2b2b" text-anchor="start">Yes, because …  or  No, because …</text>
    <rect x="24" y="424" width="792" height="112" rx="12" fill="#ffffff" stroke="#e6d6bd" stroke-width="2"/>
    <text x="48" y="470" font-family="${FONT}" font-size="32" font-weight="900" fill="#c25e12" text-anchor="start">Show all your working.</text>
    <text x="48" y="516" font-family="${FONT}" font-size="28" font-weight="bold" fill="#2b2b2b" text-anchor="start">Write every step.</text>
  </svg>`,

  DRAW_THIS: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <rect x="20" y="30" width="150" height="104" rx="8" fill="#ffffff" stroke="#2b2b2b" stroke-width="3"/>
    <text x="60.2" y="103.1" font-family="${FONT}" font-size="69.6" font-weight="900" fill="#2b2b2b" text-anchor="start">5</text>
    <text x="116.8" y="71.5" font-family="${FONT}" font-size="29.8" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <line x1="103.9" y1="78" x2="129.8" y2="78" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="116.8" y="103.6" font-family="${FONT}" font-size="29.8" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <text x="195" y="98" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <rect x="220" y="30" width="150" height="104" rx="8" fill="#ffffff" stroke="#2b2b2b" stroke-width="3"/>
    <text x="260.2" y="103.1" font-family="${FONT}" font-size="69.6" font-weight="900" fill="#2b2b2b" text-anchor="start">2</text>
    <text x="316.8" y="71.5" font-family="${FONT}" font-size="29.8" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text>
    <line x1="303.9" y1="78" x2="329.8" y2="78" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="316.8" y="103.6" font-family="${FONT}" font-size="29.8" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <line x1="95" y1="136" x2="60.8" y2="180.6" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <path d="M 52 192 L 55.7 174.4 L 68.1 183.9 Z" fill="#2b2b2b"/>
    <line x1="95" y1="136" x2="129.2" y2="180.6" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <path d="M 138 192 L 121.9 183.9 L 134.3 174.4 Z" fill="#2b2b2b"/>
    <line x1="295" y1="136" x2="260.8" y2="180.6" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <path d="M 252 192 L 255.7 174.4 L 268.1 183.9 Z" fill="#2b2b2b"/>
    <line x1="295" y1="136" x2="329.2" y2="180.6" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <path d="M 338 192 L 321.9 183.9 L 334.3 174.4 Z" fill="#2b2b2b"/>
    <rect x="20" y="194" width="64" height="110" rx="6" fill="#c9d6e3" stroke="#2b2b2b" stroke-width="3"/>
    <text x="52" y="268" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <rect x="106" y="194" width="64" height="110" rx="6" fill="#fbe7d3" stroke="#2b2b2b" stroke-width="3"/>
    <text x="138" y="241.1" font-family="${FONT}" font-size="36" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <line x1="122.3" y1="249" x2="153.7" y2="249" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="138" y="280" font-family="${FONT}" font-size="36" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <rect x="220" y="194" width="64" height="110" rx="6" fill="#c9d6e3" stroke="#2b2b2b" stroke-width="3"/>
    <text x="252" y="268" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text>
    <rect x="306" y="194" width="64" height="110" rx="6" fill="#fbe7d3" stroke="#2b2b2b" stroke-width="3"/>
    <text x="338" y="241.1" font-family="${FONT}" font-size="36" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text>
    <line x1="322.3" y1="249" x2="353.7" y2="249" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="338" y="280" font-family="${FONT}" font-size="36" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <path d="M 386 238.9 L 413.5 238.9 L 413.5 226 L 436 249 L 413.5 272 L 413.5 259.1 L 386 259.1 Z" fill="#9aa5b1"/>
    <rect x="452" y="110" width="64" height="92" rx="6" fill="#c9d6e3" stroke="#2b2b2b" stroke-width="3"/>
    <text x="484" y="174" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <rect x="552" y="110" width="64" height="92" rx="6" fill="#c9d6e3" stroke="#2b2b2b" stroke-width="3"/>
    <text x="584" y="174" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text>
    <rect x="652" y="110" width="64" height="92" rx="6" fill="#e4f1da" stroke="#2b2b2b" stroke-width="3"/>
    <text x="684" y="174" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">7</text>
    <text x="536" y="172" font-family="${FONT}" font-size="42" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="636" y="172" font-family="${FONT}" font-size="42" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="452" y="230" width="64" height="110" rx="6" fill="#fbe7d3" stroke="#2b2b2b" stroke-width="3"/>
    <text x="484" y="277.1" font-family="${FONT}" font-size="36" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <line x1="468.3" y1="285" x2="499.7" y2="285" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="484" y="316" font-family="${FONT}" font-size="36" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <rect x="552" y="230" width="64" height="110" rx="6" fill="#fbe7d3" stroke="#2b2b2b" stroke-width="3"/>
    <text x="584" y="277.1" font-family="${FONT}" font-size="36" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text>
    <line x1="568.3" y1="285" x2="599.7" y2="285" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="584" y="316" font-family="${FONT}" font-size="36" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <rect x="652" y="230" width="64" height="110" rx="6" fill="#e4f1da" stroke="#2b2b2b" stroke-width="3"/>
    <text x="684" y="277.1" font-family="${FONT}" font-size="36" font-weight="900" fill="#2b2b2b" text-anchor="middle">7</text>
    <line x1="668.3" y1="285" x2="699.7" y2="285" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="684" y="316" font-family="${FONT}" font-size="36" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <text x="536" y="300" font-family="${FONT}" font-size="42" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="636" y="300" font-family="${FONT}" font-size="42" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="736" y="300" font-family="${FONT}" font-size="42" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="752" y="230" width="76" height="110" rx="6" fill="#e4f1da" stroke="#2b2b2b" stroke-width="3"/>
    <text x="761" y="298.9" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="start">1</text>
    <text x="808.2" y="272.5" font-family="${FONT}" font-size="24.8" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text>
    <line x1="797.4" y1="278" x2="819" y2="278" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="808.2" y="299.3" font-family="${FONT}" font-size="24.8" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <line x1="40" y1="380" x2="800" y2="380" stroke="#cfd8dc" stroke-width="2" stroke-linecap="round"/>
    <text x="300" y="470" font-family="${FONT}" font-size="30" font-weight="bold" fill="#c25e12" text-anchor="end">together</text>
    <text x="360" y="486" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">7</text>
    <text x="416" y="480" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="450" y="484.1" font-family="${FONT}" font-size="72.5" font-weight="900" fill="#2b2b2b" text-anchor="start">1</text>
    <text x="509" y="451.2" font-family="${FONT}" font-size="31" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text>
    <line x1="495.5" y1="458" x2="522.5" y2="458" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="509" y="484.7" font-family="${FONT}" font-size="31" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <text x="568" y="480" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="598" y="402" width="146" height="120" rx="10" fill="#e4f1da" stroke="#2f6b12" stroke-width="4"/>
    <text x="630.4" y="485.2" font-family="${FONT}" font-size="81.2" font-weight="900" fill="#2f6b12" text-anchor="start">8</text>
    <text x="696.5" y="448.4" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2f6b12" text-anchor="middle">2</text>
    <line x1="681.4" y1="456" x2="711.6" y2="456" stroke="#2f6b12" stroke-width="3" stroke-linecap="round"/>
    <text x="696.5" y="485.9" font-family="${FONT}" font-size="34.7" font-weight="900" fill="#2f6b12" text-anchor="middle">5</text>
  </svg>`,

  FENCE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <path d="M 420 50 L 570 470 L 270 470 Z" fill="#e4f1da" stroke="#6b4a2b" stroke-width="10" stroke-linejoin="round"/>
    <path d="M 420 50 L 570 470 L 270 470 Z" fill="none" stroke="#c49a6c" stroke-width="4" stroke-dasharray="14 10" stroke-linejoin="round"/>
    <ellipse cx="420" cy="400" rx="46" ry="36" fill="#9a8f84" stroke="#2b2b2b" stroke-width="3"/>
    <circle cx="420" cy="346" r="28" fill="#9a8f84" stroke="#2b2b2b" stroke-width="3"/>
    <path d="M 398 330 L 402 304 L 414 322 Z M 442 330 L 438 304 L 426 322 Z" fill="#9a8f84" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 408 344 q 4 -5 8 0 M 424 344 q 4 -5 8 0" fill="none" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <path d="M 464 406 q 40 -10 30 -50" fill="none" stroke="#2b2b2b" stroke-width="7" stroke-linecap="round"/>
    <path d="M 464 406 q 40 -10 30 -50" fill="none" stroke="#9a8f84" stroke-width="3" stroke-linecap="round"/>
    <text x="150.9" y="278.2" font-family="${FONT}" font-size="78.3" font-weight="900" fill="#2b2b2b" text-anchor="start">2</text>
    <text x="214.6" y="242.6" font-family="${FONT}" font-size="33.5" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text>
    <line x1="200" y1="250" x2="229.1" y2="250" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="214.6" y="278.8" font-family="${FONT}" font-size="33.5" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <text x="262" y="274" font-family="${FONT}" font-size="40" font-weight="bold" fill="#2b2b2b" text-anchor="start">m</text>
    <text x="560.9" y="278.2" font-family="${FONT}" font-size="78.3" font-weight="900" fill="#2b2b2b" text-anchor="start">2</text>
    <text x="624.6" y="242.6" font-family="${FONT}" font-size="33.5" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text>
    <line x1="610" y1="250" x2="639.1" y2="250" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="624.6" y="278.8" font-family="${FONT}" font-size="33.5" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <text x="672" y="274" font-family="${FONT}" font-size="40" font-weight="bold" fill="#2b2b2b" text-anchor="start">m</text>
    <text x="366.7" y="544" font-family="${FONT}" font-size="66.7" font-weight="900" fill="#2b2b2b" text-anchor="start">1</text>
    <text x="420.9" y="513.7" font-family="${FONT}" font-size="28.5" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text>
    <line x1="408.5" y1="520" x2="433.3" y2="520" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="420.9" y="544.5" font-family="${FONT}" font-size="28.5" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <text x="462" y="540" font-family="${FONT}" font-size="36" font-weight="bold" fill="#2b2b2b" text-anchor="start">m</text>
  </svg>`,
}
