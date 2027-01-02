import {resident} from './waterfront.js';
import {Group} from 'three';
const {sin,cos,PI,hypot,atan2}=Math;
// Each traveler has one home and an optional overseas market.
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
// A quiet line for each visitor, in journal order.
const voices=[
 "I dye silk twice. Once in tea, once in morning light.",
 "Hold still. There’s a very rare pollinator on your hat.",
 "First one past the harbor wall buys the other a kite!",
 "I can hear a cracked pearl before I see it.",
 "Letters fly faster when you leave out the apologies.",
 "This watch runs a minute fast. I like having time to spare.",
 "A forest can fit in that little pocket of yours.",
 "Don’t bring a torch. The moths will show us the way.",
 "You can blow a whole sunset into a bottle here.",
 "Follow my footprints. Especially where they stop.",
 "Hear that echo? That’s our lowest voice warming up.",
 "A good prism splits the light. A great one puts it back.",
 "I keep the first bell I ever cast. Terrible sound.",
 "If the ash falls sideways, start running.",
 "Count the gusts between the banners. That’s tomorrow’s weather.",
 "The canal rises exactly one thumb before the tide turns.",
 "Your footsteps are half a beat ahead. I like it.",
 "This shell still sings the tune my sister taught it.",
 "I’ve drawn this cloud three times. It refuses to sit still.",
 "The violet caps go in the soup. The blue ones get names.",
 "Try this knot. The harder the wind pulls, the tighter it holds.",
 "I found a whole missing year in the tide marks.",
 "One pinch for warmth. Two for courage.",
 "I leave one corner of every mirror unpolished. A little mystery."
];
const passages=new Map([[4,22],[11,9],[26,36],[37,30],[54,47],[63,42],[66,43],[77,67]]);
const market=b=>{
 const s=b.sites.find(s=>s.kind==='town');
 return {id:b.id,x:b.x+s.x,z:b.y+s.z}
};
const berth=b=>({x:b.x+b.port.x,z:b.y+b.port.shore+b.port.sign*400});
export function travelers(scene,Batch,at,islands){
 const list=journal.map(([id,name,role,coat,hair,kind],style)=>{
  const b=islands[id],dest=islands[passages.get(id)];
  return {...market(b),name,role,coat:'#'+coat,hair:'#'+hair,kind,style,line:voices[style],
   trip:dest&&{away:market(dest),a:berth(b),b:berth(dest)}}
 });
 const sea=islands[7];
 const vessel={id:7,name:'Golden Oriole',role:'mail ship',x:sea.x,z:sea.y+sea.h*1.6,boat:true};
 list.push(vessel);
 const homes=new Map(),sailors=[vessel];
 for(const o of list)if(!o.boat){
  homes.set(o.id,o);
  if(o.trip){homes.set(o.trip.away.id,o);sailors.push(o)}
 }
 // One six-minute day. Derive the passage from the clock, without
 // pathfinding or stepping characters on distant islands.
 function route(o,t){
  if(o.boat){
   const a=t*.084;
   return {x:o.x+66*cos(a),z:o.z+36*sin(a),yaw:atan2(-66*sin(a),36*cos(a)),sailing:true,to:7}
  }
  let stop=o;
  const hour=(t+o.style*37)%360;
  if(o.trip){
   const {away,a,b}=o.trip;
   if(hour>=90&&hour<180||hour>=270){
    const out=hour<180,u=(hour%90)/90,f=out?u:1-u;
    return {x:a.x+(b.x-a.x)*f,z:a.z+(b.z-a.z)*f,yaw:atan2(b.x-a.x,b.z-a.z)+(out?0:PI),
     sailing:true,to:out?away.id:o.id}
   }
   if(hour>=180)stop=away
  }
  const period=34+o.style%7*4,cycle=(t+o.style*7)%period;
  const rest=cycle<5,angle=(Math.max(0,cycle-5)/(period-5))*PI*2+o.style;
  const dx=1.1+o.style%4*.4,dz=16+o.style%6*2;
  return {x:stop.x+dx*cos(angle),z:stop.z+dz*sin(angle),yaw:atan2(-dx*sin(angle),dz*cos(angle)),id:stop.id,rest}
 }
 function where(o,t){
  const p=route(o,moment(o,t));
  return (p.sailing?(o.boat?'Off ':'Sailing to '):'')+islands[p.to??p.id].name
 }
 let actor,owner,onShip,passenger,arriving,started,lastQuality;
 function moment(o,t){
  if(o!==arriving||t<started||t>=started+21)return t;
  const age=t-started;
  // Coast back to world time after the guide encounter.
  if(age<7)return started;
  const u=(age-7)/14;
  return t-7*(1-u)*(1-u)*(1+2*u)
 }
 function meet(o,t,hold=false){
  const p=route(o,t),{x,z,yaw,sailing}=p,dist=sailing?56:o.kind==='giant'?18:10;
  if(hold){arriving=o;started=t}
  return {x:x+(sailing?33:0),y:z+(sailing?dist:Math.sign(cos(yaw)||1)*dist),
   yaw:sailing?-.53:cos(yaw)>=0?0:PI,pitch:sailing?.29:o.kind==='dwarf'?.59:o.kind==='giant'?.2:.47}
 }
 function update(t,b,x,z,quality){
  if(actor)actor.visible=false;
  let o,p;
  // Hold the guide encounter briefly so a fast ship cannot outrun the camera.

  if(b){
   o=homes.get(b.id);
   if(!o||typeof Play!=='undefined'&&Play.on&&Play.hides(o.name))return '';
   p=route(o,moment(o,t));
   if(p.id!==b.id||hypot(x-p.x,z-p.z)>173)return ''
  }else{
   let best=520;
   for(const v of sailors){
    const q=route(v,moment(v,t));
    if(!q.sailing)continue;
    const d=hypot(x-q.x,z-q.z);
    if(d<best){best=d;p=q;o=v}
   }
   if(!o)return ''
  }
  const sailing=!!p.sailing;
  if(owner!==o||sailing!==onShip||lastQuality!==quality){
   if(actor){
    scene.remove(actor);actor.traverse(m=>{if(m.isMesh)m.geometry.dispose()});
    if(passenger)passenger.children[0].material.dispose()
   }
   passenger=o.boat?null:resident(Batch,12+o.style,islands[o.id],o.kind,o,null,quality);
   actor=sailing?oriole(Batch,o.coat):passenger;
   if(sailing&&passenger){passenger.position.set(0,4.1,7);actor.add(passenger)}
   scene.add(actor);owner=o;onShip=sailing;lastQuality=quality
  }
  actor.visible=true;actor.rotation.y=p.yaw;
  if(sailing){
   actor.position.set(p.x,.35*sin(1.55*t),p.z);actor.rotation.z=.045*sin(t*1.2)
  }else actor.position.set(p.x,at(b,p.x-b.x,p.z-b.y)+.12,p.z);
  if(passenger){
   const greet=o===arriving&&t>=started&&t<started+7;
   passenger.userData.gesture.value=greet?1.6+.46*sin(t*6):p.rest?.47+.27*sin(t*3+o.style):0;
   passenger.userData.stride.value=sailing||p.rest||greet?0:.36*sin(4.4*t)*hypot(.14*sin(p.yaw),cos(p.yaw));
   passenger.userData.blink.value=Math.max(0,1-Math.abs((t+o.style)%4.4-1.21)*13);
   passenger.userData.move?.(t,4.4*t,sailing||p.rest||greet?0:.36*hypot(.14*sin(p.yaw),cos(p.yaw)))
  }
  return hypot(x-p.x,z-p.z)<(sailing?115:32)?o.name+' · '+o.role:''
 }
 return {list,update,meet,route,where,get current(){return owner}}
}
function oriole(Batch,silk='#eb5943'){
 const g=new Group(),B=new Batch(),gold='#ffc64c',ink='#182843';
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
