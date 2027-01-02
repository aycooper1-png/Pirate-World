'use strict';
const A=require('node:assert/strict');
const G=require('./play/marine-hq-guards.js');

A.equal(G.posts.length,4);
A.deepEqual(G.posts.map(p=>p.area),['wall walk','wall walk','terrace','hall']);
for(const p of G.posts){
  A(p.round.length>=4,p.id+' needs a round');
  for(const q of p.round){
    A(Math.abs(q.u)<=160 && q.v>=-240 && q.v<=280,`${p.id} leaves HQ: ${JSON.stringify(q)}`);
  }
}
A.deepEqual(G.entryPoints.map(p=>p.id),['land-gate','quay-head']);

const marine={side:'marine',bounty:5000};
const unknown={name:'A captain'};
const guest={side:'adventure',bounty:5000};
const wanted={side:'pirate',bounty:1000};
for(const point of ['land-gate','quay-head']){
  A.equal(G.entryDecision(marine,point).action,'admit');
  A.equal(G.entryDecision(unknown,point).action,'admit');
  A.equal(G.entryDecision(guest,point).action,'stop');
  const d=G.entryDecision(wanted,point);
  A.equal(d.action,'stop');
  A.equal(d.alarm,true);
  A.equal(G.alarmFor(d),G.alarm);
}
A.equal(G.entryDecision({side:'pirate',bounty:999},'land-gate').action,'admit');
A.equal(G.entryDecision({side:'pirate',blackHeart:true},'quay-head').action,'stop');
A.throws(()=>G.entryDecision({},'unknown-gate'),/unknown Marine-HQ entry/);
A.equal(G.alarmFor(G.entryDecision({side:'marine'},'land-gate')),null);
A(G.alarm.close.includes('land-gate')&&G.alarm.close.includes('quay-head'));
A.deepEqual(G.alarm.summon,G.posts.map(p=>p.id));
console.log('PASS Marine HQ guards: 4 rounds, 2 entry points, unknown/Marine admit, wanted stop+alarm');
const L=require('./marine-hq-layout.js');
A.equal(G.residents.length,6);
A.equal(new Set(G.residents.map(r=>r.id)).size,6);
for(const r of G.residents){A(L.indoor(r.u,r.v));A(!L.deckSolid(...r.post,.8),r.id+' watch standing position');A(r.line.length<80)}
for(const s of G.stations){A(L.indoor(s.u,s.v));A(!L.deckSolid(s.u,s.v,.8))}
console.log('PASS six residents, clear wanted posts, clear rack and chart');
