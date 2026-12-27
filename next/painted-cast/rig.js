import {bootPhase} from '../stride.js';
// The rest mesh faces +Z. Each vertex belongs to a garment or body region.
// Bind adjoining layers to the same continuously weighted joints so a seam
// moves with the body. All of one actor's skin, cloth and trim draw together.
import {
 Bone, Group, SkinnedMesh, Skeleton, Quaternion, Vector3,
 Float32BufferAttribute, Uint16BufferAttribute
} from 'three';

const { PI, sin, cos, abs, max, min, acos, atan2, hypot, floor }=Math;
const tau=PI*2;
const clamp=x=>max(0,min(1,x));
function ease(a,b,x){
 const u=clamp((x-a)/(b-a));
 return u*u*(3-2*u)
}

// Long-limbed islanders keep the same hand size and sole thickness.
// Transform both mesh and pivots in rest space, after computing the
// blending weights in tailor space. The rest of the cast is unmodified.
const longLeg=.754,extraRise=longLeg*(3.08-.296),reach=1.341;
const height=(y,kind,arm,leg)=>{
 if(kind==='stride')return y+(leg?extraRise*clamp((y-.296)/2.784):extraRise);
 if(kind==='reach'&&arm)return y-reach*clamp((4.52-y)/1.47);
 return y
};
function proportions(geometry,kind){
 if(kind!=='reach'&&kind!=='stride')return;
 const {position,normal}=geometry.attributes,bones=geometry.userData.bones;
 for(let i=0;i<position.count;i++){
  const y=position.getY(i),tag=bones[i];
  const arm=tag.startsWith('arm')||tag.startsWith('hand'),leg=tag.startsWith('leg');
  position.setY(i,height(y,kind,arm,leg));
  const stretch=kind==='stride'&&leg&&y>.296&&y<3.08?1+longLeg:
   kind==='reach'&&arm&&y>3.05&&y<4.52?1+reach/1.47:1;
  if(stretch!==1){
   const x=normal.getX(i),ny=normal.getY(i)/stretch,z=normal.getZ(i);
   const l=1/(hypot(x,ny,z)||1);
   normal.setXYZ(i,x*l,ny*l,z*l)
  }
 }
}

function rig(mesh,kind){
 const byName={},list=[];
 function place(name,parent,x,y,z){
  const b=byName[name]=new Bone();
  b.name=name;
  const arm=name.startsWith('forearm')||name.startsWith('hand');
  const leg=name.startsWith('shin')||name.startsWith('foot');
  b.userData.anchor=new Vector3(x,height(y,kind,arm,leg),z);
  b.position.copy(b.userData.anchor);
  if(parent)b.position.sub(parent.userData.anchor);
  (parent||mesh).add(b);
  b.userData.index=list.length;
  list.push(b);
  return b
 }
 const hips=place('hips',null,0,3.08,0);
 const chest=place('chest',hips,0,3.48,0);
 place('head',chest,0,5.21,0);
 const scarf=place('scarf',chest,-.36,4.99,-.28);
 place('tip',scarf,-.95,4.62,-1.27);
 for(const s of [-1,1]){
  const k=s<0?'-':'+';
  const thigh=place('thigh'+k,hips,s*.335,3.08,0);
  const knee=place('shin'+k,thigh,s*.35,1.668,.07);
  place('foot'+k,knee,s*.36,.296,0);
  const upper=place('upper'+k,chest,s*.755,4.765,0);
  const elbow=place('forearm'+k,upper,s*.951,3.853,-.06);
  place('hand'+k,elbow,s*1.035,3.05,.122)
 }
 mesh.updateMatrixWorld(true);
 const skeleton=new Skeleton(list);
 mesh.bind(skeleton);
 mesh.geometry.addEventListener('dispose',()=>skeleton.dispose());
 return byName
}

function weights(geometry,joints,kind){
 const regions=geometry.userData.bones,positions=geometry.attributes.position;
 const count=positions.count;
 const ids=new Uint16Array(4*count),w=new Float32Array(4*count);
 let cursor=0;
 function link(a,b,t){
  ids[cursor]=joints[a].userData.index;
  w[cursor++]=1-t;
  if(t>0){
   ids[cursor]=joints[b].userData.index;
   w[cursor++]=t
  }
 }
 for(let i=0;i<count;i++){
  cursor=i*4;
  const x=positions.getX(i),y=positions.getY(i),z=positions.getZ(i);
  const k=x<0?'-':'+';
  const name=regions[i]||(y>5.19?'head':abs(x)>.761&&y>2.43?'arm'+k:y<2.96?'leg'+k:'torso');
  switch(name){
   case 'head':
   case 'eyes': link('head',null,0);break;
   case 'neck': link('chest','head',ease(4.96,5.39,y));break;
   case 'torso': link('hips','chest',ease(3.19,4.01,y));break;
   case 'scarf':
    if(z>-.93)link('chest','scarf',ease(-.29,-.93,z));
    else link('scarf','tip',ease(-.95,-1.97,z));
    break;
   case 'arm-':
   case 'arm+':{
    const side=name[3];
    if(y>4.35){
     const cap=ease(.492,.81,abs(x))*ease(5.1,4.58,y);
     link('chest','upper'+side,max(cap,ease(4.78,4.4,y)))
    }else if(y>3.45)link('upper'+side,'forearm'+side,ease(4.12,3.59,y));
    else link('forearm'+side,'hand'+side,ease(3.19,2.945,y));
    break
   }
   case 'leg-':
   case 'leg+':{
    const side=name[3];
    if(y>2.19)link('hips','thigh'+side,ease(3.25,2.72,y));
    else if(y>.82)link('thigh'+side,'shin'+side,ease(1.95,1.386,y));
    else link('shin'+side,'foot'+side,ease(.52,.214,y));
    break
   }
   case 'skirt':case 'skirt-':case 'skirt+':{
    link('hips','thigh'+(name[5]||k),ease(3.17,2.55,y));
    break
   }
   default: link(name,null,0)
  }
 }
 geometry.setAttribute('skinIndex',new Uint16BufferAttribute(ids,4));
 geometry.setAttribute('skinWeight',new Float32BufferAttribute(w,4));
 proportions(geometry,kind);
 delete geometry.userData.bones
}

// Footfall curves use the same time coordinate as the game's locomotion.
// During contact the ankle travels backwards at ground speed. In swing,
// cubic Hermite segments lift the sole, then prepare a heel-first landing.
// Entries are phase, ankle Z, clearance, toe pitch and forward derivative.
const walk=[
 [0,1.265,0,-.212,-4.96],[.119,.675,0,0,-4.96],
 [.424,-.838,0,0,-4.96],[.553,-1.478,0,.586,-4.96],
 [.626,-1.587,.138,.735,1.28],[.748,-.634,.251,.506,12],
 [.86,.673,.155,-.029,8.9],[.968,1.323,.078,-.248,0],
 [1,1.265,0,-.212,-4.96]
];
const jog=[
 [0,1.126,0,-.126,-19.3],[.054,.084,0,0,-19.3],
 [.104,-.881,0,.158,-19.3],[.14,-1.576,0,.57,-19.3],
 [.206,-2.315,.657,.937,0],[.31,-2.254,.976,1.26,5.85],
 [.46,-.912,.82,.88,9.62],[.62,.675,.579,.326,6.18],
 [.764,1.371,.462,-.181,2.8],[.927,1.616,.181,-.254,0],[.972,1.501,.098,-.235,-7.83],
 [1,1.126,0,-.126,-19.3]
];
function trajectory(p,curve,foot){
 let i=1;
 while(curve[i][0]<p)i++;
 const a=curve[i-1],b=curve[i],dt=b[0]-a[0],t=(p-a[0])/dt;
 const h=t*t*(3-2*t);
 foot.z=a[1]+(b[1]-a[1])*h+t*(1-t)*dt*((1-t)*a[4]-t*b[4]);
 foot.lift=a[2]+(b[2]-a[2])*h;
 foot.pitch=a[3]+(b[3]-a[3])*h
}

// Solve both links of the leg to the requested ankle. The side angle
// compensates for the transfer of weight across the hips. Undo the bend
// at the ankle to keep the sole flat until the heel comes up.
const axisX=new Vector3(1,0,0),axisZ=new Vector3(0,0,1);
const loc=new Vector3(),q=new Quaternion(),base=new Quaternion();
function legLengths(bones){
 const a=bones['shin-'].position,b=bones['foot-'].position;
 return {
  upLen:hypot(a.y,a.z),lowLen:hypot(b.y,b.z),
  highAngle:atan2(a.z,-a.y),lowAngle:atan2(-b.z,-b.y)
 }
}
function plant(b,k,s,foot,power,track,lengths){
 const {upLen,lowLen,highAngle,lowAngle}=lengths;
 const thigh=b['thigh'+k],shin=b['shin'+k],boot=b['foot'+k];
 const pitch=foot.pitch*power;
 // Height above the bottom of the rotated boot, measured at heel or toe.
 const ankle=.292*cos(pitch)+(pitch>0?.452:-.184)*sin(pitch)+foot.lift*power;
 loc.copy(thigh.position).applyQuaternion(b.hips.quaternion).add(b.hips.position);
 const dx=s*(.36-track*power)-loc.x-.025*s;
 // Rotate about the contact point, rather than sliding across the floor.
 const pivot=pitch>0?.452:-.184;
 const dy=loc.y-ankle,dz=foot.z*power-loc.z+.292*sin(pitch)+pivot*(1-cos(pitch));
 const d=min(upLen+lowLen-.0002,hypot(dx,dy,dz));
 const roll=atan2(dx,dy),aim=atan2(-dz,hypot(dx,dy));
 const upper=aim-acos((upLen*upLen+d*d-lowLen*lowLen)/(2*upLen*d))+highAngle;
 const lower=aim+acos((lowLen*lowLen+d*d-upLen*upLen)/(2*lowLen*d))-lowAngle;
 base.setFromAxisAngle(axisZ,roll).multiply(q.setFromAxisAngle(axisX,upper));
 thigh.quaternion.copy(b.hips.quaternion).invert().multiply(base);
 shin.rotation.x=lower-upper;
 base.multiply(shin.quaternion);
 boot.rotation.set(pitch,s*(.119-.065*power),0,'YXZ');
 boot.quaternion.premultiply(base.invert())
}

export function bind(geometry,material,spec){
 const {hero,seed=0,elder}=spec;
 const track=hero?.087:spec.job==='trader'?.012:.067;
 const group=new Group(),mesh=new SkinnedMesh(geometry,material);
 group.add(mesh);
 const bones=rig(mesh,spec.kind),lengths=legLengths(bones);
 const longArm=spec.kind==='reach',tall=spec.kind==='stride';
 weights(geometry,bones,spec.kind);
 geometry.computeBoundingSphere();
 mesh.boundingSphere=geometry.boundingSphere.clone();
 mesh.boundingSphere.radius+=1.42;
 const {hips,chest,head,scarf,tip}=bones,foot={},slowFoot={};
 let run=1,roadSpeed=0;
 const data=group.userData;
 data.bones=bones;data.stepScale=tall?1.42:1;data.ground=0;data.trade=spec.job;
 data.stride={value:0};data.gesture={value:0};
 let lid=0;
 data.blink={
  get value(){return lid},
  set value(amount){
   lid=clamp(amount);
   if(material.userData.lids)material.userData.lids.value=lid;
   if(mesh.morphTargetInfluences)mesh.morphTargetInfluences[0]=lid
  }
 };
 const bias=(seed%2?1:-1);
 const offset=hero?0:seed*1.413;
 function pose(t,phase,power){
  const cycle=phase/tau;
  const p=cycle-floor(cycle),idle=1-power;
  const breath=sin(t*2.43+offset),look=sin(t*.97+offset);
  // The raised knee leads during recovery, before the foot lands.
  const stride=cos(phase+(hero?1.354:-.068)),pass=sin(phase);
  const weight=power*sin(phase+(hero?1.14:.055));
  const bob=hero?.275+.125*cos(phase*2-.926):.171+.091*cos(phase*2-.511);
  hips.position.set(.054*weight+.037*idle*bias,hips.userData.anchor.y-.024*idle-bob*power*(tall?1.24:1),0);
  hips.rotation.set(0,(hero?.15:.115)*power*stride,.038*weight+.019*idle*bias,'YXZ');
  chest.rotation.set((hero?.035+.123*run:.032)*power+(elder?.07:0)+.012*breath,
    -(hero?.393:.318)*power*stride+idle*(.092*bias+.031*look),-.072*weight-.024*idle*bias,'YXZ');
  head.rotation.set(-(hero?.126:.03)*power-.014*breath+.023*cos(t*1.27+offset),
    (hero?.174:.156)*power*stride+idle*(.121*look-.052*bias),
    .032*weight+.025*idle*sin(t*1.6+offset),'YXZ');
  const flutter=(hero?phase:t*6)+offset;
  scarf.rotation.set(.047*sin(t*2.2+offset)+power*(.224+.068*sin(flutter)),
    .066*cos(t*2.81)+power*.14*pass,-.072*sin(t*2.52));
  tip.rotation.set(.119*sin(t*2.6-.82)+power*.226*sin(flutter-.93),
    .077*sin(t*2.33-.83)+power*.15*cos(flutter),.061*look);

  for(const s of [-1,1]){
   const k=s<0?'-':'+';
   const local=s<0?p:(p+.5)%1;
   trajectory(hero?bootPhase(local,roadSpeed):local,hero?jog:walk,foot);
   if(hero&&run<1){
    trajectory(s<0?p:(p+.5)%1,walk,slowFoot);
    foot.z=slowFoot.z+(foot.z-slowFoot.z)*run;
    foot.lift=slowFoot.lift+(foot.lift-slowFoot.lift)*run;
    foot.pitch=slowFoot.pitch+(foot.pitch-slowFoot.pitch)*run
   }
   if(tall){foot.z*=data.stepScale;foot.lift*=1.32}
   plant(bones,k,s,foot,power,track,lengths);
   const armSwing=-s*power*cos(phase+(hero?1.476:-.153))*(longArm?.672:1);
   const signal=s<0?clamp(data.gesture.value/2.5):0;
   const raise=signal*(2-signal)*(longArm?.836:1);
   const elbowBend=hero?.31+.645*run:.278;
   const reach=(hero?.46+.357*run:.518)*armSwing+(hero?.346:.119)*power+.049*idle;
   // Swing out around the corner of the captain's mantle on the backswing.
   const arc=hero?.156*ease(.19,.84,armSwing):0;
   const spread=longArm?max(spec.job==='trader'?.061:.014,.021+.015*breath+.03*power):.042+.031*breath+.061*power;
   bones['upper'+k].rotation.set(reach*(1-raise)-1.13*raise,
     -s*(.06+.134*power),s*(spread+.146*raise+arc),'ZXY');
   bones['forearm'+k].rotation.set(-.047*idle-elbowBend*power+.182*armSwing-1.018*raise,
     s*.04*idle,s*(.016+.04*raise),'XYZ');
   bones['hand'+k].rotation.set(.084+.052*armSwing+.121*signal,
     -s*.138,s*(.046*idle+.139*signal*sin(5.34*t+offset)))
  }
 }
 data.move=(t,phase,amplitude)=>{
  mesh.position.y=0;
  pose(t,phase,clamp(amplitude/.48))
 };
 data.tick=(t,walking,gait=0,speed=43)=>{
  mesh.position.y=walking?-.19*abs(sin(gait)):0;
  data.blink.value=ease(.101,.009,abs((t+offset)%4.117-3.672));
  // Advance from a planted walk to the running cycle. Stop on release.
  roadSpeed=walking?speed:0;
  run=clamp((speed-7)/25);
  pose(t,gait,walking?clamp(speed/6):0)
 };
 pose(0,0,0);
 // The original player loop still assigns two limb angles after tick().
 // Keep those inputs apart from the constrained joints.
 return {group,legs:[new Group(),new Group()],arms:[new Group(),new Group()]}
}
