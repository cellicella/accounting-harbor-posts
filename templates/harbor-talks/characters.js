// Harbor Talks — recurring characters (Maya: business owner, Nora: financial expert)
// Each returns an SVG <g> string in a 600x800 box. State: {m: mouth 0..1, blink: 0..1, brow: -1..1 (raise), smile: 0..1, gesture: 0..1, tilt: deg}
(function(){
const P = {
  maya: { skin:"#E9B996", skinSh:"#D69F7B", hair:"#3A2318", hairHi:"#5A3826", lip:"#C26A5E", iris:"#5B3A22", shadow:"#B57A6A",
          top:"#F6F1E8", jacket:"#2F6DB5", jacketSh:"#25599A", accent:"#E2C27F" },
  nora: { skin:"#A9714E", skinSh:"#8E5A3B", hair:"#1C1412", hairHi:"#3A2A24", lip:"#9C4A44", iris:"#2E1E16", shadow:"#6B3F33",
          top:"#FFFFFF", jacket:"#0E2A4D", jacketSh:"#0A1F3A", accent:"#C49A4A" }
};

function eye(c,s,x,side){
  const b=Math.max(0.06,1-s.blink);
  const wing = side>0 ? `M${x+24} -3 Q ${x+33} -7 ${x+36} -13` : `M${x-24} -3 Q ${x-33} -7 ${x-36} -13`;
  return `<g transform="translate(0,318)">
    <path d="M${x-30} -6 Q ${x} -30 ${x+30} -6" fill="${c.shadow}" opacity=".35"/>
    <g transform="translate(${x},0) scale(1,${b}) translate(${-x},0)">
      <path d="M${x-26} 0 Q ${x} -20 ${x+26} 0 Q ${x} 16 ${x-26} 0Z" fill="#FBF8F4"/>
      <circle cx="${x}" cy="-1" r="13" fill="${c.iris}"/><circle cx="${x}" cy="-1" r="6.5" fill="#120c09"/>
      <circle cx="${x+4.5}" cy="-5.5" r="3.6" fill="#fff"/><circle cx="${x-4}" cy="3" r="1.6" fill="#fff" opacity=".7"/>
      <path d="M${x-27} 0 Q ${x} -22 ${x+27} 0" fill="none" stroke="#1d1410" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M${x-22} 7 Q ${x} 15 ${x+22} 7" fill="none" stroke="${c.skinSh}" stroke-width="2" opacity=".6"/>
    </g>
    <path d="${wing}" fill="none" stroke="#1d1410" stroke-width="4.5" stroke-linecap="round" opacity="${b>0.5?1:0}"/>
  </g>`;
}
function eyes(c,s,x){return eye(c,s,x,1)}
function eyesL(c,s){return eye(c,s,256,-1)}
function brows(c,s){
  const r = s.brow*8, w = s.worry||0;
  return `<g stroke="${c.hair}" stroke-width="7" stroke-linecap="round" fill="none">
    <path d="M228 ${286-r+w*4} Q 252 ${274-r-w*6} 280 ${283-r}"/>
    <path d="M320 ${283-r} Q 348 ${274-r-w*6} 372 ${286-r+w*4}"/>
  </g>`;
}
function mouth(c,s){
  const o = Math.min(1, s.m), sm = s.smile||0;
  const y=392, w=30+sm*6, h=3+o*24;
  if (o<0.06){
    return `<path d="M${300-w} ${y-sm*2} Q 300 ${y+6+sm*10} ${300+w} ${y-sm*2}" fill="none" stroke="${c.lip}" stroke-width="7" stroke-linecap="round"/>
            <path d="M${300-w+6} ${y-1} Q 300 ${y-7} ${300+w-6} ${y-1}" fill="none" stroke="${c.lip}" stroke-width="5" stroke-linecap="round" opacity=".7"/>`;
  }
  return `<path d="M${300-w} ${y-sm*2} Q 300 ${y-8} ${300+w} ${y-sm*2} Q 300 ${y+h+8} ${300-w} ${y-sm*2}Z" fill="#5a1f1c"/>
    <path d="M${300-w+8} ${y-3} Q 300 ${y-6} ${300+w-8} ${y-3} L ${300+w-10} ${y+Math.min(6,h*0.35)} Q 300 ${y+Math.min(8,h*0.4)} ${300-w+10} ${y+Math.min(6,h*0.35)}Z" fill="#fff" opacity="${o>0.25?0.95:0}"/>
    <path d="M${300-w} ${y-sm*2} Q 300 ${y-12} ${300+w} ${y-sm*2}" fill="none" stroke="${c.lip}" stroke-width="7" stroke-linecap="round"/>
    <path d="M${300-w+4} ${y-sm*2+2} Q 300 ${y+h+10} ${300+w-4} ${y-sm*2+2}" fill="none" stroke="${c.lip}" stroke-width="8" stroke-linecap="round"/>`;
}
function face(c,s){
  return `
  <ellipse cx="198" cy="330" rx="16" ry="26" fill="${c.skinSh}"/><ellipse cx="402" cy="330" rx="16" ry="26" fill="${c.skinSh}"/>
  <defs><radialGradient id="fg-${c.iris.slice(1)}" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs><path d="M300 178 C 372 178 404 240 401 312 C 398 382 352 432 300 434 C 248 432 202 382 199 312 C 196 240 228 178 300 178Z" fill="${c.skin}"/><path d="M300 178 C 372 178 404 240 401 312 C 398 382 352 432 300 434 C 248 432 202 382 199 312 C 196 240 228 178 300 178Z" fill="url(#fg-${c.iris.slice(1)})"/>
  <path d="M212 360 C 232 412 266 432 300 434 C 334 432 368 412 388 360 C 372 402 340 424 300 426 C 260 424 228 402 212 360Z" fill="${c.skinSh}" opacity=".35"/>
  <ellipse cx="240" cy="366" rx="24" ry="13" fill="#E07A6E" opacity=".18"/><ellipse cx="360" cy="366" rx="24" ry="13" fill="#E07A6E" opacity=".18"/>
  ${brows(c,s)}${eyesL(c,s)}${eyes(c,s,344)}
  <path d="M300 322 C 298 340 291 352 289 360 C 294 366 306 366 312 361" fill="none" stroke="${c.skinSh}" stroke-width="4" stroke-linecap="round"/>
  ${mouth(c,s)}`;
}
function torso(c, s, who){
  const lapel = who==="nora"
   ? `<path d="M210 560 L300 690 L262 800 L150 800 Z" fill="${c.jacket}"/><path d="M390 560 L300 690 L338 800 L450 800 Z" fill="${c.jacket}"/>
      <path d="M248 520 L300 640 L352 520" fill="${c.top}"/>
      <path d="M232 548 L300 690 L268 600 Z" fill="${c.jacketSh}"/><path d="M368 548 L300 690 L332 600 Z" fill="${c.jacketSh}"/>
      <circle cx="378" cy="640" r="9" fill="${c.accent}"/>`
   : `<path d="M150 560 C 200 534 250 520 268 500 Q 300 530 332 500 C 350 520 400 534 450 560 L 420 800 L 180 800Z" fill="${c.top}"/>
      <path d="M236 524 Q 300 610 364 524" fill="none" stroke="#E6DCCB" stroke-width="5"/>
      <path d="M60 800 C 66 650 120 566 214 538 L 262 640 L 250 800 Z" fill="${c.jacket}"/><path d="M540 800 C 534 650 480 566 386 538 L 338 640 L 350 800 Z" fill="${c.jacket}"/>
      <path d="M262 640 L250 800" stroke="${c.jacketSh}" stroke-width="6"/><path d="M338 640 L350 800" stroke="${c.jacketSh}" stroke-width="6"/>
      <path d="M286 600 q14 26 28 0" fill="none" stroke="${c.accent}" stroke-width="4"/><circle cx="300" cy="622" r="7" fill="${c.accent}"/>`;
  return `
  <path d="M268 400 L268 488 Q 300 512 332 488 L332 400 Z" fill="${c.skinSh}"/>
  <path d="M60 800 C 66 640 120 560 214 534 C 250 524 268 500 268 488 Q 300 516 332 488 C 332 500 350 524 386 534 C 480 560 534 640 540 800 Z" fill="${who==="maya"?c.top:c.jacket}"/>
  <path d="M60 800 C 66 640 120 560 214 534 L 230 560 C 150 600 120 680 118 800Z" fill="${c.jacketSh}" opacity=".5"/>
  ${lapel}`;
}
function hand(c,s,who){
  const g=s.gesture||0; if(g<0.02) return "";
  const y=820-g*170, x=who==="nora"?420:180, rot=who==="nora"?-14:14;
  return `<g transform="translate(${x},${y}) rotate(${rot})" opacity="${Math.min(1,g*2)}">
    <path d="M-48 260 L-40 40 Q 0 20 40 40 L48 260Z" fill="${c.jacket}"/>
    <rect x="-40" y="22" width="80" height="26" rx="10" fill="${c.top}"/>
    <path d="M-30 30 C -36 -10 -30 -40 -18 -56 C -10 -66 0 -60 -2 -48 L 0 -30 L 6 -70 C 8 -82 22 -82 22 -68 L 20 -30 L 28 -62 C 31 -74 44 -72 42 -58 L 36 -20 C 44 -40 56 -36 52 -22 C 46 4 36 24 30 34 Z" fill="${c.skin}" stroke="${c.skinSh}" stroke-width="2"/>
  </g>`;
}
function hairBack(c,who){
  return who==="maya"
   ? `<path d="M300 150 C 180 150 150 250 160 360 C 168 450 150 520 120 560 C 200 590 260 560 270 470 L 330 470 C 340 560 400 590 480 560 C 450 520 432 450 440 360 C 450 250 420 150 300 150Z" fill="${c.hair}"/>`
   : `<ellipse cx="300" cy="190" rx="64" ry="56" fill="${c.hair}"/><path d="M300 160 C 200 160 188 250 196 330 L 404 330 C 412 250 400 160 300 160Z" fill="${c.hair}"/>`;
}
function hairFront(c,who){
  return who==="maya"
   ? `<path d="M300 164 C 226 164 194 224 196 304 C 214 252 246 222 290 212 C 330 206 372 226 404 290 C 404 214 372 164 300 164Z" fill="${c.hair}"/>
      <path d="M200 286 C 222 226 290 196 372 216 C 300 218 250 240 214 300Z" fill="${c.hair}"/>
      <path d="M196 300 C 186 380 196 440 170 520 C 200 500 214 440 212 380 C 210 340 204 318 196 300Z" fill="${c.hair}"/>
      <path d="M404 290 C 414 380 404 440 430 520 C 400 500 386 440 388 380 C 390 340 396 314 404 290Z" fill="${c.hair}"/>
      <path d="M250 198 C 290 184 344 190 378 222" fill="none" stroke="${c.hairHi}" stroke-width="8" stroke-linecap="round" opacity=".75"/>
      <path d="M176 470 C 186 430 190 400 188 360" fill="none" stroke="${c.hairHi}" stroke-width="5" stroke-linecap="round" opacity=".6"/>
      <path d="M424 470 C 414 430 410 400 412 360" fill="none" stroke="${c.hairHi}" stroke-width="5" stroke-linecap="round" opacity=".6"/>`
   : `<path d="M300 168 C 238 168 202 214 200 292 C 222 232 262 206 300 204 C 338 206 378 232 400 292 C 398 214 362 168 300 168Z" fill="${c.hair}"/>
      
      <path d="M232 214 C 252 196 280 188 300 188" fill="none" stroke="${c.hairHi}" stroke-width="6" stroke-linecap="round" opacity=".7"/>`;
}
function extras(c,who){
  return who==="nora"
   ? `<g fill="none" stroke="${c.accent}" stroke-width="4"><rect x="222" y="296" width="68" height="46" rx="16"/><rect x="310" y="296" width="68" height="46" rx="16"/><path d="M290 312 Q 300 304 310 312"/></g>
      <circle cx="198" cy="364" r="11" fill="none" stroke="${c.accent}" stroke-width="5"/><circle cx="402" cy="364" r="11" fill="none" stroke="${c.accent}" stroke-width="5"/>`
   : `<circle cx="198" cy="360" r="6" fill="${c.accent}"/><circle cx="402" cy="360" r="6" fill="${c.accent}"/>`;
}
window.drawCharacter = function(who, s){
  const c=P[who]; s=Object.assign({m:0,blink:0,brow:0,smile:0.3,gesture:0,tilt:0,bob:0,worry:0},s||{});
  return `<g transform="translate(0,${s.bob})">
    ${hairBack(c,who)}
    ${torso(c,s,who)}
    <g transform="rotate(${s.tilt} 300 470)">
      ${face(c,s)}${hairFront(c,who)}${extras(c,who)}
    </g>
    ${hand(c,s,who)}
  </g>`;
};
})();
