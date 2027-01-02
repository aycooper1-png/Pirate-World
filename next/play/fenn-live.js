'use strict';
// 207 · Fenn's signed, non-combat paper errand. No canonical names or flags.
(function(g){
const C=Object.freeze({papers:['paper-a','paper-b','paper-own'],own:'paper-own',hold:1.4,smokeRadius:3.8,smokeDuration:3,smokeLife:5.5,smokeSpeed:3.2,tell:1.1});
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),valid=p=>Number.isFinite(p?.x)&&Number.isFinite(p?.z),clamp=x=>Math.max(0,Math.min(1,x));
function create(x,z){return valid({x,z})?{home:{x,z},pos:{x,z:z-7},flame:{x,z:z+11},nodes:[{x:x-12,z:z+1},{x:x+12,z:z+1},{x,z:z-15}],burned:[],carried:null,progress:0,phase:'recover',power:true,clock:0,elapsed:0,cue:'watch',face:0,cloud:null,forgot:0}:null}
function eligible(s){return !!s&&s.phase==='complete'&&s.power===false&&s.burned.length===3&&s.burned[2]===C.own&&new Set(s.burned).size===3&&C.papers.every(p=>s.burned.includes(p))&&s.carried===null}
function take(s,id,m){const i=C.papers.indexOf(id);if(s?.phase!=='recover'||s.carried||i<0||!valid(m)||dist(m,s.nodes[i])>4.5||s.burned.includes(id)||(id===C.own&&s.burned.length!==2))return false;s.carried=id;s.progress=0;return true}
function hold(s,dt,m,held){if(!s||s.phase!=='recover'||!s.carried||!valid(m)||dist(m,s.flame)>4.5||!held){if(s)s.progress=0;return false}if(!Number.isFinite(dt)||dt<=0)return false;s.progress+=Math.min(dt,.1);if(s.progress+1e-8<C.hold)return false;const id=s.carried;if(s.burned.includes(id)||id===C.own&&s.burned.length!==2){s.progress=0;return false}s.burned.push(id);s.carried=null;s.progress=0;if(id===C.own){s.phase='complete';s.power=false;s.cue='small';s.cloud=null;s.forgot=0}return true}
function advance(s,dt,m){if(!s||s.phase!=='recover'||!valid(m)||!Number.isFinite(dt)||dt<=0)return;dt=Math.min(.1,dt);s.clock+=dt;s.elapsed+=dt;s.forgot=Math.max(0,s.forgot-dt);s.face=Math.atan2(m.x-s.pos.x,m.z-s.pos.z);
 if(s.cue==='watch'&&s.elapsed>=3){s.cue='smokeTell';s.elapsed=0}else if(s.cue==='smokeTell'&&s.elapsed>=C.tell){s.cue='smoke';s.elapsed=0;s.cloud={x:s.pos.x,z:s.pos.z,t:0}}else if(s.cue==='smoke'&&s.elapsed>=.75){s.cue='watch';s.elapsed=0}
 if(s.cloud){const q=s.cloud;q.t+=dt;const d=dist(q,m);if(d>.15){const v=Math.min(d,C.smokeSpeed*dt);q.x+=(m.x-q.x)*v/d;q.z+=(m.z-q.z)*v/d}if(dist(q,m)<C.smokeRadius)s.forgot=C.smokeDuration;if(q.t>=C.smokeLife)s.cloud=null}
}
g.pirateFennLive=Object.freeze({C,create,take,hold,advance,eligible,clamp});
if(typeof Play==='undefined')return;
const P=Play,H=P.fennTest={on:false};let s=null,held=null;const test=()=>P.test&&P.land()?.name==='Test Island'&&!P.ship?.aboard&&!P.cave;
const label='Hold paper in the flame',offer=(label,fn)=>{if(!P.near||P.near.d>-1)P.near={label,d:-1,fn}};
const forgotten=()=>document.body.classList.toggle('fenn-forgotten',!!(H.on&&s?.forgot>0));
const release=()=>{held=null;if(s)s.progress=0};
const nearFlame=()=>!!(H.on&&s?.carried&&P.near?.label===label&&!P.busy()&&dist(P.me(),s.flame)<=4.5);
// Capture the physical control before UI calls P.act. Leaving range, release,
// cancel, focus loss and closing the test all interrupt the uninterrupted hold.
document.addEventListener('pointerdown',e=>{if(e.button===0&&e.target.closest?.('#act')&&nearFlame()){held=e.pointerId;try{e.target.closest('#act').setPointerCapture(e.pointerId)}catch{}}},true);
for(const type of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(type,e=>{if(held===e.pointerId)release()},true);
window.addEventListener('keydown',e=>{if(!e.repeat&&['KeyC','Enter','Space'].includes(e.code)&&nearFlame()){held=e.code;e.preventDefault()}},true);
window.addEventListener('keyup',e=>{if(held===e.code)release()},true);window.addEventListener('blur',release);document.addEventListener('visibilitychange',()=>{if(document.hidden)release()});
H.state=()=>s;H.stop=()=>{if(!H.on)return;H.on=false;release();s=null;forgotten();P.ui.bar(null)};
H.start=(x,z)=>{if(!test()||!valid({x,z}))return false;H.stop();for(const k of ['haganFight','magnusFight','brackenFight','hollowFight','unlitFight','idrisFight','osricFight','staticFight','plumbFight','constantFight'])P[k]?.stop();P.foes=[];P.shots=[];s=create(x,z);H.on=true;P.ui.note('Bring each paper to the flame. Leave Fenn’s own paper until last.',3200);return true};
P.parts.push({combat:true,tick(dt){if(!H.on)return;if(!test()||P.falling||dist(s.home,P.me())>76){H.stop();return}if(P.busy()){release();return}const m=P.me();if(s.phase==='complete'){P.ui.bar(null);forgotten();return}advance(s,dt,m);forgotten();
 if(!s.carried){for(let i=0;i<C.papers.length;i++){const id=C.papers[i];if(s.burned.includes(id)||dist(m,s.nodes[i])>4.5)continue;const own=id===C.own;if(own&&s.burned.length!==2)offer('His own paper must be last',()=>{P.ui.note('Bring the other papers to the flame first.',1800);return false});else offer(own?'Take Fenn’s paper':'Take the paper',()=>{if(!take(s,id,P.me()))return false;P.sound('find');P.ui.note('Carry it to the flame and hold the button.',2200);return true})}}
 else if(dist(m,s.flame)<=4.5)offer(label,()=>{P.ui.note('Hold without moving away.',1200);return true});
 const burning=!!(s.carried&&held!==null&&dist(m,s.flame)<=4.5);if(!burning&&held!==null)release();if(hold(s,dt,m,burning)){release();P.sound('find');if(eligible(s)){P.ui.bar(null);P.ui.note('The last paper is gone. Fenn stands quietly in his coat.',3000)}else P.ui.note('The paper is gone.',1600)}
 if(s.phase==='recover')P.ui.bar('Papers · '+s.burned.length+'/3'+(burning?' · hold':''),(s.burned.length+clamp(s.progress/C.hold))/3)
},draw(l){if(!H.on||!s||!test())return;const cue=s.phase==='complete'?'small':s.cue,t=cue==='smokeTell'?clamp(s.elapsed/C.tell):clamp(s.elapsed/.75);l.push({id:'fenn-keeper-view',kind:'fenn',...s.pos,rot:s.face,cue:{kind:cue,t}});l.push({id:'fenn-flame',kind:'flame',...s.flame,y:P.ground(s.flame.x,s.flame.z)+1,size:1.5});l.push({id:'fenn-flame-ring',kind:'mark',...s.flame,size:3,tint:'#f5aa56',fill:.35});
 for(let i=0;i<C.papers.length;i++){const id=C.papers[i];if(s.burned.includes(id))continue;const carry=s.carried===id,p=carry?P.me():s.nodes[i];l.push({id:'fenn-paper-'+i,kind:'namepaper',...p,rot:carry?yaw:0,burn:carry?clamp(s.progress/C.hold):0})}
 if(s.cloud)l.push({id:'fenn-name-smoke',kind:'namesmoke',x:s.cloud.x,z:s.cloud.z,text:'remember',fade:clamp((C.smokeLife-s.cloud.t)/.7)})
}});
})(globalThis);
