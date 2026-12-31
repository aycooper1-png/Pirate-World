// Same physical model-space hull/stair geometry as movement. Each ceiling
// beam, bulkhead and hull section can fade independently; no cave swap.
import {FLOOR,STAIRS,insideHalf,stairAt,fixtures,passage,linerHalf,ceilingAt,LINER_FROM,LINER_TO} from './cutter-interior.mjs';
const timber='#925636',dark='#593822',trim='#cc9657',plank='#bd8954';
const quad=(b,a,c,d,e,col)=>{b.tri(a,c,d,col);b.tri(d,e,a,col)};
export function buildCutterInterior(Batch,group){
 const floor=new Batch(),stair=new Batch(),room=new Batch(),fades=[];
 const finish=(b,meta)=>{const m=b.finish();group.add(m);if(meta){m.material=m.material.clone();fades.push({...meta,mesh:m});}return m};
 // Narrow individual boards follow the swept interior profile, not a box
 // larger than the hull taper. Joints and nail heads read at captain scale.
 for(let z=-6.8,i=0;z<5.55;z+=.32,i++){
  const end=Math.min(5.55,z+.321),a=insideHalf(z),b=insideHalf(end);
  quad(floor,[-a,FLOOR,z],[a,FLOOR,z],[b,FLOOR,end],[-b,FLOOR,end],i%4===0?'#a9754a':i%3===0?'#c28c55':plank);
  for(const x of [-.72,.72])if(Math.abs(x)<Math.min(a,b)-.08)floor.part('box',dark,x,FLOOR+.009,z+.08,.035,.017,.035);
 }
 finish(floor);
 // Permanent inner skin: dark plank faces, overlapping floor waterways and
 // an underside deck. No transparent hull or missing ceiling at eye level.
 const skin=new Batch();
 const breaks=[LINER_FROM,-7,-4.605,-4.42,-4.5,-1,STAIRS.top,2.9,STAIRS.bottom,LINER_TO].filter(z=>z>=LINER_FROM&&z<=LINER_TO).sort((a,b)=>a-b);
 const slices=[breaks[0]];
 for(let i=1;i<breaks.length;i++){const a=breaks[i-1],b=breaks[i],n=Math.ceil((b-a)/.29);for(let j=1;j<=n;j++)slices.push(a+(b-a)*j/n);}
 for(let i=1;i<slices.length;i++){
  const a=slices[i-1],b=slices[i],ca=ceilingAt(a),cb=ceilingAt(b);
  for(const side of [-1,1]){
   const at=(z,y)=>[side*linerHalf(z,y),y,z];
   for(let j=0;j<8;j++){
    const ya=FLOOR-.045+(ca-FLOOR+.045)*j/8,za=FLOOR-.045+(ca-FLOOR+.045)*(j+1)/8;
    const yb=FLOOR-.045+(cb-FLOOR+.045)*j/8,zb=FLOOR-.045+(cb-FLOOR+.045)*(j+1)/8;
    // Show the inside face, with dark horizontal planking.
    const col=j%3===0?'#795033':j%2?'#92603d':'#805333';
    const corners=[at(a,ya),at(b,yb),at(b,zb),at(a,za)];
    if(side>0)quad(skin,...corners,col);else quad(skin,...corners.reverse(),col);
   }
   const wa=insideHalf(a)-.055,wb=insideHalf(b)-.055,oa=linerHalf(a)+.012,ob=linerHalf(b)+.012;
   const waterway=[[side*wa,FLOOR+.017,a],[side*oa,FLOOR+.017,a],[side*ob,FLOOR+.017,b],[side*wb,FLOOR+.017,b]];
   // Raised dark sealing plank, overlaps the ordinary floor at the seam.
   if(side>0)quad(skin,...waterway.reverse(),'#624127');else quad(skin,...waterway,'#624127');
  }
  const roof=(x,y,z)=>[x,y-.045,z];
  const span=(la,ra,lb,rb)=>quad(skin,roof(la,ca,a),roof(ra,ca,a),roof(rb,cb,b),roof(lb,cb,b),i%4?'#765033':'#68432d');
  const wa=linerHalf(a,ca)+.05,wb=linerHalf(b,cb)+.05;
  if(a>=STAIRS.top-.0001&&b<=STAIRS.bottom+.0001){
   const p=stairAt(a),q=stairAt(b);span(-wa,p.x-STAIRS.half,-wb,q.x-STAIRS.half);span(p.x+STAIRS.half,wa,q.x+STAIRS.half,wb);
  }else span(-wa,wa,-wb,wb);
 }
 // End closures overlap the permanent side and ceiling; never cut these.
 for(const z of [LINER_FROM,LINER_TO]){
  const h=ceilingAt(z),p=z+(z===LINER_FROM?-.035:.035);
  for(let j=0;j<12;j++){const low=FLOOR-.09+(h-FLOOR+.14)*j/12,high=FLOOR-.09+(h-FLOOR+.14)*(j+1)/12;
   const a=linerHalf(z,low)+.065,b=linerHalf(z,high)+.065,corners=[[-a,low,p],[a,low,p],[b,high,p],[-b,high,p]];
   quad(skin,...corners,j%3?'#704a30':'#815536');
  }
 }
 const permanent=finish(skin);permanent.userData.cutterLiner=true;permanent.material=permanent.material.clone();permanent.material.side=2;
 const n=15;
 for(let i=0;i<n;i++){
  const a=STAIRS.top+i*(STAIRS.bottom-STAIRS.top)/n,b=STAIRS.top+(i+1)*(STAIRS.bottom-STAIRS.top)/n,p=stairAt((a+b)/2);
  stair.part('box',i%2?plank:trim,p.x,p.y-.045,(a+b)/2,STAIRS.half*2,.09,b-a+.008);
  stair.part('box',dark,p.x,p.y-.12,b-.025,STAIRS.half*2,.17,.05);
 }
 for(const side of [-1,1]){
  const rail=z=>{const p=stairAt(z);return [p.x+side*(STAIRS.half+.05),p.y+.77,z]};
  stair.bar(trim,rail(STAIRS.top),rail(STAIRS.bottom),.055);
  for(let j=0;j<=5;j++){const z=STAIRS.top+(STAIRS.bottom-STAIRS.top)*j/5,p=stairAt(z),a=rail(z);stair.bar(dark,[a[0],p.y,a[2]],a,.075)}
 }
 finish(stair);
 // Curved interior framing and compact bulkheads, actual door gaps. Roof
 // pieces can fade independently when a low following camera crosses them.
 for(let z=-6.55;z<5.5;z+=1.16){
  const w=Math.min(insideHalf(z)+.13,2.85),h=z<-4?2.2:1.8,b=new Batch();
  for(const side of [-1,1]){
   const a=[side*w,FLOOR,z],c=[side*(w+.035),.45,z],d=[side*(w+.11),h,z];
   b.bar(timber,a,c,.115);b.bar(timber,c,d,.115);
  }
  if(!(z>STAIRS.top-.1&&z<STAIRS.bottom+.1)){
   b.bar(dark,[-w,h,z],[w,h,z],.13);b.bar(trim,[-w,h-.08,z],[w,h-.08,z],.045);
  }
  finish(b,{kind:'beam',z});
 }
 for(const z of [-6.8,-2.6,1.05,5.55]){
  const b=new Batch(),w=insideHalf(z),inner=(z===-6.8||z===5.55)?0:passage;
  for(const side of [-1,1])for(let x=inner+.08;x<w;x+=.21){
   const a=Math.min(.20,w-x+.10);b.part('box',Math.round(x*10)%2?timber:'#9d7149',side*x,.64,z,a,2.37,.14);
  }
  if(inner)for(const s of [-1,1])b.part('box',trim,s*inner,.61,z,.12,2.28,.27);
  finish(b,{kind:'bulkhead',z});
 }
 for(const f of fixtures){
  const {id,x,z,w,d,h,colour}=f;
  if(id.includes('bunk')||id==='berth'){
   for(const a of [-1,1])for(const b of [-1,1])room.part('box',dark,x+a*w*.43,FLOOR+.18,z+b*d*.42,.105,.36,.12);
   room.part('box',timber,x,FLOOR+.27,z,w,.17,d);
   room.part('box','#e8d4b4',x,FLOOR+.43,z,w*.92,.20,d*.93);
   room.part('box',colour,x,FLOOR+.55,z+d*.19,w*.94,.08,d*.56);
   room.part('box','#f4e4c4',x,FLOOR+.56,z-d*.28,w*.73,.14,d*.32);
  }else if(id==='desk'){
   for(const a of [-1,1])for(const b of [-1,1])room.part('box',dark,x+a*w*.41,FLOOR+h*.47,z+b*d*.41,.10,h*.92,.10);
   room.part('box',colour,x,FLOOR+h,z,w,.12,d);
   room.part('box','#e9d8b0',x,FLOOR+h+.068,z,w*.64,.018,d*.43,.1);
   room.bar('#9b5b35',[x-w*.24,FLOOR+h+.09,z-.12],[x+w*.22,FLOOR+h+.09,z+.10],.024);
  }else if(id==='cask'){
   room.part('cylinder',colour,x,FLOOR+h/2,z,w,h,d);
   for(const y of [.14,h*.72])room.part('cylinder','#a6a49a',x,FLOOR+y,z,w*1.02,.065,d*1.02);
   room.part('cylinder',dark,x,FLOOR+h,z,w*.78,.035,d*.78);
  }else{
   room.part('box',colour,x,FLOOR+h/2,z,w,h,d);
   for(const s of [-1,1]){room.part('box',dark,x+s*w*.4,FLOOR+h*.53,z,w*.11,h,d*1.02);room.part('box',trim,x,FLOOR+h*.83,z+s*d*.48,w,.08,.06)}
   if(id.includes('chest'))room.part('box','#dcb468',x,FLOOR+h*.55,z-d*.505,.10,.13,.04);
  }
 }
 // Porthole insets: warm brass rims and cool daylight discs. The actual
 // ship shell stays solid unless the sightline cutaway requires that piece.
 for(const z of [-5.1,-1.45,2.4])for(const s of [-1,1]){
  const x=s*(linerHalf(z,1.32)-.075);
  room.part('round',trim,x,1.32,z,.29,.29,.07,Math.PI/2);
  room.part('round','#a9d2d1',x-s*.056,1.32,z,.19,.19,.06,Math.PI/2);
 }
 for(const z of [-4.1,-.18,3.33]){
  const x=.88,lamp=new Batch();lamp.bar(dark,[x,1.8,z],[x,1.48,z],.035);
  lamp.part('cylinder',dark,x,1.38,z,.16,.25,.16);
  lamp.part('cylinder','#ffd18c',x,1.36,z-.008,.12,.19,.12);
  lamp.part('cone',trim,x,1.53,z,.20,.12,.20);finish(lamp,{kind:'lantern',z})
 }
 finish(room);
 return fades
}
