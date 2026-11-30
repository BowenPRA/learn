import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{Il as t}from"./vendor-XnA9nG7G.js";import{p as n}from"./classroom-BihhnXjN.js";import{a as r,j as i,r as a,s as o,t as s}from"./art-DkFOrSV7.js";import{l as c}from"./art-BLDQZRZe.js";import{i as l,o as u}from"./art-bOFVMQmK.js";var d=`#eef7fb`,f=`#cfe8f5`,p=`#8cc4e0`,m=`#d9ecf5`,h=`#e3c48f`,g=`#b8955a`,_=`#e0475a`,v=`#5fa8de`,y=`#ffffff`,b=`#3a3d42`,x=`#f7f1e1`,S=`#7cbf4a`,C=`#fbfaf5`,w=e=>()=>(e=e*16807%2147483647,(e-1)/2147483646),T=(e,t,n,a=h,o=0)=>`<path transform="translate(${i(e)} ${i(t)}) rotate(${o})" d="M ${-n} ${i(-n*.2)} Q ${i(-n*.9)} ${-n} ${i(-n*.1)} ${i(-n*.95)} Q ${i(n*.8)} ${i(-n*.9)} ${n} ${i(-n*.1)} Q ${i(n*1.05)} ${i(n*.8)} ${i(n*.1)} ${i(n*.9)} Q ${i(-n*.9)} ${i(n*.95)} ${-n} ${i(-n*.2)} Z" fill="${a}" stroke="${r}" stroke-width="${n>10?2.5:1.5}" stroke-linejoin="round"/>`,E=(e,t,n=1,{fill:a=f,level:s=.6,sand:c=!1,edge:l=p}={})=>{let d=i(90-164*s),m=w(11),_=c?`<path d="M -70 84 Q 0 56 70 84 Z" fill="${h}" stroke="${g}" stroke-width="2"/>`+Array.from({length:14},()=>`<circle cx="${i(-60+m()*120)}" cy="${i(82-m()*14)}" r="2.5" fill="${g}"/>`).join(``):``;return u(e,t,n,`
    ${s>0?`<path d="M -76 ${d} H 76 V 82 Q 76 90 68 90 H -68 Q -76 90 -76 82 Z" fill="${a}"/>
    <line x1="-76" y1="${d}" x2="76" y2="${d}" stroke="${l}" stroke-width="3"/>`:``}
    ${_}
    <path d="M -90 -94 Q -76 -90 -76 -76 V 82 Q -76 90 -68 90 H 68 Q 76 90 76 82 V -90" fill="none" stroke="${r}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M -62 -68 V 68" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.9"/>
    ${[.25,.5,.75].map(e=>`<line x1="50" y1="${i(90-180*e)}" x2="76" y2="${i(90-180*e)}" stroke="${o}" stroke-width="2.5"/>`).join(``)}`)},D=(e,t,n=1,{fill:a=f,level:o=.25,edge:s=p}={})=>{let c=e=>-e,l=e=>e<=150?85-59*e/150:26,d=i(150*o),m=i(l(d));return u(e,t,n,`
    ${o>0?`<path d="M ${-m} ${c(d)} H ${m} L 85 -8 Q 86 0 78 0 H -78 Q -86 0 -85 -8 Z" fill="${a}"/>
    <line x1="${-m}" y1="${c(d)}" x2="${m}" y2="${c(d)}" stroke="${s}" stroke-width="3"/>`:``}
    <path d="M -26 -230 V -150 L -85 -8 Q -86 0 -78 0 H 78 Q 86 0 85 -8 L 26 -150 V -230" fill="none" stroke="${r}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M -34 -236 H 34" stroke="${r}" stroke-width="5" stroke-linecap="round"/>
    <path d="M -50 -60 L -26 -120" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.9"/>`)},O=(e,t,n=1,{sand:a=!1,fill:o=null}={})=>{let s=w(5),c=typeof a==`string`?a:h,l=typeof a==`string`?`#1f2226`:g,d=a?`<path d="M -40 -150 Q 0 -160 40 -150 L 8 -112 Q 0 -106 -8 -112 Z" fill="${c}" stroke="${l}" stroke-width="2"/>`+Array.from({length:10},()=>`<circle cx="${i(-22+s()*44)}" cy="${i(-148+s()*26)}" r="2.5" fill="${l}"/>`).join(``):``,f=o?`<path d="M -54 -172 Q 0 -180 54 -172 L 40 -150 Q 0 -160 -40 -150 Z" fill="${o}"/>`:``;return u(e,t,n,`
    <path d="M -75 -200 L -12 -104 V 0 M 75 -200 L 12 -104 V 0" fill="none" stroke="${r}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M -12 0 H 12" stroke="${r}" stroke-width="4"/>
    <path d="M -64 -196 L 0 -104 L 64 -196 Z" fill="${C}" stroke="#b9b4a4" stroke-width="3" stroke-linejoin="round"/>
    <path d="M -64 -196 L 0 -104 L 18 -196" fill="none" stroke="#d6d1c2" stroke-width="2"/>
    ${f}${d}
    <ellipse cx="0" cy="-200" rx="75" ry="10" fill="none" stroke="${r}" stroke-width="5"/>`)},k=(e,t,n=1,{fill:a=m,salt:c=!1,spit:l=!1,level:d=.5}={})=>{let p=w(3),h=c?Array.from({length:18},()=>{let e=i(-60+p()*120),t=i(14+p()*12),n=i(4+p()*4);return`<rect x="${i(e-n)}" y="${i(t-n)}" width="${i(n*2)}" height="${i(n*2)}" fill="${y}" stroke="${o}" stroke-width="1.5" transform="rotate(${Math.round(p()*40)} ${e} ${t})"/>`}).join(``):``,g=l?[[-50,-54,7],[-16,-78,6],[24,-66,7],[60,-46,5],[4,-100,5]].map(([e,t,n])=>`<path d="M ${e} ${t-n*1.6} Q ${e+n} ${t} ${e} ${t+n} Q ${e-n} ${t} ${e} ${t-n*1.6} Z" fill="${f}" stroke="${s}" stroke-width="2"/>`).join(``)+`<path d="M -36 -24 l -10 -14 M 0 -30 v -18 M 36 -24 l 10 -14" stroke="${s}" stroke-width="3" stroke-linecap="round"/>`:``,_=i(-6+30*(1-d));return u(e,t,n,`
    <path d="M -100 -12 Q -96 40 0 40 Q 96 40 100 -12 Z" fill="#ffffff" stroke="${r}" stroke-width="5" stroke-linejoin="round"/>
    ${d>0&&!c?`<path d="M ${i(-92+20*(1-d))} ${_} Q 0 ${i(_+4)} ${i(92-20*(1-d))} ${_} Q 80 34 0 34 Q -80 34 ${i(-92+20*(1-d))} ${_} Z" fill="${a}"/>`:``}
    ${h}
    <ellipse cx="0" cy="-12" rx="100" ry="12" fill="none" stroke="${r}" stroke-width="5"/>
    <path d="M 100 -12 l 16 -8" stroke="${r}" stroke-width="5" stroke-linecap="round"/>
    ${g}`)},A=(e,t,n=1,{lit:i=!0}={})=>u(e,t,n,`
  <path d="M -110 -170 H 110" stroke="${r}" stroke-width="8" stroke-linecap="round"/>
  <path d="M -96 -168 L -128 0 M 96 -168 L 128 0 M 0 -168 L 0 -150" stroke="${r}" stroke-width="7" stroke-linecap="round"/>
  <path d="M -74 -178 L 74 -178 L 0 -164 Z" fill="none" stroke="#c9b7a2" stroke-width="7" stroke-linejoin="round"/>
  <path d="M -74 -178 L 74 -178" stroke="#e6d7c6" stroke-width="4"/>
  ${i?c(0,-82,74,`#5b9bd5`):``}
  <rect x="-13" y="-82" width="26" height="72" rx="3" fill="${l}" stroke="${r}" stroke-width="4"/>
  <rect x="-16" y="-58" width="32" height="12" fill="#9aa5ae" stroke="${r}" stroke-width="3"/>
  <path d="M -48 0 Q -48 -14 -34 -14 H 34 Q 48 -14 48 0 Z" fill="${o}" stroke="${r}" stroke-width="4"/>
  <path d="M 48 -6 Q 86 -6 120 -18" fill="none" stroke="#e8823a" stroke-width="10" stroke-linecap="round"/>`),j=(e,t,n=1)=>u(e,t,n,`
  <path d="M -100 -6 Q -100 -36 -60 -36 H 60 Q 100 -36 100 -6 V 10 Q 100 34 70 34 Q 40 34 26 14 Q 14 2 0 2 Q -14 2 -26 14 Q -40 34 -70 34 Q -100 34 -100 10 Z" fill="#d8eefa" fill-opacity="0.8" stroke="${r}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M -84 -18 Q -70 -26 -50 -24 M 30 -24 Q 52 -26 70 -18" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
  <path d="M -100 -4 L -122 -10 M 100 -4 L 122 -10" stroke="${r}" stroke-width="6" stroke-linecap="round"/>`),M=(e,t,n=1,i=0)=>u(e,t,n,`<g transform="rotate(${i})">
  <path d="M 110 -6 Q 20 -10 -80 -26 Q -100 -28 -104 -16 M 110 6 Q 20 10 -80 26 Q -100 28 -104 16" fill="none" stroke="${o}" stroke-width="9" stroke-linecap="round"/>
  <path d="M 110 -6 Q 20 -10 -80 -26 Q -100 -28 -104 -16 M 110 6 Q 20 10 -80 26 Q -100 28 -104 16" fill="none" stroke="${r}" stroke-width="2" stroke-linecap="round" opacity="0.4"/>
  <circle cx="112" cy="0" r="9" fill="${o}" stroke="${r}" stroke-width="3"/></g>`),N=(e,t,n=1)=>{let a=[];for(let e=-70;e<=70;e+=14)a.push(`<line x1="${e}" y1="-6" x2="${i(e*.92)}" y2="${i(38-Math.abs(e)*.26)}" stroke="#9aa5ae" stroke-width="2"/>`);for(let e=4;e<=34;e+=10)a.push(`<path d="M ${i(-80+e*.7)} ${e} Q 0 ${e+10} ${i(80-e*.7)} ${e}" fill="none" stroke="#9aa5ae" stroke-width="2"/>`);return u(e,t,n,`
    <path d="M -84 -6 Q -80 46 0 48 Q 80 46 84 -6 Z" fill="#f4f6f8" stroke="${r}" stroke-width="4"/>
    ${a.join(``)}
    <ellipse cx="0" cy="-6" rx="84" ry="14" fill="none" stroke="${r}" stroke-width="5"/>
    <path d="M 84 -8 H 150" stroke="${r}" stroke-width="10" stroke-linecap="round"/>
    <path d="M 84 -8 H 150" stroke="${o}" stroke-width="5" stroke-linecap="round"/>`)},P=(e,t,n=1,a=[[h,5,40]],{w:o=90,h:s=50,seed:c=7,shape:l=`round`}={})=>{let d=w(c),f=[];for(let[e,t,n]of a)for(let r=0;r<n;r++){let n=d()*2-1,r=s*(1-n*n),a=i(n*o),c=i(-t-d()*Math.max(0,r-t*2));f.push({px:a,py:c,fill:e,r:t,z:d()})}return f.sort((e,t)=>e.z-t.z),u(e,t,n,f.map(e=>l===`grain`?T(e.px,e.py,e.r,e.fill,Math.round(e.z*180)):e.fill===`#7cbf4a`||e.r>=7?`<circle cx="${e.px}" cy="${e.py}" r="${e.r}" fill="${e.fill}" stroke="${r}" stroke-width="2"/>`:`<ellipse cx="${e.px}" cy="${e.py}" rx="${e.r}" ry="${i(e.r*.55)}" fill="${e.fill}" stroke="${r}" stroke-width="1.5" transform="rotate(${Math.round(e.z*180)} ${e.px} ${e.py})"/>`).join(``))},F=(e,t,n=1,i=0)=>u(e,t,n,`<g transform="rotate(${i})">
  <rect x="-10" y="-84" width="20" height="130" fill="${a}" stroke="${r}" stroke-width="3.5"/>
  <rect x="-10" y="-96" width="20" height="14" fill="#f29aa0" stroke="${r}" stroke-width="3"/>
  <path d="M -10 46 L 0 80 L 10 46 Z" fill="#f2d7b0" stroke="${r}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M -3 70 L 0 80 L 3 70 Z" fill="${r}"/></g>`),I=(e,t,n=30)=>`<g>${Array.from({length:10},(r,o)=>{let s=o*Math.PI/5;return`<line x1="${i(e+Math.cos(s)*(n+8))}" y1="${i(t+Math.sin(s)*(n+8))}" x2="${i(e+Math.cos(s)*(n+22))}" y2="${i(t+Math.sin(s)*(n+22))}" stroke="${a}" stroke-width="5" stroke-linecap="round"/>`}).join(``)}<circle cx="${e}" cy="${t}" r="${n}" fill="#ffd45c" stroke="${a}" stroke-width="4"/></g>`,L=(e,t,n=1,{lid:i=!1,steam:a=!1,soup:s=_,lit:l=!0}={})=>u(e,t,n,`
  ${l?[-50,-18,18,50].map(e=>c(e,34,34,`#5b9bd5`)).join(``):``}
  <rect x="-90" y="34" width="180" height="16" rx="5" fill="${o}" stroke="${r}" stroke-width="3"/>
  <path d="M -96 -110 V -4 Q -96 22 -70 22 H 70 Q 96 22 96 -4 V -110" fill="#c3c9d1" stroke="${r}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M -96 -88 H -120 M 96 -88 H 120" stroke="${r}" stroke-width="9" stroke-linecap="round"/>
  ${i===`on`?``:`<ellipse cx="0" cy="-110" rx="96" ry="16" fill="${s}" stroke="${r}" stroke-width="5"/>`}
  <path d="M -80 -60 V 0" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.8"/>
  ${i===`on`?`<path d="M -104 -112 Q 0 -150 104 -112 Z" fill="#b2bac3" stroke="${r}" stroke-width="5" stroke-linejoin="round"/>
    <rect x="-16" y="-150" width="32" height="14" rx="6" fill="${r}"/>`:``}
  ${a?[[-60,-150],[10,-176],[70,-150]].map(([e,t])=>`<path d="M ${e} ${t} q -14 -16 0 -32 q 14 -16 0 -32" fill="none" stroke="#b9c4cd" stroke-width="7" stroke-linecap="round"/>`).join(``):``}`),R=(e,t,n=1)=>u(e,t,n,`
  <path d="M -104 0 Q 0 -40 104 0 Q 0 22 -104 0 Z" fill="#b2bac3" stroke="${r}" stroke-width="5" stroke-linejoin="round"/>
  <rect x="-16" y="-38" width="32" height="14" rx="6" fill="${r}"/>
  ${[-76,-48,-18,12,42,72].map((e,t)=>{let n=10+t%2*6;return`<path d="M ${e} ${n} Q ${e+8} ${n+14} ${e} ${n+20} Q ${e-8} ${n+14} ${e} ${n} Z" fill="${d}" stroke="${s}" stroke-width="2.5"/>`}).join(``)}`),z=e(t(),1),B=(e,t,r,i)=>n(e,t,null,r,i),V=(e,t)=>B(e,t[0],t[1],t[2]);function H(e,t=`start`){return e===`he`?{textAnchor:{start:`end`,middle:`middle`,end:`start`}[t],direction:`rtl`}:{textAnchor:t}}var U=e=>`\u2066${e}\u2069`,W=(e,t)=>e===`he`?(0,z.createElement)(`span`,{dir:`rtl`},t):t,G=(e,t,n,r=.58)=>Math.min(n,Math.floor(t/(Math.max(1,[...e].length)*r)));export{w as A,O as C,F as D,R as E,I as M,M as N,P as O,A as P,D as S,T,g as _,H as a,k as b,v as c,C as d,S as f,h as g,y as h,W as i,N as j,L as k,_ as l,m,U as n,B as o,x as p,V as r,b as s,G as t,d as u,f as v,j as w,E as x,p as y};