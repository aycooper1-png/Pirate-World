// Actual core, foe, cutlass and roll handlers with production timeline in a
// deterministic host; no renderer, real phone or physical device claim.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
const {AttackTimeline}=await import('./combat-timeline.js'),{weaponAttacks}=await import('./combat-pose.js'),{WEAPONS,weaponProfile}=await import('./weapon-data.js');
const base=process.env.BASELINE,here=__dirname;
let checks=0;function ok(v,label){assert.ok(v,label);checks++}
function host(dir,id='cutlass',dt=.005){
 const player={x:0,y:0},island={},clock=new AttackTimeline(),sounds=[],notes=[];
 const ctx=vm.createContext({player,window:{pirateCutlassClock:()=>clock,pirateWeapons:{profiles:WEAPONS,profile:weaponProfile,attacks:weaponAttacks}},atlas:false,book:{open:false},dir:Math.PI/2,yaw:0,eyes:false,walking:false,groundSpeed:0,dirty:false,jumpTime:0,jumpHeight:()=>0,islandAt:()=>island,vista:{solid:()=>false,blocked:()=>false,cutlassSweep:()=>[],stage:{burst(){},slash(){}}},Math,Date,setTimeout(){throw Error('wall clock used')}});
 for(const p of ['play/core.js','play/foes.js','play/roll.js','play/cutlass.js'])vm.runInContext(fs.readFileSync(path.join(dir,p),'utf8'),ctx);
 const P=vm.runInContext('Play',ctx);P.on=true;P.save.weapons=[id];P.save.weapon=id;P.save.hp=20;P.save.strands=9;P.safe=0;P.foes=[];P.parts=[];P.time=0;P.cutlassBalance=100;P.sound=s=>sounds.push(s);P.keep=()=>{};P.ui={note:s=>notes.push(s),flash(){},stats(){},tick(){}};P.rollInput=()=>[1,0];P.walkHeight=()=>0;P.bodies=()=>[];
 const advance=t=>{for(let left=t;left>1e-9;){const d=Math.min(dt,left);P.time+=d;P.wait=Math.max(0,P.wait-d);P.rollAdvance(d);P.cutlassAdvance(d);left-=d}};
 const foe=(a=0,kind='duelist')=>{const m=P.me(),f={id:'f'+P.foes.length,kind,k:P.foeKinds[kind],hp:20,max:20,x:m.x+5*Math.sin(a),z:m.z+5*Math.cos(a),state:'wind',wind:.8,t:0,rot:Math.PI+a,size:1,open:0};P.foes.push(f);return f};
 return {P,clock,ctx,player,advance,foe,sounds,notes}
}
function measure(dir,id){
 let h=host(dir,id),{P,advance,foe,sounds}=h;let f=foe(),g=foe(.12);
 P.cutlassGuardDown();advance(.1);const a=P.cutlassBlock(1,f,false),b=P.cutlassBlock(1,g,false),parries=sounds.filter(s=>s==='counter').length,balance=P.cutlassBalance;
 P.cutlassGuardUp();const accidentalRoll=!!P.dodge;
 h=host(dir,id);({P,advance,foe,sounds}=h);f=foe();P.cutlassGuardDown();advance(.28);P.cutlassBlock(1,f,false);const lateParry=sounds.includes('counter');
 // Queued guard at the beginning of a cut: test as soon as it becomes active.
 h=host(dir,id);({P,advance,foe,sounds}=h);f=foe();P.cutlassStrike(false);P.cutlassGuardDown();let n=0;while(!P.cutlassGuard()&&n++<600)advance(.005);
 f.state='wind';f.wind=.9;P.cutlassBlock(1,f,false);const queuedParry=sounds.includes('counter');
 // Repeated contact in the perfect window: one reward and one generous opening.
 h=host(dir,id);({P,advance,foe,sounds}=h);P.cutlassBalance=60;P.rollStart();advance(.12);f=foe();g=foe(.17);
 const pre=P.cutlassBalance,first=P.rollEvade(f),second=P.rollEvade(g),refund=P.cutlassBalance-pre;
 const firstOpening=f.open,secondOpening=g.open;
 // A later invulnerable dodge remains safe, but is not a perfect reward.
 h=host(dir,id);({P,advance,foe,sounds}=h);P.cutlassBalance=60;P.rollStart();advance(.24);f=foe();const before=P.cutlassBalance,normal=P.rollEvade(f),normalRefund=P.cutlassBalance-before;
 return {id,a,b,parries,balance,accidentalRoll,lateParry,queuedParry,first,second,refund,firstOpening,secondOpening,normal,normalRefund}
}
for(const id of Object.keys(WEAPONS)){
 const a=measure(here,id),b=base?measure(base,id):null;console.log(JSON.stringify({before:b,after:a}));
 if(!process.env.MEASURE_ONLY){ok(a.a&&a.b&&a.parries===1,'only one parry per held press');ok(!a.accidentalRoll,'successful quick guard release does not roll');ok(!a.lateParry,'after .24s ordinary guard');ok(a.queuedParry,'queued guard receives own ready window');ok(a.first&&a.second&&Math.abs(a.refund-6)<1e-7&&a.firstOpening>=.84&&a.secondOpening===0,'perfect roll once');ok(a.normal&&Math.abs(a.normalRefund)<1e-7,'ordinary middle roll unchanged')}
}
// Boundary sweep: 5ms increments on either side of protection and perfect-window edges.
for(const dt of [.005,1/60,1/30,.05])for(const t of [.05,.09,.13,.179,.181,.24,.339,.34,.43]){
 const h=host(here,'cutlass',dt);h.P.cutlassBalance=50;h.P.rollStart();h.advance(t);const before=h.P.cutlassBalance,f=h.foe(),hit=h.P.rollEvade(f),reward=h.P.cutlassBalance-before;
 if(!process.env.MEASURE_ONLY){ok(hit===(t>=.09&&t<.34),'roll invulnerability unchanged '+t);ok(Math.abs(reward-(t>=.09&&t<.18?6:0))<1e-6,'perfect timing '+t)}
}
if(!process.env.MEASURE_ONLY){
 const h=host(here),{P,advance,foe,sounds}=h;const front=foe(0),rear=foe(Math.PI);P.cutlassGuardDown();advance(.18);
 const initial=P.cutlassBalance;ok(P.cutlassBlock(1,front,false),'front parry');const paid=P.cutlassBalance;
 ok(P.cutlassBlock(1,front,false)&&P.cutlassBalance===paid&&paid===initial-8,'duplicate contact not charged');
 ok(!P.cutlassBlock(1,rear,false),'rear is not shielded');advance(.02);
 ok(!P.cutlassBlock(1,rear,false),'guard cannot snap 180 degrees in 20ms');advance(.5);
 ok(P.cutlassBlock(1,rear,false),'held guard can turn toward next threat');
 const r=host(here),f=r.foe();r.P.cutlassBalance=50;r.P.rollStart();r.advance(.12);const hp=r.P.save.hp,balance=r.P.cutlassBalance;
 ok(r.P.hurt(1,'actual damage path',{from:f})===false&&r.P.save.hp===hp&&Math.abs(r.P.cutlassBalance-balance-6)<1e-6&&f.open>=.84,'core damage supplies actual attacker for perfect reward');
}
console.log(checks+' defense assertions');
})().catch(e=>{console.error(e);process.exit(1)});
