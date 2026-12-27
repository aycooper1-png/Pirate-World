// 039b experimental matter: a bounded direct-light microfacet highlight and
// rain-dependent material variation. Uses the EXISTING photo/grain samples.
// Material roughness is perceptual r, alpha = r². General GGX/Schlick formulas,
// independently implemented; reference: https://google.github.io/filament/
// No external maps, new geometry, render passes or engine.
export const MATERIALS=Object.freeze([
 [0.87,.025], // grass
 [0.86,.025], // sand
 [0.78,.035], // cliff
 [0.70,.04],  // paving
 [0.58,.035], // leaves (buildings only)
 [0.72,.035], // wood
 [0.43,.048], // glazed tile
 [0.88,.035], // brick
 [0.32,.04],  // water (not used by the sea shader)
 [0.91,.028]  // bark
]);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function surfaceTerms(kind,variation,rain,wetAllowed=true){
 const [r,f]=MATERIALS[kind]||[.85,.03];
 const wet=wetAllowed?clamp(rain,0,1):0;
 return {roughness:clamp(r+variation*.08-wet*.32,.24,.98),f0:clamp(f+wet*.025,.015,.09),darken:1-.20*wet};
}
// Scalar limit for the same GGX lobe, tested with a dense angle grid.
export function matterHighlight(r,f0,nl,nv,nh,vh){
 if(nl<=0||nv<=0)return 0;
 r=clamp(r,.24,.98);f0=clamp(f0,.015,.09);
 nl=clamp(nl,0,1);nv=clamp(nv,0,1);nh=clamp(nh,0,1);vh=clamp(vh,0,1);
 const a2=r**4,d=nh*nh*(a2-1)+1,D=a2/(Math.PI*d*d),k=(r+1)**2/8;
 const F=f0+(1-f0)*(1-vh)**5;
 const Gv=nv/(nv*(1-k)+k),Gl=nl/(nl*(1-k)+k);
 return Math.min(.32,D*F*Gv*Gl/(4*Math.max(nv,.06))*1.7);
}
const pairs=MATERIALS.map(([r,f])=>'vec2('+r.toFixed(3)+','+f.toFixed(3)+')');
export const matterPrefix=`
#define PIRATE_MATTER
uniform float matterDry,matterWet,matterRain,matterDetail;
float matterR=.85,matterF=.035,matterStrength=0.;
vec2 matterMaterial(float id) {
 vec2 m=${pairs[0]};
 ${pairs.slice(1).map((p,i)=>'if(id>'+ (i+.5).toFixed(1) +')m='+p+';').join('\n ')}
 return m;
}
void matterSet(float id, float variation, float water) {
 vec2 material=matterMaterial(id);
 float amount=clamp(water,0.,1.)*matterWet;
 matterR=clamp(material.x+variation*.08*matterDetail-amount*.32,.24,.98);
 matterF=clamp(material.y+amount*.025,.015,.09);
 matterStrength=max(matterDry,amount);
}
`;
// Included inside Three r170's Lambert direct-light equation. The supplied
// directLight.color already has scene shadow attenuation and light falloff.
export const matterDirect=`
#ifdef PIRATE_MATTER
 if(matterStrength>.001 && dotNL>.001) {
  float nv=clamp(dot(geometryNormal,geometryViewDir),0.,1.);
  if(nv>.001){
   vec3 halfDir=normalize(geometryViewDir+directLight.direction+vec3(0.,0.,.00001));
   float nh=clamp(dot(geometryNormal,halfDir),0.,1.),vh=clamp(dot(geometryViewDir,halfDir),0.,1.);
   float a=matterR*matterR,a2=a*a;
   float den=nh*nh*(a2-1.)+1.;
   float D=a2/(3.14159265*den*den);
   float k=(matterR+1.)*(matterR+1.)*.125;
   float edge=1.-vh,edge2=edge*edge;
   float F=matterF+(1.-matterF)*edge2*edge2*edge;
   float Gv=nv/(nv*(1.-k)+k),Gl=dotNL/(dotNL*(1.-k)+k);
   float highlight=min(.32,D*F*Gv*Gl/(4.*max(nv,.06))*1.7);
   reflectedLight.directSpecular+=directLight.color*highlight*matterStrength;
  }
 }
#endif
`;
