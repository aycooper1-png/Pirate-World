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

// The tailor uses one set of neutral measurements. Move the pivots and
// finished fabric together *after* skin assignment. Keep the boot sole,
// wrists and fingertips independent of the long-bone lengths.
function measurements({hero,female,job,kind,youth,elder}){
 if(kind==='stride')return {rise:.754*2.784,reach:0};
 if(kind==='reach')return {rise:0,reach:1.341};
 if(kind!=='human'||youth||elder)return {rise:0,reach:0};
 return {rise:hero?(female?.238:.21):female?.185:job==='gardener'?.144:.177,
    reach:hero?.102:female?.071:.095}
}
function height(y,fit,arm,leg){
 const {rise,reach}=fit;
 const lift=leg?rise*clamp((y-.296)/2.784):rise;
 return y+lift-(arm?reach*clamp((4.52-y)/1.47):0)
}
function proportions(geometry,fit){
 if(!fit.rise&&!fit.reach)return;
 const {position,normal}=geometry.attributes,bones=geometry.userData.bones;
 for(let i=0;i<position.count;i++){
  const y=position.getY(i),tag=bones[i];
  const arm=tag.startsWith('arm')||tag.startsWith('hand')||tag.startsWith('fingers'),leg=tag.startsWith('leg');
  position.setY(i,height(y,fit,arm,leg));
  const stretch=leg&&y>.296&&y<3.08?1+fit.rise/2.784:
   arm&&y>3.05&&y<4.52?1+fit.reach/1.47:1;
  if(stretch!==1){
   const x=normal.getX(i),ny=normal.getY(i)/stretch,z=normal.getZ(i);
   const l=1/(hypot(x,ny,z)||1);
   normal.setXYZ(i,x*l,ny*l,z*l)
  }
 }
}

function rig(mesh,fit){
 const byName={},list=[];
 function place(name,parent,x,y,z){
  const b=byName[name]=new Bone();
  b.name=name;
  const arm=name.startsWith('forearm')||name.startsWith('hand')||name.startsWith('fingers');
  const leg=name.startsWith('shin')||name.startsWith('foot');
  b.userData.anchor=new Vector3(x,height(y,fit,arm,leg),z);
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
 const cape=place('cape',chest,0,4.87,-.325);
 const hem=place('hem',cape,0,4.06,-.68);
 place('cape-',hem,-.323,3.74,-.71);
 place('cape+',hem,.323,3.74,-.71);
 const scarf=place('scarf',chest,-.36,4.99,-.28);
 place('tip',scarf,-.95,4.62,-1.27);
 for(const s of [-1,1]){
  const k=s<0?'-':'+';
  const thigh=place('thigh'+k,hips,s*.335,3.08,0);
  const knee=place('shin'+k,thigh,s*.35,1.668,.07);
  place('foot'+k,knee,s*.36,.296,0);
  const upper=place('upper'+k,chest,s*.755,4.765,0);
  place('plate'+k,chest,s*.66,4.785,-.014);
  const elbow=place('forearm'+k,upper,s*.951,3.853,-.06);
  const hand=place('hand'+k,elbow,s*1.035,3.05,.122);
  place('fingers'+k,hand,s*1.048,2.717,.154)
 }
 mesh.updateMatrixWorld(true);
 const skeleton=new Skeleton(list);
 mesh.bind(skeleton);
 mesh.geometry.addEventListener('dispose',()=>skeleton.dispose());
 return byName
}

function weights(geometry,joints,fit){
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
   case 'pauldron-':case 'pauldron+':
    link('plate'+name.slice(-1),null,0);break;
   case 'fingers-':case 'fingers+':
    link('hand'+name.slice(-1),name,ease(2.798,2.705,y));break;
   case 'cape':
    // Let the cloth roll about its shoulder seam, and the two corners
    // catch up slightly later than the middle of the hem.
    if(y>4.56)link('chest','cape',ease(4.88,4.56,y));
    else if(y>3.88)link('cape','hem',ease(4.38,3.88,y));
    else link('hem','cape'+k,ease(3.88,3.09,y)*ease(.04,.53,abs(x)));
    break;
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
    if(y>2.19)link('hips','thigh'+side,ease(3.154,2.72,y));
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
 proportions(geometry,fit);
 delete geometry.userData.bones
}

// Footfall curves use the same time coordinate as the game's locomotion.
// During contact the ankle travels backwards at ground speed. In swing,
// cubic Hermite segments lift the sole, then prepare a heel-first landing.
// Entries are phase, ankle Z, clearance, toe pitch and forward derivative.
const walk=[
 [0,1.268,0,-.259,-4.96],[.102,.762,0,-.018,-4.96],
 [.143,.559,0,0,-4.96],[.404,-.736,0,0,-4.96],
 [.483,-1.128,0,.246,-4.96],[.555,-1.485,0,.655,-4.96],
 [.618,-1.638,.131,.827,.14],[.729,-.943,.257,.639,12.51],
 [.855,.53,.17,.014,9.65],[.944,1.265,.102,-.266,3.62],
 [.977,1.337,.044,-.286,-.56],[1,1.268,0,-.259,-4.96]
];
// The grounded portion of a sprint lasts 16 percent of each cycle.
// Compress on impact, push off the toes, recover the heel to the seat
// and lead with the raised knee before extending the lower leg.
const sprint=[
 [0,1.209,0,-.116,-19.30],[.048,.282,0,0,-19.30],
 [.104,-.798,0,.128,-19.30],[.157,-1.821,0,.823,-19.30],
 [.211,-2.418,.602,1.05,-.96],[.291,-2.309,1.118,1.343,4.15],
 [.397,-1.655,1.266,1.418,8.32],[.512,-.478,1.124,1.042,10.13],
 [.63,.514,.897,.461,6.44],[.747,1.339,.681,-.048,5.49],
 [.852,1.75,.369,-.251,.73],[.919,1.77,.237,-.29,-.57],
 [.968,1.634,.127,-.195,-7.34],[1,1.209,0,-.116,-19.30]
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
function plant(b,k,s,foot,power,lengths){
 const {upLen,lowLen,highAngle,lowAngle}=lengths;
 const thigh=b['thigh'+k],shin=b['shin'+k],boot=b['foot'+k];
 const pitch=foot.pitch*power;
 // Height above the bottom of the rotated boot, measured at heel or toe.
 const ankle=.291*cos(pitch)+(pitch>0?.452:-.184)*sin(pitch)+foot.lift*power;
 loc.copy(thigh.position).applyQuaternion(b.hips.quaternion).add(b.hips.position);
 const dx=s*foot.lane-loc.x;
 // Rotate about the contact point, rather than sliding across the floor.
 const pivot=pitch>0?.452:-.184;
 const dy=loc.y-ankle,dz=foot.z-loc.z+.291*sin(pitch)+pivot*(1-cos(pitch));
 const lateral=Math.sqrt(dx*dx+dy*dy-.025*.025);
 const d=min(upLen+lowLen-.0002,hypot(lateral,dz));
 const roll=atan2(dx,dy)-atan2(s*.025,lateral),aim=atan2(-dz,lateral);
 const upper=aim-acos((upLen*upLen+d*d-lowLen*lowLen)/(2*upLen*d))+highAngle;
 const lower=aim+acos((lowLen*lowLen+d*d-upLen*upLen)/(2*lowLen*d))-lowAngle;
 base.setFromAxisAngle(axisZ,roll).multiply(q.setFromAxisAngle(axisX,upper));
 thigh.quaternion.copy(b.hips.quaternion).invert().multiply(base);
 shin.rotation.x=lower-upper;
 base.multiply(shin.quaternion);
 boot.rotation.set(pitch,s*foot.yaw,0,'YXZ');
 boot.quaternion.premultiply(base.invert())
}

// Aim the upper arm and forearm independently in the chest's rest space.
// Roll the palm before solving the elbow so the wrist stays in line.
function greetingPose(bones,hero,trader){
 const upper=new Quaternion(),elbow=new Quaternion(),palm=new Quaternion();
 const target=new Vector3(),rest=new Vector3();
 const yAxis=new Vector3(0,1,0);
 if(hero){
  target.set(-.29,-.701,.586);
  elbow.setFromAxisAngle(axisX,-PI/2).multiply(q.setFromAxisAngle(axisZ,PI/2))
 }else{
  if(trader)target.set(-.401,-.804,.314);
  else target.set(-.776,-.271,.479);
  elbow.setFromAxisAngle(axisX,trader?-1.583:-2.684).multiply(q.setFromAxisAngle(yAxis,trader?-1.46:1.27))
 }
 upper.setFromUnitVectors(rest.copy(bones['forearm-'].position).normalize(),target.normalize());
 if(hero)target.set(.699,.381,.367);
 else if(trader)target.set(.079,.061,.86);
 else target.set(-.041,.824,.184);
 rest.copy(bones['hand-'].position).applyQuaternion(elbow).normalize();
 elbow.premultiply(q.setFromUnitVectors(rest,target.normalize()));
 elbow.premultiply(q.copy(upper).invert());
 palm.setFromAxisAngle(axisZ,hero?.206:trader?-.105:.087);
 return {upper,elbow,palm}
}

export function bind(geometry,material,spec){
 const {hero,seed=0,elder}=spec;
 const trader=spec.job==='trader',gardener=spec.job==='gardener';
 const stance=hero?.531:gardener?.448:trader?.332:spec.job==='neighbor'?.482:.402;
 const track=hero?.343:gardener?.348:trader?.355:.394;
 const group=new Group(),mesh=new SkinnedMesh(geometry,material);
 group.add(mesh);
 const fit=measurements(spec);
 const bones=rig(mesh,fit),lengths=legLengths(bones);
 const longArm=spec.kind==='reach',tall=spec.kind==='stride';
 weights(geometry,bones,fit);
 geometry.computeBoundingSphere();
 mesh.boundingSphere=geometry.boundingSphere.clone();
 mesh.boundingSphere.radius+=1.42;
 const {hips,chest,head,scarf,tip,cape,hem}=bones,foot={},slowFoot={};
 let run=1,roadSpeed=0;
 const greet=greetingPose(bones,hero,trader);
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
 function pose(t,phase,power,greeting=0){
  const cycle=phase/tau,p=cycle-floor(cycle),idle=1-power;
  const time=t+offset;
  const breath=sin(time*(hero?1.78:trader?1.926:1.521));
  // Stand asymmetrically, with the chest and head responding at different
  // speeds. A held gaze reads more clearly than a continuous head wobble.
  const wait=sin(.813*time),attention=ease(.392,.93,wait)-ease(-.25,-.87,wait);
  const shift=bias*(.61+.21*cos(time*1.183))+.55*sin(.734*time-.43);
  const pass=sin(phase),stride=cos(phase+(hero?1.306:-.18));
  const load=hero?-cos(phase-.528):-sin(phase-.127);
  const bounce=cos(phase*2-(hero?.967:.51));
  const compression=hero?.228+.146*bounce:.17+(trader?.067:.095)*bounce;
  const transfer=load*power,guard=idle*shift;
  const settle=.052+.008*breath+(trader?.007:.013)*(1-min(1,abs(shift)));
  hips.position.set((hero?.054:trader?.079:.105)*transfer+.113*guard,
    hips.userData.anchor.y-settle*idle-compression*power*(tall?1.24:1),
    idle*(.015*breath-.034)+.028*power*bounce);
  hips.rotation.set(.011*power*bounce,
    (hero?.204:trader?.157:.133)*power*stride+.127*idle*bias,
    -(trader?.073:.044)*transfer-.031*guard,'YXZ');
  // The shoulder girdle turns against the advancing thigh. The chin and
  // line of sight remain stable while the back rounds into the run.
  const lean=hero?.045+.146*run:gardener?.086:trader?.011:.043;
  const twist=(hero?.482:trader?.297:.367)*power*cos(phase+(hero?1.504:-.142));
  const set=(hero?.206:.166)*idle*bias;
  chest.rotation.set(lean*power+(elder?.086:0)+.022*breath+.019*power*sin(2*phase-.21)+.067*greeting,
    -twist-set+idle*(.057*sin(time*.83)+(hero?.146:trader?.092:-.125)*greeting),
    (trader?.112:.091)*transfer-.006*guard,'YXZ');
  head.rotation.set(-lean*power*.843-.018*breath+.027*cos(time*1.26)+(hero?.162:trader?.103:.031)*greeting,
    twist*.594+idle*(.192*attention+.046*bias-(hero?.206:trader?.142:-.113)*greeting),
    -.039*transfer+.043*idle*sin(time*1.183-.139),'YXZ');

  const flutter=(hero?phase:t*6)+offset;
  scarf.rotation.set(.042*sin(t*2.2+offset)+power*(.26+.094*sin(flutter)),
    .066*cos(t*2.81)+power*.14*pass,-.072*sin(t*2.52));
  tip.rotation.set(.119*sin(t*2.6-.82)+power*.226*sin(flutter-.93),
    .077*sin(t*2.33-.83)+power*.15*cos(flutter),.061*wait);
  cape.rotation.set(.041+.058*sin(time*1.9)+power*(.302+.087*sin(2*phase-.61)),
    .046*sin(time*1.691)+.102*power*stride,.042*transfer);
  hem.rotation.set(.086+.087*sin(time*1.9-.86)+power*(.167+.142*sin(2*phase-1.44)),
    .078*sin(time*1.67-.58)+.109*power*pass,.054*transfer);
  for(const s of [-1,1]){
   const k=s<0?'-':'+';
   bones['cape'+k].rotation.set(.117*sin(time*1.92-1.31+s*.83)+power*.174*sin(2*phase-1.923+s),
      .108*sin(time*2.04+s*1.73)+.095*transfer,s*.061*cos(time*1.615));
   const local=s<0?p:(p+.5)%1;
   trajectory(hero?bootPhase(local,roadSpeed):local,hero?sprint:walk,foot);
   if(hero&&run<1){
    trajectory(local,walk,slowFoot);
    foot.z=slowFoot.z+(foot.z-slowFoot.z)*run;
    foot.lift=slowFoot.lift+(foot.lift-slowFoot.lift)*run;
    foot.pitch=slowFoot.pitch+(foot.pitch-slowFoot.pitch)*run
   }
   const air=sin(PI*clamp((local-(hero?.157:.555))/(hero?.843:.445)));
   foot.lane=stance*idle+power*(track+air*(hero?.065:trader?.044:.079));
   foot.yaw=(hero?.178:.127)*idle+power*((hero?.025:.08)+air*.122);
   foot.z=foot.z*power*data.stepScale+idle*bias*s*(hero?.242:trader?.212:.097);
   if(tall)foot.lift*=1.32;
   plant(bones,k,s,foot,power,lengths);

   const upper=bones['upper'+k],forearm=bones['forearm'+k],hand=bones['hand'+k];
   const swing=-s*power*cos(phase+(hero?1.468:-.215))*(longArm?.661:1);
   const signal=s<0?clamp(data.gesture.value/2.5):0;
   const raise=signal*(2-signal)*(longArm?.836:1);
   const idleArm=idle*(.168+.081*s*bias+.032*sin(time*1.42+s*.51));
   const sweep=(hero?.47+.409*run:trader?.383:gardener?.566:.494)*swing;
   const pull=(hero?.054:trader?.144:gardener?.13:.091)*power;
   const drive=(hero?.34+.77*run:trader?.318:gardener?.364:.286)*power;
   const arc=(hero?.233:.045)*ease(.14,.83,swing);
   const spread=longArm?max(trader?.097:.042,.067+.016*breath+.092*power):
    (hero?.089:trader?.051:.071)+.024*breath+(gardener?.101:.043)*power;
   upper.rotation.set((idleArm+sweep+pull)*(1-raise)-1.08*raise,
     -s*(.038+.141*power+.021*wait),s*(spread+.148*raise+arc),'ZXY');
   forearm.rotation.set(-idle*(.238+.075*bias*s)-drive+.214*swing-1.061*raise,
     s*(.048*idle+.081*power),s*(.024+.042*raise),'XYZ');
   hand.rotation.set(.069+idle*.049+.071*swing+.121*signal+.071*idle*sin(time*1.71+s),
     -s*(.108+.143*power+.097*idle*cos(time*1.63+s)),s*(.021+.163*signal*sin(5.34*t+offset)));
   bones['fingers'+k].rotation.z=-s*(.138+idle*(trader?.064:hero?.172:.12)+.054*breath+(hero?.91:.211)*power-.108*raise);
   if(s<0&&greeting>0){
    upper.quaternion.slerp(greet.upper,ease(0,.87,greeting));
    forearm.quaternion.slerp(greet.elbow,ease(.22,1,greeting));
    hand.quaternion.slerp(greet.palm,ease(.31,1,greeting));
    hand.rotation.x+=(gardener?.241*sin(7.22*t):trader?.139*sin(3.223*t):.023)*greeting;
    bones['fingers-'].rotation.z+=greeting*(hero?1.12:-.223)
   }
   bones['plate'+k].rotation.set(upper.rotation.x*.381,upper.rotation.y*.15,upper.rotation.z*.55)
  }
 }
 data.move=(t,phase,amplitude)=>{
  mesh.position.y=0;
  pose(t,phase,clamp(amplitude/.48))
 };
 data.action=(t,strength)=>{
  mesh.position.y=0;
  pose(t,0,0,clamp(strength))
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
