import * as Three from 'three';
import {driftgrainPhase} from './driftgrain-body.js';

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

// Local-space dune geometry, one bounded mobile mesh for each live ridge.
// The broad crest is a moving solid silhouette, not orange flame or a glow.
function dune(track) {
 const cols=10,rows=12,positions=[],colors=[],indices=[];
 const dark=new Three.Color(ink.sand[0]),light=new Three.Color(ink.sand[3]),tone=new Three.Color();
 for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
  const u=j/rows,v=2*i/cols-1,shape=Math.sin(Math.PI*u)**.72;
  const crest=Math.max(0,1-Math.abs(v-.12)/1.15)**1.6;
  const h=(track?.21:1.83)*shape*crest;
  positions.push(v*(.98+.17*Math.sin(u*12))*shape,.09+h,-(track?1.85:4.7)*u+.4);
  tone.copy(dark).lerp(light,Math.min(1,.32+crest*.53+.15*Math.cos(u*36+v*4)));
  colors.push(tone.r,tone.g,tone.b);
  if(i<cols&&j<rows){const a=j*(cols+1)+i;indices.push(a,a+1,a+cols+1,a+1,a+cols+2,a+cols+1)}
 }
 const geo=new Three.BufferGeometry();
 geo.setAttribute('position',new Three.Float32BufferAttribute(positions,3));
 geo.setAttribute('color',new Three.Float32BufferAttribute(colors,3));geo.setIndex(indices);geo.computeVertexNormals();geo.boundingSphere=new Three.Sphere(new Three.Vector3(0,0,-2),12);
 const mat=new Three.MeshStandardMaterial({vertexColors:true,side:Three.DoubleSide,roughness:1,emissive:'#b1a18a',emissiveIntensity:track?.10:.30,transparent:track,opacity:1,depthWrite:!track});
 const group=new Three.Group(),mesh=new Three.Mesh(geo,mat);group.add(mesh);
 let grit;
 if(!track){
  const grains=new Three.BufferGeometry(),xyz=new Float32Array(84*3);
  grains.setAttribute('position',new Three.BufferAttribute(xyz,3));grains.boundingSphere=new Three.Sphere(new Three.Vector3(0,0,-2),12);
  grit=new Three.Points(grains,new Three.PointsMaterial({color:'#c6b99d',size:.115,transparent:true,opacity:.66,depthWrite:false}));group.add(grit);
 }
 return {group,driftArt:true,tick(t,o,y,ground){
  // Follow terrain beneath the whole ridge, not only its leading point.
  const a=o.rot||0,c=Math.cos(a),s=Math.sin(a),size=o.size||1,at=geo.attributes.position;
  for(let i=0;i<at.count;i++){
   const x=positions[i*3],z=positions[i*3+2],floor=ground(o.x+size*(x*c+z*s),o.z+size*(z*c-x*s));
   at.setY(i,positions[i*3+1]+(floor-y)/size)
  }
  at.needsUpdate=true;
  if(track){mat.opacity=(o.heat??1)*.76;return}
  const p=grit.geometry.attributes.position;
  for(let i=0;i<p.count;i++){
   const u=(i*.6180339+t*.91)%1,a=i*2.39996,shape=Math.sin(Math.PI*u);
   const x=Math.cos(a)*shape*(.84+u*.62),z=.4-u*4.7+Math.sin(a)*.3;
   p.setXYZ(i,x,.12+shape*(.98+(i%7)*.12)+(ground(o.x+size*(x*c+z*s),o.z+size*(z*c-x*s))-y)/size,z);
  }
  p.needsUpdate=true;
 }};
}
function grains(count, tint, size) {
  const geometry = new Three.BufferGeometry();
  geometry.setAttribute('position', new Three.BufferAttribute(new Float32Array(count * 3), 3));
  const points = new Three.Points(geometry, new Three.PointsMaterial({
    color: tint, size, transparent: true, opacity: .84, depthWrite: false
  }));
  points.frustumCulled = false;
  return points;
}

function breakup() {
  const group = new Three.Group();
  const points = grains(176, '#ddc59c', .17);
  group.add(points);
  return {group, driftArt: true, tick(time, actor) {
    time = actor.age ?? time;
    const phase = driftgrainPhase(actor.progress);
    const position = points.geometry.attributes.position;
    // The belt of grains climbs from the boots during the break and during
    // assembly. Loose grains fall toward the dune beneath the cut.
    const seam = (phase.breaking ? phase.fraction : 1 - phase.fraction) * 7.4;
    for (let i = 0; i < position.count; i++) {
      const spin = i * 2.39996 + time * 4;
      const fall = (i * .61803 + time * 3.2) % 1;
      const radius = .24 + ((i * .219) % 1) * (.95 + .9 * fall);
      position.setXYZ(i, Math.cos(spin) * radius,
        Math.max(.08, seam - fall * fall * Math.min(4, seam) + .36 * Math.sin(spin)),
        Math.sin(spin) * radius + fall * fall * .85);
    }
    position.needsUpdate = true;
    points.material.opacity = .9 * Math.min(1, (phase.fraction + .08) * 4);
  }};
}

function travellingDune() {
  const columns = 14, rows = 20;
  const points = [], indices = [], colors = [];
  const lee = new Three.Color('#9b794f'), lip = new Three.Color('#ffe4b2'), tone = new Three.Color();
  for (let row = 0; row <= rows; row++) for (let col = 0; col <= columns; col++) {
    points.push(col / columns * 2 - 1, row / rows);
    const across = col / columns * 2 - 1, along = row / rows;
    const mottling = .12 * Math.cos(across * 13 + along * 48) + .08 * Math.sin(along * 131 - across * 12);
    tone.copy(lee).lerp(lip, Math.min(1, Math.max(0, .28 + .48 * Math.exp(-((along - .32) ** 2) * 60) + mottling)));
    colors.push(tone.r, tone.g, tone.b);
    if (row < rows && col < columns) {
      const a = row * (columns + 1) + col;
      indices.push(a, a + 1, a + columns + 1, a + 1, a + columns + 2, a + columns + 1);
    }
  }
  const geometry = new Three.BufferGeometry();
  const position = new Three.BufferAttribute(new Float32Array(points.length / 2 * 3), 3);
  geometry.setAttribute('position', position);
  geometry.setAttribute('color', new Three.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.boundingSphere = new Three.Sphere(new Three.Vector3(0, 3.5, 2), 12);
  const sandTime = {value: 0};
  const sheetMaterial = new Three.MeshStandardMaterial({
    vertexColors: true, side: Three.DoubleSide, roughness: 1,
    emissive: '#ac8b61', emissiveIntensity: .24
  });
  sheetMaterial.onBeforeCompile = shader => {
    shader.uniforms.sandTime = sandTime;
    shader.vertexShader = 'varying vec3 sandLocal;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\nsandLocal = position;'
    );
    shader.fragmentShader = 'varying vec3 sandLocal; uniform float sandTime;\n' + shader.fragmentShader.replace(
      '#include <color_fragment>', `
      #include <color_fragment>
      vec3 cell = floor(vec3(sandLocal.x * 17.0, sandLocal.y * 15.0, sandLocal.z * 20.0 + sandTime * 21.0));
      float grit = fract(sin(dot(cell, vec3(17.1,73.7,37.3))) * 43758.5453);
      float rill = sin(sandLocal.z * 10.0 + sandLocal.y * 5.3 + sin(sandLocal.x * 3.2) - sandTime * 11.0);
      diffuseColor.rgb *= 0.77 + 0.37 * grit + 0.11 * rill;
    `);
  };
  const sheet = new Three.Mesh(geometry, sheetMaterial);
  const spray = grains(210, '#edcf9d', .17);
  const group = new Three.Group();
  group.add(sheet, spray);
  return {group, driftArt: true, tick(time, actor, y, ground) {
    time = actor.age ?? time;
    sandTime.value = time;
    const split = actor.mode === 'divide', phase = driftgrainPhase(actor.progress);
    const swell = .09 + .91 * phase.fraction;
    const height = (split ? 7.8 : 6.4) * swell;
    const width = (split ? 2.17 : 2.54) * (.58 + .42 * swell);
    const length = (split ? 6 : 6.8) * (.7 + .3 * swell);
    const c = Math.cos(actor.rot), s = Math.sin(actor.rot);
    const floor = (x, z) => Math.max(-1.1, Math.min(2, ground(actor.x + x * c + z * s, actor.z + z * c - x * s) - y));
    const arch = across => Math.max(0, 1 - across ** 4) ** .62;
    const curl = along => along < .28 ? Math.sin(along / .28 * Math.PI / 2)
      : Math.exp(-(((along - .28) / .38) ** 2)) * (1 - ((along - .28) / .72) ** 2);
    for (let i = 0; i < position.count; i++) {
      const across = points[i * 2], along = points[i * 2 + 1], crest = arch(across) * curl(along);
      const ripple = .30 * Math.sin(time * 19 + across * 7 - along * 23) * crest * swell;
      const x = across * width * (.74 + along * .26);
      // Positive Z is the lee behind the moving front. The high lip bends
      // back over the leading foot and spills forward into the grains.
      const z = along * length - 1.15 - 1.65 * crest * crest * swell;
      position.setXYZ(i, x, .065 + height * crest + ripple + floor(x, z), z);
    }
    position.needsUpdate = true;
    geometry.computeVertexNormals();
    const sprayPosition = spray.geometry.attributes.position;
    for (let i = 0; i < sprayPosition.count; i++) {
      const f = (i * .61803 + time * 2.55) % 1, across = (i * .71345 % 1) * 2 - 1;
      const x = across * width * (.88 + f * .28), z = .1 - f * 2.15 + .24 * Math.cos(i);
      const lift = Math.max(.08, height * arch(across) * (1.04 - f * f) + Math.sin(i * 3.12) * .85);
      sprayPosition.setXYZ(i, x, lift + floor(x, z), z);
    }
    sprayPosition.needsUpdate = true;
    spray.material.opacity = .76 * swell;
  }};
}

export function driftgrainArt(kind, mode){
 if(kind==='driftgrain-breakup')return breakup();
 if(kind==='driftgrain-ridge'&&mode)return travellingDune();
 if(kind==='driftgrain-gauge')return {group:windGauge(()=>0,0,0),driftArt:true};
 if(kind==='driftgrain-flag')return {group:intakeFlag(()=>0,0,0,0),driftArt:true};
 if(kind==='driftgrain-vessel'){
  const group=new Three.Group();
  piece(group,new Three.CylinderGeometry(.42,.56,.88,10),ink.glaze,0,.55,0);
  piece(group,new Three.CylinderGeometry(.44,.46,.18,10),ink.metals,0,1.03,0);
  piece(group,new Three.TorusGeometry(.34,.07,6,16),ink.glazedEdge,0,.58,.40);
  piece(group,new Three.DodecahedronGeometry(.22,0),ink.sand[2],0,.57,.44);
  return {group,driftArt:true};
 }
 return dune(kind==='driftgrain-track');
}
