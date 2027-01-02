'use strict';
// C55 · isolated condition/rewind contract; never rewrites live player time,
// damage, inventory, island history or canonical recruitment. Fractional
// minutes accumulate (one petal per minute); age phase is display only.
(function(g){
function eligible({ordoFallen=false,defeated=false,petals=0,old=false,dayEndedGently=false}={}){return ordoFallen===true&&defeated===true&&Number.isFinite(petals)&&petals>0&&petals<=10&&old===false&&dayEndedGently===true}
function create(){return {phase:'locked',ordoFallen:false,defeated:false,petals:10,spent:0,old:false,dayEndedGently:false}}
function unlock(s,proof){if(s?.phase!=='locked'||proof!==true)return false;s.ordoFallen=true;s.phase='duel';return true}
function rewind(s,minutes,{seen=false,touched=false,perfectDodge=false,returnStrike=false}={}){
 if(s?.phase!=='duel'||!Number.isFinite(minutes)||minutes<=0||minutes>10||seen!==true||touched!==true||returnStrike&&perfectDodge!==true)return false;
 const before=s.spent;s.spent+=minutes;s.petals=Math.max(0,10-Math.floor(s.spent+1e-9));if(before>=10||s.spent>10)s.old=true;return true
}
function defeat(s,proof){if(s?.phase!=='duel'||proof!==true)return false;s.defeated=true;s.phase=s.petals>0&&!s.old?'end-day':'ineligible';return true}
function endDay(s,gentle){if(s?.phase!=='end-day'||gentle!==true)return false;s.dayEndedGently=true;s.phase='complete';return eligible(s)}
g.pirateConstant=Object.freeze({eligible,create,unlock,rewind,defeat,endDay})
})(globalThis);
// Test Island rehearsal: two example seen-and-touched events are fixtures.
// No actual global time reversal, canonical chapter or recruitment.
if(typeof Play!=='undefined'){
(()=>{const P=Play,R=pirateConstant,H=P.constantFight={on:false};let s=null,foe=null,home=null,nodes=[];const test=()=>P.test&&P.land()?.name==='Test Island'&&!P.ship?.aboard&&!P.cave;const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);const offer=(label,fn)=>{if(!P.near||P.near.d>-1)P.near={label,d:-1,fn}};
H.state=()=>s;H.foe=()=>foe;H.nodes=()=>nodes;H.stop=()=>{if(!H.on)return;H.on=false;P.clearFoes('constant-proxy');s=foe=home=null;nodes=[];P.ui.bar(null)};
H.start=(x,z)=>{if(!test()||![x,z].every(Number.isFinite))return false;H.stop();for(const k of ['haganFight','magnusFight','brackenFight','hollowFight','unlitFight','idrisFight','osricFight','staticFight','plumbFight','fennTest'])P[k]?.stop();P.foes=[];P.shots=[];home={x,z};nodes=[{x:x-13,z:z+8,minutes:2},{x:x+13,z:z+8,minutes:10}];s=R.create();H.on=true;P.ui.note('Constant · condition rehearsal. Walk to the centre to simulate Ordo’s fall.',4000);return true};
P.parts.push({combat:true,tick(){if(!H.on)return;if(!test()||P.falling||distance(home,P.me())>76){H.stop();return}if(P.busy())return;const m=P.me();
 if(s.phase==='locked'&&distance(home,m)<=5)offer('Test: Ordo has fallen',()=>{if(!R.unlock(s,true))return false;foe=P.spawn('duelist',home.x,home.z-9,{group:'constant-proxy',name:'Constant · proxy',hp:12,tint:'#9da9a0'});if(!foe)H.stop();return !!foe});
 if(s.phase==='duel'&&foe?.hp<=0&&R.defeat(s,true)){P.ui.bar(null);P.ui.note(s.phase==='end-day'?'Petals remain. Let the good day end gently.':'No petals remain. The condition cannot be fulfilled.',3000)}
 if(s.phase==='duel'){P.ui.bar('Rehearsal petals · '+s.petals+'/10',s.petals/10);for(let i=0;i<nodes.length;i++)if(distance(nodes[i],m)<=5)offer('Test: rewind '+nodes[i].minutes+' seen minutes',()=>{if(!R.rewind(s,nodes[i].minutes,{seen:true,touched:true}))return false;P.sound('find');P.ui.note('Rule rehearsal: '+s.petals+' petals remain; live time unchanged.',2000);return true})}
 if(s.phase==='end-day'&&distance(home,m)<=5)offer('Let the good day end gently',()=>{if(!R.endDay(s,true))return false;P.sound('win');P.ui.bar(null);P.ui.note('Condition rehearsal complete. No story flag or reward.',3000);return true})
},draw(l){if(!H.on||!s||!test())return;if(['locked','end-day'].includes(s.phase))l.push({id:'constant-proxy-centre',kind:'mark',...home,size:4.5,tint:'#d2c5a2',fill:.5});if(s.phase==='duel')for(let i=0;i<nodes.length;i++)l.push({id:'constant-proxy-rewind'+i,kind:'mark',x:nodes[i].x,z:nodes[i].z,size:3.5,tint:i?'#bca8a0':'#c2d0b2',fill:.4})}});})();
}
