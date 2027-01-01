// Both actual captain rigs, actual attack clock and blade-contact solver, isolated game state.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
(async()=>{
 const {AttackTimeline}=await import('./combat-timeline.js'),{ATTACKS,weaponAttacks,combatPose,combatBlades}=await import('./combat-pose.js'),{WEAPONS,weaponProfile}=await import('./weapon-data.js'),{bladeContact}=await import('./combat-contact.js');
 const gradient={addColorStop(){}},ctx=new Proxy({}, {get:(o,k)=>k in o?o[k]:k.endsWith('Gradient')?()=>gradient:()=>{},set:(o,k,v)=>(o[k]=v,true)});global.document={createElement:()=>({getContext:()=>ctx}),getElementById:()=>null};global.Path2D=class{};
 for(const look of ['painted','real']){
  const {captain}=await import('./'+look+'-cast/players.js'),rig=captain().group,island={},player={x:0,y:0};let onLand=true,wall=false,kept=0;
  const context=vm.createContext({window:{pirateCutlassClock:()=>new AttackTimeline(),pirateWeapons:{profiles:WEAPONS,profile:weaponProfile,attacks:weaponAttacks}},player,atlas:false,book:{open:false},dir:Math.PI/2,eyes:false,yaw:0,jumpHeight:()=>0,jumpTime:0,walking:false,islandAt:()=>onLand?island:null,vista:{solid:()=>false,stage:{burst(){},slash(){},bladeEcho(){}}},Math,Date,setTimeout(){throw Error('wall-clock attacks forbidden')}});
  for(const path of ['play/core.js','play/foes.js','play/cutlass.js'])vm.runInContext(fs.readFileSync(path,'utf8'),context);
  const P=vm.runInContext('Play',context);P.on=true;P.keep=()=>{kept++};P.parts=[];P.sound=()=>{};P.ui={note(){},flash(){},stats(){},tick(){}};P.sea={fire(){}};
  const sample=(i,phase,flags)=>{const w=flags.weapon||'cutlass',a=weaponAttacks(w)[i];const edges=[];for(const f of [-.13,-.065,0,.065,.13]){rig.position.set(player.x,0,player.y);rig.rotation.set(0,P.attackAngle,0);rig.userData.tick(P.time,false,0,0);assert(combatPose(rig,i,a.seconds*Math.max(0,Math.min(1,phase+f)),flags));edges.push(...combatBlades(rig,w))}return edges.sort((a,b)=>a.side.localeCompare(b.side))};
  context.vista.cutlassSweep=sample;context.vista.walled=context.vista.blocked=(x,z)=>wall&&z>2&&z<3;context.vista.cutlassReaches=(m,f,edges)=>bladeContact(m,f,edges,(x,z)=>wall&&z>2&&z<3,()=>0,false);
  const advance=s=>{for(let i=0;i<Math.ceil(s/.005);i++){P.time+=.005;P.wait=Math.max(0,P.wait-.005);P.cutlassAdvance(.005)}};
  const reset=()=>{P.foes=[];P.cutlassCancel();P.wait=0;P.cutlassBalance=100;player.x=player.y=0;context.dir=Math.PI/2;P.attackAngle=0};
  const foe=(dist=5.2)=>{const f={kind:'duelist',k:P.foeKinds.duelist,id:'f',x:0,z:dist,hp:60,max:60,rot:Math.PI,size:1,t:.3,wind:0,state:'rest'};P.foes=[f];return f};
  assert.equal(P.weaponId(),'cutlass');P.save.coins=200;assert(!P.buyWeapon('twins',false));assert(P.buyWeapon('twins',true));assert.equal(P.save.coins,145);assert(!P.buyWeapon('twins',true));assert(P.buyWeapon('greatblade',true));assert.equal(P.save.coins,35);assert(P.equipWeapon('twins'));assert(kept>=3);let save=JSON.stringify(P.save);P.save=JSON.parse(save);assert.equal(P.weaponId(),'twins');P.save.weapon='unowned';assert.equal(P.weaponId(),'cutlass');P.save.weapon='twins';
  assert(!P.equipWeapon('__proto__'));onLand=false;assert(!P.equipWeapon('greatblade'));onLand=true;
  const results={};
  for(const id of Object.keys(WEAPONS)){
   reset();assert(P.equipWeapon(id));const cfg=WEAPONS[id];let f=foe();assert(!P.equipWeapon(id==='twins'?'greatblade':'twins'),'combat inventory cannot be changed');assert(P.cutlassStrike(false));assert.equal(P.cutlassPose().weapon,id);assert.equal(P.cutlassBalance,100-cfg.cost[0]);advance(cfg.seconds[0]*cfg.impact[0]-.015);assert.equal(f.hp,60,'no early contact');advance(.03);const light=60-f.hp;assert(light>0,look+' '+id+' actual first cut contact');advance(cfg.seconds[0]+.15);assert(!P.cutlassPose());
   reset();f=foe(4.6);f.state='prowl';f.attack='guard';assert(P.cutlassPress());advance(cfg.heavyAt+.05);assert(P.cutlassRelease());assert.equal(P.cutlassPose().index,4);assert.equal(P.cutlassBalance,100-cfg.cost[4]);advance(cfg.seconds[4]*cfg.impact[4]-.02);assert.equal(f.hp,60);advance(.04);const heavy=60-f.hp;assert(heavy>light,look+' '+id+' heavy contact');advance(cfg.seconds[4]);assert(!P.cutlassPose());
   reset();f=foe();wall=true;assert(P.cutlassStrike(false));advance(cfg.seconds[0]+.08);assert.equal(f.hp,60);wall=false;
   reset();f=foe();assert(P.cutlassStrike(false));P.cutlassCancel();advance(2);assert.equal(f.hp,60);
   const s=sample(4,cfg.impact[4],{weapon:id,chainIn:true});assert.equal(s.length,id==='twins'?10:5);assert(s.every(e=>[e.base,e.tip].every(v=>[v.x,v.y,v.z].every(Number.isFinite))));
   const extent=Math.max(...s.map(e=>Math.hypot(e.tip.x,e.tip.z)));results[id]={light,heavy,extent,contact:cfg.seconds[0]*cfg.impact[0]};
   assert(light<=cfg.damage[0]*1.5+.02,'one target cannot receive a double hit from two simultaneous edges');
  }
  assert(results.greatblade.extent>results.cutlass.extent+.5);assert(results.twins.contact<results.cutlass.contact&&results.cutlass.contact<results.greatblade.contact);assert(results.greatblade.heavy>results.cutlass.heavy&&results.cutlass.heavy>results.twins.heavy);
  assert.equal(P.fightingStyles.wrecker.id,'reckless');assert.equal(P.fightingStyles.guard.id,'sentinel');assert.equal(P.fightingStyles.brute.id,'weight');
  console.log(look,JSON.stringify(results),'purchase, equip, old saves, cost, contact, guard, wall, cancellation and three fighting styles passed');
 }
})().catch(e=>{console.error(e);process.exitCode=1});
