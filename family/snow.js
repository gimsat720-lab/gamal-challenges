/* حرب كور التلج: لولي بترمي على اللي يطلع من ورا التلج. واحد، أو اتنين كل واحد في نصه */
const SN={round:22,up:[1.9,1.5,1.15],every:[.85,.68,.52]};
let two=0,lvl=0,st='go',stT=0,left=SN.round,holes=[],balls=[],flakes=[],score=[0,0],nextP=[0,0],bg,endT=0,best=0,rec=false,thr=[],toss=[0,0],pops=0;
try{best=+localStorage.getItem('snowBest')||0}catch(e){}
const STAR=3,TX=i=>two?W*(i?.76:.24):W/2,TY=()=>H*.965,half=x=>two&&x>W/2?1:0;
function scenery(){const old=holes;holes=[];for(let r=0;r<3;r++)for(let i=0;i<2;i++)holes.push({k:null,up:0,st:'down',t:0,...old[r*2+i],x:W/2+(i?1:-1)*Math.min(W*.27,300)*(1-.1*(2-r)),y:H*(.36+r*.135),z:.66+r*.1,s:i});
  if(!flakes.length)for(let i=0;i<60;i++)flakes.push([Math.random(),Math.random(),rnd(3,8),rnd(.04,.1)]);
  bg=document.createElement('canvas');bg.width=W;bg.height=H;const c=bg.getContext('2d'),hz=H*.27,r=rng(12);let g=c.createLinearGradient(0,0,0,hz);g.addColorStop(0,'#2f6fc4');g.addColorStop(1,'#bfe6fb');c.fillStyle=g;c.fillRect(0,0,W,hz+80);disc(c,W*.76,hz*.5,46,'#fff6cf');
  for(const[x,w,h]of[[.12,250,170],[.5,320,220],[.9,280,180]]){c.fillStyle='#8fb8dc';c.beginPath();c.moveTo(W*x-w,hz+30);c.lineTo(W*x,hz-h);c.lineTo(W*x+w,hz+30);c.fill();c.fillStyle='#fff';c.beginPath();c.moveTo(W*x-w*.3,hz-h*.62);c.lineTo(W*x,hz-h);c.lineTo(W*x+w*.3,hz-h*.62);c.lineTo(W*x+w*.12,hz-h*.7);c.lineTo(W*x,hz-h*.56);c.lineTo(W*x-w*.13,hz-h*.7);c.fill()}
  g=c.createLinearGradient(0,hz,0,H);g.addColorStop(0,'#eaf6ff');g.addColorStop(1,'#c3def3');c.fillStyle=g;c.beginPath();c.moveTo(0,hz+16);for(let x=0;x<W+20;x+=20)c.lineTo(x,hz+16+Math.sin(x/110)*13);c.lineTo(W+20,H);c.lineTo(0,H);c.fill();
  for(let x=20;x<W;x+=78){const y=hz+30+r()*24,z=.75+r()*.5;c.fillStyle='#7a4a2c';c.fillRect(x-6,y-14,12,22);for(let i=0;i<3;i++){c.fillStyle=i%2?'#2f8a5b':'#23744a';c.beginPath();c.moveTo(x-42*z+i*8,y-10-i*32*z);c.lineTo(x,y-66*z-i*32*z);c.lineTo(x+42*z-i*8,y-10-i*32*z);c.fill()}c.fillStyle='#fff';c.beginPath();c.moveTo(x-13*z,y-108*z);c.lineTo(x,y-130*z);c.lineTo(x+13*z,y-108*z);c.fill()}
  for(let i=0;i<W/9;i++)disc(c,r()*W,hz+90+r()*(H-hz-90),2+r()*3,'#ffffffb0');
  if(two){c.setLineDash([26,22]);line(c,8,'#4f9fe0',W/2,hz+90,W/2,H);c.setLineDash([])}
  {const x=W/2,y=H*.5;if(!two){disc(c,x,y,44,'#fff');disc(c,x,y-62,30,'#fff');for(const e of[-1,1])disc(c,x+e*10,y-68,4,'#22303c'),line(c,5,'#7a4a2c',x+e*40,y-10,x+e*76,y-44);lock(c,x,y-60,x+14,y-60,x+30,y-55,6,'#ff8a1f');RR(c,x-28,y-40,56,13,6,'#e2344d');RR(c,x-22,y-116,44,32,5,'#22303c');RR(c,x-34,y-90,68,9,4,'#22303c')}}}
function start(n){two=n;thr=n?['loli','jojo']:['loli'];lvl=0;score=[0,0];rec=false;mode='play';$('start').hidden=$('end').hidden=true;scenery();round()}
function round(){st='go';stT=0;left=SN.round;balls=[];nextP=[0,.35];pops=0;holes.forEach(h=>Object.assign(h,{k:null,up:0,st:'down',t:0}));sfx.whistle();lastSay=-9;say(lvl?'go':'snow')}
function pop(s){const free=holes.filter(h=>h.st=='down'&&h.up<.03&&(!two||h.s==s)),ks=NAMES.filter(k=>!thr.includes(k)&&!holes.some(h=>h.k==k&&h.st!='down'&&(!two||h.s==s)));if(!free.length||!ks.length)return;const h=free[Math.floor(Math.random()*free.length)];Object.assign(h,{k:ks[Math.floor(Math.random()*ks.length)],st:'up',t:0,gold:++pops%7==0,fx:[...Array(7)].map(()=>[rnd(-66,66),rnd(-80,20),rnd(15,30)])});tone(520,.1,{to:760,vol:.12})}
const hy=h=>h.y+58*h.z+(1-h.up)*330*h.z-150*h.z;
cv.addEventListener('pointerdown',e=>{e.preventDefault();audio();const p=at(e);if(mode=='menu')return;if(mode=='end'||st!='play'){spark(p.x,p.y,18,['#fff','#bfe6fb','#ffd23c'],{v:380,k:'dot'});sfx.pop();return}
  const s=half(p.x);if(balls.filter(b=>b.s==s&&!b.done).length>2)return;let tg=null,bd=1e9;for(const h of holes){if(h.st!='up'||two&&h.s!=s)continue;const d=Math.hypot(p.x-h.x,p.y-hy(h));if(d<165*h.z+34&&d<bd)bd=d,tg=h}
  toss[s]=1;sfx.whoosh();balls.push({s,x0:TX(s)+60,y0:TY()-190,x:p.x,y:Math.min(p.y,H*.8),tg,t:0})});
function step(dt){if(mode=='menu')return;for(const f of flakes){f[1]=(f[1]+f[3]*dt)%1}toss=toss.map(v=>Math.max(0,v-dt*4));
  if(mode=='end'){if(Math.random()<dt*2.5)spark(rnd(60,W-60),rnd(80,H*.35),20,CONF,{v:380,k:'star'});if((endT+=dt)>1.6)$('end').hidden=false;return}
  stT+=dt;if(st=='go'&&stT>1.7){st='play';stT=0;tone(880,.4,{type:'triangle',vol:.3})}
  if(st=='play'){left-=dt;for(let s=0;s<=two;s++)if((nextP[s]-=dt)<0&&left>.8){pop(s);nextP[s]=SN.every[lvl]*(two?1.35:1)*rnd(.8,1.25)}if(left<=0){st='done';stT=0;sfx.fan();sfx.crowd()}}
  if(st=='done'&&stT>2.6){if(++lvl>2)finish();else round()}
  for(const h of holes){h.t+=dt;if(h.st=='up'&&(h.t>SN.up[lvl]||st=='done'))h.st='down';if(h.st=='hit'&&h.t>.85){h.st='down';h.t=0}h.up=lerp(h.up,h.st=='down'?0:1,1-Math.exp(-12*dt))}
  for(const b of balls){b.t+=dt/.26;if(b.tg&&b.tg.st=='up'){b.x=b.tg.x;b.y=hy(b.tg)}if(b.t>=1&&!b.done){b.done=1;const h=b.tg&&b.tg.st=='up'?b.tg:null;spark(b.x,b.y,h?18:9,['#fff','#dff1ff'],{k:'dot',v:h?330:190});sfx.puff();
      if(h){h.st='hit';h.t=0;const n=h.gold?STAR:1;score[b.s]+=n;h.n=n;sfx.pick();sfx.giggle(h.k=='jojo'?1.5:1.1);if(h.gold){sfx.star();spark(h.x,b.y,16,CONF,{k:'star',v:420})}}}}
  balls=balls.filter(b=>!b.done)}
function finish(){mode='end';endT=0;if(!two&&score[0]>best){rec=best>0;best=score[0];try{localStorage.setItem('snowBest',best)}catch(e){}}sfx.fan();lastSay=-9;say('end')}
function mound(c,x,y,z){c.save();c.translate(x,y);c.scale(z,z);oval(c,0,22,178,24,'#8fb8dc66');const g=c.createLinearGradient(0,-80,0,30);g.addColorStop(0,'#fff');g.addColorStop(1,'#cfe6f7');c.fillStyle=g;c.beginPath();c.moveTo(-172,26);c.quadraticCurveTo(-160,-34,-104,-32);c.quadraticCurveTo(-70,-84,-6,-66);c.quadraticCurveTo(54,-92,92,-38);c.quadraticCurveTo(158,-36,172,26);c.quadraticCurveTo(0,44,-172,26);c.fill();oval(c,-60,-36,30,9,'#fff',-.4);c.restore()}
function draw(c){c.drawImage(bg,0,0);
  for(const h of holes){if(h.k&&h.up>.02){const z=h.z,hit=h.st=='hit',f=h.y+58*z+(1-h.up)*330*z,wob=hit?Math.sin(T*30)*7:0;c.save();c.beginPath();c.rect(0,0,W,h.y);c.clip();player(c,h.k,h.x+wob,f,z,{t:T,arms:hit?'ready':'up',mouth:hit||h.gold?'laugh':'smile',crown:h.gold,tilt:hit?Math.sin(T*14)*.08:Math.sin(T*5+h.x)*.05});
      if(hit)for(const[a,b,r]of h.fx)disc(c,h.x+wob+a*z,f+(-192+b)*z,r*z,'#fff');c.restore();if(hit)label(c,'+'+AR(h.n),h.x+92*z,f-330*z-h.t*46,58,'#ffd23c','#1d4f86')}
    mound(c,h.x,h.y,h.z)}
  if(mode=='menu'){c.fillStyle='#1d4f8640';c.fillRect(0,0,W,H);['foaa','jojo','mizo','rio'].forEach((k,i)=>{const x=W/2+[-1,1,-1,1][i]*Math.min(W*.27,300),y=H*(i<2?.4:.56),z=.72,b=Math.max(0,Math.sin(T*1.6+i*1.7));c.save();c.beginPath();c.rect(0,0,W,y);c.clip();if(k)player(c,k,x,y+58*z+(1-b)*300*z,z,{t:T+i,arms:'up',mouth:'laugh'});c.restore();mound(c,x,y,z)});player(c,'loli',W/2,H*.8,1.15,{t:T,arms:'wave'});disc(c,W/2+104,H*.8-190-Math.sin(T*10)*14,27,'#fff');if(best)label(c,'أعلى نتيجة '+AR(best),W/2,H*.8+52,42,'#ffd23c','#1d4f86');return}
  if(mode=='end'){c.fillStyle='#1d4f8655';c.fillRect(0,0,W,H);const d=score[0]-score[1],w=two?(d?thr[d>0?0:1]:null):'loli';banner(c,two?(w?KID[w].name+(w=='loli'?' كسبت!':' كسب!'):'تعادل!'):rec?'رقم جديد!':'برافو لولي!',H*.2,.86+Math.sin(T*4)*.03,'#ffd23c');label(c,two?`لولي ${AR(score[0])}  •  جوجو ${AR(score[1])}`:`${AR(score[0])} نقطة  •  أعلى نتيجة ${AR(best)}`,W/2,H*.2+92,50,'#fff','#1d4f86');
    NAMES.filter(k=>k!='loli'&&k!='jojo').forEach((k,i)=>player(c,k,W/2+(i-1)*Math.min(225,W*.31),H*.56,.85,{t:T+i,arms:'up',mouth:'laugh'}));['loli','jojo'].forEach((k,i)=>player(c,k,W/2+(i?1:-1)*Math.min(135,W*.19),H*.8-Math.abs(Math.sin(T*6+i))*26,1.2,{t:T,arms:'up',mouth:'laugh',crown:two?k==w:k=='loli'}));return}
  for(let s=0;s<=two;s++){const x=TX(s),k=thr[s],q=toss[s];oval(c,x,TY()+4,76,13,'#8fb8dc88');player(c,k,x,TY(),two?.86:1,{t:T,arms:q>.4?'up':'rest',mouth:q||st=='done'?'laugh':'smile',tilt:q*.14});if(!q)disc(c,x+66,TY()-54,22,'#fff')}
  for(const b of balls){const q=Math.min(1,b.t),x=lerp(b.x0,b.x,q),y=lerp(b.y0,b.y,q)-Math.sin(q*Math.PI)*70;disc(c,x,y,lerp(30,19,q),'#fff');oval(c,x+5,y+6,12,8,'#cfe6f7')}
  c.fillStyle='#fff';c.globalAlpha=.85;for(const f of flakes){c.beginPath();c.arc(((f[0]*W+Math.sin(T+f[2]*9)*24)+W)%W,f[1]*H,f[2]*.8,0,TAU);c.fill()}c.globalAlpha=1;
  const bw=Math.min(W-250,560);RR(c,W/2-bw/2-5,36,bw+10,28,14,'#fff');RR(c,W/2-bw/2,41,Math.max(18,bw*clamp(left/SN.round,0,1)),18,9,left<5?'#e2344d':'#2f8fe0');
  if(two)[0,1].forEach(s=>label(c,KID[thr[s]].name+' '+AR(score[s]),TX(s),136,56,KID[thr[s]].top,'#fff'));else label(c,AR(score[0]),W/2,142,80,'#ffd23c','#1d4f86');
  if(st=='go'){banner(c,lvl?'أسرع!':'استعد!',H*.27,Math.min(1,stT*5),'#ffd23c');if(!lvl){label(c,'دوس على اللي يطلع من ورا التلج',W/2,H*.27+84,46,'#fff','#1d4f86');label(c,'أبو تاج بـ ٣ نقط',W/2,H*.27+140,40,'#ffd23c','#1d4f86')}}
  if(st=='done')banner(c,lvl<2?'برافو!':'خلصت!',H*.27,Math.min(1,stT*5),'#ffd23c')}
$('one').onclick=()=>{audio();full();start(0)};$('two').onclick=()=>{audio();full();start(1)};$('again').onclick=()=>start(two);$('more').onclick=goHub;boot(step,draw,scenery);
