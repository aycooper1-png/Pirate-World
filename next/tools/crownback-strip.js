// Review-only pose sheets. Bundle into a temporary folder with esbuild.
import * as T from 'three';
import {captain as paintedCaptain} from '../painted-cast/players.js';
import {captain as realisticCaptain} from '../real-cast/players.js';
import {addCrownbackHybrid, makeCrownback, poseCrownback, roarContact} from '../play/crownback-mesh.js';
import {playMove} from '../moves.js';

const params = new URLSearchParams(location.search);
const painted = params.get('look') !== 'realistic';
const viewport = params.get('size') === 'portrait' ? [390, 844] : [844, 390];
const [width, height] = viewport;
const sequence = params.get('pose');
const frames = 8;
const angle = (Number(params.get('angle')) || 40) * Math.PI / 180;
const scene = new T.Scene();
scene.background = new T.Color(painted ? '#678988' : '#6b8188');
scene.fog = new T.FogExp2(scene.background, .009);
const light = new T.DirectionalLight(0xffddae, 2.7);
light.position.set(-11, 17, 9);
scene.add(light, new T.HemisphereLight(0xd4ebff, 0x5b4649, 1.94));
const terrain = new T.Mesh(new T.PlaneGeometry(160, 160),
  new T.MeshStandardMaterial({color: painted ? 0x526e58 : 0x637964, roughness: .99}));
terrain.rotation.x = -Math.PI / 2;
terrain.position.y = -.08;
scene.add(terrain);
const grid = new T.GridHelper(118, 20, 0x62725e, 0x5b7462);
grid.position.y = -.062;
scene.add(grid);
const {group: human} = (painted ? paintedCaptain : realisticCaptain)();
const hybrid = addCrownbackHybrid(human, painted);
const bear = makeCrownback(painted);
scene.add(human, bear.group);
const sword = new T.Group();
const blade = new T.Mesh(new T.BoxGeometry(.11, .32, 2.9), new T.MeshStandardMaterial({
  color: 0xcfdee5, roughness: .28, metalness: .6
}));
blade.position.z = 1.47;
const hilt = new T.Mesh(new T.BoxGeometry(.56, .12, .27), new T.MeshStandardMaterial({color: 0x78492d}));
sword.add(blade, hilt);
human.userData.bones['hand+'].add(sword);

const ring = new T.Mesh(new T.RingGeometry(.93, 1, 48),
  new T.MeshBasicMaterial({color: 0xffc78a, transparent: true, depthWrite: false, side: T.DoubleSide}));
ring.rotation.x = -Math.PI / 2;
ring.position.y = .035;
scene.add(ring);


// Original scale reference, not a gameplay building. A fixed-size door lintel
// is never used to artificially resize the captain; dimensions stay fixed.
const house = new T.Group(), houseScale=params.has('house');
function block(x,y,z,w,h,d,color,rot=0){
 const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color,roughness:.86}));
 mesh.position.set(x,y,z);mesh.rotation.z=rot;house.add(mesh);return mesh
}
block(0,4.5,0,12,9,10,0xbba087);
block(0,.24,0,12.5,.48,10.5,0x665e54);
for(const k of [-1,1]){
 block(k*5.85,4.5,0,.25,9.1,10.1,0x654e38);
 block(k*3.25,10.25,0,7.8,.45,11.4,0x704c3b,k*-.49);
 block(k*3.5,5.7,5.07,1.8,2.1,.22,0x7c644c);
 block(k*3.5,5.7,5.2,1.44,1.74,.10,0x385d68);
 block(k*3.5,5.7,5.28,.13,1.74,.10,0x967b51);
}
block(0,3.75,5.12,2.7,7.5,.26,0x5d4032);
block(0,7.66,5.2,3.3,.3,.5,0x6f503a);
house.position.set(-17,0,-10);house.visible=houseScale;scene.add(house);
const dustGroup=new T.Group(),dustGeo=new T.IcosahedronGeometry(1,1);
const dust=[];
for(let i=0;i<24;i++){
 const g=new T.Mesh(dustGeo,new T.MeshStandardMaterial({color:i%3?0xc4ae8c:0x98866d,transparent:true,depthWrite:false,roughness:1}));
 dustGroup.add(g);dust.push(g)
}
scene.add(dustGroup);
const props=[];
for(let i=0;i<7;i++){
 const p=new T.Mesh(new T.DodecahedronGeometry(.25+i*.035,0),new T.MeshStandardMaterial({color:0x7a7463,roughness:1}));
 const a=i*2.4,r=8+(i%3)*2;p.position.set(Math.sin(a)*r,.35,Math.cos(a)*r);scene.add(p);props.push({p,base:p.position.clone()})
}

const renderer = new T.WebGLRenderer({antialias: true, preserveDrawingBuffer: true});
renderer.setSize(width, height, false);
const camera = new T.PerspectiveCamera(61, width / height, .3, 140);
// Constant distance and target within each sheet for a fair size comparison.
const playingDistance = params.has('playing');
const distance = playingDistance ? 20.5 : houseScale ? (width < height ? 58 : 42) : width < height ? 42 : 28;
const cameraBase=new T.Vector3(Math.sin(angle)*distance,playingDistance?9:houseScale?18:14,Math.cos(angle)*distance);
const target=new T.Vector3(houseScale?-5:0,playingDistance?2.8:9,houseScale?-3:0);
camera.position.copy(cameraBase);camera.lookAt(target);
const canvas = document.createElement('canvas');
const rows = [
  ['Human · shoulder check', 'human'],
  ['Hybrid · claw scoop', 'hybrid'],
  ['Whole bear · walk', 'walk'],
  ['Whole bear · Housebreaker Roar', 'roar']
];
const selected = rows.find(r => r[1] === sequence);
const shown = selected ? [selected] : rows;
canvas.width = width * (selected ? 1 : frames);
canvas.height = (height + 27) * shown.length;
const ctx = canvas.getContext('2d');
ctx.font = 'bold 15px system-ui';
const frameHint = Math.max(0, Math.min(7, Number(params.get('frame')) || 0));

function render(form, phase) {
  const humanForm = form === 'human' || form === 'hybrid';
  bear.group.visible = !humanForm;
  human.visible = humanForm;
  ring.visible = form === 'roar' && phase >= roarContact;
  if (ring.visible) {
    ring.scale.setScalar(3 + 17 * (phase - roarContact));
    ring.material.opacity = .75 * (1 - phase) / (1 - roarContact);
  }
  const shock=form==='roar'?Math.max(0,(phase-roarContact)/(1-roarContact)):0;
  const erupt=form==='roar'&&phase>=roarContact&&phase<1;
  dustGroup.visible=erupt;
  for(let i=0;i<dust.length;i++){
    const g=dust[i],a=i*2.399963,r=3+shock*(10+(i%4));
    g.position.set(Math.sin(a)*r,.32+Math.sin(Math.PI*shock)*(.3+i%5*.29),Math.cos(a)*r+3);
    g.scale.setScalar((.4+shock*.57)*(1+i%4*.17));g.material.opacity=.48*(1-shock)**1.35;
  }
  for(const [i,{p,base}] of props.entries()){
    p.position.copy(base);p.position.y+=erupt?Math.sin(Math.PI*shock)*(.4+i%3*.23):0;
    p.rotation.set(shock*i*.7,shock*i*.2,0)
  }
  camera.position.copy(cameraBase);
  if(erupt){const k=(1-shock)*.42;camera.position.x+=Math.sin(shock*29)*k;camera.position.y+=Math.cos(shock*40)*k}
  camera.lookAt(target);
  grid.position.z = form === 'walk' ? -12 * phase : 0;
  if (humanForm) {
    human.userData.tick(2, false, 0, 0);
    hybrid.show(form === 'hybrid');
    sword.visible = true;
    // Use the approved-for-library 040 source. Chop the clip between windup
    // and contact and layer it only over chest/arms; preserve support feet.
    const blend = Math.sin(Math.PI * phase);
    const joints = form === 'human'
      ? ['chest', 'upper+', 'forearm+', 'hand+']
      : ['chest', 'upper-', 'forearm-', 'hand-', 'upper+', 'forearm+', 'hand+'];
    playMove(human, form === 'human' ? 'block' : 'twin', .18 + .55 * phase, blend, joints);
  } else {
    poseCrownback(bear, form, phase);
  }
  renderer.render(scene, camera);
}

for (let row = 0; row < shown.length; row++) {
  const [label, form] = shown[row];
  const samples = form === 'roar' ? [0, .12, .25, .40, .60, roarContact, .86, 1]
    : Array.from({length: frames}, (_, i) => i / (frames - 1));
  for (const i of selected ? [frameHint] : samples.keys()) {
    render(form, samples[i]);
    const x = selected ? 0 : i * width, y = row * (height + 27);
    ctx.fillStyle = '#112a2b';
    ctx.fillRect(x, y, width, 27);
    ctx.fillStyle = '#f8e7cb';
    ctx.fillText(label + ' · ' + Math.round(samples[i] * 100) + '%', x + 9, y + 19);
    ctx.drawImage(renderer.domElement, x, y + 27);
  }
}
document.body.style.margin = '0';
document.body.append(canvas);
document.title = 'Crownback pose study · ' + (painted ? 'Painted' : 'Realistic');

