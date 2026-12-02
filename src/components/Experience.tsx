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
const IMG={eyeO:'/img/eyeO.jpg?v=3',eyeM:'/img/eyeM.jpg?v=3',eyeC:'/img/eyeC.jpg?v=3',fern:'/img/fern.jpg',fern2:'/img/fern2.png',leaf:'/img/hero-leaf.webp',mum:'/img/mum.jpg',red:'/img/red.jpg',wild:'/img/wild.jpg',sheet:'/img/sheet.jpg',bud:'/img/bud.jpg',bloom:'/img/bloom.jpg',scratch:'/img/scratch.jpg',parch:'/img/parch.jpg',heroLeaf:'/img/hero-leaf.webp',heroFern:'/img/fern2.png',box:'/img/box.webp',bird:'/img/bird.webp',parch:'/img/parch.jpg',ism:'/img/ismain.png'};
const $=s=>document.querySelector(s),C=CONTENT;
// always open on page 1: no browser scroll restoration after reload
try{history.scrollRestoration='manual'}catch(e){}
const toTop=()=>scrollTo(0,0);toTop();addEventListener('pagehide',toTop);addEventListener('beforeunload',toTop);
gsap.registerPlugin(ScrollTrigger);if(UI.showText)document.body.classList.add('ui-on');
const mul=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// ---------- loader fx (starts instantly): flapping bird, drifting feathers, petals cut from the sheet ----------
const LD=$('#loader'),LB=$('#ldbar'),LP=$('#ldpct'),LFX=$('#ldfx'),LC=$('#ldpetals'),LRM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const sheetP=load(IMG.sheet);let ldAlive=1,ldRaf=0,ldHid=0;
const ldFeather=(x,y)=>{if(!LFX)return;const f=document.createElement('span');f.className='ld-feather';f.style.cssText=`left:${x}px;top:${y}px`;LFX.appendChild(f);
 const dx=(Math.random()-.5)*90,dy=60+Math.random()*90,r0=Math.random()*360;
 f.animate([{transform:`translate(-50%,-50%) rotate(${r0}deg) scale(${.7+Math.random()*.6})`,opacity:.75},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) rotate(${r0+(Math.random()-.5)*220}deg) scale(.8)`,opacity:0}],{duration:1500+Math.random()*700,easing:'cubic-bezier(.3,.6,.4,1)'}).onfinish=()=>f.remove()};
const ldRing=(x,y,size)=>{if(!LFX)return;const r=document.createElement('span');r.className='ld-ring';r.style.cssText=`left:${x}px;top:${y}px;width:${size}px;height:${size}px`;LFX.appendChild(r);
 r.animate([{transform:'translate(-50%,-50%) scale(.3)',opacity:.55},{transform:'translate(-50%,-50%) scale(2.4)',opacity:0}],{duration:900,easing:'cubic-bezier(.2,.7,.2,1)'}).onfinish=()=>r.remove()};
const ldPos=()=>{const b=$('#ldbird');if(!b)return null;const r=b.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,w:r.width}};
const ldFt=LRM?0:setInterval(()=>{const q=ldPos();if(q&&!document.hidden)ldFeather(q.x+(Math.random()-.5)*q.w*.4,q.y+q.w*.1)},460);
const ldBurst=()=>{const q=ldPos();if(!q||LRM)return;ldRing(q.x,q.y,q.w*1.4);for(let k=0;k<8;k++)setTimeout(()=>ldFeather(q.x,q.y),k*60)};
const ldFit=()=>{if(!LC)return;const d=Math.min(devicePixelRatio||1,1.5);LC.width=innerWidth*d;LC.height=innerHeight*d;LC._d=d};ldFit();addEventListener('resize',ldFit);
sheetP.then(sh=>{const lc=LC&&LC.getContext('2d');if(!sh||!lc||!ldAlive)return;
 const w=sh.width/3,h=sh.height/4,spr=[];
 for(let r=0;r<4;r++)for(let c=0;c<3;c++){const o=document.createElement('canvas');o.width=72;o.height=Math.round(72*h/w);o.getContext('2d').drawImage(sh,c*w,r*h,w,h,0,0,o.width,o.height);spr.push(o)}
 const R=mul(7),P=[];for(let i=0;i<34;i++)P.push({x:R(),y:R(),s:.5+R()*.9,z:R(),k:i%12,vy:.03+R()*.06,f:.4+R()*.7,ph:R()*6.3,am:.015+R()*.04,r0:R()*6.3,vr:(R()-.5)*1.2});
 let lt=performance.now(),T=0;
 const draw=(dt)=>{const d=LC._d,W=LC.width/d,H=LC.height/d,k=Math.min(1.2,W/900+.3);lc.setTransform(d,0,0,d,0,0);lc.clearRect(0,0,W,H);lc.globalCompositeOperation='lighter';
  for(const p of P){if(!LRM){p.y+=p.vy*dt*(.5+p.z);if(p.y>1.06)p.y=-.06}
   const sz=(20+p.s*26)*(.6+.5*p.z)*k,sp=spr[p.k];lc.save();lc.globalAlpha=.25+p.z*.5;lc.translate((p.x+Math.sin(T*p.f+p.ph)*p.am)*W,p.y*H);lc.rotate(p.r0+T*p.vr);lc.drawImage(sp,-sz/2,-sz*sp.height/sp.width/2,sz,sz*sp.height/sp.width);lc.restore()}};
 const loop=t=>{if(!ldAlive)return;ldRaf=requestAnimationFrame(loop);const dt=Math.min(.05,(t-lt)/1000);lt=t;T+=dt;draw(dt)};
 if(LRM)draw(0);else ldRaf=requestAnimationFrame(loop)});
// ---------- layers ----------
const LY=$('#layers'),L2=$('#layers2');LY.innerHTML='';L2.innerHTML='';
function L(k,css,d=0,cls='',host=LY){const e=document.createElement('div');e.className='L '+cls;e.style.cssText=css;e.innerHTML=`<img class="px" data-d="${d}" src="${IMG[k]}" alt="">`;host.appendChild(e);return e}
const bigMum=L('mum','left:50%;top:50%;height:110vh;margin:-55vh 0 0 -55vh;opacity:0');
const fernTL=L('fern2','left:0;top:0;height:82vh',8),fernL=L('fern','left:-1vw;top:29vh;height:71vh',6),fernBR=L('fern','right:-3vw;bottom:0;height:100vh',10),
 leaf=L('leaf','right:-5vw;top:4vh;height:86vh',7),mum=L('mum','left:calc(90.6vw - 19vh);top:calc(21.3vh - 19vh);height:38vh',9),red=L('red','right:-8vw;top:-14vh;height:48vh',9),
 wild=L('wild','left:20vw;bottom:-10vh;height:56vh',8),scr=L('scratch','inset:0;opacity:.2','0'*0,'c');
gsap.set(fernBR,{rotation:180});gsap.set(mum,{rotation:-135});
// landing leaves: container = scroll exit, .in = load intro + idle sway, img = mouse parallax
function HL(k,cls,d){const e=document.createElement('div');e.className='L hl '+cls;e.innerHTML=`<div class="in"><img class="px" data-d="${d}" src="${IMG[k]}" alt=""></div>`;LY.appendChild(e);return e}
const hLeaf=HL('heroLeaf','hl-leaf',12),hFern=HL('heroFern','hl-fern',16),hIn=[hLeaf.querySelector('.in'),hFern.querySelector('.in')];
gsap.set(hFern.querySelector('img'),{scaleY:-1}); // fern2 hangs from the top-left; flip it so it rises from the bottom-left corner
gsap.set(hIn,{opacity:0});gsap.set(hIn[0],{transformOrigin:'100% 0%'});gsap.set(hIn[1],{transformOrigin:'0% 100%'});
const bud=L('bud','left:0;top:50%;width:100vw;margin-top:-28.1vw;opacity:0',0,'w',L2),bloom=L('bloom','left:0;top:50%;width:100vw;margin-top:-28.1vw;opacity:0',0,'w',L2),
 cL=L('bud','left:-13.08vw;top:-3.96vw;width:37.36vw;opacity:0',0,'w',L2),cR=L('bud','right:-12.11vw;bottom:-4.88vw;width:37.36vw;opacity:0',0,'w',L2); // corner clusters = the whole bud.jpg scaled/rotated so they land exactly where the mockup shows them (TL rot 141.2deg, BR rot -49.7deg)
gsap.set(cL,{rotation:141.2});gsap.set(cR,{rotation:-49.7});
[leaf,wild,scr,fernTL,fernBR,red].forEach(e=>e.style.display='none'); // keep landing sparse
// ---- scene 3 (projects): bloom clusters top/bottom, wildflower left, chrysanthemum right, 10 parchment boxes (5 left / 5 right) ----
const b3T=L('bloom','left:50%;top:calc(18.5vh - 31vw);width:55vw;margin-left:-27.5vw',0,'w flip'),b3B=L('bloom','left:50%;top:78.7vh;width:55vw;margin-left:-27.5vw',0,'w'),
 w3=L('wild','left:-6.4vw;top:34vh;height:34vh',0,''),r3=L('red','left:86vw;top:33vh;height:40vh',0,'');
gsap.set(w3,{rotation:90});
const BX=[[8.85,.7],[17.2,25.2],[25.6,50],[17.2,74.5],[8.85,102.3],[91.6,-.9],[82.7,25.2],[75.4,50],[82.7,74.5],[91.6,100.7]]; // box centres (vw,vh): left column then right column
const RB=mul(23),boxes=BX.map(([x,y])=>L('box',`left:calc(${x}vw - 6.95vw);top:calc(${y}vh - 6.19vw);width:13.9vw`,0,'w bx'));
[b3T,b3B,w3,r3,...boxes].forEach(e=>gsap.set(e,{opacity:0}));
// ---------- content DOM ----------
const ln=t=>`<span class="ln"><span>${t}</span></span>`;
$('.about').innerHTML=`${ln(`<p class="role">${C.role}</p>`)}<h2 class="ln"><span>${C.headline}</span></h2>
<svg class="ul" viewBox="0 0 400 20"><path pathLength="1" d="M2 12C80 2 160 20 260 8S380 6 398 11"/></svg>
<div class="bio">${C.bio.map(ln).join('')}</div><ul class="tags">${C.skills.map(s=>`<li>${s}</li>`).join('')}</ul><div class="seal">${C.initials}</div>`;
const tr=$('.track');
tr.innerHTML=C.projects.map((p,i)=>`<article class="card"><div class="num">0${i+1}</div><h3>${p.title}</h3><p class="tg">${p.tags}</p><div class="pic" style="background-image:url(${IMG[p.img]})"></div><a href="${p.link}">View project →</a></article>`).join('<i class="brush"></i>');
$('.contact').innerHTML=`<h2>${C.contact.headline.map(ln).join('')}</h2><div class="row"><span class="email">${C.contact.email}</span><button id="cp">Copy</button></div>
<div class="row">${C.contact.socials.map(s=>`<a href="${s.href}">${s.label}</a>`).join('')}</div><div class="row"><a class="btn" id="mg" href="mailto:${C.contact.email}">${C.contact.cta}</a></div>
<button class="eyeicon" aria-label="Back to top"><svg width="20" height="12" viewBox="0 0 20 12" fill="none" stroke="currentColor"><path d="M1 6C4 1 16 1 19 6 16 11 4 11 1 6Z"/><circle cx="10" cy="6" r="2.3"/></svg></button>`;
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
const SPR=[],PCS=[],DUST=[],BOK=[];let mx=0,my=0,smx=0,smy=0;
function initPetals(sheet){const w=sheet.width/3,h=sheet.height/4;
 for(let r=0;r<4;r++)for(let c=0;c<3;c++){const o=document.createElement('canvas');o.width=96;o.height=Math.round(96*h/w);o.getContext('2d').drawImage(sheet,c*w,r*h,w,h,0,0,o.width,o.height);SPR.push(o)}
 const R=mul(11);for(let n=0;n<4000&&PCS.length<130;n++){const s=.45+R()*.8,z=R(),x=R()*1600,y=R()*1140-120,rad=s*20;
  if(PCS.some(q=>Math.hypot(q.x-x,q.y-y)<(q.r+rad)*.95))continue;
  PCS.push({x,y,r:rad,s,z,k:PCS.length%12,vy:16+z*38,f:.4+R()*.6,ph:R()*6.3,am:14+R()*30,r0:R()*6.3,vr:(R()-.5)*.9})}
 for(let i=0;i<10;i++){const top=i%2===0;BOK.push({x:R()*1600,y:top?20+R()*150:730+R()*150,r:110+R()*190,a:.17+R()*.15,v:6+R()*14,f:.1+R()*.15,ph:R()*6.3,f2:.08+R()*.1})}
 for(let i=0;i<36;i++)DUST.push({x:R()*1600,y:R()*900,v:4+R()*9,a:.2+R()*.5,s:.6+R()*1.4})}
function paint(t){cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,cw,ch);cx.globalCompositeOperation='lighter';const k=cw/1600;
 for(const o of BOK){const x=(o.x+Math.sin(t*o.f+o.ph)*90)*k,y=(o.y+Math.sin(t*o.f2+o.ph)*o.v*3)*ch/900,r=o.r*k,g=cx.createRadialGradient(x,y,0,x,y,r),al=o.a*(.55+.45*Math.sin(t*.45+o.ph));g.addColorStop(0,'rgba(236,206,150,'+al+')');g.addColorStop(.5,'rgba(217,170,110,'+al*.4+')');g.addColorStop(1,'rgba(217,160,100,0)');cx.globalAlpha=1;cx.fillStyle=g;cx.fillRect(x-r,y-r,r*2,r*2)}
 for(const d of DUST){cx.globalAlpha=d.a*(.6+.4*Math.sin(t+d.x));cx.fillStyle='#d9bf8f';const x=((d.x+t*d.v*.3)%1600)*k,y=((d.y-t*d.v)%900+900)%900*ch/900;cx.fillRect(x,y,d.s,d.s)}
 for(const p of PCS){const sz=p.s*30*k*(.55+p.z*.6),y=((((p.y+120+p.vy*t*.6)%1140)+1140)%1140)-120,x=p.x+Math.sin(t*p.f+p.ph)*p.am+smx*p.z*30;
  cx.save();cx.globalAlpha=.8*(.35+p.z*.55);cx.translate(x*k,y*ch/900);cx.rotate(p.r0+t*p.vr);const s=SPR[p.k];cx.drawImage(s,-sz/2,-sz*s.height/s.width/2,sz,sz*s.height/s.width);cx.restore()}}
// ---------- main ----------
// ---------- loader: covers the page until the key images + font are ready, then fades out and the intro starts ----------
const stageImgs=[...document.querySelectorAll('#stage img')],LV={v:0},ldT0=performance.now();let ldDone=0;
const EYE=[IMG.eyeO,IMG.eyeC,IMG.eyeM,IMG.sheet],WARM=[...new Set(Object.values(IMG))].filter(u=>!EYE.includes(u)),
 FONTS=['700 1em "Cinzel Decorative"','600 1em "Cormorant Garamond"','400 1em "IBM Plex Mono"'],ldTotal=EYE.length+WARM.length+FONTS.length;
const ldUpd=()=>gsap.to(LV,{v:ldDone/ldTotal,duration:.5,ease:'power1.out',overwrite:true,onUpdate:()=>{if(LB)LB.style.transform='scaleX('+LV.v+')';if(LP)LP.textContent=Math.round(LV.v*100)+'%'}});
const ldTick=x=>{ldDone++;ldUpd();return x},trackP=p=>p.then(ldTick,()=>ldTick(null));
const warm=u=>load(u).then(im=>im&&im.decode?im.decode().catch(()=>{}):0); // fetch + decode now, so nothing decodes (and stutters) after landing
const fontP=f=>Promise.race([document.fonts?document.fonts.load(f).catch(()=>{}):Promise.resolve(),new Promise(z=>setTimeout(z,4000))]);
const imgsReady=Promise.all(stageImgs.map(im=>(im.complete?Promise.resolve():new Promise(r=>{im.onload=im.onerror=r})).then(()=>im.decode?im.decode().catch(()=>{}):0)));
const hideLoader=()=>{if(ldHid||!LD||!LD.isConnected)return;ldHid=1;gsap.killTweensOf(LV);if(LB)LB.style.transform='scaleX(1)';if(LP)LP.textContent='100%';document.body.classList.add('loaded');
 clearInterval(ldFt);ldBurst();const wr=$('#ldwrap');if(wr&&!LRM)wr.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:'translate(34vw,-46vh) scale(1.35)',opacity:0}],{duration:1000,easing:'cubic-bezier(.55,0,.75,.35)',fill:'forwards'});
 gsap.to(LD,{opacity:0,duration:.8,ease:'power2.inOut',delay:LRM?.2:.55,onComplete:()=>{ldAlive=0;cancelAnimationFrame(ldRaf);removeEventListener('resize',ldFit);LD.remove()}})};
setTimeout(hideLoader,25000); // safety net: a failed asset can never keep the loader up forever
Promise.all([trackP(load(IMG.eyeO)),trackP(load(IMG.eyeC)),trackP(sheetP),trackP(load(IMG.eyeM)),...WARM.map(u=>trackP(warm(u))),...FONTS.map(f=>trackP(fontP(f))),imgsReady]).then(async r=>{await new Promise(z=>setTimeout(z,Math.max(0,1100-(performance.now()-ldT0))));return r}).then(async([a,b,sh,mm])=>{
 try{if(a&&b&&mm)initGL(a,mm,b)}catch(e){console.error('[eyes] WebGL init failed',e);gl=null}
 try{if(sh)initPetals(sh)}catch(e){console.error('[petals] init failed',e)}
 const eyes=$('#eyes'),tilt=$('#tilt'),W=()=>innerWidth,Hh=()=>innerHeight;
 gsap.set(eyes,{xPercent:-50,yPercent:-50,transformOrigin:'50% 50%'});gsap.set(tilt,{transformPerspective:900});
 // ---- landing intro: name / role letters rise in, leaves grow in from their corners, then sway forever ----
 const chars=t=>[...t].map(c=>`<span class="ch">${c===' '?'&nbsp;':c}</span>`).join('');
 $('.hero .nm').innerHTML=`<span class="msk">${chars(C.hero.name)}</span>`;$('.hero .rl').innerHTML=`<span class="msk">${chars(C.hero.role)}</span>`;
 const RMo=matchMedia('(prefers-reduced-motion: reduce)').matches;
 // idle in/out sway of the scene-2 foliage (inner img, so it never fights the scroll timeline)
 if(!RMo){gsap.to(fernL.querySelector('img'),{rotation:2.4,transformOrigin:'0% 50%',duration:4.6,yoyo:true,repeat:-1,ease:'sine.inOut'});gsap.to(cL.querySelector('img'),{rotation:2,x:'.5vw',y:'.4vw',duration:4.8,yoyo:true,repeat:-1,ease:'sine.inOut'});gsap.to(cR.querySelector('img'),{rotation:-2,x:'-.5vw',y:'-.4vw',duration:5.3,yoyo:true,repeat:-1,ease:'sine.inOut'});gsap.to(mum.querySelector('img'),{rotation:5,transformOrigin:'50% 50%',duration:5.2,yoyo:true,repeat:-1,ease:'sine.inOut'})}
 // name flies in from the left window edge, role from the right; afterwards every letter floats up and down in a slow wave
 gsap.from('.hero .nm .ch',{x:'-70vw',opacity:0,stagger:.07,duration:1.5,ease:'power3.out',delay:.35});
 gsap.from('.hero .rl .ch',{x:'70vw',opacity:0,stagger:.05,duration:1.5,ease:'power3.out',delay:.8});
 if(!RMo){gsap.to('.hero .nm .ch',{y:'-.7vw',duration:1.9,ease:'sine.inOut',yoyo:true,repeat:-1,stagger:.18,delay:2.3});gsap.to('.hero .rl .ch',{y:'.7vw',duration:2.1,ease:'sine.inOut',yoyo:true,repeat:-1,stagger:.14,delay:3})}
 gsap.fromTo(hIn[0],{xPercent:55,yPercent:-45,rotation:16,scale:.7,opacity:0},{xPercent:0,yPercent:0,rotation:0,scale:1,opacity:1,duration:1.8,ease:'power3.out',delay:.5,onComplete:()=>{if(!RMo)gsap.to(hIn[0],{rotation:3,x:'-.8vw',y:'.7vh',duration:3.6,yoyo:true,repeat:-1,ease:'sine.inOut'})}});
 gsap.fromTo(hIn[1],{xPercent:-55,yPercent:45,rotation:-16,scale:.7,opacity:0},{xPercent:0,yPercent:0,rotation:0,scale:1,opacity:1,duration:1.8,ease:'power3.out',delay:.7,onComplete:()=>{if(!RMo)gsap.to(hIn[1],{rotation:-3,x:'.8vw',y:'-.7vh',duration:4.1,yoyo:true,repeat:-1,ease:'sine.inOut'})}});
 gsap.to(bigMum.querySelector('img'),{rotation:360,duration:140,repeat:-1,ease:'none'});
 gsap.to('#sl',{scaleY:.35,opacity:.4,duration:1.4,yoyo:true,repeat:-1,ease:'sine.inOut'});
 // mouse
 const qs=[...document.querySelectorAll('.px')].filter(e=>+e.dataset.d).map(e=>({d:+e.dataset.d,x:gsap.quickTo(e,'x',{duration:1.2}),y:gsap.quickTo(e,'y',{duration:1.2})}));
 const rX=gsap.quickTo(tilt,'rotationX',{duration:.8}),rY=gsap.quickTo(tilt,'rotationY',{duration:.8}),sX=gsap.quickTo(tilt,'x',{duration:.9}),sY=gsap.quickTo(tilt,'y',{duration:.9});
 addEventListener('pointermove',e=>{mx=e.clientX/W()*2-1;my=e.clientY/Hh()*2-1;qs.forEach(q=>{q.x(-mx*q.d);q.y(-my*q.d)})});
 // timeline: 0..4, scene n animates in [n-1,n]
 // scroll length per scene (weights): scene 1, scene 2 (short), scene 3 (long), scene 4. Progress is mapped piecewise onto timeline time 0..4
 const SW=[1,.5,1.5,1],SS=SW.reduce((x,y)=>x+y,0),SB=[0];SW.forEach((w,i)=>SB.push(SB[i]+w/SS));
 const mapT=p=>{for(let i=0;i<4;i++)if(p<=SB[i+1]||i===3)return i+Math.min(1,Math.max(0,(p-SB[i])/(SB[i+1]-SB[i])));return 4};
 const T=gsap.timeline({defaults:{ease:'none'},paused:true});
 ScrollTrigger.create({trigger:'#scroll',start:'top top',end:'bottom bottom',invalidateOnRefresh:true,
  snap:{snapTo:v=>{const n=SB.reduce((x,y)=>Math.abs(y-v)<Math.abs(x-v)?y:x);return Math.abs(n-v)<.035?n:v},duration:{min:.25,max:.6},delay:.12,ease:'power2.inOut'},
  onUpdate:s=>{const t=mapT(s.progress);T.time(t);PR.v=t/4;TT=t;document.body.dataset.s=t>3.6?4:(t>2.5&&t<3.1)?3:t>1.5&&t<2.1?2:t<1?0:1}});
 ScrollTrigger.addEventListener('refreshInit',()=>T.invalidate());
 T.to({},{duration:4},0);
 // scene 1
 T.to(hLeaf,{xPercent:80,yPercent:-60,rotation:14,opacity:0,duration:.55,ease:'power2.in'},0).to(hFern,{xPercent:-80,yPercent:60,rotation:-14,opacity:0,duration:.55,ease:'power2.in'},0)
  .to('.hero .nm',{xPercent:-130,opacity:0,duration:.45,ease:'power2.in'},0).to('.hero .rl',{xPercent:130,opacity:0,duration:.45,ease:'power2.in'},.05)
  .to('#sl',{opacity:0,duration:.12},0).to(eyes,{scale:()=>BGC.bgMode==='cover'?Math.max(BGC.bgScale,Hh()/eyes.offsetHeight):BGC.bgScale,duration:.6,ease:'power1.inOut'},0).to(BG,{blur:BGC.bgBlur,dim:BGC.bgDim,vig:.45,edge:.03,duration:.6},0)
  .from(fernTL,{xPercent:-60,yPercent:-40,opacity:0,duration:.8,ease:'power2.out'},.05).from(fernBR,{xPercent:70,yPercent:50,opacity:0,duration:.9,ease:'power2.out'},.1)
  .from(fernL,{xPercent:-80,opacity:0,duration:.7,ease:'power2.out'},.2).from(leaf,{xPercent:60,duration:.7,ease:'power2.out'},.25)
  .from(mum,{xPercent:70,yPercent:-70,scale:.6,rotation:-50,opacity:0,transformOrigin:'50% 50%',duration:.8,ease:'power2.out'},.3).from(red,{scale:0,rotation:40,opacity:0,transformOrigin:'50% 70%',duration:.5,ease:'back.out(1.4)'},.55)
  .from(wild,{scale:0,opacity:0,transformOrigin:'50% 100%',duration:.4},.65)
  .from(scr,{clipPath:'inset(0 0 100% 0)',duration:.35},.65).to(P,{v:1,duration:.5},.25)
 // scene 2
  .to({},{duration:0},1)
  .to(fernTL,{x:'-5vw',y:'-14vh',duration:1},1).to(fernL,{x:'-3vw',y:'-3vh',duration:1},1).to(fernBR,{x:'6vw',y:'-18vh',duration:1},1).to(leaf,{x:'9vw',y:'-12vh',duration:1},1).to(mum,{y:'-3vh',duration:1},1)
  .from('.about .ln>span',{yPercent:115,stagger:.05,duration:.22},1.3).from('.about .ul path',{strokeDasharray:1,strokeDashoffset:1,duration:.3},1.6).from('.about .tags li',{opacity:0,y:10,stagger:.04,duration:.15},1.7).from('.seal',{scale:0,rotation:-90,duration:.25},1.8)
 // scene 3
  .to('.about',{y:-90,opacity:0,duration:.3},2)
  .to(fernTL,{xPercent:-120,yPercent:-90,duration:.5},2).to(fernL,{xPercent:-120,opacity:0,duration:.5,ease:'power2.in'},2).to(fernBR,{xPercent:120,yPercent:90,duration:.5},2).to(leaf,{xPercent:120,duration:.5},2)
  .to([red,wild,scr],{opacity:0,duration:.35},2).to(mum,{xPercent:80,yPercent:-80,opacity:0,duration:.5,ease:'power2.in'},2)
  .to({},{duration:0},2)
  .to(bigMum,{opacity:.16,duration:.3},2.2).to('.cards',{opacity:1,duration:.2},2.1)
  .fromTo(tr,{x:()=>W()*1.02,yPercent:-50},{x:()=>-(tr.scrollWidth-W()*.88),yPercent:-50,duration:.85},2.1)
 // scene 4
  .to('.cards',{opacity:0,duration:.25},3.05).set(eyes,{zIndex:4},3.05).to('#fade',{opacity:.9,duration:.3},3.05).to(bigMum,{opacity:0,duration:.2},3.05).to(P,{v:.85,duration:.4},3.05)
  .to(H,{v:1,duration:.15},3.1).to(eyes,{scale:1,y:0,duration:.4,ease:'power2.inOut'},3.1).to(BG,{blur:BGC.contactBlur,dim:BGC.contactDim,vig:BGC.contactVig,edge:.15,duration:.4},3.1)
  .to(H,{v:0,duration:.5},3.5)
  .from('.contact .ln>span',{yPercent:115,stagger:.05,duration:.25},3.6).from('.contact .row,.eyeicon',{opacity:0,y:14,stagger:.06,duration:.2},3.72).fromTo(cL,{xPercent:-30,yPercent:-30,rotation:131,opacity:0},{xPercent:0,yPercent:0,rotation:141.2,opacity:1,duration:.5,ease:'power2.out',immediateRender:false},3.2).fromTo(cR,{xPercent:30,yPercent:30,rotation:-60,opacity:0},{xPercent:0,yPercent:0,rotation:-49.7,opacity:1,duration:.5,ease:'power2.out',immediateRender:false},3.25);
 // scene 3: foliage slides in, then the 10 boxes travel in one after another until 5 sit left and 5 right (all settled by t=2.95), and leave again at the start of scene 4
 T.fromTo(b3T,{y:'-34vh',opacity:0},{y:0,opacity:1,duration:.6,ease:'power2.out'},2.05).fromTo(b3B,{y:'34vh',opacity:0},{y:0,opacity:1,duration:.6,ease:'power2.out'},2.05)
  .fromTo(w3,{x:'-22vw',opacity:0},{x:0,opacity:1,duration:.6,ease:'power2.out'},2.12).fromTo(r3,{x:'22vw',opacity:0},{x:0,opacity:1,duration:.6,ease:'power2.out'},2.12);
 boxes.forEach((e,i)=>{const lf=i<5,k=i%5,st=2.1+k*.09+(lf?0:.045),dx=lf?'-42vw':'42vw';
  T.fromTo(e,{x:dx,y:k<2?'-20vh':'20vh',rotation:(RB()-.5)*44,scale:.7,opacity:0},{x:0,y:0,rotation:0,scale:1,opacity:1,duration:.45,ease:'power2.out'},st)
   .fromTo(e,{x:0,y:0,rotation:0,scale:1,opacity:1},{x:dx,opacity:0,rotation:(RB()-.5)*30,duration:.3,ease:'power2.in',immediateRender:false},3.05+k*.03)});
 T.fromTo(b3T,{y:0,opacity:1},{y:'-34vh',opacity:0,duration:.3,ease:'power2.in',immediateRender:false},3.05).fromTo(b3B,{y:0,opacity:1},{y:'34vh',opacity:0,duration:.3,ease:'power2.in',immediateRender:false},3.05)
  .fromTo(w3,{x:0,opacity:1},{x:'-22vw',opacity:0,duration:.3,ease:'power2.in',immediateRender:false},3.05).fromTo(r3,{x:0,opacity:1},{x:'22vw',opacity:0,duration:.3,ease:'power2.in',immediateRender:false},3.05);
 // ---- birds: a flock and a lone bird glide across on their own clocks (plain GSAP timelines, never tied to scroll) ----
 const BD=$('#birds');
 if(BD&&!RMo){BD.innerHTML='';
  const mk=(w,op,blur)=>{const e=document.createElement('div');e.className='bd';e.style.cssText=`width:${w}vw;opacity:${op};filter:blur(${blur}px)`;e.innerHTML='<img src=\"/img/bird.webp\" alt=\"\" draggable=\"false\">';BD.appendChild(e);return e};
  const flap=(e,ph)=>{const im=e.querySelector('img');gsap.set(im,{rotation:30}); // bird art points up-right: tilt it level, nose slightly up
   gsap.to(im,{scaleY:.86,rotation:27,duration:.55+Math.random()*.2,yoyo:true,repeat:-1,ease:'sine.inOut',delay:ph,transformOrigin:'50% 50%'});
   gsap.to(e,{y:'+=1.6vh',duration:1.7+Math.random()*.6,yoyo:true,repeat:-1,ease:'sine.inOut',delay:ph})};
  // single bird: left to right, repeats forever
  const one=mk(6.5,.9,0);gsap.set(one,{left:0,top:'26vh',x:'-14vw'});flap(one,0);
  gsap.timeline({repeat:-1,repeatDelay:7,delay:3}).to(one,{x:'118vw',duration:19,ease:'none'},0).to(one,{top:'40vh',duration:9.5,ease:'sine.inOut',yoyo:true,repeat:1},0);
  // group: seven birds in a loose V, right to left (mirrored), a little smaller so they read as further away
  const grp=document.createElement('div');grp.className='bgrp';BD.appendChild(grp);
  [[0,0,3.6],[3.2,-2.6,3.2],[3.2,2.6,3.2],[6.4,-5.2,2.8],[6.4,5.2,2.8],[9.6,-7.8,2.5],[9.6,7.8,2.5]].forEach(([dx,dy,w],i)=>{const e=mk(w,.8,.4);grp.appendChild(e);gsap.set(e,{left:dx+'vw',top:dy+'vh'});flap(e,i*.13)});
  gsap.set(grp,{left:0,top:'68vh',x:'118vw',scaleX:-1});
  gsap.timeline({repeat:-1,repeatDelay:9,delay:10}).to(grp,{x:'-24vw',duration:30,ease:'none'},0).to(grp,{top:'56vh',duration:15,ease:'sine.inOut',yoyo:true,repeat:1},0)}
 // ambient blink + render loop (single ticker = single rAF)
 const lenis=new Lenis({lerp:.09});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.lagSmoothing(0);
 const R=Math.random;
 tick=(time)=>{lenis.raf(time*1000);if(document.hidden)return;const now=performance.now();
  smx+=(mx-smx)*.05;smy+=(my-smy)*.05;
  const gap=()=>(EYES.gapMin+R()*(EYES.gapMax-EYES.gapMin))*1000,bd=EYES.closeMs+EYES.holdMs+EYES.openMs;if(now>=nextB&&H.v<.02){bs=now;if(dbl){dbl=false;nextB=now+bd+gap()}else if(R()<EYES.doubleChance){dbl=true;nextB=now+bd+120}else nextB=now+bd+gap()}
  const p=Math.max(blinkB(now),H.v*2);const key=p+'|'+BG.blur+'|'+BG.dim+'|'+BG.vig+'|'+BG.edge;if(gl&&key!==lastP){lastP=key;gl.uniform1f(uP,p);gl.uniform1f(uBL,BG.blur*1920/(eyes.offsetWidth*gsap.getProperty(eyes,'scale')));gl.uniform1f(uDM,BG.dim);gl.uniform1f(uVG,BG.vig);gl.uniform1f(uED,BG.edge);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
  if(SPR.length)paint(time);figDraw(time)};gsap.ticker.add(tick);cleanup=()=>{gsap.ticker.remove(tick);lenis.destroy();ScrollTrigger.getAll().forEach(k=>k.kill());gsap.killTweensOf('*')};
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
 document.querySelectorAll('.card').forEach(c=>{const ry=gsap.quickTo(c,'rotationY',{duration:.4}),rx=gsap.quickTo(c,'rotationX',{duration:.4});gsap.set(c,{transformPerspective:800});
  c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();ry(((e.clientX-r.left)/r.width-.5)*14);rx(-((e.clientY-r.top)/r.height-.5)*14)});c.addEventListener('pointerleave',()=>{ry(0);rx(0)})});
 const mg=$('#mg'),mxq=gsap.quickTo(mg,'x',{duration:.4,ease:'power3'}),myq=gsap.quickTo(mg,'y',{duration:.4,ease:'power3'});
 mg.addEventListener('pointermove',e=>{const r=mg.getBoundingClientRect();mxq((e.clientX-r.left-r.width/2)*.35);myq((e.clientY-r.top-r.height/2)*.5)});mg.addEventListener('pointerleave',()=>{mxq(0);myq(0)});
 mg.addEventListener('click',()=>{bs=performance.now()});
 $('#cp').onclick=async e=>{try{await navigator.clipboard.writeText(C.contact.email);e.target.textContent='Copied'}catch(_){e.target.textContent='Press Ctrl+C on the address'}setTimeout(()=>e.target.textContent='Copy',1800)};
 $('.eyeicon').onclick=()=>lenis.scrollTo(0,{duration:2.2});
 toTop();lenis.scrollTo(0,{immediate:true,force:true});ScrollTrigger.clearScrollMemory&&ScrollTrigger.clearScrollMemory();ScrollTrigger.update();
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))); // eyes, petals and leaves have drawn at least once
 hideLoader();
}).catch(e=>{console.error('[init]',e);hideLoader()});
  return ()=>{removeEventListener('pagehide',toTop);removeEventListener('beforeunload',toTop);ldAlive=0;cancelAnimationFrame(ldRaf);clearInterval(ldFt);removeEventListener('resize',ldFit);cleanup&&cleanup()}
 },[])
 return (<>
  <div id="loader"><div className="ld-glow"></div><canvas id="ldpetals"></canvas><div id="ldfx"></div>
   <div id="ldwrap"><div id="ldbird"><div className="ld-flap"><img src="/img/bird.webp" alt="" draggable="false" decoding="sync" fetchPriority="high"/></div></div></div>
   <div className="ld-name">{CONTENT.hero.name}</div>
   <div className="ld-track"><i id="ldbar"></i></div><div id="ldpct">0%</div></div>
  <div id="scroll"></div>
  <div id="stage">
   <canvas id="petals"></canvas>
   <div id="eyes"><div id="tilt"><canvas id="ec" width={1920} height={578}></canvas><div className="frame"></div></div></div>
   <div id="layers"></div><div id="fade"></div><div id="layers2"></div><canvas id="fig"></canvas><div id="birds"></div>
   <div className="hero"><div className="nm"></div><div className="rl"></div></div>
   <div className="ui"><div className="about"></div><div className="cards"><div className="track"></div></div><div className="contact"></div></div>
   <div id="sl"></div>
  </div>
  <div id="vig"></div><div id="grain"></div>
 </>)
}