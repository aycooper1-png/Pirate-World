import assert from 'node:assert/strict';
import {generateCave,cavePath} from './play/cave-tiles.mjs';
const shapes=new Set(),sockets=new Set(),unique=new Set();
let plans=0,tiles=0,floors=0,portals=0,longest=0,min=Infinity,max=0,loops=0,propagations=0;
for(const size of [2,3,4,5,6])for(let seed=0;seed<240;seed++){
 const p=generateCave('survey-'+seed,size);assert.deepEqual(p,generateCave('survey-'+seed,size));
 const {map,cell,radius,cols,rows}=p,h=map.length,w=map[0].length;assert.equal(w,cols*7+2);assert.equal(h,rows*7+2);
 assert(map.every(r=>r.length===w&&r[0]==='#'&&r.at(-1)==='#'));assert(/^#+$/.test(map[0])&&/^#+$/.test(map.at(-1)));
 assert.equal(p.rooms.length,cols*rows);assert.deepEqual(p.exit,{x:p.rooms[0].x,z:p.rooms[0].z});assert(p.lamps.length<=5);assert.equal(p.rooms[0].d,0);assert(p.rooms.every((r,i)=>!i||r.d>=p.rooms[i-1].d));
 const dirs=[[1,0],[-1,0],[0,1],[0,-1]],open=(x,z)=>map[Math.round(z/cell)]?.[Math.round(x/cell)]!==undefined&&map[Math.round(z/cell)][Math.round(x/cell)]!=='#';
 const reachable=new Set(),q=[[p.rooms[0].x/cell,p.rooms[0].z/cell]];reachable.add(q[0].join(','));
 for(let i=0;i<q.length;i++){
  const [x,z]=q[i];for(const [a,b] of dirs){const X=x+a,Z=z+b,k=[X,Z].join(',');if(!reachable.has(k)&&map[Z]?.[X]==='.'){reachable.add(k);q.push([X,Z])}}
 }
 const count=map.join('').replace(/#/g,'').length;assert.equal(reachable.size,count);floors+=count;min=Math.min(min,count);max=Math.max(max,count);plans++;
 for(const t of p.tiles){shapes.add(t.shape);tiles++;
  for(let d=0;d<4;d++){
   const [a,b]=dirs[d],X=t.center.x+a*7,Z=t.center.z+b*7,other=p.tiles.find(v=>v.center.x===X&&v.center.z===Z),w=t.sockets[d];
   sockets.add(w);assert.equal(w,other?.sockets[d^1]??0);
   for(let k=-2;k<=2;k++){const expected=w>0&&Math.abs(k)<=(w-1)/2;assert.equal(map[t.center.z+b*3-a*k][t.center.x+a*3+b*k]==='.',expected)}
   if(w)portals++;
  }
 }
 const path=cavePath(p);assert.equal(path.length,p.rooms.at(-1).d+1);longest=Math.max(longest,path.length);
 // Actual game collision samples four cardinal offsets at the same radius;
 // every 0.5-unit along the center route remains passable.
 for(let i=1;i<path.length;i++){
  const [x,z]=path[i-1],[u,v]=path[i];assert.equal(Math.abs(u-x)+Math.abs(v-z),cell);
  for(let k=0;k<=cell*2;k++){let t=k/(cell*2),a=x+(u-x)*t,b=z+(v-z)*t;for(const [dx,dz] of dirs)assert(open(a+dx*radius,b+dz*radius))}
 }
 loops+=p.loops;propagations+=p.propagation;unique.add(map.join('\n'));
}
for(const value of [NaN,Infinity,-Infinity,-9,2.8,99999]){const p=generateCave('bounds',value);assert(p.cols>=2&&p.cols<=6)}
assert.equal(unique.size,plans);assert.equal(shapes.size,6);assert.deepEqual([...sockets].sort(),[0,1,3]);
console.log('PASS',JSON.stringify({plans,unique:unique.size,tiles,floors,portals:portals/2,shapes:[...shapes],longest,min,max,loops,propagations}));
