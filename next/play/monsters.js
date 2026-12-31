'use strict';
// 058 · How the great creatures of the sea fight. Bodies are drawn from `kind`s in the art files; everything they do is here.
// Each one: something to see on the water first, an attack you can steer out of, a moment when it is open, and its own weather.
// A brain is called every tick with (e, h). e.under = no ball can reach it. e.open > 0 = hits count double.
{
const P=Play,A=P.sea,M=P.monsters={weather:null},sin=Math.sin,cos=Math.cos,PI=Math.PI,K=A.kinds;
const mode=(e,m)=>{e.mode=m;e.mt=0;e.did=0};
const once=(e,t,n=1)=>e.mt>=t&&e.did<n&&(e.did=n,true);
// where the ship will be in s seconds, if you keep going
const lead=(s,k=.75)=>{const m=P.me(),v=P.ship?.aboard?P.ship.speed:walking?90:0,a=P.ship?.aboard?P.ship.course:dir;return {x:m.x+cos(a)*v*s*k,z:m.z+sin(a)*v*s*k}};
const say=(t,ms=3600)=>P.ui.note(t,ms),foam=(x,z,n=20,c='#dffaff',h=1)=>vista.stage.burst(x,h,z,n,c,12,16,1);
const ring=(e,h,d,v,dt,follow=1.6)=>{const w=h.to+PI,a=w+e.side*v/d*dt,r=h.d+(d-h.d)*Math.min(1,dt*follow);h.place(h.m.x+sin(a)*r,h.m.z+cos(a)*r,Math.atan2(cos(a)*e.side,-sin(a)*e.side))};

// ---- The coiling serpent: circles below, rises beside you, bites; then its neck lies over the water.
K.serpent={...K.serpent,hp:36,pay:40,name:'The coiling serpent',size:2.3,rad:22,brain(e,h,dt){
 if(!e.mode)mode(e,'circle');e.mt+=dt;
 if(e.mode==='circle'){e.under=true;ring(e,h,h.d>150?110:70,150,dt);if(Math.random()<dt*7)foam(e.x,e.z,5);
  if(e.mt>2.8&&h.d<150){mode(e,'rise');P.sound('roar');foam(e.x,e.z,44);P.shake=Math.max(P.shake,.7)}}
 else if(e.mode==='rise'){e.under=false;e.wind=Math.min(1,e.mt/1.1);h.face(dt);if(Math.random()<dt*20)foam(e.x+sin(e.rot)*6,e.z+cos(e.rot)*6,4,'#c8f4ff',16);
  if(once(e,.55)){const p=lead(1.15);h.lob(p.x,p.z,18,1.15,1.5,e);if(e.hp<e.max*.5){const q=lead(1.6,1.2);h.lob(q.x,q.z,16,1.65,1,e)}}
  if(e.mt>1.75){mode(e,'lie');e.wind=0;P.shake=Math.max(P.shake,1)}}
 else if(e.mode==='lie'){e.under=false;e.open=1;e.wind=.25*Math.max(0,1-e.mt);if(once(e,0)&&!P.save.shown.neck){P.save.shown.neck=1;say('Its neck lies across the water. Fire now, it counts double!')}
  if(e.mt>2.6){mode(e,'circle');e.open=0;e.side*=-1;foam(e.x,e.z,30)}}
}};

// ---- The giant squid: four arms over your rails, each one a target. Cut them, and the body comes up.
K.squidarm={beast:'squidarm',hp:3,v:0,pay:0,name:'An arm',size:1,rad:13,brain(e,h,dt){
 const o=e.owner;if(!o||o.hp<=0||h.d>260){e.gone=1;return}e.mt=(e.mt||0)+dt;
 // The arms keep hold: they move along with the ship.
 const a=e.at+(P.ship?.aboard?-P.ship.course:0),r=30;h.place(h.m.x+sin(a)*r,h.m.z+cos(a)*r,a+PI);e.under=e.mt<.5;
 e.wind=Math.max(0,(e.wind||0)-dt*.8);if(e.t<=0&&e.mt>1){e.t=3.4+Math.random()*2.2;e.wind=1;P.sound('warn');const p=lead(1.25,.9);h.lob(p.x+(Math.random()-.5)*10,p.z+(Math.random()-.5)*10,15,1.25,1,e)}
},draw(e,l){l.push({id:e.id+'arm',kind:'sp-arm',x:e.x,z:e.z,y:0,rot:e.rot,up:Math.min(1,(e.mt||0)*1.2),bend:e.wind||0,hurt:e.hurt||0,seed:e.at*3,size:1.05})}};
K.arms={...K.arms,hp:22,pay:70,name:'The giant squid',size:1.8,rad:24,brain(e,h,dt){
 if(!e.mode){mode(e,'below');e.round=0}e.mt+=dt;const arms=A.list().filter(a=>a.owner===e&&a.hp>0);
 if(e.mode==='below'){e.under=true;const s=Math.min(1,dt*.9);h.place(e.x+(h.m.x-e.x)*s,e.z+(h.m.z-e.z)*s,e.rot);
  if(once(e,1.2)){say('Something huge and pale turns over under the keel…',3000);P.sound('whisper')}
  if(e.mt>3.2){mode(e,'grip');P.sound('roar');P.shake=1.6;const n=Math.min(6,4+e.round);for(let i=0;i<n;i++)A.add('squidarm',h.m.x,h.m.z,{owner:e,at:i/n*PI*2+.4,t:1.2+i*.7});say(e.round?'The arms are back.':'It has the ship! Cut the arms: every one is a target.',3400)}}
 else if(e.mode==='grip'){e.under=true;h.place(h.m.x,h.m.z,e.rot);if(arms.length)A.drag=.3+.12*Math.max(0,4-arms.length);else{mode(e,'up');const a=P.ship?.course??dir;h.place(h.m.x+cos(a)*62,h.m.z+sin(a)*62,0);foam(e.x,e.z,60);P.sound('roar');P.shake=1.4;say('No arms left. It has to come up!',2600)}}
 else if(e.mode==='up'){e.under=false;e.open=1;h.face(dt);if(once(e,2.4)){const p=lead(1.3);h.lob(p.x,p.z,17,1.3,1,e)}if(e.mt>7){mode(e,'below');e.open=0;e.round++}}
}};

// ---- The lantern leviathan: you see its lights under you before you see it.
K.leviathan={...K.leviathan,hp:60,pay:180,name:'The lantern leviathan',size:3.1,rad:44,weather:{storm:.35,swell:.5},brain(e,h,dt){
 if(!e.mode){mode(e,'lights');e.a=P.ship?.course??dir}e.mt+=dt;
 if(e.mode==='lights'){e.under=true;const u=e.mt/5.5,v=-260+520*u;h.place(h.m.x+cos(e.a)*v,h.m.z+sin(e.a)*v,PI/2-e.a);if(once(e,.6)){P.hush=1;P.sound('whisper');if(!e.seen){e.seen=1;say('Lights, deep under the ship. They go on and on.',4200)}}
  if(e.mt>5.5){mode(e,'breach');P.hush=0;const p=lead(1.9,1);h.place(p.x+cos(e.a)*70,p.z+sin(e.a)*70,PI+PI/2-e.a);e.under=true;h.lob(e.x,e.z,40,1.9,2,e);for(let i=0;i<2;i++){const q=lead(2.3+i*.3);h.lob(q.x+sin(i*3+e.a)*34,q.z+cos(i*3+e.a)*34,17,2.3+i*.35,1,e)}P.sound('warn')}}
 else if(e.mode==='breach'){if(e.mt>1.6){if(e.under){foam(e.x,e.z,90);P.sound('roar');P.sound('breaker');P.shake=3}e.under=false;e.wind=Math.min(1,(e.mt-1.6)*1.2)}
  if(e.mt>2.8){mode(e,'maw');if(!e.told){e.told=1;say('Its mouth hangs open. Everything you have, now!',2600)}}}
 else if(e.mode==='maw'){e.open=1;e.wind=1-.4*Math.min(1,e.mt/4);h.face(dt*.5);if(once(e,1.8)){const p=lead(1.4);h.lob(p.x,p.z,18,1.4,1,e)}
  if(e.mt>4.6){mode(e,'lights');e.open=0;e.wind=0;e.a+=1.1*e.side;foam(e.x,e.z,70);P.sound('splash')}}
},draw(e,l){if(e.mode!=='lights'&&e.mode!=='breach')return;const f=e.mode==='lights'?Math.min(1,e.mt):Math.max(0,1-e.mt),d=e.a;for(let i=0;i<17;i++){const s=i*13,w=sin(P.time*1.3-i*.45)*9,k=.7+.3*sin(P.time*3-i);for(const o of i%2?[-1,1]:[0])l.push({id:e.id+'g'+i+o,kind:'sp-glow',x:e.x-cos(d)*s-sin(d)*(w+o*9),z:e.z-sin(d)*s+cos(d)*(w+o*9),y:.4+M.top(e.x-cos(d)*s,e.z-sin(d)*s),shade:9-.35*i,size:(3.4-.1*i)*f*k,tint:'#46ffc4'})}}};

// ---- The striped shark: a fin that draws its ring tighter, then comes straight at the hull.
K.shark={beast:'fin',hp:24,armor:e=>e.open?1:.5,v:190,pay:24,name:'The striped shark',size:2.5,rad:19,brain(e,h,dt){
 if(!e.mode){mode(e,'ring');e.r=130}e.mt+=dt;
 if(e.mode==='ring'){e.under=false;e.r=Math.max(74,e.r-dt*13);ring(e,h,e.r,185,dt);if(e.mt>4.2&&h.d<105){mode(e,'aim');P.sound('warn');const p=lead(1.4,.7);e.go=Math.atan2(p.x-e.x,p.z-e.z)}}
 else if(e.mode==='aim'){e.rot+=P.turn(e.rot,e.go)*Math.min(1,dt*8);e.wind=e.mt;if(e.mt>1.35){mode(e,'charge');e.wind=0;P.sound('splash')}}
 else if(e.mode==='charge'){h.go(e.go,310);if(Math.random()<dt*30)foam(e.x,e.z,4);if(h.d<13&&!e.bit){e.bit=1;A.hurt(1.5,'It took a piece of the hull with it.');foam(h.m.x,h.m.z,30)}if(e.mt>.95){e.open=e.bit?0:1;mode(e,'roll');if(!e.bit&&!e.told){e.told=1;say('It missed, and rolls over. Fire!',1800)}e.bit=0}}
 else{h.go(e.rot,34);e.wind=e.open?.5:0;if(e.mt>(e.open?2.3:1)){mode(e,'ring');e.open=0;e.r=120;e.side*=-1}}
},draw(e,l){// the line it will take is written on the water
 if(e.mode==='aim')for(let i=1;i<11;i++)l.push({id:e.id+'ln'+i,kind:'mark',x:e.x+sin(e.go)*i*19,z:e.z+cos(e.go)*i*19,y:.6,size:7,fill:Math.min(1,e.mt/1.35),tint:'#ff5a3a'})}};

// ---- The mosasaur: a shadow that grows under the keel. Get out from above it.
K.mosasaur={beast:'leviathan',hp:36,v:150,pay:60,name:'The mosasaur',size:1.15,rad:24,brain(e,h,dt){
 if(!e.mode)mode(e,'deep');e.mt+=dt;
 if(e.mode==='deep'){e.under=true;const s=Math.min(1,dt*1.5);h.place(e.x+(h.m.x-e.x)*s,e.z+(h.m.z-e.z)*s,e.rot);if(once(e,.8)&&!e.told){e.told=1;say('A shadow under you, and it is getting bigger. Turn away!',3000)}
  if(e.mt>3){mode(e,'lock');const p=lead(1,.8);h.place(p.x,p.z,e.rot);h.lob(e.x,e.z,25,1.15,2,e);P.sound('warn')}}
 else if(e.mode==='lock'){if(e.mt>1.15){mode(e,'leap');e.under=false;foam(e.x,e.z,70);P.sound('roar');P.sound('breaker');P.shake=2;if(h.d<26){const a=Math.random()*7;P.shove(sin(a)*24,cos(a)*24);if(P.ship)P.ship.heel+=.45*e.side}}}
 else{e.lift=Math.max(0,20*sin(Math.min(1,e.mt/1.2)*PI));e.wind=Math.max(0,1-e.mt/1.2);if(e.mt>1.2){e.open=1;if(once(e,1.2))foam(e.x,e.z,50)}h.go(e.rot,16);if(e.mt>4){mode(e,'deep');e.open=0;e.lift=0}}
},draw(e,l){if(e.mode==='deep'){const s=5+20*Math.min(1,e.mt/3);l.push({id:e.id+'sh',kind:'mark',x:e.x,z:e.z,y:.8,size:s,fill:1,tint:'#06131f'})}}};

// ---- The crowned whale: as long as a street, and at peace. Shoot it and you will be sorry.
K.crowned={beast:'whale',hp:40,v:26,pay:30,name:'The crowned whale',size:4.2,rad:40,peaceful:1,brain(e,h,dt){
 if(e.a===undefined)e.a=PI/2-(P.ship?.course??dir);e.mt=(e.mt||0)+dt;
 if(e.hp<e.max&&!e.angry){e.angry=1;e.k={...e.k,peaceful:0};mode(e,'angry');say('You shot at it. It turns, very slowly, to look at you.',3600);P.sound('roar')}
 if(!e.angry){e.under=false;h.go(e.a,34+22*Math.min(1,h.d/200));if(h.d<92){e.with=(e.with||0)+dt;A.wake=1.3;if(e.with>7&&!e.sung){e.sung=1;P.sound('note',0);P.save.hull=Math.min(P.hullMax(),P.save.hull+2);P.heal(2);P.ui.stats();say('It sings, and the planks of your ship hum along. Sail beside it: its wake carries you.',5200)}}else e.with=0;if(Math.random()<dt*.5)vista.stage.burst(e.x+sin(e.rot)*26,16,e.z+cos(e.rot)*26,26,'#e9fbff',5,22,1.6);if(e.mt>70)e.gone=1;return}
 if(e.mode==='angry'){e.under=false;h.face(dt*.6);if(e.mt>2.4){mode(e,'tail');e.wind=1;P.sound('warn');for(let i=-2;i<=2;i++){const p=lead(1.7),a=h.to;h.lob(p.x+cos(a)*i*24,p.z-sin(a)*i*24,17,1.6+Math.abs(i)*.12,1.5,e)}}}
 else{e.wind=Math.max(0,1-e.mt);e.open=e.mt>1.6?1:0;if(e.mt>5){mode(e,'angry');e.open=0}}
}};

// ---- The storm serpent: rain comes first, then the glow in the clouds is it.
K.stormserpent={beast:'serpent',hp:48,v:150,pay:130,name:'The storm serpent',size:3.4,rad:34,weather:{storm:.85,swell:1},brain(e,h,dt){
 if(!e.mode)mode(e,'arch');e.mt+=dt;e.zap=(e.zap??2)-dt;
 if(e.zap<=0){e.zap=e.hp<e.max*.5?1.5:2.1;for(let i=0;i<(e.hp<e.max*.5?3:2);i++){const p=i?{x:h.m.x+(Math.random()-.5)*110,z:h.m.z+(Math.random()-.5)*110}:lead(1.3);h.lob(p.x,p.z,14,1.3,1,e,true)}}
 if(e.mode==='arch'){e.under=false;e.wind=.35+.25*sin(P.time*2);ring(e,h,115,60,dt);if(e.mt>6){mode(e,'dive');foam(e.x,e.z,50);P.sound('splash')}}
 else if(e.mode==='dive'){e.under=true;h.go(h.to,170);if(e.mt>1.8||h.d<48){mode(e,'spark');e.under=false;foam(e.x,e.z,60);P.sound('roar');P.sound('thunder');P.shake=1.6;A.bolt=1;if(!e.told){e.told=1;say('Its horns go dark after a big strike. That is your moment.',3000)}const p=lead(1);h.lob(p.x,p.z,22,1,1.5,e,true)}}
 else{e.open=e.mt>1?1:0;e.wind=Math.max(0,1-e.mt);h.face(dt);if(e.mt>4){mode(e,'arch');e.open=0;e.side*=-1}}
},draw(e,l){if(!e.under&&!e.open)for(let i=0;i<3;i++)l.push({id:e.id+'z'+i,kind:'sp-sparks',x:e.x+sin(e.rot)*i*8,z:e.z+cos(e.rot)*i*8,y:20-5*i,ring:9,size:1.3,tint:'#ffe9a0'});
 if(A.bolt>0)l.push({id:e.id+'bolt',kind:'sp-bolt',x:e.x,z:e.z,y:150,x2:e.x,z2:e.z,y2:26,size:7,forks:6,fade:A.bolt})}};

// ---- The storm turtle-whale: it doesn't come out of the storm, it brings it. Only the open jaw is soft.
K.stormturtle={beast:'leviathan',hp:80,v:80,pay:220,name:'The one that brings the hurricane',size:3.6,rad:46,weather:{storm:1,swell:1.6},armor:e=>e.open?1:.12,brain(e,h,dt){
 if(!e.mode)mode(e,'come');e.mt+=dt;
 if(e.mode==='come'){e.under=false;if(h.d>105)h.go(h.to,95);else{h.face(dt);if(h.d<80)h.place(e.x-sin(h.to)*30*dt,e.z-cos(h.to)*30*dt)};if(!e.told){e.told=1;say('The storm has a shape. Nothing goes through that shell: wait for the jaw.',4600)}
  if(e.mt>3.4&&h.d<240){mode(e,'heave');P.sound('warn')}}
 else if(e.mode==='heave'){e.wind=Math.min(1,e.mt/1.2);h.face(dt);// a wall of water with one gap in it
  if(once(e,.7)){const gap=Math.floor(Math.random()*5)-2,a=h.to,p=lead(2.1,.9);for(let i=-3;i<=3;i++)if(i!==gap)h.lob(p.x+cos(a)*i*27,p.z-sin(a)*i*27,17,2.1+.05*Math.abs(i),2,e);P.sound('breaker')}
  if(e.mt>2.9){mode(e,'jaw');P.sound('roar');P.shake=1.8}}
 else{e.open=1;e.wind=.7;h.face(dt*.4);if(once(e,1.5)){const p=lead(1.2);h.lob(p.x,p.z,18,1.2,1,e,true)}if(e.mt>4){mode(e,'come');e.open=0;e.wind=0}}
}};

// ---- The finned dragon: it lays its coils round the ship and breathes steam along one side. Sail to the side it has already swept.
K.finned={beast:'finneddragon',hp:64,v:150,pay:110,name:'The finned dragon',size:2.7,rad:27,weather:{storm:.12,swell:.45},brain(e,h,dt){
 if(!e.mode)mode(e,'coil');e.mt+=dt;
 if(e.mode==='coil'){e.under=false;e.wind=Math.max(0,e.wind-dt);const d=112-50*Math.min(1,e.mt/4);ring(e,h,d,170,dt,2.8);if(e.mt>2.2)A.drag=.6;if(Math.random()<dt*9)foam(e.x,e.z,4);
  if(once(e,2.2)&&!e.told){e.told=1;say('Its coils close round the ship. You are slower inside them.',3000)}
  if(e.mt>4.6&&h.d<120){mode(e,'breath');e.sweep=e.side;P.sound('warn')}}
 else if(e.mode==='breath'){e.wind=Math.min(1,e.mt/.9);h.face(dt*1.4);
  if(once(e,.5)){const p=lead(1.4,.6),a=h.to,n=e.hp<e.max*.5?5:4;// from one side to the other; the far side stays cold
   for(let i=0;i<n;i++){const o=(i-1)*25*e.sweep;h.lob(p.x+cos(a)*o,p.z-sin(a)*o,16,1.25+i*.26,1.5,e)}P.sound('whisper')}
  if(e.mt>1.6&&Math.random()<dt*24)vista.stage.burst(e.x+sin(e.rot)*22,14,e.z+cos(e.rot)*22,7,'#f2fbff',9,12,1.5);
  if(e.mt>3){mode(e,'spent');P.sound('roar')}}
 else{e.open=1;e.wind=.3*Math.max(0,1-e.mt);h.face(dt*.3);if(once(e,.1)&&!e.told2){e.told2=1;say('Out of breath, neck stretched over the water. Fire, it counts double!',2600)}
  if(e.mt>3.4){mode(e,'coil');e.open=0;e.side*=-1;foam(e.x,e.z,36)}}
},draw(e,l){if(e.under)return;const c=e.mode==='coil'?1:Math.max(0,1-e.mt*.8);if(c<=0)return;const m=P.me(),a=Math.atan2(e.x-m.x,e.z-m.z),r=Math.hypot(e.x-m.x,e.z-m.z);// the back of the coil, in arcs behind the head
 for(let i=1;i<9;i++){const w=a-e.side*i*.34,k=.6+.4*sin(P.time*3-i*.9);l.push({id:e.id+'c'+i,kind:'dragoncoil',x:m.x+sin(w)*r,z:m.z+cos(w)*r,y:0,lift:(k-1)*3-(1-c)*8,rot:w-e.side*PI/2,size:2.2-.12*i,wind:0,hurt:e.hurt,move:1})}}};

// ---- The deep one: small heads on long necks, one for every part of the deck, and then the great mouth they feed.
const DECK=[['bow',30,0],['port rail',2,-1],['starboard rail',2,1],['stern',-30,0],['bow again',18,-1]];
K.deephead={beast:'deephead',hp:4.5,v:0,pay:0,name:'A biting head',size:.8,rad:13,brain(e,h,dt){
 const o=e.owner;if(!o||o.hp<=0||h.d>260){e.gone=1;return}e.mt=(e.mt||0)+dt;
 const c=P.ship?.aboard?P.ship.course:dir,[,f,s]=DECK[e.at],x=h.m.x+cos(c)*f*1.35-sin(c)*s*34,z=h.m.z+sin(c)*f*1.35+cos(c)*s*34;
 h.place(x+sin(P.time*1.3+e.at)*3,z+cos(P.time*1.1+e.at)*3,h.to);e.under=e.mt<.6;e.wind=Math.max(0,(e.wind||0)-dt*.9);
 // They bite one after the other, never all at once.
 if(e.mt>1.2&&o.turn===e.at&&o.bite<=0){o.bite=e.owner.pace;e.wind=1;P.sound('warn');const p=lead(1.2,.9);h.lob(p.x+cos(c)*f*.3,p.z+sin(c)*f*.3,14,1.2,1,e)}
}};
K.deepone={beast:'deepone',hp:72,v:0,pay:150,name:'The deep one',size:2.5,rad:32,weather:{storm:.25,swell:.35},brain(e,h,dt){
 if(!e.mode){mode(e,'below');e.round=0}e.mt+=dt;const heads=A.list().filter(a=>a.owner===e&&a.hp>0);
 if(e.mode==='below'){e.under=true;const s=Math.min(1,dt*.9);h.place(e.x+(h.m.x-e.x)*s,e.z+(h.m.z-e.z)*s,e.rot);
  if(once(e,.8)){P.hush=1;P.sound('whisper');if(!e.round)say('The birds have gone quiet. Something under you has more than one pair of eyes.',3200)}
  if(e.mt>3){mode(e,'heads');P.hush=0;P.sound('roar');P.shake=1.5;const n=Math.min(5,4+(e.round>1));e.pace=1.5-.2*Math.min(2,e.round);e.bite=1.4;e.turn=0;for(let i=0;i<n;i++)A.add('deephead',h.m.x,h.m.z,{owner:e,at:i});say(e.round?'The heads are back, and hungrier.':'Heads, at the bow, the stern and both rails! Shoot them off one by one.',3400)}}
 else if(e.mode==='heads'){e.under=true;h.place(h.m.x,h.m.z,e.rot);e.bite-=dt;if(heads.length){A.drag=.45+.1*(4-Math.min(4,heads.length));if(!heads.some(a=>a.at===e.turn)||e.bite>e.pace-.1&&e.last===e.turn){e.last=null;const l=heads.map(a=>a.at).sort(),i=l.findIndex(a=>a>e.turn);e.turn=l[i<0?0:i]}else if(e.bite>0)e.last=e.turn}
  else{mode(e,'maw');const a=P.ship?.course??dir;h.place(h.m.x+cos(a+.5)*92,h.m.z+sin(a+.5)*92,0);foam(e.x,e.z,80);P.sound('roar');P.sound('breaker');P.shake=2;say('No more heads. Here comes the mouth: do not let it pull you in!',2800)}}
 else{e.under=false;e.open=1;e.wind=.6+.4*sin(e.mt*2);h.face(dt);
  // it drinks the sea: the water runs towards it
  if(e.mt>.8&&e.mt<6.4&&h.d<230){const near=h.d<.01,ux=near?sin(e.rot):(e.x-h.m.x)/h.d,uz=near?cos(e.rot):(e.z-h.m.z)/h.d,v=(h.d>44?52:0)*dt,x=h.m.x+ux*v,z=h.m.z+uz*v;if(!islandAt(x,z)){player.x=x;player.y=z}if(h.d<50&&!e.bit){e.bit=1;A.hurt(2,'The great mouth closed on the hull.');P.shake=2;P.shove(-ux*50,-uz*50);foam(h.m.x,h.m.z,40)}}
  if(once(e,2.6)){const p=lead(1.3);h.lob(p.x,p.z,16,1.3,1,e)}
  if(e.mt>7.4){mode(e,'below');e.open=0;e.bit=0;e.wind=0;e.round++;foam(e.x,e.z,60)}}
},draw(e,l){if(e.mode==='heads'||e.mode==='below'){const m=P.me();for(let i=0;i<7;i++){const a=i*2.4+P.time*.12,r=9+i*4.5;l.push({id:e.id+'y'+i,kind:'sp-glow',x:m.x+sin(a)*r,z:m.z+cos(a)*r,y:.4+M.top(m.x+sin(a)*r,m.z+cos(a)*r),size:1.5*Math.min(1,e.mt)*(sin(P.time*.9+i*2)>-.8?1:.1),shade:7,tint:'#ffb14a'})}}
 else if(e.mt<6.4)for(let i=0;i<14;i++){const u=(P.time*.5+i/14)%1,a=i*2.4+u*2,r=26+120*(1-u);l.push({id:e.id+'w'+i,kind:'sp-glow',x:e.x+sin(a)*r,z:e.z+cos(a)*r,y:.5+M.top(e.x+sin(a)*r,e.z+cos(a)*r),size:1.3*u,tint:'#d8f6ff'})}}};

// ---- The three-tailed squid shark: a spark under the water, a leap right over the deck, and if it lands on you, three tails that hold on.
K.squidshark={beast:'squidshark',hp:36,armor:e=>e.open?1:.5,v:190,pay:85,name:'The squid shark',size:3.1,rad:23,brain(e,h,dt){
 if(!e.mode){mode(e,'lure');e.r=120}e.mt+=dt;const tails=A.list().filter(a=>a.owner===e&&a.hp>0);
 if(e.mode==='lure'){e.under=true;ring(e,h,100,120,dt);if(once(e,.6)&&!e.told){e.told=1;say('A small light blinks under the waves. It is not a lamp.',2800);P.sound('whisper')}
  if(e.mt>3.4&&h.d<150){mode(e,'aim');P.sound('warn');const p=lead(1.5,.8);e.to={x:p.x,z:p.z};e.go=Math.atan2(p.x-e.x,p.z-e.z);e.from={x:e.x,z:e.z};h.lob(p.x,p.z,21,1.5,1,e);e.near=0}}
 else if(e.mode==='aim'){e.under=e.mt<.75;e.rot+=P.turn(e.rot,e.go)*Math.min(1,dt*9);if(e.mt>=.75){if(once(e,.75)){foam(e.x,e.z,60);P.sound('roar');P.shake=1.2}
   const u=Math.min(1,(e.mt-.75)/1.5),d=2*Math.hypot(e.to.x-e.from.x,e.to.z-e.from.z);e.lift=46*sin(u*PI);e.wind=1-u;h.place(e.from.x+sin(e.go)*d*u,e.from.z+cos(e.go)*d*u);if(e.mt>=1.45&&!e.over){e.over=1;e.held=P.far(e.to.x,e.to.z)<24}
   if(u>=1){e.lift=0;e.over=0;foam(e.x,e.z,70);P.sound('breaker');if(e.held){mode(e,'hold');P.shake=2;for(let i=0;i<3;i++)A.add('squidarm',h.m.x,h.m.z,{owner:e,at:i/3*PI*2+.5,t:1.3+i*.8,hp:2.4});say('Three tails over the deck! Cut them.',2600)}else{mode(e,'belly');e.open=1;if(!e.told2){e.told2=1;say('It flew right past, and lands on its back. Fire!',2200)}}}}}
 else if(e.mode==='hold'){e.under=true;h.place(h.m.x-cos(P.ship?.course??dir)*40,h.m.z-sin(P.ship?.course??dir)*40,e.rot);A.drag=.45;if(!tails.length&&e.mt>.3){mode(e,'belly');e.open=1;e.under=false;foam(e.x,e.z,50);P.sound('roar')}}
 else{e.under=false;e.wind=.3;h.go(e.rot,14);if(e.mt>3.2){mode(e,'lure');e.open=0;e.wind=0;e.side*=-1}}
},draw(e,l){if(e.mode==='lure'||e.mode==='aim'&&e.under){const f=sin(P.time*9)>.1?1:.35;l.push({id:e.id+'lu',kind:'sp-glow',x:e.x+sin(e.rot)*20,z:e.z+cos(e.rot)*20,y:.5+M.top(e.x,e.z),size:5*f,shade:22,tint:'#8fe8ff'});if(f===1)l.push({id:e.id+'ls',kind:'sp-sparks',x:e.x+sin(e.rot)*20,z:e.z+cos(e.rot)*20,y:3,ring:4,size:1,tint:'#c8f4ff'})}}};

// What they do to the sky and the water while they are near. Gone when they are.
M.tick=dt=>{
 let s=0,w=0;for(const e of A.list())if(e.k.weather&&P.far(e.x,e.z)<700){s=Math.max(s,e.k.weather.storm);w=Math.max(w,e.k.weather.swell)}
 M.s=(M.s||0)+(s-(M.s||0))*Math.min(1,dt*.6);A.swell=(A.swell||0)+(w-(A.swell||0))*Math.min(1,dt*.4);
 A.bolt=Math.max(0,(A.bolt||0)-dt*2.2);
 if(M.s>.02){A.storm=M.s;A.flash=Math.max(A.bolt,s>.6&&Math.random()<dt*.5?.8:(A.flash||0)-dt*3)}
 else if(M.s>0&&!s){M.s=0;A.storm=A.flash=0;if(!s)A.clearing=1}
 let big=1;for(const e of A.list())if(e.k.brain&&!e.owner&&P.far(e.x,e.z)<260)big=Math.max(big,1.25+.28*(e.k.size||1));M.view+=(Math.min(2.2,big)-M.view)*Math.min(1,dt*.8);
 P.seaSpeed*=(A.drag||1)*(A.wake||1);A.drag=A.wake=0
};
// The eye goes further back the bigger the thing beside you is, so that it stands over your sails instead of behind them.
// (part of tick, see below)
M.view=1;M.top=(x,z,r=0)=>{if(!(A.swell>.02||A.storm>.02))return 0;let h=0;for(const [u,v] of [[0,0],[r,0],[-r,0],[0,r],[0,-r]])h=Math.max(h,A.waveHeight(x+u,z+v,P.time));return h+.4};
M.reset=()=>{M.s=0;M.view=1;A.swell=A.bolt=A.drag=A.wake=0};
// How they come. Names as in `events` of sea.js.
const come=(kind,d,off,need,text,sound='roar')=>()=>{const p=A.ahead(d,off);if(!A.open(p,need))return;A.add(kind,p.x,p.z);P.sound(sound);if(text)say(text,4200);return 1};
Object.assign(A.events,{
 serpent:come('serpent',300,.5,400,'The water folds, and folds again. Something long is swimming around you.'),
 arms:come('arms',120,.2,500,'','whisper'),
 leviathan:come('leviathan',260,PI,700,'','whisper'),
 shark:come('shark',300,.6,300,'One fin, as tall as a door.','warn'),
 mosasaur:come('mosasaur',220,.3,450,'','whisper'),
 crowned:come('crowned',190,.75,450,'A back like an island, with a crown. It is only passing by.','note'),
 stormserpent:come('stormserpent',330,.3,600,'The rain starts all at once. One of the lightnings has eyes.','thunder'),
 finned:come('finned',280,.45,500,'Red sails on the water, but no ship under them. They are fins.'),
 deepone:come('deepone',160,.2,650,'','whisper'),
 squidshark:come('squidshark',240,.5,450,'','whisper'),
 stormturtle:come('stormturtle',420,.15,700,'The wind turns, and keeps turning.','thunder')
});
M.list=[['shark','Striped shark'],['serpent','Coiling serpent'],['arms','Giant squid'],['mosasaur','Mosasaur'],['crowned','Crowned whale'],['leviathan','Lantern leviathan'],['stormserpent','Storm serpent'],['stormturtle','Storm turtle'],['finned','Finned dragon'],['deepone','Deep one'],['squidshark','Squid shark']];
// Which of them may turn up, by how far you have come.
M.bag=s=>[...(s>3?['shark']:[]),...(s>5?['serpent']:[]),...(s>9?['mosasaur']:[]),...(s>12?['arms','serpent']:[]),...(s>14?['squidshark']:[]),...(s>17?['finned']:[]),...(s>20?['stormserpent']:[]),...(s>25?['deepone']:[]),...(s>30?['leviathan','stormturtle']:[])]
}
