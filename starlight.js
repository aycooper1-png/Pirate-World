// Palette studies from Game-Trial's owner's look sheets. The first two
// swatches belong to the landscape. The others light the figure's two edges.
import {Color} from 'three';
const palettes={
 velshari:[0xfdac72,0x373a70,0xffab54,0x597cff],
 lumen:[0x5379bf,0x070e37,0xffbc43,0x579fff],
 stone:[0xc88160,0x334062,0xffaa53,0x569fff],
 myco:[0x643790,0x090a26,0xff59c1,0x1aeeff],
 thal:[0x12628c,0x03152b,0x41f2ff,0xd555ef],
 skaari:[0xa7c9e6,0x465386,0xffb15c,0x71dfff],
 arb:[0xb89b75,0x334668,0xffc65c,0x6fdcff],
 rem:[0x825552,0x1e273d,0xff4e19,0x93c6fb],
 choir:[0x273c80,0x070d2c,0xff9439,0x389fff],
 arch:[0x88645a,0x111d3c,0xffb139,0x5acaff]
};
for(const k in palettes)palettes[k]=palettes[k].map(c=>new Color(c));
export function lightShore(key,f,scene,ambient,sun,sky,n){
 const [mist,high,warm,cool]=palettes[key];
 scene.fog.color.lerp(mist,f*.86).multiplyScalar(1-.56*n*f);
 scene.fog.density+=(.00385-scene.fog.density)*f;
 ambient.color.lerp(cool,.47*f);
 ambient.intensity*=1-.52*f;
 sun.color.lerp(warm,.51*f);
 sun.intensity*=1-.27*f;
 sky.zenith.value.lerp(high.clone().convertLinearToSRGB(),f);
 sky.veil.value+=(.86-sky.veil.value)*f
}
// A brushed surface in object coordinates, with broad skylight, narrow
// reflected glints and a thin film of colour along the silhouette.
export function illuminate(mesh,key){
 const mat=mesh.material,bind=mat.onBeforeCompile;
 mat.flatShading=false;
 mat.customProgramCacheKey=()=>'emissary-21';
 mat.onBeforeCompile=shader=>{
  bind(shader);
  shader.uniforms.sunEdge={value:palettes[key][2]};
  shader.uniforms.skyEdge={value:palettes[key][3]};
  shader.vertexShader='varying vec3 shellPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n shellPoint=position;');
  shader.fragmentShader='uniform vec3 sunEdge,skyEdge; varying vec3 shellPoint;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 V=normalize(vViewPosition);
   vec3 N=faceforward(normal,-V,normal);
   float rim=1.-max(0.,dot(N,V));
   vec3 coat=diffuseColor.rgb;
   vec3 keyDir=normalize(vec3(.75,.68,.28));
   vec3 fringe=mix(skyEdge,sunEdge,smoothstep(-.55,.42,N.x+.26*N.y));
   float keyLight=dot(N,keyDir);
   float stroke=dot(shellPoint,vec3(15.,52.,18.))+2.4*sin(8.*shellPoint.z+shellPoint.y*2.);
   float brush=(.075*sin(stroke)+.044*sin(stroke*2.78))*(1.-smoothstep(.5,2.8,fwidth(stroke)));
   float spec=max(0.,dot(N,normalize(V+keyDir)));
   float skySpec=max(0.,dot(N,normalize(V+vec3(-.81,.65,.04))));
   outgoingLight=outgoingLight*.48+coat*(.14+.26*N.y+.52*max(0.,keyLight)+brush);
   outgoingLight+=coat*(vec3(.05,.09,.19)+.53*radiance);
   outgoingLight+=fringe*(.095*rim+.92*rim*rim*rim)*(.47+.53*smoothstep(-.6,.4,N.y));
   outgoingLight+=mix(sunEdge,vec3(1.),.58)*(.21*pow(spec,10.)+1.02*pow(spec,70.));
   outgoingLight+=skyEdge*.57*pow(skySpec,22.);
   #include <opaque_fragment>
  `)
 }
}

// The observatory dial is inlaid in the sloping road. Its radial engraving
// doubles as a soft occlusion pool beneath the guard, including on Lite.
export function dial(B,b,x,z,at){
 const [, ,warm,cool]=palettes[b.alien];
 const count=5+b.id%6;
 const p=(a,r)=>{const u=x+r*Math.cos(a),v=z+r*Math.sin(a);return [u,at(u,v)+.16,v]};
 for(let j=0;j<count*8;j++){
  const a=Math.PI*2*j/(count*8),d=Math.PI*2*(j+1)/(count*8);
  const stroke=(r,w,c)=>{
   B.tri(p(a,r),p(d,r),p(a,r+w),c);B.tri(p(d,r),p(d,r+w),p(a,r+w),c)
  };
  stroke(4.24,.046,warm);
  stroke(4.55,.033,cool);
  if(j%4===0)B.tri(p(a,4.1),p(d,4.1),p((a+d)/2,j%8===0?3.31:3.81),j%8===0?cool:warm)
 }
}
