import assert from 'node:assert/strict';
import fs from 'node:fs';
import {costFor,SCULPT_COSTS} from './play/sculpt-costs.mjs';
import {SculptBudget,sculptEstimate,SCULPT_PHONE_LIMITS as L,MiB} from './play/sculpt-budget.mjs';
let serial=0,loads=0,retired=0,checks=0,active=new Set(),peak={bodies:0,skins:0,bytes:0};
const budget=new SculptBudget(),check=()=>{const s=budget.stats();for(const k of Object.keys(peak)){assert(s[k]<=L[k],k);peak[k]=Math.max(peak[k],s[k]);checks++}assert(s.active>=0);checks++};
const config=(key,skin,cost,delay=false,fail=false)=>({bodyKey:key,skinKey:skin,...cost,
 loadBody:async()=>{loads++;if(delay)await new Promise(r=>setTimeout(r,2));if(fail)throw Error('failed');return {key,id:++serial,disposed:false}},
 loadSkin:async b=>{assert(!b.disposed);if(delay)await new Promise(r=>setTimeout(r,2));return {b,id:++serial,disposed:false}},
 disposeSkin:s=>{assert(!s.disposed);assert(!active.has(s));s.disposed=true;retired++},
 disposeBody:b=>{assert(!b.disposed);for(const s of active)assert.notEqual(s.b,b);b.disposed=true;retired++}});
const assets=fs.readdirSync('sculpt').filter(f=>f.endsWith('.bin')).map(f=>{
 const raw=fs.readFileSync('sculpt/'+f),n=raw.readUInt32LE(0),h=JSON.parse(raw.subarray(4,4+n));const name=f.slice(0,-4);
 // Actual JPEG dimensions, without decoding or external dependencies.
 const jpg=fs.readFileSync('sculpt/'+name+'-colour.jpg');let i=2,w=0,H=0;
 while(i<jpg.length){if(jpg[i++]!==255)throw Error('JPEG marker');let m=jpg[i++];const len=jpg.readUInt16BE(i);if([0xc0,0xc1,0xc2].includes(m)){H=jpg.readUInt16BE(i+3);w=jpg.readUInt16BE(i+5);break}i+=len}
 assert(w&&H);return {name,cost:sculptEstimate({width:w,height:H,points:h.points,corners:h.corners,worn:h.worn})}
});
assert(assets.length>=57);for(const a of assets)if(SCULPT_COSTS[a.name])assert.deepEqual(costFor(a.name),a.cost);
const cheap=assets.find(a=>a.name==='b-hound').cost;
const shared1=budget.acquire(config('same','red',cheap,true)),shared2=budget.acquire(config('same','red',cheap,true));
assert(shared1&&shared2);const [a,b]=await Promise.all([shared1.ready,shared2.ready]);assert.equal(a.body,b.body);assert.equal(a.skin,b.skin);assert.equal(loads,1);active.add(a.skin);shared1.release();budget.trim();assert(!a.skin.disposed);active.delete(a.skin);shared2.release();budget.trim();assert(a.skin.disposed&&a.body.disposed);check();
const pending=budget.acquire(config('slow','blue',cheap,true));pending.release();budget.trim();assert.equal(await pending.ready,null);budget.trim();check();
const bad=budget.acquire(config('retry','red',cheap,false,true));assert.equal(await bad.ready,null);budget.trim();assert.equal(budget.stats().bodies,0);
const retry=budget.acquire(config('retry','red',cheap));assert(await retry.ready);retry.release();budget.trim();
let denied=0,accepted=0;
for(let tour=0;tour<10;tour++){
 const hold=[];
 for(let i=0;i<assets.length;i++){
  const {name,cost}=assets[(i+tour*7)%assets.length];
  for(let t=0;t<4;t++){
   const lease=budget.acquire(config(name,'tint-'+(tour*4+t),cost,i%5===0));
   if(!lease){denied++;check();continue}accepted++;
   const v=await lease.ready;assert(v&&!v.body.disposed&&!v.skin.disposed);active.add(v.skin);hold.push({lease,v});check();
  }
  // Simulated walking: a small nearby set remains pinned; scenery is fallback under pressure.
  while(hold.length>5){const p=hold.shift();active.delete(p.v.skin);p.lease.release()}
  if(i%7===0){for(const p of hold.splice(0)){active.delete(p.v.skin);p.lease.release()}budget.trim()}
  for(const p of hold)assert(!p.v.body.disposed&&!p.v.skin.disposed);
 }
 for(const p of hold){active.delete(p.v.skin);p.lease.release()}budget.trim();
}
assert.equal(budget.stats().bytes,0);assert(denied>0&&accepted>200);console.log({assets:assets.length,checks,accepted,denied,loads,retired,peakMiB:peak.bytes/MiB,peakBodies:peak.bodies,peakSkins:peak.skins});
