'use strict';
// 055 · Beasts. The albatross that really flies, and the bear's second button.
// Always there, without a button: a little faster, a little stronger, and wounds close by themselves (copperflash.js).
{
const S=globalThis.strayPowers??=[],sin=Math.sin,cos=Math.cos;
S.push({id:'cloudkeel',about:{word:'albatross',label:'Wings',cost:0,ranks:'Tide-high',
 icon:'<path d="M2 10c4-4 7-3 10 2 3-5 6-6 10-2-4 0-6 2-10 7-4-5-6-7-10-7Z" fill="currentColor"/>',
 how:'Wings: tap to change shape; hold to take off and fly. The stick steers, holding Jump climbs, Strike dives. Tap Wings to land. Gale: tap for a gust that throws enemies back; hold for a whirlwind, or in the air to plunge down.',
 buttons:[{label:'Wings',icon:'<path d="M2 10c4-4 7-3 10 2 3-5 6-6 10-2-4 0-6 2-10 7-4-5-6-7-10-7Z" fill="currentColor"/>',cost:0,how:'tap to change shape or to land, hold to fly'},
  {label:'Gale',icon:'<path d="M3 8h11a3 3 0 1 0-3-3M3 13h16a3 3 0 1 1-3 3M3 18h8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',cost:15,how:'tap for a gust, hold for a whirlwind or a plunge'}]},
 make({P,ready,spend,rank,balance,targets,push}){
  const A=P.cloudkeel=Object.assign(Object.create(P.cloudkeel||null),{form:0,flight:null,action:null});let gusts=[],storm=null,claw=null,roll=0,n=0,beat=0;
  const pay=c=>{if(balance()<c){P.ui.note('Out of breath: wait for your Balance.',900);return false}spend(c);return true};
  const might=()=>.8+.1*rank(),near=(x,z,r)=>targets().filter(f=>Math.hypot(f.x-x,f.z-z)<r+(f.size||1)*.8);
  const hit=(f,d,x,z,k)=>{P.wound(f,(f.boss?.55:1)*d*might(),true);if(f.hp>0){const a=Math.atan2(f.x-x,f.z-z),v=f.boss?k*.2:k/Math.max(1,(f.size||1)*.8);P.move(f,sin(a)*v,cos(a)*v,false);if(!f.boss){f.state='rest';f.wind=0;f.t=Math.max(f.t||0,.7)}}};
  const feathers=(c=22)=>{const m=P.me();vista.stage.burst(m.x,(P.air.on?P.air.y:P.walkHeight(m.x,m.z))+2.5,m.z,c,'#f3f0da',11,7,.7)};
  const shape=f=>{A.form=f;P.cutlassCancel?.();P.sound('jump');feathers();P.ui.note(['Human','Hybrid · arms and wings','The whole albatross'][f],1100)};
  const up=()=>{if(!P.on||P.busy())return false;if(!A.form)A.form=2;P.air.fly({speed:46+rank()*5,climb:17,sink:2.1,top:74,sea:1});P.sound('jump');P.sound('swing');feathers(34);if(!P.save.shown.wings){P.save.shown.wings=1;P.ui.note('The stick steers. Hold Jump to climb. Tap Wings to land.',4200)}return true};
  return {
   cast(big,w){
    const m=P.me();
    if(!w){if(P.air.on){if(big){P.ui.note(P.air.wing?'Already flying — hold Jump to climb.':'Land before taking off again.',1100);return false}P.air.dive=true;return true}return big?up():(shape((A.form+1)%3),true)}
    const a=yaw;
    if(P.air.on&&big){if(!pay(26))return false;claw={t:0,plunge:1};P.air.wing={...P.air.wing,climb:44};P.air.dive=true;P.sound('charge');return true}
    if(!pay(big?34:15))return false;if(!A.form&&!P.air.on)shape(1);
    if(big){storm={x:m.x,z:m.z,t:0,at:0};P.sound('thunder');P.shake=.7;return true}
    gusts.push({id:++n,x:m.x,z:m.z,y:P.air.on?P.air.h*.5:0,a,t:0,hits:new Set()});beat=.4;P.sound('swing');P.sound('jump');return true
   },
   // Strike: talons on the ground, a swoop from the air.
   strike(){
    if(P.air.on){if(claw||!pay(9))return true;const m=P.me(),f=targets().filter(f=>P.far(f.x,f.z)<48).sort((u,v)=>P.far(u.x,u.z)-P.far(v.x,v.z))[0];claw={t:0,f,back:P.air.h};P.sound('swing');return true}
    if(A.form!==2)return;if(claw||!pay(7))return true;claw={t:0,ground:1};P.sound('swing');return true},
   // Roll in the air: a barrel roll to the side you steer.
   roll(){if(!P.air.on)return;if(roll>0||!pay(10))return true;roll=.55;P.safe=Math.max(P.safe,.55);const [x,z]=P.rollInput?.()||[sin(yaw),-cos(yaw)];P.air.vx+=x*46;P.air.vz+=z*46;P.sound('swing');return true},
   pace:()=>A.form===2&&!P.air.on?.92:1,
   tick(dt){
    A.flight=P.air.on?{h:P.air.h,a:Math.atan2(P.air.vx,-P.air.vz),t:.5,duration:1,last:P.air.last||P.me()}:null;if(!P.air.on){P.air.last=null;P.air.dive=false}else if(P.air.over&&!P.save.shown.oversea){P.save.shown.oversea=1;P.ui.note('Open sea! The wind carries you. Keep some height: your ship picks you up if you fall in.',5200)}
    if((P.cave||P.ship?.aboard||P.ship?.trip)&&A.form)A.form=0;
    roll=Math.max(0,roll-dt);beat=Math.max(0,beat-dt);lean(dt);A.wing={beat,storm:!!storm,dive:!!(claw&&!claw.done)||P.air.dive,climb:P.air.on&&(P.air.v>4||P.air.h<5),roll:roll>0};
    for(const g of gusts){if(P.staticFight?.frozen(g.x,g.z))continue;g.t+=dt;g.x+=sin(g.a)*56*dt;g.z-=cos(g.a)*56*dt;for(const f of near(g.x,g.z,5+g.t*5))if(!g.hits.has(f)){g.hits.add(f);hit(f,3.4,g.x-sin(g.a)*8,g.z+cos(g.a)*8,15)}for(const s of P.shots)if(Math.hypot(s.x-g.x,s.z-g.z)<6)s.t=0;if(Math.random()<.8)vista.stage.burst(g.x,Math.max(0,P.ground(g.x,g.z))+2,g.z,4,'#eef7f4',9,4,.5)}gusts=gusts.filter(g=>g.t<.62);
    if(storm){const s=storm,m=P.me();s.t+=dt;s.x=m.x;s.z=m.z;if((s.at-=dt)<=0){s.at=.28;P.sound('swing');for(const f of near(s.x,s.z,12))hit(f,1.9,s.x,s.z,f.boss?0:3)}for(const f of near(s.x,s.z,12)){const a=Math.atan2(f.x-s.x,f.z-s.z);if(!f.boss)P.move(f,cos(a)*22*dt,-sin(a)*22*dt,false)}for(const o of P.shots)if(P.far(o.x,o.z)<11)o.t=0;if(s.t>2.1){for(const f of near(s.x,s.z,13))hit(f,3,s.x,s.z,16);storm=null}}
    if(claw){const c=claw,m=P.me();c.t+=dt;
     if(c.ground){if(!c.done&&c.t>.16){c.done=1;const a=Math.PI/2-dir;vista.stage.slash?.(m.x,m.z,a,'#f3f0da',2.2,5);for(const f of near(m.x+sin(a)*4,m.z+cos(a)*4,6.5))hit(f,4.4,m.x,m.z,6);P.sound('hit')}if(c.t>.42)claw=null}
     else if(c.plunge){if(!P.air.on){P.sound('cannon');P.shake=2.2;vista.stage.burst(m.x,P.ground(m.x,m.z)+.6,m.z,50,'#cbb49a',22,9,.9);for(const f of near(m.x,m.z,13))hit(f,10,m.x,m.z,14);claw=null}}
     else if(!P.air.on||c.t>1.5)claw=null;
     else{const f=c.f;if(f?.hp>0&&!c.done){const d=P.far(f.x,f.z)||1;P.air.vx=(f.x-m.x)/d*78;P.air.vz=(f.z-m.z)/d*78;P.air.v=-Math.max(0,P.air.h-3.4)*78/Math.max(9,d);if(d<5.5+(f.size||1)&&P.air.h<9){c.done=1;c.t=1;hit(f,8,m.x,m.z,9);P.sound('hit');P.shake=.8;feathers(18)}}else{c.done=1;P.air.v=Math.max(P.air.v,26);if(c.t>1.3)claw=null}}}
   },
   pose(){
    const fly=P.air.on,A1=A.form===1;if(!A.form)return null;const flap=sin(P.time*9);
    if(fly&&A1)return {tilt:claw?-.6:1.05-Math.max(-.5,Math.min(.5,P.air.v*.02)),roll:roll>0?(.55-roll)/.55*Math.PI*2:-(A.leaned||0),arms:[[.25,0,-1.35+.25*flap],[.25,0,1.35-.25*flap]]};
    if(storm)return {turn:P.time*16,arms:[[0,0,-1.5],[0,0,1.5]]};if(beat>0)return {tilt:-.2,arms:[[-1.5+beat*3,0,-1],[-1.5+beat*3,0,1]]};return null},
   blow:()=>roll>0||claw?.f&&!claw.done?false:undefined,
   draw(l,t){
    if(A.form&&!eyes){const m=P.me(),fly=P.air.on,going=Math.hypot(P.air.vx,P.air.vz)>4,rot=fly&&going?Math.atan2(P.air.vx,P.air.vz):storm?P.time*16:Math.PI/2-dir,d=P.dodge;
     l.push({id:'cloudkeel-player',kind:A.form===2?'cloudbird':'cloudwings',x:m.x,z:m.z,rot:d?Math.PI/2-d.a:rot,y:fly?P.air.y:P.walkHeight(m.x,m.z),airborne:fly||beat>0||!!storm,size:A.form===2?2.08:.72,
      roll:roll>0?(.55-roll)/.55*Math.PI*2:fly?-(A.leaned||0):0,tilt:fly?(A.form===1&&!eyes?1:0)+Math.max(-.7,Math.min(.6,-P.air.v*.022)):claw?.ground?.4*sin(Math.min(1,claw.t/.42)*Math.PI):0})}
    for(const g of gusts)for(let i=0;i<3;i++)l.push({id:'ck-g'+g.id+i,kind:'sp-twister',x:g.x+cos(g.a)*(i-1)*4,z:g.z+sin(g.a)*(i-1)*4,lift:g.y,size:.42+g.t*.4,tint:'#eef7f4',tint2:'#b9d9d6'});
    if(storm)l.push({id:'ck-s',kind:'sp-twister',x:storm.x,z:storm.z,size:1.5*Math.min(1,storm.t*4,(2.2-storm.t)*5),tint:'#eef7f4',tint2:'#a9cfd0'})
   },
   cancel(){},reset(){A.form=0;A.leaned=0;A.flight=null;gusts=[];storm=claw=null;roll=beat=0;if(P.air.on)P.air.stop()}
  };
  function lean(dt){const to=P.air.on?.98*Math.max(-1,Math.min(1,bank())):0;A.leaned=(A.leaned||0)+(to-(A.leaned||0))*(1-Math.exp(-dt*7))}
  function bank(){const [x,z]=P.rollInput?.()||[0,0],a=Math.atan2(P.air.vx,-P.air.vz);return P.effort>.2||walking?P.turn(a,Math.atan2(x,-z)):0}
 }});

const paw='<path d="M12 12c-4 0-6 3-6 5s2 3 6 3 6-1 6-3-2-5-6-5ZM6 6a1.8 2.3 0 1 0 .1 0M12 3.500a1.800 2.300 0 1 0 .1 0M18 6a1.800 2.300 0 1 0 .1 0" fill="currentColor"/>';
S.push({id:'crownback',more:true,about:{buttons:[{label:'Slam',icon:paw,cost:16,how:'tap to bring both paws down on the ground, hold to charge like a landslide'}]},
 make({P,targets,push,spend,rank,balance}){
  let slam=null,rush=null;const B=()=>P.crownback,near=(x,z,r)=>targets().filter(f=>Math.hypot(f.x-x,f.z-z)<r+(f.size||1)*.8);
  const hit=(f,d,x,z,k)=>{P.wound(f,(f.boss?.55:1)*d,true);if(f.hp>0){const a=Math.atan2(f.x-x,f.z-z),v=f.boss?k*.2:k/Math.max(1,(f.size||1)*.7);P.move(f,sin(a)*v,cos(a)*v,false);if(!f.boss){f.state='rest';f.wind=0;f.t=Math.max(f.t||0,1)}}};
  return {
   busy:()=>!!slam||!!rush,
   cast(big){
    if(slam||rush||B().action)return false;const c=big?30:16;if(balance()<c){P.ui.note('Out of breath: wait for your Balance.',900);return false}
    if(!B().form&&!B().transform(1,true))return false;spend(c);P.cutlassCancel?.();P.push.x=P.push.z=0;
    if(big){rush={t:0,a:Math.atan2(sin(yaw),-cos(yaw)),hits:new Set()};const [x,z]=P.rollInput?.()||[sin(yaw),-cos(yaw)];if(walking)rush.a=Math.atan2(x,-z);P.sound('roar')}else{slam={t:0};P.sound('swing')}return true},
   tick(dt){
    const m=P.me(),whole=B().form===2,s=whole?1.7:1;
    if(slam){walking=false;slam.t+=dt;if(!slam.done&&slam.t>.42){slam.done=1;P.sound('cannon');P.shake=whole?2.4:1.5;for(let i=0;i<8;i++){const a=i*Math.PI/4;vista.stage.burst(m.x+sin(a)*6*s,P.ground(m.x,m.z)+.4,m.z+cos(a)*6*s,9,'#bfa17c',10,9,.8)}for(const f of near(m.x,m.z,10*s))if(!P.airy?.has(f.kind))hit(f,5+rank()*.6+(whole?2.5:0),m.x,m.z,9)}if(slam.t>.8)slam=null}
    if(rush){const r=rush;r.t+=dt;walking=false;dir=r.a-Math.PI/2;const v=54*Math.min(1,r.t*5)*dt;const n=Math.ceil(v/.5);let go=true;for(let i=0;i<n&&go;i++){const p=P.me();const x=p.x+sin(r.a)*v/n,z=p.z-cos(r.a)*v/n;if(vista.blocked(x,z)||islandAt(x,z)!==P.land()||P.strayFootClear&&!P.strayFootClear(x,z))go=false;else P.put(x,z)}
     const p=P.me();if(Math.floor(r.t*11)!==Math.floor((r.t-dt)*11)){P.sound('stomp');P.shake=Math.max(P.shake,.5);vista.stage.burst(p.x,P.ground(p.x,p.z)+.4,p.z,8,'#bfa17c',7,6,.6)}
     for(const f of near(p.x,p.z,4*s))if(!r.hits.has(f)){r.hits.add(f);P.sound('hit');P.shake=1;hit(f,6+rank()*.7,p.x,p.z,15)}
     P.crownback.gait=(P.crownback.gait||0)+dt*2.2;if(!go||r.t>.85){if(!go){P.sound('cannon');P.shake=1.8}rush=null}}
   },
   pose(){if(slam){const k=slam.t;return k<.3?{tilt:-.5*k/.3,lift:3.2*sin(Math.min(1,k/.42)*Math.PI),arms:[[-2.8,0,-.2],[-2.800,0,.2]]}:{tilt:.75*Math.max(0,1-(k-.42)*2.4),lift:k<.42?3.2*sin(k/.42*Math.PI):0,arms:[[-1.1,0,0],[-1.1,0,0]]}}
    if(rush)return {tilt:.75,lift:1.1*Math.abs(sin(rush.t*13)),arms:[[-1.2+sin(rush.t*13),0,0],[-1.2+sin(rush.t*13+.7),0,0]]};return null},
   draw(l){if(slam?.done){const m=P.me();l.push({id:'cb-ring',kind:'sp-wave',x:m.x,z:m.z,ring:2+(slam.t-.42)*36,tint:'#9a7a52',tint2:'#e0c49a',high:.8,fade:Math.max(0,1-(slam.t-.42)/.38)})}},
   blow:()=>undefined,cancel(){slam=rush=null},reset(){slam=rush=null}
  }}});
}
