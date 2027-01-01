import assert from 'node:assert/strict';
import * as n from './play/needlefin-interior.mjs';
// 177 · Needlefin in one piece: your ship, plank, deck, steps into the open fish well, and round to the bow.
const go=(s,...q)=>{for(const [x,z] of q)for(let i=0;i<600;i++){const d=Math.hypot(x-s.x,z-s.z);if(d<.02)break;const k=Math.min(.1,d)/d,o=s;s=n.walk(s,(x-s.x)*k,(z-s.z)*k);assert(Math.abs(s.y-o.y)<=.2,'no drop')}return s},at=(s,l,x,z)=>assert(s.level===l&&Math.hypot(s.x-x,s.z-z)<.3,JSON.stringify([s,l,x,z]));
let s=n.entry();at(s,'quay',n.QUAY.minX+1.9,8.4);
s=go(s,[2,8.4]);at(s,'bridge',2,8.4);s=go(s,[3.9,8.4]);at(s,'deck',3.9,8.4);
s=go(s,[3,10.5],[2.4,12.5],[3,13.8],[5.9,13.9]);at(s,'deck',5.9,13.9);
s=go(s,[5.9,15.7]);at(s,'stairs',5.9,15.7);s=go(s,[5.9,17.1]);at(s,"hold",5.9,17.1);assert.equal(s.y,n.FLOOR);
const well=s;for(const [x,z] of [[0,17.1],[12,17.1],[5.9,25]]){const q=go(well,[x,z]);assert.equal(q.level,'hold','the well keeps you')}
s=go(s,[5.9,13.9],[3,13.8],[2.5,15],[2.7,17.5],[4.6,20.3]);at(s,'deck',4.6,20.3);
s=go(s,[2.7,17.5],[2.5,15],[2.4,12.5],[3,10.5],[3.9,8.4],[-3.4,8.4]);assert(n.exit(s));
// Everything you can stand on is connected, and nothing you can reach is under a roof too low for the captain.
const key=q=>q.level+Math.round(q.x*5)+','+Math.round(q.z*5),seen=new Map([[key(n.entry()),n.entry()]]),todo=[n.entry()];let edges=0;
while(todo.length){const q=todo.pop();for(const [a,b] of [[.2,0],[-.2,0],[0,.2],[0,-.2]]){const r=n.walk(q,a,b);edges++;assert(n.stateAt(r.level,r.x,r.z));if(!seen.has(key(r))){seen.set(key(r),r);todo.push(r)}}}
for(const l of ['quay','bridge','deck','stairs','hold'])assert([...seen.values()].some(q=>q.level===l),l);
for(const f of n.deckFixtures)assert(f.z+f.d/2<n.WELL.top-.9||Math.abs(f.x-n.WELL.x)>n.WELL.half+f.w/2,f.kind+' clear of the steps');
assert(-n.FLOOR<n.bodyHeight,'open well, not a room');assert.equal(n.open,true);
for(const r of [{},{level:'hold',x:5,z:12},{level:'deck',x:99,z:0},{level:'deck',x:3.9,z:8.4}])assert.equal(n.restore(r).level,'deck');
for(const r of [well,n.entry()])assert.deepEqual(n.restore({...r,layoutVersion:n.VERSION}),n.stateAt(r.level,r.x,r.z));
console.log('PASS Needlefin: '+edges+' steps, '+seen.size+' places, one walk from your ship to the well and the bow');
