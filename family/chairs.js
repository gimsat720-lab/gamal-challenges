/* الكراسي الموسيقية: 1 لـ 4 لاعبين على نفس الموبايل. اللي محدش يدوس ركنه الموبايل بيلعب مكانه */
const MC={music:[3.2,7],phone:[.6,1.35],early:.7};
let P={},alive=[],chairs=[],st='ready',stT=0,len=5,base=0,order=[],loser=null,bg,CY,RX,RY,endT=0,z=.68,flash=0;
const PADW=300,PADH=176;
const pad=i=>({x:i%2?W-PADW-(W>H?110:14):W>H?110:14,y:i<2?104:H-PADH-26});
function scenery(){CY=H*.55;RX=Math.min(250,W*.36);RY=Math.min(225,H*.15);z=clamp(H/2100,.56,.72);bg=document.createElement('canvas');bg.width=W;bg.height=H;const c=bg.getContext('2d');const f=H*.33;c.fillStyle='#5b2f8c';c.fillRect(0,0,W,f);c.fillStyle='#683a9c';for(let x=0;x<W;x+=90)c.fillRect(x,0,45,f);c.fillStyle='#e9b878';c.fillRect(0,f,W,H);c.fillStyle='#dca766';for(let y=f,i=0;y<H;y+=66,i++)for(let x=(i%2)*90-90;x<W;x+=180)c.fillRect(x,y,90,66);c.fillStyle='#fff3dd';c.fillRect(0,f-14,W,18);
  for(let i=0;i<=8;i++){const x=i*W/8,y=26+Math.sin(i/8*Math.PI*3)**2*34;c.fillStyle=['#ffd23c','#ff5c7a','#35b7a6','#fff'][i%4];c.beginPath();c.moveTo(x-26,y);c.lineTo(x+26,y);c.lineTo(x,y+52);c.fill()}
  oval(c,W/2,CY,RX+105,RY+92,'#8a1f4a');oval(c,W/2,CY,RX+88,RY+76,'#ffd98a');oval(c,W/2,CY,RX+72,RY+62,'#b32c5e')}
function startGame(){mode='play';$('start').hidden=$('end').hidden=true;P={};NAMES.forEach(k=>P[k]={k,human:0,x:W/2,y:CY,sit:-1,pen:0,hit:0,out:0,re:0});alive=[...NAMES].sort(()=>Math.random()-.5);order=[];newRound('ready')}
function newRound(s){st=s;stT=0;loser=null;const n=alive.length-1;chairs=[...Array(n)].map((_,i)=>{const a=i*TAU/n+Math.PI/2+(n==2?Math.PI/2:0),r=n>1?1:0;return{x:W/2+Math.cos(a)*RX*.5*r,y:CY+22+Math.sin(a)*RY*.48*r,who:null}});alive.forEach(k=>Object.assign(P[k],{sit:-1,pen:0,early:0,re:rnd(...MC.phone)}));len=rnd(...MC.music);window.hush=s=='ready';if(s=='music')beat=0}
const slot=i=>{const a=base+i*TAU/alive.length;return[W/2+Math.cos(a)*RX,CY+Math.sin(a)*RY,a]};
function sit(k){const p=P[k],f=chairs.filter(c=>!c.who);if(p.sit>=0||!f.length)return;f.sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y));f[0].who=k;p.sit=chairs.indexOf(f[0]);p.at=stT;sfx.pop();tone(520,.12,{to:780,type:'triangle',vol:.25});
  if(chairs.every(c=>c.who)){loser=alive.find(q=>P[q].sit<0);st='out';stT=0;order.unshift(loser);tone(420,.5,{to:150,type:'triangle',vol:.35});setTimeout(()=>sfx.giggle(1),350)}}
function press(k){const p=P[k];p.hit=1;p.human=1;
  if(p.out||st=='out'){const i=NAMES.indexOf(k),q=pad(i);spark(q.x+PADW/2,q.y+PADH/2,14,CONF,{v:420,up:i<2?-120:260});sfx.pop();return}
  if(st=='ready'){sfx.pick();return}
  if(st=='music'){if(!p.early){tone(200,.2,{type:'sawtooth',vol:.1})}p.early=1;p.eT=T;return}
  if(st=='stop'&&!(p.early&&stT<MC.early))sit(k)}
cv.addEventListener('pointerdown',e=>{e.preventDefault();audio();const p=at(e);if(mode=='end'){spark(p.x,p.y,24,CONF,{v:440});sfx.pop();return}if(mode!='play')return;NAMES.forEach((k,i)=>{const q=pad(i);if(p.x>q.x-30&&p.x<q.x+PADW+30&&p.y>q.y-40&&p.y<q.y+PADH+40)press(k)})});
function step(dt){if(mode=='menu'){base+=dt*.8;return}
  if(mode=='end'){if(Math.random()<dt*2.5)spark(rnd(60,W-60),rnd(80,H*.35),20,CONF,{v:380,k:Math.random()>.5?'star':'conf'});if((endT+=dt)>1.8)$('end').hidden=false;return}
  const o=stT;stT+=dt;flash=Math.max(0,flash-dt*2.5);NAMES.forEach(k=>P[k].hit=Math.max(0,P[k].hit-dt*5));
  if(st=='ready'){if(Math.floor(stT/1.1)>Math.floor(o/1.1)&&stT<3.3)tone(440,.2,{type:'triangle',vol:.3});if(stT>3.5)newRound('music')}
  else if(st=='music'){base+=dt*(1+Math.sin(T*.9)*.25);if(stT>len-.22)window.hush=true;if(stT>=len){st='stop';stT=0;flash=1;noise(.12,{f:2600,vol:.5});tone(700,.18,{to:180,type:'sawtooth',vol:.18})}}
  else if(st=='stop'){for(const k of[...alive].sort(()=>Math.random()-.5))if(st=='stop'&&P[k].sit<0&&(!P[k].human&&stT>P[k].re||stT>4))sit(k)}
  else if(stT>2.8){P[loser].out=1;alive=alive.filter(k=>k!=loser);if(alive.length==1){order.unshift(alive[0]);mode='end';endT=0;window.hush=false;lastSay=-9;say(alive[0]);sfx.fan();sfx.crowd();spark(W/2,H*.4,70,CONF,{v:680,up:260})}else{lastSay=-9;newRound('music')}}
  if(st=='out'&&o<.5&&stT>=.5&&alive.length==2){lastSay=-9;say(alive.find(k=>k!=loser))}
  alive.forEach((k,i)=>{const p=P[k];let[x,y,a]=slot(i),e=9;if(p.sit>=0){x=chairs[p.sit].x;y=chairs[p.sit].y+4;e=11}else if(k==loser){x=W/2;y=CY+RY+70;e=5}p.x=lerp(p.x,x,1-Math.exp(-e*dt));p.y=lerp(p.y,y,1-Math.exp(-e*dt))});
  const out=NAMES.filter(k=>P[k].out);out.forEach((k,i)=>{const p=P[k];p.x=lerp(p.x,W/2+(i-(out.length-1)/2)*126,1-Math.exp(-5*dt));p.y=lerp(p.y,H-PADH-66,1-Math.exp(-5*dt))})}
function chair(c,x,y,s,col){c.save();c.translate(x,y);c.scale(s,s);oval(c,0,4,70,16,'#0003');for(const e of[-1,1]){line(c,12,'#8a5a2b',e*46,-46,e*52,0);line(c,14,'#a06c36',e*44,-50,e*46,-168)}RR(c,-52,-176,104,74,18,col);RR(c,-60,-66,120,30,14,col);RR(c,-60,-66,120,12,8,'#ffffff55');star(c,0,-139,18);c.restore()}
const CC=['#ff5c7a','#35b7a6','#ffb21f'];
function note(c,x,y,s,col){c.save();c.translate(x,y);c.scale(s,s);oval(c,-10,0,13,10,col,-.4);oval(c,30,-6,13,10,col,-.4);line(c,5,col,2,-2,2,-48);line(c,5,col,42,-8,42,-54);line(c,9,col,2,-48,42,-54);c.restore()}
function draw(c){c.drawImage(bg,0,0);
  if(mode=='end')return podium(c,order);
  if(mode=='menu'){for(let i=0;i<3;i++){const a=i*TAU/3+Math.PI/2;chair(c,W/2+Math.cos(a)*RX*.5,CY+22+Math.sin(a)*RY*.48,z*1.1,CC[i])}NAMES.map((k,i)=>[k,base+i*TAU/4]).sort((a,b)=>Math.sin(a[1])-Math.sin(b[1])).forEach(([k,a])=>player(c,k,W/2+Math.cos(a)*RX*1.1,CY+Math.sin(a)*RY,z*1.15,{t:T,run:1,arms:'run',mouth:'laugh'}));return}
  const L=[...chairs.map((h,i)=>({y:h.y-1,f:()=>chair(c,h.x,h.y,z*1.12,CC[i])})),...NAMES.map(k=>{const p=P[k];return{y:p.y+(p.sit>=0&&!p.out?1:0),f:()=>{const s=p.sit>=0&&!p.out,mv=st=='music'&&!p.out,ls=k==loser&&st=='out';if(!s)oval(c,p.x,p.y+3,56*z,11*z,'#0003');
    player(c,k,p.x,p.y-(s?26*z:0)-(st=='out'&&s?Math.abs(Math.sin(T*8))*12:0),z*(p.out?.85:1),{t:T+NAMES.indexOf(k),run:mv,arms:p.out?'wave':s?'up':ls?'ready':mv?'run':'ready',mouth:s||p.out||ls||mv?'laugh':'smile',tilt:ls?Math.sin(T*9)*.12:mv?Math.sin(T*6)*.07:0});
    if(p.early&&T-p.eT<.8)label(c,'بدري!',p.x,p.y-300*z,44,'#ffd23c')}}})];L.sort((a,b)=>a.y-b.y).forEach(o=>o.f());
  if(st=='music')for(let i=0;i<6;i++){const q=(T*.45+i/6)%1;c.globalAlpha=Math.sin(q*Math.PI);note(c,W/2+Math.sin(i*2.4+T)*W*.3,CY-RY-90*z-q*H*.16,.9,['#ffd23c','#fff','#8fe3ff'][i%3])}c.globalAlpha=1;
  if(flash){c.fillStyle=`rgba(255,255,255,${flash*.6})`;c.fillRect(0,0,W,H)}
  NAMES.forEach((k,i)=>{const q=pad(i),p=P[k],K=KID[k],on=st=='stop'&&!p.out&&p.sit<0,d=p.hit*9,b=on?Math.sin(T*18)*4:0;RR(c,q.x-b,q.y+12-b,PADW+b*2,PADH+b*2,44,K.dark);RR(c,q.x-b,q.y+d-b,PADW+b*2,PADH-6+b*2,44,p.out?'#9aa3ad':on?'#ffd23c':K.top);const fx=i%2?q.x+PADW-76:q.x+76,tx=i%2?q.x+102:q.x+PADW-102;c.save();c.translate(fx,q.y+94+d);c.scale(.6,.6);photo(c,k,{mouth:p.sit>=0||p.hit?'laugh':'smile'});c.restore();
    c.textAlign='center';c.fillStyle=on?'#3a1f5c':'#fff';c.font='52px Lalezar,Arial';c.fillText(K.name,tx,q.y+80+d);c.font='34px Lalezar,Arial';c.fillText(p.out?'شجّع!':p.sit>=0?'قعد!':on?'اقعد!':p.human?'بيلعب':'الموبايل',tx,q.y+128+d)});
  const by=H*.26+14;if(st=='ready'){label(c,'اللي هيلعب يدوس على ركنه',W/2,by-22,48);label(c,AR(Math.max(1,3-Math.floor(stT/1.17))),W/2,by+58,84,'#ffd23c')}
  else if(st=='music'&&stT<2.4)label(c,'استنى المزيكا تقف...',W/2,by,50);else if(st=='stop')banner(c,'اقعد!',by+30,1.05+Math.sin(T*16)*.05,'#ffd23c');
  else if(st=='out'){if(alive.length==2)banner(c,KID[alive.find(k=>k!=loser)].name+' كسب!',by+20,.8*Math.min(1,stT*4),'#ffd23c');else label(c,KID[loser].name+' من غير كرسي!',W/2,by,58,'#ffd23c')}}
$('go').onclick=()=>{audio();full();startGame()};$('again').onclick=startGame;$('more').onclick=goHub;window.hush=true;boot(step,draw,scenery);
