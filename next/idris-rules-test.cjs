const assert=require('node:assert/strict');require('./play/idris-fight.js');
const I=pirateIdris,all={listen:5,hold:5,press:5},islands=['A','B','C','D','E','A'],records={A:{done:1,choice:'tie'},B:{done:1,choice:'loose',made:1},C:{done:1,choice:'tie'},D:{done:1,choice:'destroy',made:1},E:{done:1,choice:'untie'},F:{done:1,choice:'tie'}};
let n=0;for(let l=0;l<=5;l++)for(let h=0;h<=5;h++)for(let p=0;p<=5;p++)for(const end of [false,true]){const e=I.conditions({tiers:{listen:l,hold:h,press:p},end,islands,records});assert.equal(e.eligible,end&&l===5&&h===5&&p===5);assert.equal(e.kept,3);assert.equal(e.total,5);n++}
assert(!I.conditions({end:true,tiers:all,records,islands:['A','D']}).eligible);assert(!I.conditions({end:true,tiers:all}).eligible);
const m={x:0,z:0},s=I.create(0,0);let events=[];for(let i=0;i<100;i++)events.push(...I.advance(s,1/60,m));assert.equal(events[0].kind,'tell');assert.equal(events[1].kind,'pulse');assert(events[1].hit);assert(!I.secure(s,1,s.nodes[1]));assert(!I.secure(s,0,m));assert(I.secure(s,0,s.nodes[0]));assert(!I.secure(s,0,s.nodes[0]));
for(let i=0;i<400;i++){const e=I.advance(s,1/60,{x:23,z:23});for(const a of e)if(a.kind==='pulse')assert(a.hit)}
assert(s.cycle>=2);while(s.phase!=='recover')I.advance(s,.05,m);assert(I.secure(s,1,s.nodes[1]));assert(I.secure(s,2,s.nodes[2]));assert(s.done);assert.deepEqual(I.advance(s,.1,m),[]);
const a=I.create(0,0);while(a.phase!=='tell')I.advance(a,.05,m);let warned={...a.plan},es=[];while(a.phase==='tell')es.push(...I.advance(a,.05,{x:20,z:20}));assert.deepEqual(warned,m);assert(!es[0].hit);assert(!I.secure(a,0,{x:Infinity,z:Infinity}));
console.log('Idris rules PASS',n,'tier/end combinations, distinct strand majority, committed tell/dodge, ordered knots, cleanup');
