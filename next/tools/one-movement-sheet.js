// 043 sketch renderer. Uses the game's actual rigs, weapon scale and chase camera.
import * as Three from 'three';
import {captain as painted} from '../painted-cast/players.js';
import {captain as real} from '../real-cast/players.js';
import {weaponProfile} from '../weapon-data.js';
import {applyStudyPose, sequences} from './one-movement-poses.js';

const params = new URLSearchParams(location.search);
const look = params.get('look') === 'real' ? 'real' : 'painted';
const type = params.get('type') || 'core';
const set = type === 'core' ? sequences : sequences.filter(clip => clip.strike);
const weapon = type === 'core' ? 'cutlass' : type;
const renderer = new Three.WebGLRenderer({antialias: true, preserveDrawingBuffer: true});
const viewWidth = 670, viewHeight = 310, cellWidth = 217, cellHeight = 160, margin = 18;
renderer.setSize(viewWidth, viewHeight, false);
const scene = new Three.Scene();
scene.background = new Three.Color('#a3b7b4');
const sun = new Three.DirectionalLight('#ffe7bd', 2.25);
sun.position.set(-7, 17, -11);
scene.add(sun, new Three.HemisphereLight('#e5f0ff', '#586b68', 2.1));
const ground = new Three.Mesh(
  new Three.PlaneGeometry(500, 500),
  new Three.MeshStandardMaterial({color: '#acbc9d', roughness: 1})
);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -.035;
scene.add(ground, new Three.GridHelper(80, 40, '#879c8f', '#8ea196'));

const {group: rig} = (look === 'real' ? real : painted)();
scene.add(rig);
const bones = rig.userData.bones;
const blades = [];
const steel = new Three.MeshStandardMaterial({color: '#dfeaff', metalness: .28, roughness: .31});
const brass = new Three.MeshStandardMaterial({color: '#b7853e'});
function box(group, mat, size, pos) {
  const part = new Three.Mesh(new Three.BoxGeometry(...size), mat);
  part.position.set(...pos);
  group.add(part);
}
for (const side of weapon === 'twins' ? ['-', '+'] : ['+']) {
  const blade = new Three.Group();
  blade.position.set(side === '+' ? .03 : -.03, -.2, .1);
  blade.scale.set(...weaponProfile(weapon).scale);
  box(blade, steel, weapon === 'greatblade' ? [.09, .58, 3] : [.09, .34, 3], [0, 0, 1.65]);
  box(blade, brass, [.60, .45, .14], [0, 0, .12]);
  box(blade, brass, [.14, .14, weapon === 'greatblade' ? 1.05 : .70], [0, 0, -.45]);
  bones['hand' + side].add(blade);
  blades.push(blade);
}

const camera = new Three.PerspectiveCamera(61, viewWidth / viewHeight, .34, 6500);
const distance = 20.5, pitch = .16, yaw = .19;
camera.position.set(-Math.sin(yaw) * distance * Math.cos(pitch),
  5.5 + Math.sin(pitch) * distance, -Math.cos(yaw) * distance * Math.cos(pitch));
camera.lookAt(0, 5.5 + Math.min(distance * .135, distance * .42 - 5.1), 0);
const mesh = rig.children.find(child => child.isSkinnedMesh);
const vertex = new Three.Vector3();
function floorOffset() {
  rig.updateMatrixWorld(true);
  let low = Infinity;
  for (let i = 0; i < mesh.geometry.attributes.position.count; i++) {
    mesh.getVertexPosition(i, vertex).applyMatrix4(mesh.matrixWorld);
    low = Math.min(low, vertex.y);
  }
  return low;
}

const sheet = document.createElement('canvas');
sheet.width = cellWidth * 8;
sheet.height = (cellHeight + margin) * set.length;
document.body.style.cssText = 'margin:0;background:#243542';
document.body.appendChild(sheet);
const context = sheet.getContext('2d');
context.font = '14px sans-serif';
const measured = [];
for (const [row, sequence] of set.entries()) {
  let previous, worst = 0, rootWorst = 0;
  const samples = [], order = Object.keys(bones);
  const sampleCount = Math.ceil(sequence.duration * 60 / 7) * 7;
  for (let frame = 0; frame <= sampleCount; frame++) {
    const height = applyStudyPose(rig, sequence, frame / sampleCount, weapon);
    const current = [rig.quaternion, ...order.map(key => bones[key].quaternion)];
    if (previous && weapon === 'greatblade') {
      // The off-hand CCD solve can switch branches. Follow its previous
      // orientation in the sketch so it cannot snap directly to a new solve.
      for (const key of ['upper-', 'forearm-']) {
        const i = order.indexOf(key) + 1;
        const turn = previous[i].angleTo(current[i]);
        const limit = Math.PI * 1.6 * sequence.duration / sampleCount;
        if (turn > limit) current[i].slerp(previous[i], 1 - limit / turn);
      }
    }
    if (previous) {
      rootWorst = Math.max(rootWorst, previous[0].angleTo(current[0]));
      for (let i = 1; i < current.length; i++) worst = Math.max(worst, previous[i].angleTo(current[i]));
    }
    previous = current.map(quaternion => quaternion.clone());
    if (frame % (sampleCount / 7) === 0) samples.push({height, joints: previous});
  }
  if (!Number.isFinite(worst) || !Number.isFinite(rootWorst)) throw new Error('Nonfinite pose');
  measured.push({name: sequence.name, jointDegrees: +(worst * 180 / Math.PI).toFixed(1),
    rootDegrees: +(rootWorst * 180 / Math.PI).toFixed(1)});
  for (let column = 0; column < 8; column++) {
    rig.position.set(0, 0, 0);
    const {height, joints} = samples[column];
    rig.quaternion.copy(joints[0]);
    for (const [i, key] of order.entries()) bones[key].quaternion.copy(joints[i + 1]);
    const lowest = floorOffset();
    if (!Number.isFinite(lowest)) throw new Error('Nonfinite skinned floor');
    rig.position.y = .025 + height - lowest;
    for (const blade of blades) blade.visible = sequence.strike;
    renderer.render(scene, camera);
    const x = column * cellWidth, y = row * (cellHeight + margin);
    context.fillStyle = '#243542';
    context.fillRect(x, y, cellWidth, cellHeight + margin);
    context.fillStyle = '#f5eddb';
    context.fillText(column === 0 ? sequence.name : String(column + 1), x + 7, y + 14);
    context.drawImage(renderer.domElement, (viewWidth - cellWidth) / 2, 126, cellWidth,
      cellHeight, x + 1, y + margin, cellWidth - 2, cellHeight);
  }
}
window.oneMovementStudy = {look, type, rows: measured, cells: set.length * 8};
