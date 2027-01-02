'use strict';
// 055 · Lightning, fire, ice and sand, rebuilt to the owner's words. Two buttons each, tap and hold.
// Always there, without a button: a blow without Spirit goes straight through the body. Their opposite makes them solid again.
{
const S=globalThis.strayPowers??=[],TAU=Math.PI*2,sin=Math.sin,cos=Math.cos;
const icon={flash:'<path d="M13 2L5 13h6l-1 9 9-12h-6l2-8Z" fill="currentColor"/>',bolt:'<path d="M5 3h14M12 5l-4 7h4l-2 9 7-11h-4l2-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',ball:'<path d="M12 3c1 4 6 5 6 11a6 6 0 0 1-12 0c0-3 2-4 3-6 1 2 2 2 3-5Z" fill="currentColor"/>',body:'<path d="M12 3c1 3 4 4 4 7m-8 0c0-3 3-4 4-7M8 21c-3-3-3-8 0-11m8 0c3 3 3 8 0 11M12 9v12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
 frost:'<path d="M12 2v20M3 7l18 10M21 7L3 17" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',shard:'<path d="M4 20l5-12 3 6 4-11 4 17Z" fill="currentColor"/>',blade:'<path d="M3 20C7 17 9 10 19 3c-2 8-3 13-6 17Z" fill="currentColor"/>',dune:'<path d="M2 18c4 0 5-8 10-8s6 8 10 8M4 13c3 0 4-6 8-6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>'};
// What every element shares.
function element(k,{tint,name,weak}){
 const {P}=k;let parted=0,said=0,at=null;const q={
  me:()=>P.me(),g:(x,z)=>Math.max(0,P.ground(x,z)),
  to:a=>({x:sin(a),z:-cos(a)}),
  // where you push the stick, else where you look; a little help towards somebody in front of you
  way(range=0,arc=.45){const [x,z]=P.rollInput?.()||[sin(yaw),-cos(yaw)],a=P.focus?.casting?.manual?yaw:walking||P.air.on&&P.effort>.2?Math.atan2(x,-z):yaw;if(!range)return a;const c=P.focus?.casting,g=c?.target;if(g?.hp>0&&!c.manual&&!walking&&!P.air.on&&P.far(g.x,g.z)<range+4)return P.focus.leadAngle(g,40);
   const m=P.me(),f=k.targets().filter(f=>P.far(f.x,f.z)<range&&Math.abs(P.turn(a,Math.atan2(f.x-m.x,m.z-f.z)))<arc).sort((u,v)=>P.far(u.x,u.z)-P.far(v.x,v.z))[0];return f?Math.atan2(f.x-m.x,m.z-f.z):a},
  target(range,arc=.6){const a=yaw,m=P.me(),c=P.focus?.casting,t=c?.target;if(c?.manual){if(P.focus.point())return;arc=Math.min(arc,.2)}else if(t?.hp>0&&P.far(t.x,t.z)<range&&(P.air.on||k.clear(m,t)))return t;return k.targets().filter(f=>P.far(f.x,f.z)<range&&Math.abs(P.turn(a,Math.atan2(f.x-m.x,m.z-f.z)))<arc&&(P.air.on||k.clear(m,f))).sort((u,v)=>P.far(u.x,u.z)-P.far(v.x,v.z))[0]},
  pay(n){if(k.balance()<n){P.ui.note('Out of breath: wait for your Balance.',900);return false}k.spend(n);return true},
  might:()=>.8+.1*k.rank(),
  near:(x,z,r)=>k.targets().filter(f=>Math.hypot(f.x-x,f.z-z)<r+(f.size||1)*.8),
  hit(f,d,x,z,push=0){const h=f.hp;P.wound(f,(f.boss?.55:1)*d*q.might(),true);if(push&&f.hp>0){const a=Math.atan2(f.x-x,f.z-z),n=f.boss?push*.2:push/Math.max(1,(f.size||1)*.8);P.move(f,sin(a)*n,cos(a)*n,false)}return f.hp<h},
  puff:(x,y,z,n,c=tint,v=8,u=6,l=.6)=>vista.stage.burst(x,y,z,n,c,v,u,l),
  hold(f,sec){f.lowstarFloat=true;f.iceTill=P.time+sec;f.wind=0;f.leap=null;f.state='rest';f.t=Math.max(f.t||0,sec+.2);f.open=Math.max(f.open||0,sec+.3)},
  loose(f){if(f.iceTill){f.lowstarFloat=false;f.iceTill=0}},
  // Blows go through. Spirit, great captains, stone fists and the opposite element still reach you, and each one costs a little breath.
  blow(n,o,why){
   const f=o.from,strong=f&&(f.boss||f.spirit||f.copperCounter||['golem','archcrab'].includes(f.kind)),opposite=weak.test(why)||weak.test(f?.kind||'')||q.solid?.();
   if(!f&&!/^Shot/.test(why))return;
   if(strong||opposite||k.balance()<4){if(opposite&&P.time>said){said=P.time+12;P.ui.note(q.why||name+' can’t come apart here.',1500)}return}
   k.spend(4);parted=.42;const m=q.me();at=f?Math.atan2(f.x-m.x,f.z-m.z):0;P.safe=Math.max(P.safe,.3);P.sound('swing');
   if(q.passCue)q.passCue(f,o);else for(const y of [2,3.4,4.6])q.puff(m.x-sin(at)*.6,P.ground(m.x,m.z)+(P.air.on?P.air.h:0)+y,m.z-cos(at)*.6,9,tint,7,3,.5);
   if(!P.save.shown.through){P.save.shown.through=1;P.ui.note('It went straight through you. Only Spirit, or its opposite, can touch an element.',3600)}
   return false},
  tick(dt){parted=Math.max(0,parted-dt)},parted:()=>parted,
  // The body opens where the blow went in, and closes again.
  poseBlow:()=>parted>0?{roll:sin(parted/.42*Math.PI)*.35,tilt:-.25*sin(parted/.42*Math.PI)}:null
 };
 return q
}
globalThis.strayElement=element;
const lineHits=(q,once,a,b,r,fn)=>{const L=Math.hypot(b.x-a.x,b.z-a.z)||1;for(const f of q.all()){if(once.has(f))continue;const u=Math.max(0,Math.min(1,((f.x-a.x)*(b.x-a.x)+(f.z-a.z)*(b.z-a.z))/(L*L)));if(Math.hypot(a.x+(b.x-a.x)*u-f.x,a.z+(b.z-a.z)*u-f.z)<r+(f.size||1)*.7){once.add(f);fn(f)}}};

// ------------------------------------------------------------------ Lightning
S.push({id:'copperflash',about:{word:'lightning',air:true,label:'Flash',cost:14,icon:icon.flash,ranks:'Tide-high',
 how:'Flash: tap to become lightning and land a jump away; tap again before you land and you fly. Hold to surge through three points. Bolt: tap to throw lightning, hold to call down a great one.',
 buttons:[{label:'Flash',icon:icon.flash,cost:14,how:'tap to strike as lightning, again in the air to fly; hold to surge through three points'},{label:'Bolt',icon:icon.bolt,cost:14,how:'tap to throw lightning, hold to call down a great bolt'}]},
 make(k){
  const {P}=k,q=element(k,{tint:'#cfeeff',name:'Lightning',weak:/earth|stone|root/i});q.all=k.targets;
  let flash=null,surge=null,bolts=[],sky=null,chain=0,boltSerial=0;
  const body=()=>{const m=q.me();return {x:m.x,z:m.z,y:(P.air.on?P.air.y:P.walkHeight(m.x,m.z))+2.6}};
  const performance=globalThis.copperPerformance?.({P,body,burst:q.puff});
  const strike=(a,b,o={})=>bolts.push({a,b,t:0,life:o.life||.3,size:o.size||1,forks:o.forks??4,jag:o.jag,id:++boltSerial});
  const shock=(f,d,x,z,push=3)=>{
   if(f.grounded||f.copperCounter||f.k?.grounded||['golem','archcrab'].includes(f.kind)){
    performance?.impact('grounded',{x:f.x,z:f.z,y:q.g(f.x,f.z)},.34);return;
   }
   if(q.hit(f,d,x,z,push)){f.copperShock=P.time+.45;if(!f.boss&&f.hp>0){f.state='rest';f.wind=0;f.t=Math.max(f.t||0,.5)}}};
  function go(){
   if(!q.pay(Math.max(9,14-chain)))return false;
   chain=P.air.on?chain+1:0;const a=q.way(26),from=body();performance?.start('flash',from);P.air.go({a,speed:98,lift:15+Math.min(6,chain*2),time:.19,hold:30});
   flash={from,t:0,hits:new Set(),last:from,a};P.sound('thunder');P.shake=Math.max(P.shake,.45);performance?.peak(false);q.puff(from.x,from.y,from.z,20,'#eafaff',16,9,.4);return true
  }
  function great(){
   if(!q.pay(40))return false;const m=q.me(),a=yaw,seen=new Set(),pts=[];let at=m;
   for(let i=0;i<3;i++){
    const f=k.targets().filter(f=>!seen.has(f)&&Math.hypot(f.x-at.x,f.z-at.z)<34&&(i||Math.abs(P.turn(a,Math.atan2(f.x-m.x,m.z-f.z)))<1.1)).sort((u,v)=>Math.hypot(u.x-at.x,u.z-at.z)-Math.hypot(v.x-at.x,v.z-at.z))[0];
    let p;if(f){seen.add(f);p={x:f.x,y:f.z}}else{const w=a+(i-1)*.55;p={x:at.x+sin(w)*17,y:at.z-cos(w)*17}}
    if(islandAt(p.x,p.y)!==P.land()||P.watch?.crosses(at,{x:p.x,z:p.y}))p={x:at.x,y:at.z};vista.landAt(p);if(islandAt(p.x,p.y)===P.land()&&!P.watch?.crosses(at,{x:p.x,z:p.y}))pts.push(at={x:p.x,z:p.y})}
   if(!pts.length)return false;
   if(P.air.on)P.air.stop();surge={pts,i:0,t:0,from:body()};performance?.start('surge',surge.from);P.scatterLoose?.(m,8);P.sound('charge');P.push.x=P.push.z=0;P.cutlassCancel?.();return true
  }
  function hurl(){
   if(!q.pay(14))return false;const f=q.target(52),s=body(),a=yaw,e=f?{x:f.x,z:f.z,y:P.ground(f.x,f.z)+2.5*(f.size||1)}:{x:s.x+sin(a)*40,z:s.z-cos(a)*40,y:0};if(!f)e.y=q.g(e.x,e.z)+.5;
   strike({...s,y:s.y+1.4},e,{size:1.25,life:.34});P.sound('thunder');P.shake=Math.max(P.shake,.4);performance?.start('hurl',s);performance?.impact('contact',e,.63);P.facing=P.time+.4;dir=Math.atan2(e.z-s.z,e.x-s.x);q.puff(e.x,e.y,e.z,22,'#ffffff',15,9,.5);
   if(f){shock(f,5.5,s.x,s.z,6);let from=e;for(const o of k.targets().filter(o=>o!==f&&Math.hypot(o.x-f.x,o.z-f.z)<15).slice(0,2)){const u={x:o.x,z:o.z,y:P.ground(o.x,o.z)+2};strike(from,u,{size:.7,life:.28,forks:1});shock(o,3,f.x,f.z,3);from=u}}return true
  }
  function call(sec){
   if(!q.pay(38))return false;const f=q.target(60,.7),m=q.me(),d=26,p=f?{x:f.x,z:f.z}:P.focus?.point()||{x:m.x+sin(yaw)*d,z:m.z-cos(yaw)*d};
   sky={...p,f,t:0,r:10+Math.min(5,sec*2.2),d:11+Math.min(7,sec*3),done:0};performance?.start('sky',p);P.sound('charge');return true
  }
  return {
   busy:()=>!!surge,
   cast(big,w,sec){performance?.release();return surge?false:w?(big?sky?false:call(sec):hurl()):big?great():go()},
   hold(sec,w){performance?.charge(sec,w)},
   let(){performance?.release()},
   meet(f){if(!f||!q.pay(8))return false;const b=body(),end={x:f.x,z:f.z,y:P.ground(f.x,f.z)+3};performance?.start('meeting',b);performance?.impact('contact',end,.83);strike(b,end,{size:2.1,life:.47});shock(f,7,b.x,b.z,9);P.safe=Math.max(P.safe,.6);P.sound('thunder');P.ui.note('Meeting · it goes through you, and you answer',1200);return true},
   blow:q.blow,
   copperReform:()=>performance?.reform(),
   copperLight:()=>performance?.light(),
   tick(dt){
    q.tick(dt);performance?.tick(dt);if(!P.air.on)chain=0;for(const b of bolts)b.t+=dt;bolts=bolts.filter(b=>b.t<b.life);
    if(flash){const p=body();flash.t+=dt;lineHits(q,flash.hits,flash.last,p,3.4,f=>shock(f,5,flash.from.x,flash.from.z,6));flash.last=p;
     if(flash.t>=.19||!P.air.on){if(!P.air.on||P.air.h<5)performance?.impact('contact',p,.65);performance?.start('reform',p);strike(flash.from,p,{size:1.5,life:.32,forks:5});q.puff(p.x,p.y-1,p.z,18,'#dff6ff',13,6,.45);for(const f of q.near(p.x,p.z,6))if(!flash.hits.has(f)&&(!P.air.on||P.air.h<7))shock(f,5,p.x,p.z,6);
      // High up, the flash leaves the body and goes on into the ground: whoever stands below gets it.
      if(P.air.on&&P.air.h>=7)for(const f of q.near(p.x,p.z,15).filter(f=>!flash.hits.has(f)).slice(0,3)){strike(p,{x:f.x,z:f.z,y:q.g(f.x,f.z)+2},{size:1.3,life:.32});shock(f,5,p.x,p.z,5)}
      flash=null}}
    if(surge){const s=surge;s.t+=dt;walking=false;while(s.t>=.14&&s.i<s.pts.length){s.t-=.14;const p=s.pts[s.i++];P.put(p.x,p.z);const b=body();strike(s.from,b,{size:1.8,life:.5,forks:6});s.from=b;performance?.impact('contact',b,1);P.sound('thunder');P.shake=1;P.scatterLoose?.(p,10);q.puff(b.x,b.y-2,b.z,34,'#bfe9ff',20,10,.7);for(const f of q.near(p.x,p.z,9))shock(f,6.5,p.x,p.z,8)}
     if(s.i>=s.pts.length&&s.t>.1){performance?.start('reform',body());surge=null}}
    if(sky){const s=sky;s.t+=dt;if(s.f?.hp>0&&s.t<.3){s.x=s.f.x;s.z=s.f.z}
     if(!s.done&&s.t>=.5){s.done=1;const y=q.g(s.x,s.z);performance?.impact('sky',{x:s.x,z:s.z,y},1.26);for(let i=0;i<4;i++)strike({x:s.x+(i-1.5)*5,z:s.z+(i%2-.5)*7,y:y+78},{x:s.x+(i-1.5)*.8,z:s.z,y},{size:i<2?5:2.4,life:.62,forks:5,jag:.07});P.sound('thunder');P.sound('stomp');P.shake=3;P.scatterLoose?.(s,s.r);performance?.peak(true);
      q.puff(s.x,y+1,s.z,60,'#ffffff',26,18,1);q.puff(s.x,y+1,s.z,30,'#ffb46a',16,8,1.1);for(const f of q.near(s.x,s.z,s.r))shock(f,s.d,s.x,s.z,10)}
     if(s.t>1.25)sky=null}
   },
   pose(){
    return performance?.pose({flash,surge,air:P.air.on,parted:q.poseBlow(),sky})||q.poseBlow();
   },
   draw(l){
    const b=body();
    performance?.draw(l,{flash,surge,sky,parted:q.parted()});
    if(flash)l.push({id:'cu-trail',kind:'sp-bolt',x:flash.from.x,z:flash.from.z,y:flash.from.y,x2:b.x,z2:b.z,y2:b.y,size:2.7,forks:5,ink:'copper'});
    if(sky&&sky.t>.08&&sky.t<.31)l.push({id:'cu-still-guide',kind:'sp-bolt',x:sky.x,z:sky.z,y:q.g(sky.x,sky.z)+76,x2:sky.x,z2:sky.z,y2:q.g(sky.x,sky.z),size:.15,fade:.52,ink:'copper',forks:0,jag:.006});
    for(const o of bolts)l.push({id:'cu-bolt-'+o.id,kind:'sp-bolt',x:o.a.x,z:o.a.z,y:o.a.y,x2:o.b.x,z2:o.b.z,y2:o.b.y,size:o.size*(1-.5*o.t/o.life),forks:o.forks,jag:o.jag,fade:1-(o.t/o.life)**2,ink:'copper'});
    for(const f of k.targets())if(f.copperShock>P.time+.38)l.push({id:'cu-hit-'+f.id,kind:'copper-lantern',
     x:f.x,z:f.z,y:P.ground(f.x,f.z)+2.7*(f.size||1),size:.64*(f.size||1),fade:.67});
    if(sky&&!sky.done)l.push({id:'cu-aim',kind:'mark',x:sky.x,z:sky.z,size:sky.r,tint:'#ffc389',fill:sky.t/.5});
   },
   cancel(){surge=null;performance?.release()},
   reset(){flash=surge=sky=null;bolts=[];chain=0;performance?.reset()}
  }
 }});

// ------------------------------------------------------------------ Fire
S.push({id:'emberwake',about:{word:'fire',air:true,label:'Fireball',cost:13,icon:icon.ball,ranks:'Tide-high',
 how:'Fireball: tap to throw one; hold and it grows over your raised hand until you let go. Blaze: tap to set body and blade on fire, and then Roll throws you through the air as flame; hold for a ring of fire around you.',
 buttons:[{label:'Fireball',icon:icon.ball,cost:13,how:'tap to throw a fireball; hold and it grows over your hand'},{label:'Blaze',icon:icon.body,cost:20,how:'tap to burn, body and blade; hold for a barrier of flame'}]},
 make(k){
  const {P}=k,q=element(k,{tint:'#ff9a3c',name:'Fire',weak:/ice|water|frost|rain|sea|wave|snow|drown|slack/i});q.all=k.targets;q.solid=()=>k.wet();q.why='Wet through: your fire can’t part here.';
  let balls=[],grow=0,blaze=0,ring=null,dash=null,booms=[],patches=[],n=0;
  const hand=()=>{const m=q.me();return {x:m.x,z:m.z,y:P.air.on?P.air.y:P.walkHeight(m.x,m.z)}},wetCost=c=>k.wet()?Math.round(c*1.5):c;
  const show=globalThis.emberPerformance?.({P,feet:hand});
  q.passCue=show?.mend;
  const burn=(f,s=3)=>{f.emberTill=Math.max(f.emberTill||0,P.time+s)};
  const size=sec=>.85+Math.min(1,Math.max(0,sec-.2)/2)*4.4;
  function launch(sec){
   const big=sec>=.42,s=big?size(sec):.85;if(!q.pay(wetCost(big?Math.round(16+s*5):13)))return false;
   const h=hand(),f=q.target(big?60:48),v=big?46:62,life=big?1.6:1.1;
   const hit=f?(P.focus?.lead(f,v,0,h,life)||f):null,a=hit?Math.atan2(hit.x-h.x,h.z-hit.z):yaw;
   const y=h.y+(big?6+s*1.35:3.4),aim=P.focus?.point(),D=hit?Math.hypot(hit.x-h.x,hit.z-h.z):aim?Math.max(8,P.far(aim.x,aim.z)):big?34:44;
   balls.push({id:++n,x:h.x+sin(a)*2,z:h.z-cos(a)*2,y,a,f,v,s,big,t:0,fall:(y-q.g(h.x+sin(a)*D,h.z-cos(a)*D)-1.6)/(Math.max(3,hit?D-2:D)/v),life,d:4+s*2.6,r:big?4+s*1.9:3.6});
   show?.start(big?'release':'throw',a);dir=a-Math.PI/2;P.facing=P.time+.5;P.sound(big?'cannon':'swing');P.sound('emberWake');P.shake=Math.max(P.shake,big?.8:.15);return true
  }
  const boom=o=>{P.scatterLoose?.(o,o.r);booms.push({x:o.x,z:o.z,y:Math.max(o.y,q.g(o.x,o.z)+1),r:o.r,t:0,id:o.id,peak:show?.allowPeak()});P.sound(o.s>2?'cannon':'hit');P.shake=Math.max(P.shake,Math.min(2.6,o.s*.55));for(const f of q.near(o.x,o.z,o.r)){q.hit(f,o.d,o.x,o.z,2+o.s*2.4);burn(f)}patches.push({x:o.x,z:o.z,r:o.r*.55,t:0,life:2.4+o.s*.3,id:o.id})};
  function rush(){// the burning body lets go of its shape and throws itself forward
   if(!q.pay(wetCost(11)))return false;const h=hand();P.air.go({a:q.way(20),speed:74,lift:16,time:.27,hold:26});dash={t:0,hits:new Set(),last:h};show?.start('dash');if(P.air.h<3)show?.mark('launch',h,.81);P.sound('emberWake');P.sound('jump');return true
  }
  return {
   cast:(big,w,sec)=>{grow=0;show?.release();if(!w)return launch(big?sec:0);
    if(big){if(ring||!q.pay(wetCost(32)))return false;const h=hand();ring={x:h.x,z:h.z,t:0,hits:new Set()};P.sound('cannon');P.sound('emberWake');P.shake=1.6;show?.start('barrier');return true}
    if(blaze>0){blaze=0;show?.mark('blaze-end',hand(),.53);P.ui.note('Your fire goes out.',800);return true}
    if(!q.pay(wetCost(20)))return false;blaze=11+k.rank()*2;show?.start('blaze');P.sound('emberWake');P.ui.note('Ablaze · every blow burns, and Roll becomes a leap of flame',1700);return true},
   hold(sec,w){if(!w)grow=sec;show?.hold(sec,w)},let(){grow=0;show?.release()},
   roll:()=>blaze>0&&!P.busy()&&!P.dodge&&(P.air.on||P.on&&!P.cave&&!P.ship?.aboard&&!P.ship?.trip&&!P.vault&&!P.ride&&!!P.land())&&!atlas&&!book.open?rush():false,
   might:()=>blaze>0?1.8:1,
   strike(){if(blaze>0)for(const f of q.near(q.me().x,q.me().z,8))burn(f,2)},
   meet(f){if(!f||!q.pay(8))return false;const h=hand();q.hit(f,6,h.x,h.z,10);burn(f);P.safe=Math.max(P.safe,.6);show?.start('meeting');show?.mark('meeting',h,.73);P.sound('emberWake');P.ui.note('Meeting · they struck a fire',1200);return true},
   blow:q.blow,
   tick(dt){
    q.tick(dt);show?.tick(dt);const burning=blaze>0;blaze=Math.max(0,blaze-dt*(k.wet()?2:1));if(burning&&blaze===0&&!P.air.on)show?.mark('blaze-end',hand(),.52);
    for(const b of balls){if(P.staticFight?.frozen(b.x,b.z))continue;b.t+=dt;P.focus?.chase(b,dt,b.big?1.1:1.8,b.v,Math.max(0,b.life-b.t));const m=Math.max(1,Math.ceil(b.v*dt/1));for(let i=0;i<m&&!b.done;i++){b.x+=sin(b.a)*b.v*dt/m;b.z-=cos(b.a)*b.v*dt/m;b.y-=b.fall*dt/m;const g=q.g(b.x,b.z);if(b.y<g+b.s*.6||b.t>b.life||vista.solid(b.x,b.z,b.s*.4)&&b.y<g+14||q.near(b.x,b.z,b.s*.9).length&&b.y<g+7+b.s)b.done=1}if(b.done)boom(b)}balls=balls.filter(b=>!b.done);
    for(const b of booms)b.t+=dt;booms=booms.filter(b=>b.t<.5);
    for(const p of patches){p.t+=dt;for(const f of q.near(p.x,p.z,p.r))burn(f,1.2)}patches=patches.filter(p=>p.t<p.life);
    if(dash){dash.t+=dt;const h=hand();lineHits(q,dash.hits,dash.last,h,3.6,f=>{if(!P.air.on||P.air.h<8){q.hit(f,5,dash.last.x,dash.last.z,7);burn(f)}});dash.last=h;if(dash.t>.3||!P.air.on){for(const f of q.near(h.x,h.z,5))if(!dash.hits.has(f)&&(!P.air.on||P.air.h<6)){q.hit(f,4,h.x,h.z,6);burn(f)}dash=null}}
    if(ring){const r=ring;r.t+=dt;const R=Math.min(15,2+r.t*34);if(r.t<.5)for(const f of q.near(r.x,r.z,R))if(!r.hits.has(f)){r.hits.add(f);q.hit(f,6,r.x,r.z,13);burn(f,4)}
     if(r.t>=.5){for(const s of P.shots)if(Math.abs(Math.hypot(s.x-r.x,s.z-r.z)-9.5)<1.6)s.t=0;for(const f of k.targets()){const d=Math.hypot(f.x-r.x,f.z-r.z);if(Math.abs(d-9.5)<2.2){burn(f,2);if(!f.boss){const a=Math.atan2(f.x-r.x,f.z-r.z);P.move(f,sin(a)*dt*22,cos(a)*dt*22,false)}}}}
     if(r.t>5)ring=null}
    for(const f of k.targets())if(f.emberTill>P.time&&P.time>(f.emberAt||0)){f.emberAt=P.time+.6;P.wound(f,.7*q.might(),false)}
   },
   pose(){return show?.pose(P.air.on,dash)},
   emberCue(){return show?.cue(blaze)},
   emberSource(source){show?.setHand(source)},
   draw(list){
    show?.draw(list,{grow,size,blaze,dash,ring,balls,booms,patches});
    for(const f of k.targets())if(f.emberTill>P.time)list.push({
     id:'ember-lit-foe-'+f.id,kind:'ember-cast-ribbons',x:f.x,z:f.z,y:P.ground(f.x,f.z)+1.1,
     mode:'wound',size:.44,reach:1.42,age:P.time%1,heading:0,fade:.65*Math.min(1,f.emberTill-P.time)
    });
   },
   cancel(){show?.release()},
   reset(){balls=[];booms=[];patches=[];ring=dash=null;grow=blaze=0;show?.reset();for(const f of P.foes)f.emberTill=0}
  }
 }});

// ------------------------------------------------------------------ Ice
S.push({id:'rimeward',about:{word:'ice',label:'Frost',cost:14,icon:icon.frost,ranks:'Tide-high',
 how:'Frost: tap to send a sheet of frost ahead that slows, and freezes the weak; hold for a wave of cold on every side. Icicles: tap to throw them, frozen enemies shatter; hold to slide on your own ice.',
 buttons:[{label:'Frost',icon:icon.frost,cost:14,how:'tap for a sheet of frost ahead, hold for a wave of cold all round'},{label:'Icicles',icon:icon.shard,cost:12,how:'tap to throw icicles, hold to glide on your own ice'}]},
 make(k){
  const {P}=k,q=element(k,{tint:'#c4ecff',name:'Ice',weak:/fire|heat|flame|ember|lava|burn/i});q.all=k.targets;
  let sheets=[],wave=null,shards=[],glide=null,n=0,cast=0;
  const art=globalThis.rimewardPerformance?.({P});
  const nearWet=(m,a,d)=>!islandAt(m.x+sin(a)*d,m.z-cos(a)*d);
  q.passCue=(foe)=>{
   if(!foe)return;
   chill(foe,2,.53);q.hold(foe,.70);art?.capture(foe,false,.88);
   art?.begin('contact',Math.atan2(foe.x-q.me().x,q.me().z-foe.z));
  };
  const chill=(f,sec,by=.42)=>{f.slowTill=Math.max(f.slowTill||0,P.time+sec);f.slowBy=f.boss?.75:by};
  const freeze=(f,chance)=>{
   const heavy=f.boss||f.spirit||f.copperCounter||(f.size||1)>=1.7;
   chill(f,4.5);
   if(f.iceTill>P.time)return;
   if(heavy){art?.capture(f,false,1.12);return}
   const weak=f.hp<9,held=Math.random()<(weak?Math.min(1,chance*2):chance);
   if(held){q.hold(f,weak?3:1.9);P.sound('tap')}
   art?.capture(f,held,held?(weak?3:1.9):.58);
  };
  function front(){
   if(P.strayOrigin?.chill?.())return true;if(!q.pay(14))return false;const m=q.me(),f=q.target(34),a=f?P.focus?.leadAngle(f,68,0,m,.48)??Math.atan2(f.x-m.x,m.z-f.z):yaw;
   const source=art?.point(m,a,1.15)||m,water=nearWet(m,a,10);
   art?.begin('front',a);art?.front(source,a,false,water);
   sheets.push({id:++n,x:m.x,z:m.z,a,t:0,life:5.5,hits:new Map()});cast=.35;dir=a-Math.PI/2;P.facing=P.time+.5;P.sound('swing');P.sound('splash');return true
  }
  function all(){
   if(wave||!q.pay(36))return false;const m=q.me();wave={x:m.x,z:m.z,t:0,hits:new Set()};cast=.5;P.sound('thunder');P.shake=1.2;art?.begin('sweep',yaw);art?.front(art.point(m,yaw,1.05),yaw,true,nearWet(m,yaw,10));return true
  }
  function throwing(){
   if(!q.pay(12))return false;const m=q.me(),f=q.target(48),hit=f?(P.focus?.lead(f,70,.03,m,.85)||f):null,a=hit?Math.atan2(hit.x-m.x,m.z-hit.z):yaw,y=P.ground(m.x,m.z)+3.4;
   for(let i=-2;i<=2;i++)shards.push({id:++n,x:m.x+cos(a)*i*1.1+sin(a)*1.5,z:m.z+sin(a)*i*1.1-cos(a)*1.5,y:y+.5*Math.abs(i),a:a+i*.055,t:-.03*Math.abs(i),drop:hit?(y-q.g(hit.x,hit.z)-2)/Math.max(.25,Math.hypot(hit.x-m.x,hit.z-m.z)/70):1.5});
   art?.begin('throw',a);cast=.25;dir=a-Math.PI/2;P.facing=P.time+.4;P.sound('swing');return true
  }
  function slide(){
   if(glide||!q.pay(22))return false;
   const m=q.me(),a=q.way(),lane=art?.waterLane(m,a);
   glide={t:0,a,last:m,mark:0,lane};
   if(lane){P.rimeIceRide=lane;art.front(m,a,false,true)}
   P.sound('splash');P.cutlassCancel?.();return true
  }
  function endGlide(){
   glide=null;P.rimeIceRide=null;
  }
  return {
   busy:()=>!!glide,
   cast:(big,w)=>glide?false:w?(big?slide():throwing()):big?all():front(),
   meet(f){if(!f||!q.pay(8))return false;q.hold(f,f.boss?.8:2.6);chill(f,5);art?.capture(f,!f.boss,f.boss?.8:2.6);art?.begin('contact',yaw);P.safe=Math.max(P.safe,.6);P.sound('counter');P.ui.note('Meeting · their arm freezes on you',1200);q.puff(f.x,P.ground(f.x,f.z)+3,f.z,26,'#e9fbff',8,6,.6);return true},
   blow(n,o,why){
    const reply=q.blow(n,o,why);
    if(reply!==false&&glide?.lane)endGlide();
    return reply;
   },
   tick(dt){
    q.tick(dt);art?.tick(dt);cast=Math.max(0,cast-dt);for(const f of P.foes)if(f.iceTill&&P.time>f.iceTill)q.loose(f);
    for(const s of sheets){s.t+=dt;const L=Math.min(30,s.t*68);for(const f of k.targets()){if(P.airy?.has(f.kind))continue;const u=(f.x-s.x)*sin(s.a)-(f.z-s.z)*cos(s.a),v=Math.abs((f.x-s.x)*cos(s.a)+(f.z-s.z)*sin(s.a));if(u>-1&&u<L+2&&v<3+u*.2){chill(f,1.2);if(!s.hits.has(f)){s.hits.set(f,1);q.hit(f,2.2,s.x,s.z,1);freeze(f,.42)}}}}sheets=sheets.filter(s=>s.t<s.life);
    if(wave){const w=wave;w.t+=dt;const R=Math.min(22,1+w.t*46);for(const f of q.near(w.x,w.z,R))if(!w.hits.has(f)){w.hits.add(f);q.hit(f,5,w.x,w.z,2);freeze(f,.88)}for(const s of P.shots)if(Math.hypot(s.x-w.x,s.z-w.z)<R&&w.t<1.2)s.t=0;if(w.t>4.5)wave=null}
    for(const s of shards){if(s.t>=0&&P.staticFight?.frozen(s.x,s.z))continue;s.t+=dt;if(s.t<0)continue;const m=Math.max(1,Math.ceil(70*dt));for(let i=0;i<m&&!s.done;i++){s.x+=sin(s.a)*70*dt/m;s.z-=cos(s.a)*70*dt/m;s.y-=s.drop*dt/m;const f=q.near(s.x,s.z,1.1)[0],g=q.g(s.x,s.z);if(f&&s.y<g+9*(f.size||1)){s.done=1;const ice=f.iceTill>P.time;f.safe=0;q.hit(f,ice?5.2:2.1,s.x-sin(s.a)*4,s.z+cos(s.a)*4,ice?4:1.5);if(ice){q.loose(f);art?.release(f);P.sound('cannon');P.shake=Math.max(P.shake,.9);q.puff(f.x,g+2.5,f.z,40,'#e9fbff',16,9,.9)}else chill(f,2,.6)}else if(s.t>.85||s.y<g||vista.solid(s.x,s.z,.3)&&s.y<g+12)s.done=1;if(s.done)q.puff(s.x,s.y,s.z,7,'#dff6ff',6,4,.4)}}shards=shards.filter(s=>!s.done);
    if(glide?.lane){
     const g=glide,m=q.me();
     if(P.cave||P.ship?.aboard||Math.hypot(m.x-g.lane.start.x,m.z-g.lane.start.z)>.22){endGlide();return}
     g.t+=dt;walking=false;dir=g.a-Math.PI/2;
     if(art.ride(g.lane,g.t)){
      const end=g.lane.dryAt;
      endGlide();
      if(end&&islandAt(end.x,end.z)&&!vista.solid(end.x,end.z,1.1)){
       P.put(end.x,end.z);vista.landAt?.(player);P.keep();
      }
     }
    }else if(glide){const g=glide;g.t+=dt;walking=false;const w=q.way();if(P.effort>.2||down('a','arrowleft')||down('d','arrowright'))g.a+=P.turn(g.a,w)*Math.min(1,dt*4);const m=q.me(),v=50*Math.min(1,g.t*5)*Math.min(1,(1.7-g.t)*4)*dt;k.push(sin(g.a)*v,-cos(g.a)*v);dir=g.a-Math.PI/2;const p=q.me();if(Math.hypot(p.x-g.last.x,p.z-g.last.z)>4){g.last=p;sheets.push({id:++n,x:p.x,z:p.z,a:g.a,t:9,life:12,spot:3.4,hits:new Map()})}
     for(const f of q.near(p.x,p.z,2.6))if(!g[f.id]){g[f.id]=1;q.hit(f,3.5,p.x,p.z,7);freeze(f,.5)}if(g.t>1.65||g.t>.2&&Math.hypot(p.x-m.x,p.z-m.z)<v*.1)glide=null}
   },
   pose(){if(glide)return {tilt:-.35,roll:.25*sin(glide.t*5),turn:Math.PI-glide.a,arms:[[-.4,0,-1.2],[-.4,0,1.2]]};if(art)return art.pose();if(cast>0)return {tilt:.35,arms:[[-1.5,0,0],[-1.5,0,0]]};return q.poseBlow()},
   iceWound:()=>art?.wound(),
   draw(l,t){
    art?.draw(l);
    for(const s of sheets){const fade=Math.min(1,(s.life-s.t)*1.5);if(s.spot){l.push({id:'ri-s'+s.id,kind:'sp-frost',x:s.x,z:s.z,ring:s.spot,high:.3*fade,grown:1});continue}
     if(art)continue;
     for(let i=0;i<6;i++){const u=3+i*5,g=Math.min(1,Math.max(0,s.t*68-u+4)/7);if(g>0)l.push({id:'ri-f'+s.id+'-'+i,kind:'sp-frost',x:s.x+sin(s.a)*u,z:s.z-cos(s.a)*u,ring:(2.7+i*.62)*g,high:(.55+.22*i)*fade,grown:g})}}
    if(wave&&!art){const w=wave,R=Math.min(22,1+w.t*46);l.push({id:'ri-w',kind:'sp-frost',x:w.x,z:w.z,ring:R,high:2.1*Math.min(1,(4.5-w.t)*1.2),grown:Math.min(1,w.t*2.4)});if(w.t<.6)l.push({id:'ri-front',kind:'sp-wave',x:w.x,z:w.z,ring:R,tint:'#8fd4ff',tint2:'#ffffff',high:1.5,fade:Math.max(0,1-w.t/.6)})}
    for(const s of shards)if(s.t>=0)l.push({id:'ri-i'+s.id,kind:'sp-shard',x:s.x,z:s.z,y:s.y,rot:Math.PI-s.a,size:1.25});
    if(!art)for(const f of k.targets()){if(f.iceTill>P.time)l.push({id:'ri-c'+f.id,kind:'sp-case',x:f.x,z:f.z,size:Math.max(.8,(f.size||1)*(f.k?.man?1.1:.95)),rot:f.id.length});else if(f.slowTill>P.time)l.push({id:'ri-l'+f.id,kind:'sp-frost',x:f.x,z:f.z,ring:1.7*(f.size||1),high:.45,grown:1})}
   },
   cancel(){endGlide()},reset(){sheets=[];shards=[];wave=null;endGlide();art?.reset();for(const f of P.foes){q.loose(f);f.slowTill=0}}
  }
 }});

// ------------------------------------------------------------------ Sand
S.push({id:'driftgrain',about:{word:'sand',label:'Blade',cost:14,icon:icon.blade,ranks:'Tide-high',
 how:'Blade: tap and a blade of sand leaps from the ground; hold for a sandstorm that carries everybody off. Dune: tap to fall apart and slip along; hold to turn the ground around you into quicksand.',
 buttons:[{label:'Blade',icon:icon.blade,cost:14,how:'tap for a blade of sand, hold for a tornado'},{label:'Dune',icon:icon.dune,cost:13,how:'tap to slip along as a dune, hold for quicksand'}]},
 make(k){
  const {P}=k,q=element(k,{tint:'#e3c07a',name:'Sand',weak:/water|rain|sea|wave|drown|splash|slack/i});
  q.all=k.targets;q.solid=()=>k.wet();q.why='Wet sand holds together: they can hit you here.';
  const feet=()=>{const m=q.me();return {...m,y:P.air.on?P.air.y:P.walkHeight(m.x,m.z)}};
  const show=globalThis.driftgrainPerformance?.({P,feet});
  let blades=[],storm=null,slip=null,pit=null,cast=0,n=0,lastPass=-Infinity;
  const slowOf=f=>f.boss?.7:Math.min(.75,.16+.022*Math.max(f.max||f.hp,f.hp)+.12*Math.max(0,(f.size||1)-1));
  q.passCue=(from,{projectile}={})=>{lastPass=P.time;show?.wound(from,projectile)};
  return {
   busy:()=>!!slip,
   cast(big,w){
    if(slip)return false;
    const m=q.me();
    if(!w){
     const f=q.target(46),a=f?P.focus?.leadAngle(f,big?17:58,big?0:.22,m,big?2.4:.99)??Math.atan2(f.x-m.x,m.z-f.z):yaw;
     if(big&&storm||!q.pay(big?36:14))return false;
     dir=a-Math.PI/2;P.facing=P.time+.58;cast=.47;
     show?.start(big?'storm':'blade',a);
     if(big){
      storm={x:m.x+sin(a)*5,z:m.z-cos(a)*5,a,f,t:0,at:0};P.sound('thunder');P.shake=.8;
     }else{
      blades.push({id:++n,x:m.x+sin(a)*3.5,z:m.z-cos(a)*3.5,a,f,t:0,hits:new Set(),track:0,origin:m});
      P.sound('swing');
     }
     return true;
    }
    if(big){
     if(pit||!q.pay(32))return false;
     pit={x:m.x,z:m.z,a:yaw,t:0,r:14+k.rank(),life:6};
     show?.start('pit',pit.a);dir=pit.a-Math.PI/2;P.facing=P.time+.67;
     P.sound('stomp');P.shake=1;cast=.5;return true;
    }
    if(!q.pay(13))return false;
    slip={t:0,a:q.way(),hits:new Set(),track:0};
    show?.start('slip',slip.a);P.sound('splash');P.cutlassCancel?.();
    return true;
   },
   hold(sec,w){show?.hand(sec,w)},
   let(){show?.release()},
   meet(f){
    if(!f||!q.pay(8))return false;
    const m=q.me(),a=Math.atan2(f.x-m.x,m.z-f.z);
    q.hit(f,4,m.x,m.z,4);f.slowTill=P.time+3;f.slowBy=.35;P.safe=Math.max(P.safe,.6);
    show?.start('meeting',a);show?.track({x:m.x+sin(a)*2.1,z:m.z-cos(a)*2.1},a,'dune');
    P.sound('counter');P.ui.note('Meeting · their blow sinks into sand',1200);
    return true;
   },
   blow:q.blow,
   passedShot(projectile){
    // While the first deflection's brief grace runs, later shots still leave art.
    // Do not alter HP or Balance, or extend that grace.
    if(P.time-lastPass<.31&&!q.solid())show?.wound(null,projectile);
   },
   sandWounds:()=>show?.holes(),
   tick(dt){
    q.tick(dt);show?.tick(dt);cast=Math.max(0,cast-dt);
    for(const b of blades){
     b.t+=dt;if(b.t<.22)continue;
     if(!b.started){
      b.started=true;P.sound('stomp');
      if(!k.clear(b.origin,b)||vista.solid(b.x,b.z,.6)){b.done=true;continue}
     }
     if(!b.hits.size)P.focus?.chase(b,dt,1.3,58,Math.max(0,.99-b.t));
     const was={x:b.x,z:b.z},v=58*dt;
     const steps=Math.max(1,Math.ceil(v/.55));
     for(let i=0;i<steps;i++){
      const x=b.x+sin(b.a)*v/steps,z=b.z-cos(b.a)*v/steps;
      if(vista.solid(x,z,.65)){b.done=true;break}
      b.x=x;b.z=z;
     }
     lineHits(q,b.hits,was,b,2.5,f=>{
      if(k.clear(was,f)){q.hit(f,6.5,was.x,was.z,5);P.shake=Math.max(P.shake,.5)}
     });
     b.track-=dt;
     if(b.track<=0){b.track=.078;show?.track({x:b.x,z:b.z},b.a)}
     if(b.t>.99)b.done=true;
    }
    blades=blades.filter(b=>!b.done);
    if(storm){
     const s=storm;s.t+=dt;P.focus?.chase(s,dt,1.5,17,Math.max(0,2.4-s.t));const v=17*dt,x=s.x+sin(s.a)*v,z=s.z-cos(s.a)*v;
     if(!vista.solid(x,z,2)){s.x=x;s.z=z}
     s.at-=dt;const hit=s.at<=0;if(hit){s.at=.3;P.sound('swing');P.scatterLoose?.(s,7)}
     for(const f of q.near(s.x,s.z,7.5)){
      const m=f.boss?.25:1/Math.max(1,(f.size||1)*.7);
      P.move(f,(sin(s.a)*24+sin(s.t*9+f.x)*7)*dt*m,(-cos(s.a)*24+cos(s.t*9+f.z)*7)*dt*m,false);
      if(!f.boss){f.state='rest';f.wind=0;f.t=Math.max(f.t||0,.45)}
      if(hit)q.hit(f,1.7,s.x,s.z);
     }
     for(const o of P.shots)if(Math.hypot(o.x-s.x,o.z-s.z)<7)o.t=0;
     if(s.t>2.4)storm=null;
    }
    if(slip){
     const s=slip;s.t+=dt;walking=false;
     const v=47*Math.min(1,(.62-s.t)*8,s.t*12)*dt,m=q.me();
     k.push(sin(s.a)*Math.max(0,v),-cos(s.a)*Math.max(0,v));dir=s.a-Math.PI/2;
     const p=q.me();lineHits(q,s.hits,m,p,2.6,f=>q.hit(f,2.5,m.x,m.z,3));
     s.track-=dt;if(s.track<=0){s.track=.11;show?.track(p,s.a,'dune')}
     if(s.t>.62){slip=null;show?.start('return',s.a)}
    }
    if(pit){
     const p=pit;p.t+=dt;
     for(const f of q.near(p.x,p.z,p.r)){
      if(P.airy?.has(f.kind))continue;
      f.slowTill=P.time+.3;f.slowBy=slowOf(f);f.sandTill=P.time+.3;
      const d=Math.hypot(f.x-p.x,f.z-p.z)||1;
      if(d>5&&!f.boss)P.move(f,(p.x-f.x)/d*dt*3,(p.z-f.z)/d*dt*3,false);
     }
     if(p.t>p.life)pit=null;
    }
   },
   pose(){return show?show.pose(slip):slip?{hide:true}:cast>0?{tilt:.3,arms:[[-1.4,0,0],[-1.4,0,0]]}:q.poseBlow()},
   draw(l){show?.draw(l,{slip,blades,storm,pit})},
   cancel(){slip=null;show?.release()},
   reset(){blades=[];storm=slip=pit=null;cast=0;lastPass=-Infinity;show?.reset();for(const f of P.foes)f.slowTill=0}
  }
 }});
}
