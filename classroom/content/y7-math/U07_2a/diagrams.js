// content/y7-math/U07_2a/diagrams.js
// Teaching diagrams for 7.2 Part 1, Adding fractions.
//
// House rules (docs/LESSON-PLAYBOOK.md §5):
//  · every diagram opens with a white plate, so it reads on a light OR dark slide;
//  · every <text> is written out literally, so svg-audit measures all of them;
//  · `split` diagrams are about 840 wide; `showcase` diagrams are 1120×440.
//
// The picture language of 7.1 and 7.2 (Part 2), so the class never has to
// translate: a pizza is one whole, its filled slices are pizza and its empty ones
// dashed; the first fraction's slices have a red topping and the second's a green
// one; a BAR is one whole cut into equal parts, the first fraction teal and the
// second orange; orange dashed lines are new cuts; green is the answer.
//
//   PIC_COUNT / PIC_FINISH / PIC_MATCH   the three goals on "Today you will…"
//   STARTER          the starter: the real pizza, 3 slices for lunch and 2 for
//                    dinner; is it 5/8 or 5/16?
//   APPLES           3 apples + 2 apples = 5 apples; 3 eighths + 2 eighths = 5
//                    eighths (not 5 sixteenths)
//   SAME_DEN         3/8 + 2/8 = 5/8: how many? 3 + 2; what size? eighths
//   SUMS_SAME / SUMS_FINISH / SUMS_DIFF   the three whiteboard slides, no words
//   ANS_46 / ANS_23    vote 1 (8/12 with the smallest numbers): A 4/6, B 2/3
//   SIMPLEST         8/12 = 4/6 = 2/3 on bars: ÷ 2 twice, or ÷ 4 (the HCF) once
//   SIX_FIFTHS       3/5 + 3/5 = 6/5: one whole pizza and 1/5 = 1 1/5
//   ANS_212 / ANS_38   vote 2 (1/4 + 1/8): A 2/12, B 3/8
//   QUARTER_EIGHTH   Shop A's 1/4 = 2/8 (an orange cut), + Shop B's 1/8 = 3/8
//   THIRDS_QUARTERS  a third, a quarter, and an empty bar: what piece fits both?
//   DIFF_METHOD      1/3 + 1/4: LCM 12, × 4 and × 3, 4/12 + 3/12 = 7/12
//   DRAW_THIS        1/2 + 1/6 = 3/6 + 1/6 = 4/6 = 2/3 on bars
//   PIZZA_TEST       word problem 3: 3/4 of a Shop A pizza, 5/8 of a Shop B one
//
// Written by a generator that computes the coordinates; edit the numbers here
// directly if you need to.
import pizzaImg from './images/pizza.jpg'

const FONT = "Inter, 'Segoe UI', system-ui, sans-serif"

export const DIAGRAMS = {
  PIC_COUNT: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    <rect x="0" y="0" width="480" height="300" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="478.5" height="298.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <path d="M 120 82 L 120 24 A 58 58 0 0 1 161 41 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 120 82 L 120.9 33.3 A 48.7 48.7 0 0 1 153.8 47 Z" fill="#ffd66e"/>
    <circle cx="132.2" cy="52.5" r="5.8" fill="#c8442f"/>
    <path d="M 120 82 L 161 41 A 58 58 0 0 1 178 82 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 120 82 L 155 48.2 A 48.7 48.7 0 0 1 168.7 81.1 Z" fill="#ffd66e"/>
    <circle cx="149.5" cy="69.8" r="5.8" fill="#c8442f"/>
    <path d="M 120 82 L 178 82 A 58 58 0 0 1 161 123 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 120 82 L 168.7 82.9 A 48.7 48.7 0 0 1 155 115.8 Z" fill="#ffd66e"/>
    <circle cx="149.5" cy="94.2" r="5.8" fill="#c8442f"/>
    <path d="M 120 82 L 161 123 A 58 58 0 0 1 120 140 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 120 82 L 120 140 A 58 58 0 0 1 79 123 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 120 82 L 79 123 A 58 58 0 0 1 62 82 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 120 82 L 62 82 A 58 58 0 0 1 79 41 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 120 82 L 79 41 A 58 58 0 0 1 120 24 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <text x="240" y="102" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <path d="M 360 82 L 360 24 A 58 58 0 0 1 401 41 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 360 82 L 360.9 33.3 A 48.7 48.7 0 0 1 393.8 47 Z" fill="#ffd66e"/>
    <circle cx="372.2" cy="52.5" r="5.8" fill="#3f8f3a"/>
    <path d="M 360 82 L 401 41 A 58 58 0 0 1 418 82 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 360 82 L 395 48.2 A 48.7 48.7 0 0 1 408.7 81.1 Z" fill="#ffd66e"/>
    <circle cx="389.5" cy="69.8" r="5.8" fill="#3f8f3a"/>
    <path d="M 360 82 L 418 82 A 58 58 0 0 1 401 123 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 360 82 L 401 123 A 58 58 0 0 1 360 140 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 360 82 L 360 140 A 58 58 0 0 1 319 123 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 360 82 L 319 123 A 58 58 0 0 1 302 82 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 360 82 L 302 82 A 58 58 0 0 1 319 41 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 360 82 L 319 41 A 58 58 0 0 1 360 24 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <line x1="240" y1="156" x2="240" y2="177" stroke="#5b6770" stroke-width="4" stroke-linecap="round"/>
    <path d="M 240 192 L 231.8 177 L 248.2 177 Z" fill="#5b6770"/>
    <path d="M 240 246 L 240 202 A 44 44 0 0 1 271.1 214.9 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 240 246 L 240.6 209 A 37 37 0 0 1 265.7 219.4 Z" fill="#ffd66e"/>
    <circle cx="249.3" cy="223.6" r="4.4" fill="#c8442f"/>
    <path d="M 240 246 L 271.1 214.9 A 44 44 0 0 1 284 246 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 240 246 L 266.6 220.3 A 37 37 0 0 1 277 245.4 Z" fill="#ffd66e"/>
    <circle cx="262.4" cy="236.7" r="4.4" fill="#c8442f"/>
    <path d="M 240 246 L 284 246 A 44 44 0 0 1 271.1 277.1 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 240 246 L 277 246.6 A 37 37 0 0 1 266.6 271.7 Z" fill="#ffd66e"/>
    <circle cx="262.4" cy="255.3" r="4.4" fill="#c8442f"/>
    <path d="M 240 246 L 271.1 277.1 A 44 44 0 0 1 240 290 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 240 246 L 265.7 272.6 A 37 37 0 0 1 240.6 283 Z" fill="#ffd66e"/>
    <circle cx="249.3" cy="268.4" r="4.4" fill="#3f8f3a"/>
    <path d="M 240 246 L 240 290 A 44 44 0 0 1 208.9 277.1 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 240 246 L 239.4 283 A 37 37 0 0 1 214.3 272.6 Z" fill="#ffd66e"/>
    <circle cx="230.7" cy="268.4" r="4.4" fill="#3f8f3a"/>
    <path d="M 240 246 L 208.9 277.1 A 44 44 0 0 1 196 246 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 240 246 L 196 246 A 44 44 0 0 1 208.9 214.9 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 240 246 L 208.9 214.9 A 44 44 0 0 1 240 202 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <circle cx="240" cy="246" r="51" fill="none" stroke="#4a8b23" stroke-width="5"/>
  </svg>`,

  PIC_FINISH: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    <rect x="0" y="0" width="480" height="300" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="478.5" height="298.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <rect x="60" y="56" width="30" height="64" fill="#6cbfd4"/>
    <rect x="90" y="56" width="30" height="64" fill="#6cbfd4"/>
    <rect x="120" y="56" width="30" height="64" fill="#6cbfd4"/>
    <rect x="150" y="56" width="30" height="64" fill="#6cbfd4"/>
    <rect x="180" y="56" width="30" height="64" fill="#6cbfd4"/>
    <rect x="210" y="56" width="30" height="64" fill="#6cbfd4"/>
    <rect x="240" y="56" width="30" height="64" fill="#6cbfd4"/>
    <rect x="270" y="56" width="30" height="64" fill="#6cbfd4"/>
    <rect x="300" y="56" width="30" height="64" fill="#ffffff"/>
    <rect x="330" y="56" width="30" height="64" fill="#ffffff"/>
    <rect x="360" y="56" width="30" height="64" fill="#ffffff"/>
    <rect x="390" y="56" width="30" height="64" fill="#ffffff"/>
    <line x1="90" y1="56" x2="90" y2="120" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <line x1="120" y1="56" x2="120" y2="120" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <line x1="150" y1="56" x2="150" y2="120" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <line x1="180" y1="56" x2="180" y2="120" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <line x1="210" y1="56" x2="210" y2="120" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <line x1="240" y1="56" x2="240" y2="120" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <line x1="270" y1="56" x2="270" y2="120" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <line x1="300" y1="56" x2="300" y2="120" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <line x1="330" y1="56" x2="330" y2="120" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <line x1="360" y1="56" x2="360" y2="120" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <line x1="390" y1="56" x2="390" y2="120" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <rect x="60" y="56" width="360" height="64" fill="none" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="240" y1="134" x2="240" y2="157" stroke="#5b6770" stroke-width="4" stroke-linecap="round"/>
    <path d="M 240 172 L 231.8 157 L 248.2 157 Z" fill="#5b6770"/>
    <rect x="60" y="186" width="120" height="64" fill="#6cbfd4"/>
    <rect x="180" y="186" width="120" height="64" fill="#6cbfd4"/>
    <rect x="300" y="186" width="120" height="64" fill="#ffffff"/>
    <line x1="180" y1="186" x2="180" y2="250" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="300" y1="186" x2="300" y2="250" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <rect x="60" y="186" width="360" height="64" fill="none" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="300" y1="40" x2="300" y2="266" stroke="#c25e12" stroke-width="4" stroke-linecap="round" stroke-dasharray="9 6"/>
  </svg>`,

  PIC_MATCH: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    <rect x="0" y="0" width="480" height="300" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="478.5" height="298.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <rect x="30" y="50" width="47.5" height="56" fill="#6cbfd4"/>
    <rect x="77.5" y="50" width="47.5" height="56" fill="#ffffff"/>
    <rect x="125" y="50" width="47.5" height="56" fill="#ffffff"/>
    <rect x="172.5" y="50" width="47.5" height="56" fill="#ffffff"/>
    <line x1="77.5" y1="50" x2="77.5" y2="106" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="125" y1="50" x2="125" y2="106" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="172.5" y1="50" x2="172.5" y2="106" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <rect x="30" y="50" width="190" height="56" fill="none" stroke="#2b2b2b" stroke-width="4"/>
    <text x="240" y="92" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <rect x="260" y="50" width="23.8" height="56" fill="#f3b98a"/>
    <rect x="283.8" y="50" width="23.8" height="56" fill="#ffffff"/>
    <rect x="307.5" y="50" width="23.8" height="56" fill="#ffffff"/>
    <rect x="331.2" y="50" width="23.8" height="56" fill="#ffffff"/>
    <rect x="355" y="50" width="23.8" height="56" fill="#ffffff"/>
    <rect x="378.8" y="50" width="23.8" height="56" fill="#ffffff"/>
    <rect x="402.5" y="50" width="23.8" height="56" fill="#ffffff"/>
    <rect x="426.2" y="50" width="23.8" height="56" fill="#ffffff"/>
    <line x1="283.8" y1="50" x2="283.8" y2="106" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <line x1="307.5" y1="50" x2="307.5" y2="106" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <line x1="331.2" y1="50" x2="331.2" y2="106" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <line x1="355" y1="50" x2="355" y2="106" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <line x1="378.8" y1="50" x2="378.8" y2="106" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <line x1="402.5" y1="50" x2="402.5" y2="106" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <line x1="426.2" y1="50" x2="426.2" y2="106" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <rect x="260" y="50" width="190" height="56" fill="none" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="240" y1="128" x2="240" y2="151" stroke="#5b6770" stroke-width="4" stroke-linecap="round"/>
    <path d="M 240 166 L 231.8 151 L 248.2 151 Z" fill="#5b6770"/>
    <rect x="60" y="182" width="45" height="64" fill="#6cbfd4"/>
    <rect x="105" y="182" width="45" height="64" fill="#6cbfd4"/>
    <rect x="150" y="182" width="45" height="64" fill="#f3b98a"/>
    <rect x="195" y="182" width="45" height="64" fill="#ffffff"/>
    <rect x="240" y="182" width="45" height="64" fill="#ffffff"/>
    <rect x="285" y="182" width="45" height="64" fill="#ffffff"/>
    <rect x="330" y="182" width="45" height="64" fill="#ffffff"/>
    <rect x="375" y="182" width="45" height="64" fill="#ffffff"/>
    <line x1="105" y1="182" x2="105" y2="246" stroke="#c25e12" stroke-width="4" stroke-linecap="round" stroke-dasharray="9 6"/>
    <line x1="150" y1="182" x2="150" y2="246" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="195" y1="182" x2="195" y2="246" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="240" y1="182" x2="240" y2="246" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="285" y1="182" x2="285" y2="246" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="330" y1="182" x2="330" y2="246" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="375" y1="182" x2="375" y2="246" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <rect x="60" y="182" width="360" height="64" fill="none" stroke="#2b2b2b" stroke-width="4"/>
  </svg>`,

  STARTER: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <image href="${pizzaImg}" x="24" y="24" width="330" height="330" preserveAspectRatio="xMidYMid slice"/>
    <rect x="24" y="24" width="330" height="330" rx="10" fill="none" stroke="#e2e8f0" stroke-width="2"/>
    <circle cx="140" cy="79" r="20" fill="#1a5fa8" stroke="#ffffff" stroke-width="3"/>
    <text x="140" y="88" font-family="${FONT}" font-size="26" font-weight="900" fill="#ffffff" text-anchor="middle">1</text>
    <circle cx="244" cy="118" r="20" fill="#1a5fa8" stroke="#ffffff" stroke-width="3"/>
    <text x="244" y="127" font-family="${FONT}" font-size="26" font-weight="900" fill="#ffffff" text-anchor="middle">2</text>
    <circle cx="283" cy="162" r="20" fill="#1a5fa8" stroke="#ffffff" stroke-width="3"/>
    <text x="283" y="171" font-family="${FONT}" font-size="26" font-weight="900" fill="#ffffff" text-anchor="middle">3</text>
    <circle cx="268" cy="262" r="20" fill="#c25e12" stroke="#ffffff" stroke-width="3"/>
    <text x="268" y="271" font-family="${FONT}" font-size="26" font-weight="900" fill="#ffffff" text-anchor="middle">1</text>
    <circle cx="212" cy="300" r="20" fill="#c25e12" stroke="#ffffff" stroke-width="3"/>
    <text x="212" y="309" font-family="${FONT}" font-size="26" font-weight="900" fill="#ffffff" text-anchor="middle">2</text>
    <circle cx="420" cy="88" r="14" fill="#1a5fa8"/>
    <text x="446" y="100" font-family="${FONT}" font-size="38" font-weight="900" fill="#1a5fa8" text-anchor="start">lunch</text>
    <text x="690" y="78.8" font-family="${FONT}" font-size="60" font-weight="900" fill="#1a5fa8" text-anchor="middle">3</text>
    <line x1="663.9" y1="92" x2="716.1" y2="92" stroke="#1a5fa8" stroke-width="4.3" stroke-linecap="round"/>
    <text x="690" y="143.6" font-family="${FONT}" font-size="60" font-weight="900" fill="#1a5fa8" text-anchor="middle">8</text>
    <circle cx="420" cy="238" r="14" fill="#c25e12"/>
    <text x="446" y="250" font-family="${FONT}" font-size="38" font-weight="900" fill="#c25e12" text-anchor="start">dinner</text>
    <text x="690" y="228.8" font-family="${FONT}" font-size="60" font-weight="900" fill="#c25e12" text-anchor="middle">2</text>
    <line x1="663.9" y1="242" x2="716.1" y2="242" stroke="#c25e12" stroke-width="4.3" stroke-linecap="round"/>
    <text x="690" y="293.6" font-family="${FONT}" font-size="60" font-weight="900" fill="#c25e12" text-anchor="middle">8</text>
    <line x1="24" y1="384" x2="816" y2="384" stroke="#cfd8dc" stroke-width="2" stroke-linecap="round"/>
    <path d="M 110 470 L 110 404 A 66 66 0 0 1 156.7 423.3 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 110 470 L 111 414.6 A 55.4 55.4 0 0 1 148.5 430.1 Z" fill="#ffd66e"/>
    <circle cx="123.9" cy="436.5" r="6.6" fill="#c8442f"/>
    <path d="M 110 470 L 156.7 423.3 A 66 66 0 0 1 176 470 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 110 470 L 149.9 431.5 A 55.4 55.4 0 0 1 165.4 469 Z" fill="#ffd66e"/>
    <circle cx="143.5" cy="456.1" r="6.6" fill="#c8442f"/>
    <path d="M 110 470 L 176 470 A 66 66 0 0 1 156.7 516.7 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 110 470 L 165.4 471 A 55.4 55.4 0 0 1 149.9 508.5 Z" fill="#ffd66e"/>
    <circle cx="143.5" cy="483.9" r="6.6" fill="#c8442f"/>
    <path d="M 110 470 L 156.7 516.7 A 66 66 0 0 1 110 536 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 110 470 L 148.5 509.9 A 55.4 55.4 0 0 1 111 525.4 Z" fill="#ffd66e"/>
    <circle cx="123.9" cy="503.5" r="6.6" fill="#3f8f3a"/>
    <path d="M 110 470 L 110 536 A 66 66 0 0 1 63.3 516.7 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 110 470 L 109 525.4 A 55.4 55.4 0 0 1 71.5 509.9 Z" fill="#ffd66e"/>
    <circle cx="96.1" cy="503.5" r="6.6" fill="#3f8f3a"/>
    <path d="M 110 470 L 63.3 516.7 A 66 66 0 0 1 44 470 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 110 470 L 44 470 A 66 66 0 0 1 63.3 423.3 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 110 470 L 63.3 423.3 A 66 66 0 0 1 110 404 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <text x="250" y="449.7" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <line x1="225.6" y1="462" x2="274.4" y2="462" stroke="#2b2b2b" stroke-width="4" stroke-linecap="round"/>
    <text x="250" y="510.2" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">8</text>
    <text x="312" y="482" font-family="${FONT}" font-size="56" font-weight="900" fill="#5b6770" text-anchor="middle">?</text>
    <path d="M 500 470 L 500 404 A 66 66 0 0 1 525.3 409 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 500 470 L 501 414.6 A 55.4 55.4 0 0 1 520.3 418.4 Z" fill="#ffd66e"/>
    <circle cx="508" cy="429.9" r="4.6" fill="#c8442f"/>
    <path d="M 500 470 L 525.3 409 A 66 66 0 0 1 546.7 423.3 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 500 470 L 522.1 419.2 A 55.4 55.4 0 0 1 538.5 430.1 Z" fill="#ffd66e"/>
    <circle cx="522.7" cy="436" r="4.6" fill="#c8442f"/>
    <path d="M 500 470 L 546.7 423.3 A 66 66 0 0 1 561 444.7 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 500 470 L 539.9 431.5 A 55.4 55.4 0 0 1 550.8 447.9 Z" fill="#ffd66e"/>
    <circle cx="534" cy="447.3" r="4.6" fill="#c8442f"/>
    <path d="M 500 470 L 561 444.7 A 66 66 0 0 1 566 470 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 500 470 L 551.6 449.7 A 55.4 55.4 0 0 1 555.4 469 Z" fill="#ffd66e"/>
    <circle cx="540.1" cy="462" r="4.6" fill="#3f8f3a"/>
    <path d="M 500 470 L 566 470 A 66 66 0 0 1 561 495.3 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 500 470 L 555.4 471 A 55.4 55.4 0 0 1 551.6 490.3 Z" fill="#ffd66e"/>
    <circle cx="540.1" cy="478" r="4.6" fill="#3f8f3a"/>
    <path d="M 500 470 L 561 495.3 A 66 66 0 0 1 546.7 516.7 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 500 470 L 546.7 516.7 A 66 66 0 0 1 525.3 531 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 500 470 L 525.3 531 A 66 66 0 0 1 500 536 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 500 470 L 500 536 A 66 66 0 0 1 474.7 531 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 500 470 L 474.7 531 A 66 66 0 0 1 453.3 516.7 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 500 470 L 453.3 516.7 A 66 66 0 0 1 439 495.3 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 500 470 L 439 495.3 A 66 66 0 0 1 434 470 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 500 470 L 434 470 A 66 66 0 0 1 439 444.7 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 500 470 L 439 444.7 A 66 66 0 0 1 453.3 423.3 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 500 470 L 453.3 423.3 A 66 66 0 0 1 474.7 409 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 500 470 L 474.7 409 A 66 66 0 0 1 500 404 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <text x="650" y="449.7" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <line x1="608.3" y1="462" x2="691.7" y2="462" stroke="#2b2b2b" stroke-width="4" stroke-linecap="round"/>
    <text x="650" y="510.2" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">16</text>
    <text x="730" y="482" font-family="${FONT}" font-size="56" font-weight="900" fill="#5b6770" text-anchor="middle">?</text>
  </svg>`,

  APPLES: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1120 440" class="w-full h-full">
    <rect x="0" y="0" width="1120" height="440" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="1118.5" height="438.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <path d="M 104 74 C 72.8 62 71.6 106.4 95.6 116 C 100.4 117.9 107.6 117.9 112.4 116 C 136.4 106.4 135.2 62 104 74 Z" fill="#d94a3a" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <line x1="104" y1="74" x2="107.6" y2="60.8" stroke="#6f4a25" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="116" cy="64.4" rx="9.1" ry="4.3" fill="#4a8b23" transform="rotate(-25 116 64.4)"/>
    <path d="M 168 74 C 136.8 62 135.6 106.4 159.6 116 C 164.4 117.9 171.6 117.9 176.4 116 C 200.4 106.4 199.2 62 168 74 Z" fill="#d94a3a" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <line x1="168" y1="74" x2="171.6" y2="60.8" stroke="#6f4a25" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="180" cy="64.4" rx="9.1" ry="4.3" fill="#4a8b23" transform="rotate(-25 180 64.4)"/>
    <path d="M 232 74 C 200.8 62 199.6 106.4 223.6 116 C 228.4 117.9 235.6 117.9 240.4 116 C 264.4 106.4 263.2 62 232 74 Z" fill="#d94a3a" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <line x1="232" y1="74" x2="235.6" y2="60.8" stroke="#6f4a25" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="244" cy="64.4" rx="9.1" ry="4.3" fill="#4a8b23" transform="rotate(-25 244 64.4)"/>
    <path d="M 417 74 C 385.8 62 384.6 106.4 408.6 116 C 413.4 117.9 420.6 117.9 425.4 116 C 449.4 106.4 448.2 62 417 74 Z" fill="#d94a3a" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <line x1="417" y1="74" x2="420.6" y2="60.8" stroke="#6f4a25" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="429" cy="64.4" rx="9.1" ry="4.3" fill="#4a8b23" transform="rotate(-25 429 64.4)"/>
    <path d="M 481 74 C 449.8 62 448.6 106.4 472.6 116 C 477.4 117.9 484.6 117.9 489.4 116 C 513.4 106.4 512.2 62 481 74 Z" fill="#d94a3a" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <line x1="481" y1="74" x2="484.6" y2="60.8" stroke="#6f4a25" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="493" cy="64.4" rx="9.1" ry="4.3" fill="#4a8b23" transform="rotate(-25 493 64.4)"/>
    <path d="M 668 74 C 636.8 62 635.6 106.4 659.6 116 C 664.4 117.9 671.6 117.9 676.4 116 C 700.4 106.4 699.2 62 668 74 Z" fill="#d94a3a" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <line x1="668" y1="74" x2="671.6" y2="60.8" stroke="#6f4a25" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="680" cy="64.4" rx="9.1" ry="4.3" fill="#4a8b23" transform="rotate(-25 680 64.4)"/>
    <path d="M 732 74 C 700.8 62 699.6 106.4 723.6 116 C 728.4 117.9 735.6 117.9 740.4 116 C 764.4 106.4 763.2 62 732 74 Z" fill="#d94a3a" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <line x1="732" y1="74" x2="735.6" y2="60.8" stroke="#6f4a25" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="744" cy="64.4" rx="9.1" ry="4.3" fill="#4a8b23" transform="rotate(-25 744 64.4)"/>
    <path d="M 796 74 C 764.8 62 763.6 106.4 787.6 116 C 792.4 117.9 799.6 117.9 804.4 116 C 828.4 106.4 827.2 62 796 74 Z" fill="#d94a3a" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <line x1="796" y1="74" x2="799.6" y2="60.8" stroke="#6f4a25" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="808" cy="64.4" rx="9.1" ry="4.3" fill="#4a8b23" transform="rotate(-25 808 64.4)"/>
    <path d="M 860 74 C 828.8 62 827.6 106.4 851.6 116 C 856.4 117.9 863.6 117.9 868.4 116 C 892.4 106.4 891.2 62 860 74 Z" fill="#d94a3a" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <line x1="860" y1="74" x2="863.6" y2="60.8" stroke="#6f4a25" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="872" cy="64.4" rx="9.1" ry="4.3" fill="#4a8b23" transform="rotate(-25 872 64.4)"/>
    <path d="M 924 74 C 892.8 62 891.6 106.4 915.6 116 C 920.4 117.9 927.6 117.9 932.4 116 C 956.4 106.4 955.2 62 924 74 Z" fill="#d94a3a" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <line x1="924" y1="74" x2="927.6" y2="60.8" stroke="#6f4a25" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="936" cy="64.4" rx="9.1" ry="4.3" fill="#4a8b23" transform="rotate(-25 936 64.4)"/>
    <text x="168" y="178" font-family="${FONT}" font-size="38" font-weight="900" fill="#2b2b2b" text-anchor="middle">3 apples</text>
    <text x="330" y="112" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="449" y="178" font-family="${FONT}" font-size="38" font-weight="900" fill="#2b2b2b" text-anchor="middle">2 apples</text>
    <text x="580" y="112" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="796" y="178" font-family="${FONT}" font-size="38" font-weight="900" fill="#2f6b12" text-anchor="middle">5 apples</text>
    <line x1="40" y1="214" x2="1080" y2="214" stroke="#cfd8dc" stroke-width="2" stroke-linecap="round"/>
    <path d="M 168 300 L 168 242 A 58 58 0 0 1 209 259 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 168 300 L 168.9 251.3 A 48.7 48.7 0 0 1 201.8 265 Z" fill="#ffd66e"/>
    <circle cx="180.2" cy="270.5" r="5.8" fill="#c8442f"/>
    <path d="M 168 300 L 209 259 A 58 58 0 0 1 226 300 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 168 300 L 203 266.2 A 48.7 48.7 0 0 1 216.7 299.1 Z" fill="#ffd66e"/>
    <circle cx="197.5" cy="287.8" r="5.8" fill="#c8442f"/>
    <path d="M 168 300 L 226 300 A 58 58 0 0 1 209 341 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 168 300 L 216.7 300.9 A 48.7 48.7 0 0 1 203 333.8 Z" fill="#ffd66e"/>
    <circle cx="197.5" cy="312.2" r="5.8" fill="#c8442f"/>
    <path d="M 168 300 L 209 341 A 58 58 0 0 1 168 358 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 168 300 L 168 358 A 58 58 0 0 1 127 341 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 168 300 L 127 341 A 58 58 0 0 1 110 300 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 168 300 L 110 300 A 58 58 0 0 1 127 259 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 168 300 L 127 259 A 58 58 0 0 1 168 242 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <text x="168" y="400" font-family="${FONT}" font-size="38" font-weight="900" fill="#2b2b2b" text-anchor="middle">3 eighths</text>
    <text x="330" y="320" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <path d="M 449 300 L 449 242 A 58 58 0 0 1 490 259 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 449 300 L 449.9 251.3 A 48.7 48.7 0 0 1 482.8 265 Z" fill="#ffd66e"/>
    <circle cx="461.2" cy="270.5" r="5.8" fill="#3f8f3a"/>
    <path d="M 449 300 L 490 259 A 58 58 0 0 1 507 300 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 449 300 L 484 266.2 A 48.7 48.7 0 0 1 497.7 299.1 Z" fill="#ffd66e"/>
    <circle cx="478.5" cy="287.8" r="5.8" fill="#3f8f3a"/>
    <path d="M 449 300 L 507 300 A 58 58 0 0 1 490 341 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 449 300 L 490 341 A 58 58 0 0 1 449 358 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 449 300 L 449 358 A 58 58 0 0 1 408 341 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 449 300 L 408 341 A 58 58 0 0 1 391 300 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 449 300 L 391 300 A 58 58 0 0 1 408 259 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 449 300 L 408 259 A 58 58 0 0 1 449 242 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <text x="449" y="400" font-family="${FONT}" font-size="38" font-weight="900" fill="#2b2b2b" text-anchor="middle">2 eighths</text>
    <text x="580" y="320" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <path d="M 796 300 L 796 242 A 58 58 0 0 1 837 259 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 796 300 L 796.9 251.3 A 48.7 48.7 0 0 1 829.8 265 Z" fill="#ffd66e"/>
    <circle cx="808.2" cy="270.5" r="5.8" fill="#c8442f"/>
    <path d="M 796 300 L 837 259 A 58 58 0 0 1 854 300 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 796 300 L 831 266.2 A 48.7 48.7 0 0 1 844.7 299.1 Z" fill="#ffd66e"/>
    <circle cx="825.5" cy="287.8" r="5.8" fill="#c8442f"/>
    <path d="M 796 300 L 854 300 A 58 58 0 0 1 837 341 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 796 300 L 844.7 300.9 A 48.7 48.7 0 0 1 831 333.8 Z" fill="#ffd66e"/>
    <circle cx="825.5" cy="312.2" r="5.8" fill="#c8442f"/>
    <path d="M 796 300 L 837 341 A 58 58 0 0 1 796 358 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 796 300 L 829.8 335 A 48.7 48.7 0 0 1 796.9 348.7 Z" fill="#ffd66e"/>
    <circle cx="808.2" cy="329.5" r="5.8" fill="#3f8f3a"/>
    <path d="M 796 300 L 796 358 A 58 58 0 0 1 755 341 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 796 300 L 795.1 348.7 A 48.7 48.7 0 0 1 762.2 335 Z" fill="#ffd66e"/>
    <circle cx="783.8" cy="329.5" r="5.8" fill="#3f8f3a"/>
    <path d="M 796 300 L 755 341 A 58 58 0 0 1 738 300 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 796 300 L 738 300 A 58 58 0 0 1 755 259 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 796 300 L 755 259 A 58 58 0 0 1 796 242 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <circle cx="796" cy="300" r="65" fill="none" stroke="#4a8b23" stroke-width="5"/>
    <text x="796" y="400" font-family="${FONT}" font-size="38" font-weight="900" fill="#2f6b12" text-anchor="middle">5 eighths</text>
    <line x1="976" y1="246" x2="1008" y2="278" stroke="#c8102e" stroke-width="6" stroke-linecap="round"/>
    <line x1="1008" y1="246" x2="976" y2="278" stroke="#c8102e" stroke-width="6" stroke-linecap="round"/>
    <text x="992" y="318" font-family="${FONT}" font-size="30" font-weight="900" fill="#c8102e" text-anchor="middle">not</text>
    <text x="992" y="354" font-family="${FONT}" font-size="30" font-weight="900" fill="#c8102e" text-anchor="middle">5 sixteenths</text>
  </svg>`,

  SAME_DEN: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="100" y="128.9" font-family="${FONT}" font-size="96" font-weight="900" fill="#1a5fa8" text-anchor="middle">3</text>
    <line x1="58.2" y1="150" x2="141.8" y2="150" stroke="#1a5fa8" stroke-width="6.9" stroke-linecap="round"/>
    <text x="100" y="232.6" font-family="${FONT}" font-size="96" font-weight="900" fill="#1a5fa8" text-anchor="middle">8</text>
    <text x="205" y="180" font-family="${FONT}" font-size="72" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="310" y="128.9" font-family="${FONT}" font-size="96" font-weight="900" fill="#c25e12" text-anchor="middle">2</text>
    <line x1="268.2" y1="150" x2="351.8" y2="150" stroke="#c25e12" stroke-width="6.9" stroke-linecap="round"/>
    <text x="310" y="232.6" font-family="${FONT}" font-size="96" font-weight="900" fill="#c25e12" text-anchor="middle">8</text>
    <text x="415" y="180" font-family="${FONT}" font-size="72" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="520" y="128.9" font-family="${FONT}" font-size="96" font-weight="900" fill="#2f6b12" text-anchor="middle">5</text>
    <line x1="478.2" y1="150" x2="561.8" y2="150" stroke="#2f6b12" stroke-width="6.9" stroke-linecap="round"/>
    <text x="520" y="232.6" font-family="${FONT}" font-size="96" font-weight="900" fill="#2f6b12" text-anchor="middle">8</text>
    <line x1="578" y1="105" x2="618" y2="105" stroke="#5b6770" stroke-width="3" stroke-linecap="round"/>
    <text x="630" y="100" font-family="${FONT}" font-size="32" font-weight="900" fill="#2f6b12" text-anchor="start">how many?</text>
    <text x="630" y="138" font-family="${FONT}" font-size="30" font-weight="700" fill="#5b6770" text-anchor="start">3 + 2 = 5</text>
    <line x1="578" y1="210" x2="618" y2="210" stroke="#5b6770" stroke-width="3" stroke-linecap="round"/>
    <text x="630" y="214" font-family="${FONT}" font-size="32" font-weight="900" fill="#0087a8" text-anchor="start">what size?</text>
    <text x="630" y="252" font-family="${FONT}" font-size="30" font-weight="700" fill="#5b6770" text-anchor="start">eighths</text>
    <rect x="60" y="330" width="90" height="84" fill="#6cbfd4"/>
    <rect x="150" y="330" width="90" height="84" fill="#6cbfd4"/>
    <rect x="240" y="330" width="90" height="84" fill="#6cbfd4"/>
    <rect x="330" y="330" width="90" height="84" fill="#f3b98a"/>
    <rect x="420" y="330" width="90" height="84" fill="#f3b98a"/>
    <rect x="510" y="330" width="90" height="84" fill="#ffffff"/>
    <rect x="600" y="330" width="90" height="84" fill="#ffffff"/>
    <rect x="690" y="330" width="90" height="84" fill="#ffffff"/>
    <line x1="150" y1="330" x2="150" y2="414" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="240" y1="330" x2="240" y2="414" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="330" y1="330" x2="330" y2="414" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="420" y1="330" x2="420" y2="414" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="510" y1="330" x2="510" y2="414" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="600" y1="330" x2="600" y2="414" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="690" y1="330" x2="690" y2="414" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <rect x="60" y="330" width="720" height="84" fill="none" stroke="#2b2b2b" stroke-width="4"/>
    <text x="105" y="460" font-family="${FONT}" font-size="30" font-weight="900" fill="#5b6770" text-anchor="middle">1</text>
    <text x="195" y="460" font-family="${FONT}" font-size="30" font-weight="900" fill="#5b6770" text-anchor="middle">2</text>
    <text x="285" y="460" font-family="${FONT}" font-size="30" font-weight="900" fill="#5b6770" text-anchor="middle">3</text>
    <text x="375" y="460" font-family="${FONT}" font-size="30" font-weight="900" fill="#5b6770" text-anchor="middle">4</text>
    <text x="465" y="460" font-family="${FONT}" font-size="30" font-weight="900" fill="#5b6770" text-anchor="middle">5</text>
  </svg>`,

  SUMS_SAME: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <circle cx="46" cy="78" r="22" fill="#4a8b23"/>
    <text x="46" y="88" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">a</text>
    <text x="130" y="66.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text>
    <line x1="107.4" y1="78" x2="152.6" y2="78" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/>
    <text x="130" y="122.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <text x="203" y="98" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="280" y="66.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <line x1="257.4" y1="78" x2="302.6" y2="78" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/>
    <text x="280" y="122.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <text x="353" y="98" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="393" y="28" width="140" height="100" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
    <circle cx="46" cy="206" r="22" fill="#4a8b23"/>
    <text x="46" y="216" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">b</text>
    <text x="130" y="194.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text>
    <line x1="107.4" y1="206" x2="152.6" y2="206" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/>
    <text x="130" y="250.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">9</text>
    <text x="203" y="226" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="280" y="194.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text>
    <line x1="257.4" y1="206" x2="302.6" y2="206" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/>
    <text x="280" y="250.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">9</text>
    <text x="353" y="226" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="393" y="156" width="140" height="100" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
    <circle cx="46" cy="334" r="22" fill="#4a8b23"/>
    <text x="46" y="344" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">c</text>
    <text x="130" y="322.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <line x1="91.3" y1="334" x2="168.7" y2="334" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/>
    <text x="130" y="378.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">10</text>
    <text x="203" y="354" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="280" y="322.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">6</text>
    <line x1="241.3" y1="334" x2="318.7" y2="334" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/>
    <text x="280" y="378.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">10</text>
    <text x="353" y="354" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="393" y="284" width="140" height="100" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
    <circle cx="46" cy="462" r="22" fill="#4a8b23"/>
    <text x="46" y="472" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">d</text>
    <text x="130" y="450.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <line x1="91.3" y1="462" x2="168.7" y2="462" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/>
    <text x="130" y="506.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">11</text>
    <text x="203" y="482" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="280" y="450.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text>
    <line x1="241.3" y1="462" x2="318.7" y2="462" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/>
    <text x="280" y="506.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">11</text>
    <text x="353" y="482" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="430" y="450.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <line x1="391.3" y1="462" x2="468.7" y2="462" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/>
    <text x="430" y="506.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">11</text>
    <text x="503" y="482" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="543" y="412" width="140" height="100" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
  </svg>`,

  SUMS_FINISH: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <circle cx="46" cy="78" r="22" fill="#4a8b23"/>
    <text x="46" y="88" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">a</text>
    <text x="130" y="66.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text>
    <line x1="107.4" y1="78" x2="152.6" y2="78" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/>
    <text x="130" y="122.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">6</text>
    <text x="203" y="98" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="280" y="66.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text>
    <line x1="257.4" y1="78" x2="302.6" y2="78" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/>
    <text x="280" y="122.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">6</text>
    <text x="353" y="98" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="393" y="28" width="140" height="100" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
    <circle cx="46" cy="206" r="22" fill="#4a8b23"/>
    <text x="46" y="216" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">b</text>
    <text x="130" y="194.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <line x1="91.3" y1="206" x2="168.7" y2="206" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/>
    <text x="130" y="250.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">12</text>
    <text x="203" y="226" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="280" y="194.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <line x1="241.3" y1="206" x2="318.7" y2="206" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/>
    <text x="280" y="250.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">12</text>
    <text x="353" y="226" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="393" y="156" width="140" height="100" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
    <circle cx="46" cy="334" r="22" fill="#4a8b23"/>
    <text x="46" y="344" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">c</text>
    <text x="130" y="322.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">7</text>
    <line x1="107.4" y1="334" x2="152.6" y2="334" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/>
    <text x="130" y="378.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">9</text>
    <text x="203" y="354" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="280" y="322.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text>
    <line x1="257.4" y1="334" x2="302.6" y2="334" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/>
    <text x="280" y="378.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">9</text>
    <text x="353" y="354" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="393" y="284" width="140" height="100" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
    <circle cx="46" cy="462" r="22" fill="#4a8b23"/>
    <text x="46" y="472" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">d</text>
    <text x="130" y="450.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">7</text>
    <line x1="91.3" y1="462" x2="168.7" y2="462" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/>
    <text x="130" y="506.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">12</text>
    <text x="203" y="482" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="280" y="450.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">11</text>
    <line x1="241.3" y1="462" x2="318.7" y2="462" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/>
    <text x="280" y="506.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">12</text>
    <text x="353" y="482" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="393" y="412" width="140" height="100" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
  </svg>`,

  SUMS_DIFF: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <circle cx="46" cy="78" r="22" fill="#4a8b23"/>
    <text x="46" y="88" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">a</text>
    <text x="130" y="66.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text>
    <line x1="107.4" y1="78" x2="152.6" y2="78" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/>
    <text x="130" y="122.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <text x="203" y="98" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="280" y="66.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text>
    <line x1="257.4" y1="78" x2="302.6" y2="78" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/>
    <text x="280" y="122.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">9</text>
    <text x="353" y="98" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="393" y="28" width="140" height="100" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
    <circle cx="46" cy="206" r="22" fill="#4a8b23"/>
    <text x="46" y="216" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">b</text>
    <text x="130" y="194.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text>
    <line x1="107.4" y1="206" x2="152.6" y2="206" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/>
    <text x="130" y="250.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <text x="203" y="226" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="280" y="194.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <line x1="241.3" y1="206" x2="318.7" y2="206" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/>
    <text x="280" y="250.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">10</text>
    <text x="353" y="226" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="393" y="156" width="140" height="100" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
    <circle cx="46" cy="334" r="22" fill="#4a8b23"/>
    <text x="46" y="344" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">c</text>
    <text x="130" y="322.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text>
    <line x1="107.4" y1="334" x2="152.6" y2="334" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/>
    <text x="130" y="378.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <text x="203" y="354" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="280" y="322.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text>
    <line x1="257.4" y1="334" x2="302.6" y2="334" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/>
    <text x="280" y="378.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text>
    <text x="353" y="354" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="393" y="284" width="140" height="100" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
    <circle cx="46" cy="462" r="22" fill="#4a8b23"/>
    <text x="46" y="472" font-family="${FONT}" font-size="30" font-weight="900" fill="#ffffff" text-anchor="middle">d</text>
    <text x="130" y="450.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <line x1="107.4" y1="462" x2="152.6" y2="462" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/>
    <text x="130" y="506.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text>
    <text x="203" y="482" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="280" y="450.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <line x1="257.4" y1="462" x2="302.6" y2="462" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/>
    <text x="280" y="506.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">6</text>
    <text x="353" y="482" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="393" y="412" width="140" height="100" rx="10" fill="#ffffff" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
  </svg>`,

  ANS_46: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    <rect x="0" y="0" width="720" height="320" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="718.5" height="318.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <g transform="translate(192 76) scale(-7 7)" fill="none" stroke="#1a5fa8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></g>
    <text x="470" y="140.5" font-family="${FONT}" font-size="116" font-weight="900" fill="#1a5fa8" text-anchor="middle">4</text>
    <line x1="419.5" y1="166" x2="520.5" y2="166" stroke="#1a5fa8" stroke-width="8.3" stroke-linecap="round"/>
    <text x="470" y="265.8" font-family="${FONT}" font-size="116" font-weight="900" fill="#1a5fa8" text-anchor="middle">6</text>
  </svg>`,

  ANS_23: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    <rect x="0" y="0" width="720" height="320" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="718.5" height="318.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <g transform="translate(130 76) scale(7)" fill="none" stroke="#c25e12" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></g>
    <text x="470" y="140.5" font-family="${FONT}" font-size="116" font-weight="900" fill="#c25e12" text-anchor="middle">2</text>
    <line x1="419.5" y1="166" x2="520.5" y2="166" stroke="#c25e12" stroke-width="8.3" stroke-linecap="round"/>
    <text x="470" y="265.8" font-family="${FONT}" font-size="116" font-weight="900" fill="#c25e12" text-anchor="middle">3</text>
  </svg>`,

  ANS_212: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    <rect x="0" y="0" width="720" height="320" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="718.5" height="318.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <g transform="translate(192 76) scale(-7 7)" fill="none" stroke="#1a5fa8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></g>
    <text x="470" y="140.5" font-family="${FONT}" font-size="116" font-weight="900" fill="#1a5fa8" text-anchor="middle">2</text>
    <line x1="383.6" y1="166" x2="556.4" y2="166" stroke="#1a5fa8" stroke-width="8.3" stroke-linecap="round"/>
    <text x="470" y="265.8" font-family="${FONT}" font-size="116" font-weight="900" fill="#1a5fa8" text-anchor="middle">12</text>
  </svg>`,

  ANS_38: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    <rect x="0" y="0" width="720" height="320" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="718.5" height="318.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <g transform="translate(130 76) scale(7)" fill="none" stroke="#c25e12" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></g>
    <text x="470" y="140.5" font-family="${FONT}" font-size="116" font-weight="900" fill="#c25e12" text-anchor="middle">3</text>
    <line x1="419.5" y1="166" x2="520.5" y2="166" stroke="#c25e12" stroke-width="8.3" stroke-linecap="round"/>
    <text x="470" y="265.8" font-family="${FONT}" font-size="116" font-weight="900" fill="#c25e12" text-anchor="middle">8</text>
  </svg>`,

  SIMPLEST: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="76" y="97" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">8</text>
    <line x1="38.8" y1="108" x2="113.2" y2="108" stroke="#2b2b2b" stroke-width="3.6" stroke-linecap="round"/>
    <text x="76" y="151" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">12</text>
    <rect x="150" y="66" width="40" height="76" fill="#6cbfd4"/>
    <rect x="190" y="66" width="40" height="76" fill="#6cbfd4"/>
    <rect x="230" y="66" width="40" height="76" fill="#6cbfd4"/>
    <rect x="270" y="66" width="40" height="76" fill="#6cbfd4"/>
    <rect x="310" y="66" width="40" height="76" fill="#6cbfd4"/>
    <rect x="350" y="66" width="40" height="76" fill="#6cbfd4"/>
    <rect x="390" y="66" width="40" height="76" fill="#6cbfd4"/>
    <rect x="430" y="66" width="40" height="76" fill="#6cbfd4"/>
    <rect x="470" y="66" width="40" height="76" fill="#ffffff"/>
    <rect x="510" y="66" width="40" height="76" fill="#ffffff"/>
    <rect x="550" y="66" width="40" height="76" fill="#ffffff"/>
    <rect x="590" y="66" width="40" height="76" fill="#ffffff"/>
    <line x1="190" y1="66" x2="190" y2="142" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <line x1="230" y1="66" x2="230" y2="142" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <line x1="270" y1="66" x2="270" y2="142" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <line x1="310" y1="66" x2="310" y2="142" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <line x1="350" y1="66" x2="350" y2="142" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <line x1="390" y1="66" x2="390" y2="142" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <line x1="430" y1="66" x2="430" y2="142" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <line x1="470" y1="66" x2="470" y2="142" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <line x1="510" y1="66" x2="510" y2="142" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <line x1="550" y1="66" x2="550" y2="142" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <line x1="590" y1="66" x2="590" y2="142" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <rect x="150" y="66" width="480" height="76" fill="none" stroke="#2b2b2b" stroke-width="4"/>
    <text x="76" y="247" font-family="${FONT}" font-size="50" font-weight="900" fill="#5b6770" text-anchor="middle">4</text>
    <line x1="54.2" y1="258" x2="97.8" y2="258" stroke="#5b6770" stroke-width="3.6" stroke-linecap="round"/>
    <text x="76" y="301" font-family="${FONT}" font-size="50" font-weight="900" fill="#5b6770" text-anchor="middle">6</text>
    <rect x="150" y="216" width="80" height="76" fill="#6cbfd4"/>
    <rect x="230" y="216" width="80" height="76" fill="#6cbfd4"/>
    <rect x="310" y="216" width="80" height="76" fill="#6cbfd4"/>
    <rect x="390" y="216" width="80" height="76" fill="#6cbfd4"/>
    <rect x="470" y="216" width="80" height="76" fill="#ffffff"/>
    <rect x="550" y="216" width="80" height="76" fill="#ffffff"/>
    <line x1="230" y1="216" x2="230" y2="292" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="310" y1="216" x2="310" y2="292" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="390" y1="216" x2="390" y2="292" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="470" y1="216" x2="470" y2="292" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="550" y1="216" x2="550" y2="292" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <rect x="150" y="216" width="480" height="76" fill="none" stroke="#2b2b2b" stroke-width="4"/>
    <text x="76" y="397" font-family="${FONT}" font-size="50" font-weight="900" fill="#2f6b12" text-anchor="middle">2</text>
    <line x1="54.2" y1="408" x2="97.8" y2="408" stroke="#2f6b12" stroke-width="3.6" stroke-linecap="round"/>
    <text x="76" y="451" font-family="${FONT}" font-size="50" font-weight="900" fill="#2f6b12" text-anchor="middle">3</text>
    <rect x="150" y="366" width="160" height="76" fill="#6cbfd4"/>
    <rect x="310" y="366" width="160" height="76" fill="#6cbfd4"/>
    <rect x="470" y="366" width="160" height="76" fill="#ffffff"/>
    <line x1="310" y1="366" x2="310" y2="442" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="470" y1="366" x2="470" y2="442" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <rect x="150" y="366" width="480" height="76" fill="none" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="470" y1="46" x2="470" y2="462" stroke="#c25e12" stroke-width="4" stroke-linecap="round" stroke-dasharray="9 6"/>
    <line x1="660" y1="124" x2="660" y2="217" stroke="#5b6770" stroke-width="4" stroke-linecap="round"/>
    <path d="M 660 232 L 651.8 217 L 668.2 217 Z" fill="#5b6770"/>
    <text x="678" y="190" font-family="${FONT}" font-size="34" font-weight="900" fill="#5b6770" text-anchor="start">÷ 2</text>
    <line x1="660" y1="274" x2="660" y2="367" stroke="#5b6770" stroke-width="4" stroke-linecap="round"/>
    <path d="M 660 382 L 651.8 367 L 668.2 367 Z" fill="#5b6770"/>
    <text x="678" y="340" font-family="${FONT}" font-size="34" font-weight="900" fill="#5b6770" text-anchor="start">÷ 2</text>
    <line x1="806" y1="110" x2="806" y2="381" stroke="#2f6b12" stroke-width="5" stroke-linecap="round"/>
    <path d="M 806 396 L 797.8 381 L 814.2 381 Z" fill="#2f6b12"/>
    <text x="794" y="266" font-family="${FONT}" font-size="38" font-weight="900" fill="#2f6b12" text-anchor="end">÷ 4</text>
    <text x="390" y="516" font-family="${FONT}" font-size="28" font-weight="700" fill="#5b6770" text-anchor="middle">4 and 6 can still be divided by 2</text>
  </svg>`,

  SIX_FIFTHS: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <path d="M 140 104 L 140 30 A 74 74 0 0 1 210.4 81.1 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 140 104 L 141.1 41.8 A 62.2 62.2 0 0 1 198.8 83.8 Z" fill="#ffd66e"/>
    <circle cx="163.9" cy="71.1" r="7.4" fill="#c8442f"/>
    <path d="M 140 104 L 210.4 81.1 A 74 74 0 0 1 183.5 163.9 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 140 104 L 199.4 85.8 A 62.2 62.2 0 0 1 177.4 153.6 Z" fill="#ffd66e"/>
    <circle cx="178.7" cy="116.6" r="7.4" fill="#c8442f"/>
    <path d="M 140 104 L 183.5 163.9 A 74 74 0 0 1 96.5 163.9 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 140 104 L 175.7 154.9 A 62.2 62.2 0 0 1 104.3 154.9 Z" fill="#ffd66e"/>
    <circle cx="140" cy="144.7" r="7.4" fill="#c8442f"/>
    <path d="M 140 104 L 96.5 163.9 A 74 74 0 0 1 69.6 81.1 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 140 104 L 69.6 81.1 A 74 74 0 0 1 140 30 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <text x="140" y="217.2" font-family="${FONT}" font-size="40" font-weight="900" fill="#1a5fa8" text-anchor="middle">3</text>
    <line x1="122.6" y1="226" x2="157.4" y2="226" stroke="#1a5fa8" stroke-width="3" stroke-linecap="round"/>
    <text x="140" y="260.4" font-family="${FONT}" font-size="40" font-weight="900" fill="#1a5fa8" text-anchor="middle">5</text>
    <text x="272" y="124" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <path d="M 404 104 L 404 30 A 74 74 0 0 1 474.4 81.1 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 404 104 L 405.1 41.8 A 62.2 62.2 0 0 1 462.8 83.8 Z" fill="#ffd66e"/>
    <circle cx="427.9" cy="71.1" r="7.4" fill="#3f8f3a"/>
    <path d="M 404 104 L 474.4 81.1 A 74 74 0 0 1 447.5 163.9 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 404 104 L 463.4 85.8 A 62.2 62.2 0 0 1 441.4 153.6 Z" fill="#ffd66e"/>
    <circle cx="442.7" cy="116.6" r="7.4" fill="#3f8f3a"/>
    <path d="M 404 104 L 447.5 163.9 A 74 74 0 0 1 360.5 163.9 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 404 104 L 439.7 154.9 A 62.2 62.2 0 0 1 368.3 154.9 Z" fill="#ffd66e"/>
    <circle cx="404" cy="144.7" r="7.4" fill="#3f8f3a"/>
    <path d="M 404 104 L 360.5 163.9 A 74 74 0 0 1 333.6 81.1 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 404 104 L 333.6 81.1 A 74 74 0 0 1 404 30 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <text x="404" y="217.2" font-family="${FONT}" font-size="40" font-weight="900" fill="#c25e12" text-anchor="middle">3</text>
    <line x1="386.6" y1="226" x2="421.4" y2="226" stroke="#c25e12" stroke-width="3" stroke-linecap="round"/>
    <text x="404" y="260.4" font-family="${FONT}" font-size="40" font-weight="900" fill="#c25e12" text-anchor="middle">5</text>
    <text x="540" y="124" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="640" y="95.9" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">6</text>
    <line x1="612.2" y1="110" x2="667.8" y2="110" stroke="#2b2b2b" stroke-width="4.6" stroke-linecap="round"/>
    <text x="640" y="165" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <text x="720" y="132" font-family="${FONT}" font-size="60" font-weight="900" fill="#5b6770" text-anchor="middle">?</text>
    <line x1="24" y1="290" x2="816" y2="290" stroke="#cfd8dc" stroke-width="2" stroke-linecap="round"/>
    <path d="M 140 396 L 140 322 A 74 74 0 0 1 210.4 373.1 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 140 396 L 141.1 333.8 A 62.2 62.2 0 0 1 198.8 375.8 Z" fill="#ffd66e"/>
    <circle cx="163.9" cy="363.1" r="7.4" fill="#c8442f"/>
    <path d="M 140 396 L 210.4 373.1 A 74 74 0 0 1 183.5 455.9 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 140 396 L 199.4 377.8 A 62.2 62.2 0 0 1 177.4 445.6 Z" fill="#ffd66e"/>
    <circle cx="178.7" cy="408.6" r="7.4" fill="#c8442f"/>
    <path d="M 140 396 L 183.5 455.9 A 74 74 0 0 1 96.5 455.9 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 140 396 L 175.7 446.9 A 62.2 62.2 0 0 1 104.3 446.9 Z" fill="#ffd66e"/>
    <circle cx="140" cy="436.7" r="7.4" fill="#c8442f"/>
    <path d="M 140 396 L 96.5 455.9 A 74 74 0 0 1 69.6 373.1 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 140 396 L 102.6 445.6 A 62.2 62.2 0 0 1 80.6 377.8 Z" fill="#ffd66e"/>
    <circle cx="101.3" cy="408.6" r="7.4" fill="#3f8f3a"/>
    <path d="M 140 396 L 69.6 373.1 A 74 74 0 0 1 140 322 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 140 396 L 81.2 375.8 A 62.2 62.2 0 0 1 138.9 333.8 Z" fill="#ffd66e"/>
    <circle cx="116.1" cy="363.1" r="7.4" fill="#3f8f3a"/>
    <circle cx="140" cy="396" r="81" fill="none" stroke="#4a8b23" stroke-width="5"/>
    <text x="140" y="522" font-family="${FONT}" font-size="32" font-weight="900" fill="#2f6b12" text-anchor="middle">1 whole</text>
    <text x="272" y="416" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <path d="M 404 396 L 404 322 A 74 74 0 0 1 474.4 373.1 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 404 396 L 405.1 333.8 A 62.2 62.2 0 0 1 462.8 375.8 Z" fill="#ffd66e"/>
    <circle cx="427.9" cy="363.1" r="7.4" fill="#3f8f3a"/>
    <path d="M 404 396 L 474.4 373.1 A 74 74 0 0 1 447.5 455.9 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 404 396 L 447.5 455.9 A 74 74 0 0 1 360.5 455.9 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 404 396 L 360.5 455.9 A 74 74 0 0 1 333.6 373.1 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 404 396 L 333.6 373.1 A 74 74 0 0 1 404 322 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <text x="404" y="497.2" font-family="${FONT}" font-size="40" font-weight="900" fill="#c25e12" text-anchor="middle">1</text>
    <line x1="386.6" y1="506" x2="421.4" y2="506" stroke="#c25e12" stroke-width="3" stroke-linecap="round"/>
    <text x="404" y="540.4" font-family="${FONT}" font-size="40" font-weight="900" fill="#c25e12" text-anchor="middle">5</text>
    <text x="540" y="416" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="600" y="425.4" font-family="${FONT}" font-size="92.8" font-weight="900" fill="#2f6b12" text-anchor="start">1</text>
    <text x="675.5" y="383.3" font-family="${FONT}" font-size="39.7" font-weight="900" fill="#2f6b12" text-anchor="middle">1</text>
    <line x1="658.2" y1="392" x2="692.8" y2="392" stroke="#2f6b12" stroke-width="3" stroke-linecap="round"/>
    <text x="675.5" y="426.1" font-family="${FONT}" font-size="39.7" font-weight="900" fill="#2f6b12" text-anchor="middle">5</text>
  </svg>`,

  QUARTER_EIGHTH: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 520" class="w-full h-full">
    <rect x="0" y="0" width="840" height="520" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="518.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="290" y="34" font-family="${FONT}" font-size="26" font-weight="800" fill="#5b6770" text-anchor="start">Shop A</text>
    <text x="70" y="101" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text>
    <line x1="48.2" y1="112" x2="91.8" y2="112" stroke="#2b2b2b" stroke-width="3.6" stroke-linecap="round"/>
    <text x="70" y="155" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text>
    <text x="140" y="128" font-family="${FONT}" font-size="48" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="210" y="101" font-family="${FONT}" font-size="50" font-weight="900" fill="#c25e12" text-anchor="middle">2</text>
    <line x1="188.2" y1="112" x2="231.8" y2="112" stroke="#c25e12" stroke-width="3.6" stroke-linecap="round"/>
    <text x="210" y="155" font-family="${FONT}" font-size="50" font-weight="900" fill="#c25e12" text-anchor="middle">8</text>
    <rect x="290" y="66" width="65" height="76" fill="#6cbfd4"/>
    <rect x="355" y="66" width="65" height="76" fill="#6cbfd4"/>
    <rect x="420" y="66" width="65" height="76" fill="#ffffff"/>
    <rect x="485" y="66" width="65" height="76" fill="#ffffff"/>
    <rect x="550" y="66" width="65" height="76" fill="#ffffff"/>
    <rect x="615" y="66" width="65" height="76" fill="#ffffff"/>
    <rect x="680" y="66" width="65" height="76" fill="#ffffff"/>
    <rect x="745" y="66" width="65" height="76" fill="#ffffff"/>
    <line x1="355" y1="66" x2="355" y2="142" stroke="#c25e12" stroke-width="4" stroke-linecap="round" stroke-dasharray="9 6"/>
    <line x1="420" y1="66" x2="420" y2="142" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="485" y1="66" x2="485" y2="142" stroke="#c25e12" stroke-width="4" stroke-linecap="round" stroke-dasharray="9 6"/>
    <line x1="550" y1="66" x2="550" y2="142" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="615" y1="66" x2="615" y2="142" stroke="#c25e12" stroke-width="4" stroke-linecap="round" stroke-dasharray="9 6"/>
    <line x1="680" y1="66" x2="680" y2="142" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="745" y1="66" x2="745" y2="142" stroke="#c25e12" stroke-width="4" stroke-linecap="round" stroke-dasharray="9 6"/>
    <rect x="290" y="66" width="520" height="76" fill="none" stroke="#2b2b2b" stroke-width="4"/>
    <text x="290" y="194" font-family="${FONT}" font-size="26" font-weight="800" fill="#5b6770" text-anchor="start">Shop B</text>
    <text x="70" y="292" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="210" y="261" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text>
    <line x1="188.2" y1="272" x2="231.8" y2="272" stroke="#2b2b2b" stroke-width="3.6" stroke-linecap="round"/>
    <text x="210" y="315" font-family="${FONT}" font-size="50" font-weight="900" fill="#2b2b2b" text-anchor="middle">8</text>
    <rect x="290" y="226" width="65" height="76" fill="#f3b98a"/>
    <rect x="355" y="226" width="65" height="76" fill="#ffffff"/>
    <rect x="420" y="226" width="65" height="76" fill="#ffffff"/>
    <rect x="485" y="226" width="65" height="76" fill="#ffffff"/>
    <rect x="550" y="226" width="65" height="76" fill="#ffffff"/>
    <rect x="615" y="226" width="65" height="76" fill="#ffffff"/>
    <rect x="680" y="226" width="65" height="76" fill="#ffffff"/>
    <rect x="745" y="226" width="65" height="76" fill="#ffffff"/>
    <line x1="355" y1="226" x2="355" y2="302" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="420" y1="226" x2="420" y2="302" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="485" y1="226" x2="485" y2="302" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="550" y1="226" x2="550" y2="302" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="615" y1="226" x2="615" y2="302" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="680" y1="226" x2="680" y2="302" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="745" y1="226" x2="745" y2="302" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <rect x="290" y="226" width="520" height="76" fill="none" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="40" y1="350" x2="800" y2="350" stroke="#cfd8dc" stroke-width="2" stroke-linecap="round"/>
    <text x="140" y="458" font-family="${FONT}" font-size="48" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="210" y="431" font-family="${FONT}" font-size="50" font-weight="900" fill="#2f6b12" text-anchor="middle">3</text>
    <line x1="188.2" y1="442" x2="231.8" y2="442" stroke="#2f6b12" stroke-width="3.6" stroke-linecap="round"/>
    <text x="210" y="485" font-family="${FONT}" font-size="50" font-weight="900" fill="#2f6b12" text-anchor="middle">8</text>
    <rect x="290" y="396" width="65" height="76" fill="#6cbfd4"/>
    <rect x="355" y="396" width="65" height="76" fill="#6cbfd4"/>
    <rect x="420" y="396" width="65" height="76" fill="#f3b98a"/>
    <rect x="485" y="396" width="65" height="76" fill="#ffffff"/>
    <rect x="550" y="396" width="65" height="76" fill="#ffffff"/>
    <rect x="615" y="396" width="65" height="76" fill="#ffffff"/>
    <rect x="680" y="396" width="65" height="76" fill="#ffffff"/>
    <rect x="745" y="396" width="65" height="76" fill="#ffffff"/>
    <line x1="355" y1="396" x2="355" y2="472" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="420" y1="396" x2="420" y2="472" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="485" y1="396" x2="485" y2="472" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="550" y1="396" x2="550" y2="472" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="615" y1="396" x2="615" y2="472" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="680" y1="396" x2="680" y2="472" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="745" y1="396" x2="745" y2="472" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <rect x="290" y="396" width="520" height="76" fill="none" stroke="#2b2b2b" stroke-width="4"/>
  </svg>`,

  THIRDS_QUARTERS: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 520" class="w-full h-full">
    <rect x="0" y="0" width="840" height="520" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="518.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="40" y="112" font-family="${FONT}" font-size="34" font-weight="900" fill="#1a5fa8" text-anchor="start">a third</text>
    <rect x="240" y="64" width="186.7" height="76" fill="#6cbfd4"/>
    <rect x="426.7" y="64" width="186.7" height="76" fill="#ffffff"/>
    <rect x="613.3" y="64" width="186.7" height="76" fill="#ffffff"/>
    <line x1="426.7" y1="64" x2="426.7" y2="140" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="613.3" y1="64" x2="613.3" y2="140" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <rect x="240" y="64" width="560" height="76" fill="none" stroke="#2b2b2b" stroke-width="4"/>
    <text x="40" y="262" font-family="${FONT}" font-size="34" font-weight="900" fill="#c25e12" text-anchor="start">a quarter</text>
    <rect x="240" y="214" width="140" height="76" fill="#f3b98a"/>
    <rect x="380" y="214" width="140" height="76" fill="#ffffff"/>
    <rect x="520" y="214" width="140" height="76" fill="#ffffff"/>
    <rect x="660" y="214" width="140" height="76" fill="#ffffff"/>
    <line x1="380" y1="214" x2="380" y2="290" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="520" y1="214" x2="520" y2="290" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="660" y1="214" x2="660" y2="290" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <rect x="240" y="214" width="560" height="76" fill="none" stroke="#2b2b2b" stroke-width="4"/>
    <text x="40" y="412" font-family="${FONT}" font-size="34" font-weight="900" fill="#2f6b12" text-anchor="start">both?</text>
    <rect x="240" y="364" width="560" height="76" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 7"/>
    <text x="520" y="420" font-family="${FONT}" font-size="56" font-weight="900" fill="#5b6770" text-anchor="middle">?</text>
  </svg>`,

  DIFF_METHOD: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="420" y="58" font-family="${FONT}" font-size="36" font-weight="900" fill="#0087a8" text-anchor="middle">LCM of 3 and 4 = 12</text>
    <text x="110" y="200.6" font-family="${FONT}" font-size="70" font-weight="900" fill="#1a5fa8" text-anchor="middle">1</text>
    <line x1="79.6" y1="216" x2="140.4" y2="216" stroke="#1a5fa8" stroke-width="5" stroke-linecap="round"/>
    <text x="110" y="276.2" font-family="${FONT}" font-size="70" font-weight="900" fill="#1a5fa8" text-anchor="middle">3</text>
    <line x1="160" y1="168" x2="235" y2="168" stroke="#c25e12" stroke-width="4" stroke-linecap="round"/>
    <path d="M 250 168 L 235 176.2 L 235 159.8 Z" fill="#c25e12"/>
    <text x="205" y="152" font-family="${FONT}" font-size="30" font-weight="900" fill="#c25e12" text-anchor="middle">× 4</text>
    <line x1="160" y1="254" x2="235" y2="254" stroke="#c25e12" stroke-width="4" stroke-linecap="round"/>
    <path d="M 250 254 L 235 262.2 L 235 245.8 Z" fill="#c25e12"/>
    <text x="205" y="296" font-family="${FONT}" font-size="30" font-weight="900" fill="#c25e12" text-anchor="middle">× 4</text>
    <text x="320" y="200.6" font-family="${FONT}" font-size="70" font-weight="900" fill="#1a5fa8" text-anchor="middle">4</text>
    <line x1="267.8" y1="216" x2="372.2" y2="216" stroke="#1a5fa8" stroke-width="5" stroke-linecap="round"/>
    <text x="320" y="276.2" font-family="${FONT}" font-size="70" font-weight="900" fill="#1a5fa8" text-anchor="middle">12</text>
    <text x="420" y="238" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="520" y="200.6" font-family="${FONT}" font-size="70" font-weight="900" fill="#c25e12" text-anchor="middle">1</text>
    <line x1="489.6" y1="216" x2="550.4" y2="216" stroke="#c25e12" stroke-width="5" stroke-linecap="round"/>
    <text x="520" y="276.2" font-family="${FONT}" font-size="70" font-weight="900" fill="#c25e12" text-anchor="middle">4</text>
    <line x1="570" y1="168" x2="645" y2="168" stroke="#c25e12" stroke-width="4" stroke-linecap="round"/>
    <path d="M 660 168 L 645 176.2 L 645 159.8 Z" fill="#c25e12"/>
    <text x="615" y="152" font-family="${FONT}" font-size="30" font-weight="900" fill="#c25e12" text-anchor="middle">× 3</text>
    <line x1="570" y1="254" x2="645" y2="254" stroke="#c25e12" stroke-width="4" stroke-linecap="round"/>
    <path d="M 660 254 L 645 262.2 L 645 245.8 Z" fill="#c25e12"/>
    <text x="615" y="296" font-family="${FONT}" font-size="30" font-weight="900" fill="#c25e12" text-anchor="middle">× 3</text>
    <text x="735" y="200.6" font-family="${FONT}" font-size="70" font-weight="900" fill="#c25e12" text-anchor="middle">3</text>
    <line x1="682.8" y1="216" x2="787.2" y2="216" stroke="#c25e12" stroke-width="5" stroke-linecap="round"/>
    <text x="735" y="276.2" font-family="${FONT}" font-size="70" font-weight="900" fill="#c25e12" text-anchor="middle">12</text>
    <line x1="24" y1="350" x2="816" y2="350" stroke="#cfd8dc" stroke-width="2" stroke-linecap="round"/>
    <text x="250" y="426.8" font-family="${FONT}" font-size="60" font-weight="900" fill="#1a5fa8" text-anchor="middle">4</text>
    <line x1="205.3" y1="440" x2="294.7" y2="440" stroke="#1a5fa8" stroke-width="4.3" stroke-linecap="round"/>
    <text x="250" y="491.6" font-family="${FONT}" font-size="60" font-weight="900" fill="#1a5fa8" text-anchor="middle">12</text>
    <text x="345" y="460" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="440" y="426.8" font-family="${FONT}" font-size="60" font-weight="900" fill="#c25e12" text-anchor="middle">3</text>
    <line x1="395.3" y1="440" x2="484.7" y2="440" stroke="#c25e12" stroke-width="4.3" stroke-linecap="round"/>
    <text x="440" y="491.6" font-family="${FONT}" font-size="60" font-weight="900" fill="#c25e12" text-anchor="middle">12</text>
    <text x="535" y="460" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="630" y="426.8" font-family="${FONT}" font-size="60" font-weight="900" fill="#2f6b12" text-anchor="middle">7</text>
    <line x1="585.3" y1="440" x2="674.7" y2="440" stroke="#2f6b12" stroke-width="4.3" stroke-linecap="round"/>
    <text x="630" y="491.6" font-family="${FONT}" font-size="60" font-weight="900" fill="#2f6b12" text-anchor="middle">12</text>
  </svg>`,

  DRAW_THIS: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="80" y="95.4" font-family="${FONT}" font-size="48" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text>
    <line x1="59.1" y1="106" x2="100.9" y2="106" stroke="#2b2b2b" stroke-width="3.4" stroke-linecap="round"/>
    <text x="80" y="147.3" font-family="${FONT}" font-size="48" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text>
    <rect x="170" y="62" width="76.7" height="76" fill="#6cbfd4"/>
    <rect x="246.7" y="62" width="76.7" height="76" fill="#6cbfd4"/>
    <rect x="323.3" y="62" width="76.7" height="76" fill="#6cbfd4"/>
    <rect x="400" y="62" width="76.7" height="76" fill="#ffffff"/>
    <rect x="476.7" y="62" width="76.7" height="76" fill="#ffffff"/>
    <rect x="553.3" y="62" width="76.7" height="76" fill="#ffffff"/>
    <line x1="246.7" y1="62" x2="246.7" y2="138" stroke="#c25e12" stroke-width="4" stroke-linecap="round" stroke-dasharray="9 6"/>
    <line x1="323.3" y1="62" x2="323.3" y2="138" stroke="#c25e12" stroke-width="4" stroke-linecap="round" stroke-dasharray="9 6"/>
    <line x1="400" y1="62" x2="400" y2="138" stroke="#2b2b2b" stroke-width="5" stroke-linecap="round"/>
    <line x1="476.7" y1="62" x2="476.7" y2="138" stroke="#c25e12" stroke-width="4" stroke-linecap="round" stroke-dasharray="9 6"/>
    <line x1="553.3" y1="62" x2="553.3" y2="138" stroke="#c25e12" stroke-width="4" stroke-linecap="round" stroke-dasharray="9 6"/>
    <rect x="170" y="62" width="460" height="76" fill="none" stroke="#2b2b2b" stroke-width="4"/>
    <text x="670" y="122" font-family="${FONT}" font-size="48" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="740" y="95.4" font-family="${FONT}" font-size="48" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <line x1="719.1" y1="106" x2="760.9" y2="106" stroke="#2b2b2b" stroke-width="3.4" stroke-linecap="round"/>
    <text x="740" y="147.3" font-family="${FONT}" font-size="48" font-weight="900" fill="#2b2b2b" text-anchor="middle">6</text>
    <text x="30" y="274" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">+</text>
    <text x="80" y="245.4" font-family="${FONT}" font-size="48" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text>
    <line x1="59.1" y1="256" x2="100.9" y2="256" stroke="#2b2b2b" stroke-width="3.4" stroke-linecap="round"/>
    <text x="80" y="297.3" font-family="${FONT}" font-size="48" font-weight="900" fill="#2b2b2b" text-anchor="middle">6</text>
    <rect x="170" y="212" width="76.7" height="76" fill="#f3b98a"/>
    <rect x="246.7" y="212" width="76.7" height="76" fill="#ffffff"/>
    <rect x="323.3" y="212" width="76.7" height="76" fill="#ffffff"/>
    <rect x="400" y="212" width="76.7" height="76" fill="#ffffff"/>
    <rect x="476.7" y="212" width="76.7" height="76" fill="#ffffff"/>
    <rect x="553.3" y="212" width="76.7" height="76" fill="#ffffff"/>
    <line x1="246.7" y1="212" x2="246.7" y2="288" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="323.3" y1="212" x2="323.3" y2="288" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="400" y1="212" x2="400" y2="288" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="476.7" y1="212" x2="476.7" y2="288" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="553.3" y1="212" x2="553.3" y2="288" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <rect x="170" y="212" width="460" height="76" fill="none" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="24" y1="330" x2="816" y2="330" stroke="#cfd8dc" stroke-width="2" stroke-linecap="round"/>
    <text x="30" y="424" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="80" y="395.4" font-family="${FONT}" font-size="48" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text>
    <line x1="59.1" y1="406" x2="100.9" y2="406" stroke="#2b2b2b" stroke-width="3.4" stroke-linecap="round"/>
    <text x="80" y="447.3" font-family="${FONT}" font-size="48" font-weight="900" fill="#2b2b2b" text-anchor="middle">6</text>
    <rect x="170" y="362" width="76.7" height="76" fill="#6cbfd4"/>
    <rect x="246.7" y="362" width="76.7" height="76" fill="#6cbfd4"/>
    <rect x="323.3" y="362" width="76.7" height="76" fill="#6cbfd4"/>
    <rect x="400" y="362" width="76.7" height="76" fill="#f3b98a"/>
    <rect x="476.7" y="362" width="76.7" height="76" fill="#ffffff"/>
    <rect x="553.3" y="362" width="76.7" height="76" fill="#ffffff"/>
    <line x1="246.7" y1="362" x2="246.7" y2="438" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <line x1="323.3" y1="362" x2="323.3" y2="438" stroke="#2b2b2b" stroke-width="5" stroke-linecap="round"/>
    <line x1="400" y1="362" x2="400" y2="438" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <line x1="476.7" y1="362" x2="476.7" y2="438" stroke="#2b2b2b" stroke-width="5" stroke-linecap="round"/>
    <line x1="553.3" y1="362" x2="553.3" y2="438" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <rect x="170" y="362" width="460" height="76" fill="none" stroke="#2b2b2b" stroke-width="4"/>
    <text x="670" y="422" font-family="${FONT}" font-size="48" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="740" y="395.4" font-family="${FONT}" font-size="48" font-weight="900" fill="#2f6b12" text-anchor="middle">2</text>
    <line x1="719.1" y1="406" x2="760.9" y2="406" stroke="#2f6b12" stroke-width="3.4" stroke-linecap="round"/>
    <text x="740" y="447.3" font-family="${FONT}" font-size="48" font-weight="900" fill="#2f6b12" text-anchor="middle">3</text>
    <line x1="170" y1="470" x2="476.7" y2="470" stroke="#2f6b12" stroke-width="4" stroke-linecap="round"/>
    <line x1="170" y1="460" x2="170" y2="480" stroke="#2f6b12" stroke-width="4" stroke-linecap="round"/>
    <line x1="476.7" y1="460" x2="476.7" y2="480" stroke="#2f6b12" stroke-width="4" stroke-linecap="round"/>
    <text x="323" y="512" font-family="${FONT}" font-size="30" font-weight="900" fill="#2f6b12" text-anchor="middle">2 thirds</text>
  </svg>`,

  PIZZA_TEST: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 520" class="w-full h-full">
    <rect x="0" y="0" width="840" height="520" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="518.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <path d="M 220 236 L 220 76 A 160 160 0 0 1 380 236 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 220 236 L 222.3 101.6 A 134.4 134.4 0 0 1 354.4 233.7 Z" fill="#ffd66e"/>
    <circle cx="282.2" cy="173.8" r="16" fill="#c8442f"/>
    <path d="M 220 236 L 380 236 A 160 160 0 0 1 220 396 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 220 236 L 354.4 238.3 A 134.4 134.4 0 0 1 222.3 370.4 Z" fill="#ffd66e"/>
    <circle cx="282.2" cy="298.2" r="16" fill="#c8442f"/>
    <path d="M 220 236 L 220 396 A 160 160 0 0 1 60 236 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 220 236 L 217.7 370.4 A 134.4 134.4 0 0 1 85.6 238.3 Z" fill="#ffd66e"/>
    <circle cx="157.8" cy="298.2" r="16" fill="#c8442f"/>
    <path d="M 220 236 L 60 236 A 160 160 0 0 1 220 76 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <text x="220" y="470" font-family="${FONT}" font-size="36" font-weight="900" fill="#1a5fa8" text-anchor="middle">Shop A</text>
    <path d="M 620 236 L 620 76 A 160 160 0 0 1 733.1 122.9 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 620 236 L 622.3 101.6 A 134.4 134.4 0 0 1 713.4 139.3 Z" fill="#ffd66e"/>
    <circle cx="653.7" cy="154.7" r="16" fill="#3f8f3a"/>
    <path d="M 620 236 L 733.1 122.9 A 160 160 0 0 1 780 236 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 620 236 L 716.7 142.6 A 134.4 134.4 0 0 1 754.4 233.7 Z" fill="#ffd66e"/>
    <circle cx="701.3" cy="202.3" r="16" fill="#3f8f3a"/>
    <path d="M 620 236 L 780 236 A 160 160 0 0 1 733.1 349.1 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 620 236 L 754.4 238.3 A 134.4 134.4 0 0 1 716.7 329.4 Z" fill="#ffd66e"/>
    <circle cx="701.3" cy="269.7" r="16" fill="#3f8f3a"/>
    <path d="M 620 236 L 733.1 349.1 A 160 160 0 0 1 620 396 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 620 236 L 713.4 332.7 A 134.4 134.4 0 0 1 622.3 370.4 Z" fill="#ffd66e"/>
    <circle cx="653.7" cy="317.3" r="16" fill="#3f8f3a"/>
    <path d="M 620 236 L 620 396 A 160 160 0 0 1 506.9 349.1 Z" fill="#d9963f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 620 236 L 617.7 370.4 A 134.4 134.4 0 0 1 526.6 332.7 Z" fill="#ffd66e"/>
    <circle cx="586.3" cy="317.3" r="16" fill="#3f8f3a"/>
    <path d="M 620 236 L 506.9 349.1 A 160 160 0 0 1 460 236 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 620 236 L 460 236 A 160 160 0 0 1 506.9 122.9 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <path d="M 620 236 L 506.9 122.9 A 160 160 0 0 1 620 76 Z" fill="#f6f7f8" stroke="#9aa5b1" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
    <text x="620" y="470" font-family="${FONT}" font-size="36" font-weight="900" fill="#c25e12" text-anchor="middle">Shop B</text>
  </svg>`,

}
