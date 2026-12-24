import{a as e,j as t,t as n}from"./art-DkFOrSV7.js";import{o as r,t as i}from"./art-bOFVMQmK.js";var a=`#e7a272`,o=`#bccad6`,s=`#f2c94c`,c=`#b8901a`,l=`#dde4ea`,u=`#b5dca8`,d=(n,r,i,a)=>`<circle cx="${t(n)}" cy="${t(r)}" r="${i}" fill="${a}" stroke="${e}" stroke-width="${i>14?3:2.5}"/>`+(i>10?`<path d="M ${t(n-i*.5)} ${t(r-i*.15)} A ${t(i*.55)} ${t(i*.55)} 0 0 1 ${t(n-i*.1)} ${t(r-i*.55)}" fill="none" stroke="#ffffff" stroke-width="${Math.max(2,t(i*.14))}" stroke-linecap="round" opacity="0.85"/>`:``),f=(e,t,n,r,i,a,o=[])=>{let s=i*2+2,c=s*.866,l=[];for(let o=0;o<n;o++)for(let n=0;n<r;n++)l.push({i:o,j:n,x:e+n*s+o%2*(s/2),y:t+o*c,r:i,fill:a});let u=new Set;for(let[e,t,n,r]of o){let i=l.find(n=>n.i===e&&n.j===t);i&&(i.r=n,i.fill=r,u.add(i))}for(let e=0;e<40;e++){let e=!1;for(let t=0;t<l.length;t++)for(let n=t+1;n<l.length;n++){let r=l[t],i=l[n],a=i.x-r.x,o=i.y-r.y,s=Math.hypot(a,o)||1,c=r.r+i.r+1.5;if(s>=c)continue;e=!0;let d=c-s,f=u.has(r),p=u.has(i),m=f?0:p?1:.5,h=p?0:f?1:.5;r.x-=a/s*d*m,r.y-=o/s*d*m,i.x+=a/s*d*h,i.y+=o/s*d*h}if(!e)break}return l},p=e=>e.map(e=>d(e.x,e.y,e.r,e.fill)).join(``),m=(t,n,i=1,{bent:a=!1,fill:o=s}={})=>r(t,n,i,a?`<path d="M -58 -6 Q -50 -52 6 -46 Q 46 -40 56 -8 Q 64 26 30 44 Q -10 60 -44 40 Q -66 24 -58 -6 Z
       M -36 -4 Q -30 -28 4 -26 Q 32 -22 36 -4 Q 40 18 20 26 Q -8 36 -26 24 Q -40 14 -36 -4 Z" fill="${o}" fill-rule="evenodd" stroke="${e}" stroke-width="4" stroke-linejoin="round"/>
     <path d="M -50 -20 l 14 6 M 30 -40 l 10 10 M 44 18 l 12 -4 M -30 44 l 8 -10 M -52 10 l 12 2" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`:`<circle cx="0" cy="0" r="58" fill="${o}" stroke="${e}" stroke-width="4"/>
     <circle cx="0" cy="0" r="38" fill="#ffffff" stroke="${e}" stroke-width="4"/>
     <path d="M -44 -18 A 48 48 0 0 1 -14 -46" fill="none" stroke="#fff6c8" stroke-width="7" stroke-linecap="round"/>`),h=(t,n,i=1)=>r(t,n,i,`
  <path d="M -100 -60 Q -112 -32 -84 -12 Q -64 6 -66 30 Q -70 58 -84 74 H 84 Q 70 58 66 30 Q 64 6 84 -12 Q 112 -32 100 -60 Z" fill="#9a8a5a" stroke="${e}" stroke-width="4" stroke-linejoin="round"/>
  <ellipse cx="0" cy="-60" rx="100" ry="16" fill="#b5a26a" stroke="${e}" stroke-width="4"/>
  <path d="M -16 -62 l 16 -6 l 16 6 l -16 6 Z" fill="#7d6f45"/>
  <path d="M -94 -40 H 94 M -74 40 H 74 M -78 56 H 78" stroke="#6f6440" stroke-width="3"/>
  <path d="M -88 -24 Q -110 -8 -92 8" fill="none" stroke="${e}" stroke-width="4"/>
  <path d="M 88 -24 Q 110 -8 92 8" fill="none" stroke="${e}" stroke-width="4"/>`),g=(t,n,i=1,{bent:a=!1}={})=>r(t,n,i,a?`<g transform="rotate(-14)">
       <ellipse cx="-56" cy="6" rx="46" ry="36" fill="#e8f4fb" fill-opacity="0.6" stroke="${e}" stroke-width="6"/>
     </g>
     <g transform="rotate(22 40 0)">
       <ellipse cx="58" cy="-4" rx="44" ry="34" fill="#e8f4fb" fill-opacity="0.6" stroke="${e}" stroke-width="6"/>
     </g>
     <path d="M -12 -12 Q 2 -40 14 -12" fill="none" stroke="${e}" stroke-width="6" stroke-linecap="round"/>
     <path d="M -100 -12 Q -120 -30 -112 -60 Q -104 -80 -126 -92" fill="none" stroke="${e}" stroke-width="6" stroke-linecap="round"/>
     <path d="M 100 -24 L 126 -8" stroke="${e}" stroke-width="6" stroke-linecap="round"/>`:`<ellipse cx="-58" cy="0" rx="46" ry="36" fill="#e8f4fb" fill-opacity="0.6" stroke="${e}" stroke-width="6"/>
     <ellipse cx="58" cy="0" rx="46" ry="36" fill="#e8f4fb" fill-opacity="0.6" stroke="${e}" stroke-width="6"/>
     <path d="M -12 -8 Q 0 -22 12 -8" fill="none" stroke="${e}" stroke-width="6" stroke-linecap="round"/>
     <path d="M -104 -8 L -124 -14 M 104 -8 L 124 -14" stroke="${e}" stroke-width="6" stroke-linecap="round"/>
     <path d="M -80 -20 Q -72 -28 -60 -28 M 36 -20 Q 44 -28 56 -28" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>`),_=(t,n,i=1)=>r(t,n,i,`
  <circle cx="0" cy="0" r="44" fill="#e8823a" stroke="${e}" stroke-width="4"/>
  <path d="M -44 0 H 44 M 0 -44 V 44 M -30 -32 Q -6 0 -30 32 M 30 -32 Q 6 0 30 32" fill="none" stroke="${e}" stroke-width="3"/>`),v=(n,a,o=1)=>r(n,a,o,`
  <rect x="-116" y="-26" width="180" height="52" rx="24" fill="#eef3f7" stroke="${e}" stroke-width="4"/>
  <path d="M -102 -12 H 48" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
  ${[-16,-8,0,8,16].map(e=>`<path d="M 60 ${e*.7} Q 88 ${e} 114 ${t(e*1.9)}" fill="none" stroke="${i}" stroke-width="6" stroke-linecap="round"/>`).join(``)}
  <ellipse cx="64" cy="0" rx="8" ry="22" fill="#d4dde5" stroke="${e}" stroke-width="3"/>`),y=(t,i,a=1)=>r(t,i,a,`
  <path d="M -96 -52 L -70 -52 L -40 -14 Z" fill="${n}" stroke="${e}" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M -124 -8 Q -124 -20 -104 -20 H 96 Q 132 -18 134 0 Q 132 18 96 20 H -104 Q -124 20 -124 8 Z" fill="${l}" stroke="${e}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M -20 6 L 40 6 L -6 54 L -30 54 Z" fill="#b7c3cd" stroke="${e}" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M 106 -12 Q 120 -10 124 -2 H 104 Z" fill="${n}"/>
  ${[-80,-60,-40,-20,0,20,40,60,80].map(e=>`<circle cx="${e}" cy="-6" r="3.5" fill="${n}"/>`).join(``)}`),b=(t,n,i=1)=>r(t,n,i,`
  <path d="M -180 0 V 40 Q -180 64 0 64 Q 180 64 180 40 V 0" fill="#e2f2f6" stroke="${e}" stroke-width="4"/>
  <ellipse cx="0" cy="0" rx="180" ry="40" fill="#cfe9f2" stroke="${e}" stroke-width="4"/>
  <ellipse cx="0" cy="6" rx="164" ry="32" fill="none" stroke="#9ccfe0" stroke-width="3"/>`);export{o as a,b as c,g as d,y as f,v as h,u as i,p as l,f as m,s as n,d as o,m as p,a as r,_ as s,l as t,h as u};