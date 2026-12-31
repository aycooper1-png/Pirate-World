import {horns} from './outfitter.js';
import {pelt} from './fauna.js';
import {griffinArt} from './play/griffin-art.js';
import {flyingFishSchool} from './play/flying-fish-art.js';
import {Group} from 'three';
const {sin,cos,PI,hypot,atan2}=Math;
const gold='#ffbd35',milk='#fff5cb',ink='#132039',surf='#83ffed',wine='#a52e46';
const wingsOf={dragon:[3,16,36,40,41,42,44,45,62,66,100,107],griffin:[8,9,10,18,34,35,52,72,73,98,113],unicorn:[0,15,17,31,32,39,75,77,92,95,110,114]};
export function legend(b){
 return Object.keys(wingsOf).find(k=>wingsOf[k].includes(b.id))
}
export const waters={mermaid:[22,68],whale:[7,19,24,26,32,61,70,99,114],shark:[4,13,49,56,84,104,107],serpent:[2,27,43,66,102],kraken:[16,36,78,97],isleback:[10,48,90,118]};
// Permanent habitats. An open-water buffer protects the longest tail
// and allows a boat to approach from either side.
export function habitats(islands,climate){
 const out=[];
 for(const [kind,ids] of Object.entries(waters))for(const id of ids){
  const b=islands[id];
  for(let i=0;i<100;i++){
   const a=(25+i*37)%100,[u,v]=b.points[a],r=hypot(u,v);
   const d=kind==='mermaid'?195:390;
   const x=b.x+u*(1+d/r),z=b.y+v*(1+d/r);
   if(climate(x,z).offshore<d*.81||out.some(p=>hypot(p.x-x,p.z-z)<900))continue;
   out.push({id,x,z,kind,size:kind==='mermaid'?1:.85+(id%6)*.095});break
  }
 }
 return out
}
function mesh(parent,B){
 const m=B.finish();m.castShadow=false;parent.add(m);return m
}
function oceanAnimal(Batch,kind,variant){
 const g=new Group(),B=new Batch(),ball=(c,...p)=>B.part('round',c,...p);
 const motion=[];
 if(kind==='mermaid'){
  const hair=variant===22?'#aa3860':'#342558',skin=variant===22?'#ecab85':'#88472e';
  const scales=variant===22?'#147f90':'#6357db';
  ball('#475875',0,-.45,0,4.2,2.8,3.3);
  ball(hair,0,5.44,-.62,1.49,1.96,1.14);
  for(let j=0;j<5;j++)ball(hair,1.12+j*.33,5.28-j*.66,-.53,.66,.94,.69);
  B.part('cliff',scales,0,3.67,0,1.05,3.4,.86);
  ball(skin,0,5.96,.21,1.19,1.26,1.09);
  ball(hair,0,6.8,.01,1.34,.82,1.18);
  B.part('cylinder',gold,0,6.63,0,1.28,.22,1.2);
  for(const s of [-1,1]){
   ball(ink,s*.44,5.97,1.21,.16,.232,.093);
   ball(milk,s*.42,6.07,1.28,.061,.061,.05);
   B.part('cone',gold,s*.73,7.2,.57,.21,1.13,.23);
   B.bar(scales,[s*.78,4.7,0],[s*1.43,3.42,.21],.31);
   B.bar(skin,[s*1.43,3.42,.21],[s*1.56,2,.74],.24);
   ball(surf,s*.99,5.54,.9,.13,.3,.13)
  }
  for(let j=-2;j<=2;j++)ball(gold,j*.35,4.21+.11*Math.abs(j),.84,.14,.14,.14);
  B.part('ball',surf,0,7.34,.84,.35,.79,.26);
  for(let j=0;j<7;j++)ball(j%2?scales:'#36bfc7',-.32*j,2.26-.22*j,.64+j*.68,1.21-j*.12,.81-j*.06,1.04);
  const fin=new Batch();
  for(const s of [-1,1])fin.tri([-.46,0,0],[s*2.21,1,2.25],[.53,0,.33],surf);
  const tail=mesh(g,fin);tail.position.set(-1.94,1,4.6);
  motion.push(t=>tail.rotation.x=sin(t*1.73)*.32);
  g.scale.setScalar(1.32)
 }else if(kind==='kraken'){
  ball('#78345c',0,3,0,11,15,10);
  for(const s of [-1,1]){
   ball(gold,s*4,7.7,8.64,2.35,2.57,1.33);
   ball(ink,s*4,7.7,9.81,.83,1.93,.61);
   ball(milk,s*4+.29,8.48,10.32,.34,.45,.18);
   for(let i=0;i<4;i++)ball('#fa926c',s*(1.4+i*.97),14-i*.49,6.76,.49,.77,.54);
   B.part('cone',wine,s*5,16,0,3,11,3)
  }
  for(let i=0;i<8;i++){
   const arm=new Batch(),a=i*PI/4;
   let p=[0,-4,0];
   for(let j=1;j<=10;j++){
    const q=[0,-4+j*2.6,10*sin(j*.33)];
    arm.bar(j%2?wine:'#882957',p,q,3.4-.3*j);
    arm.part('ball','#fa926c',0,q[1],q[2]-3.4+.3*j,1.45-.103*j,1.3-.08*j,.55);
    p=q
   }
   const m=mesh(g,arm);m.position.set(sin(a)*12,-2,cos(a)*12);
   motion.push(t=>m.rotation.set(.23*sin(.71*t+i),a,.32*cos(.88*t+i),'YXZ'))
  }
 }else if(kind==='serpent'){
  for(let i=0;i<20;i++){
   const segment=new Batch(),size=5.2-i*.19;
   segment.part('round','#186875',0,0,0,size,size,4.2);
   segment.part('ball',surf,0,.45,0,size*1.03,size*.8,1.13);
   segment.part('cone',gold,0,size+.9,0,size*.4,4,size*.35);
   const m=mesh(g,segment);
   motion.push(t=>m.position.set(4*sin(t+i*.5),13*Math.exp(-i*.3)+4.5*sin(t*1.4+i*.61),17-i*3.55))
  }
  ball('#146873',0,0,0,6.3,6.4,7.4);ball('#309994',0,-1,5,5.2,3.45,6);
  for(const s of [-1,1]){
   B.bar(milk,[s*3,3,-1],[s*6,11,-7],1.12);
   ball(gold,s*4.1,2.24,4.48,1.7,1.4,1.2);ball(ink,s*4.2,2.2,5.47,.56,1,.53);
   ball(milk,s*4.23,2.56,5.96,.26,.32,.19);
   B.bar(gold,[s*3,-1,9],[s*12,-3,14],.39);
   B.bar(gold,[s*12,-3,14],[s*16,0,11],.24);
   for(let j=0;j<5;j++)B.tri([s*4,2-j,3],[s*4,4-j,-3],[s*(11-j*.4),6-j*2,-5],j%2?surf:'#0897a5');
   for(let j=0;j<4;j++)B.part('cone',milk,s*4,-3,j*2,.81,3,.78)
  }
  motion.push(t=>g.children.at(-1).position.copy(g.children[0].position))
 }else if(kind==='isleback'){
  ball('#377268',0,0,0,25,10,32);
  ball('#326148',0,4,0,24,12,28);
  ball('#9abb49',0,11,0,18,6,21);
  ball('#478773',0,2,29,8,6,10);
  for(const s of [-1,1]){
   ball(gold,6*s,4,34,1.55,1.68,1.25);
   ball(ink,6.5*s,4,34.4,1.03,1.39,1.12);
   ball(milk,7*s,4.47,35.24,.42,.48,.37);
   for(let i=0;i<4;i++)ball('#91c87c',s*6.4,4.62,31-i*1.7,.62,.56,.92);
   for(let j=0;j<2;j++)ball('#52856c',s*23,0,16-34*j,15,2.34,7,s*.48)
  }
  for(let i=0;i<5;i++){
   const x=sin(i*3)*11,z=cos(i*1.4)*11,h=22+sin(i)*4;
   B.bar('#815034',[x,12,z],[x+2,h,z],.83);
   for(let j=0;j<8;j++)B.tri([x+2,h,z],[x+2+7*cos(j*.79),h-1,z+7*sin(j*.79)],[x+2+3*cos(j*.79+.5),h+2,z+3*sin(j*.79+.5)],j%2?'#5fba48':'#b2d946')
  }
 }else{
  const whale=kind==='whale',c=whale?'#315581':'#486780';
  ball(c,0,0,0,3.3,3,9.75);
  ball('#c5e1e3',0,-1.53,1.46,2.92,1.84,8.37);
  B.part('ball',c,0,0,-8,1.82,1.8,5.33);
  B.tri([0,2.28,1],[0,whale?3.24:7,-3],[0,1.62,-6],c);
  const fin=new Batch(),spray=new Batch();
  for(const s of [-1,1]){
   B.tri([s*2,0,3],[s*(whale?9:6),-.95,-4],[s*2,-1,-3],c);
   ball(whale?surf:gold,2.27*s,.23,6.39,.49,.55,.55);
   ball(ink,2.4*s,.26,6.47,.41,.45,.46);
   ball(milk,2.66*s,.43,6.73,.115,.14,.13);
   if(whale)for(let i=0;i<7;i++){
    const z=4-i*1.48,y=1.22+.42*sin(i*1.35),x=3.3*Math.sqrt(1-(z/9.75)**2-(y/3)**2);
    B.part('ball','#9fdcde',s*x,y,z,.14,.24,.46)
   }
   fin.tri([0,0,1],whale?[s*6,0,-3]:[0,s*5,-3],[0,0,-2],c);
   if(!whale)for(let j=0;j<3;j++)B.bar(ink,[s*3.09,.77,j*.6+1],[s*3,-.76,j*.6+1.3],.095);
   if(whale)for(let j=0;j<11;j++)spray.part('ball','#c1faff',s*.025*j*j,1.3*j-.087*j*j,sin(j)*.49,.19+j*.026,.53,.22+j*.04)
  }
  const tail=mesh(g,fin);tail.position.z=-12;
  motion.push(t=>{if(whale)tail.rotation.x=.5*sin(t);else tail.rotation.y=.74*sin(t*2.53)});
  if(whale){
   const jet=mesh(g,spray);jet.position.set(0,2.55,3);
   motion.push(t=>jet.scale.setScalar(Math.max(.001,1.74*sin(t*.79)-.72)));
   g.scale.setScalar(2.17)
  }
 }
 mesh(g,B);g.userData.tick=t=>{for(const step of motion)step(t)};
 return g
}
function mount(Batch,kind){
 const g=new Group(),B=new Batch(),dragon=kind==='dragon',pony=kind==='unicorn';
 const coat=dragon?'#a53243':'#fff6dd',mane=pony?'#ab76e1':dragon?gold:milk;
 const ball=(c,...p)=>B.part('round',c,...p);
 const bib=dragon?'#f89943':'#ffe0da';
 pelt(B,'z',[[0,0,-3.29,.02,.04],[0,.06,-2.95,.94,1.01],[0,.11,-2.25,1.32,1.58],
  [0,.07,-1.54,1.24,1.45],[0,.02,-.85,1.13,1.36],[0,-.05,.15,1.37,1.57],
  [0,.06,1.13,1.45,1.66],[0,.16,1.96,1.28,1.54],[0,.22,2.52,.84,1.08],[0,.22,2.94,.04,.03]
 ],14,coat,bib);
 pelt(B,'y',[[0,-.38,1.73,1.08,1],[0,.64,1.9,1.14,1.23],[0,1.28,2.03,.98,1.13],[0,2,2.34,.81,.93],[0,2.86,2.73,.76,.8],[0,3.41,3.02,.58,.49]],12,coat);
 pelt(B,'z',[[0,2.83,1.86,.03,.03],[0,2.9,2.27,.93,.93],[0,2.91,2.97,1.14,1.19],
  [0,2.91,3.48,1.13,1.18],[0,2.76,3.96,.974,1.04],[0,2.54,4.47,.79,.76],
  [0,2.28,4.93,.78,.66,pony?'#f7d5cc':coat],[0,2.25,5.31,.62,.5,pony?'#efb7bd':coat],[0,2.25,5.47,.05,.03,pony?'#efb7bd':coat]
 ],14,coat);
 if(pony){
  const horn=[];
  for(let i=0;i<=24;i++){
   const q=.36*(1-i/24)*(i%4===1?.79:1);
   horn.push([0,3.84+i*.12,3.74+i*.031,q,q,i%4===1?milk:i%4===2?'#e68532':gold])
  }
  pelt(B,'y',horn,8,gold);
  // Long curved locks grow from the poll and sweep down past the shoulder.
  for(const side of [-1,1])for(let i=0;i<6;i++){
   const a=3.88-i*.44,z=2.5-i*.364,w=side*(.66-.035*i);
   pelt(B,'z',[[0,a-.23,z+.43,.45,.38],[w,a,z,.54,.51],[w*1.36,a-.15,z-.55,.51,.45],
    [w*1.25,a-.57,z-1.05,.42,.34],[w*.91,a-1.06,z-1.33,.26,.26],[w*.89,a-1.4,z-1.97,.012,.012]
   ],7,['#9561d1','#c882ea','#5bc3f3'][i%3],'#6451b1')
  }
 }
 // Layered locks, vanes and neck spines run behind the crest of the head.
 if(!pony)for(let j=0;j<6;j++){
  const y=3.88-j*.58,z=2.56-j*.39;
  const hue=pony?['#9f6eff','#44b9ed','#f692bb'][j%3]:dragon?gold:milk;
  for(const s of [-1,1]){
   const root=[0,y,z],ridge=[s*.9,y-.42,z-.12],tip=[s*(dragon?.15:.83),y+(dragon?.95:-.78),z-(dragon?1.37:1.83)];
   B.tri(root,ridge,tip,hue);
   B.tri(ridge,tip,[s*.57,y-1,z+.13],pony?'#7249bd':dragon?'#d84a2b':'#efa951')
  }
 }
 const joints=[];
 for(let s of [-1,1]){
  ball(ink,s*.95,3.1,3.83,.26,.37,.29);
  ball(pony?'#2094be':gold,s*1.03,3.04,3.93,.194,.272,.211);
  ball(ink,s*1.07,3.12,3.98,.141,.213,.17);
  ball('#ffffff',s*1.137,3.22,4.103,.079,.093,.073);
  B.tri([s*.67,3.39,4.28],[s*1.21,3.41,3.61],[s*1.36,dragon?3.88:3.59,3.4],ink);
  ball(ink,s*.43,2.49,5.34,.092,.089,.115);
  for(let j=0;j<3;j++)B.part('ball',dragon?gold:surf,s*1.097,2.66+.096*j,3.38-.24*j,.073,.087,.105)
  if(dragon){
   horns(B,s,0,0,true,milk,gold);
   for(let i=0;i<4;i++)B.tri([s*.93,3-i*.36,2.94],[s*.83,3.56-i*.36,2.16],[s*2.43,3.94-i*.69,1.48],i%2?gold:'#e55736')
  }
  pelt(B,'y',[[s*.67,3.49,2.64,.4,.45],[s*.72,4,2.68,.39,.29],[s*.88,4.64,2.61,.22,.21],[s*.99,4.98,2.58,.01,.01]],8,dragon?milk:coat);
  B.tri([s*.56,3.94,2.98],[s*.94,3.93,2.97],[s*.942,4.78,2.75],dragon?ink:'#ef9a90');
  for(let j=0;j<2;j++){
   const L=new Batch();
   const hoof=dragon?ink:gold;
   pelt(L,'y',[[0,.88,0,.29,.39],[0,.27,0,.58,.83],[0,-.49,j?-.13:.21,.51,.68],
    [0,-1.16,j?-.11:.33,.396,.44],[0,-1.7,j?.09:-.24,.289,.36],[0,-1.91,j?.071:-.28,.32,.347],
    [0,-2.56,-.05,.222,.229],[0,-2.78,-.03,.294,.26,mane],[0,-2.94,.048,.33,.33,bib],
    [0,-3.1,.16,.392,.43,hoof],[0,-3.37,.24,.44,.57,hoof],[0,-3.38,.23,.02,.02,hoof]],9,coat);
   const leg=mesh(g,L);leg.position.set(s*.84,-.4,j?1.94:-1.96);
   joints.push(t=>leg.rotation.x=pony?s*(j?1:-1)*.36*sin(t*3):.91+.12*sin(t*2+j))
  }
  if(!pony){
   const wing=new Batch();
   for(let i=0;i<9;i++){
    const tip=j=>[s*(4+7*sin(j*.26)),1.52*sin(j*.48),3-j*.95];
    const root=j=>[0,0,1.6-.42*j];
    const a=tip(i),b=tip(i+1);
    wing.tri(root(i),a,root(i+1),coat);
    wing.tri(root(i+1),a,b,dragon?'#da5242':'#90432c');
    wing.tri(a,[a[0]+s*1.22,a[1]-.15,a[2]-1.17],b,gold);
    wing.tri(root(i),[a[0]*.72,a[1]*.72+.04,a[2]*.72],root(i+1),'#ee6d35');
    if(i%2===0)wing.bar(dragon?ink:gold,root(i),a,.094)
   }
   const w=mesh(g,wing);w.position.y=.84;
   joints.push(t=>w.rotation.z=s*(.22+.6*sin(t*(dragon?1.8:2.7))))
  }
 }
 const tail=new Batch();
 if(pony)for(let j=-1;j<=1;j++){
  const x=.41*j;
  pelt(tail,'y',[[0,.78,0,.36,.43],[x,.57,-.63,.44,.49],[1.4*x,.15,-1.04,.46,.56],
   [1.56*x,-.74,-1.37,.46,.6],[1.45*x,-1.6,-1.41,.43,.56],[x,-2.18,-1.71,.36,.514],
   [x,-2.55,-2.22,.26,.33],[1.5*x,-2.43,-2.91,.01,.01]],9,['#5bc3f3','#9661d9','#f18fc4'][j+1])
 }else for(let j=0;j<(dragon?12:6);j++){
  const w=.85-j*(dragon?.052:.09);
  tail.part('ball',pony?['#9f6eff','#44b9ed','#f692bb'][j%3]:coat,0,pony?-j*.51:.19*j,-j*(pony?.27:.78),w,w,.98);
  if(dragon)tail.part('cone',gold,0,.19*j+w,-j*.78,.47,1.42,.47)
 }
 const flowing=mesh(g,tail);flowing.position.z=-2.46;
 mesh(g,B);
 g.userData.tick=t=>{flowing.rotation.y=.36*sin(t*1.86);for(const move of joints)move(t)};
 return g
}

// One crossing flock changes size and direction between flyovers.
export const legendArt=(Batch,kind,variant=0)=>kind==='griffin'?griffinArt(Batch):kind in wingsOf?mount(Batch,kind):oceanAnimal(Batch,kind,variant);
function flyover(scene,Batch){
 const birds=[];
 for(let i=0;i<14;i++){
  const g=new Group();
  for(const s of [-1,1]){
   const wing=new Batch();
   wing.tri([0,0,.41],[s*1.39,.16,.22],[0,0,-.63],i%3?ink:milk);
   wing.tri([0,0,-.63],[s*1.39,.16,.22],[s*2.2,0,-.6],ink);
   mesh(g,wing)
  }
  scene.add(g);birds.push(g)
 }
 const seed=Math.random()*113;
 return (t,x,y,z)=>{
  const cycle=(t+seed)/34,k=Math.floor(cycle),phase=cycle-k;
  const heading=sin(k*517+seed)*PI,dx=cos(heading),dz=sin(heading);
  const count=7+Math.floor(8*(.5+.499*sin(k*183+seed)));
  for(const [i,g] of birds.entries()){
   g.visible=i<count&&phase<.39;
   if(!g.visible)continue;
   const u=(phase-.19)*1570-6*i,v=(i%2?1:-1)*(3+i*3)+sin(k+seed)*60;
   g.position.set(x+dx*u-dz*v,y+36+sin(i*4.2)*6+1.37*sin(t+i),z+dz*u+dx*v);
   g.rotation.y=atan2(dx,dz);
   g.children[0].rotation.z=.66*sin(t*10+i);g.children[1].rotation.z=-g.children[0].rotation.z
  }
 }
}
// dressed(animal,name): its body from Blender; it is told when the animal is on show and when it isn't.
export function bestiary(scene,Batch,elevation,islands,climate,wave,dressed){
 const fixed=habitats(islands,climate),fly=flyover(scene,Batch);
 const school=flyingFishSchool(scene,Batch,wave);
 const models=new Map();
 function show(kind,variant=0){
  const key=kind==='mermaid'?kind+variant:kind;
  if(!models.has(key)){
   const g=legendArt(Batch,kind,variant);if(dressed)g.userData.wear=dressed(g,'l-'+(kind==='mermaid'?key:kind));
   scene.add(g);models.set(key,g)
  }
  const g=models.get(key);g.visible=true;g.userData.wear?.(true);return g
 }
 let cell,visitor;
 function nearby(x,z){
  const i=Math.floor(x/1500),j=Math.floor(z/1500),h=Math.imul(i,73856093)^Math.imul(j,19349663);
  if(h!==cell){
   cell=h;visitor=null;
   const roll=Math.abs(Math.sin(h*.0001)*12345)%1;
   const X=i*1500+750,Z=j*1500+750;
   if(roll<.36&&climate(X,Z).offshore>480&&!fixed.some(o=>hypot(X-o.x,Z-o.z)<1100)){
    const kind=roll<.16?'shark':roll<.26?'whale':roll<.3?'kraken':roll<.34?'serpent':'isleback';
    visitor={kind,x:X,z:Z,size:.72+(Math.abs(h)%10)*.074}
   }
  }
  return fixed.find(o=>hypot(o.x-x,o.z-z)<580)||visitor
 }
 function update(...a){animals(...a);for(const g of models.values())if(!g.visible)g.userData.wear?.(false)}
 function animals(t,b,x,y,z){
  fly(t,x,y,z);
  school.update(t,!b&&climate(x,z).offshore>130,x,z);
  for(const g of models.values())g.visible=false;
  if(b?.culture){
   const kind=legend(b);
   if(!kind)return;
   const s=b.sites.find(p=>p.kind==='town'&&hypot(p.x+b.x-x,p.z+b.y-z)<252);
   if(!s)return;
   const g=show(kind),pony=kind==='unicorn',dragon=kind==='dragon';
   const a=t*(pony?.39:dragon?.18:.26)+(pony?-.71:b.id*.07);
   const rx=pony?3.2:dragon?64:52,rz=pony?9:38;
   const X=s.x+rx*sin(a),Z=s.z+(pony?20:-22)+rz*cos(a);
   const k=pony?1.04:dragon?2.37:1.74;
   g.scale.setScalar(k);
   const dive=kind==='griffin'?Math.max(0,1-Math.abs(((a%(2*PI)+2*PI)%(2*PI))-PI)/.30):0;
   g.position.set(b.x+X,elevation(b,X,Z)+(pony?3.87:dragon?58+6*sin(a*2):49+4*sin(a*2)-11*dive),b.y+Z);
   g.rotation.set(0,atan2(rx*cos(a),-rz*sin(a)),pony?0:-.2,'YXZ');
   g.userData.tick(t,.5*dive);return
  }
  if(b)return;
  const o=nearby(x,z);
  if(!o)return;
  const d=hypot(o.x-x,o.z-z);
  if(d>560)return;
  const {kind,size}=o,g=show(kind,o.id);
  const a=t*(kind==='shark'?.34:.13);
  if(kind==='mermaid'){
   g.position.set(o.x,.19*sin(t*1.72),o.z);
   g.rotation.y=.25*sin(t*.71)
  }else{
   const travel=kind==='shark'||kind==='whale'||kind==='serpent';
   g.scale.setScalar(size*(kind==='whale'?2.17:1));
   const u=travel?31*sin(a):0,v=travel?12*cos(a):0;
   g.position.set(o.x+u,(kind==='shark'?-1.45:0)+size*.92*sin(t*1.14)-Math.max(0,d-410)*.35,o.z+v);
   g.rotation.y=travel?atan2(31*cos(a),-12*sin(a)):.29*sin(t*.44)
  }
  g.userData.tick(t)
 }
 update.sites=fixed;update.beasts=()=>[...models.values()];
 return update
}
