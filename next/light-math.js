// 039c: independent, bounded light components; no new runtime dependencies.
// The shadow camera looks down a fixed light direction. Snap in its image plane,
// not the world's X/Z axes: world movement inside a texel cannot move the map.
export function shadowOffset(x,y,z,dx,dy,dz,texel){
 const d=Math.hypot(dx,dy,dz),h=Math.hypot(dx,dz);
 if(!(d>0&&h>1e-5&&texel>0))return [0,0,0];
 const rx=dz/h,rz=-dx/h,ux=dy*rz/d,uy=(dz*rx-dx*rz)/d,uz=-dy*rx/d;
 const u=x*rx+z*rz,v=x*ux+y*uy+z*uz;
 const a=Math.round(u/texel)*texel-u,b=Math.round(v/texel)*texel-v;
 return [rx*a+ux*b,uy*b,rz*a+uz*b]
}
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
// The AO buffer must not smear dark walls onto the sky, face or adjacent sail.
export const depthWeight=(a,b)=>1-smooth(Math.max(.25,a*.006),Math.max(.9,a*.025),Math.abs(a-b));
// Soft thin foliage/sail approximation inspired by Filament's documented
// diffuse transmission/cloth models, not a second lighting engine or copied code.
export const thinDirect=`
 if(pirateThin>0.){
  float backLit=clamp(-dot(geometryNormal,directLight.direction),0.,1.);
  float forward=pow(clamp(dot(-directLight.direction,geometryViewDir),0.,1.),2.);
  float gain=pirateThin*(.12+.64*backLit)*(.22+.78*forward);
  reflectedLight.directDiffuse += directLight.color*BRDF_Lambert(material.diffuseColor*vec3(1.17,1.09,.77))*gain;
 }
`;
