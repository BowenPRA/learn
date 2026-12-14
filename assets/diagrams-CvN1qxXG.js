var e=`#1e293b`,t=`#64748b`,n=`Inter, 'Segoe UI', system-ui, sans-serif`,r=`#c8102e`,i=`#fde2e4`,a=`#4338ca`,o=`#e0e7ff`,s=`#2f8f5b`,c=`#94a3b8`,l=`#f1f5f9`,u=`#475569`,d=`#e2e8f0`,f=`#7c8a95`,p=`#dc2626`,m=`#3b5bdb`,h=`#facc15`,g=(e,t)=>`<rect x="0" y="0" width="${e}" height="${t}" rx="14" fill="#ffffff"/>
    <rect x="0.75" y="0.75" width="${e-1.5}" height="${t-1.5}" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>`,_=(e,t,n,r,i,a)=>`<path d="M ${e-t} ${i} L ${e-t} ${r-12} Q ${e-t} ${r} ${e-t+12} ${r} L ${e+t-12} ${r} Q ${e+t} ${r} ${e+t} ${r-12} L ${e+t} ${i} Z" fill="${a}"/>
    <line x1="${e-t}" y1="${i}" x2="${e+t}" y2="${i}" stroke="${f}" stroke-width="1" stroke-dasharray="3 3"/>
    <path d="M ${e-t-7} ${n} L ${e-t} ${n+5} L ${e-t} ${r-12} Q ${e-t} ${r} ${e-t+12} ${r} L ${e+t-12} ${r} Q ${e+t} ${r} ${e+t} ${r-12} L ${e+t} ${n}" fill="none" stroke="${f}" stroke-width="2.5" stroke-linejoin="round"/>`,v=e=>`<path d="M ${e-14} 58 L ${e-14} 72 Q ${e-38} 76 ${e-38} 96 L ${e-38} 180 Q ${e-38} 188 ${e-30} 188 L ${e+30} 188 Q ${e+38} 188 ${e+38} 180 L ${e+38} 96 Q ${e+38} 76 ${e+14} 72 L ${e+14} 58 Z" fill="#fff5f6" stroke="${f}" stroke-width="2.2" stroke-linejoin="round"/>
    <rect x="${e-18}" y="40" width="36" height="20" rx="5" fill="#cbd5e1" stroke="${f}" stroke-width="1.6"/>
    <rect x="${e-31}" y="106" width="62" height="50" rx="4" fill="#ffffff" stroke="${r}" stroke-width="1.4"/>`,y=(e,t,n,r)=>`<line x1="${e}" y1="${n}" x2="${t-8}" y2="${n}" stroke="${r}" stroke-width="2.6"/>
    <path d="M ${t} ${n} l -11 -6 l 0 12 z" fill="${r}"/>`,b=(e,t,n,r)=>`<line x1="${e}" y1="${n}" x2="${t+8}" y2="${n}" stroke="${r}" stroke-width="2.6"/>
    <path d="M ${t} ${n} l 11 -6 l 0 12 z" fill="${r}"/>`,x=(e,t,n,r,i)=>`<circle cx="${e}" cy="${t}" r="${n}" fill="${r}" stroke="${i}" stroke-width="2"/>`,S=(e,t,n,r)=>`<rect x="${e-29}" y="${t-11}" width="58" height="22" rx="11" fill="${n}" stroke="${r}" stroke-width="1.8"/>`,C=(e,t)=>`<circle cx="${e}" cy="${t}" r="5.5" fill="${r}"/>`,w=(e,t)=>`<circle cx="${e}" cy="${t}" r="6.5" fill="${l}" stroke="${c}" stroke-width="1.6"/>`,T=(e,t,n)=>n.split(``).map((n,r)=>{let i=e+(r%3-1)*38,a=t+Math.floor(r/3)*24;return n===`S`?C(i-9,a-4)+w(i+8,a+5):n===`M`?w(i+4,a)+C(i-5,a):``}).join(``),E={LAB_ACIDS:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 244" class="w-full h-full">
    ${g(460,244)}
    <text x="230" y="24" font-family="${n}" font-size="13" font-weight="bold" fill="${e}" text-anchor="middle">The four acids you will meet in the lab</text>
    ${v(65)}
    <text x="65" y="130" font-family="${n}" font-size="12" font-weight="bold" fill="${e}" text-anchor="middle">H₂SO₄</text>
    <text x="65" y="147" font-family="${n}" font-size="10" fill="${t}" text-anchor="middle">(aq)</text>
    ${v(175)}
    <text x="175" y="130" font-family="${n}" font-size="12" font-weight="bold" fill="${e}" text-anchor="middle">HCl</text>
    <text x="175" y="147" font-family="${n}" font-size="10" fill="${t}" text-anchor="middle">(aq)</text>
    ${v(285)}
    <text x="285" y="130" font-family="${n}" font-size="12" font-weight="bold" fill="${e}" text-anchor="middle">HNO₃</text>
    <text x="285" y="147" font-family="${n}" font-size="10" fill="${t}" text-anchor="middle">(aq)</text>
    ${v(395)}
    <text x="395" y="130" font-family="${n}" font-size="12" font-weight="bold" fill="${e}" text-anchor="middle">CH₃COOH</text>
    <text x="395" y="147" font-family="${n}" font-size="10" fill="${t}" text-anchor="middle">(aq)</text>

    <text x="65" y="210" font-family="${n}" font-size="12" font-weight="bold" fill="${r}" text-anchor="middle">sulfuric</text>
    <text x="65" y="226" font-family="${n}" font-size="12" font-weight="bold" fill="${r}" text-anchor="middle">acid</text>
    <text x="175" y="210" font-family="${n}" font-size="12" font-weight="bold" fill="${r}" text-anchor="middle">hydrochloric</text>
    <text x="175" y="226" font-family="${n}" font-size="12" font-weight="bold" fill="${r}" text-anchor="middle">acid</text>
    <text x="285" y="210" font-family="${n}" font-size="12" font-weight="bold" fill="${r}" text-anchor="middle">nitric</text>
    <text x="285" y="226" font-family="${n}" font-size="12" font-weight="bold" fill="${r}" text-anchor="middle">acid</text>
    <text x="395" y="210" font-family="${n}" font-size="12" font-weight="bold" fill="${r}" text-anchor="middle">ethanoic</text>
    <text x="395" y="226" font-family="${n}" font-size="12" font-weight="bold" fill="${r}" text-anchor="middle">acid</text>
  </svg>`,CORROSIVE:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 262" class="w-full h-full">
    ${g(360,262)}
    <path d="M 180 22 L 330 204 L 30 204 Z" fill="${h}" stroke="${e}" stroke-width="7" stroke-linejoin="round"/>

    <line x1="108" y1="94" x2="142" y2="122" stroke="${e}" stroke-width="13" stroke-linecap="round"/>
    <line x1="108" y1="94" x2="142" y2="122" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="146" cy="136" rx="3" ry="4.5" fill="${e}"/>
    <ellipse cx="146" cy="149" rx="3" ry="4.5" fill="${e}"/>
    <rect x="110" y="160" width="46" height="20" rx="7" fill="${e}"/>
    <line x1="156" y1="163" x2="178" y2="163" stroke="${e}" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="156" y1="168.5" x2="181" y2="168.5" stroke="${e}" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="156" y1="174" x2="179" y2="174" stroke="${e}" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="154" y1="179" x2="172" y2="179" stroke="${e}" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="126" y1="162" x2="138" y2="150" stroke="${e}" stroke-width="6" stroke-linecap="round"/>

    <line x1="204" y1="94" x2="238" y2="122" stroke="${e}" stroke-width="13" stroke-linecap="round"/>
    <line x1="204" y1="94" x2="238" y2="122" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="242" cy="136" rx="3" ry="4.5" fill="${e}"/>
    <ellipse cx="242" cy="149" rx="3" ry="4.5" fill="${e}"/>
    <rect x="204" y="160" width="78" height="20" fill="${e}"/>
    <path d="M 231 160 L 242 172 L 253 160 Z" fill="${h}"/>

    <text x="180" y="232" font-family="${n}" font-size="15" font-weight="bold" fill="${e}" text-anchor="middle">CORROSIVE</text>
    <text x="180" y="250" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">attacks skin, eyes, cloth and metals</text>
  </svg>`,BASES_ALKALIS:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 262" class="w-full h-full">
    ${g(460,262)}
    <text x="230" y="26" font-family="${n}" font-size="13" font-weight="bold" fill="${e}" text-anchor="middle">Every alkali is a base, but not every base is an alkali</text>
    <rect x="14" y="40" width="432" height="208" rx="14" fill="#f8f9ff" stroke="${a}" stroke-width="1.8"/>
    <text x="230" y="64" font-family="${n}" font-size="13" font-weight="bold" fill="${a}" text-anchor="middle">Bases: the oxides and hydroxides of metals</text>

    <text x="30" y="100" font-family="${n}" font-size="12" font-weight="bold" fill="${e}">Insoluble bases</text>
    <text x="30" y="126" font-family="${n}" font-size="12" fill="${e}">copper(II) oxide, CuO</text>
    <text x="30" y="148" font-family="${n}" font-size="12" fill="${e}">magnesium oxide, MgO</text>
    <text x="30" y="170" font-family="${n}" font-size="12" fill="${e}">iron(III) oxide, Fe₂O₃</text>
    <text x="30" y="192" font-family="${n}" font-size="12" fill="${e}">magnesium hydroxide, Mg(OH)₂</text>
    <text x="30" y="222" font-family="${n}" font-size="11" fill="${t}">do not dissolve in water</text>

    <rect x="236" y="82" width="196" height="150" rx="12" fill="${o}" stroke="${a}" stroke-width="2"/>
    <text x="334" y="108" font-family="${n}" font-size="14" font-weight="bold" fill="${a}" text-anchor="middle">Alkalis</text>
    <text x="334" y="126" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">the bases that dissolve</text>
    <text x="334" y="154" font-family="${n}" font-size="12" fill="${e}" text-anchor="middle">sodium hydroxide, NaOH</text>
    <text x="334" y="176" font-family="${n}" font-size="12" fill="${e}" text-anchor="middle">potassium hydroxide, KOH</text>
    <text x="334" y="198" font-family="${n}" font-size="12" fill="${e}" text-anchor="middle">calcium hydroxide, Ca(OH)₂</text>
    <text x="334" y="222" font-family="${n}" font-size="11" font-weight="bold" fill="${a}" text-anchor="middle">solutions contain OH⁻ ions</text>
  </svg>`,LITMUS:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 236" class="w-full h-full">
    ${g(440,236)}
    <text x="110" y="24" font-family="${n}" font-size="12" font-weight="bold" fill="${e}" text-anchor="middle">blue litmus paper in an acid</text>
    ${_(110,56,70,196,118,i)}
    <rect x="102" y="40" width="16" height="78" fill="${m}"/>
    <rect x="102" y="118" width="16" height="64" fill="${p}"/>
    <text x="110" y="220" font-family="${n}" font-size="13" font-weight="bold" fill="${r}" text-anchor="middle">turns red</text>

    <text x="330" y="24" font-family="${n}" font-size="12" font-weight="bold" fill="${e}" text-anchor="middle">red litmus paper in an alkali</text>
    ${_(330,56,70,196,118,o)}
    <rect x="322" y="40" width="16" height="78" fill="${p}"/>
    <rect x="322" y="118" width="16" height="64" fill="${m}"/>
    <text x="330" y="220" font-family="${n}" font-size="13" font-weight="bold" fill="${a}" text-anchor="middle">turns blue</text>
  </svg>`,INDICATOR_TABLE:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 192" class="w-full h-full">
    ${g(440,192)}
    <rect x="12" y="12" width="150" height="36" fill="${l}" stroke="#cbd5e1" stroke-width="1.2"/>
    <rect x="162" y="12" width="132" height="36" fill="${l}" stroke="#cbd5e1" stroke-width="1.2"/>
    <rect x="294" y="12" width="134" height="36" fill="${l}" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="87" y="35" font-family="${n}" font-size="12" font-weight="bold" fill="${e}" text-anchor="middle">Indicator</text>
    <text x="228" y="35" font-family="${n}" font-size="12" font-weight="bold" fill="${r}" text-anchor="middle">in an acid</text>
    <text x="361" y="35" font-family="${n}" font-size="12" font-weight="bold" fill="${a}" text-anchor="middle">in an alkali</text>

    <rect x="12" y="48" width="150" height="44" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
    <rect x="162" y="48" width="132" height="44" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
    <rect x="294" y="48" width="134" height="44" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="24" y="75" font-family="${n}" font-size="12" font-weight="bold" fill="${e}">litmus</text>
    <rect x="180" y="57" width="96" height="26" rx="6" fill="${p}"/>
    <text x="228" y="75" font-family="${n}" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">red</text>
    <rect x="313" y="57" width="96" height="26" rx="6" fill="${m}"/>
    <text x="361" y="75" font-family="${n}" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">blue</text>

    <rect x="12" y="92" width="150" height="44" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
    <rect x="162" y="92" width="132" height="44" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
    <rect x="294" y="92" width="134" height="44" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="24" y="119" font-family="${n}" font-size="12" font-weight="bold" fill="${e}">methyl orange</text>
    <rect x="180" y="101" width="96" height="26" rx="6" fill="${p}"/>
    <text x="228" y="119" font-family="${n}" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">red</text>
    <rect x="313" y="101" width="96" height="26" rx="6" fill="${h}"/>
    <text x="361" y="119" font-family="${n}" font-size="12" font-weight="bold" fill="${e}" text-anchor="middle">yellow</text>

    <rect x="12" y="136" width="150" height="44" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
    <rect x="162" y="136" width="132" height="44" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
    <rect x="294" y="136" width="134" height="44" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="24" y="163" font-family="${n}" font-size="12" font-weight="bold" fill="${e}">thymolphthalein</text>
    <rect x="180" y="145" width="96" height="26" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3"/>
    <text x="228" y="163" font-family="${n}" font-size="12" font-weight="bold" fill="${e}" text-anchor="middle">colourless</text>
    <rect x="313" y="145" width="96" height="26" rx="6" fill="${m}"/>
    <text x="361" y="163" font-family="${n}" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">blue</text>
  </svg>`,ION_BADGES:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 240" class="w-full h-full">
    ${g(480,240)}
    <line x1="240" y1="40" x2="240" y2="226" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="5 4"/>

    <text x="120" y="26" font-family="${n}" font-size="12" font-weight="bold" fill="${r}" text-anchor="middle">Every acid solution contains</text>
    ${x(120,82,32,i,r)}
    <text x="120" y="91" font-family="${n}" font-size="24" font-weight="bold" fill="${r}" text-anchor="middle">H⁺</text>
    <text x="120" y="138" font-family="${n}" font-size="13" font-weight="bold" fill="${e}" text-anchor="middle">hydrogen ions</text>
    <text x="120" y="156" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">these make it acidic</text>
    <rect x="14" y="174" width="212" height="46" rx="10" fill="#fff5f6" stroke="${r}" stroke-width="1.6"/>
    <text x="120" y="202" font-family="${n}" font-size="12" font-weight="bold" fill="${e}" text-anchor="middle">HCl(aq) → H⁺(aq) + Cl⁻(aq)</text>

    <text x="360" y="26" font-family="${n}" font-size="12" font-weight="bold" fill="${a}" text-anchor="middle">Every alkaline solution contains</text>
    ${x(360,82,32,o,a)}
    <text x="360" y="90" font-family="${n}" font-size="21" font-weight="bold" fill="${a}" text-anchor="middle">OH⁻</text>
    <text x="360" y="138" font-family="${n}" font-size="13" font-weight="bold" fill="${e}" text-anchor="middle">hydroxide ions</text>
    <text x="360" y="156" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">these make it alkaline</text>
    <rect x="254" y="174" width="212" height="46" rx="10" fill="#f5f6ff" stroke="${a}" stroke-width="1.6"/>
    <text x="360" y="202" font-family="${n}" font-size="12" font-weight="bold" fill="${e}" text-anchor="middle">NaOH(aq) → Na⁺(aq) + OH⁻(aq)</text>
  </svg>`,PH_SCALE:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 222" class="w-full h-full">
    ${g(560,222)}
    <text x="280" y="26" font-family="${n}" font-size="13" font-weight="bold" fill="${e}" text-anchor="middle">The pH scale in universal indicator colours</text>
    <text x="76" y="48" font-family="${n}" font-size="11" font-weight="bold" fill="${e}" text-anchor="middle">red</text>
    <text x="161" y="48" font-family="${n}" font-size="11" font-weight="bold" fill="${e}" text-anchor="middle">orange</text>
    <text x="229" y="48" font-family="${n}" font-size="11" font-weight="bold" fill="${e}" text-anchor="middle">yellow</text>
    <text x="280" y="48" font-family="${n}" font-size="11" font-weight="bold" fill="${e}" text-anchor="middle">green</text>
    <text x="348" y="48" font-family="${n}" font-size="11" font-weight="bold" fill="${e}" text-anchor="middle">blue</text>
    <text x="467" y="48" font-family="${n}" font-size="11" font-weight="bold" fill="${e}" text-anchor="middle">violet</text>

    <rect x="25" y="62" width="34" height="40" fill="#b91c1c"/>
    <text x="42" y="88" font-family="${n}" font-size="13" font-weight="bold" fill="#ffffff" text-anchor="middle">0</text>
    <rect x="59" y="62" width="34" height="40" fill="#dc2626"/>
    <text x="76" y="88" font-family="${n}" font-size="13" font-weight="bold" fill="#ffffff" text-anchor="middle">1</text>
    <rect x="93" y="62" width="34" height="40" fill="#ef4444"/>
    <text x="110" y="88" font-family="${n}" font-size="13" font-weight="bold" fill="#ffffff" text-anchor="middle">2</text>
    <rect x="127" y="62" width="34" height="40" fill="#f97316"/>
    <text x="144" y="88" font-family="${n}" font-size="13" font-weight="bold" fill="${e}" text-anchor="middle">3</text>
    <rect x="161" y="62" width="34" height="40" fill="#fb923c"/>
    <text x="178" y="88" font-family="${n}" font-size="13" font-weight="bold" fill="${e}" text-anchor="middle">4</text>
    <rect x="195" y="62" width="34" height="40" fill="#facc15"/>
    <text x="212" y="88" font-family="${n}" font-size="13" font-weight="bold" fill="${e}" text-anchor="middle">5</text>
    <rect x="229" y="62" width="34" height="40" fill="#d4e157"/>
    <text x="246" y="88" font-family="${n}" font-size="13" font-weight="bold" fill="${e}" text-anchor="middle">6</text>
    <rect x="263" y="62" width="34" height="40" fill="#22a34a"/>
    <text x="280" y="88" font-family="${n}" font-size="13" font-weight="bold" fill="#ffffff" text-anchor="middle">7</text>
    <rect x="297" y="62" width="34" height="40" fill="#14b8a6"/>
    <text x="314" y="88" font-family="${n}" font-size="13" font-weight="bold" fill="#ffffff" text-anchor="middle">8</text>
    <rect x="331" y="62" width="34" height="40" fill="#0ea5e9"/>
    <text x="348" y="88" font-family="${n}" font-size="13" font-weight="bold" fill="#ffffff" text-anchor="middle">9</text>
    <rect x="365" y="62" width="34" height="40" fill="#2563eb"/>
    <text x="382" y="88" font-family="${n}" font-size="13" font-weight="bold" fill="#ffffff" text-anchor="middle">10</text>
    <rect x="399" y="62" width="34" height="40" fill="#4338ca"/>
    <text x="416" y="88" font-family="${n}" font-size="13" font-weight="bold" fill="#ffffff" text-anchor="middle">11</text>
    <rect x="433" y="62" width="34" height="40" fill="#5b21b6"/>
    <text x="450" y="88" font-family="${n}" font-size="13" font-weight="bold" fill="#ffffff" text-anchor="middle">12</text>
    <rect x="467" y="62" width="34" height="40" fill="#6d28d9"/>
    <text x="484" y="88" font-family="${n}" font-size="13" font-weight="bold" fill="#ffffff" text-anchor="middle">13</text>
    <rect x="501" y="62" width="34" height="40" fill="#7e22ce"/>
    <text x="518" y="88" font-family="${n}" font-size="13" font-weight="bold" fill="#ffffff" text-anchor="middle">14</text>
    <rect x="25" y="62" width="510" height="40" fill="none" stroke="${e}" stroke-width="1.5"/>

    <text x="144" y="124" font-family="${n}" font-size="12" font-weight="bold" fill="${r}" text-anchor="middle">acidic: below 7</text>
    <text x="280" y="124" font-family="${n}" font-size="12" font-weight="bold" fill="${s}" text-anchor="middle">neutral: 7</text>
    <text x="416" y="124" font-family="${n}" font-size="12" font-weight="bold" fill="${a}" text-anchor="middle">alkaline: above 7</text>

    ${b(262,28,148,r)}
    <text x="144" y="170" font-family="${n}" font-size="11" fill="${e}" text-anchor="middle">the more H⁺ ions, the lower the pH</text>
    ${y(298,532,148,a)}
    <text x="416" y="170" font-family="${n}" font-size="11" fill="${e}" text-anchor="middle">the more OH⁻ ions, the higher the pH</text>

    <text x="280" y="204" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">pure water is neutral: pH 7</text>
  </svg>`,STRONG_WEAK:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 272" class="w-full h-full">
    ${g(520,272)}
    <text x="130" y="24" font-family="${n}" font-size="13" font-weight="bold" fill="${r}" text-anchor="middle">hydrochloric acid</text>
    <text x="130" y="42" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">0.1 mol/dm³</text>
    ${_(130,100,56,214,70,`#fff5f6`)}
    ${x(62,100,13,i,r)}<text x="62" y="104" font-family="${n}" font-size="10" font-weight="bold" fill="${r}" text-anchor="middle">H⁺</text>
    ${x(106,100,13,l,c)}<text x="106" y="104" font-family="${n}" font-size="10" font-weight="bold" fill="${t}" text-anchor="middle">Cl⁻</text>
    ${x(150,100,13,i,r)}<text x="150" y="104" font-family="${n}" font-size="10" font-weight="bold" fill="${r}" text-anchor="middle">H⁺</text>
    ${x(194,100,13,l,c)}<text x="194" y="104" font-family="${n}" font-size="10" font-weight="bold" fill="${t}" text-anchor="middle">Cl⁻</text>
    ${x(62,146,13,l,c)}<text x="62" y="150" font-family="${n}" font-size="10" font-weight="bold" fill="${t}" text-anchor="middle">Cl⁻</text>
    ${x(106,146,13,i,r)}<text x="106" y="150" font-family="${n}" font-size="10" font-weight="bold" fill="${r}" text-anchor="middle">H⁺</text>
    ${x(150,146,13,l,c)}<text x="150" y="150" font-family="${n}" font-size="10" font-weight="bold" fill="${t}" text-anchor="middle">Cl⁻</text>
    ${x(194,146,13,i,r)}<text x="194" y="150" font-family="${n}" font-size="10" font-weight="bold" fill="${r}" text-anchor="middle">H⁺</text>
    ${x(62,192,13,i,r)}<text x="62" y="196" font-family="${n}" font-size="10" font-weight="bold" fill="${r}" text-anchor="middle">H⁺</text>
    ${x(106,192,13,l,c)}<text x="106" y="196" font-family="${n}" font-size="10" font-weight="bold" fill="${t}" text-anchor="middle">Cl⁻</text>
    ${x(150,192,13,i,r)}<text x="150" y="196" font-family="${n}" font-size="10" font-weight="bold" fill="${r}" text-anchor="middle">H⁺</text>
    ${x(194,192,13,l,c)}<text x="194" y="196" font-family="${n}" font-size="10" font-weight="bold" fill="${t}" text-anchor="middle">Cl⁻</text>
    <text x="130" y="238" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">every molecule has split into ions</text>
    <text x="130" y="258" font-family="${n}" font-size="12" font-weight="bold" fill="${r}" text-anchor="middle">6 H⁺ ions</text>

    <text x="390" y="24" font-family="${n}" font-size="13" font-weight="bold" fill="${r}" text-anchor="middle">ethanoic acid</text>
    <text x="390" y="42" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">0.1 mol/dm³</text>
    ${_(390,100,56,214,70,`#fff5f6`)}
    ${S(335,100,d,u)}<text x="335" y="103" font-family="${n}" font-size="9" font-weight="bold" fill="${e}" text-anchor="middle">CH₃COOH</text>
    ${S(435,100,d,u)}<text x="435" y="103" font-family="${n}" font-size="9" font-weight="bold" fill="${e}" text-anchor="middle">CH₃COOH</text>
    ${S(335,146,d,u)}<text x="335" y="149" font-family="${n}" font-size="9" font-weight="bold" fill="${e}" text-anchor="middle">CH₃COOH</text>
    ${S(335,192,d,u)}<text x="335" y="195" font-family="${n}" font-size="9" font-weight="bold" fill="${e}" text-anchor="middle">CH₃COOH</text>
    ${S(435,192,d,u)}<text x="435" y="195" font-family="${n}" font-size="9" font-weight="bold" fill="${e}" text-anchor="middle">CH₃COOH</text>
    ${x(404,146,13,i,r)}<text x="404" y="150" font-family="${n}" font-size="10" font-weight="bold" fill="${r}" text-anchor="middle">H⁺</text>
    ${S(456,146,l,c)}<text x="456" y="149" font-family="${n}" font-size="9" font-weight="bold" fill="${t}" text-anchor="middle">CH₃COO⁻</text>
    <text x="390" y="238" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">most molecules are still whole</text>
    <text x="390" y="258" font-family="${n}" font-size="12" font-weight="bold" fill="${r}" text-anchor="middle">1 H⁺ ion</text>
  </svg>`,CONC_STRENGTH:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 334" class="w-full h-full">
    ${g(520,334)}
    <text x="220" y="26" font-family="${n}" font-size="13" font-weight="bold" fill="${e}" text-anchor="middle">strong acid</text>
    <text x="220" y="44" font-family="${n}" font-size="10" fill="${t}" text-anchor="middle">splits completely</text>
    <text x="410" y="26" font-family="${n}" font-size="13" font-weight="bold" fill="${e}" text-anchor="middle">weak acid</text>
    <text x="410" y="44" font-family="${n}" font-size="10" fill="${t}" text-anchor="middle">splits only partly</text>

    <text x="62" y="112" font-family="${n}" font-size="12" font-weight="bold" fill="${e}" text-anchor="middle">concentrated</text>
    <text x="62" y="130" font-family="${n}" font-size="10" fill="${t}" text-anchor="middle">lots of acid</text>
    ${_(220,62,62,166,74,`#fff5f6`)}
    ${T(220,94,`SSSSSSSSS`)}
    ${_(410,62,62,166,74,`#fff5f6`)}
    ${T(410,94,`MSMMMMMSM`)}

    <text x="62" y="246" font-family="${n}" font-size="12" font-weight="bold" fill="${e}" text-anchor="middle">dilute</text>
    <text x="62" y="264" font-family="${n}" font-size="10" fill="${t}" text-anchor="middle">a little acid</text>
    ${_(220,62,196,298,208,`#fff5f6`)}
    ${T(220,228,`S...S...S`)}
    ${_(410,62,196,298,208,`#fff5f6`)}
    ${T(410,228,`M...S...M`)}

    ${C(122,318)}
    <text x="134" y="322" font-family="${n}" font-size="11" fill="${e}">H⁺ ion</text>
    ${w(214,318)}
    <text x="226" y="322" font-family="${n}" font-size="11" fill="${e}">negative ion</text>
    ${w(330,318)}${C(321,318)}
    <text x="344" y="322" font-family="${n}" font-size="11" fill="${e}">whole acid molecule</text>
  </svg>`};export{E as t};