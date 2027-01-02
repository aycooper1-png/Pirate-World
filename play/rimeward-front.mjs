import * as T from 'three';

const TAU = Math.PI * 2;
const clamp = value => Math.max(0, Math.min(1, value));
const grain = seed => {
 const value = Math.sin(seed * 127.1 + 31.7) * 43758.5453;
 return value - Math.floor(value);
};

// Each fork stalls briefly before growing its next group of needles. The
// same seeded sample shaped on the shore doubles in reach over the water.
export function frostBranches({sweep = false, water = false, heading = 0, seed = 0} = {}){
 const count = sweep ? 26 : 15;
 const reach = (sweep ? 21 : 32) * (water ? 1.86 : 1);
 const branches = [];
 for(let i = 0; i < count; i++){
  const key = seed * 173 + i * 17;
  const lane = i / (count - 1);
  const angle = heading + (sweep ? lane * TAU : (lane - .5) * 1.14) + (grain(key) - .5) * .12;
  const rim = sweep ? 1 : 1 - Math.abs(lane - .5) * .36;
  const length = reach * rim * (.72 + grain(key + 2) * .28);
  const teeth = [];
  for(let j = 1; j <= 12; j++){
   const u = j / 12;
   const toothSeed = key + 2.37 * j;
   const bearing = angle + .10 * Math.sin(j * .72 + seed + i * 1.39) * u;
   const distance = u * length;
   const crest = water && u > .76;
   teeth.push({
    x:Math.sin(bearing) * distance,
    z:-Math.cos(bearing) * distance,
    bearing,
    arrival:(u * .62 + Math.floor(j / 3) * .068 + grain(toothSeed) * .043) * (water ? .88 : 1),
    height:(.26 + grain(toothSeed + 6) ** 1.2 * 1.28) * (crest ? 3.9 : 1),
    fork:grain(toothSeed + 8)
   });
  }
  branches.push(teeth);
 }
 return branches;
}

export function makeRimeFront(options, surface = () => 0){
 const group = new T.Group();
 const base = [];
 const pointed = [];
 const arrival = [];
 const tonal = [];
 const sky = new T.Color('#c7f6ff'), white = new T.Color('#f4ffff');
 const blue = new T.Color('#9bcbd9'), turquoise = new T.Color('#409cb3');
 const water = Boolean(options.water);
 function vertex(p, tip, time, colour){
  base.push(...p);
  pointed.push(...tip);
  arrival.push(time);
  tonal.push(colour.r, colour.g, colour.b);
 }
 const triangle = (a,b,c,d,e,f, time,colour) => {
  vertex(a,d,time,colour);vertex(b,e,time,colour);vertex(c,f,time,colour);
 };
 for(const branch of frostBranches(options)){
  let last = [0,.055,0];
  for(const tooth of branch){
   const {x,z,bearing,arrival:time,height,fork} = tooth;
   const y = surface(x,z) + .055;
   const w = .34 + fork * .83;
   const cx = Math.cos(bearing) * w, cz = Math.sin(bearing) * w;
   const p = [x,y,z];
   const left = [x-cx,surface(x-cx,z-cz)+.06,z-cz];
   const right = [x+cx,surface(x+cx,z+cz)+.06,z+cz];
   const end = [x+Math.sin(bearing)*1.26,y+.02,z-Math.cos(bearing)*1.26];
   triangle(last,left,right,last,left,right,time-.065,blue);
   triangle(left,end,right,left,end,right,time-.065,sky);
   for(let k = -1; k <= 1; k++){
    const scale = k === 0 ? 1 : .53 + fork * .17;
    const w = (k === 0 ? .25 : .14) + fork * .07;
    const shift = k * .76;
    const root = [x+Math.cos(bearing)*shift,y,z+Math.sin(bearing)*shift];
    const tip = [root[0]+Math.sin(bearing)*(height*.48+k*.15),y+height*scale,root[2]-Math.cos(bearing)*(height*.48+k*.15)];
    const a = [root[0]-w,y,root[2]+w*.62];
    const b = [root[0]+w,y,root[2]+w*.62];
    const c = [root[0]+w*.46,y,root[2]-w];
    const d = [root[0]-w*.46,y,root[2]-w];
    triangle(a,b,root,a,b,tip,time,white);
    triangle(b,c,root,b,c,tip,time,water ? turquoise : blue);
    triangle(c,d,root,c,d,tip,time,sky);
    triangle(d,a,root,d,a,tip,time,blue);
   }
   last = p;
  }
 }
 const geometry = new T.BufferGeometry();
 geometry.setAttribute('position',new T.Float32BufferAttribute(base,3));
 geometry.setAttribute('tip',new T.Float32BufferAttribute(pointed,3));
 geometry.setAttribute('arrival',new T.Float32BufferAttribute(arrival,1));
 geometry.setAttribute('iceTone',new T.Float32BufferAttribute(tonal,3));
 const uniforms = {elapsed:{value:0},opacity:{value:1},soft:{value:options.real ? 1 : 0}};
 const material = new T.ShaderMaterial({
  uniforms,side:T.DoubleSide,transparent:true,depthWrite:false,
  polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2,
  vertexShader:`
   uniform float elapsed;
   attribute vec3 tip, iceTone;
   attribute float arrival;
   varying vec3 tint,local;
   varying float grown;
   void main(){
    grown=smoothstep(0.,.13,elapsed-max(0.,arrival));
    local=mix(position,tip,grown);tint=iceTone;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(local,1.);
   }
  `,
  fragmentShader:`
   uniform float opacity,soft;
   varying vec3 tint,local;
   varying float grown;
   void main(){
    if(grown<.016||opacity<.016)discard;
    float frost=.86+.14*sin(local.x*8.9+local.z*4.4+local.y*12.);
    vec3 rgb=tint*mix(step(.88,frost)*.16+.84,frost,soft);
    gl_FragColor=vec4(rgb,grown*opacity);
    #include <colorspace_fragment>
   }
  `
 });
 const mesh = new T.Mesh(geometry,material);
 mesh.frustumCulled = false;
 group.add(mesh);
 return {group,update(age){
  uniforms.elapsed.value = age;
  uniforms.opacity.value = clamp((5.35-age)/1.36);
 },dispose(){geometry.dispose();material.dispose()}};
}
