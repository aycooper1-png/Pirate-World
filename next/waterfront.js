import {folkMove} from './folk-moves.js';
import {outfit as seaOutfit} from './real-cast/players.js';
import {outfit} from './painted-cast/players.js';
import {townBoot} from './outfitter.js';
import {illuminate} from './starlight.js';
import {alienResident} from './envoys.js';
import {Group,Float32BufferAttribute} from 'three';
import {colors} from './heritage.js';
import {isAcademy,verdict} from './academy.js';
import {realm} from './realms.js';
const {cos,sin,PI,hypot}=Math;
const timber='#67412e',cream='#fff0bd',brass='#efb64d',ink='#292336';
const fruit=['#f04b31','#ffba25','#92bf43','#9e5585'];
// Fish in the snow, chillies by the volcano, mussels in the rain, dates in the dust.
const wares={snow:['#b4cbd6','#8fa9b8','#e2a48e','#f0ead8'],ember:['#d8331f','#8f2320','#f08a24','#4d3a36'],rain:['#3d4c70','#e8e2d4','#5b7a4a','#e39a6a'],squall:['#3d4c70','#e8e2d4','#c96a4a','#6f8f94'],mist:['#6b5a86','#d7d2c2','#7f9a5a','#3d4c70'],dust:['#8a4a24','#e8b04a','#c9702e','#f3e2b2'],aurora:['#6fd8c0','#a68be8','#e6eef2','#6f9fd8']};
const cloth=['#b83443','#277995','#208572','#eb8b2c','#6c4c96'];
function quad(B,a,b,c,d,paint){
 B.tri(a,b,c,paint);B.tri(a,c,d,paint)
}
// Each climate sells things with a shape of their own, so that you can tell a fish from a chilli from the street.
function ware(part,weather,c,n,u,h,v,i){
 if(weather==='snow'){// Fish, laid side by side, tails out; the pale crate holds wax candles.
  if(n===3){part('cylinder',c,u,h+.25,v,.2,1,.2);return true}
  const w=v+(i-2)*.12;part('ball',c,u,h,w,.95,.3,.24);part('cone',c,u+.85,h,w,.3,.5,.12);return true}
 if(weather==='ember'){if(n<2){part('cone',c,u,h+.25,v,.17,1.15,.17);return true}if(n===3){part('cylinder',c,u,h+.1,v,.36,.62,.36);part('cylinder','#f08a24',u,h+.45,v,.3,.12,.3);return true}return false}
 if(weather==='rain'||weather==='squall'||weather==='mist'){if(n===0||n===3){part('ball',c,u,h-.08,v,.5,.17,.3);return true}if(n===1){part('cylinder',c,u,h,v,.42,.42,.42);return true}return false}
 if(weather==='dust'){if(n!==0){if(i<4)return true;part('cone',c,-1,h+.02,v,1.05,1.35,1.05);return true}return false}
 if(weather==='aurora'){part('box',c,u,h+.2,v,.26,.95-.3*(i%2),.26);return true}
 return false
}
// And one thing that is big enough to be read from the end of the street, at both ends of the counter.
function showpiece(part,B,pt,weather,wood){
 for(const e of [-1,1]){const u=-2.7,v=e*3.6,hang=(h,len)=>B.bar(wood,pt(u,h+len,v),pt(u,h,v),.05);
  if(weather==='snow'){hang(4.4,1.2);part('ball','#c3d6de',u,3.2,v,.38,1.5,.85);part('cone','#8fb0c0',u,1.55,v,.2,.9,1.05);part('ball','#22303a',u-.3,4,v+.2,.12,.12,.12);part('ball','#e2a48e',u,3.1,v+e*.95,.3,1.15,.6)}
  else if(weather==='ember'){hang(5,.6);for(let i=0;i<9;i++)part('cone',i%3?'#e23a22':'#ff7a2a',u+.42*sin(i*2.4),4.7-i*.32,v+.42*cos(i*2.4),.2,1.05,.2)}
  else if(weather==='rain'||weather==='squall'||weather==='mist'){hang(4.6,1);for(let i=0;i<6;i++)part('ball',i%2?'#2f3f66':'#e9e2d2',u+.4*sin(i*2.4),4.3-i*.42,v+.45*cos(i*2.4),.62,.34,.5)}
  else if(weather==='dust'){part('cylinder',wood,u-.2,.5,v,1.15,1,1.15);part('cone',e>0?'#e0822e':'#c23f2a',u-.2,1.9,v,1.1,2,1.1)}
  else if(weather==='aurora'){for(let i=0;i<5;i++)part('box',['#7ff0d0','#b79bff','#e8f4ff'][i%3],u-.1+.42*sin(i*2.5),1.1+.35*(i%3),v+.45*cos(i*2.5),.42,2.2+.7*(i%3),.42)}
 }
}
// Shop fronts stay outside the central avenue and the cross street.
export function market(B,b,x,z,at,camp){
 const [,wood,tile,accent]=colors(b),zone=realm(b,x,z);
 const bulb=zone.glow.clone().multiplyScalar(1.55);
 for(const side of [-1,1])for(const end of [-1,1]){
  const X=x+side*10.7,Z=z+end*13.6,Y=at(X,Z);
  if(roadDistance(b,X,Z)<6||coastDistance(b,X,Z)<18)continue;
  const pt=(u,y,v)=>[X+side*u,Y+y,Z+v];
  const part=(type,c,u,h,v,...size)=>B.part(type,c,...pt(u,h,v),...size);
  const box=(c,...p)=>part('box',c,...p);
  if(b.alien){
   // Exchange benches, vent displays and cargo cells share the local palette.
   part('cylinder',wood,0,1,0,2.2,2.8,2.2);
   part('cylinder',accent,0,2.45,0,2.45,.32,2.45);
   for(let i=-1;i<=1;i++){
    const h=i?3.4:4.25;
    part(b.alien==='rem'?'box':b.alien==='myco'?'round':'ball',i?tile:bulb,0,h,i*1.45,.78,i?.7:1.44,.78)
   }
   B.blocks.push([X,Z,2.45]);continue
  }
  const seed=(b.id+3*side+end+8)%5;
  const dye=side===end?accent:cloth[seed];
  if(camp&&side!==end){
   for(const i of [-1,1]){
    part('cliff',wood,0,1,i*1.34,1,2.5,1);
    for(const h of [.35,1.73])part('cylinder',ink,0,h,i*1.34,1.02,.19,1.02)
   }
   B.blocks.push([X,Z,2.45]);continue
  }
  for(const j of [-1,1]){
   B.bar(wood,pt(-2,0,j*3.6),pt(-2,5.8,j*3.6),.15);
   B.bar(wood,pt(2,0,j*3.6),pt(2,7.3,j*3.6),.17);
   B.bar(timber,pt(-2,5.8,j*3.6),pt(2,7.3,j*3.6),.15)
  }
  for(let i=0;i<8;i++){
   const a=i-4,c=i%2?cream:dye;
   const A=pt(-2.4,5.7,a),D=pt(-2.4,5.7,a+1),U=pt(2.45,7.51,a),V=pt(2.45,7.51,a+1);
   // exactly the existing cloth geometry, not the counter or floor
   const clothTri=B.awningTri?B.awningTri.bind(B):B.tri.bind(B);
   clothTri(A,U,V,c);clothTri(A,V,D,c);clothTri(A,D,pt(-2.4,5,a+.5),c)
  }
  box(wood,-.9,.92,0,2.3,2,7);
  for(const h of [.32,1.91])box(brass,-2.11,h,0,.15,.12,7.1);
  for(let j=-1;j<=1;j++){
   box('#b07642',-1,2.1,j*2.23,2,.42,2.11);
   const goods=(wares[b.weather]||fruit)[(seed+j+1)%4];
   for(let i=0;i<5;i++){const u=-1+.49*cos(i*1.57),h=i===4?2.99:2.53,v=j*2.23+.5*sin(i*1.57);if(!ware(part,b.weather,goods,(seed+j+1)%4,u,h,v,i))part('ball',goods,u,h,v,.41,.39,.4)}
  }
  part('ball',bulb,-2.15,4.68,3.61,.52,.77,.52);
  part('roof',tile,-2.15,5.36,3.61,.77,.64,.77);
  showpiece(part,B,pt,b.weather,wood);
  B.blocks.push([X,Z,3.97])
 }
 // Street gardens and paired lanterns at the ends of the display rows.
 for(const s of [-1,1])for(const d of [-1,1]){
  const X=x+s*11.5,Z=z+d*47,Y=at(X,Z);
  if(roadDistance(b,X,Z)<7||coastDistance(b,X,Z)<15)continue;
  B.part('cliff',wood,X,Y+1,Z,1.8,2.4,1.8);
  B.part('cylinder',brass,X,Y+2,Z,1.61,.15,1.61);
  if(!camp){
   B.bar(wood,[X,Y+1,Z],[X,Y+9,Z],.21);
   B.part('round',bulb,X,Y+9,Z,.81,1.3,.81);
   B.part('roof',tile,X,Y+10.4,Z,1.41,1,1.41)
  }
  for(let i=0;i<9;i++){
   const a=i*2.4,u=X+cos(a)*1.38,v=Z+sin(a)*1.38;
   B.part('ball',b.cold?'#84a9a9':'#477333',u,Y+2.4,v,.89,.78,.89);
   B.part('ball',i%2?cream:fruit[b.id%4],u,Y+3.15,v,.47,.5,.46)
  }
  B.blocks.push([X,Z,2.06])
 }
}

// The fishing fleet is scenery. Test the whole berth against the coastline.
export function berth(B,b,s,dir){
 const X=s.x+dir*14,Z=s.shore+s.sign*(dir===1?49:25);
 for(const u of [-5,0,5])for(const v of [-11,0,11])
  if(coastDistance(b,X+u,Z+v)>-4)return false;
 const paint=cloth[(b.id+dir+1)%5],p=(x,y,z)=>[x+X,y,z+Z];
 const ribs=[[-10,.1,3.5],[-6,3.1,2.4],[2,3.65,2],[7,2.9,2.7],[9,.09,3.35]];
 for(let i=1;i<ribs.length;i++){
  const rib=(n,side,f)=>{const [z,w,y]=ribs[n];return p(w*side*(.73+.27*f),-1.3+f*(y+1.3),z)};
  for(const side of [-1,1]){
   for(let j=0;j<4;j++)quad(B,rib(i,side,j/4),rib(i-1,side,j/4),rib(i-1,side,(j+1)/4),rib(i,side,(j+1)/4),[timber,paint,cream,paint][j]);
   B.bar(brass,rib(i,side,1),rib(i-1,side,1),.14)
  }
  quad(B,rib(i,1,1),rib(i,-1,1),rib(i-1,-1,1),rib(i-1,1,1),'#bf8749')
 }
 B.bar(timber,p(0,1,0),p(0,19,0),.26);
 B.bar(timber,p(0,4,-8),p(0,4,7),.17);
 for(const side of [-1,1]){
  B.bar(ink,p(0,17,0),p(0,3.3,side*9),.069);
  for(let j=0;j<6;j++){
   const edge=(i,f)=>p(dir*sin(i*PI/6)*1.14,4+i*2.08,side*(.3+f*(6-i)));
   quad(B,edge(j,0),edge(j,1),edge(j+1,1),edge(j+1,0),j===3||side<0&&j===1?paint:cream)
  }
  B.bar(timber,p(0,2.8,side*7),p(-dir*7.2,2.5,side*8),.085)
 }
 B.tri(p(0,19,0),p(0,17,0),p(dir*3.9,18.2,1.8),paint);
 return true
}

// Population, skin palette and local architecture are independent.
const populations={
 plume:[10,39,73,112],grove:[15,46,47,92],gem:[32,78,79,114,115],moss:[76,77,93,94,96],
 centaur:[8,28,31,51,108,111],reef:[5,20,68,69,70,71,97,102,103,116,118],
 giant:[26,40,60,90],dwarf:[33,37,42,43,55,63,101],
 broad:[6,14,35,56,75,95],slender:[2,23,48,53,74,110],
 stride:[9,21,34,65,72,113],reach:[4,17,29,49,64,91,105]
};
const names={plume:'Cloudwings',grove:'Boughkin',gem:'Prismfolk',moss:'Caplings',centaur:'Centaurs',reef:'Reef folk',giant:'Giants',dwarf:'Dwarves',broad:'Broadfolk',slender:'Willowfolk',stride:'Longstriders',reach:'Longreach folk'};
export function population(b){
 return b.alien?b.culture:Object.keys(populations).find(k=>populations[k].includes(b.id))||'human'
}
export function peopleName(b){return b.alien?b.tradition:names[population(b)]||''}
const palettes=[
 ['#b56f48','#78452e','#f4bc85','#d69060','#62342a','#ffdbb5'],
 ['#462325','#6c3d30','#8e513d','#552c21','#744133','#43211b'],
 ['#ffe1c4','#fad2b8','#f0bba1','#ffe1ce','#efc3a7','#efb494'],
 ['#9993ff','#bd9ae7','#8371cf','#ffadc8','#aa93d3','#c3baff'],
 ['#6dd9be','#53b3ce','#238d99','#aba4e9','#6cd3e8','#459aab']
];
// Cut, trim and occupation are chosen once when entering a neighborhood.
// District coordinates keep the same families on a street after revisiting.
const trades={
 town:['trader','gardener','artisan','porter','scholar','watch'],
 capital:['watch','envoy','scholar','trader','watch','artisan'],
 ward:['gardener','porter','artisan','scholar','trader','watch'],
 farm:['gardener','porter','gardener','trader'],
 port:['sailor','porter','trader','sailor','watch','artisan']
};
export function resident(Batch,i,b,kind,guest,site,quality='balanced'){
 const seed=(Math.abs(Math.round((site?.x||0)*7+(site?.z||0)*17))+b.id*199+i*313)%991;
 const jobs=trades[site?.kind]||trades.town;
 const drill=!guest&&site&&isAcademy(b,site)&&verdict()!=='break',marine=drill||!!guest?.marine;
 const job=drill?'watch':guest?'traveler':i===2||i===3?'neighbor':jobs[(i+b.id)%jobs.length];
 const elder=!drill&&!guest&&i>0&&(i+b.id)%6===2;
 const youth=!drill&&!guest&&i>1&&(i+b.id)%7===4&&!elder&&job!=='watch';
 const rank=guest?2:job==='envoy'?3:job==='scholar'||job==='watch'?2:job==='trader'?1:0;
 const east=['han','edo','chola','khmer','malay'].includes(b.culture);
 const draped=['nile','babel','hellas','roma','sahel','sumer','swahili'].includes(b.culture);
 const tailored=['loft','salon','tudor','colonial','guild','white','stone'].includes(b.culture);
 const rain=b.wet||['rain','squall'].includes(b.weather);
 const rugged=b.cold||['arctic','fjord','rus','ger'].includes(b.culture);
 const [base,leather,tile,local,edge]=colors(b);
 const rich=quality==='ultra',plain=quality==='lite';

 const horse=kind==='centaur',fish=kind==='reef',small=kind==='dwarf',big=kind==='giant';
 const palette=fish?4:[32,45,73,79,96,99,114].includes(b.id)?3:
  [3,18,24,30,36,47,67,78,106].includes(b.id)?2:[1,10,15,22,38,50,54,66,94,98,117].includes(b.id)?1:0;
 const skin=palettes[palette][(i+b.id)%6],hair=guest?.hair||(elder?'#d4cfcc':['#4c2932','#201a34','#984132','#e4ac4d','#323f60','#8a5078'][seed%6]);
 const coat=cloth[(i+b.id)%5],hoof=['#713321','#b36b32','#e4c5a7'][i%3];
 if((Batch.paintedPeople||Batch.realPeople)&&!horse){
  const dress=Batch.paintedPeople?outfit:seaOutfit;
  const female=guest?!!(guest.style%2):((i+b.id)%2===0);
  const tint=elder?'#9590a1':guest?.hair||['#301e31','#3e2330','#8f4233','#b96b35','#22182c','#301a20'][seed%6];
  return dress({hero:false,i,seed,job,elder,youth,kind,guest:marine?{...(guest||{}),coat:'#edf0e6'}:guest,marine,marineRank:drill?0:guest?.marineRank||0,rank,east,draped,tailored,rain,rugged,rich,plain,b,base,leather,tile,local,edge,skin,hair:tint,coat,iris:b.cold?'#3178a3':i%2?'#33857a':'#9b5437',look:(seed+3*i)%7,female,quality}).group
 }
 const group=new Group(),B=new Batch();
 const girth=kind==='broad'?1.62:kind==='slender'?.68:small?1.25:horse?1:guest?1:job==='porter'?1.26:job==='watch'?1.17:[.89,1,1.13,.96,1.24][seed%5];
 const legs=kind==='stride'?4.9:small?1.29:horse?2.65:1.8;
 const shift=legs-1.8+(horse?.65:0),arm=kind==='reach'?2.98:1.4;
 // Small front-facing marks use six triangles. Limbs share their ends
 // with the shoulder, glove or boot, so the internal caps can be omitted.
 const put=(shape,c,x,y,z,w,h,d)=>{
  if(shape==='ball'&&z>.5&&w<.34&&d<.17){
   const pt=a=>[x+w*cos(a),y+shift+h*sin(a),z];
   for(let j=0;j<6;j++)B.tri([x,y+shift,z+d],pt(j*PI/3),pt((j+1)*PI/3),c)
  }else B.part(shape,c,x,y+shift,z,w,h,d)
 };
 const tube=(c,a,b,r,r2=r)=>{
  let p=[a[0]+r,a[1],a[2]],q=[b[0]+r2,b[1],b[2]];
  for(let j=1;j<=6;j++){
   const u=r*cos(j*PI/3),v=r*sin(j*PI/3);
   const m=[a[0]+u,a[1],a[2]+v],n=[b[0]+u*r2/r,b[1],b[2]+v*r2/r];
   B.tri(p,m,q,c);B.tri(q,m,n,c);p=m;q=n
  }
 };
 // Tapered panels share the resident's single draw call, including the
 // cloth trim. Each row gives height, half width, depth and next panel dye.
 const dye=guest?.coat||(job==='watch'?tile:job==='envoy'?local:[local,cloth[seed%5],tile,base,'#287780','#754875','#ca4149'][(seed+3*i)%7]);
 const lining=job==='porter'?leather:draped||east?'#262341':['#512c51','#263969','#205561','#874248','#423567'][(i+b.id)%5];
 const lock=fish?'#205167':hair;
 const ribbon=rank>=2?edge:job==='sailor'?'#f4f3fc':['#ffbe60','#fff1c8','#f9ae9a','#acebee'][(i+b.style)%4];
 const iris=fish?'#1a9898':b.cold?'#5585b9':i%2?'#3e908b':'#ab633c';
 const form=(rows,n=8)=>{
  for(let j=1;j<rows.length;j++){
   const edge=([h,w,d,,z=0],a)=>[w*sin(a),h+shift,z+d*cos(a)];
   const lo=rows[j-1],hi=rows[j];
   let a=edge(lo,0),b=edge(hi,0);
   for(let l=1;l<=n;l++){
    const angle=2*PI*l/n,c=edge(lo,angle),d=edge(hi,angle);
    B.tri(a,c,b,lo[3]);B.tri(c,d,b,lo[3]);a=c;b=d
   }
  }
 };
 const fold=(c,a,m,e)=>B.tri([a[0],a[1]+shift,a[2]],[m[0],m[1]+shift,m[2]],[e[0],e[1]+shift,e[2]],c);
 // Shape the body in tailor space, then fit the rig to the species.
 const adult=!small&&!horse&&!big&&kind!=='moss';
 const headSize=youth?.715:adult?.596:horse?.69:small?.87:.74;
 const legScale=kind==='stride'?1.11:adult?1.55:horse?1:small?1.08:1.32;
 const width=adult?(youth?.75:.81):horse?.92:.96;
 const fit=y=>y<legs?y*legScale:legs*legScale+(y-legs);
 // A village shares dyes, with different patterns, hair and drape per person.
 const look=guest?guest.style%7:(seed+3*i)%7;
 const long=!small&&!horse&&!youth&&(draped||rank===3||look===1||look===5||rugged&&i%2);
 const hem=horse?2.1:small?1.65:long?.66:b.cold?1.29:1.5;
 const cut=girth*(long?1.21:i%3===1?1.09:.94);
 form([[hem,cut,.79*girth,lining],[hem+.11,cut,.8*girth,ribbon],
  [hem+.19,.98*cut,.79*girth,dye],[2.05,.85*girth,.67*girth,dye],[2.22,.75*girth,.59*girth,lining],
  [2.5,.71*girth,.57*girth,dye],[2.74,.70*girth,.56*girth,dye],[3.23,.93*girth,.71*girth,dye],[3.58,.74*girth,.5*girth,cream],
  [3.84,.26,.27]]);
 if(kind==='broad')put('round',dye,0,2.88,0,1.54,.91,1.2);
 put('ball',brass,0,2.36,.69*girth,.21,.17,.12);
 // Embroidered hems and wrapped sashes follow the garment.
 for(let j=0;j<8;j++){
  const seam=(t,y,w)=>[cut*w*sin(PI*t/4),hem+y,.83*girth*w*cos(PI*t/4)];
  fold(j%2?ribbon:cream,seam(j,.18,1.01),seam(j+1,.18,1.01),seam(j+.5,long?.51:.31,.946))
 }
 if(look===3||long||east){
  for(const side of [-1,1]){
   fold(lining,[side*.62*girth,3.57,.57*girth],[side*.26*girth,3.44,.75*girth],[-side*.48*girth,2.29,.66*girth]);
   fold(ribbon,[side*.77*girth,2.51,.09*girth],[side*.73*girth,2.21,.31*girth],[0,2.35,.81*girth])
  }
 }
 // A folded neckerchief, with a padded collar in cold regions.
 put('ball',b.cold?cream:lining,0,3.64,0,b.cold?1.06:.85,b.cold?.37:.24,.77);
 for(const s of [-1,1]){
  fold(ribbon,[s*.87*girth,3.58,.4],[s*.44*girth,3.67,.72],[0,3.13,.78*girth]);
  fold(cream,[s*.44*girth,3.67,.72],[0,3.55,.79],[0,3.13,.78*girth]);
  fold(ribbon,[0,3.22,.79*girth],[s*.25,2.77,.77*girth],[s*.07,2.87,.8*girth])
 }
 put('ball',brass,0,3.2,.84*girth,.17,.17,.12);
 // Split mantle with a contrast facing, piped hem and lining.
 if(guest||rain||rank>=2||look===4){
  for(const side of [-1,1]){
   const pt=(t,h)=>[side*(.045+t*(.86+h*.44)) *girth,3.52+shift-h*(guest?2.28:1.81)+t*h*.32,(-.69-.55*h+.44*t*t+.08*cos(t*12))*girth];
   for(let j=0;j<6;j++){
    const a=j/6,d=(j+1)/6;
    quad(B,pt(a,0),pt(d,0),pt(d,.9),pt(a,.9),j%3?dye:lining);
    quad(B,pt(a,.9),pt(d,.9),pt(d,1),pt(a,1),ribbon);
    B.tri(pt(a,.91),pt(d,.91),pt((a+d)/2,.74),brass)
   }
  }
 }
 // Visible trades. An apron folds around the hips, a basket or satchel
 // rides on the back, and formal shoulders carry the local heraldry.
 if(job==='artisan'||job==='gardener'){
  const apron=job==='gardener'?'#fff1bd':leather;
  for(const sign of [-1,1]){
   const side=(w,h,d)=>[sign*w*girth,h+shift,d*girth];
   quad(B,side(0,2.29,.81),side(.51,2.29,.64),side(.73,hem+.08,.71),side(0,hem+.08,.95),apron);
   quad(B,side(0,2.96,.81),side(.3,3.06,.78),side(.45,2.45,.64),side(0,2.45,.82),apron);
   B.tri(side(0,2.09,.89),side(.5,2.08,.79),side(.25,1.79,.88),lining)
  }
 }else if(rank>=2){
  for(const sign of [-1,1]){
   put('ball',job==='watch'?'#465677':ribbon,sign*.89*girth,3.48,0,.56,.34,.57);
   for(let k=-2;k<=2;k++){
    const q=(a,y)=>[sign*(.88*girth+.58*cos(a)),y,.62*sin(a)];
    fold(brass,q(k*.49-.26,3.53),q(k*.49+.26,3.53),q(k*.49,3.05+.08*cos(k*3)))
   }
  }
 }else if(!guest){
  const pack=job==='porter',d=girth*(rain?1.21:.92);
  put('box',leather,0,2.76,-d,pack?1.47:1.16,pack?1.56:.83,.67);
  put('box',ribbon,0,2.96,-d-.34,pack?1.48:1.19,.19,.065);
  put('ball',brass,0,2.93,-d-.41,.14,.16,.072);
  if(pack)B.bar(cream,[-.89,3.61+shift,-d],[.89,3.61+shift,-d],.22)
 }
 if(east||draped||rank===3){
  const width=.84*girth;
  for(const sign of [-1,1]){
   const pt=(u,h)=>[sign*width*(.24+.24*u+.29*h),2.48+shift-h*(long?1.65:1.12),girth*(.76+.19*h-.11*u)];
   quad(B,pt(0,0),pt(1,0),pt(1,.87),pt(0,.97),lining);
   quad(B,pt(0,.97),pt(1,.87),pt(1,.91),pt(0,1),ribbon)
  }
 }
 if(rich||rank===3)for(let j=0;j<7;j++){
  const a=(j-3)*.34;
  put('ball',j%2?edge:brass,.91*girth*sin(a),3.26-.17*cos(a),.83*girth*cos(a),.068,.097,.068)
 }
 // A high collar and exposed neck bridge the shoulder and jaw.
 form([[3.55,.33,.31,skin],[4.04,.29,.29,skin]]);
 const headStart=B.p.length;
 // Layered eye paintings sit just proud of the cheek. Off-center
 // catchlights stay on the same side of both irises.
 const shine=elder?'#fff3e3':fish?'#42afb9':['#995035','#585176','#dd6b44','#ffe1a5'][i%4];
 // Swept fringe, angled jaw and a hair shell that covers the nape.
 form([[3.77,.08,.21,skin,.43],[3.94,.49,.54,skin,.27],[4.18,.76,.78,skin,.126],[4.4,.91,.86,skin,.096],
  [4.74,1,.94,skin,.045],[5.16,.94,.88,skin],[5.6,.28,.22]],16);
 form([[3.92,.55,.28,lock,-.52],[4.71,1.08,.84,lock,-.32],
  [5.32,1.15,1.07,lock,-.13],[5.81,.82,.76,lock,-.13],[6.03,0,0,lock,-.13]],10);
 const tuft=(x,y,z,dx,dy,dz,w)=>{
  const a=[x-w,y,z],c=[x+w,y,z],r=[x+.31*dx,y+dy*.34,z+dz*.34+(z>0?.15:-.15)],tip=[x+dx,y+dy,z+dz];
  fold(lock,a,r,tip);fold(lock,c,tip,r);fold(lock,a,c,r);
  fold(shine,a,[r[0],r[1]+.09,r[2]],r)
 };
 for(let j=-3;j<=3;j++){
  const x=.295*j,z=-1.22+x*x*.6;
  tuft(x,5.29,z,look===2?.43:.2*sin(j),look===2?-1.94+.6*Math.abs(x):-1.03+.18*sin(i+j),-.16,.26)
 }
 if(look===1||look===4){
  for(const side of look===1?[1,-1]:[1]){
   put('ball',lock,side*.93,5.26,-.66,.51,.56,.52);
   put('ball',ribbon,side*.96,4.99,-.76,.46,.19,.45);
   for(let k=-1;k<=1;k++)tuft(side*.99+k*.19,4.99,-.82,side*(.38+k*.16),-1.71+.35*k,-.38,.33)
  }
 }
 // Facial marks blink as a unit about the eyelid line.
 const smile=youth?.125:job==='watch'?-.052:[.012,.083,.057,.101][seed%4];
 const stylized=youth||seed%3===1;
 const facialStart=B.p.length;
 for(const s of [-1,1]){

  // Almond-shaped sclera, upper lash line and two-tone iris.
  const p=(u,h,d=0)=>[s*u,4.53+(h-4.53)*(stylized?1.18:elder?.68:.91)+shift,1.004-.50*u*u+d];
  const tilt=job==='watch'?.088:(look%3-1)*.065;
  for(let j=0;j<6;j++){
   const edge=(k,m)=>p(.115+k*.092,4.53+tilt*k/6+m*.159*sin(PI*k/6),.019);
   quad(B,edge(j,-1),edge(j+1,-1),edge(j+1,1),edge(j,1),'#fff9ed');
   const lash=k=>p(.115+k*.092,4.558+tilt*k/6+.19*sin(PI*k/6),.049);
   quad(B,lash(j),lash(j+1),edge(j+1,1),edge(j,1),ink)
  }
  B.tri(p(.54,4.66,.06),p(.75,4.639+tilt,.04),p(.65,4.52+tilt,.04),ink);
  for(const [c,y,w,h,depth] of [[ink,4.53,.148,.178,.059],[iris,4.51,.122,.139,.083],[ink,4.57,.077,.105,.104],['#ffffff',4.61,.047,.052,.123],['#ffdf98',4.414,.052,.026,.112]]){
   const x=c==='#ffffff'?.36-s*.052:.36;
   const v=j=>p(x+w*cos(j*PI/4),y+h*sin(j*PI/4),depth);
   for(let j=0;j<8;j++)B.tri(p(x,y,depth+.008),v(j),v(j+1),c)
  }
 }
 const facialEnd=B.p.length;
 fold(skin,[0,4.58,.98],[.087,4.27,.97],[0,4.257,1.113]);
 fold('#a45950',[0,4.58,.98],[0,4.257,1.113],[-.066,4.281,.92]);
 for(const sign of [-1,1]){
  fold('#762e46',[sign*.216,4.105+smile,.928],[0,4.11,.945],[0,4.092-.33*smile,.947]);
  if(elder){
   fold('#824545',[sign*.6,4.38,.827],[sign*.81,4.42,.659],[sign*.57,4.347,.842]);
   for(let j=0;j<3;j++)tuft(sign*(.19+.152*j),4.098,.924-j*.085,sign*.12,-.64+j*.14,-.16,.201)
  }else if(stylized)for(let k=0;k<3;k++)put('ball','#ba604b',sign*(.32+k*.083),4.31+.027*sin(k*2),.934-.037*k,.029,.024,.018)
 }
 // Loose tapered locks run past the ears and divide at the shoulder.
 if(look===5||look===6||look===3){
  for(let j=-4;j<=4;j++){
   const a=j*.348,t=j%2?.3:-.28;
   const pt=(u,h)=>[sin(a+u)*(1.13+.19*h)+.31*sin(h*4+t)*h,5.41-h*(look===3?2.47:3.37)+h*t,-cos(a+u)*(1.17+.87*h)-.3*h];
   for(let n=0;n<4;n++){
    const v=n*.25,w=v+.25;
    for(const side of [-1,1])quad(B,pt(0,v),pt(side*.24*(1-v*v),v),pt(side*.24*(1-w*w),w),pt(0,w),side===1&&n===1?shine:lock)
   }
  }
 }
 for(const s of [-1,1]){
  put('ball',skin,s*.96,4.44,0,.17,.26,.16);
  if(look%2===0)put('ball',brass,s*.995,4.24,.12,.083,.16,.092);
  fold(lock,[s*.14,4.87,.994],[s*.6,4.98-.055*(look%3),.835],[s*.32,4.955,.967]);
  put('ball',palette===1?'#9d5257':'#e98c82',s*.61,4.275,.73,.132,.064,.053);
  fold(lock,[s*.66,5.36,.65],[s*1.063,5.12,.27],[s*.865,4.24,.59]);
  fold(lock,[s*.66,5.36,.65],[s*.865,4.24,.59],[s*.73,4.81,.76]);
  if(fish){
   for(let j=0;j<3;j++){
    const h=4.23+shift+j*.26;
    B.tri([s*.69,h,.17],[s*1.64,h+.29+j*.21,-.36],[s*.71,h+.39,0],'#ff945b');
    put('ball',cream,s*.57,4.36+j*.12,.64,.057,.042,.047)
   }
   put('ball',brass,s*.84,4.09,0,.13,.23,.13);
   B.tri([0,2+shift,-2.1],[s*1.05,2.4+shift,-3.18],[0,2.06+shift,-2.93],skin)
  }
  if(big||small||horse)put('ball',brass,s*.89,3.55,0,.42,.29,.51)
 }
 if(!small&&!big){
  if(smile>.08)fold('#fff0cf',[-.14,4.136,.946],[0,4.101,.956],[.14,4.136,.946]);
  for(let j=-2;j<=2;j++){
   const x=j*.345;
   tuft(x,5.46,1.017-x*x*.57,look===2?.255:-.16+.04*j,-.53+.14*cos(j+look),.066,.29)
  }
 }
 if(kind==='plume'){
  for(const s of [-1,1])for(let j=0;j<5;j++){
   const x=s*(1.4+j*.35),y=4.6-j*.44;
   B.bar(j%2?cream:'#8acce9',[s*.44,3.21,-.63],[x,y,-1.73],.26);
   B.tri([s*.44,3.21,-.63],[x,y,-1.73],[x+s*.23,y+.79,-1.98],cream)
  }
  put('cylinder',brass,0,5.16,0,1.08,.18,1.09)
 }else if(kind==='grove'){
  for(const s of [-1,1]){
   B.bar(timber,[s*.49,5,0],[s*.91,6.92,-.14],.14);
   B.bar(timber,[s*.75,6.09,0],[s*1.54,6.45,0],.11);
   for(const [x,y] of [[.91,6.92],[1.54,6.45],[.48,5.93]])put('round',b.cold?cream:'#80bf53',s*x,y,0,.43,.34,.41);
   put('ball','#fec451',s*1.43,6.11,.21,.2,.23,.21)
  }
 }else if(kind==='gem'){
  for(let j=-2;j<=2;j++)put('cone',j%2?'#55f1ed':'#c38bff',j*.38,5.86-.17*Math.abs(j),0,.34,2.1-.3*Math.abs(j),.34);
  for(const s of [-1,1])put('cliff','#6386b6',s*.91,3.61,0,.52,.66,.65)
 }else if(kind==='moss'){
  put('round',cream,0,5.38,0,1.77,.31,1.61);
  put('round',b.id%2?'#d34d60':'#5863c6',0,5.69,0,1.71,.89,1.55);
  for(let j=0;j<8;j++)put('ball',cream,1.37*sin(j*.785),6.16,1.22*cos(j*.785),.24,.17,.24)
 }else if(fish){
  put('cone','#ed6345',0,5.65,0,.43,1.37,.65);
  put('ball',skin,0,2.16,-1.38,.49,.51,1.37)
 }else if(big||small){
  put('round',hair,0,3.99,.66,.79,.62,.47);
  put('ball',skin,0,4.26,.97,.23,.17,.19);
  put('cliff',small?'#344e6c':'#743957',0,5.39,0,1.08,.66,1.01);
  put('cylinder',brass,0,5.17,0,1.12,.15,1.08);
  if(big)for(const s of [-1,1])put('cone',cream,s*.85,5.83,0,.24,1.26,.24);
  else put('ball','#ffdd59',0,5.49,1,.28,.27,.16)
 }else if(rugged){
  put('round',dye,0,5.56,-.13,1.14,.72,1.05);
  put('ball',cream,0,6.22,-.13,.32,.35,.31);
  put('cylinder',cream,0,5.23,0,1.17,.24,1.15)
 }else if(!guest&&(east&&(rain||i%2)||job==='gardener')){
  form([[5.14,1.02,1.01,lining],[5.01,2.03,2.03,'#d19546'],[5.27,1.76,1.76,'#ffe398'],[6.18,.08,.08]],12);
  for(let j=0;j<12;j++){
   const a=j*PI/6;
   fold(leather,[0,6.24,0],[2.03*sin(a),5.08,2.03*cos(a)],[2.03*sin(a+.055),5.08,2.03*cos(a+.055)])
  }
 }else if(!guest&&(draped||b.dry)){
  form([[5.08,1.11,1.09,local],[5.26,1.31,1.26,cream],[5.61,1.36,1.29,base],[6.01,1.04,1.05,cream],[6.31,0,0]],10);
  put('ball',edge,0,5.41,1.29,.24,.27,.097);
  for(const sign of [-1,1])fold(base,[sign*.71,5.52,-.94],[sign*1.27,5.6,-.36],[sign*1.41,3.34,-1.64])
 }else if(!guest&&tailored){
  form([[5.19,1.57,1.53,lining],[5.34,1.58,1.56,ink],[5.36,1.18,1.16,ribbon],[5.62,1.17,1.16,lining],[rank>1?6.99:6.22,1.19,1.18,lining],[rank>1?7:6.23,0,0]],10)
 }else if(!guest&&east){
  put('round',lock,.03,6.22,-.41,.61,.69,.66);
  put('cliff',ribbon,0,5.94,-.41,.56,.26,.6);
  B.bar(brass,[-1.25,5.73+shift,-.49],[1.36,6.26+shift,-.43],.066);
  put('ball','#ff596d',1.34,6.26,-.43,.36,.37,.32)
 }else if(i%2||b.dry){
  put('cylinder','#d49c4e',0,5.26,0,1.53,.16,1.53);
  put('cone','#fabf63',0,5.94,0,1.38,1.4,1.38);
  put('cylinder',dye,0,5.41,0,1.18,.16,1.18)
 }
 if(!guest&&(rank>=2||rich)&&!big&&!small){
  const side=seed%2?1:-1;
  for(let j=0;j<3;j++){
   const x=side*(.96+j*.18),y=5.36-j*.25;
   put('ball',j===1?brass:ribbon,x,y,.77,.21,.21,.19);
   fold(ribbon,[x-.2,y,.83],[x+.19,y,.82],[x+side*(.79+.26*j),y+1.69-j*.27,.1])
  }
 }
 if(guest){
  // A radial headdress of folded leaves with a jewel at the center.
  const rank=guest.style%4;
  for(let j=-rank-1;j<=rank+1;j++){
   const a=j*.33,w=.21;
   const q=(u,h)=>[sin(a+u)*(1.15+h*.18),5.33+shift+h,cos(a+u)*(1.14+h*.24)];
   const tip=q(.18,.68+.28*cos(j*2)+.14*rank);
   B.tri(q(-w,0),tip,q(0,.23),brass);B.tri(q(0,.23),tip,q(w,0),dye)
  }
  put('round',ribbon,0,5.48,1.25,.14,.21,.085)
 }
 const headEnd=B.p.length;
 const torsoEnd=headEnd;
 if(horse){
  B.part('round',hoof,0,2.78,-1.46,1.06,1.08,2.43);
  B.part('ball',hoof,0,2.79,-3,1.04,1.14,1.2);
  B.part('cliff',coat,0,3.25,-1.58,1.16,1,1.18);
  B.part('cylinder',brass,0,3.49,-1.58,1.17,.12,1.18);
  B.bar(hair,[0,3.06,-3.66],[0,1.23,-4.78],.38)
 }
 // One mesh, with a signed phase and a local pivot for each limb.
 const parts=Array(B.p.length).fill(0);
 for(let j=facialStart;j<facialEnd;j+=3){parts[j]=3;parts[j+1]=4.54+shift}
 function mark(sign,y,z){while(parts.length<B.p.length)parts.push(sign,y,z)}
 for(const s of [-1,1]){
  for(const z of horse?[0,-3]:[0]){
   const x=s*(horse?.64:.4*girth),c=horse?hoof:ink;
   const knee=[x,legs*.53,z+.074];
   tube(c,[x,legs,z],knee,horse?.35:.323,horse?.24:.216);
   tube(c,knee,[x,.31,z],horse?.24:.218,.18);
   if(!horse){
    tube(timber,[x,.20,z],[x,.79,z],.21,.266);
    B.part('ball',ribbon,x,.79,z,.283,.082,.286)
   }
   if(horse)B.part('ball',ink,x,.24,z+.1,.36,.28,.52);
   else townBoot(B,x,z,ink,timber,ribbon);
   if(horse)B.part('ball',cream,x,.68,z,.3,.32,.32);
   mark(z?-s:s,legs,z)
  }
  const x=-s*girth,y=3.57+shift;
  const span=arm*(adult?1.34:1.14);
  const elbow=[x*1.16,y-span*.55,-.075],wrist=[x*1.21,y-span,.19];
  B.part('ball',dye,x*.84,y-.24,0,.36,.39,.345);
  tube(dye,[x*.82,y-.16,0],elbow,.336,.224);
  tube(lining,elbow,[x*1.17,y-span*.65,.012],.266,.267);
  tube(ribbon,[x*1.17,y-span*.65,.012],[x*1.177,y-span*.7,.04],.27,.274);
  tube(b.cold?dye:skin,[x*1.17,y-span*.68,.02],wrist,.206,.128);
  const glove=b.cold?lining:skin;
  B.part('round',glove,...wrist,.165,.209,.19);
  if(!plain){
   const [u,v,w]=wrist;
   tube(ribbon,[u,v+.19,w-.036],[u,v+.26,w-.061],.17,.18);
   for(let k=0;k<4;k++){
    const z=w-.111+.075*k;
    tube(glove,[u,v-.09,z],[u+s*.068,v-.288+.027*Math.abs(k-1),z+.027],.056,.04)
   }
  }
  B.part('ball',glove,wrist[0]+s*.112,wrist[1]-.024,.31,.088,.123,.105);
  if(!plain&&s===1&&!guest){
   const [u,v,w]=wrist;
   if(job==='neighbor'){
    B.part('ball',fruit[(i+b.id)%4],u,v-.18,w+.16,.22,.23,.22);
    B.tri([u,v-.32,w+.19],[u+.32,v-.34,w+.21],[u+.21,v-.51,w+.18],'#8bb649')
   }else if(job==='watch'||job==='scholar'){
    B.bar(leather,[u,v-.94,w],[u,v+1.42,w],.057);
    B.part('ball',job==='watch'?'#ffcd62':local,u,v+1.54,w,.24,.42,.24);
    B.part('cone',lining,u,v+1.98,w,.31,.33,.31)
   }else if(job==='gardener'||job==='trader'){
    B.part('cliff','#b4703d',u,v-.42,w+.38,.47,.58,.44);
    for(let m=0;m<3;m++)B.part('ball',fruit[(m+i)%4],u+cos(m*2)*.24,v-.12,w+.38+sin(m*2)*.24,.18,.19,.18)
   }else if(job==='artisan')B.part('box',ink,u,v-.21,w+.27,.26,.26,.63)
  }
  mark(2*s,y,0)
 }
 // Scale the articulated pivots along with the vertices. The horse body
 // keeps its own skeleton. Keep the eyelid hinge on the new cheek plane.
 const neck=3.77+shift;
 for(let j=0;j<B.p.length;j+=3){
  const head=j>=headStart&&j<headEnd;
  if(horse&&j>=torsoEnd&&!parts[j])continue;
  const f=head?headSize:width;
  B.p[j]*=f;B.p[j+2]*=f;
  B.p[j+1]=head?fit(neck)+.09+(B.p[j+1]-neck)*headSize:fit(B.p[j+1]);
  if(parts[j]){parts[j+1]=head?fit(neck)+.09+(parts[j+1]-neck)*headSize:fit(parts[j+1]);parts[j+2]*=f}
 }
 const mesh=B.finish(),mat=mesh.material.clone(),angle={value:0},blink={value:0},gesture={value:0};
 mesh.geometry.setAttribute('hinge',new Float32BufferAttribute(parts,3));
 const light=mat.onBeforeCompile;
 mat.onBeforeCompile=shader=>{
  light?.call(mat,shader);
  shader.uniforms.stride=angle;shader.uniforms.blink=blink;shader.uniforms.wave=gesture;
  shader.vertexShader='attribute vec3 hinge; uniform float stride,blink,wave;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float a=hinge.x>2.?0.:sign(hinge.x)*stride;
   if(hinge.x==2.)a-=wave;
   transformed.yz=mat2(cos(a),sin(a),-sin(a),cos(a))*(position.yz-hinge.yz)+hinge.yz;
   if(hinge.x==2.&&wave>1.6){
    float bend=smoothstep(1.6,2.5,wave)*smoothstep(.0,1.6,hinge.y-position.y);
    transformed.x*=1.-.74*bend;
    transformed.z*=1.-.37*bend;
   }
   if(hinge.x>2.) transformed.y=mix(transformed.y,hinge.y,blink);
  `)
 };
 mesh.material=mat;mesh.castShadow=false;group.add(mesh);group.userData.stride=angle;group.userData.blink=blink;
 group.userData.trade=job;group.userData.gesture=gesture;
 const height=guest?.88+.048*(i%4):youth?.754:elder?.89:.927+.038*(seed%5);
 group.scale.setScalar(height*(big?2.13:small?.69:horse?1.18:1));return group
}
export function crowdSize(b,s){
 const open=['ger','arctic','shelter','ranch','longhouse','hale'].includes(b.culture);
 const urban=['loft','roma','white','babel','han','salon','stone','edo','paraty','chola','sumer','swahili'].includes(b.culture);
 const base=s.kind==='ward'?s.n+1:s.kind==='farm'?4:s.kind==='capital'?18:
   5+Math.min(7,Math.round(Math.sqrt(b.w*b.h)/670))+(s.kind==='port'?2:0);
 return Math.max(3,Math.round(base*(open?.65:urban?1.19:1)*(population(b)==='giant'?.5:1)))
}
// Hold the last part of each half-trip for a task. Shoulder motion, body
// turns and walk phase use one analytical clock, with no background AI.
export function streetLife(scene,Batch,at,quality='balanced'){
 let people=[],home,wide,mode;let temper='';
 return Object.assign((t,b,X,Z,preset=quality,guard,alarm,clear)=>{
  let s,best=Infinity;
  if(b)for(const d of b.districts){
   if(!trades[d.kind])continue;
   const x=X-b.x-d.x,z=Z-b.y-d.z,r=d.kind==='capital'?255:174;
   const distance=(x*x+z*z)/(r*r);
   if(distance>=1)continue;
   const score=distance*(d===home?.81:1);
   if(score<best){best=score;s=d}
  }
  if(!s){for(const g of people)g.visible=false;return}
  const mood=isAcademy(b,s)?verdict():'';
  if(home!==s||mode!==preset||temper!==mood){
   temper=mood;
   for(const g of people){
    scene.remove(g);g.children[0].geometry.dispose();g.children[0].material.dispose()
   }
   home=s;mode=preset;wide=population(b)==='giant';people=[]
  }
  const ward=s.kind==='ward',farm=s.kind==='farm',cap=s.kind==='capital';
  const full=crowdSize(b,s),day=cos(t*PI/180);
  const drill=isAcademy(b,s)&&verdict()!=='break',count=drill?(preset==='lite'?6:10):preset==='lite'?Math.max(3,Math.ceil(full*.64)):full;
  while(people.length<count){
   const g=b.alien?alienResident(Batch,people.length,b,preset):resident(Batch,people.length,b,population(b),null,s,preset);
   if(b.alien)illuminate(g.children[0],b.alien);
   people.push(g);scene.add(g)
  }
  for(let i=0;i<count;i++){
   const g=people[i],data=g.userData,job=data.trade;
   // Watchmen and late couriers remain. Each household closes separately.
   g.visible=i<2||job==='watch'||day>-.12-.085*((i+b.id)%7);
   if(!g.visible)continue;
   if(drill){const x=s.x-38+(i%5)*6.7,z=s.z-6+Math.floor(i/5)*10;g.visible=true;g.position.set(b.x+x,at(b,x,z)+.14,b.y+z);g.rotation.y=0;data.stride.value=0;if(data.clock)data.clock.value=t;data.gesture.value=0;data.blink.value=Math.max(0,.95-Math.abs((t+i*.57)%3.9-2.24)*11);data.move?.(t,0,0);const arm=data.bones?.['upper+'],elbow=data.bones?.['forearm+'];if(arm&&elbow){const salute=Math.max(0,Math.sin(t*1.45));arm.rotation.x=-.92*salute;arm.rotation.z=-.5*salute;elbow.rotation.x=-.84*salute}continue}
   const pair=job==='neighbor';
   const shopper=s.kind==='town'&&i>=2&&(job==='trader'||job==='gardener'||job==='artisan');
   const L=ward?s.end/2-3:pair?28:farm?44:cap?94:shopper?9+Math.floor(i/2)*1.92:i<2?45:i<6?49:s.kind==='port'?48+i*.72:51+Math.floor(i/2)*1.67;
   const cross=!pair&&(cap?i%3!==0:!farm&&!ward&&!shopper&&i%2);
   const duration=L*PI/4.1,rest=pair?8:shopper?7.5:job==='watch'?1.8:3.7;
   const start=((pair?2:i)*2.4+1.02+PI/2)/PI;
   const clock=t+start*duration+Math.floor(start)*rest;
   const leg=Math.floor(clock/(duration+rest)),elapsed=clock-leg*(duration+rest);
   const a=leg*PI-PI/2+Math.min(1,elapsed/duration)*PI;
   const pause=Math.max(0,Math.min(1,(elapsed-duration)*3,(duration+rest-elapsed)*3));
   let u=pair?(i===2?-1:1)*(wide?3.15:2.46):shopper?(i%2?1:-1)*(5.33+.42*pause):((wide?3:4)*cos(a)),v=L*sin(a);
   // Yield laterally to earlier pedestrians without searching other streets.
   if(s.kind==='town'&&i>0){
    for(let j=0;j<i;j++){
     if(!people[j].visible)continue;
     const p=people[j].position,dx=p.x-b.x-s.x,dz=p.z-b.y-s.z;
     const gap=v-(cross?dx:dz),side=u-(cross?dz:dx);
     if(gap*gap+side*side<3.24){
      const sign=Math.abs(u)>4.5?-Math.sign(u):(side>=0?1:-1);
      u=Math.max(-5.8,Math.min(5.8,u+sign*(1.8-Math.sqrt(gap*gap+side*side))))
     }
    }
   }
   let x=s.x+(cross?v:u),z=s.z+(cross?u:v);
   if(ward)[x,z]=s.point(L+6+v,u);
   if(cap){if(cross)z+=i%3===1?-24:104;else z+=43}
   if(farm)z+=21;
   // A sentinel at the gate, free of the traffic on the cross street.
   const sentinel=b.alien&&i===0&&s.kind==='town';
   if(sentinel){x=s.x;z=s.z+45}
   const stride=sentinel?0:sin(5.2*t/g.scale.x+i)*(.11+.37*Math.abs(cos(a)))*(1-pause);
   const facing=cross?Math.atan2(L*cos(a),-4*sin(a)):Math.atan2(-4*sin(a),L*cos(a))+(ward?Math.atan2(s.dx,s.dz):0);
   const target=pair?-Math.sign(u)*PI/2+(ward?Math.atan2(s.dx,s.dz):0):shopper?Math.sign(u)*PI/2:facing+.83;
   let fleeing=0,runAngle=facing;
   if(alarm&&alarm.age>=0&&alarm.age<2.4){
    const dx=b.x+x-alarm.x,dz=b.y+z-alarm.z,d=Math.hypot(dx,dz);
    if(d<alarm.range&&d>.1){
     const u=Math.min(1,alarm.age/.54),fade=Math.min(1,(2.4-alarm.age)/.65),r=13*u*fade*(1-d/alarm.range*.6);
     for(let j=1;j<=Math.ceil(r);j++){const step=Math.min(j,r),nx=x+dx/d*step,nz=z+dz/d*step;if(clear&&!clear(b.x+nx,b.y+nz))break;fleeing=step;runAngle=Math.atan2(dx,dz)}
     x+=dx/d*fleeing;z+=dz/d*fleeing
    }
   }
   g.position.set(b.x+x,at(b,x,z)+.14,b.y+z);
   g.rotation.y=facing+pause*Math.atan2(sin(target-facing),cos(target-facing));
   if(fleeing>0)g.rotation.y=runAngle;
   if(sentinel&&guard)guard.copy(g.position);
   if(sentinel)g.rotation.y=({velshari:1.13,skaari:-1.14,stone:1.04,rem:.39,thal:.23,arb:.22}[b.alien]||0)+.105*sin(.68*t);
   g.children[0].position.y=.075*Math.abs(stride);
   data.stride.value=fleeing>0?Math.sin(t*13+i)*.58:stride;
   if(data.clock)data.clock.value=t;
   const meal=pair&&preset!=='lite'&&Math.abs(sin((t+3)*PI/180))<.43;
   data.gesture.value=pause*(meal?.65+1.98*Math.max(0,sin(2*t+i)):pair?.66+.49*sin(4*t+i*3):job==='artisan'?.85+.47*sin(t*7):shopper?1.04+.26*sin(t*3):.44+.16*sin(t*4));
   data.blink.value=Math.max(0,.95-Math.abs((t+i*1.37)%(3.36+.31*(i%5))-2.24)*11);
   if(data.move)data.move(t,(fleeing>0?12:5.2)*t/(g.scale.z*(data.stepScale||1))+i,fleeing>0?1:elapsed>=duration?0:.48*Math.hypot(cos(a),(pair||shopper?0:(wide?3:4)/L)*sin(a)));
   if(data.bones)folkMove(g,t,{seed:i+b.id*7,still:!(fleeing>0)&&elapsed>=duration,busy:fleeing>0,pair:pair?i%2:null,trade:farm?'gardener':job,meet:Math.hypot(g.position.x-X,g.position.z-Z)<9,marine:!!data.marine,cold:!!b.cold});
   else g.scale.y=g.scale.x*(1+.012*cos(4*t+i))
  }
 },{people:()=>people})
}
