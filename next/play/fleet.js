'use strict';
// Neutral ships: optional moving encounters, physical alongside approach, walkable deck and return.
// Existing quest boarding and own-deck logic remain unchanged.
{
const P=Play,L=globalThis.pirateFleetLayout,S=P.ship;if(L&&S){
 const F=P.fleet={target:null,active:null};
 const visitLabel=kind=>kind==='needlefin'?'Board the fishing boat':kind==='crownhold'?'Hail the flagship':kind==='patchwake'?'Board the salvage hulk':kind==='hearthbell'?'Board the trader':'Hail the Marine cutter';
 const visitGoal=kind=>kind==='needlefin'?'Explore the fishing deck and cuddy':kind==='crownhold'?'Report to the watch officer':kind==='patchwake'?'Find the salvage captain; return by the rope bridge':kind==='hearthbell'?'Find the trader; return by the gangway':'Hail the officer; return by the ladder';let triedRestore=false,serial=0,hook=0,bump=0,prompted=false;
 // Art opts in only when the same continuous plan is actually rendered. Until then the old scenes remain playable.
 const interiorFor=id=>vista.stage.supportsVisitorInterior?.(id)?globalThis.pirateVisitorInteriors?.visitorInterior(id):null;
 const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),valid=(id)=>L.vesselProfile(id),wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
 const safeSea=()=>!P.land()&&!P.sea.danger()&&!P.tale.current?.step?.sea&&!P.ship.trip&&!P.ship.deck&&!P.knockFlight&&!P.knockPerch;
 const atWheel=()=>P.ship.aboard&&safeSea()&&!P.helm?.anchor;
 function clear(){F.target=null;hook=0;prompted=false}
 F.launch=(kind,x,z,angle=Math.PI/2-S.course)=>{
  const profile=valid(kind);if(!P.on||!profile||F.target||F.active||!atWheel()||!Number.isFinite(x)||!Number.isFinite(z)||islandAt(x,z))return false;
  F.target={id:'visit-'+(++serial),kind,x,z,angle:wrap(angle),speed:profile.drift,life:155,ready:false};hook=0;prompted=false;
  P.ui.note(kind==='needlefin'?'A small green-sheer fishing boat. Match her course and draw alongside.':kind==='crownhold'?'A towering Marine flagship. Match her course and await the watch officer.':kind==='patchwake'?'A patched hull, one mast broken. Draw alongside to speak with the salvors.':kind==='hearthbell'?'A broad merchant sail. Draw alongside to trade on deck.':'A Blue Cant patrol. Match its speed and hail her if you want to go aboard.',4000);return true
 };
 function snapshot(){const a=F.active,c=P.cave;if(!a||!c?.plan?.visitor)return;P.save.pos={x:a.from.x,y:a.from.y};P.save.fleetVisit={kind:a.kind,id:a.id,from:{...a.from},course:a.course,x:c.x,z:c.z,spoken:!!a.spoken,layoutVersion:c.plan.layoutVersion,level:c.interior?c.level:c.plan.visitorHold?'hold':c.plan.visitorCommand?'command':'deck',...(c.interior?{boardedOnce:!!a.boardedOnce}:{})}}
 function open(a,restored=false){const p=valid(a.kind),interior=interiorFor(a.kind),plan=interior?interior.plan():a.level==='hold'?L.visitorHold(a.kind):a.level==='command'?L.visitorCommand(a.kind):L.visitPlan(a.kind);if(!p||!plan)return false;
  const b={id:0,name:p.name,sites:[],x:a.from.x,y:a.from.y,w:1,h:1};
  // Reset only neutral local navigation; the player's real vessel and voyage stay at the saved water position.
  player.x=a.from.x;player.y=a.from.y;S.x=player.x;S.y=player.y;S.aboard=true;S.deck=null;S.course=a.course;S.speed=S.heel=0;P.helm?.release();P.save.ownDeck=null;
  P.sea.clear();P.enterCave(b,{name:p.name+(plan.visitorHold?' · below deck':plan.visitorCommand?' · command stern':' · on deck'),theme:'hold',plan});yaw=Math.PI;dir=Math.PI/2;pitch=.44;
  F.active=a;
  if(interior){const c=P.cave;const q=restored?interior.restore(a):interior.entry();Object.assign(c,q,{interior});c.solid=(x,z)=>!interior.stateAt(c.level,x,z);a.boardedOnce=!!a.boardedOnce||restored&&(a.layoutVersion!==interior.VERSION||q.level!=='quay');a.level=c.level}
  else{a.level=plan.visitorHold?'hold':plan.visitorCommand?'command':'deck';if(restored&&(plan.layoutVersion==null||a.layoutVersion===plan.layoutVersion)&&!L.deckBlocked(plan,a.x,a.z)){P.cave.x=a.x;P.cave.z=a.z}}
  P.goal={text:visitGoal(a.kind)};
  snapshot();P.keep();return true
 }
 // Straight aboard, for the ship that lies at the test island's dock.
 F.visit=(kind,from)=>valid(kind)&&!F.active&&open({id:'dock',kind,from:{...from},course:0,spoken:false});
 F.enter=()=>{const t=F.target;if(!t||!t.ready||!atWheel()||F.active||P.busy())return false;
  const q=L.alongside({x:player.x,z:player.y,course:S.course,speed:S.speed},{...t});if(!q.ready||hook<.70)return false;
  const a={id:t.id,kind:t.kind,from:{x:player.x,y:player.y},course:S.course,spoken:false};clear();P.ui.meter(null);S.speed=0;P.helm?.release();P.save.pos={...a.from};P.keep();P.sound('tap');P.fade(()=>open(a),['The two ships run side by side. The crew throw across the boarding line.']);return true
 };
 F.leave=()=>{const a=F.active,c=P.cave;if(!a||!c?.plan?.visitor||(c.plan.visitorHold||c.plan.visitorCommand)||(c.interior?!c.interior.exit(c):distance(P.me(),c.plan.exit)>3.0)||P.busy())return false;
  P.fade(()=>{P.leaveCave();F.active=null;P.save.fleetVisit=null;player.x=a.from.x;player.y=a.from.y;S.x=player.x;S.y=player.y;S.aboard=true;S.deck=null;S.course=a.course;S.speed=0;P.helm?.release();P.goal=null;P.keep();P.ui.stats();P.ui.note('Back aboard your own ship.',1700)});return true
 };
 F.goBelow=()=>{const a=F.active,c=P.cave;if(!a||!c?.plan?.visitor||c.interior||(c.plan.visitorHold||c.plan.visitorCommand)||distance(P.me(),c.plan.hatch)>3.5||P.busy())return false;P.fade(()=>{P.leaveCave();a.level='hold';open(a)});return true};
 F.goDeck=()=>{const a=F.active,c=P.cave;if(!a||!c?.plan?.visitorHold||distance(P.me(),c.plan.exit)>3||P.busy())return false;P.fade(()=>{P.leaveCave();a.level='deck';open(a);const q=P.cave.plan.hatchStand;P.cave.x=q.x;P.cave.z=q.z;snapshot();P.keep()});return true};
 F.goCommand=()=>{const a=F.active,c=P.cave;if(a?.kind!=='crownhold'||!c?.plan?.commandStair||c.plan.visitorHold||c.plan.visitorCommand||distance(P.me(),c.plan.commandStair)>3.8||P.busy())return false;P.fade(()=>{P.leaveCave();a.level='command';open(a)});return true};
 F.goMain=()=>{const a=F.active,c=P.cave;if(a?.kind!=='crownhold'||!c?.plan?.visitorCommand||distance(P.me(),c.plan.exit)>3||P.busy())return false;P.fade(()=>{P.leaveCave();a.level='deck';open(a);const q=P.cave.plan.commandStand;P.cave.x=q.x;P.cave.z=q.z;snapshot();P.keep()});return true};
 function speak(o){const a=F.active;if(!a||!P.cave?.plan?.visitor)return;
  if(o.id==='merchant'){
   const full=P.save.hull>=P.hullMax();P.ui.say(o,[a.spoken?'The tide is still in our favor. Need anything?':'“Welcome on my deck. I sell honest rope and keep good caulking.”'],null,[{say:'Mend my hull · 8 coins',off:full||P.save.coins<8,then:()=>{if(P.save.coins<8||P.save.hull>=P.hullMax())return;P.coins(-8);P.save.hull=P.hullMax();a.spoken=true;snapshot();P.keep();P.ui.stats();P.ui.note('The hull is sound again.',2300)}},{say:'Any news?',then:()=>{const r=P.sea.rumour();a.spoken=true;snapshot();P.keep();P.ui.say(o,[r?'“I heard about '+r[0].name+', '+P.sea.bearing(r[0])+'. '+r[1]+'”':'“Keep a weather eye on the pale water. The coast has changed.”'])}},{say:'Fair winds'}]);
  }else if(o.id==='flagofficer'){
   const f=P.save.flags;
   if(f.crownholdPaid){P.ui.say(o,['“The convoy manifest is filed. No further inspection needed today.”']);return}
   if(f.crownholdTally){P.ui.say(o,['“The counted stores? Take your tally up the quarterdeck stairs to Commodore Hale.”']);return}
   P.ui.say(o,[P.save.side==='marine'?'“Recruit, take a count of the sealed stores in the gun deck and give it to the Commodore on the raised stern.”':'“Parley holds, captain. If you want a visitor’s commission, count the sealed stores below and report to our Commodore.”'],null,[{say:'Accept the convoy tally',then:()=>{f.crownholdOrder=1;a.spoken=true;snapshot();P.keep();P.ui.note('Check the tally station on the gun deck.',2200)}},{say:'No commission today'}]);
  }else if(o.id==='gunner'){
   P.ui.say(o,['“Five guns to a side above, more below. Stay between the carriages; the deck hatch is forward.”']);
  }else if(o.id==='admiral'){
   const f=P.save.flags;
   if(f.crownholdPaid){P.ui.say(o,['“Your count still stands. Safe passage, captain.”']);return}
   if(!f.crownholdTally){P.ui.say(o,['“The watch lieutenant will give you the terms. Bring the sealed-store tally from the gun deck.”']);return}
   P.ui.say(o,['“All present and sealed, then? Good. The convoy can sail on.”'],null,[{say:'Submit the stores tally',then:()=>{if(!f.crownholdTally||f.crownholdPaid)return;f.crownholdPaid=1;P.coins(10);snapshot();P.keep();P.ui.note('Convoy commission · +10 coins.',2200)}},{say:'Later'}]);
  }else if(o.id==='salvor'){
   const flags=P.save.flags;
   if(flags.patchwakePaid){P.ui.say(o,['“The recovered cargo is safely accounted for. We owe you one, though not a second payment.”']);return}
   if(flags.patchwakeSalvage){P.ui.say(o,['“You found the lashing with the blue knot? Good. No more cargo for the sea.”'],null,[{say:'Hand over the salvage tally',then:()=>{
    if(flags.patchwakePaid||!flags.patchwakeSalvage)return;flags.patchwakePaid=1;P.coins(12);a.spoken=true;snapshot();P.keep();P.ui.note('Salvage share · +12 coins.',2200)
   }},{say:'Later'}]);return}
   P.ui.say(o,[flags.patchwakeOrder?'“The loose lashing waits in the winch bay below.”':'“We took this mast off a merchant wreck. Some call it theft; it would be at the bottom otherwise. A crate is still sliding in the hold. Can you secure its lashing?”'],null,[{say:'I will secure the cargo',then:()=>{flags.patchwakeOrder=1;a.spoken=true;snapshot();P.keep();P.ui.note('Find the loose cargo lashing in the winch bay.',2200)}},{say:'Not this time'}]);
  }else if(o.id==='rigger'){
   P.ui.say(o,['“A snapped mast is a lighter ship, if you can keep the rest of her afloat. Walk round the fallen yard; not over it.”']);
  }else if(o.id==='inspector'){
   const marine=P.save.side==='marine',wanted=!!P.save.bounty&&P.save.side==='pirate';P.ui.say(o,[marine?'“Good to see a uniform on the water. Our watch is quiet.”':wanted?'“I recognize that face. No fighting on this deck during a parley. You can depart safely.”':'“Your own flag is your business. Show your papers, and we will keep our wake out of yours.”'],null,[{say:'Show papers',then:()=>{a.spoken=true;snapshot();P.keep();P.ui.say(o,[marine?'“The seal is in order. Report what you have seen at Breakwater.”':'“These will do. We have no reason to detain a guest under the parley.”'])}},{say:'Ask about the base',then:()=>{a.spoken=true;snapshot();P.keep();P.ui.say(o,['“Breakwater Station is at Lark Quay. Commander Fenwick holds the harbor.”'])}},{say:'Return to my ship'}]);
  }else P.ui.say(o,[o.id==='bosun'?'“The commander keeps this deck tidy. Never mind the powder barrels.”':'“Keep to the cargo aisle. The scales are moody, and I tied them down twice.”']);
 }
 P.parts.push({tick(dt){
  if(!P.on)return;
  if(!triedRestore){triedRestore=true;const a=P.save.fleetVisit;if(a&&valid(a.kind)&&a.from&&[a.from.x,a.from.y,a.course].every(Number.isFinite)&&!islandAt(a.from.x,a.from.y)&&Math.hypot(player.x-a.from.x,player.y-a.from.y)<4&&!P.falling&&!P.cave){open({...a},true);return}else if(a)P.save.fleetVisit=null}
  if(F.active){if(!P.cave?.plan?.visitor){F.active=null;P.save.fleetVisit=null;return}const a=F.active,c=P.cave,p=L.vesselProfile(a.kind),m=P.me();snapshot();P.goal={text:a.kind==='needlefin'?'Explore the fishing deck and cuddy':a.kind==='crownhold'?(P.save.flags.crownholdPaid?'Inspect the flagship · return by the ladder':P.save.flags.crownholdTally?'Report at the raised command stern':P.save.flags.crownholdOrder?'Inspect the stores below deck':'Speak with the watch officer'):a.kind==='patchwake'?'Speak to Sabine or secure cargo below':a.kind==='hearthbell'?'Trade or visit the hold':'Visit the officer or armoury'};
   if(c.interior){
    if(a.kind==='needlefin')P.goal={text:c.level==='hold'?'Climb back up the steps':'Look round the fishing boat · walk back over the plank'};
    if(a.kind==='bluecant')P.goal={text:c.level==='hold'?'Look round below · the stair leads up again':'Speak with the officer · the stair leads to the armoury'};
    if(a.kind==='hearthbell'){P.goal={text:c.level==='hold'?'Look round below · the stair leads up again':'Trade with Bettine · the wide stair leads below'};
     // Her hearth is always lit. Stand by it and it does you good; nothing to press.
     if(c.level==='hold'&&Math.hypot(c.x-27,c.z-13.2)<4.2&&P.save.hp>0&&P.save.hp<P.hearts()){a.warm=(a.warm||0)+dt;if(a.warm>1.4){a.warm=0;if(!a.warmed){a.warmed=true;P.ui.note('The hearth warms you.',1600)}P.heal(.5)}}}
    if(c.level!=='quay')a.boardedOnce=true;
    c.name=p.name+' · '+c.interior.roomAt(c);
    if(c.interior.exit(c)&&a.boardedOnce&&!P.busy()){F.leave();return}
    if(c.level==='hold'&&a.kind==='crownhold'){
     const count=P.save.flags.crownholdOrder&&!P.save.flags.crownholdTally;P.goal={text:count?'Count the sealed stores on the gun deck':'Explore the gun deck · return by the stairs'};
     if(count&&distance(m,c.interior.cargo)<3.8)P.near={d:-2,label:'Count the sealed stores',fn:()=>{
      if(!P.save.flags.crownholdOrder||P.save.flags.crownholdTally||P.cave?.level!=='hold')return;
      P.save.flags.crownholdTally=1;snapshot();P.keep();P.sound('tap');P.ui.note('Stores counted. Deliver the tally to Commodore Hale.',2200)
     }};
    }else if(c.level==='hold'&&a.kind==='patchwake'){
     P.goal={text:P.save.flags.patchwakeOrder&&!P.save.flags.patchwakeSalvage?'Secure the loose lashing in the winch bay':'Explore the salvage hold · return by the stairs'};
     if(P.save.flags.patchwakeOrder&&!P.save.flags.patchwakeSalvage&&distance(m,c.interior.cargo)<3.8)P.near={d:-2,label:'Secure the cargo lashing',fn:()=>{
      if(P.save.flags.patchwakeSalvage||!P.save.flags.patchwakeOrder||P.cave?.level!=='hold')return;
      P.save.flags.patchwakeSalvage=1;snapshot();P.keep();P.sound('tap');P.ui.note('Cargo secured. Tell Captain Sabine.',1900)
     }};
    }else if(c.level==='deck'||c.level==='command')for(const o of c.plan.people)if((o.level||'deck')===c.level&&distance(m,o)<4.2){P.near={d:-2,label:'Talk to '+o.name,fn:()=>speak(o)};break}
    return
   }
   if(c.plan.visitorHold){const room=c.plan.lowCuddy?c.plan.rooms.reduce((best,r)=>Math.abs(m.z-r.z)<Math.abs(m.z-best.z)?r:best):c.plan.rooms[Math.min(2,m.z<3*c.plan.cell?0:m.z<6*c.plan.cell?1:2)];c.name=p.name+' · '+room.name;P.goal={text:a.kind==='crownhold'&&!P.save.flags.crownholdTally&&P.save.flags.crownholdOrder?'Inspect the sealed stores':'Explore below · return by the ladder'};if(distance(m,c.plan.exit)<3)P.near={d:-3,label:'Climb back to deck',fn:F.goDeck};
    else if(a.kind==='crownhold'&&P.save.flags.crownholdOrder&&!P.save.flags.crownholdTally&&distance(m,c.plan.rooms[1])<3.8)P.near={d:-2,label:'Count the sealed stores',fn:()=>{if(!P.save.flags.crownholdOrder||P.save.flags.crownholdTally)return;P.save.flags.crownholdTally=1;snapshot();P.keep();P.sound('tap');P.ui.note('Stores counted. Deliver the tally to Commodore Hale.',2200)}};
    else if(a.kind==='patchwake'&&P.save.flags.patchwakeOrder&&!P.save.flags.patchwakeSalvage&&distance(m,c.plan.rooms[1])<3.8)P.near={d:-2,label:'Secure the cargo lashing',fn:()=>{
     if(P.save.flags.patchwakeSalvage||!P.save.flags.patchwakeOrder)return;
     P.save.flags.patchwakeSalvage=1;snapshot();P.keep();P.sound('tap');P.ui.note('Cargo secured. Tell Captain Sabine.',1900)
    }};
    return}
   if(c.plan.visitorCommand){if(distance(m,c.plan.exit)<3)P.near={d:-3,label:'Descend to main deck',fn:F.goMain};else for(const o of c.plan.people)if(distance(m,o)<4.2){P.near={d:-2,label:'Talk to '+o.name,fn:()=>speak(o)};break}return}
   if(distance(m,c.plan.exit)<3.0)P.near={d:-3,label:'Return to your ship',fn:F.leave};
   else if(c.plan.commandStair&&distance(m,c.plan.commandStair)<3.8)P.near={d:-3,label:'Climb to command stern',fn:F.goCommand};
   else if(distance(m,c.plan.hatch)<3.5)P.near={d:-3,label:'Go below deck',fn:F.goBelow};
   else for(const o of c.plan.people)if(distance(m,o)<4.2){P.near={d:-2,label:'Talk to '+o.name,fn:()=>speak(o)};break}
   return;
  }
  if(P.cave||P.land()||P.tale.current?.step?.sea){clear();return}
  const t=F.target;if(!t)return;t.life-=dt;const m=P.me();if(t.life<0||distance(m,t)>1100){clear();return}
  // Neutral vessel runs a meaningful, consistent course and avoids shallows; speed is the profile's real relative target.
  let ux=Math.sin(t.angle),uz=Math.cos(t.angle);if(islandAt(t.x+ux*75,t.z+uz*75)){t.angle+=dt*.9;ux=Math.sin(t.angle);uz=Math.cos(t.angle)}
  const x=t.x+ux*t.speed*dt,z=t.z+uz*t.speed*dt;if(!islandAt(x,z)){t.x=x;t.z=z}
  const q=L.alongside({x:m.x,z:m.z,course:S.course,speed:S.speed},t);bump=Math.max(0,bump-dt);
  if(q.overlap&&S.aboard){const side=q.signed<0?-1:1,k=side*((q.gap||16)+1-q.wide);P.shove(q.uz*k,-q.ux*k);S.speed*=.85;if(!bump){P.sound('crack');P.shake=.32;P.ui.note('Give the hull room. Draw alongside, not through her.',1400);bump=1.2}}
  const ok=atWheel()&&q.ready;hook=Math.max(0,Math.min(.9,hook+dt*(ok?1:-1.6)));t.ready=ok&&hook>=.7;
  if(t.ready){P.near={d:-3,label:visitLabel(t.kind),fn:F.enter};if(!prompted){P.ui.note('Side by side. Tap to take the boarding line.',1500);prompted=true}}
  else if(distance(m,t)<90&&atWheel()&&!prompted){P.ui.note(q.angle>.62?'Turn with her.':Math.abs(q.fore)>(valid(t.kind)?.alongsideFore||32)?'Draw level with her.':q.wide<(q.gap||16)+2?'A little room between hulls.':S.speed>t.speed+38?'Slow down and match her speed.':'Match speed beside her.',900);prompted=true}
 },draw(list,t){
  if(F.active&&P.cave?.plan?.visitor){const m=P.me();for(const o of P.cave.plan.people)list.push({id:'fleet-'+o.id,kind:'person',x:o.x,z:o.z,...(o.y?{y:o.y}:{}),look:{seed:o.seed,coat:o.marine?'#e8e8df':F.active.kind==='patchwake'?'#875744':'#ae8e63',hair:o.marine?'#343d4a':'#4c372e',marine:!!o.marine,marineRank:o.marine?2:0,home:{id:3,culture:'colonial',tradition:'',biome:''}},rot:Math.atan2(m.x-o.x,m.z-o.z),size:1,talk:P.speaker===o.name});return}
  if(F.target&&!P.cave){const v=F.target;if(P.far(v.x,v.z)<900)list.push({id:v.id,kind:'ship',tint:v.kind,x:v.x,z:v.z,y:0,rot:v.angle,size:valid(v.kind)?.actorScale||1.8,move:1})}
 }});
 // Save without needing core/lifecycle code changes. The actual local coordinates are mirrored every tick.
}}
