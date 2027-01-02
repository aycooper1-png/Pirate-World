'use strict';
// The adventure: one object, Play, filled by the small files in this folder.
// What the player keeps is in Play.save. What is on stage right now is not saved.
const Play={on:false,mode:'voyage',tales:{},steps:{},rules:{},foes:[],shots:[],cave:null,shake:0,time:0,facing:false,
 parts:[],// {tick(dt),draw(list),use()} of the files below
 goal:null,near:null,face:0,swing:0,combo:0,wait:0,safe:0,calm:9,air:1,push:{x:0,z:0},slide:{x:0,z:0},hush:0};
// Three voyages, three saves. The first key is the Adventure's, as it always was.
const playKeys={adventure:'pirate-next.play.v1',pirate:'pirate-next.play.pirate.v1',marine:'pirate-next.play.marine.v1'},modeKey='pirate-next.mode',sideKey='pirate-next.voyage';
let playKey=playKeys.adventure;
function tale(name,spec){Play.tales[name]=spec}
{
const P=Play,fresh=()=>({v:1,name:'',coins:20,hp:5,hull:6,strands:0,tied:[],untied:[],loosed:[],destroyed:[],reached:{},tales:{},crew:[],
 gear:{heart:0,blade:0,hull:0,sail:0,cannon:0,lamp:0},chapter:0,chapterStep:0,flags:{},log:[],leads:{},items:{},spirits:[],pos:null,mute:false,shown:{},sunk:0,falls:0,secs:0});
// The old knots are gone from the world. Whoever had learned some gets forty coins for each, once.
const untie=s=>{
 // After the splice only the knots still in hand count: the others were given to the Great Knot.
 const had=new Set([...(s.knots||[]),...(s.flags?.ending==='splice'&&Array.isArray(s.knots)?[]:s.stray?.archive?.learned||[])]).size;delete s.knots;delete s.worn;if(s.stray){delete s.stray.archive;delete s.stray.legacyOffer}
 if(!had)return;s.coins+=40*had;const text='The knots you had learned have come undone, all over the world. Rope buyers gave you '+40*had+' coins for the ends.';
 s.log.unshift({where:'Your rope',text,day:1+Math.floor(s.secs/360)});const u=s.unread||{gains:[],more:[]};s.unread={gains:[text,...u.gains],more:u.more||[]}
};
P.fresh=fresh;P.save=fresh();
P.load=()=>{
 const q=new URLSearchParams(location.search),chosen=q.get('voyage'),explicit=Object.hasOwn(playKeys,chosen);
 // The test island: a captain of its own, kept apart from every voyage, and never the place the game opens next time.
 if(q.has('test')){
  P.test=true;P.mode='voyage';P.door='adventure';playKey='pirate-next.play.test.v1';let look;try{look=JSON.parse(localStorage.getItem(playKey))}catch{}
  P.save=Object.assign(fresh(),{name:'Tester',side:'adventure',strands:20,coins:500,chapter:99,flags:{over:1},shown:{stray:1,guard:1,wakes:1}},look?.v===1?{keel:look.keel||{},stray:look.stray}:{});return
 }
 try{P.mode=localStorage.getItem(modeKey)==='roam'?'roam':'voyage'}catch{}
 if(q.has('roam'))P.mode='roam';else if(explicit)P.mode='voyage';
 if(P.mode==='roam')return;
 let door=explicit?chosen:null;
 try{
  if(explicit){localStorage.setItem(sideKey,door);localStorage.setItem(modeKey,'voyage')}
  else {const selected=localStorage.getItem(sideKey);if(Object.hasOwn(playKeys,selected))door=selected;
   if(!door)for(const [k,key] of Object.entries(playKeys)){let s;try{s=JSON.parse(localStorage.getItem(key))}catch{}if(s?.v===1&&s.name){door=k;break}}
  }
 }catch{}
 playKey=playKeys[door]||playKeys.adventure;
 try{const s=JSON.parse(localStorage.getItem(playKey));if(s&&s.v===1){P.save=Object.assign(fresh(),s);untie(P.save);P.save.gear=Object.assign(fresh().gear,s.gear)}}catch{}
 P.door=Object.hasOwn(playKeys,door)?door:'adventure';P.save.side=P.save.side||P.door;
};
P.keep=()=>{
 if(!P.on)return;
 if(P.cave?.ownShip&&!P.falling)P.save.pos={x:player.x,y:player.y};
 else if(P.boarded&&!P.falling)P.save.pos=P.boarded;
 else if(!P.cave&&!P.falling)P.save.pos=P.cloudkeel?.flight?{x:P.cloudkeel.flight.last.x,y:P.cloudkeel.flight.last.z}:P.knockPerch?{x:P.knockPerch.safe.x,y:P.knockPerch.safe.z}:P.knockFlight?{x:(P.knockFlight.safe||P.knockFlight.from).x,y:(P.knockFlight.safe||P.knockFlight.from).z}:P.ride?.from??P.ship?.trip?.start??(P.vault?{x:P.vault.u,y:P.vault.v}:{x:player.x,y:player.y,...(player.fortressDeck&&!P.air?.on?{fortressDeck:true}:{})});
 if(P.ship?.aboard||P.cave?.ownShip)P.save.ownDeck=P.ship?.saveDeck?.()||null;
 try{localStorage.setItem(playKey,JSON.stringify(P.save))}catch{}
 const uniform=P.save.side+":"+(P.save.rank||0)+(P.save.assize||"");if(P.uniform!==uniform){P.uniform=uniform;dispatchEvent(new Event("pirate-regalia"))}
};
P.setMode=m=>{P.keep();try{localStorage.setItem(modeKey,m)}catch{}location.href=location.pathname};
// Through another door: this voyage is kept, the other one goes on where it was.
P.chooseVoyage=door=>{if(!Object.hasOwn(playKeys,door))return;P.keep();try{localStorage.setItem(sideKey,door);localStorage.setItem(modeKey,'voyage')}catch{}P.on=false;const q=new URLSearchParams();q.set('voyage',door);const look=new URLSearchParams(location.search).get('look');if(['painted','real'].includes(look))q.set('look',look);location.href=location.pathname+'?'+q};
P.restart=()=>{try{localStorage.removeItem(playKey)}catch{}P.on=false;location.href=location.pathname};
// One name for one captain: whoever changes it, here or in the fitting room, tells the other.
P.rename=n=>{P.save.name=n;P.keep();dispatchEvent(new CustomEvent('captain-name',{detail:n}))};
P.onName=()=>{
 if(P.save.name)dispatchEvent(new CustomEvent('captain-name',{detail:P.save.name}));
 addEventListener('captain-saved',e=>{P.save.name=e.detail;P.keep()})
};
// ---- Small tools
P.seed=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}};
P.me=()=>P.cave?{x:P.cave.x,z:P.cave.z}:{x:player.x,z:player.y};
P.put=(x,z)=>{P.vault=null;if(P.cave?.interior){const c=P.cave;Object.assign(c,c.interior.walk(c,x-c.x,z-c.z))}else if(P.cave){P.cave.x=x;P.cave.z=z}else{player.x=x;player.y=z}};
P.far=(x,z)=>{const m=P.me();return Math.hypot(m.x-x,m.z-z)};
P.land=()=>P.cave?P.cave.b:(P.footAt||islandAt)(player.x,player.y);
P.ground=(x,z)=>P.cave?.interior?(P.cave.interior.stateAt(P.cave.level,x,z)?.y??P.cave.y):P.cave?0:Math.max(0,vista?.height?vista.height(x,z):0);
P.walkHeight=(x,z)=>P.cave?.interior?P.ground(x,z):P.cave?0:Math.max(0,vista?.walkHeight?.(x,z)??P.ground(x,z));
P.moveFeet=(x,z)=>{vista?.moveLevel?.(x,z);player.x=x;player.y=z};
P.turn=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
P.pick=(list,r=Math.random)=>list[Math.floor(r()*list.length)];
P.isle=name=>worlds.find(b=>b.name===name);
P.done=name=>!!P.save.tales[name]?.done;
P.has=who=>P.save.crew.includes(who);
P.hearts=()=>5+P.save.gear.heart;
P.hullMax=()=>6+2*P.save.gear.hull;
P.coins=n=>{P.save.coins=Math.max(0,P.save.coins+n);if(n>0)P.sound?.('coin');P.ui?.stats()};
P.rot=(x,z)=>Math.atan2(x,z);
// Move, but never through a wall and never off the island.
P.shove=(dx,dz)=>{
 const m=P.me();
 if(P.cave?.interior){P.put(m.x+dx,m.z+dz);return}
 if(P.cave){if(!P.cave.solid(m.x+dx,m.z))m.x+=dx;if(!P.cave.solid(m.x,m.z+dz))m.z+=dz;P.put(m.x,m.z);return}
 // In small steps, so that no thin wall is jumped over; along it when straight ahead is shut.
 const b=islandAt(m.x,m.z),n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.5)),ok=(x,z)=>islandAt(x,z)===b&&!(b&&vista?.blocked(x,z))&&(!P.plumbFight||P.plumbFight.canMove({x:player.x,z:player.y},{x,z}));dx/=n;dz/=n;
 for(let i=0;i<n;i++){
  const x=player.x+dx,z=player.y+dz;
  if(ok(x,z))P.moveFeet(x,z);
  else if(Math.abs(dx)>.004&&ok(x,player.y))P.moveFeet(x,player.y);
  else if(Math.abs(dz)>.004&&ok(player.x,z))P.moveFeet(player.x,z);
  else return
 }
};
// ---- What the walking and sailing code of voyage.js asks
P.busy=()=>!!(P.talking||P.fading||P.panel);
P.pace=(foot,length,dt=0)=>{
 let v=1;
 if(foot||P.cave){
  length=clamp(length??1,0,1);
  // Only the movement step advances acceleration. Rules also query pace.
  // Ease into a run, then open up on long stretches. Ease back into a
  // controllable approach over the last 120 units. Keep soft steps precise.
  const clear=P.calm>3&&!P.cave, g=P.goal;
  const far=g?.x==null?1:clamp((P.far(g.x,g.z)-40)/120,0,1);
  if(dt)P.stride=clear?clamp((P.stride||0)+dt*(length>.7?.85:-3),0,1):0;
  const ramp=P.stride||0;
  const throttle=clamp((length-.45)/.55,0,1);
  v=P.cave?1.05:!clear?1.12:1.55-.43*length+throttle*(1.08*Math.min(1,2*ramp)+far*ramp*ramp);
  if(length<=.72&&['run','loud'].includes(P.rule?.meter?.up))v*=1.5;// treading softly is slow enough
  v*=P.ruleSpeed??1;if(P.slow>0)v*=.5
 }else{v=(1+.13*P.save.gear.sail)*(P.has('sol')?1.05:1)*(P.seaSpeed??1)}
 return v
};
P.steer=v=>{P.effort=Math.min(1,Math.hypot(v[0],v[1]))*(held.has('shift')?.5:1);if(held.has('shift'))v=[v[0]*.5,v[1]*.5];if(P.rule?.flip&&!P.ship?.aboard)return[-v[0],-v[1]];return v};
P.walkBelow=(vx,vz,dt)=>{const c=P.cave;if(c.interior){Object.assign(c,c.interior.walk(c,vx*dt,vz*dt));return}if(!c.solid(c.x+vx*dt,c.z))c.x+=vx*dt;if(!c.solid(c.x,c.z+vz*dt))c.z+=vz*dt};
// Light islands lift you well above a common jump, but never over the roofs.
P.jumpScale=()=>Math.min(1.9,(1+.55*(P.rule?.light||0)));
P.canJump=()=>!(P.cave?.interior&&P.cave.level!=='deck')&&!P.ship?.trip&&!P.rule?.heavy&&!P.busy()&&!P.dodge&&!P.cutlassGuard?.();
// ---- Losing: you wash ashore, a little poorer.
P.hurt=(n,why,o={})=>{
 if(P.safe>0||P.busy()||P.save.hp<=0)return false;
 if(P.rollEvade?.(o.from))return false;
 if(P.cutlassBlock?.(n,o.from,o.air))return false;
 if(!o.air&&typeof jumpHeight==='function'&&jumpHeight()>1.2)return false;
 n=Math.max(.5,n*(P.has('bram')&&Math.random()<.2?0:1));if(P.greenhorn?.())n=Math.max(.5,Math.round(n*1.2)/2);
 // A light blow hurts, but it doesn't take the sword out of your hand in the middle of a cut.
 const steady=n<=1&&P.cutlassActive?.();
 P.rollCancel?.();if(!steady)P.cutlassCancel?.();
 if(o.from){const m=P.me(),angle=Math.atan2(o.from.x-m.x,o.from.z-m.z);P.cutlassFlinch={at:P.time,side:Math.sign(P.turn(Math.PI/2-dir,angle))||1}}
 // Some don't want anybody dead: their blows leave the last half heart.
 P.save.hp=o.spare?Math.max(Math.min(.5,P.save.hp),P.save.hp-n):P.save.hp-n;P.safe=P.greenhorn?.()?1.4:1.15;P.calm=0;P.shake=.9;P.sound('hurt');P.ui.flash('#c4182b');P.ui.stats();
 const m=P.me();vista?.stage.burst(m.x,P.ground(m.x,m.z)+3.4,m.z,9,'#ff5a4a',7,7);
 if(o.from){const a=Math.atan2(m.x-o.from.x,m.z-o.from.z);const k=steady?8:n>1?40:22;P.push.x+=Math.sin(a)*k;P.push.z+=Math.cos(a)*k}
 if(P.save.hp<=0)P.fall(why);
 return true
};
P.heal=n=>{P.save.hp=Math.min(P.hearts(),P.save.hp+n);P.ui.stats()};
// A lost land-story battle restarts outside its activation circle, not at the distant dock.
// Sample the original encounter anchor, not the moving foe marker. No exception for caves or ships.
P.fightRestart=home=>{
 const c=P.tale?.current;
 if(!c?.step||c.b!==home||!['fight','defend'].includes(c.def?.do)||P.cave||P.boarded||P.ship?.aboard||P.ship?.trip||!vista)return null;
 const foes=P.foes.filter(f=>f.hp>0&&!f.asleep&&!f.k?.peaceful&&!(f.fear>0));
 if(!foes.some(f=>f.group==='step'))return null;
 const g=P.at(c.def.at,home);if(!Number.isFinite(g?.x)||!Number.isFinite(g?.z))return null;
 const bodies=P.bodies?.()||[];let best=null,score=Infinity;
 for(const r of [84,92,100,76,68,60])for(let i=0;i<24;i++){
  const a=i*Math.PI/12,x=g.x+Math.sin(a)*r,z=g.z+Math.cos(a)*r;
  if(islandAt(x,z)!==home||P.wade?.(x,z)||!vista.free(x,z)||vista.solid(x,z,2)||foes.some(f=>Math.hypot(f.x-x,f.z-z)<66))continue;
  const h=P.ground(x,z);
  if([[3,0],[-3,0],[0,3],[0,-3]].some(([u,v])=>islandAt(x+u,z+v)!==home||P.wade?.(x+u,z+v)||Math.abs(P.ground(x+u,z+v)-h)>2.1||!vista.free(x+u,z+v)||vista.solid(x+u,z+v,1)))continue;
  if(bodies.some(([u,v,q])=>Math.hypot(x-u,z-v)<q+3))continue;
  const d=Math.hypot(x-player.x,z-player.y)+Math.abs(r-88)*.35;
  if(d<score){score=d;best={x,y:z}}
 }
 return best
};
P.fall=why=>{
 if(P.roam)return P.wild.washUp();
 const b=P.land(),lost=Math.min(60,Math.ceil(P.save.coins*.15)),home=b?.culture?b:P.isle(P.save.last||'Petalwind');
 const cave=P.tale?.prepareCaveFall?.(),nearby=cave?null:P.fightRestart(home),where=cave?.where||nearby||P.shore(home);
 // The whole loss is settled and saved at once; the fade only shows it. Close the game in the middle and you still wake up ashore, once.
 P.save.falls++;P.save.coins-=lost;P.save.hp=P.hearts();P.save.hull=P.hullMax();P.save.pos=where;P.falling=true;P.keep();P.sound('fall');
 P.fade(()=>{
  P.falling=false;P.foes=[];P.shots=[];if(cave){cave.retry()}else{delete P.save.caveStep;P.leaveCave?.();P.sea?.clear?.();P.tale?.restart();P.ashore(home,where)};
  P.ui.stats();P.keep()
 },[(why||'The sea had you for a while.')+(cave?' You catch your breath near the entrance of the room':nearby?' You catch your breath near the fight':' You wash ashore'+(b?.name?' at '+(b.culture?b.name:P.save.last||'Petalwind'):'') )+(lost?', '+lost+' coins lighter.':'.')])
};
P.shore=b=>{
 if(b.port){const x=b.x+b.port.x+3,y=b.y+b.port.shore-b.port.sign*70;if(islandAt(x,y)===b)return {x,y}}
 return {x:b.x,y:landing(b)}
};
P.ashore=(b,q=P.shore(b))=>{
 if(P.ship){P.ship.trip=null;P.ship.deck=null;P.ship.moor=null;P.save.ownDeck=null;P.ship.island=null}
 player.x=q.x;player.y=q.y;player.fortressDeck=false;
 vista?.landAt(player);yaw=b.port?.sign===-1?Math.PI:0;pitch=.185;dir=yaw-Math.PI/2;P.goalAge=0
};
P.fade=(middle,lines)=>{
 P.fading=true;stop();const f=$('fade');f.classList.add('on');
 f.firstChild.textContent=lines?lines.join(' '):'';
 setTimeout(()=>{try{middle()}catch(e){console.error(e)}setTimeout(()=>{f.classList.remove('on');P.fading=false},lines?1500:250)},550)
};
// ---- One step of the adventure, after the captain has moved
P.tick=(dt,time)=>{
 if(!P.on&&!P.roam)return;
 P.time=time/1000;P.save.secs+=dt;
 const quiet=P.busy()||atlas||book.open;
 P.safe=Math.max(0,P.safe-dt);P.shake=Math.max(0,P.shake-dt*2.4);P.wait=Math.max(0,P.wait-dt);P.slow=Math.max(0,(P.slow||0)-dt);
 P.swing=P.swing>0?Math.min(1,P.swing+dt*4.6):0;if(P.swing>=1)P.swing=0;
 P.cutlassAdvance?.(dt);
 if(P.ship?.trip){P.near=null;P.ui.tick(dt);return}
 if(!quiet){
  P.calm+=dt;
  // Between fights the captain gets their breath back.
  if(P.calm>6&&P.save.hp<P.hearts()){P.breath=(P.breath||0)+dt*(P.has('linden')?1.6:1);if(P.breath>5){P.breath=0;P.heal(1)}}
  const s=P.push,d=Math.exp(-dt*5);
  if(Math.abs(s.x)+Math.abs(s.z)>1){P.shove(s.x*dt,s.z*dt)}s.x*=d;s.z*=d;
  const w=P.keel?.slow?.()??1;
  P.near=null;
  for(const p of P.parts)if(P.on||p.combat)p.tick?.(dt*(p.slow?w:1));
  P.ship?.prompt();if(P.knockPerch||P.knockFlight)P.near=null
 }
 if(!P.keepAt||time>P.keepAt){P.keepAt=time+4000;P.keep()}
 P.ui.tick(dt)
};
P.pose=(t,stage,world,{stow=false,weaponGlow=false}={})=>{
 const list=[];
 for(const p of P.parts)if(P.on||p.combat)p.draw?.(list,t);
 P.things=list.filter(o=>o.kind!=='person'&&!o.lift).map(o=>[o.kind,o.x,o.z,o.size]);
 stage.sync(list,t);stage.tick(t);
 const land=P.land();
 stage.iron?.(P.keel?.shine?.()||0);
 stage.sword(!stow&&!P.crownback?.form&&!!land&&(weaponGlow||P.calm<4||P.swing>0||P.foes.length>0||P.dodge||P.cutlassGuard?.()),P.swing,P.dodge);
 P.on&&world&&P.weatherLook?.(world,t)
};
// Push against a wall or a hedge for a moment, and the captain climbs over it. Nobody should have to hunt for a gap with a thumb.
let leanT=0,lean={x:0,y:0};
P.finishVault=()=>{
 const v=P.vault;if(!v)return;
 player.x=v.u;player.y=v.v;P.vault=null;leanT=0;lean={x:player.x,y:player.y}
};
P.parts.push({tick(dt){
 const v=P.vault;
 if(v){
  v.t=Math.min(1,v.t+dt/(v.T||.42));
  let f=v.t*v.t*(3-2*v.t);
  if(v.wall){const {from,to,top}=v.wall,ease=q=>q*q*(3-2*q),t=v.t,up=.45,down=.74;
   if(t<up){const q=t/up;f=from*Math.min(1,q*4);v.h=(top+.5)*ease(Math.max(0,(q-.12)/.88))}
   else if(t<down){f=from+(to-from)*(t-up)/(down-up);v.h=top+.5}
   else{const q=(t-down)/(1-down);f=to+(1-to)*q;v.h=(top+.5)*(1-q*q)}}
  player.x=v.x+(v.u-v.x)*f;player.y=v.y+(v.v-v.y)*f;
  if(v.t===1)P.finishVault();
  return
 }
 const b=P.land();if(P.cave||P.lanternstag?.form||!b||!walking){leanT=0;lean={x:player.x,y:player.y};return}
 const moved=Math.hypot(player.x-lean.x,player.y-lean.y);lean={x:player.x,y:player.y};
 // A small thumb deflection is a walk, not an attempt to climb.
 const blocked=P.effort>.65&&(P.wallStop||vista.blocked(player.x+Math.cos(dir)*2,player.y+Math.sin(dir)*2));
 leanT=blocked&&moved<dt*17?leanT+dt:Math.max(0,leanT-dt*3);
 if(leanT>.1)vista.measure(5);
 if(leanT>1.1){leanT=.3;if(P.watch?.blocked(player.x+Math.cos(dir)*3,player.y+Math.sin(dir)*3,1.2))return;if(P.bulwark?.walkBlock(player.x+Math.cos(dir)*3,player.y+Math.sin(dir)*3,1.2))return;if(vista.fortHit?.(player.x+Math.cos(dir)*3,player.y+Math.sin(dir)*3,1.2))return;
  // A fence, a heap, a wall or a small house is climbed, over the top, as high as it really is. A tower, a tree or a rock is walked round,
  // always. Only a captain already stuck inside something, from an old save say, is let out of it, on the side he is nearest to.
  let shut=0;for(let a=0;a<8;a++)if(vista.blocked(player.x+Math.cos(a*.785)*3,player.y+Math.sin(a*.785)*3))shut++;
  const inside=shut>6&&!vista.free(player.x,player.y),round=shut>6?[0,.35,-.35,.7,-.7,1.2,-1.2,1.7,-1.7,2.3,-2.3,3.1]:[0,.35,-.35,.7,-.7];
  for(let d=inside?2:5;d<(shut>6?33:21);d+=3)for(const e of round){const x=player.x+Math.cos(dir+e)*d,y=player.y+Math.sin(dir+e)*d;if(islandAt(x,y)===b&&vista.free(x,y)&&!vista.blocked(x+Math.cos(dir+e)*2,y+Math.sin(dir+e)*2)){
   const c=vista.climb(player.x,player.y,x,y,inside);if(!c)continue;
   P.vault={x:player.x,y:player.y,u:x,v:y,t:0};
   // Low things take a hop. A wall takes hands and feet: up its face, across the top, down behind it.
   if(c.lift<=8.5){airLift=Math.max(3.4,c.lift+.3);P.vault.T=.42+(airLift-3.4)*.06}
   else {Object.assign(P.vault,{wall:c,h:0,T:.6+c.top*.042});P.motionMark?.('climb')}
   airFor=jumpTime=P.vault.T;P.sound('jump');return}}}
}});
P.act=()=>{if(!P.knockPerch&&P.near&&!P.busy()){P.sound('tap');P.near.fn()}};
P.time0=0;
P.clock=(time,land)=>{
 // Some islands keep an hour of their own.
 const h=P.on?(P.rule?.hour??P.hour):null;if(h==null)return time;
 const turn=360000,phase={noon:.02,dusk:.225,night:.5,dawn:.77}[h]??h;return Math.floor(time/turn)*turn+phase*turn+(time%turn)*.06
};
P.begin=()=>{
 P.load();
 if(visit||!vista){P.mode='roam';return}
 P.on=P.mode==='voyage';
 document.body.classList.add(P.on?'voyage':'roam');
 P.roam=!P.on;
 P.ui.start();
 if(P.roam)return P.wild.start();
 P.onName();
 if(P.save.pos){player.x=P.save.pos.x;player.y=P.save.pos.y;player.fortressDeck=P.save.pos.fortressDeck===true}else if(P.test)P.ashore(P.isle('Test Island'));else if(!P.firstPlace?.())P.ashore(P.isle('Petalwind'));
 P.tale.mend();P.ship?.recoverHQSave?.();vista.landAt(player);
 seen.clear();for(const s of P.save.spirits)seen.add(s);
 addEventListener('pagehide',P.keep);document.addEventListener('visibilitychange',P.keep);
 if(P.test)P.testing.start();else if(!P.save.name)P.ui.captain(true);else P.tale.resume()
};
// In the voyage you travel only to islands you have reached yourself, and only from a quiet spot.
P.mayTravel=(x,y)=>{
 if(!P.on)return true;
 const b=islandAt(x,y);
 if(!b?.culture||!P.save.reached[b.name]){P.ui.note(b?.culture?'You have not reached '+b.name+' yet. Sail there first.':'On the voyage the chart only carries you to islands you have reached.');return false}
 if(P.cave||P.calm<4||P.foes.length||P.sea?.danger?.()){P.ui.note('Not now. Something is after you.');return false}
 P.tale?.restart();return true
};
}
