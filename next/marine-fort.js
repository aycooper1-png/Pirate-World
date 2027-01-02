import * as T from 'three';
// Lark Quay's Breakwater Station. The footprint is shared by collision,
// presentation and the watch's local coordinates. No borrowed crest or model.
export const fortSite=b=>(b?.name==='Lark Quay'||b?.name==='Test Island')&&b.sites.find(s=>s.kind==='fort');
export const fortRects=[
 // Long curtain walls, then a genuine service passage at the western wall.
 [-72,-36,5,62],[-72,40,5,54],[72,0,5,134],
 [0,-66,148,5],[-44,66,58,5],[44,66,58,5],
 // Passage chicane: a Marine can simply walk through the south gate.
 [-59,-2,4,24],[-48,7,24,4],
 // Arsenal and administrative walls; the open court remains accessible.
 [47,-39,30,28],[-43,-39,32,28],
 // Cell yard has open front for speaking to detainees.
 [0,-47,28,4],[-15,-38,4,19],[15,-38,4,19],[0,-38,2,19],
 [-5,-29,18,2],[12,-29,4,2]
];
const rectHit=(u,v,r,[x,z,w,d])=>Math.abs(u-x)<w/2+r&&Math.abs(v-z)<d/2+r;
// Surveyed plots either side of the downhill lane at Breakwater Station.
// The western service route and the strip through the gate remain open.
const storeys=[
 [2,1,3,2,2,1],[1,3,2,1,2,3],[3,2,1,2,3,1],[1,2,2,3,1,2]
];
const garrisonHouses=[107,130,153,176].flatMap((v,row)=>[-69,-46,-23,23,46,69].map((u,col)=>{
 const floors=storeys[row][col],pair=(row%2===0&&(col===1||col===4));
 return [u,v+([-2,0,2,-1,1,0][col]),pair?18:12+(col+row)%3,10+(col+2*row)%4,5.3*floors+.6,(row+col)%5,floors,row*6+col];
}));
const joinedPlots=garrisonHouses.filter((_,i)=>i===1||i===4||i===13||i===16).map(([u,v])=>[u+11.5,v,13,7]);
const skylineTowers=[
 {u:-72,v:66,r:11,height:47,lantern:false},
 {u:72,v:66,r:10,height:39,lantern:false},
 {u:72,v:-66,r:12.3,height:61,lantern:true}
];
export function fortSolid(b,x,z,r=0,pirate=false,cellOpen=false){
 const s=fortSite(b);if(!s)return false;const u=x-b.x-s.x,v=z-b.y-s.z;
 if(b.name==='Lark Quay'&&v>96-r&&v<188+r&&Math.abs(u)<80+r&&(garrisonHouses.some(q=>rectHit(u,v,r,q))||joinedPlots.some(q=>rectHit(u,v,r,q))))return true;
 if(Math.abs(u)>90+r||Math.abs(v)>82+r)return false;
 return !cellOpen&&rectHit(u,v,r,[7,-29,6,2])||fortRects.some(q=>rectHit(u,v,r,q))||[-72,72].some(a=>[-66,66].some(c=>Math.hypot(u-a,v-c)<(b.name==='Lark Quay'?(skylineTowers.find(t=>t.u===a&&t.v===c)?.r||8)+.3:8.2)+r))||[-17,17].some(a=>rectHit(u,v,r,[a,66,8,11]))||pirate&&rectHit(u,v,r,[0,66,29,5]);
}
export const fortLocal=(b,x,z)=>{const s=fortSite(b);return s?{u:x-b.x-s.x,v:z-b.y-s.z}:null};
// The station's name in cut brass: capitals drawn as strokes on a 4 by 6 field.
const letters={B:[[0,0,0,6,2.6,6,3.6,5.3,3.6,3.9,2.6,3.2,0,3.2],[2.6,3.2,4,2.4,4,.8,2.8,0,0,0]],R:[[0,0,0,6,2.8,6,3.9,5.2,3.9,3.9,2.8,3,0,3],[2,3,4,0]],E:[[3.8,6,0,6,0,0,3.9,0],[0,3.1,3,3.1]],A:[[0,0,2,6,4,0],[.8,2,3.2,2]],K:[[0,0,0,6],[3.9,6,0,2.6],[1.3,3.7,4,0]],W:[[-.3,6,.9,0,2,4,3.1,0,4.3,6]],T:[[0,6,4,6],[2,6,2,0]],S:[[3.8,5.2,2.8,6,1,6,0,5.1,.1,3.9,1.1,3.2,3,2.8,4,2,3.9,.8,2.9,0,1,0,0,.9]],O:[[1.1,0,0,1.2,0,4.8,1.1,6,2.9,6,4,4.8,4,1.2,2.9,0,1.1,0]]};
function inscription(bar,c,text,u,y,v,size){
 const step=5.6*size,left=u-(text.length*step-1.6*size)/2;
 [...text].forEach((ch,n)=>{for(const line of letters[ch]||[])for(let i=2;i<line.length;i+=2)bar(c,[left+n*step+line[i-2]*size,y+(line[i-1]-3)*size,v],[left+n*step+line[i]*size,y+(line[i+1]-3)*size,v],size*.34)})
}
export function buildFort(B,b,s,at,detail){
 const stone='#c5c3ae',dark='#647679',trim='#e1dac3',ocean='#25495d',brass='#bc9158',wood='#694a35';
 const x=s.x,z=s.z;
 const ground=(u,v)=>at(x+u,z+v);
 const box=(c,u,y,v,w,h,d)=>B.part('box',c,x+u,y,z+v,w,h,d);
 const cyl=(c,u,y,v,r,h)=>B.part('cylinder',c,x+u,y,z+v,r,h,r);
 const roof=(u,y,v,w,h,d)=>B.part('roof',ocean,x+u,y,z+v,w,h,d);
 const base=ground(0,0),joint='#a5a694',iron='#3a464d',glass='#ffe6a6';
 const bar=(c,a,q,w)=>B.bar(c,[x+a[0],a[1],z+a[2]],[x+q[0],q[1],z+q[2]],w);
 // Courses of cut stone: thin joints round a block, a few stones a shade apart.
 const courses=(u,v,w,d,lo,hi,step=2.6)=>{if(!detail)return;for(let Y=lo,n=0;Y<hi;Y+=step,n++){box(joint,u,Y,v,w+.14,.13,d+.14);const along=w>d,L=along?w:d,m=Math.round(L/9);for(let j=0;j<m;j++){if((j*7+n*5)%4)continue;const o=((j+.5)/m-.5)*L+(n%2?1.6:-1.2);if(Math.abs(o)>L/2-2)continue;box((j+n)%2?'#b6b5a2':'#d1cfbb',u+(along?o:0),Y+step/2,v+(along?0:o),along?3.2:w+.1,step-.2,along?d+.1:3.2)}}};
 // A round arch in the seaward face of something: wedge stones over two jambs.
 const arch=(u,v,w,lo,spring,t=1.3,deep=1)=>{const R=w/2;for(const k of [-1,1])box(trim,u+k*(R+t/2),(lo+spring)/2,v,t,spring-lo,deep);for(let i=0;i<9;i++){const a=(i+.5)/9*Math.PI,q=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),a);B.part('box',i===4?'#f0e9d6':trim,x+u+(R+t/2)*Math.cos(a),spring+(R+t/2)*Math.sin(a),z+v,t+(i===4?.5:0),(R+t)*Math.PI/9*1.03,deep+(i===4?.25:0),q)}};
 if(b.name==='Lark Quay'){
  const plaster=['#eadfc4','#d5a968','#c58b81','#e7c095','#afc0ae'];
  const tiles=['#a3664f','#665f64','#925045','#b98759','#766661'];
  const shutters=['#526f67','#376273','#8b654b','#7b6556','#526967'];
  // Each party wall is attached to two surveyed plots, with the lane left clear.
  for(const [u,v,w,d] of joinedPlots){
   const y=ground(u,v);
   const foot=Math.max(1.2,y-Math.min(ground(u-w/2,v+d/2),ground(u+w/2,v+d/2))+.5);
   box(dark,u,y-foot/2,v,w,foot,d);
   box('#d5b489',u,y+2.75,v,w,5.5,d);
   box('#a88064',u,y+5.72,v,w+.4,.5,d+.4);
  }
  for(const [u,v,w,d,h,paint,floors,seed] of garrisonHouses){
   const y=ground(u,v),front=v+d/2,laneSide=u<0?1:-1;
   const lower=Math.min(ground(u-w/2,v-d/2),ground(u+w/2,v-d/2),ground(u-w/2,front),ground(u+w/2,front));
   const foot=1+Math.max(0,y-lower),door=ground(u,front)+1.85;
   box(dark,u,y-foot/2,v,w+.20,foot,d+.20);
   box(plaster[paint],u,y+h/2,v,w,h,d);
   const eave=y+h-.12,ridge=eave+2.4+(seed%5)*.55,flip=seed%3===1;
   const along=(flip?d:w)/2+.58,across=(flip?w:d)/2+.58;
   const p=(a,b,c)=>[x+u+(flip?c:a),b,z+v+(flip?-a:c)];
   const nw=p(-along,eave,-across),ne=p(along,eave,-across),sw=p(-along,eave,across),se=p(along,eave,across);
   const west=p(-along,ridge,0),east=p(along,ridge,0);
   B.tri(nw,west,east,tiles[paint]);B.tri(nw,east,ne,tiles[paint]);
   B.tri(west,sw,se,tiles[paint]);B.tri(west,se,east,tiles[paint]);
   B.tri(nw,sw,west,plaster[paint]);B.tri(ne,east,se,plaster[paint]);
   B.bar(tiles[(paint+2)%5],west,east,.24);
   const chimney=u-laneSide*w*.29;
   if(seed%4!==2){
    box('#99775e',chimney,ridge-.7,v-d*.18,1.15,3.1,1.2);
    box('#ba9573',chimney,ridge+.96,v-d*.18,1.45,.32,1.46);
   }
   if(!detail)continue;
   box(wood,u,door,front+.10,2.2,3.7,.22);
   box(trim,u,door+1.87,front+.16,2.56,.24,.32);
   const sideGlass=shutters[paint];
   for(let floor=0;floor<floors;floor++){
    const Y=y+3.25+floor*5.25;
    for(const a of [-1,1]){
     const U=u+a*w*.29;
     box(ocean,U,Y,front+.13,1.56,1.96,.17);
     box(trim,U,Y-1.04,front+.24,2.38,.18,.45);
     for(const hand of [-1,1])box(sideGlass,U+hand*1.12,Y,front+.16,.6,2.13,.23);
     if((seed+floor+a)%3===0){
      box(wood,U,Y-1.03,front+.41,1.8,.42,.45);
      for(let j=0;j<3;j++)box(j===1?'#b85f4e':'#617752',U+(j-1)*.52,Y-.70,front+.47,.39,.36,.27);
     }
    }
   }
   if(floors>1&&seed%3===0){
    const Y=y+5.45,width=w*.53;
    box(ocean,u,Y+1.30,front+.14,1.86,2.45,.22);
    box(wood,u,Y,front+.75,width,.34,1.64);
    box(trim,u,Y+1.30,front+1.53,width,.15,.16);
    for(let j=0;j<6;j++)box(wood,u+(j/5-.5)*(width-.12),Y+.63,front+1.49,.12,1.28,.15);
   }
   if(seed%4===1){
    for(let j=0;j<4;j++){
     const U=u+(j-1.5)*1.40,c=j%2?'#da9c5c':'#e5cfa4';
     B.tri([x+U-.7,door+2.55,z+front],[x+U-.7,door+1.9,z+front+2.1],[x+U+.7,door+1.9,z+front+2.1],c);
     B.tri([x+U-.7,door+2.55,z+front],[x+U+.7,door+1.9,z+front+2.1],[x+U+.7,door+2.55,z+front],c);
    }
   }
   if(floors>1&&seed%5===2){
    for(let j=0;j<7;j++)box('#b8a88f',u+laneSide*(3.7-j*.68),door-1.85+j*.5,front+.75,1,1,1.35);
    B.bar(wood,[x+u+laneSide*3.8,door-.6,z+front+1.28],[x+u-laneSide*.45,door+2.7,z+front+1.28],.12);
   }
  }
  if(detail){
   // Wide light treads are continuously joined, with low retaining walls on
   // the shoulders. A single lighter material keeps the far view legible.
   const width=6.8, strips=8, runs=4;
   const edge=(u,v,lift)=>[x+u,ground(u,v)+lift,z+v];
   for(let v=101,j=0;v<194;v+=3.1,j++){
    const end=Math.min(194,v+3.1),m=(v+end)/2;
    const stone=j%4===0?'#d2c5aa':'#d8ccb2';
    // Subdivide the cross-slope so a tread follows the ground through
    // small rises without being read as a waist-high surface by the
    // solid world. The four strips along its run share the same tint.
    for(let i=0;i<strips;i++){
     const u=-width+i*width*2/strips,w=u+width*2/strips;
     for(let k=0;k<runs;k++){
      const near=v+(end-v)*k/runs,far=v+(end-v)*(k+1)/runs;
      const lo=.19+k*.14/runs,hi=.19+(k+1)*.14/runs;
      const a=edge(u,near,lo),b=edge(w,near,lo),c=edge(w,far,hi),d=edge(u,far,hi);
      B.tri(a,c,b,stone);B.tri(a,d,c,stone);
     }
     if(j){
      const a=edge(u,v,.19),b=edge(w,v,.19),c=edge(w,v,.33),d=edge(u,v,.33);
      B.tri(a,b,c,'#c5b79f');B.tri(a,c,d,'#c5b79f');
     }
    }
    for(const side of [-1,1]){
     if((v>122&&v<127)||(v>145&&v<150)||(v>169&&v<175))continue;
     const u=side*7.45,line=ground(u,m);
     box('#bdb099',u,line+.24,m,1.15,1.1,end-v+.08);
     box('#e3d7bd',u,line+.85,m,1.37,.26,end-v+.12);
    }
   }
   for(const v of [117,140,164,184])for(const side of [-1,1]){
    const a=side*13,c=side*37,h=Math.max(ground(a,v),ground(c,v))+5;
    for(const u of [a,c]){
     const foot=ground(u,v);
     B.bar(wood,[x+u,foot,z+v],[x+u,h,z+v],.16);
    }
    B.bar('#665345',[x+a,h,z+v],[x+c,h-.25,z+v],.07);
    for(let j=1;j<5;j++){
     const k=j/6,u=a+(c-a)*k,v0=v+.16*(j%2?1:-1),top=h-.25*k;
     box(j%2?'#f4e6cc':'#a5b9b5',u,top-.9,v0,1.8+(j%3)*.45,1.8,.11);
    }
   }
  }
 }
 // Walls keep their true height from the almost flat cut terrace.
 for(const [i,[u,v,w,d]] of fortRects.entries()){
  if(i>=8)break;
  const y=ground(u,v),h=i<6?16:9;
  box(dark,u,y+.65,v,w+1.6,1.4,d+1.6);
  box(stone,u,y+h/2,v,w,h,d);
  box(trim,u,y+h-.25,v,w+1.1,1.1,d+1.1);courses(u,v,w,d,y+3.2,y+h-1.4);
  if(detail&&i<6){ // Corbels carry the cornice; buttresses and arrow slits break up the long outside.
   const along=w>d,L=along?w:d,out=along?Math.sign(v):Math.sign(u),n=Math.max(2,Math.round(L/3.1));
   for(let j=0;j<n;j++){const o=((j+.5)/n-.5)*L;for(const k of [-1,1])box(trim,u+(along?o:k*(w/2+.4)),y+h-1.35,v+(along?k*(d/2+.4):o),along?.8:.9,1.1,along?.9:.8)}
   const m=Math.max(1,Math.round(L/17));for(let j=0;j<m;j++){const o=((j+.5)/m-.5)*L;box(stone,u+(along?o:out*(w/2+.5)),y+5.4,v+(along?out*(d/2+.5):o),along?2.6:1.2,10.8,along?1.2:2.6);box(trim,u+(along?o:out*(w/2+.45)),y+10.9,v+(along?out*(d/2+.45):o),along?2.9:1.2,.5,along?1.2:2.9);
    if(j<m-1){const q=o+L/m/2;for(const k of [-1,1]){box(dark,u+(along?q:k*(w/2+.06)),y+8.3,v+(along?k*(d/2+.06):q),along?.55:.2,3.6,along?.2:.55)}}}
  }
  if(detail){const along=w>d,n=Math.ceil(Math.max(w,d)/7);for(let j=0;j<n;j++)box(stone,u+(along?((j+.5)/n-.5)*w:0),y+h+1.7,v+(!along?((j+.5)/n-.5)*d:0),along?3.7:w+1,3.4,along?d+1:3.7)}
 }
 for(const u of [-72,72])for(const v of [-66,66]){
  const y=ground(u,v),t=b.name==='Lark Quay'&&skylineTowers.find(t=>t.u===u&&t.v===v);
  if(!t){
   box(dark,u,y+1,v,15,2,15);cyl(stone,u,y+12,v,8,24);cyl(trim,u,y+24.5,v,9,1.2);
   for(let i=0;i<8;i++){const a=i*Math.PI/4;cyl(stone,u+Math.sin(a)*7.2,y+26,v+Math.cos(a)*7.2,1.6,2.5)}
   for(const side of [-1,1])box(dark,u+side*3,y+15,v+7.5,1,5,.36);
   continue;
  }
  const r=t.r,h=t.height,top=y+h;
  cyl(dark,u,y+1.4,v,r+.28,3);cyl(stone,u,y+h/2,v,r,h);
  cyl(trim,u,y+h*.58,v,r+.2,1.05);cyl(dark,u,top-5,v,r+1,1.4);
  cyl(stone,u,top-2.3,v,r+2.1,4.3);cyl(trim,u,top,v,r+2.45,1.3);
  for(let j=0;j<12;j++){
   const a=j*Math.PI/6,X=u+Math.cos(a)*(r+1.08),Z=v+Math.sin(a)*(r+1.08);
   cyl(stone,X,top-5.1,Z,1.22,3.6);
   box(stone,X,top+1.5,Z,2.08,2.55,2.04);
  }
  for(const Y of [y+h*.35,y+h*.68])for(const i of [-1,1]){
   box(dark,u+i*r*.29,Y,v+r*.965,1.14,4.8,.35);
   box(trim,u+i*r*.29,Y-2.5,v+r*.985,1.56,.31,.50);
  }
  // Long cloth standards remain legible against the stone from the water.
  const bannerY=top-10.9,bannerZ=v+r+.95;
  B.bar(wood,[x+u-2.7,bannerY+4.0,z+bannerZ],[x+u+2.7,bannerY+4.0,z+bannerZ],.15);
  box('#2c546b',u,bannerY,bannerZ,4.6,7.8,.19);
  for(const a of [-1,1])for(const j of [0,1]){
   const mid=y+h-9.96-j*1.35;
   B.bar('#e3c895',[x+u+a*.95,mid+.33,z+bannerZ+.15],[x+u,mid-.27,z+bannerZ+.15],.20);
  }
  const flagY=t.lantern?top+15:top+9,pole=t.lantern?15:9;
  if(t.lantern){
   cyl(ocean,u,top+3.8,v,r*.58,6.7);
   cyl('#e5a756',u,top+5.0,v,r*.595,3.9);
   for(let j=0;j<12;j++){const a=j*Math.PI/6;cyl(brass,u+Math.cos(a)*r*.606,top+5,v+Math.sin(a)*r*.606,.26,5.55)}
   cyl(dark,u,top+7.8,v,r*.69,.8);
   B.part('cone',ocean,x+u,top+9.6,z+v,r*.68,3.8,r*.68);
  }
  cyl(wood,u,flagY-pole/2,v,.27,pole);
  const a=[x+u,flagY,z+v],bb=[x+u+11,flagY-.38,z+v+.65],c=[x+u+9,flagY-5.2,z+v+.52],d=[x+u,flagY-5.65,z+v];
  for(const face of [[a,bb,c],[a,c,d],[c,bb,a],[d,c,a]])B.tri(...face,t.lantern?'#e6d5aa':'#2e5268');
  B.bar(t.lantern?ocean:'#e8cf97',[x+u+.3,flagY-2.8,z+v+.055],[x+u+9.85,flagY-2.55,z+v+.65],.24);
 }
 // Gate towers and open lintel. Portcullis is a dynamic prop: genuinely
 // absent for those allowed in, physically present and shut for pirates.
 for(const u of [-17,17]){
  const y=ground(u,66);box(dark,u,y+1,66,8,2,11);box(stone,u,y+11,66,8,22,11);box(trim,u,y+21,66,9,2,12);roof(u,y+26,66,11,8,13);
 }
 // One broad stone arch between the towers, with a fighting gallery over it and the name cut into a slate frieze.
 {const y=Math.max(ground(-17,66),ground(17,66)),lo=Math.min(ground(-13,66),ground(13,66));
  box(stone,0,y+18.6,66,27,5.2,6);box(trim,0,y+21.3,66,28,.9,7.2);box(trim,0,y+16.05,66,27,.5,6.6);
  for(let i=0;i<6;i++)box(stone,-11.5+i*4.6,y+23.3,68.6,2.6,3.2,1.5);
  box('#35546a',0,y+18.7,69.1,25.4,3.9,.4);for(const k of [-1,1]){box(brass,0,y+18.7+k*2,69.25,25.8,.22,.35);box(brass,k*12.8,y+18.7,69.25,.22,4.2,.35)}
  if(b.name==='Lark Quay')inscription(bar,'#f4df9c','BREAKWATER',0,y+18.7,69.42,.38);
  for(const e of [-1,1]){const f=66+e*3.2,R=12.2,S=y+4.2;arch(0,f,R*2,lo,S,1.1,.9);
   // Stone fills the corners between the arch and the beam.
   for(let i=0;i<12;i++){const a=i/12*Math.PI,q=(i+1)/12*Math.PI,top=y+16.2,P=(a,h)=>[x+(R+1)*Math.cos(a),h??S+(R+1)*Math.sin(a),z+f-e*.2],A=P(a),C=P(q);if(A[1]>top&&C[1]>top)continue;const a0=[A[0],top,A[2]],c0=[C[0],top,C[2]];A[1]=Math.min(A[1],top);C[1]=Math.min(C[1],top);B.tri(A,C,c0,stone);B.tri(A,c0,a0,stone);B.tri(C,A,c0,stone);B.tri(c0,A,a0,stone)}}
  if(detail)for(const k of [-1,1]){courses(k*17,66,8,11,y+3.5,y+20.5);box(dark,k*17,y+12,71.6,.6,4,.2);box(trim,k*17,y+9.8,71.65,1.6,.4,.3);
   // Lanterns on iron arms beside the way in.
   bar(iron,[k*17,y+8.2,71.5],[k*17,y+8.6,73.1],.12);box(iron,k*17,y+7.9,73.1,1.1,.2,1.1);box(glass,k*17,y+7.2,73.1,.8,1.2,.8);box(iron,k*17,y+6.5,73.1,1.1,.2,1.1)}
 }
 for(const side of [-1,1]){
  const y=ground(side*25,68);cyl(wood,side*25,y+14,70,.35,28);
  const p=(a,h)=>[x+side*25+a,y+26+h,z+70+.25*Math.sin(a)];
  B.tri(p(0,0),p(11,0),p(11,-7),trim);B.tri(p(0,0),p(11,-7),p(0,-7),trim);
  for(let j=0;j<4;j++)for(let k=0;k<2;k++)B.bar(ocean,p(1.6+j*2,-3.4-k*1.2+(j%2?.55:0)),p(3.6+j*2,-3.4-k*1.2+(j%2?0:.55)),.16);
  box(brass,side*25+5, y+24.5,70.4,1.9,2.9,.2)
 }
 // Arsenal and the command house: separate doors and visible shutter slots.
 for(const side of [-1,1]){
  const u=side*(side<0?43:47),v=-39,y=ground(u,v);
  box(dark,u,y+1,v,34,2,30);box(stone,u,y+9,v,32,18,28);box(trim,u,y+17.5,v,33,1.1,29);roof(u,y+23,v,35,11,31);
  courses(u,v,32,28,y+3,y+16.6);
  const pane=(a,h,lit)=>{box(lit?glass:'#3d6079',a,y+h,v+14.1,2.9,4.4,.3);box(iron,a,y+h,v+14.3,.18,4.4,.15);for(const q of [-.8,.8])box(iron,a,y+h+q,v+14.3,2.9,.16,.15);box(trim,a,y+h-2.5,v+14.35,4,.5,.9);box(trim,a,y+h+2.45,v+14.3,3.9,.5,.7);for(const q of [-1,1])box('#3f5c6e',a+q*2.25,y+h,v+14.3,1.3,4.5,.25)};
  for(const j of [-11,-5.6,5.6,11]){pane(j+u,13.2,Math.abs(j)<6);if(Math.abs(j)>6)pane(j+u,6.2,side<0)}
  for(let i=0;i<5;i++)box(i%2?'#7c5740':wood,u-2.2+i*1.1,y+3.9,v+14.2,1.06,7.8,.5);for(const h of [1.6,4.4,7])box(iron,u,y+h,v+14.5,5.4,.35,.14);arch(u,v+14.3,6,y,y+7.4,.9,.8);box(trim,u,y+.25,v+15.6,8.4,.5,2.8);box(trim,u,y+.62,v+15.1,7.2,.4,1.8);
  if(detail){for(const q of [-1,1]){bar(iron,[u+q*4.6,y+8.4,v+14.3],[u+q*4.6,y+8.7,v+15.5],.1);box(glass,u+q*4.6,y+7.7,v+15.5,.7,1.1,.7);box(iron,u+q*4.6,y+8.35,v+15.5,1,.2,1)}
   box('#99775e',u+side*11,y+27,v-4,2.6,9,2.6);box(trim,u+side*11,y+31.6,v-4,3.3,.7,3.3);
   box('#2c546b',u+(side<0?-8.3:8.3),y+12.4,v+14.5,2.2,7,.16);for(const q of [0,1])for(const k of [-1,1])bar('#e3c895',[u+(side<0?-8.3:8.3)+k*.8,y+12.6-q*1.2,v+14.65],[u+(side<0?-8.3:8.3),y+12-q*1.2,v+14.65],.14)}
  if(side<0)for(let j=0;j<4;j++){const X=u-11+j*7,V=-18;box(wood,X,ground(X,V)+.65,V,4,1.2,3)}
 }
 // Two open-air holding cells, iron grilles, benches and posted notices.
 for(const [u,v,w,d] of fortRects.slice(10)){
  const y=ground(u,v);box(dark,u,y+.5,v,w,1,d);box(trim,u,y+7.5,v,w,.7,d);
  const along=w>d,n=Math.ceil(Math.max(w,d)/2.2);
  for(let i=0;i<n;i++)cyl('#374851',u+(along?((i+.5)/n-.5)*w:0),y+4,v+(!along?((i+.5)/n-.5)*d:0),.17,7)
 }
 box(trim,7,ground(7,-29)+7.5,-29,6,.7,2);
 for(const side of [-1,1])box(wood,side*7,ground(side*7,-42)+.85,-42,9,1.7,2.3);
 if(detail)for(const V of [-46,-41,-36,-31])box(wood,0,ground(0,V)+7.7,V,31,.5,.7);
 // The court is paved from wall to wall: big worn flags, a darker border, and a ring round the middle.
 if(detail){const e=5.5,tint=(u,v)=>{const q=Math.hypot(u,v-14);if(q<13&&q>7.5)return '#8fa0a3';if(Math.abs(u)>61||Math.abs(v)>55)return '#a4a594';const n=Math.abs(Math.round(u*3.1+v*7.7))%5;return n===0?'#b3b2a0':n<3?'#c4c1ad':'#bcbaa6'};
  for(let v=-63;v<62;v+=e)for(let u=-69;u<69;u+=e){const P=(a,c)=>[x+a,ground(a,c)+.045,z+c],g=.06,U=Math.min(69,u+e)-g,V=Math.min(63,v+e)-g,c=tint(u+e/2,v+e/2);B.tri(P(u+g,v+g),P(u+g,V),P(U,V),c);B.tri(P(u+g,v+g),P(U,V),P(U,v+g),c)}}
 // Courtyard markings and signal bell. The center and services stay walkable.
 if(detail){
  // The paved harbour apron leads directly off the surveyed road.
  for(let j=-1;j<=1;j++)for(let v=35;v<=100;v+=5){const u=j*5;box((v+j)%2?'#aba998':'#c9c4af',u,ground(u,v)+.075,v,4.85,.15,4.8)}
  // A visible brass path and blue stores sign identify the western service way.
  for(const [u,v] of [[-90,3],[-79,3],[-65,3],[-65,12],[-56,12],[-44,12],[-31,12],[-31,2]]){box('#b99052',u,ground(u,v)+.065,v,2.2,.12,2.2)}
  box(ocean,-83,ground(-83,15)+3.3,15,12,3.1,.5);inscription(bar,'#f4df9c','STORES',-83,ground(-83,15)+3.3,15.36,.28);
  for(let j=-3;j<=3;j++)for(const v of [4,21,38])box(trim,j*10,ground(j*10,v)+.05,v,6,.08,.35);
  for(const u of [-52,52])for(const v of [20,48]){const y=ground(u,v);cyl(wood,u,y+2.6,v,.26,5.2);box(ocean,u,y+5.25,v,1.4,1.2,1.4);box('#ffe3a9',u,y+5.25,v,1.1,.85,1.47)}
  // Practice racks and covered powder barrels outside the arsenal.
  for(let j=0;j<3;j++){const u=-47+j*6,v=-12,y=ground(u,v);cyl(wood,u,y+1.4,v,1.6,2.8);cyl(dark,u,y+.6,v,1.66,.13);cyl(dark,u,y+2.2,v,1.66,.13)}
 }
 return true
}
