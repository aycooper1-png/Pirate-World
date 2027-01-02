'use strict';
// V6 · small name-paper errand contract; explicit manifest required.
// Test IDs are fixtures, not the names or canonical paper list.
(function(g){
function create(papers,own){const list=[...new Set((Array.isArray(papers)?papers:[]).filter(x=>typeof x==='string'&&x))];return typeof own==='string'&&list.includes(own)&&list.length>=2?{list,own,burned:[],phase:'recover',power:true}:null}
function burn(s,id,{verified=false,voluntary=false}={}){if(!s||s.phase!=='recover'||verified!==true||voluntary!==true||!s.list.includes(id)||s.burned.includes(id))return false;if(id===s.own&&s.burned.length!==s.list.length-1)return false;
 s.burned.push(id);if(id===s.own){s.power=false;s.phase='complete'}return true}
function eligible(s){return !!s&&s.phase==='complete'&&s.power===false&&s.burned.length===s.list.length&&s.burned.at(-1)===s.own&&new Set(s.burned).size===s.list.length&&s.list.every(x=>s.burned.includes(x))}
g.pirateFenn=Object.freeze({create,burn,eligible})
})(globalThis);
// The names/manifest below are deliberately anonymous test fixtures, not lore.
if(typeof Play!=='undefined'){
(()=>{const P=Play,R=pirateFenn,H=P.fennTest={on:false};let s=null,home=null,nodes=[];
const test=()=>P.test&&P.land()?.name==='Test Island'&&!P.ship?.aboard&&!P.cave;const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const offer=(label,fn)=>{if(!P.near||P.near.d>-1)P.near={label,d:-1,fn}};
H.state=()=>s;H.nodes=()=>nodes;H.stop=()=>{if(!H.on)return;H.on=false;s=home=null;nodes=[];P.ui.bar(null)};
H.start=(x,z)=>{if(!test()||![x,z].every(Number.isFinite))return false;H.stop();for(const k of ['haganFight','magnusFight','brackenFight','hollowFight','unlitFight','idrisFight','osricFight','staticFight','plumbFight','constantFight'])P[k]?.stop();P.foes=[];P.shots=[];home={x,z};nodes=[{x:x-11,z:z+8},{x:x+11,z:z+8},{x,z:z-13}];s=R.create(['fixture-A','fixture-B','fixture-own'],'fixture-own');H.on=true;P.ui.note('Fenn · anonymous rehearsal. Burn verified papers, his own last. No large fight.',4000);return true};
P.parts.push({combat:true,tick(){if(!H.on)return;if(!test()||P.falling||distance(home,P.me())>76){H.stop();return}if(P.busy()||s.phase!=='recover')return;P.ui.bar('Verified rehearsal papers · '+s.burned.length+'/'+s.list.length,s.burned.length/s.list.length);
for(let i=0;i<nodes.length;i++)if(!s.burned.includes(s.list[i])&&distance(nodes[i],P.me())<=5){const own=s.list[i]===s.own;if(own&&s.burned.length!==s.list.length-1){offer('His own paper must be last',()=>{P.ui.note('Recover and burn the other verified papers first.',1600);return false});continue}
 offer(own?'Burn his own paper last':'Burn verified paper',()=>{if(!R.burn(s,s.list[i],{verified:true,voluntary:true}))return false;P.sound('find');if(s.phase==='complete'){P.ui.bar(null);P.ui.note('Rehearsal complete: the paper power is gone. No story flag or reward.',3300)}return true})}
},draw(l){if(!H.on||!s||!test())return;for(let i=0;i<nodes.length;i++){const burned=s.burned.includes(s.list[i]);l.push({id:'fenn-proxy-paper'+i,kind:'mark',...nodes[i],size:2.7,tint:burned?'#a4a0a0':i===2?'#d8b485':'#e6dfc1',fill:burned?.12:.75})}}});})();
}
