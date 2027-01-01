// The Needlefin you walk through: your own ship's side, one springy plank, a small deck full of work, and the open fish well.
import {walkKit,ownShip,quad,pick} from './visitor-walk-art.mjs';
import {FLOOR,STAIRS,WELL,BRIDGE,QUAY,stairAt,outline} from './needlefin-interior.mjs';
const C=outline.center,wood='#a07a4e',dark='#5b4230',green='#467a62',rope='#d2bb86',iron='#4f585c',tones=['#a9855a','#9a7850','#b39065','#a08159'];
export function buildNeedlefin(Batch,T,shade){
 const kit=walkKit(Batch,T),{finish,double}=kit;
 ownShip(kit,Batch,shade,QUAY,BRIDGE);
 // ---- The plank: three boards with cleats and one hand rope.
 {const b=new Batch(),y=x=>BRIDGE.quayY*(BRIDGE.deckX-x)/(BRIDGE.deckX-BRIDGE.quayX),p=(x,h,z)=>[x,y(x)+h,z];
  for(let i=0;i<3;i++){const z=BRIDGE.z-.85+i*.85;quad(b,p(BRIDGE.quayX-.4,.02,z-.4),p(BRIDGE.quayX-.4,.02,z+.4),p(BRIDGE.deckX,.02,z+.4),p(BRIDGE.deckX,.02,z-.4),tones[i]);b.bar(dark,p(BRIDGE.quayX-.4,-.1,z),p(BRIDGE.deckX-.1,-.1,z),.3)}
  for(let x=BRIDGE.quayX+.2;x<BRIDGE.deckX-.2;x+=.62)b.part('box',dark,x,y(x)+.06,BRIDGE.z,.13,.09,2.4);
  for(const x of [BRIDGE.quayX-.2,BRIDGE.deckX-1.3])b.part('cylinder',dark,x,y(x)+1.1,BRIDGE.z+1.3,.2,2.2,.2);b.bar(rope,p(BRIDGE.quayX-.2,2.1,BRIDGE.z+1.3),p(BRIDGE.deckX-1.3,2.1,BRIDGE.z+1.3),.1);finish(b)}
 // ---- The well: planked sides, wet boards, a coaming you could sit on.
 {const b=new Batch(),{x,half,top,bottom}=WELL,l=x-half,r=x+half,n=7;
  for(let i=0;i<n;i++){const a=l+(r-l)*i/n,c=l+(r-l)*(i+1)/n;quad(b,[a,FLOOR,top],[a,FLOOR,bottom],[c,FLOOR,bottom],[c,FLOOR,top],shade(pick(tones,i+4),i%2?.82:.74))}
  for(let j=0;j<3;j++){const lo=FLOOR*(1-j/3),hi=FLOOR*(1-(j+1)/3),t=shade(pick(tones,j*5),.8+.06*j);
   for(const s of [l,r])quad(b,[s,lo,top],[s,lo,bottom],[s,hi,bottom],[s,hi,top],t);for(const z of [top,bottom])quad(b,[l,lo,z],[r,lo,z],[r,hi,z],[l,hi,z],t)}
  for(const s of [-1,1])b.part('box',green,x+s*(half+.12),.16,(top+bottom)/2,.24,.34,bottom-top+.48);b.part('box',green,x,.16,bottom+.12,half*2+.48,.34,.24);
  for(const s of [-1,1])b.part('box',dark,x+s*(half-.05),(FLOOR)/2,bottom-.1,.18,-FLOOR,.18);
  double(finish(b))}
 {const b=new Batch(),n=5,step=(STAIRS.bottom-STAIRS.top)/n;for(let i=0;i<n;i++){const z=STAIRS.top+step*(i+.5),y=stairAt(z).y;b.part('box',pick(tones,i),STAIRS.x,y-.08,z,2.9,.16,step+.1)}
  for(const s of [-1,1])b.bar(dark,[STAIRS.x+s*1.4,-.2,STAIRS.top],[STAIRS.x+s*1.4,FLOOR,STAIRS.bottom],.2);finish(b)}
 // ---- Today's catch in ice, crab pots, floats, a coiled line: round the well and in the bow, never in the way.
 {const b=new Batch(),box=(x,y,z,w=1.3,d=.95,t=wood)=>{b.part('box',t,x,y+.3,z,w,.6,d);b.part('box','#dff0f2',x,y+.6,z,w-.16,.08,d-.16)};
  const fish=(x,y,z,a,c='#9fb9c0')=>{b.part('ball',c,x,y,z,.3,.22,.95,a);b.part('cone','#7f9aa3',x-Math.sin(a)*.5,y,z-Math.cos(a)*.5,.3,.34,.12,a)};
  for(let i=0;i<2;i++){const x=WELL.x-.85+i*1.7;box(x,FLOOR,WELL.bottom-.45,1.5,.7);for(let k=0;k<3;k++)fish(x-.45+k*.45,FLOOR+.7,WELL.bottom-.45,1.4+k*.2,k%2?'#c98f6a':'#9fb9c0')}
  const pot=(x,z,y=0)=>{b.part('box',dark,x,y+.1,z,1.25,.16,1);for(const s of [-1,1]){b.bar('#8c6a44',[x+s*.58,y+.1,z-.45],[x+s*.58,y+.85,z],.08);b.bar('#8c6a44',[x+s*.58,y+.85,z],[x+s*.58,y+.1,z+.45],.08)}b.bar('#8c6a44',[x-.58,y+.85,z],[x+.58,y+.85,z],.08);for(let i=0;i<4;i++)b.bar(rope,[x-.5+i*.33,y+.12,z-.45],[x-.5+i*.33,y+.85,z],.03)};
  pot(C+2.9,9.9);pot(C+2.9,9.9,.9);b.part('cylinder',rope,C-1.9,.14,19.6,.9,.28,.9);b.part('cylinder',dark,C-1.9,.3,19.6,.4,.06,.4);
  for(const [x,z,c] of [[C+1.5,20,'#d9573c'],[C+1.05,20.4,'#efe7cf'],[C+1.7,20.5,'#d9a23c']])b.part('ball',c,x,.36,z,.66,.72,.66);
  // A small iron stove behind the mast, oars along the rail, a gull on the cuddy.
  for(const k of [0,.28]){b.bar('#c19a63',[C+outline.width(13.5)-.55-k,.5+k*.4,12.9],[C+outline.width(17)-.5-k,.55+k*.4,18],.15)}
  const gx=C+.7,gy=2.1,gz=5.4;b.part('ball','#f4f2e8',gx,gy+.38,gz,.42,.4,.78);b.part('ball','#f4f2e8',gx,gy+.74,gz+.32,.28,.28,.28);b.part('cone','#e0a23a',gx,gy+.72,gz+.55,.1,.22,.1,new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),Math.PI/2));for(const s of [-1,1]){b.part('ball','#8e9aa2',gx+s*.2,gy+.42,gz-.06,.1,.3,.7);b.bar('#e0a23a',[gx+s*.1,gy,gz],[gx+s*.1,gy+.22,gz],.05)}
  finish(b)}
 // ---- The cuddy's hatch stands open: a lamp, a blanket, a mug. Too low to go in upright; you look in.
 {const b=new Batch(),z=6.68;b.part('box','#2b2a2c',C+.75,.82,z,1.2,1.35,.04);b.part('box','#c9574a',C+.75,.42,z+.03,1.05,.3,.04);b.part('box','#e9dfc4',C+.45,.62,z+.03,.4,.16,.04);b.part('ball','#ffd98a',C+1.05,1.15,z+.06,.24,.3,.12);b.part('box',dark,C+1.5,.82,z+.34,.06,1.3,.62);finish(b)}
 return {...kit,rigs:[]}
}
