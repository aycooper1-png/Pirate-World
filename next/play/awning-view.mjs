// 195 · only explicitly tagged overhead market fabric can fade on horizontal
// faces. The existing wall rule and terrain/physics are unchanged.
export const awningVertex='attribute float awning; varying float marketCloth;\n';
export const awningFragment=`
varying float marketCloth;
uniform float awningOn,awningFoeOn;
uniform vec3 awningFoe;
float clothRay(vec3 at,vec3 aim){
 vec3 d=aim-cameraPosition;
 float a=dot(at-cameraPosition,d)/max(.001,dot(d,d));
 float e=distance(at,cameraPosition+a*d);
 return smoothstep(.015,.085,a)*(1.-smoothstep(.88,.985,a))*(1.-smoothstep(1.65,4.15,e));
}
`;
export const awningDiscard=`
 if(marketCloth>.5&&awningOn>.5){
  float clothCut=clothRay(surface,focus);
  if(awningFoeOn>.5)clothCut=max(clothCut,clothRay(surface,awningFoe));
  if(fract(dot(floor(gl_FragCoord.xy),vec2(.47,.31)))<clothCut)discard;
 }
`;
// JS mirror for geometric diagnostics (no runtime per-fragment work in JS).
const smooth=(a,b,x)=>{const q=Math.max(0,Math.min(1,(x-a)/(b-a)));return q*q*(3-2*q)};
export function clothRay(eye,surface,aim){
 const d=aim.map((v,i)=>v-eye[i]),q=surface.map((v,i)=>v-eye[i]),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
 const t=dot(q,d)/Math.max(.001,dot(d,d)),e=Math.hypot(...q.map((v,i)=>v-t*d[i]));
 return smooth(.015,.085,t)*(1-smooth(.88,.985,t))*(1-smooth(1.65,4.15,e))
}
export function clothOpacity({marked,active,eye,surface,hero,foe}){
 return !marked||!active?1:1-Math.max(clothRay(eye,surface,hero),foe?clothRay(eye,surface,foe):0)
}
