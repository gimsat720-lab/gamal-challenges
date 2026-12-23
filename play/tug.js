/* شد الحبل: اتنين ضد اتنين، 3 جولات، والفرق بتتلخبط كل جولة. اللي محدش يلمس ناحيته الموبايل بيشد مكانه */
const TUG={rounds:3,tapPower:1,phone:.7};let teams=[[],[]],pos=0,pw=[0,0],human=[0,0],round=0,wins={},st='go',stT=0,win=0,bg,GY,z=.84,hitT=[0,0],endT=0,deck=[],bias=0;
const PAIRS=[[['luca','zizo'],['rio','ozo']],[['luca','ozo'],['zizo','rio']],[['luca','rio'],['ozo','zizo']]];
const touch=new Map(),side=x=>x<W/2?0:1;
function scenery(){GY=H*.62;bg=document.createElement('canvas');bg.width=W;bg.height=H;const c=bg.getContext('2d'),hz=GY-330,g=c.createLinearGradient(0,0,0,hz);g.addColorStop(0,'#2f9fe0');g.addColorStop(1,'#d8f3fb');c.fillStyle=g;c.fillRect(0,0,W,hz);disc(c,W*.8,hz-150,52,'#fff3b0');
  const q=c.createLinearGradient(0,hz,0,hz+140);q.addColorStop(0,'#1f7fc0');q.addColorStop(1,'#56cfd6');c.fillStyle=q;c.fillRect(0,hz,W,140);const r=rng(6);for(let i=0;i<W/22;i++){const x=r()*W,y=hz+12+r()*105;line(c,3,'#ffffff88',x,y,x+28,y)}
  for(const x of[W*.25,W*.6]){c.fillStyle='#fff';c.beginPath();c.moveTo(x,hz-66);c.lineTo(x,hz+8);c.lineTo(x+46,hz+8);c.fill();line(c,11,'#a3243b',x-28,hz+17,x+38,hz+17)}
  const s=c.createLinearGradient(0,hz+120,0,H);s.addColorStop(0,'#fbe7b8');s.addColorStop(1,'#eebf78');c.fillStyle=s;c.beginPath();c.moveTo(0,hz+130);for(let x=0;x<=W;x+=20)c.lineTo(x,hz+130+Math.sin(x/70)*8);c.lineTo(W,H);c.lineTo(0,H);c.fill();for(let i=0;i<W/5;i++)disc(c,r()*W,hz+160+r()*(H-hz-160),2,'#d39f5a88');
  for(const e of[-1,1]){const x=e<0?26:W-26,y=hz+170;line(c,24,'#9a6a3c',x,y,x-e*10,y-150,x-e*34,y-270);for(let i=0;i<7;i++){const a=(-200+i*36)*Math.PI/180;lock(c,x-e*34,y-270,x-e*34+Math.cos(a)*80,y-315+Math.sin(a)*40,x-e*34+Math.cos(a)*145,y-255+Math.sin(a)*70,17,i%2?'#2f9150':'#45b56c')}}
  oval(c,W/2,GY+10,104,24,'#2f8fb8');oval(c,W/2,GY+7,96,20,'#66d2e3');oval(c,W/2-24,GY+2,30,5,'#ffffff99')}
function startGame(){mode='play';round=0;wins={};NAMES.forEach(n=>wins[n]=0);deck=[...PAIRS].sort(()=>Math.random()-.5);$('start').hidden=$('end').hidden=true;newRound()}
function newRound(){teams=deck[round%3].map(t=>[...t]);if(Math.random()>.5)teams.reverse();bias=(Math.random()>.5?1:-1)*rnd(.25,.4);pos=0;pw=[0,0];human=[0,0];touch.clear();st='go';stT=0;sfx.whistle()}
cv.addEventListener('pointerdown',e=>{e.preventDefault();audio();const p=at(e);if(mode=='end'){spark(p.x,p.y,24,CONF,{v:440});sfx.pop();return}if(mode!='play'||st!='pull')return;const s=side(p.x);touch.set(e.pointerId,s);human[s]=1;pw[s]=Math.min(5,pw[s]+TUG.tapPower);hitT[s]=1;tone(s?300:240,.09,{to:s?390:320,type:'triangle',vol:.2});spark(p.x,p.y,4,['#fff','#ffd23c'],{k:'star',v:170})});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>touch.delete(e.pointerId));
function step(dt){if(mode=='menu')return;for(const i of[0,1])hitT[i]=Math.max(0,hitT[i]-dt*5);if(mode=='end'){if(Math.random()<dt*2.5)spark(rnd(60,W-60),rnd(80,H*.35),20,CONF,{v:380,k:Math.random()>.5?'star':'conf'});if((endT+=dt)>2)$('end').hidden=false;return}
  const o=stT;stT+=dt;
  if(st=='go'){if(stT>2.6){st='pull';stT=0;tone(880,.5,{type:'triangle',vol:.35});say('go')}else if(Math.floor(stT/.87)>Math.floor(o/.87))tone(440,.2,{type:'triangle',vol:.3});return}
  if(st=='pull'){const held=[...touch.values()];for(const i of[0,1]){pw[i]*=Math.exp(-1.6*dt);if(held.includes(i))pw[i]=Math.max(pw[i],.8);if(!human[i]){const t=human[1-i]?pw[1-i]*TUG.phone+.15+Math.sin(T*2.3)*.25:1+Math.sin(T*(1.3+i*.4)+i*2)*.5+(i?bias:-bias);pw[i]=lerp(pw[i],Math.max(0,t),1-Math.exp(-4*dt))}}
    pos+=(pw[1]-pw[0])*.12*(1+stT*.03)*dt;if(Math.random()<dt*7)spark(W/2+(Math.random()>.5?1:-1)*rnd(130,300),GY,2,['#f6dba4','#e0b26c'],{k:'dot',v:110});
    if(Math.abs(pos)>=1){win=pos>0?1:0;pos=win?1:-1;st='won';stT=0;teams[win].forEach(n=>wins[n]++);sfx.fan();sfx.crowd();cheer=2;lastSay=-9;say(teams[win][0]);touch.clear();spark(W/2,GY-20,40,['#66d2e3','#ffffff','#2f8fb8'],{k:'dot',v:480,up:240});spark(W/2+(win?1:-1)*200,GY-200,40,CONF,{v:460,up:180})}}
  else{if(o<1&&stT>=1){lastSay=-9;say(teams[win][1]);sfx.giggle(1.2)}if(stT>3.6){round++;if(round>=TUG.rounds){mode='end';endT=0;lastSay=-9;say('end');sfx.fan();spark(W/2,H*.4,70,CONF,{v:680,up:260})}else newRound()}}}
function draw(c){c.drawImage(bg,0,0);if(mode=='end')return podium(c,[...NAMES].sort((a,b)=>wins[b]-wins[a]));if(mode=='menu')teams=PAIRS[0];
  const won=st=='won'&&mode=='play',cx=W/2+pos*92,ry=GY-84*z,L=cx-330,R=cx+330,slack=won?22:0;
  if(!won||stT<.5)line(c,13,'#8a5a2b',L,ry+3,cx,ry+3+slack,R,ry+3),line(c,8,'#d9a35c',L,ry,cx,ry+slack,R,ry);
  if(!won){c.fillStyle='#e2344d';c.beginPath();c.moveTo(cx-15,ry);c.lineTo(cx+15,ry);c.lineTo(cx+15,ry+62);c.lineTo(cx,ry+48);c.lineTo(cx-15,ry+62);c.fill()}
  for(const s of[0,1])for(const j of[1,0]){const k=teams[s][j],d=s?1:-1,lost=won&&win!=s,w=won&&win==s;let x=cx+d*(116+j*126),y=GY+(j?-8:6),tilt=d*(.13+Math.min(.22,pw[s]*.07))+Math.sin(T*16+j)*.02*(st=='pull'&&mode=='play'?1:.2);if(mode=='menu'||st=='go')tilt=d*.1;
    if(w){y-=Math.abs(Math.sin(T*9+j))*48;tilt=Math.sin(T*9+j)*.08}if(lost){const q=clamp(stT/.35,0,1);x=lerp(x,W/2+d*(18+j*92),q);y+=q*(j?0:12);tilt=lerp(tilt,-d*(j?.12:.22),q)}
    oval(c,x,GY+(j?-4:10),60,10,'#0002');player(c,k,x,y,z,{t:T,tilt,arms:w?'up':lost?'wave':s?'pullL':'pullR',mouth:w||lost?'laugh':pw[s]>1.4?'laugh':'smile',nod:lost?Math.sin(T*10)*.08:0});
    if(lost&&!j){for(let i=0;i<5;i++)disc(c,x-50+i*25,GY+2-Math.abs(Math.sin(T*8+i))*16,6,'#66d2e3')}}
  if(mode=='menu')return;
  const col=[KID[teams[0][0]].top,KID[teams[1][0]].top],bw=Math.min(W-260,900);c.fillStyle='#fff';c.beginPath();c.roundRect(W/2-bw/2-6,34,bw+12,54,27);c.fill();c.save();c.beginPath();c.roundRect(W/2-bw/2,40,bw,42,21);c.clip();const m=W/2-pos*bw/2;c.fillStyle=col[0];c.fillRect(0,40,m,42);c.fillStyle=col[1];c.fillRect(m,40,W,42);c.restore();
  for(let i=0;i<TUG.rounds;i++)star(c,W/2+(1-i)*50,122,17),i>=round+(won?1:0)&&disc(c,W/2+(1-i)*50,122,24,'#ffffffb0');
  const py=Math.min(H-150,GY+(H-GY)*.55);for(const s of[0,1]){const x=W/2+(s?1:-1)*Math.min(W*.25,260),p=hitT[s],b=st=='pull'?Math.sin(T*7+s*3)*5:0,rr=112+b-p*14;c.globalAlpha=st=='pull'?1:.55;disc(c,x,py+12-p*8,rr,KID[teams[s][0]].dark);disc(c,x,py-(1-p)*4,rr,col[s]);c.fillStyle='#fff';c.font='84px Lalezar,Arial';c.textAlign='center';c.fillText('شد!',x,py+24);c.globalAlpha=1;
    c.font='40px Lalezar,Arial';c.lineJoin='round';c.lineWidth=9;c.strokeStyle='#14431f';const n=KID[teams[s][0]].name+' و'+KID[teams[s][1]].name;c.strokeText(n,x,GY+72);c.fillText(n,x,GY+72)}
  if(st=='go')banner(c,Math.max(1,3-Math.floor(stT/.87)),H*.3,1.3,'#ffd23c');else if(st=='pull'&&stT<.8)banner(c,'شد!',H*.3,1.3,'#ffd23c');else if(won){banner(c,'برافو!',H*.23,Math.min(1,stT*4),'#ffd23c');banner(c,teams[win].map(k=>KID[k].name).join(' و'),H*.23+118,.62*Math.min(1,stT*4))}}
$('go').onclick=()=>{audio();full();startGame()};$('again').onclick=startGame;$('more').onclick=goHub;boot(step,draw,scenery);
