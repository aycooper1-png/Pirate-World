'use strict';
// 054 · Tackskin, stick to anything. The first power in the socket of copperflash.js, and the pattern for the next ones.
(globalThis.strayPowers??=[]).push({id:'tackskin',
 about:{name:'Tackskin',site:'Honeycomb',tint:'#ffc79a',rim:'#e0a04a',prop:'pod',word:'sticks to anything',label:'Stick',air:true,buttons:[{label:'Stick',cost:16,how:'tap for the long hand, hold for the wall or the gum',icon:''},{label:'Gum',cost:14,how:'tap to glue one enemy to the spot, hold to shoot yourself across on a gum rope',icon:'<path d="M4 18c6 0 4-10 16-12M4 18l1-5m-1 5l5 1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'}],cost:16,ranks:'Tide-high — Stuck Fast',
  how:'Tap: your palm shoots out and takes an enemy’s weapon, or the enemy. Hold: run along a wall and drop on somebody, or in the open lay ground nobody gets loose from.',
  icon:'<path d="M12 21v-7M7 13V7m3.3 6V4.5m3.4 8.5V4.5M17 13V7M6 13c0 5 3 8 6 8s6-3 6-8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'},
 make({P,ready,bearing,spend,rank,balance,targets,ahead,clear,push}){
  let palm=null,run=null,field=null,cool=0,shot=null,rope=null;
  const dusty=()=>['dust','ash'].includes(P.land()?.weather)?1.5:1,gum='#ffc79a',gold='#ffe0a0';
  const hold=(f,sec)=>{f.lowstarFloat=true;f.stuckTill=P.time+sec;f.wind=0;f.leap=null;f.state='rest';f.t=Math.max(f.t||0,sec+.2);f.open=Math.max(f.open||0,sec+.4)};
  const loose=f=>{if(f.stuckTill){f.lowstarFloat=false;f.stuckTill=0}};
  const pay=n=>{n=Math.round(n*dusty());if(balance()<n)return false;spend(n);return true};
  const disarm=f=>{if(f.k?.man&&!f.boss)f.crownDrop=P.time+5};
  // ---- Tap: the long hand
  function grab(){
   const f=ahead(20+3*rank(),.75)[0];if(!f){P.ui.note('Nobody within reach of your hand.',1100);return false}
   if(!pay(16))return false;
   const heavy=f.boss||f.size>1.6||f.ai==='slam';palm={f,t:0,heavy,hit:0};P.cutlassCancel?.();P.sound('swing');P.ui.note(heavy?'Palm Snatch · it’s you who flies':'Palm Snatch',1100);return true
  }
  // In the air there is nothing to hold on to but the enemy: the gum draws you down to him, and his weapon stays in your hand.
  function reel(){if(!P.focus?.pick(46)||!pay(14))return false;P.sound('swing');return P.air.dive4?.({damage:4,radius:5.5,tint:gum,land:(m,f)=>{if(f?.hp>0){hold(f,f.boss?.7:1.8);disarm(f)}}})||false}
  function palmTick(dt){
   const p=palm,f=p.f,m=P.me();p.t+=dt;if(!(f.hp>0)||p.t>.75){palm=null;return}
   if(p.t<.14)return;
   if(!p.hit){p.hit=1;hold(f,f.boss?.7:1.5);disarm(f);P.sound('counter');P.wound(f,f.boss?1.4:2.4,true);vista.stage.burst(f.x,P.ground(f.x,f.z)+3,f.z,14,gum,6,5,.6)}
   const d=P.far(f.x,f.z),gap=4.6+(f.size||1);if(d<=gap)return;const s=Math.min(d-gap,dt*46),x=(m.x-f.x)/d,z=(m.z-f.z)/d;
   // The light come to you; to the heavy you go yourself.
   if(p.heavy)push(-x*s,-z*s);else P.move(f,x*s,z*s,false)
  }
  // ---- Hold: along the wall, or the gum
  // A wall beside you: solid for a good stretch, with free ground in front of it.
  function wall(){
   const m=P.me(),b=P.land();if(!b||!vista.walled)return null;let best=null;
   for(let i=0;i<16;i++){const a=i*Math.PI/8,x=Math.sin(a),z=-Math.cos(a);let d=1.4;while(d<11&&!vista.walled(m.x+x*d,m.z+z*d,.35))d+=.6;if(d>=11)continue;
    const at={x:m.x+x*(d-1.9),z:m.z+z*(d-1.9)};
    for(const s of [1,-1]){const u=-z*s,v=x*s;let n=0;while(n<30&&vista.walled(at.x+u*n+x*2.6,at.z+v*n+z*2.6,.7)&&!vista.blocked(at.x+u*n,at.z+v*n)&&!vista.solid(at.x+u*n,at.z+v*n,.7))n+=1.5;
     const score=n+14*Math.cos(P.turn(bearing(),Math.atan2(u,-v)))-2*d;if(n>=8&&(!best||score>best.score))best={score,n,u,v,s,at,x,z}}}
   return best
  }
  function big(){
   const w=wall();if(!pay(w?30:34))return false;P.cutlassCancel?.();P.push.x=P.push.z=0;
   if(w){run={...w,t:0,from:{...P.me()},gone:0,time:.28+w.n/34};P.safe=Math.max(P.safe,run.time+.5);P.sound('jump');P.ui.note('Wall Run',1100);return true}
   const m=P.me();field={x:m.x,z:m.z,r:11+2*rank(),t:0,life:4.5+rank()};P.sound('splash');P.shake=.5;P.ui.note('Gum Ground',1200);
   vista.stage.burst(m.x,P.ground(m.x,m.z)+1,m.z,34,gum,14,5,.8);return true
  }
  // ---- Second button: glue one to the spot, or fly along your own rope
  function glue(b){
   if(b){if(!pay(20))return false;const m=P.me(),f=ahead(60,.3)[0],a=f?Math.atan2(f.x-m.x,m.z-f.z):bearing();rope={x:m.x,z:m.z,t:0,originY:Math.max(0,P.ground(m.x,m.z))+.15};P.air.go({a,speed:86,lift:19,time:.34,hold:22});P.safe=Math.max(P.safe,.4);P.sound('jump');return true}
   const f=ahead(46,.6)[0];if(!f){P.ui.note('Nobody in front of you.',900);return false}if(!pay(14))return false;shot={f,t:0,from:{...P.me(),y:Math.max(0,P.ground(P.me().x,P.me().z))+(P.air.on?P.air.h:0)+3.25}};P.sound('swing');return true
  }
  function runTick(dt){
   const r=run;r.t+=dt;walking=false;
   if(r.t<.28){const k=r.t/.28;P.put(r.from.x+(r.at.x-r.from.x)*k,r.from.z+(r.at.z-r.from.z)*k);return}
   if(r.gone<r.n&&!r.drop){const s=Math.min(34*dt,r.n-r.gone);r.gone+=s;P.put(r.at.x+r.u*r.gone,r.at.z+r.v*r.gone);dir=Math.atan2(r.v,r.u);
    if(Math.floor(r.gone/4)!==Math.floor((r.gone-s)/4)){P.sound('tap');const m=P.me();vista.stage.burst(m.x+r.x,P.ground(m.x,m.z)+6,m.z+r.z,4,gum,3,2,.4)}
    const f=targets().filter(f=>P.far(f.x,f.z)<13&&clear(P.me(),f))[0];if(!(f&&r.gone>5||r.gone>=r.n))return;r.drop={f:f||null,t:0,from:{...P.me()}};return}
   if(!r.drop)r.drop={f:null,t:0,from:{...P.me()}};
   const q=r.drop;q.t+=dt;const k=Math.min(1,q.t/.26),f=q.f;
   if(f?.hp>0){const a=Math.atan2(f.x-q.from.x,f.z-q.from.z),d=Math.max(0,Math.hypot(f.x-q.from.x,f.z-q.from.z)-3-(f.size||1)),s=d*k-(q.done||0);q.done=d*k;push(Math.sin(a)*s,Math.cos(a)*s)}
   if(k<1)return;
   const m=P.me();P.sound('stomp');P.shake=.7;vista.stage.burst(m.x,P.ground(m.x,m.z)+.6,m.z,18,gold,9,4,.6);
   for(const o of targets())if(P.far(o.x,o.z)<(o===f?9:6)){P.wound(o,o.boss?3:5,true);if(o.hp>0)hold(o,o.boss?.4:.9)}
   run=null;cool=.5;P.keep()
  }
  function fieldTick(dt){
   const q=field;q.t+=dt;if(q.t>q.life){for(const f of targets())loose(f);field=null;return}
   for(const f of targets())if(!P.airy?.has(f.kind)&&Math.hypot(f.x-q.x,f.z-q.z)<q.r){
    if(f.boss){f.t=Math.max(f.t||0,f.gum?0:.8);f.gum=1;P.move(f,(q.x-f.x)*dt*.6,(q.z-f.z)*dt*.6,false)}
    else if(!f.stuckTill){hold(f,q.life-q.t);P.sound('splash');vista.stage.burst(f.x,P.ground(f.x,f.z)+.6,f.z,8,gum,4,3,.5)}}
  }
  return {
   busy:()=>!!run||!!palm?.heavy&&!!palm.hit,
   cast(b,w){if(!ready()||run||palm||cool>0)return false;if(!w&&P.air?.on&&b){P.ui.note('Hold Stick on the ground; tap in the air to reel toward an enemy.',1200);return false}return w?glue(b):P.air?.on?reel():b?!field&&big():grab()},
   // Stuck Fast: the weapon that should have hit you stays in your palm.
   meet(f){if(!f||!pay(12))return false;hold(f,f.boss?1:2);disarm(f);P.sound('counter');P.safe=Math.max(P.safe,.6);P.ui.note('Meeting · Stuck Fast',1200);vista.stage.burst(f.x,P.ground(f.x,f.z)+3,f.z,16,gold,7,5,.6);return true},
   blow:()=>run?false:undefined,
   tick(dt){
    cool=Math.max(0,cool-dt);for(const f of P.foes)if(f.stuckTill&&P.time>f.stuckTill)loose(f);
    if(rope&&((rope.t+=dt)>.5||!P.air.on))rope=null;if(shot&&!P.staticFight?.frozen(shot.from.x+(shot.f.x-shot.from.x)*Math.min(1,shot.t/.22),shot.from.z+(shot.f.z-shot.from.z)*Math.min(1,shot.t/.22))){shot.t+=dt;if(shot.t>.22){const f=shot.f;shot=null;if(f.hp>0){P.wound(f,1.5,true);if(f.hp>0)hold(f,f.boss?.8:3.4);P.sound('splash');vista.stage.burst(f.x,P.ground(f.x,f.z)+2,f.z,20,gold,7,5,.6)}}}if(palm)palmTick(dt);if(run)runTick(dt);if(field)fieldTick(dt)
   },
   pose(held=0){
    if(!run){if(shot){const u=Math.min(1,shot.t/.22),f=shot.f,m=P.me(),a=Math.atan2(f.x-m.x,m.z-f.z);return {turn:Math.PI-a,tilt:.18*Math.sin(Math.PI*u),arms:[[-.5,0,-.65,.72],[-1.8+.4*u,0,.18,.3]],legs:[-.18,.26],stow:true}}
     if(held>0&&!palm&&!P.air.on)return {tilt:.14,lift:-.20,arms:[[-.7,0,-.65,.7],[-.96,0,.65,.8]],legs:[-.3,.3],stow:true};
     return null;
    }const r=run,up=Math.min(1,r.t/.28),down=r.drop?Math.min(1,r.drop.t/.26):0,h=7.5*Math.sin(up*Math.PI/2)*(1-down*down);
    // Feet on the wall, head towards the street.
    return {lift:h,roll:(r.s>0?1:-1)*1.15*up*(1-down),turn:r.t<.28?Math.atan2(r.x,r.z):Math.atan2(r.u,r.v),tilt:down?.5*(1-down):0}
   },
   draw(l,t){
    if(shot){const k=shot.t/.22,f=shot.f,from=shot.from,dx=f.x-from.x,dz=f.z-from.z,dy=Math.max(0,P.ground(f.x,f.z))+2.5-from.y;
     l.push({id:'tack-shot',kind:'sp-tack-dart',x:from.x+dx*k,z:from.z+dz*k,y:from.y+dy*k+1.3*Math.sin(k*Math.PI),dx:dx*k,dy:dy*k,dz:dz*k,progress:k})}
    if(rope){const m=P.me();l.push({id:'tack-rope',kind:'sp-tack-rope',x:rope.x,z:rope.z,y:rope.originY,x2:m.x,z2:m.z,y2:Math.max(0,P.ground(m.x,m.z))+P.air.h+3.1,age:rope.t})}
    if(palm&&palm.f.hp>0){const m=P.me(),f=palm.f,k=Math.min(1,palm.t/.14),y=P.ground(m.x,m.z)+3.2,x=m.x+(f.x-m.x)*k,z=m.z+(f.z-m.z)*k;
     for(let i=1;i<=9;i++){const u=i/9;l.push({id:'tack-arm'+i,kind:'gum',x:m.x+(x-m.x)*u,z:m.z+(z-m.z)*u,y:y+Math.sin(u*Math.PI)*.8-.5,size:(i===9?.95:.42)*(1+.1*Math.sin(t*30+i)),tint:i===9?gold:gum})}}
    if(field){const q=field,g=Math.min(1,q.t*5)*Math.min(1,(q.life-q.t)*2);l.push({id:'tack-field',kind:'mark',x:q.x,z:q.z,size:q.r*g,fill:.75,tint:gum});
     for(let i=0;i<13;i++){const a=i*2.4,d=q.r*Math.sqrt((i+.5)/13)*g;l.push({id:'tack-blob'+i,kind:'gum',x:q.x+Math.sin(a)*d,z:q.z+Math.cos(a)*d,lift:-.55+.18*Math.sin(t*3+i),size:.7+.25*Math.sin(t*2+i*1.7),tint:i%3?gum:gold})}}
    for(const f of P.foes)if(f.stuckTill>P.time)l.push({id:'tack-on'+f.id,kind:'sp-tack-bind',x:f.x,z:f.z,radius:1.5*(f.size||1),left:f.stuckTill-P.time,age:t%3})
   },
   cancel(){if(run){run=null;cool=.4}palm=null},
   reset(){run=palm=field=shot=rope=null;cool=0;for(const f of P.foes)loose(f)}
  }
 }
});
