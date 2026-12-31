// 043 posed silhouettes shared by the preview and the trial renderer.
import {Quaternion, Vector3} from 'three';
import {weaponHoldPose} from '../combat-pose.js';

const rad = Math.PI / 180;
const stance = {legs: [-5, 9, -8, 13], arms: [2, -12, -9, -19]};
const load = {lean: 27, legs: [-45, 83, -48, 91], arms: [-31, -54, -33, -48]};
const runLoad = {lean: 41, hips: -15, legs: [-58, 84, 23, 40], arms: [31, -50, -45, -63]};
const lift = {lean: -14, legs: [-20, 22, -9, 19], arms: [-48, -46, -60, -43], height: 1.15};
const tuck = {lean: 14, legs: [-94, 125, -98, 132], arms: [-64, -103, -68, -101], height: 2.8};
const reach = {lean: 10, legs: [-21, 29, -25, 30], arms: [-14, -42, -24, -32], height: 1.2};
const catchGround = {lean: 31, legs: [-54, 93, -44, 77], arms: [18, -36, 34, -36]};
const stride = {lean: 19, hips: -9, legs: [-50, 58, 24, 61], arms: [19, -59, -38, -79]};
const runLift = {lean: 13, hips: 10, legs: [23, 69, -69, 26], arms: [26, -85, -71, -38], height: .85};
const runTuck = {lean: 31, hips: -16, legs: [43, 23, -109, 105], arms: [-77, -45, 38, -66], height: 2.3};
const runReach = {lean: 18, hips: 10, legs: [12, 69, -51, 19], arms: [29, -55, -35, -73], height: .75};
const rollEntry = {lean: 31, hips: 13, legs: [-56, 100, -75, 104], arms: [-67, -35, -63, -27], tumble: 26};
const rollBall = {lean: 27, hips: 20, legs: [-92, 141, -98, 140], arms: [-68, -113, -74, -103]};
const rollHands = {lean: 51, legs: [-58, 107, -63, 108], arms: [-89, -27, -91, -28], tumble: 336};
const rollExit = {lean: 37, legs: [-63, 108, -49, 98], arms: [10, -31, 17, -29], tumble: 360};
const spring = {lean: 34, legs: [-41, 47, 36, 70], arms: [-85, -23, 27, -53], tumble: 360, height: .9};
const bound = {lean: 18, legs: [-40, 80, 29, 107], arms: [-49, -65, 28, -44], tumble: 360, height: 1.65};
const ready = {lean: 11, hips: -16, legs: [-24, 31, 3, 27], arms: [-52, -67, -11, -54], steer: [-17, 30]};
const lowBlade = {lean: 43, hips: -26, legs: [-62, 104, -42, 79], arms: [-42, -76, 26, -34], steer: [16, -58]};
const riseBlade = {lean: -16, hips: 26, legs: [-21, 32, -24, 42], arms: [-110, -40, -46, -32], steer: [-40, 25]};
const clearBlade = {lean: 13, hips: 36, legs: [-30, 46, -7, 24], arms: [-79, -77, -65, -11], steer: [-67, 62]};
const airCoil = {lean: 9, hips: -39, legs: [-80, 113, -36, 88], arms: [-36, -51, -62, -86], steer: [-40, -50], height: 2.5};
const airTurn = {lean: -8, hips: 35, legs: [-38, 100, -91, 108], arms: [-68, -29, -92, -52], steer: [-48, 53], height: 3.0};
const airFollow = {lean: 18, hips: 50, legs: [-63, 79, -37, 113], arms: [-56, -38, -80, -39], steer: [-61, 76], height: 2.35};
const over = {lean: -15, hips: -12, legs: [-61, 101, -44, 83], arms: [-149, -62, -136, -64], steer: [-25, 22], height: 2.5};
const down = {lean: 29, hips: 4, legs: [-42, 76, -46, 87], arms: [-65, -17, -61, -25], steer: [-12, 12], height: .8};
const kneel = {lean: 46, hips: -16, legs: [-54, 94, -20, 119], arms: [-55, -28, -49, -43], steer: [-14, 13]};
// Keep the forward boot under the captain as the rear leg steps back out of the kneel.
const gatherRear = {...lowBlade, hips: -16, legs: [-54, 94, -43, 118]};
const uprightDrop = {...ready, legs: [-44, 76, -30, 61]};
const roll = (tumble, pose = rollBall) => ({...pose, tumble});
const air = (pose, height) => ({...pose, height});

export const sequences = [
  {name: 'Standing jump', duration: .72, frames: [stance, load, lift, tuck, tuck, reach, catchGround, stance]},
  {name: 'Running jump', duration: .64, frames: [stride, runLoad, runLift, runTuck, air(runTuck, 2.65), runReach, catchGround, stride]},
  {name: 'Shoulder roll', duration: .44, frames: [stance, rollEntry, roll(112), roll(195), roll(267), rollHands, rollExit, roll(360, stance)]},
  {name: 'Jump → tumble landing', duration: .70, frames: [air(reach, 2.1), air(rollEntry, .9), roll(96), roll(182), roll(265), rollHands, rollExit, roll(360, stride)]},
  {name: 'Roll → spring out', duration: .67, frames: [roll(230), roll(296), rollHands, spring, bound, roll(360, air(runReach, .9)), roll(360, catchGround), roll(360, stride)]},
  {name: 'Roll → rising cut', duration: .71, strike: true, frames: [roll(262), rollHands, roll(360, lowBlade), roll(360, riseBlade), roll(360, clearBlade), roll(360, ready), roll(360, ready), roll(360, ready)]},
  {name: 'Jump → turning cut', duration: .57, strike: true, frames: [lift, airCoil, airTurn, airFollow, air(ready, 1.7), air(reach, .65), catchGround, ready]},
  {name: 'Fall → held drop cut', duration: .78, strike: true, frames: [air(tuck, 3), over, over, down, kneel, kneel, gatherRear, uprightDrop]},
  {name: 'After contact → roll', duration: .71, strike: true, frames: [riseBlade, clearBlade, ready, rollEntry, roll(131), roll(239), rollHands, roll(360, rollExit)]},
  {name: 'After contact → jump', duration: .76, strike: true, frames: [riseBlade, clearBlade, lowBlade, lift, tuck, reach, catchGround, ready]},
];

const interpolate = (a, b, t) => a + (b - a) * t;
const field = (a, b, key, t) => interpolate(a[key] ?? 0, b[key] ?? 0, t);
const angle = (a, b, key, index, t) =>
  rad * interpolate(a[key]?.[index] ?? 0, b[key]?.[index] ?? 0, t);
const clamp = x => Math.max(0, Math.min(1, x));
const dropDirection = [
  [.15, .64, -.55], [.10, .96, -.13], [.12, .94, .25], [.12, .15, .96],
  [.09, -.64, .76], [.12, -.56, .79], [.38, -.12, .92], [.48, .38, .78],
];
const across = new Vector3(), current = new Vector3();
const world = new Quaternion(), parent = new Quaternion(), change = new Quaternion();
function aimDrop(group, hand, index, t, side) {
  const [a, b] = [dropDirection[index], dropDirection[index + 1]];
  across.set(interpolate(a[0], b[0], t) * side, interpolate(a[1], b[1], t),
    interpolate(a[2], b[2], t)).normalize();
  group.getWorldQuaternion(parent);
  across.applyQuaternion(parent);
  hand.getWorldQuaternion(world);
  current.set(0, 0, 1).applyQuaternion(world);
  change.setFromUnitVectors(current, across);
  hand.parent.getWorldQuaternion(parent).invert();
  hand.quaternion.copy(world.premultiply(change).premultiply(parent));
}
function softEdges(u) {
  const edge = .14;
  if (u < edge) return u * u / (2 * edge * (1 - edge));
  if (u > 1 - edge) return 1 - (1 - u) ** 2 / (2 * edge * (1 - edge));
  return (u - edge / 2) / (1 - edge);
}
export function applyStudyPose(group, sequence, progress, weapon) {
  const position = Math.max(0, Math.min(7, progress * 7));
  const index = Math.min(6, Math.floor(position));
  const from = sequence.frames[index], to = sequence.frames[index + 1];
  const t = softEdges(position - index);
  const bones = group.userData.bones;
  for (const bone of Object.values(bones)) bone.quaternion.identity();
  const lean = field(from, to, 'lean', t);
  const hips = field(from, to, 'hips', t);
  bones.hips.rotation.y = hips * rad * .47;
  bones.chest.rotation.set(lean * rad, hips * rad * .53, -hips * rad * .19);
  bones.head.rotation.set(-lean * rad * .45, -hips * rad * .38, 0);
  bones.scarf.rotation.x = rad * (20 + Math.abs(hips) * .42);
  if (bones.cape) bones.cape.rotation.x = rad * (Math.abs(lean) * .45);
  for (const [sideIndex, key] of ['-', '+'].entries()) {
    const side = sideIndex ? 1 : -1;
    const leg = angle(from, to, 'legs', sideIndex * 2, t);
    const knee = angle(from, to, 'legs', sideIndex * 2 + 1, t);
    bones['thigh' + key].rotation.set(leg, 0, side * .045);
    bones['shin' + key].rotation.x = knee;
    bones['foot' + key].rotation.x = -(leg + knee) * .60;
    const steer = angle(from, to, 'steer', sideIndex, t);
    const arm = angle(from, to, 'arms', sideIndex * 2, t);
    const elbow = angle(from, to, 'arms', sideIndex * 2 + 1, t);
    const twinLead = weapon === 'twins' && sequence.strike && sideIndex === 0 ?
      Math.abs(steer) * .62 : 0;
    bones['upper' + key].rotation.set(arm - twinLead, steer, side * (.12 + twinLead * .15), 'YXZ');
    bones['forearm' + key].rotation.x = elbow;
    bones['hand' + key].rotation.set(0, steer * .34, side * .12);
  }
  group.rotation.set(field(from, to, 'tumble', t) * rad, 0, 0, 'YXZ');
  const drop = sequence.name === 'Fall → held drop cut';
  if (drop) {
    aimDrop(group, bones['hand+'], index, t, 1);
    if (weapon === 'twins') aimDrop(group, bones['hand-'], index, t, -1);
  }
  let grip = weapon === 'greatblade' && sequence.strike ? 1 : 0;
  if (grip && sequence.name === 'Roll → rising cut') grip *= clamp((progress - .12) / .27);
  if (grip && sequence.name === 'After contact → roll') grip *= clamp((.62 - progress) / .30);
  if (drop && weapon === 'cutlass') grip = clamp(progress * 5) * clamp((1 - progress) * 4);
  if (grip > 0) {
    const joints = [bones['upper-'], bones['forearm-']];
    const start = joints.map(joint => joint.quaternion.clone());
    weaponHoldPose(group, 'greatblade');
    for (const [i, joint] of joints.entries()) joint.quaternion.slerp(start[i], 1 - grip);
  }
  return field(from, to, 'height', t);
}
