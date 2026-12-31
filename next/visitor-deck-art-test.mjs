import assert from 'node:assert/strict';
import {drawVisitorDeck,drawVisitorRig} from './play/visitor-deck.js';
import {vesselProfile,visitPlan} from './play/fleet-layout.js';
const shade=(c,t)=>{assert(typeof c==='string'&&Number.isFinite(t));return c};
for(const id of ['hearthbell','patchwake','crownhold','needlefin','bluecant']){
 const plan=visitPlan(id),o=plan.outline,p=vesselProfile(id),tri=[],bars=[];
 const batch={tri:(a,b,c,col)=>{assert([a,b,c].every(q=>q.length===3&&q.every(Number.isFinite)));assert.equal(typeof col,'string');tri.push([a,b,c])},bar:(col,a,b,w)=>{assert([a,b].every(q=>q.length===3&&q.every(Number.isFinite)));assert(w>0&&Number.isFinite(w));bars.push({a,b,w})}};
 drawVisitorDeck(batch,o,plan,shade);const bottom=Math.min(...tri.flat(1).map(q=>q[1]));
 assert(bottom < -plan.waterDepth-2.7, id+' keel does not reach under water');
 for(const side of [-1,1])assert(tri.some(t=>t.every(q=>(q[0]-o.center)*side>0&&q[1]<0)&&t.some(q=>q[1]<-plan.waterDepth)),id+' no hull on '+side);
 assert(bars.some(({a,b})=>a[1]>0&&b[1]>0),id+' no rail cap');
 const end=bars.length,gate=plan.boardingGate;if(gate)assert(!bars.some(({a,b})=>a[1]>0&&b[1]>0&&(a[0]-o.center)*gate.side>0&&Math.abs((a[2]+b[2])/2-gate.z)<gate.half),id+' boarding gate blocked');
 const count=drawVisitorRig(batch,o,plan,p,shade),target={hearthbell:2,patchwake:1,crownhold:3}[id]||0;assert.equal(count,target);
 if(target){const actual=bars.slice(end).filter(({a,b})=>a[1]===0&&a[0]===b[0]&&a[2]===b[2]);assert.equal(actual.length,target);assert.equal(Math.max(...actual.map(v=>v.b[1])),Math.max(...p.masts.filter(m=>!m.broken).map(m=>m.h*p.actorScale)))}
 console.log('PASS',id,'hull depth',bottom.toFixed(2),'hull triangles',tri.length,'rail and rig bars',bars.length,'masts',count);
}
