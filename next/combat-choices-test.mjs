import assert from 'node:assert/strict';
import {WEAPONS,STYLES,MOVES,weapon,duration,phase,canReach,Controls,WeaponFlow,AttackSlots,styleFor,chooseMove,threat,resolveIncoming,hitPoise} from './combat-choices.mjs';
const {weapons:source}=await import('./play/weapon-study.js');
for(const [key,w] of Object.entries(source))for(const [i,z] of [...w.light,w.heavy].entries()){
 const m=[...WEAPONS[key].cuts,WEAPONS[key].heavy][i];
 assert.equal(m.wind*1000,z.contact);assert(Math.abs(duration(m)*1000-z.duration)<1e-7);assert.equal(m.envelope,z)
}
assert.equal(Object.keys(WEAPONS).length,7);
assert.equal(Object.keys(STYLES).length,12);
assert.equal(weapon('__proto__'),WEAPONS.cutlass);
assert.equal(styleFor('constructor','constructor'),'cutter');
assert(!canReach(WEAPONS.cutlass.cuts[0],NaN,0));
let contacts=0,scenarios=0;
for(const [k,w] of Object.entries(WEAPONS)){
 assert(Object.isFrozen(w.cuts[0]));assert.equal(w.cuts.length,3);
 for(const m of [...w.cuts,w.heavy]){
  assert(m.wind>0&&m.active>0&&m.rest>0&&m.reach>m.near);
  assert(canReach(m,(m.near+m.reach)/2,0));assert(!canReach(m,m.reach+.01,0));assert(!canReach(m,m.near,m.arc+.01));assert(!canReach(m,m.reach,0,false));
 }
 for(const dt of [.005,1/60,.035,.13,2.5]){
  const f=new WeaponFlow(k),out=[];
  for(let i=0;i<3;i++){assert(f.start('strike'));while(f.move)out.push(...f.step(dt));}
  // Large simulation ticks may deliberately leave more than the combo grace in
  // idle; check contact once per call here and exact combo below at small dt.
  assert.equal(out.filter(x=>x.type==='contact').length,3);
  assert.equal(out.filter(x=>x.type==='finish').length,3);
  if(dt<.13)assert.deepEqual(out.filter(x=>x.type==='contact').map(x=>x.move.name),w.cuts.map(m=>m.name));
  assert(f.start('heavy'));const contact=f.step(duration(w.heavy)+.1).filter(x=>x.type==='contact');assert.equal(contact.length,1);assert.equal(contact[0].move,w.heavy);
  contacts+=4;scenarios++;
 }
 const f=new WeaponFlow(k);f.start('strike');assert(!f.start('heavy'));
 f.step(w.cuts[0].wind+w.cuts[0].active+.001);
 assert.equal(phase(f.move,f.t),'recover');assert(f.start('strike'));assert(!f.start('heavy'));
 const events=f.step(duration(w.cuts[0])+duration(w.cuts[1]));
 assert.equal(events.filter(x=>x.type==='contact').length,1);assert.equal(events.find(x=>x.type==='contact').move,w.cuts[1]);
 f.start('heavy');f.cancel();assert.deepEqual(f.step(2),[]);
}
const c=new Controls();
assert(c.down('guard'));assert(!c.down('guard'));c.step(.10);assert.equal(c.up('guard'),'roll');assert(!c.guarding);
c.down('guard');c.step(.20);assert(c.guarding&&c.parrying);
assert.equal(resolveIncoming({move:MOVES.cross,controls:c}).type,'parry');
assert.equal(resolveIncoming({move:MOVES.cross,controls:c,angle:Math.PI}).type,'hit');
assert.equal(resolveIncoming({move:MOVES.ring,controls:c}).type,'hit');
assert.equal(resolveIncoming({move:MOVES.ring,controls:c,jumping:true}).type,'evade');
assert.equal(resolveIncoming({move:MOVES.crush,controls:c,brace:.2}).type,'break');
assert.equal(resolveIncoming({move:MOVES.crush,controls:c,dodging:true}).type,'evade');
c.step(.25);assert(!c.parrying&&c.guarding);let block=resolveIncoming({move:MOVES.cross,controls:c,weaponId:'greatblade'});assert.equal(block.type,'block');assert(block.damage<.2&&block.brace<6);assert.equal(c.up('guard'),null);
c.down('strike');c.step(.12);assert.equal(c.up('strike'),'strike');c.down('strike');c.step(.35);assert.equal(c.up('strike'),'heavy');c.down('strike');c.cancel();assert.equal(c.up('strike'),null);
assert(hitPoise(1,8,WEAPONS.greatblade.heavy).broken);assert(!hitPoise(6,8,WEAPONS.fists.cuts[0]).broken);
const q=new AttackSlots();assert(q.request('a'));assert(!q.request('b'));assert(!q.request('c'));q.release('a');assert(!q.request('c'));assert(q.request('b'));q.retain(['a','c']);assert(q.request('c'));q.release('c');assert(q.request('a'));
const fingerprints=new Set();
for(const s of Object.values(STYLES)){
 for(const ratio of [1,.2])for(let t=0;t<9;t++){
  const id=chooseMove(s,t,ratio,8),m=threat(id,s.tier);assert(MOVES[id]);assert(m.wind>=.34&&m.rest>=.49);assert(m.reach>0&&m.poise>0)
 }
 assert.equal(chooseMove(s,2,1,8,true),s.miss);
 const a=[s.open,...s.normal,...s.low].join('|');assert(!fingerprints.has(a));fingerprints.add(a)
}
assert.equal(styleFor('duelist','The Whistler'),'whistler');
assert.equal(styleFor('brute','The Still Man'),'still');
assert(threat('cross',3).wind<threat('cross',1).wind);
assert(Number.isFinite(threat('cross',NaN).wind));
console.log('028:',scenarios,'weapon/frame-step scenarios;',contacts,'unique contacts; seven weapon kits, 12 distinct styles, guard/parry/roll, poise, reach/dead zones and fair FIFO group slot all passed.');
