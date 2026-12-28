import * as T from 'three';
import { captain as painted } from './painted-cast/players.js';
import { captain as realistic } from './real-cast/players.js';
import { makeCombatGuide, makeFocusMark } from './play/combat-guide-art.mjs';

const real = new URLSearchParams(location.search).get('look') === 'real';
const scene = new T.Scene();
scene.background = new T.Color(real ? '#39494d' : '#4f6e6e');
const camera = new T.PerspectiveCamera(38, 1, .1, 150);
const renderer = new T.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = T.SRGBColorSpace;
const court = document.querySelector('#court');
court.append(renderer.domElement);
scene.add(new T.HemisphereLight('#ffeac3', '#536e77', 2.5));
const sun = new T.DirectionalLight('#fff0d2', 2.3);
sun.position.set(-12, 24, 11);
scene.add(sun);

const terrain = (x, z) => .29 * Math.sin(x / 3.5) + .27 * Math.cos(z / 4);
const stones = ['#6c7863', '#737f6a'].map(color => new T.MeshStandardMaterial({ color, roughness: 1 }));
for (let row = -12; row <= 12; row++) {
  for (let col = -10; col <= 10; col++) {
    const x = col * 3, z = row * 3;
    const tileGeometry = new T.PlaneGeometry(3, 3, 2, 2);
    tileGeometry.rotateX(-Math.PI / 2);
    const corners = tileGeometry.attributes.position;
    for (let i = 0; i < corners.count; i++) {
      const xx = corners.getX(i) + x, zz = corners.getZ(i) + z;
      corners.setXYZ(i, xx, terrain(xx, zz), zz);
    }
    tileGeometry.computeVertexNormals();
    scene.add(new T.Mesh(tileGeometry, stones[(row + col) & 1]));
  }
}
const captain = (real ? realistic : painted)().group;
const opponent = (real ? realistic : painted)().group;
const rival = { x: 1.7, z: -8 };
opponent.position.set(rival.x, terrain(rival.x, rival.z), rival.z);
opponent.rotation.y = -.24;
opponent.userData.tick(3, false, 0, 0);
scene.add(captain, opponent);
const mark = makeFocusMark();
mark.position.set(rival.x, opponent.position.y + 7.25, rival.z);
mark.scale.setScalar(1.18);
const guide = makeCombatGuide();
scene.add(mark, guide.mesh);
const sword = new T.Group();
const steel = new T.Mesh(new T.BoxGeometry(.15, .14, 2.55),
  new T.MeshStandardMaterial({ color: '#cfdfde', metalness: .64, roughness: .37 }));
steel.position.z = 1.32;
const hilt = new T.Mesh(new T.BoxGeometry(.47, .13, .13),
  new T.MeshStandardMaterial({ color: '#b88f48', metalness: .45 }));
sword.add(steel, hilt);
captain.userData.bones['hand+'].add(sword);

const poses = [
  { step: 0, pitch: .08, hip: 0, arm: -.56, lead: .09, knee: .18 },
  { step: .56, pitch: .34, hip: -.43, arm: -1.13, lead: -.53, knee: .84 },
  { step: 1.64, pitch: .44, hip: -.28, arm: -1.43, lead: -.73, knee: .48 },
  { step: 2.3, pitch: .20, hip: -.13, arm: -1.02, lead: -.31, knee: .18 }
];
let activeShape = 'line';
let valid = true;
let phase = 0;

function render() {
  const { step, pitch, hip, arm, lead, knee } = poses[phase];
  captain.position.set(0, terrain(0, 3 - step), 3 - step);
  captain.rotation.y = Math.PI - .09;
  captain.userData.tick(2.5, false, 0, 0);
  const bones = captain.userData.bones;
  bones.chest.rotation.x = pitch;
  bones.hips.position.y += hip;
  bones['upper+'].rotation.x = arm;
  bones['forearm+'].rotation.x = -.48;
  bones['thigh-'].rotation.x = lead;
  bones['shin-'].rotation.x = knee;
  bones['thigh+'].rotation.x = -lead * .57;
  bones['shin+'].rotation.x = Math.max(.03, knee * .23);

  const width = court.clientWidth;
  const height = court.clientHeight;
  renderer.setSize(width, height);
  camera.aspect = width / height;
  camera.position.set(13, width < height ? 19 : 12, width < height ? 26 : 20);
  camera.lookAt(.7, 2, -2.5);
  camera.updateProjectionMatrix();
  mark.quaternion.copy(camera.quaternion);
  const vertices = guide.show({ shape: activeShape, origin: { x: 0, z: 2.4 - step },
    end: rival, radius: activeShape === 'circle' ? 3.5 : .82, valid }, terrain);
  renderer.render(scene, camera);
  document.querySelectorAll('[data-shape]').forEach(button =>
    button.setAttribute('aria-pressed', String(button.dataset.shape === activeShape)));
  window.combatControlsSketch = { shape: activeShape, valid, phase, step, vertices, focused: mark.visible };
}

document.querySelectorAll('[data-shape]').forEach(button => {
  button.onclick = () => { activeShape = button.dataset.shape; render(); };
});
document.querySelector('#blocked').onclick = event => {
  valid = !valid;
  event.currentTarget.setAttribute('aria-pressed', String(!valid));
  render();
};
document.querySelector('#focus').onclick = event => {
  mark.visible = !mark.visible;
  event.currentTarget.setAttribute('aria-pressed', String(mark.visible));
  render();
};
document.querySelector('#step').onclick = () => { phase = (phase + 1) % poses.length; render(); };
window.addEventListener('resize', render);
render();
