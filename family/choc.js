/* ريو والشوكولاتة: حرّك ريو بصباعك، ياكل الشوكولاتة ويهرب من البروكلي. 3 قلوب، والسرعة بتزيد */
const CC={v0:330,vMax:900,ramp:7.5,gap0:.95,gapMin:.38,lives:3};
let px=360,tx=360,items=[],score=0,lives=3,clock=0,next=1,st='go',stT=0,eat=0,ouch=0,bg,endT=0,best=0,rec=false,drag=null,combo=0,lvl=0,smear=[],Z=1.15,GY,n=0;
try{best=+localStorage.getItem('chocBest')||0}catch(e){}
function scenery(){GY=H*.9;px=tx=W/2;bg=document.createElement('canvas');bg.width=W;bg.height=H;const c=bg.getContext('2d'),r=rng(21),g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#ffd9ea');g.addColorStop(1,'#fff3d6');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.globalAlpha=.5;for(let i=0;i<W/22;i++)candy(c,r()*W,H*.18+r()*H*.56,8+r()*9,['#ffb3cf','#ffd23c','#a9e4dc','#d6c2f5'][i%4],r()*6);c.globalAlpha=1;
  for(const[x,h,s]of[[.1,.22,1],[.36,.15,.8],[.66,.19,.9],[.93,.25,1.1]]){const X0=W*x,y=GY-6,k=H*h;c.fillStyle='#fff';c.fillRect(X0-7*s,y-k,14*s,k);disc(c,X0,y-k,64*s,'#ff8ab5');c.lineWidth=11*s;c.strokeStyle='#ffd9e8';c.beginPath();for(let a=0;a<15;a+=.25)c[a?'lineTo':'moveTo'](X0+Math.cos(a)*a*3.6*s,y-k+Math.sin(a)*a*3.6*s);c.stroke()}
  c.fillStyle='#7a4526';c.fillRect(0,GY-14,W,H);c.fillStyle='#935a35';for(let y=GY+12,j=0;y<H;y+=84,j++)for(let x=-40+(j%2)*50;x<W;x+=132)RR(c,x,y,118,70,12,'#935a35');c.fillStyle='#5b2f17';
  c.fillStyle='#5b2f17';c.beginPath();c.moveTo(0,0);c.lineTo(W,0);c.lineTo(W,30);const st=W/9;for(let i=9;i>0;i--){const d=34+r()*50;c.bezierCurveTo(i*st,30+d*1.5,(i-1)*st+st*.35,30+d*1.5,(i-1)*st+st*.3,34);c.quadraticCurveTo((i-1)*st+st*.15,14,(i-1)*st,30)}c.lineTo(0,0);c.fill()}
const D={
bar:c=>{RR(c,-38,-50,76,100,9,'#6b3a1e');for(let i=0;i<2;i++)for(let j=0;j<3;j++)RR(c,-32+i*33,-44+j*31,30,27,5,'#8a5230');c.fillStyle='#e2344d';c.fillRect(-42,10,84,46);c.fillStyle='#ffd23c';c.fillRect(-42,10,84,8);star(c,0,37,10)},
egg:c=>{oval(c,0,0,34,43,'#7a4526');line(c,9,'#ff8ab5',-30,-8,-15,6,0,-8);line(c,9,'#ff8ab5',0,-8,15,6,30,-8);oval(c,-12,-24,8,11,'#ffffff66',.4);for(const x of[-15,0,15])disc(c,x,20,4.5,'#ffd23c')},
cookie:c=>{disc(c,0,0,40,'#d99a55');disc(c,0,-2,36,'#e8b06d');for(const[x,y,r]of[[-14,-14,7],[12,-18,6],[18,8,7],[-6,10,8],[-22,8,5],[4,-2,5]])disc(c,x,y,r,'#5b2f17')},
gold:c=>{for(let i=0;i<8;i++){c.save();c.rotate(i*TAU/8+T);lock(c,0,0,0,-46,0,-74,13,'#ffe88a');c.restore()}RR(c,-34,-44,68,88,9,'#d98a0a');for(let i=0;i<2;i++)for(let j=0;j<3;j++)RR(c,-29+i*30,-39+j*27,27,24,5,'#ffd23c');oval(c,-14,-28,7,5,'#fff')},
heart:c=>heart(c,0,0,40,'#ff4d6d'),
broc:c=>{line(c,24,'#a5d46a',0,6,0,42);line(c,14,'#a5d46a',0,20,-20,4);line(c,14,'#a5d46a',0,20,20,4);for(const[x,y,r]of[[-28,-6,21],[28,-6,21],[-15,-28,23],[15,-28,23],[0,-10,24]])disc(c,x,y,r,'#2f8f45'),disc(c,x-5,y-6,r*.55,'#4db85e');for(const e of[-1,1]){disc(c,e*11,-10,6.5,'#fff');disc(c,e*11,-9,3.4,'#22140f');line(c,4,'#1c5a2b',e*18,-23,e*6,-18)}line(c,4,'#1c5a2b',-7,7,0,2,7,7)}};
function heart(c,x,y,r,f){c.fillStyle=f;c.beginPath();c.moveTo(x,y+r*.8);c.bezierCurveTo(x-r*1.5,y-r*.2,x-r*.75,y-r*1.1,x,y-r*.35);c.bezierCurveTo(x+r*.75,y-r*1.1,x+r*1.5,y-r*.2,x,y+r*.8);c.fill()}
function start(){mode='play';$('start').hidden=$('end').hidden=true;items=[];score=clock=combo=eat=ouch=lvl=n=0;lives=CC.lives;next=.3;st='go';stT=0;px=tx=W/2;rec=false;drag=null;sfx.whistle();lastSay=-9;say('choc')}
const speed=()=>Math.min(CC.vMax,CC.v0+clock*CC.ramp);
cv.addEventListener('pointerdown',e=>{e.preventDefault();audio();const p=at(e);if(mode=='end'){spark(p.x,p.y,20,CONF,{v:420});sfx.pop();return}if(mode!='play')return;drag=e.pointerId;tx=p.x});
addEventListener('pointermove',e=>{if(e.pointerId===drag&&mode=='play')tx=at(e).x});
for(const v of['pointerup','pointercancel'])addEventListener(v,e=>{if(e.pointerId===drag)drag=null});
function drop(){const q=n++;let k=['bar','egg','cookie'][Math.floor(rnd(0,3))];const bad=clock>4&&Math.random()<Math.min(.42,.2+clock*.004);if(bad)k='broc';else if(q%13==12)k='gold';else if(q%23==22&&lives<CC.lives)k='heart';const m=Math.min(W/2-70,480);let x;do x=W/2+rnd(-m,m);while(items.some(o=>o.y<130&&Math.abs(o.x-x)<100)&&Math.random()<.9);items.push({k,x,y:-70,a:rnd(-.3,.3),s:rnd(-1.6,1.6),w:rnd(.92,1.1)})}
function step(dt){if(mode=='menu')return;
  if(mode=='end'){if(Math.random()<dt*2.2)spark(rnd(60,W-60),rnd(80,H*.35),18,['#7a4526','#ffd23c','#ff8ab5','#fff'],{v:380});if((endT+=dt)>1.5)$('end').hidden=false;return}
  stT+=dt;eat=Math.max(0,eat-dt);ouch=Math.max(0,ouch-dt);const m=95;tx=clamp(tx,m,W-m);px=lerp(px,tx,1-Math.exp(-16*dt));
  if(st=='go'){if(stT>1.6)st='play';return}
  if(st=='over'){if(stT>1.7)finish();return}
  clock+=dt;const L=Math.floor(clock/20);if(L>lvl){lvl=L;lvT=1.4;sfx.star()}lvT=Math.max(0,lvT-dt);
  if((next-=dt)<0){drop();next=Math.max(CC.gapMin,CC.gap0-clock*.007)*rnd(.85,1.2)}
  const v=speed(),hy=GY-205*Z;for(const o of items){o.y+=v*o.w*dt;o.a+=o.s*dt;if(o.done)continue;const dx=Math.abs(o.x-px),bad=o.k=='broc';
    if(dx<(bad?74:112)&&o.y>hy-(bad?50:85)&&o.y<GY-40){o.done=1;if(bad){if(ouch)continue;lives--;combo=0;ouch=1.2;sfx.puff();tone(260,.35,{to:110,type:'triangle',vol:.35});spark(o.x,o.y,18,['#2f8f45','#4db85e','#a5d46a'],{v:340,k:'dot'});if(lives<=0){st='over';stT=0;items.forEach(i=>i.done=1)}}
      else{eat=.42;if(o.k=='heart'){lives=Math.min(CC.lives,lives+1);sfx.star();spark(o.x,o.y,14,['#ff4d6d','#fff'],{v:300})}else{const p=o.k=='gold'?5:1;score+=p;combo++;pops.push({x:o.x,y:o.y-60,t:0,s:'+'+AR(p)});sfx.crunch();if(p>1)sfx.star();spark(o.x,o.y,p>1?22:9,p>1?['#ffd23c','#fff']:['#7a4526','#c98a5a','#5b2f17'],{v:p>1?400:220,k:p>1?'star':'dot'});if(combo%15==0){lastSay=-9;say('yum');sfx.giggle(1.4)}}}}}
  items=items.filter(o=>!o.done&&o.y<H+90);for(const p of pops)p.t+=dt;pops=pops.filter(p=>p.t<.7)}
let pops=[],lvT=0;
function finish(){mode='end';endT=0;if(score>best){rec=best>0;best=score;try{localStorage.setItem('chocBest',best)}catch(e){}}sfx.fan();lastSay=-9;say('end')}
function draw(c){c.drawImage(bg,0,0);const fall=(k,x,y,a,z=1)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(z,z);D[k](c);c.restore()};
  if(mode=='menu'){['bar','cookie','broc','egg','gold','cookie','bar'].forEach((k,i)=>{const y=(T*150+i*H*.15)%(H*.62);if(y>H*.2)fall(k,W/2+[-230,190,-70,250,60,-170,140][i],y,Math.sin(T+i)*.4,.95)});oval(c,W/2,GY-170+4,90,14,'#0003');player(c,'rio',W/2+Math.sin(T*1.6)*70,GY-170,1.35,{t:T,arms:'up',mouth:T%2<1?'laugh':'smile',tilt:Math.sin(T*3)*.05});return}
  if(mode=='end'){banner(c,rec?'رقم جديد!':'يم يم!',H*.2,.95+Math.sin(T*4)*.03,'#ffd23c');label(c,`ريو كل ${AR(score)} شوكولاتة`,W/2,H*.2+92,54,'#fff','#5b2f17');label(c,'أعلى نتيجة '+AR(best),W/2,H*.2+152,42,'#ffd23c','#5b2f17');player(c,'rio',W/2,H*.76-Math.abs(Math.sin(T*5))*22,1.6,{t:T,arms:'up',mouth:'laugh',crown:1});['bar','cookie','egg','gold'].forEach((k,i)=>fall(k,W/2+[-250,-190,190,255][i],H*.76-30-(i%3)*14,Math.sin(T*2+i)*.2,1));return}
  for(const o of items)fall(o.k,o.x,o.y,o.k=='gold'||o.k=='heart'||o.k=='broc'?Math.sin(T*5+o.x)*.14:o.a);
  const run=Math.abs(tx-px)>14,over=st=='over',fat=1+Math.min(.16,combo*.006);oval(c,px,GY+4,88,14,'#0004');c.globalAlpha=ouch&&!over&&Math.floor(T*14)%2?.55:1;player(c,'rio',px,GY,Z*fat,{t:T,run:run&&!over,arms:over?'ready':'up',mouth:eat||over?'laugh':'smile',tilt:clamp((tx-px)/420,-.18,.18)+(ouch>.7?Math.sin(T*34)*.08:0),nod:eat?Math.sin(T*30)*.07:0});c.globalAlpha=1;
  for(const p of pops)label(c,p.s,p.x,p.y-p.t*90,58,'#ffd23c','#5b2f17');
  label(c,AR(score),W/2,150,92,'#ffd23c','#5b2f17');for(let i=0;i<CC.lives;i++)heart(c,W/2+(1-i)*58,48,20,i<lives?'#ff4d6d':'#ffffff55');
  if(st=='go'){banner(c,'استعد!',H*.3,Math.min(1,stT*5),'#ffd23c');label(c,'حرّك ريو بصباعك',W/2,H*.3+88,50,'#fff','#5b2f17');label(c,'كُل الشوكولاتة واهرب من البروكلي',W/2,H*.3+146,42,'#ffd23c','#5b2f17')}
  else if(over)banner(c,'خلصت!',H*.32,Math.min(1,stT*5),'#ffd23c');else if(lvT)banner(c,'أسرع!',H*.32,Math.min(.9,lvT*3),'#fff')}
$('go').onclick=()=>{audio();full();start()};$('again').onclick=start;$('more').onclick=goHub;boot(step,draw,scenery);
