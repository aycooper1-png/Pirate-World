'use strict';
// 062 · The watch of Greyglass Roads, the fortress port on Bosun (031j). Bigger than Breakwater: two gates, more guards, a better chest.
import('../fortress-port.js').then(({fortressLayout:L})=>{
const P=Play,isle=()=>P.isle('Bosun'),at=()=>{const b=isle(),s=b.fortressPort;return {x:b.x+s.x,z:b.y+s.z}},here=()=>P.land()===isle()&&!P.cave&&!P.ship?.aboard;
// The layout counts v out to sea; the watch counts it like the chart.
const flip=a=>a.map(([u,v])=>[u,-v]),door=id=>L.doors.find(d=>d.id===id),pirate=()=>P.save.side==='pirate';
// Three rounds a little aside from the handoff: clear of a lamp, of the chest, and inside the shut land gate.
const rounds={'sea-right':[[21,-63],[27,-91],[11,-103],[11,-63]],stores:[[-19,113],[-19,159],[-9,159],[-9,111]],road:[[9,163],[-9,163]]};
const ranks={stores:1,road:1,court:0},doors=[
 ...L.gates.map(g=>({id:'gate-'+g.id,u:g.u,v:-g.v,w:g.w,rank:0,label:g.label,kind:'fortgate',gone:1,key:true})),
 {id:'stores',u:door('stores').u,v:-door('stores').v,rank:1,label:'the arsenal',enter:()=>P.stationRoom('stores',0),things:[{id:'powder',x:30.1,z:29.5,label:'Pour water on the powder',do(w){w.wet=1},note:'No pistols tonight, and fewer of them ready to come.'}]},
 {id:'command',u:door('command').u,v:-door('command').v,rank:3,label:'the signal office',enter:()=>P.stationRoom('command',0),things:[{id:'hook',x:6.5,z:25,label:'Take the spare key',not:w=>!!w.key,do(w){w.key=1},note:'The spare key. It opens everything here.'}]}];
(P.watches=P.watches||[]).push({id:'greyglass',waves:3,reach:L.reach,on:()=>here()&&pirate(),at,
 inside:(u,v)=>Math.abs(u)<185&&v>-112&&v<200&&(P.air?.on?P.air.y:P.walkHeight(P.me().x,P.me().z))<25,
 posts:[...L.posts.map(p=>({path:rounds[p.id]||flip(p.path),speed:7,rank:ranks[p.id]||0})),{path:[[44,111]],rank:2,kind:'duelist',name:'The officer of the watch',key:1,range:24}],
 doors,gates:[[0,168],[-30,100],[30,100],[0,-40]],lamps:[[-23,143],[43,108]],
 box:{u:L.box.u,v:-L.box.v,label:L.box.label,pins:5,lift:1.6,got:'The dispatches of the whole fleet. Now out, the way you like.',had:()=>!!P.save.flags.greyglassBox},
 done(){P.save.flags.greyglassBox=1;P.coins(90);P.fame?.(60,'for the dispatches of Greyglass Roads');P.log('Bosun','The dispatches are gone from Greyglass Roads, and every captain of the Four Seas has read them by now.');P.keep()}});
P.parts.push({combat:true,tick(){if(here()&&P.on&&!P.roam&&P.save.side==='marine'){const o=at();for(const k of ['stores','command']){const d=door(k);P.stationDoor(o.x+d.u,o.z-d.v,k,k==='stores'?'the arsenal':'the signal office',d.rank,0)}}}})
});
