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
function model(Batch,entry,air){
 const [name,hex]=entry.split(':'),coat='#'+hex,is=(...names)=>names.includes(name);
 const group=new Group(),body=new Batch(),pair=[new Batch(),new Batch()];
 const ball=(color,...args)=>body.part('ball',color,...args);
 const line=(...args)=>body.bar(...args);
 group.name=name;
 if(air){
  const wader=is('ibis','crane','heron'),bill=is('hornbill','macaw','puffin');
  const neck=wader?1.8:.69;
  ball(coat,0,0,0,.95,.39,.41);
  line(coat,[.34,0,0],[neck,.31,0],.16);
  ball(coat,neck,.31,0,.39,.36,.35);
  ball(bill?gold:wader?'#e34928':ink,neck+.44,.26,0,wader||bill?.57:.27,bill?.29:.11,.15);
  ball(is('macaw')?'#277fe6':coat,-.96,0,0,.65,.13,.39);
  for(const side of [-1,1]){
   ball(ink,neck+.1,.39,.31*side,.077,.077,.077);
   if(wader)line(ink,[-.44,0,.12*side],[-2.1,-.13,.13*side],.045);
   const wing=pair[+(side>0)],a=[.46,0,0],b=[-.75,0,0],c=[.25,.25,1.45*side],d=[-.94,.18,1.52*side],e=[-.5,.04,2.65*side];
   wing.tri(a,b,c,coat);wing.tri(b,d,c,is('macaw')?gold:coat);
   wing.tri(c,d,e,is('macaw','jay','roller')?'#1648a0':is('eagle','owl','pigeon')?cream:ink)
  }
  group.scale.setScalar(is('condor','eagle','vulture')?1.33:is('robin','swallow','honeycreeper')?.64:.93)
 }else{
  const trunk=is('elephant','mammoth'),low=is('shellback','pangolin','monitor','tortoise','gecko'),fluffy=is('sheep','alpaca','poodle');
  const tall=is('llama','alpaca','camel','horse','donkey','deer','elk','gazelle');
  const h=low?.42:tall?1.93:1.29,H=h+(tall?1.33:low?.14:.56),X=tall?1.38:1.14;
  const size=is('sunhare','snowhare','redpanda')?.63:trunk?1.52:is('cat','hare','fox','monkey','badger','raccoon','gecko')?.68:is('yak','bison','muskox','bear','elk','camel','longhorn','horse')?1.13:.86;
  group.scale.setScalar(size);
  const dark=is('panda','fox','raccoon','horse','yak')?ink:coat;
  ball(coat,0,h,0,1.48,low?.45:trunk||fluffy?1.03:.83,.79);
  line(coat,[.61,h,0],[X,H,0],tall?.42:.52);
  ball(coat,X,H,0,.69,.65,.64);
  ball(is('lion','fox','cat','dog','horse','panda','llama')?cream:coat,X+.48,H-.17,0,.48,.35,.44);
  if(!trunk)ball(ink,X+.87,H-.11,0,.14,.13,.23);
  for(const s of [-1,1]){
   for(const j of [-1,1]){
    const leg=pair[+(s*j>0)],x=j*(low?1.02:.82),z=s*(low?.66:.39);
    leg.bar(dark,[x,h,z],[x,.13,z],low?.15:trunk?.32:tall?.13:.2);
    leg.part('ball',ink,x+.05,.13,z,trunk?.33:.24,.16,trunk?.34:.2)
   }
   if(is('raccoon','panda','badger'))ball(ink,X+.27,H+.09,s*.49,.31,.26,.18);
   ball(ink,X+.4,H+.11,s*.51,.129,.154,.14);
   ball('#ffffff',X+.45,H+.17,s*.628,.05,.05,.05);
   if(trunk){
    ball(coat,.78,H,s*.62,.52,.75,.34);
    line(cream,[1.48,H-.28,s*.41],[2.38,H-.64,s*.52],.12);
    line(cream,[2.38,H-.64,s*.52],[2.67,H-.36,s*.56],.08)
   }else if(!low){
    if(is('fox','cat','dog','coyote','horse','donkey','hare')){
     const l=is('hare')?1.25:is('donkey')?.86:.62;
     body.part('cone',coat,X-.13,H+.4+l*.34,s*.35,.29,l,.29)
    }else ball(dark,X-.23,H+.48,s*.42,.24,.25,.23)
   }
   if(is('goat','ibex','gazelle','longhorn','yak','muskox','bison','elk','deer')){
    const out=is('longhorn','yak','muskox','bison'),tip=[X-.38,H+(out?.62:1.38),s*(out?1.63:.67)];
    line(cream,[X,H+.26,s*.36],tip,.12);
    if(out||is('deer','elk'))line(cream,tip,[X-.16,tip[1]+.52,tip[2]+s*.18],.074);
    if(is('deer','elk'))for(let i=0;i<2;i++)line(cream,[X-.18,H+.81+i*.27,s*.54],[X+.21,H+1.19+i*.31,s*.65],.074)
   }
   if(is('gazelle','deer','longhorn','gecko','monitor','boar'))for(let i=0;i<4;i++)ball(cream,i*.46-.75,h+.2*(i%2),s*.7,.15,.13,.1)
  }
  if(trunk){
   line(coat,[1.7,H,0],[2,.36,0],.25);line(coat,[2,.36,0],[2.49,.47,0],.19)
  }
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
  if(is('camel','bison','yak','muskox'))ball(coat,is('camel')?-.2:.58,h+.59,0,.82,.83,.74);
  if(is('lion'))ball('#84391f',.78,H,0,.61,.99,.99);
  if(is('tortoise'))ball('#8e632c',-.17,h+.18,0,1.28,.73,.99);
  if(is('horse','donkey'))line(ink,[.24,h+.55,0],[1,H+.36,0],.28);
  if(is('fox','raccoon','cat','monkey','dog','coyote','gecko','monitor','horse','donkey','lion')){
   const end=low?.22:is('horse','donkey')?.54:h+1.02;
   for(let i=0;i<6;i++){
    const color=is('raccoon')&&i%2?ink:is('fox')&&i>3?cream:dark;
    ball(color,-1.18-i*.25,h+(end-h)*i/5,0,.35,is('fox')?.38:.2,is('fox')?.38:.2)
   }
  }
 }
 group.add(body.finish(),pair[0].finish(),pair[1].finish());
 const coatMat=group.children[0].material.clone();
 for(const part of group.children)part.material=coatMat;
 const crest=new Batch();
 if(!air)for(let j=-1;j<=1;j++)crest.part('cone','#ffdf99',j*.46,.52,0,.18,1.2-.25*Math.abs(j),.17);
 else for(const sign of [-1,1])crest.tri([0,0,0],[sign*.5,.13,-1.2],[sign*.32,0,-3.2],'#a9ffff');
 const trim=crest.finish();
 trim.material=trim.material.clone();trim.position.y=air?0:is('monitor','tortoise','gecko')?.81:is('llama','alpaca','camel','horse','donkey','deer','elk','gazelle')?2.55:1.97;
 group.add(trim);group.userData.base=group.scale.x;
 return group
}

// Reuse a single cast. Paths are anchored to the world, never the camera.
export function regionalWildlife(Batch,scene,elevation,nearby){
 let current,cast=[],key,paths=[],lastX,lastZ;
 function populate(b){
  for(const a of cast){
   scene.remove(a);a.children[0].material.dispose();a.children[3].material.dispose();
   for(const part of a.children)part.geometry.dispose()
  }
  current=b;key=null;paths=[];
  cast=b?residents[b.culture].split(' ').map((entry,i)=>model(Batch,entry,i===2)):[];
  if(b){
   const species=b.cold?'snowhare:fff7ea':b.dry?'sunhare:f6c777':
    ['coral','palm','canal'].includes(b.type)?'shellback:57b7af':
    ['forest','sakura','pine'].includes(b.type)?'redpanda:de5626':
    ['spore','crystal','sky'].includes(b.type)?'glowmoth:ffee71':'pangolin:c47a41';
   for(const size of [1,.61]){
    const animal=model(Batch,species,species.startsWith('glowmoth'));
    animal.userData.base*=size;cast.push(animal)
   }
  }
  for(const a of cast){a.visible=false;scene.add(a)}
 }
 function locate(b,x,z){
  lastX=x;lastZ=z;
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
 return (time,land,X,Z,m=wild)=>{
  phase+=Math.min(.25,Math.max(0,time-(previous??time)))*m.speed;
  previous=time;
  const t=phase;
  const b=land?.culture?land:null;
  if(b!==current)populate(b);
  if(!b)return;
  const x=X-b.x,z=Z-b.y;
  if(!key||hypot(lastX-x,lastZ-z)>12)locate(b,x,z);
  for(let i=0;i<cast.length;i++){
   const actor=cast[i],path=paths[i];
   actor.visible=!!path;
   if(!path)continue;
   const [u,v]=path,[body,left,right,crest]=actor.children;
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
 }
}
