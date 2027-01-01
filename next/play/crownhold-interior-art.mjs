// The Crownhold you walk through: gangway between two guns, main deck, quarterdeck over the stern,
// and the gun deck below with her three masts coming down through it. One scene, one set of numbers (crownhold-interior.mjs).
import {walkKit,ownShip,quad,pick} from './visitor-walk-art.mjs';
import {FLOOR,ROOF,STAIRS,COMMAND_STAIRS,COMMAND_FLOOR as TOP,COMMAND_EDGE as EDGE,BRIDGE,QUAY,LINER_FROM,LINER_TO,linerHalf,stairAt,commandStairAt,bulkheads,passage,fixtures,commandFixtures,cargo,outline,MASTS} from './crownhold-interior.mjs';
const C=outline.center,white='#d9d8cb',cream='#bfb9a4',navy='#2b4260',deep='#1f3047',brass='#c9a24e',oak='#8a6b4b',dark='#3d3027',rope='#d8c9a2',iron='#4b555e',red='#a53f34';
const floorTones=['#927656','#876c4f','#9c8060','#8d7354'],skinTones=['#c9c6b6','#bfbbaa','#d0ccbb','#b8b5a5'],wallTones=['#33496a','#2d4260','#385072'];
export function buildCrownhold(Batch,T,shade,buildProp){
 const kit=walkKit(Batch,T,46),{group,finish,mast,double}=kit;
 ownShip(kit,Batch,shade,QUAY,BRIDGE);
 const post=(b,x,y,z,h=2.3)=>{b.part('cylinder',white,x,y+h/2,z,.3,h,.3);b.part('ball',brass,x,y+h+.12,z,.42,.42,.42)};
 const railing=(b,p,q,n=4)=>{b.bar(navy,[p[0],p[1]+2.2,p[2]],[q[0],q[1]+2.2,q[2]],.24);b.bar(rope,[p[0],p[1]+1.2,p[2]],[q[0],q[1]+1.2,q[2]],.1);for(let i=0;i<=n;i++){const t=i/n,a=p.map((v,k)=>v+(q[k]-v)*t);i%n?b.part('cylinder',white,a[0],a[1]+1.1,a[2],.2,2.2,.2):post(b,...a)}};
 // ---- Gangway: broad scrubbed boards, white ropes on brass-topped posts.
 {const b=new Batch(),y=x=>BRIDGE.quayY*(BRIDGE.deckX-x)/(BRIDGE.deckX-BRIDGE.quayX),edge=C-outline.width(BRIDGE.z),n=18,w=(BRIDGE.deckX-BRIDGE.quayX+.3)/n;
  for(let i=0;i<n;i++){const x=BRIDGE.quayX-.2+w*(i+.5);b.part('box',pick(floorTones,i+2),x,y(x)-.08,BRIDGE.z,w-.05,.16,BRIDGE.half*2);if(i%3===1)b.part('box',oak,x,y(x)+.03,BRIDGE.z,.14,.08,BRIDGE.half*2-.5)}
  for(const s of [-1,1]){const z=BRIDGE.z+s*(BRIDGE.half-.02);b.bar(navy,[BRIDGE.quayX-.3,y(BRIDGE.quayX)-.2,z],[BRIDGE.deckX-.2,y(BRIDGE.deckX)-.16,z],.3);
   const k=5;for(let i=0;i<k;i++){const a=BRIDGE.quayX+(edge-BRIDGE.quayX)*i/k,c=BRIDGE.quayX+(edge-BRIDGE.quayX)*(i+1)/k,m=(a+c)/2;post(b,a,y(a),z,2.1);b.bar(rope,[a,y(a)+2,z],[m,y(m)+1.66,z],.15);b.bar(rope,[m,y(m)+1.66,z],[c,y(c)+2,z],.15)}post(b,edge+.2,0,z,2.6)}
  finish(b)}
 // ---- Main deck: coaming and railing round the stair down; racks of shot along the waist.
 {const b=new Batch(),{x,top,bottom,half}=STAIRS;
  for(const s of [-1,1]){const a=x+s*(half+.14);b.part('box',navy,a,.16,(top+bottom)/2,.28,.34,bottom-top+.3);railing(b,[a,0,top],[a,0,bottom],6)}
  b.part('box',navy,x,.16,bottom+.14,half*2+.5,.34,.28);railing(b,[x-half,0,bottom+.14],[x+half,0,bottom+.14],2);
  for(const s of [-1,1])for(const z of [45.3,55.7,66.1]){const e=C+s*(outline.width(z)-1.35);b.part('box',oak,e,.34,z,.6,.3,2.6);for(let i=0;i<5;i++)b.part('round',iron,e,.72,z-1+i*.5,.44,.44,.44)}
  finish(b)}
 // ---- Quarterdeck: her own floor over the stern, panelled front with two doors, windows and three lanterns.
 const hides=(me,eye)=>me.level!=='command'&&me.level!=='hold'&&eye.z<EDGE+1.2&&(me.level!=='commandStairs'||me.y<2.6);
 {const b=new Batch(),f=new Batch(),S=outline.stern,w=z=>outline.width(z)+.1,cuts=[];for(let z=S;z<EDGE;z+=1)cuts.push(z);cuts.push(EDGE);
  for(let i=1;i<cuts.length;i++){const a=cuts[i-1],c=cuts[i],n=12;for(let j=0;j<n;j++){const u=-1+2*j/n,v=-1+2*(j+1)/n,tone=shade(pick(floorTones,j*3+Math.floor(i/5)),j%2?1.06:.98);
    quad(f,[C+u*w(a),TOP,a],[C+u*w(c),TOP,c],[C+v*w(c),TOP,c],[C+v*w(a),TOP,a],tone)}
   quad(f,[C-w(a),TOP-.3,a],[C+w(a),TOP-.3,a],[C+w(c),TOP-.3,c],[C-w(c),TOP-.3,c],'#6a5744');
   for(const s of [-1,1]){const at=(z,y)=>[C+s*w(z),y,z],bands=[[0,1.1,navy],[1.1,1.4,brass],[1.4,4.1,pick(wallTones,i)],[4.1,4.5,white],[4.5,TOP+.05,navy]];
    for(const [l,h,t] of bands)quad(b,at(a,l),at(c,l),at(c,h),at(a,h),t);
    if(i%4===2){const m=(a+c)/2,e=C+s*(w(m)+.06);b.part('box',white,e,2.75,m,.14,2,1.5);b.part('box','#a9d2dc',e+s*.06,2.75,m,.1,1.6,1.1);b.part('box',white,e+s*.1,2.75,m,.08,1.6,.12)}
    f.bar(navy,[C+s*(w(a)-.25),TOP+2.2,a],[C+s*(w(c)-.25),TOP+2.2,c],.26);f.part('cylinder',white,C+s*(w(a)-.25),TOP+1.1,a,.22,2.2,.22)}}
  // Front of the stern castle: navy panels, white pilasters, two doors. It is a wall, not a riddle.
  const fw=w(EDGE);for(let i=0;i<16;i++){const x=C-fw+fw*2*(i+.5)/16;b.part('box',pick(wallTones,i),x,TOP/2,EDGE-.1,fw*2/16-.04,TOP,.3)}
  b.part('box',brass,C,1.25,EDGE+.08,fw*2,.14,.1);b.part('box',white,C,TOP-.35,EDGE+.1,fw*2,.4,.16);
  for(const u of [-fw+.25,-1.5,1.5,fw-.25])b.part('box',white,C+u,TOP/2,EDGE+.08,.4,TOP,.2);
  for(const u of [0,4.9]){b.part('box','#6e4f35',C+u,2.05,EDGE+.1,2,4.1,.16);b.part('box','#8a6646',C+u,2.9,EDGE+.2,1.4,1.5,.08);b.part('box','#8a6646',C+u,1.05,EDGE+.2,1.4,1.4,.08);b.part('ball',brass,C+u+.75,2,EDGE+.28,.22,.22,.22)}
  for(const u of [-2.4,2.4,7.3]){if(C+u>C+fw-.3)continue;b.part('box',dark,C+u,3.7,EDGE+.34,.12,.12,.5);b.part('box','#ffe0a0',C+u,3.2,EDGE+.5,.42,.7,.42);b.part('cone',brass,C+u,3.75,EDGE+.5,.62,.4,.62)}
  // Forward rail with its one opening at the stair; stern rail with three great lanterns and the long pennant.
  const Q=COMMAND_STAIRS;f.part('box',navy,C,TOP-.05,EDGE,fw*2,.3,.3);railing(f,[C-fw+.3,TOP,EDGE-.1],[Q.x-Q.half,TOP,EDGE-.1],1);railing(f,[Q.x+Q.half,TOP,EDGE-.1],[C+fw-.3,TOP,EDGE-.1],6);railing(f,[C-w(S)+.3,TOP,S+.2],[C+w(S)-.3,TOP,S+.2],8);
  for(const u of [-5,0,5]){f.part('cylinder',dark,C+u,TOP+2.9,S+.1,.2,1.6,.2);f.part('cylinder','#ffdf9c',C+u,TOP+4.3,S+.1,.95,1.4,.95);f.part('cone',brass,C+u,TOP+5.3,S+.1,1.35,.8,1.35);f.part('cylinder',brass,C+u,TOP+3.55,S+.1,1.15,.16,1.15)}
  double(finish(f));double(kit.wall(b,hides))}
 // ---- Up to the quarterdeck.
 {const b=new Batch(),{x,top,bottom,half}=COMMAND_STAIRS,n=13,step=(bottom-top)/n;
  for(let i=0;i<n;i++){const z=top+step*(i+.5),y=commandStairAt(z).y;b.part('box',pick(floorTones,i+5),x,y-.09,z,half*2,.18,step+.14);b.part('box',brass,x,y-.03,z+step*.5,half*2,.1,.08)}
  for(const s of [-1,1]){const at=(z,h)=>[x+s*(half+.05),commandStairAt(z).y+h,z];b.bar(navy,at(top,-.3),at(bottom,-.05),.42);railing(b,at(top,0),at(bottom,0),5)}
  finish(b)}
 for(const f of commandFixtures){const q=buildProp(f.kind,f.tint).group;q.position.set(f.x,TOP,f.z);group.add(q)}
 // The convoy chart lies open on her desk.
 {const b=new Batch(),f=commandFixtures[1];b.part('box','#e3d3a8',f.x,TOP+2.08,f.z,1.9,.05,1.3,.1);for(let i=0;i<4;i++)b.part('round',i?navy:red,f.x-.6+i*.4,TOP+2.18,f.z-.2+.15*Math.sin(i*2),.16,.16,.16);finish(b)}
 // ---- Gun deck floor and planking.
 {const b=new Batch();for(let z=LINER_FROM,i=0;z<LINER_TO-.01;z+=1,i++){const e=Math.min(LINER_TO,z+1.005),n=10;for(let j=0;j<n;j++){const a=-1+2*j/n,c=-1+2*(j+1)/n;
    quad(b,[C+a*linerHalf(z),FLOOR,z],[C+a*linerHalf(e),FLOOR,e],[C+c*linerHalf(e),FLOOR,e],[C+c*linerHalf(z),FLOOR,z],shade(pick(floorTones,j*5+Math.floor(i/6)*3),j%2?1:.94))}}
  double(finish(b))}
 {const b=new Batch(),cuts=[];for(let z=LINER_FROM;z<LINER_TO;z+=1.1)cuts.push(z);cuts.push(STAIRS.top,STAIRS.bottom,LINER_TO);cuts.sort((a,c)=>a-c);const rows=8,H=ROOF-FLOOR,yAt=j=>FLOOR-.05+(H+.1)*j/rows,skin=(j,i)=>j<2?pick(wallTones,i+j):j===2?brass:pick(skinTones,Math.floor(i/5)*3+j);
  for(let i=1;i<cuts.length;i++){const a=cuts[i-1],c=cuts[i];if(c-a<1e-6)continue;
   for(const s of [-1,1])for(let j=0;j<rows;j++){const split=j===2?.25:1,lo=yAt(j),hi=yAt(j+1),mid=lo+(hi-lo)*split,at=(z,y)=>[C+s*linerHalf(z,Math.min(y,-.001)),y,z];
    quad(b,at(a,lo),at(c,lo),at(c,mid),at(a,mid),skin(j,i));if(split<1)quad(b,at(a,mid),at(c,mid),at(c,hi),at(a,hi),skin(3,i))}
   const r=(x0,x1,y0,y1)=>quad(b,[x0,ROOF,a],[x1,ROOF,a],[y1,ROOF,c],[y0,ROOF,c],i%3?'#a29d8c':'#949080'),wa=linerHalf(a,ROOF)+.06,wc=linerHalf(c,ROOF)+.06,S=STAIRS;
   if(a>=S.top-1e-4&&c<=S.bottom+1e-4){r(C-wa,S.x-S.half,C-wc,S.x-S.half);r(S.x+S.half,C+wa,S.x+S.half,C+wc)}else r(C-wa,C+wa,C-wc,C+wc)}
  const {x,half,top,bottom}=STAIRS;for(const s of [-1,1])quad(b,[x+s*half,ROOF,top],[x+s*half,ROOF,bottom],[x+s*half,.02,bottom],[x+s*half,.02,top],navy);
  for(const z of [top,bottom])quad(b,[x-half,ROOF,z],[x+half,ROOF,z],[x+half,.02,z],[x-half,.02,z],navy);
  for(const z of [LINER_FROM,LINER_TO])for(let j=0;j<rows;j++){const lo=yAt(j),hi=yAt(j+1),a=linerHalf(z,lo)+.06,c=linerHalf(z,Math.min(hi,-.001))+.06;quad(b,[C-a,lo,z],[C+a,lo,z],[C+c,hi,z],[C-c,hi,z],skin(j,j+3))}
  double(finish(b))}
 // ---- Stairs down.
 {const b=new Batch(),n=21,{x,top,bottom,half}=STAIRS,step=(bottom-top)/n;
  for(let i=0;i<n;i++){const z=top+step*(i+.5),y=stairAt(z).y;b.part('box',pick(floorTones,i+11),x,y-.09,z,half*2,.18,step+.14);b.part('box',brass,x,y-.03,z-step*.5,half*2,.1,.08)}
  for(const s of [-1,1]){const at=(z,h)=>[x+s*(half-.05),stairAt(z).y+h,z];b.bar(navy,at(top,-.35),at(bottom,-.2),.36);b.bar(brass,at(top+3,2.1),at(bottom,2.1),.18);for(let i=0;i<=6;i++){const z=top+3+(bottom-top-3)*i/6;b.bar(white,at(z,0),at(z,2.1),.16)}}
  finish(b)}
 // ---- Masts stand on the keel: you walk round them below as well.
 for(const m of MASTS){const b=new Batch();b.bar('#8a6547',[m.x,FLOOR,m.z],[m.x,ROOF,m.z],1.5);for(const y of [FLOOR+.9,FLOOR+3.3,FLOOR+5.7])b.bar(iron,[m.x,y-.12,m.z],[m.x,y+.12,m.z],1.64);b.part('box',navy,m.x,FLOOR+.2,m.z,2.1,.4,2.1);mast(b.finish(),m.x,m.z,2.2)}
 // ---- Frames and beams.
 for(let z=17;z<LINER_TO-1;z+=4.4){const b=new Batch(),open=z>STAIRS.top-.4&&z<STAIRS.bottom+.4;
  for(const s of [-1,1]){const at=(y,k)=>[C+s*(linerHalf(z,y)-k),y,z];b.bar(white,at(FLOOR,.16),at(-4.4,.15),.42);b.bar(white,at(-4.4,.15),at(ROOF-.1,.17),.42);b.bar(navy,at(-2.4,.2),[C+s*(linerHalf(z,ROOF)-2),ROOF-.3,z],.3)}
  const w=linerHalf(z,ROOF)-.1,y=ROOF-.28;if(open){b.bar(navy,[C-w,y,z],[STAIRS.x-STAIRS.half-.2,y,z],.46);b.bar(navy,[STAIRS.x+STAIRS.half+.2,y,z],[C+w,y,z],.46)}else b.bar(navy,[C-w,y,z],[C+w,y,z],.46);finish(b,{kind:'beam',z})}
 // ---- Bulkheads with an open doorway and a striped banner on either side.
 for(const z of bulkheads){const b=new Batch(),w=linerHalf(z,-4)-.05,h=ROOF-FLOOR,m=(FLOOR+ROOF)/2;
  for(const s of [-1,1]){for(let x=passage+.35,i=0;x<w;x+=.7,i++){b.part('box',pick(skinTones,i+z),C+s*x,m+.6,z,.66,h-1.2,.28);b.part('box',navy,C+s*x,FLOOR+.6,z,.7,1.2,.3)}b.part('box',navy,C+s*passage,m,z,.4,h,.56);
   const bx=C+s*(passage+w)/2;for(const q of [-1,1]){b.part('box',navy,bx,-3.4,z+q*.2,1.7,3.4,.06);for(let i=0;i<2;i++)for(const e of [-1,1])b.bar('#e9e4d2',[bx+e*.75,-3+i*-.8,z+q*.26],[bx,-3.6+i*-.8,z+q*.26],.2)}}
  b.part('box',navy,C,ROOF-.35,z,passage*2+.4,.5,.56);b.part('box',brass,C,ROOF-.66,z,passage*2+.2,.1,.6);finish(b,{kind:'bulkhead',z})}
 // ---- What she carries.
 {const b=new Batch(),y=FLOOR,side=(s,z,h)=>C+s*(linerHalf(z,h)-.2);
  // Gun ports: an open square of sea light behind each gun, the red lid above.
  for(const f of fixtures.filter(f=>f.kind==='deckcannon')){const s=Math.sign(f.x-C),h=y+2.5,x=side(s,f.z,h);b.part('box',navy,x+s*.05,h,f.z,.3,2.5,2.5);b.part('box','#bfe0e6',x-s*.06,h,f.z,.2,2,2);b.part('box',red,x-s*.5,h+1.55,f.z,1.1,.16,2.1);b.bar(rope,[x-s*.9,h+1.6,f.z],[x-s*.1,h+2.6,f.z],.1);
   for(const e of [-1,1]){b.bar(rope,[x-s*.2,y+1.2,f.z+e*1.25],[f.x-s*.9,y+1.1,f.z+e*.7],.12)}
   b.part('box',oak,f.x-s*2.5+s*.9,y+.18,f.z+1.75,1.5,.36,.5);for(let i=0;i<3;i++)b.part('round',iron,f.x-s*2.1+s*i*.45,y+.56,f.z+1.75,.42,.42,.42)}
  // The sealed stores: two crates with blue wax, rope and a tally board.
  for(const f of fixtures.filter(f=>f.kind==='crate'&&f.x>C+7)){for(const e of [-1,1])b.bar(rope,[f.x-f.w/2-.05,y+f.h*.5+e*.55,f.z-f.d/2],[f.x-f.w/2-.05,y+f.h*.5+e*.55,f.z+f.d/2],.13);b.part('ball','#3c6fb0',f.x-f.w/2-.1,y+f.h*.5,f.z,.2,.62,.62)}
  {const x=side(1,40,-3.6)-.15;b.part('box',dark,x,-3.6,40.1,.14,2,2.7);b.part('box','#e6ddc2',x-.09,-3.6,40.1,.06,1.7,2.4);for(let i=0;i<4;i++)for(let j=0;j<4-i%2;j++)b.part('box',deep,x-.14,-3.05-i*.38,39.3+j*.3,.03,.26,.06)}
  // Magazine: red-banded kegs in racks, felt on the floor.
  for(const s of [-1,1])for(let i=0;i<4;i++){const z=24.3+i*1.55,x=side(s,z,y+1)-s*.75;if(s<0&&z>28)continue;b.part('box',oak,x,y+.14,z,1.3,.28,1.5);for(const [h,c] of [[1,1],[2.35,.94]]){b.part('cylinder','#7d6246',x,y+h,z,1.15*c,1.25,1.15*c);for(const e of [-.38,.38])b.part('cylinder',red,x,y+h+e,z,1.2*c,.16,1.2*c)}}
  b.part('box','#5f2f2c',C-1.2,y+.02,27.4,5,.03,5);
  // Chart of the convoy's road on the after wall.
  b.part('box',dark,C,-3.9,LINER_FROM+.14,6,3.2,.12);b.part('box','#d9cba0',C,-3.9,LINER_FROM+.22,5.6,2.8,.06);for(const [u,v,w,h] of [[-1.8,.5,1.2,.9],[.3,-.6,1.5,.7],[1.9,.5,.9,1]])b.part('box','#8fae92',C+u,-3.9+v,LINER_FROM+.27,w,h,.03);for(let i=0;i<5;i++)b.part('round',navy,C-1.3+i*.65,-3.9-.1+.35*Math.sin(i*1.4),LINER_FROM+.3,.15,.15,.15);
  // Cutlasses in a rack by the stair; rolled hammocks and a bell in the crew's room.
  {const z=58.9;for(let i=0;i<6;i++){const q=z-1.25+i*.5,x=side(-1,q,y+2.4)+.3;b.bar('#c9d2d6',[x,y+3.3,q],[x,y+1.5,q],.11);b.part('ball',brass,x,y+3.45,q,.26,.26,.26)}b.part('box',navy,side(-1,z,y+2.7)+.3,y+2.6,z,.3,.24,3.2)}
  for(const s of [-1,1])for(let i=0;i<3;i++){const z=70.4+i*1.7,x=side(s,z,-3)-s*.45;b.bar(['#e2dcc6','#cfd6d6','#d8cdb0'][i],[x,-3,z-.65],[x,-3,z+.65],.75);b.bar(navy,[x,-3,z-.1],[x,-3,z+.1],.8)}
  b.bar(dark,[C+2.4,ROOF,71.8],[C+2.4,-1.5,71.8],.1);b.part('cone',brass,C+2.4,-1.8,71.8,.9,.9,.9);
  finish(b)}
 for(const f of fixtures){if(f.kind==='mastfoot')continue;const q=buildProp(f.kind,f.tint).group;q.position.set(f.x,FLOOR,f.z);q.rotation.y=f.rot||0;group.add(q)}
 for(const [x,z] of [[C-2.8,19.4],[C+3.4,29],[C-4.2,38],[C-4.2,50.4],[C+3.2,59.4],[C-2.6,65.4],[C+2.6,74.2]]){const b=new Batch();b.bar(dark,[x,ROOF,z],[x,-1.5,z],.1);b.part('cylinder',navy,x,-2.35,z,.66,.14,.66);b.part('cylinder','#ffe3ab',x,-1.9,z,.5,.8,.5);b.part('cone',brass,x,-1.3,z,.84,.45,.84);finish(b,{kind:'lantern',z})}
 for(const [x,z] of [[C-1.5,24.5],[C-2.5,39.5],[C-2.5,52],[C,69.5]])kit.lamp(x,-3,z,30);
 return {...kit,rigs:MASTS.map(m=>r=>mast(r,m.x,m.z))};
}
