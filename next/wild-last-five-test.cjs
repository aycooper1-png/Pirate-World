// Mocked encounter transitions plus real generated creature geometry.
const vm=require('node:vm'),assert=require('node:assert/strict'),fs=require('node:fs');
const b={x:0,y:0,sites:[],biome:'sand'},player={x:0,y:0},parts=[],storage=new Map(),hits=[],sounds=[],bursts=[];
let land=b,clock=0,jump=0,weather='rain';
const P={on:false,roam:true,parts,foes:[],time:0,save:{log:[]},land:()=>land,me:()=>({x:player.x,z:player.y}),far:(x,z)=>Math.hypot(x-player.x,z-player.y),ground:()=>0,turn:(a,c)=>Math.atan2(Math.sin(c-a),Math.cos(c-a)),busy:()=>false,sea:{danger:()=>false},clock:()=>clock,sound:s=>sounds.push(s),ui:{note(){}},spawn:(kind,x,z,o)=>{let f={kind,x,z,...o};P.foes.push(f);return f},clearFoes:g=>P.foes=P.foes.filter(f=>f.group!==g),hurt:(...a)=>hits.push(a)};
const c={Play:P,player,yaw:0,walking:false,islandAt:()=>land,coastDistance:()=>20,climateAt:()=>({offshore:800,weather}),atlas:false,book:{open:false},location:{search:'?roam'},URLSearchParams,Math:Object.create(Math),jumpHeight:()=>jump,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},vista:{blocked:()=>false,stage:{burst:(...a)=>bursts.push(a)}}};c.Math.random=()=>.1;
vm.createContext(c);vm.runInContext(fs.readFileSync('play/wild.js','utf8'),c);
const tick=(n=1)=>{for(let i=0;i<n;i++){P.time+=.1;parts[0].tick(.1)}};
const draw=()=>{const l=[];parts[0].draw(l);return l},journal=()=>JSON.parse(storage.get('pirate-next.roam.sightings')||'[]');
function aim(a){c.yaw=Math.atan2(a.x-player.x,player.y-a.z)}
function reset(){P.wild.dismiss();P.time+=101;land=b;player.x=player.y=0;c.yaw=0;c.walking=false;jump=0;Object.assign(b,{sites:[],dry:false,wet:false,cold:false,biome:'sand',weather:'clear',type:'town'})}
for(const k of ['archcrab','dusthound','cliffcrow']){
 reset();assert(P.wild.meet(k));assert.equal(P.foes.length,1);if(k!=='archcrab')assert.equal(draw().filter(o=>o.kind===k).length,k==='dusthound'?1:2);const f=P.foes[0];assert(f.asleep&&f.wake===23&&f.t>=2);assert(Math.abs(Math.atan2(f.x,-f.z))>=.21);aim(f);tick(16);assert(journal().includes(k));P.wild.dismiss();assert.equal(P.foes.length,0)
}
reset();assert(P.wild.meet('sporecap'));let a=draw().find(o=>o.kind==='sporecap');assert.equal(draw().filter(o=>o.kind==='sporecap').length,3);assert(Math.abs(Math.atan2(a.x,-a.z))>=.21);aim(a);tick(16);assert(journal().includes('sporecap'));player.x=a.x;player.y=a.z;tick(8);assert(draw().find(o=>o.kind==='sporecap').size>2);assert.equal(hits.length,0);tick(7);assert.equal(hits.length,1);assert(draw().some(o=>o.id==='sporecloud'));tick(25);assert.equal(hits.length,1);
reset();assert(P.wild.meet('sporecap'));a=draw().find(o=>o.kind==='sporecap');player.x=a.x;player.y=a.z;jump=2;tick(15);assert.equal(hits.length,1);
reset();land=null;assert(P.wild.meet('stormrays'));assert.equal(P.foes.length,0);assert(draw().some(o=>o.kind==='stormray'&&Math.hypot(o.x,o.z)<100&&o.lift+3*o.size>12));a=draw().find(o=>o.kind==='stormray');aim(a);tick(16);assert(journal().includes('stormrays'));const x=draw().find(o=>o.kind==='stormray').x;tick(14);assert(draw().some(o=>o.kind==='wakeglow'));assert(draw().some(o=>o.kind==='stormray'&&o.x!==x));tick(300);assert.equal(draw().length,0);
assert.equal(journal().length,5);
// At full sailing pace the opening remains a real nearby sighting, not
// a distant stationary spawn left behind before the journal can record it.
reset();land=null;P.ship={aboard:true,course:-Math.PI/2};assert(P.wild.meet('stormrays'));
for(let i=0;i<28;i++){player.y-=20.2;tick();assert(draw().some(a=>a.kind==='stormray'&&Math.hypot(a.x-player.x,a.z-player.y)<160))}
delete P.ship;

for(const [kind,phase,params] of [
 ['archcrab',.1,{sites:[{kind:'ruins',x:90,z:0}]}],
 ['dusthound',.25,{dry:true}],
 ['cliffcrow',.1,{type:'ridge',weather:'rain'}],
 ['sporecap',.55,{wet:true,biome:'forest',weather:'rain'}]
]){
 reset();clock=phase*360000;Object.assign(b,params);c.walking=true;tick(899);assert.equal(draw().length,0);tick(3);const s=draw().find(o=>o.kind==='pawprint');assert(s,kind+' sign');player.x=s.x;player.y=s.z+9;c.walking=false;aim(s);tick(16);
 if(kind==='sporecap')assert(draw().some(o=>o.kind===kind));else assert(P.foes.some(f=>f.kind===kind))
}
reset();land=null;c.walking=true;clock=.5*360000;tick(1199);assert.equal(draw().length,0);tick(65);assert(draw().some(o=>o.kind==='stormray'));assert.equal(P.foes.length,0);
// Exercise the real soft-body tick for a stationary arch: a walking captain
// passes through the central opening but is pushed away from a side support.
for(const angle of [0,Math.PI/3,Math.PI/2]){
 const solidParts=[],m={x:0,z:0},F={kind:'archcrab',size:1.8,x:0,z:0,rot:angle,state:'come'};
 const S={parts:solidParts,foes:[F],airy:new Set(),land:()=>b,me:()=>m,shove:(x,z)=>{m.x+=x;m.z+=z},move(){}};
 vm.runInNewContext(fs.readFileSync('play/solid.js','utf8'),{Play:S,vista:{bodies:()=>[]},dir:angle,walking:true,jumpHeight:()=>0,Math});
 for(let z=-9;z<=9;z+=.5){m.x=z*Math.sin(angle);m.z=z*Math.cos(angle);const x=m.x,w=m.z;solidParts[0].tick(.1);assert(Math.hypot(m.x-x,m.z-w)<1e-5)}
 m.x=5.13*Math.cos(angle);m.z=-5.13*Math.sin(angle);const x=m.x,z=m.z;solidParts[0].tick(.1);assert(Math.hypot(m.x-x,m.z-z)>1)
}
console.log('Walk-through: three rotated arches pass central captain, side columns push back.');
console.log('Last five: staged and natural habitat timers, warnings, journal, one attacker cap and clearing, spore jump/one damage, harmless sea breaches passed (mocked terrain).');
(async()=>{
 const T=await import('three'),{beastMaker}=await import('./play/beasts.js');
 const source=fs.readFileSync('scenery.js','utf8'),bodies=source.slice(source.indexOf('class Batch{'),source.indexOf('// Smooth adjacent facets'));
 const Batch=new Function('T',`const REAL=false;const geometry={box:new T.BoxGeometry(),ball:new T.IcosahedronGeometry(1,0),round:new T.IcosahedronGeometry(1,1),cylinder:new T.CylinderGeometry(1,1,1,10),cone:new T.ConeGeometry(1,1,10),roof:new T.ConeGeometry(1,1,4),cliff:new T.CylinderGeometry(.79,1,1,8)};const vec=(...v)=>new T.Vector3(...v),tmp=new T.Object3D(),point=vec(),up=vec(0,1,0),tint=s=>new T.Color(s),solid=new T.MeshLambertMaterial({vertexColors:true});`+bodies+';return Batch')(T);
 const maker=beastMaker(Batch,(c,a)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:a}));
 for(const [kind,base] of [['archcrab','crab'],['dusthound','hound'],['cliffcrow','crow'],['stormray','ray'],['sporecap','cap']]){
  const a=maker(kind),old=maker(base);let n=0,prev=0;
  a.group.traverse(m=>{if(m.isMesh){const p=m.geometry.attributes.position;n+=p.count;assert(p.array.every(Number.isFinite));assert(p.count>0)}});
  old.group.traverse(m=>{if(m.isMesh)prev+=m.geometry.attributes.position.count});
  if(kind==='stormray'){assert.equal(n,prev,'Storm ray deliberately uses the sky manta body');assert(typeof a.group.userData.mantaTick==='function');a.group.userData.mantaTick(1,0);assert(n>100)}else{assert(n>prev,kind+' distinct additional geometry');a.warn(true,'guard');a.warn(false)}
  const size=new T.Box3().setFromObject(a.group).getSize(new T.Vector3());assert(size.toArray().every(x=>Number.isFinite(x)&&x>0));
  if(kind==='archcrab'){
   // All triangles are outside the captain-height tunnel or above its ceiling.
   // Sample the actual geometry with forward rays through the opening.
   a.group.updateMatrixWorld(true);
   for(const x of [-.65,0,.65])for(const y of [.15,1.2,2.2]){
    const ray=new T.Raycaster(new T.Vector3(x,y,-8),new T.Vector3(0,0,1));assert.equal(ray.intersectObject(a.group,true).length,0,'unobstructed arch tunnel');
   }
  }
  console.log(kind,n+' vertices',size.toArray().map(x=>x.toFixed(2)).join(' × '))
 }
})().catch(e=>{console.error(e);process.exitCode=1})
