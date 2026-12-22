// Regional carpentry, masonry and rooflines. Each district has a different
// civic building, even when it shares the island's palette and shop fronts.
const traditions={
 sakura:['tea','tea','tiles','tea','gable'],
 town:['gable','tiles','snow','spire','gable'],
 palm:['thatch','tiles','thatch','gable','sun'],
 desert:['sun','sun','tiles','sun','spire'],
 cactus:['tiles','sun','gable','sun','thatch'],
 canal:['tiles','spire','gable','tiles','sun'],
 forest:['thatch','seed','snow','gable','tea'],
 pine:['snow','gable','snow','spire','tea'],
 snow:['snow','spire','snow','snow','gable'],
 crystal:['spire','snow','spire','tiles','spire'],
 sky:['spire','sun','spire','tea','tiles'],
 spore:['seed','thatch','seed','tea','seed'],
 coral:['seed','sun','thatch','tiles','spire'],
 volcano:['forge','tiles','forge','gable','forge'],
 ridge:['forge','forge','snow','forge','spire']
};
// plaster, beams, roof, accent, tile trim
const colorways={
 tea:['#fff0ce','#9f3532','#18364a','#e9543f','#4092a3'],
 gable:['#f9e6bd','#6c3830','#b13833','#288b90','#ef6d34'],
 tiles:['#ffde9b','#834034','#138198','#eb5131','#39bcc1'],
 snow:['#a35236','#45303a','#145066','#efba58','#effbff'],
 sun:['#ffcf7e','#a25243','#06898d','#b7314a','#88edd4'],
 thatch:['#e99854','#6a382c','#bc602f','#258c79','#ffcb5b'],
 seed:['#ffdfa9','#5d3d54','#ac365b','#f7a347','#ff8391'],
 spire:['#fff3d5','#42577e','#324592','#de755e','#70bedd'],
 forge:['#935446','#313544','#303950','#f67224','#72a4a1']
};
const {PI,sin,cos}=Math;
const gold='#ffc450',linen='#fff2c7',dark='#272d45',glow='#ffbc46';

export function settlement(B,b,x,z,ground,r,detail){
 const style=b.style??b.id%5, family=traditions[b.type][style];
 const [wall,wood,tile,accent,edge]=colorways[family];
 const variant=Math.floor(r()*5);
 const civic={
   tea:['lantern','bell','lantern','orrery','bell'],
   gable:['clock','mill','bell','clock','mill'],
   tiles:['mill','bell','clock','orrery','mill'],
   snow:['clock','mill','bell','clock','orrery'],
   sun:['orrery','bell','orrery','lantern','mill'],
   thatch:['mill','lantern','bell','mill','lantern'],
   seed:['lantern','orrery','bell','lantern','mill'],
   spire:['orrery','clock','bell','orrery','clock'],
   forge:['clock','bell','mill','clock','lantern']
 }[family][variant];
 const round=fam=>fam==='seed'||fam==='thatch';
 const dome=family==='sun',snow=family==='snow',tea=family==='tea';
 const buildings=[];
 for(const sx of [-1,1])for(const sz of [-1,1]){
  // Keep both cross streets and the space between each row unobstructed.
  buildings.push([sx*24,sz*24,sz>0?PI:0]);
  buildings.push([sx*51,sz*(22+4*r()),sz>0?PI:0]);
  if(r()>.28)buildings.push([sx*(22+4*r()),sz*51,-sx*PI/2])
 }
 const tower=(variant+style)%4;
 let corner=0;
 for(const [dx,dz,yaw] of buildings){
  const tall=Math.abs(dx)===24&&Math.abs(dz)===24&&corner++===tower;
  const X=x+dx,Z=z+dz,Y=ground(X,Z);
  const k=tall?1.12:.88+.18*r();
  const floors=tall?3:1+Number(r()<(family==='tiles'?.88:.39));
  const H=9*floors+2,roof=r()<.3&&!snow?accent:tile;
  const plaster=r()>.34||snow?wall:linen;
  const co=cos(yaw),si=sin(yaw);
  const pt=(u,v,w)=>[X+k*(u*co+w*si),Y+k*v,Z+k*(w*co-u*si)];
  const put=(kind,color,u,v,w,l,h,d)=>B.part(kind,color,...pt(u,v,w),k*l,k*h,k*d,yaw);
  const box=(...args)=>put('box',...args);
  const tri=(col,A,C,D)=>B.tri(pt(...A),pt(...C),pt(...D),col);
  const rod=(col,A,C,t)=>B.bar(col,pt(...A),pt(...C),k*t);
  const base=round(family)?8.6:10.6;
  B.blocks.push([X,Z,k*base+.6]);
  const tip=H+(tall?17:0);
  if(!detail){
   box(plaster,0,(tip-8)/2,0,15,tip+8,14);
   const height=snow||family==='spire'?14:8;
   if(dome||family==='seed')put('ball',roof,0,tip+2,0,9,7,9);
   else put('roof',snow?edge:roof,0,tip+height/2,0,14,height,14);
   continue
  }
  // Foundations extend into the hillside. Door thresholds meet the street.
  const threshold=(ground(X+si*k*7,Z+co*k*7)-Y)/k;
  if(round(family)){
   put('cylinder',wood,0,-4,0,7.6,11,7.6);
   put('cylinder',plaster,0,(H+1)/2,0,7.5,H-1,7.5);
   for(let j=0;j<10;j++){
    const a=j*PI/5;
    box(wood,7.1*cos(a),H/2,7.1*sin(a),.77,H+2,.77)
   }
  }else{
   box(plaster,0,(H-6)/2,0,15,H+6,14);
   box(wood,0,-3.6,0,15.5,9,14.5);
   for(const s of [-1,1])for(const t of [-1,1])box(wood,s*7.3,H/2,t*6.9,.85,H+2,.85)
  }
  for(let j=0;j<floors;j++){
   const h=j*9+5;
   if(j)box(wood,0,h-5,0,15.6,.85,14.7);
   for(const s of [-1,1]){
    const u=s*4.85,w=round(family)?5.7:7.11;
    box(dark,u,h,w,3.4,4.4,.52);
    box((j+style)%2?glow:'#83cfd6',u,h,w+.28,2.7,3.65,.2);
    box(wood,u,h,w+.48,.29,3.9,.27);
    box(wood,u,h-.5,w+.5,3,.31,.27);
    box(wood,u,h-2.3,w+.4,4,.52,1.1);
    box(dark,s*7.6,h,0,.32,4.9,3.4);
    box(glow,s*7.82,h,0,.26,4.1,2.5);
    box(wood,s*7.98,h,0,.17,.4,2.8);
    if(!round(family)){
     box(wood,u,h,-7.1,3.6,4.2,.4);
     box('#76afc6',u,h,-7.36,2.85,3.6,.3);
     box(linen,u,h,-7.55,.31,4,.19)
    }
   }
  }
  box(wood,0,threshold+2.7,7.4,4.95,7.7,.62);
  box(dark,0,threshold+2.65,7.8,3.95,6.3,.24);
  box(accent,0,threshold+2.7,8,3.3,5.8,.23);
  put('ball',gold,1,threshold+2.6,8.2,.22,.22,.21);
  box(wood,0,H,0,17,1.2,16);
  if(tea||snow){
   box(tile,0,7.6,8,12,.7,3.65);
   for(const s of [-1,1])put('ball',tea?accent:gold,s*3.25,6.4,9.3,.65,.97,.65)
  }else{
   for(let i=-3;i<=3;i++){
    const c=i%2?accent:linen,U=i*1.33;
    const A=[U-.67,8,7.4],C=[U+.67,8,7.4],D=[U-.67,6.75,10.6],E=[U+.67,6.75,10.6];
    tri(c,A,C,D);tri(c,C,E,D);tri(c,D,E,[U,5.95,10.6])
   }
  }
  if(tall){
   box(wood,0,H+7,0,10,16,10);
   box(plaster,0,H+7,0,10.4,13,10.4);
   box(edge,0,H+14,0,12,1,12);
   box(gold,0,H+16,0,11,.6,11);
   const h=H+7;
   if(civic==='mill'){
    for(let j=0;j<4;j++){
     const a=j*PI/2+.42;
     const sail=(u,v)=>[u*cos(a)-v*sin(a),h+u*sin(a)+v*cos(a),7];
     rod(wood,sail(0,0),sail(14,0),.34);
     tri(linen,sail(3,0),sail(14,0),sail(12,3.5));
     tri(linen,sail(3,0),sail(12,3.5),sail(4,2));
     tri(accent,sail(10,0),sail(14,0),sail(12,3.5))
    }
    put('ball',gold,0,h,7,1.38,1.38,1.38)
   }else if(civic==='clock'){
    for(const s of [-1,1]){
     put('round',wood,0,h,s*5.3,4.9,4.9,.7);
     put('round',linen,0,h,s*5.7,4.3,4.3,.7);
     for(let j=0;j<12;j++)box(gold,3.55*sin(j*PI/6),h+3.55*cos(j*PI/6),s*6.3,.3,.7,.31);
     for(const [u,v] of [[-1.8,1.5],[1.4,3]])rod(dark,[0,h,s*6.5],[u,h+v,s*6.5],.25)
    }
   }else if(civic==='bell'||civic==='lantern'){
    for(const s of [-1,1]){
     box(dark,0,h,s*5.35,8,11,.4);
     if(civic==='bell'){
      put('cliff',gold,0,h,s*6,2.9,5,2.5);
      put('cylinder','#dc843d',0,h-2.5,s*6,3.4,.6,2.9);
      put('ball',gold,0,h-3.2,s*6.8,1,1,1)
     }else{
      put('round',accent,0,h,s*6,3.6,4.8,3.6);
      for(const v of [-2,0,2])put('cylinder',gold,0,h+v,s*6,v?3.26:3.62,.32,v?3.26:3.62)
     }
    }
   }else{
    put('round',tile,0,tip+8,0,5.6,5.6,5.6);
    for(const s of [-1,1]){
     const ring=a=>[9*cos(a),tip+8+6*sin(a),s*7*sin(a)];
     for(let j=0;j<16;j++)rod(gold,ring(j*PI/8),ring((j+1)*PI/8),.43)
    }
    put('ball',gold,0,tip+8,9,1.5,1.5,1.5);
    continue
   }
  }
  if(tea){
   for(const d of [0,4]){
    put('roof',d?edge:tile,0,tip+3+d,0,14-d,7,14-d);
    for(const s of [-1,1])for(const t of [-1,1])
     tri(d?edge:tile,[s*(9-d*.7),tip+d,t*5],[s*5,tip+d,t*(9-d*.7)],[s*(11-d*.7),tip+d+3,t*(11-d*.7)])
   }
   put('cone',gold,0,tip+12,0,1.15,5,1.15)
  }else if(dome||family==='seed'){
   put('round',roof,0,tip+.7,0,9.7,dome?8:6.4,9.7);
   put('cylinder',gold,0,tip,0,9.95,.8,9.95);
   if(dome){
    put('cone',gold,0,tip+10,0,.85,6,.85);
    put('ball',gold,0,tip+13,0,1,1,1)
   }else for(let j=0;j<8;j++)put('ball',linen,6.5*cos(j*PI/4),tip+5,6.5*sin(j*PI/4),1,.7,1)
  }else if(family==='spire'||family==='thatch'){
   const h=family==='spire'?16:11;
   for(let j=0;j<3;j++)put('cone',j%2?edge:roof,0,tip+h/2+j*3,0,10-j*1.65,h,10-j*1.65);
   put('ball',gold,0,tip+h+6,0,1.1,1.1,1.1)
  }else{
   const high=tip+(snow?13:8);
   for(const s of [-1,1]){
    tri(plaster,[-8,tip,s*7],[8,tip,s*7],[0,high,s*7]);
    const A=[9.5*s,tip,-9],C=[9.5*s,tip,9],D=[0,high,-9],E=[0,high,9];
    tri(snow?edge:roof,A,C,D);tri(snow?edge:roof,C,D,E);
    rod(wood,[9.5*s,tip,9],[0,high,9],.47)
   }
   box(wood,0,high,0,.82,1.2,20);
   box(wood,0,tip+2.3,7.4,3.4,3.55,.62);
   box(glow,0,tip+2.3,7.85,2.6,2.75,.25);
   box(family==='forge'?dark:wood,4.9,high-3,-4,2.6,11,2.6);
   box(edge,4.9,high+2.6,-4,3.5,1.3,3.5)
  }
 }
 if(!detail)return;
 // A sagging string of pennants across each entrance to the market square.
 for(const s of [-1,1]){
  const Z=z+s*35;
  const y0=ground(x-13,Z),y1=ground(x+13,Z);
  for(const i of [-1,1]){
   const X=x+13*i,Y=i<0?y0:y1;
   B.part('cylinder',wood,X,Y+8,Z,.43,18,.43);
   B.part('ball',glow,X,Y+17,Z,1.08,1.55,1.08);
   B.part('roof',tile,X,Y+18.5,Z,1.68,1.55,1.68);
   B.blocks.push([X,Z,1.25])
  }
  const flag=(t,h=0)=>[x-13+t*26,16+y0+(y1-y0)*t-9*t*(1-t)-h,Z+.24*h];
  for(let j=0;j<10;j++){
   B.bar(wood,flag(j/10),flag((j+1)/10),.09);
   B.tri(flag((j+.1)/10),flag((j+.9)/10),flag((j+.5)/10,2.7),[accent,linen,edge,gold][j%4])
  }
 }
}
