// Crownback pose study. The captain's normal mesh and the quadruped are different rigs.
import {
  Group, Mesh, MeshStandardMaterial, SphereGeometry, Color, Vector3,
  Float32BufferAttribute
} from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const tau = 2 * Math.PI;
const up = new Vector3(0, 1, 0);
const pelt = '#713529';
const rust = '#9e4c30';
const warm = '#b85d3a';
const dark = '#392027';
const ivory = '#e7c9a6';
const rose = '#965663';
const point = (x, y, z) => new Vector3(x, y, z);
const smooth = (a, b, x) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function furMaterial(painted) {
  return new MeshStandardMaterial({vertexColors: true, roughness: .89, flatShading: painted});
}

function part(center, size, shade, painted, {grain = .025, slant = 0} = {}) {
  const small = Math.min(...size) < .55;
  const medium = Math.max(...size) < 1.80;
  const segments = small ? 8 : medium ? 12 : painted ? 14 : 18;
  const rings = small ? 5 : medium ? 7 : painted ? 9 : 12;
  const geom = new SphereGeometry(1, segments, rings);
  const pos = geom.attributes.position;
  const colors = [];
  const base = new Color(shade);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const fuzz = Math.sin(x * 13 + y * 9) * Math.cos(z * 15 - y * 11);
    const volume = 1 + fuzz * grain;
    pos.setXYZ(i, x * volume, y * volume, z * volume);
    const c = base.clone().multiplyScalar(.92 + .13 * y + .10 * fuzz);
    colors.push(c.r, c.g, c.b);
  }
  geom.setAttribute('color', new Float32BufferAttribute(colors, 3));
  geom.computeVertexNormals();
  geom.scale(...size).rotateZ(slant).translate(...center);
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
  const bones = figure.userData.bones;
  const mat = furMaterial(painted);
  const fur = [];
  function add(bone, specs) {
    fur.push(skin(bone, mat, painted, specs));
  }
  add(bones.chest, [
    [[0, 1.02, -.09], [.95, .69, .51], pelt],
    [[-.63, 1.19, -.13], [.65, .55, .51], rust, {slant: -.44}],
    [[.63, 1.19, -.13], [.65, .55, .51], rust, {slant: .44}],
    [[-.34, 1.14, .34], [.38, .43, .17], warm],
    [[.34, 1.14, .34], [.38, .43, .17], warm]
  ]);
  for (const side of [-1, 1]) {
    const sign = side < 0 ? '-' : '+';
    add(bones['upper' + sign], [
      [[side * .18, -.12, -.015], [.48, .53, .40], rust],
      [[side * .19, -.46, -.05], [.38, .35, .33], pelt],
      [[side * .27, -.29, -.2], [.26, .50, .22], dark, {slant: side * -.42}]
    ]);
    add(bones['forearm' + sign], [
      [[side * .076, -.25, .03], [.37, .54, .32], pelt],
      [[side * .17, -.45, .11], [.24, .27, .20], rust]
    ]);
  }
  // The human face and cap remain; fur ridges frame the visible eyes.
  add(bones.head, [
    [[-.42, .47, .45], [.22, .066, .08], ivory, {grain: 0, slant: -.16}],
    [[.42, .47, .45], [.22, .066, .08], ivory, {grain: 0, slant: .16}],
    [[-.55, .23, -.01], [.21, .34, .23], rust, {slant: -.23}],
    [[.55, .23, -.01], [.21, .34, .23], rust, {slant: .23}]
  ]);
  return {show: value => { for (const mesh of fur) mesh.visible = value; }, fur};
}

function buildLeg(root, mat, painted, front, side) {
  const upper = skin(root, mat, painted, [
    [[0, 0, 0], [front ? 1.46 : 1.32, 1, 1.68], front ? rust : pelt],
    [[side * .69, .22, -.21], [.74, .78, .94], dark]
  ]);
  const lower = skin(root, mat, painted, [
    [[0, .03, 0], [1.04, 1, 1.05], dark],
    [[side * .24, .38, -.16], [.91, .46, .87], pelt]
  ]);
  const paw = new Group();
  root.add(paw);
  const details = [
    [[0, .45, .12], [1.25, .54, 1.64], dark],
    [[0, .18, .27], [.85, .18, 1.05], rose]
  ];
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * .54;
    const z = 1.31 - Math.abs(i - 1.5) * .16;
    details.push([[x, .28, z], [.30, .26, .47], pelt],
      [[x, .23, z + .32], [.12, .13, .40], ivory, {grain: 0}]);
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
  group.add(back);
  back.add(head);
  head.position.set(0, 4.45, 8.05);
  const body = [
    [[0, 1.14, -.8], [3.59, 3.16, 6.47], pelt],
    [[0, 2.22, 4.7], [4.53, 4.91, 5.68], rust],
    [[0, .2, 5.2], [3.83, 3.51, 4.31], '#603128'],
    [[0, 4.26, 1.15], [3.50, 2.51, 4.95], warm, {grain: .06}],
    [[0, -.82, 2.1], [2.81, 2.35, 4.38], dark],
    [[0, 2.0, -6.32], [1.40, 1.32, 1.55], dark]
  ];
  for (const side of [-1, 1]) for (let i = 0; i < 7; i++) {
    body.push([[side * (3.44 - i * .11), 1.83 + i * .39, 5.72 - i * .84],
      [.94, 1.42, 1.70], i % 2 ? pelt : warm, {slant: side * -.42, grain: .075}]);
  }
  skin(back, mat, painted, body);
  const face = [
    [[0, 0, 0], [2.96, 2.57, 3.10], pelt],
    [[0, 1.15, .83], [2.74, 1.76, 2.44], rust],
    [[0, -.78, 2.27], [1.78, 1.10, 2.09], '#c49268'],
    [[0, -.45, 3.77], [1.30, .65, .77], '#271c24', {grain: .014}],
    [[0, -.65, 2.45], [1.55, .52, 1.78], '#4b282a']
  ];
  for (const side of [-1, 1]) {
    face.push(
      [[side * 2.10, 2.16, -1.00], [.86, .90, .51], dark],
      [[side * 2.14, 2.17, -.64], [.53, .54, .23], rose],
      [[side * 1.49, .35, 2.11], [.66, .38, .75], dark],
      [[side * 1.42, .40, 2.66], [.24, .18, .16], '#e8ac5d', {grain: 0}],
      [[side * 1.42, .40, 2.79], [.083, .137, .072], '#231a28', {grain: 0}],
      [[side * 1.00, 1.16, 2.39], [1.10, .26, .41], ivory, {slant: side * -.26}],
      [[side * 2.08, -.50, 1.17], [.73, 1.14, 1.42], '#a44c33', {slant: side * .44}]
    );
  }
  skin(head, mat, painted, face);
  const jaw = new Group();
  head.add(jaw);
  jaw.position.set(0, -1.02, .68);
  skin(jaw, mat, painted, [
    [[0, -.21, 1.40], [1.59, .66, 1.99], dark],
    [[0, .17, 1.54], [1.09, .15, 1.42], rose],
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
export function poseCrownback(bear, motion, phase) {
  if (!Number.isFinite(phase)) throw new TypeError('Crownback phase must be finite');
  const {back, head, jaw, legs} = bear;
  const roar = motion === 'roar';
  const stride = crownbackGait.stride, stance = crownbackGait.stance;
  const clock = ((phase % 1) + 1) % 1;
  const t = Math.max(0, Math.min(1, phase));
  const rear = roar ? smooth(.04, .36, t) * (1 - smooth(.54, roarContact, t)) : 0;
  const impact = roar ? smooth(.58, roarContact, t) * (1 - smooth(roarContact, 1, t)) : 0;
  back.position.set(0, 10.55 + .7 * rear - .55 * impact + (roar ? 0 : .31 * Math.sin(clock * tau * 2)), 0);
  back.rotation.set(-1.03 * rear, 0, roar ? 0 : .035 * Math.sin(clock * tau));
  back.updateMatrix();
  head.rotation.set(.30 * rear + .13 * impact, roar ? 0 : .05 * Math.sin(clock * tau), 0);
  jaw.rotation.x = -.53 * rear - .22 * impact;
  for (const leg of legs) {
    const {front, side, paw, upper, lower} = leg;
    const phaseOffset = front ? (side < 0 ? .27 : .77) : (side < 0 ? 0 : .5);
    const step = (clock + phaseOffset) % 1;
    const planted = step < stance;
    const swing = (step - stance) / (1 - stance);
    const tangent = -(1 - stance) * swing * (1 - swing) * (1 - 2 * swing);
    const footZ = planted
      ? stride * (stance / 2 - step)
      : stride * (stance * (-.5 + smooth(0, 1, swing)) + tangent);
    const footY = planted ? 0 : 1.8 * Math.sin(Math.PI * swing) ** 2;
    const hip = point(side * (front ? 2.87 : 2.49), front ? 1.50 : -.15, front ? 4.4 : -4.0);
    hip.applyMatrix4(back.matrix);
    const z = front ? 5.55 : -4.45;
    const lifted = roar && front && rear > 0;
    const foot = point(side * (front ? 3.14 : 2.61),
      roar ? front ? rear * (hip.y - 5.3) : 0 : footY,
      z + (roar ? front ? 1.35 * rear : 0 : footZ));
    const knee = hip.clone().lerp(foot, .51);
    knee.x += side * (front ? .61 : .89);
    knee.z += front ? -1.68 : 1.96;
    const ankle = foot.clone().add(point(0, .77, -.14));
    stretch(upper, hip, knee);
    stretch(lower, knee, ankle, .55);
    paw.position.copy(foot);
    paw.rotation.set(lifted ? -.30 * rear : 0, side * .045, 0);
    leg.planted = roar ? !lifted : planted;
  }
  return bear;
}

const sample = new Vector3();
export function crownbackBounds(group) {
  group.updateMatrixWorld(true);
  let minY = Infinity, maxY = -Infinity, vertices = 0, triangles = 0;
  group.traverse(mesh => {
    if (!mesh.isMesh || !mesh.visible) return;
    if (mesh.isSkinnedMesh) mesh.skeleton.update();
    const count = mesh.geometry.attributes.position.count;
    for (let i = 0; i < count; i++) {
      mesh.getVertexPosition(i, sample).applyMatrix4(mesh.matrixWorld);
      if (![sample.x, sample.y, sample.z].every(Number.isFinite)) throw new Error('Nonfinite Crownback vertex');
      minY = Math.min(minY, sample.y);
      maxY = Math.max(maxY, sample.y);
    }
    vertices += count;
    triangles += (mesh.geometry.index?.count ?? count) / 3;
  });
  return {minY, maxY, vertices, triangles};
}
