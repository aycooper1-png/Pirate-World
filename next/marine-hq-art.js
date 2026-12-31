// Marine Headquarters: the surveyed military harbour uses the same layout
// constants for measured silhouettes and collision, independent of the public port.
export function marineHQArt(B,L,at,detail){
 const {HQ,walls,towers,piers,keep,courts}=L,stone='#bbc7c9',dark='#5c7181',band='#8aa0ae',navy='#284764',gold='#d3b36f',roof='#30445a';
 const world=(u,v)=>[HQ.x+u,HQ.shore+v*HQ.sign],part=(kind,col,u,y,v,w,h,d,rot=0)=>{const [x,z]=world(u,v);B.part(kind,col,x,y,z,w,h,d,rot)};
 const box=(col,u,v,w,d,low,high)=>part('box',col,u,(low+high)/2,v,w,high-low,d);
 const level=(u,v)=>at(...world(u,v));
 const solid=(u,v,w,d,low,high,trim=true)=>{
  box(stone,u,v,w,d,low,high);
  box(dark,u,v,w+1,d+1,low,Math.min(high,low+2.2));
  if(trim)box(band,u,v,w+1.2,d+1.2,high-1.8,high-.8);
 };
 function crenels(u,v,w,d,h){
  const long=w>d,n=Math.max(2,Math.ceil(Math.max(w,d)/7));
  for(let i=0;i<n;i++){
   const q=(i+.5)/n-.5;
   for(const side of [-1,1])part('box',stone,u+(long?q*w:side*(w/2-.9)),h+1.7,v+(long?side*(d/2-.9):q*d),long?2.7:1.8,3.5,long?1.8:2.7);
  }
 }
 for(const [u,v,w,d,kind] of walls){
  if(kind==='closed-gate')continue;
  const wet=['breakwater','sea-wall'].includes(kind);
  const top=wet?15:kind==='curtain'?level(u,v)+15:level(u,v)+(kind==='command-wing'?27:15);
  // Land buildings have deep foundations across the graded yard. Sea walls
  // are rooted beneath the water at the lowest coast samples.
  const low=wet?-7:Math.min(...[-1,1].flatMap(x=>[-1,1].map(z=>level(u+x*w/2,v+z*d/2))))-2;
  solid(u,v,w,d,low,top);
  if(wet||kind==='curtain'){crenels(u,v,w,d,top);continue}
  box(roof,u,v,w+3,d+3,top,top+3);
  for(const side of [-1,1])for(const x of [-w/2+1.5,0,w/2-1.5]){
   box(band,u+x,v+side*(d/2+.30),2.4,1.2,low+1,top);
   box(gold,u+x,v+side*(d/2+.90),2.4,.35,top-2.2,top-1.6);
  }
  box(dark,u,v+d/2+.6,14,1.2,top-5.3,top-.8);
  box(gold,u,v+d/2+1.2,10,.3,top-3.5,top-2.7);
  for(const vv of [-1,1])for(let x=-w/2+6;x<w/2-4;x+=9){
   box(navy,u+x,v+vv*(d/2+.15),3.2,.45,top-9,top-3);
   box(gold,u+x,v+vv*(d/2+.4),3.8,.20,top-9.4,top-9);
  }
  box(navy,u,v+d/2+.21,7,.5,low+2,low+11);
 }
 for(const [u,v,r,h] of towers){
  const floor=v>0?-7:level(u,v)-2,top=v>0?h:floor+h;
  part('cylinder',stone,u,(floor+top)/2,v,r,top-floor,r);
  part('cylinder',band,u,top-1,v,r+1.0,2,r+1);
  for(let i=0;i<12;i++){const a=i*Math.PI/6;part('box',stone,u+Math.sin(a)*(r-.8),top+1.7,v+Math.cos(a)*(r-.8),3.3,3.5,3.3,-a)}
  for(let i=0;i<8;i++){const a=i*Math.PI/4;part('box',navy,u+Math.sin(a)*(r+.05),top-6,v+Math.cos(a)*(r+.05),1.7,4,.6,-a)}
 }
 const [ku,kv,kw,kd,kh]=keep,base=level(ku,kv),top=base+kh;
 solid(ku,kv,kw,kd,base-2,top);
 for(let floor=22;floor<kh-5;floor+=13){
  box(band,ku,kv,kw+1.5,kd+1.5,base+floor,base+floor+1.1);
  for(const side of [-1,1])for(let u=-kw/2+6;u<kw/2-3;u+=9)box(navy,ku+u,kv+side*(kd/2+.15),3.7,.45,base+floor+2,base+floor+9);
 }
 box(roof,ku,kv,kw+4,kd+4,top,top+2.5);crenels(ku,kv,kw+4,kd+4,top+2.5);
 part('cylinder',gold,ku,top+12,kv,.45,20,.45);
 const [px,pz]=world(ku,kv),flagY=top+20;
 B.tri([px,flagY,pz],[px+15,flagY-1.3,pz],[px+12,flagY-8,pz],navy);
 B.tri([px,flagY,pz],[px+12,flagY-8,pz],[px,flagY-7,pz],navy);
 for(const [u,v,w,d] of piers){
  // Actual pier deck shares the runtime quay height.
  box('#a4aca8',u,v,w,d,-1,2.45);
  for(let k=-d/2+4;k<d/2;k+=9)for(const side of [-1,1]){
   part('cylinder','#4f5f62',u+side*(w/2-2),-.8,v+k,.7,6.4,.7);
   if(detail)part('cylinder',dark,u+side*(w/2-1.8),2.95,v+k,.55,1,.55);
  }
 }
 // Dry yard: stone flags, a broad navy-edged processional path, with
 // a terrain-following surface rather than a floating plane.
 for(let v=-256;v<-88;v+=8)for(let u=-144;u<144;u+=8){
  const tile=(du,dv)=>{const [x,z]=world(u+du,v+dv);return [x,at(x,z)+.075,z]};
  const a=tile(.04,.04),b=tile(7.96,.04),c=tile(7.96,7.96),d=tile(.04,7.96);
  const tone=Math.abs(u+4)<20?'#aebfc5':Math.abs(u+4)<28?'#8399a8':(Math.round(u/8+v/8)%2?'#9da9a7':'#b1b9b2');
  B.tri(a,b,c,tone);B.tri(c,d,a,tone);B.tri(c,b,a,tone);B.tri(a,d,c,tone);
 }
 // Two naval flags identify the harbour from the land gate, without
 // introducing people, combat, or a new faction mechanic.
 for(const u of [-19,19]){
  const v=-251,y=level(u,v);part('cylinder',dark,u,y+9,v,.45,18,.45);
  const [x,z]=world(u,v);B.tri([x,y+17.5,z],[x+8,y+17,z],[x+7,y+12,z],navy);B.tri([x,y+17.5,z],[x+7,y+12,z],[x,y+12.5,z],navy);
  B.tri([x,y+15.2,z],[x+6,y+14.8,z],[x,y+14.1,z],gold);
 }

}
export function marineHQGate(B,L){
 const {HQ}=L,[u,v,w,d]=L.walls.find(w=>w[4]==='closed-gate'),x=HQ.x+u,z=HQ.shore+v*HQ.sign;
 // One solid gate, mounted in two tall towers. Lift as a single piece;
 // collision opens only for a permitted outbound passage.
 B.part('box','#24405c',x,5,z,w,13,d);
 for(let k=-w/2+3;k<w/2;k+=5)B.part('box','#586e82',x+k,5,z,1.5,13,d+.4);
 for(const y of [1,9.2])B.part('box','#b69a5e',x,y,z,w+.1,1.2,d+.8);
}
