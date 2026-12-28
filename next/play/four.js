'use strict';
// 066 · Four powers that belong to nobody: smoke, clay, the giant moth and the giant trilobite. Here are their rules.
// Their looks are plain stand-ins (four-art.mjs, sp-cloud, sp-wave …): GPT draws them, the rules stay.
{
const S=globalThis.strayPowers??=[],sin=Math.sin,cos=Math.cos,PI=Math.PI;
const line=d=>'<path d="'+d+'" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>';
const icons={cloud:line('M6 17a4 4 0 0 1 0-8 5 5 0 0 1 10-1 4 4 0 0 1 2 9H6'),choke:line('M12 4a5 5 0 1 0 .1 0M4 19c3-2 5 2 8 0s5 2 8 0'),clay:line('M3 18c3-8 6-8 9-8s6 0 9 8H3M9 10c0-4 6-4 6 0'),pot:line('M8 4h8M9 4c0 4-4 5-4 10a7 7 0 0 0 14 0c0-5-4-6-4-10'),wing:line('M12 6v13M12 9C9 3 3 4 3 9s5 6 9 4M12 9c3-6 9-5 9 0s-5 6-9 4'),eye:line('M3 12c5-7 13-7 18 0-5 7-13 7-18 0M12 9.5a2.5 2.5 0 1 0 .1 0'),shell:line('M12 3c6 0 8 6 8 11 0 4-4 7-8 7s-8-3-8-7C4 9 6 3 12 3M5 10h14M4.5 15h15M12 3v18'),dig:line('M12 3v11m-5-5l5 5 5-5M3 20h18'),shape:line('M12 4a3 3 0 1 0 .1 0M6 21c0-6 2-9 6-9s6 3 6 9')};
// An ordinary blow or shot: not Spirit, not a great captain, not a stone fist, not the opposite element, not the ground or the sea.
const plain=(q,weak,o,why)=>{const f=o.from;return !!(f||/^Shot/.test(why))&&!(f&&(f.boss||f.spirit||f.copperCounter||['golem','archcrab'].includes(f.kind)))&&!weak.test(why+' '+(f?.kind||''))&&!q.solid?.()};
const heading=a=>({x:sin(a),z:-cos(a)});
// Everybody on the way from a to b, once.
const along=(q,once,a,b,r,fn)=>{const L=Math.hypot(b.x-a.x,b.z-a.z)||1;for(const f of q.all()){if(once.has(f))continue;const u=Math.max(0,Math.min(1,((f.x-a.x)*(b.x-a.x)+(f.z-a.z)*(b.z-a.z))/(L*L)));if(Math.hypot(a.x+(b.x-a.x)*u-f.x,a.z+(b.z-a.z)*u-f.z)<r+(f.size||1)*.7){once.add(f);fn(f)}}};
const face=(P,a)=>{dir=a-PI/2;P.facing=P.time+.5};
// A small errand with somebody near the landing: do the move at the mark, and the power is yours for good (Tide-high at once).
function errand(k,{id,site,who,look,ask,hint,done,move}){
 const {P}=k,flag=id+'Errand',at=()=>P.save.flags[flag]||0;let spots=null,isle=null;
 const places=()=>{const b=P.land();if(b?.name!==site||P.cave)return null;if(isle===b&&spots)return spots;isle=b;spots=null;
  const h=P.shore(b),r=P.seed(id+'-errand'),a0=r()*6.28,ok=(x,z)=>islandAt(x,z)===b&&!vista.solid(x,z,2.6)&&!P.wade?.(x,z)&&P.bodies().every(([u,v,w])=>Math.hypot(u-x,v-z)>w+2.4);
  for(const R of [30,42,56,74,96])for(let i=0;i<18;i++){const a=a0+i*.349,p={x:h.x+sin(a)*R,z:h.y+cos(a)*R};if(!ok(p.x,p.z))continue;for(let j=0;j<10;j++){const e=a+j*.628,m={x:p.x+sin(e)*13,z:p.z+cos(e)*13};if(ok(m.x,m.z)){return spots={who:p,mark:m}}}}return null};
 P.parts.push({tick(){
  if(P.test||!P.on||P.roam||at()>=2||P.save.stray?.id!==id||P.busy())return;const s=places();if(!s)return;const d=P.far(s.who.x,s.who.z);
  if(d<6.5&&(!P.near||P.near.d>d*.3))P.near={label:'Speak to '+who,d:d*.3,fn(){P.ui.say({name:who,look},ask,()=>{if(!at()){P.save.flags[flag]=1;P.keep();P.ui.note(hint,3800)}})}}
 },draw(l){if(P.test||!P.on||P.roam||at()>=2||P.save.stray?.id!==id)return;const s=places();if(!s||P.far(s.who.x,s.who.z)>240)return;
  l.push({id:id+'-who',kind:'person',x:s.who.x,z:s.who.z,look,rot:Math.atan2(P.me().x-s.who.x,P.me().z-s.who.z)});if(at()===1)l.push({id:id+'-mark',kind:'beam',x:s.mark.x,z:s.mark.z,tint:'#ffe9b0'})}});
 return (name,x,z)=>{if(at()!==1||name!==move||P.test)return;const s=places();if(!s||Math.hypot(x-s.mark.x,z-s.mark.z)>9)return;P.save.flags[flag]=2;P.save.stray.rank=Math.max(2,P.save.stray.rank);P.save.stray.uses=Math.max(P.save.stray.uses,24);P.keep();P.sound('win');P.ui.note(done,3800)}
}
// ------------------------------------------------------------------ Smoke
S.push({id:'chokewisp',about:{name:'Chokewisp',site:'Torch Hollow',tint:'#b9b4c4',rim:'#e3a24d',prop:'jar',word:'smoke',air:true,label:'Smoke',cost:15,icon:icons.cloud,ranks:'Tide-high — Double Cloud',
 how:'Smoke: tap to throw a dark cloud nobody sees through; hold to become a moving smoke screen. Choke: tap to throw a choking ball at one enemy; hold to rise as a column of smoke and drift over walls.',
 buttons:[{label:'Smoke',icon:icons.cloud,cost:15,how:'tap to throw a dark cloud, hold to become smoke yourself'},{label:'Choke',icon:icons.choke,cost:13,how:'tap to choke one enemy, hold to rise and drift over walls'}]},
 make(k){
  const {P}=k,q=globalThis.strayElement(k,{tint:'#a9a3b8',name:'Smoke',weak:/wind|storm|gust|squall|whirl/i});q.all=k.targets;q.solid=()=>P.land()?.weather==='squall';q.why='The wind here holds you together: they can hit you.';
  const done=errand(k,{id:'chokewisp',site:'Torch Hollow',who:'Chimney sweep Ebb Marl',look:{seed:641,coat:'#3d3a44',hair:'#8a8f98',style:6,body:'human'},ask:['You’ve got it, then. The cough. I kept it in a jar for a year, it did nothing but fog my windows.','There’s a draught in the old flue over there. Nobody finds the way through it. Go and stand in the light, and fill the place with your own smoke.'],hint:'Stand near the light and throw your smoke.',done:'The flue draws again. Chokewisp knows you now.',move:'cloud'});
  let clouds=[],screen=0,balls=[],drift=null,twin=0,n=0,cast=0;
  const cough=(f,sec)=>{if(f.boss)sec*=.4;f.wind=0;f.leap=null;f.state='rest';f.t=Math.max(f.t||0,sec);f.open=Math.max(f.open||0,sec+.3);f.coughTill=P.time+sec};
  return {
   busy:()=>false,
   cast(big,w){
    const m=q.me();
    if(w){
     if(drift){P.air.up=false;P.air.dive=true;drift.t=99;return true}
     if(big){if(!q.pay(30))return false;P.air.fly({speed:33,climb:15,sink:2.6,top:34});P.air.up=true;drift={t:0};P.sound('evade');q.puff(m.x,q.g(m.x,m.z)+2,m.z,40,'#5d5868',7,12,.9);return true}
     const f=q.target(34,.7),a=f?Math.atan2(f.x-m.x,m.z-f.z):yaw;if(!q.pay(13))return false;face(P,a);cast=.35;balls.push({id:++n,x:m.x,z:m.z,y:q.g(m.x,m.z)+3.4,a,t:0,f});P.sound('swing');return true}
    if(big){if(screen>0||!q.pay(28))return false;screen=3.6+.3*k.rank();P.sound('evade');P.cutlassCancel?.();q.puff(m.x,q.g(m.x,m.z)+3,m.z,46,'#5d5868',8,6,.9);return true}
    if(!q.pay(15))return false;const f=q.target(26),a=f?Math.atan2(f.x-m.x,m.z-f.z):yaw,h=heading(a),d=f?Math.min(16,P.far(f.x,f.z)):11;face(P,a);cast=.4;const c={id:++n,x:m.x+h.x*d,z:m.z+h.z*d,t:0,life:5.5+k.rank(),r:8.5};clouds.push(c);if(clouds.length>2)clouds.shift();P.sound('stomp');done('cloud',c.x,c.z);done('cloud',m.x,m.z);return true
   },
   strike(){if(screen>0){screen=0;return}},
   meet(f){if(!f||!q.pay(8))return false;const m=q.me();twin=.7;q.hit(f,4,m.x,m.z,6);cough(f,1.3);P.safe=Math.max(P.safe,.7);P.sound('counter');P.ui.note('Meeting · two clouds, and nobody in them',1200);return true},
   blow(n,o,why){if(screen>0&&plain(q,/wind|storm|gust|squall|whirl/i,o,why)){P.safe=Math.max(P.safe,.2);return false}return q.blow(n,o,why)},
   pace:()=>screen>0?1.35:1,
   tick(dt){
    q.tick(dt);cast=Math.max(0,cast-dt);twin=Math.max(0,twin-dt);const m=q.me();
    for(const c of clouds){c.t+=dt;for(const f of q.near(c.x,c.z,c.r)){f.slowTill=P.time+.25;f.slowBy=.45;f.wind=0;if(!f.boss&&(f.coughTill||0)<P.time)cough(f,.9)}}clouds=clouds.filter(c=>c.t<c.life);
    if(screen>0){screen-=dt;P.calm=Math.min(P.calm,3);for(const f of q.near(m.x,m.z,5))if((f.coughTill||0)<P.time){q.hit(f,1.6,m.x,m.z,2);cough(f,1.1)}if(screen<=0)q.puff(m.x,q.g(m.x,m.z)+3,m.z,26,'#5d5868',5,5,.7)}
    for(const b of balls){b.t+=dt;if(b.f?.hp>0){const w=Math.atan2(b.f.x-b.x,b.z-b.f.z);b.a+=P.turn(b.a,w)*Math.min(1,dt*6)}const h=heading(b.a);b.x+=h.x*30*dt;b.z+=h.z*30*dt;const hit=q.near(b.x,b.z,1.7)[0];if(hit){q.hit(hit,3.4,b.x,b.z,1);cough(hit,2.4);hit.crownDrop=hit.k?.man&&!hit.boss?P.time+2.4:hit.crownDrop;P.sound('hit');q.puff(b.x,b.y,b.z,30,'#4a4656',5,5,.9);b.done=1}else if(b.t>1.5||vista.solid(b.x,b.z,.4)){q.puff(b.x,b.y,b.z,18,'#4a4656',5,5,.7);b.done=1}}balls=balls.filter(b=>!b.done);
    if(drift){drift.t+=dt;if(!P.air.on)drift=null;else{if(drift.t>1.05)P.air.up=false;if(drift.t>4.2+.4*k.rank())P.air.dive=true}}
   },
   pose(){if(screen>0||drift)return {hide:true};if(twin>0)return {roll:.5*sin(twin/.7*PI)};if(cast>0)return {tilt:.2,arms:[[-1.6+cast*3,0,-.3],[-1.6+cast*3,0,.3]]};return q.poseBlow()},
   draw(l,t){const cols=['#2a2732','#4c4858','#7b7688','#c0a27a'];
    for(const c of clouds){const g=Math.min(1,c.t*3,(c.life-c.t)*1.2);for(let i=0;i<6;i++){const a=i*1.047+c.id;l.push({id:'cw-c'+c.id+'-'+i,kind:'sp-cloud',x:c.x+sin(a)*c.r*.55,z:c.z+cos(a)*c.r*.55,y:q.g(c.x,c.z)+2.4+(i%2)*1.6,size:3.9*g,cols,fade:.92})}}
    const m=q.me(),y=P.air.on?P.air.y:q.g(m.x,m.z);
    if(screen>0)for(let i=0;i<5;i++)l.push({id:'cw-s'+i,kind:'sp-cloud',x:m.x+sin(t*1.7+i*1.26)*1.9,z:m.z+cos(t*1.7+i*1.26)*1.9,y:y+1.6+(i%3)*1.4,size:2.5,cols});
    if(drift)for(let i=0;i<5;i++)l.push({id:'cw-d'+i,kind:'sp-cloud',x:m.x+sin(t*3+i)*.7,z:m.z+cos(t*3+i)*.7,y:y-1.4+i*1.35,size:1.9-.18*i,cols});
    if(twin>0)for(const s of [-1,1])l.push({id:'cw-t'+s,kind:'sp-cloud',x:m.x+s*(1-twin)*4,z:m.z,y:y+3,size:2,cols,fade:twin*1.4});
    for(const b of balls)l.push({id:'cw-b'+b.id,kind:'sp-cloud',x:b.x,z:b.z,y:b.y,size:1.1,cols});
    for(const f of k.targets())if(f.coughTill>P.time)l.push({id:'cw-f'+f.id,kind:'sp-cloud',x:f.x,z:f.z,y:P.ground(f.x,f.z)+4.4*(f.size||1),size:1.05,cols,fade:.7})},
   cancel(){},reset(){clouds=[];balls=[];screen=twin=cast=0;if(drift&&P.air.on)P.air.stop();drift=null;for(const f of P.foes)f.coughTill=0}
  }
 }});
// ------------------------------------------------------------------ Clay
S.push({id:'kilnclay',about:{name:'Kilnclay',site:'Needle Eye',tint:'#d5805c',rim:'#8d4632',prop:'jar',word:'clay',label:'Clay',cost:14,icon:icons.clay,ranks:'Tide-high — Second Self',
 how:'Clay: tap to sink into soft earth and roll into cover; hold to push a crowd aside as a bank of clay. Kiln: tap to throw a lump that hardens on an enemy; hold and a clay double stands up and fights beside you.',
 buttons:[{label:'Clay',icon:icons.clay,cost:14,how:'tap to roll away as soft earth, hold to push a crowd aside'},{label:'Kiln',icon:icons.pot,cost:14,how:'tap to harden clay on an enemy, hold to raise a clay double'}]},
 make(k){
  const {P}=k,q=globalThis.strayElement(k,{tint:'#d08058',name:'Clay',weak:/fire|heat|flame|ember|lava|burn/i});q.all=k.targets;q.solid=()=>P.land()?.weather==='ember';q.why='The heat bakes you hard: here they can hit you.';
  const done=errand(k,{id:'kilnclay',site:'Needle Eye',who:'Potter Sable Roon',look:{seed:655,coat:'#a35a3c',hair:'#d8cbb8',style:11,body:'broad'},ask:['So that’s where my good clay went. It’s been walking about at night. Making faces.','My last kiln helper gave notice when it waved at him. Stand in the light over there and make me a new one. In your own shape, I’m not fussy.'],hint:'Raise a clay double near the light: hold Kiln.',done:'The double bows, and goes to sweep the kiln. Kilnclay is yours.',move:'double'});
  let roll=null,bank=null,lumps=[],twin=null,cast=0,n=0;
  const harden=(f,sec)=>{if(f.boss)sec*=.45;q.hold(f,sec);f.clayTill=P.time+sec;f.iceTill=0};
  const crack=f=>{if(f.clayTill){f.lowstarFloat=false;f.clayTill=0;q.puff(f.x,P.ground(f.x,f.z)+2,f.z,26,'#b5623f',9,6,.6);P.sound('crack')}};
  return {
   busy:()=>!!roll,
   cast(big,w){
    if(roll)return false;const m=q.me();
    if(w){
     if(big){if(!q.pay(38))return false;const h=heading(yaw+PI/2);twin={x:m.x+h.x*3.2,z:m.z+h.z*3.2,t:0,life:14+2*k.rank(),hp:4+k.rank(),at:.6,rot:PI-yaw,swing:0,hurt:0};cast=.6;P.sound('stomp');q.puff(twin.x,q.g(twin.x,twin.z)+.6,twin.z,40,'#c9744c',7,7,.8);done('double',m.x,m.z);return true}
     const f=q.target(32,.7),a=f?Math.atan2(f.x-m.x,m.z-f.z):yaw;if(!q.pay(14))return false;face(P,a);cast=.35;lumps.push({id:++n,x:m.x,z:m.z,y:q.g(m.x,m.z)+3.6,v:7,a,t:0});P.sound('swing');return true}
    if(big){if(bank||!q.pay(32))return false;const a=q.way(28);face(P,a);cast=.6;const h=heading(a);bank={x:m.x+h.x*3,z:m.z+h.z*3,a,t:0,once:new Set()};P.sound('stomp');P.shake=.8;return true}
    if(!q.pay(14))return false;roll={t:0,a:q.way(),once:new Set()};P.cutlassCancel?.();P.sound('evade');q.puff(m.x,q.g(m.x,m.z)+1.5,m.z,26,'#c9744c',5,4,.6);return true
   },
   meet(f){if(!f||!q.pay(8))return false;const m=q.me();harden(f,1.4);q.hit(f,2.5,m.x,m.z,2);P.safe=Math.max(P.safe,.6);P.sound('counter');P.ui.note('Meeting · it only leaves a dent, and sticks',1200);return true},
   blow(n,o,why){const m=q.me();if(twin&&o.from&&!o.from.boss&&Math.hypot(twin.x-m.x,twin.z-m.z)<15&&Math.random()<.4){twin.hp-=n;twin.hurt=1;P.sound('hit');P.safe=Math.max(P.safe,.25);return false}if(roll&&plain(q,/fire|heat|flame|ember|lava|burn/i,o,why))return false;return q.blow(n,o,why)},
   tick(dt){
    q.tick(dt);cast=Math.max(0,cast-dt);const m=q.me();
    if(roll){const r=roll;r.t+=dt;walking=false;const v=30*Math.min(1,r.t*10,(.7-r.t)*8)*dt,h=heading(r.a);k.push(h.x*Math.max(0,v),h.z*Math.max(0,v));const p=q.me();along(q,r.once,m,p,2.4,f=>{q.hit(f,2.4,m.x,m.z,2);if(!f.boss){f.state='rest';f.wind=0;f.t=Math.max(f.t||0,.8)}});P.safe=Math.max(P.safe,.1);if(r.t>.7){roll=null;q.puff(p.x,q.g(p.x,p.z)+1.5,p.z,20,'#c9744c',4,6,.6)}}
    if(bank){const b=bank,h=heading(b.a);b.t+=dt;const v=24*dt;if(b.t<.95&&!vista.solid(b.x+h.x*2,b.z+h.z*2,1.4)&&!P.watch?.blocked(b.x+h.x*2,b.z+h.z*2,1)){b.x+=h.x*v;b.z+=h.z*v}for(const f of k.targets()){const dx=f.x-b.x,dz=f.z-b.z,f1=dx*h.x+dz*h.z,s=Math.abs(dx*-h.z+dz*h.x);if(s<7&&Math.abs(f1)<2.6+(f.size||1)*.6&&b.t<1){if(!b.once.has(f)){b.once.add(f);q.hit(f,5.2,b.x-h.x*3,b.z-h.z*3,1)}P.move(f,h.x*v*(f.boss?.3:1.05),h.z*v*(f.boss?.3:1.05),false);if(!f.boss){f.state='rest';f.wind=0;f.t=Math.max(f.t||0,.9)}}}if(b.t>1.9)bank=null}
    for(const b of lumps){b.t+=dt;const h=heading(b.a);b.x+=h.x*34*dt;b.z+=h.z*34*dt;b.v-=24*dt;b.y+=b.v*dt;const f=q.near(b.x,b.z,1.6)[0];if(f){q.hit(f,3,b.x,b.z,1);if(f.hp>0)harden(f,2.6);P.sound('hit');q.puff(b.x,b.y,b.z,20,'#c9744c',6,5,.6);b.done=1}else if(b.y<q.g(b.x,b.z)+.2||vista.solid(b.x,b.z,.4)){q.puff(b.x,b.y+.3,b.z,16,'#c9744c',6,4,.6);b.done=1}}lumps=lumps.filter(b=>!b.done);
    for(const f of P.foes)if(f.clayTill&&(P.time>f.clayTill||f.hp<=0))crack(f);
    if(twin){const w=twin;w.t+=dt;w.at-=dt;w.swing=w.swing>0&&w.swing<1?w.swing+dt*4:0;w.hurt=Math.max(0,w.hurt-dt*4);const f=k.targets().filter(f=>Math.hypot(f.x-w.x,f.z-w.z)<26).sort((a,b)=>Math.hypot(a.x-w.x,a.z-w.z)-Math.hypot(b.x-w.x,b.z-w.z))[0],h=heading(yaw+PI/2),to=f||{x:m.x+h.x*3.4,z:m.z+h.z*3.4},dx=to.x-w.x,dz=to.z-w.z,d=Math.hypot(dx,dz)||1,gap=f?3.4+(f.size||1)*.5:.6;w.move=0;if(d>gap){const v=Math.min(d-gap,19*dt),x=w.x+dx/d*v,z=w.z+dz/d*v;if(islandAt(x,z)===P.land()&&!vista.solid(x,z,.9)){w.x=x;w.z=z;w.move=.8}else if(d>30){w.x=m.x;w.z=m.z}}if(d>.4)w.rot+=P.turn(w.rot,Math.atan2(dx,dz))*Math.min(1,dt*8);if(f&&d<gap+1.6&&w.at<=0){w.at=1.05;w.swing=.01;q.hit(f,2.6,w.x,w.z,3);P.sound('hit')}if(w.t>w.life||w.hp<=0){q.puff(w.x,q.g(w.x,w.z)+2.4,w.z,44,'#b5623f',9,7,.8);P.sound('crack');for(const e of q.near(w.x,w.z,4.5))q.hit(e,2.2,w.x,w.z,4);twin=null}}
   },
   pose(){if(roll)return {hide:true};if(cast>0)return {tilt:.25,arms:[[-1.9+cast*2,0,-.4],[-1.9+cast*2,0,.4]]};return q.poseBlow()},
   draw(l,t){const m=q.me();
    if(roll)l.push({id:'kc-r',kind:'four-mound',x:m.x,z:m.z,rot:PI-roll.a,size:1.5,roll:0,t});
    if(bank){const b=bank,g=Math.min(1,b.t*5,(1.95-b.t)*2.4);l.push({id:'kc-b',kind:'four-bank',x:b.x,z:b.z,rot:PI-b.a,size:Math.max(.02,g)})}
    for(const b of lumps)l.push({id:'kc-l'+b.id,kind:'four-lump',x:b.x,z:b.z,y:b.y,size:.8,rot:b.t*9});
    for(const f of k.targets())if(f.clayTill>P.time)l.push({id:'kc-f'+f.id,kind:'four-mound',x:f.x,z:f.z,size:.95*(f.size||1),rot:f.rot});
    if(twin){const w=twin;l.push({id:'kc-t',kind:'person',x:w.x,z:w.z,rot:w.rot,move:w.move,swing:w.swing,hurt:w.hurt,look:{seed:655,coat:'#c06a45',hair:'#a85a3a',skin:'#c9744c',style:3,body:'human',armed:1},size:Math.min(1,.2+w.t*2)})}},
   cancel(){roll=null},reset(){roll=bank=twin=null;lumps=[];cast=0;for(const f of P.foes)if(f.clayTill){f.lowstarFloat=false;f.clayTill=0}}
  }
 }});
// ------------------------------------------------------------------ What the two beasts share: three shapes, always faster and stronger
function shapes(k,names){
 const {P}=k,b={form:0,t:9,to(f){if(b.form===f)return false;b.form=f;b.t=0;P.cutlassCancel?.();P.sound(f?'roar':'jump');const m=P.me();vista.stage.burst(m.x,P.ground(m.x,m.z)+2,m.z,26,'#cbb49a',9,6,.7);P.shake=Math.max(P.shake,f?.5:.2);P.ui.note(names[f],1100);return true},
  tick(dt){b.t+=dt;if(b.form&&(P.cave||P.ship?.aboard||P.ship?.trip))b.form=0},
  // The half animal is the best fighter, the whole one the quickest.
  might:()=>[1,1.3,1.12][b.form],pace:()=>[1,1.1,1.28][b.form],
  swell:()=>b.t<.4?.45+.55*Math.sin(b.t/.4*PI/2):1};
 return b
}
const beastTools=k=>{const {P}=k,q=globalThis.strayElement(k,{tint:'#fff',name:'',weak:/^$/});q.all=k.targets;return q};
// ------------------------------------------------------------------ The giant moth
S.push({id:'mossmoth',about:{name:'Mossmoth',site:'Silk Lantern',tint:'#c3a6d8',rim:'#a6dcc2',prop:'pod',word:'giant moth',beast:true,air:true,label:'Beat',cost:12,icon:icons.wing,ranks:'Tide-high — Night Dust',
 how:'Beat: tap for a beat of the wings that throws small enemies back and shows hidden ones; hold to hover and let a wide cloud of dust fall. Blink: tap and the eyes on your wings open, one enemy stands still; hold to fly, silent and slow. Shape: tap to change, hold for the whole moth.',
 buttons:[{label:'Beat',icon:icons.wing,cost:12,how:'tap for a beat of the wings, hold for a cloud of dust'},{label:'Blink',icon:icons.eye,cost:14,how:'tap to make one enemy stand still, hold to fly without a sound'},{label:'Shape',icon:icons.shape,cost:0,how:'tap to change shape, hold for the whole moth'}]},
 make(k){
  const {P}=k,q=beastTools(k),B=shapes(k,['Human','Half moth','The whole moth']);
  const done=errand(k,{id:'mossmoth',site:'Silk Lantern',who:'Lamplighter Fay Osk',look:{seed:668,coat:'#6d5a86',hair:'#cfc6da',style:14,female:true,body:'human'},ask:['Every night something big comes and sits on my lamp. I thought it was the moth. It turns out the moth is you.','I’d like the lamp dusted. Properly, from above. Stand in the light, and let your wings do it.'],hint:'Hold Beat near the light: hover, and let the dust fall.',done:'The lamp burns clear, and slightly mauve. Mossmoth is yours.',move:'dust'});
  let beat=0,hover=null,dust=null,blink=null,rise=0;
  const wet=()=>['rain','squall','snow'].includes(P.land()?.weather),lamp=()=>P.rule?.dark>.2;
  const cost=c=>wet()?Math.round(c*1.4):c;
  return {
   form:()=>B.form,busy:()=>!!hover&&!P.air.on,
   cast(big,w){
    const m=q.me();
    if(w===2)return B.to(big?2:(B.form+1)%3);
    if(w===1){
     if(P.air.on&&P.air.wing){P.air.dive=true;P.air.up=false;return true}
     if(big){if(!q.pay(cost(24)))return false;if(!B.form)B.to(2);P.air.fly({speed:37,climb:13,sink:1.5,top:60});P.air.up=true;rise=.8;P.sound('swing');return true}
     const f=q.target(30,.8);if(!f){P.ui.note('Nobody is looking at you.',1000);return false}if(!q.pay(cost(14)))return false;if(!B.form)B.to(1);blink={f,t:0};const s=(f.boss?1:3.2)+.2*k.rank();q.hold(f,s);f.mothTill=P.time+s;face(P,Math.atan2(f.x-m.x,m.z-f.z));P.sound('charge');return true}
    if(big){if(hover||!q.pay(cost(32)))return false;if(!B.form)B.to(1);hover={t:0};dust={x:m.x,z:m.z,t:0,life:5+k.rank(),r:12};P.sound('swing');done('dust',m.x,m.z);return true}
    if(!q.pay(cost(12)))return false;if(!B.form)B.to(1);beat=.45;const a=q.way(24);face(P,a);P.sound('swing');P.shake=Math.max(P.shake,.3);for(const f of k.targets()){const d=P.far(f.x,f.z);if(d<16&&Math.abs(P.turn(a,Math.atan2(f.x-m.x,m.z-f.z)))<.95){q.hit(f,2.8,m.x,m.z,9);if(!f.boss){f.state='rest';f.wind=0;f.t=Math.max(f.t||0,.6)}}}for(const f of P.foes)if(P.far(f.x,f.z)<34){f.hidden=false;f.mothSeen=P.time+6}for(const s of P.shots)if(P.far(s.x,s.z)<13)s.t=0;const h=heading(a);q.puff(m.x+h.x*5,q.g(m.x,m.z)+2,m.z+h.z*5,34,'#d9c7e6',13,5,.6);return true
   },
   meet(f){if(!f||!q.pay(8))return false;const m=q.me(),a=Math.atan2(m.x-f.x,f.z-m.z),h=heading(a);k.push(h.x*8,h.z*8);q.hit(f,3,m.x,m.z,3);if(!f.boss){f.state='rest';f.t=Math.max(f.t||0,1)}P.safe=Math.max(P.safe,.7);beat=.4;P.sound('counter');P.ui.note('Meeting · the wind of the blow carries you off',1200);return true},
   blow:()=>undefined,might:B.might,pace:()=>B.pace()*(lamp()?1.08:1),
   tick(dt){
    q.tick(dt);B.tick(dt);beat=Math.max(0,beat-dt);const m=q.me();
    if(rise>0&&(rise-=dt)<=0)P.air.up=false;if(hover&&(hover.t+=dt)>1.3)hover=null;
    if(dust){dust.t+=dt;if(dust.t>.35)for(const f of q.near(dust.x,dust.z,dust.r)){f.slowTill=P.time+.3;f.slowBy=f.boss?.75:.4;if((f.dustAt||0)<P.time){f.dustAt=P.time+.8;q.hit(f,1.5,dust.x,dust.z);f.open=Math.max(f.open||0,.6)}}if(dust.t>dust.life)dust=null}
    if(blink&&(blink.t+=dt)>.8)blink=null;
    for(const f of P.foes)if(f.mothTill&&(P.time>f.mothTill||f.hp<=0)){f.lowstarFloat=false;f.mothTill=0}
   },
   pose(){if(B.form===2)return {hide:true};const fly=P.air.on,b=sin(P.time*(fly?11:4));if(B.form===1){if(hover)return {lift:2.6*sin(Math.min(1,hover.t/1.3)*PI),arms:[[0,0,-1.2],[0,0,1.2]]};if(fly)return {tilt:.75,arms:[[.3,0,-.5],[.3,0,.5]]};if(beat>0)return {tilt:-.25+beat,arms:[[-.4,0,-1.3+beat*2],[-.4,0,1.3-beat*2]]}}return null},
   draw(l,t){
    const m=q.me(),fly=P.air.on,j=typeof jumpHeight==='function'?jumpHeight():0,y=fly?P.air.y:P.walkHeight(m.x,m.z)+j+(hover?2.6*sin(Math.min(1,hover.t/1.3)*PI):0);
    if(B.form&&!eyes)l.push({id:'mm-body',kind:B.form===2?'four-moth':'four-moth-wings',x:m.x,z:m.z,y,rot:PI/2-dir,size:(B.form===2?1.9:1.15)*B.swell(),flap:beat>0||hover?1:fly?.8:walking?.5:.22,blink:blink?sin(blink.t/.8*PI):0,tilt:fly?.35:0});
    if(dust){const g=Math.min(1,dust.t*2,(dust.life-dust.t));for(let i=0;i<7;i++){const a=i*.9+dust.x,r=dust.r*.6*(i?1:0);l.push({id:'mm-d'+i,kind:'sp-cloud',x:dust.x+sin(a)*r,z:dust.z+cos(a)*r,y:q.g(dust.x,dust.z)+1.4,size:3.8*g,cols:['#7b6a94','#b59fce','#e2d4ee','#c8f0dc'],fade:.45})}}
    for(const f of k.targets()){if(f.mothTill>P.time)l.push({id:'mm-e'+f.id,kind:'four-eye',x:f.x,z:f.z,y:P.ground(f.x,f.z)+6.6*(f.size||1),rot:t*.6,size:1.1});if(f.mothSeen>P.time)l.push({id:'mm-s'+f.id,kind:'sp-glow',x:f.x,z:f.z,lift:.3,size:3,tint:'#a6dcc2'})}
   },
   cancel(){},reset(){B.form=0;beat=0;hover=dust=blink=null;if(P.air.on&&P.air.wing)P.air.stop();for(const f of P.foes)if(f.mothTill){f.lowstarFloat=false;f.mothTill=0}}
  }
 }});
// ------------------------------------------------------------------ The giant trilobite
S.push({id:'crowncarapace',about:{name:'Crowncarapace',site:'Spiral Reef',tint:'#4fc6bd',rim:'#d2473f',prop:'shell',word:'giant trilobite',beast:true,label:'Shell',cost:12,icon:icons.shell,ranks:'Tide-high — Deep Time',
 how:'Shell: tap for a twist of the shell; hold to race zigzag across the ground in armour. Burrow: tap to dig in and come up under an enemy; hold to lock the shell, and burst open. Shape: tap to change, hold for the whole trilobite.',
 buttons:[{label:'Shell',icon:icons.shell,cost:12,how:'tap for a twist of the shell, hold to race zigzag in armour'},{label:'Burrow',icon:icons.dig,cost:16,how:'tap to come up under an enemy, hold to lock the shell and burst open'},{label:'Shape',icon:icons.shape,cost:0,how:'tap to change shape, hold for the whole trilobite'}]},
 make(k){
  const {P}=k,q=beastTools(k),B=shapes(k,['Human','Half trilobite','The whole trilobite']);
  const done=errand(k,{id:'crowncarapace',site:'Spiral Reef',who:'Fossil hunter Ann Moss',look:{seed:683,coat:'#2f7f86',hair:'#5b3a2a',style:9,female:true,body:'human'},ask:['Four hundred million years old, that shell. And you’ve got sand on it.','I’m looking for its bed. It ought to be just under the light over there. I have a very small brush. You’ve got a rather better way down.'],hint:'Burrow near the light: tap Burrow.',done:'There it is: a hollow of exactly your shape. Crowncarapace is yours.',move:'dig'});
  let twist=0,race=null,dig=null,lock=null,wave=null;
  return {
   form:()=>B.form,busy:()=>!!race||!!dig,walkOnly:()=>!!lock,
   cast(big,w){
    if(race||dig||lock)return false;const m=q.me();
    if(w===2)return B.to(big?2:(B.form+1)%3);
    if(w===1){
     if(big){if(!q.pay(26))return false;if(!B.form)B.to(1);lock={t:0};P.sound('counter');P.cutlassCancel?.();return true}
     const f=q.target(26,.9);if(!q.pay(16))return false;if(!B.form)B.to(1);const a=f?Math.atan2(f.x-m.x,m.z-f.z):q.way();dig={t:0,a,f,from:m,up:0};done('dig',m.x,m.z);P.cutlassCancel?.();P.sound('stomp');q.puff(m.x,q.g(m.x,m.z)+.4,m.z,36,'#a98d62',9,6,.7);return true}
    if(big){if(!q.pay(30))return false;if(!B.form)B.to(1);race={t:0,a:q.way(30),once:new Map()};P.cutlassCancel?.();P.sound('evade');return true}
    if(!q.pay(12))return false;if(!B.form)B.to(1);twist=.42;P.sound('swing');for(const f of q.near(m.x,m.z,5.6)){q.hit(f,5,m.x,m.z,5);P.sound('hit')}return true
   },
   meet(f){if(!f||!q.pay(8))return false;const m=q.me();q.hit(f,3,m.x,m.z,2);if(f.k?.man&&!f.boss)f.crownDrop=P.time+4;f.state='rest';f.t=Math.max(f.t||0,1.1);P.safe=Math.max(P.safe,.6);twist=.3;P.sound('counter');P.ui.note('Meeting · the shell clamps the weapon',1200);return true},
   blow(n,o,why){if((dig&&!dig.up||lock)&&(o.from||/^Shot/.test(why))){if(lock){lock.held=(lock.held||0)+n;P.sound('tap');P.safe=Math.max(P.safe,.15)}return false}if(race&&o.from&&!o.from.boss){P.sound('tap');return false}},
   might:B.might,pace:()=>B.pace()*(lock?0:1),
   tick(dt){
    q.tick(dt);B.tick(dt);twist=Math.max(0,twist-dt);const m=q.me();
    if(race){const r=race;r.t+=dt;walking=false;const a=r.a+.75*Math.sign(sin(r.t*11)),h=heading(a),v=52*Math.min(1,r.t*8,(1.35-r.t)*7)*dt,was={...m};k.push(h.x*Math.max(0,v),h.z*Math.max(0,v));dir=a-PI/2;const p=q.me();for(const f of k.targets()){if((r.once.get(f)||0)>P.time||Math.hypot(f.x-p.x,f.z-p.z)>3.4+(f.size||1)*.6)continue;r.once.set(f,P.time+.45);q.hit(f,3.6,was.x,was.z,7);P.shake=Math.max(P.shake,.4);P.sound('hit')}if(Math.random()<.6)q.puff(p.x,q.g(p.x,p.z)+.4,p.z,4,'#bfa57b',6,4,.4);if(r.t>1.35)race=null}
    if(dig){const d=dig;d.t+=dt;walking=false;if(!d.up){const f=d.f?.hp>0?d.f:null,to=f?{x:f.x,z:f.z}:{x:d.from.x+heading(d.a).x*13,z:d.from.z+heading(d.a).z*13},dx=to.x-m.x,dz=to.z-m.z,l=Math.hypot(dx,dz)||1,v=Math.min(l,46*dt);k.push(dx/l*v,dz/l*v);if(Math.random()<.8)q.puff(m.x,q.g(m.x,m.z)+.3,m.z,4,'#a98d62',4,5,.4);if(l<2.2||d.t>.85){d.up=.01;const p=q.me();P.sound('stomp');P.shake=.9;q.puff(p.x,q.g(p.x,p.z)+.6,p.z,46,'#a98d62',12,12,.8);for(const e of q.near(p.x,p.z,4.8)){q.hit(e,7.2,p.x,p.z,4);if(!e.boss){e.state='rest';e.wind=0;e.t=Math.max(e.t||0,1.2)}}}}else if((d.up+=dt)>.45)dig=null}
    if(lock){lock.t+=dt;walking=false;if(lock.t>1.5){const d=6+Math.min(6,(lock.held||0)*2);lock=null;wave={x:m.x,z:m.z,t:0};P.sound('thunder');P.shake=1.1;for(const f of q.near(m.x,m.z,10)){q.hit(f,d,m.x,m.z,13);if(!f.boss){f.state='rest';f.wind=0;f.t=Math.max(f.t||0,.9)}}q.puff(m.x,q.g(m.x,m.z)+1.5,m.z,50,'#9fe3da',18,6,.7)}}
    if(wave&&(wave.t+=dt)>.5)wave=null
   },
   pose(){if(dig&&!dig.up)return {hide:true};if(B.form===2)return {hide:true};if(lock)return {tilt:1.1,lift:-.5};if(twist>0)return {turn:PI/2-dir+twist/.42*PI*2,tilt:.3};if(race)return {tilt:1.05};if(dig)return {tilt:-.4,lift:3*sin(dig.up/.45*PI)};return null},
   draw(l,t){
    const m=q.me(),j=typeof jumpHeight==='function'?jumpHeight():0,y=P.walkHeight(m.x,m.z)+j;
    if(B.form&&!eyes&&!(dig&&!dig.up))l.push({id:'cc-body',kind:B.form===2?'four-trilobite':'four-shell',x:m.x,z:m.z,y:y+(dig?3*sin(dig.up/.45*PI):0),rot:PI/2-dir+(twist>0&&B.form===2?twist/.42*PI*2:0),size:(B.form===2?1.8:1.1)*B.swell(),curl:lock?Math.min(1,lock.t*5):0,run:race?1:walking?.5:.08});
    if(dig&&!dig.up)l.push({id:'cc-hump',kind:'four-mound',x:m.x,z:m.z,size:1.5,rot:PI-dig.a,earth:1});
    if(wave)l.push({id:'cc-w',kind:'sp-wave',x:wave.x,z:wave.z,ring:3+wave.t*20,tint:'#4fc6bd',tint2:'#e8fffb',high:1.4,fade:1-wave.t*2})},
   cancel(){race=null},reset(){B.form=0;twist=0;race=dig=lock=wave=null}
  }
 }});
}
