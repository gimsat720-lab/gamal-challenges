/* بلانتي العيلة: نفس play/penalty.html */
Object.assign(DATA,{shots:5,phoneSaves:.38,phoneBall:1.35});
/* ---------- الملعب ---------- */
let bg,crowd,G,GL,GR,GT,BX,BY;
function scenery(){G=H*.46;GL=W/2-290;GR=W/2+290;GT=G-335;BX=W/2+30;BY=H*.8;
  bg=document.createElement('canvas');bg.width=W;bg.height=H;let c=bg.getContext('2d'),g=c.createLinearGradient(0,0,0,G);g.addColorStop(0,'#1d7fc4');g.addColorStop(.6,'#8fd8ea');g.addColorStop(1,'#fff0c2');c.fillStyle=g;c.fillRect(0,0,W,G);
  const sy=G-300;for(const[x,b,t]of[[W*.2,190,190],[W*.42,120,120],[W*.82,150,150]]){c.fillStyle='#f0b765';c.beginPath();c.moveTo(x-b,sy);c.lineTo(x,sy-t);c.lineTo(x+b*.3,sy);c.fill();c.fillStyle='#cf8d45';c.beginPath();c.moveTo(x+b*.3,sy);c.lineTo(x,sy-t);c.lineTo(x+b,sy);c.fill()}
  for(const x of[46,W-46]){line(c,12,'#5c6b7a',x,sy,x,sy-210);c.fillStyle='#37424e';c.beginPath();c.roundRect(x-44,sy-262,88,58,8);c.fill();for(let i=0;i<6;i++)disc(c,x-28+i%3*28,sy-246+(i>2?26:0),10,'#fffbd6')}
  c.fillStyle='#23497e';c.fillRect(0,sy,W,G-sy);
  c.fillStyle='#14532d';c.fillRect(0,G-64,W,64);c.font='40px Lalezar,Arial';c.textAlign='center';NAMES.map(k=>KID[k].name).forEach((n,i)=>{for(let x=W/2-225+i*150-Math.ceil(W/1500)*750;x<W+100;x+=750){c.fillStyle=['#ffd23c','#ffffff','#9fe3ff','#ff9aa6','#ffc4dc'][i];c.fillText(n,x,G-18)}});
  const y0=G-4;for(let i=0;i<9;i++){const a=y0+(H-y0)*Math.pow(i/9,1.5),b=y0+(H-y0)*Math.pow((i+1)/9,1.5);c.fillStyle=i%2?'#2f9e4f':'#3bb35d';c.fillRect(0,a,W,b-a+1)}
  c.strokeStyle='#ffffffd9';c.lineWidth=7;c.beginPath();c.moveTo(0,G+4);c.lineTo(W,G+4);c.moveTo(GL-40,G+4);c.lineTo(GL-110,G+120);c.lineTo(GR+110,G+120);c.lineTo(GR+40,G+4);c.stroke();oval(c,BX,BY+34,26,9,'#ffffffe6');
  crowd=[0,1].map(l=>{const k=document.createElement('canvas');k.width=W;k.height=250;const c=k.getContext('2d'),r=rng(l?91:17),cols=['#e2344d','#ffd23c','#ffffff','#ee7a1f','#1f8f5f','#6fc3ff','#c58bea'],sk=['#f3c9a5','#d99f74','#a86f49','#f8dcc2'];
    for(let j=0;j<4;j++)for(let x=(l?22:0)+j*11;x<W+20;x+=44){const y=44+j*54+r()*8;c.fillStyle=cols[Math.floor(r()*7)];c.beginPath();c.roundRect(x-15,y,30,46,13);c.fill();disc(c,x,y-9,13,sk[Math.floor(r()*4)]);c.fillStyle='#3a2620';c.beginPath();c.arc(x,y-12,13,Math.PI,0);c.fill()}return k})}
function field(c){c.drawImage(bg,0,0);const j=cheer>0?1:.12;c.save();c.beginPath();c.rect(0,0,W,G-64);c.clip();crowd.forEach((k,l)=>c.drawImage(k,0,G-306-Math.abs(Math.sin(T*(cheer>0?9:3)+l*1.5))*24*j));c.restore();
  c.fillStyle='#14532d';}
function net(c){const bu=st=='res'&&goal?Math.exp(-stT*2.2)*Math.cos(stT*12)*46+10:0,q=(x,y)=>{const d=Math.hypot(x-tx,y-ty),e=bu*Math.exp(-d*d/9000);return[x+(x-tx)*.004*e,y+e*.35-e*.5]};
  c.fillStyle='#0f2f4a55';c.fillRect(GL,GT,GR-GL,G-GT);c.strokeStyle='#ffffffa6';c.lineWidth=2;c.beginPath();
  for(let x=GL+29;x<GR;x+=29)for(let y=GT,f=1;y<=G+1;y+=24,f=0)c[f?'moveTo':'lineTo'](...q(x,y));for(let y=GT+24;y<G;y+=24)for(let x=GL,f=1;x<=GR+1;x+=29,f=0)c[f?'moveTo':'lineTo'](...q(x,y));c.stroke();
  for(const[w,col,o]of[[18,'#b8c4cc',3],[14,'#ffffff',0]]){c.lineWidth=w;c.strokeStyle=col;c.lineJoin='round';c.lineCap='round';c.beginPath();c.moveTo(GL+o,G+4);c.lineTo(GL+o,GT+o);c.lineTo(GR+o,GT+o);c.lineTo(GR+o,G+4);c.stroke()}}
sfx.catch=()=>{tone(210,.12,{to:120,vol:.5});noise(.08,{f:500,vol:.4})};

/* ---------- اللعبة ---------- */
let two=false,me='hamada',other='mizo',third='jojo',fourth='foaa',fifth='loli',kicker,keeper,score,st='aim',stT=0,goal=false,tx=0,ty=0,dur=1,bx=0,by=0,br=46,ba=0,K={x:0,y:0,a:0,gx:0,gy:0},plan=0,kx=0,ky=0,word='',winner=null;
const touches=new Map(),mid=()=>G-118,humanKick=()=>two||kicker==me,humanKeep=()=>two||keeper==me;
function begin(a,b){me=a;other=b;[third,fourth,fifth]=NAMES.filter(n=>n!=a&&n!=b);score={[a]:[],[b]:[]};kicker=a;keeper=b;mode='play';bits=[];$('pick').hidden=true;$('end').hidden=true;$('home').hidden=$('mute').hidden=false;turn()}
function turn(){st='aim';stT=0;goal=false;touches.clear();bx=BX;by=BY;br=46;K={x:W/2,y:mid(),a:0,gx:W/2,gy:mid()};kx=BX-150;ky=BY+66;sfx.whistle();say(kicker)}
function shoot(x,y){if(st!='aim')return;tx=clamp(x,GL+42,GR-42);ty=clamp(y,GT+44,G-32);st='run';stT=0;dur=two?1:humanKick()?.75:DATA.phoneBall;plan=Math.random()<DATA.phoneSaves}
function result(){goal=!(Math.abs(tx-K.x)<122&&Math.abs(ty-K.y)<150);score[kicker].push(goal);st='res';stT=0;cheer=2.2;sfx.crowd();
  if(goal){word='جووول!';say('goal');sfx.fan();spark(tx,ty,46,CONF,{v:520,up:200})}else{word='صدّها!';say('save');sfx.catch();sfx.star();spark(tx,ty,26,['#ffd23c','#fff'],{k:'star',v:380})}}
function next(){const n=DATA.shots;if(score[me].length>=n&&score[other].length>=n)return finish();[kicker,keeper]=[keeper,kicker];turn()}
function finish(){mode='end';stT=0;const g=k=>score[k].filter(Boolean).length;winner=g(me)==g(other)?null:g(me)>g(other)?me:other;say('end');sfx.fan();cheer=1e9;spark(W/2,H*.4,80,CONF,{v:680,up:260});touches.clear()}
function menu(){mode='menu';pick=[];cheer=0;$('home').hidden=false;for(const i of['mute','end'])$(i).hidden=true;$('pick').hidden=false;paint()}
function step(dt){T+=dt;stT+=dt;cheer=Math.max(0,cheer-dt);music();for(const b of bits){b.l-=dt;b.vy+=b.g*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=dt*4}bits=bits.filter(b=>b.l>0);
  if(mode=='end'){if(Math.random()<dt*2.5)spark(rnd(60,W-60),rnd(80,H*.35),20,CONF,{v:380,k:Math.random()>.5?'star':'conf'});if(stT>2.5)$('end').hidden=false;return}
  if(mode!='play')return;
  const ox=K.x;let sp=7;
  if(humanKeep()&&st!='res'){for(const p of touches.values())if(p.role=='keep'){K.gx=p.x;K.gy=clamp(p.y,GT+110,mid())}}
  else if(st=='aim'){K.gx=W/2+Math.sin(T*1.8)*70;K.gy=mid();sp=3}
  else if(st=='fly'&&stT>dur*.25){sp=6.5;if(plan){K.gx=tx-clamp(tx-W/2,-80,80);K.gy=clamp(ty,GT+110,mid())}else{K.gx=tx>W/2?GL+190:GR-190;K.gy=mid()-60}}
  if(st!='res'){K.gx=clamp(K.gx,GL+125,GR-125);const e=1-Math.exp(-sp*dt);K.x=lerp(K.x,K.gx,e);K.y=lerp(K.y,K.gy,e);const far=st=='fly'?clamp((K.gx-W/2)/190,-1,1)*1.05:clamp((K.x-ox)/dt/1500,-.25,.25);K.a=lerp(K.a,far,1-Math.exp(-9*dt))}
  else{const e=1-Math.exp(-5*dt);K.y=lerp(K.y,mid(),e);if(stT>.45)K.a=lerp(K.a,0,e)}
  if(st=='aim'){if(!humanKick()&&stT>2.4)shoot(rnd(GL+50,GR-50),rnd(GT+90,G-40))}
  else if(st=='run'){const q=clamp(stT/.45,0,1);kx=lerp(BX-150,BX-62,q);ky=lerp(BY+66,BY+40,q);if(q>=1){st='fly';stT=0;sfx.kick();spark(BX,BY+30,8,['#7ddc8e','#2f9e4f'],{v:200})}}
  else if(st=='fly'){const q=clamp(stT/dur,0,1),e=1-Math.pow(1-q,1.6);bx=lerp(BX,tx,e);by=lerp(BY,ty,e)-Math.sin(q*Math.PI)*46;br=lerp(46,25,e);ba+=dt*11;if(q>=1)result()}
  else if(st=='res'){if(goal){by=Math.min(G-22,by+(stT>.25?420*dt:0));ba+=dt*2}if(stT>2.7)next()}}
const blink=o=>((T+o)%3.4)<.13;
function chip(c,k,x,r){const w=228,on=kicker==k;c.fillStyle=on?'#ffd23c':'#ffffffe0';c.beginPath();c.roundRect(x,22,w,96,30);c.fill();c.save();c.translate(r?x+w-44:x+44,72);c.scale(.44,.44);photo(c,k,{mouth:'smile',t:T});c.restore();
  c.fillStyle='#14431f';c.font='42px Lalezar,Arial';c.textAlign='center';const m=r?x+88:x+w-88;c.fillText(KID[k].name,m,64);for(let i=0;i<DATA.shots;i++){const s=score[k][i],q=m+(DATA.shots/2-.5-i)*27+(r?-8:8);disc(c,q,92,11,s===undefined?'#0004':s?'#1fa34a':'#e2344d');if(s)ball(c,q,92,10,0)}}
function hand(c,x,y,a){c.save();c.globalAlpha=a;c.translate(x,y);c.rotate(-.25);for(const[w,col]of[[30,'#14431f'],[22,'#fff']]){line(c,w,col,0,0,0,52);line(c,w+22,col,8,66,14,82)}c.restore();c.globalAlpha=1}
function drawPlay(c){net(c);const res=st=='res',saved=res&&!goal,fly=st=='fly';
  if(!humanKick()&&(st=='run'||fly)){const z=1+Math.sin(T*14)*.12;c.lineWidth=9;c.strokeStyle='#ffd23c';c.beginPath();c.arc(tx,ty,44*z,0,TAU);c.stroke();disc(c,tx,ty,30*z,'#ffd23c55')}
  if(goal&&res)ball(c,bx,by,br,ba);
  oval(c,K.x,G+8,70,12,'#0003');const kz=.98;c.save();c.translate(K.x,K.y+(saved&&stT>.5?-Math.abs(Math.sin(T*9))*22:0));c.rotate(K.a);player(c,keeper,0,118,kz,{t:T,gloves:1,dive:Math.abs(K.a)>.5,arms:saved?'hug':res?'rest':fly&&(Math.abs(K.a)>.3||K.y<mid()-40)?'reach':'ready',mouth:saved?'laugh':res?'open':fly?'open':'smile',ball:saved,blink:blink(1),lx:(bx-K.x)/200,ly:.8});c.restore();
  // الاتنين التانيين بيشجّعوا
  {const fx=W/2-272,fy=lerp(G,BY,.34);oval(c,fx,fy+4,42,8,'#0003');player(c,fourth,fx,fy-(cheer?Math.abs(Math.sin(T*8+1))*22:0),.6,{t:T+1,arms:cheer?'up':'wave',mouth:cheer?'laugh':'smile',lx:.8,ly:-.3})}
  {const fx=W/2+288,fy=lerp(G,BY,.2);oval(c,fx,fy+4,38,7,'#0003');player(c,fifth,fx,fy-(cheer?Math.abs(Math.sin(T*8+2))*20:0),.52,{t:T+2,arms:cheer?'up':'wave',mouth:cheer?'laugh':'smile'})}
  const sx=W/2+270,sy=lerp(G,BY,.62);oval(c,sx,sy+4,46,9,'#0003');player(c,third,sx,sy-(cheer?Math.abs(Math.sin(T*8))*24:0),.68,{t:T,arms:cheer?'up':'wave',mouth:cheer?'laugh':'smile',blink:blink(2),lx:-.8,ly:-.3});
  const kick=fly&&stT<.4?1-stT/.4:0;if(st=='aim'||st=='run'){oval(c,bx,by+42,46,11,'#0003');ball(c,bx,by,br,ba)}
  oval(c,kx,ky+4,78,14,'#0003');const jump=res&&goal?Math.abs(Math.sin(T*9))*40:0;player(c,kicker,kx,ky-jump,1.32,{t:T,run:st=='run',kick,arms:res&&goal?'up':st=='run'?'run':st=='aim'?'wave':'rest',mouth:res&&goal?'laugh':res?'open':'smile',tilt:kick*-.12,blink:blink(0),lx:st=='aim'?.7:0,ly:.2});
  if(fly)ball(c,bx,by,br,ba);
  chip(c,me,W/2+8,1);chip(c,other,W/2-236,0);
  if(st=='aim'&&stT>.9){const q=((stT-.9)%1.8)/1.8,a=Math.sin(q*Math.PI);if(humanKick())hand(c,BX+q*70,BY+10-q*330,a);if(humanKeep())hand(c,W/2+Math.sin(stT*2.2)*200,G-60,1)}
  if(!humanKick()&&st=='aim'&&stT>.4){const n=Math.ceil((2.4-stT)/.67);if(n>0)banner(c,n,G+160,.9+(.67-(2.4-stT)%.67)*-.25,'#ffd23c')}
  if(res)banner(c,word,G+150,.82*Math.min(1,stT*5)*(1+Math.sin(T*8)*.04),goal?'#ffd23c':'#9fe3ff')}
function drawEnd(c){const y=H*.74,o=winner?[third,winner,winner==me?other:me,fourth,fifth]:[third,me,other,fourth,fifth],hh=winner?[70,150,105,70,70]:[80,120,120,80,80];
  [4,0,3,2,1].forEach(i=>{const x=W/2+([1,2,3,4,0][i]-2)*141,h=hh[i],k=o[i],g=c.createLinearGradient(0,y-h,0,y);g.addColorStop(0,'#fff');g.addColorStop(1,'#cfe3d6');c.fillStyle=g;c.beginPath();c.roundRect(x-68,y-h,136,h+50,[18,18,8,8]);c.fill();c.fillStyle=KID[k].top;c.font='42px Lalezar,Arial';c.textAlign='center';c.fillText(KID[k].name,x,y+22-(h>80?12:0));
    player(c,k,x,y-h-Math.abs(Math.sin(T*7+i))*26,.76,{t:T,arms:'cup',cup:k==winner?1.15:.85,crown:1,mouth:'laugh',nod:Math.sin(T*7+i)*.08})});
  banner(c,'كلكم أبطال!',H*.22,.95+Math.sin(T*4)*.03,'#ffd23c')}
function draw(){const c=X;c.setTransform(S,0,0,S,0,0);field(c);if(mode=='play')drawPlay(c);else if(mode=='end')drawEnd(c);else{net(c)}
  for(const b of bits){c.globalAlpha=Math.min(1,b.l*2);if(b.k=='star')star(c,b.x,b.y,b.r,b.a);else{c.save();c.translate(b.x,b.y);c.rotate(b.a);c.fillStyle=b.c;c.fillRect(-b.r,-b.r*.5,b.r*2,b.r*Math.max(.2,Math.abs(Math.cos(b.a*2))));c.restore()}}c.globalAlpha=1}
function size(){const w=innerWidth,h=innerHeight,d=Math.min(2,devicePixelRatio||1),s=Math.min(w/720,h/1100);cv.width=w*d;cv.height=h*d;W=w/s;H=h/s;S=s*d;cv._s=s;scenery();if(mode=='play')turn()}
/* ---------- اللمس: تحت = الشوّاط يسحب الكورة، فوق = الحارس ---------- */
cv.addEventListener('pointerdown',e=>{e.preventDefault();audio();const p=at(e);if(mode=='end'){spark(p.x,p.y,26,CONF,{v:460});sfx.pop();return}if(mode!='play'||st=='res')return;
  const low=p.y>G+70;if(two?!low:humanKeep())p.role='keep';else if(humanKick()){if(!low&&!two)return shoot(p.x,p.y);p.role='kick';p.sx=p.x;p.sy=p.y}touches.set(e.pointerId,p)});
function swipe(p,up){const dx=p.x-p.sx,dy=p.sy-p.y,l=Math.hypot(dx,dy);if(dy>50&&(up||l>240)){p.role='';shoot(BX+dx/dy*(BY-G+150),G-50-clamp((l-90)/260,0,1)*210)}else if(up&&l<30&&Math.hypot(p.x-BX,p.y-BY)<170)shoot(rnd(GL+50,GR-50),rnd(GT+60,G-40))}
addEventListener('pointermove',e=>{const p=touches.get(e.pointerId);if(!p)return;Object.assign(p,at(e));if(p.role=='kick')swipe(p)});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{const p=touches.get(e.pointerId);if(p&&p.role=='kick'&&n=='pointerup')swipe(p,1);touches.delete(e.pointerId)});
for(const n of['contextmenu','dragstart','selectstart','gesturestart'])addEventListener(n,e=>e.preventDefault());
addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
/* ---------- الاختيار ---------- */
let pick=[];const kidBtns=[...document.querySelectorAll('.kids button')];
function paint(){$('ask').textContent=pick.length?'مين الحارس؟':'مين هيشوط؟';kidBtns.forEach(b=>{const k=b.dataset.k,c=b.querySelector('canvas'),x=c.getContext('2d');b.classList.toggle('on',pick[0]==k);x.setTransform(1.5,0,0,1.5,0,0);x.clearRect(0,0,240,360);player(x,k,120,338,1.02,{t:.3,arms:pick.length?'ready':'up',gloves:pick.length&&pick[0]!=k,mouth:'laugh'})})}
kidBtns.forEach(b=>{const k=b.dataset.k,c=document.createElement('canvas'),n=document.createElement('b');c.width=360;c.height=522;n.textContent=KID[k].name;b.append(c,n);b.onclick=()=>{audio();if(pick[0]==k){pick=[];return paint()}pick.push(k);sfx.pick();if(pick.length==2){try{document.documentElement.requestFullscreen?.()?.catch?.(()=>{})}catch(e){}begin(...pick)}else{paint();say('keep')}}});
{const q=document.createElement('canvas');q.width=q.height=160;const x=q.getContext('2d');ball(x,80,80,76,0);$('pick').style.setProperty('--ball',`url(${q.toDataURL()})`)}
$('modes').onclick=e=>{const n=e.target.dataset.n;if(!n)return;audio();two=n=='2';for(const b of $('modes').children)b.classList.toggle('on',b.dataset.n==n)};
hold($('home'),()=>mode=='menu'?location.href='index.html?v=3'+HASH:menu());hold($('mute'),()=>{muted=!muted;$('mute').classList.toggle('off',muted);if(muted&&window.speechSynthesis)speechSynthesis.cancel()});
$('again').onclick=()=>begin(me,other);$('change').onclick=menu;
document.addEventListener('visibilitychange',()=>{if(AC)document.hidden?AC.suspend():AC.resume();touches.clear()});
addEventListener('resize',size);size();paint();
document.fonts?.load('40px Lalezar','ريو').then(()=>{for(const k in cache)if(/j[bf]$/.test(k))delete cache[k];scenery();if(mode=='menu')paint()}).catch(()=>{});
let last=0;function loop(n){const dt=Math.min(.05,(n-last)/1000||.016);last=n;step(dt);draw();requestAnimationFrame(loop)}requestAnimationFrame(loop);
