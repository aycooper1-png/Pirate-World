// A place, not a quest: the central Divide's fortified pass. Its actual
// drawn walls are sampled by solidWorld. No invisible enclosing box.
export function buildRustKeep(B,s,at,detail){
 const stone='#9c4b3a',base='#64343a',dark='#482c34',trim='#d08a55',roof='#333f45',metal='#c6a26e',paving='#b07452';
 const g=(u,v)=>at(s.x+u,s.z+v);
 const box=(c,u,h,v,w,y,d)=>B.part('box',c,s.x+u,g(u,v)+h,s.z+v,w,y,d);
 const cyl=(c,u,h,v,r,y)=>B.part('cylinder',c,s.x+u,g(u,v)+h,s.z+v,r,y,r);
 const cone=(c,u,h,v,r,y)=>B.part('cone',c,s.x+u,g(u,v)+h,s.z+v,r,y,r);
 const bar=(c,a,b,r)=>B.bar(c,[s.x+a[0],g(a[0],a[2])+a[1],s.z+a[2]],[s.x+b[0],g(b[0],b[2])+b[1],s.z+b[2]],r);
 const wall=(u,v,w,d,h)=>{
  box(base,u,1.15,v,w+2,2.3,d+2);box(stone,u,h/2+1,v,w,h-2,d);
  for(const y of [5,h-4,h])box(y===h?trim:base,u,y,v,w+.7,.68,d+.7);
  const span=Math.max(w,d),long=w>d,n=Math.ceil(span/8);
  for(let i=0;i<n;i++){
   const t=(i+.5)/n-.5,a=long?u+t*w:u,z=long?v:v+t*d;
   box(i%3?stone:base,a,h+1.8,z,long?4.6:w+1.2,3.6,long?d+1.2:4.6);
   if(detail&&i%2===0)for(const k of [-1,1])box(dark,a+(long?0:k*(w/2+.045)),h*.53,z+(long?k*(d/2+.045):0),long?.8:.1,3.7,long?.1:.8)
  }
 };
 const tower=(u,v,r,h,cap=true,lift=0)=>{
  cyl(base,u,lift+2,v,r+2,4);cyl(stone,u,lift+h/2,v,r,h);cyl(trim,u,lift+h-5,v,r+.7,1.2);cyl(base,u,lift+h,v,r+1.5,2.8);
  for(let i=0;i<10;i++){const a=i*Math.PI*2/10;box(stone,u+(r+.25)*Math.cos(a),lift+h+2.3,v+(r+.25)*Math.sin(a),3.7,3.2,3.7)}
  if(cap){cone(roof,u,lift+h+8,v,r+1,12);cyl(metal,u,lift+h+15,v,.6,4)}
  if(detail)for(let i=0;i<8;i++){const a=i*Math.PI/4;box(base,u+(r-.12)*Math.cos(a),lift+h*.64,v+(r-.12)*Math.sin(a),1.7,5,1.7)}
 };
 // Copper-red curtain and twin forward towers: one clear entrance
 // (20m opening) from the south. All foundations are on the same bench.
 for(const side of [-1,1]){
  wall(side*76,-2,9,160,20);wall(side*43,78,66,9,20);
  tower(side*76,78,11,34);tower(side*76,-82,11,39);
  // Gatehouse has an open high passage, not a closed decorative door.
  tower(side*19,78,8,29,false);
  box(base,side*10.5,9,78,1.9,18,12.3);
  box(trim,side*13,18.2,78,4.8,.6,13)
 }
 wall(0,-82,152,9,24);
 box(stone,0,24,78,39,12,11);box(trim,0,30.3,78,42,1.5,12);
 for(let j=-2;j<=2;j++)box(stone,j*7,32.4,78,4.2,3,12);
 // An open paved court leads to the high keep. Broad flagged avenue with
 // inset metal trim; ornaments never cover the walkable route.
 box(paving,0,.14,23,20,.28,100);box(base,0,.13,57,70,.24,25);
 for(const side of [-1,1]){
  box(trim,side*10.4,.16,24,.75,.3,98);
  for(const z of [50,18,-10]){cyl(base,side*25,.7,z,2.6,1.4);cyl(stone,side*25,5.2,z,1.15,9);cyl(metal,side*25,10,z,1.8,.9)}
 }
 // The keep's ground-level hall is entered through a second, 16m doorway.
 // High roof and buttresses rise above it; no walk-through tower claims.
 wall(-29,-40,8,62,35);wall(29,-40,8,62,35);wall(0,-70,58,8,35);
 wall(-18,-11,20,8,30);wall(18,-11,20,8,30);
 box(stone,0,32,-11,24,8,9);
 box(trim,0,44,-41,66,3,66);
 box(roof,0,49,-41,55,7,56);box(base,0,56,-41,34,7,34);
 tower(0,-43,12,34,true,57);
 for(const side of [-1,1]){
  tower(side*32,-66,9,45);box(base,side*34,10,-41,3.5,20,14);
  box(trim,side*34,21,-41,4.3,1.3,15.3);
  // Triangular folded copper banners, a simple original diamond device.
  bar(metal,[side*22,28,-5],[side*22,28,4],.35);
  const a=side*22,z=-5.5;
  const A=[s.x+a-2,g(a,z)+28,s.z+z],C=[s.x+a+2,g(a,z)+28,s.z+z],
   D=[s.x+a+1.8,g(a,z)+16,s.z+z+.25],E=[s.x+a-1.8,g(a,z)+16,s.z+z+.25];
  B.tri(A,C,D,'#29616a');B.tri(A,D,E,'#29616a');
  B.tri([s.x+a,g(a,z)+25,s.z+z+.28],[s.x+a+1.35,g(a,z)+22,s.z+z+.28],[s.x+a,g(a,z)+19,s.z+z+.28],metal);
  B.tri([s.x+a,g(a,z)+25,s.z+z+.28],[s.x+a-1.35,g(a,z)+22,s.z+z+.28],[s.x+a,g(a,z)+19,s.z+z+.28],metal)
 }
 if(detail){
  for(let z=-61;z<75;z+=5)for(let x=-8;x<=8;x+=4)box((x+z)%3===0?trim:paving,x,.3,z,3.8,.07,4.8);
  // Scuppers and narrow windows; the whole court and hall still have
  // a wide uninterrupted transverse route.
  for(const side of [-1,1])for(const v of [-65,-50,-35,-20])box(dark,side*33.09,19,v,.15,9,1.7)
 }
}
