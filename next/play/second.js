'use strict';
// 057 · The second button of the powers that keep their old engine. Each only adds; button one stays as it was.
{
const S=globalThis.strayPowers??=[],sin=Math.sin,cos=Math.cos,PI=Math.PI;
const add=(id,button,make,air=false)=>S.push({id,more:true,about:{air,buttons:[button].flat()},make(k){
 const {P}=k,held=new Set(),q={
  g:(x,z)=>Math.max(0,P.ground(x,z)),h:()=>P.air.on?P.air.h:0,
  pay(n){if(k.balance()<n){P.ui.note('Out of breath: wait for your Balance.',900);return false}k.spend(n);return true},
  near:(x,z,r)=>k.targets().filter(f=>Math.hypot(f.x-x,f.z-z)<r+(f.size||1)*.8),
  one(range=30,arc=.8){const f=k.ahead(range,arc)[0];if(!f)P.ui.note('Nobody in front of you.',900);return f},
  hit(f,d,x,z,push=0){P.wound(f,(f.boss?.55:1)*d*(.8+.1*k.rank()),true);if(push&&f.hp>0){const a=Math.atan2(f.x-x,f.z-z),n=f.boss?push*.2:push/Math.max(1,(f.size||1)*.8);P.move(f,sin(a)*n,cos(a)*n,false)}},
  daze(f,s){if(f.boss)s*=.35;f.state='rest';f.wind=0;f.leap=null;f.t=Math.max(f.t||0,s);f.open=Math.max(f.open||0,s)},
  hold(f,s){if(f.boss)s*=.3;held.add(f);f.lowstarFloat=true;f.heldTill=P.time+s;q.daze(f,s)},
  release(f){if(!held.delete(f))return;f.lowstarFloat=false;f.lowstarLift=0;f.heldTill=0;if(f.sunk)f.sunk=0},
  free(all){for(const f of held)if(all||!(f.hp>0)||!P.foes.includes(f)||P.time>f.heldTill)q.release(f)},
  dust:(x,z,n,c='#cbb49a',v=9,u=6)=>vista.stage.burst(x,q.g(x,z)+.6,z,n,c,v,u,.7),
  ring(l,id,x,z,t,o={}){if(t<.5)l.push({id,kind:'sp-wave',x,z,ring:1.5+t*(o.v||34),tint:o.a||'#9a7a52',tint2:o.b||'#e0c49a',high:o.high||.8,fade:1-t/.5})},
  face(f){const m=P.me();dir=Math.atan2(f.z-m.z,f.x-m.x);P.facing=P.time+.4}
 };
 const e=make(k,q),tick=e.tick,reset=e.reset;e.tick=dt=>{q.free();tick(dt)};e.reset=()=>{q.free(true);reset()};return e
}});
const shapeIcon='<path d="M5 9 8 3l4 3 4-3 3 6-2 8-5 4-5-4ZM9 11h.1M15 11h.1M10 16h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>';
// The half shape of a beast: comes and goes at a tap, a little faster and stronger, and all your own movements stay.
const halfShape=(k,q,id,name,tint)=>{const {P}=k,H={on:false,t:0,
  turn(on=!H.on){if(on===H.on)return true;H.on=on;H.t=0;P.cutlassCancel?.();P.sound('jump');P.sound(on?'charge':'swing');const m=P.me();vista.stage.burst(m.x,q.g(m.x,m.z)+3,m.z,on?26:14,tint,9,6,.6);P.ui.note(on?name:'Human',1000);return true},
  off(){H.on=false},tick(dt){H.t+=dt;if(H.on&&(P.cave||P.ship?.trip))H.on=false}};return (P.halfShapes??={})[id]=H};
const I={fist:'<path d="M6 10h9a3 3 0 0 1 3 3v3a3 3 0 0 1-3 3H9l-3-4ZM3 6h4m3 0h4m3 0h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
 blast:'<path d="M12 3l2 5 5-2-2 5 5 2-5 2 2 5-5-2-2 5-2-5-5 2 2-5-5-2 5-2-2-5 5 2Z" fill="currentColor"/>',step:'<path d="M3 20h5v-5h5v-5h5V5h3" fill="none" stroke="currentColor" stroke-width="2.2"/>',
 down:'<path d="M12 3v13m-5-5l5 5 5-5M4 20h16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',grab:'<path d="M6 21c-3-6-2-9 0-12l2 5V4l3 9V2l2 11 3-9v10l3-4c1 5-1 8-4 11Z" fill="currentColor"/>',
 whip:'<path d="M3 20C5 8 9 16 12 10S18 3 21 5M3 20c8-1 12-1 18-5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',flame:'<path d="M12 3c1 4 6 5 6 11a6 6 0 0 1-12 0c0-3 2-4 3-6 1 2 2 2 3-5Z" fill="currentColor"/>',foot:'<path d="M7 3h6v9l6 4v4H7ZM3 21h18" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'};

add('rivetheart',{label:'Fist',icon:I.fist,cost:14,how:'tap: your fist flies off on a chain; hold: turn wholly into iron, nothing hurts you but you only walk'},(k,q)=>{
 const {P}=k;let fist=null,iron=0,armoredAt=0,dent=null;
 return {
  cast(big){if(big){if(iron>0){iron=0;return true}if(!q.pay(34))return false;iron=5+k.rank();armoredAt=P.time;P.sound('stomp');P.sound('counter');P.ui.note('Iron, all of you',1200);const m=P.me();vista.stage.burst(m.x,q.g(m.x,m.z)+3,m.z,30,'#ffb46a',9,6,.6);return true}
   if(fist)return false;const f=q.one(38);if(!f||!q.pay(14))return false;fist={f,t:0};q.face(f);P.sound('swing');return true},
  blow:()=>{if(iron>0){P.sound('tap');P.safe=Math.max(P.safe,.2);return false}},pace:()=>iron>0?.5:1,might:()=>iron>0?1.4:1,walkOnly:()=>iron>0,
  tick(dt){iron=Math.max(0,iron-dt);if(dent&&(dent.t+=dt)>1.14)dent=null;if(fist){const s=fist;s.t+=dt;if(!s.hit&&s.t>.24){s.hit=1;const m=P.me();dent={x:s.f.x,z:s.f.z,t:0};if(s.f.hp>0){q.hit(s.f,6.5,m.x,m.z,9);q.daze(s.f,.8)}q.dust(dent.x,dent.z,26,'#ad9174',13,5);P.sound('cannon');P.shake=.9;vista.stage.burst(s.f.x,q.g(s.f.x,s.f.z)+3,s.f.z,24,'#ffb46a',12,7,.6)}if(s.t>.5)fist=null}},
  armor:()=>iron>0?{age:P.time-armoredAt,left:iron}:null,
  pose(held=0){
   if(held>0)return {arms:[[-.75,0,-.61,.76],[-.62,.27,.65,.83]],legs:[-.22,.28],lift:-.19,stow:true};
   if(fist){
    const u=fist.t<.24?fist.t/.24:Math.max(0,1-(fist.t-.24)/.26);
    return {arms:[[-.52-u*.31,0,-.64,.64],[-.85-u*.89,-.23+u*.18,.48-u*.25,.78*(1-u)]],
     legs:[-.32-.18*u,.46],tilt:.29*u-.10,roll:-.14*u,stow:true};
   }
   if(iron>0&&P.time-armoredAt<.8)return {arms:[[-.76,0,-.64,.48],[-.76,0,.64,.48]],legs:[-.31,.26],lift:-.2,stow:true};
   return null;
  },
  draw(l){const m=P.me(),y=q.g(m.x,m.z)+3.6;
   if(fist){
    const s=fist,u=s.t<.24?s.t/.24:Math.max(0,1-(s.t-.24)/.26);
    const dx=s.f.x-m.x,dz=s.f.z-m.z,a=Math.atan2(dz,dx);
    const x=m.x+dx*u,z=m.z+dz*u,endY=y+(q.g(s.f.x,s.f.z)-q.g(m.x,m.z)-.15)*u;
    l.push({id:'rv-chain',kind:'sp-rivet-links',x:m.x,z:m.z,y,x2:x,z2:z,y2:endY},
     {id:'rv-fist',kind:'sp-rivet-hand',x,z,y:endY,rot:PI/2-a,size:.95+.77*u,phase:s.t/.5})
   }
   const age=P.time-armoredAt;
   if(iron>0&&age<.66)l.push({id:'rv-locking',kind:'sp-rivet-bands',x:m.x,z:m.z,phase:age/.66});
   if(dent)l.push({id:'rv-dent',kind:'sp-rivet-dent',x:dent.x,z:dent.z,y:q.g(dent.x,dent.z)+.04,size:1.74,phase:dent.t/1.14});},
  cancel(){},reset(){fist=dent=null;iron=0;armoredAt=0}}
});

add('knockseed',{label:'Blast',icon:I.blast,cost:11,how:'tap: a quick blast from your hand; hold: a blast under your feet throws you over the roofs, and again in the air'},(k,q)=>{
 const {P}=k;let pops=[],n=0;
 const pop=(x,z,y,r,mode,rot,scorch)=>pops.push({id:++n,x,z,y,r,mode,rot,scorch,t:0});
 const staged=(t,impact,recover)=>t<.11?impact:impact+(recover-impact)*Math.min(1,(t-.11)/.24);
 return {
  cast(big){const m=P.me(),floor=q.g(m.x,m.z),h=q.h();
   if(big){if(!q.pay(18))return false;pop(m.x,m.z,floor+h+.5,4.5,'launch',0,h<1.4);
    const [x,z]=P.rollInput?.()||[sin(yaw),-cos(yaw)];for(const f of q.near(m.x,m.z,6))if(!P.air.on)q.hit(f,4,m.x,m.z,9);P.air.go({a:Math.atan2(x,-z),speed:34,lift:27,time:.24,hold:26});P.sound('cannon');P.shake=1.3;q.dust(m.x,m.z,30,'#ffb46a',14,5);return true}
   if(!q.pay(11))return false;
   const a=yaw,x=m.x+sin(a)*7,z=m.z-cos(a)*7;
   pop(m.x+sin(a)*1.48+cos(a)*.64,m.z-cos(a)*1.48+sin(a)*.64,floor+h+3.7,3.6,'hand',PI-a,h<1.4);
   dir=a-PI/2;P.facing=P.time+.35;P.sound('cannon');P.shake=.6;
   for(const f of q.near(x,z,6.6))q.hit(f,4.8,m.x,m.z,9);
   return true
  },
  tick(dt){for(const p of pops)p.t+=dt;pops=pops.filter(p=>p.t<(p.scorch?2.35:.82))},
  pose(held=0){
   if(held>0){
    const u=Math.min(1,held/.29);
    return {tilt:.12*u,lift:-.32*u,roll:-.105*u,arms:[[-.66,0,-.55,.6],[-.86,-.28,.53,1.04]],
     legs:[-.39*u,.51*u],stow:true};
   }
   const p=pops.at(-1);
   if(!p||p.t>.37)return null;
   const t=p.t,launch=p.mode==='launch';
   return launch?{tilt:staged(t,.24,-.20),arms:[[-.36,0,-.63,.19],[-.36,0,.63,.19]],
     legs:[staged(t,-.75,-.38),staged(t,.37,.13)],stow:true}:
    {tilt:staged(t,.24,-.05),lift:staged(t,-.27,0),roll:staged(t,-.10,0),
     arms:[[-.56,0,-.48,.69],[staged(t,-1.63,-.76),-.16,.19,staged(t,.12,.76)]],
     legs:[staged(t,-.48,0),staged(t,.57,0)],stow:true};
  },
  light(){
   const p=pops.at(-1);
   return p&&p.t<.15?{x:p.x,y:p.y+.15,z:p.z,intensity:510*(1-p.t/.15)**2}:null;
  },
  draw(l){for(const p of pops){
   if(p.t<.82)l.push({id:'kn-'+p.id,kind:'sp-seed-compression',x:p.x,z:p.z,y:p.y,rot:p.rot,
    size:p.r*.72,mode:p.mode,age:p.t});
   if(p.scorch&&p.t>.025){
    const hand=p.mode==='hand',distance=hand?1.35:0;
    const x=p.x+sin(p.rot)*distance,z=p.z+cos(p.rot)*distance;
    l.push({id:'kn-char-'+p.id,kind:'sp-seed-scorch',x,z,y:q.g(x,z)+.04,rot:p.rot,size:hand?1.7:2.85,
     mode:p.mode,age:p.t});
   }
  }},
  cancel(){},reset(){pops=[]}}

},true);

add('bulwarkhand',{label:'Step',icon:I.step,cost:9,how:'tap: a step shoots up under you and throws you on, again and again up to a roof; hold: four walls close round one enemy'},(k,q)=>{
 const {P}=k;let steps=[],cage=null,n=0;
 return {
  cast(big){const m=P.me();if(big){if(cage)return false;const f=q.one(36);if(!f||!q.pay(30))return false;cage={f,x:f.x,z:f.z,t:0,life:f.boss?1.6:4,r:2.6+(f.size||1)*1.1};q.hold(f,cage.life);q.face(f);P.sound('stomp');P.shake=.9;q.dust(f.x,f.z,30,'#8fcabb',10,6);return true}
   if(!q.pay(9))return false;const [x,z]=P.rollInput?.()||[sin(yaw),-cos(yaw)],h=q.h();steps.push({id:++n,x:m.x,z:m.z,t:0,h:h+.5,rot:Math.atan2(x,z)});P.air.go({a:Math.atan2(x,-z),speed:30,lift:17,time:.18,hold:22});P.sound('stomp');q.dust(m.x,m.z,12,'#8fcabb',6,5);return true},
  tick(dt){for(const s of steps)s.t+=dt;steps=steps.filter(s=>s.t<1.6);if(cage){cage.t+=dt;if(cage.t>cage.life||!(cage.f.hp>0)){if(cage.f.hp>0){q.hit(cage.f,5,cage.x+1,cage.z,0);P.sound('cannon')}q.dust(cage.x,cage.z,34,'#8fcabb',12,7);cage=null}}},
  pose(held=0){
   if(held>0)return {tilt:.21,lift:-.31,arms:[[-.6,0,-.42,.81],[-.6,0,.42,.81]],legs:[-.36,.47],stow:true};
   if(cage&&cage.t<.38){const rise=Math.min(1,cage.t/.25);return {tilt:.12-.22*rise,
    arms:[[-.57-1.13*rise,0,-.56,.78],[-.57-1.13*rise,0,.56,.78]],legs:[-.29,.33],stow:true}}
   const step=steps.at(-1);
   if(step&&step.t<.37){const push=Math.min(1,step.t/.19);
    return {tilt:.35-.48*push,arms:[[-.58,0,-.79,.44],[-1.38+push,0,.68,.49]],
     legs:[-.92+.67*push,.46-.54*push],stow:true}}
   return null;
  },
  draw(l){for(const s of steps)l.push({id:'bw-s'+s.id,kind:'sp-cleft-slab',mode:'step',x:s.x,z:s.z,rot:s.rot,high:Math.max(1.65,s.h),grown:Math.min(1,s.t*9,(1.6-s.t)*3),age:s.t,offset:s.h});
   if(cage)for(let i=0;i<4;i++){const a=i*PI/2;l.push({id:'bw-c'+i,kind:'sp-cleft-slab',mode:'cage',x:cage.x+sin(a)*cage.r,z:cage.z+cos(a)*cage.r,rot:a,size:cage.r*.44,high:6.5/(cage.r*.44),grown:Math.min(1,cage.t*8,(cage.life-cage.t)*5)})}},
  cancel(){},reset(){steps=[];cage=null}}
},true);

add('lowstar',{label:'Weight',icon:I.down,cost:16,how:'tap: one enemy becomes so heavy that they kneel; hold: make yourself light and float'},(k,q)=>{
 const {P}=k;let press=null,float=0,rise=0;
 return {
  cast(big){if(big){if(P.air.on){P.air.dive=true;return true}if(!q.pay(26))return false;float=6+k.rank();P.air.fly({speed:26,climb:11,sink:1.6,top:34});rise=1.1;P.air.up=true;P.sound('charge');P.ui.note('Light as dust · hold Jump to rise',1600);return true}
   const f=q.one(40);if(!f||!q.pay(16))return false;press={f,t:0};q.face(f);q.hold(f,2.4);P.sound('stomp');P.shake=.8;return true},
  tick(dt){if(rise>0&&((rise-=dt)<=0||!P.air.on)){rise=0;P.air.up=false}if(float>0&&(float-=dt)<=0&&P.air.wing)P.air.wing.sink=9;if(!P.air.on){float=0;P.air.dive=false}
   if(press){const s=press;s.t+=dt;if(!s.hit&&s.t>.35&&s.f.hp>0){s.hit=1;q.hit(s.f,5.5,s.f.x+1,s.f.z,0);q.dust(s.f.x,s.f.z,26,'#cdbfff',10,3);P.sound('cannon');P.shake=1.2}if(s.t>2.4)press=null}},
  pose:()=>P.air.on?{tilt:.3+.08*sin(P.time*2),roll:.12*sin(P.time*1.4),arms:[[-.3,0,-1],[-.3,0,1]]}:press&&press.t<.5?{arms:[null,[-2.6+press.t*4,0,0]]}:null,
  draw(l){if(press){const s=press,f=s.f;
   l.push({id:'ls-pit',kind:'sp-plumb-field',x:f.x,z:f.z,phase:s.t/2.4,ring:2.6+(f.size||1)})
  }
  if(P.air.on){const m=P.me();l.push({id:'ls-wake',kind:'sp-free-weight',x:m.x,z:m.z,y:q.g(m.x,m.z)+q.h(),dive:P.air.dive})}
  },
  cancel(){},reset(){press=null;float=0;P.air.dive=false}}
},true);

add('duskpool',{label:'Hand',icon:I.grab,cost:15,how:'tap: a hand of darkness drags one enemy to you; hold: the ground turns black and swallows everybody near'},(k,q)=>{
 const {P}=k,el=globalThis.strayElement?.(k,{tint:'#171226',name:'Darkness',weak:/light|lamp|sun|flash/i});let hand=null,pit=null,burn=0,steps=[],from=null,n=0,burst=null;
 // Darkness is fire's black twin: the same tongues, hands and shoulders alight, the same torn wound; but what it takes, it pulls in.
 const feet=()=>{const m=P.me();return {x:m.x,z:m.z,y:P.air.on?P.air.y:P.walkHeight(m.x,m.z)}},show=globalThis.emberPerformance?.({P,feet});if(el)el.passCue=show?.mend;
 return {
  hold(sec,w){show?.hold(sec,w)},let(){show?.release()},
  duskCue(){const c=show?.cue(burn);if(!c)return null;c.blade=0;if(c.wound)c.wound.rim='#6a5fd0';if(hand){c.hand=1;c.forearm=1;c.side='both'}return c},
  pit:()=>pit&&{x:pit.x,z:pit.z,r:Math.max(.5,Math.min(13.5,pit.t*42)),k:Math.min(1,pit.t*8,(2.2-pit.t)*3)},
  dim:()=>pit?.72*Math.min(1,pit.t*4,Math.max(0,2.2-pit.t)*3):hand?.22*Math.min(1,hand.t*6):0,
  cast(big){const m=P.me();show?.release();if(big){if(pit||!q.pay(36))return false;burn=4;show?.start('barrier');P.sound('emberWake');pit={x:m.x,z:m.z,t:0,in:[]};P.sound('charge');P.shake=.8;return true}
   if(hand)return false;const f=q.one(44);if(!f||!q.pay(15))return false;burn=3;hand={f,t:0,heavy:f.boss||(f.size||1)>1.8};q.face(f);q.hold(f,1.5);P.sound('swing');return true},
  blow:(n,o,w)=>el?.blow(n,o,w),
  tick(dt){el?.tick(dt);show?.tick(dt);burn=Math.max(0,burn-dt);const m=P.me(),A=P.duskpool?.action;
   if(A&&A.from!==from){from=A.from;burn=Math.max(burn,2.4);steps.push({x:A.from.x,z:A.from.z,t:0,id:++n},{x:A.to.x,z:A.to.z,t:-.2,id:++n})}if(!A)from=null;for(const e of steps)e.t+=dt;steps=steps.filter(e=>e.t<.75);if(burst&&(burst.t+=dt)>.7)burst=null;
   if(hand){const s=hand,f=s.f;s.t+=dt;if(!(f.hp>0)||s.t>1.1)hand=null;else if(s.t>.2){const d=P.far(f.x,f.z),gap=4.5+(f.size||1);if(d>gap&&!s.done){const v=Math.min(d-gap,dt*(s.heavy?12:52));P.move(f,(m.x-f.x)/d*v,(m.z-f.z)/d*v,false)}else if(!s.done){s.done=1;q.hit(f,4.6,m.x,m.z,0);P.sound('hit');P.shake=.6}}}
   if(pit){const p=pit;p.t+=dt;if(p.t>.35&&!p.took){p.took=1;p.in=q.near(p.x,p.z,13).filter(f=>!P.airy?.has(f.kind));for(const f of p.in)q.hold(f,1.6)}
    if(p.took&&!p.out){for(const f of p.in)if(!f.boss&&f.hp>0){f.sunk=1;const d=Math.hypot(f.x-p.x,f.z-p.z)||1;if(d>3)P.move(f,(p.x-f.x)/d*dt*7,(p.z-f.z)/d*dt*7,false)}if(p.t>1.7){p.out=1;burst={x:p.x,z:p.z,t:0};P.sound('cannon');P.shake=1.8;for(const f of p.in)if(f.hp>0){f.sunk=0;q.hit(f,8,p.x,p.z,13)}vista.stage.burst(p.x,q.g(p.x,p.z)+1,p.z,60,'#171226',18,14,1)}}
    if(p.t>2.2)pit=null}},
  pose(held=0){if(held>0){const u=Math.min(1,held/.33);return {arms:[[-1.25*u,0,-.48,.62],[-1.25*u,0,.48,.62]],legs:[-.32*u,.38*u],lift:-.23*u,tilt:.16*u,stow:true}}
   if(hand){const t=hand.t,p=Math.min(1,t/.18),r=Math.min(1,Math.max(0,(t-.18)/.42));return {arms:[[-.78,0,-.68,.42],[-.88-p*.71+r*.65,0,.36-r*.18,r*1.38]],legs:[-.34,.39],tilt:.24*p-.15*r,roll:-.12*r,stow:true}}
   if(pit){const t=pit.t,p=Math.sin(Math.PI*Math.min(1,t/.40)),e=t>1.7?Math.sin(Math.PI*Math.min(1,(t-1.7)/.42)):0;return {arms:[[-.92-p*.56-e*.52,0,-.67-.28*e,.64],[-.92-p*.56-e*.52,0,.67+.28*e,.64]],legs:[-.38,.41],tilt:.22+.12*p-.27*e,lift:-.30*(1-e),stow:true}}
   return show?.pose(P.air.on,null)||el?.poseBlow()||null},
  draw(l,t){const m=P.me(),h=feet(),L=[],add=(id,p,o)=>L.push({...p,id,kind:'ember-cast-ribbons',...o}),end=pit?Math.max(0,Math.min(1,(2.2-pit.t)*3)):0;
   show?.draw(L,{grow:0,size:()=>1,blaze:burn,dash:null,ring:pit,balls:[],booms:[],patches:[]});
   if(pit)for(const o of L)if(o.id.startsWith('ember-barrier-')||o.id==='ember-banked-barrier'){if(o.id==='ember-banked-barrier'){o.fade=1;o.reach=8;o.size=1.62;o.count=30}if(o.id==='ember-barrier-bed'){o.fade=1;o.reach=8.2;o.size=1.5}o.fade*=end;o.pull=pit.t<1.7}
   for(const e of steps)if(e.t>0)add('dusk-step-'+e.id,{x:e.x,z:e.z,y:P.ground(e.x,e.z)+.1},{mode:'spark',reach:1.7,size:1.25,heading:e.id,age:e.t,fade:Math.min(1,e.t*9,(.75-e.t)*3)});
   if(hand){const s=hand,f=s.f,u=Math.min(1,s.t/.18),a=Math.atan2(f.x-m.x,m.z-f.z),H={x:h.x+sin(a)*1.5,z:h.z-cos(a)*1.5,y:h.y+3.5},go=Math.min(1,(1.1-s.t)*5),z=f.size||1,d=[(f.x-H.x)*u,(P.ground(f.x,f.z)+2.4*z-H.y)*u,(f.z-H.z)*u];
    L.push({...H,id:'dusk-grasp',kind:'sp-dusk-hand',x2:f.x,z2:f.z,y2:P.ground(f.x,f.z)+2.6*z,age:s.t,targetSize:z});L.push({...H,id:'dusk-palm',kind:'ember-live-coal',size:.62*u*go,hot:.8,heading:a});L.push({...H,id:'dusk-palm-light',kind:'dusk-streaks',reach:2.6,fade:go});
    if(u===1)add('dusk-grip',{x:f.x,z:f.z,y:P.ground(f.x,f.z)+1.1*z},{mode:'wound',size:.62*z,reach:2.2,heading:a+PI,age:s.t,fade:go})}
   if(pit){const p=pit,r=Math.min(13.5,p.t*42)*end,y=q.g(p.x,p.z);L.push({id:'dusk-in',kind:'dusk-streaks',x:p.x,z:p.z,y:y+.3,reach:13.5,rise:3.2,fade:end*(p.t<1.7?1:0)});if(!p.out)L.push({id:'dusk-current',kind:'sp-dusk-current',x:p.x,z:p.z,y,radius:r,age:p.t,fade:end});
    if(p.took&&!p.out)for(const f of p.in)if(f.hp>0)add('dusk-sink-'+f.id,{x:f.x,z:f.z,y:P.ground(f.x,f.z)+.1},{mode:'spark',reach:1.1*(f.size||1),size:1,heading:0,age:p.t,fade:.95,pull:1})}
   if(burst){const p=burst,y=q.g(p.x,p.z)+.2,k=Math.min(1,(.7-p.t)*3);L.push({id:'dusk-thrown-out',kind:'sp-dusk-erupt',x:p.x,z:p.z,y,age:p.t});add('dusk-erupt',{x:p.x,z:p.z,y},{mode:'front',reach:3+p.t*15,size:2.1,heading:0,age:p.t,fade:k});add('dusk-erupt-heart',{x:p.x,z:p.z,y},{mode:'spark',count:14,reach:2+p.t*5,size:2.6,heading:1,age:p.t,fade:k})}
   for(const o of L){o.id=o.id.replace('ember-','dusk-');if(o.kind.startsWith('ember-'))o.dark=true;l.push(o)}
   for(const o of l){const f=P.foes.find(f=>f.id===o.id);if(f?.sunk&&pit)o.sink=Math.max(0,Math.min(5,(pit.t-.35)*5))}},
  cancel(){show?.release()},reset(){hand=pit=burst=from=null;burn=0;steps=[];show?.reset()}}
});

add('eightwake',[{label:'Whip',icon:I.whip,cost:12,how:'tap: two arms strike like whips; hold: a cloud of ink, and you slip away'},{label:'Shape',icon:shapeIcon,cost:0,how:'tap: half octopus and back'}],(k,q)=>{
 const {P}=k,half=halfShape(k,q,'eightwake','Half octopus','#7f8fd0');let whip=null,ink=null;
 return {
  half,cast(big,w){if(w===2)return half.turn();const m=P.me();if(big){if(!q.pay(26))return false;ink={x:m.x,z:m.z,t:0};P.safe=Math.max(P.safe,1.2);P.sound('splash');P.ui.note('Gone in the ink',1000);return true}
   if(whip||!q.pay(12))return false;whip={t:0,a:yaw,n:0};dir=yaw-PI/2;P.facing=P.time+.6;P.sound('swing');return true},
  pace:()=>(ink&&ink.t<3?1.5:1)*(half.on?1.06:1),might:()=>half.on?1.12:1,blow:()=>ink&&ink.t<3.5&&P.far(ink.x,ink.z)<13?false:undefined,
  tick(dt){half.tick(dt);if(whip){const s=whip,m=P.me();s.t+=dt;while(s.n<2&&s.t>.14+s.n*.2){const side=s.n?1:-1;s.n++;P.sound('hit');P.shake=.4;for(const f of q.near(m.x+sin(s.a)*8,m.z-cos(s.a)*8,9.5)){const a=Math.atan2(f.x-m.x,m.z-f.z);if(Math.abs(P.turn(s.a,a))<1.4){f.safe=0;q.hit(f,3.1,m.x-cos(s.a)*side*6,m.z-sin(s.a)*side*6,4)}}}if(s.t>.6)whip=null}
   if(ink){ink.t+=dt;for(const f of q.near(ink.x,ink.z,12)){f.slowTill=P.time+.4;f.slowBy=.35;if(!f.boss)q.daze(f,.5)}if(ink.t>5)ink=null}},
  pose(held=0){
   if(held>0){const u=Math.min(1,held/.35);return {tilt:.14*u,lift:-.26*u,arms:[[-.76,0,-.72,.58],[-.76,0,.72,.58]],legs:[-.24,.27],stow:true}}
   if(whip){const t=whip.t,j=t<.2?0:1,u=Math.max(0,Math.min(1,(t-j*.2)/.26)),s=j?1:-1,p=Math.sin(u*PI);
    return {turn:PI-whip.a+s*.8*p,tilt:.16*p,roll:s*.22*p,lift:-.16*p,arms:j?[[-.64,0,-.8,.65],[-1.05-.63*p,0,.7-.55*p,.50]]:[[-1.05-.63*p,0,-.7+.55*p,.50],[-.64,0,.8,.65]],legs:[-.24*p,.31*p],stow:true}}
   if(ink&&ink.t<.55){const u=Math.sin(PI*Math.min(1,ink.t/.55));return {tilt:.46*u,lift:-.47*u,arms:[[-.7,0,-.65,.92],[-.7,0,.65,.92]],legs:[-.48*u,.48*u],stow:true}}
   return null
  },
  draw(l,t){const m=P.me();if(whip){const s=whip,y=q.g(m.x,m.z)+3;for(let j=0;j<2;j++){const u=Math.max(0,Math.min(1,(s.t-j*.2)/.26));if(u<=0||u>=1)continue;const side=j?1:-1;
    l.push({id:'ew-whip-'+j,kind:'sp-eightwake-whip',x:m.x+cos(s.a)*side*.85,z:m.z+sin(s.a)*side*.85,y,bearing:s.a,side,progress:u});
   }}
   if(ink){const f=Math.max(0,Math.min(1,ink.t*5,5-ink.t));
    // Keep the dark, wet area readable without a solid curtain over the fight:
    // low, broken ring wisps thin out around the moving captain and foes.
    const people=[{x:m.x,z:m.z,r:1.7},...q.near(ink.x,ink.z,15).map(a=>({x:a.x,z:a.z,r:Math.max(1.2,(a.size||1)*.8)}))];
    l.push({id:'ew-ink-film',kind:'sp-eightwake-ink',x:ink.x,z:ink.z,age:ink.t});
    const grown=Math.min(1,ink.t*4);
    for(let i=0;i<8;i++){
     const a=i*2.4+ink.t*.36,d=(4.2+5.5*Math.sqrt(i/7))*grown,x=ink.x+sin(a)*d,z=ink.z+cos(a)*d;
     let clear=1;for(const p of people){const k=Math.max(0,Math.min(1,(Math.hypot(x-p.x,z-p.z)-p.r-1.5)/3));clear=Math.min(clear,k*k*(3-2*k))}
     l.push({id:'ew-i'+i,kind:'sp-cloud',x,z,lift:.55+.25*sin(t+i),size:(.75+clear*(1.1+.15*(i%3)))*grown,fade:f*(.035+.36*clear),cols:['#101126','#242044','#453b6d','#9481a9']})
    }
   }},
  cancel(){},reset(){whip=ink=null;half.off()}}
});

add('lanternstag',[{label:'Flames',icon:I.flame,cost:13,how:'tap: three small flames fly from the antlers; hold: rear up, and a ring of light blinds everybody near'},{label:'Shape',icon:shapeIcon,cost:0,how:'tap: half stag and back; hold: the whole stag, running'}],(k,q)=>{
 const {P}=k,half=halfShape(k,q,'lanternstag','Half stag','#ffd9a0');let fl=[],rear=null,shotPose=null,n=0;
 const whole=()=>!!P.lanternstag?.form,cap=x=>Math.max(0,Math.min(1,x));
 const ease=x=>{x=cap(x);return x*x*(3-2*x)};
 // The visual origin is the antler rack in whole form, the head otherwise.
 const crest=()=>{const m=P.me(),a=yaw,d=whole()?3.8:.30;return {x:m.x+sin(a)*d,z:m.z-cos(a)*d,y:q.g(m.x,m.z)+(whole()?13.3:half.on?7.6:6.9)}};
 const visual=s=>{const k=1-ease(s.t/.25);return [s.x+s.ox*k,s.y+s.oy*k,s.z+s.oz*k]};
 return {
  busy:()=>!!rear&&rear.t<.6,
  half,cast(big,w){if(w===2){const L=P.lanternstag;if(L?.form){L.hold();half.turn(true);return true}return big?!!L?.hold():half.turn()}const m=P.me();if(big){if(rear||!q.pay(30))return false;rear={x:m.x,z:m.z,t:0};P.sound('charge');return true}
   if(!q.pay(13))return false;const t=k.ahead(48,.9),c=crest(),y=q.g(m.x,m.z)+7.5;shotPose={t:0,a:yaw};for(let i=0;i<3;i++)fl.push({id:++n,x:m.x+cos(yaw)*(i-1)*1.4,z:m.z+sin(yaw)*(i-1)*1.4,y,a:yaw+(i-1)*.5,f:t[i%Math.max(1,t.length)],t:-i*.09,ox:c.x-m.x,oy:c.y-y,oz:c.z-m.z,trail:[]});P.sound('emberWake');return true},
  pace:()=>half.on&&!P.lanternstag?.form?1.14:1,might:()=>half.on?1.1:1,
  tick(dt){half.tick(dt);if(shotPose&&(shotPose.t+=dt)>.48)shotPose=null;for(const s of fl){if(s.t>=0&&P.staticFight?.frozen(s.x,s.z))continue;s.t+=dt;if(s.t<0)continue;if(s.f?.hp>0){const w=Math.atan2(s.f.x-s.x,s.z-s.f.z);s.a+=P.turn(s.a,w)*Math.min(1,dt*9);s.y+=(q.g(s.f.x,s.f.z)+2.5-s.y)*Math.min(1,dt*4)}else s.y-=dt*4;s.x+=sin(s.a)*44*dt;s.z-=cos(s.a)*44*dt;s.trail.unshift(visual(s));if(s.trail.length>16)s.trail.pop();const f=q.near(s.x,s.z,1.4)[0];if(f){s.done=1;f.safe=0;q.hit(f,3,s.x-sin(s.a)*3,s.z+cos(s.a)*3,3);vista.stage.burst(s.x,s.y,s.z,14,'#ffe7ad',8,6,.5)}else if(s.t>1.2)s.done=1}fl=fl.filter(s=>!s.done);
   if(rear){const r=rear;r.t+=dt;if(!r.hit&&r.t>.5){r.hit=1;P.sound('thunder');P.shake=1.3;P.ui.flash?.('#fff3cf');q.dust(r.x,r.z,40,'#ffe7ad',18,7);for(const f of q.near(r.x,r.z,17)){q.hit(f,3.4,r.x,r.z,4);q.daze(f,3);f.blindTill=P.time+3}}if(r.t>1.1)rear=null}},
  pose(held=0){
   if(rear){const t=rear.t,r=t<.45?ease(t/.45):1-ease((t-.45)/.29),land=t>.5?sin(PI*cap((t-.5)/.37)):0;
    if(t>.89)return null;
    return {stagRear:r,stagLand:land,stagCharge: t<.5?ease(t/.5):0,tilt:-.24*r+.23*land,lift:.55*r-.23*land,arms:[[-.8-1.45*r,0,-.4-.38*r,.65],[-.8-1.45*r,0,.4+.38*r,.65]],legs:[-.25*r-.34*land,.24*r+.31*land],stow:true}}
   if(held>0){const f=ease(held/.4);return {stagCharge:.25+.75*f,tilt:.18*f,lift:-.25*f,arms:[[-.65,0,-.72,.70],[-.65,0,.72,.70]],legs:[-.30*f,.30*f],stow:true}}
   if(shotPose){const t=shotPose.t,u=sin(PI*cap(t/.48));return {stagShot:u,turn:PI-shotPose.a,tilt:.15*u,lift:-.18*u,arms:[[-1.1,0,-.75-.35*u,.44],[-1.1,0,.75+.35*u,.44]],legs:[-.22*u,.28*u],stow:true}}
   return null
  },
  light(){const charge=P.strayPose?.()?.stagCharge||0;
   if(rear?.hit){const f=cap((1.1-rear.t)/.5);return {x:rear.x,z:rear.z,y:q.g(rear.x,rear.z)+3.4,intensity:150*f}}
   if(charge>0)return {...crest(),intensity:60+110*charge};
   return null;
  },
  draw(l,t){
   for(const s of fl)if(s.t>=0){const [x,y,z]=visual(s);l.push({id:'st-'+s.id,kind:'sp-stag-comet',x,z,y,age:s.t,bearing:s.a,seed:s.id,trail:[[0,0,0],...s.trail.slice(1).map(p=>[p[0]-x,p[1]-y,p[2]-z])]})}
   const charge=P.strayPose?.()?.stagCharge||0;if(charge>0){const c=crest();l.push({id:'st-tines',kind:'sp-stag-tines',...c,charge,wide:whole()?1.7:1})}
   if(rear?.hit)l.push({id:'st-r',kind:'sp-stag-dawn',x:rear.x,z:rear.z,age:rear.t-.5});
   for(const f of k.targets())if(f.blindTill>P.time)l.push({id:'st-b'+f.id,kind:'sp-stag-blind',x:f.x,z:f.z,lift:5.6*(f.size||1),size:1.15*(f.size||1),left:f.blindTill-P.time})
  },
  cancel(){rear=null;shotPose=null},reset(){fl=[];rear=shotPose=null;half.off()}}
});

add('highreach',{label:'Stamp',icon:I.foot,cost:15,how:'tap: stamp, and the ground jumps; hold as a giant: pick up an enemy and throw them'},(k,q)=>{
 const {P}=k;let stamp=null,grab=null,landing=null;const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};const giant=()=>!!P.highreach?.giant;
 return {
  busy:()=>!!stamp&&stamp.t<.45||!!grab&&grab.t<.9,
  cast(big){const m=P.me();if(stamp||grab||P.highreach?.action)return false;
   if(big){if(!giant()){const ok=P.highreach.hold();if(ok)P.ui.note('A giant now · hold again to pick somebody up',1800);return ok}const f=k.targets().filter(f=>P.far(f.x,f.z)<24&&!f.boss).sort((a,b)=>P.far(a.x,a.z)-P.far(b.x,b.z))[0];if(!f){P.ui.note('Nobody within reach of your hand.',900);return false}if(!q.pay(24))return false;grab={f,t:0,a:yaw,trail:[]};q.face(f);q.hold(f,3);P.sound('swing');return true}
   if(!q.pay(15))return false;if(landing?.id==='hr-r')landing=null;stamp={x:m.x,z:m.z,t:0,s:giant()?2:1,a:yaw};P.sound('swing');return true},
  tick(dt){if(landing&&(landing.t+=dt)>.83)landing=null;if(stamp){const s=stamp;s.t+=dt;if(!s.hit&&s.t>.3){s.hit=1;P.sound('cannon');P.shake=1.1*s.s;for(let i=0;i<8;i++){const a=i*PI/4;q.dust(s.x+sin(a)*4*s.s,s.z+cos(a)*4*s.s,8)}const at=P.me();s.x=at.x;s.z=at.z;for(const f of q.near(s.x,s.z,12*s.s))if(!P.airy?.has(f.kind)){q.hit(f,3.6*(s.s>1?1.8:1),s.x,s.z,5);q.daze(f,1.4);f.hopT=P.time+.5}}if(s.t>.85){landing={x:s.x,z:s.z,t:s.t-.3,range:12*s.s,id:'hr-r'};stamp=null}}
   if(grab){const s=grab,f=s.f,m=P.me();s.t+=dt;if(!(f.hp>0)){q.release(f);grab=null;return}
    if(s.t<.45){const u=s.t/.45;f.lowstarLift=11*u;const d=P.far(f.x,f.z);if(d>4)P.move(f,(m.x-f.x)/d*dt*30,(m.z-f.z)/d*dt*30,false)}
    else if(s.t>.6){const v=62*dt;f.lowstarLift=Math.max(0,11-((s.t-.6)/.65)**2*11);P.move(f,sin(s.a)*v,-cos(s.a)*v,false);s.trail.unshift([f.x,q.g(f.x,f.z)+(f.lowstarLift||0)+2.5,f.z]);if(s.trail.length>15)s.trail.pop();if(s.t>1.25){q.release(f);P.sound('cannon');P.shake=1.4;q.dust(f.x,f.z,34);const x=f.x,z=f.z;landing={x,z,t:0,range:7,id:'hr-landing'};for(const o of q.near(x,z,7))q.hit(o,o===f?10:5,x+(o===f?1:0),z,o===f?0:9);grab=null}}}},
  pose(held=0){
   if(stamp&&stamp.t<.67){const t=stamp.t,r=t<.21?ease(t/.21):1-ease((t-.21)/.09),impact=t>.3?sin(PI*Math.min(1,(t-.3)/.37)):0;
    return {turn:PI-stamp.a,lift:.35*r*stamp.s-.32*impact*stamp.s,tilt:-.14*r+.23*impact,roll:.13*r,arms:[[-.72-.55*r,0,-.6,.6],[-.72-.55*r,0,.6,.6]],legs:[-.18*r-.22*impact,-.83*r+.08*impact],stow:true}}
   if(grab){const t=grab.t,raise=ease(t/.45),throwing=ease((t-.6)/.19),recover=ease((t-.81)/.44),a=grab.a;
    return {turn:PI-a,tilt:.24*(1-raise)-.14*raise+.34*throwing*(1-recover),roll:-.14*raise+.26*throwing,lift:-.20*(1-raise),arms:[[-.65,0,-.65,.6],[-.75-1.98*raise+2.15*throwing-.35*recover,0,.48-.29*raise,.78*raise*(1-throwing)]],legs:[-.32*(1-recover),.37*(1-recover)],stow:true}}
   if(held>0){const p=ease(held/.45);return {tilt:.18*p,lift:-.25*p,arms:[[-.65,0,-.68,.72],[-.92,0,.68,.8]],legs:[-.28*p,.33*p],stow:true}}
   return null
  },
  draw(l,t){if(stamp?.hit)l.push({id:'hr-r',kind:'sp-hr-impact',x:stamp.x,z:stamp.z,age:stamp.t-.3,range:12*stamp.s});
   if(landing)l.push({id:landing.id,kind:'sp-hr-impact',x:landing.x,z:landing.z,age:landing.t,range:landing.range});
   if(grab?.trail.length){const s=grab,f=s.f,y=q.g(f.x,f.z)+(f.lowstarLift||0)+2.5;l.push({id:'hr-wake',kind:'sp-hr-toss',x:f.x,z:f.z,y,age:s.t,bearing:s.a,trail:s.trail.map(p=>[p[0]-f.x,p[1]-y,p[2]-f.z])})}
   for(const o of l){const f=P.foes.find(f=>f.id===o.id);if(!f)continue;if(f.hopT>P.time)o.lift=(o.lift||0)+4*sin((f.hopT-P.time)/.5*PI);
    // foes.js already applies lowstarLift; a second addition held enemies
    // twenty-two metres up while their physical lift was only eleven.
   }},
  cancel(){stamp=null},reset(){stamp=grab=landing=null;for(const f of P.foes)f.lowstarLift=0}}
});
}
