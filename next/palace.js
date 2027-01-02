// 198 · The five seats of power have a hall you walk into: open doors, two rows of columns, a throne under tall windows,
// and side doors to the garden behind. One floor plan, five faces: tiered roofs, domes or steep gables (AI: Claude).
// solids.js reads the drawn walls, so what you see is what stops you.
export const HALL=Object.freeze({back:-104,w:58,d:42,wall:2.4,door:6.5,doorH:13,side:3.8,sideU:21,sideH:9,high:24});
// Under the palace roof? Then its own lamps light it. Site coordinates.
export function palaceIndoor(s,u,v){
 return s?.kind==='capital'&&Math.abs(u)<HALL.w/2-1&&Math.abs(v-HALL.back)<HALL.d/2-1?{u:0,v:HALL.back+2,h:15,far:78,power:240}:null}
export function buildPalace(B,b,s,at,detail,{wall,trim,roof,accent,edge,dome,east}){
 const {back,w,d,wall:t,door,doorH,side,sideU,sideH,high}=HALL,X=s.x,Z=s.z+back,y=at(X,Z),hw=w/2,hd=d/2,PI=Math.PI;
 const gold='#f0b640',oak='#75492f',pale='#efe3c8',glass='#ffe9a8',cool='#9fd0e2',iron='#3a3a44',floor=['#d9cdb4','#c4b598'];
 const box=(c,u,h,v,a,k,l)=>B.part('box',c,X+u,y+h,Z+v,a,k,l),span=(c,u,v,a,l,lo,hi)=>box(c,u,(lo+hi)/2,v,a,hi-lo,l);
 const post=(c,u,v,r,lo,hi)=>B.part('cylinder',c,X+u,y+(lo+hi)/2,Z+v,r,hi-lo,r),ball=(c,u,h,v,a,k=a,l=a)=>B.part('ball',c,X+u,y+h,Z+v,a,k,l);
 const P=(u,h,v)=>[X+u,y+h,Z+v],tri=(c,a,q,e)=>B.tri(P(...a),P(...q),P(...e),c),quad=(c,a,q,e,f)=>{tri(c,a,q,e);tri(c,e,f,a)};
 const bar=(c,a,q,r)=>B.bar(c,P(...a),P(...q),r);
 const turned=(c,u,h,v,a,k,l,ang)=>{const q=Math.sin(ang/2),r=Math.cos(ang/2);B.part('box',c,X+u,y+h,Z+v,a,k,l,{isQuaternion:true,_x:0,_y:0,_z:q,_w:r,x:0,y:0,z:q,w:r})};
 const arch=(c,u,v,half,spring,thick,deep)=>{const n=11;for(let i=0;i<n;i++){const a=(i+.5)/n*PI;turned(c,u+(half+thick/2)*Math.cos(a),spring+(half+thick/2)*Math.sin(a),v,thick,(half+thick)*PI/n*1.04,deep,a)}};
 // ---- the shell ----
 const slab=(u,v,a,l,lo=0,hi=high)=>{span(wall,u,v,a,l,lo,hi);if(lo<1)span(trim,u,v,a+.9,l+.9,0,2)};
 for(const k of [-1,1]){
  slab(k*(hw-t/2),0,t,d);
  slab(k*(door+(hw-door)/2),hd-t/2,hw-door,t);
  slab(k*(sideU+side+(hw-sideU-side)/2),-hd+t/2,hw-sideU-side,t);span(wall,k*sideU,-hd+t/2,side*2,t,sideH,high);
  for(const e of [-1,1])span(trim,k*sideU+e*(side+.35),-hd+t/2,.7,t+.8,0,sideH);span(trim,k*sideU,-hd+t/2,side*2+2,t+.8,sideH,sideH+.9)
 }
 slab(0,-hd+t/2,(sideU-side)*2,t);span(wall,0,hd-t/2,door*2,t,doorH,high);
 span(trim,0,0,w+2,d+2,high,high+1.2);span(edge,0,0,w+2.6,d+2.6,high+1.2,high+1.6);
 // Tall windows, right through the wall: light outside, light inside.
 const win=(u,v,along,lo,hi,lit)=>{const a=along?3:t+.5,l=along?t+.5:3;span(lit?glass:cool,u,v,a,l,lo,hi);span(trim,u,v,along?4:t+1,along?t+1:4,lo-.7,lo);span(trim,u,v,along?4:t+1,along?t+1:4,hi,hi+.7);if(detail){span(iron,u,v,along?.22:t+.7,along?t+.7:.22,lo,hi);for(let h=lo+2.6;h<hi;h+=2.6)span(iron,u,v,along?3:t+.7,along?t+.7:3,h,h+.2)}};
 for(const k of [-1,1]){for(let i=0;i<4;i++)win(k*(hw-t/2),-13.5+i*9,false,6,18,i%2);for(const u of [12.5,20.5])win(k*u,hd-t/2,true,6,18,u<15);win(k*8,-hd+t/2,true,8,20,1)}
 // ---- the face to the court ----
 arch(edge,0,hd+.1,door,doorH-door,1.1,1.2);for(const k of [-1,1])span(edge,k*(door+.55),hd+.1,1.1,1.2,0,doorH-door);
 for(const k of [-1,1])tri(wall,[k*door,doorH,hd+.05],[k*door,doorH-door,hd+.05],[k*door*.3,doorH,hd+.05]);
 // Doors folded back against the wall.
 for(const k of [-1,1]){span(oak,k*(door+3.9),hd+.45,5.4,.5,.1,11.2);if(detail){for(const h of [2,6,10])span(gold,k*(door+3.9),hd+.75,5.5,.2,h,h+.45);for(let i=0;i<4;i++)ball(gold,k*(door+1.9+i*1.3),4,hd+.85,.22)}}
 const porch=hd+6.5;for(const k of [-1,1])for(const u of [9.4,18]){post(trim,k*u,porch,1.5,0,1.2);post(pale,k*u,porch,1.05,1.2,17);post(edge,k*u,porch,1.5,17,18)}
 span(trim,0,hd+3.6,40,8.6,18,19.2);span(edge,0,hd+3.6,41,9.4,19.2,19.7);
 if(detail)for(let i=0;i<4;i++)span(i%2?pale:trim,0,hd+2.4+i*1.6,32-i*.6,8-i*.2,.02,.2-i*.04);
 if(east)B.part('roof',roof,X,y+22.2,Z+hd+3.6,31,5,8.6);
 else{for(const k of [-1,1])quad(roof,[k*21.5,19.6,hd+8.6],[k*21.5,19.6,hd-1],[0,27.5,hd-1],[0,27.5,hd+8.6]);tri(wall,[-20,19.6,hd+7.9],[20,19.6,hd+7.9],[0,27,hd+7.9]);ball(gold,0,22.3,hd+8,1.9,1.9,.5);ball(accent,0,22.3,hd+8.3,1.3,1.3,.5)}
 for(const k of [-1,1]){const u=k*13.7,v=porch+.3;quad(accent,[u-1.9,17,v],[u+1.9,17,v],[u+1.9,7.5,v],[u-1.9,7.5,v]);quad(accent,[u+1.9,17,v-.05],[u-1.9,17,v-.05],[u-1.9,7.5,v-.05],[u+1.9,7.5,v-.05]);tri(accent,[u-1.9,7.5,v],[u+1.9,7.5,v],[u,5.6,v]);tri(accent,[u+1.9,7.5,v-.05],[u-1.9,7.5,v-.05],[u,5.6,v-.05]);bar(gold,[u-2.3,17.1,v],[u+2.3,17.1,v],.16);tri(gold,[u-1,12.6,v+.05],[u+1,12.6,v+.05],[u,14.4,v+.05]);tri(gold,[u+1,12.6,v+.05],[u-1,12.6,v+.05],[u,10.8,v+.05])}
 // ---- the roof ----
 if(east){B.part('roof',roof,X,y+high+6.4,Z,(w+13)/1.414,10,(d+13)/1.414);span(wall,0,0,34,24,high+5,high+14.5);if(detail)for(const k of [-1,1])for(let i=0;i<5;i++)span(glass,-12+i*6,k*12.05,3.6,.3,high+8,high+12.5);span(edge,0,0,35.4,25.4,high+14.3,high+15);B.part('roof',roof,X,y+high+19.6,Z,47/1.414,9.4,37/1.414);span(edge,0,0,14,1,high+23.6,high+24.4);for(const k of [-1,1])ball(gold,k*7,high+25,0,.9,1.5,.9)}
 else if(dome){span(roof,0,0,w-1,d-1,high+1.4,high+1.9);if(detail)for(const k of [-1,1]){for(let i=0;i<11;i++)span(wall,-26+i*5.2,k*(hd+.2),3,1.4,high+1.6,high+4.4);for(let i=0;i<7;i++)span(wall,k*(hw+.2),-17+i*5.7,1.4,3,high+1.6,high+4.4)}
  post(wall,0,0,14,high+1.6,high+10);post(edge,0,0,14.6,high+9.6,high+10.8);if(detail)for(let i=0;i<16;i++){const a=i*PI/8;B.part('box',i%2?glass:cool,X+14*Math.sin(a),y+high+6,Z+14*Math.cos(a),2.2,5,.6,a)}
  B.part('round',roof,X,y+high+13,Z,14.4,14,14.4);post(gold,0,0,.5,high+26,high+32);ball(gold,0,high+32,0,1.3);
  for(const p of [-1,1])for(const q of [-1,1]){post(wall,p*23,q*15,4,high+1.6,high+7);B.part('round',roof,X+p*23,y+high+8,Z+q*15,4.4,5,4.4);ball(gold,p*23,high+13.4,q*15,.7)}}
 else{const A=hw+2.2,V=hd+1.6,H=high+1.5,R=high+21;for(const k of [-1,1]){quad(roof,[k*A,H,V],[k*A,H,-V],[0,R,-V],[0,R,V]);tri(wall,[-hw,H,k*(hd-.4)],[hw,H,k*(hd-.4)],[0,R-1.4,k*(hd-.4)]);if(detail)for(let i=1;i<7;i++){const q=i/7;bar(trim,[k*A*(1-q),H+(R-H)*q+.1,-V],[k*A*(1-q),H+(R-H)*q+.1,V],.12)}ball(gold,0,high+9,k*(hd-.2),3.3,3.3,.6);ball(glass,0,high+9,k*(hd+.1),2.7,2.7,.6)}span(trim,0,0,1.2,d+5,R-.5,R+.5);
  span(wall,0,0,9,9,R-9,R+7);if(detail)for(const k of [-1,1]){span(glass,k*4.55,0,.3,3,R,R+5);span(glass,0,k*4.55,3,.3,R,R+5)}B.part('roof',roof,X,y+R+13,Z,8.2,12,8.2);ball(gold,0,R+19.4,0,.8)}
 // ---- inside ----
 const inner=(u,v,a,l)=>{span('#f2e2bd',u,v,a,l,3.6,high-.4);span(oak,u,v,a+(a<1?.5:0),l+(l<1?.5:0),0,3.5)};
 for(const k of [-1,1]){inner(k*(hw-t-.05),0,.1,d-2*t);inner(k*(door+(hw-t-door)/2),hd-t-.05,hw-t-door,.1);inner(k*(sideU+side+(hw-t-sideU-side)/2),-hd+t+.05,hw-t-sideU-side,.1)}inner(0,-hd+t+.05,(sideU-side)*2,.1);
 const n=detail?12:1,m=detail?9:1,fw=(w-2*t)/n,fd=(d-2*t)/m;for(let i=0;i<n;i++)for(let j=0;j<m;j++)span(floor[(i+j)%2],-hw+t+(i+.5)*fw,-hd+t+(j+.5)*fd,fw,fd,.02,.1);
 span(accent,0,2,7,d-t-8,.1,.14);for(const k of [-1,1])span(gold,k*3.8,2,.6,d-t-8,.1,.15);
 span('#a98558',0,0,w-2*t,d-2*t,high-.5,high-.1);for(let i=0;i<7;i++)span(oak,-24+i*8,0,1.2,d-2*t,high-2,high-.5);
 for(const k of [-1,1]){span(oak,k*12,0,1.5,d-2*t,high-3.4,high-1.8);for(let i=0;i<4;i++){const v=-13+i*8.8;post(trim,k*12,v,1.7,0,1.3);post(pale,k*12,v,1.15,1.3,high-5);post(gold,k*12,v,1.35,high-5.6,high-5);post(trim,k*12,v,1.9,high-5,high-3.4);if(detail){for(const e of [-1,1])bar(oak,[k*12,high-8,v],[k*12,high-3.6,v+e*3.4],.3)}}
  // Cloths between the windows, in the colour of the house.
  if(detail)for(let i=0;i<3;i++){const v=-9+i*9,u=k*(hw-t-.35);quad(accent,[u,18.5,v-1.6],[u,18.5,v+1.6],[u,8,v+1.6],[u,8,v-1.6]);quad(accent,[u,18.5,v+1.6],[u,18.5,v-1.6],[u,8,v-1.6],[u,8,v+1.6]);span(gold,u,v,.3,3.6,18.5,18.9);span(gold,u-k*.05,v,.2,3.2,9,9.6);span(edge,u-k*.05,v,.2,1.5,12.4,15)}
  // Benches for those who wait.
  for(const v of [-4,8]){span(oak,k*22.5,v,2,8,1.5,1.9);for(const e of [-1,1])span(oak,k*22.5,v+e*3.3,1.6,.6,0,1.5);if(detail)span(accent,k*22.5,v,1.8,7.6,1.9,2.15)}
  // Fire bowls beside the throne.
  post(iron,k*7.2,-13,.3,0,3.4);post(iron,k*7.2,-13,1,3.4,4.1);if(detail)for(let i=0;i<5;i++){const a=i*1.26;tri(i%2?'#ffb347':'#ff7d33',[k*7.2+.7*Math.cos(a),4,-13+.7*Math.sin(a)],[k*7.2-.5*Math.sin(a),4,-13+.5*Math.cos(a)],[k*7.2,5.6+.4*(i%3),-13])}
 }
 // The throne: three low steps, a tall back, the sign of the house above it.
 for(let i=0;i<3;i++)span(i===1?gold:trim,0,-15.4,13-i*2.4,6.6-i*1.2,.02,.12+i*.05);
 span(gold,0,-16.4,4.6,3.6,0,2.5);span(accent,0,-16.2,3.6,3.2,2.5,3);span(gold,0,-17.9,5,.8,0,9.4);span(accent,0,-17.45,3.8,.3,3.2,8.6);for(const k of [-1,1]){span(gold,k*2.2,-16.2,.7,3.2,2.5,4.3);ball(gold,k*2.2,4.6,-14.7,.5);post(gold,k*2.5,-17.9,.35,0,10.4);ball(edge,k*2.5,10.9,-17.9,.6)}
 tri(gold,[-2.5,9.4,-17.5],[2.5,9.4,-17.5],[0,12,-17.5]);ball(edge,0,10.2,-17.3,.6);
 if(detail){const v=-hd+t+.4;quad(accent,[-5,21,v],[5,21,v],[5,12.6,v],[-5,12.6,v]);quad(accent,[5,21,v],[-5,21,v],[-5,12.6,v],[5,12.6,v]);span(gold,0,v,10.6,.3,21,21.5);ball(gold,0,17,v+.2,2.2,2.2,.3);ball(edge,0,17,v+.35,1.4,1.4,.3)}
 // Two wheels of light on chains.
 for(const v of [-5,8]){for(const k of [-1,1])bar(iron,[k*2.6,13,v],[0,high-2,v],.08);if(detail)for(let i=0;i<12;i++){const a=i*PI/6,q=(i+1)*PI/6;bar(gold,[3*Math.sin(a),13,v+3*Math.cos(a)],[3*Math.sin(q),13,v+3*Math.cos(q)],.16);post(pale,3*Math.sin(a),v+3*Math.cos(a),.17,13.1,14);ball(glass,3*Math.sin(a),14.3,v+3*Math.cos(a),.24,.42,.24)}}
}
