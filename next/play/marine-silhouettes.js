import * as T from 'three';

const stone='#b4b0a1',old='#817f73',dark='#555b57',roof='#527477',trim='#dbc497',sand='#a38c69';
const rock='#5f6861',strata='#788270',brush='#738e63';

export function marineSilhouette(Batch,kind){
 const B=new Batch(),group=new T.Group(),moored=[];
 const scale=kind==='garrison'?1.9:kind==='fortress'?2.6:4.6;
 const box=(c,x,y,z,w,h,d)=>B.part('box',c,x,y,z,w,h,d);
 const post=(c,x,y,z,w,h)=>B.part('cylinder',c,x,y,z,w,h,w);
 const flag=(x,y,z)=>{
  B.bar(dark,[x,y,z],[x,y+8,z],.14);
  B.tri([x,y+7.8,z],[x+5.7,y+7.1,z],[x+.1,y+4.5,z],'#315967');
 };
 const knoll=(x,y,z,w,h,d)=>{
  B.part('round',rock,x,y,z,w,h,d);
  B.part('round',strata,x-2,y+h*.48,z-1,w*.79,h*.59,d*.80);
  B.part('round',brush,x-3,y+h*.94,z-2,w*.68,h*.20,d*.70);
 };
 const house=(x,y,z,w,h,d,tint=roof)=>{
  box(stone,x,y+h*.5,z,w,h,d);
  B.part('roof',tint,x,y+h+.17*w,z,w*.77,w*.39,d*.78);
  box(dark,x,y+1.4,z+d*.51,.94,2.55,.12);
  for(const side of [-1,1])box('#6c8382',x+side*w*.28,y+h*.65,z+d*.52,.74,.74,.11);
 };
 const tower=(x,y,z,r,h,cover=true)=>{
  post(old,x,y+h*.5,z,r,h);
  post(stone,x,y+h*.90,z,r*1.09,h*.15);
  post(old,x,y+h*.995,z,r*1.04,.7);
  for(let i=0;i<8;i++){
   const a=i*Math.PI/4;
   box(trim,x+Math.sin(a)*r*.93,y+h+.53,z+Math.cos(a)*r*.93,.9,.9,.9);
  }
  if(cover)B.part('cone',roof,x,y+h+r*.33,z,r*.82,r*.69,r*.82);
 };
 const gun=(x,y,z,a=0)=>{
  box(old,x,y+.20,z,2.9,.4,2.9);
  const dx=Math.sin(a),dz=Math.cos(a);
  B.bar(dark,[x-dx*.65,y+.83,z-dz*.65],[x+dx*2.25,y+1.07,z+dz*2.25],.43);
 };
 const wall=(x,y,z,w,h,d)=>{box(old,x,y+h*.5,z,w,h,d);box(stone,x,y+h,z,w,.65,d+.22)};
 const gate=(x,y,z,w,h)=>{
  wall(x-w*.63,y,z,w*.29,h*1.5,3.9);
  wall(x+w*.63,y,z,w*.29,h*1.5,3.9);
  wall(x,y+h,z,w*1.1,h*.37,3.9);
 };
 const cutter=(x,z,k=1)=>moored.push([x,z,k]);
 if(kind==='garrison'){
  knoll(0,-5,-18,31,15,27);
  knoll(-10,-5,1,27,8,22);
  const ring=20;
  for(let i=0;i<16;i++){
   const a=i*Math.PI/8,half=a+Math.PI/16;
   if(i===2||i===3||i===4||i===5)continue;
   const x=Math.sin(half)*ring,z=-11+Math.cos(half)*ring;
   B.part('box',old,x,4.15,z,8.0,7.4,2.6,-half);
  }
  gate(0,0,13,5.8,6);
  tower(-4,10,-17,8.7,24);
  flag(-4,39,-17);
  for(let j=0;j<15;j++){
   const a=-1.58+j*.128,h=1.02*j;
   box(trim,-4+Math.cos(a)*10,h+9.8,-17+Math.sin(a)*10,3.2,1.01,3.1);
  }
  for(const [x,y,z] of [[-19,1,7],[-12,3,4],[-20,5,-3],[12,5,2],[17,3,9],[7,7,-6],[-10,0,18],[14,.5,18]])house(x,y,z,5.4,4.3,4.9);
  box(sand,0,.20,26,11,.55,23);cutter(-13,31,.75);
 }else if(kind==='fortress'){
  for(const side of [-1,1]){
   knoll(side*33,-6,-22,28,27,32);
   knoll(side*38,-7,-38,23,34,23);
   tower(side*32,2,1,8.6,10,false);
   tower(side*36,15,-18,7.4,12,false);
   for(const [d,y,z] of [[28,21,-30],[37,24,-39],[43,19,-19]]){
    const x=side*d;
    post(old,x,y,z,5.7,4.3);
    B.part('round',roof,x,y+2.5,z,5.1,3.85,5.1);gun(x,y+3.1,z,0);
   }
   for(let i=0;i<4;i++)cutter(side*(16+i%2*3),18+i*17,.86);
  }
  box(dark,0,21,-29,41,1.6,5.5);
  for(const side of [-1,1])for(let x=-18;x<18;x+=6){
   B.bar(dark,[x,19,-29+side*3],[x+5.9,25,-29+side*3],.27);
   B.bar(dark,[x,25,-29+side*3],[x+5.9,25,-29+side*3],.19);
  }
  tower(34,13,-8,4.1,13,false);flag(34,31,-8);
  box(sand,0,.25,66,8.5,.60,13);cutter(-5,71,.65);
 }else{
  const coast=[[-57,14],[-59,-16],[-42,-47],[0,-58],[43,-46],[61,-16],[57,14]];
  for(let i=1;i<coast.length;i++){
   const [x1,z1]=coast[i-1],[x2,z2]=coast[i],len=Math.hypot(x2-x1,z2-z1),a=Math.atan2(x2-x1,z2-z1);
   B.part('box',old,(x1+x2)/2,4.7,(z1+z2)/2,8,9.4,len+1,a);
   for(let j=1;j<5;j++)gun(x1+(x2-x1)*j/5,9.6,z1+(z2-z1)*j/5,a+Math.PI/2);
  }
  tower(-22,0,19,7,12,false);tower(22,0,19,7,12,false);
  wall(-40,0,19,30,7,7);wall(40,0,19,30,7,7);
  gate(0,0,19,10,9);
  knoll(0,0,-39,39,15,24);
  wall(0,12,-46,37,28,22);wall(0,38,-49,21,22,13);wall(0,59,-50,11,8,10);flag(0,69,-50);
  for(const side of [-1,1]){
   for(let i=0;i<3;i++){
    const x=side*(28+i*8),z=-37+i*13;
    B.part('cliff',strata,x,15+i*1.8,z,5.2,30+i*3.6,5.8);
    tower(x,29+i*3.5,z,3.7,6.9);
   }
   for(let i=0;i<6;i++)house(side*(21+(i%3)*8),.2,-14-Math.floor(i/3)*10,5.5,4.8,5.5);
   for(let i=0;i<7;i++)cutter(side*(14+i%3*12),37+Math.floor(i/3)*18,.85+(i%2)*.21);
  }
  box(sand,0,.25,88,9,.60,12);cutter(-5,88,.65);
 }
 const land=B.finish();land.scale.setScalar(scale);group.add(land);
 const fleet=new Batch();
 for(const [u,v,kind] of moored){
  const x=u*scale,z=v*scale,k=kind*(kind<=.75?1.9:2.8);
  fleet.part('round','#694d3d',x,1.1*k,z,3.3*k,1.75*k,9.5*k);
  fleet.bar(dark,[x,1*k,z],[x,13.4*k,z],.22*k);
  fleet.tri([x,12.9*k,z],[x+2.4*k,5.0*k,z-7*k],[x,4.9*k,z+1.4*k],'#e4d4a9');
  fleet.tri([x,12.9*k,z],[x,5.1*k,z+.6*k],[x-1.7*k,5.1*k,z+5.6*k],'#c0976d');
 }
 group.add(fleet.finish());group.userData.fortScale=scale;return group;
}
