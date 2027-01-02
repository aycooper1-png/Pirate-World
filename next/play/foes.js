'use strict';
// The sword, and what it is for. One button; the jump gets you out of nearly everything.
{
const P=Play,TAU2=Math.PI*2;
// hp, speed, reach, hurt, wind-up, rest, way of fighting. `scary` turns the music.
const kinds=P.foeKinds={
 rimehorn:{hp:5,v:21,r:25,d:1,w:1.42,s:2.2,ai:'charge',size:1.75},
 hound:{hp:3,v:46,r:7,d:1,w:.5,s:1.1,ai:'rush',size:1.25},boar:{hp:4,v:30,r:7,d:1,w:.8,s:1.6,ai:'charge'},cat:{hp:4,v:40,r:22,d:1,w:.55,s:1.5,ai:'pounce'},
 bull:{hp:7,v:26,r:8,d:2,w:1,s:1.8,ai:'charge',size:1.1},stag:{hp:5,v:34,r:8,d:1,w:.8,s:1.5,ai:'charge'},rat:{hp:1,v:44,r:5,d:.5,w:.35,s:.9,ai:'rush',size:1.5},
 lizard:{hp:4,v:32,r:8,d:1,w:.6,s:1.2,ai:'rush'},crab:{hp:4,v:22,r:8,d:1,w:.7,s:1.2,ai:'guard',size:1.3},spider:{hp:3,v:34,r:20,d:1,w:.5,s:1.3,ai:'pounce',scary:1},
 beetle:{hp:4,v:24,r:7,d:1,w:.7,s:1.2,ai:'guard'},crow:{hp:2,v:44,r:7,d:1,w:.6,s:1.7,ai:'swoop',size:1.4},moth:{hp:2,v:30,r:7,d:.5,w:.6,s:1.4,ai:'swoop',size:1.4},
 bat:{hp:1,v:46,r:6,d:.5,w:.5,s:1.4,ai:'swoop',size:1.4},wasp:{hp:2,v:42,r:6,d:1,w:.5,s:1.4,ai:'swoop',size:1.7},ray:{hp:3,v:32,r:7,d:1,w:.7,s:1.6,ai:'swoop'},
 jelly:{hp:2,v:12,r:30,d:1,w:.9,s:2,ai:'shoot',shot:'#8fe3ff'},wisp:{hp:1,v:24,r:34,d:1,w:.8,s:2,ai:'shoot',shot:'#ffb14a'},
 slack:{hp:4,v:17,r:7,d:1,w:.9,s:1.4,ai:'drain',scary:1},drowned:{hp:4,v:19,r:7,d:1,w:.8,s:1.3,ai:'rush',scary:1},shade:{hp:3,v:60,r:7,d:1,w:.5,s:1.2,ai:'shy',scary:1},bride:{hp:6,v:42,r:8,d:1.5,w:.8,s:1.4,ai:'shy',scary:1},
 golem:{hp:9,v:16,r:15,d:2,w:1.05,s:1.7,ai:'slam',size:1.35},brass:{hp:8,v:19,r:14,d:1.5,w:.9,s:1.5,ai:'slam',size:1.2},ice:{hp:7,v:18,r:14,d:1.5,w:.9,s:1.6,ai:'slam',size:1.25},
 scarecrow:{hp:4,v:55,r:8,d:1,w:.6,s:1.2,ai:'shy',scary:1},puppet:{hp:3,v:30,r:7,d:1,w:.4,s:.8,ai:'rush',scary:1},mossman:{hp:8,v:16,r:13,d:1.5,w:1,s:1.6,ai:'slam',size:1.2},
 snake:{hp:3,v:26,r:14,d:1,w:.5,s:1.4,ai:'pounce'},eel:{hp:3,v:30,r:16,d:1,w:.5,s:1.4,ai:'pounce'},worm:{hp:6,v:24,r:12,d:1.5,w:.9,s:2,ai:'lurk',size:1.4},
 slime:{hp:4,v:18,r:7,d:.5,w:.6,s:1.1,ai:'split'},cap:{hp:3,v:20,r:9,d:1,w:.7,s:1.3,ai:'burst'},urchin:{hp:3,v:12,r:30,d:1,w:.9,s:1.9,ai:'shoot',shot:'#ffb0d0'},
 // The Stooped (V10): in the dark, one or two at a time. The long one leaps, the heavy one slams, the one who walks backwards moves only while nobody looks.
 stooplong:{hp:5,v:19,r:21,d:1,w:.75,s:1.7,ai:'pounce',scary:1},stoopheavy:{hp:11,v:14,r:14,d:1.5,w:1.05,s:1.8,ai:'slam',scary:1},stoopback:{hp:5,v:52,r:7,d:1.5,w:.6,s:1.4,ai:'shy',scary:1},
 // People who draw on you. Company cutters are tidy; wreckers are not.
 cutter:{hp:4,v:30,r:8,d:1,w:.6,s:1.2,ai:'guard',man:{coat:'#dfe6e4',hair:'#2c3440'}},gunner:{hp:3,v:22,r:46,d:1,w:.9,s:2.1,ai:'shoot',shot:'#ffe9a0',man:{coat:'#b9c9ca',hair:'#6b4a2c'}},
 wrecker:{hp:4,v:34,r:8,d:1,w:.55,s:1.1,ai:'rush',man:{coat:'#7a3340',hair:'#1c1620'}},brute:{hp:9,v:20,r:12,d:2,w:1,s:1.6,ai:'slam',size:1.25,man:{coat:'#4a3229',hair:'#a5432c'}},
 duelist:{hp:7,v:36,r:9,d:1,w:.42,s:.9,ai:'guard',man:{coat:'#2a1d3a',hair:'#d8d4cf'}},guard:{hp:5,v:28,r:8,d:1,w:.6,s:1.2,ai:'guard',man:{coat:'#8a5a22',hair:'#22182c'}},
 monk:{hp:5,v:33,r:8,d:1,w:.45,s:1,ai:'rush',man:{coat:'#c9732c',hair:'#111',body:'slender'}},hunter:{hp:4,v:36,r:40,d:1,w:.8,s:1.8,ai:'shoot',shot:'#c9ff8a',man:{coat:'#3d6a45',hair:'#5a3a26'}}
};
// Wildlife variants have independent tuning without changing tale enemies.
kinds.archcrab={...kinds.crab,hp:5,w:1.05,s:1.55,size:1.8};
kinds.dusthound={...kinds.hound,hp:4,w:.85,v:37,size:2.22};
kinds.cliffcrow={...kinds.crow,hp:3,w:.85,s:2,size:2.3};
let n=0;
// Styles add discernible timing and movement without changing existing tale identities.
const fightingStyles={wrecker:{id:'reckless',wind:.77,rest:1.28,opening:.65},brute:{id:'weight',wind:1.24,rest:1.16,opening:.64},guard:{id:'sentinel',wind:1.12,rest:.93,opening:.22}};
P.fightingStyles=fightingStyles;
// A blow reaches as far as the red mark on the ground says, and no blow with a blade lands behind the one who strikes.
const blowR=f=>(f.k.ai==='shoot'?8:f.k.r)+f.size*1.2+.6;
// The first islands and the first chapters: one enemy strikes at a time, and leaves a longer breath after it.
const green=P.greenhorn=()=>P.save.strands<5&&(P.save.arc?.ch||0)<3;
// Nobody can answer what they can't see coming.
const least=()=>green()?.78:.62;
let turnAt=0,groupStartAt=0,formationLeaders=[],formationYaw=null;
const slamR=f=>Math.min(21,f.k.r*f.size*.85+2);
// spawn('hound',x,z,{name,hp,size,boss,ways:['charge','slam'],tint,look})
P.spawn=(kind,x,z,o={})=>{
 if(P.roam&&!P.wild.enabled)return null;
 o=Object.fromEntries(Object.entries(o).filter(e=>e[1]!==undefined));
 const k=kinds[kind];if(!k){console.warn('No such foe',kind);return P.spawn('slack',x,z,o)}
 if(!P.cave){const b=P.land(),m=P.me();if(b)for(let i=0;i<6&&islandAt(x,z)!==b;i++){x+=(m.x-x)*.4;z+=(m.z-z)*.4}}else for(let i=0;i<6&&P.cave.solid(x,z);i++){const m=P.me();x+=(m.x-x)*.35;z+=(m.z-z)*.35}
 const hp=o.boss?Math.round((o.hp||k.hp*3+8)*1.6):o.hp||k.hp;// captains stand longer than their number says: your sword is quick
 const f={id:'f'+(++n),kind,k,x,z,home:{x,z},rot:Math.random()*TAU2,hp,max:hp,t:.6+Math.random()*.7,state:'come',wind:0,size:(o.size||1)*(k.size||1)*(o.boss&&!o.size?1.5:1),born:0,ai:o.ai||k.ai,...o,seed:n};f.hp=f.max=hp;
 if(k.man)f.look={seed:o.lookSeed??n%23,armed:k.ai!=='shoot',...k.man,...(o.look||{})};
 f.fighting=fightingStyles[kind]?.id||null;if(f.boss)f.d=(k.d||1)+.5;f.scary=o.scary??k.scary;
 if(f.ai==='lurk')f.state='under';
 P.foes.push(f);P.calm=0;return f
};
P.foeKinds=kinds;
// A boss with an engine of its own (Bracken, the Unlit, Hollow) stands among the others only as somebody to aim at and to hit:
// lock, camera, sword and every power find it here. It moves, strikes and falls by its own rules; `wounded` hears of each blow, at most four a second.
P.engineFoe=o=>({k:{hp:1,v:0,d:1},hp:1,max:1,t:9,state:'rest',wind:0,born:1,ai:'engine',seed:1,rot:0,home:{x:o.x,z:o.z},...o,engine:true});
P.engineFoe.keep=f=>{f.t=9;f.hp=f.max=1;f.fear=0;f.sunk=f.lowstarFloat=f.leap=null;f.lowstarLift=0;if(!P.foes.includes(f))P.foes.push(f)};
P.engineFoe.gone=f=>{if(f)P.foes=P.foes.filter(o=>o!==f)};
// A fight is on: somebody near is after you.
let frayed=false;
P.fighting=()=>{const on=!P.roam&&P.foes.some(f=>!f.asleep&&!(f.fear>0)&&P.far(f.x,f.z)<62);if(on&&!frayed&&!P.cave){const m=P.me();P.scatterCrowd={at:P.time,x:m.x,z:m.z,range:44}}frayed=on;return on};
P.clearFoes=who=>{P.foes=P.foes.filter(f=>who&&f.group!==who)};
const damage=()=>(1+P.save.gear.blade*.5)*(P.has('cass')?1.15:1)*(P.strayMight?.()||1);
// Read the timing at the press, before the blade's travel time. Only a
// deliberate stroke gets the opening, never a companion or an echo.
const runs={charge:[88,.75],pounce:[70,.42],swoop:[78,.42]};
const airy=P.airy=new Set(['crow','cliffcrow','bat','moth','wasp','ray','jelly','wisp']);
const radius=f=>4+f.size*1.6;
const opening=f=>f.state==='rest'?f.open>0:
 f.attack==='drain'?f.sip>.45:
 f.state==='wind'&&['rush','guard','shy','split'].includes(f.attack)&&f.wind>=.58;
function evade(){
 const m=P.me();
 P.sound('evade');
 vista.stage.burst(m.x,P.ground(m.x,m.z)+.8,m.z,18,'#53ffdb',12,3,.42)
}
P.evade=evade;
P.strike=(rise=false)=>{
 if(P.busy()||atlas||book.open||P.ship?.trip)return;
 if(P.rollBuffer?.())return;
 if(!P.land()){P.sea.fire();return}
 if(P.cutlassStrike&&vista.cutlassSweep)return P.cutlassStrike(rise);
 if(P.wait>0)return;
 const m=P.me();let best,bd=17;
 for(const f of P.foes){if(f.state==='under')continue;const d=P.far(f.x,f.z)-f.size;if(d<bd){bd=d;best=f}}
 if(!rise&&best)dir=Math.atan2(best.z-m.z,best.x-m.x);
 else if(!rise&&eyes)dir=yaw-Math.PI/2;
 P.facing=P.time+.35;
 P.combo=P.time-(P.lastHit||0)<.95?(P.combo+1)%3:0;P.lastHit=P.time;
 P.riseCut=!!rise;P.swing=.001;P.wait=P.combo===2?.5:.32;P.sound('swing');
 const face=Math.PI/2-dir,heavy=P.combo===2;
 P.attackAngle=face;
 if(!rise&&best&&bd>5&&bd<13)P.shove(Math.cos(dir)*3,Math.sin(dir)*3);
 const start=P.me();
 vista.stage.slash(start.x,start.z,face,heavy?'#ffe9a0':'#e2fbff',heavy?1.25:1.0,(rise?1.3:3)+jumpHeight());
 const ready=new Set(P.foes.filter(opening));
 const blows=(first=false)=>{
  for(const f of P.foes.slice()){
   if(f.state==='under')continue;
   const a=P.me(),d=Math.hypot(f.x-a.x,f.z-a.z)-f.size*.8;if(d>(heavy?11:9.4))continue;
   if(d>3&&Math.abs(P.turn(face,Math.atan2(f.x-a.x,f.z-a.z)))>1.35)continue;
   P.wound(f,damage()*(heavy?1.6:1),heavy,first&&ready.has(f),'sword')
  }
  for(const p of P.parts)if(P.on||p.combat)p.struck?.(m,face)
 };
 setTimeout(()=>blows(true),70);
};
// Push strength is not the same as poise/guard breaking. In particular
// the long blade should not send a target six units away on every light cut.
const swordShove={cutlass:[1.6,1.8,4.2,1.6,6],twins:[1.2,1.4,2.1,1.2,4.8],greatblade:[2.8,3.2,4.8,2.3,6.5]};
let swordPush=null;
P.cutlassWound=(f,index,echo,weapon)=>{
 const spec=P.weaponProfile?.(weapon),poise=spec?.poise[index]??(index===2?1:index===4?2:0),hp=f.hp,heavy=poise>=1,old=f.state;
 const multiplier=spec?.damage[index]??(index===4?2.25:index===2?1.6:index===1?1.15:1);
 if(f.engine)return P.wound(f,damage()*multiplier,heavy,false,'sword')===true;
 // A greatblade can break stable guard or stagger even before the finishing cut;
 // twin blades rely on rapid alternating contact and openings, not brute force.
 if(weapon==='greatblade'&&poise>=2&&!f.boss&&f.k.man&&f.state==='wind'&&!(f.safe>0)&&f.hp>0){f.state='rest';f.t=Math.max(f.t||0,.48);f.wind=0;f.open=Math.max(f.open||0,.38)}
 const oldPush=swordPush;swordPush={f,d:(swordShove[weapon]||swordShove.cutlass)[index]};
 try{P.wound(f,damage()*multiplier,heavy,!echo&&opening(f),'sword')}finally{swordPush=oldPush}
 if(f.hp>=hp)return false;
 if(hp>0&&f.hp<=0&&!echo)P.focus?.moment(f,'finish');
 if(f.k.man){
  const a=P.me(),side=Math.sign(P.turn(f.rot,Math.atan2(a.x-f.x,a.z-f.z)))||1;
  f.recoil={at:P.time,side,fall:heavy&&!f.boss&&f.hp>0};
  if(f.recoil.fall){f.state='rest';f.t=Math.max(poise>=2?.85:.68,f.t);f.wind=0}
  else if(old!=='dash'&&!f.boss){f.t=Math.max(.23,f.t)}
 }
 return true
};
P.wound=(f,d,heavy,timed=false,source='power')=>{
 if(f.hp<=0||f.safe>0)return;
 // Do not guess the attack from the Stray currently equipped. In particular,
 // an ordinary blade must never feed Bracken's fire when Emberwake is worn.
 if(f.engine){if(P.time-(f.struckAt??-9)<.24)return false;f.struckAt=P.time;f.hurt=1;P.calm=0;return f.wounded?.(d,heavy,source)!==false}
 const m=P.me(),front=Math.abs(P.turn(f.rot,Math.atan2(m.x-f.x,m.z-f.z)))<1.1;
 if((f.attack||f.ai)==='guard'&&front&&f.state!=='rest'&&f.wind<=0&&!heavy&&!(f.guarded>0)){
  f.guarded=(f.guarded||0)+1;P.sound('tap');vista.stage.burst(f.x,P.ground(f.x,f.z)+3.5,f.z,5,'#fff3b0',5,5,.35);
  if(!P.save.shown.guard){P.save.shown.guard=1;P.ui.note('Blocked. The next blow breaks the guard.')}return
 }
 if(timed){
  d*=1.5;f.open=0;
  if(!f.boss&&f.state==='wind'){f.state='rest';f.t=.65;f.wind=0}
  if(f.attack==='drain')f.sip=0;
  if(!P.cutlassPose?.())vista.stage.slash(m.x,m.z,P.attackAngle,'#fff082',1.35,1.6+jumpHeight());
  vista.stage.burst(f.x,P.ground(f.x,f.z)+3,f.z,19,'#fffbc6',15,13,.54)
 }
 f.guarded=0;f.idle=0;f.sip=Math.max(0,(f.sip||0)-.7);f.hp-=d;f.hurt=1;f.safe=.12;P.calm=0;P.sound(timed?'counter':'hit');P.shake=Math.max(P.shake,heavy?.5:.25);
 vista.stage.burst(f.x,P.ground(f.x,f.z)+2.6*f.size,f.z,heavy?12:7,f.spark||'#ffe1b0',8,7,.5);
 // Steel interrupts: whoever is hit loses the blow they were winding up. The big ones and the captains only after three hits.
 f.shaken=(P.time-(f.shakenAt||-9)<2.4?f.shaken||0:0)+(heavy?2:1);f.shakenAt=P.time;
 const stout=f.boss||f.ai==='slam',reels=f.shaken>=(f.boss&&!heavy?9:stout?3:1);
 // A captain doesn't stand and take it: after four quick cuts they spring back and come again.
 if(f.boss&&!heavy&&f.k.man&&f.shaken>=4&&f.hp>d){f.shaken=0;const a=Math.atan2(f.x-m.x,f.z-m.z);f.leap={x:Math.sin(a)*46,z:Math.cos(a)*46,t:.3};f.wind=0;f.state='come';f.t=.45;P.sound('evade')}
 if(!stout){const a=Math.atan2(f.x-m.x,f.z-m.z),k=source==='sword'&&swordPush?.f===f?(swordPush.d??(heavy?6:1.6)):heavy?6:1.6;P.move(f,Math.sin(a)*k,Math.cos(a)*k)}
 if(reels&&(f.state==='wind'||f.state==='come')){f.wind=0;f.state='rest';f.t=Math.max(f.t,heavy?.75:.5);if(stout)f.shaken=0}
 if(f.hp<=0){
  P.foes.splice(P.foes.indexOf(f),1);P.sound('kill');vista.stage.burst(f.x,P.ground(f.x,f.z)+2.5,f.z,f.boss?40:16,f.spark||'#fff0c8',12,10,.8);
  if(f.ai==='split'&&!f.small)for(const s of [-1,1])P.spawn(f.kind,f.x+s*5,f.z+2,{small:1,size:f.size*.62,hp:1.5,group:f.group,tint:f.tint});
  const local=f.group==='wild'&&['archcrab','dusthound','cliffcrow'].includes(f.kind);const c=f.boss?0:local?1:Math.random()<.5?1+Math.floor(Math.random()*3):0;if(c)P.coins(c);
  if(f.boss)P.shake=1.6;P.save.flags.kills=(P.save.flags.kills||0)+1;P.deed?.('beat',f);f.gone?.()
 }
};
const seesMe=f=>{const m=P.me(),a=Math.atan2(f.x-m.x,-(f.z-m.z));return Math.abs(P.turn(yaw,a))<.72&&P.far(f.x,f.z)<110};
P.shot=(x,z,tx,tz,o={})=>{const d=Math.hypot(tx-x,tz-z)||1,v=o.v||38;P.shots.push({id:'s'+(++n),x,z,vx:(tx-x)/d*v,vz:(tz-z)/d*v,t:o.t||2.2,d:o.d||1,tint:o.tint||'#ffb14a',y:o.y||3,r:o.r||2.6,kind:o.kind||'spit'})};
// Is there a wall between this one and you? Then neither can strike the other.
P.wallBetween=(a,b)=>{
 if(P.plumbFight?.between(a,b))return true;const d=Math.hypot(b.x-a.x,b.z-a.z);if(d<4.6)return false;const n=Math.ceil((d-3)/.6);
 for(let i=0;i<=n;i++){const q=(1.5+(d-3)*i/n)/d,x=a.x+(b.x-a.x)*q,z=a.z+(b.z-a.z)*q;if(P.cave?P.cave.solid(x,z):vista.walled?.(x,z,.2))return true}
 return false
};
const parted=f=>P.wallBetween(P.me(),f);
function land(f,d,r,minHeight=1.2){
 if(f.dodged||P.far(f.x,f.z)>=r||!airy.has(f.kind)&&parted(f))return;
 // One pass, one outcome. A landing inside the tail of the same dash is safe.
 if(P.rollEvade?.(f)){f.dodged=true;f.open=Math.max(f.open||0,.58);return}
 if(jumpHeight()>minHeight){f.dodged=true;P.evade();return}
 return P.hurt(f.d||d,f.name||f.k.man?'You were struck down.':'Teeth and claws.',{from:f})
}
// Every step of an enemy goes through here: walking, charging, being pushed. In small steps, so nothing is jumped over;
// along the wall when straight ahead is shut. Says whether the way was clear. Whoever already stands inside something may get out.
const shut=(f,x,z,r)=>P.watch?.cur?P.watch.own(f,()=>closed(f,x,z,r)):closed(f,x,z,r);
const closed=(f,x,z,r)=>P.plumbFight?.solid(x,z,r)|| (P.cave?P.cave.solid(x,z):!P.airy.has(f.kind)&&!!P.land()&&(vista.levelBlock?.(f.x,f.z,x,z,r)??!!vista.solid?.(x,z,r)));
P.move=(f,dx,dz,along=true,r=.8)=>{
 if(f.engine)return false; // the visible boss, not its target proxy, owns movement
 const b=P.land(),n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.5)),off=(x,z)=>!P.cave&&b&&(along||!P.airy.has(f.kind))&&islandAt(x,z)!==b;let clear=true;dx/=n;dz/=n;
 for(let i=0;i<n;i++){
  const oldNo=!shut(f,f.x,f.z,r)?(x,z)=>shut(f,x,z,r)||off(x,z):off,no=(x,z)=>oldNo(x,z)||!!P.plumbFight&&!P.plumbFight.canMove({x:f.x,z:f.z},{x,z},r);
  if(!no(f.x+dx,f.z+dz)){f.x+=dx;f.z+=dz;continue}
  clear=false;if(!along)break;
  if(Math.abs(dx)>.004&&!no(f.x+dx,f.z))f.x+=dx;else if(Math.abs(dz)>.004&&!no(f.x,f.z+dz))f.z+=dz
 }
 return clear
};
P.parts.push({combat:true,slow:1,tick(dt){
 const m=P.me(),b=P.land();
 P.foes=P.foes.filter(f=>{if(P.far(f.x,f.z)<260)return true;if(f.stay)return true;f.lost=1;return false});
 let boss=null;
 const all=dt,F=globalThis.pirateFightFormation;
 // Use the current camera direction, but let feet turn/reposition gradually.
 if(formationYaw===null)formationYaw=yaw;
 else formationYaw+=Math.max(-dt*3,Math.min(dt*3,F?F.wrap(yaw-formationYaw):0));
 const formation=F?.plan(P.foes,m,formationYaw,green(),formationLeaders);
 formationLeaders=formation?.leaders||[];
 if(!formation?.slots.size)formationYaw=yaw;
 for(const f of P.foes){
  // Cold, sand and gum make an enemy slow; everything about them, also the wind-up.
  const dt=f.slowTill>P.time?all*(f.slowBy??.45):all;
  const k=f.k,style=fightingStyles[f.kind],d=P.far(f.x,f.z),via=f.group==='watch'&&d>7&&P.watch?.cur?.s.way?.(f,m)||m,to=Math.atan2(via.x-f.x,via.z-f.z),v=k.v*(f.quick||1);
  f.t-=dt;f.hurt=Math.max(0,(f.hurt||0)-dt*5);f.safe=Math.max(0,(f.safe||0)-dt);f.born+=dt;f.move=0;f.swing=0;if(f.recoil&&P.time-f.recoil.at>(f.recoil.fall?.64:.31))delete f.recoil;
  if(f.boss&&!f.engine&&d<120)boss=f;
  if(d<70)P.calm=Math.min(P.calm,1);
  if(f.engine)continue;
  if(f.asleep){if(d<(f.wake||16)){f.asleep=0;P.sound('warn')}else continue}
  // They walk round houses and trees as you do. Who meets a wall picks the side with room and keeps to it for a moment.
  const go=(a,s,maxStep=Infinity)=>{
   const l=Math.min(s*dt,maxStep),walks=!P.cave&&b&&!airy.has(f.kind);
   if(f.round>0){f.round-=dt;const q=a+f.side*f.bend;if(!shut(f,f.x+Math.sin(a)*3,f.z+Math.cos(a)*3,.8)&&f.round<.5)f.round=0;else a=q}
   const clear=P.move(f,Math.sin(a)*l,Math.cos(a)*l);f.move=1;f.rot+=P.turn(f.rot,a)*Math.min(1,dt*8);
   if(walks&&!clear){
    const room=q=>{let n=0;while(n<7&&!shut(f,f.x+Math.sin(q)*(n+1),f.z+Math.cos(q)*(n+1),.8))n++;return n};
    const base=Math.atan2(m.x-f.x,m.z-f.z);let best=0;const old=f.side||0;
    for(const bend of [.7,1.2,1.6,2.1,2.7])for(const side of old?[old,-old]:[1,-1]){const v=room(base+side*bend)-bend*.8+(side===old?1.5:0);if(v>best){best=v;f.side=side;f.bend=bend}}
    f.round=1.1;f.stuck=(f.stuck||0)+dt;if(f.stuck>5){f.side=-f.side;f.stuck=0}
   }else if(!(f.round>0)){f.stuck=0;f.side=0}
  };
  // Whoever has lost the wish to fight leaves, and is no longer counted.
  if(f.fear>0){f.fear-=dt;f.wind=0;f.state='come';f.t=Math.max(f.t,.5);go(to+Math.PI,Math.max(26,v*1.25));if(d>58||f.fear<=0){f.left=1;P.foes=P.foes.filter(o=>o!==f);vista.stage.burst(f.x,P.ground(f.x,f.z)+1.5,f.z,8,'#e8dcc0',5,4,.5)}continue}
  if(f.lowstarFloat){f.move=0;continue}
  if(f.leap){f.leap.t-=dt;P.move(f,f.leap.x*dt,f.leap.z*dt);f.move=1;if(f.leap.t<=0)f.leap=null;continue}
  // Everyone keeps a little room, so a crowd is still a row of single enemies.
  for(const o of P.foes)if(o!==f&&!o.hidden&&!o.asleep&&o.hp>0){const q=Math.hypot(o.x-f.x,o.z-f.z);
   if(q<4.2&&!f.engine&&!f.boss&&f.state!=='wind'&&f.state!=='dash'){
    const a=q>.01?Math.atan2(f.x-o.x,f.z-o.z):((f.seed||0)<(o.seed||0)?0:Math.PI)+(Math.min(f.seed||0,o.seed||0)*2.399);
    const step=Math.min(9*dt,Math.max(0,4.2-q));P.move(f,Math.sin(a)*step,Math.cos(a)*step)
   }
  }
  if(P.cave&&P.cave.solid(f.x,f.z)){const c=P.cave.rooms.slice().sort((a,b)=>Math.hypot(a.x-f.x,a.z-f.z)-Math.hypot(b.x-f.x,b.z-f.z))[0],l=Math.hypot(c.x-f.x,c.z-f.z)||1;f.x+=(c.x-f.x)/l*30*dt;f.z+=(c.z-f.z)/l*30*dt}
  let ai=f.ai;if(f.ways){const i=Math.min(f.ways.length-1,Math.floor((1-f.hp/f.max)*f.ways.length));ai=f.ways[i];if(f.phase!==i){if(f.phase!=null){P.sound('roar');P.shake=1.2;f.state='rest';f.t=1;f.wind=0;if(f.call){for(let j=0;j<f.call[1];j++)P.spawn(f.call[0],f.x+12*Math.sin(j*2.1),f.z+12*Math.cos(j*2.1),{group:f.group})}}f.phase=i}}
  f.idle=(f.idle||0)+dt;if(ai==='shoot'&&f.idle>9)ai='rush';// someone you can't get at comes to you
  if(f.state==='wind'&&f.attack)ai=f.attack;
  f.attack=ai;f.open=Math.max(0,(f.open||0)-dt);
  const lesson=f.kind==='wasp'&&f.group==='step'&&b?.name==='Petalwind';
  const hurt=k.d+(f.boss?.5:0),reach=(k.ai==='shoot'?8:k.r)+f.size*1.2;
  // Never more than two at you at once, and only one of them from afar.
  const windUp=()=>{
   const grouped=!!formation?.group.has(f)&&formation.group.size>=2;
   if(!f.boss||grouped){
    const busy=P.foes.filter(o=>o!==f&&o.hp>0&&(F?.active(o)??(o.state==='wind'||o.state==='dash'))&&(!grouped||formation.group.has(o)));
    if(P.time<turnAt||grouped&&P.time<groupStartAt||busy.length>=(green()?1:2)||ai==='shoot'&&busy.some(o=>(o.attack||o.ai)==='shoot')){f.t=.4+Math.random()*.6;return}
   }
   if(grouped){f.groupStart=P.time;groupStartAt=P.time+.20}
   f.dodged=false;f.open=0;f.state='wind';f.wind=.001;
   f.fairWarning=!!F&&!!P.threatWarnings&&!!vista?.threatProjection;
   f.edgeSince=f.edgeLast=undefined;f.warnWait=0;
   f.w=Math.max(least(),(lesson?.88:k.w)*(style?.wind||1)*(f.boss?.95:1))*(P.has('sanna')?1.2:1);
   if(d<60||f.fairWarning){P.sound('warn');if(style&&!f.taunted&&f.boss){f.taunted=true;P.ui.note(f.name==='The Still Man'?'The Still Man plants his weight.':style.id==='reckless'?'A reckless blade lunges in.':style.id==='sentinel'?'The sentinel holds the line.':'A weighted blow is coming.',1500)}}
  };
  if(f.state==='wind'){
   f.wind=Math.min(1,f.wind+dt/f.w);
   if(f.wind<.72)f.rot+=P.turn(f.rot,to)*Math.min(1,dt*(ai==='slam'?2:6));
   if(f.wind>=1){
    // A group attack out of the picture waits for an actual rendered edge cue,
    // not a yaw guess or a timer that may have elapsed behind a menu.
    if(f.fairWarning&&!F?.mayRelease(f,P.time,vista.threatProjection(f,yaw)?.visible)){
     f.wind=.96;f.warnWait+=dt;
     if(f.warnWait>1.3){f.state='rest';f.t=.55;f.wind=0;f.fairWarning=false}
     continue
    }
    f.state='rest';f.t=Math.max(green()?1.15:.85,k.s*(style?.rest||1)*(f.boss?.9:1));f.wind=0;turnAt=P.time+(green()?.7:.3);f.swing=1;f.bladeAt=P.time;
    if(runs[ai]){f.state='dash';[f.v,f.t]=runs[ai];f.dash=f.rot}
    else if(style||['slam','burst','lurk','shoot'].includes(ai))f.open=style?.opening??.42;
    if(runs[ai])continue;
    if(ai==='slam'){P.shake=Math.max(P.shake,.9);P.sound('crack');vista.stage.burst(f.x,P.ground(f.x,f.z)+.6,f.z,18,'#cbb9a0',16,5,.5);land(f,hurt,slamR(f),1)}
    else if(ai==='shoot'){const c=f.boss?3:1;for(let i=0;i<c;i++){const a=f.rot+(i-(c-1)/2)*.32;P.shot(f.x,f.z,f.x+Math.sin(a)*20,f.z+Math.cos(a)*20,{tint:k.shot||'#ffb14a',d:hurt})}P.sound('swing')}
    else if(ai==='burst'){P.sound('splash');vista.stage.burst(f.x,P.ground(f.x,f.z)+2,f.z,26,'#d9a8e8',11,6,1);if(land(f,hurt,12))P.slow=2}
    else if(Math.abs(P.turn(f.rot,to))<1.25)land(f,hurt,blowR(f));
   }continue
  }
  if(f.state==='dash'){f.move=1;f.swing=1;// a charge ends at the wall you see
   if(!P.move(f,Math.sin(f.dash)*f.v*dt,Math.cos(f.dash)*f.v*dt,false)){f.state='rest';f.t=1.6;f.open=(f.rollCounterUntil>P.time ? .84 : .8);f.rollCounterUntil=0;P.sound('crack');if(!P.cave)vista.stage.burst(f.x,P.ground(f.x,f.z)+2,f.z,8,'#cbb9a0',8,5,.4);continue}
   const hitYou=land(f,hurt,radius(f));
   // Whoever has run past you turns, instead of running out of the fight.
   if((m.x-f.x)*Math.sin(f.dash)+(m.z-f.z)*Math.cos(f.dash)<(ai==='charge'?-9:-5))f.t=0;
   // A missed dive flares its wings within reach instead of drifting away.
   if(f.t<=0||ai==='swoop'&&(f.dodged||hitYou)){f.state='rest';f.t=Math.max(k.s,ai==='charge'?1.7:1.4);f.open=Math.max(f.open||0,(f.rollCounterUntil>P.time ? .84 : lesson ? .68 : .55));f.rollCounterUntil=0}continue}
  if(f.state==='rest'){if(style?.id==='reckless'&&P.time-f.bladeAt<.14&&!f.recoil&&!f.dodged)P.move(f,Math.sin(f.rot)*dt*6,Math.cos(f.rot)*dt*6);if(style?.id==='sentinel'&&f.t>.28&&f.t<.72&&!f.recoil&&d<reach&&d>4)P.move(f,-Math.sin(f.rot)*dt*4,-Math.cos(f.rot)*dt*4);if(f.kind==='duelist'&&f.t>.50&&f.bladeAt>P.time-.25&&!f.recoil)P.move(f,-Math.sin(f.rot)*dt*9,-Math.cos(f.rot)*dt*9);if(ai==='swoop'&&!f.dodged)P.move(f,Math.sin(f.rot)*v*.5*dt,Math.cos(f.rot)*v*.5*dt);if(f.t<=0)f.state=ai==='lurk'?'under':'come';continue}
  if(f.state==='under'){
   f.hidden=true;if(d>9)go(to,v);if(f.t<-1.2&&d<13||f.t<-6){f.hidden=false;windUp()}else if(d<40&&Math.random()<dt*6)vista.stage.burst(f.x,P.ground(f.x,f.z)+.5,f.z,3,'#c9a878',4,4,.4);continue
  }
  f.hidden=false;
  if(ai==='shy'){// Moves only while nobody looks.
   if(seesMe(f)){f.stare=1;continue}f.stare=0;if(d>reach)go(to,v*(f.boss?1.2:1));else windUp();continue}
  if(ai==='drain'){
   if(d>5)go(to,v);
   if(d<9){
    const before=f.sip||0;
    if(before<=.65&&before+dt>.65){
     const others=P.foes.filter(o=>o!==f&&o.hp>0&&(F?.active(o)??(o.state==='wind'||o.state==='dash')));
     if(P.time<turnAt||P.time<groupStartAt||others.length>=(green()?1:2)){f.sip=.65;continue}
     f.fairWarning=!!F&&!!P.threatWarnings&&!!vista?.threatProjection;f.edgeSince=f.edgeLast=undefined;f.warnWait=0;P.sound('warn');groupStartAt=P.time+.20
    }
    f.sip=before+dt;P.slow=.3;f.wind=Math.min(.95,f.sip/1.7);
    if(f.sip>1.7){
     if(f.fairWarning&&!F?.mayRelease(f,P.time,vista.threatProjection(f,yaw)?.visible)){
      f.sip=1.68;f.warnWait+=dt;if(f.warnWait>1.3){f.sip=0;f.wind=0;f.fairWarning=false}continue
     }
     f.sip=0;f.bladeAt=P.time;turnAt=P.time+(green()?.7:.3);P.hurt(hurt,'The Slack closed over you.',{air:1,from:f});P.sound('whisper')
    }
   }else{f.sip=0;f.wind=0;f.fairWarning=false}continue
  }
  if(ai==='swoop'){const a=P.time*.9+f.seed*2.1,x=m.x+Math.sin(a)*13,z=m.z+Math.cos(a)*13;go(Math.atan2(x-f.x,z-f.z),v);if(f.t<=0&&d<38&&!P.foes.some(o=>o!==f&&o.state==='wind'&&o.ai==='swoop')){f.rot=to;windUp()}continue}
  if(ai==='shoot'){if(d<k.r*.4)go(to+Math.PI,v*.6);else if(d>k.r)go(to,v);else f.rot+=P.turn(f.rot,to)*dt*5;if(f.t<=0&&d<k.r*1.3)windUp();continue}
  const start=ai==='charge'?34:ai==='pounce'?k.r:ai==='slam'?slamR(f)*.8:reach;
  const slot=formation?.slots.get(f);
  if(slot&&via===m){
   const q=F.goal(f,m,slot),err=Math.hypot(q.x-f.x,q.z-f.z);
   if(slot.lead&&d<=start*.92&&Math.abs(q.delta)<.38&&(ai==='charge'||!parted(f))){f.rot=to;if(P.time>=turnAt&&P.time>=groupStartAt)windUp()}
   else if(err>1.35){go(Math.atan2(q.x-f.x,q.z-f.z),v*(slot.lead?.86:.58),err);if(!slot.lead)f.rot+=P.turn(f.rot,to)*Math.min(1,dt*5)}
   else f.rot+=P.turn(f.rot,to)*Math.min(1,dt*5);
   continue
  }
  if(d>start*.92||ai!=='charge'&&parted(f))go(to,v);else if(f.t<=0||d<4){f.rot=to;windUp()}else f.rot+=P.turn(f.rot,to)*dt*5
 }
 P.ui.bar(boss?boss.name||'':null,boss?boss.hp/boss.max:0);
 for(const s of P.shots){if(P.staticFight?.frozen(s.x,s.z))continue;s.t-=dt;const n=Math.max(1,Math.ceil(Math.hypot(s.vx,s.vz)*dt/.5)),at=s.y<2.2?1:s.y<3.7?2:s.y<5.2?4:0;// above head height nothing is in the way

  for(let i=0;i<n&&s.t>0;i++){s.x+=s.vx*dt/n;s.z+=s.vz*dt/n;const wall=!P.cave&&P.bulwark?.block(s.x,s.z,.3,s.y);if(wall)P.bulwark.absorb(wall);if(wall||P.plumbFight?.solid(s.x,s.z,.3)||(P.cave?P.cave.solid(s.x,s.z):vista.solid?.(s.x,s.z,.3,at))){s.t=0;P.sound('tap');vista.stage.burst(s.x,P.ground(s.x,s.z)+s.y,s.z,5,s.tint,5,4,.3)}}
  if(P.far(s.x,s.z)<s.r&&s.t>0){
   if(!s.evaded&&P.rollEvade?.()){s.evaded=true;s.t=0}
   else if(!s.evaded&&jumpHeight()<s.y-.4){s.t=0;P.hurt(s.d,'Shot down.',{air:1,projectile:s})}
   else if(!s.evaded){s.evaded=true;P.evade()}
  }
  if(!s.evaded&&P.swing>0&&P.far(s.x,s.z)<7&&s.t>0&&!s.big){s.t=0;P.sound('tap');vista.stage.burst(s.x,P.ground(s.x,s.z)+3,s.z,5,s.tint,5,4,.3)}}
 P.shots=P.shots.filter(s=>s.t>0);
 const cue=b?.name==='Petalwind'&&!jumpTime&&P.canJump()&&P.foes.some(f=>{
  if(f.kind!=='wasp'||f.group!=='step'||f.state!=='wind')return false;
  const dx=m.x-f.x,dz=m.z-f.z,along=dx*Math.sin(f.rot)+dz*Math.cos(f.rot);
  return along>=0&&along<33+radius(f)&&Math.abs(dx*Math.cos(f.rot)-dz*Math.sin(f.rot))<radius(f)
   &&(1-f.wind)*f.w+Math.max(0,along-radius(f))/runs.swoop[0]<.47
 });
 $('jump').classList.toggle('evade',cue);
 $('roll')?.classList.toggle('evade',cue);
 if(cue&&!P.save.shown.roll){P.save.shown.roll=1;P.ui.note('Roll as the blow comes, then strike as you rise.')}
 $('hit').classList.toggle('counter',!cue&&P.wait<=0&&P.foes.some(f=>opening(f)&&P.far(f.x,f.z)-f.size<12))
},draw(list){
 const mine=P.foes.length&&P.cutlassAim?.();
 // And one under the captain himself while it's a fight, so that you find him at a glance: blue is you, red is them, gold is your next cut.
 if(P.fighting?.()&&!P.ship?.aboard&&!P.air?.on&&P.save.hp>0){const m=P.me();list.push({id:'captain-ring',kind:'mark',x:m.x,z:m.z,size:2.5,tint:'#63c8ff',fill:1})}
 for(const f of P.foes){
  // A ring under everybody who means you harm, as full as the life left in them. Gold: your next cut goes there.
  if(!f.hidden&&!f.asleep&&!f.boss||f===mine)list.push({id:f.id+(f===mine?'gold':'ring'),kind:'mark',x:f.x,z:f.z,size:1.9+f.size*.9,tint:f===mine?'#ffd257':'#ff5a3c',fill:Math.max(.05,f.hp/f.max)});
  if(f.engine)continue;
  const g=Math.min(1,f.born*3),o={id:f.id,kind:f.k.man?'person':f.kind,x:f.x,z:f.z,rot:f.rot,size:f.size*g,tint:f.tint,tint2:f.tint2,eye:f.eye,look:f.look,move:f.move,attack:f.attack,open:f.open,wind:f.wind,hurt:f.hurt,swing:f.swing,hidden:f.hidden,disarmed:f.crownDrop>P.time,watchPose:P.watch?.cur?.whistle>0&&P.watch.cur.piper===f&&!(f.wind>0)&&!(f.swing>0)?'watch-whistle':undefined};
  if(f.lowstarLift>0)o.lift=f.lowstarLift;
  if(f.bulwarkLift>P.time){const u=(f.bulwarkLift-P.time)/(f.bulwarkSpan||.64);o.lift=(f.bulwarkHigh||4.8)*Math.sin(Math.PI*u)}
  if(f.kind==='cutter'||f.kind==='duelist'||f.fighting){o.cutlass=f.kind;o.fighting=f.fighting;o.bladeTime=P.time-(f.bladeAt??-Infinity)}
  if(f.recoil)o.recoil={time:P.time-f.recoil.at,side:f.recoil.side,fall:f.recoil.fall};
  list.push(o);
  const ai=f.attack||f.ai;
  if(f.wind>0&&ai!=='drain'&&(P.senses?.(2)??true)){
   const tint=f.wind>.6?'#ff3a24':'#ffb03a';
   if(runs[ai]||ai==='shoot'){
    const [speed,duration]=runs[ai]||[38,2.2];
    const n=ai==='shoot'&&f.boss?3:1;
    for(let i=0;i<n;i++)list.push({id:f.id+'c'+i,kind:'lane',x:f.x,z:f.z,rot:f.rot+(i-(n-1)/2)*.32,size:speed*duration,width:ai==='shoot'?2.6:radius(f),tint})
   }else{
    const r=ai==='slam'?slamR(f):ai==='burst'?12:blowR(f);
    list.push({id:f.id+'m',kind:'mark',x:f.x,z:f.z,size:r,fill:f.wind})
   }
  }
 }
 for(const s of P.shots)list.push({id:s.id,kind:s.kind,x:s.x,z:s.z,lift:s.y,tint:s.tint,tint2:'#fff',size:s.size||1})
}});
}
