// 171 · The headquarters on foot, without a browser: route, steps, edges, doors, and the sea side unchanged.
const A=require('node:assert/strict'),L=require('./marine-hq-layout.js');
A.equal(L.walkClear(),true,JSON.stringify(L.walkClear()));
A.equal(L.walkClear(L.walkRoute.map(p=>({...p,u:-p.u}))),true,'the west side mirrors the east side');
A.equal(L.walkClear([{name:'road',u:0,v:-290},{name:'up',u:0,v:-230},{name:'through the hall',u:0,v:-160}]),true,'the land road leads up and through the hall');
for(const s of L.stairs)A(Math.abs(s.y1-s.y0)/s.n<=1.4,s.name+' has steps too high');
A((L.gateRise.y1-L.gateRise.y0)/L.gateRise.n<=1.4);
// Nobody falls or jumps between the levels: every edge that is not a stair is higher than a step.
for(const [a,b] of [[[60,-130],[60,-126]],[[140,-240],[147,-240]],[[151,100],[139,100]],[[100,278],[100,266]],[[40,-250],[14,-250]]])A(Math.abs(L.levelAt(...a)-L.levelAt(...b))>L.STEP,a+' -> '+b);
// From the yard the walls and the terrace are stone; from the wall walk they are floor.
A(L.stone(60,-131,.8,60,-110));A(L.stone(151,-150,.8,100,-100));A(!L.stone(151,-150,0,151,-120));A(!L.stone(0,-200,.8,0,-150));A(L.stone(45,-200,.8,0,-200));
A(L.navySolid(0,278,.8,false)&&!L.navySolid(0,278,.8,true));A(!L.hullPath({u:0,v:340},{u:0,v:180},20));A(L.hullPath({u:0,v:180},{u:0,v:340},20));
console.log('PASS headquarters on foot:',L.walkRoute.length,'places, both sides, land road, edges, doors, sea gate');
