import {Group} from 'three';
const {sin,cos,hypot,PI}=Math;

// One small reusable pool. Offshore animals surface along the course of
// the boat, while the land encounters are fixed to local patches.
export function encounters(scene,Batch,elevation){
 function swimmer(orca){
  const B=new Batch(),back=orca?'#172238':'#407599',belly='#e1fdff';
  B.part('round',back,0,0,0,1.12,1,3);
  B.part('round',belly,0,-.41,.55,.92,.67,2.43);
  if(!orca)B.part('ball',back,0,-.17,2.99,.49,.29,.86);
  B.part('ball',back,0,0,-2.47,.59,.48,1.85);
  B.tri([0,.9,.55],[0,orca?3:1.87,-1.14],[0,.71,-1.28],back);
  for(const s of [-1,1]){
   B.tri([0,0,-3],[s*1.74,0,-4.3],[0,0,-4.14],back);
   B.tri([s*.8,0,1.1],[s*2,-.65,-.67],[s*.9,-.47,-.47],back);
   B.part('ball',orca?belly:'#142336',s*.87,.16,1.77,.105,orca?.27:.09,orca?.53:.13)
  }
  return B.finish()
 }
 const pod=[swimmer(false),swimmer(false),swimmer(true)];
 pod[2].scale.setScalar(1.96);
 // Stagger the launches and rotate each fish along its ballistic arc.
 const shoal=new Batch();
 shoal.part('ball','#48d9ed',0,0,0,.26,.36,.94);
 for(const s of [-1,1]){
  shoal.tri([0,0,.45],[s*1.05,.32,-.7],[0,0,-.4],'#b6fffa');
  shoal.tri([0,0,-.55],[0,s*.43,-1.41],[0,0,-1.19],'#ffb548')
 }
 const fish=shoal.finish(),school=Array.from({length:8},()=>fish.clone());
 const crab=new Batch();
 crab.part('ball','#ff5631',0,.42,0,.81,.41,.59);
 for(const s of [-1,1]){
  for(let i=-1;i<=1;i++)crab.bar('#cd361c',[s*.42,.34,i*.24],[s*1.22,0,i*.53],.094);
  crab.part('ball','#ff7431',s*.81,.61,.64,.32,.31,.35);
  crab.part('ball','#2f1e28',s*.25,.74,.31,.11,.15,.11)
 }
 const sand=crab.finish();
 function flier(kind){
  const group=new Group(),c=['#ff9930','#66edf7','#36253c'][kind];
  for(const s of [-1,1]){
   const B=new Batch(),w=[.66,.98,1.67][kind];
   B.tri([0,0,.34],[s*w,0,.64],[s*w*.7,0,-.22],c);
   B.tri([0,0,.36],[s*w*.71,0,-.22],[0,0,-.62],c);
   B.tri([0,0,.34],[s*w,0,.64],[s*w*.92,0,.83],kind===1?'#dafefe':'#372036');
   B.part('ball','#272535',0,0,0,.08,.09,kind===1?.81:.44);
   group.add(B.finish())
  }
  return group
 }
 const air=[flier(0),flier(1),flier(2)];
 const actors=[...pod,...school,sand,...air];
 for(const o of actors){scene.add(o);o.visible=false}
 let ax,az,land,heading,started;
 return (t,b,x,z,night,dir,offshore)=>{
  for(const o of actors)o.visible=false;
  if(b?.type==='ridge')return;
  const distance=hypot(x-ax,z-az);
  if(b!==land||ax===undefined||distance>(b?48:168)){
   started=t;
   ax=x;az=z;land=b;heading=dir
  }
  if(!b){
   if(offshore<220)return;
   // Fade a pod below the waterline before relocating. Fast sailing
   // naturally outruns surfacing animals.
   const submerge=7*Math.max(0,1-(t-started)*2,((distance||0)-96)/60);
   const orca=cos(ax*.0008+az*.0004)>.32;
   for(const [i,f] of school.entries()){
    const leap=((t+ax*.003+az*.005+100)%8.3)-i*.107;
    if(leap>1.28||leap<0)continue;
    const u=23+9*leap+i*.8,v=9+6*sin(i*2.3);
    const h=9.6*leap*(1.28-leap)-.37-submerge;
    f.visible=h>-.64;
    f.position.set(ax+u*cos(heading)-v*sin(heading),h,az+u*sin(heading)+v*cos(heading));
    f.rotation.set(-Math.atan2(9.6*(1.28-2*leap),9),PI/2-heading,0,'YXZ')
   }
   for(let i=0;i<3;i++){
    if(i===2?!orca:i<2&&orca)continue;
    const o=pod[i],a=t*(i===2?.64:1.34)+i*.49;
    const u=34+25*sin(a*.51)+i*5,v=18*cos(a*.51)-i*7;
    const h=sin(a)*(i===2?2.7:3.64)-submerge;
    if(h<-.95)continue;
    o.position.set(ax+u*cos(heading)-v*sin(heading),h,az+u*sin(heading)+v*cos(heading));
    o.rotation.set(-.55*cos(a),PI/2-heading+Math.atan2(18*sin(a*.51),25*cos(a*.51)),0,'YXZ');
    o.visible=true
   }
   return
  }
  const u=ax-b.x,v=az-b.y,d=coastDistance(b,u,v);
  if(d<36){
   const X=u+5*cos(t*.81),Z=v+5*sin(t*.63);
   if(coastDistance(b,X,Z)>2&&!quay(b,X,Z)&&!b.cold){
    sand.visible=true;sand.position.set(b.x+X,elevation(b,X,Z),b.y+Z)
   }
   return
  }
  if(b.cold)return;
  const k=night>.47?2:b.wet?1:0,a=t*(k===2?1.28:.71),o=air[k];
  const X=u+10*sin(a),Z=v+7*cos(a*.71);
  o.position.set(b.x+X,elevation(b,X,Z)+(k===2?11:2.5)+sin(a*2),b.y+Z);
  o.visible=true;o.rotation.y=Math.atan2(10*cos(a),-4.97*sin(a*.71));
  o.children[0].rotation.z=.83*sin(t*(k===1?36:13));o.children[1].rotation.z=-o.children[0].rotation.z
 }
}
