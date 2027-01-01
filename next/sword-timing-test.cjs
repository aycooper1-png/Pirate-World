// Actual game cutlass/foe/core code, production weapon data and clock.
// BASELINE=/path/to/179/next node sword-timing-test.cjs compares the same host.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
(async()=>{
 const {AttackTimeline,INPUT_TIMING}=await import('./combat-timeline.js'),{ATTACKS,weaponAttacks}=await import('./combat-pose.js'),{WEAPONS,weaponProfile}=await import('./weapon-data.js');
 const here=__dirname,base=process.env.BASELINE,norm=x=>Math.round(x*1000)/1000;
 let checks=0;function ok(x,label){assert.ok(x,label);checks++}
 function host(dir,id,dt){
  const clock=new AttackTimeline(),island={},player={x:0,y:0},sounds=[],contacts=[];
  const ctx=vm.createContext({window:{pirateCutlassClock:()=>clock,pirateWeapons:{profiles:WEAPONS,profile:weaponProfile,attacks:weaponAttacks}},player,atlas:false,book:{open:false},dir:Math.PI/2,eyes:false,yaw:0,jumpHeight:()=>0,jumpTime:0,walking:false,islandAt:()=>island,vista:{solid:()=>false,blocked:()=>false,cutlassSweep:()=>[],stage:{burst(){},slash(){}}},Math,Date,setTimeout(){throw Error('wall clock used')}});
  for(const f of ['play/core.js','play/foes.js','play/cutlass.js'])vm.runInContext(fs.readFileSync(path.join(dir,f),'utf8'),ctx);
  const P=vm.runInContext('Play',ctx);P.on=true;P.save.weapons=[id];P.save.weapon=id;P.parts=[];P.sound=s=>sounds.push(s);P.ui={note(){},flash(){},stats(){},tick(){}};P.time=0;P.cutlassBalance=100;P.save.gear.blade=0;P.keep=()=>{};
  const wound=P.cutlassWound;P.cutlassWound=(f,index,echo,weapon)=>{const d=P.far(f.x,f.z),x=f.x,z=f.z,hit=wound(f,index,echo,weapon);if(hit)contacts.push({at:P.time,index,d,push:Math.hypot(f.x-x,f.z-z)});return hit};
  const advance=(steps=1)=>{for(let i=0;i<steps;i++){P.time+=dt;P.wait=Math.max(0,P.wait-dt);P.cutlassAdvance(dt)}};
  const foe=d=>{const f={kind:'duelist',k:P.foeKinds.duelist,id:'f',x:0,z:d,hp:90,max:90,rot:Math.PI,size:1,t:.3,wind:0,state:'rest'};P.foes=[f];return f};
  return {P,clock,player,ctx,advance,foe,sounds,contacts}
 }
 function measure(dir,id,dt){
  let h=host(dir,id,dt),cfg=WEAPONS[id],{P,clock,contacts,advance,foe}=h;foe(5.2);
  P.cutlassPress();const immediate=P.cutlassPose()?.index===0;P.cutlassRelease();let n=0;while(clock.active&&n++<2000)advance();
  const full=P.time,first=contacts[0]?.at;
  h=host(dir,id,dt);({P,clock,contacts,advance,foe}=h);foe(5.2);P.cutlassPress();
  const hold=(Math.min(.165,cfg.seconds[0]*cfg.impact[0]-.012)+cfg.heavyAt)/2;
  advance(Math.ceil(hold/dt));const release=P.time;P.cutlassRelease();const releasePhase=P.cutlassPose()?.phase;for(let i=0;i<Math.ceil(2/dt);i++)advance();
  const shortHold={after:norm(contacts[0]?.at-release),phase:norm(releasePhase),hits:contacts.length,index:contacts[0]?.index,swingSounds:h.sounds.filter(s=>s==='swing').length};
  h=host(dir,id,dt);({P,clock,contacts,advance,foe}=h);const distance={cutlass:15,twins:12,greatblade:20}[id];foe(distance);P.cutlassPress();P.cutlassRelease();n=0;let movement=null;while(clock.active&&n++<2000){advance();if(movement===null&&Math.hypot(h.player.x,h.player.y)>1e-7)movement=P.time}const lunge={start:distance,end:norm(contacts[0]?.d),travel:norm(Math.hypot(h.player.x,h.player.y)),hits:contacts.length,firstStep:norm(movement)};
  const push=[];for(const i of [0,2,4]){h=host(dir,id,dt);const f=h.foe(5.2);h.P.cutlassWound(f,i,false,id);push.push(norm(Math.hypot(f.x,f.z-5.2)))}
  return {id,dt:norm(dt),immediate,first:norm(first),full:norm(full),extra:norm(full-cfg.seconds[0]),shortHold,lunge,push}
 }
 for(const id of Object.keys(WEAPONS))for(const dt of [.005,1/60,1/30,.05]){
  const a=measure(here,id,dt),b=base?measure(base,id,dt):null;console.log(JSON.stringify({before:b,after:a}));
  // The held-light conversion/cancel must not create extra hits.
  ok(a.immediate&&a.shortHold.hits===1&&a.shortHold.index===0&&a.lunge.hits===1&&a.lunge.firstStep<=dt+.001,id+' immediate and single hits');
  if(!process.env.MEASURE_ONLY){
   ok(a.full-WEAPONS[id].seconds[0]<=.036+dt+.002,id+' pause bounded by .036 + one render tick');
   ok(a.shortHold.phase>0&&a.shortHold.after<=WEAPONS[id].seconds[0]*WEAPONS[id].impact[0]-.06+dt+.002,id+' short hold resumes');
   ok(a.lunge.end>=(id==='greatblade'?6.7:id==='twins'?4.6:5.3),id+' standoff');
   if(b)ok(a.shortHold.after<b.shortHold.after,id+' resume improved');
  }
 }
 for(const id of Object.keys(WEAPONS)){
  const h=host(here,id,1/30),f=h.foe(14);h.P.focus={lock:f};h.P.foes.push({...f,id:'blocker',x:0,z:6});
  h.P.cutlassStrike(false);h.advance(100);ok(h.player.y<=3.76,'does not dive through nearer body '+id);
  const k=host(here,id,1/30),target=k.foe(14);k.P.focus={lock:target};k.P.cutlassStrike(false);
  for(let i=0;i<30;i++){target.z+=1.4;k.advance()}
  ok(Math.hypot(k.player.x,k.player.y)<=Math.min(20,WEAPONS[id].reach+7)+.01,'moving target lunge cap '+id)
 }
 // Regression: Hagan's installed wrapper must forward the short-hold
 // resume arguments even on an ordinary island outside his arena.
 const wrapper=fs.readFileSync(path.join(here,'play/hagan-fight.js'),'utf8').split('const normalStrike=P.cutlassStrike,normalBlock=P.cutlassBlock;')[1].split('if(normalBlock)')[0];
 const passed=[],mock={cutlassStrike:(...args)=>{passed.push(args);return true}};
 new Function('P','H','const normalStrike=P.cutlassStrike;'+wrapper)(mock,{metalHot:()=>false});
 ok(mock.cutlassStrike(false,false,.16,2.3)&&JSON.stringify(passed)==='[[false,false,0.16,2.3]]','Hagan forwards sword resume and lunge');
 console.log(checks+' sword timing and range assertions');
})().catch(e=>{console.error(e);process.exit(1)});
