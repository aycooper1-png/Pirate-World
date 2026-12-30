// Original future-only constraint-tile study. Inspired by the WaveFunctionCollapse
// method in board/040-resources.md; no code or tiles from that project are used.
// Fix the globally connected room graph first, then collapse local shape/portal
// possibilities. Every matched portal opens exactly in both neighbouring tiles.
// Existing P.dig and all current cave seeds/save layouts are untouched.
const DIR=[[1,0],[-1,0],[0,1],[0,-1]],STEP=7,CELL=8;
const opposite=d=>d^1;
function random(seed){
 let a=2166136261;for(const c of String(seed))a=Math.imul(a^c.charCodeAt(0),16777619);
 return ()=>{a=(a+0x6d2b79f5)|0;let q=Math.imul(a^(a>>>15),1|a);q^=q+Math.imul(q^(q>>>7),61|q);return ((q^(q>>>14))>>>0)/4294967296}
}
const pick=(r,a)=>a[Math.min(a.length-1,Math.floor(r()*a.length))];
function graph(n,m,r){
 const count=n*m,edges=Array.from({length:count},()=>[false,false,false,false]),seen=new Set([0]),front=[];
 const neighbor=(i,d)=>{const x=i%n+DIR[d][0],y=Math.floor(i/n)+DIR[d][1];return x>=0&&x<n&&y>=0&&y<m?y*n+x:-1};
 const push=i=>DIR.forEach((_,d)=>{const j=neighbor(i,d);if(j>=0&&!seen.has(j))front.push([i,d,j])});
 const join=(i,d,j)=>{edges[i][d]=true;edges[j][opposite(d)]=true};
 push(0);
 while(seen.size<count){
  const k=Math.floor(r()*front.length),[i,d,j]=front.splice(k,1)[0];if(seen.has(j))continue;
  join(i,d,j);seen.add(j);push(j)
 }
 const extras=[];
 for(let i=0;i<count;i++)for(const d of [0,2]){const j=neighbor(i,d);if(j>=0&&!edges[i][d])extras.push([i,d,j])}
 const loops=Math.min(extras.length,Math.max(1,Math.floor(count*.17)));
 for(let k=0;k<loops;k++){const [i,d,j]=extras.splice(Math.floor(r()*extras.length),1)[0];join(i,d,j)}
 return {edges,neighbor,loops}
}
// Shape variants expand the central hub without adding disconnected pockets.
// A socket is represented by 0 (wall), 1 (narrow) or 3 (wide); all four
// directions are constrained by the edge graph, then matched bidirectionally.
const SHAPES=['round','chamber','gallery','alcoves','grotto','elbow'];
function domain(edge){
 let sockets=[[]];for(const open of edge)sockets=sockets.flatMap(a=>(open?[1,3]:[0]).map(w=>[...a,w]));
 return sockets.flatMap(s=>SHAPES.map(shape=>({shape,sockets:s})))
}
function collapse(edges,neighbor,r){
 const domains=edges.map(domain),chosen=Array(edges.length).fill(null);let propagation=0;
 while(chosen.some(x=>x===null)){
  let min=Infinity,options=[];
  for(let i=0;i<domains.length;i++)if(!chosen[i]){
   if(domains[i].length<min){min=domains[i].length;options=[i]}else if(domains[i].length===min)options.push(i)
  }
  const i=pick(r,options),v=pick(r,domains[i]);if(!v)throw Error('empty tile domain');chosen[i]=v;domains[i]=[v];
  const queue=[i];while(queue.length){
   const u=queue.pop();
   for(let d=0;d<4;d++){const j=neighbor(u,d);if(j<0)continue;
    const valid=new Set(domains[u].map(t=>t.sockets[d]));
    const a=domains[j].filter(t=>valid.has(t.sockets[opposite(d)]));
    if(!a.length)throw Error('incompatible cave sockets');
    if(a.length!==domains[j].length){domains[j]=a;queue.push(j);propagation++}
   }
  }
 }
 return {tiles:chosen,propagation}
}
function stamp(g,cx,cz,t,r){
 const rot=Math.floor(r()*4);
 const carve=(x,z)=>{g[cz+z][cx+x]='.'};
 for(let z=-2;z<=2;z++)for(let x=-2;x<=2;x++){
  let X=x,Z=z;for(let k=0;k<rot;k++)[X,Z]=[-Z,X];
  const a=Math.abs(X),b=Math.abs(Z);
  let floor=a<=1&&b<=1;
  switch(t.shape){
   case 'round':floor||=a+b<=3;break;
   case 'chamber':floor||=true;break;
   case 'gallery':floor||=a<=2&&b<=1;break;
   case 'alcoves':floor||=(a===2&&Z===0)||(b===2&&X===0);break;
   case 'grotto':floor||=(a+b<=3&&!(X===2&&Z===-1));break;
   case 'elbow':floor||=(X>=0&&b<=1)||(Z>=0&&a<=1);break;
  }
  if(floor)carve(x,z)
 }
 // A 3-wide socket creates a wide passage through the tile rim and arms.
 // Width is identical on both sides; the external moat of # remains untouched.
 t.sockets.forEach((w,d)=>{if(!w)return;const [a,b]=DIR[d],half=(w-1)/2;
  for(let k=0;k<=3;k++)for(let q=-half;q<=half;q++)carve(a*k+b*q,b*k-a*q)
 });
}
function flood(map,sx,sz){
 const h=map.length,w=map[0].length,dist=new Int32Array(h*w).fill(-1),parent=new Int32Array(h*w).fill(-1),start=sz*w+sx,q=[start];dist[start]=0;
 for(let k=0;k<q.length;k++){const i=q[k],x=i%w,z=Math.floor(i/w);
  for(const [a,b] of DIR){const X=x+a,Z=z+b,j=Z*w+X;if(X<0||X>=w||Z<0||Z>=h||map[Z][X]==='#'||dist[j]>=0)continue;dist[j]=dist[i]+1;parent[j]=i;q.push(j)}
 }
 return {dist,parent,visited:q.length,w};
}
export function cavePath(plan,from=plan.rooms[0],to=plan.rooms.at(-1)){
 const [sx,sz]=[Math.round(from.x/plan.cell),Math.round(from.z/plan.cell)],f=flood(plan.map,sx,sz);
 const end=Math.round(to.z/plan.cell)*f.w+Math.round(to.x/plan.cell);if(f.dist[end]<0)return [];
 const path=[];for(let k=end;k>=0;k=f.parent[k]){path.push([k%f.w*plan.cell,Math.floor(k/f.w)*plan.cell]);if(f.parent[k]<0)break}
 return path.reverse()
}
export function generateCave(seed,size=3){
 // No uncontrolled dimensions from persisted data or owner inputs.
 const n=Number.isFinite(size)?Math.max(2,Math.min(6,Math.floor(size))):3,m=Math.max(2,n-1),r=random('tile-v1:'+String(seed)),{edges,neighbor,loops}=graph(n,m,r);
 const {tiles,propagation}=collapse(edges,neighbor,r),w=n*STEP+2,h=m*STEP+2,g=Array.from({length:h},()=>Array(w).fill('#'));
 const centers=tiles.map((t,i)=>({x:4+i%n*STEP,z:4+Math.floor(i/n)*STEP}));
 tiles.forEach((t,i)=>stamp(g,centers[i].x,centers[i].z,t,r));
 const map=g.map(row=>row.join('')),f=flood(map,centers[0].x,centers[0].z);
 const rooms=centers.map(({x,z},i)=>({x:x*CELL,z:z*CELL,d:f.dist[z*w+x],tile:i})).sort((a,b)=>a.d-b.d||a.tile-b.tile);
 // The existing explicit stage-plan adapter requires a surface exit. At
 // most five lamps (rather than one light per chamber) keep the budget bounded.
 const exit={x:rooms[0].x,z:rooms[0].z},lamps=[];
 for(let i=0;i<Math.min(5,rooms.length);i++){
  const a=rooms[Math.round(i*(rooms.length-1)/Math.max(1,Math.min(5,rooms.length)-1))];
  lamps.push({x:a.x+CELL*.77,z:a.z+CELL*.77})
 }
 const plan={layout:'constraint-cave-v1',cell:CELL,radius:1.6,map,rooms,exit,lamps,tiles:tiles.map((t,i)=>({...t,center:centers[i]})),cols:n,rows:m,loops,propagation};
 if(rooms.some(a=>a.d<0)||f.visited!==map.join('').replace(/#/g,'').length)throw Error('disconnected cave');
 return plan
}
