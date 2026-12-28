import * as T from 'three';
import {beat,ease} from './beast-performance.js';

const colors = {
  coat:'#283d55', dorsal:'#4a6887', dark:'#192f47', ash:'#7388a0', rump:'#e8d4a5',
  silver:'#c9dde0', tine:'#edf1df', amber:'#ffd480', litTine:'#ffba4d', eye:'#182124',
};
const materials = new Map();
function mat(color) {
  if(!materials.has(color)){
    const glow=color===colors.amber||color===colors.litTine;
    materials.set(color,glow?new T.MeshBasicMaterial({color,toneMapped:false}):
      new T.MeshStandardMaterial({color,roughness:.72,flatShading:true,emissive:color,emissiveIntensity:color===colors.silver||color===colors.tine?.25:color===colors.rump?.32:color===colors.dorsal?.19:.13}));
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
function crown(head,size,lightOnly=false) {
  const crownGroup=joint(head,0,.35*size,-.10*size);
  const flames=[];
  const metal=lightOnly?colors.litTine:colors.silver,tip=lightOnly?colors.amber:colors.tine;
  const span=lightOnly?1.22:2,rise=lightOnly?1.18:2;
  for (const sign of [-1,1]) {
    const main=[[.24,0,0],[.45,.49,-.15],[.81,.89,-.39],[1.19,1.26,-.43],[1.58,1.43,-.37],[1.82,1.15,-.17],[2.00,1.36,-.06]];
    const thick=lightOnly?.79:1.21;
    const point=([x,y,z])=>[x*sign*size*span,y*size*rise,z*size];
    for(let i=1;i<main.length;i++){
      bone(crownGroup,metal,point(main[i-1]),point(main[i]),(.12-(i-1)*.014)*size*thick,(.12-i*.014)*size*thick);
    }
    const forks=[
      [[.48,.54,-.18],[.31,.88,.18],[.48,1.01,.37]],
      [[.79,.88,-.35],[.91,1.41,-.59],[1.09,1.64,-.49]],
      [[1.19,1.26,-.43],[1.43,1.72,-.59],[1.68,1.82,-.45]],
      [[1.58,1.43,-.37],[1.88,1.68,-.28],[2.12,1.63,-.15]],
    ];
    for(const [a,b,c] of forks) {
      bone(crownGroup,metal,point(a),point(b),.077*size*thick,.045*size*thick);
      bone(crownGroup,tip,point(b),point(c),.045*size*thick,.018*size*thick);
      if(!lightOnly){
        const p=point(c),flame=joint(crownGroup,...p);
        const outer=mesh(flame,new T.ConeGeometry(.235,.68,7),'#ff9128',[0,.29,0]);
        outer.material=new T.MeshBasicMaterial({color:'#ff9128',toneMapped:false});
        const center=mesh(flame,new T.ConeGeometry(.134,.47,7),colors.amber,[0,.19,.025]);
        for(const m of [outer,center]){m.castShadow=false;m.receiveShadow=false}
        flames.push(flame);
      }
    }
  }
  crownGroup.userData.flames=flames;
  return crownGroup;
}
function elkHead(parent,x,y,z,scale,crownScale) {
  const head=joint(parent,x,y,z);
  ellipsoid(head,colors.coat,[0,.02,.11],[.54*scale,.59*scale,.72*scale]);
  const face=ellipsoid(head,colors.dorsal,[0,-.16,.53*scale],[.44*scale,.40*scale,.70*scale]);
  face.rotation.x=.34;
  ellipsoid(head,colors.ash,[0,-.32*scale,.77*scale],[.33*scale,.24*scale,.47*scale]);
  ellipsoid(head,colors.dark,[0,-.28*scale,1.03*scale],[.35*scale,.25*scale,.26*scale]);
  for(const sign of [-1,1]){
    const ear=ellipsoid(head,colors.dorsal,[sign*.47*scale,.26*scale,-.21*scale],[.18*scale,.50*scale,.33*scale]);
    ear.rotation.z=-sign*.90;
    ellipsoid(head,colors.eye,[sign*.44*scale,.055*scale,.36*scale],[.072*scale,.079*scale,.10*scale]);
    ellipsoid(head,colors.amber,[sign*.48*scale,.078*scale,.38*scale],[.026*scale,.034*scale,.036*scale],0);
  }
  const antlers=crown(head,crownScale);
  head.userData.flames=antlers.userData.flames;
  return head;
}
function leg(body,x,y,z,hind) {
  const hip=joint(body,x,y,z);
  bone(hip,hind?colors.coat:colors.dark,[0,0,0],[0,-1.04,hind?.23:-.09],hind?.39:.32,.16);
  const knee=joint(hip,0,-1.04,hind?.23:-.09);
  bone(knee,colors.ash,[0,0,0],[0,-.76,-.17],.16,.116);
  const ankle=joint(knee,0,-.76,-.17);
  bone(ankle,colors.dark,[0,0,0],[0,-.49,.07],.116,.089);
  for(const n of [-1,1])ellipsoid(ankle,colors.eye,[n*.071,-.53,.13],[.085,.139,.18],0);
  return {hip,knee,ankle,hind};
}
export function makeLanternstag() {
  const root=new T.Group(),body=joint(root,0,0,0);
  const ribs=ellipsoid(body,colors.coat,[0,3.13,-.15],[.84,.94,1.69]);
  ribs.rotation.x=.05;
  ellipsoid(body,colors.dorsal,[0,3.52,-.48],[.71,.58,1.36]);
  ellipsoid(body,colors.dorsal,[0,3.00,-1.46],[.73,.74,.77]);
  ellipsoid(body,colors.dark,[0,3.22,.93],[.88,1.02,.83]);
  const neck=ellipsoid(body,colors.coat,[0,3.91,1.30],[.82,1.22,.82]);
  neck.rotation.x=.51;
  const mane=ellipsoid(body,colors.dark,[0,3.51,1.60],[.77,1.02,.54]);
  mane.rotation.x=.31;
  ellipsoid(body,colors.rump,[0,3.13,-1.98],[.63,.58,.31]);
  ellipsoid(body,colors.coat,[0,3.33,-2.22],[.17,.32,.15],0);
  const head=elkHead(body,0,4.69,1.82,1.00,1.06);
  const legs=[leg(body,-.60,2.44,1.02,false),leg(body,.60,2.44,1.02,false),
    leg(body,-.55,2.45,-1.39,true),leg(body,.55,2.45,-1.39,true)];
  root.name='Lanternstag whole stag';
  root.scale.setScalar(1.83);
  const light=new T.PointLight('#ffae57',112,22,2);
  light.position.set(0,3.0,2.4);
  body.add(light);
  return {root,body,head,legs,light};
}

export function lanternTines(){
  const rack=new T.Group();
  rack.name='Lanternstag amber tines';
  crown(rack,.76,true).traverse(m=>{m.castShadow=false;m.receiveShadow=false});
  return rack;
}

export function poseLanternstag(model,time,moving,action,pose){
  const kind=pose?.kind,phase=pose?.phase??0;
  const running=kind==='run'||action?.kind==='run'&&action.time>=.36;
  const wind=action?.kind==='run'&&!running;
  const cycle=time*(running?13:8),knee=action?.kind==='strike'?beat(action.time/.58):kind==='strikeQuick'?beat(phase):0;
  const heavy=kind==='strikeHeavy'?beat(phase,.46,.31):0;
  const air=kind==='jump'?Math.sin(phase*Math.PI):0,tuck=kind==='roll'?beat(phase):0;
  const sink=kind==='land'?beat(phase,.14,.72):kind==='guard'?.76:kind==='change'?1-ease(phase):0;
  const recoil=kind==='hurt'?beat(phase,.13,.51):0;
  model.body.position.y=(moving||running?Math.cos(cycle*2)*(running?.20:.10):Math.sin(time*2)*.025)-.76*sink+.24*air+.19*heavy;
  model.body.rotation.set((wind?.12:running?-.07:0)+knee*.09-.31*air+.31*tuck+.18*sink-.18*heavy,0,.19*recoil);
  model.head.rotation.x=(wind?.25:knee*.37)+.34*sink+.30*tuck-.29*air+.62*heavy-.23*recoil;
  model.head.rotation.y=Math.sin(time*1.3)*.055+.15*recoil;
  model.legs.forEach(({hip,knee,ankle,hind},i)=>{
    const offset=running?[0,.65,2.67,3.37][i]:(i===0||i===3?0:Math.PI);
    const stride=moving||running?Math.sin(cycle+offset):0;
    hip.rotation.x=stride*(running?.71:.42)+(hind?.63:-.58)*air+(hind?.45:-.46)*tuck+.14*sink;
    knee.rotation.x=Math.max(0,-stride)*(hind?-.68:.68)+(hind?-.84:1.04)*(air+tuck)+(hind?-.32:.39)*sink;
    ankle.rotation.x=stride*.23+.3*tuck;
  });
  model.head.userData.flames.forEach((f,i)=>{
    f.scale.set(1+.16*Math.sin(time*17+i),.86+.24*Math.cos(time*13+i*1.4),1);
    f.rotation.z=.18*Math.sin(time*9+i);
  });
  model.light.intensity=112+14*Math.sin(time*9);
}

export function lanternTrailArt(kind){
  const group=new T.Group();
  if(kind==='stag-tine'){
    const points=[[0,-.62,0],[-.09,-.24,0],[.13,.15,0],[.58,.53,0]];
    for(let i=1;i<points.length;i++)bone(group,colors.silver,points[i-1],points[i],.11-i*.016,.095-i*.02);
    bone(group,colors.tine,points[2],[.02,.58,.06],.061,.014);
    ellipsoid(group,colors.amber,points[3],[.057,.076,.045],0);
    return {group};
  }
  bone(group,'#493c31',[0,0,0],[0,2.5,0],.24,.13);
  const cage=mesh(group,new T.BoxGeometry(.94,1.05,.80),'#252733',[0,2.49,0]);
  mesh(group,new T.ConeGeometry(.69,.44,4),'#56565b',[0,3.11,0]).rotation.y=Math.PI/4;
  const flame=ellipsoid(group,colors.amber,[0,2.53,.12],[.40,.36,.40],0);
  flame.castShadow=false;flame.scale.z=.52;
  cage.scale.set(.85,.93,.85);
  return {group,trailFlame:flame};
}
