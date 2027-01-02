import * as T from 'three';

const steps = 32;
const maxStrokes = 160;
const point = (x, z) => ({ x, z });
const at = (origin, angle, range) =>
  point(origin.x + Math.sin(angle) * range, origin.z + Math.cos(angle) * range);

// The caller supplies resolved aim geometry in world units. This module draws it.
function outline(shape, origin, end, radius, spread) {
  const angle = Math.atan2(end.x - origin.x, end.z - origin.z);
  const length = Math.hypot(end.x - origin.x, end.z - origin.z);
  if (shape === 'circle') {
    return Array.from({ length: steps + 1 }, (_, i) => at(end, i / steps * 2 * Math.PI, radius));
  }
  if (shape === 'cone') {
    return [origin, ...Array.from({ length: steps + 1 }, (_, i) =>
      at(origin, angle - spread + i / steps * 2 * spread, length)), origin];
  }

  const edge = (p, side) => at(p, angle + side * Math.PI / 2, radius);
  return [edge(origin, -1), edge(end, -1), edge(end, 1), edge(origin, 1), edge(origin, -1)];
}

export function makeCombatGuide() {
  const geometry = new T.BufferGeometry();
  const positions = new T.BufferAttribute(new Float32Array(maxStrokes * 18), 3);
  positions.setUsage(T.DynamicDrawUsage);
  geometry.setAttribute('position', positions);
  const material = new T.MeshBasicMaterial({
    color: '#6ff3d3', transparent: true, opacity: .9,
    depthWrite: false, side: T.DoubleSide
  });
  const mesh = new T.Mesh(geometry, material);
  mesh.visible = false;
  mesh.frustumCulled = false;
  mesh.renderOrder = 3;
  let used = 0;

  function stroke(a, b, height, width) {
    if (used + 6 > positions.count) return;
    const length = Math.hypot(b.x - a.x, b.z - a.z);
    if (length < .001) return;
    const ox = (b.z - a.z) / length * width;
    const oz = (a.x - b.x) / length * width;
    const leftA = point(a.x + ox, a.z + oz);
    const leftB = point(b.x + ox, b.z + oz);
    const rightA = point(a.x - ox, a.z - oz);
    const rightB = point(b.x - ox, b.z - oz);
    const corners = [leftA, rightA, leftB, leftB, rightA, rightB];
    const heights = corners.map(p => height(p.x, p.z));
    if (heights.some(y => !Number.isFinite(y))) return;
    for (let i = 0; i < corners.length; i++) {
      const p = corners[i];
      positions.setXYZ(used++, p.x, heights[i] + .15, p.z);
    }
  }

  function trace(vertices, height, dashed, width) {
    const distances = vertices.slice(1).map((b, i) => Math.hypot(b.x - vertices[i].x, b.z - vertices[i].z));
    const distance = distances.reduce((sum, span) => sum + span, 0);
    const stride = Math.max(.9, distance / (maxStrokes - distances.length - 6));
    for (let i = 1; i < vertices.length; i++) {
      const a = vertices[i - 1], b = vertices[i];
      const segments = Math.max(1, Math.ceil(distances[i - 1] / stride));
      const sample = t => point(a.x + (b.x - a.x) * t, a.z + (b.z - a.z) * t);
      for (let j = 0; j < segments; j++) {
        stroke(sample(j / segments), sample((j + (dashed ? .59 : 1)) / segments), height, width);
      }
    }
  }

  function show({ shape, origin, end, radius = .85, spread = .38, valid }, height) {
    used = 0;
    material.color.set(valid ? '#82ffdc' : '#ffc89a');
    trace(outline(shape, origin, end, radius, spread), height, !valid, .10);
    const markSize = valid ? .42 : .71;
    if (valid) {
      const corners = [0, 1, 2, 3, 4].map(i => at(end, i * Math.PI / 2, markSize));
      trace(corners, height, false, .08);
    } else {
      for (const turn of [-1, 1]) {
        stroke(point(end.x - markSize, end.z - turn * markSize),
          point(end.x + markSize, end.z + turn * markSize), height, .12);
      }
    }
    geometry.setDrawRange(0, used);
    positions.needsUpdate = true;
    mesh.visible = used > 0;
    return used;
  }

  return { mesh, show, hide() { mesh.visible = false; } };
}

export function makeFocusMark() {
  const group = new T.Group();
  const outline = new T.MeshBasicMaterial({ color: '#202e30', depthWrite: false });
  const brass = new T.MeshBasicMaterial({ color: '#ffe09c', depthWrite: false });
  for (const [material, thickness, z] of [[outline, .16, 0], [brass, .09, .012]]) {
    for (const side of [-1, 1]) {
      const corner = new T.Group();
      corner.position.set(side * .45, 0, z);
      for (const tilt of [-1, 1]) {
        const bar = new T.Mesh(new T.BoxGeometry(.43, thickness, .01), material);
        bar.rotation.z = side * tilt * .71;
        bar.position.set(-side * .15, tilt * .14, 0);
        corner.add(bar);
      }
      group.add(corner);
    }
  }
  const knot = new T.Mesh(new T.BoxGeometry(.19, .19, .01), brass);
  knot.rotation.z = Math.PI / 4;
  knot.position.set(0, .32, .018);
  group.add(knot);
  group.traverse(object => { object.renderOrder = 4; });
  return group;
}
