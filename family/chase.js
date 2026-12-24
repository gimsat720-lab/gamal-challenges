/* امسك جوجو!: جوجو خد الموبايل وبيجري. دوس عشان تنط، والبونبون بيقرّبك منه */
const CH={speed:[400,460,520],catchSec:[30,35,40],bump:.1,candy:.022,jump:1130,grav:2850,rooms:['الصالة','المطبخ','الجنينة']};
const RUN=['hamada','foaa','loli','mizo'],SW=['#ff5c7a','#35b7a6','#ff9a3c','#7d6bff'],ROOMW=1440;
let lt=0,who='hamada',lvl=0,gap=1,y=0,vy=0,jumps=0,hurt=0,obs=[],sweets=[],got=0,st='intro',stT=0,dist=0,nextO=0,nextC=0,clock=0,jy=0,jvy=0,GY,PX,wall,rec=false,best={},endT=0,Z=1.12,jz=.86;
try{best=JSON.parse(localStorage.getItem('chaseBest'))||{}}catch(e){}
const JX=()=>lerp(PX+118,Math.min(W-105,PX+560),clamp(gap,0,1));
const tile=(w,h,fn)=>{const k=document.createElement('canvas');k.width=w;k.height=h;fn(k.getContext('2d'));return k};
function scenery(){GY=H*.7;PX=Math.max(128,W*.2);wall=[0,1,2].map(i=>tile(ROOMW,Math.ceil(GY),c=>ROOM[i](c,GY)))}
const frame=(c,x,y,w,h,col,pic)=>{RR(c,x,y,w,h,10,col);RR(c,x+12,y+12,w-24,h-24,6,pic)};
const ROOM=[
(c,g)=>{c.fillStyle='#ffe3c9';c.fillRect(0,0,ROOMW,g);c.fillStyle='#fbd3ae';for(let x=0;x<ROOMW;x+=80)c.fillRect(x,0,38,g);
  RR(c,90,g-640,250,330,12,'#fff');RR(c,106,g-624,218,298,6,'#8fd8ea');disc(c,270,g-560,32,'#fff3b0');for(const e of[0,1])for(let i=0;i<3;i++)RR(c,e?300+i*22:62+i*22,g-660,24,400,[0,0,8,8],i%2?'#c8405c':'#e2566b');line(c,14,'#b07a2c',46,g-664,384,g-664);
  RR(c,470,g-250,420,170,34,'#3a86b8');RR(c,450,g-190,60,170,24,'#2f739f');RR(c,850,g-190,60,170,24,'#2f739f');RR(c,505,g-140,350,100,16,'#6bb7e4');RR(c,560,g-215,84,84,16,'#ffd23c');RR(c,730,g-215,84,84,16,'#ff8aa0');
  frame(c,520,g-560,150,190,'#a4703a','#cfeaf2');star(c,595,g-465,38);frame(c,700,g-520,150,130,'#a4703a','#ffd9e0');disc(c,775,g-455,32,'#e2344d');
  line(c,10,'#8d6b3f',1010,g-30,1010,g-380);c.fillStyle='#ffd98a';c.beginPath();c.moveTo(940,g-370);c.lineTo(1080,g-370);c.lineTo(1050,g-480);c.lineTo(970,g-480);c.fill();oval(c,1010,g-24,60,12,'#8d6b3f');
  RR(c,1140,g-230,240,200,12,'#8d4325');RR(c,1126,g-410,268,170,12,'#20262c');RR(c,1140,g-396,240,142,6,'#4aa3d8');star(c,1260,g-325,36)},
(c,g)=>{c.fillStyle='#d9f2ec';c.fillRect(0,0,ROOMW,g);for(let x=0;x<ROOMW;x+=72)for(let y=g%72-72,i=0;y<g;y+=72,i++)if((x/72+i)%2)c.fillStyle='#c3e7de',c.fillRect(x,y,72,72);
  RR(c,70,g-600,230,580,20,'#f4f7f9');line(c,5,'#b9c6cf',74,g-390,296,g-390);line(c,12,'#8b98a1',272,g-540,272,g-440);line(c,12,'#8b98a1',272,g-350,272,g-220);disc(c,130,g-520,15,'#e2344d');star(c,180,g-470,16);
  RR(c,360,g-240,620,220,10,'#e88b4d');RR(c,346,g-262,648,34,10,'#7a4a2c');for(const x of[376,532,688,844])RR(c,x,g-210,124,170,10,'#f5a76c'),disc(c,x+62,g-180,8,'#7a4a2c');RR(c,440,g-350,110,90,[8,8,24,24],'#c9d3da');line(c,10,'#8b98a1',540,g-330,590,g-352);disc(c,760,g-290,30,'#e2344d');disc(c,812,g-288,28,'#8bc34a');disc(c,786,g-322,28,'#ffb21f');
  RR(c,390,g-620,560,170,12,'#e88b4d');for(const x of[406,590,774])RR(c,x,g-604,160,138,8,'#f5a76c');
  RR(c,1060,g-300,280,280,16,'#5c6b78');RR(c,1086,g-210,228,150,12,'#2b333c');RR(c,1100,g-196,200,122,8,'#ff9a3c');for(let i=0;i<4;i++)disc(c,1100+i*66,g-262,14,'#e9edf0');for(const x of[1110,1290])oval(c,x,g-306,44,9,'#20262c');c.fillStyle='#8b98a1';c.beginPath();c.moveTo(1080,g-470);c.lineTo(1320,g-470);c.lineTo(1260,g-560);c.lineTo(1140,g-560);c.fill();c.fillRect(1150,0,100,g-556)},
(c,g)=>{const q=c.createLinearGradient(0,0,0,g);q.addColorStop(0,'#58bdf0');q.addColorStop(1,'#dff6fd');c.fillStyle=q;c.fillRect(0,0,ROOMW,g);disc(c,1180,g-660,62,'#fff0a0');for(const[x,y]of[[180,640],[620,720],[960,600]])for(const[a,b,r]of[[-50,8,32],[0,-10,46],[50,8,34]])disc(c,x+a,g-y+b,r,'#ffffffe0');
  for(let x=0;x<ROOMW;x+=180)oval(c,x+90,g-120,140,120,x%360?'#4db268':'#3da058');for(const x of[260,840]){line(c,38,'#8d5a34',x,g-20,x,g-300);for(const[a,b,r]of[[-76,-330,76],[76,-330,76],[0,-410,92],[0,-320,80]])disc(c,x+a,g+b,r,'#2f9150');for(const[a,b]of[[-70,-330],[40,-420],[80,-310],[-10,-300]])disc(c,x+a,g+b,16,'#ff7a3c')}
  for(let x=0;x<ROOMW;x+=60){RR(c,x+8,g-130,42,130,[20,20,0,0],'#fff')}c.fillStyle='#fff';c.fillRect(0,g-92,ROOMW,18)}
];
const FLOOR=[['#c98a5a','#b87848'],['#f3f6f8','#cfdbe2'],['#5cc070','#4aa95f']];
const O={pillow:[104,62,c=>{RR(c,-52,-62,104,62,26,'#8d6be0');RR(c,-40,-52,80,42,18,'#a78bf0');star(c,0,-31,12)}],
blocks:[92,88,c=>{RR(c,-46,-44,44,44,7,'#e2344d');RR(c,2,-44,44,44,7,'#2c9be0');RR(c,-22,-88,44,44,7,'#ffd23c');c.fillStyle='#fff';c.font='32px Lalezar,Arial';c.textAlign='center';c.fillText('أ',-24,-12);c.fillText('ب',24,-14);c.fillText('ج',0,-58)}],
duck:[96,84,c=>{c.scale(.62,.62);duck(c)}],
ball:[74,74,c=>{ball(c,0,-37,37,-dist/37)}],
bear:[84,92,c=>{for(const e of[-1,1]){disc(c,e*24,-84,12,'#a86a3c');oval(c,e*26,-10,17,12,'#8d5630')}oval(c,0,-30,32,30,'#b87845');disc(c,0,-66,29,'#b87845');oval(c,0,-58,14,11,'#f0cfa4');for(const e of[-1,1])disc(c,e*11,-72,4,'#22140f');disc(c,0,-62,4.5,'#22140f')}]};
function start(k){who=k;lvl=0;got=0;clock=0;rec=false;mode='play';$('start').hidden=$('end').hidden=true;room()}
function room(){lt=0;gap=1;y=vy=jumps=hurt=jy=jvy=0;obs=[];sweets=[];st='intro';stT=0;nextO=1.1;nextC=.4;lastSay=-9;say(lvl?'again':'catch')}
function jump(){if(jumps>1)return;vy=CH.jump*(jumps?.86:1);jumps++;tone(330,.16,{to:640,type:'triangle',vol:.25});spark(PX,GY-y,5,['#fff'],{k:'dot',v:120})}
cv.addEventListener('pointerdown',e=>{e.preventDefault();audio();const p=at(e);
  if(mode=='menu'){let k=RUN[0],d=1e9;RUN.forEach((n,i)=>{const q=Math.abs(p.x-MX(i));if(q<d)d=q,k=n});if(p.y>H*.42){full();sfx.pick();start(k)}return}
  if(mode=='end'||st=='caught'){spark(p.x,p.y,20,CONF,{v:420});sfx.pop();return}jump()});
addEventListener('keydown',e=>{if(e.code=='Space'&&mode=='play'&&!e.repeat)jump()});
function step(dt){if(mode=='menu')return;
  if(mode=='end'){if(Math.random()<dt*2.2)spark(rnd(60,W-60),rnd(120,H*.35),18,CONF,{v:380,k:'star'});if((endT+=dt)>1.6)$('end').hidden=false;return}
  stT+=dt;hurt=Math.max(0,hurt-dt);
  if(y>0||vy>0){vy-=CH.grav*dt;y+=vy*dt;if(y<=0){y=vy=0;jumps=0}}
  if(jy>0||jvy>0){jvy-=2850*dt;jy+=jvy*dt;if(jy<=0)jy=jvy=0}
  if(st=='caught'){if(stT>1&&stT-dt<=1){sfx.giggle(1.5);lastSay=-9;say('caught')}if(stT>3.4){if(++lvl>2)finish();else room()}return}
  const v=CH.speed[lvl]*(hurt>.45?.45:1);dist+=v*dt;clock+=dt;lt+=dt;if(st=='intro'){if(stT>1.1)st='run'}
  const jx=JX();gap-=dt/CH.catchSec[lvl]*(1+Math.max(0,lt-25)/20)*(hurt>.45?0:1);
  if((nextO-=dt)<0&&gap>.12){const k=Object.keys(O)[Math.floor(rnd(0,5))];obs.push({k,x:W+90,hit:0});nextO=rnd(1.25,2.1)-lvl*.12;if(Math.random()<.45)for(const e of[-1,0,1])sweets.push({x:W+90+e*78,y:e?205:250,c:SW[(got+e+4)%4]})}
  if((nextC-=dt)<0){const n=3,h=Math.random()<.5?80:185,x=W+70;if(!obs.some(o=>Math.abs(o.x-x-70)<230))for(let i=0;i<n;i++)sweets.push({x:x+i*76,y:h,c:SW[i%4]});nextC=rnd(1.3,2.4)}
  for(const o of obs){o.x-=(v+(o.k=='ball'?50:0))*dt;const[w,h]=O[o.k];if(!jy&&!jvy&&o.x>jx&&o.x-jx<105)jvy=1000;
    if(!o.hit&&!hurt&&Math.abs(o.x-PX)<w/2+20&&y<h*.72){o.hit=1;hurt=1.15;gap=Math.min(1,gap+CH.bump*clamp((40-lt)/20,0,1));sfx.puff();tone(300,.3,{to:120,type:'triangle',vol:.3});setTimeout(()=>sfx.giggle(1.5),200);spark(PX+30,GY-60,12,['#fff','#ffd23c'],{k:'star',v:260})}if(o.hit)o.fly=(o.fly||0)+dt}
  for(const s of sweets){s.x-=v*dt;if(!s.got&&Math.abs(s.x-PX)<72&&Math.abs(GY-s.y-(GY-y-115*Z))<118*Z){s.got=1;got++;gap-=CH.candy;sfx.pick();spark(s.x,GY-s.y,6,[s.c,'#fff'],{v:200,k:'dot'})}}
  obs=obs.filter(o=>o.x>-120&&!(o.fly>.8));sweets=sweets.filter(s=>!s.got&&s.x>-60);
  if(gap<=0){st='caught';stT=0;obs=[];sweets=[];sfx.fan();sfx.crowd();spark(PX+80,GY-200,46,CONF,{v:520,up:200})}}
function finish(){mode='end';endT=0;const t=Math.round(clock*10)/10;if(!best[who]||t<best[who]){rec=!!best[who];best[who]=t;try{localStorage.setItem('chaseBest',JSON.stringify(best))}catch(e){}}sfx.fan();lastSay=-9;say('end')}
const MX=i=>W/2+(1.5-i)*Math.min(200,W*.245);
function floor(c,l){const[a,b]=FLOOR[l];c.fillStyle=a;c.fillRect(0,GY-22,W,H);c.fillStyle='#fff8ee';if(l<2)c.fillRect(0,GY-34,W,14);c.fillStyle=b;const s=150,o=dist%s;for(let r=0,q=GY-20;q<H;r++,q+=70+r*8)for(let x=-s-o+(r%2)*75;x<W+s;x+=s)if(l==2)lock(c,x,q+40,x+6,q+26,x+12,q+8,7,b);else if(l==1){if(r%2)c.fillRect(x,q,75,70+r*8);else c.fillRect(x,q,75,70+r*8)}else{c.fillRect(x,q,4,70+r*8);if(x<0)c.fillRect(0,q,W,4)}}
function jojo(c,x,yy,z,s){player(c,'jojo',x,yy,z,s);const a=s.run?Math.sin(T*20)*22:0;phone(c,x+(s.ph?.x||64)*z,yy+((s.ph?.y||-84)-a)*z,z*.95,.25)}
function draw(c){const l=mode=='menu'?0:Math.min(lvl,2),o=(dist*.55)%ROOMW;for(let x=-o;x<W;x+=ROOMW)c.drawImage(wall[l],x,0);if(GY>wall[l].height)scenery();floor(c,l);
  if(mode=='menu'){dist+=1.5;const x=W/2+Math.sin(T*.7)*W*.16;c.fillStyle='#3a1f5c66';c.fillRect(0,0,W,H);jojo(c,x,H*.46,.95,{t:T,run:1,arms:'run',mouth:'laugh',tilt:.06});
    RUN.forEach((k,i)=>{const x=MX(i),yy=H*.82;oval(c,x,yy,80,24,KID[k].top);oval(c,x,yy-4,70,18,'#ffffff66');player(c,k,x,yy-Math.abs(Math.sin(T*4+i))*14,.86,{t:T,arms:i%2?'up':'wave',mouth:'laugh'});label(c,KID[k].name,x,yy+76,56,'#ffd23c');if(best[k])label(c,AR(best[k])+' ث',x,yy+122,34)});return}
  if(mode=='end'){const x=W/2,yy=H*.62;player(c,who,x-10,yy,1.5,{t:T,arms:'hug',mouth:'laugh',nod:Math.sin(T*4)*.05});player(c,'jojo',x+138,yy+34-Math.abs(Math.sin(T*6))*16,.92,{t:T,arms:'up',mouth:'laugh'});const r=RUN.filter(k=>k!=who);r.forEach((k,i)=>player(c,k,x+(i-1)*Math.min(235,W*.33),yy+(i==1?225:185),.82,{t:T+i,arms:'up',mouth:'laugh'}));
    banner(c,rec?'رقم جديد!':'مسكناه!',H*.17,.95+Math.sin(T*4)*.03,'#ffd23c');label(c,`${KID[who].name} ${who=='foaa'||who=='loli'?'مسكت':'مسك'} جوجو في ${AR(best[who]&&clock<=best[who]+.06?best[who]:Math.round(clock*10)/10)} ثانية`,W/2,H*.17+82,46);
    label(c,RUN.map(k=>KID[k].name+' '+(best[k]?AR(best[k]):'؟')).join('  •  '),W/2,H*.17+140,36,'#fff');return}
  const caught=st=='caught',run=!caught,q=caught?clamp(stT/.4,0,1):0,jx=JX();
  for(const s of sweets)candy(c,s.x,GY-s.y+Math.sin(T*5+s.x/60)*6,24,s.c,Math.sin(T*3+s.x/80)*.4);
  for(const b of obs){oval(c,b.x,GY+4,O[b.k][0]*.5,9,'#0002');c.save();c.translate(b.x+(b.fly||0)*260,GY-(b.fly||0)*(520-(b.fly||0)*420));c.rotate((b.fly||0)*6);O[b.k][2](c);c.restore()}
  if(caught){const hop=stT>.4?Math.abs(Math.sin(T*7))*18:0,x=lerp(PX,W/2-62,q);oval(c,x,GY+4,80,14,'#0002');player(c,who,x,GY-hop,lerp(Z,1.45,q),{t:T,arms:'hug',mouth:'laugh',nod:Math.sin(T*5)*.05});jojo(c,lerp(jx,W/2+116,q),GY-lerp(0,26,q)-hop*1.4,lerp(jz,.98,q),{t:T,arms:'up',mouth:'laugh',nod:Math.sin(T*9)*.08,ph:{x:86,y:-190}});
    c.font='70px serif';banner(c,'مسكناه!',H*.2,Math.min(1,stT*4)*(1+Math.sin(T*8)*.03),'#ffd23c');if(lvl<2&&stT>1.5)label(c,'هرب تاني! على '+CH.rooms[lvl+1],W/2,H*.2+90,48)}
  else{oval(c,jx,GY+4,60,10,'#0002');jojo(c,jx,GY-jy,jz,{t:T,run:1,arms:'run',mouth:hurt||gap<.3?'laugh':'smile',tilt:.07});
    const w=hurt>.45,blink=hurt&&Math.floor(T*14)%2;oval(c,PX,GY+4,72,12,'#0002');c.globalAlpha=blink?.6:1;player(c,who,PX,GY-y,Z,{t:T,run:!w&&!y,arms:y?'up':w?'ready':'run',mouth:y?'laugh':'smile',tilt:w?-.25:.08});c.globalAlpha=1;if(w)for(let i=0;i<3;i++)star(c,PX+Math.cos(T*7+i*2.1)*80,GY-y-300*Z+Math.sin(T*7+i*2.1)*16,13);
    if(st=='intro'){banner(c,'امسك جوجو!',H*.22,Math.min(1,stT*4)*.85,'#ffd23c')}}
  // شريط القرب والبونبون
  const bw=Math.min(W-250,620),L=W/2-bw/2;RR(c,L-6,38,bw+12,30,15,'#fff');RR(c,L,44,bw*clamp(1-gap,.04,1),18,9,'#ff5c7a');c.save();c.translate(L+bw*clamp(1-gap,0,1),56);c.scale(.27,.27);photo(c,who,{});c.restore();c.save();c.translate(L+bw+8,56);c.scale(.27,.27);photo(c,'jojo',{mouth:'laugh'});c.restore();
  candy(c,W/2-62,120,22,SW[0]);label(c,AR(got),W/2+30,136,48);
  if(!lvl&&stT<6&&st=='run'){c.globalAlpha=Math.min(1,6-stT);label(c,'دوس في أي حتة عشان تنط',W/2,GY+120,50);label(c,'دوستين = نطة أعلى',W/2,GY+176,38,'#ffd23c');c.globalAlpha=1}}
$('again').onclick=()=>{mode='menu';$('end').hidden=true;$('start').hidden=false};$('more').onclick=goHub;boot(step,draw,scenery);
