import {resident} from './waterfront.js';
import {Group} from 'three';
const {sin,cos,PI,hypot,atan2}=Math;
// Each traveler has one home and a circuit down the market avenue.
// Only the local traveler needs a mesh or a running animation.
const journal=[
 [0,'Rin Vale','silk painter','c6315b','232242','human'],
 [1,'Etna','orchid breeder','396891','e28e42','human'],
 [4,'Taro Venn','kite racer','199a8e','34223f','reach'],
 [5,'Cala','pearl diver','284885','125165','reef'],
 [8,'Bram Tern','sky courier','703378','f2cf6b','centaur'],
 [11,'Nell Rivet','clockmaker','be5325','183045','human'],
 [15,'Linden','seed keeper','2c7745','49653b','grove'],
 [16,'Ossa','moth warden','5e315e','bacbf9','human'],
 [18,'Juno Quill','glassblower','2286a8','823147','human'],
 [24,'Fen Snow','trail guide','5061bf','532e25','human'],
 [26,'Alder','choir master','663550','b8d8d4','giant'],
 [32,'Lumi','prism cutter','334bab','96edec','gem'],
 [37,'Pip Ember','bell founder','b83f32','a65b2a','dwarf'],
 [41,'Veya','volcano scout','802435','f9a62c','human'],
 [54,'Kest','wind reader','3b749a','322136','human'],
 [63,'Della','lock engineer','5c4f91','be6028','dwarf'],
 [66,'Iri Finch','festival drummer','b12e56','271933','human'],
 [68,'Maro','shell carver','326c82','3555a9','reef'],
 [73,'Elo','cloud surveyor','557fc9','e3a977','plume'],
 [77,'Morel','spore farmer','926131','743f32','moss'],
 [91,'Ash Fern','vine weaver','378a68','664230','reach'],
 [98,'Sol Vesper','tide historian','2c5378','b19b88','human'],
 [105,'Zia','spice broker','be3760','251f32','reach'],
 [114,'Oris','mirror smith','6072c7','dce5f5','gem']
];
export function travelers(scene,Batch,at,islands){
 const list=journal.map(([id,name,role,coat,hair,kind],style)=>{
  const b=islands[id],s=b.sites.find(s=>s.kind==='town');
  return {id,name,role,coat:'#'+coat,hair:'#'+hair,kind,style,x:b.x+s.x,z:b.y+s.z}
 });
 const sea=islands[7],anchor=sea.y+sea.h*1.6;
 const vessel={id:7,name:'Golden Oriole',role:'mail ship',x:sea.x,z:anchor,boat:true};
 list.push(vessel);
 const homes=new Map(list.map(o=>[o.id,o]));
 let actor,owner;
 function route(o,t){
  const a=o.boat?t*.084:t*(.118+.006*(o.style%5))+o.style;
  const dx=o.boat?66:1.74,dz=o.boat?36:24;
  return {x:o.x+dx*cos(a),z:o.z+dz*sin(a),yaw:atan2(-dx*sin(a),dz*cos(a))}
 }
 function meet(o,t){
  const {x,z,yaw}=route(o,t),dist=o.boat?56:o.kind==='giant'?18:10;
  return {x:x+(o.boat?33:0),y:z+(o.boat?dist:Math.sign(cos(yaw)||1)*dist),
    yaw:o.boat?-.53:cos(yaw)>=0?0:PI,pitch:o.boat?.27:o.kind==='dwarf'?.59:o.kind==='giant'?.2:.47}
 }
 function update(t,b,x,z){
  const o=b?homes.get(b.id):vessel;
  if(actor)actor.visible=false;
  if(!o||hypot(x-o.x,z-o.z)>(o.boat?520:173))return '';
  if(owner!==o){
   if(actor){scene.remove(actor);actor.traverse(m=>{if(m.isMesh)m.geometry.dispose()});if(!owner.boat)actor.children[0].material.dispose()}
   actor=o.boat?oriole(Batch):resident(Batch,12+o.style,b,o.kind,o);
   scene.add(actor);owner=o
  }
  const p=route(o,t);
  actor.visible=true;actor.rotation.y=p.yaw;
  if(o.boat){
   actor.position.set(p.x,.35*sin(1.55*t),p.z);actor.rotation.z=.045*sin(t*1.2)
  }else{
   actor.position.set(p.x,at(b,p.x-b.x,p.z-b.y)+.12,p.z);
   actor.userData.stride.value=.36*sin(4.4*t)*hypot(.14*sin(p.yaw),cos(p.yaw));
   actor.userData.blink.value=Math.max(0,1-Math.abs((t+o.style)%4.4-1.21)*13)
  }
  return hypot(x-p.x,z-p.z)<(o.boat?115:32)?o.name+' · '+o.role:''
 }
 return {list,update,meet,route}
}
function oriole(Batch){
 const g=new Group(),B=new Batch(),gold='#ffc64c',ink='#182843',silk='#eb5943';
 for(const sign of [-1,1]){
  B.part('round',ink,sign*4,1,0,2.2,3,15);
  B.part('round',gold,sign*4,2.5,0,2.35,1.4,15.4);
  B.bar(gold,[sign*4,3,10],[sign*3,7,16],.47);
  for(let i=0;i<5;i++)B.part('ball','#66ddea',sign*6,1,4*i-8,.39,.5,.5);
  for(let i=0;i<8;i++){
   const p=(a,r)=>[sign*(.32+r*(10-7*a)),6+18*a,3-7*a+4*sin(a*PI)*r];
   const a=i/8,d=a+.125,c=i===0||i===7?gold:i===4?ink:silk;
   B.tri(p(a,0),p(a,1),p(d,1),c);B.tri(p(d,1),p(d,0),p(a,0),c)
  }
 }
 B.part('box','#9b492e',0,3.65,0,11,.9,18);
 B.bar(ink,[0,3,3],[0,26,-5],.38);
 B.part('ball',gold,0,26,-5,.9,.9,.9);
 B.tri([0,26,-5],[0,23,-4],[0,25,-15],gold);
 g.add(B.finish());return g
}
