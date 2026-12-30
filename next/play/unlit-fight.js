'use strict';
// 092 · The Unlit (V8): a ring of lamps, by the rules of unlit-rules.mjs. He walks where it is dark and drinks the lamps; you carry the flame from one to the next until he has no road left.
// So far only on Test Island. Where and when he comes to the islands is a story, and stories wait for the owner.
{
const P=Play,R=()=>globalThis.pirateUnlit,U=P.unlitFight={on:false};
let flame=null,s=null,at=[],he=null,rest=0,reach=0,cool=0,told={},over=0,t=0,self=null;
const LIGHT=8.5,REACH=10,ROAD=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,0],[7,0],[7,2],[7,5]];
const say=(k,x)=>{if(told[k])return;told[k]=1;P.ui.note(x,4200)};
U.start=(x,z,r=26)=>{self=null;
 at=Array.from({length:8},(_,i)=>i===7?{x,z:z-1}:{x:x+Math.sin(i/7*Math.PI*2+Math.PI)*r,z:z-1+Math.cos(i/7*Math.PI*2+Math.PI)*r});
 // He begins at the far side, with one dark neighbour to step back into.
 s=R().startUnlit({lamps:at.map((_,i)=>({id:'L'+i})),links:ROAD.map(([a,b])=>['L'+a,'L'+b]),start:'L0',initialDark:['L1','L2','L6']});if(!s)return false;flame=null;
 he={...at[0],rot:0};rest=2.4;reach=0;cool=1.5;over=0;t=0;told={};U.on=true;P.sound('toll');say('go','The lamps are going out. Light a dark one from its neighbour, and leave him no dark road.');return true};
// For Spirit and its map (098): he has an engine of his own and isn't among P.foes.
(P.giants||=[]).push(()=>{if(!U.on||!s||!he){return self=null}self||=P.engineFoe({id:'the-unlit',kind:'unlit',boss:'The Unlit',x:he.x,z:he.z,size:3.6,wounded:()=>blow()});self.x=he.x;self.z=he.z;self.hp=over>0?0:1;return self});
U.stop=()=>{if(!U.on)return;P.engineFoe.gone(self);U.on=false;s=null;he=null;flame=null;P.ui.bar(null)};
U.state=()=>s;U.lamps=()=>at;U.he=()=>he;
const spot=id=>at[+id.slice(1)],lit=i=>s.lit.includes('L'+i);
// By a burning lamp he can't touch you.
const safe=U.safe=()=>{const m=P.me();return at.some((l,i)=>lit(i)&&Math.hypot(l.x-m.x,l.z-m.z)<LIGHT)};
// Every blow on his lamp tears him loose: he takes the lamps around him in one breath, and begins again.
function loose(hp){
 const q=R(),near=s.edges[s.at],dark=new Set([s.at,...near]);for(const i of [2,4,5,3])if(dark.size<5-(hp>1?1:0)+1)dark.add('L'+i);
 for(const start=s.at;;){const n=q.startUnlit({lamps:s.ids.map(id=>({id})),links:ROAD.map(([a,b])=>['L'+a,'L'+b]),start,initialDark:[...dark]});if(n){n.hp=hp;s=n;break}if(dark.size<3)break;dark.delete([...dark].pop())}
 for(const l of at)if(!lit(at.indexOf(l)))vista.stage.burst(l.x,P.ground(l.x,l.z)+6,l.z,8,'#ffcf87',3,5,.8);P.sound('roar');P.shake=.9;rest=1.1;reach=0;cool=1.4;flame=null;delete told.caught}
// A blow on him, from the sword or from any power, by the same rule: only when he has no road left.
function blow(){
 if(!U.on||over>0||!s)return false;const r=R().strikeUnlit(s,1);if(!r.hit){say('through','It goes through him. First take his roads away.');P.sound('miss');return false}
 P.sound('hit');P.shake=.5;vista.stage.burst(he.x,P.ground(he.x,he.z)+8,he.z,18,'#c9bfff',6,5,.7);
 if(r.broken){over=3.4;P.engineFoe.gone(self);P.sound('win');P.ui.bar(null);P.ui.note('His lamp breaks, and every light he took comes home.',4200)}else loose(s.hp);return true}
// Whoever carries fire, light or lightning lights a lamp much faster.
const quick=()=>['emberwake','daylace','copperflash'].includes(P.save.stray?.id)?.35:.85;
function choose(){
 const near=s.edges[s.at],m=P.me(),d=id=>Math.hypot(spot(id).x-m.x,spot(id).z-m.z);
 // He takes the lamp nearest to you if he can, otherwise he walks to where one still burns.
 const lamps=near.filter(id=>s.lit.includes(id)).sort((a,b)=>d(a)-d(b));for(const id of lamps)if(Math.random()<.8&&R().drinkUnlit(s,id)){P.sound('warn');return}
 const roads=R().darkRoads(s);if(roads.length)R().walkUnlit(s,roads.sort((a,b)=>d(a)-d(b))[Math.random()<.65?0:roads.length-1])}
P.parts.push({combat:true,tick(dt){
 if(!U.on)return;if(P.falling||P.cave||P.ship?.aboard||P.far(at[7].x,at[7].z)>130){U.stop();return}
 if(P.busy())return;t+=dt;cool=Math.max(0,cool-dt);
 if(over>0){over-=dt;if(over<=0)U.stop();return}
 const q=R(),m=P.me(),was=s.state;
 for(const e of q.tickUnlit(s,dt))if(e.type==='drunk'){P.sound('fall');const l=spot(e.id);vista.stage.burst(l.x,P.ground(l.x,l.z)+6,l.z,16,'#ffcf87',3,5,.9);rest=1.1}else rest=.45;
 const caught=q.unlitCue(s).vulnerable;if(caught&&was!=='caught')say('caught','No road left. Strike his lamp!');
 if(!s.move&&!caught){rest-=dt;if(rest<=0)choose()}
 // Where he is: on the road between two lamps, or beside his own.
 const a=spot(s.at),b=s.move&&s.state==='walk'?spot(s.move.to):null,u=b?Math.min(1,s.phaseTime/q.UNLIT.walkSeconds):0,k=u*u*(3-2*u),out=l=>{const dx=l.x-at[7].x,dz=l.z-at[7].z,n=Math.hypot(dx,dz)||1;return {x:l.x-(n>2?dx/n:0)*2.6,z:l.z-(n>2?dz/n:-1)*2.6}},A=out(a),B=b?out(b):A;
 const x=A.x+(B.x-A.x)*k,z=A.z+(B.z-A.z)*k,f=1-Math.exp(-dt*9);he.x+=(x-he.x)*f;he.z+=(z-he.z)*f;const face=s.state==='drink'?spot(s.move.to):b||m;he.rot+=P.turn(he.rot,Math.atan2(face.x-he.x,face.z-he.z))*(1-Math.exp(-dt*6));
 P.giants.forEach(g=>g());if(self)P.engineFoe.keep(self);
 // In the dark beside him it gets cold: the ring fills first, then it hurts. Light, or two steps, is enough.
 const d=Math.hypot(he.x-m.x,he.z-m.z);if(!caught&&cool<=0&&(reach>0||d<REACH&&!safe())){reach+=dt/1.25;if(reach>=1){reach=0;cool=2.4;if(d<REACH&&!safe())P.hurt(1,'It got dark.')}}else if(caught)reach=0;
 P.ui.bar(caught?'The Unlit · strike his lamp':'The Unlit · '+s.lit.length+' of 8 lamps burn',s.hp/q.UNLIT.lampHP);
 // The flame needs a moment to take: stay beside the lamp until the ring is full.
 if(flame){const l=at[flame.i],id='L'+flame.i;if(lit(flame.i)||Math.hypot(l.x-m.x,l.z-m.z)>6.6||!s.edges[id].some(n=>s.lit.includes(n)))flame=null;else if((flame.t+=dt/quick())>=1){flame=null;if(q.relightUnlit(s,id)){P.sound('find');rest=Math.max(rest,.35);vista.stage.burst(l.x,P.ground(l.x,l.z)+6,l.z,14,'#ffd98a',4,4,.7)}}}
 if(!P.near||P.near.d>-1){let best=null,bd=6.2;at.forEach((l,i)=>{const e=Math.hypot(l.x-m.x,l.z-m.z);if(!lit(i)&&e<bd){bd=e;best=i}});if(best!=null){const id='L'+best,can=s.edges[id].some(n=>s.lit.includes(n));if(can){if(flame?.i!==best)P.near={label:'Light the lamp',d:-1,fn:()=>{flame={i:best,t:0};P.sound('tap')}}}else say('far','This one needs a neighbour that still burns.')}}
},struck(m,face){
 if(!U.on||over>0||!s)return;const d=Math.hypot(he.x-m.x,he.z-m.z);if(d>12.5||d>4&&Math.abs(P.turn(face,Math.atan2(he.x-m.x,he.z-m.z)))>1.35)return;
 P.giants.forEach(g=>g());if(self)P.wound(self,1,false,false,'sword')
},draw(l){
 if(!U.on||!s||P.cave)return;const c=R().unlitCue(s);
 at.forEach((p,i)=>l.push({id:'unlit-lamp'+i,kind:'unlitlamp',x:p.x,z:p.z,lit:lit(i),size:1,rot:0}));
 l.push({id:'the-unlit',kind:'unlit',x:he.x,z:he.z,rot:he.rot,size:1,cue:{kind:c.kind==='walk'&&!s.move?'idle':c.kind,phase:c.phase,lamps:c.lamps},whole:over>0?Math.max(0,(over-1.9)/1.5):1});
 if(flame)l.push({id:'unlit-flame',kind:'mark',x:at[flame.i].x,z:at[flame.i].z,size:3.4,tint:'#ffcf87',fill:flame.t});
 if(reach>0&&(P.senses?.(2)??true))l.push({id:'unlit-cold',kind:'mark',x:he.x,z:he.z,size:REACH,fill:reach});
}});
}
