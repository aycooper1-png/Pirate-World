'use strict';
// C54 · isolated condition contract, no canonical Iron Locks or Ordo writes.
(function(g){
function eligible({ordoFallen=false,defeated=false,rebuilt=false,withPeople=false,forMaster=true}={}){
 return ordoFallen===true&&defeated===true&&rebuilt===true&&withPeople===true&&forMaster===false
}
function create(sites){return {phase:'locked',sites:[...new Set(sites.filter(x=>typeof x==='string'&&x))],completed:[],ordoFallen:false,defeated:false,rebuilt:false,withPeople:false,forMaster:true}}
function unlock(s,proof){if(s?.phase!=='locked'||proof!==true||!s.sites.length)return false;s.ordoFallen=true;s.phase='duel';return true}
function defeat(s,proof){if(s?.phase!=='duel'||proof!==true)return false;s.defeated=true;s.phase='rebuild';return true}
function rebuild(s,id,{people,master}={}){if(s?.phase!=='rebuild'||!s.sites.includes(id)||s.completed.includes(id)||people!==true||master!==false)return false;
 s.completed.push(id);if(s.completed.length===s.sites.length){s.rebuilt=true;s.withPeople=true;s.forMaster=false;s.phase='complete'}return true}
g.piratePlumb=Object.freeze({eligible,create,unlock,defeat,rebuild});
})(globalThis);
// Test Island rehearsal uses ordinary combat engine + three shared work sites.
if(typeof Play!=='undefined'){
(()=>{const P=Play,R=piratePlumb,H=P.plumbFight={on:false};let s=null,foe=null,home=null,nodes=[];
const test=()=>P.test&&P.land()?.name==='Test Island'&&!P.cave&&!P.ship?.aboard;
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);const offer=(label,fn)=>{if(!P.near||P.near.d>-1)P.near={label,d:-1,fn}};
H.state=()=>s;H.foe=()=>foe;H.nodes=()=>nodes;
H.stop=()=>{if(!H.on)return;H.on=false;P.clearFoes('plumb-proxy');s=foe=home=null;nodes=[];P.ui.bar(null)};
H.start=(x,z)=>{if(!test()||![x,z].every(Number.isFinite))return false;H.stop();for(const k of ['haganFight','magnusFight','brackenFight','hollowFight','unlitFight','idrisFight','osricFight','staticFight','constantFight','fennTest'])P[k]?.stop();P.foes=[];P.shots=[];home={x,z};nodes=[{x:x-12,z:z+10},{x:x+12,z:z+10},{x,z:z-15}];s=R.create(['A','B','C']);H.on=true;P.ui.note('Plumb · condition rehearsal. Walk to the centre to simulate Ordo’s fall.',3500);return true};
P.parts.push({combat:true,tick(){if(!H.on)return;if(!test()||P.falling||distance(home,P.me())>76){H.stop();return}if(P.busy())return;const m=P.me();
 if(s.phase==='locked'&&distance(home,m)<=5)offer('Test: Ordo has fallen',()=>{if(!R.unlock(s,true))return false;foe=P.spawn('duelist',home.x,home.z-8,{group:'plumb-proxy',name:'Plumb · proxy',hp:12,tint:'#9f8d75'});if(!foe)H.stop();return !!foe});
 if(s.phase==='duel'&&foe?.hp<=0&&R.defeat(s,true))P.ui.note('The proxy falls. Work with people, not for a master.',2400);
 if(s.phase==='rebuild'){P.ui.bar('Iron Locks rehearsal · '+s.completed.length+'/3',s.completed.length/3);for(let i=0;i<nodes.length;i++)if(!s.completed.includes(s.sites[i])&&distance(nodes[i],m)<=5)offer('Build alongside the people',()=>{if(!R.rebuild(s,s.sites[i],{people:true,master:false}))return false;P.sound('find');if(s.phase==='complete'){P.ui.bar(null);P.ui.note('Condition rehearsal complete. No story flag or crew reward.',3000)}return true})}
},draw(l){if(!H.on||!s||!test())return;if(s.phase==='locked')l.push({id:'plumb-proxy-centre',kind:'mark',...home,size:4.5,tint:'#b8a48a',fill:.5});if(s.phase==='rebuild'||s.phase==='complete')for(let i=0;i<nodes.length;i++){const done=s.completed.includes(s.sites[i]);l.push({id:'plumb-proxy-site'+i,kind:'mark',...nodes[i],size:3.5,tint:done?'#9ccc85':'#bc9a71',fill:done?1:.3})}}});})();
}
