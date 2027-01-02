// 171 · The Marine headquarters, our own shape (AI: Claude; site and sea rules by GPT, 104): pale stone in two rings,
// a square harbour behind straight moles, a long vaulted hall under slate and one tall square signal tower.
// Everything you can stand on comes from marine-hq-layout.js, so what you see is what carries you.
import * as T from 'three';
export function marineHQArt(B,L,at,detail){
 const {HQ,walls,towers,piers,keep,Y,hall,stairs,gateRise,climb,wing,furniture}=L,PI=Math.PI;
 const stone='#c6ccc6',pale='#d9dcd2',shade='#9aa5a6',dark='#5c6b75',navy='#274a72',gold='#d9b25c',roof='#4a5c6c',ridge='#37474f',glass='#fff0bd',wood='#7a5a3e',iron='#39424a',white='#f4f2e8';
 const world=(u,v)=>[HQ.x+u,HQ.shore+v*HQ.sign],level=(u,v)=>at(...world(u,v));
 const part=(kind,c,u,y,v,w,h,d,rot=0)=>{const [x,z]=world(u,v);B.part(kind,c,x,y,z,w,h,d,rot)};
 const box=(c,u,v,w,d,lo,hi)=>part('box',c,u,(lo+hi)/2,v,w,hi-lo,d),cyl=(c,u,v,r,lo,hi)=>part('cylinder',c,u,(lo+hi)/2,v,r,hi-lo,r);
 const P=(u,y,v)=>{const [x,z]=world(u,v);return [x,y,z]},tri=(a,b,c,s)=>B.tri(P(...a),P(...b),P(...c),s),quad=(a,b,c,d,s)=>{tri(a,b,c,s);tri(c,d,a,s)};
 const bar=(c,a,b,r)=>B.bar(c,P(...a),P(...b),r);
 const roll=a=>new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),a);
 // Courses of cut stone: a plinth, thin joints, a cornice.
 const mass=(u,v,w,d,lo,hi,{cornice=true,courses=true,c=stone}={})=>{
  box(c,u,v,w,d,lo,hi);box(shade,u,v,w+1.2,d+1.2,lo,Math.min(hi,lo+3));if(cornice)box(pale,u,v,w+1.3,d+1.3,hi-1.3,hi);
  if(detail&&courses)for(let y=lo+6;y<hi-2.5;y+=3.4)box(shade,u,v,w+.16,d+.16,y,y+.16)
 };
 // Battlements along one edge, from p to q, facing out.
 const merlons=(u0,v0,u1,v1,y,thick=1.5)=>{const len=Math.hypot(u1-u0,v1-v0),n=Math.max(1,Math.round(len/5.4)),alongU=Math.abs(u1-u0)>Math.abs(v1-v0);box(pale,(u0+u1)/2,(v0+v1)/2,alongU?len:thick,alongU?thick:len,y,y+1.5);for(let i=0;i<n;i++){const t=(i+.5)/n;box(stone,u0+(u1-u0)*t,v0+(v1-v0)*t,alongU?3:thick,alongU?thick:3,y+1.5,y+3.7)}};
 const rail=(u0,v0,u1,v1,y0,y1)=>{const n=Math.max(1,Math.round(Math.hypot(u1-u0,v1-v0)/4));for(let i=0;i<=n;i++){const t=i/n;box(pale,u0+(u1-u0)*t,v0+(v1-v0)*t,1,1,y0+(y1-y0)*t-.5,y0+(y1-y0)*t+2.7)}bar(pale,[u0,y0+2.5,v0],[u1,y1+2.5,v1],.42)};
 // A round arch in a wall that faces +v or -v: dark mouth, ring of wedge stones.
 const arch=(u,v,w,y0,spring,out,{mouth=dark,ring=pale}={})=>{const r=w/2,n=9;if(mouth){box(mouth,u,v,w,.5,y0,spring);for(let i=0;i<n;i++){const a=i/n*PI,b=(i+1)/n*PI;tri([u,spring,v+out*.26],[u+r*Math.cos(a),spring+r*Math.sin(a),v+out*.26],[u+r*Math.cos(b),spring+r*Math.sin(b),v+out*.26],mouth)}}
  for(const s of [-1,1])box(ring,u+s*(r+.55),v+out*.4,1.1,1.3,y0,spring);for(let i=0;i<n;i++){const a=(i+.5)/n*PI;part('box',ring,u+(r+.6)*Math.cos(a),spring+(r+.6)*Math.sin(a),v+out*.4,1.2,(r+1.2)*PI/n*1.04,1.3,roll(HQ.sign<0?a:a))}};
 const banner=(u,y,v,w,h,out)=>{const z=v+out*.35;quad([u-w/2,y,z],[u+w/2,y,z],[u+w/2,y-h,z],[u-w/2,y-h,z],navy);tri([u-w/2,y-h,z],[u+w/2,y-h,z],[u,y-h-w*.55,z],navy);for(const s of [-1,1])quad([u,y-h*.72,z+out*.08],[u+s*w/2,y-h*.42,z+out*.08],[u+s*w/2,y-h*.42-w*.24,z+out*.08],[u,y-h*.72-w*.24,z+out*.08],white);bar(gold,[u-w/2-.7,y+.1,z],[u+w/2+.7,y+.1,z],.22)};
 const flag=(u,v,y0,y1,w)=>{cyl(wood,u,v,.4,y0,y1);ell(u,y1+.5,v);const y=y1-.6;quad([u,y,v],[u+w,y-.8,v],[u+w,y-w*.5-.8,v],[u,y-w*.5,v],navy);quad([u,y-w*.17,v+.06],[u+w,y-w*.17-.8,v+.06],[u+w,y-w*.31-.8,v+.06],[u,y-w*.31,v+.06],white);quad([u,y-w*.17,v-.06],[u+w,y-w*.17-.8,v-.06],[u+w,y-w*.31-.8,v-.06],[u,y-w*.31,v-.06],white)};
 const ell=(u,y,v)=>part('round',gold,u,y,v,.7,.7,.7);
 const gable=(u,v,w,d,y,h,alongU=true,c=roof)=>{const a=w/2+1.6,b=d/2+1.6;if(alongU){for(const s of [-1,1])quad([u-a,y,v+s*b],[u+a,y,v+s*b],[u+a,y+h,v],[u-a,y+h,v],c);for(const s of [-1,1])tri([u+s*w/2,y,v-d/2],[u+s*w/2,y,v+d/2],[u+s*w/2,y+h*d/(2*b),v],stone);box(ridge,u,v,w+4,1,y+h-.3,y+h+.5)}
  else{for(const s of [-1,1])quad([u+s*a,y,v-b],[u+s*a,y,v+b],[u,y+h,v+b],[u,y+h,v-b],c);for(const s of [-1,1])tri([u-w/2,y,v+s*d/2],[u+w/2,y,v+s*d/2],[u,y+h*w/(2*a),v+s*d/2],stone);box(ridge,u,v,1,d+4,y+h-.3,y+h+.5)}
  if(detail)for(let i=1;i<5;i++){const t=i/5;for(const s of [-1,1])alongU?bar(ridge,[u-a,y+h*t+.08,v+s*b*(1-t)],[u+a,y+h*t+.08,v+s*b*(1-t)],.09):bar(ridge,[u+s*a*(1-t),y+h*t+.08,v-b],[u+s*a*(1-t),y+h*t+.08,v+b],.09)}};
 const spire=(u,v,w,y,h,c=roof)=>{const r=w/2;for(const [a,b,p,q] of [[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])tri([u+a*r,y,v+b*r],[u+p*r,y,v+q*r],[u,y+h,v],c)};
 const gun=(u,v,y,out=1,du=0)=>{const fu=du,fv=du?0:out;box(wood,u,v,du?4:2.2,du?2.2:4,y+.5,y+1.6);for(const s of [-1,1])for(const k of [-1,1])part('round',iron,u+(du?k*1.3:s*1.2),y+.6,v+(du?s*1.2:k*1.3),.6,.6,.6);bar(iron,[u-fu*1.9,y+2,v-fv*1.9],[u+fu*3.3,y+2.5,v+fv*3.3],.62);bar(iron,[u+fu*3,y+2.48,v+fv*3],[u+fu*3.5,y+2.54,v+fv*3.5],.82);part('round',iron,u-fu*2.2,y+1.95,v-fv*2.2,.5,.5,.5)};
 const lamp=(u,v,y)=>{cyl(iron,u,v,.22,y,y+5.4);box(gold,u,v,1.2,1.2,y+5.4,y+5.7);box(glass,u,v,.9,.9,y+5.7,y+7.1);spire(u,v,1.8,y+7.1,1.1,iron)};
 const steps=(u,w,s,base)=>{for(let i=0;i<s.n;i++){const a=s.from+(s.to-s.from)*i/s.n,b=s.from+(s.to-s.from)*(i+1)/s.n,top=climb((i+.5)/s.n,s)+(i?0:.13);if(top-.02<=base(a,b))continue;box(i%2?pale:stone,u,(a+b)/2,w,Math.abs(b-a)+.02,base(a,b),top);if(detail)box(shade,u,a+(b-a)*.04,w,.22,top-.28,top+.03)}};

 // ---------- the outer ring and the moles ----------
 for(const k of [-1,1]){
  const o=k*157,i=k*145;
  mass(k*151,-177,12,174,2,Y.wall);merlons(o-k*.8,-262,o-k*.8,-91,Y.wall);box(pale,i+k*.5,-236,1,44,Y.wall,Y.wall+1.3);box(pale,i+k*.5,-131,1,80,Y.wall,Y.wall+1.3);
  if(detail)for(let v=-250;v<-95;v+=22){mass(k*158,v,3.4,5,2,Y.wall-6,{courses:false});box(dark,k*157.1,v+11,.4,1,Y.wall-13,Y.wall-8)}
  mass(k*83,-264,136,12,2,Y.wall);merlons(k*17,-269.2,k*140,-269.2,Y.wall);box(pale,k*80,-258.5,126,1,Y.wall,Y.wall+1.3);
  // Down to the sea: the wall walk comes down in broad steps and runs out along the mole.
  const S=stairs.find(s=>s.name==='harbour');steps(k*151,18,S,()=>-7);
  mass(k*151,119.5,18,327,-7,Y.sea);merlons(k*159.2,-43,k*159.2,266,Y.sea);box(pale,k*142.6,112,1,310,Y.sea,Y.sea+1.3);
  rail(k*159.4,-90,k*159.4,-44,Y.wall,Y.sea);rail(k*142.6,-90,k*142.6,-44,Y.wall,Y.sea);
  for(const v of [60,120,180,232]){gun(k*155.4,v,Y.sea,1,k);if(detail)for(const s of [-1,1])box(stone,k*158.6,v+s*3.4,2.6,1.8,Y.sea,Y.sea+4.4)}
  if(detail)for(let v=-20;v<270;v+=24){mass(k*161,v,4,6,-7,9,{courses:false,cornice:false});part('ball',shade,k*165,-1.5,v+11,4,4.5,5)}
  for(let v=10;v<262;v+=50)lamp(k*143.8,v,Y.sea);
  // Sea bastion: round, low, a great lantern on it.
  part('cylinder',stone,k*151,(Y.sea-7)/2,278,17,Y.sea+7,17);part('cylinder',shade,k*151,-3.5,278,18,7,18);part('cylinder',pale,k*151,Y.sea-.54,278,17.5,1.2,17.5);
  for(let j=0;j<18;j++){const a=j*PI/9,x=Math.sin(a),z=Math.cos(a);if(x*k<-.4&&Math.abs(z)<.55||z<-.5&&Math.abs(x)<.62)continue;part('box',stone,k*151+x*16.2,Y.sea+1.8,278+z*16.2,3,3.6,1.6,HQ.sign<0?-a:a)}
  {const x=k*157.5,z=284.5;part('cylinder',stone,x,Y.sea+15,z,5,30,5);part('cylinder',shade,x,Y.sea+1.5,z,5.6,3,5.6);for(const y of [10,20,29])part('cylinder',pale,x,Y.sea+y,z,5.4,1.2,5.4);part('cylinder',navy,x,Y.sea+24.5,z,5.1,4,5.1);part('cylinder',iron,x,Y.sea+30.4,z,6.6,.8,6.6);part('cylinder',glass,x,Y.sea+34,z,3.3,6.4,3.3);for(let j=0;j<6;j++){const a=j*PI/3;box(iron,x+3.6*Math.sin(a),z+3.6*Math.cos(a),.4,.4,Y.sea+30.8,Y.sea+37.2)}part('cone',roof,x,Y.sea+40,z,5.4,5.6,5.4);ell(x,Y.sea+43,z)}
  // The sea wall climbs to the gatehouse.
  mass(k*118,278,62,18,-7,Y.sea);steps0(k);merlons(k*90,286.2,k*136,286.2,Y.sea);box(pale,k*112,269.6,46,1,Y.sea,Y.sea+1.3);
  for(const u of [100,117,133])gun(k*u,283,Y.sea);
  // Gate towers.
  part('cylinder',stone,k*49,(Y.gate-7)/2,278,14,Y.gate+7,14);part('cylinder',shade,k*49,-2.5,278,15.2,9,15.2);part('cylinder',pale,k*49,Y.gate-.7,278,14.7,1.4,14.7);
  if(detail)for(let y=8;y<Y.gate-4;y+=4)part('cylinder',shade,k*49,y,278,14.1,.18,14.1);
  for(let j=0;j<16;j++){const a=j*PI/8,x=Math.sin(a),z=Math.cos(a);if(Math.abs(z)<.72)continue;part('box',stone,k*49+x*13.2,Y.gate+1.8,278+z*13.2,3.1,3.6,1.6,HQ.sign<0?-a:a)}
  banner(k*49,Y.gate-4,292,7,15,1);banner(k*49,Y.gate-4,264,7,13,-1);for(const x of [-7.5,7.5])for(const z of [-7.5,7.5])box(stone,k*49+x,278+z,2.2,2.2,Y.gate,Y.gate+16);for(const y of [Y.gate+12.5])for(const s of [-1,1]){box(stone,k*49,278+s*7.5,15,2.2,y,y+3.5);box(stone,k*49+s*7.5,278,2.2,15,y,y+3.5)}box(pale,k*49,278,21,21,Y.gate+16,Y.gate+18);mass(k*49,278,17,17,Y.gate+18,Y.gate+32);for(const e of [-1,1])for(const x of [-4,4]){box(dark,k*49+x,278+e*8.6,2,.4,Y.gate+22,Y.gate+28);box(dark,k*49+e*8.6,278+x,.4,2,Y.gate+22,Y.gate+28)}box(pale,k*49,278,20,20,Y.gate+32,Y.gate+33.4);spire(k*49,278,23,Y.gate+33.4,17);flag(k*49,278,Y.gate+50,Y.gate+66,15);
  for(const [x,z] of [[0,14.1],[k*-9,10.9]])box(dark,k*49+x,278+z,1,.5,11,16);
  // Corner lookouts of the land side, under slate.
  part('cylinder',stone,k*151,(Y.wall+2)/2,-264,16,Y.wall-2,16);part('cylinder',pale,k*151,Y.wall-.6,-264,16.6,1.2,16.6);for(const [x,z] of [[-8,-8],[8,-8],[-8,8],[8,8]])box(stone,k*151+x,-264+z,2,2,Y.wall,Y.wall+11);box(pale,k*151,-264,21,21,Y.wall+11,Y.wall+12.4);spire(k*151,-264,24,Y.wall+12.4,12);ell(k*151,Y.wall+25,-264);
  for(let j=0;j<16;j++){const a=j*PI/8,x=Math.sin(a),z=Math.cos(a);if(z>.55||x*k<-.3)continue;part('box',stone,k*151+x*15.2,Y.wall+1.7,-264+z*15.2,3,3.4,1.6,HQ.sign<0?-a:a)}
 }
 function steps0(k){for(let i=0;i<gateRise.n;i++){const a=gateRise.from+(gateRise.to-gateRise.from)*i/gateRise.n,b=gateRise.from+(gateRise.to-gateRise.from)*(i+1)/gateRise.n,top=climb((i+.5)/gateRise.n,gateRise);box(i%2?pale:stone,k*(a+b)/2,278,Math.abs(b-a)+.02,18,-7,top)}mass(k*58,278,16,18,-7,Y.gate,{cornice:false});for(const v of [269.5,286.5])rail(k*88,v,k*64,v,Y.sea,Y.gate)}
 // The bridge over the sea gate, with its arch.
 box(stone,0,278,74,16,Y.gate-4.2,Y.gate);box(pale,0,278,74,17.2,Y.gate-1.2,Y.gate);
 for(const z of [269.4,286.6]){const out=z>278?1:-1;for(let i=0;i<14;i++){const a=(i+.5)/14*PI;part('box',pale,35.5*Math.cos(a),Y.gate-17+15*Math.sin(a),z,3.2,3.4,1.6,roll(a))}for(const s of [-1,1])tri([s*36,Y.gate-4,z],[s*36,Y.gate-17,z],[s*18,Y.gate-4,z],stone);merlons(-36,z,36,z,Y.gate);box(navy,0,z+out*.9,12,.6,Y.gate-3.6,Y.gate+3.2);for(const s of [-1,1])quad([0,Y.gate-2,z+out*1.3],[s*5,Y.gate+1.4,z+out*1.3],[s*5,Y.gate-.4,z+out*1.3],[0,Y.gate-3.8+.4,z+out*1.3],white)}

 // ---------- the land gate ----------
 box(stone,0,-264,30,12,24,Y.wall+3);merlons(-15,-269.4,15,-269.4,Y.wall+3);arch(0,-270.2,21,level(0,-270),15,-1,{mouth:null});arch(0,-257.8,21,level(0,-258),15,1,{mouth:null});for(const s of [-1,1])for(const z of [-270.05,-257.95])tri([s*15,25,z],[s*15,14,z],[s*3,25.4,z],stone);
 for(const k of [-1,1]){banner(k*23,29,-270.2,6,12,-1);for(const z of [-271,-257])lamp(k*14,z-(z<-264?3:0),level(k*14,z))}

 // ---------- the upper ring: terrace on casemates ----------
 box(stone,0,-181,290,106,2,Y.terrace);// the cut for the road stairs is dressed below
 const faceV=-128;for(const k of [-1,1]){box(shade,k*84.5,faceV+.6,120,1.2,4,9.5);box(pale,k*84.5,faceV+.4,120,1.2,Y.terrace-1.6,Y.terrace);
  for(const u of [36,54,73,95,117,137]){mass(k*u,faceV+1.6,4,3.6,4,Y.terrace-2,{courses:false});}
  for(const u of [45,64,84,106,127]){arch(k*u,faceV+.3,9,level(k*u,faceV),12.5,1);if(detail){for(let j=-1;j<2;j++)box(iron,k*u+j*2.3,faceV+.7,.3,.3,level(k*u,faceV),15);box(iron,k*u,faceV+.7,8.6,.3,10.6,11)}}
  merlons(k*27,-129.2,k*144,-129.2,Y.terrace);for(const u of [40,62,84,106,128]){gun(k*u,-131.6,Y.terrace);for(const s of [-1,1]){box(stone,k*u+s*3.3,-129.6,1.8,4,Y.terrace,Y.terrace+4.6);box(pale,k*u+s*3.3,-129.6,2.2,4.4,Y.terrace+4.6,Y.terrace+5.2)}}
  const W=stairs.find(s=>s.name==='wall');steps(k*140.5,9,W,()=>Y.terrace-.5);box(stone,k*140.5,-178,9,12,Y.terrace-.5,Y.wall);rail(k*136.4,-218,k*136.4,-184,Y.terrace,Y.wall);rail(k*136.4,-184,k*136.4,-172.4,Y.wall,Y.wall);rail(k*136.4,-172.4,k*145,-172.4,Y.wall,Y.wall);
 }
 // Paving of the terrace.
 const tileY=Y.terrace+.06;for(let v=-256;v<-130;v+=7)for(let u=-143.5;u<143;u+=7){if(Math.abs(u+3.5)<15&&v<-232)continue;const q=Math.abs(u+3.5),c=q<9?'#c9ced0':q<13?'#7f95a8':(Math.round(u/7+v/7)&1)?'#b4bab4':'#c2c6bd';quad([u+.07,tileY,v+.07],[u+6.93,tileY,v+.07],[u+6.93,tileY,v+6.93],[u+.07,tileY,v+6.93],c)}
 // Grand stairs with cheek walls, and the stairs up from the land road.
 const grand=stairs.find(s=>s.name==='grand'),road=stairs.find(s=>s.name==='road');
 steps(0,48,grand,()=>3);for(const k of [-1,1]){for(let i=0;i<4;i++){const v=-128+i*8.4,y=Y.terrace-i*4;mass(k*25.8,v+3.6,3.6,8.6,3,y+1.6,{courses:false});}lamp(k*25.8,-96.5,11.6);lamp(k*25.8,-127,Y.terrace+1.6)}
 steps(0,30,road,()=>3);
 for(const k of [-1,1])rail(k*15.6,-257,k*15.6,-234,Y.terrace,Y.terrace);

 // ---------- the great hall ----------
 {const {u,v,w,d,door,wall:t,eaves}=hall,y=Y.terrace,hw=w/2,hd=d/2;
  for(const k of [-1,1])mass(u+k*(hw-t/2),v,t,d,y,eaves);
  for(const e of [-1,1]){const z=v+e*(hd-t/2),f=v+e*hd;
   for(const k of [-1,1]){const c=k*(door+(hw-door)/2);mass(c,z,hw-door,t,y,y+5.5,{cornice:false});box(stone,c,z,hw-door,t,y+15.5,eaves);// tall windows between piers
    for(let i=0;i<4;i++){const x=k*(door+5+i*9.4);box(stone,x-k*3.4,z,3,t,y+5.5,y+15.5);box(glass,x+k*1.2,z,6.4,.5,y+5.5,y+15.5);box(iron,x+k*1.2,z,.35,.8,y+5.5,y+15.5);box(iron,x+k*1.2,z,6.4,.8,y+10.3,y+10.6);arch(x+k*1.2,f,6.2,y+5.5,y+14.6,e,{mouth:null});mass(x-k*3.4,f+e*1.1,2.4,2.4,y,eaves-1.5,{courses:false})}}
   box(stone,0,z,door*2,t,y+13,eaves);arch(0,f,door*2-1.2,y,y+9.6,e,{mouth:null});for(const s of [-1,1])tri([s*door,y+18,f-e*.2],[s*door,y+9,f-e*.2],[s*2,y+18,f-e*.2],stone);
   // Open doors, folded back.
   for(const s of [-1,1]){box(wood,s*(door-.4),f+e*3.4,.7,6.6,y,y+11);for(const h of [2.4,7.6])box(iron,s*(door-.4),f+e*3.4,.95,6.7,y+h,y+h+.6)}
   // Porch front.
   mass(-door-3.4,f+e*2.2,4,4.6,y,eaves+2,{courses:true});mass(door+3.4,f+e*2.2,4,4.6,y,eaves+2);box(pale,0,f+e*1.6,26,3.6,eaves+1,eaves+2.6);tri([-14,eaves+2.6,f+e*2.6],[14,eaves+2.6,f+e*2.6],[0,eaves+12,f+e*2.6],stone);for(const s of [-1,1])quad([s*15,eaves+2.2,f+e*3.6],[0,eaves+12.8,f+e*3.6],[0,eaves+12.8,v],[s*15,eaves+2.2,v],roof);
   banner(0,eaves-1,f+e*.2,9,12,e);banner(-door-3.4,eaves-2,f+e*4.5,3.4,14,e);banner(door+3.4,eaves-2,f+e*4.5,3.4,14,e)
  }
  box(pale,u,v-hd,w+3,2.6,eaves-1.2,eaves+.6);box(pale,u,v+hd,w+3,2.6,eaves-1.2,eaves+.6);
  // Long vault of slate over the nave, ribbed; inside it is pale with dark ribs.
  const n=14,A=hd+1.4,H=19,pt=(i,x,k=0)=>{const a=PI*i/n;return [x,eaves+(H-k)*Math.sin(a),v+(A-k)*Math.cos(a)]};for(let i=0;i<n;i++){quad(pt(i,-hw-1.2),pt(i,hw+1.2),pt(i+1,hw+1.2),pt(i+1,-hw-1.2),i%2?roof:'#526575');quad(pt(i,-hw+1,1.1),pt(i,hw-1,1.1),pt(i+1,hw-1,1.1),pt(i+1,-hw+1,1.1),'#cfcdbf');for(const k of [-1,1])tri([k*(hw-.6),eaves,v],pt(i,k*(hw-.6),1),pt(i+1,k*(hw-.6),1),i>2&&i<n-3?glass:stone);for(const x of [-44,-31,-19.5,19.5,31,44])bar(ridge,pt(i,x,-.25),pt(i+1,x,-.25),.55);for(const x of [-37,-26,-13,13,26,37])bar(wood,pt(i,x,1.5),pt(i+1,x,1.5),.5)}
  // Columns of the nave.
  for(const k of [-1,1])for(const c of [-189,-211])for(const x of [13,26,37]){const r=x===13?2:1.15;cyl(pale,k*x,c,r,y,eaves-2);box(shade,k*x,c,r*2.7,r*2.7,y,y+1.6);box(pale,k*x,c,r*2.9,r*2.9,eaves-3.2,eaves-1.6);if(x===13)banner(k*x,eaves-5,c+(c>-200?2.1:-2.1),2.6,11,c>-200?1:-1)}
  for(const c of [-189,-211])box(wood,0,c,90,1.6,eaves-1.6,eaves);
  // Chart tables, benches, lamps, and the carpet that leads through.
  quad([-4,y+.12,v-hd],[4,y+.12,v-hd],[4,y+.12,v+hd],[-4,y+.12,v+hd],navy);for(const s of [-1,1])quad([s*4,y+.14,v-hd],[s*4.7,y+.14,v-hd],[s*4.7,y+.14,v+hd],[s*4,y+.14,v+hd],gold);
  for(const k of [-1,1]){box(wood,k*26,-200,8.4,3.8,y+2.6,y+3.1);for(const a of [-1,1])for(const b of [-1,1])box(wood,k*26+a*3.6,-200+b*1.5,.5,.5,y,y+2.6);box('#e9dcb4',k*26,-200,6.4,2.8,y+3.1,y+3.18);box(navy,k*26+1,-200.3,1.4,.9,y+3.18,y+3.3);for(const b of [-1,1])box(wood,k*26,-200+b*3.6,7.4,1,y+1.2,y+1.6);box('#3f6b8a',k*44.1,-200,.3,20,y+5,y+15);box('#d9cba0',k*43.9,-203,.3,7,y+7,y+11);box('#b9c48a',k*43.9,-196,.3,5,y+9,y+13);lamp(k*20,-181,y);lamp(k*20,-219,y)}
 }
 // ---------- the signal tower on the crossing ----------
 {const [u,v,w,d,h]=keep,lo=58,a=146;mass(u,v,w,d,lo,a);for(const [x,z] of [[-1,-1],[1,-1],[-1,1],[1,1]])mass(u+x*(w/2),v+z*(d/2),4.4,4.4,lo-2,a+1.5,{courses:false});
  for(const e of [-1,1]){for(const y of [66,82,98,114,130])for(const x of [-6,0,6]){box(dark,u+x,v+e*(d/2+.1),2.2,.5,y,y+8);box(dark,u+e*(w/2+.1),v+x,.5,2.2,y,y+8);if(detail){box(pale,u+x,v+e*(d/2+.5),3.2,.7,y-1,y-.3);box(pale,u+e*(w/2+.5),v+x,.7,3.2,y-1,y-.3)}}banner(u,a-2,v+e*(d/2+.4),6,9,e)}
  for(let y=63;y<a;y+=15)box(pale,u,v,w+1.4,d+1.4,y-1.6,y-.6);
  box(pale,u,v,w+8,d+8,a+1,a+3);box(stone,u,v,w+6,d+6,a-1,a+1);for(const s of [-1,1]){merlons(u-14,v+s*14.2,u+14,v+s*14.2,a+3);merlons(u+s*14.2,v-14,u+s*14.2,v+14,a+3)}
  for(const [x,z] of [[-1,-1],[1,-1],[-1,1],[1,1]])box(stone,u+x*7,v+z*7,3,3,a+3,a+16);cyl(glass,u,v,3.2,a+5,a+13);cyl(gold,u,v,3.8,a+4,a+5);cyl(gold,u,v,3.8,a+13,a+14);box(pale,u,v,20,20,a+16,a+18);spire(u,v,22,a+18,17);flag(u,v,a+33,h+20,26);
  // Signal arms, the tower's own sign far out at sea.
  for(const s of [-1,1]){bar(wood,[u+s*15,a+3,v],[u+s*15,a+21,v],.5);bar(white,[u+s*15,a+18,v],[u+s*26,a+25,v],.7);bar(navy,[u+s*15,a+18,v],[u+s*24,a+10,v],.7)}
 }
 // ---------- the two wings ----------
 for(const k of [-1,1]){const {v,w,d,wall:t,door:g,high,split}=wing,u=k*wing.u,y=Y.terrace,top=y+high,hw=w/2,hd=d/2,lin=y+10.2;gable(u,v,w,d,top,13);
  const plain={courses:false,cornice:false};
  mass(u,v-hd+t/2,w,t,y,top);mass(u+k*(hw-t/2),v,t,d,y,top);
  for(const s of [-1,1]){mass(u+s*(g+(hw-g)/2),v+hd-t/2,hw-g,t,y,top);mass(u-k*(hw-t/2),v+s*(g+(hd-g)/2),t,hd-g,y,top);box('#b9bdb2',k*split,v+s*(g+(hd-g)/2),t,hd-g,y,top)}
  box(stone,u,v+hd-t/2,g*2,t,lin,top);box(stone,u-k*(hw-t/2),v,t,g*2,lin,top);box('#b9bdb2',k*split,v,t,g*2,lin,top);
  for(const [x,z,ww,dd] of [[u,v+hd-t/2,g*2+1.6,t+.7],[u-k*(hw-t/2),v,t+.7,g*2+1.6],[k*split,v,t+.7,g*2+1.6]]){box(pale,x,z,ww,dd,lin-.9,lin);for(const s of [-1,1])dd<ww?box(pale,x+s*(g+.29),z,.7,dd,y,lin):box(pale,x,z+s*(g+.29),ww,.7,y,lin)}
  // Windows look out and in: a deep frame right through the wall, panes that glow.
  const pane=(x,z,q,along,lit)=>{const a=along?3.2:t+.5,b=along?t+.5:3.2;box(lit?'#fff3c4':'#a9cbe0',x,z,a,b,q,q+5);box(iron,x,z,along?.25:t+.7,along?t+.7:.25,q,q+5);box(iron,x,z,along?3.2:t+.7,along?t+.7:3.2,q+2.5,q+2.75);if(detail){box(pale,x,z,along?4.2:t+1,along?t+1:4.2,q-.7,q);box(pale,x,z,along?4.2:t+1,along?t+1:4.2,q+5,q+5.6)}};
  for(const e of [-1,1])for(let i=0;i<6;i++){const x=u-hw+6+i*8.8;for(const q of [y+3.4,y+12]){if(e>0&&q<y+9&&Math.abs(x-u)<7)continue;pane(x,v+e*(hd-t/2),q,true,i%3===1)}}
  for(let i=0;i<3;i++)for(const s of [-1,1])for(const q of [y+3.4,y+12]){if(i===1&&s===-k&&q<y+9)continue;pane(u+s*(hw-t/2),v-14+i*14,q,false,i===1)}
  // Open leaves of the front door, folded back outside.
  for(const s of [-1,1]){box(wood,u+s*(g+2.3),v+hd+.5,4,.45,y,y+9.2);for(const h of [2,7])box(iron,u+s*(g+2.3),v+hd+.78,4.1,.2,y+h,y+h+.5)}
  arch(u,v+hd+.2,g*2,y,y+9.6,1,{mouth:null});
  // Inside: warm plaster over a wooden wainscot, planks, beams under the roof.
  const line=(x,z,ww,dd,sx,sz)=>{const a=sx?.12:ww,b=sz?.12:dd;box('#ecd6ab',x+sx*.06,z+sz*.06,a,b,y+3.2,top-.5);box('#8f6a46',x+sx*.35,z+sz*.35,sx?.7:ww,sz?.7:dd,y,y+3.1);box('#6b4c33',x+sx*.4,z+sz*.4,sx?.8:ww,sz?.8:dd,y+3.1,y+3.4)};
  const parts=[[u-k*(hw-t),split*k-k*t/2],[split*k+k*t/2,u+k*(hw-t)]].map(([p,q])=>[(p+q)/2,Math.abs(q-p)]);
  for(const [c,l] of parts)line(c,v-hd+t,l,0,0,1);line(u+k*(hw-t),v,0,d-2*t,-k,0);
  for(const s of [-1,1]){const z=v+s*(g+(hd-t-g)/2),l=hd-t-g;line(u-k*(hw-t),z,0,l,k,0);line(k*split-k*t/2,z,0,l,-k,0);line(k*split+k*t/2,z,0,l,k,0)}
  {const a0=u-g,a1=u+g,f=v+hd-t;for(const [c,l] of parts){const lo=c-l/2,hi=c+l/2;for(const [p,q] of [[lo,Math.min(hi,a0)],[Math.max(lo,a1),hi]])if(q-p>.3)line((p+q)/2,f,q-p,0,0,-1)}}
  for(let i=0;i<17;i++)box(i%2?'#b08a5e':'#a37e54',u-hw+t+(i+.5)*(w-2*t)/17,v,(w-2*t)/17,d-2*t,y+.02,y+.14);
  box('#8d7455',u,v,w-t*2+.2,d-t*2+.2,top-.5,top-.1);for(let i=0;i<7;i++)box(wood,u-hw+5+i*7.7,v,1.1,d-t*2,top-1.9,top-.5);box(wood,u,v,w-t*2,1.3,top-2.8,top-1.6);
  // Lanterns on chains.
  for(const [a,z] of [[88,-196],[98,-216],[118,-204]]){bar(iron,[k*a,top-1.6,z],[k*a,y+11.2,z],.09);box(iron,k*a,z,1.7,1.7,y+11,y+11.3);box('#fff6cf',k*a,z,1.2,1.2,y+9.4,y+11);box(iron,k*a,z,1.6,1.6,y+9.1,y+9.4)}
  for(const x of [-16,16]){mass(u+x,v,4,4,top+6,top+17,{courses:false});box(dark,u+x,v,2.4,2.4,top+17,top+17.4)}
  banner(u-15,top-1.5,v+d/2+.5,4.4,10,1);banner(u+15,top-1.5,v+d/2+.5,4.4,10,1);
  // An anchor on a stone, for those who didn't come back.
  const x=k*34;cyl(pale,x,-150,3,y,y+1.4);cyl(stone,x,-150,2.3,y+1.4,y+2.6);bar(iron,[x,y+2.6,-150],[x,y+11,-150],.42);bar(iron,[x-2.6,y+9,-150],[x+2.6,y+9,-150],.34);for(let j=0;j<8;j++){const a=-.15-j*.355,b=a-.355;bar(iron,[x+3.4*Math.cos(a),y+6.4+3.4*Math.sin(a),-150],[x+3.4*Math.cos(b),y+6.4+3.4*Math.sin(b),-150],.38)}
  flag(k*112,-139,y,y+34,14);for(const a of [14,58,80])lamp(k*a,-142,y)
 }
 // ---------- what stands in the wings ----------
 for(const [k,kind,a,z,w,d] of furniture){const u=k*a,y=Y.terrace,hw=w/2,hd=d/2,oak='#7a5a3e',light='#a37c54',cloth='#3b6384';
  const legs=(h,t=.45)=>{for(const p of [-1,1])for(const q of [-1,1])box(oak,u+p*(hw-t),z+q*(hd-t),t,t,y,y+h)};
  if(kind==='table'){legs(2.5,.6);box(light,u,z,w,d,y+2.5,y+2.95);for(let i=0;i<4;i++){const q=z-hd+1.6+i*2.3;for(const p of [-1,1]){cyl(pale,u+p*1,q,.45,y+2.95,y+3.05);cyl('#8d6a47',u+p*.35,q+.7,.2,y+2.95,y+3.45)}}cyl('#c98a3a',u,z,.5,y+2.95,y+3.5);cyl(glass,u,z+3.4,.18,y+2.95,y+3.9)}
  else if(kind==='bench'){legs(1.4,.35);box(light,u,z,w,d,y+1.4,y+1.7)}
  else if(kind==='stool'){legs(1.5,.3);box(light,u,z,w,d,y+1.5,y+1.8)}
  else if(kind==='hearth'){for(const s of [-1,1])box(stone,u+s*(hw-1.1),z,2.2,d,y,y+6);box(pale,u,z,w+.6,d+.5,y+6,y+7);box(stone,u,z-.3,w-2,d-.6,y+7,y+19);box('#2b2e31',u,z-1.2,w-4.4,.6,y,y+6);for(const s of [-.9,0,.9])bar('#5a4030',[u+s-1.2,y+.5,z+.3],[u+s+1.2,y+.9,z-.2],.35);for(let i=0;i<5;i++){const x=u-1.6+i*.8,h=1.6+.9*Math.abs(Math.sin(i*2.1));tri([x-.5,y+.7,z+.1],[x+.5,y+.7,z+.1],[x,y+.7+h,z],i%2?'#ffb347':'#ff7d33')}bar(iron,[u-2.8,y+4.6,z],[u+2.8,y+4.6,z],.12);part('round',iron,u+.9,y+3.5,z,.9,.8,.9);box(navy,u,z+d/2+.12,3.4,.2,y+9,y+13);box(white,u,z+d/2+.26,3.4,.1,y+10.4,y+11.2)}
  else if(kind==='counter'){box(oak,u,z,w,d,y,y+3.2);box(light,u,z,w+.5,d+.5,y+3.2,y+3.6);for(let i=0;i<5;i++)part('round',['#d9a25a','#c7894a','#b04a3a'][i%3],u-hw+1.6+i*1.5,y+3.95,z,.5,.38,.5);cyl(iron,u+hw-2,z,.9,y+3.6,y+5);for(let i=0;i<4;i++)cyl(pale,u+.8+i*.9,z+.6,.35,y+3.6,y+4)}
  else if(kind==='barrel'){cyl('#8a6844',u,z,hw,y,y+3.1);for(const h of [.5,1.5,2.5])cyl(iron,u,z,hw+.07,y+h,y+h+.18)}
  else if(kind==='bunk'){for(const p of [-1,1])for(const q of [-1,1])box(oak,u+p*(hw-.2),z+q*(hd-.2),.4,.4,y,y+7.4);for(const h of [1.2,5]){box(light,u,z,w,d,y+h,y+h+.35);box('#e9e4d4',u,z,w-.5,d-.5,y+h+.35,y+h+.9);box(cloth,u-k*.9,z,w-2.3,d-.4,y+h+.5,y+h+1);box(white,u+k*(hw-1),z,1.3,d-1,y+h+.9,y+h+1.25)}for(let i=0;i<5;i++)bar(oak,[u-k*(hw+.05),y+.8+i,z-.7+hd-1.2],[u-k*(hw+.05),y+.8+i,z+hd-.2],.1)}
  else if(kind==='chest'){box(oak,u,z,w,d,y,y+1.5);box(light,u,z,w+.15,d+.15,y+1.5,y+2);for(const p of [-1,1])box(iron,u+p*(hw-.5),z,.3,d+.25,y,y+2.05);box(gold,u,z+hd+.1,.5,.2,y+1.1,y+1.6)}
  else if(kind==='chart'){legs(2.6,.9);box(light,u,z,w,d,y+2.6,y+3.1);box('#5f93a8',u,z,w-1,d-1,y+3.1,y+3.2);for(const [p,q,r] of [[-4,-1.4,1.3],[-1.2,1.6,1],[2.6,-1,1.6],[5,1.5,.9],[.6,-2.3,.7]]){part('round','#c9b070',u+p,y+3.2,z+q,r,.35,r*.8);part('round','#7fa05a',u+p+.1,y+3.4,z+q,r*.6,.35,r*.5)}for(const [p,q] of [[-2.6,0],[0,-.4],[3.6,1.4]]){box(oak,u+p,z+q,.9,.35,y+3.2,y+3.5);tri([u+p,y+3.5,z+q],[u+p,y+4.5,z+q],[u+p+.55,y+3.6,z+q],white)}for(let i=0;i<3;i++)bar(gold,[u-hw+1,y+3.3,z-2+i*1.7],[u-hw+2.2,y+3.3,z-1.2+i*1.7],.06)}
  else if(kind==='shelf'){box(oak,u,z-.7,w,.4,y,y+9.6);for(const h of [0,2.4,4.8,7.2,9.4])box(light,u,z,w,d,y+h,y+h+.25);for(const p of [-1,1])box(oak,u+p*(hw-.15),z,.3,d,y,y+9.6);const cs=['#274a72','#8a3b33','#5f7a4a','#c9a25a','#5a4636'];for(let r=0;r<4;r++)for(let i=0;i<w/1.15-1;i++){const n=(i*7+r*3)%11;if(n===4)continue;const h=1.2+.6*((n%4)/4),x=u-hw+.9+i*1.12;n===8?bar('#e9dcb4',[x-.5,y+r*2.4+.55,z],[x+.5,y+r*2.4+.55,z],.28):box(cs[n%5],x,z+.1,.8,1.2,y+r*2.4+.25,y+r*2.4+.25+h)}}
  else if(kind==='desk'){legs(2.5,.5);box(light,u,z,w,d,y+2.5,y+2.9);box('#e9dcb4',u-1.4,z,2.2,1.6,y+2.9,y+3);box('#8a3b33',u+1.6,z-.2,1.7,1.3,y+2.9,y+3.4);cyl(navy,u+3,z+.7,.25,y+2.9,y+3.4);cyl(glass,u-3.2,z-.8,.2,y+2.9,y+3.9)}
  else if(kind==='globe'){cyl(oak,u,z,.9,y,y+.4);cyl(gold,u,z,.18,y+.4,y+1.6);part('round','#5f93a8',u,y+3,z,1.35,1.35,1.35);part('round','#c9b070',u+.5,y+3.4,z+.5,.85,.7,.7);for(let i=0;i<12;i++){const p=i/12*PI*2,q=(i+1)/12*PI*2;bar(gold,[u+1.55*Math.sin(p),y+3+1.55*Math.cos(p),z],[u+1.55*Math.sin(q),y+3+1.55*Math.cos(q),z],.08)}}
  else if(kind==='rack'){box(oak,u+k*.5,z,.5,d,y,y+7);for(const h of [1.2,4.6])box(light,u,z,1.2,d,y+h,y+h+.35);for(let i=0;i<d/1.25-1;i++){const q=z-hd+1.2+i*1.25;if(i%4===3){bar('#cfd6da',[u-k*.3,y+1.8,q],[u-k*.1,y+6,q],.13);box(gold,u-k*.28,q,.3,.8,y+2.4,y+2.6)}else{bar(oak,[u-k*.5,y+.2,q],[u-k*.3,y+2.6,q],.22);bar(iron,[u-k*.3,y+2.5,q],[u-k*.02,y+6.4,q],.11)}}}
  else if(kind==='armour'){cyl(oak,u,z,.9,y,y+.3);cyl(oak,u,z,.15,y+.3,y+4.4);part('round','#aab6be',u,y+3.7,z,.95,1.1,.65);part('round',navy,u,y+2.5,z,.85,.7,.6);part('round','#aab6be',u,y+5.2,z,.5,.6,.5);box(gold,u,z,.14,1,y+5.5,y+6);for(const p of [-1,1])part('round','#8f9ca5',u+p*.95,y+4.2,z,.4,.4,.4)}
 }
 // ---------- yard and quays ----------
 for(const [u,v,w,d,kind] of walls)if(kind==='stores'){const y=level(u,v);mass(u,v,w,d,y-2,y+9,{courses:false});gable(u,v,w,d,y+9,7);for(const x of [-9,0,9]){box(wood,u+x,v+d/2+.3,5,.5,y,y+6.4);box(iron,u+x,v+d/2+.6,5.2,.3,y+3,y+3.5)}}
 for(let v=-128;v<-32;v+=8)for(let u=-144;u<144;u+=8){const t=(du,dv)=>{const [x,z]=world(u+du,v+dv);return [x,at(x,z)+.2,z]};const q=Math.abs(u+4),c=q<20?'#bcc6c8':q<27?'#7f95a8':(Math.round(u/8+v/8)&1)?'#a5aea8':'#b7bcb2';B.tri(t(0,0),t(8,0),t(8,8),c);B.tri(t(8,8),t(0,8),t(0,0),c)}
 if(detail){const c=[0,-66];for(let i=0;i<8;i++){const a=i*PI/4,r=i%2?7:13,y=level(...c)+.5;tri([c[0],y,c[1]],[c[0]+r*Math.sin(a),y,c[1]+r*Math.cos(a)],[c[0]+3*Math.sin(a+.4),y,c[1]+3*Math.cos(a+.4)],i%2?gold:navy);tri([c[0],y,c[1]],[c[0]+r*Math.sin(a),y,c[1]+r*Math.cos(a)],[c[0]+3*Math.sin(a-.4),y,c[1]+3*Math.cos(a-.4)],i%2?'#b8934a':'#3c648f')}}
 for(const [u,v,w,d] of piers){box('#a9a696',u,v,w,d,-1,2.45);box(pale,u,v,w+.8,d+.8,1.5,2.3);
  for(let k=-d/2+4;k<d/2;k+=9)for(const side of [-1,1]){cyl('#4f5f62',u+side*(w/2-.2),v+k,.7,-4,2.6);if(detail)cyl(iron,u+side*(w/2-1.8),v+k,.5,2.45,3.7)}
  for(const q of [-20,30,80,130])lamp(u+(u>0?1:-1)*(w/2-1.5),q,2.45);
  const s=u>0?1:-1;for(const [x,z,k] of [[6,-48,3],[9,-44,2.4],[5.4,-40,2.2]])box(k>2.5?wood:'#8d6a47',u+s*x,z,k,k,level(u,z)-.4,level(u,z)+k)}
 // One crane at the head of each quay.
 for(const k of [-1,1]){const x=k*98,z=-44,y=level(x,z);box(wood,x,z,4,4,y-1,y+2);bar(wood,[x,y,z],[x,y+19,z],.9);bar(wood,[x,y+18,z],[x-k*15,y+22,z+5],.6);bar(wood,[x,y+9,z],[x-k*9,y+20,z+3],.45);bar(iron,[x-k*15,y+22,z+5],[x-k*15,y+10,z+5],.12);box('#8d6a47',x-k*15,z+5,3.4,3.4,y+6.6,y+10)}
}
export function marineHQGate(B,L){
 const {HQ}=L,[u,v,w,d]=L.walls.find(w=>w[4]==='closed-gate'),x=HQ.x+u,z=HQ.shore+v*HQ.sign,W=w-12;
 // Two leaves of oak and iron, hung between the towers. They lift as one; collision opens only for a permitted outbound passage.
 B.part('box','#6a4b35',x,4.5,z,W,14,d*.28);for(let k=-W/2+2;k<W/2;k+=4)B.part('box',Math.round(k/4)%2?'#7a5840':'#5d412d',x+k,4.5,z,3.7,14,d*.34);
 for(const y of [0,5,10])B.part('box','#39424a',x,y,z,W+.1,1,d*.42);B.part('box','#39424a',x,4.5,z,1,14.4,d*.44);
 for(const k of [-1,1])for(const s of [-1,1])B.part('cylinder','#d9b25c',x+k*6,6.4,z+s*d*.22,1.3,.5,1.3,new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),Math.PI/2));
}
