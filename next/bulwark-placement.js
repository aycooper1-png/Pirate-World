(function(){
'use strict';
// Draft placement contract. The renderer, movement and projectiles will use
// one set of slabs when the design receives review.
function slabContains(slab,point,radius=0){
 const dx=point.x-slab.x,dz=point.z-slab.z;
 const a=Math.cos(slab.angle),b=Math.sin(slab.angle);
 const along=Math.abs(dx*a+dz*b);
 const across=Math.abs(-dx*b+dz*a);
 return Math.hypot(Math.max(0,along-slab.length/2),Math.max(0,across-slab.width/2))<=radius;
}

function safeWall(slab,{clear,protectedPoints,occupants,gate=22}){
 const reach=Math.ceil(gate);
 // A wall is only placed on sound ground. Check the real footprint and
 // every approximate escape route with the same continuous wall shape.
 const head={x:Math.cos(slab.angle),z:Math.sin(slab.angle)};
 const sides=[-slab.width/2,0,slab.width/2];
 for(let k=0,n=Math.ceil(slab.length/.5);k<=n;k++){
  const t=slab.length*(k/n-.5);
  for(const margin of sides){
   const p={x:slab.x+head.x*t-head.z*margin,z:slab.z+head.z*t+head.x*margin};
   if(!clear(p,.2))return 'bad footing';
  }
 }
 if(protectedPoints.some(p=>slabContains(slab,p,p.radius)))return 'access point';
 if(occupants.some(p=>slabContains(slab,p,p.radius)))return 'body in the footprint';
 const moves=[[1,0],[-1,0],[0,1],[0,-1]];
 for(const person of occupants){
  if(Math.hypot(person.x-slab.x,person.z-slab.z)>reach-1)continue;
  const seen=new Set(['0/0']),queue=[[0,0]];
  let escape=false;
  function free(x,z){
   const point={x:person.x+x,z:person.z+z};
   return clear(point,person.radius)&&!slabContains(slab,point,person.radius);
  }
  for(let i=0;i<queue.length&&!escape;i++){
   const [x,z]=queue[i];
   if(Math.hypot(person.x+x-slab.x,person.z+z-slab.z)>=reach){escape=true;break}
   for(const [dx,dz] of moves){
    const nx=x+dx,nz=z+dz,key=nx+'/'+nz;
    if(seen.has(key))continue;
    seen.add(key);
    if(free(x+dx/2,z+dz/2)&&free(nx,nz))queue.push([nx,nz]);
   }
  }
  if(!escape)return 'blocks a way out';
 }
 return null;
}

if(typeof module!=='undefined')module.exports={slabContains,safeWall};
else globalThis.BulwarkPlacement={slabContains,safeWall};
})();
