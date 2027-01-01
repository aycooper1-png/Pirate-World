// Actual classic input, play clock, hit resolver and guard controller, with
// a headless port of scenery's blade sampler and fixed enemies. No WebGL here.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
(async()=>{
 const {AttackTimeline}=await import('./combat-timeline.js');
 const {ATTACKS,combatPose,combatBlade}=await import('./combat-pose.js');
 const {bladeContact}=await import('./combat-contact.js');
 const gradient={addColorStop(){}},canvas=new Proxy({}, {get:(o,k)=>k in o?o[k]:k.endsWith('Gradient')?()=>gradient:()=>{},set:(o,k,v)=>(o[k]=v,true)});
 global.document={createElement:()=>({getContext:()=>canvas}),getElementById:()=>null};
 global.Path2D=class{};
 for(const look of ['painted','real']){
 const {captain}=await import('./'+look+'-cast/players.js');
 const rig=captain().group;
 const island={},player={x:0,y:0},profile={hp:5},glow=[],sounds=[];
 let wall=false,deflects=0,rolls=0,paused=false,onLand=true,shots=0;
 const context=vm.createContext({window:{pirateCutlassClock:()=>Object.assign(new AttackTimeline(),{attacks:ATTACKS})},
  player,atlas:false,book:{open:false},dir:Math.PI/2,eyes:false,yaw:0,jumpHeight:()=>context.jumpTime,jumpTime:0,walking:false,
  islandAt:()=>onLand?island:null,vista:{solid:()=>false,stage:{burst(){},slash(){},bladeEcho(){}}},
  Math,Date,setTimeout(){throw Error('Cutlass used wall-clock hit timer')}});
 for(const path of ['play/core.js','play/foes.js','play/cutlass.js'])vm.runInContext(fs.readFileSync(path,'utf8'),context);
 const P=vm.runInContext('Play',context);
 P.on=true;P.parts=[];P.busy=()=>paused;P.sound=s=>sounds.push(s);P.ui={note:s=>glow.push(s),flash(){},stats(){},tick(){}};
 P.sea={fire:()=>{shots++}};
 P.rollReady=()=>true;P.rollStart=()=>{rolls++;P.cutlassCancel();return true};
 context.vista.cutlassSweep=(i,phase,flags)=>[-.13,-.065,0,.065,.13].map(f=>{
  rig.position.set(player.x,context.jumpTime,player.y);rig.rotation.set(0,P.attackAngle,0);rig.userData.tick(P.time,false,0,0);
  assert(combatPose(rig,i,ATTACKS[i].seconds*(phase+f),flags));return combatBlade(rig)
 });
 context.vista.walled=context.vista.blocked=(x,z)=>wall&&z>2&&z<3;context.vista.cutlassReaches=(m,f,edges)=>bladeContact(m,f,edges,(x,z)=>wall&&z>2&&z<3,()=>0,false);
 function advance(seconds){
  for(let n=Math.ceil(seconds/.01);n>0;n--) {P.time+=.01;P.wait=Math.max(0,P.wait-.01);P.cutlassAdvance(.01)}
 }
 function foe(kind='cutter',z=5.2){
  const f={kind,k:P.foeKinds[kind],id:kind,x:0,z,hp:20,max:20,rot:Math.PI,size:1,t:.3,wind:0,state:'rest',seen:0};
  P.foes=[f];return f
 }
 P.save.strands=20;
 const impacts=[];const wound=P.cutlassWound;
 P.cutlassWound=(f,index,echo)=>{const landed=wound(f,index,echo);if(landed)impacts.push(index);return landed};
 const cutter=foe();
 assert(P.strike());
 advance(.04);assert(P.cutlassPose());assert.equal(cutter.hp,20);
 advance(.075);assert(P.strike());
 advance(.18);assert(cutter.hp<20);
 // Stage the opposing fighter at the same reach for the second and third cut.
 for(let ker=1;ker<=2;ker++){
  while(P.cutlassPose()?.index!==ker)advance(.01);
  player.x=player.y=0;cutter.x=0;cutter.z=5.2;cutter.safe=0;cutter.open=0;
  advance(.115);
  if(ker===1)assert(P.strike());
  advance(ker===1?.14:.27);
 }
 assert.deepEqual(impacts,[0,1,2]);
 assert(cutter.recoil?.fall);
 advance(.4);assert(!P.cutlassPose());
 let f=foe('duelist');player.x=player.y=0;wall=true;
 assert(P.strike());advance(.65);assert.equal(f.hp,20);wall=false;
 P.cutlassBalance=100;assert(P.cutlassGuardDown());advance(.06);
 assert(P.cutlassGuardUp());assert.equal(rolls,1);
 P.cutlassBalance=100;assert(P.cutlassGuardDown());advance(.19);
 assert(P.cutlassGuard());P.safe=0;const hp=P.save.hp;
 assert.equal(P.hurt(1,'test',{from:f}),false);assert.equal(P.save.hp,hp);
 assert(f.open>=.68);deflects++;P.cutlassGuardUp();assert.equal(rolls,1);
 assert(P.cutlassGuardDown());advance(.38);
 assert.equal(P.hurt(1,'test',{from:f}),false);
 // A later blow, not the same collision repeated in one frame.
 advance(.18);P.cutlassBalance=1;assert(P.hurt(1,'test',{from:f}));
 assert(P.save.hp===hp-1&&!P.cutlassGuard());
 advance(.7);P.cutlassBalance=100;P.safe=0;f=foe();
 assert(P.strike());advance(.05);paused=true;advance(.3);paused=false;
 assert(!P.cutlassPose()&&f.hp===20);
 assert(deflects===1&&sounds.includes('counter')&&glow.includes('Guard broken'));
 P.cutlassBalance=100;player.x=player.y=0;f=foe();
 assert(P.cutlassPress());advance(.06);assert(P.cutlassRelease());
 assert.equal(P.cutlassPose().index,0);advance(.55);const light=20-f.hp;assert(light>0);
 P.cutlassBalance=100;player.x=player.y=0;f=foe('duelist',4.6);f.state='prowl';f.attack='guard';
 assert(P.cutlassPress());assert(!P.cutlassPress());advance(.38);
 assert.equal(P.cutlassProgress(),1);assert.equal(f.hp,20);assert.equal(P.cutlassBalance,100);
 assert(P.cutlassRelease());assert(!P.cutlassRelease());assert.equal(P.cutlassPose().index,4);assert.equal(P.cutlassBalance,76);
 assert.equal(P.pace(),0);
 advance(.15);assert.equal(f.hp,20);
 advance(.28);assert(20-f.hp>=2*light&&f.recoil?.fall,'heavy cut should break the front guard and drop the duelist');
 advance(.55);assert(!P.cutlassPose());assert.equal(impacts.at(-1),4);
 f=foe();P.cutlassBalance=23;
 assert(P.cutlassPress());advance(.38);assert(!P.cutlassRelease());assert.equal(P.cutlassBalance,23);assert.equal(f.hp,20);
 P.cutlassBalance=100;
 assert(P.cutlassPress());advance(.36);assert(!P.cutlassRelease(true));assert(!P.cutlassPose());
 assert(P.cutlassPress());advance(.36);assert(P.cutlassGuardDown());assert(!P.cutlassRelease());P.cutlassGuardUp(true);
 assert(P.cutlassPress());advance(.14);paused=true;advance(.31);paused=false;assert(!P.cutlassRelease());assert.equal(f.hp,20);
 assert(P.cutlassPress());advance(.14);onLand=false;advance(.02);
 assert(!P.cutlassRelease());assert.equal(shots,0);P.strike();assert.equal(shots,1);onLand=true;
 assert(P.cutlassPress());advance(.36);context.jumpTime=1.3;P.airMotion=()=>({phase:.2,remaining:.5});advance(.02);assert(!P.cutlassRelease(),'no drop cut on the way up');delete P.airMotion;context.jumpTime=0;context.jumpTime=1.3;
 assert(P.cutlassPress());advance(.05);assert(P.cutlassRelease());assert.equal(P.cutlassPose().index,3);
 console.log(look+': Three light contacts, held cut vs front guard, late tap, spending, canceled inputs, parry, roll, air and sea passed on the actual rigs and play clock.');
 }
})().catch(error=>{console.error(error);process.exitCode=1});
