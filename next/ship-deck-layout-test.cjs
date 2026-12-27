// Test actual mesh-local deck bounds, collision and custom hold geometry.
const assert=require('node:assert/strict');
(async()=>{
 const {deckSurface,deckStep,holdPlan,WHEEL,HATCH}=await import('./play/ship-deck-layout.js');
 let d={...WHEEL};const move=(x,z)=>{d=deckStep(d,x-d.x,z-d.z);return d};
 assert.equal(deckSurface(d.x,d.z),5.62);
 move(0,-2);assert(d.z< -3.8,'cannot walk through cabin face');
 move(1.28,-4.7);assert(Math.abs(d.x-1.28)<.01);
 move(1.28,-1.06);assert(Math.abs(d.z+1.06)<.02&&d.y<2.5,'walk down actual stairs');
 move(1.28,2.7);move(HATCH.x,HATCH.z);assert(Math.hypot(d.x-HATCH.x,d.z-HATCH.z)<.01);
 move(-20,2.7);assert(d.x>-2.66,'cannot walk through rail');
 move(-1.2,2.7);move(0,0);assert(Math.abs(d.x)>.60||Math.abs(d.z)>.62,'cannot cross mast');
 const p=holdPlan();assert.equal(p.rooms.length,3);assert(p.map.every(row=>row.length===5));for(const room of p.rooms)assert.equal(p.map[Math.round(room.z/p.cell)][Math.round(room.x/p.cell)],'.');
 assert.equal(p.fixtures.filter(f=>f.kind==='shipbunk').length,3);assert(p.lamps.length===3);
 console.log('PASS wheel, stairs, hatch, rail and mast containment, three purpose-built rooms and fixtures');
})().catch(e=>{console.error(e);process.exitCode=1});
