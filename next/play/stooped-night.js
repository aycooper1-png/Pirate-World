'use strict';
// 091 · The Stooped (V10) in the open world, by the rules of stooped-placement.mjs: in the dark, one or two, never in the first hour of a voyage, never near a town, a lamp or children.
// Nothing here is saved: they are weather, not a story. A lamp, a town or the morning drives them off.
{
const P=Play,R=()=>globalThis.pirateStooped,N=P.stoopedNight={};
let s=null,foes=new Map(),sign=0,off=[];
const lived=k=>k!=='ruins'&&k!=='fossil'&&k!=='falls';
// How dark it is, by the island's own clock: 0 by day, 1 in the middle of the night.
const darkness=N.darkness=b=>{const h=((P.clock(P.time*1000,b)/360000)%1+1)%1;return Math.max(0,Math.min(1,Math.min(h-.33,.77-h)/.09))};
// The way to the edge of the nearest place where people live. Children never leave those, and every lamp stands in one.
const people=N.people=(b,x,z)=>{let d=Infinity;for(const o of b.sites||[])if(lived(o.kind))d=Math.min(d,Math.hypot(b.x+o.x-x,b.y+o.z-z)-(o.radius||110));for(const o of P.wild?.light?.()?[P.wild.light()]:[])d=Math.min(d,Math.hypot(o.x-x,o.z-z));return d};
const quiet=b=>!!b&&P.on&&!P.roam&&!P.cave&&!P.ship?.aboard&&!P.ship?.trip&&!P.busy()&&!atlas&&!book.open&&b.name!=='Test Island'&&!P.near&&!(P.goal?.x!=null&&P.far(P.goal.x,P.goal.z)<132)&&!P.foes.some(f=>f.group!=='stooped');
const place=(b,x,z)=>{const d=people(b,x,z);return {inLitTown:d<=0,childDistance:d,litTownDistance:d,lampDistance:d}};
function sites(b){const m=P.me(),h=P.ground(m.x,m.z),l=[];
 for(let i=0;i<12;i++){const a=yaw+(i%2?1:-1)*(.5+i*.21),r=27+(i*7)%27,x=m.x+Math.sin(a)*r,z=m.z-Math.cos(a)*r;
  const land=islandAt(x,z)===b;let clear=land&&!vista.blocked(x,z)&&Math.abs(P.ground(x,z)-h)<9;
  for(let k=1;clear&&k<6;k++){const u=m.x+(x-m.x)*k/6,v=m.z+(z-m.z)*k/6;if(islandAt(u,v)!==b||vista.blocked(u,v))clear=false}
  l.push({id:'p'+i,x,z,distance:r,land,clear,darkness:darkness(b),...place(b,x,z)})}
 return l}
const forget=N.reset=()=>{s=null;foes.clear();sign=0;off=[]};
P.parts.push({combat:true,tick(dt){
 if(!R()||!P.on)return;s??=R().startStooped();
 const b=P.land(),m=P.me();
 for(const [id,f] of foes)if(!P.foes.includes(f)){foes.delete(id);R().finishStooped(s,id);if(f.hp<=0&&!P.save.log.some(l=>l.where==='The Stooped'))P.log('The Stooped','Bent double, and still in an apron. Somebody’s baker, once. They don’t come near a lamp.')}
 const ok=quiet(b);
 // What walks up from the dark is heard first: a dragging step, then a breath of quiet, then it comes.
 if(sign>0){sign-=dt;if(!ok){off=[];sign=0;for(const a of [...s.active])if(!foes.has(a.id))R().finishStooped(s,a.id);return}if(sign<=0){for(const a of off){const f=P.spawn(a.kind,a.x,a.z,{group:'stooped',t:1.2});if(f)foes.set(a.id,f);else R().finishStooped(s,a.id)}off=[]}return}
 const own=b?place(b,m.x,m.z):null;
 if(!foes.size&&(!ok||!walking))return;
 const c={voyageSeconds:Math.max(P.save.secs||0,P.save.strands>=5?3600:0),dark:!!b&&darkness(b)>=R().STOOP.darkness,onLand:!!b&&!P.ship?.aboard,safe:!b||!ok&&!foes.size,...own,active:[...foes].map(([id,f])=>({id,present:P.foes.includes(f)&&f.hp>0,dark:!!b&&darkness(b)>=.5,...(b?place(b,f.x,f.z):{})}))};
 const rolls=Array.from({length:6},()=>(N.random||Math.random)());
 for(const e of R().tickStooped(s,dt,c,!foes.size&&s.wait<=dt&&b?sites(b):[],rolls)){
  if(e.type==='leave')for(const id of e.ids){const f=foes.get(id);foes.delete(id);if(f&&f.hp>0)f.fear=4}
  if(e.type==='spawn'){off.push(e.actor);sign=1.6;P.sound('warn')}
 }
}});
N.state=()=>({s,foes:[...foes.values()],sign,off});
}
