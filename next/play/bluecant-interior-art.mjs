// The Blue Cant you walk through: a narrow Marine inspection cutter, everything square, scrubbed and counted.
// A steep central stair with the guns outside it; below: the watch's quarters, the armoury with seized goods, one barred berth.
import {walkKit,ownShip,quad,pick} from './visitor-walk-art.mjs';
import {FLOOR,ROOF,STAIRS,BRIDGE,QUAY,LINER_FROM,LINER_TO,linerHalf,stairAt,bulkheads,passage,fixtures,outline,MASTS} from './bluecant-interior.mjs';
const C=outline.center,white='#dfe3dd',pale='#c3ccca',blue='#2f6490',navy='#23415f',deep='#182c42',brass='#c9a65a',oak='#94765a',dark='#39342f',rope='#d9cfae',iron='#4b5660',red='#a94438';
const floorTones=['#a08667','#94795b','#ab9170','#9a8062'],skinTones=['#d2d6d0','#c8cdc8','#dadcd5','#bfc6c3'];
export function buildBluecant(Batch,T,shade,buildProp){
 const kit=walkKit(Batch,T,24),{group,finish,mast,double}=kit;
 ownShip(kit,Batch,shade,QUAY,BRIDGE);
 const post=(b,x,y,z,h=2.2)=>{b.part('cylinder',white,x,y+h/2,z,.24,h,.24);b.part('ball',brass,x,y+h+.08,z,.32,.32,.32)};
 const railing=(b,p,q,n=4)=>{b.bar(blue,[p[0],p[1]+2.1,p[2]],[q[0],q[1]+2.1,q[2]],.2);b.bar(rope,[p[0],p[1]+1.1,p[2]],[q[0],q[1]+1.1,q[2]],.09);for(let i=0;i<=n;i++){const t=i/n;post(b,...p.map((v,k)=>v+(q[k]-v)*t),2.05)}};
 // ---- Gangway: a white plank bridge with blue edges, folded flat when she sails.
 {const b=new Batch(),y=x=>BRIDGE.quayY*(BRIDGE.deckX-x)/(BRIDGE.deckX-BRIDGE.quayX),edge=C-outline.width(BRIDGE.z),n=17,w=(BRIDGE.deckX-BRIDGE.quayX+.3)/n;
  for(let i=0;i<n;i++){const x=BRIDGE.quayX-.2+w*(i+.5);b.part('box',pick(floorTones,i+1),x,y(x)-.08,BRIDGE.z,w-.05,.16,BRIDGE.half*2);b.part('box',i%2?white:oak,x,y(x)+.03,BRIDGE.z,.13,.07,BRIDGE.half*2-.7)}
  for(const s of [-1,1]){const z=BRIDGE.z+s*(BRIDGE.half-.03);b.bar(blue,[BRIDGE.quayX-.3,y(BRIDGE.quayX)-.14,z],[BRIDGE.deckX-.2,y(BRIDGE.deckX)-.1,z],.3);railing(b,[BRIDGE.quayX,y(BRIDGE.quayX),z],[edge+.1,y(edge),z],4)}finish(b)}
 // ---- Deck: the stairwell's coaming and rail; signal flags in a locker; boarding pikes and rolled nets along the rail.
 {const b=new Batch(),{x,top,bottom,half}=STAIRS;for(const s of [-1,1]){const a=x+s*(half+.13);b.part('box',navy,a,.16,(top+bottom)/2,.26,.34,bottom-top+.28);railing(b,[a,0,top],[a,0,bottom],6)}b.part('box',navy,x,.16,bottom+.13,half*2+.5,.34,.26);railing(b,[x-half,0,bottom+.13],[x+half,0,bottom+.13],2);
  for(const [s,z] of [[-1,28],[1,31.5],[-1,22.6]]){const e=C+s*(outline.width(z)-.75);b.part('box',oak,e,.95,z,.3,.2,3.2);b.part('box',oak,e,2.1,z,.3,.2,3.2);for(let i=0;i<5;i++){const q=z-1.3+i*.65;b.bar('#b59a73',[e-s*.12,.05,q],[e-s*.12,3.5,q],.1);b.part('cone','#cfd8dc',e-s*.12,3.75,q,.16,.55,.16)}}
  {const z=34.4,e=C-outline.width(z)+.95;b.part('box',navy,e,.75,z,1.1,1.5,2.2);b.part('box',brass,e,1.53,z,1.2,.08,2.3);for(let i=0;i<4;i++)b.part('cylinder',[red,white,blue,'#d9a93f'][i],e+.1,1.72,z-.75+i*.5,.3,.34,.3)}
  finish(b)}
 // ---- A schooner: two pale masts, boom and gaff fore and aft, the sails furled between them with blue ties.
 MASTS.forEach((m,i)=>{const b=new Batch(),h=i?34:29,len=i?12.5:15,tip=z=>7.4+(z-m.z)*.02;b.bar('#d8cdae',[m.x,0,m.z],[m.x,h*.62,m.z],.95);b.bar('#d8cdae',[m.x,h*.6,m.z],[m.x,h,m.z],.6);b.part('box',navy,m.x,.22,m.z,1.75,.44,1.75);for(const y of [1.5,6.7,h*.6])b.bar(blue,[m.x,y-.14,m.z],[m.x,y+.14,m.z],1.1);b.part('ball',brass,m.x,h+.2,m.z,.6,.6,.6);b.part('box',oak,m.x,h*.6+.3,m.z,2.6,.18,.5);
  b.bar('#cdbf9b',[m.x,tip(m.z),m.z+.4],[m.x,tip(m.z+len),m.z+len],.36);b.bar('#cdbf9b',[m.x,tip(m.z)+1.5,m.z+.4],[m.x,tip(m.z+len)+1.9,m.z+len*.84],.3);for(let k=0;k<7;k++){const z=m.z+1.3+k*(len*.8-1)/6.4,s=(len*.8-1)/6.4;b.bar(k%2?'#f2f0e4':'#e6e4d6',[m.x,tip(z)+.78,z-s*.55],[m.x,tip(z)+.84,z+s*.55],1.02+.12*(k%3));b.bar(blue,[m.x,tip(z)+.8,z-.06],[m.x,tip(z)+.8,z+.06],1.24)}
  b.bar(rope,[m.x,h*.94,m.z],[m.x,tip(m.z+len)+1.9,m.z+len*.84],.07);for(const s of [-1,1])for(const d of [-1.7,1.9]){const z=m.z+d;b.bar(rope,[C+s*outline.width(z)*.94,1.9,z],[m.x+s*1.1,h*.6+.3,m.z],.09)}mast(b.finish(),m.x,m.z,3.2)});
 // ---- Floor, planking, ceiling.
 {const b=new Batch();for(let z=LINER_FROM,i=0;z<LINER_TO-.01;z+=1,i++){const e=Math.min(LINER_TO,z+1.005),n=8;for(let j=0;j<n;j++){const a=-1+2*j/n,c=-1+2*(j+1)/n;
    quad(b,[C+a*linerHalf(z),FLOOR,z],[C+a*linerHalf(e),FLOOR,e],[C+c*linerHalf(e),FLOOR,e],[C+c*linerHalf(z),FLOOR,z],shade(pick(floorTones,j*5+Math.floor(i/6)*3),j%2?1:.94))}}double(finish(b))}
 {const b=new Batch(),cuts=[];for(let z=LINER_FROM;z<LINER_TO;z+=1.05)cuts.push(z);cuts.push(STAIRS.top,STAIRS.bottom,LINER_TO);cuts.sort((a,c)=>a-c);const rows=8,H=ROOF-FLOOR,yAt=j=>FLOOR-.05+(H+.1)*j/rows,skin=(j,i)=>j<2?(i%5?navy:'#284a6b'):j===2?blue:pick(skinTones,Math.floor(i/5)*3+j);
  for(let i=1;i<cuts.length;i++){const a=cuts[i-1],c=cuts[i];if(c-a<1e-6)continue;
   for(const s of [-1,1])for(let j=0;j<rows;j++){const split=j===2?.22:1,lo=yAt(j),hi=yAt(j+1),mid=lo+(hi-lo)*split,at=(z,y)=>[C+s*linerHalf(z,Math.min(y,-.001)),y,z];quad(b,at(a,lo),at(c,lo),at(c,mid),at(a,mid),skin(j,i));if(split<1)quad(b,at(a,mid),at(c,mid),at(c,hi),at(a,hi),skin(3,i))}
   const r=(x0,x1,y0,y1)=>quad(b,[x0,ROOF,a],[x1,ROOF,a],[y1,ROOF,c],[y0,ROOF,c],i%3?'#b3b3a6':'#a7a89c'),wa=linerHalf(a,ROOF)+.06,wc=linerHalf(c,ROOF)+.06,S=STAIRS;
   if(a>=S.top-1e-4&&c<=S.bottom+1e-4){r(C-wa,S.x-S.half,C-wc,S.x-S.half);r(S.x+S.half,C+wa,S.x+S.half,C+wc)}else r(C-wa,C+wa,C-wc,C+wc)}
  const {x,half,top,bottom}=STAIRS;for(const s of [-1,1])quad(b,[x+s*half,ROOF,top],[x+s*half,ROOF,bottom],[x+s*half,.02,bottom],[x+s*half,.02,top],navy);for(const z of [top,bottom])quad(b,[x-half,ROOF,z],[x+half,ROOF,z],[x+half,.02,z],[x-half,.02,z],navy);
  for(const z of [LINER_FROM,LINER_TO])for(let j=0;j<rows;j++){const lo=yAt(j),hi=yAt(j+1),a=linerHalf(z,lo)+.06,c=linerHalf(z,Math.min(hi,-.001))+.06;quad(b,[C-a,lo,z],[C+a,lo,z],[C+c,hi,z],[C-c,hi,z],skin(j,j+3))}double(finish(b))}
 // ---- Stair: open treads on two blue strings.
 {const b=new Batch(),n=18,{x,top,bottom,half}=STAIRS,step=(bottom-top)/n;for(let i=0;i<n;i++){const z=top+step*(i+.5),y=stairAt(z).y;b.part('box',pick(floorTones,i+11),x,y-.09,z,half*2,.18,step+.12);b.part('box',brass,x,y-.03,z-step*.48,half*2,.09,.07)}
  for(const s of [-1,1]){const at=(z,h)=>[x+s*(half-.05),stairAt(z).y+h,z];b.bar(blue,at(top,-.35),at(bottom,-.2),.34);b.bar(white,at(top+3,2.1),at(bottom,2.1),.16);for(let i=0;i<=5;i++){const z=top+3+(bottom-top-3)*i/5;b.bar(white,at(z,0),at(z,2.1),.13)}}
  kit.wall(b,(me,eye)=>me.level==='hold'&&Math.abs(eye.x-x)<half+.7&&eye.z>top-.5&&eye.z<bottom+.6)}
 for(const m of MASTS){const b=new Batch();b.bar('#cfc4a8',[m.x,FLOOR,m.z],[m.x,ROOF,m.z],1.4);for(const y of [FLOOR+1.2,FLOOR+4.8])b.bar(blue,[m.x,y-.14,m.z],[m.x,y+.14,m.z],1.54);b.part('box',navy,m.x,FLOOR+.2,m.z,1.95,.4,1.95);mast(b.finish(),m.x,m.z,2.2)}
 for(let z=15.6;z<LINER_TO-1;z+=4.3){const b=new Batch(),open=z>STAIRS.top-.4&&z<STAIRS.bottom+.4;for(const s of [-1,1]){const at=(y,k)=>[C+s*(linerHalf(z,y)-k),y,z];b.bar(white,at(FLOOR,.14),at(-3.6,.13),.34);b.bar(white,at(-3.6,.13),at(ROOF-.1,.15),.34)}
  const w=linerHalf(z,ROOF)-.1,y=ROOF-.24;if(open){b.bar(navy,[C-w,y,z],[STAIRS.x-STAIRS.half-.2,y,z],.38);b.bar(navy,[STAIRS.x+STAIRS.half+.2,y,z],[C+w,y,z],.38)}else b.bar(navy,[C-w,y,z],[C+w,y,z],.38);finish(b,{kind:'beam',z})}
 // ---- Walls. The after one is panelled; the forward one is iron bars with an open gate: the custody berth.
 {const z=bulkheads[0],b=new Batch(),w=linerHalf(z,-3.4)-.05,h=ROOF-FLOOR,m=(FLOOR+ROOF)/2;for(const s of [-1,1]){for(let x=passage+.3,i=0;x<w;x+=.6,i++){b.part('box',pick(skinTones,i+z),C+s*x,m+.5,z,.56,h-1,.26);b.part('box',navy,C+s*x,FLOOR+.5,z,.6,1,.28)}b.part('box',navy,C+s*passage,m,z,.36,h,.5)}b.part('box',navy,C,ROOF-.32,z,passage*2+.36,.44,.5);b.part('box',brass,C,ROOF-.58,z,passage*2,.08,.54);finish(b,{kind:'bulkhead',z})}
 {const z=bulkheads[1],b=new Batch(),w=linerHalf(z,ROOF)-.1;for(const s of [-1,1]){for(let x=passage;x<w;x+=.44)b.bar(iron,[C+s*x,FLOOR,z],[C+s*x,ROOF,z],.13);for(const y of [FLOOR+.3,FLOOR+2.4,FLOOR+4.6])b.bar(iron,[C+s*passage,y,z],[C+s*(linerHalf(z,y)-.05),y,z],.18);b.bar(navy,[C+s*passage,FLOOR,z],[C+s*passage,ROOF,z],.34)}b.bar(iron,[C-passage,ROOF-.5,z],[C+passage,ROOF-.5,z],.2);
  // The gate stands open against the hull; its key hangs beside it.
  for(let i=0;i<6;i++){const q=z+.2+i*.42;b.bar(iron,[C+passage+.1,FLOOR+.2,q],[C+passage+.1,ROOF-.7,q],.12)}for(const y of [FLOOR+.3,FLOOR+2.6,ROOF-.8])b.bar(iron,[C+passage+.1,y,z+.1],[C+passage+.1,y,z+2.4],.15);b.part('ball',brass,C-passage-.02,FLOOR+3.3,z-.22,.34,.34,.06);b.bar(brass,[C-passage-.02,FLOOR+3.15,z-.22],[C-passage-.02,FLOOR+2.7,z-.22],.08);finish(b,{kind:'bulkhead',z})}
 const side=(s,z,h)=>C+s*(linerHalf(z,h)-.14),y=FLOOR;
 // ---- Watch quarters: three hammocks slung high and tight, coats on pegs, the duty board and a clock over the desk.
 {const b=new Batch();for(const s of [-1,1])for(let i=0;i<2;i++){const z=17.1+i*2.5,x=side(s,z,-1.6)-s*.42;b.bar(pick(['#e6dfc9','#d7dcd7','#cfc6ad'],i*2+s),[x,-1.55,z-.95],[x,-1.55,z+.95],.62);for(const e of [-.55,0,.55])b.bar(blue,[x,-1.55,z+e-.04],[x,-1.55,z+e+.04],.68);for(const e of [-1,1])b.bar(rope,[x,-1.55,z+e*.9],[x,ROOF-.1,z+e*1.15],.07)}
  for(let i=0;i<4;i++){const z=16.4+i*1.25,x=side(-1,z,-3)+.1;b.part('ball',brass,x+.05,-2.6,z,.14,.14,.14);if(i===2)continue;b.part('box',navy,x+.2,-3.5,z,.3,1.6,.85);b.part('box',white,x+.36,-3.1,z,.05,.6,.16);b.part('ball',brass,x+.38,-3.55,z,.05,.1,.1);b.part('ball',brass,x+.38,-3.85,z,.05,.1,.1)}
  for(let i=0;i<4;i++){const z=16.4+i*1.25,x=side(1,z,y+.6)-.45;b.part('box',oak,x,y+.55,z,.95,1.05,1.05);b.part('box',navy,x,y+1.1,z,1,.1,1.1);b.part('box',brass,x-.49,y+.7,z,.04,.24,.2)}
  const e=LINER_FROM+.12;b.part('box',navy,C-1.3,-2.5,e,2.2,1.9,.1);b.part('box',white,C-1.3,-2.5,e+.06,2,1.7,.05);for(let i=0;i<5;i++)for(let j=0;j<3;j++)b.part('box',(i+j)%3?navy:red,C-2.05+j*.75,-1.95-i*.28,e+.1,.5,.09,.03);b.part('cylinder',brass,C+1.3,-2.3,e+.05,1.05,1.05,.01);
  b.part('ball',brass,C+1.3,-2.3,e+.05,1.15,1.15,.16);b.part('ball',white,C+1.3,-2.3,e+.1,.95,.95,.14);b.bar(deep,[C+1.3,-2.3,e+.2],[C+1.3,-1.98,e+.2],.05);b.bar(deep,[C+1.3,-2.3,e+.2],[C+1.52,-2.42,e+.2],.05);
  const f=fixtures.find(f=>f.kind==='shipdesk');b.part('box',white,f.x-.3,y+2.06,f.z,.8,.05,.6);b.part('box',red,f.x+.55,y+2.12,f.z-.1,.42,.16,.56);b.part('cylinder',deep,f.x+.1,y+2.14,f.z-.4,.2,.2,.2);finish(b)}
 // ---- Armoury: cutlasses in ranks, muskets behind a bar, round shields; across from them seized goods, each with its white tag.
 {const b=new Batch();for(let i=0;i<9;i++){const z=25+i*.72,x=side(-1,z,-3.4)+.18;b.bar('#cfd9de',[x,-2.2,z],[x,-4.5,z],.12);b.part('ball',brass,x+.04,-2.05,z,.24,.2,.3);b.bar(navy,[x,-2,z],[x,-1.65,z],.1)}for(const h of [-2.5,-4.3])b.part('box',navy,side(-1,28,-3.4)+.2,h,27.9,.26,.16,6.9);
  for(let i=0;i<4;i++){const z=32.9+i*1.55,x=side(-1,z,-3)+.1;b.part('ball',navy,x,-3,z,.24,1.36,1.36);b.part('ball',white,x+.06,-3,z,.22,1.02,1.02);b.part('ball',blue,x+.11,-3,z,.2,.6,.6);b.part('ball',brass,x+.17,-3,z,.18,.28,.28)}
  for(let i=0;i<7;i++){const z=25.2+i*.62,x=side(1,z,-4.4)-.3;b.bar('#6d4c34',[x,y+.15,z],[x+.25,y+1.9,z],.17);b.bar(iron,[x+.25,y+1.9,z],[x+.42,y+4.1,z],.1)}b.part('box',navy,side(1,27,-4)-.2,y+2.5,27.1,.2,.2,4.8);b.part('box',navy,side(1,27,y+.3)-.5,y+.1,27.1,.9,.2,4.8);
  // Seized goods: a shelf of odd things under a cord, nothing of it theirs, all of it written down.
  for(const h of [y+2.6,y+4.1]){b.part('box',oak,side(1,35,h)-.42,h,35.2,.85,.1,7.2);b.bar(rope,[side(1,32,h)-.86,h+.7,31.7],[side(1,38,h)-.86,h+.7,38.7],.05)}
  for(let i=0;i<14;i++){const h=i<7?y+2.65:y+4.15,z=32+(i%7)*1.02,x=side(1,z,h)-.45,k=(i*5+2)%7,c=['#b9502f','#d2a53c','#5c8a63','#7c5a93','#c77c3c','#3e7f92','#a53f55'][k];if(k<2){b.part('cylinder',c,x,h+.3,z,.4,.6,.4);b.part('cylinder',dark,x,h+.66,z,.16,.14,.16)}else if(k<4)b.part('ball',c,x,h+.3,z,.56,.56,.56);else if(k<6){b.part('box',c,x,h+.26,z,.5,.5,.64);b.part('box',brass,x-.26,h+.26,z,.03,.16,.16)}else{b.part('cone',c,x,h+.38,z,.44,.76,.44)}b.part('box',white,x-.4,h+.02,z,.04,.26,.3)}
  for(const f of fixtures.filter(f=>f.kind==='crate')){b.part('box',white,f.x+f.w/2+.05,y+f.h*.6,f.z,.05,.5,.8);b.part('ball',red,f.x+f.w/2+.08,y+f.h*.35,f.z,.05,.26,.26)}
  b.part('box',navy,C,y+.02,40,6.4,.03,.18);b.part('box',navy,C-3.1,y+.02,31,.18,.03,15);b.part('box',navy,C+3.1,y+.02,31,.18,.03,15);
  kit.wall(b,(me,eye)=>me.level==='hold'&&Math.abs(eye.x-C)>4.6&&eye.z>23.5&&eye.z<40&&Math.sign(eye.x-C)!==Math.sign(me.x-C+.01))}
 // ---- Custody berth: clean, bare, a blanket folded square, a slate, tally marks somebody did not wipe off, a small grated light.
 {const b=new Batch(),e=LINER_TO-.1;b.part('box','#bfe0ea',C,-2.3,e,1.5,.9,.06);for(let i=0;i<5;i++)b.bar(iron,[C-.7+i*.35,-2.8,e-.1],[C-.7+i*.35,-1.8,e-.1],.09);b.part('box',navy,C,-1.82,e-.05,1.7,.12,.14);b.part('box',navy,C,-2.78,e-.05,1.7,.12,.14);
  for(let i=0;i<9;i++){const z=48.1+i*.22+Math.floor(i/5)*.2,x=side(-1,z,-3)+.06;if(i%5===4)b.bar(deep,[x,-3.35,z-.8],[x,-2.75,z-.05],.05);else b.bar(deep,[x,-3.3,z],[x,-2.8,z],.05)}
  b.part('box',blue,C+1.5,y+1.72,51.9,.9,.3,1.1);b.part('box',white,C+1.5,y+1.9,51.9,.92,.06,1.12);{const x=side(1,48.6,y+.5)-.5;b.part('cylinder',oak,x,y+.4,48.6,.72,.8,.72);b.part('cylinder',iron,x,y+.62,48.6,.76,.1,.76)}finish(b)}
 for(const f of fixtures){if(f.kind==='mastfoot')continue;const q=buildProp(f.kind,f.tint).group;q.position.set(f.x,FLOOR,f.z);if(f.kind==='shipbunk'){q.rotation.y=Math.PI/2;q.scale.set(.85,1,.82)}group.add(q)}
 for(const [x,z] of [[C+2.2,17.2],[C-2.4,24.3],[C-3.4,31.5],[C+3.4,37],[C+2.2,44.2],[C-1.8,49.6]]){const b=new Batch();b.bar(dark,[x,ROOF,z],[x,-1,z],.07);b.part('box',navy,x,-1.66,z,.44,.08,.44);b.part('box','#f6ecc6',x,-1.34,z,.34,.56,.34);b.part('box',brass,x,-1,z,.48,.12,.48);finish(b,{kind:'lantern',z})}
 for(const [x,z] of [[C,17.5],[C-2.5,28],[C+2.5,37],[C,48.5]])kit.lamp(x,-2.2,z,24);
 return {...kit,rigs:MASTS.map(m=>r=>mast(r,m.x,m.z))};
}
