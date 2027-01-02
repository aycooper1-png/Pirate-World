import * as T from 'three';

const bronze='#8f6542',iron='#384651',rivet='#ac9a78',wood='#704d39';
const p=(x,y,z)=>new T.Vector3(x,y,z);
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));

function strongbox(B){
 const w=2.18,d=1.42,lid=1.34;
 B.part('box',wood,0,.63,0,w,1.23,d);
 B.part('box','#896047',0,lid,0,w+.10,.29,d+.1);
 B.part('box',iron,0,.16,0,w+.13,.24,d+.13);
 B.part('box',iron,0,1.15,0,w+.14,.22,d+.16);
 for(const a of [-1,1]){
  B.part('box',iron,a*.72,.76,d/2+.045,.25,1.19,.10);
  B.part('box',iron,a*.72,1.49,0,.27,.065,d+.15);
  for(const y of [.25,.72,1.23])B.part('ball',rivet,a*.72,y,d/2+.105,.070,.070,.042);
  B.part('box',iron,a*1.12,.69,0,.12,.32,.56);
 }
 for(const x of [-.42,0,.42])B.part('box','#9b7756',x,1.02,d/2+.018,.026,.21,.035);
 B.part('box',bronze,0,1.05,d/2+.16,.39,.48,.18);
 B.part('ball','#272127',0,1.05,d/2+.28,.078,.079,.03);
 B.part('box','#272127',0,.944,d/2+.272,.066,.12,.052);
}

function lantern(B){
 B.part('cylinder',iron,0,.17,0,.39,.34,.39);
 B.part('cylinder','#5e4b3b',0,1.78,0,.18,3.25,.18);
 B.part('cylinder',bronze,0,3.43,0,.42,.20,.42);
 B.part('cylinder',iron,0,3.72,0,.61,.25,.61);
 B.part('cone',iron,0,4.91,0,.67,.63,.67);
 B.part('ball',bronze,0,5.28,0,.20,.24,.20);
 for(let j=0;j<6;j++){
  const a=j*Math.PI/3;
  B.part('cylinder',bronze,.49*Math.cos(a),4.25,.49*Math.sin(a),.056,1.0,.056);
 }
 B.part('cylinder',iron,0,4.65,0,.59,.13,.59);
}

export function watchProp(kind,Batch){
 const b=new Batch(),group=new T.Group();
 group.userData.watchArt=kind;
 if(kind==='watch-strongbox')strongbox(b);
 else lantern(b);
 group.add(b.finish());
 if(kind==='watch-lantern'){
  const ember=new T.Mesh(new T.SphereGeometry(.34,8,6),new T.MeshBasicMaterial({color:'#ffd281'}));
  ember.position.y=4.23;ember.scale.y=1.25;
  const halo=new T.Mesh(new T.SphereGeometry(.56,10,7),new T.MeshBasicMaterial({color:'#ef9938',transparent:true,opacity:.14,depthWrite:false,blending:T.AdditiveBlending}));
  halo.position.y=4.25;halo.scale.y=1.2;group.add(ember,halo);
  return {group,watchLantern:{ember,halo}};
 }
 return {group};
}

// Two-bone reach in chest coordinates. The elbow points away from the
// ribs while the hand and its brass whistle meet the guard's mouth.
function signalPose(bones,t){
 const upper=bones['upper-'],forearm=bones['forearm-'],hand=bones['hand-'];
 const lift=.018*Math.sin(t*10);
 const mouth=bones.head.position.clone().add(p(0,-.10+lift,.58));
 const wrist=mouth.clone().add(p(-.13,-.13,.14));
 const aim=wrist.clone().sub(upper.position),len=aim.length(),a=forearm.position.length(),b=hand.position.length();
 const d=clamp(len,.13,a+b-.015);
 aim.normalize();
 const elbowAlong=(a*a-b*b+d*d)/(2*d);
 const bend=p(-.95,-.85,.33);
 bend.addScaledVector(aim,-bend.dot(aim)).normalize();
 const elbow=aim.clone().multiplyScalar(elbowAlong).addScaledVector(bend,Math.sqrt(Math.max(0,a*a-elbowAlong*elbowAlong)));
 upper.quaternion.setFromUnitVectors(forearm.position.clone().normalize(),elbow.clone().normalize());
 const forearmAim=aim.clone().multiplyScalar(d).sub(elbow).normalize().applyQuaternion(upper.quaternion.clone().invert());
 forearm.quaternion.setFromUnitVectors(hand.position.clone().normalize(),forearmAim);
 hand.rotation.set(-.14,0,-.14);
 bones.head.rotation.y=-.08;
 bones['upper+'].rotation.x=-.17;
 bones['forearm+'].rotation.x=-.23;
 return mouth;
}

export function watchPose(actor,style,t){
 const person=actor.person,bones=person?.userData.bones;
 if(actor.whistle)actor.whistle.visible=false;
 if(!bones)return;
 const group=actor.group;
 if(!style){delete group.userData.watchArt;return}
 group.userData.watchArt=style;
 if(style==='hq-seated'){
  // Existing skinned person, seated with thighs forward and shins down.
  group.position.y-=.55;
  for(const side of ['+','-']){
   bones['thigh'+side].rotation.set(-1.45,0,side==='+'?.13:-.13);
   bones['shin'+side].rotation.x=1.48;
   bones['upper'+side].rotation.x=-.45;
   bones['forearm'+side].rotation.x=-.8;
  }
  bones.head.rotation.x=.08+.06*Math.sin(t*1.8);return;
 }
 if(style==='hq-sleep'){
  // Lower bunk mattress top is 2.1 above the room floor.
  group.position.y+=2.9;group.rotation.z=Math.PI/2;
  bones.head.rotation.x=.08;bones.head.rotation.y=.2;
  bones['thigh+'].rotation.x=-.2;bones['shin+'].rotation.x=.4;
  bones['forearm+'].rotation.x=-.75;bones['forearm-'].rotation.x=-.35;
  person.userData.blink.value=1;return;
 }
 if(style==='watch-down'){
  group.position.y+=1.10;group.rotation.z=1.48;
  bones.hips.rotation.y=-.17;bones.chest.rotation.y=.24;bones.head.rotation.x=.17;
  bones['thigh+'].rotation.set(-.42,0,.10);bones['shin+'].rotation.x=.65;
  bones['thigh-'].rotation.set(-.16,0,-.13);bones['shin-'].rotation.x=.23;
  bones['upper+'].rotation.set(-.49,0,.3);bones['forearm+'].rotation.x=-1.01;
  bones['upper-'].rotation.set(.17,0,-.43);bones['forearm-'].rotation.x=-.31;
  person.userData.blink.value=1;
  return;
 }
 if(style==='watch-whistle'){
  const mouth=signalPose(bones,t);
  if(!actor.whistle){
   actor.whistle=new T.Mesh(new T.CylinderGeometry(.07,.095,.29,8),new T.MeshStandardMaterial({color:'#deb071',metalness:.62,roughness:.32}));
   bones.chest.add(actor.whistle);
  }
  actor.whistle.visible=true;
  actor.whistle.position.copy(mouth).add(p(-.044,-.045,.112));
  actor.whistle.rotation.set(Math.PI/2-.18,0,-.28);
 }
}
