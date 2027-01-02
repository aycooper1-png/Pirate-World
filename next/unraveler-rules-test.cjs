const assert=require('node:assert/strict');require('./play/unraveler-rules.js');const U=pirateUnraveler;
assert.equal(U.destructionStatus({destroyed:[],tales:{}}),'unknown');
assert.equal(U.destructionStatus({destroyed:[],tales:{a:{choice:'tie',made:1}},everDestroyedStrand:false,strandHistoryComplete:true}),'destroyed');
assert.equal(U.destructionStatus({destroyed:['a']}),'destroyed');assert.equal(U.destructionStatus({tales:{a:{choice:'destroy'}}}),'destroyed');
assert.equal(U.destructionStatus({everDestroyedStrand:true, destroyed:[] }),'destroyed');
assert.equal(U.destructionStatus({everDestroyedStrand:false,strandHistoryComplete:true}),'clean');
assert(!U.complete([],[]));assert(!U.complete(['a','a'],['a']));assert(!U.complete(['a','b'],['a','a']));
const m={traces:['a','b','c'],pages:['1','2','3','4']};
let n=0;
for(let t=0;t<8;t++)for(let p=0;p<16;p++)for(const d of ['clean','unknown','destroyed']){
 const s={traces:m.traces.filter((_,i)=>t&(1<<i)),pages:m.pages.filter((_,i)=>p&(1<<i)),destruction:d,appeared:false,readyDay:null};
 const yes=t===7&&p===15&&d==='clean';assert.equal(U.eligible(s,m),yes);
 assert(!U.observe(s,m,{day:5,onOwnDeck:true,morning:true,safe:true}));assert(!U.observe(s,m,{day:5,onOwnDeck:true,morning:true,safe:true}));
 assert(!U.observe(s,m,{day:6,onOwnDeck:false,morning:true,safe:true}));assert(!U.observe(s,m,{day:6,onOwnDeck:true,morning:false,safe:true}));assert(!U.observe(s,m,{day:6,onOwnDeck:true,morning:true,safe:false}));
 assert.equal(U.observe(s,m,{day:6,onOwnDeck:true,morning:true,safe:true}),yes);
 assert(!U.observe(s,m,{day:7,onOwnDeck:true,morning:true,safe:true}));n++;
}
console.log('PASS Unraveler:',n,'collection/history combinations and next-morning deck gates');
