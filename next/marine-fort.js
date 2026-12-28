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
const garrisonHouses=[107,130,153,176].flatMap((v,row)=>[-69,-46,-23,23,46,69].map((u,col)=>[
 u,v+(col%2?2:-2),12+(col+row)%3,10+(col+2*row)%3,9+(col*3+row*2)%5,(row+col)%3
]));
export function fortSolid(b,x,z,r=0,pirate=false,cellOpen=false){
 const s=fortSite(b);if(!s)return false;const u=x-b.x-s.x,v=z-b.y-s.z;
 if(b.name==='Lark Quay'&&v>96-r&&v<188+r&&Math.abs(u)<80+r&&garrisonHouses.some(q=>rectHit(u,v,r,q)))return true;
 if(Math.abs(u)>90+r||Math.abs(v)>82+r)return false;
 return !cellOpen&&rectHit(u,v,r,[7,-29,6,2])||fortRects.some(q=>rectHit(u,v,r,q))||[-72,72].some(a=>[-66,66].some(c=>Math.hypot(u-a,v-c)<8.2+r))||[-17,17].some(a=>rectHit(u,v,r,[a,66,8,11]))||pirate&&rectHit(u,v,r,[0,66,29,5]);
}
export const fortLocal=(b,x,z)=>{const s=fortSite(b);return s?{u:x-b.x-s.x,v:z-b.y-s.z}:null};
const letters={B:['11110','10001','10001','11110','10001','10001','11110'],R:['11110','10001','10001','11110','10100','10010','10001'],E:['11111','10000','10000','11110','10000','10000','11111'],A:['01110','10001','10001','11111','10001','10001','10001'],K:['10001','10010','10100','11000','10100','10010','10001'],W:['10001','10001','10001','10101','10101','11011','10001'],T:['11111','00100','00100','00100','00100','00100','00100'],S:['01111','10000','10000','01110','00001','00001','11110'],O:['01110','10001','10001','10001','10001','10001','01110']};
function inscription(box,c,text,u,y,v,size){
 let left=u-text.length*6*size/2;
 for(const ch of text){const rows=letters[ch];if(rows)for(let j=0;j<7;j++)for(let i=0;i<5;){if(rows[j][i]!=='1'){i++;continue}let k=i+1;while(k<5&&rows[j][k]==='1')k++;box(c,left+(i+k-1)*size/2,y+(3-j)*size,v,(k-i)*size*.97,size*.97,.15);i=k}left+=6*size}
}
export function buildFort(B,b,s,at,detail){
 const stone='#c5c3ae',dark='#647679',trim='#e1dac3',ocean='#25495d',brass='#bc9158',wood='#694a35';
 const x=s.x,z=s.z;
 const ground=(u,v)=>at(x+u,z+v);
 const box=(c,u,y,v,w,h,d)=>B.part('box',c,x+u,y,z+v,w,h,d);
 const cyl=(c,u,y,v,r,h)=>B.part('cylinder',c,x+u,y,z+v,r,h,r);
 const roof=(u,y,v,w,h,d)=>B.part('roof',ocean,x+u,y,z+v,w,h,d);
 const base=ground(0,0);
 if(b.name==='Lark Quay'){
  const plaster=['#eae1cd','#c69657','#c58b81'],tiles=['#986550','#746467','#99644d'];
  for(const [u,v,w,d,h,paint] of garrisonHouses){
   const y=ground(u,v),lower=Math.min(ground(u-w/2,v-d/2),ground(u+w/2,v-d/2),ground(u-w/2,v+d/2),ground(u+w/2,v+d/2));
   const foot=1+Math.max(0,y-lower),door=ground(u,v+d/2)+1.85;
   box(dark,u,y-foot/2,v,w+.16,foot,d+.16);
   box(plaster[paint],u,y+h/2,v,w,h,d);
   B.part('roof',tiles[paint],x+u,y+h+2,z+v,w+1.25,4.4,d+1.19);
   if(detail){
    box(ocean,u,door,v+d/2+.08,2.1,3.72,.23);
    for(const a of [-1,1]){
     box(wood,u+a*w*.3,y+h*.66,v+d/2+.08,2.1,2.35,.18);
     box(trim,u+a*w*.3,y+h*.66-1.2,v+d/2+.22,2.25,.19,.40);
    }
   }
  }
  if(detail){
   // Stone treads follow the slope exactly. Their wide access lane joins
   // the existing forecourt and runs toward the flats above the water.
   let last=null;
   for(let v=101,j=0;v<194;v+=1.05,j++){
    const end=v+1.05;
    // One surface per tread. The two ends sit on the local cross-slope.
    const left=ground(-6.8,v)+.28,right=ground(6.8,v)+.28;
    const a=[x-6.8,left,z+v],b=[x+6.8,right,z+v];
    const c=[x+6.8,right,z+end],d=[x-6.8,left,z+end];
    const stone=j%7===0?'#b8ad98':'#c6bda9';
    B.tri(a,c,b,stone);B.tri(a,d,c,stone);
    if(last){B.tri(a,b,last[1],'#918472');B.tri(a,last[1],last[0],'#918472')}
    last=[d,c];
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
  box(trim,u,y+h-.25,v,w+1.1,1.1,d+1.1);
  if(detail){const along=w>d,n=Math.ceil(Math.max(w,d)/7);for(let j=0;j<n;j++)box(stone,u+(along?((j+.5)/n-.5)*w:0),y+h+1.7,v+(!along?((j+.5)/n-.5)*d:0),along?3.7:w+1,3.4,along?d+1:3.7)}
 }
 for(const u of [-72,72])for(const v of [-66,66]){
  const y=ground(u,v);box(dark,u,y+1,v,15,2,15);cyl(stone,u,y+12,v,8,24);cyl(trim,u,y+24.5,v,9,1.2);
  for(let i=0;i<8;i++){const a=i*Math.PI/4;cyl(stone,u+Math.sin(a)*7.2,y+26,v+Math.cos(a)*7.2,1.6,2.5)}
  for(const side of [-1,1])box(dark,u+side*3,y+15,v+7.5,1,5,.36)
 }
 if(b.name==='Lark Quay'){
  // One broad lantern tower rises behind the ring wall.
  const u=72,v=-66,y=ground(u,v);
  cyl(stone,u,y+36,v,7,25);cyl(trim,u,y+48.2,v,8.1,1.2);
  cyl(ocean,u,y+51.6,v,5.65,6.8);cyl('#e6ac59',u,y+52.1,v,5.84,4.4);
  for(let j=0;j<12;j++){
   const a=j*Math.PI/6;
   cyl(brass,u+Math.cos(a)*5.98,y+52.2,v+Math.sin(a)*5.98,.28,6.2);
  }
  cyl(dark,u,y+55.7,v,6.65,1);
  B.part('cone',ocean,x+u,y+59,z+v,6.45,6.2,6.45);
  cyl(brass,u,y+62.25,v,.34,3.9);
 }
 // Gate towers and open lintel. Portcullis is a dynamic prop: genuinely
 // absent for those allowed in, physically present and shut for pirates.
 for(const u of [-17,17]){
  const y=ground(u,66);box(dark,u,y+1,66,8,2,11);box(stone,u,y+11,66,8,22,11);box(trim,u,y+21,66,9,2,12);roof(u,y+26,66,11,8,13);
 }
 box(ocean,0,Math.max(ground(-17,66),ground(17,66))+17,66,28,5,5);
 box(brass,0,base+20,68.7,27,1.1,.5);
 if(detail&&b.name==='Lark Quay')inscription(box,'#f4df9c','BREAKWATER',0,base+17,68.66,.42);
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
  for(const j of [-1,1]){box(ocean,u+j*9,y+10,v+14.1,3.2,6,.3);box(trim,u+j*9,y+6.6,v+14.3,4,.7,.6)}
  box(wood,u,y+4.1,v+14.2,6,8,.55);box(brass,u,y+8.6,v+14.5,8,.7,.8);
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
 // Courtyard markings and signal bell. The center and services stay walkable.
 if(detail){
  // The paved harbour apron leads directly off the surveyed road.
  for(let j=-1;j<=1;j++)for(let v=35;v<=100;v+=5){const u=j*5;box((v+j)%2?'#aba998':'#c9c4af',u,ground(u,v)+.075,v,4.85,.15,4.8)}
  // A visible brass path and blue stores sign identify the western service way.
  for(const [u,v] of [[-90,3],[-79,3],[-65,3],[-65,12],[-56,12],[-44,12],[-31,12],[-31,2]]){box('#b99052',u,ground(u,v)+.065,v,2.2,.12,2.2)}
  box(ocean,-83,ground(-83,15)+3.3,15,12,3.1,.5);inscription(box,'#f4df9c','STORES',-83,ground(-83,15)+3.3,15.32,.25);
  for(let j=-3;j<=3;j++)for(const v of [4,21,38])box(trim,j*10,ground(j*10,v)+.05,v,6,.08,.35);
  for(const u of [-52,52])for(const v of [20,48]){const y=ground(u,v);cyl(wood,u,y+2.6,v,.26,5.2);box(ocean,u,y+5.25,v,1.4,1.2,1.4);box('#ffe3a9',u,y+5.25,v,1.1,.85,1.47)}
  // Practice racks and covered powder barrels outside the arsenal.
  for(let j=0;j<3;j++){const u=-47+j*6,v=-12,y=ground(u,v);cyl(wood,u,y+1.4,v,1.6,2.8);cyl(dark,u,y+.6,v,1.66,.13);cyl(dark,u,y+2.2,v,1.66,.13)}
 }
 return true
}
