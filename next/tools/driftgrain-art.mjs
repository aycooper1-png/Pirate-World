import * as Three from '../node_modules/three/build/three.module.js';

const ink = {
  basalt: '#302e44',
  stone: '#70423a',
  clay: '#ab593c',
  glaze: '#23579b',
  glazedEdge: '#77d0d8',
  metals: '#cb9c58',
  sand: ['#6c6253', '#9d8e77', '#c3b396', '#dccbb0'],
};

function material(color) {
  return new Three.MeshStandardMaterial({color, roughness: .84, emissive: color, emissiveIntensity: .20});
}

function piece(parent, geometry, color, x, y, z) {
  const mesh = new Three.Mesh(geometry, material(color));
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  parent.add(mesh);
  return mesh;
}

function box(parent, color, x, y, z, width, height, depth) {
  return piece(parent, new Three.BoxGeometry(width, height, depth), color, x, y, z);
}

function ceramicTyne(parent, x, y, height, slant) {
  const torus = new Three.TorusGeometry(.57, .095, 6, 18);
  const vane = piece(parent, torus, ink.glaze, x, y, 0);
  vane.scale.set(1.1, height, 1);
  vane.rotation.set(.32, slant, -.12);
  const lip = piece(parent, torus, ink.glazedEdge, x, y, .11);
  lip.scale.set(1.04, height, .76);
  lip.rotation.copy(vane.rotation);
}

export function windGauge(ground, x, z) {
  const group = new Three.Group();
  group.name = 'Sunspill wind gauge and grit trap';
  group.position.set(x, ground(x, z), z);
  const plinth = piece(group, new Three.CylinderGeometry(2.65, 3.35, .76, 6), ink.basalt, 0, .12, 0);
  plinth.rotation.y = Math.PI / 6;
  box(group, ink.stone, 0, .7, -.21, 4.7, .65, 1.35);
  box(group, ink.metals, 0, .96, -.21, 3.81, .08, 1.37);
  for (const side of [-1, 1]) {
    const pier = box(group, ink.clay, side * 1.69, 2.48, -.22, .48, 3.65, .70);
    pier.rotation.z = side * .16;
    box(group, ink.basalt, side * 1.69, 1.13, -.22, .57, .76, .82);
  }
  box(group, ink.stone, 0, 3.94, -.21, 4.45, .41, .53);
  box(group, ink.metals, 0, 4.15, -.19, 4.32, .08, .40);
  const heights = [1.44, 1.75, 2.18, 1.62, 1.27];
  for (let index = 0; index < heights.length; index++) {
    const height = heights[index];
    const x = (index - 2) * .82;
    ceramicTyne(group, x, 4.3 + height * .43, height, index * .18 - .41);
    box(group, ink.metals, x, 4.35, -.10, .22, .48, .25);
  }
  const trap = piece(group, new Three.CylinderGeometry(.94, 1.03, .56, 12), ink.stone, 0, .63, 1.08);
  trap.rotation.y = -.16;
  const collar = piece(group, new Three.TorusGeometry(.78, .12, 7, 18), ink.glaze, 0, .94, 1.08);
  collar.rotation.x = -Math.PI / 2;
  piece(group, new Three.DodecahedronGeometry(.56, 1), ink.sand[2], .10, 1.03, 1.06).scale.y = .42;
  for (const x of [-1.10, 1.23]) {
    const tile = box(group, ink.glaze, x, .86, .53, .34, .49, .045);
    tile.rotation.z = x * .22;
    box(group, ink.glazedEdge, x, .91, .56, .22, .056, .035);
  }
  return group;
}

export function intakeFlag(ground, x, z, mark) {
  const group = new Three.Group();
  group.position.set(x, ground(x, z), z);
  group.rotation.y = .25 + mark * .23;
  piece(group, new Three.CylinderGeometry(.11, .17, 1.26, 6), ink.stone, 0, .54, 0);
  const shard = piece(group, new Three.CylinderGeometry(.62, .62, .10, 3), ink.glaze, .20, 1.33, 0);
  shard.rotation.set(Math.PI / 2, 0, -.25);
  const stripe = box(group, ink.glazedEdge, .16, 1.35, .066, .44, .09, .022);
  stripe.rotation.z = .20;
  return group;
}

function ridge(ground, start, lane, extent, breadth, height) {
  const positions = [];
  const colors = [];
  const indices = [];
  const rows = 32;
  const columns = 16;
  const tones = ink.sand.map(hex => new Three.Color(hex));
  const mixed = new Three.Color();
  const boundary = [];
  const grains = [];
  for (let row = 0; row <= rows; row++) {
    const along = row / rows;
    const shape = Math.sin(Math.PI * along) ** .84;
    const center = lane * (2.26 + 2.25 * Math.sin(Math.PI * along * .82));
    const crest = center + lane * .38 * shape;
    const z = start.z - extent * along;
    boundary.push({inner: Math.abs(center) - breadth * shape, z});
    for (let column = 0; column <= columns; column++) {
      const cross = 2 * column / columns - 1;
      const x = start.x + center + breadth * cross * shape;
      const curved = Math.max(0, 1 - Math.abs(cross - lane * .20) / (cross * lane > 0 ? .84 : 1.2));
      const rib = .16 * Math.sin(along * 44 + column * .23);
      const elevation = height * shape * curved ** 1.75 * (1 + rib);
      const floor = ground(x, z);
      positions.push(x, floor + .065 + elevation, z);
      const tone = Math.min(2.98, Math.max(0, 2.1 * elevation / height + .25 +
        .46 * Math.cos(along * 53 + cross * 4) + .37 * lane * cross));
      const seam = Math.floor(tone);
      mixed.copy(tones[seam]).lerp(tones[seam + 1], tone - seam);
      colors.push(mixed.r, mixed.g, mixed.b);
      if (row < rows && column < columns) {
        const index = row * (columns + 1) + column;
        indices.push(index, index + 1, index + columns + 1, index + 1, index + columns + 2, index + columns + 1);
      }
    }
    for (let grain = 0; grain < 9; grain++) {
      const a = row * 1.73 + grain * 2.39996 + lane;
      const scatterX = start.x + crest + lane * (.14 * grain + .8 * Math.sin(a));
      const scatterZ = z + 1.9 * Math.cos(a);
      const lift = height * shape * (.78 + (grain % 4) * .08);
      grains.push(scatterX, ground(scatterX, scatterZ) + .08 + lift, scatterZ);
    }
  }
  const bed = new Three.BufferGeometry();
  bed.setAttribute('position', new Three.Float32BufferAttribute(positions, 3));
  bed.setAttribute('color', new Three.Float32BufferAttribute(colors, 3));
  bed.setIndex(indices);
  bed.computeVertexNormals();
  const solid = new Three.Mesh(bed, new Three.MeshBasicMaterial({
    vertexColors: true, side: Three.DoubleSide,
  }));
  const spindrift = new Three.BufferGeometry();
  spindrift.setAttribute('position', new Three.Float32BufferAttribute(grains, 3));
  const grit = new Three.Points(spindrift, new Three.PointsMaterial({
    color: '#b1a18a', size: .10, transparent: true, opacity: .58, depthWrite: false,
  }));
  const points=spindrift.getAttribute('position');
  function trickle(time){
    for(let i=0;i<points.count;i++){
      const n=i*3,slip=(time*.66+i*.618)%1;
      points.setXYZ(i,grains[n]+(lane||-1)*slip*.58,grains[n+1]-slip*.42,grains[n+2]-slip*.44);
    }
    points.needsUpdate=true;
  }
  return {solid, grit, boundary, trickle};
}

export function sandLane(ground, start, split) {
  const group = new Three.Group();
  const lanes = split ? [-1, 1] : [0];
  const extent = split ? 15 : 9;
  const breadth = split ? 2.35 : 1.05;
  const height = split ? 2.75 : .81;
  const geometry = lanes.map(side => ridge(ground, start, side, extent, breadth, height));
  for (const lane of geometry) group.add(lane.solid, lane.grit);
  return {group, geometry, trickle:time=>geometry.forEach(lane=>lane.trickle(time))};
}
