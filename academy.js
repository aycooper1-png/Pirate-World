// Moondrop's original Four Seas academy: an open drill court with two entrances,
// a clock/bell tower and separate sleeping and teaching wings. Geometry is in
// island-local coordinates and shares the existing town foundations.
const wall='#e4e3d2',slate='#173c55',rim='#b9cdd2',shade='#8e9d9e',gold='#d5a75a',bronze='#94703f';
// What the Marine's Assize left of it: nothing yet, 'defend', 'change' or 'break'. Only that voyage changes it.
export const verdict=()=>typeof Play!=='undefined'&&Play.save?.side==='marine'&&Play.save.assize||'';
const dyes=['#c9583f','#e0a83c','#4f8f7a','#7a5a8f','#d98a6a','#5a86a8'];
const glyph={
 A:['01110','10001','10001','11111','10001','10001','10001'],
 N:['10001','11001','10101','10101','10011','10001','10001'],
 D:['11110','10001','10001','10001','10001','10001','11110'],
 Y:['10001','10001','01010','00100','00100','00100','00100'],
 B:['11110','10001','10001','11110','10001','10001','11110'],
 W:['10001','10001','10001','10101','10101','11011','10001'],
 H:['10001','10001','10001','11111','10001','10001','10001'],
 O:['01110','10001','10001','10001','10001','10001','01110'],
 I:['111','010','010','010','010','010','111'],
 S:['01111','10000','10000','01110','00001','00001','11110'],
 T:['11111','00100','00100','00100','00100','00100','00100'],
 F:['11111','10000','10000','11110','10000','10000','10000'],
 R:['11110','10001','10001','11110','10100','10010','10001'],
 '?':['01110','10001','00001','00010','00100','00000','00100'],
 ' ':['00','00','00','00','00','00','00']
};
export const isAcademy=(b,s)=>b.name==='Moondrop'&&s===b.sites?.find(v=>v.kind==='town');
function lettering(B,box,x,y,z,text,scale=.29){
 const widths=[...text].map(ch=>glyph[ch][0].length+1),total=widths.reduce((a,b)=>a+b,0)-1;let left=x-total*scale/2;
 for(const ch of text){const rows=glyph[ch];for(let j=0;j<rows.length;j++)for(let k=0;k<rows[j].length;){if(rows[j][k]==='0'){k++;continue}let e=k+1;while(rows[j][e]==='1')e++;box(gold,left+(k+e-1)*scale/2,y+(3-j)*scale,z,(e-k)*scale*.97,scale*.96,.13);k=e}left+=(rows[0].length+1)*scale}
}
export function academy(B,b,s,at,detail){
 if(!isAcademy(b,s))return false;
 const {x,z}=s,ground=(u,v)=>at(x+u,z+v),box=(c,u,y,v,w,h,d)=>B.part('box',c,x+u,y,z+v,w,h,d),
 post=(c,u,y,v,r,h)=>B.part('cylinder',c,x+u,y,z+v,r,h,r),
 block=(u,v,r)=>B.blocks.push([x+u,z+v,r]),
 roof=(u,y,v,w,h,d)=>B.part('roof',slate,x+u,y,z+v,w,h,d);
 const line=(c,u,y,v,U,Y,V,r)=>B.bar(c,[x+u,y,z+v],[x+U,Y,z+V],r);
 const after=verdict(),free=after==='break';let dye=0;
 const banner=(u,v,h)=>{
  if(free){// The poles are still good. Somebody's washing goes out on them, and a lamp at night.
   const c=dyes[dye++%dyes.length];post(shade,u,h+9,v,.33,21);post('#ffd98a',u,h+20.2,v,1,1.5);post(slate,u,h+21.4,v,1.3,.5);
   for(let i=0;i<3;i++){const y=h+15-i*4.2,w=8-i*1.4;line(bronze,u,y,v,u+w+1,y-.5,v,.1);B.tri([x+u+1,y-.1,z+v],[x+u+w,y-.45,z+v],[x+u+w-.6,y-3.6,z+v+.4],i%2?wall:c);B.tri([x+u+1,y-.1,z+v],[x+u+w-.6,y-3.6,z+v+.4],[x+u+1.4,y-3.3,z+v+.3],i%2?wall:c)}
   return}
  post(shade,u,h+9,v,.33,21);post(gold,u,h+19.6,v,.58,.8);
  const q=(a,d)=>[x+u+a,h+18+d,z+v+.25*Math.sin(a*.52)];
  B.tri(q(0,0),q(9,0),q(9,-5),wall);B.tri(q(0,0),q(9,-5),q(0,-5),wall);
  for(const k of [0,1])for(let i=0;i<4;i++)line(slate,u+1.5+i*1.5,h+15.2-k*.86+(i%2?.52:0),v+.35,u+3+i*1.5,h+15.2-k*.86+((i+1)%2?.52:0),v+.35,.15);
  box(slate,u+4.5,h+16.8,v+.36,1.3,1.85,.17);box(gold,u+4.5,h+16.8,v+.46,.63,1.15,.15)
 };
 // Clear cross street; the two wings leave the existing Brandt/scholar
 // coordinates and the route from the western road into the court unobstructed.
 for(const side of [-1,1]){
  const u=side*49,v=-43,y=ground(u,v),W=34,D=36;
  box(shade,u,y+1,v,W+2,2,D+2);box(wall,u,y+13,v,W,26,D);box(rim,u,y+25.5,v,W+1,2,D+1);
  roof(u,y+30,v,W+2,9,D+2);block(u,v,21);
  for(const floor of [7,17])for(let i=-1;i<=1;i++){const X=u+i*9;box(slate,X,y+floor,v+D/2+.12,3.6,6.7,.3);box(rim,X,y+floor,v+D/2+.35,.45,6.6,.2);box(rim,X,y+floor-3.8,v+D/2+.35,4.4,.9,.25);if(free)for(const k of [-1,1])box(floor>9?'#f3f2ea':dyes[(i+4+side)%6],X+k*1.35,y+floor+.3,v+D/2+.5,1.1,6.4,.16)}
  box(slate,u,y+4.6,v+D/2+.23,5,9,.48);
  if(detail){for(const j of [-1,1])box(gold,u+j*8,y+26.9,v+D/2+.16,8,.45,.4);banner(u+side*18,v+23,ground(u+side*18,v+23))}
 }
 const y=ground(0,-69);
 box(shade,0,y+1,-69,30,2,26);box(wall,0,y+16,-69,27,32,23);box(rim,0,y+31,-69,29,2,25);block(0,-69,19);
 // Open bell gallery above the solid tower, four piers, copper bell visible.
 for(const a of [-1,1])for(const d of [-1,1])box(wall,a*9,y+38,-69+d*8,4,14,4);
 box(slate,0,y+46,-69,28,2,25);roof(0,y+51,-69,31,13,28);
 B.bar(bronze,[x-9,y+43,z-69],[x+9,y+43,z-69],.55);
 post(bronze,0,y+39,-69,2.9,4.8);post(gold,0,y+36.5,-69,4.05,.9);
 post(gold,0,y+35.6,-69,.7,1.7);
 box(slate,0,y+23,-57.3,10,9,.3);
 for(let j=0;j<12;j++){const a=j*Math.PI/6;box(gold,3.62*Math.sin(a),y+23+3.62*Math.cos(a),-57.05,.51,.57,.2)}
 line(gold,0,y+23,-56.9,0,y+26,-56.9,.17);line(gold,0,y+23,-56.9,2.4,y+22.3,-56.9,.17);
 // South ceremonial gate and open western cross-street. Wall segments
 // use individual terrain heights and circular collision hints.
 for(const side of [-1,1]){
  const u=side*22,v=73,h=ground(u,v);
  box(shade,u,h+1,v,9,2,10);box(wall,u,h+11,v,8,22,8);box(rim,u,h+21,v,10,2,10);roof(u,h+25,v,12,7,12);block(u,v,5);
  banner(side*36,v+5,ground(side*36,v+5));
  for(let j=0;j<4;j++){const U=side*(37+j*13),g=ground(U,73);box(wall,U,g+4.8,73,14,10,4);box(rim,U,g+10,73,14,1.5,5);block(U,73,5)}
  for(const k of [-1,1])for(let j=0;j<4;j++){const V=k*(25+j*13),g=ground(side*82,V);box(wall,side*82,g+5,V,4,10,14);box(rim,side*82,g+10,V,5,1.5,14);block(side*82,V,5)}
 }
 const top=Math.max(ground(-22,73),ground(22,73))+18.5;
 box(slate,0,top,73,38,6,3.5);box(gold,0,top+3.1,73,39,.75,4.2);
 if(detail)lettering(B,box,0,top,74.81,'WHO IS IT FOR?',.48);
 if(detail&&after==='change'){box(slate,0,top-5.1,73,24,4,2.4);box(gold,0,top-3.05,73.2,24.6,.45,2.8);lettering(B,box,0,top-5.1,74.35,'AND SAY SO',.36)}
 if(detail&&free){box('#8a5a3a',0,top-5.1,73,25,4,1.6);lettering(B,box,0,top-5.1,73.95,'FOR ANYBODY',.36)}
 if(detail&&after==='change'){// Every order hangs here with its reason, for whoever comes by.
  for(const s of [-1,1]){const U=s*14,V=60,g=ground(U,V);for(const j of [-1,1])post(bronze,U+j*4,g+4,V,.3,8);box('#7a5a3c',U,g+5.2,V,8.4,5.2,.35);roof(U,g+8.6,V,10,1.6,2);for(let i=0;i<8;i++)box(i%3?'#f6eed8':'#e8d9b0',U-3+(i%4)*2,g+6.4-Math.floor(i/4)*2.3,V+.26,1.5,1.9,.08);block(U,V,2.4)}}
 if(detail&&free){// All the coats in one heap, as high as somebody could throw.
  const U=0,V=12,g=ground(U,V);for(let i=0;i<34;i++){const a=i*2.4,d=6.4*Math.sqrt(1-i/36);B.part('ball',i%7?(i%2?'#f4f3ea':'#dfe4e2'):slate,x+U+d*.8*Math.cos(a),g+.5+i*.14,z+V+d*.8*Math.sin(a),1.9,.75,1.5)}post(gold,U,g+6,V,.35,.7);B.blocks.push([x+U,z+V,5.6,6.4]);
  for(const s of [-1,1]){const A=s*22,p=ground(A,20),q=ground(A,44);post(shade,A,p+4.5,20,.3,9);post(shade,A,q+4.5,44,.3,9);line(bronze,A,p+8.6,20,A,q+8.6,44,.1);for(let i=0;i<6;i++){const Z=z+22+i*3.8,h=(p+q)/2+8.4,c=i%3?'#f4f3ea':dyes[i%6];B.tri([x+A,h,Z],[x+A,h,Z+3],[x+A+.5,h-4.2,Z+2.7],c);B.tri([x+A,h,Z],[x+A+.5,h-4.2,Z+2.7],[x+A+.4,h-3.9,Z+.3],c)}}}
 if(detail&&after==='defend'){// The door under the clock stands open, with a light in it, and a broom beside it.
  const g=ground(0,-57);box('#1c2a33',0,g+4.5,-57.35,6,9,.4);box('#ffd98a',0,g+3.6,-57.1,3.6,6.4,.2);B.bar(bronze,[x+4.4,g+.2,z-56.6],[x+3.9,g+6.5,z-57.1],.16);B.part('cone','#d9b26a',x+4.4,g+.7,z-56.6,.8,1.5,.8)}
 // Painted drill markings stay beneath the actual walking surface.
 if(detail){
  for(let j=-4;j<=4;j++)for(const V of [-13,4,21,38])box(rim,j*11,ground(j*11,V)+.035,V,7,.08,.28);
  for(const side of [-1,1])for(let j=0;j<4;j++){const U=side*(60+j*4),V=38,g=ground(U,V);post(shade,U,g+1.1,V,.3,2.2);box(slate,U,g+3.3,V,1.55,2.2,1.28);post(gold,U,g+4.9,V,.6,.8);block(U,V,1.1)}
 }
 return true
}
