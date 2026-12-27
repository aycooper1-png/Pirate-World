// Deterministic encounter flow checks without a rendering engine.
// These do not replace the browser/mobile tests in meeting-test.cjs.
const vm=require('node:vm'),assert=require('node:assert/strict'),fs=require('node:fs');
const b={x:0,y:0,sites:[],biome:'sand'},player={x:0,y:0},parts=[],seen=new Map(),notes=[],sounds=[],bursts=[];
let land=b;
const P={on:false,roam:true,parts,foes:[],time:0,save:{log:[]},land:()=>land,me:()=>({x:player.x,z:player.y}),
 far:(x,z)=>Math.hypot(player.x-x,player.y-z),ground:()=>0,
 turn:(a,c)=>Math.atan2(Math.sin(c-a),Math.cos(c-a)),
 busy:()=>false,sea:{danger:()=>false},clock:()=>0,sound:s=>sounds.push(s),
 ui:{note:s=>notes.push(s)},spawn:(kind,x,z,o)=>{const f={kind,x,z,...o};P.foes.push(f);return f},
 clearFoes:g=>P.foes=P.foes.filter(f=>f.group!==g)};
const c={Play:P,player,yaw:0,walking:true,worlds:[b],islandAt:()=>land,coastDistance:()=>20,
 climateAt:()=>({offshore:1000}),atlas:false,book:{open:false},location:{search:'?roam'},URLSearchParams,
 localStorage:{getItem:k=>seen.get(k)||null,setItem:(k,v)=>seen.set(k,v)},modeKey:'mode',
 vista:{blocked:()=>false,stage:{burst:(...args)=>bursts.push(args)}}};
vm.createContext(c);vm.runInContext(fs.readFileSync('play/wild.js','utf8'),c);
const tick=dt=>{P.time+=dt;parts[0].tick(dt)};
const draw=()=>{const l=[];parts[0].draw(l);return l};
const sightings=()=>JSON.parse(seen.get('pirate-next.roam.sightings')||'[]');
for(let i=0;i<900;i++)tick(.1);
if(!draw().length)tick(.1);
assert(draw().some(o=>o.kind==='pawprint'));assert.deepEqual(sightings(),[]);
player.y=-23;c.walking=false;
for(let i=0;i<12;i++)tick(.1);
assert(draw().some(o=>o.kind==='skipper'));assert.deepEqual(sightings(),[]);
for(let i=0;i<14;i++)tick(.1);
assert.deepEqual(sightings(),['skipper']);assert.equal(notes.at(-1),'Fan-eared Skipper');
P.wild.dismiss();assert(!P.wild.meet('skipper'));P.time+=101;assert(P.wild.meet('skipper'));P.wild.dismiss();
b.cold=true;assert(P.wild.meet('rimehorn'));P.foes[0].wind=.5;
for(let i=0;i<14;i++)tick(.1);
assert(sightings().includes('rimehorn'));assert(bursts.length);P.wild.dismiss();
b.cold=false;b.biome='marsh';assert(P.wild.meet('reedlamp'));
for(let i=0;i<14;i++)tick(.1);
assert(sightings().includes('reedlamp'));assert(P.wild.light().strength>.5);
for(let i=0;i<25;i++)tick(.1);
assert(P.wild.light().strength<.1);P.wild.dismiss();
land=null;assert(P.wild.meet('bellreef'));assert(draw().some(o=>o.kind==='bellreef'&&o.size>15));
for(let i=0;i<17;i++)tick(.1);
assert(sightings().includes('bellreef'));assert(P.wild.light().strength>0);assert(notes.every(n=>!n.includes(' · ')));
for(let i=0;i<300;i++)tick(.1);
assert(!draw().some(o=>o.kind==='bellreef'));assert(draw().some(o=>o.kind==='wakeglow'));
console.log('Four meetings: tracks before sighting, same-species return, delayed name, breath, light dim, luminous giant and lingering wake all pass (mocked terrain).');
P.wild.dismiss();land=b;player.x=player.y=0;c.yaw=0;c.walking=false;b.weather='rain';b.biome='cloudwood';
const aim=(actor)=>{c.yaw=Math.atan2(actor.x-player.x,player.y-actor.z)};
const get=()=>draw().find(o=>o.id==='wild');
function start(k){
 P.wild.dismiss();P.time+=101;player.x=player.y=0;c.yaw=0;c.walking=false;
 assert(P.wild.meet(k),k+' staged');const a=get();assert(a,k+' actor');
 const side=Math.abs(Math.atan2(a.x,-a.z));assert(side>.2,k+' off center');
 aim(a);for(let i=0;i<16;i++)tick(.1);assert(sightings().includes(k),k+' journal');return get()
}
let actor=start('threadwing');assert(draw().some(o=>o.id==='thread1'));
for(let i=0;i<150;i++){actor=get();if(!actor)break;player.x=actor.x;player.y=actor.z+(i>100?4:9);tick(.1)}
assert(!get(),'threadwing follow completes');
actor=start('dunesail');assert.equal(actor.shell,0,'sail remains open through first sighting');player.x=actor.x;player.y=actor.z+8;for(let i=0;i<15;i++)tick(.1);
assert(get().shell>.8,'sail folds head-on');
actor=get();player.x=actor.x;player.y=actor.z-8;for(let i=0;i<60&&get();i++)tick(.1);
assert(!get(),'sailback side approach completes');
actor=start('tidebeetles');assert(draw().some(o=>o.id==='rival'));
for(let i=0;i<200;i++)tick(.1);assert(!draw().some(o=>o.id==='rival'),'beetle winner');actor=get();assert(actor);player.x=actor.x;player.y=actor.z;tick(.1);assert(!get(),'beetle find');
actor=start('glassmoths');assert.equal(draw().filter(o=>o.kind==='glassmoth'&&o.size>=2.4).length,4);assert(draw().some(o=>o.kind==='glassbloom'));assert(P.wild.light().strength>.5);
for(let i=0;i<52;i++)tick(.1);
assert(draw().filter(o=>o.kind==='glassmoth').every(o=>o.settled),'moths settle');
actor=start('hollowbride');const initial=P.far(actor.x,actor.z);c.walking=true;
for(let i=0;i<9;i++)tick(.1);actor=get();assert(P.far(actor.x,actor.z)<initial,'bride follows running player');
c.walking=false;for(let i=0;i<20;i++)tick(.1);actor=get();assert(P.far(actor.x,actor.z)>initial-3,'bride returns when player stops');
console.log('Five new staged meetings: visibility direction, journal, follow/resolve, folding, territorial pair, moth settling and bride movement pass (mocked terrain).');

// Use the actual Petalwind coastline and habitat, not the rain-island or staged shortcut.
const {worlds:coasts,coastDistance,islandAt}=new Function('Path2D',fs.readFileSync('seas.js','utf8')+';return {worlds,coastDistance,islandAt}')(class{moveTo(){}lineTo(){}closePath(){}});
const beach=coasts.find(o=>o.name==='Petalwind');
assert(beach&&!beach.wet);let successes=0;
P.wild.dismiss();P.time+=101;land=beach;P.clock=()=>90000;c.coastDistance=coastDistance;c.islandAt=islandAt;
for(let j=0;j<100;j+=5){
 P.wild.dismiss();P.time+=101;const [x,z]=beach.points[j],d=Math.hypot(x,z);player.x=beach.x+x*(1-72/d);player.y=beach.y+z*(1-72/d);
 if(islandAt(player.x,player.y)!==beach||beach.sites.some(o=>P.far(o.x+beach.x,o.z+beach.y)<48))continue;
 c.yaw=Math.atan2(-x,z);c.walking=true;
 for(let i=0;i<901;i++)tick(.1);
 const sign=draw().find(o=>o.kind==='pawprint');if(!sign)continue;
 assert(coastDistance(beach,sign.x-beach.x,sign.z-beach.y)<=115);
 const a=Math.atan2(sign.x-player.x,player.y-sign.z);player.x=sign.x-10*Math.sin(a);player.y=sign.z+10*Math.cos(a);c.yaw=a;c.walking=false;
 for(let i=0;i<30;i++){tick(.1);const o=get();if(o)aim(o)}
 if(get()?.kind==='tidebeetle'){assert(coastDistance(beach,get().x-beach.x,get().z-beach.y)<=115);successes++}
}
assert(successes>=5,'actual Petalwind coastline encounters: '+successes);
console.log('Natural daytime dry-weather Petalwind coast: '+successes+' successful track-to-beetle approaches, actual 2D coast, mocked height/obstacles.');
