// The Hearthbell you walk through: a broad trader named for the two things she never lets go cold or quiet, her hearth and her bell.
// Gangway with carpets, an open trading deck, a wide stair, and below: the galley with its fire, trade stores full of goods, the cargo hold.
import {walkKit,ownShip,quad,pick} from './visitor-walk-art.mjs';
import {FLOOR,ROOF,STAIRS,BRIDGE,QUAY,LINER_FROM,LINER_TO,linerHalf,stairAt,bulkheads,passage,fixtures,outline,MASTS} from './hearthbell-interior.mjs';
const C=outline.center,oak='#8a5a35',dark='#472d1e',gold='#d2a545',brass='#d9ab4e',copper='#c8743f',rope='#d9bd84',iron='#413c3b',red='#a8402f',cream='#ead9b0',teal='#2f7372',plum='#6d3a55';
const floorTones=['#9b6c41','#8e6139','#a8784a','#96683e'],skinTones=['#a97a4b','#9c6f43','#b38553','#a27446'],cloths=[red,teal,gold,plum,'#3f5f8c','#c9774a'];
export const HEARTH=Object.freeze({x:C,z:LINER_FROM+.45});
export function buildHearthbell(Batch,T,shade,buildProp){
 const kit=walkKit(Batch,T,27),{group,finish,mast,double}=kit;
 ownShip(kit,Batch,shade,QUAY,BRIDGE);
 const post=(b,x,y,z,h=2.2)=>{b.part('cylinder',oak,x,y+h/2,z,.32,h,.32);b.part('ball',brass,x,y+h+.1,z,.42,.42,.42)};
 const swag=(b,p,q,y=1.95,r=.13)=>{const n=5;let a=[p[0],p[1]+y,p[2]];for(let i=1;i<=n;i++){const t=i/n,c=[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t+y-.42*Math.sin(Math.PI*t),p[2]+(q[2]-p[2])*t];b.bar(rope,a,c,r);a=c}};
 const carpet=(b,x0,x1,z0,z1,y,a,c,along='x')=>{const n=11,at=i=>along==='x'?[x0+(x1-x0)*i/n,x0+(x1-x0)*(i+1)/n]:[z0+(z1-z0)*i/n,z0+(z1-z0)*(i+1)/n];
  for(let i=0;i<n;i++){const [u,v]=at(i),t=i===0||i===n-1?gold:i%3===1?c:a;along==='x'?quad(b,[u,y(u),z0],[u,y(u),z1],[v,y(v),z1],[v,y(v),z0],t):quad(b,[x0,y(u),u],[x0,y(v),v],[x1,y(v),v],[x1,y(u),u],t)}
  for(const s of [0,1]){const e=along==='x'?(s?z1:z0):(s?x1:x0),k=s?-.16:.16;along==='x'?b.bar(gold,[x0,y(x0)+.02,e+k],[x1,y(x1)+.02,e+k],.09):b.bar(gold,[e+k,y(z0)+.02,z0],[e+k,y(z1)+.02,z1],.09)}};
 // ---- Gangway: solid boards, a long red runner, swagged ropes between posts with brass knobs.
 {const b=new Batch(),y=x=>BRIDGE.quayY*(BRIDGE.deckX-x)/(BRIDGE.deckX-BRIDGE.quayX),edge=C-outline.width(BRIDGE.z),n=16,w=(BRIDGE.deckX-BRIDGE.quayX+.3)/n;
  for(let i=0;i<n;i++){const x=BRIDGE.quayX-.2+w*(i+.5);b.part('box',pick(floorTones,i+3),x,y(x)-.09,BRIDGE.z,w-.05,.18,BRIDGE.half*2)}
  for(const s of [-1,1]){const z=BRIDGE.z+s*(BRIDGE.half-.05);b.bar(dark,[BRIDGE.quayX-.3,y(BRIDGE.quayX)-.2,z],[BRIDGE.deckX-.2,y(BRIDGE.deckX)-.18,z],.34);const k=4;for(let i=0;i<k;i++){const a=BRIDGE.quayX+(edge-BRIDGE.quayX)*i/k,c=BRIDGE.quayX+(edge-BRIDGE.quayX)*(i+1)/k;post(b,a,y(a),z);swag(b,[a,y(a),z],[c,y(c),z])}post(b,edge+.2,0,z,2.7);b.part('cone',cloths[s>0?0:1],edge+.2,2.5,z+s*.34,.7,1.0,.16)}
  carpet(b,BRIDGE.quayX-.1,BRIDGE.deckX+2.6,BRIDGE.z-.95,BRIDGE.z+.95,x=>Math.max(0,y(x))+.06,red,'#8c3226');double(finish(b))}
 // ---- Deck: coaming and railing round the stair; her bell in its own gilded frame by the mainmast; wares along the rail.
 {const b=new Batch(),{x,top,bottom,half}=STAIRS;
  for(const s of [-1,1]){const a=x+s*(half+.14);b.part('box',dark,a,.17,(top+bottom)/2,.3,.36,bottom-top+.3);for(let i=0;i<=5;i++){const z=top+(bottom-top)*i/5;post(b,a,0,z,2.2);if(i)swag(b,[a,0,z-(bottom-top)/5],[a,0,z])}}
  b.part('box',dark,x,.17,bottom+.14,half*2+.56,.36,.3);swag(b,[x-half,0,bottom+.14],[x+half,0,bottom+.14]);swag(b,[x-half,0,bottom+.14],[x+half,0,bottom+.14],1.1);
  carpet(b,C-1.5,C+1.5,23.6,31.4,()=>.05,teal,'#235c5b','z');
  for(const [u,z,i] of [[-1,28.4,0],[-1,44.6,1],[1,46.6,2],[1,27.4,3]]){const e=C+u*(outline.width(z)-1.25);b.part('box',oak,e,.5,z,1.1,1,2.1);b.part('box',dark,e,1.02,z,1.2,.08,2.2);for(let k=0;k<3;k++)b.part('cone',cloths[(k+i*2)%6],e,1.35,z-.66+k*.66,.58,.62,.58,0)}
  finish(b)}
 {const b=new Batch(),z=MASTS[0].z+2.1;for(const s of [-1,1]){b.part('box',dark,C+s*1.5,.18,z,.6,.36,.9);b.bar(oak,[C+s*1.5,.2,z],[C+s*1.2,5.9,z],.34);b.part('ball',gold,C+s*1.2,6.1,z,.46,.46,.46)}b.bar(oak,[C-1.35,5.6,z],[C+1.35,5.6,z],.36);b.bar(dark,[C,5.5,z],[C,5.0,z],.16);
  b.part('cone',brass,C,4.55,z,1.25,1.5,1.25);b.part('cylinder',brass,C,3.95,z,1.5,.28,1.5);b.part('cylinder',gold,C,4.35,z,1.16,.12,1.16);b.part('ball',iron,C,3.72,z,.36,.36,.36);b.bar(rope,[C,3.7,z],[C,2.9,z],.08);b.part('ball',red,C,2.8,z,.2,.3,.2);mast(b.finish(),C,z,2.4)}
 // ---- Below: floor, warm planking with a painted vine band, ceiling with the stair's opening.
 {const b=new Batch();for(let z=LINER_FROM,i=0;z<LINER_TO-.01;z+=1,i++){const e=Math.min(LINER_TO,z+1.005),n=10;for(let j=0;j<n;j++){const a=-1+2*j/n,c=-1+2*(j+1)/n;
    quad(b,[C+a*linerHalf(z),FLOOR,z],[C+a*linerHalf(e),FLOOR,e],[C+c*linerHalf(e),FLOOR,e],[C+c*linerHalf(z),FLOOR,z],shade(pick(floorTones,j*5+Math.floor(i/6)*3),j%2?1:.93))}}
  double(finish(b))}
 {const b=new Batch(),cuts=[];for(let z=LINER_FROM;z<LINER_TO;z+=1.05)cuts.push(z);cuts.push(STAIRS.top,STAIRS.bottom,LINER_TO);cuts.sort((a,c)=>a-c);const rows=8,H=ROOF-FLOOR,yAt=j=>FLOOR-.05+(H+.1)*j/rows,skin=(j,i)=>j===0?dark:j===4?(i%4<2?teal:'#2a6564'):pick(skinTones,Math.floor(i/5)*3+j);
  for(let i=1;i<cuts.length;i++){const a=cuts[i-1],c=cuts[i];if(c-a<1e-6)continue;
   for(const s of [-1,1])for(let j=0;j<rows;j++){const lo=yAt(j),hi=yAt(j+1),at=(z,y)=>[C+s*linerHalf(z,Math.min(y,-.001)),y,z];quad(b,at(a,lo),at(c,lo),at(c,hi),at(a,hi),skin(j,i));if(j===4&&i%3===0){const m=(a+c)/2,y=(lo+hi)/2,x=C+s*(linerHalf(m,y)-.05);b.part('ball',gold,x,y,m,.1,.34,.34);for(const e of [-1,1])b.part('ball','#d8c98a',x,y+e*.06,m+e*.5,.08,.16,.38)}}
   const r=(x0,x1,y0,y1)=>quad(b,[x0,ROOF,a],[x1,ROOF,a],[y1,ROOF,c],[y0,ROOF,c],i%3?'#8a6038':'#7e5732'),wa=linerHalf(a,ROOF)+.06,wc=linerHalf(c,ROOF)+.06,S=STAIRS;
   if(a>=S.top-1e-4&&c<=S.bottom+1e-4){r(C-wa,S.x-S.half,C-wc,S.x-S.half);r(S.x+S.half,C+wa,S.x+S.half,C+wc)}else r(C-wa,C+wa,C-wc,C+wc)}
  const {x,half,top,bottom}=STAIRS;for(const s of [-1,1])quad(b,[x+s*half,ROOF,top],[x+s*half,ROOF,bottom],[x+s*half,.02,bottom],[x+s*half,.02,top],dark);for(const z of [top,bottom])quad(b,[x-half,ROOF,z],[x+half,ROOF,z],[x+half,.02,z],[x-half,.02,z],dark);
  for(const z of [LINER_FROM,LINER_TO])for(let j=0;j<rows;j++){const lo=yAt(j),hi=yAt(j+1),a=linerHalf(z,lo)+.06,c=linerHalf(z,Math.min(hi,-.001))+.06;quad(b,[C-a,lo,z],[C+a,lo,z],[C+c,hi,z],[C-c,hi,z],skin(j,j+3))}
  double(finish(b))}
 // ---- The stair: broad treads with a runner held by brass rods.
 {const b=new Batch(),n=18,{x,top,bottom,half}=STAIRS,step=(bottom-top)/n;for(let i=0;i<n;i++){const z=top+step*(i+.5),y=stairAt(z).y;b.part('box',pick(floorTones,i+11),x,y-.09,z,half*2,.18,step+.14);b.part('box',i%2?red:'#96372a',x,y+.02,z,half*1.1,.05,step+.1);b.bar(brass,[x-half*.6,y+.07,z-step*.45],[x+half*.6,y+.07,z-step*.45],.07)}
  for(const s of [-1,1]){const at=(z,h)=>[x+s*(half-.05),stairAt(z).y+h,z];b.bar(dark,at(top,-.35),at(bottom,-.2),.38);b.bar(gold,at(top+3,2.1),at(bottom,2.1),.2);for(let i=0;i<=5;i++){const z=top+3+(bottom-top-3)*i/5;b.part('cylinder',oak,...at(z,1.02),.2,2.1,.2)}}kit.wall(b,(me,eye)=>me.level==='hold'&&Math.abs(eye.x-x)<half+.7&&eye.z>top-.5&&eye.z<bottom+.6)}
 for(const m of MASTS){const b=new Batch();b.bar('#9b6f45',[m.x,FLOOR,m.z],[m.x,ROOF,m.z],1.45);for(const y of [FLOOR+1,FLOOR+4.9])b.bar(gold,[m.x,y-.12,m.z],[m.x,y+.12,m.z],1.6);b.part('box',dark,m.x,FLOOR+.2,m.z,2,.4,2);mast(b.finish(),m.x,m.z,2.2)}
 for(let z=15.4;z<LINER_TO-1;z+=4.5){const b=new Batch(),open=z>STAIRS.top-.4&&z<STAIRS.bottom+.4;for(const s of [-1,1]){const at=(y,k)=>[C+s*(linerHalf(z,y)-k),y,z];b.bar(oak,at(FLOOR,.16),at(-3.6,.15),.42);b.bar(oak,at(-3.6,.15),at(ROOF-.1,.17),.42);b.bar(dark,at(-1.9,.2),[C+s*(linerHalf(z,ROOF)-1.7),ROOF-.3,z],.3)}
  const w=linerHalf(z,ROOF)-.1,y=ROOF-.26;if(open){b.bar(oak,[C-w,y,z],[STAIRS.x-STAIRS.half-.2,y,z],.44);b.bar(oak,[STAIRS.x+STAIRS.half+.2,y,z],[C+w,y,z],.44)}else b.bar(oak,[C-w,y,z],[C+w,y,z],.44);finish(b,{kind:'beam',z})}
 // ---- Two walls with wide arches; bead strings and curtains tied back.
 for(const z of bulkheads){const b=new Batch(),w=linerHalf(z,-3.4)-.05,h=ROOF-FLOOR,m=(FLOOR+ROOF)/2,col=z<30?red:plum;for(const s of [-1,1]){for(let x=passage+.35,i=0;x<w;x+=.7,i++){b.part('box',pick(skinTones,i+z),C+s*x,m,z,.66,h,.28);b.part('box',teal,C+s*x,FLOOR+3.45,z,.68,.5,.34)}b.part('box',dark,C+s*passage,m,z,.44,h,.56);
   for(let i=0;i<5;i++){const t=i/4;b.bar(i%2?col:shade(col,1.18),[C+s*(passage-.15-t*1.1),ROOF-.55,z+.1*(i%2)],[C+s*(passage-.06-t*.12),FLOOR+2.6,z],.34);b.bar(i%2?col:shade(col,1.18),[C+s*(passage-.06-t*.12),FLOOR+2.6,z],[C+s*(passage-.1-t*.3),FLOOR+.2,z],.3)}b.part('round',gold,C+s*(passage-.1),FLOOR+2.6,z,.62,.24,.62)}
  b.part('box',dark,C,ROOF-.35,z,passage*2+.4,.5,.56);b.part('box',gold,C,ROOF-.64,z,passage*2+.2,.1,.6);finish(b,{kind:'bulkhead',z})}
 // ---- The galley. The hearth: stone, a real fire, a copper hood, kettles; pots and onions above, a long shelf of jars.
 const side=(s,z,h)=>C+s*(linerHalf(z,h)-.2);
 {const b=new Batch(),y=FLOOR,z=HEARTH.z;const stone=['#8f8377','#7d7268','#9a8e80','#857a6f'];
  for(let j=0;j<5;j++)for(let i=0;i<7;i++){const u=-2.4+i*.8;if(j<4&&Math.abs(u)<1.3)continue;b.part('box',pick(stone,i*3+j),C+u,y+.35+j*.62,z-.25,.77,.58,1.2)}
  b.part('box','#6f655c',C,y+.14,z+.25,6,.28,1.7);b.part('box','#2a201d',C,y+1.35,z-.62,2.4,2.4,.3);
  for(let i=0;i<4;i++)b.bar('#4b3022',[C-.8+i*.5,y+.42,z-.45],[C-.5+i*.35,y+.55,z+.35],.24);
  b.bar(iron,[C-1.1,y+2.35,z],[C+1.1,y+2.35,z],.1);b.bar(iron,[C,y+2.3,z],[C,y+1.85,z],.06);b.part('ball',iron,C,y+1.5,z,.95,.8,.95);b.part('cylinder',iron,C,y+1.86,z,.8,.08,.8);
  for(let i=0;i<6;i++){const t=i/6,k=3.3-t*2.1;b.part('box',i%2?copper:shade(copper,1.15),C,y+3.45+i*.42,z-.15,k,.43,1.5-t*.7)}b.part('box',brass,C,y+3.25,z-.1,3.5,.12,1.65);
  for(const [u,s] of [[-2,.9],[2.05,.75]]){b.part('cylinder',copper,C+u,y+3.55,z-.1,s,.5,s);b.part('cone',copper,C+u,y+3.95,z-.1,s*.9,.36,s*.9);b.bar(dark,[C+u-.34,y+4.05,z-.1],[C+u+.34,y+4.05,z-.1],.07)}
  kit.wall(b,(me,eye)=>me.level==='hold'&&eye.z<LINER_FROM+2.1&&me.z>eye.z);
  const glow=(c,o)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false}),flames=[];for(let i=0;i<7;i++){const m=new T.Mesh(new T.ConeGeometry(.20+.06*(i%3),.95+.25*(i%2),7),glow(i%2?'#ff8a2a':'#ffc24a',.75));m.position.set(C-.7+i*.23,y+.9,z-.05+.14*Math.sin(i*2));m.userData.i=i;group.add(m);flames.push(m)}
  // It is always lit: the flames move with the clock the pictures run on.
  flames[0].onBeforeRender=()=>{const t=performance.now()/1000;for(const m of flames){const i=m.userData.i;m.scale.set(1+.15*Math.sin(t*9+i*2),.82+.3*Math.abs(Math.sin(t*5.3+i*1.7)),1);m.rotation.z=.12*Math.sin(t*6+i)}};kit.fire=flames}
 {const b=new Batch(),y=FLOOR;
  // Pots, ladles, garlic and peppers on a rail; they hang along the sides, never over your head.
  for(const s of [-1,1]){const z0=14.2,z1=s<0?23.6:23.4,X=z=>C+s*(linerHalf(z,-1.5)-1.05);b.bar(brass,[X(z0),-1.55,z0],[X(z1),-1.55,z1],.1);for(let i=0;i<9;i++){const z=z0+.5+i*1.02,x=X(z),k=(i*5+(s>0?2:0))%6;b.bar(dark,[x,-1.55,z],[x,-1.95,z],.05);if(k<2){b.part('cylinder',k?copper:iron,x,-2.25,z,.72,.5,.72);b.bar(k?copper:iron,[x,-2.1,z+.3],[x,-1.95,z+.75],.08)}else if(k<4)for(let q=0;q<4;q++)b.part('ball',k===2?'#eadfc6':'#c4572f',x+(q%2?.09:-.09),-2.05-q*.2,z,.26,.28,.26);else{b.bar('#b48a4e',[x,-1.95,z],[x,-3,z],.07);b.part('ball','#b48a4e',x,-3.1,z,.36,.26,.36)}}}
  // Shelves of jars, loaves and cheese.
  for(const s of [-1,1])for(const [h,n] of [[y+2.9,0],[y+4.1,1]]){const z0=14.4,z1=s<0?15.8:16.9;for(let z=z0;z<z1+6;z+=1.1){if(s>0&&n===0&&z>17)break;const x=side(s,z,h)-s*.42;b.part('box',oak,x,h,z,.95,.1,1.12);const k=Math.floor(z*7+n*3)%5,c=cloths[(k+n)%6];if(k<3){b.part('cylinder',c,x,h+.32,z-.24,.4,.5,.4);b.part('cylinder',cream,x,h+.6,z-.24,.3,.1,.3);b.part('cylinder',cloths[(k+3)%6],x,h+.26,z+.26,.34,.4,.34)}else if(k===3)b.part('ball','#c98f4d',x,h+.24,z,.5,.4,.86);else b.part('cylinder','#e8c25f',x,h+.2,z,.74,.3,.74)}}
  // The cook's table: a board, a knife, a pie.
  const f=fixtures.find(f=>f.kind==='shipdesk');b.part('box',cream,f.x-.3,y+2.08,f.z,.95,.07,.7);b.bar('#cfd6d8',[f.x-.5,y+2.14,f.z-.1],[f.x+.1,y+2.14,f.z+.05],.07);b.part('cylinder','#c98a45',f.x+.6,y+2.16,f.z+.1,.68,.2,.68);b.part('cylinder','#e0ab62',f.x+.6,y+2.27,f.z+.1,.56,.08,.56);
  carpet(b,C-2,C+2,15.3,18.2,()=>y+.04,red,'#8c3226','z');
  double(finish(b))}
 // ---- Trade stores: rolls of cloth, spice sacks, blue-and-white jars, lamps from everywhere, tea in chests. Marked for somebody.
 {const b=new Batch(),y=FLOOR;
  for(let i=0;i<7;i++){const z=40.9+i*.98,x=side(-1,z,y+.7)+.72;b.part('ball','#cbb083',x,y+.52,z,1.15,1.15,1.05);b.part('cylinder','#bda074',x,y+1.02,z,.86,.16,.86);b.part('cone',['#c9491f','#e0a92e','#7c3f24','#8fa34a','#b7602a','#e8d6a6','#a13a2a'][i],x,y+1.27,z,.78,.46,.78)}
  for(let i=0;i<4;i++){const z=26.9+i*.95,x=side(1,z,y+3.3)-.5;if(z>29.6)break;b.part('box',oak,x,y+2.9,z,1.05,.12,.97);b.part('box',i%2?plum:teal,x,y+3.3,z,.72,.66,.66);b.part('box',gold,x-.37,y+3.3,z,.04,.3,.3)}
  // Lamps of many colours hang along the port side, the way a market does it.
  for(let i=0;i<8;i++){const z=26.9+i*2.55,x=C-4.6-.5*Math.sin(i*2.2);if(bulkheads.some(q=>Math.abs(q-z)<.8))continue;const h=-1.75-.18*(i%3);b.bar(dark,[x,ROOF,z],[x,h+.4,z],.05);b.part('ball',['#ffb35a','#7fd6c8','#ff8f6b','#f6da7a','#c99be8'][i%5],x,h,z,.56,.66,.56);b.part('cone',brass,x,h+.42,z,.4,.26,.4);b.part('ball',brass,x,h-.38,z,.16,.2,.16)}
  carpet(b,C-4,C-.6,27.2,40.6,()=>y+.04,plum,'#593046','z');
  for(const f of fixtures.filter(f=>f.kind==='crate')){b.part('box',cream,f.x,y+f.h*.55,f.z-f.d/2-.04,.95,.6,.05);b.part('ball',teal,f.x,y+f.h*.55,f.z-f.d/2-.08,.34,.34,.05);b.bar(rope,[f.x-f.w/2-.04,y+f.h*.5,f.z-f.d/2-.03],[f.x-f.w/2-.04,y+f.h*.5,f.z+f.d/2],.12)}
  double(finish(b))}
 // The cloth and jar shelves stand out from the wall: when the camera looks from inside them, they step aside.
 {const b=new Batch(),y=FLOOR;
  for(let i=0;i<10;i++){const z=26.6+i*.62,x=side(-1,z,y+4)+.55;for(const [h,k] of [[y+3.1,0],[y+3.75,3],[y+4.4,1]])b.bar(cloths[(i+k)%6],[x-.45,h,z],[x+.75,h,z],.5);}for(const h of [y+2.78,y+4.95])b.part('box',oak,side(-1,29.4,y+4)+.6,h,29.4,1.5,.12,6.7);for(const z of [26.2,29.4,32.6])b.part('box',dark,side(-1,z,y+4)+1.2,y+2.5,z,.16,5,.16);
  double(kit.wall(b,(me,eye)=>me.level==='hold'&&eye.x<C-5.6&&eye.z>25&&eye.z<33.6))}
 {const b=new Batch(),y=FLOOR;
  for(let i=0;i<5;i++){const z=34.3+i*1.15,x=side(-1,z,y+3.3)+.5;b.part('box',oak,x,y+2.9,z,1.05,.12,1.17);b.part('ball',i%2?'#e9eef0':'#dfe8ea',x,y+3.38,z,.66,.84,.66);b.part('cylinder','#dfe8ea',x,y+3.86,z,.3,.24,.3);b.part('cylinder','#3b62a0',x,y+3.38,z,.69,.13,.69);b.part('cylinder','#3b62a0',x,y+3.64,z,.52,.06,.52)}
  double(kit.wall(b,(me,eye)=>me.level==='hold'&&eye.x<C-6.2&&eye.z>33&&eye.z<41))}
 // ---- Cargo hold: tea chests stacked to the beams behind nets, a folded map of her road, the ship's cat on the warmest sack.
 {const b=new Batch(),y=FLOOR;
  for(const s of [-1,1])for(let j=0;j<3;j++)for(let i=0;i<3-(j>1);i++){const u=s*(1.2+i*1.62+.2*j),w=linerHalf(LINER_TO-.9,y+.8+j*1.5)-.9;if(Math.abs(u)>w)continue;b.part('box',pick([oak,'#9b6b40','#7f5433'],i*3+j*5+s),C+u,y+.72+j*1.44,LINER_TO-.75,1.5,1.36,1.2);b.part('box',cloths[(i+j*2+(s>0?1:0))%6],C+u,y+.75+j*1.44,LINER_TO-1.37,.72,.62,.05)}
  for(let i=0;i<9;i++){const x=C-4.8+i*1.2;b.bar(rope,[x,y+.1,LINER_TO-1.5],[x+.5,y+4.9,LINER_TO-1.45],.06);b.bar(rope,[x+.5,y+.1,LINER_TO-1.5],[x,y+4.9,LINER_TO-1.45],.06)}
  double(kit.wall(b,(me,eye)=>me.level==='hold'&&eye.z>LINER_TO-2.6))}
 {const b=new Batch(),y=FLOOR;
  {const z=51.3,x=side(1,z,y+.5)-.8,c='#d68a3a';b.part('ball','#cbb083',x,y+.45,z,1.4,1,1.3);b.part('ball',c,x-.05,y+1.06,z,.5,.42,.86);b.part('ball',c,x-.25,y+1.2,z-.42,.36,.34,.34);for(const e of [-1,1])b.part('cone',c,x-.28+e*.11,y+1.42,z-.42,.13,.18,.1);b.bar('#eadfc6',[x+.1,y+1.02,z+.4],[x-.3,y+.98,z+.55],.13)}
  finish(b)}
 for(const f of fixtures){if(f.kind==='mastfoot')continue;const q=buildProp(f.kind,f.tint).group;q.position.set(f.x,FLOOR,f.z);group.add(q)}
 for(const [x,z] of [[C-2.6,20.8],[C+3,22.8],[C-1,33],[C-1,40],[C+.6,46.6],[C-1.6,50.6]]){const b=new Batch();b.bar(dark,[x,ROOF,z],[x,-1,z],.08);b.part('cylinder',brass,x,-1.72,z,.5,.1,.5);b.part('cylinder','#ffdf9a',x,-1.4,z,.4,.58,.4);b.part('cone',brass,x,-.98,z,.66,.34,.66);finish(b,{kind:'lantern',z})}
 kit.lamp(C,FLOOR+2.2,HEARTH.z+2.6,17);for(const [x,z] of [[C-1,20.5],[C-2,31],[C-2,41.5],[C,50]])kit.lamp(x,-2,z,26);
 return {...kit,rigs:MASTS.map(m=>r=>mast(r,m.x,m.z))};
}
