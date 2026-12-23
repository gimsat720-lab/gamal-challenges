/* سباق الأبطال: كل ولد يدوس على حارته، واللي محدش يلمسه الموبايل بيسوقه */
const RACE={length:26000,top:520,turbo:760,turboTime:1.6};
const LANES=['rio','ozo','zizo','luca'],TOP=128;let LH,Z,bgs,cars,order=[],count=0,items;
const hills=[];{const r=rng(12);for(let x=1100;x<RACE.length-900;x+=rnd2(r,620,1150))hills.push({x,t:r()>.5?'ramp':'bump'})}
function rnd2(r,a,b){return a+r()*(b-a)}
function gy(x){for(const h of hills){const d=x-h.x;if(d>-10&&d<330){if(h.t=='ramp'&&d>=0&&d<210)return 78*Math.pow(d/210,1.6);if(h.t=='bump'&&d>=0&&d<320)return 52*Math.sin(d/320*Math.PI)**2}}return 0}
function reset(){count=3.2;order=[];cars=LANES.map((k,i)=>({k,x:0,y:0,vy:0,v:0,a:0,spin:0,turbo:0,gas:0,human:0,stars:0,done:0,happy:0,seed:i*2.1}));const r=rng(4);
  items=LANES.map(()=>{const l=[];for(const h of hills){if(h.t=='ramp')for(let j=0;j<3;j++)l.push({t:'star',x:h.x+250+j*95,y:150+[0,26,8][j]});else l.push({t:'star',x:h.x+160,y:125})}for(let x=900;x<RACE.length-700;x+=1500)l.push({t:'fuel',x:x+420*r(),y:0});return l.map(o=>({...o}))})}
function scenery(){LH=(H-TOP)/4;Z=Math.min(1.12,LH/345);
  bgs=[['#7fd3ee','#e9fbff','#53b86a','#3a9a54'],['#ffc56e','#fff0c4','#eebb6c','#d59a48'],['#a58be0','#ffd3e4','#4fb7c9','#3192ab'],['#2b3f8f','#e58fb1','#5b4a8a','#46386f']].map((p,i)=>{const w=1200,h=Math.ceil(LH),k=document.createElement('canvas');k.width=w;k.height=h;const c=k.getContext('2d'),g=c.createLinearGradient(0,0,0,h),r=rng(30+i),b=h-96*Z;g.addColorStop(0,p[0]);g.addColorStop(.75,p[1]);c.fillStyle=g;c.fillRect(0,0,w,h);
    if(i==0)for(let x=0;x<w;x+=150){oval(c,x+75,b+10,120,60+r()*40,p[3]);const y=b-34;line(c,12,'#8a5a35',x+60,b,x+60,y);disc(c,x+60,y-30,38,'#2f9150');disc(c,x+42,y-12,26,'#3aa65e')}
    if(i==1)for(const[x,s]of[[180,120],[430,80],[760,140],[1030,90]]){c.fillStyle='#e2a350';c.beginPath();c.moveTo(x-s,b);c.lineTo(x,b-s);c.lineTo(x+s*.3,b);c.fill();c.fillStyle='#bd7c35';c.beginPath();c.moveTo(x+s*.3,b);c.lineTo(x,b-s);c.lineTo(x+s,b);c.fill()}
    if(i==2){c.fillStyle='#3aa0c4';c.fillRect(0,b-60,w,80);for(let j=0;j<40;j++){const lx=r()*w,ly=b-52+r()*48;line(c,3,'#ffffff77',lx,ly,lx+26,ly)};for(const x of[200,620,1000]){c.fillStyle='#fff';c.beginPath();c.moveTo(x,b-130);c.lineTo(x,b-52);c.lineTo(x+52,b-52);c.fill();c.fillStyle='#e2344d';c.beginPath();c.moveTo(x-8,b-112);c.lineTo(x-8,b-52);c.lineTo(x-44,b-52);c.fill();line(c,14,'#7a4a2c',x-40,b-42,x+44,b-42)}}
    if(i==3){disc(c,860,b-150*Z,26,'#fff6cf');for(let j=0;j<26;j++)disc(c,r()*w,r()*(b-90),2+r()*2,'#ffffffbb');let x=0;while(x<w){const bw=Math.min(60+r()*50,w-x),bh=40+r()*62;c.fillStyle=r()>.5?'#3a2f6b':'#33295f';c.fillRect(x,b-bh,bw+1,bh);for(let a=10;a<bw-12;a+=20)for(let q=10;q<bh-10;q+=22)if(r()>.35){c.fillStyle='#ffd27a';c.fillRect(x+a,b-bh+q,9,12)}x+=bw}}
    c.fillStyle=p[2];c.fillRect(0,b,w,h-b);return k})}
function start(){mode='play';reset();$('start').hidden=true;$('end').hidden=true;touch.clear()}
const touch=new Map(),laneAt=y=>clamp(Math.floor((y-TOP)/LH),0,3);
cv.addEventListener('pointerdown',e=>{e.preventDefault();audio();const p=at(e);if(mode=='end'){spark(p.x,p.y,24,CONF,{v:440});sfx.pop();return}if(mode!='play')return;const l=laneAt(p.y);touch.set(e.pointerId,l);cars[l].human=1;cars[l].gas=.45;if(!count)tone(150,.12,{to:260,type:'sawtooth',vol:.05})});
addEventListener('pointermove',e=>{if(touch.has(e.pointerId))touch.set(e.pointerId,laneAt(at(e).y))});for(const n of['pointerup','pointercancel'])addEventListener(n,e=>touch.delete(e.pointerId));
const sx=(c)=>W*.3;
function step(dt){if(mode=='menu')return;if(mode=='end'){if(Math.random()<dt*2.5)spark(rnd(60,W-60),rnd(80,H*.35),20,CONF,{v:380,k:Math.random()>.5?'star':'conf'});if((endT+=dt)>2)$('end').hidden=false;return}
  if(count){const o=Math.ceil(count);count=Math.max(0,count-dt);const n=Math.ceil(count);if(n!=o){if(n)tone(440,.2,{type:'triangle',vol:.3});else{tone(880,.5,{type:'triangle',vol:.35});say('go')}}return}
  const hs=cars.filter(c=>c.human&&!c.done),lead=hs.length?Math.max(...hs.map(c=>c.x)):0;
  cars.forEach((c,i)=>{const held=[...touch.values()].includes(i);c.gas=Math.max(0,c.gas-dt);c.turbo=Math.max(0,c.turbo-dt);c.happy=Math.max(0,c.happy-dt);let want=c.human?(held||c.gas?RACE.top:150):RACE.top*(.72+.1*Math.sin(T*.7+c.seed));
    if(!c.human&&hs.length)want=clamp(want+(lead-60-c.x)*.5,170,RACE.top*.97);if(c.turbo)want=RACE.turbo;if(c.done)want=Math.max(0,RACE.top*(1-(T-c.done)*.9));
    c.v=lerp(c.v,want,1-Math.exp(-(want>c.v?2.6:1.8)*dt));c.x+=c.v*dt;c.spin+=c.v*dt/33;
    const g=gy(c.x),sl=(gy(c.x+14)-gy(c.x-14))/28;c.vy-=1250*dt;c.y+=c.vy*dt;const land=c.air&&c.y<=g;if(c.y<=g){if(land&&c.vy<-260){sfx.stomp();puff(c,i)}c.y=g;c.vy=Math.max(0,sl)*c.v;c.air=0;c.a=lerp(c.a,-Math.atan(sl),1-Math.exp(-14*dt))}else{if(c.y-g>12)c.air=1;c.a=lerp(c.a,clamp(-c.vy/1600,-.3,.3),1-Math.exp(-5*dt))}
    for(const o of items[i])if(!o.got&&Math.abs(o.x-c.x)<115&&(o.t=='fuel'||Math.abs(o.y-c.y-90)<120)){o.got=1;const[px,py]=pos(i,o.x-c.x,o.y+60);if(o.t=='star'){c.stars++;c.happy=.8;sfx.pick();spark(px,py,7,['#ffd23c'],{k:'star',v:210})}else{c.turbo=RACE.turboTime;c.happy=RACE.turboTime;sfx.whoosh();sfx.star();spark(px,py,14,['#ff6a1f','#ffd23c'],{v:300})}}
    if(!c.done&&c.x>=RACE.length){c.done=T;c.happy=9;order.push(c.k);const[px,py]=pos(i,0,140);spark(px,py,36,CONF,{v:460,up:160});if(order.length==1){sfx.fan();sfx.crowd()}else sfx.star();lastSay=-9;say(c.k)}});
  if(order.length==4&&T-cars.find(c=>c.k==order[3]).done>1.3)finish()}
let endT=0;function finish(){mode='end';endT=0;lastSay=-9;say('end');sfx.fan();touch.clear();spark(W/2,H*.4,70,CONF,{v:680,up:260})}
function pos(i,dx,h){return[W*.3+dx*Z,TOP+(i+1)*LH-(46+h)*Z]}
function puff(c,i){const[x,y]=pos(i,-70,8);spark(x,y,6,['#e8e2d6','#cfc6b4'],{k:'dot',v:130})}
function lane(c,i){const q=cars[i],y0=TOP+i*LH,k=bgs[i];c.save();c.beginPath();c.rect(0,y0,W,LH);c.clip();const o=(q.x*.25)%1200;for(let x=-o;x<W;x+=1200)c.drawImage(k,x,y0);
  c.translate(W*.3,y0+LH-46*Z);c.scale(Z,Z);const L=-W*.3/Z-20,R=W*.7/Z+20;
  c.beginPath();c.moveTo(L,60);for(let x=L;x<=R;x+=12)c.lineTo(x,-gy(q.x+x));c.lineTo(R,60);c.fillStyle='#4a5560';c.fill();
  c.beginPath();for(let x=L;x<=R;x+=12)c[x==L?'moveTo':'lineTo'](x,-gy(q.x+x)+3);c.lineWidth=8;c.strokeStyle='#f4f1e6';c.stroke();for(let x=L-((q.x+L)%130+130)%130;x<R;x+=130){c.fillStyle='#ffd23c';c.fillRect(x,28,66,7)}
  for(const h of hills)if(h.t=='ramp'){const d=h.x-q.x;if(d>L-220&&d<R)for(let j=0;j<3;j++){const e=h.x+50+j*50;line(c,9,'#ffd23c',e-q.x-12,-gy(e-12)+26,e-q.x,-gy(e)+16,e-q.x-4,-gy(e-4)+38)}}
  const f=RACE.length-q.x;if(f<R+100&&f>L-100){for(const e of[0,1])for(let j=0;j<4;j++)for(let m=0;m<2;m++){c.fillStyle=(j+m)%2?'#fff':'#20262c';c.fillRect(f+m*14,-240+j*60+e*30,14,30);c.fillStyle=(j+m)%2?'#20262c':'#fff';c.fillRect(f+m*14,-240+j*60+(1-e)*30,14,30)}c.fillStyle='#e2344d';c.beginPath();c.roundRect(f-76,-292,180,58,14);c.fill();c.fillStyle='#fff';c.font='44px Lalezar,Arial';c.textAlign='center';c.fillText('النهاية',f+14,-249)}
  for(const it of items[i]){const d=it.x-q.x;if(it.got||d<L-60||d>R+60)continue;const b=Math.sin(T*4+it.x)*6;if(it.t=='star')star(c,d,-it.y-26+b,25,Math.sin(T*2+it.x)*.3);else{c.save();c.translate(d,-gy(it.x)-46+b);c.fillStyle='#e2344d';c.beginPath();c.roundRect(-27,-34,54,68,10);c.fill();line(c,9,'#e2344d',-14,-44,14,-44);line(c,10,'#ffd23c',20,-38,34,-52);lock(c,0,-20,20,8,0,24,1,'#fff');c.fillStyle='#ffd23c';c.beginPath();c.moveTo(6,-24);c.lineTo(-14,6);c.lineTo(-1,6);c.lineTo(-6,26);c.lineTo(14,-5);c.lineTo(1,-5);c.fill();c.restore()}}
  oval(c,0,-gy(q.x)+6,130,10,'#0003');const held=q.human&&([...touch.values()].includes(i)||q.gas);car(c,q.k,0,-q.y+4+(q.v>60?Math.sin(T*30+i)*1.4:Math.sin(T*18+i)*.8),1,{t:T,a:q.a,spin:q.spin,turbo:q.turbo>0,mouth:q.happy||q.air||q.done?'laugh':'smile',nod:Math.sin(T*6+i)*.04-(held?.05:0),crown:q.done&&order[0]==q.k});
  c.restore();if(mode=='menu'){c.fillStyle='#fff';c.fillRect(0,y0-4,W,8);return}c.fillStyle=KID[q.k].top;c.beginPath();c.roundRect(W-150,y0+14,136,54,27);c.fill();c.fillStyle='#fff';c.font='40px Lalezar,Arial';c.textAlign='center';c.fillText(KID[q.k].name,W-82,y0+55);
  c.fillStyle='#fff';c.fillRect(0,y0-4,W,8);
  if(!q.human&&!order.length&&(count||T%6<2.2)){const s=1+Math.sin(T*9)*.12,hx=W*.72,hy=y0+LH*.5;c.save();c.translate(hx,hy);c.scale(s,s);c.rotate(-.25);for(const[w,col]of[[30,'#14431f'],[22,'#fff']]){line(c,w,col,0,0,0,52);line(c,w+22,col,8,66,14,82)}c.restore()}}
function draw(c){if(mode=='end'){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1d7fc4');g.addColorStop(.7,'#8fd8ea');c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='#53b86a';c.fillRect(0,H*.74,W,H);return podium(c,order)}
  c.fillStyle='#14304a';c.fillRect(0,0,W,TOP);for(let i=0;i<4;i++)lane(c,i);
  const a=132,b=W-132;line(c,16,'#ffffff33',a,64,b,64);for(let j=0;j<6;j++){c.fillStyle=j%2?'#fff':'#20262c';c.fillRect(b+(j%2)*9,40+Math.floor(j/2)*16,9,16);c.fillStyle=j%2?'#20262c':'#fff';c.fillRect(b+(j%2)*9,48+Math.floor(j/2)*16,9,8)}
  [...cars].sort((p,q)=>p.x-q.x).forEach(q=>{const x=lerp(a,b,clamp(q.x/RACE.length,0,1));disc(c,x,64,37,KID[q.k].top);c.save();c.translate(x,68);c.scale(.33,.33);photo(c,q.k,{mouth:'smile'});c.restore()});
  if(mode=='play'&&count)banner(c,Math.ceil(count),H*.55,1.5,'#ffd23c');else if(mode=='play'&&!order.length&&cars[0].x+cars[1].x<900)banner(c,'يلا!',H*.55,1.2,'#ffd23c')}
reset();$('go').onclick=()=>{audio();full();start()};$('again').onclick=start;$('more').onclick=goHub;boot(step,draw,scenery);
