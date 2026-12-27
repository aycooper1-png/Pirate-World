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
