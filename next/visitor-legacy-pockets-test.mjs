// Exact formerly valid old positions which the new physical fixtures can trap.
// Restore must now land safely by the accessible gangway, not merely in free geometry.
import assert from 'node:assert/strict';
import {visitorInterior} from './play/visitor-interiors.mjs';
import {visitPlan,deckBlocked} from './play/fleet-layout.js';
for(const [id,x,z] of [['bluecant',18,7],['hearthbell',34.5,13.5]]){
 const I=visitorInterior(id),s=I.stateAt('deck',x,z),d=I.deckLanding();
 assert(s&&!deckBlocked(visitPlan(id),x,z));
 const Q=[s],key=q=>[q.level,Math.round((q.x-x)*8),Math.round((q.z-z)*8)].join(':'),seen=new Set([key(s)]);
 for(let i=0;i<Q.length;i++)for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){
  if(!a&&!b)continue;
  const q=Q[i],r=I.walk(q,a/8,b/8),k=key(r);
  if(Math.hypot(r.x-q.x-a/8,r.z-q.z-b/8)>1e-5||seen.has(k))continue;
  seen.add(k);Q.push(r)
 }
 console.log(id,'original deck point',x,z,'component',Q.length,'exit',Q.some(I.exit));
 for(const layoutVersion of [undefined,1,2])assert.deepEqual(I.restore({level:'deck',x,z,layoutVersion}),d);
 assert.deepEqual(I.restore({...s,layoutVersion:I.VERSION}),s,'exact new layout restores saved coordinates');
 let q=d;for(let i=0;i<900&&!I.exit(q);i++)q=I.walk(q,-.1,0);
 assert(I.exit(q),'migration landing has physical path to exit');
}
console.log('PASS old migrations are safe, exact new save positions retained');
