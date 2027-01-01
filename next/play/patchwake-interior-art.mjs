// The Patchwake you walk through: your own ship's side, the rope bridge, her open stair and the salvage hold,
// all in the one coordinate frame of patchwake-interior.mjs. No second scene, no hatch.
import {drawVisitorDeck} from './visitor-deck.js';
import {FLOOR,ROOF,STAIRS,BRIDGE,QUAY,LINER_FROM,LINER_TO,insideHalf,linerHalf,stairAt,bulkheads,passage,fixtures,cargo,outline,deckFixtures} from './patchwake-interior.mjs';
const C=outline.center,timber='#6b4f3b',dark='#3f2e25',trim='#a5875c',rope='#c9ac78',tar='#33261f',iron='#4d555a';
// She is mended from many wrecks: no two planks need to match.
const floorTones=['#8a7156','#7c654e','#97805f','#736a5c','#846d55','#66736f'],skinTones=['#665344','#74604d','#5a4a3f','#6b6253','#6f5a49','#55635f'];
const quad=(b,p,q,r,s,col)=>{b.tri(p,q,r,col);b.tri(r,s,p,col)},pick=(l,i)=>l[Math.abs(Math.floor(Math.sin(i*12.9898)*43758.5))%l.length];
export function buildPatchwake(Batch,T,shade,buildProp){
 const group=new T.Group(),fades=[],lamps=[];
 const finish=(b,meta)=>{const m=b.finish();group.add(m);if(meta){m.material=m.material.clone();fades.push({...meta,mesh:m})}return m};
 // Masts stand between the camera and the captain now and then: then they thin out.
 const masts=[];const mast=(m,x,z,r=2.6)=>{group.add(m);m.material=m.material.clone();masts.push({mesh:m,x,z,r})};
 const double=m=>{m.material=m.material.clone();m.material.side=2;return m};
 // ---- Your own ship lies alongside; the bridge starts at her open rail.
 {const own=new Batch(),half=7.6,c=QUAY.maxX-half,stern=-9,bow=35,width=z=>z<stern||z>bow?-1:half*(z>20?Math.sqrt(Math.max(0,1-((z-20)/(bow-20))**2)):z<-3?.84+.16*(z-stern)/6:1);
  drawVisitorDeck(own,{center:c,stern,bow,width},{hullTint:'#8a4a2e',bandTint:'#d9a75a',deckTint:'#b98450',railTint:'#c08a4e',waterDepth:7.6,boardingGate:{side:1,z:BRIDGE.z,half:BRIDGE.half}},shade);
  const rig=new Batch();{const own=rig;own.bar('#7a4a2f',[c,0,3],[c,31,3],.85);own.bar('#c9a877',[c,.2,3],[c,1.4,3],1.3);own.bar('#7a4a2f',[c-7,17,3],[c+7,17,3],.34);
  for(let i=0;i<9;i++){const a=c-6.4+i*1.6;own.part('round',i%2?'#efe2c4':'#e4d3ae',a,16.2,3.1,.95,.62,.62)}
  for(const s of [-1,1])for(const z of [-.5,3,6.5])own.bar(rope,[c+s*width(z)*.9,2.3,z],[c,15.5,3],.09)}{const r=rig.finish();r.position.y=QUAY.y;mast(r,c,3)}
  // The part of her deck you stand on is roped off from the sleeping rest.
  const posts=[[QUAY.maxX-.6,QUAY.z-QUAY.half],[QUAY.minX,QUAY.z-QUAY.half],[QUAY.minX,QUAY.z+QUAY.half],[QUAY.maxX-.6,QUAY.z+QUAY.half]];
  for(const [x,z] of posts){own.part('cylinder',dark,x,1.05,z,.32,2.1,.32);own.part('ball',trim,x,2.2,z,.4,.4,.4)}
  for(let i=0;i<4;i++){if(i===3)continue;const a=posts[i],b=posts[i+1];for(const y of [1.0,1.9])own.bar(rope,[a[0],y,a[1]],[b[0],y-.12,b[1]],.1)}
  const m=finish(own);m.position.y=QUAY.y}
 // ---- The rope bridge: thirteen boards over moving water, hand ropes that sag.
 {const b=new Batch(),y=x=>BRIDGE.quayY*(BRIDGE.deckX-x)/(BRIDGE.deckX-BRIDGE.quayX),edge=C-outline.width(BRIDGE.z);
  for(let x=BRIDGE.quayX-.2,i=0;x<BRIDGE.deckX-.1;x+=.72,i++)b.part('box',pick(floorTones,i+3),x+.34,y(x+.34)-.07,BRIDGE.z+.06*Math.sin(i*2.1),.62,.14,BRIDGE.half*2-.1+.12*Math.sin(i*1.7));
  for(const s of [-1,1]){const z=BRIDGE.z+s*(BRIDGE.half-.02),top=x=>y(x)+2.25-.5*Math.sin(Math.PI*(x-BRIDGE.quayX)/(edge-BRIDGE.quayX));
   b.bar(tar,[BRIDGE.quayX-.3,y(BRIDGE.quayX)-.16,z],[BRIDGE.deckX-.3,y(BRIDGE.deckX)-.1,z],.18);
   for(let i=0;i<8;i++){const a=BRIDGE.quayX+(edge-BRIDGE.quayX)*i/8,c=BRIDGE.quayX+(edge-BRIDGE.quayX)*(i+1)/8;b.bar(rope,[a,top(a),z],[c,top(c),z],.15);if(i)b.bar(rope,[a,y(a),z],[a,top(a),z],.08)}
   b.part('cylinder',timber,edge+.3,1.25,z,.4,2.7,.4);b.part('cylinder',timber,BRIDGE.quayX-.2,1.6,z,.4,2.9,.4)}
  finish(b)}
 // ---- Deck: coaming and rails round the stair; she carries tin and sailcloth patches.
 {const b=new Batch(),{x,top,bottom,half}=STAIRS,h=2.2;
  for(const s of [-1,1]){const a=x+s*(half+.14);b.part('box',trim,a,.16,(top+bottom)/2,.28,.34,bottom-top+.3);
   b.bar(trim,[a,h,top],[a,h,bottom],.2);b.bar(rope,[a,1.25,top],[a,1.25,bottom],.09);for(let i=0;i<=5;i++)b.part('cylinder',i%5?timber:dark,a,h/2,top+(bottom-top)*i/5,i%5?.22:.34,h,i%5?.22:.34)}
  b.part('box',trim,x,.16,bottom+.14,half*2+.5,.34,.28);b.bar(trim,[x-half,h,bottom+.1],[x+half,h,bottom+.1],.2);b.bar(rope,[x-half,1.25,bottom+.1],[x+half,1.25,bottom+.1],.09);
  for(const [u,v,w,d,c,r] of [[-3.1,12.2,1.9,1.5,'#7c8a8e',.2],[3.4,15.6,1.6,2,'#a08a66',-.15],[5,35.2,2,1.5,'#7c8a8e',.1],[-4.4,44,1.7,2,'#8f6a4c',-.3],[2.2,55.6,2.1,1.4,'#7c8a8e',.25]]){
   b.part('box',c,C+u,.035,v,w,.07,d,r);for(const s of [-1,1])for(const t of [-1,1])b.part('round',tar,C+u+s*w*.38,.08,v+t*d*.36,.1,.05,.1)}
  finish(b)}
 // ---- Hold floor.
 {const b=new Batch();for(let z=LINER_FROM,i=0;z<LINER_TO-.01;z+=.9,i++){const e=Math.min(LINER_TO,z+.905),n=6,w=q=>linerHalf(q,FLOOR);
   for(let j=0;j<n;j++){const a=-1+2*j/n,c=-1+2*(j+1)/n;quad(b,[C+a*w(z),FLOOR,z],[C+a*w(e),FLOOR,e],[C+c*w(e),FLOOR,e],[C+c*w(z),FLOOR,z],shade(pick(floorTones,i*7+j),.92+.12*Math.sin(i*1.9+j)))}
   b.part('box',dark,C,FLOOR+.012,z,w(z)*2,.02,.06)}
  double(finish(b))}
 // ---- Inner planking, deck underside with the real opening, closed ends.
 {const b=new Batch(),cuts=[];for(let z=LINER_FROM;z<LINER_TO;z+=1.1)cuts.push(z);cuts.push(STAIRS.top,STAIRS.bottom,LINER_TO);cuts.sort((a,c)=>a-c);const rows=7;
  for(let i=1;i<cuts.length;i++){const a=cuts[i-1],c=cuts[i];if(c-a<1e-6)continue;
   for(const s of [-1,1])for(let j=0;j<rows;j++){const lo=FLOOR-.05+(ROOF-FLOOR+.1)*j/rows,hi=FLOOR-.05+(ROOF-FLOOR+.1)*(j+1)/rows,at=(z,y)=>[C+s*linerHalf(z,Math.min(y,-.001)),y,z];
    quad(b,at(a,lo),at(c,lo),at(c,hi),at(a,hi),shade(pick(skinTones,Math.floor(i/4)*5+j*3+s),j%2?1:.9))}
   const r=(x0,x1,y0,y1)=>quad(b,[x0,ROOF,a],[x1,ROOF,a],[y1,ROOF,c],[y0,ROOF,c],i%3?'#584a3e':'#4b3f35'),wa=linerHalf(a,ROOF)+.06,wc=linerHalf(c,ROOF)+.06,S=STAIRS;
   if(a>=S.top-1e-4&&c<=S.bottom+1e-4){r(C-wa,S.x-S.half,C-wc,S.x-S.half);r(S.x+S.half,C+wa,S.x+S.half,C+wc)}else r(C-wa,C+wa,C-wc,C+wc)}
  // The thickness of the deck, seen from the steps.
  const {x,half,top,bottom}=STAIRS;for(const s of [-1,1])quad(b,[x+s*half,ROOF,top],[x+s*half,ROOF,bottom],[x+s*half,.02,bottom],[x+s*half,.02,top],trim);
  quad(b,[x-half,ROOF,bottom],[x+half,ROOF,bottom],[x+half,.02,bottom],[x-half,.02,bottom],trim);
  for(const z of [LINER_FROM,LINER_TO])for(let j=0;j<rows;j++){const lo=FLOOR-.05+(ROOF-FLOOR+.1)*j/rows,hi=FLOOR-.05+(ROOF-FLOOR+.1)*(j+1)/rows,a=linerHalf(z,lo)+.06,c=linerHalf(z,Math.min(hi,-.001))+.06;quad(b,[C-a,lo,z],[C+a,lo,z],[C+c,hi,z],[C-c,hi,z],pick(skinTones,j*3+z))}
  double(finish(b))}
 // ---- Stairs: open treads on two stringers.
 {const b=new Batch(),n=18,{x,top,bottom,half}=STAIRS,step=(bottom-top)/n;
  for(let i=0;i<n;i++){const z=top+step*(i+.5),y=stairAt(z).y;b.part('box',pick(floorTones,i+11),x,y-.09,z,half*2,.18,step+.16);b.part('box',trim,x,y-.05,z-step*.5,half*2,.12,.1)}
  for(const s of [-1,1]){const at=(z,h)=>[x+s*(half-.05),stairAt(z).y+h,z];b.bar(dark,at(top,-.35),at(bottom,-.2),.34);
   const from=top+3.2;b.bar(trim,at(from,2.1),at(bottom,2.1),.2);for(let i=0;i<=5;i++){const z=from+(bottom-from)*i/5;b.bar(timber,at(z,0),at(z,2.1),.16)}}
  finish(b)}
 // ---- Ribs and deck beams; each can fade when the camera has to look past it.
 for(let z=15.2;z<56;z+=3.7){const b=new Batch(),open=z>STAIRS.top-.4&&z<STAIRS.bottom+.4;
  for(const s of [-1,1]){const at=(y,k)=>[C+s*(linerHalf(z,y)-k),y,z];b.bar(timber,at(FLOOR,.16),at(-3.4,.14),.4);b.bar(timber,at(-3.4,.14),at(ROOF-.1,.16),.4);b.bar(trim,at(-2,.2),[C+s*(linerHalf(z,ROOF)-1.9),ROOF-.28,z],.26);
   if(open)b.bar(dark,at(ROOF-.25,.1),[STAIRS.x+s*(STAIRS.half+.2),ROOF-.25,z],.4)}
  if(!open)b.bar(dark,[C-linerHalf(z,ROOF)+.1,ROOF-.25,z],[C+linerHalf(z,ROOF)-.1,ROOF-.25,z],.42);finish(b,{kind:'beam',z})}
 // ---- Two bulkheads with a doorway you simply walk through.
 for(const z of bulkheads){const b=new Batch(),w=linerHalf(z,-3.4)-.05;
  for(const s of [-1,1]){for(let x=passage+.3,i=0;x<w;x+=.62,i++)b.part('box',pick(skinTones,i+z+s*3),C+s*x,(FLOOR+ROOF)/2,z,.58,ROOF-FLOOR,.28);b.part('box',trim,C+s*passage,(FLOOR+ROOF)/2,z,.34,ROOF-FLOOR,.52)}
  b.part('box',trim,C,ROOF-.32,z,passage*2+.3,.46,.52);finish(b,{kind:'bulkhead',z})}
 // ---- What the salvors keep below.
 {const b=new Batch(),y=FLOOR,side=(s,z,h)=>C+s*(linerHalf(z,h)-.22);
  // Workshop: the wreck chart on the end wall, with pins and a red thread; tools on the side.
  b.part('box',dark,C+.2,-3.3,13.16,6.3,3.5,.12);b.part('box','#dcc692',C+.2,-3.3,13.25,5.8,3.05,.06);
  for(const [u,v,w,h] of [[-1.7,.5,1.3,.8],[.6,-.5,1.7,.6],[1.8,.7,.8,.9],[-.7,-.9,.7,.4]])b.part('box','#9cae86',C+.2+u,-3.3+v,13.3,w,h,.03);
  const pins=[[-1.9,.5],[-.6,-.9],[.9,-.4],[1.9,.9]];for(let i=0;i<pins.length;i++){const [u,v]=pins[i];b.part('round','#b53a2c',C+.2+u,-3.3+v,13.38,.17,.17,.17);if(i)b.bar('#b53a2c',[C+.2+pins[i-1][0],-3.3+pins[i-1][1],13.37],[C+.2+u,-3.3+v,13.37],.045)}
  for(let i=0;i<4;i++){const z=16.4+i*1.5,x=side(1,z,-2.6)-.25;b.bar(trim,[x,-3.9,z],[x,-2.3,z],.13);b.part(i%2?'box':'cylinder',iron,x,-2.15,z,.3,.45,i%2?.9:.3)}
  // Winch: drum, crank wheels and a chain to the beam, next to the lashed find.
  const wx=C+5.6,wz=27.4;for(const s of [-1,1]){b.part('box',timber,wx,y+1.25,wz+s*1.35,.5,2.5,.4);b.part('cylinder',iron,wx,y+2.1,wz+s*1.72,2.1,.16,2.1)}
  for(const s of [-1,1])for(let i=0;i<6;i++){const a=i*Math.PI/3;b.bar(iron,[wx,y+2.1,wz+s*1.75],[wx+Math.sin(a)*1,y+2.1+Math.cos(a)*1,wz+s*1.75],.12)}
  b.bar(timber,[wx,y+2.1,wz-1.3],[wx,y+2.1,wz+1.3],.95);for(let i=0;i<9;i++)b.part('ball',rope,wx,y+2.1,wz-1+i*.25,1.15,1.15,.24);
  b.bar(rope,[wx,y+2.6,wz],[cargo.x+1.6,ROOF-.5,cargo.z],.13);for(let i=0;i<7;i++)b.part('ball',iron,cargo.x+1.6,ROOF-.7-i*.27,cargo.z,.2,.3,.14);
  // The find: a crate from the merchant wreck, tied with a blue knot.
  const fx=cargo.x+2.9,fz=cargo.z;b.part('box','#8b6a44',fx,y+1.2,fz,2.4,2.4,2.6);for(const k of [-1,1]){b.part('box',dark,fx+k*.8,y+1.22,fz,.2,2.5,2.7);b.bar(rope,[fx-1.28,y+1.2+k*.5,fz-1.35],[fx-1.28,y+1.2+k*.5,fz+1.35],.14)}
  b.bar(rope,[fx,y+2.46,fz-1.4],[fx,y+2.46,fz+1.4],.16);b.part('ball','#3f78a8',fx-1.32,y+1.2,fz,.34,.5,.6);
  // Lockers of things given back, each with a brass plate.
  for(let i=0;i<4;i++){const z=51.2+i*1.35,x=side(1,z,y+1.6)-.55;b.part('box',i%2?'#58706a':'#7a5a3e',x,y+1.9,z,.9,3.8,1.2);b.part('box','#d8b25e',x-.48,y+2.6,z,.05,.28,.55);b.part('ball',iron,x-.5,y+1.7,z+.4,.14,.14,.14)}
  // A net of glass floats, rolled sails, a figurehead nobody came back for.
  {const f=new Batch();for(let i=0;i<8;i++)f.part('ball',i%3?'#5fa08f':'#86b9c4',C-6.4+.35*Math.sin(i*2.3),ROOF-1.1-.28*(i%3),26.2+i*.55,.62,.62,.62);const m=f.finish();mast(m,C-6.3,28.2,3.6)}
  for(let i=0;i<3;i++)b.bar(['#d8c8a4','#b9a582','#c77a4a'][i],[C-6.6+i*.35,y+.4+i*.5,38.6+i*.1],[C-6.4+i*.35,y+.4+i*.5,45.6],.72);
  // Portholes high in the side, above the water.
  for(const z of [18.2,29.8,40.9,53.6])for(const s of [-1,1]){const x=C+s*(linerHalf(z,-1.55)-.1);b.part('ball',trim,x,-1.55,z,.2,1.25,1.25);b.part('ball','#bfe2df',x-s*.1,-1.55,z,.14,.88,.88)}
  finish(b)}
 for(const f of fixtures){const q=buildProp(f.kind,f.tint).group;q.position.set(f.x,FLOOR,f.z);group.add(q)}
 // ---- Lanterns, one for each room, hung beside the walkway.
 for(const [x,z] of [[C-2.9,20.6],[C-3.6,30.5],[C+3.6,43],[C+2.6,53.6]]){const b=new Batch();b.bar(dark,[x,ROOF,z],[x,-1.15,z],.1);b.part('cylinder',dark,x,-1.95,z,.62,.14,.62);b.part('cylinder','#ffd48e',x,-1.55,z,.46,.72,.46);b.part('cone',trim,x,-1,z,.78,.45,.78);finish(b,{kind:'lantern',z});
  const l=new T.PointLight(0xffe2bd,0,26,1.5);l.position.set(x,-2.1,z);group.add(l);lamps.push(l)}
 return {group,fades,lamps,rig(m){const f=deckFixtures.find(f=>f.kind==='deckmast');mast(m,f.x,f.z)},
  // k: how far the captain is below deck. Only pieces between him and the camera fade.
  view(me,eye,k,eyes,dt){for(const l of lamps)l.intensity=k>.01?k*62:0;
   for(const p of masts){const ux=eye.x-me.x,uz=eye.z-me.z,n=Math.max(.01,ux*ux+uz*uz),q=Math.max(0,Math.min(1,((p.x-me.x)*ux+(p.z-me.z)*uz)/n)),near=Math.hypot(me.x+ux*q-p.x,me.z+uz*q-p.z)<p.r&&q>.04,m=p.mesh.material,a=m.opacity+((near&&!eyes?(p.r>3?.04:.22):1)-m.opacity)*(1-Math.exp(-dt*9));m.opacity=a>.995?1:a;m.transparent=a<=.995;m.depthWrite=a>.995}
   const lo=Math.min(me.z,eye.z)-.9,hi=Math.max(me.z,eye.z)+.9;
   for(const p of fades){const m=p.mesh.material,goal=k>.05&&!eyes&&p.z>=lo&&p.z<=hi&&Math.abs(p.z-me.z)>.3?1-.8*k:1,a=m.opacity+(goal-m.opacity)*(1-Math.exp(-dt*13));
    m.opacity=a>.995?1:a;m.transparent=a<=.995;m.depthWrite=a>.995}},
  dispose(){for(const p of [...fades,...masts])p.mesh.material.dispose()}}
}
