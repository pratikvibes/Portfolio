// @ts-nocheck
'use client'
import {useEffect} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import {CONTENT} from '../content'
import {BGC,FALL,UI,EYES} from '../config'
export default function Experience(){
 useEffect(()=>{
  let tick,cleanup;
const IMG={eyeO:'/img/eyeO.jpg?v=3',eyeM:'/img/eyeM.jpg?v=3',eyeC:'/img/eyeC.jpg?v=3',fernNew:'/img/fern-left.webp',flBL:'/img/flower-bl.webp',fern2:'/img/fern2.png',leaf:'/img/hero-leaf.webp',mum:'/img/mum.jpg',red:'/img/red.jpg',wild:'/img/wild.jpg',bud:'/img/bud.jpg',bloom:'/img/bloom.jpg',scratch:'/img/scratch.jpg',parch:'/img/parch.jpg',heroLeaf:'/img/hero-leaf.webp',heroFern:'/img/fern2.png',box:'/img/box.webp',bird:'/img/bird.webp',parch:'/img/parch.jpg',ism:'/img/ismain.png',roseC:'/img/rose-corner.webp',budA:'/img/bud-a.webp',mumA:'/img/mum-a.webp',redA:'/img/red-a.webp',brn:'/img/leaf-branch.webp',frn:'/img/fern-frond.webp',lfL:'/img/leaf-large.webp',bush:'/img/bush-corner.webp'};
const $=s=>document.querySelector(s),C=CONTENT;
// remember the scroll position (this tab only) so a refresh comes back to the same page
try{history.scrollRestoration='manual'}catch(e){}
let savedP=0;try{savedP=parseFloat(sessionStorage.getItem('pgScroll'))||0}catch(e){}
scrollTo(0,0);
const saveP=()=>{try{const m=document.documentElement.scrollHeight-innerHeight;if(m>0)sessionStorage.setItem('pgScroll',String(Math.min(1,Math.max(0,scrollY/m))))}catch(e){}};
addEventListener('scroll',saveP,{passive:true});addEventListener('pagehide',saveP);addEventListener('beforeunload',saveP);
gsap.registerPlugin(ScrollTrigger);if(UI.showText)document.body.classList.add('ui-on');
const mul=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// ---------- loader: bird (CSS flap + bob) + percentage only ----------
const LD=$('#loader'),LP=$('#ldpct'),LN=$('#ldline'),BL=[...document.querySelectorAll('#loader .blob')];let ldHid=0,inkT=0;
const LINES=['Waking up the eyes…','Watering the ferns…','Brushing the ink…','Almost there…'];
if(LD&&(innerWidth<700||(navigator.hardwareConcurrency||8)<=4))LD.classList.add('lite');
// ink size follows load progress v (0..1); blobs are sized from the larger screen side so portrait phones are covered too
const inkSet=v=>{if(!LD)return;const k=Math.pow(v,1.4)*Math.max(LD.clientWidth,LD.clientHeight);BL.forEach((b,i)=>{const d=k*[1.3,1,1][i];b.style.width=b.style.height=d+'px'});if(LN)LN.textContent=LINES[Math.min(3,Math.floor(v*4))]};
const ldPaint=()=>{if(LP)LP.textContent=Math.round(LV.v*100)+'%';const n=performance.now();if(n-inkT>32||LV.v>=.999){inkT=n;inkSet(LV.v)}};
// ---------- layers ----------
const LY=$('#layers'),L2=$('#layers2'),L3=$('#layers3');LY.innerHTML='';L2.innerHTML='';L3.innerHTML=''; // L3 = top flower layer: above the project cards and the text
function L(k,css,d=0,cls='',host=LY){const e=document.createElement('div');e.className='L '+cls;e.style.cssText=css;e.innerHTML=`<img class="px" data-d="${d}" src="${IMG[k]}" alt="">`;host.appendChild(e);return e}
const fernTL=L('fern2','left:0;top:0;height:82vh',8),fernL=L('frn','left:calc(var(--u)*-10);top:calc(var(--u)*24);height:calc(var(--u)*34);z-index:7',6,'nb',L2),
 leaf=L('leaf','right:-5vw;top:4vh;height:86vh',7),mum=L('brn','right:-5vw;top:-3vw;width:26vw;z-index:6',9,'w nm ab-mum',L3),red=L('red','right:-8vw;top:-14vh;height:48vh',9),
 wild=L('wild','left:20vw;bottom:-10vh;height:56vh',8),scr=L('scratch','inset:0;opacity:.2','0'*0,'c');

// landing leaves: container = scroll exit, .in = load intro + idle sway, img = mouse parallax
function HL(k,cls,d){const e=document.createElement('div');e.className='L hl '+cls;e.innerHTML=`<div class="in"><img class="px" data-d="${d}" src="${IMG[k]}" alt=""></div>`;LY.appendChild(e);return e}
const hLeaf=HL('heroLeaf','hl-leaf',12),hFern=HL('heroFern','hl-fern',16),hIn=[hLeaf.querySelector('.in'),hFern.querySelector('.in')];
gsap.set(hFern.querySelector('img'),{scaleY:-1}); // fern2 hangs from the top-left; flip it so it rises from the bottom-left corner
gsap.set(hIn,{opacity:0});gsap.set(hIn[0],{transformOrigin:'100% 0%'});gsap.set(hIn[1],{transformOrigin:'0% 100%'});
const bud=L('bud','left:0;top:50%;width:100vw;margin-top:-28.1vw;opacity:0',0,'w',L2),bloom=L('bloom','left:0;top:50%;width:100vw;margin-top:-28.1vw;opacity:0',0,'w',L2),
 cL=L('bush','left:-11.6vw;top:-2.5vw;width:37.36vw;z-index:7;opacity:0',0,'w nm',L2),cR=L('bush','right:-11.6vw;top:-2.5vw;width:37.36vw;z-index:7;opacity:0',0,'w nm',L2),
 cBL=L('bloom','left:-17.8vw;bottom:-7.66vw;width:37.36vw;z-index:6;opacity:0',0,'w',L2),cBR=L('bloom','right:-17.8vw;bottom:-7.66vw;width:37.36vw;z-index:6;opacity:0',0,'w',L2); // bottom corners on Contact use a transparent-background copy (bud-a.webp) in normal blend so they sit solidly on top of the lake glitter // corner clusters = the whole bud.jpg scaled/rotated so they land exactly where the mockup shows them (TL rot 141.2deg; TR = the same cluster mirrored)
gsap.set(cL,{rotation:141.2});gsap.set(cR,{rotation:-141.2,scaleX:-1});gsap.set(cBL,{rotation:-141.2,scaleY:-1});gsap.set(cBR,{rotation:141.2,scaleX:-1,scaleY:-1});
const cB2=L('bush','right:-17.8vw;bottom:-7.66vw;width:37.36vw;z-index:6;opacity:0',0,'w nm ab-cb2',L3);gsap.set(cB2,{rotation:141.2,scaleX:-1,scaleY:-1});
const abLF=L('lfL','left:-3vw;top:-3.5vw;width:12vw;z-index:6;opacity:0',6,'w nm ab-lf',L3);gsap.set(abLF,{scaleY:-1,rotation:-8});const abBL=L('brn','left:-8vw;bottom:-4vw;width:60vw;z-index:6;opacity:0',5,'w nm ab-bl',L3);gsap.set(abBL,{scaleX:-1}); // mobile-only extra branch at the bottom-left of the About page (hidden on desktop by CSS) // page 2 (About) top-left corner leaf: oak leaf hanging from the corner // page 2 bottom-right: same bloom cluster as the Contact page corners
const p3TL=L('roseC','left:-4vw;top:-3vw;width:25vw;z-index:6;opacity:0',5,'w nb p3-tl',L2),p3R=L('redA','right:-8vw;top:calc(50vh - 9.5vw);width:19vw;z-index:6;opacity:0',6,'w nm p3-r',L3),p3BL=L('lfL','left:-5vw;bottom:-7vw;width:24vw;z-index:5;opacity:0',0,'w nm p3-bl',L2);
gsap.set(p3TL,{scaleX:-1});gsap.set(p3R,{rotation:-18});gsap.set(p3BL,{rotation:0}); // page 3 (Projects): flowers spread over the corners and sides // bottom corners = top ones flipped vertically
[leaf,wild,scr,fernTL,red].forEach(e=>e.style.display='none'); // keep landing sparse
// ---------- content DOM ----------
const ln=t=>`<span class="ln"><span>${t}</span></span>`;
const A=C.about,STAR='<svg class="ab-sp" viewBox="0 0 24 24"><path d="M12 1.5l2 8.5 8.5 2-8.5 2-2 8.5-2-8.5-8.5-2 8.5-2z"/></svg>',SPK='<svg class="ab-sp" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',ARW='<svg class="ab-ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>';
$('.about').innerHTML=`<div class="ab-top"><p class="ab-lbl ab-a">${A.label}</p><h2 class="ln"><span>${C.headline}</span></h2>
<div class="ab-role ab-a"><em>${C.role}</em><i></i>${SPK}</div><p class="ab-bio ab-a">${A.bio}</p></div>
<div class="ab-bot"><div class="ab-pic ab-a"><div class="ab-moon" aria-hidden="true"><span class="mn-m"><u style="left:52%;top:20%;width:22%;height:22%"></u><u style="left:20%;top:48%;width:28%;height:28%"></u><u style="left:60%;top:62%;width:16%;height:16%"></u></span><span class="mn-lt"></span><span class="mn-lr"></span></div></div>
<div class="ab-who"><p class="ab-k ab-a">${A.who.k}<i></i>${SPK}</p><h3 class="ab-a">${A.who.h}</h3><p class="ab-p ab-a">${A.who.p}</p>
<div class="ab-st ab-a">${A.stats.map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div></div>
<div class="ab-sk"><p class="ab-k ab-sh ab-a">${A.skillsTitle}<i></i>${SPK}</p><ul class="sk">${A.skills.map(x=>`<li>${STAR}<span>${x}</span></li>`).join('')}</ul>
<p class="ab-tag ab-a">${SPK}<span><em>${A.tag[0]}</em> ${A.tag[1]}</span></p></div></div>
`;

const SV=(d,x='')=>`<svg class="ci" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" ${x}>${d}</svg>`,
 IC={mail:SV('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),gh:SV('<path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" fill="currentColor" stroke="none"/>'),
  pin:SV('<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>'),user:SV('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>'),
  chat:SV('<path d="M4 5h16v11H9l-5 4z"/><path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01" stroke-width="2.4"/>'),plane:SV('<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>'),
  arrow:SV('<path d="M5 12h14M13 6l6 6-6 6"/>'),ext:SV('<path d="M7 17 17 7M8 7h9v9"/>')},
 SP=`<div class="ct-orn ct-a"><i></i><svg viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg><i></i></div>`,K=C.contact;
$('.contact').innerHTML=`<div class="ct-head">${SP}<p class="ct-k ct-a">${K.kicker}</p><h2>${ln(K.headline[0])} ${ln(`<em>${K.headline[1]}</em>`)}</h2><p class="ct-sub ct-a">${K.sub.join('<br>')}</p>${SP}</div>
<div class="ct-grid"><div class="ct-l">
 <a class="ct-card ct-a" href="mailto:${K.email}">${IC.mail}<span><b>Email</b>${K.email}</span>${IC.ext}</a>
 <a class="ct-card ct-a" href="${K.github.href}" target="_blank" rel="noopener">${IC.gh}<span><b>GitHub</b>${K.github.label}</span>${IC.ext}</a>
 <div class="ct-card ct-loc ct-a">${IC.pin}<span><b>${K.place.t}</b>${K.place.v}</span></div>
 <p class="ct-q ct-a"><i></i><span>${K.quote.join('<br>')}</span><i></i></p></div>
<div class="ct-fw"><div class="ct-form ct-a"><form id="cf" class="in"><div class="ct-f2"><label class="ct-fld">${IC.user}<input name="name" placeholder="Name" required maxlength="80" autocomplete="name"></label><label class="ct-fld">${IC.mail}<input name="email" type="email" placeholder="Email" required maxlength="120" autocomplete="email"></label></div>
 <label class="ct-fld ct-ta">${IC.chat}<textarea name="message" placeholder="Message..." required maxlength="2000"></textarea></label><input class="hp" name="company" tabindex="-1" autocomplete="off" aria-hidden="true">
 <div class="ct-ft"><button type="submit" class="ct-send"><i></i>${IC.plane}<span>${K.cta}</span></button><button type="submit" class="ct-go" id="mg" aria-label="${K.cta}">${IC.arrow}</button></div><p class="cfs" id="cfs" role="status"></p></form></div><img class="ct-rose ct-a" src="/img/rose-corner.webp" alt="" draggable="false"></div>
<div class="ct-r ct-a"><i class="ct-vl"></i><span class="ct-vs"><svg viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg></span><i class="ct-vl"></i><p>${K.side[0]}<br>${K.side[1]}</p><p>${K.side[2]}</p><em></em></div></div>`;
// ---------- eyes (WebGL blink) ----------
const H={v:0},P={v:0},BG={blur:0,dim:1,vig:0,edge:.15},PR={v:0};let bs=-1e9,nextB=performance.now()+1600,dbl=false,lastP=-1,gl,uP,uBL,uDM,uVG,uED,TT=0;
function load(u){return new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>{console.warn('[img] failed to load',u);r(null)};i.src=u})}
function initGL(a,m,b){const c=$('#ec');gl=c.getContext('webgl',{premultipliedAlpha:true});
 const pg=gl.createProgram(),sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);gl.attachShader(pg,x)};
 sh(gl.VERTEX_SHADER,'attribute vec2 q;varying vec2 u;void main(){u=vec2(q.x*.5+.5,.5-q.y*.5);gl_Position=vec4(q,0,1);}');
 sh(gl.FRAGMENT_SHADER,`precision mediump float;varying vec2 u;uniform sampler2D o,m,c;uniform float p,bl,dm,vig,ed;uniform vec2 px;uniform vec4 am,ac;
 vec3 S(vec2 v){vec3 a=texture2D(o,v).rgb,b=texture2D(m,(v-.5)*am.xy+.5+am.zw).rgb,d=texture2D(c,(v-.5)*ac.xy+.5+ac.zw).rgb;return p<1.?mix(a,b,p):mix(b,d,p-1.);}
 void main(){vec3 col=vec3(0.);for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)col+=S(u+vec2(float(i),float(j))*px*bl);col/=9.;
 float f=smoothstep(0.,ed,u.y)*smoothstep(1.,1.-ed,u.y);
 col*=dm*(1.-vig*smoothstep(.2,.75,length((u-.5)*vec2(1.,1.7))));gl_FragColor=vec4(col*f,f);}`);
 gl.linkProgram(pg);gl.useProgram(pg);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
 const q=gl.getAttribLocation(pg,'q');gl.enableVertexAttribArray(q);gl.vertexAttribPointer(q,2,gl.FLOAT,false,0,0);
 [a,m,b].forEach((im,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
  [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(([k,v])=>gl.texParameteri(gl.TEXTURE_2D,k,v))});
 const U=n=>gl.getUniformLocation(pg,n);gl.uniform1i(U('o'),0);gl.uniform1i(U('m'),1);gl.uniform1i(U('c'),2);
 uP=U('p');uBL=U('bl');uDM=U('dm');uVG=U('vig');uED=U('ed');gl.uniform2f(U('px'),1/1920,1/578);
 // the mid-blink and closed photos are not pixel-registered with the open one (mid sits ~34px left and ~5% smaller), which made the blink jump sideways: map them onto the open frame (sx,sy,tx,ty)
 gl.uniform4f(U('am'),.9494,.9439,-33.8/1920,-1.8/578);gl.uniform4f(U('ac'),.9751,.9833,-3/1920,8/578)}
const ease=t=>t*t*(3-2*t); // smoothstep: lids accelerate and settle instead of moving at constant speed
function blinkB(now){const d=now-bs,c=EYES.closeMs,h=EYES.holdMs,o=EYES.openMs;return d<0?0:d<c?2*ease(d/c):d<c+h?2:d<c+h+o?2-2*ease((d-c-h)/o):0} // 0 open, 1 mid-blink, 2 closed
// ---------- petals + dust (pooled 2D sprites, seeded layout) ----------
const pc=$('#petals'),cx=pc.getContext('2d');let cw,ch,dpr;
function rs(){dpr=Math.min(devicePixelRatio||1,1.75);cw=innerWidth;ch=innerHeight;pc.width=cw*dpr;pc.height=ch*dpr}
addEventListener('resize',rs);rs();
const DUST=[];let mx=0,my=0,smx=0,smy=0;
function initPetals(){const R=mul(11);for(let i=0;i<36;i++)DUST.push({x:R()*1600,y:R()*900,v:4+R()*9,a:.2+R()*.5,s:.6+R()*1.4})}
function paint(t){cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,cw,ch);cx.globalCompositeOperation='lighter';const k=cw/1600;
 for(const d of DUST){cx.globalAlpha=d.a*(.6+.4*Math.sin(t+d.x));cx.fillStyle='#d9bf8f';const x=((d.x+t*d.v*.3)%1600)*k,y=((d.y-t*d.v)%900+900)%900*ch/900;cx.fillRect(x,y,d.s,d.s)}
}
// ---------- night water (Contact scene): realistic moonlit water shader (WebGL) ----------
const wc=$('#water'),WRM=matchMedia('(prefers-reduced-motion: reduce)').matches;let ww=1,wh=1,wd=1,wgl=null,wUT=null,wUR=null;
const WFS=`precision highp float;
uniform float uTime;uniform vec2 uRes;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+7.1;a*=0.5;}return v;}
vec2 waveGrad(vec2 p,float t){
  vec2 g=vec2(0.0);
  for(int i=0;i<7;i++){
    float fi=float(i);float a=0.6+fi*0.83+sin(fi*1.7)*0.3;vec2 d=vec2(cos(a),sin(a));
    float k=0.9*pow(1.55,fi);float amp=0.055*pow(0.62,fi);float sp=sqrt(9.8*k)*0.35;
    g+=d*k*amp*cos(dot(d,p)*k+t*sp+fi*2.3);
  }
  vec2 q=p*5.0+vec2(t*0.25,-t*0.18);float e=0.02;float n0=fbm(q);
  g+=0.22*vec2(fbm(q+vec2(e,0.0))-n0,fbm(q+vec2(0.0,e))-n0)/e*0.12;
  return g;
}
void main(){
  vec2 r=gl_FragCoord.xy/uRes;
  vec2 uv=vec2((r.x-0.5)*1.8,-0.58+r.y*0.5);
  vec3 ro=vec3(0.0,1.6,0.0);
  vec3 rd=normalize(vec3(uv.x,uv.y-0.02,-1.0));
  float t=-ro.y/rd.y;
  vec2 p=(ro+rd*t).xz;
  vec2 g=waveGrad(p,uTime);
  float fade=1.0/(1.0+t*0.035);
  vec3 n=normalize(vec3(-g.x*fade*1.4,1.0,-g.y*fade*1.4));
  vec3 rf=reflect(rd,n);rf.y=abs(rf.y);
  vec3 md=normalize(vec3(0.0,0.32,-1.0));
  float s=max(dot(rf,md),0.0);
  float sparkle=0.65+0.35*noise(p*30.0+uTime*2.0);
  float band=exp(-pow((uv.y+0.30)/0.15,2.0));
  float edge=smoothstep(1.3,0.2,abs(uv.x));
  float mask=band*mix(0.45,1.0,edge);
  float glitter=pow(s,1800.0)*14.0+pow(s,300.0)*1.6+pow(s,40.0)*0.18;
  vec3 col=vec3(0.006,0.004,0.003);
  col+=vec3(0.95,0.8,0.52)*glitter*sparkle*mask;
  col+=vec3(0.55,0.13,0.1)*pow(s,10.0)*0.05*mask;
  for(int i=0;i<5;i++){
    float fi=float(i);
    vec3 ld=normalize(vec3(sin(fi*2.4)*1.6,0.25+0.12*fi,-1.0-0.5*cos(fi*1.9)));
    float s2=max(dot(rf,ld),0.0);
    float tw=0.5+0.5*noise(p*vec2(6.0,40.0)+uTime*1.5+fi*10.0);
    col+=vec3(0.92,0.78,0.5)*(pow(s2,1500.0)*5.0+pow(s2,200.0)*0.5)*tw*mask*1.6;
  }
  col+=vec3(0.85,0.7,0.46)*pow(noise(p*vec2(9.0,70.0)+vec2(uTime*0.4,uTime*0.8)),12.0)*0.7*fade*mask;
  col=1.0-exp(-col*1.25);col=pow(col,vec3(0.92));
  float a=smoothstep(1.0,0.5,r.y)*0.96;
  gl_FragColor=vec4(col*a,a);
}`;
function wsz(){wd=Math.min(devicePixelRatio||1,1.25);ww=Math.round((wc.clientWidth||innerWidth)*wd);wh=Math.round((wc.clientHeight||innerHeight*.24)*wd);wc.width=ww;wc.height=wh;if(wgl)wgl.viewport(0,0,ww,wh)}
{wgl=wc.getContext('webgl',{premultipliedAlpha:true,alpha:true});
 if(wgl){const mk=(ty,src)=>{const s=wgl.createShader(ty);wgl.shaderSource(s,src);wgl.compileShader(s);return s},pr=wgl.createProgram();
  wgl.attachShader(pr,mk(wgl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.0,1.0);}'));wgl.attachShader(pr,mk(wgl.FRAGMENT_SHADER,WFS));wgl.linkProgram(pr);
  if(wgl.getProgramParameter(pr,wgl.LINK_STATUS)){wgl.useProgram(pr);const b=wgl.createBuffer();wgl.bindBuffer(wgl.ARRAY_BUFFER,b);wgl.bufferData(wgl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),wgl.STATIC_DRAW);
   const la=wgl.getAttribLocation(pr,'a');wgl.enableVertexAttribArray(la);wgl.vertexAttribPointer(la,2,wgl.FLOAT,false,0,0);wUT=wgl.getUniformLocation(pr,'uTime');wUR=wgl.getUniformLocation(pr,'uRes')}else wgl=null}}
wsz();addEventListener('resize',wsz);
function waterPaint(t){if(!wgl||!wUT)return;wgl.clearColor(0,0,0,0);wgl.clear(wgl.COLOR_BUFFER_BIT);wgl.uniform1f(wUT,t);wgl.uniform2f(wUR,ww,wh);wgl.drawArrays(wgl.TRIANGLE_STRIP,0,4)}
// ---------- main ----------
// ---------- loader: covers the page until the key images + font are ready, then fades out and the intro starts ----------
const stageImgs=[...document.querySelectorAll('#stage img')],LV={v:0},ldT0=performance.now();let ldDone=0;
const EYE=[IMG.eyeO,IMG.eyeC,IMG.eyeM],WARM=[...new Set(Object.values(IMG))].filter(u=>!EYE.includes(u)),
 FONTS=['700 1em "Cinzel Decorative"','600 1em "Cormorant Garamond"','400 1em "IBM Plex Mono"'],ldTotal=EYE.length+WARM.length+FONTS.length+1;
const ldUpd=()=>gsap.to(LV,{v:ldDone/ldTotal,duration:.5,ease:'power1.out',overwrite:true,onUpdate:ldPaint});
const ldTick=x=>{ldDone++;ldUpd();return x},trackP=p=>p.then(ldTick,()=>ldTick(null));
const warm=u=>load(u).then(im=>im&&im.decode?im.decode().catch(()=>{}):0); // fetch + decode now, so nothing decodes (and stutters) after landing
const fontP=f=>Promise.race([document.fonts?document.fonts.load(f).catch(()=>{}):Promise.resolve(),new Promise(z=>setTimeout(z,4000))]);
const projP=fetch('/projects.json',{cache:'no-cache'}).then(r=>r.json()).then(j=>Array.isArray(j)?j:(j.projects||[])).catch(e=>{console.warn('[projects] projects.json failed',e);return[]});
const projWarm=projP.then(l=>Promise.all(l.flatMap(p=>[p.thumbnail,p.icon]).filter(Boolean).map(warm)));
const imgsReady=Promise.all(stageImgs.map(im=>(im.complete?Promise.resolve():new Promise(r=>{im.onload=im.onerror=r})).then(()=>im.decode?im.decode().catch(()=>{}):0)));
const hideLoader=()=>{if(ldHid||!LD||!LD.isConnected)return;ldHid=1;gsap.killTweensOf(LV);document.body.classList.add('loaded');
 gsap.to(LV,{v:1,duration:.45,ease:'power2.out',onUpdate:ldPaint,onComplete:ldPaint}); // ink finishes covering the screen, then the page is revealed
 gsap.to(LD,{opacity:0,duration:.7,ease:'power2.inOut',delay:.5,onComplete:()=>LD.remove()})};
setTimeout(hideLoader,25000); // safety net: a failed asset can never keep the loader up forever
Promise.all([trackP(load(IMG.eyeO)),trackP(load(IMG.eyeC)),trackP(load(IMG.eyeM)),...WARM.map(u=>trackP(warm(u))),...FONTS.map(f=>trackP(fontP(f))),trackP(projWarm),imgsReady]).then(async r=>{await new Promise(z=>setTimeout(z,Math.max(0,1100-(performance.now()-ldT0))));return r}).then(async([a,b,mm])=>{
 try{if(a&&b&&mm)initGL(a,mm,b)}catch(e){console.error('[eyes] WebGL init failed',e);gl=null}
 try{initPetals()}catch(e){console.error('[dust] init failed',e)}
 const eyes=$('#eyes'),tilt=$('#tilt'),W=()=>innerWidth,Hh=()=>innerHeight;
 gsap.set(eyes,{xPercent:-50,yPercent:-50,transformOrigin:'50% 50%'});gsap.set(tilt,{transformPerspective:900});
 // ---- landing intro: name / role letters rise in, leaves grow in from their corners, then sway forever ----
 const chars=t=>[...t].map(c=>`<span class="ch">${c===' '?'&nbsp;':c}</span>`).join('');
 $('.hero .nm').innerHTML=`<span class="msk">${chars(C.hero.name)}</span>`;$('.hero .rl').innerHTML=`<span class="msk">${chars(C.hero.role)}</span>`;
 const RMo=matchMedia('(prefers-reduced-motion: reduce)').matches;
 // idle in/out sway of the scene-2 foliage (inner img, so it never fights the scroll timeline)
 if(!RMo){gsap.to(fernL.querySelector('img'),{rotation:2.4,transformOrigin:'0% 50%',duration:4.6,yoyo:true,repeat:-1,ease:'sine.inOut'});gsap.to(cL.querySelector('img'),{rotation:2,x:'.5vw',y:'.4vw',duration:4.8,yoyo:true,repeat:-1,ease:'sine.inOut'});gsap.to(cR.querySelector('img'),{rotation:2,x:'.5vw',y:'.4vw',duration:5.3,yoyo:true,repeat:-1,ease:'sine.inOut'});gsap.to(cBL.querySelector('img'),{rotation:2,x:'.5vw',y:'-.4vw',duration:5.1,yoyo:true,repeat:-1,ease:'sine.inOut'});gsap.to(cBR.querySelector('img'),{rotation:2,x:'.5vw',y:'-.4vw',duration:5.6,yoyo:true,repeat:-1,ease:'sine.inOut'});gsap.to(cB2.querySelector('img'),{rotation:2,x:'.5vw',y:'-.4vw',duration:5.4,yoyo:true,repeat:-1,ease:'sine.inOut'});gsap.to(p3TL.querySelector('img'),{rotation:2.2,transformOrigin:'0% 0%',duration:5.8,yoyo:true,repeat:-1,ease:'sine.inOut'});gsap.to(p3R.querySelector('img'),{rotation:4,transformOrigin:'50% 50%',duration:5,yoyo:true,repeat:-1,ease:'sine.inOut'});gsap.to(p3BL.querySelector('img'),{rotation:2,x:'.5vw',y:'-.4vw',duration:5.2,yoyo:true,repeat:-1,ease:'sine.inOut'});gsap.to(mum.querySelector('img'),{rotation:5,transformOrigin:'50% 50%',duration:5.2,yoyo:true,repeat:-1,ease:'sine.inOut'})}
 // name flies in from the left window edge, role from the right; afterwards every letter floats up and down in a slow wave
 gsap.from('.hero .nm .ch',{x:'-70vw',opacity:0,stagger:.07,duration:1.5,ease:'power3.out',delay:.35});
 gsap.from('.hero .rl .ch',{x:'70vw',opacity:0,stagger:.05,duration:1.5,ease:'power3.out',delay:.8});
 if(!RMo){gsap.to('.hero .nm .ch',{y:'-.7vw',duration:1.9,ease:'sine.inOut',yoyo:true,repeat:-1,stagger:.18,delay:2.3});gsap.to('.hero .rl .ch',{y:'.7vw',duration:2.1,ease:'sine.inOut',yoyo:true,repeat:-1,stagger:.14,delay:3})}
 gsap.fromTo(hIn[0],{xPercent:55,yPercent:-45,rotation:16,scale:.7,opacity:0},{xPercent:0,yPercent:0,rotation:0,scale:1,opacity:1,duration:1.8,ease:'power3.out',delay:.5,onComplete:()=>{if(!RMo)gsap.to(hIn[0],{rotation:3,x:'-.8vw',y:'.7vh',duration:3.6,yoyo:true,repeat:-1,ease:'sine.inOut'})}});
 gsap.fromTo(hIn[1],{xPercent:-55,yPercent:45,rotation:-16,scale:.7,opacity:0},{xPercent:0,yPercent:0,rotation:0,scale:1,opacity:1,duration:1.8,ease:'power3.out',delay:.7,onComplete:()=>{if(!RMo)gsap.to(hIn[1],{rotation:-3,x:'.8vw',y:'-.7vh',duration:4.1,yoyo:true,repeat:-1,ease:'sine.inOut'})}});
 gsap.to('#sl',{scaleY:.35,opacity:.4,duration:1.4,yoyo:true,repeat:-1,ease:'sine.inOut'});
 // mouse
 const qs=[...document.querySelectorAll('.px')].filter(e=>+e.dataset.d).map(e=>({d:+e.dataset.d,x:gsap.quickTo(e,'x',{duration:1.2}),y:gsap.quickTo(e,'y',{duration:1.2})}));
 const rX=gsap.quickTo(tilt,'rotationX',{duration:.8}),rY=gsap.quickTo(tilt,'rotationY',{duration:.8}),sX=gsap.quickTo(tilt,'x',{duration:.9}),sY=gsap.quickTo(tilt,'y',{duration:.9});
 addEventListener('pointermove',e=>{mx=e.clientX/W()*2-1;my=e.clientY/Hh()*2-1;qs.forEach(q=>{q.x(-mx*q.d);q.y(-my*q.d)})});
 // timeline: 0..4, scene n animates in [n-1,n]
 // scroll length per scene (weights): scene 1, scene 2 (About dwell, raise to hold longer), scene 3 (long), scene 4. Progress is mapped piecewise onto timeline time 0..4
 // ---- projects (public/projects.json): icon, name, thumbnail, description, tags, visit link, github repo ----
 const PJ=await projP,tr=$('#pjtrack');{const pc=document.querySelector('.ab-st div b');if(pc&&PJ.length)pc.textContent=PJ.length+'+'}const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const I_EXT='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  I_GH='<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>';
 tr.innerHTML=PJ.map((p,i)=>`<article class="pj" data-i="${i}"><img class="pj-rose r${i%6}" src="/img/ivy-corner.webp" alt="" draggable="false"><div class="pj-fr"><div class="pj-th"><img src="${esc(p.thumbnail)}" alt="" decoding="async"><span class="pj-n">${String(i+1).padStart(2,'0')}</span></div>
  <div class="pj-bd"><div class="pj-top">${p.icon?`<img class="pj-ic" src="${esc(p.icon)}" alt="">`:`<span class="pj-ic pj-fb">${esc((p.name||'?')[0])}</span>`}<div><h3>${esc(p.name)}</h3>${p.tags&&p.tags.length?`<p class="tg">${esc([].concat(p.tags).join(' · '))}</p>`:''}</div></div>
  <div class="pj-more"><p class="ds">${esc(p.description)}</p><div class="pj-ac">${p.visit?`<a class="pj-b" href="${esc(p.visit)}" target="_blank" rel="noopener">Visit ${I_EXT}</a>`:`<a class="pj-b" href="#" onclick="return false" aria-disabled="true" title="Link coming soon">Visit ${I_EXT}</a>`}${p.github?`<a class="pj-b o" href="${esc(p.github)}" target="_blank" rel="noopener">GitHub ${I_GH}</a>`:''}</div></div></div></div></article>`).join('');

 // ---- wheel carousel: cards ride a curve from bottom-left up to top-left; the card at the apex is the big "main" one ----
 const cards=[...tr.children],N=cards.length,WH={o:0},pth=$('#pjpath'),pjc=$('#pjcount'),pjl=[...document.querySelectorAll('#pjv i')],pjb=$('#pjbar');
 let G={};
 const detent=o=>{const f=Math.floor(o),x=o-f;return f+(x<.5?.5*Math.pow(2*x,1.8):1-.5*Math.pow(2*(1-x),1.8))}; // dwell on each project, quick turn between
 const px=u=>G.x0+u*G.p,py=u=>G.yc; // train: one straight row; as o grows every card moves right -> left, the next project enters from the right and the order reads 01, 02, 03 left to right
 const layout=()=>{const w=W(),h=Hh(),m=w<=760;
  const cw=m?Math.min(w*.8,380):Math.min(w*.3,440);G={w,h,m,x0:m?w*.5:w*.36,p:cw*(m?.95:1.02),yc:h*.34,sm:m?.66:.76};
  tr.style.setProperty('--cw',cw+'px');
  pth.setAttribute('viewBox',`0 0 ${w} ${h}`);let d='';for(let u=-2.6;u<=2.61;u+=.1)d+=(d?'L':'M')+px(u).toFixed(1)+' '+py(u).toFixed(1);
  pth.innerHTML=`<path pathLength="1" d="${d}"/>`+[-1,0,1].map(u=>`<circle class="c${Math.abs(u)}" cx="${px(u).toFixed(1)}" cy="${py(u).toFixed(1)}" r="${u?3:5}"/>`).join('')};
 const render=()=>{if(!N)return;const o=detent(WH.o),cur=Math.round(o),pr=N>1?Math.min(1,Math.max(0,WH.o/(N-1))):1,li=Math.min(pjl.length-1,Math.floor(pr*pjl.length));
  cards.forEach((c,i)=>{const u=i-o,au=Math.abs(u);if(au>2.7){c.style.display='none';return}
   const s=au<=1?1-(1-G.sm)*au:G.sm*(1-(au-1)*.08),op=au<=1?1-.3*au:Math.max(0,.7*(1-(au-1)/1.7)),a=Math.max(0,1-au*1.8),r=0;
   c.style.display='block';c.style.transform=`translate3d(${px(u).toFixed(1)}px,${py(u).toFixed(1)}px,0) translate(-50%,-50%) rotate(${r.toFixed(2)}deg) scale(${s.toFixed(3)})`;
   c.style.opacity=op.toFixed(3);c.style.zIndex=Math.round(100-au*40);c.style.setProperty('--a',a.toFixed(3));c.classList.toggle('on',a>.05)});
  pjc.textContent=N?String(cur+1).padStart(2,'0')+' / '+String(N).padStart(2,'0'):'';pjb.style.transform=`scaleY(${pr})`;pjl.forEach((e,i)=>{e.classList.toggle('lit',i<=li);e.classList.toggle('cur',i===li)})};
 const onRW=()=>{layout();render()};addEventListener('resize',onRW);layout();render();
 const W3=Math.max(1.5,(((N-1)*.85+.4))/(1.75*.8/.9)); // ~85vh of scroll per project
 const SW=[1,1.1,W3,1],SS=SW.reduce((x,y)=>x+y,0),SB=[0];SW.forEach((w,i)=>SB.push(SB[i]+w/SS));$('#scroll').style.height=(SS*175)+'vh';
 const mapT=p=>{for(let i=0;i<4;i++)if(p<=SB[i+1]||i===3)return i+Math.min(1,Math.max(0,(p-SB[i])/(SB[i+1]-SB[i])));return 4};
 const T=gsap.timeline({defaults:{ease:'none'},paused:true});
 const syncT=()=>{const m=document.documentElement.scrollHeight-innerHeight;if(m<=0)return;const t=mapT(Math.min(1,Math.max(0,scrollY/m)));T.time(t);PR.v=t/4;TT=t;document.body.dataset.s=t>3.6?4:(t>2.08&&t<3.05)?3:t>1.5&&t<=2.08?2:t<1?0:1};
 ScrollTrigger.addEventListener('refresh',syncT);addEventListener('visibilitychange',()=>{if(!document.hidden)syncT()});
 ScrollTrigger.create({trigger:'#scroll',start:'top top',end:'bottom bottom',invalidateOnRefresh:true,
  onUpdate:s=>{const t=mapT(s.progress);T.time(t);PR.v=t/4;TT=t;document.body.dataset.s=t>3.6?4:(t>2.08&&t<3.05)?3:t>1.5&&t<=2.08?2:t<1?0:1}});
 T.to({},{duration:4},0);
 // scene 1
 T.to(hLeaf,{xPercent:80,yPercent:-60,rotation:14,opacity:0,duration:.55,ease:'power2.in'},0).to(hFern,{xPercent:-80,yPercent:60,rotation:-14,opacity:0,duration:.55,ease:'power2.in'},0)
  .to('.hero .nm',{xPercent:-130,opacity:0,duration:.45,ease:'power2.in'},0).to('.hero .rl',{xPercent:130,opacity:0,duration:.45,ease:'power2.in'},.05)
  .to('#sl',{opacity:0,duration:.12},0).to(eyes,{scale:()=>BGC.bgMode==='cover'?Math.max(BGC.bgScale,Hh()/eyes.offsetHeight):BGC.bgScale,duration:.6,ease:'power1.inOut'},0).to(BG,{blur:BGC.bgBlur,dim:BGC.bgDim,vig:.45,edge:BGC.bgEdge,duration:.6},0)
  .from(fernTL,{xPercent:-60,yPercent:-40,opacity:0,duration:.8,ease:'power2.out'},.05)
  .from(leaf,{xPercent:60,duration:.7,ease:'power2.out'},.25)
  .from(mum,{xPercent:70,yPercent:-70,scale:.6,rotation:-50,opacity:0,transformOrigin:'50% 50%',duration:.6,ease:'power2.out'},.25).from(red,{scale:0,rotation:40,opacity:0,transformOrigin:'50% 70%',duration:.5,ease:'back.out(1.4)'},.55)
  .from(wild,{scale:0,opacity:0,transformOrigin:'50% 100%',duration:.4},.65)
  .from(scr,{clipPath:'inset(0 0 100% 0)',duration:.35},.65).to(P,{v:1,duration:.5},.25)
 // scene 2
  .to({},{duration:0},1)
  .to(fernTL,{x:'-5vw',y:'-14vh',duration:1},1).to(leaf,{x:'-3vw',y:'2vh',duration:1},1).to(mum,{x:'-2.5vw',y:'1vh',duration:1},1).to(eyes,{scale:1.06,x:()=>innerWidth<=760?'4vw':'-2.5vw',y:()=>innerWidth<=760?'-23vh':'-24vh',duration:.4,ease:'power2.inOut'},.6)
  .fromTo(fernL,{opacity:0,xPercent:-30},{opacity:1,xPercent:0,duration:.35,ease:'power2.out'},.65)
  .fromTo(cB2,{xPercent:30,yPercent:30,rotation:131,opacity:0},{xPercent:0,yPercent:0,rotation:141.2,opacity:1,duration:.35,ease:'power2.out'},.7)
  .fromTo(abLF,{xPercent:-30,yPercent:-30,opacity:0},{xPercent:0,yPercent:0,opacity:1,duration:.35,ease:'power2.out'},.7).fromTo(abBL,{xPercent:-30,yPercent:30,opacity:0},{xPercent:0,yPercent:0,opacity:1,duration:.35,ease:'power2.out'},.7)
  .fromTo('.about',{opacity:0},{opacity:1,duration:.15},.65).fromTo('.about .ln>span',{yPercent:115},{yPercent:0,stagger:.05,duration:.2},.7).fromTo('.about .ab-a',{opacity:0,y:16},{opacity:1,y:0,stagger:.008,duration:.15},.76).fromTo('.about .sk li',{opacity:0,y:10},{opacity:1,y:0,stagger:.008,duration:.12},.86)
 // scene 3
  .to('.about',{y:-90,opacity:0,duration:.12},2)
  .to(abLF,{xPercent:-30,yPercent:-30,opacity:0,duration:.12,ease:'power2.in'},2).to(abBL,{xPercent:-30,yPercent:30,opacity:0,duration:.12,ease:'power2.in'},2)
  .fromTo(cB2,{xPercent:0,yPercent:0,opacity:1},{xPercent:30,yPercent:30,opacity:0,duration:.4,ease:'power2.in',immediateRender:false},3.02)
  .to([red,wild,scr],{opacity:0,duration:.35},2)
  .to({},{duration:0},2)
  .to('#projects',{opacity:1,duration:.1},2.02)
  // eye drops to the bottom, right eye is blacked out (mirror of page 2, where the left eye is covered by the text)
  .to(eyes,{scale:1,x:0,y:()=>innerWidth<=760?'18vh':'24vh',duration:.12,ease:'power2.inOut'},2).fromTo('#pcov',{opacity:0},{opacity:1,duration:.12,immediateRender:false},2).to('#pcov',{opacity:0,duration:.07},2.98)
  // flowers: corners + sides
  .fromTo(p3TL,{xPercent:-30,yPercent:-30,opacity:0},{xPercent:0,yPercent:0,opacity:1,duration:.12,ease:'power2.out',immediateRender:false},2)
  .fromTo(p3R,{xPercent:40,opacity:0},{xPercent:0,opacity:1,duration:.12,ease:'power2.out',immediateRender:false},2.02)
  .fromTo(p3BL,{xPercent:-30,yPercent:30,rotation:-14,opacity:0},{xPercent:0,yPercent:0,rotation:0,opacity:1,duration:.12,ease:'power2.out',immediateRender:false},2.04)
  .fromTo(p3TL,{xPercent:0,yPercent:0,opacity:1},{xPercent:-30,yPercent:-30,opacity:0,duration:.4,ease:'power2.in',immediateRender:false},3.02)
  .fromTo(p3R,{xPercent:0,opacity:1},{xPercent:40,opacity:0,duration:.4,ease:'power2.in',immediateRender:false},3.02)
  .fromTo(p3BL,{xPercent:0,yPercent:0,opacity:1},{xPercent:-30,yPercent:30,opacity:0,duration:.4,ease:'power2.in',immediateRender:false},3.02)
  // leaves stay on screen for the whole Projects scene (gentle drift) and only leave with it
  .to(fernTL,{y:'-18vh',duration:.9},2.1).to(leaf,{y:'0vh',duration:.9},2.1).to(mum,{x:'1.5vw',y:'-2vh',duration:.9},2.1).to(fernL,{x:'-2vw',duration:.9},2.1).to(cB2,{x:'2vw',y:'1.5vw',duration:.9},2.1)
  .to(fernTL,{xPercent:-120,yPercent:-90,duration:.5},3.02).to(fernL,{xPercent:-120,opacity:0,duration:.5,ease:'power2.in'},3.02).to(leaf,{xPercent:120,duration:.5},3.02).to(mum,{xPercent:80,yPercent:-80,opacity:0,duration:.5,ease:'power2.in'},3.02)
  .from('#pjpath path',{strokeDashoffset:1,duration:.4,ease:'power2.out'},2.1).from('#pjpath circle',{opacity:0,duration:.2},2.3)
  .from('.pj-v i',{opacity:0,y:-16,stagger:.008,duration:.08},2.04).from('.pj-vk .k,#pjcount,.pj-line',{opacity:0,duration:.08},2.06)
  .fromTo(WH,{o:0},{o:()=>Math.max(0,N-1),duration:.72,ease:'none',onUpdate:render},2.2)
 // scene 4
  .to('#projects',{opacity:0,duration:.25},3.05).set(eyes,{zIndex:4},3.05).to('#fade',{opacity:.9,duration:.3},3.05).to(P,{v:.85,duration:.4},3.05)
  .to(H,{v:1,duration:.15},3.1).to(eyes,{scale:1,y:()=>innerWidth<=760?'-41.5vh':'-24vh',duration:.4,ease:'power2.inOut'},3.1).to(BG,{blur:BGC.contactBlur,dim:BGC.contactDim,vig:BGC.contactVig,edge:.15,duration:.4},3.1)
  .to(H,{v:0,duration:.5},3.5)
  .fromTo('.contact .ln>span',{yPercent:115},{yPercent:0,stagger:.05,duration:.25},3.6).fromTo('.contact .ct-a',{opacity:0,y:16},{opacity:1,y:0,stagger:.018,duration:.15},3.6).fromTo(cL,{xPercent:-30,yPercent:-30,rotation:131,opacity:0},{xPercent:0,yPercent:0,rotation:141.2,opacity:1,duration:.5,ease:'power2.out',immediateRender:false},3.2).fromTo(cR,{xPercent:30,yPercent:-30,rotation:-131,opacity:0},{xPercent:0,yPercent:0,rotation:-141.2,opacity:1,duration:.5,ease:'power2.out',immediateRender:false},3.25)
  .fromTo(cBL,{xPercent:-30,yPercent:30,rotation:-131,opacity:0},{xPercent:0,yPercent:0,rotation:-141.2,opacity:1,duration:.5,ease:'power2.out',immediateRender:false},3.3)
  .fromTo(cBR,{xPercent:30,yPercent:30,rotation:131,opacity:0},{xPercent:0,yPercent:0,rotation:141.2,opacity:1,duration:.5,ease:'power2.out',immediateRender:false},3.35)
  .to('#water',{opacity:1,duration:.4,ease:'power1.out'},3.4);
 // ambient blink + render loop (single ticker = single rAF)
 const lenis=new Lenis({lerp:.09});lenis.on('scroll',ScrollTrigger.update);
 // Lenis-aware snap: boundaries stick when close, and Contact never rests half-revealed (empty black + water)
 {let snT=0,dir=1,lastY=scrollY;const maxS=()=>document.documentElement.scrollHeight-innerHeight;
  lenis.on('scroll',e=>{const y=e.scroll;if(Math.abs(y-lastY)>.5)dir=y>lastY?1:-1;lastY=y;clearTimeout(snT);snT=setTimeout(()=>{
   if(!window.__ready||lenis.isScrolling&&Math.abs(lenis.velocity)>.15){return}
   const m=maxS();if(m<=0)return;const v=lenis.scroll/m,t=mapT(v);let to=null;
   if(t>3.02&&t<3.9)to=dir>0?SB[4]:SB[3]; // inside the contact reveal: finish it (down) or go back to projects (up)
   else{const n=SB.reduce((a,b)=>Math.abs(b-v)<Math.abs(a-v)?b:a);if(Math.abs(n-v)<.035&&Math.abs(n-v)>.0005)to=n}
   if(to!==null)lenis.scrollTo(to*m,{duration:.6,force:true})},160)});}
gsap.ticker.lagSmoothing(0);
 window.__goProjects=()=>lenis.scrollTo((SB[2]+(SB[3]-SB[2])*.25)*(document.documentElement.scrollHeight-innerHeight),{duration:1.8});
 if(savedP>0){const goP=()=>{const m=document.documentElement.scrollHeight-innerHeight;lenis.scrollTo(savedP*m,{immediate:true,force:true});ScrollTrigger.update()};goP();requestAnimationFrame(goP);addEventListener('load',goP,{once:true})}
 const R=Math.random;
 tick=(time)=>{lenis.raf(time*1000);if(document.hidden)return;const now=performance.now();
  smx+=(mx-smx)*.05;smy+=(my-smy)*.05;
  const gap=()=>(EYES.gapMin+R()*(EYES.gapMax-EYES.gapMin))*1000,bd=EYES.closeMs+EYES.holdMs+EYES.openMs;if(now>=nextB&&H.v<.02){bs=now;if(dbl){dbl=false;nextB=now+bd+gap()}else if(R()<EYES.doubleChance){dbl=true;nextB=now+bd+120}else nextB=now+bd+gap()}
  const p=Math.max(blinkB(now),H.v*2);const key=p+'|'+BG.blur+'|'+BG.dim+'|'+BG.vig+'|'+BG.edge;if(gl&&key!==lastP){lastP=key;gl.uniform1f(uP,p);gl.uniform1f(uBL,BG.blur*1920/(eyes.offsetWidth*gsap.getProperty(eyes,'scale')));gl.uniform1f(uDM,BG.dim);gl.uniform1f(uVG,BG.vig);gl.uniform1f(uED,BG.edge);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
  paint(time);if(TT>3.15)waterPaint(WRM?6:time);figDraw(time)};gsap.ticker.add(tick);cleanup=()=>{removeEventListener('resize',onRW);removeEventListener('resize',wsz);gsap.ticker.remove(tick);lenis.destroy();ScrollTrigger.getAll().forEach(k=>k.kill());gsap.killTweensOf('*')};
 // ---------- falling figure (WebGL planes, scroll-driven) ----------
 const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,fgc=$('#fig'),fg=fgc.getContext('webgl',{premultipliedAlpha:true,alpha:true});
 let fp,FT=[],FI=[],WP=[],fU={},fX=0,fY=0,fVis=0,lastT=0,tri=0,DBG=null;const TR=Array.from({length:200},()=>({l:0,x:0,y:0,vx:0,vy:0}));
 const sm=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)},cr=(a,b,c,d,u)=>.5*(2*b+(-a+c)*u+(2*a-5*b+4*c-d)*u*u+(-a+3*b-3*c+d)*u*u*u);
 async function loadFig(){let files=[];try{files=await (await fetch('/img/fall-manifest.json')).json()}catch(e){}
  let ims=await Promise.all(files.map(load));
  if(ims.length<3){console.warn('[fall] fewer than 3 poses found — using placeholders. Add raw-assets/fall-NN-*.png and run npm run process-assets.');
   ims=[0,1,2].map(i=>{const c=document.createElement('canvas');c.width=c.height=300;const g=c.getContext('2d');g.fillStyle='#3a2a22';g.beginPath();g.ellipse(150,150,60+i*14,110,i*.4,0,7);g.fill();g.fillStyle='#8c2f2a';g.fillRect(120,70,60,14);return c})}
  FI=ims;const n=ims.length,src=FALL.poses;WP=ims.map((_,i)=>({...src[Math.min(i,src.length-1)],at:n===src.length?src[i].at:i/(n-1)}));
  fp=fg.createProgram();const sh=(t,s)=>{const x=fg.createShader(t);fg.shaderSource(x,s);fg.compileShader(x);fg.attachShader(fp,x)};
  sh(fg.VERTEX_SHADER,'attribute vec2 q;varying vec2 u;uniform vec2 c,s,r;uniform float a;void main(){u=vec2(q.x*.5+.5,.5-q.y*.5);vec2 l=vec2(q.x,-q.y)*s*.5;l=vec2(l.x*cos(a)-l.y*sin(a),l.x*sin(a)+l.y*cos(a));vec2 w=c+l;gl_Position=vec4(w.x/r.x*2.-1.,1.-w.y/r.y*2.,0,1);}');
  sh(fg.FRAGMENT_SHADER,'precision mediump float;varying vec2 u;uniform sampler2D T;uniform float b,o;uniform vec2 px;void main(){vec4 s=vec4(0.);float w=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){float k=(i==0&&j==0)?2.:1.;s+=texture2D(T,u+vec2(float(i),float(j))*px*b)*k;w+=k;}gl_FragColor=s/w*o;}');
  fg.linkProgram(fp);fg.useProgram(fp);['c','s','r','a','b','o','px'].forEach(k=>fU[k]=fg.getUniformLocation(fp,k));
  fg.bindBuffer(fg.ARRAY_BUFFER,fg.createBuffer());fg.bufferData(fg.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),fg.STATIC_DRAW);
  const q=fg.getAttribLocation(fp,'q');fg.enableVertexAttribArray(q);fg.vertexAttribPointer(q,2,fg.FLOAT,false,0,0);
  fg.pixelStorei(fg.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);fg.enable(fg.BLEND);fg.blendFunc(fg.ONE,fg.ONE_MINUS_SRC_ALPHA);
  FT=ims.map(im=>{const t=fg.createTexture();fg.bindTexture(fg.TEXTURE_2D,t);fg.texImage2D(fg.TEXTURE_2D,0,fg.RGBA,fg.RGBA,fg.UNSIGNED_BYTE,im);
   [[fg.TEXTURE_MIN_FILTER,fg.LINEAR],[fg.TEXTURE_MAG_FILTER,fg.LINEAR],[fg.TEXTURE_WRAP_S,fg.CLAMP_TO_EDGE],[fg.TEXTURE_WRAP_T,fg.CLAMP_TO_EDGE]].forEach(([k,v])=>fg.texParameteri(fg.TEXTURE_2D,k,v));return t});
  if(new URLSearchParams(location.search).get('debug')==='1'){DBG=document.createElement('div');DBG.id='dbg';document.body.appendChild(DBG);
   const r=document.createElement('input');r.type='range';r.min=0;r.max=1;r.step=.001;r.style.width='260px';r.oninput=()=>lenis.scrollTo(r.value*(document.documentElement.scrollHeight-innerHeight),{immediate:true});DBG.before(r);r.style.cssText+=';position:fixed;left:8px;top:150px;z-index:99';}}
 if(FALL.enabled)(window.requestIdleCallback||setTimeout)(loadFig,300); // preload during hero idle time
 function burst(x,y,u,col){if(u<=0||u>=1)return;const k=innerWidth/1440+.3;for(let i=0;i<28;i++){const an=i*2.399,r=(40+(i%7)*18)*sm(u)*k;cx.globalAlpha=Math.sin(u*Math.PI)*.6;cx.fillStyle=col;cx.fillRect(x+Math.cos(an)*r,y+Math.sin(an)*r*.7-u*20,2+i%3,2+i%3)}}
 function figDraw(time){const dt=Math.min(.05,time-lastT);lastT=time;if(!fp||document.hidden)return;const t=TT,w=cw,h=ch;
  if(fgc.width!==Math.round(w*dpr)){fgc.width=Math.round(w*dpr);fgc.height=Math.round(h*dpr)}
  fg.viewport(0,0,fgc.width,fgc.height);fg.clearColor(0,0,0,0);fg.clear(fg.COLOR_BUFFER_BIT);
  const n=WP.length,f=Math.min(1,Math.max(0,(t-FALL.t0)/(FALL.t1-FALL.t0)));let i=0;while(i<n-2&&f>=WP[i+1].at)i++;
  const l=Math.min(1,Math.max(0,(f-WP[i].at)/(WP[i+1].at-WP[i].at))),a=sm((l-.5+FALL.fade/2)/FALL.fade);
  const g=j=>WP[Math.min(n-1,Math.max(0,j))],P=k=>cr(g(i-1)[k],g(i)[k],g(i+1)[k],g(i+2)[k],l);
  const proj=sm((t-2.05)/.2)-sm((t-3.1)/.3),land=sm((t-3.5)/.5),ap=sm(t/.6);
  let x=P('x')+FALL.sway*Math.sin(t*1.7+1),y=.5+.06*Math.sin(t*2.3)+(FALL.landY-.5)*land,sc=P('scale')*(.3+.7*ap)*(1-(1-FALL.projScale)*proj),
   rot=(P('rotationDeg')+FALL.tumbleDeg*Math.sin(t*2.1))*Math.PI/180,bl=P('blur')+FALL.projBlur*proj+(1-ap)*2,op=Math.max(0,Math.min(1,P('opacity')))*ap*(1-FALL.projDim*proj),ia=1-a,ib=a,ii=i;
  if(RM){ii=n-1;ia=1;ib=0;x=.5;y=FALL.landY;sc=WP[n-1].scale;rot=0;bl=0;op=sm((t-3.6)/.3)}
  fX=x*w;fY=y*h;fVis=op;const ref=Math.max(...FI.map(m=>m.height)),K=FALL.heightFrac*h/ref;
  const dr=(k,al)=>{if(al<.003||op<.003)return;const im=FI[k];fg.bindTexture(fg.TEXTURE_2D,FT[k]);fg.uniform2f(fU.c,fX,fY);fg.uniform2f(fU.s,im.width*K*sc,im.height*K*sc);fg.uniform2f(fU.r,w,h);fg.uniform1f(fU.a,rot);
   fg.uniform1f(fU.b,Math.max(.7,bl*im.width/(im.width*K*sc)));fg.uniform1f(fU.o,al*op);fg.uniform2f(fU.px,1/im.width,1/im.height);fg.drawArrays(fg.TRIANGLE_STRIP,0,4)};
  dr(ii,ia);if(ib>0)dr(ii+1,ib); // only two poses are ever drawn
  // dust burst out of the eyes' centre, landing puff, and trail specks (<=200 pooled)
  if(!RM){burst(w/2,h/2,t/.8,'#d9bf8f');burst(w/2,fY+K*FI[0].height*sc*.45,(t-3.7)/.3,'#d9bf8f');
   const sp=Math.abs(lenis.velocity||0);if(op>.1&&sp>.3&&t<3.9)for(let k=0;k<Math.min(3,1+(sp/3|0));k++){const p=TR[tri++%200];p.l=1;p.x=fX+(Math.random()-.5)*130*sc;p.y=fY+(Math.random()-.3)*120*sc;p.vx=(Math.random()-.5)*20;p.vy=-(20+Math.random()*40)}
   cx.fillStyle='#d9bf8f';for(let k=0;k<200;k++){const p=TR[k];if(p.l<=0)continue;p.l-=dt*.7;p.x+=p.vx*dt;p.y+=p.vy*dt;cx.globalAlpha=Math.max(0,p.l)*.5;cx.fillStyle=k%3?'#d9bf8f':'#8c2f2a';cx.fillRect(p.x,p.y,2,2)}}
  if(DBG)DBG.textContent=`t=${t.toFixed(2)} (progress ${(t/4).toFixed(3)})  fall f=${f.toFixed(3)}\npose ${ii+1}${ib>0?' → '+(ii+2):''}  mix=${ib.toFixed(2)}\nx=${x.toFixed(2)} y=${y.toFixed(2)} scale=${sc.toFixed(2)} blur=${bl.toFixed(1)}\nwaypoints: `+WP.map(q=>q.file+'@'+q.at.toFixed(2)).join(' ')+'\nbg blur '+BG.blur.toFixed(2)+' dim '+BG.dim.toFixed(2)+'\n\n\n'}
 // streaks: world rushes upward past the figure at different speeds (scrubbed)
 {const SR=mul(5);for(let i=0;i<0;i++){const e=document.createElement('div');e.className='L';e.style.cssText=`left:${(SR()*100).toFixed(1)}vw;top:0;width:1px;height:${(18+SR()*26).toFixed(0)}vh;background:linear-gradient(transparent,rgba(217,191,143,.5),transparent);opacity:0`;LY.appendChild(e);
  const d=180+SR()*160;T.fromTo(e,{y:'120vh'},{y:`${-d}vh`,duration:3.3,ease:'none'},.3).to(e,{opacity:.55,duration:.4},.4).to(e,{opacity:0,duration:.4},3.3)}}
 // interactions
 const mg=$('#mg'),mxq=gsap.quickTo(mg,'x',{duration:.4,ease:'power3'}),myq=gsap.quickTo(mg,'y',{duration:.4,ease:'power3'});
 mg.addEventListener('pointermove',e=>{const r=mg.getBoundingClientRect();mxq((e.clientX-r.left-r.width/2)*.35);myq((e.clientY-r.top-r.height/2)*.5)});mg.addEventListener('pointerleave',()=>{mxq(0);myq(0)});
 mg.addEventListener('click',()=>{bs=performance.now()});
 $('#cf').addEventListener('submit',async e=>{e.preventDefault();const f=e.target,st=$('#cfs'),bs2=f.querySelectorAll('button');const d=Object.fromEntries(new FormData(f));st.textContent='Sending...';bs2.forEach(x=>x.disabled=true);try{const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});if(!r.ok)throw new Error((await r.json().catch(()=>({}))).error||'Failed');st.textContent='Thanks! Your message was sent.';f.reset()}catch(err){st.textContent='Could not send. Please email '+C.contact.email}bs2.forEach(x=>x.disabled=false)});
 toTop();lenis.scrollTo(0,{immediate:true,force:true});ScrollTrigger.clearScrollMemory&&ScrollTrigger.clearScrollMemory();ScrollTrigger.update();
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))); // eyes, petals and leaves have drawn at least once
 window.__ready=1;hideLoader();
}).catch(e=>{console.error('[init]',e);hideLoader()});
  return ()=>{removeEventListener('pagehide',toTop);removeEventListener('beforeunload',toTop);cleanup&&cleanup()}
 },[])
 return (<>
  <div id="loader">
   <svg width="0" height="0" style={{position:'absolute'}} aria-hidden="true"><filter id="inkf" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".011" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="90"/></filter></svg>
   <div className="ld-ink"><div className="blob" style={{left:'50%',top:'50%'}}></div><div className="blob" style={{left:'28%',top:'62%'}}></div><div className="blob" style={{left:'72%',top:'38%'}}></div></div>
   <div className="ld-txt"><div className="ld-nm"><span>{CONTENT.hero.name}</span></div><div className="ld-rl"><span>{CONTENT.hero.role}</span></div></div>
   <div className="ld-ui"><div id="ldpct">0%</div><div id="ldline" className="ld-line"></div></div></div>
  <div id="scroll"></div>
  <div id="stage">
   <canvas id="petals"></canvas>
   <div id="eyes"><div id="tilt"><canvas id="ec" width={1920} height={578}></canvas><div className="frame"></div></div></div><div id="pcov"></div>
   <div id="layers"></div><div id="fade"></div><div id="layers2"></div><canvas id="fig"></canvas><canvas id="water"></canvas>
   <div className="hero"><div className="nm"></div><div className="rl"></div></div>
   <div id="projects"><svg id="pjpath" aria-hidden="true"></svg><div id="pjtrack" className="pj-track"></div><div className="pj-vk"><span className="k">SELECTED WORK</span><div className="pj-v" id="pjv">{'PROJECTS'.split('').map((c,i)=><i key={i}>{c}</i>)}</div><p id="pjcount"></p><span className="pj-line"><b id="pjbar"></b></span></div></div>
   <div id="layers3"></div>
   <div className="ui"><div className="about"></div><div className="contact"></div></div>
   <div id="sl"></div>
  </div>
  <div id="vig"></div><div id="grain"></div>
 </>)
}