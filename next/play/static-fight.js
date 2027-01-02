'use strict';
// C53 · Test Island proxy of the KEEP conditions. No canonical save,
// actual Ordo result, Gale Abbey state, new power or recruitment is written.
(function(g){
const names=Object.freeze(['wind','bell','bird']),reach=5;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const valid=p=>Number.isFinite(p?.x)&&Number.isFinite(p?.z);
function eligible({ordoFallen=false,defeated=false,abbeyMoving=false,likedChange=false}={}){
 return ordoFallen===true&&defeated===true&&abbeyMoving===true&&likedChange===true
}
function create(x,z){return {home:{x,z},stage:'locked',ordoFallen:false,defeated:false,abbeyMoving:false,likedChange:false,released:[],nodes:[{x:x-13,z:z+9},{x:x+13,z:z+9},{x,z:z-14}]}}
function unlock(s,explicit){if(!s||s.stage!=='locked'||explicit!==true)return false;s.ordoFallen=true;s.stage='duel';return true}
function defeat(s,proof){if(!s||s.stage!=='duel'||proof!==true||!s.ordoFallen)return false;s.defeated=true;s.stage='restore';return true}
function release(s,i,m){if(!s||s.stage!=='restore'||!Number.isInteger(i)||!s.nodes[i]||!valid(m)||dist(m,s.nodes[i])>reach||s.released.includes(i))return false;
 s.released.push(i);if(s.released.length===names.length){s.abbeyMoving=true;s.stage='show'}return true}
function show(s,m,accepted){if(!s||s.stage!=='show'||!valid(m)||dist(m,s.home)>reach||accepted!==true||!s.abbeyMoving)return false;s.likedChange=true;s.stage='complete';return eligible(s)}
g.pirateStatic=Object.freeze({names,reach,eligible,create,unlock,defeat,release,show});
if(typeof Play==='undefined')return;
const P=Play,H=P.staticFight={on:false};let s=null,foe=null;
const test=()=>P.test&&P.land()?.name==='Test Island'&&!P.cave&&!P.ship?.aboard;
H.stop=()=>{if(!H.on)return;H.on=false;P.clearFoes('static-proxy');foe=s=null;P.ui.bar(null)};
H.start=(x,z)=>{if(!test()||![x,z].every(Number.isFinite))return false;H.stop();
 for(const k of ['haganFight','magnusFight','brackenFight','hollowFight','unlitFight','idrisFight','osricFight','plumbFight','constantFight','fennTest'])P[k]?.stop();
 P.foes=[];P.shots=[];s=create(x,z);H.on=true;
 P.ui.note('Static · condition rehearsal. Loyal to Ordo until his fall. Walk to the centre to simulate that prerequisite.',4500);return true};
H.state=()=>s;H.foe=()=>foe;
const offer=(label,fn)=>{if(!P.near||P.near.d>-1)P.near={label,d:-1,fn}};
P.parts.push({combat:true,tick(){
 if(!H.on)return;if(!test()||P.falling||dist(s.home,P.me())>76){H.stop();return}if(P.busy())return;
 const m=P.me();
 if(s.stage==='locked'&&dist(s.home,m)<=reach)offer('Test: Ordo has fallen',()=>{
  if(!H.on||!unlock(s,true))return false;
  foe=P.spawn('duelist',s.home.x,s.home.z-8,{name:'Static · proxy',hp:10,group:'static-proxy',tint:'#8f99a0',tint2:'#b5b5ac',size:1.15});
  if(!foe){H.stop();P.ui.note('No room for the test opponent. Try the sign again.',1800);return false}
  P.ui.note('Defeat the proxy, then make the still places move again.',2400);return true});
 if(s.stage==='duel'&&foe&&foe.hp<=0&&defeat(s,true)){P.ui.note('The proxy falls. Release the three still places.',2400);P.ui.bar(null)}
 if(s.stage==='restore'){P.ui.bar('Gale Abbey rehearsal · '+s.released.length+'/3',s.released.length/3);
  for(let i=0;i<s.nodes.length;i++)if(!s.released.includes(i)&&dist(s.nodes[i],m)<=reach)
   offer('Release the still '+names[i],()=>{if(!H.on||!release(s,i,P.me()))return false;P.sound('find');P.ui.note(s.abbeyMoving?'Movement returns. Show him one good change.':'It moves again.',1600);return true})}
 if(s.stage==='show'&&dist(s.home,m)<=reach)offer('Test: show the change he likes',()=>{if(!H.on||!show(s,P.me(),true))return false;P.ui.bar(null);P.sound('win');P.ui.note('Condition rehearsal complete. No story flag or crew reward.',3500);return true})
 },draw(l){if(!H.on||!s||!test())return;
  if(s.stage==='locked'||s.stage==='show')l.push({id:'static-test-centre',kind:'mark',...s.home,size:4.5,tint:s.stage==='locked'?'#b1b4c4':'#9ccc85',fill:.5});
  if(s.stage==='restore'||s.stage==='show'||s.stage==='complete')for(let i=0;i<s.nodes.length;i++){
   const q=s.nodes[i],on=s.released.includes(i);l.push({id:'static-test-node'+i,kind:'mark',...q,size:3.5,tint:on?'#9ccc85':'#a2a6b1',fill:on?1:.25});
   l.push({id:'static-test-turn'+i,kind:'strand',...q,size:.7,rot:on?P.time*.65:0,tint:on?'#9ccc85':'#a2a6b1',tint2:'#e1e2d9'})
  }
 }});
})(globalThis);
