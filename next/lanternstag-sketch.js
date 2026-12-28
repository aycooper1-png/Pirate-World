import * as T from 'three';

const scene = new T.Scene();
scene.background = new T.Color('#17454a');
scene.fog = new T.FogExp2('#17454a', .035);
const camera = new T.OrthographicCamera(-9, 9, 5, -5, .1, 90);
const renderer = new T.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;
const view = document.querySelector('#view');
view.append(renderer.domElement);
scene.add(new T.HemisphereLight('#e7f8fb', '#594638', 2.1));
const key = new T.DirectionalLight('#ffdaa6', 3.5);
key.position.set(-7, 15, 9);
key.castShadow = true;
key.shadow.mapSize.set(1024, 1024);
Object.assign(key.shadow.camera, {left:-14,right:14,top:13,bottom:-13,near:1,far:55});
key.shadow.normalBias = .025;
scene.add(key);
const floor = new T.Mesh(new T.PlaneGeometry(100, 100), new T.MeshStandardMaterial({color:'#546c59',roughness:1}));
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

const colors = {
  russet:'#995035', saddle:'#bc7951', dark:'#422e2a', cream:'#e4c297',
  blue:'#263e47', belt:'#8c5b38', brass:'#cba563', boots:'#314349',
  silver:'#c9dde0', tine:'#edf1df', amber:'#ffd480', eye:'#182124',
};
const materials = new Map();
function mat(color) {
  if (!materials.has(color)) {
    const glowing = color === colors.amber;
    materials.set(color,new T.MeshStandardMaterial({color,roughness:.79,flatShading:true,
      emissive:glowing ? color : '#000',emissiveIntensity:glowing ? .36 : 0}));
  }
  return materials.get(color);
}
function mesh(group, geometry, color, point) {
  const m = new T.Mesh(geometry,mat(color));
  m.position.set(...point);
  m.castShadow = true;
  m.receiveShadow = true;
  group.add(m);
  return m;
}
function ellipsoid(group,color,point,scales,detail=1) {
  const m=mesh(group,new T.IcosahedronGeometry(1,detail),color,point);
  m.scale.set(...scales);
  return m;
}
function bone(group,color,a,b,start,end,segments=7) {
  const from=new T.Vector3(...a),to=new T.Vector3(...b);
  const axis=to.clone().sub(from);
  const m=mesh(group,new T.CylinderGeometry(end,start,axis.length(),segments),color,from.lerp(to,.5).toArray());
  m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),axis.normalize());
  return m;
}
function joint(parent,x,y,z) {
  const g=new T.Group();
  parent.add(g);
  g.position.set(x,y,z);
  return g;
}
function crown(head,size) {
  const crownGroup=joint(head,0,.35*size,-.10*size);
  for (const sign of [-1,1]) {
    const main=[[.24,0,0],[.45,.49,-.15],[.81,.89,-.39],[1.19,1.26,-.43],[1.58,1.43,-.37],[1.82,1.15,-.17],[2.00,1.36,-.06]];
    const point=([x,y,z])=>[x*sign*size,y*size,z*size];
    for(let i=1;i<main.length;i++){
      bone(crownGroup,colors.silver,point(main[i-1]),point(main[i]),(.12-(i-1)*.014)*size,(.12-i*.014)*size);
    }
    const forks=[
      [[.48,.54,-.18],[.31,.88,.18],[.48,1.01,.37]],
      [[.79,.88,-.35],[.91,1.41,-.59],[1.09,1.64,-.49]],
      [[1.19,1.26,-.43],[1.43,1.72,-.59],[1.68,1.82,-.45]],
      [[1.58,1.43,-.37],[1.88,1.68,-.28],[2.12,1.63,-.15]],
    ];
    for(const [a,b,c] of forks) {
      bone(crownGroup,colors.silver,point(a),point(b),.077*size,.045*size);
      bone(crownGroup,colors.tine,point(b),point(c),.045*size,.018*size);
      ellipsoid(crownGroup,colors.amber,point(c),[.063*size,.081*size,.061*size],0);
    }
  }
  return crownGroup;
}
function elkHead(parent,x,y,z,scale,crownScale) {
  const head=joint(parent,x,y,z);
  ellipsoid(head,colors.russet,[0,.02,.11],[.54*scale,.59*scale,.72*scale]);
  const face=ellipsoid(head,colors.saddle,[0,-.16,.53*scale],[.44*scale,.40*scale,.70*scale]);
  face.rotation.x=.34;
  ellipsoid(head,colors.cream,[0,-.32*scale,.77*scale],[.33*scale,.24*scale,.47*scale]);
  ellipsoid(head,colors.dark,[0,-.28*scale,1.03*scale],[.35*scale,.25*scale,.26*scale]);
  for(const sign of [-1,1]){
    const ear=ellipsoid(head,colors.saddle,[sign*.47*scale,.26*scale,-.21*scale],[.18*scale,.50*scale,.33*scale]);
    ear.rotation.z=-sign*.90;
    ellipsoid(head,colors.eye,[sign*.44*scale,.055*scale,.36*scale],[.072*scale,.079*scale,.10*scale]);
    ellipsoid(head,colors.amber,[sign*.48*scale,.078*scale,.38*scale],[.026*scale,.034*scale,.036*scale],0);
  }
  crown(head,crownScale);
  const arc=new T.Mesh(new T.TorusGeometry(1.35*crownScale,.026,6,48,Math.PI*1.35),
    new T.MeshBasicMaterial({color:'#ffd885',transparent:true,opacity:0,depthWrite:false}));
  arc.position.set(0,.94*crownScale,.25*crownScale);
  arc.rotation.set(.38,.1,-.7);
  arc.visible=false;
  head.add(arc);
  head.userData.catchArc=arc;
  return head;
}
function leg(body,x,y,z,hind) {
  const hip=joint(body,x,y,z);
  bone(hip,hind?colors.russet:colors.dark,[0,0,0],[0,-1.04,hind?.23:-.09],hind?.39:.32,.16);
  const knee=joint(hip,0,-1.04,hind?.23:-.09);
  bone(knee,colors.cream,[0,0,0],[0,-.76,-.17],.16,.116);
  const ankle=joint(knee,0,-.76,-.17);
  bone(ankle,colors.dark,[0,0,0],[0,-.49,.07],.116,.089);
  for(const n of [-1,1])ellipsoid(ankle,colors.eye,[n*.071,-.53,.13],[.085,.139,.18],0);
  return {hip,knee,ankle,hind};
}
function makeElk() {
  const root=new T.Group(),body=joint(root,0,0,0);
  const ribs=ellipsoid(body,colors.russet,[0,3.13,-.15],[.84,.94,1.69]);
  ribs.rotation.x=.05;
  ellipsoid(body,colors.saddle,[0,3.52,-.48],[.71,.58,1.36]);
  ellipsoid(body,colors.saddle,[0,3.00,-1.46],[.73,.74,.77]);
  ellipsoid(body,colors.dark,[0,3.22,.93],[.88,1.02,.83]);
  const neck=ellipsoid(body,colors.dark,[0,3.98,1.35],[.62,1.15,.63]);
  neck.rotation.x=.51;
  const mane=ellipsoid(body,colors.dark,[0,3.42,1.41],[.62,.91,.49]);
  mane.rotation.x=.31;
  ellipsoid(body,colors.cream,[0,3.19,-1.95],[.58,.60,.29]);
  ellipsoid(body,colors.dark,[0,3.28,-2.13],[.16,.31,.17],0);
  const head=elkHead(body,0,4.69,1.82,1.00,1.06);
  const legs=[leg(body,-.60,2.44,1.02,false),leg(body,.60,2.44,1.02,false),
    leg(body,-.55,2.45,-1.39,true),leg(body,.55,2.45,-1.39,true)];
  return {root,body,head,legs,form:2};
}
function makePerson(hybrid) {
  const root=new T.Group(),body=joint(root,0,0,0);
  const cloth=hybrid?colors.russet:colors.blue;
  ellipsoid(body,cloth,[0,2.34,0],[.58,.79,.31]);
  ellipsoid(body,hybrid?colors.dark:colors.blue,[0,2.77,-.14],[.72,.44,.30]);
  ellipsoid(body,colors.cream,[0,2.62,.23],[.31,.48,.15]);
  if(hybrid) {
    const mantle=ellipsoid(body,colors.dark,[0,2.75,-.21],[.76,.40,.42]);
    mantle.rotation.x=-.11;
    bone(body,colors.belt,[.47,2.73,.17],[-.36,1.96,.29],.061,.057);
  }
  const belt=ellipsoid(body,colors.belt,[0,1.79,0],[.49,.16,.30]);
  belt.rotation.z=.05;
  ellipsoid(body,colors.brass,[0,1.81,.30],[.13,.12,.043],0);
  const arms=[],legs=[];
  for(const side of [-1,1]) {
    const shoulder=joint(body,side*.58,2.75,0);
    bone(shoulder,cloth,[0,0,0],[side*.17,-.58,.04],.21,.14);
    bone(shoulder,colors.boots,[side*.17,-.58,.04],[side*.23,-1.02,.13],.15,.11);
    ellipsoid(shoulder,hybrid?colors.dark:colors.cream,[side*.23,-1.05,.14],[.13,.15,.12]);
    arms.push(shoulder);
    const hip=joint(body,side*.25,1.68,0);
    bone(hip,hybrid?colors.russet:colors.blue,[0,0,0],[side*.08,-.66,.035],.24,.15);
    const knee=joint(hip,side*.08,-.66,.035);
    bone(knee,hybrid?colors.dark:colors.boots,[0,0,0],[side*.04,-.84,.06],.16,.13);
    ellipsoid(knee,colors.dark,[side*.04,-.92,.19],[.18,.12,.29]);
    legs.push({hip,knee});
  }
  let head;
  if(hybrid) {
    head=elkHead(body,0,3.27,.025,.63,.68);
  } else {
    head=joint(body,0,3.17,.045);
    ellipsoid(head,'#d4a37f',[0,.05,.06],[.29,.37,.29]);
    ellipsoid(head,'#34474a',[0,.24,-.04],[.32,.29,.29]);
    for(const side of [-1,1]) ellipsoid(head,colors.eye,[side*.105,.083,.304],[.036,.029,.024],0);
    bone(arms[1],colors.brass,[.23,-1.31,.12],[.23,-.94,.16],.11,.054);
    bone(arms[1],colors.silver,[.23,-1.26,.15],[.25,-2.13,.28],.058,.014,4);
  }
  return {root,body,head,legs,arms,form:hybrid?1:0};
}
const models=[makePerson(false),makePerson(true),makeElk()];
for(const m of models) scene.add(m.root);
for(let i=0;i<118;i++){
  const a=i*2.399963,d=9+(i%31)*.35;
  const x=Math.cos(a)*d,z=Math.sin(a)*d;
  for(const side of [-1,1])bone(scene,i%3===0?'#ad8d55':'#668971',[x,.03,z],[x+side*.14,.26+(i%6)*.097,z+.17],.047,.012,4);
}
let form=3,stride=false,meetAt=-Infinity,clock=0,ready=0;
const initialReduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let reduced=initialReduced;
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', e=>{reduced=e.matches});
const buttons=[...document.querySelectorAll('[data-form]')];
function layout() {
  const {clientWidth:w,clientHeight:h}=view;
  renderer.setSize(w,h,false);
  const portrait=w<h,ratio=w/Math.max(1,h);
  const width=form===3?(portrait?18.1:21.5):(portrait?8.6:13);
  let vertical=Math.max(4.75,width/(2*ratio));
  camera.left=-vertical*ratio;camera.right=vertical*ratio;camera.top=vertical;camera.bottom=-vertical;
  camera.position.set(7.3,5.8,15.8);
  camera.lookAt(0,form===0?1.8:3.1,0);
  camera.updateProjectionMatrix();
}
buttons.forEach(button=>button.addEventListener('click',()=>{
  form=+button.dataset.form;
  for(const b of buttons)b.setAttribute('aria-pressed',String(+b.dataset.form===form));
  layout();
}));
const strideButton=document.querySelector('#stride');
strideButton.onclick=()=>{stride=!stride;strideButton.setAttribute('aria-pressed',String(stride))};
document.querySelector('#meet').onclick=()=>{meetAt=clock};
new ResizeObserver(layout).observe(view);
function pose(m,t,catching){
  const elk=m.form===2,hybrid=m.form===1;
  const cycle=stride&&!reduced?t*(elk?7.6:6.5):0;
  const gather=catching>0?Math.sin(catching*Math.PI):0;
  m.body.position.y=stride&&!reduced?Math.sin(cycle*2)*.07:0;
  m.head.rotation.y=-.17+gather*.62;
  m.head.rotation.x=gather*.39;
  const arc=m.head.userData.catchArc;
  if(arc){
    arc.visible=gather>.03;
    arc.material.opacity=gather*.85;
    arc.scale.setScalar(.8+.31*catching);
  }
  m.body.position.x=gather*(elk?.67:.34);
  m.body.rotation.z=-gather*.12;
  m.legs.forEach(({hip,knee,ankle,hind},i)=>{
    const offset=elk?(i===0||i===3?0:Math.PI):i*Math.PI;
    const swing=cycle===0?0:Math.sin(cycle+offset);
    hip.rotation.x=swing*(elk?.43:.35)-gather*.1;
    knee.rotation.x=Math.max(0,-swing)*(elk?.75:.56)*(hind?-1:1);
    if(ankle)ankle.rotation.x=swing*.21;
  });
  m.arms?.forEach((arm,i)=>{arm.rotation.x=-Math.sin(cycle+i*Math.PI)*.33-gather*(hybrid?.82:.33)});
}
function render(t){
  clock=t/1000;
  const elapsed=clock-meetAt,catching=elapsed<1.05?Math.min(1,elapsed/1.05):0;
  document.querySelector('#phase').textContent=catching?'Catch and sidestep':stride?'Stride':'Ready stance';
  models.forEach((m,i)=>{
    m.root.visible=form===3||form===i;
    m.root.position.x=form===3?(i-1)*6.5:0;
    m.root.rotation.y=-.34;
    pose(m,clock,catching);
  });
  renderer.render(scene,camera);
  ready++;
  requestAnimationFrame(render);
}
window.lanternstagStudy={
  info:()=>({form,stride,ready,visible:models.map(m=>m.root.visible),catching:clock-meetAt<1.05}),
  bounds:()=>models.map(m=>{const box=new T.Box3().setFromObject(m.root);return {height:box.max.y-box.min.y,width:box.max.x-box.min.x}})
};
layout();
requestAnimationFrame(render);
