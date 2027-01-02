import {beat,ease} from './beast-performance.js';
import {bearClip} from './crownback-motion.mjs';
// Crownback pose study. The captain's normal mesh and the quadruped are different rigs.
import {
  Group, Mesh, MeshStandardMaterial, SphereGeometry, Color, Vector3,
  Float32BufferAttribute
} from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const tau = 2 * Math.PI;
const up = new Vector3(0, 1, 0);
const pelt = '#8b503a';
const rust = '#b67047';
const warm = '#d08b56';
const dark = '#4b3330';
const ivory = '#e7c9a6';
const rose = '#965663';
const point = (x, y, z) => new Vector3(x, y, z);
const smooth = (a, b, x) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function furMaterial(painted) {
  return new MeshStandardMaterial({vertexColors: true, roughness: .89, flatShading: painted, emissive: '#4d2d23', emissiveIntensity: .18});
}

function part(center, size, shade, painted, {grain = .025, slant = 0, taper = 0, twist = 0, dorsal = false} = {}) {
  const small = Math.min(...size) < .55;
  const medium = Math.max(...size) < 1.80;
  const segments = small ? 8 : medium ? 12 : painted ? 14 : 18;
  const rings = small ? 5 : medium ? 7 : painted ? 9 : 12;
  const geom = new SphereGeometry(1, segments, rings);
  const pos = geom.attributes.position;
  const colors = [];
  const base = new Color(shade), crown = new Color('#e8c59a');
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const fuzz = Math.sin(x * 13 + y * 9) * Math.cos(z * 15 - y * 11);
    const volume = 1 + fuzz * grain, tip = 1 - taper * Math.max(0, (y + 1) / 2);
    pos.setXYZ(i, x * volume * tip, y * volume, z * volume * tip);
    const c = base.clone().multiplyScalar(.92 + .13 * y + .10 * fuzz);
    if (dorsal) c.lerp(crown, smooth(-.12,.72,y+Math.max(0,-z)*.20)*(1-smooth(.28,.90,Math.abs(x)))*.96);
    colors.push(c.r, c.g, c.b);
  }
  geom.setAttribute('color', new Float32BufferAttribute(colors, 3));
  geom.computeVertexNormals();
  geom.scale(...size).rotateZ(slant).rotateX(twist).translate(...center);
  return geom;
}

function skin(parent, mat, painted, specs) {
  const parts = specs.map(([center, size, color, flags]) => part(center, size, color, painted, flags));
  const geometry = mergeGeometries(parts);
  for (const p of parts) p.dispose();
  const mesh = new Mesh(geometry, mat);
  parent.add(mesh);
  return mesh;
}

export function addCrownbackHybrid(figure, painted) {
  const bones = figure.userData.bones, mat = furMaterial(painted), fur = [];
  const scale = figure.scale.clone(), changed = new Map();
  const shape = (bone, x, y, z) => { changed.set(bone, {original: bone.scale.clone(), to: point(x,y,z)}); };
  function add(bone, specs) { fur.push(skin(bone, mat, painted, specs)); }
  add(bones.chest, [
    [[0, 1.02, -.12], [1.13, .84, .62], pelt],
    [[-.76, 1.18, -.13], [.81, .71, .59], rust, {slant: -.44}],
    [[.76, 1.18, -.13], [.81, .71, .59], rust, {slant: .44}],
    [[-.39, 1.14, .39], [.44, .48, .22], warm],
    [[.39, 1.14, .39], [.44, .48, .22], warm],
    // Ragged collar, the ends of the pointed clumps project beyond the coat.
    ...[-1,1].flatMap(k => [0,1,2,3].map(i=>[[k*(.55+i*.13),1.43-i*.15,-.28], [.24,.65,.28], i%2?dark:rust, {taper:.88,slant:-k*(.65+i*.24),grain:.09}]))
  ]);
  for (const side of [-1, 1]) {
    const sign = side < 0 ? '-' : '+', upper=bones['upper'+sign], fore=bones['forearm'+sign], hand=bones['hand'+sign];
    shape(upper,1.07,1.35,1.12);shape(fore,1.04,1.26,1.05);
    add(upper, [
      [[side * .22, -.15, -.02], [.66, .67, .53], rust],
      [[side * .26, -.48, -.09], [.53, .45, .46], pelt],
      [[side * .45, -.23, -.22], [.30, .72, .32], dark, {slant: side * .51,taper:.84}],
      [[side * .53, -.42, .02], [.23, .52, .20], warm, {taper:.92,slant: side * .9}]
    ]);
    add(fore, [
      [[side * .10, -.24, .03], [.53, .67, .43], pelt],
      [[side * .19, -.56, .11], [.45, .44, .38], rust],
      ...[0,1,2].map(i=>[[side*(.33+i*.08),-.35-i*.13,-.24+i*.12],[.21,.48,.24],i%2?dark:rust,{taper:.9,slant:side*(1.35+i*.12),grain:.10}])
    ]);
    add(hand,[
      [[side*.02,-.17,.05],[.40,.45,.33],dark],
      [[0,-.12,.29],[.27,.27,.11],rose],
      ...[0,1,2,3].map(i=>[[(i-1.5)*.18,-.46,.13],[.083,.28,.10],ivory,{taper:.8,slant:Math.PI,grain:0}])
    ]);
  }
  // Keep the captain's eyes and familiar hat; face becomes a shaded bear muzzle
  // and the forehead gains longer, sharp ivory crests under the smaller hat.
  shape(bones.head,.94,.98,.94);
  add(bones.head, [
    [[-.36, .46, .50], [.31, .085, .11], ivory, {grain: 0, slant: -.21}],
    [[.36, .46, .50], [.31, .085, .11], ivory, {grain: 0, slant: .21}],
    [[0,.02,.51],[.38,.24,.27],pelt],
    [[0,.14,.72],[.26,.13,.16],dark,{grain:0}],
    [[-.53, .23, -.01], [.25, .38, .25], rust, {slant: -.23}],
    [[.53, .23, -.01], [.25, .38, .25], rust, {slant: .23}],
    ...[-1,1].flatMap(k=>[0,1].map(i=>[[k*(.53+i*.07),.12-i*.17,.07],[.17,.44,.21],i?dark:rust,{taper:.90,slant:k*2.32}]))
  ]);
  function show(value){
    for(const mesh of fur)mesh.visible=value;
    figure.scale.copy(scale);if(value)figure.scale.multiply(point(1.27,1.17,1.14));
    for(const [bone,s] of changed){bone.scale.copy(s.original);if(value)bone.scale.multiply(s.to)}
  }
  show(true);
  return {show,fur};
}

function buildLeg(root, mat, painted, front, side) {
  const upper = skin(root, mat, painted, [
    [[0, 0, 0], [front ? 2.18 : 1.98, 1, 2.27], front ? rust : pelt],
    [[side * .66, .22, -.27], [1.09, .82, 1.32], dark],
    [[side*.91,.1,-.21],[.67,.89,.8],rust,{taper:.87,slant:side*2.15,grain:.09}]
  ]);
  const lower = skin(root, mat, painted, [
    [[0, .03, 0], [1.54, 1, 1.49], dark],
    [[side * .24, .38, -.16], [1.23, .61, 1.16], pelt]
  ]);
  const paw = new Group();
  root.add(paw);
  const details = [
    [[0, .45, .12], [1.58, .65, 1.97], dark],
    [[0, .18, .27], [1.05, .20, 1.33], rose]
  ];
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * .67;
    const z = 1.56 - Math.abs(i - 1.5) * .16;
    details.push([[x, .28, z], [.38, .31, .57], pelt],
      [[x, .23, z + .32], [.16, .16, .46], ivory, {grain: 0}]);
  }
  const sole = skin(paw, mat, painted, details).geometry;
  sole.computeBoundingBox();
  sole.translate(0, -sole.boundingBox.min.y, 0);
  return {upper, lower, paw, front, side};
}

function stretch(mesh, a, b, overlap = .63) {
  const span = b.clone().sub(a);
  mesh.position.copy(a).lerp(b, .5);
  mesh.scale.y = span.length() * overlap;
  mesh.quaternion.setFromUnitVectors(up, span.normalize());
}

export function makeCrownback(painted) {
  const group = new Group(), back = new Group(), head = new Group();
  const mat = furMaterial(painted);
  // A subtle, vertex-tinted bounce makes the dorsal fur readable in shade.
  mat.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance += vColor.rgb * 0.18;')};
  group.add(back);
  back.add(head);
  head.position.set(0, 4.13, 8.05);
  const body = [
    [[0, 1.18, -.6], [3.85, 3.53, 6.50], pelt, {dorsal: true}],
    [[0, 2.43, 4.4], [4.82, 4.97, 5.74], rust, {dorsal: true}],
    [[0, .2, 5.2], [3.83, 3.51, 4.31], '#603128'],
    [[0, 4.62, 3.61], [3.52, 3.02, 4.13], warm, {grain: .07, dorsal: true}],
    [[0, 3.40, 6.71], [3.49, 3.09, 4.05], pelt],
    [[0, -.82, 2.1], [2.81, 2.35, 4.38], dark],
    [[0, 2.0, -6.32], [1.40, 1.32, 1.55], dark]
  ];
  for (const side of [-1, 1]) {
    // Fur tips sit on the edge of an otherwise smooth continuous body. Long,
    // swept neck clumps, dangling belly, ragged haunch, never round flank lumps.
    for(let i=0;i<6;i++) body.push([[side*(3.22+i*.13),4.55-i*.53,7.16-i*.74],
       [.71,1.38,.81],i%2?rust:warm,{slant:side*(-.92-i*.15),taper:.93,grain:.10}]);
    for(let i=0;i<7;i++) body.push([[side*(2.65+.16*Math.sin(i)), -1.57,4.5-i*1.43],
       [.51,.88,.67],i%2?pelt:dark,{slant:Math.PI+side*.24,taper:.95,grain:.075}]);
    for(let i=0;i<4;i++)body.push([[side*3.0,.18+i*.45,-5.9-i*.28],
       [.73,1.10,.66],i%2?pelt:rust,{slant:side*(-1.4-i*.2),twist:-.4,taper:.92,grain:.09}]);
  }
  skin(back, mat, painted, body);
  const face = [
    [[0, 0, 0], [2.96, 2.57, 3.10], pelt],
    [[0, 1.15, .83], [2.74, 1.76, 2.44], rust],
    [[0, -.78, 2.27], [1.78, 1.10, 2.09], '#c49268'],
    [[0, -.45, 3.77], [1.30, .65, .77], '#271c24', {grain: .014}],
    [[0, -.89, 2.64], [1.38, .24, 1.60], '#261a20'],
    [[0,-1.03,2.65],[1.26,.18,1.36],'#3e2029']
  ];
  for (const side of [-1, 1]) {
    face.push(
      [[side * 2.10, 2.16, -1.00], [.86, .90, .51], dark],
      [[side * 2.14, 2.17, -.64], [.53, .54, .23], rose],
      [[side * 1.49, .35, 2.11], [.66, .38, .75], dark],
      [[side * 1.42, .40, 2.66], [.32, .22, .19], '#ffd486', {grain: 0}],
      [[side * 1.42, .40, 2.79], [.13, .155, .091], '#231a28', {grain: 0}],
      [[side * .97, 1.16, 2.58], [1.29, .36, .55], ivory, {slant: side * -.39}],
      [[side * 2.08, -.50, 1.17], [.76, 1.24, 1.42], '#a44c33', {slant: side * 2.45,taper:.8}],
      [[side * .92,-1.17,3.31],[.26,.58,.26],ivory,{taper:.82,slant:Math.PI,grain:0}],
      [[side * .42,-1.14,3.38],[.19,.33,.21],ivory,{taper:.78,slant:Math.PI,grain:0}]
    );
  }
  skin(head, mat, painted, face);
  const jaw = new Group();
  head.add(jaw);
  jaw.position.set(0, -1.02, .68);
  skin(jaw, mat, painted, [
    [[0, -.21, 1.40], [1.59, .66, 1.99], dark],
    [[0, .17, 1.54], [1.09, .15, 1.42], rose],
    [[0,.32,2.22],[.74,.19,.77],'#c47c83'],
    [[-.93, .31, 2.36], [.24, .41, .24], ivory],
    [[.93, .31, 2.36], [.24, .41, .24], ivory]
  ]);

  const legs = [];
  for (const front of [false, true]) for (const side of [-1, 1]) {
    legs.push(buildLeg(group, mat, painted, front, side));
  }
  return {group, back, head, jaw, legs};
}

export const crownbackGait = Object.freeze({stride: 12, stance: .64});
export const roarContact = .76;

// Walk is a four-beat bear gait. On the floor, paw sweep cancels root travel exactly.
// Pose positions are local to the actor; gameplay can solve the floor samples later.
export function poseCrownback(bear, motion, phase, time=null) {
  if (!Number.isFinite(phase)) throw new TypeError('Crownback phase must be finite');
  const {back, head, jaw, legs} = bear;
  const blendable=k=>k==='idle'||k==='walk'||k==='run';
  let transition=null;
  if(Number.isFinite(time)){
    const state=bear.gaitTransition||={last:null,from:null,at:0};
    if(state.last!==motion){
      state.from=blendable(state.last)&&blendable(motion)?[back,head,jaw,...legs.flatMap(l=>[l.upper,l.lower,l.paw])].map(mesh=>({mesh,pos:mesh.position.clone(),q:mesh.quaternion.clone(),scale:mesh.scale.clone()})):null;
      state.at=time;state.last=motion;
    }
    if(state.from){const f=Math.max(0,Math.min(1,(time-state.at)/.22));if(f>=1)state.from=null;else transition={from:state.from,f:ease(f)}}
  }
  const roar = motion === 'roar',swipe=motion==='swipe'||motion==='strikeQuick';
  const heavy=motion==='strikeHeavy',run=motion==='run',walk=motion==='walk'||run;
  const air=motion==='jump',roll=motion==='roll',brace=motion==='guard';
  const touch=motion==='land',hurt=motion==='hurt',change=motion==='change';
  // Engine gait is distance / 12, also when running. Use the same
  // distance per cycle; shorten stance to give the running cadence its weight.
  const stride = crownbackGait.stride,stance=run?.48:crownbackGait.stance;
  const clock = walk?((phase % 1) + 1) % 1:0;
  const t = Math.max(0, Math.min(1, phase));
  const rear = roar ? smooth(.04, .36, t) * (1 - smooth(.54, roarContact, t)) : 0;
  const impact = roar ? smooth(.58, roarContact, t) * (1 - smooth(roarContact, 1, t)) : 0;
  const fold=roll?beat(t,.20,.25):0, recoil=hurt?beat(t,.12,.56):0;
  const crouch=touch?beat(t,.15,.65):brace?1:change?1-ease(t):0;
  const leap=air?Math.sin(Math.PI*t):0, pounce=heavy?beat(t,.42,.22):0;
  const breath=motion==='idle'?.12*Math.sin(phase*2.4):0;
  const cue=bearClip(motion,phase,bear.clipPose||=(Object.create(null))),accent=walk?.65:roar?.20:motion==='idle'?.58:.28;
  const bounded=(x,m)=>Math.max(-m,Math.min(m,x));
  back.position.set(0,10.55+1.35*rear-.55*impact-.97*crouch-1.42*fold+1.67*leap+.84*pounce+breath
    +(walk?(run?.75:.31)*Math.sin(clock*tau*2):0)+bounded(cue.hipsMove[1]*2.7,.42)*accent,-.59*recoil);
  back.rotation.set(-1.12*rear-.24*leap+.18*crouch+.44*fold-.44*pounce,.17*recoil,
    walk?.06*Math.sin(clock*tau):-.21*recoil);
  back.rotation.x+=accent*bounded(cue.hips[0]*.25+cue.spine[0]*.65+cue.chest[0]*.45,.24);
  back.rotation.y+=accent*bounded(cue.hips[1]*.4+cue.spine[1]*.7,.15);
  back.rotation.z+=accent*bounded(cue.chest[2]*.4,.12);
  back.scale.set(1+.06*fold,1-.10*fold,1-.30*fold);
  back.updateMatrix();
  head.rotation.set(.30*rear+.13*impact+.31*crouch+.48*fold-.22*leap+.25*pounce-.24*recoil,
    roar?0:.05*Math.sin(clock*tau)+.22*recoil,0);
  head.rotation.x+=accent*bounded(cue.neck[0]*.80+cue.head[0],.36);
  head.rotation.y+=accent*bounded(cue.neck[1]+cue.head[1],.20);
  head.rotation.z+=accent*bounded(cue.neck[2]+cue.head[2],.24);
  jaw.rotation.x=.67*rear+.24*impact+.48*pounce+.14*recoil;
  for (const leg of legs) {
    const {front, side, paw, upper, lower} = leg;
    const phaseOffset = run?(front?(side<0?.53:.71):(side<0?0:.17)):(front?(side<0?.27:.77):(side<0?0:.5));
    const step = (clock + phaseOffset) % 1;
    const planted = step < stance;
    const swing = (step - stance) / (1 - stance);
    const tangent = -(1 - stance) * swing * (1 - swing) * (1 - 2 * swing);
    const footZ = planted
      ? stride * (stance / 2 - step)
      : stride * (stance * (-.5 + smooth(0, 1, swing)) + tangent);
    const footY=planted||!walk?0:(run?3.1:1.8)*Math.sin(Math.PI*swing)**2;
    const hip = point(side * (front ? 3.11 : 2.72), front ? 1.50 : -.15, front ? 4.4 : -4.0);
    hip.applyMatrix4(back.matrix);
    const z = front ? 5.55 : -4.45;
    const swingPaw=swipe&&front&&side>0?beat(t,.46,.3):0;
    const lifted = roar && front && rear > 0;
    const spread=side*(crouch*.57-fold*.86);
    const foot=point(side*(front?3.47:3.05)+spread,
      roar?(front?rear*(hip.y-5.3):0):swingPaw*3.1+footY+fold*4.5+leap*(front?4.3:2.8)+(front?2.55*pounce:0),
      z+(roar?(front?1.35*rear:0):swingPaw*4.3+(walk?footZ:0))+
        (front?-2.65:2.45)*fold+(front?3.6:-1.2)*leap+(front?4.1:0)*pounce);
    const knee = hip.clone().lerp(foot, .66);
    knee.x += side * (front ? .61 : .89);
    knee.z += front ? -1.21 : 1.66*(1-.84*rear);
    const j=(front?'f':'b'),sideKey=side<0?'-':'+',upperCue=cue[j+'up'+sideKey],lowerCue=cue[j+'low'+sideKey],footCue=cue[j+'foot'+sideKey];
    // Keep the stance foot exactly on its distance-based sweep; use source motion
    // to bend the knee and roll the lifted paw, not to slide the planted one.
    knee.z+=accent*bounded(Math.sin(upperCue[0])*.9-Math.sin(lowerCue[0])*.8,1.1);
    knee.x+=accent*bounded(upperCue[2]*.7,.42);
    const ankle = foot.clone().add(point(0, 1.05, -.15));
    stretch(upper, hip, knee);
    stretch(lower, knee, ankle, .49);
    paw.position.copy(foot);
    const freePitch=walk&&!planted?bounded(footCue[0]*.16,.18)*Math.sin(Math.PI*swing)**2:0;
    paw.rotation.set(lifted ? -.30 * rear : freePitch, side * .045, 0);
    leg.planted=roar?!lifted:!(swingPaw||fold||leap||front&&pounce)&&(walk?planted:true);
  }
  if(transition){const {from,f}=transition;for(const k of from){k.mesh.position.lerp(k.pos,1-f);k.mesh.quaternion.slerp(k.q,1-f);k.mesh.scale.lerp(k.scale,1-f)}}
  return bear;
}

const sample = new Vector3();
export function crownbackBounds(group) {
  group.updateMatrixWorld(true);
  let minY = Infinity, maxY = -Infinity, minX=Infinity,maxX=-Infinity,minZ=Infinity,maxZ=-Infinity, vertices = 0, triangles = 0;
  group.traverse(mesh => {
    if (!mesh.isMesh || !mesh.visible) return;
    if (mesh.isSkinnedMesh) mesh.skeleton.update();
    const count = mesh.geometry.attributes.position.count;
    for (let i = 0; i < count; i++) {
      mesh.getVertexPosition(i, sample).applyMatrix4(mesh.matrixWorld);
      if (![sample.x, sample.y, sample.z].every(Number.isFinite)) throw new Error('Nonfinite Crownback vertex');
      minX=Math.min(minX,sample.x);maxX=Math.max(maxX,sample.x);minZ=Math.min(minZ,sample.z);maxZ=Math.max(maxZ,sample.z);
      minY = Math.min(minY, sample.y);
      maxY = Math.max(maxY, sample.y);
    }
    vertices += count;
    triangles += (mesh.geometry.index?.count ?? count) / 3;
  });
  return {minY,maxY,minX,maxX,minZ,maxZ,vertices,triangles};
}


// Apply after the normal captain rig has supplied the resting/walking pose.
export function hybridMotion(figure,run,phase,action,pose){
 const b=figure.userData.bones;if(!b)return;
 if(action==='claw'){
  const wind=Math.sin(Math.PI*Math.min(1,phase)),swipe=Math.sin((phase-.12)*Math.PI*1.7);
  b.chest.rotation.x+=.24*wind;b.chest.rotation.y+=.53*swipe;
  b['upper+'].rotation.set(-1.40*wind,.24,-.40-.74*swipe);
  b['forearm+'].rotation.x=-.52-.24*wind;return
 }
 if(pose?.kind==='change'||pose?.kind==='land'||pose?.kind==='hurt'){
  const u=pose.kind==='change'?1-ease(pose.phase):beat(pose.phase,.16,.57);
  b.hips.position.y-=.57*u;b.chest.rotation.x+=.38*u;b.head.rotation.x-=.16*u;
  for(const k of ['-','+']){
   b['thigh'+k].rotation.x-=.50*u;b['shin'+k].rotation.x+=.79*u;
  }
  return
 }
 if(run){
  const a=phase*tau;b.hips.position.y-=.76;b.chest.rotation.x+=.96;b.head.rotation.x-=.62;
  for(const [i,k] of ['-','+'].entries()){
   const f=Math.sin(a+i*Math.PI);b['upper'+k].rotation.set(-1.05+.65*f,0,i?.19:-.19);
   b['forearm'+k].rotation.x=-.62+.39*f;
   b['thigh'+k].rotation.x-=.38*f+.22;b['shin'+k].rotation.x+=.26*(1+f)
  }
 }else b.chest.rotation.x+=.14
}

// A bounded, terrain-conforming crack rosette and dust ring. Geometry is pooled
// and only rewritten at the impact, never a terrain/structure deletion.
export function crownbackImpact(T,scene){
 const MAX=72,pos=new Float32Array(MAX*18),g=new T.BufferGeometry(),attr=new T.BufferAttribute(pos,3).setUsage(T.DynamicDrawUsage);
 g.setAttribute('position',attr);
 const mat=new T.MeshBasicMaterial({color:0x342320,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide});
 const cracks=new T.Mesh(g,mat);cracks.frustumCulled=false;cracks.visible=false;scene.add(cracks);
 const ring=new T.Mesh(new T.RingGeometry(.90,1,64),new T.MeshBasicMaterial({color:0xd3b394,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide}));
 ring.rotation.x=-Math.PI/2;ring.visible=false;scene.add(ring);
 let event;
 function update(hit,now,height,clear){
  const age=hit?now-hit.at:99;
  if(!hit||age<0||age>1.45){cracks.visible=ring.visible=false;return}
  if(hit!==event){
   event=hit;let n=0;
   function edge(a,b,w){
    if(n>=MAX||!clear(a.x,a.z)||!clear(b.x,b.z))return false;
    const d=Math.hypot(b.x-a.x,b.z-a.z)||1,nx=(b.z-a.z)/d*w,nz=-(b.x-a.x)/d*w;
    const corners=[[a.x+nx,a.z+nz],[a.x-nx,a.z-nz],[b.x+nx*.45,b.z+nz*.45],[a.x-nx,a.z-nz],[b.x-nx*.45,b.z-nz*.45],[b.x+nx*.45,b.z+nz*.45]];
    let i=n*18;for(const [x,z] of corners){pos[i++]=x;pos[i++]=height(x,z)+.10;pos[i++]=z}n++;return true
   }
   for(let i=0;i<10;i++){
    const angle=i*tau/10+.14*Math.sin(i*8.1);let a={x:hit.x,z:hit.z};
    for(let j=1;j<=5;j++){
     const r=j*(hit.range*.69/5),q=angle+Math.sin(i*19+j*5.7)*.17,b={x:hit.x+Math.cos(q)*r,z:hit.z+Math.sin(q)*r};
     if(!edge(a,b,.38-.045*j))break;
     if(j===3){const q2=q+(i%2?.48:-.48),r2=r+3;edge(b,{x:hit.x+Math.cos(q2)*r2,z:hit.z+Math.sin(q2)*r2},.17)}a=b
    }
   }
   g.setDrawRange(0,n*6);attr.needsUpdate=true;
  }
  cracks.visible=true;mat.opacity=.86*(1-age/1.45);
  ring.visible=age<.60;ring.position.set(hit.x,height(hit.x,hit.z)+.18,hit.z);ring.scale.setScalar(3+hit.range*.91*Math.min(1,age/.60));ring.material.opacity=.8*Math.max(0,1-age/.60)
 }
 return {update};
}
