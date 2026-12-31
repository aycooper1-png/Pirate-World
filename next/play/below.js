'use strict';
// Under the islands: caves, holds, crypts. A small maze of rooms from a seed, the same every time.
{
const P=Play,cell=13;
P.dig=(seed,size=3,theme)=>{
 // Rooms on a coarse grid, joined by a spanning tree and one or two loops.
 const r=P.seed(seed),n=size,m=Math.max(2,size-1),room=3,step=5,w=n*step+1,h=m*step+1,g=Array.from({length:h},()=>Array(w).fill('#'));
 const at=(i,j)=>[1+i*step,1+j*step],seen=new Set(['0,0']),stack=[[0,0]],links=[],dist={'0,0':0};
 while(stack.length){
  const [i,j]=stack[stack.length-1],o=[[1,0],[-1,0],[0,1],[0,-1]].map(d=>[i+d[0],j+d[1]]).filter(([a,b])=>a>=0&&b>=0&&a<n&&b<m&&!seen.has(a+','+b));
  if(!o.length){stack.pop();continue}
  const q=o[Math.floor(r()*o.length)];seen.add(q+'');dist[q+'']=dist[i+','+j]+1;links.push([[i,j],q]);stack.push(q)
 }
 if(n>2)links.push([[1,0],[1,1]]);
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){const [x,y]=at(i,j);for(let a=0;a<room;a++)for(let b=0;b<room;b++)if(!(r()<.12&&(a!==1&&b!==1)))g[y+b][x+a]='.';g[y+(r()<.5?0:2)][x+(r()<.5?0:2)]='*'}
 for(const [[a,b],[c,d]] of links){const [x,y]=at(a,b),[u,v]=at(c,d);if(b===d)for(let k=Math.min(x,u)+2;k<=Math.max(x,u);k++)g[y+1][k]='.';else for(let k=Math.min(y,v)+2;k<=Math.max(y,v);k++)g[k][x+1]='.'}
 const rooms=[...seen].map(k=>{const [i,j]=k.split(',').map(Number),[x,y]=at(i,j);return {x:(x+1)*cell,z:(y+1)*cell,d:dist[k]}}).sort((a,b)=>a.d-b.d);
 return {map:g.map(l=>l.join('')),rooms}
};
P.enterCave=(b,o)=>{
 const plan=o.plan,{map,rooms}=plan||P.dig(b.name+(o.seed||''),o.size||3),unit=plan?.cell||cell,r=plan?.radius||1.6,solid=(x,z)=>{
  if(plan?.outline)return pirateFleetLayout.deckBlocked(plan,x,z);
  for(const [u,v] of [[r,0],[-r,0],[0,r],[0,-r]]){const c=map[Math.round((z+v)/unit)]?.[Math.round((x+u)/unit)];if(c==null||c==='#')return true}
  return !!plan?.fixtures?.some(f=>Math.abs(x-f.x)<f.w/2+r&&Math.abs(z-f.z)<f.d/2+r)
 };
 vista.stage.enter(map,o.theme||'cave',unit,plan);
 P.cave={b,x:rooms[0].x,z:rooms[0].z,rooms,solid,map,unit,dark:o.dark,name:o.name,from:{x:player.x,y:player.y},ownShip:!!o.ownShip,plan};
 yaw=0;pitch=.45;dir=-Math.PI/2;P.ui.meter(null);P.ui.tone(o.tone||'',plan?.boarding?.18:o.dark?.75:.25);P.ui.title(plan?.boarding?'Across the hooks':b.name,o.name||'Below')
};
P.leaveCave=()=>{if(!P.cave)return;const c=P.cave;P.cave=null;vista.stage.leave();player.x=c.from.x;player.y=c.from.y;P.foes=[];P.shots=[];const r=P.rule;P.ui.tone(r?.tone||'',r?.dark?r.dark:0)};
// Pick an open, reachable cell on the approach to this room, outside fight activation.
P.caveRestartSpot=s=>{
 const c=P.cave;if(!c||!c.map||c.ownShip||c.plan?.visitor||c.plan?.boarding)return null;
 const spec=s?.at??[].concat(s?.near||[])[0]??'start',g=P.caveSpot(spec),u=c.unit;
 const start=c.rooms[0],key=(x,z)=>x+','+z,point=(x,z)=>({x:x*u,z:z*u});
 const queue=[[Math.round(start.x/u),Math.round(start.z/u)]],seen=new Map([[key(...queue[0]),null]]);
 let best=null,fallback=null,score=Infinity,far=-1,goalCell=null;
 for(let i=0;i<queue.length;i++){
  const [x,z]=queue[i],p=point(x,z),d=Math.hypot(p.x-g.x,p.z-g.z);if(d<1)goalCell=[x,z];
  const wide=[[0,0],[2,0],[-2,0],[0,2],[0,-2]].every(([a,b])=>!c.solid(p.x+a,p.z+b));
  if(wide){if(d>far){far=d;fallback=p}
   // Prefer an unobstructed approach cell 26–45 units from the objective.
   if(d>=26){const n=Math.abs(d-33)+i*.004;if(n<score){score=n;best=p}}}
  for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){
   const v=x+a,w=z+b,k=key(v,w);if(seen.has(k))continue;
   if(c.solid(v*u,w*u)||c.solid((x+v)*u/2,(z+w)*u/2))continue;seen.set(k,[x,z]);queue.push([v,w])
  }
 }
 // Follow the actual shortest connected approach from the entrance; do not choose a nearby cell across a wall.
 for(let q=goalCell;q;q=seen.get(key(...q))){
  const p=point(...q),d=Math.hypot(p.x-g.x,p.z-g.z);
  if(d>=26&&d<55&&[[0,0],[2,0],[-2,0],[0,2],[0,-2]].every(([a,b])=>!c.solid(p.x+a,p.z+b)))return p
 }
 return best||fallback||(!c.solid(start.x,start.z)?{x:start.x,z:start.z}:null)
};
// 'a','b','c'… the rooms from near to far; 'end' the farthest.
P.caveSpot=k=>{const r=P.cave.rooms;if(k==='end')return r[r.length-1];if(k==='start')return r[0];const i=typeof k==='string'?k.charCodeAt(0)-96:1;return r[Math.min(r.length-1,Math.max(1,i))]||r[0]};
}
