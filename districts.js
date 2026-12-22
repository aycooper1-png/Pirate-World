// Port streets meet a working pier. Inland estates, fields and fortifications
// share a regional palette with the nearby market.
export function buildDistrict(B,b,s,at,r,detail,settlement,plaza){
 const {x,z}=s,cap=s.kind==='capital',timber=['forest','pine','snow','crystal'].includes(b.type);
 const desert=['desert','cactus'].includes(b.type),east=b.type==='sakura',dome=desert||b.type==='canal';
 const [wall,roof,trim]=east?['#ffe4ba','#165065','#bc2a24']:
  dome?[desert?'#df9f5b':'#ffdfa9','#087985','#923d34']:
  timber?['#ac6741','#294460','#f3dfb5']:
  b.name==='Gale Abbey'||b.type==='volcano'?['#676580','#362641','#c5a38b']:
  ['#ebce9e','#ad4433','#643434'];
 const gold='#ffbd40',oak='#774434',slate='#384157';
 const ground=(u,v)=>at(x+u,z+v);
 const box=(c,u,h,v,w,k,l)=>B.part('box',c,x+u,h,z+v,w,k,l);
 const block=(u,v,k)=>B.blocks.push([x+u,z+v,k]);
 const post=(c,u,h,v,k,l)=>B.part('cylinder',c,x+u,h,z+v,k,l,k);
 function flag(u,h,v){
  post(oak,u,h+5,v,.28,12);
  B.tri([x+u,h+11,z+v],[x+u+11,h+9,z+v+2],[x+u,h+5,z+v],'#e43528')
 }
 if(s.kind==='port'){
  settlement(B,b,x,z,at,r,detail);
  if(detail)plaza(B,x,z,at,b);
  const V=s.shore-z,D=s.sign;
  box(oak,1.85,V+26*D,14,1,100);
  for(let j=-24;j<76;j+=2){
   const v=V+D*j;
   if(detail)box(j%4?'#ba814c':'#cf9359',2.39,v+1*D,14,.12,1.92);
   if(j%12===0)for(const side of [-1,1]){
    post(oak,6.8*side,0,v,.73,8);
    if(detail)post('#f7d392',6.8*side,3.4,v,.81,.72)
   }
  }
  // Warehouses and cargo flank the public landing.
  for(const side of [-1,1]){
   const u=side*24,v=D*86,y=ground(u,v);
   box(oak,u,y+4,v,20,14,18);block(u,v,12);
   B.part('roof',roof,x+u,y+14,z+v,17,10,17);
   box(slate,u-side*10,y+3,v,1,7,9);
   for(let j=0;j<4;j++){
    const U=side*(12+5*(j%2)),Z=(101+5*Math.floor(j/2))*D;
    box('#ce8842',U,ground(U,Z)+1.8,Z,4,4,4);
    box(oak,U,ground(U,Z)+2,Z,4.2,.5,4.2)
   }
   flag(side*6,4,V+D*72)
  }
  return
 }
 if(s.kind==='farm'){
  const y=ground(0,-45);
  box(wall,0,y+6,-45,32,17,19);block(0,-45,17);
  B.part('roof',roof,x,y+18,z-45,26,14,19);
  box(oak,0,y+5,-35,10,11,1);
  for(const side of [-1,1]){
   for(let j=0;j<5;j++){
    const u=side*(17+j*13);
    box(timber?'#935933':'#ae733f',u,ground(u,23)+.08,23,11,.3,96);
    for(let l=0;l<7;l++){
     const v=l*14-20,Y=ground(u,v);
     post(oak,u,Y+3,v,.85,8);
     B.part(timber?'cone':'ball',timber?'#235b49':desert?'#71973a':'#5f9c31',x+u,Y+8,z+v,5,timber?17:5,5);
     if(detail&&!timber)for(let k=-1;k<=1;k++)B.part('ball','#ff7531',x+u+k*2,Y+7,z+v+4,.88,.88,.88)
    }
   }
   for(const k of [1,3])box(oak,side*44,ground(0,75)+k,75,68,.5,.7);
   for(let j=0;j<=6;j++)box(oak,side*(10+j*11),ground(0,75)+1.9,75,1,4,1)
  }
  return
 }
 const base=ground(0,0);
 function turret(u,v,height,R){
  const h=ground(u,v);
  post(wall,u,h+height/2-2,v,R,height+5);block(u,v,R+.7);
  post(trim,u,h+height,v,R*1.1,3);
  B.part(dome?'round':east?'roof':'cone',roof,x+u,h+height+(dome?2:R),z+v,R*1.29,R*(dome?1.22:2.3),R*1.29);
  if(detail)for(let k=0;k<8;k++){
   const a=k*Math.PI/4;
   B.part('box',slate,x+u+Math.sin(a)*R,h+height-7,z+v+Math.cos(a)*R,1.7,6,.75,a)
  }
  flag(u,h+height+R*(dome?1.18:1.88),v)
 }
 const back=cap?-104:-30,H=cap?52:25,L=cap?48:30;
 box(wall,0,base+H/2-2,back,L*2,H+5,42);
 for(let u=-L+8;u<L;u+=14)for(let d=-12;d<=12;d+=12)block(u,back+d,11);
 for(let h=0;h<H;h+=11){
  box(trim,0,base+h,back,2*L+2,1.4,43);
  for(let j=-4;j<=4;j++){
   if(!h&&!j)continue;
   const u=j*L*.2;
   box(trim,u,base+h+5,back+21,4,7,1);
   box(gold,u,base+h+5,back+21.5,2.6,5,.5)
  }
 }
 box(oak,0,base+7,back+21,10,15,1.5);
 for(const side of [-1,1])turret(side*L,back+16,H+9,cap?12:8);
 B.part(dome?'round':'roof',roof,x,base+H+6,z+back,L*1.36,22,32);
 if(cap){
  turret(0,back-6,91,18);
  for(const side of [-1,1]){
   for(const v of [-24,104]){
    const u=side*98;
    settlement(B,b,x+u,z+v,at,r,detail);
    if(detail)plaza(B,x+u,z+v,at,b)
   }
   // Curtain walls meet at corner towers. The southern gate stays passable.
   box(wall,side*187,base+12,0,8,25,374);
   box(wall,side*100,base+12,187,174,25,8);
   box(wall,side*94,base+12,-187,188,25,8);
   for(let i=-180;i<=180;i+=8){
    block(side*187,i,6);block(i,-187,6);
    if(Math.abs(i)>13)block(i,187,6);
    box(trim,side*187,base+26,i,9,5,4);
    if(side>0)for(const d of [-187,187])box(trim,i,base+26,d,4,5,9)
   }
   for(const v of [-187,187])turret(side*187,v,42,13);
   turret(side*22,187,39,12)
  }
  box(trim,0,base+24,187,33,14,10);
  box(gold,0,base+25,192,6,7,1)
 }else{
  for(const side of [-1,1])for(let j=0;j<6;j++){
   const u=side*26,v=j*12+6;
   box('#316538',u,ground(u,v)+1.6,v,6,3.5,12);
   B.part('ball','#639642',x+u,ground(u,v)+4,z+v,3,4,3)
  }
 }
}
