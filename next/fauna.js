import {antlers,horns} from './outfitter.js';
import {wild} from './realms.js';
import {Group} from 'three';
// Two ground residents and an airborne visitor per region. Coats use
// independent colors for fur, markings and flight feathers.
const residents={
 nile:'camel:ce8743 fox:efc782 ibis:fff2db',
 sumer:'goat:ca9565 donkey:947461 heron:96aabc',
 hellas:'goat:fff1ce cat:87909f falcon:9c6645',
 roma:'dog:c28241 boar:683d30 eagle:673e31',
 pueblo:'hare:c48658 coyote:ad7348 hawk:ce672e',
 longhouse:'deer:bb6131 raccoon:8c8784 jay:318ce3',
 paraty:'capybara:965535 monkey:df8121 macaw:e63624',
 loft:'raccoon:747783 cat:ee8431 pigeon:728aa7',
 ranch:'longhorn:b24e26 horse:643528 hawk:b54321',
 sahel:'donkey:ac9788 gazelle:f4a13d roller:26c9ce',
 swahili:'monkey:746152 tortoise:6c8d46 kingfisher:137acc',
 ger:'horse:b2582d yak:48332c eagle:7e4b29',
 han:'panda:fff5db deer:aa5122 crane:fffdf4',
 edo:'deer:d66c2b fox:e05a20 crane:fff5da',
 rus:'bear:654335 hare:e6e2da owl:d4bfa0',
 stone:'ibex:c69a66 cat:cb8752 hoopoe:ed9a4a',
 white:'dog:e5ce95 tortoise:849e5c parakeet:81ce24',
 hale:'boar:5f352e gecko:46d763 honeycreeper:ff391b',
 babel:'gazelle:d99840 lion:ea983d ibis:252f56',
 chola:'elephant:777e95 monkey:925638 peafowl:0ba9a0',
 guild:'sheep:fff2d5 dog:684837 raven:252642',
 salon:'hare:b18269 poodle:faf4df dove:fffae9',
 colonial:'horse:9c5636 sheep:e4d4b4 swallow:344f8d',
 shelter:'mammoth:804328 bison:512d20 vulture:452f28',
 fjord:'sheep:a29580 elk:804423 puffin:21243a',
 andean:'llama:efe0b9 alpaca:ba7051 condor:282538',
 arctic:'fox:f7fcff muskox:554440 owl:ffffff',
 oar:'tortoise:3c987d goat:b18360 tern:d8f0fc',
 wind:'camel:f3c373 cat:d7c2aa falcon:534251',
 khmer:'elephant:8d8484 gecko:f19f22 hornbill:26303e',
 malay:'monkey:bd6b32 monitor:386d54 hornbill:1a2436',
 tudor:'badger:676670 hare:92512f robin:b04525'
};
const ink='#201d32',cream='#fff1cb',gold='#ffb436';
const {sin,cos,hypot,PI}=Math;
// Loft a single skin through oval sections. Each section specifies a center,
// two radii, and optionally the coat for the band leading into that section.
// Lower panels can carry a continuous ventral stripe.
export function pelt(B,axis,rows,n,coat,belly){
 let prior;
 for(const [x,y,z,w,h,hue] of rows){
  const ring=[];
  for(let i=0;i<n;i++){
   const a=2*PI*i/n,u=w*cos(a),v=h*sin(a);
   ring.push(axis==='x'?[x,y+v,z+u]:axis==='y'?[x+u,y,z+v]:[x+u,y+v,z])
  }
  if(prior)for(let i=0;i<n;i++){
   const j=(i+1)%n,c=belly&&sin((i+.5)*2*PI/n)<-.66?belly:hue||coat;
   B.tri(prior[i],ring[i],ring[j],c);B.tri(prior[i],ring[j],prior[j],c)
  }
  prior=ring
 }
}
// The aerial niche changes with local terrain. The Ring habitats are small
// enough that two different microclimates can be seen from a single boat.
export function skySpecies(b){
 if(b.name.endsWith(' Ring'))return ['Lantern koi','Dusk wyvern','Cloud ray','Sun scarab','Petal fox','Dusk wyvern','Lantern koi','Cloud ray','Petal fox','Frost owl'][b.id-80];
 if(b.cold)return 'Frost owl';
 if(b.dry)return 'Sun scarab';
 if(b.biome==='marsh'||b.type==='volcano'||b.type==='spore')return 'Dusk wyvern';
 if(['coral','canal','palm'].includes(b.type))return 'Lantern koi';
 if(['sakura','forest','pine'].includes(b.type)||b.biome==='bamboo')return 'Petal fox';
 return 'Cloud ray'
}
const palettes={
 'Petal fox':['#ed564b','#ff91aa','#fff1d1'],
 'Frost owl':['#deffff','#4963b8','#68d6ec'],
 'Dusk wyvern':['#432c64','#c43566','#ffac5b'],
 'Sun scarab':['#25516e','#ee9b22','#fff5a5'],
 'Cloud ray':['#507ee4','#72e7e8','#fff6df'],
 'Lantern koi':['#ef6331','#ffbb44','#fff5db']
};
function skyAnimal(Batch,b,quality){
 const group=new Group(),body=new Batch(),pair=[new Batch(),new Batch()];
 const name=group.name=skySpecies(b),[coat,wing,light]=palettes[name];
 const owl=name==='Frost owl',fox=name==='Petal fox',drake=name==='Dusk wyvern';
 const ray=name==='Cloud ray',koi=name==='Lantern koi',bug=name==='Sun scarab';
 const ultra=quality==='ultra',lite=quality==='lite';
 const point=(c,x,y,z,w,h,d)=>body.part('ball',c,x,y,z,w,h,d);
 const ribbon=(B,rows,c,d)=>{
  for(let j=1;j<rows.length;j++){
   const [a,b]=rows[j-1],[u,v]=rows[j];
   B.tri(a,b,u,c);B.tri(b,u,v,d)
  }
 };
 const length=owl||bug?.78:1,depth=ray?.46:bug?.73:1;
 pelt(body,'x',[[-1.63*length,0,0,.016,.016],[-1.19*length,.02,0,.29,.34*depth],
  [-.45*length,.09,0,.66,.63*depth],[.36,.09,0,.69,.71*depth],
  [.97,.07,0,.49,.54*depth],[1.28,.03,0,.06,.08]],lite?6:10,coat,light);
 const X=owl?.69:1,H=ray?.09:owl?.62:.4;
 if(owl||fox||drake){
  point(coat,X,H,0,.76,.71,.74);
  point(owl?gold:light,X+.61,H-.18,0,.36,.22,.32);
  if(!owl)point(ink,X+.93,H-.11,0,.09,.08,.13)
 }
 if(bug){
  point(gold,.03,1.25,0,.57,.57,.57);
  point(light,.04,1.25,0,.49,.46,.59);
  for(let j=0;j<10;j++){
   const at=(u,r)=>[.03+r*cos(u),1.25+r*sin(u),0],a=j*.2*PI;
   body.tri(at(a-.17,.49),at(a+.17,.49),at(a,.84),gold)
  }
 }
 if(ray||drake)ribbon(body,Array.from({length:7},(_,j)=>{
  const x=-1-j*.61,h=.48*sin(j*.84),w=.21-.028*j;
  return [[x,h-w,0],[x,h+w,0]]
 }),coat,wing);
 for(const s of [-1,1]){
  const B=pair[+(s>0)],eyeZ=s*(owl||fox||drake?.48:.43);
  const eyeX=X+(owl?.42:fox||drake?.38:-.12),size=owl?.27:bug?.13:.2;
  point(light,eyeX,H,eyeZ,size*1.4,size*1.42,size);
  point(ink,eyeX+.06,H,eyeZ+s*.081,size,size*1.16,size*.81);
  point('#ffffff',eyeX+.12,H+.073,eyeZ+s*(size*.66+.083),.062,.068,.059);
  if(fox||owl||drake){
   const tip=[X-(drake?.93:.38),H+(fox?1.24:.86),s*.76];
   const a=[X+.32,H+.39,s*.18],c=[X+.24,H+.22,s*.69];
   body.tri(a,c,tip,coat);body.tri(c,tip,[X-.61,H+.19,s*.16],wing);
   body.tri([X+.32,H+.42,s*.29],[X+.27,H+.33,s*.59],[tip[0]+.19,tip[1]-.33,s*.63],light)
  }
  if(koi||fox){
   // Silk fork fins and contrasting tips of the twin brush tails.
   const tail=Array.from({length:7},(_,j)=>{
    const h=sin(j*.61)*.74+j*.09,x=-.93-j*.38,z=s*(.16+j*.23);
    const d=.07+sin(j*PI/6)*(fox?.47:.68);
    return [[x,h+d,z],[x,h-d,z]]
   });
   ribbon(body,tail.slice(0,5),coat,wing);ribbon(body,tail.slice(4),light,wing)
  }
  if(koi||drake||ray){
   for(let j=0;j<(lite?2:5);j++)point(j%2?gold:light,.45-j*.29,.24,s*(.66-j*.04),.083,.113,.091)
  }
  if(fox)for(const x of [-.67,.51]){
   point(coat,x,-.41,s*.29,.22,.31,.21);point(cream,x+.19,-.57,s*.29,.27,.16,.2)
  }
  if(bug)for(let j=0;j<3;j++){
   const x=.54-j*.46;
   body.tri([x,.1,s*.31],[x-.16,-.28,s*1.01],[x-.33,-.68,s*.68],gold)
  }
  // Hinged wing surfaces with different leading edges and primary fans.
  const span=ray?3.65:koi?1.89:fox?1.92:2.78;
  const width=bug?.6:owl?.88:koi?.59:.78;
  const n=lite?5:ultra?13:8;
  const vertex=(u,v)=>{
   const w=width*(.55+.68*sin(u*PI))*(1-u*u);
   const sweep=drake?.84*sin(u*PI)-u:ray?.55*sin(u*PI)-u*.49:fox?-.74*u:-.41*u*u;
   return [sweep+v*w,.13+.48*sin(u*PI)+.12*v+u*u*(ray?.72:.16),s*(.29+span*u)]
  };
  for(let j=0;j<n;j++){
   const t=j/n,u=(j+1)/n,a=vertex(t,1),b=vertex(u,1),c=vertex(t,-1),d=vertex(u,-1);
   const hue=drake?coat:ray||fox||bug?wing:light;
   B.tri(a,b,c,hue);B.tri(b,c,d,wing);
   const tip=vertex((u+t)/2,-1);
   tip[0]-=(owl?.78:ray?.19:.58)*(.58+sin(PI*t));
   tip[2]+=s*(owl?.57:.21);
   B.tri(c,d,tip,drake?coat:j%2?light:wing);
   if(!lite)B.tri(a,b,vertex(u,.78),light);
   if(ultra||j===3)B.tri(vertex(t,.32),vertex(u,.09),vertex(t,-.41),gold)
  }
 }
 group.add(body.finish(),pair[0].finish(),pair[1].finish());
 group.userData={base:ray?1.14:fox?1.07:.96,beat:bug?11:fox?6:ray?1.9:drake?2.7:4};
 return group
}

function model(Batch,entry,air,quality){
 const [name,hex]=entry.split(':'),coat='#'+hex,is=(...names)=>names.includes(name);
 const group=new Group(),body=new Batch(),pair=[new Batch(),new Batch()];
 const ball=(color,...args)=>body.part('ball',color,...args);
 const soft=(color,...args)=>body.part(quality==='lite'?'ball':'round',color,...args);
 const line=(...args)=>body.bar(...args);
 group.name=name;
 if(air){
  const wader=is('ibis','crane','heron'),bill=is('hornbill','macaw','puffin');
  const neck=wader?1.8:.69;
  const moth=is('glowmoth'),flash=moth?'#6fffe0':is('macaw','jay','roller')?'#1648a0':is('eagle','owl','pigeon')?cream:ink;
  pelt(body,'x',[[-1.2,.08,0,.01,.01],[-.71,0,0,.22,.19],[-.14,0,0,.42,.37],[.31,-.03,0,.46,.43],[.6,.03,0,.34,.29],[neck,.31,0,.17,.17]],10,coat,cream);
  soft(coat,neck,.31,0,.39,.36,.35);
  if(!moth)ball(bill?gold:wader?'#e34928':ink,neck+.44,.26,0,wader||bill?.57:.27,bill?.29:.11,.15);
  ball(is('macaw')?'#277fe6':coat,-.96,0,0,.65,.13,.39);
  for(const side of [-1,1]){
   if(moth)line(ink,[neck,.48,0],[1.17,.97,.42*side],.027);
   ball(cream,neck+.12,.39,.28*side,.21,.17,.09);
   ball(ink,neck+.14,.39,.34*side,.106,.124,.083);
   ball('#ffffff',neck+.18,.43,.41*side,.039,.039,.03);
   if(wader)line(ink,[-.44,0,.12*side],[-2.1,-.13,.13*side],.045);
   const wing=pair[+(side>0)],a=[.46,0,0],b=[-.75,0,0],c=[.25,.25,1.45*side],d=[-.94,.18,1.52*side],e=[-.5,.04,2.65*side];
   if(moth){
    for(const j of [-1,1]){
     wing.part('round',flash,j*.67,.05,side*1.16,.89,.13,j>0?1.39:1.07);
     wing.part('ball','#155c80',j*.77,.07,side*1.58,.57,.16,.62);
     wing.part('ball',cream,j*.75,.08,side*1.55,.34,.18,.38)
    }
    continue
   }
   wing.tri(a,b,c,coat);wing.tri(b,d,c,is('macaw')?gold:coat);
   wing.tri(c,d,e,flash);
   // Hand-shaped flight feathers overlap in a fan at the wrist.
   for(let i=0;i<6;i++){
    const root=[-.16-i*.13,.21,side*1.38],tip=[-.48-i*.24,.02,side*(2.84-i*.23)];
    const elbow=[tip[0]+.08,.12,tip[2]-side*.32];
    wing.tri(root,[root[0]+.29,.24,side*1.53],elbow,flash);
    wing.tri(root,elbow,tip,i%2?flash:coat);
    wing.tri(root,tip,[elbow[0]-.31,.09,elbow[2]],flash)
   }
  }
  group.scale.setScalar(is('condor','eagle','vulture')?1.33:is('robin','swallow','honeycreeper')?.64:.93)
 }else{
  const trunk=is('elephant','mammoth'),low=is('shellback','pangolin','monitor','tortoise','gecko'),fluffy=is('sheep','alpaca','poodle');
  const tall=is('llama','alpaca','camel','horse','donkey','deer','elk','gazelle');
  const h=low?.42:tall?1.93:1.29,H=h+(tall?1.33:low?.14:.56),X=tall?1.38:1.14;
  const size=is('sunhare','snowhare','redpanda')?.63:trunk?1.52:is('cat','hare','fox','monkey','badger','raccoon','gecko')?.68:is('yak','bison','muskox','bear','elk','camel','longhorn','horse')?1.13:.86;
  group.scale.setScalar(size);
  const dark=is('panda','fox','raccoon','horse','yak')?ink:coat;
  const slender=is('deer','gazelle','elk','fox','cat','coyote'),hoof=tall||is('goat','ibex','longhorn','sheep','bison','yak','muskox');
  const head=low?.76:1,belly=low?.45:trunk||fluffy?1.03:slender?.66:.83;
  const pale=slender||is('hare','dog','redpanda','raccoon','snowhare','sunhare','llama','horse','donkey');
  const width=slender?.635:.79;
  // Scapula, waist and hip reflect the animal's stance.
  pelt(body,'x',[
   [-1.48,h,0,.01,.02],[-1.32,h+.02,0,width*.64,belly*.68],[-.99,h+.05,0,width*.94,belly],
   [-.61,h+.05,0,width*.98,belly*.9],[-.28,h+.06,0,width*.91,belly*.82],
   [.26,h-.02,0,width,belly*.98],[.73,h,0,width,belly*1.05],[1.13,h,0,width*.76,belly*.78],[1.37,h,0,.04,.03]
  ],quality==='lite'?8:quality==='ultra'?16:12,coat,pale?cream:null);
  if(!low)pelt(body,'y',[
   [.69,h-belly*.38,0,.58,width*.79],[.77,h+.22,0,.66,width*.91],
   [X-.39,h+(H-h)*.49,0,tall?.51:.52,.43],[X-.22,H-.12,0,.4,.4],[X,H+.21,0,.29,.3]
  ],10,coat);
  // A wild ungulate has a long cheek and a narrower nose. Small
  // companions keep the rounder face and oversize, painted eyes.
  const playful=is('panda','redpanda','gecko','cat','sunhare','snowhare','hare','monkey','fox');
  const snout=hoof?.34:is('cat','hare','snowhare','sunhare')?.19:.24;
  pelt(body,'x',[
   [X-.63,H,0,.025,.025],[X-.48,H+.03,0,.44,.47*head],
   [X-.22,H+.04,0,.62,.63*head],[X+.13,H+.02,0,.67,.68*head],
   [X+.37,H-.01,0,.61,.58*head],[X+.54,H-.11,0,.5,.43*head],
   [X+.72,H-snout+.015,0,.35,.27],[X+.92,H-snout,0,.26,.19,pale?cream:coat],
   [X+1,H-snout,0,.02,.02,pale?cream:coat]
  ],quality==='lite'?8:quality==='ultra'?16:12,coat,pale?cream:null);
  if(!trunk)soft(ink,X+.94,H-snout+.085,0,.095,.103,.19);
  for(const s of [-1,1]){
   for(const j of [-1,1]){
    const leg=pair[+(s*j>0)],x=j*(low?1.02:.82),z=s*(low?.66:.39);
    const r=low?.15:trunk?.32:tall?.13:.2,bend=trunk||low?.22:1;
    const station=(dx,t,q,color)=>[x+dx*bend,h*t,z,q*r,q*r*.87,color];
    const sock=hoof&&!low?cream:dark;
    pelt(leg,'y',[
     station(0,1.19,1.06),station(j<0?-.06:0,.98,tall?2.6:1.65),
     station(j<0?.08:-.08,.74,tall?2.08:1.48),station(j<0?.12:-.06,.62,1.5),
     station(j<0?-.18:.03,.44,1.02),station(j<0?-.16:.02,.37,1.14,dark),
     station(-.06,.21,.77,sock),station(-.06,.14,.9,sock),
     [x+.04,.16,z,trunk?.34:.19,trunk?.34:.15,ink],
     [x+.06,.02,z,trunk?.35:.22,trunk?.34:.17,ink],[x+.06,.015,z,.01,.01,ink]
    ],7,coat)
   }
   if(is('raccoon','panda','badger'))ball(ink,X+.27,H+.09,s*.49,.31,.26,.18);
   const iris=is('fox','cat','lion','monitor','gecko')?'#ee9d2e':is('snowhare','dog','redpanda')?'#4abfc3':'#b76b36';
   const E=playful?1.31:hoof?.82:1;
   soft(ink,X+.43,H+.11,s*.52,.181*E,.223*E,.148);
   body.tri([X+.57,H+.23,s*.56],[X+.39,H+.31,s*.601],[X+.13,H+.39,s*.665],ink);
   body.tri([X+.31,H+.16,s*.651],[X+.41,H+.32,s*.598],[X+.13,H+.39,s*.665],ink);
   soft(iris,X+.49,H+.08,s*.599,.143*E,.168*E,.094);
   ball(ink,X+.51,H+.12,s*.633,.095*E,.12*E,.083);
   ball('#ffffff',X+.568,H+.183,s*.698,.062,.062,.046);
   ball('#fff4bd',X+.45,H-.003,s*.688,.037,.035,.024);
   if(playful){
    ball('#ed9e83',X+.21,H-.132,s*.639,.13,.068,.049);
    body.tri([X+.64,H-.25,s*.46],[X+.85,H-.25,s*.33],[X+.6,H-.186,s*.48],ink)
   }
   if(hoof&&!low){
    const base=[X-.37,H-.01,s*.54];
    for(let j=0;j<(quality==='ultra'?7:4);j++){
     const x=base[0]-.15*j,y=H-j*(H-h)*.19;
     body.tri([x,y+.21,s*.22],[x+.12,y-.26,s*.27],[x-.46,y-.36,s*.22],is('horse','donkey')?ink:coat)
    }
   }
   if(!low&&!trunk){
    ball(cream,X+.39,H-.112,s*.504,.224,.115,.122);
    body.tri([X+.65,H-.095,s*.525],[X+.12,H-.01,s*.627],[X+.26,H-.21,s*.638],cream)
   }
   if(trunk){
    ball(coat,.78,H,s*.62,.52,.75,.34);
    line(cream,[1.48,H-.28,s*.41],[2.38,H-.64,s*.52],.12);
    line(cream,[2.38,H-.64,s*.52],[2.67,H-.36,s*.56],.08)
   }else if(!low){
    if(is('panda','redpanda','bear')){
     soft(dark,X-.17,H+.55,s*.48,.243,.294,.255);
     ball('#945453',X-.01,H+.59,s*.55,.109,.179,.166)
    }else if(is('deer','gazelle','elk','llama','alpaca')){
     const tip=[X-.49,H+.84,s*1.05],a=[X-.19,H+.36,s*.29],b=[X-.15,H+.38,s*.88],c=[X-.26,H+.77,s*.63],d=[X-.54,H+.54,s*.66];
     body.tri(a,b,c,coat);body.tri(b,c,tip,coat);body.tri(d,tip,b,coat);body.tri(d,c,tip,coat);
     body.tri([X-.14,H+.44,s*.53],[X-.15,H+.45,s*.79],[X-.38,H+.762,s*.959],'#e99583')
    }else if(is('fox','cat','dog','coyote','horse','donkey','hare')){
     const l=is('hare')?1.25:is('donkey')?.86:.62;
     const tip=[X-.19,H+.38+l*.89,s*.56],a=[X+.1,H+.46,s*.18],b=[X+.05,H+.37,s*.61],c=[X-.38,H+.36,s*.37];
     body.tri(a,b,tip,coat);body.tri(b,c,tip,dark);body.tri(c,a,tip,coat);
     body.tri([X+.11,H+.52,s*.27],[X+.09,H+.47,s*.54],[X-.098,H+.38+l*.69,s*.515],'#ee927e')
    }else ball(dark,X-.23,H+.48,s*.42,.24,.25,.23)
   }
   if(is('deer','elk'))antlers(body,s,X,H+.4,is('elk')?1.3:1,'#92613b',cream);
   else if(is('longhorn','yak','muskox','bison'))horns(body,s,X,H+.28,false,cream,ink);
   else if(is('goat','ibex','gazelle'))line(cream,[X,H+.26,s*.36],[X-.38,H+1.38,s*.67],.12);
   if(is('gazelle','deer','longhorn','gecko','monitor','boar'))for(let i=0;i<9;i++){
    const t=i%2?.43:.19;
    ball(cream,i*.205-1.02,h+belly*t,s*width*(.966-.43*t*t),.115,.079,.05)
   }
  }
  if(trunk){
   line(coat,[1.7,H,0],[2,.36,0],.25);line(coat,[2,.36,0],[2.49,.47,0],.19)
  }
  if(is('deer','elk','gazelle'))pelt(body,'x',[[-1.08,h+.34,0,.19,.22],[-1.49,h+.16,0,.24,.18],[-1.66,h-.21,0,.01,.01]],8,coat,cream);
  if(is('sunhare','snowhare')){
   for(const s of [-1,1]){
    ball(coat,X-.13,H+.97,s*.38,.25,.86,.24);
    ball('#fba083',X+.02,H+1,s*.38,.14,.69,.15)
   }
   ball(cream,-1.39,h+.27,0,.49,.51,.49)
  }
  if(is('pangolin')){
   for(let j=-3;j<=3;j++)for(const s of [-1,0,1])
    body.part('cone',j%2?'#945939':'#d89349',j*.38,h+.77-s*s*.28,s*.51,.42,.82,.46);
   line(coat,[-1,h,0],[-2.8,.38,0],.39)
  }
  if(is('glowmoth')){
   for(const s of [-1,1]){
    ball('#30cfbe',.22,.39,s*.87,.93,.19,.89);
    ball('#fff68c',.28,.53,s*1.09,.34,.1,.35);
    line(ink,[.83,.53,0],[1.44,1.13,.45*s],.05)
   }
  }
  if(is('redpanda')){
   for(const s of [-1,1])ball(cream,X+.21,H+.28,s*.54,.27,.18,.16);
   for(let j=0;j<7;j++)ball(j%2?cream:coat,-1.34-j*.27,h+.13*j,0,.39,.37,.37)
  }
  if(is('shellback')){
   ball('#008377',-.15,h+.39,0,1.29,.91,.89);
   for(let j=-1;j<=1;j++)body.part('cone','#ffb47d',j*.5,h+1.29,0,.23,.81,.27)
  }
  if(fluffy)for(let i=-1;i<=1;i++)ball(coat,i*.69,h+.43,0,.74,.76,.91);
  if(is('panda')){
   for(const side of [-1,1])for(const leg of [-1,1]){
    ball(ink,.78*leg,h*.73,side*.47,.39,.51,.36)
   }
   pelt(body,'x',[[.34,h,0,.823,.86],[.63,h,0,.84,.93],[.94,h,0,.8,.85]],10,ink)
  }
  if(is('camel','bison','yak','muskox'))ball(coat,is('camel')?-.2:.58,h+.59,0,.82,.83,.74);
  if(is('lion')){
   soft('#84391f',.72,H,0,.51,.99,.99);
   for(let i=0;i<12;i++){
    const u=i*PI/6;
    body.tri([1,H+.61*cos(u-.42),.61*sin(u-.42)],[1,H+.61*cos(u+.42),.61*sin(u+.42)],[.48,H+1.28*cos(u),1.28*sin(u)],i%2?'#c25a24':'#89341e')
   }
  }
  if(is('tortoise')){
   soft('#754123',-.17,h+.18,0,1.28,.73,.99);
   for(const side of [-1,1])for(let j=-1;j<=1;j++)
    ball('#cc943d',j*.61-.19,h+.67-.15*j*j,side*.46,.36,.18,.32)
  }
  if(is('horse','donkey'))line(ink,[.24,h+.55,0],[1,H+.36,0],.28);
  if(is('fox','raccoon','cat','monkey','dog','coyote','gecko','monitor','horse','donkey','lion')){
   const end=low?.22:is('horse','donkey')?.54:h+1.02;
   const tail=[];
   for(let i=0;i<8;i++){
    const color=is('raccoon')&&i%2?ink:is('fox')&&i>3?cream:is('horse','donkey')?dark:coat;
    const radius=is('fox','raccoon')?.21+.21*sin(i*.6):.19;
    const q=i===7?.012:i===6?.12:radius;
    tail.push([-1.18-i*.23,h+(end-h)*i/7-.31*sin(i*.5),.17*sin(i*.7),q,q,color])
   }
   pelt(body,'x',tail,8,coat)
  }
 }
 group.add(body.finish(),pair[0].finish(),pair[1].finish());
 const coatMat=group.children[0].material.clone();
 for(const part of group.children)part.material=coatMat;
 const crest=new Batch();
 if(!air)for(let j=-1;j<=1;j++){
  const a=j*.41;
  crest.tri([a-.13,.12,0],[a+.13,.12,0],[a-.35,.48+.17*cos(j*3),0],'#ffe39c');
  crest.part('ball','#fff3c3',a-.35,.5+.17*cos(j*3),0,.09,.09,.09)
 }
 else for(const sign of [-1,1])crest.tri([0,0,0],[sign*.5,.13,-1.2],[sign*.32,0,-3.2],'#a9ffff');
 const trim=crest.finish();
 trim.material=trim.material.clone();trim.position.y=air?0:is('monitor','tortoise','gecko')?.81:is('llama','alpaca','camel','horse','donkey','deer','elk','gazelle')?2.55:1.97;
 group.add(trim);group.userData.base=group.scale.x;
 return group
}

// Reuse a single cast. Paths are anchored to the world, never the camera.
export function regionalWildlife(Batch,scene,elevation,nearby){
 let current,cast=[],key,paths=[],lastX,lastZ,quality;
 function populate(b){
  for(const a of cast){
   scene.remove(a);
   // The three-part flyer uses the shared base material.
   if(a.children[3]){a.children[0].material.dispose();a.children[3].material.dispose()}
   for(const part of a.children)part.geometry.dispose()
  }
  current=b;key=null;paths=[];
  cast=b?residents[b.fauna||b.culture].split(' ').map((entry,i)=>model(Batch,entry,i===2,quality)):[];
  if(b){
   const species=b.cold?'snowhare:fff7ea':b.dry?'sunhare:f6c777':
    ['coral','palm','canal'].includes(b.type)?'shellback:57b7af':
    ['forest','sakura','pine'].includes(b.type)?'redpanda:de5626':
    ['spore','crystal','sky'].includes(b.type)?'glowmoth:ffee71':'pangolin:c47a41';
   for(const size of [1,.61]){
    const animal=model(Batch,species,species.startsWith('glowmoth'),quality);
    animal.userData.base*=size;cast.push(animal)
   }
  }
  if(b)cast.push(skyAnimal(Batch,b,quality));
  for(const a of cast){a.visible=false;scene.add(a)}
 }
 function locate(b,x,z){
  lastX=x;lastZ=z;
  // Keep the fort's enclosed drill ground and gate clear of wildlife.
  if(b.sites.some(s=>s.kind==='fort'&&Math.abs(x-s.x)<105&&Math.abs(z-s.z)<110)){key='fort-empty';paths=[];return}
  let ax=Math.round(x/384)*384,az=Math.round(z/384)*384,d=155,street=false;
  for(const s of b.districts){
   const dist=hypot(x-s.x,z-s.z);
   if(dist<d){ax=s.x;az=s.z;d=dist;street=s.kind==='town'}
  }
  if(!street&&d===155&&(hypot(ax-x,az-z)>155||b.sites.some(s=>hypot(ax-s.x,az-s.z)<305))){
   key='empty';paths=[];return
  }
  const id=ax+','+az;
  if(id===key)return;
  key=id;paths=[];
  const blocks=nearby.get(b)?.blocks||[];
  for(const side of [-1,1]){
   for(const [u,v] of [[8,side<0?41:22],[7,5],[8,-21],[26,6],[41,-6],[62,22],[17,42],[32,-55]]){
    const X=ax+u*side,Z=az+v;
    if(coastDistance(b,X,Z)<10||blocks.some(([a,c,r])=>(a-X)**2+(c-Z)**2<(r+5.5)**2))continue;
    const h=elevation(b,X,Z);
    if(Math.abs(h-elevation(b,X+3,Z+3))>1.7||Math.abs(h-elevation(b,X-3,Z-3))>1.7)continue;
    paths[+(side>0)]=[X,Z];break
   }
  }
  paths[2]=[ax,az,street];
  const ring=b.name.endsWith(' Ring');
  paths[5]=ring?[4,b.name==='Heron Ring'?-112:112]:[ax,az+(street?31:0)];
  // Leave busy town squares to pedestrians. Find a sheltered pair of
  // feeding grounds for an adult and its young further along the trail.
  for(const [u,v] of [[-8,59],[8,-63],[19,13],[-21,22],[14,-32],[-41,-6]]){
   const X=ax+u,Z=az+v;
   if(coastDistance(b,X,Z)<17||blocks.some(([a,c,r])=>hypot(a-X,c-Z)<r+10))continue;
   if(Math.abs(elevation(b,X+5,Z)-elevation(b,X-5,Z))>3)continue;
   paths[3]=[X,Z];paths[4]=[X+4,Z+2];break
  }
 }
 let phase=0,previous;
 return Object.assign((time,land,X,Z,m=wild,preset='balanced')=>{
  phase+=Math.min(.25,Math.max(0,time-(previous??time)))*m.speed;
  previous=time;
  const t=phase;
  const b=land?.culture?land:null;
  if(b!==current||preset!==quality){quality=preset;populate(b)}
  if(!b)return;
  const x=X-b.x,z=Z-b.y;
  if(!key||hypot(lastX-x,lastZ-z)>12)locate(b,x,z);
  for(let i=0;i<cast.length;i++){
   const actor=cast[i],path=paths[i];
   actor.visible=!!path;
   if(!path)continue;
   const [u,v]=path,[body,left,right,crest]=actor.children;
   if(i===5){
    // A shallow oval above the open avenue, away from the
    // pedestrian route. Bank into each turn and glide between strokes.
    const a=t*.55,px=u+2.6*cos(a),pz=v+8*sin(a),wave=sin(actor.userData.beat*t);
    const h=elevation(b,px,pz)+7.65+1.09*sin(2*a)+.16*wave;
    actor.position.set(b.x+px,h,b.y+pz);
    actor.rotation.set(.19*cos(a),Math.atan2(-8*cos(a),-2.6*sin(a)),-.095*sin(2*a),'YXZ');
    const bend=wave*(.31+.24*cos(1.6*t))-.18;
    left.rotation.x=bend;right.rotation.x=-bend;
    actor.scale.setScalar(actor.userData.base*(1+.1*m.play));
    continue
   }
   const {dark,magic,play,power}=m;
   const pulse=.5+.5*sin(2*t+i);
   const mat=body.material;
   mat.color.setRGB(1,1,1).lerp(m.stone,power*.61);
   if(mat.emissive)mat.emissive.copy(m.glow).multiplyScalar((.018+.058*pulse)*power);
   crest.visible=power>.07;
   crest.scale.setScalar(power*(.86+.17*pulse));
   if(crest.material.emissive)crest.material.emissive.copy(m.glow).multiplyScalar(.46+.54*pulse);
   actor.scale.set(1+play*.21,1+dark*.41+play*.12*sin(t*6),1+play*.21).multiplyScalar(actor.userData.base);
   if(i===2||actor.name==='glowmoth'){
    const a=t*.38+b.id+i,r=i>2?4:path[2]?6:22,px=u+r*sin(a),pz=v+(i>2?4:22)*cos(a);
    actor.position.set(b.x+px,elevation(b,px,pz)+(i>2?4:path[2]?10:32)+2*sin(2*a),b.y+pz);
    actor.rotation.set(.16,Math.atan2(22*sin(a),r*cos(a)),.04*cos(a),'YXZ');
    left.rotation.x=sin(7*t)*(.44+.29*cos(a*3));right.rotation.x=-left.rotation.x
   }else{
    const a=t*(i?.53:.42)+(i>2?i*.3:i*PI)+b.id*.5,px=u+1.84*sin(a),pz=v+2.53*cos(a);
    const stride=sin(t*(i?6:5)+i);
    actor.position.set(b.x+px,elevation(b,px,pz),b.y+pz);
    actor.rotation.y=Math.atan2(2.53*sin(a),1.84*cos(a));
    actor.position.y+=magic*(.46+.42*sin(t*3+i))+play*Math.abs(stride)*.74;
    body.position.y=.056*stride*stride;
    body.rotation.z=.047*sin(2*a);
    left.position.x=.18*stride;right.position.x=-left.position.x;
    left.position.y=.13*Math.max(0,cos(t*(i?6:5)+i));right.position.y=.13*Math.max(0,-cos(t*(i?6:5)+i))
   }
  }
 },{all:()=>cast,bodies:()=>cast.map((a,i)=>[a,a.userData.base*1.7,i]).filter(([a,,i])=>a.visible&&i!==2&&i!==5&&a.name!=='glowmoth')})
}
