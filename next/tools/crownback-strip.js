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

const renderer = new T.WebGLRenderer({antialias: true, preserveDrawingBuffer: true});
renderer.setSize(width, height, false);
const camera = new T.PerspectiveCamera(61, width / height, .3, 140);
// Constant distance and target within each sheet for a fair size comparison.
const playingDistance = params.has('playing');
const distance = playingDistance ? 20.5 : width < height ? 42 : 28;
camera.position.set(Math.sin(angle) * distance, playingDistance ? 9 : 14, Math.cos(angle) * distance);
camera.lookAt(0, playingDistance ? 2.8 : 9, 0);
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
  grid.position.z = form === 'walk' ? -12 * phase : 0;
  if (humanForm) {
    human.userData.tick(2, false, 0, 0);
    hybrid.show(form === 'hybrid');
    sword.visible = form === 'human';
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
