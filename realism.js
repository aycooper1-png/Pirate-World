// The realistic look: photographed surfaces, natural light, no ink.
// textures/ holds ten 512 px layers in a strip: colour detail around a mid
// grey (the game's own colours tint it) and a normal map for each.
import * as T from 'three';
import {matterDirect} from './matter.js';
import {thinDirect} from './light-math.js';
// Chosen in the chart (Look) and read once as the page loads.
export const REAL=(()=>{
 try{
  const q=new URLSearchParams(location.search).get('look');
  return q?q==='real':localStorage.getItem('pirate-world.look')==='real'
 }catch{return false}
})();
export const cost={value:1};
// 0 to 1: crowns give way round the captain, while something carries him through a wood.
export const clearing={value:0};
export const SURF={grass:0,sand:1,rock:2,block:3,leaf:4,wood:5,tile:6,brick:7,sea:8,bark:9};
const LAYERS=10,SIZE=512;
function strip(url,fill){
 if(!REAL)return {value:null};
 const data=new Uint8Array(SIZE*SIZE*4*LAYERS);
 for(let i=0;i<data.length;i+=4)data.set(fill,i);
 const tex=new T.DataArrayTexture(data,SIZE,SIZE,LAYERS);
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;
 tex.generateMipmaps=true;tex.anisotropy=4;tex.needsUpdate=true;
 const pic=new Image();
 pic.onload=()=>{
  const c=document.createElement('canvas');c.width=SIZE;c.height=SIZE*LAYERS;
  const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(pic,0,0);
  data.set(g.getImageData(0,0,SIZE,SIZE*LAYERS).data);tex.needsUpdate=true
 };
 pic.src=url;
 return {value:tex}
}
export const surfaces=strip('textures/surface.jpg',[128,128,128,255]);
export const reliefs=strip('textures/normal.jpg',[128,128,255,255]);
export const photoLib=`
#define PHOTO
precision highp sampler2DArray;
uniform sampler2DArray surfaces,reliefs;
vec3 photoBump=vec3(0.);
// two scales of the same photo hide the repeat
vec3 photo(vec2 uv,float layer){
 vec3 a=texture(surfaces,vec3(uv,layer)).rgb,b=texture(surfaces,vec3(uv.yx*.271+.37,layer)).rgb;
 return pow(a*2.,vec3(1.55))*mix(vec3(1.),b*2.,.42);
}
vec3 photoOne(vec2 uv,float layer){return pow(texture(surfaces,vec3(uv,layer)).rgb*2.,vec3(1.5));}
vec2 bump(vec2 uv,float layer){return texture(reliefs,vec3(uv,layer)).xy*2.-1.;}
vec3 natural(vec3 c,float keep){float l=dot(c,vec3(.25,.62,.13));return mix(vec3(l),c,keep);}
`;
export const bindPhotos=s=>{s.uniforms.surfaces=surfaces;s.uniforms.reliefs=reliefs};
// What a painted colour is made of, for the parts that don't say.
const hsl={};
export function material(c){
 if(c.mat!==undefined)return c.mat;
 c.getHSL(hsl);
 const {h,s,l}=hsl;let m=-1;
 if(c.r>1||c.g>1||(h>.07&&h<.17&&s>.85&&l>.55))m=-1;            // lamps and gold
 else if((h<.11||h>.95)&&l<.47&&s>.12&&!(h>.88&&l>.33))m=SURF.wood;
 else if(h>.88&&l<.33)m=SURF.wood;
 else if(h>.19&&h<.47&&s>.25&&l<.62)m=SURF.leaf;
 else if(s<.22&&l<.6)m=SURF.rock;
 else m=SURF.sand;                                                // limewash, plaster, cloth
 return c.mat=m
}
export const wallOf=id=>['loft','guild'].includes(id)?SURF.brick:
 ['stone','roma','hellas','khmer','nile','andean','babel','sumer','wind'].includes(id)?SURF.block:
 ['longhouse','fjord','hale','rus','ranch','oar','malay','shelter'].includes(id)?SURF.wood:SURF.sand;
// Natural light for every Lambert surface: full sun, blue skylight, a filmic curve.
export function installLight(){
 const lib=T.ShaderLib.lambert;
 if(lib.fragmentShader.includes('filmic('))return;
 const lit=T.ShaderChunk.lights_lambert_pars_fragment.replace('reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );', 'reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n'+matterDirect+'\n'+thinDirect);
 lib.fragmentShader=lib.fragmentShader
 .replace('#include <lights_lambert_pars_fragment>',lit)
 .replace('#include <normal_fragment_begin>',`
 #ifndef PHOTO
 {float l=dot(diffuseColor.rgb,vec3(.25,.62,.13));diffuseColor.rgb=mix(vec3(l),diffuseColor.rgb,.66)*.86;}
 #endif
 #include <normal_fragment_begin>`)
 .replace('#include <common>',`#include <common>
 float pirateThin=0.;
 vec3 filmic(vec3 x){x*=.92;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
 `)
 .replace('#include <opaque_fragment>',`
 float skyward=.5+.5*dot(normal,normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz));
 vec3 sunlit=reflectedLight.directDiffuse*vec3(1.86,1.72,1.5);
 vec3 shaded=reflectedLight.indirectDiffuse*mix(vec3(.40,.37,.35),vec3(.58,.68,.86),skyward);
 outgoingLight=sunlit+shaded+totalEmissiveRadiance;
 #ifdef PIRATE_MATTER
 outgoingLight+=reflectedLight.directSpecular;
 #endif
 #include <opaque_fragment>
 gl_FragColor.rgb=filmic(gl_FragColor.rgb);
 `).replace('#include <colorspace_fragment>','')
 .replace('#include <fog_fragment>',`
 #include <fog_fragment>
 gl_FragColor=sRGBTransferOETF(gl_FragColor);
 `)
}
// Contact shade in the corners, a little bloom, clean edges and a gentle grade.
const finish=`
varying vec2 at;
uniform sampler2D picture,zMap,aoMap;
uniform vec2 aoSize;
uniform vec2 pixel;
uniform float dusk,night,other,cost,aoEnabled,bloomEnabled,softaoEnabled;
float depthAt(vec2 p){return .34/(1.00005231-texture2D(zMap,p).r);}
float softenedAO(vec2 p,float z){
 vec2 cell=p*aoSize-.5,base=floor(cell),f=fract(cell);
 float shade=0.,total=0.;
 for(int y=0;y<2;y++)for(int x=0;x<2;x++){
  vec2 d=vec2(float(x),float(y)),uv=clamp((base+d+.5)/aoSize,.5/aoSize,1.-.5/aoSize);
  vec2 b=mix(1.-f,f,d);
  float w=b.x*b.y*(1.-smoothstep(max(.25,z*.006),max(.9,z*.025),abs(depthAt(uv)-z)));
  shade+=w*texture2D(aoMap,uv).r;total+=w;
 }
 return total>.0001?shade/total:0.;
}
float luma(vec3 c){return dot(c,vec3(.3,.59,.11));}
void main(){
 vec2 p=at,u=vec2(pixel.x,0.),v=vec2(0.,pixel.y);
 vec3 c=texture2D(picture,p).rgb;
 vec3 n=texture2D(picture,p+v).rgb,s=texture2D(picture,p-v).rgb,w=texture2D(picture,p-u).rgb,e=texture2D(picture,p+u).rgb;
 float hi=max(luma(c),max(max(luma(n),luma(s)),max(luma(w),luma(e)))),lo=min(luma(c),min(min(luma(n),luma(s)),min(luma(w),luma(e))));
 vec2 along=normalize(vec2(luma(s)-luma(n),luma(e)-luma(w))+1e-5)*pixel;
 float jag=smoothstep(.06,.2,hi-lo);
 c=mix(c,.25*(texture2D(picture,p+along*.5).rgb+texture2D(picture,p-along*.5).rgb+texture2D(picture,p+along*1.2).rgb+texture2D(picture,p-along*1.2).rgb),jag*.75);
 float z=depthAt(p);
 if(z<420.&&aoEnabled>.5&&softaoEnabled>.5){c*=1.-.60*softenedAO(p,z);}
 else if(z<420.&&aoEnabled>.5){
  float spin=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.28,shade=0.;
  float r=min(.055,1.35/z);
  // opposite pairs cancel the slope of the ground, so only real corners darken
  for(int i=0;i<6;i++){
   float a=spin*.5+float(i)*.5236,d=r*(.3+.7*fract(float(i)*.618+spin));
   vec2 o=d*vec2(cos(a)*pixel.x/pixel.y,sin(a));
   float f=z-depthAt(p+o),g=z-depthAt(p-o),q=f+g;
   shade+=smoothstep(.08,.8,q)*(1.-smoothstep(1.4,2.6,max(f,g)));
  }
  c*=1.-.6*shade/6.*(1.-smoothstep(150.,420.,z));
 }
 vec3 glow=vec3(0.);
 if(bloomEnabled>.5)for(int i=0;i<8;i++){float a=float(i)*.785;vec2 d=vec2(cos(a),sin(a))*(i%2==0?5.:11.)*pixel;glow+=max(texture2D(picture,p+d).rgb-.8,0.);}
 c+=glow*.13;
 c=mix(vec3(luma(c)),c,1.04-.1*night);
 c=mix(c,c*c*(3.-2.*c),.22);
 // open the shadows so faces and lanes stay readable on a phone outdoors
 float dim=luma(c);c*=1.+(.55+.55*night)*exp(-dim*6.5);c+=vec3(.012,.014,.02)*(1.+night)*exp(-dim*9.);
 c*=mix(vec3(1.),vec3(1.035,1.,.965),(1.-night)*smoothstep(.2,.9,luma(c)));
 c*=1.04-.34*dot(p-.5,p-.5);
 gl_FragColor=vec4(c+(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.2)))*43758.5)-.5)/255.,1.);
}`;
// Half-resolution paired-depth corner shade: stable directions (no per-pixel
// random spin); four depth-aware weights in the final pass soften its edges.
const contactShade=`
varying vec2 at;
uniform sampler2D zMap;
uniform vec2 pixel;
float depthAt(vec2 p){return .34/(1.00005231-texture2D(zMap,p).r);}
void main(){
 float z=depthAt(at),shade=0.;
 if(z<420.){
  float r=min(.055,1.35/max(z,.34));
  for(int i=0;i<6;i++){
   float a=float(i)*.5235987756,d=r*(i%2==0?.47:.87);
   vec2 o=d*vec2(cos(a)*pixel.x/pixel.y,sin(a));
   float f=z-depthAt(at+o),g=z-depthAt(at-o),q=f+g;
   shade+=smoothstep(.08,.8,q)*(1.-smoothstep(1.4,2.6,max(f,g)));
  }
  shade*= (1.-smoothstep(150.,420.,z))/6.;
 }
 gl_FragColor=vec4(vec3(shade),1.);
}`;
export function photoFrame(renderer,scene,cam,dusk,night,other,controls){
 installLight();
 renderer.info.autoReset=false;
 const zMap=new T.DepthTexture(1,1,T.UnsignedIntType);
 const layer=new T.WebGLRenderTarget(1,1,{depthTexture:zMap});
 const screen=new T.Scene(),camera=new T.Camera(),pixel=new T.Vector2(),aoSize=new T.Vector2(1,1);
 const aoTarget=new T.WebGLRenderTarget(1,1,{depthBuffer:false,stencilBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter});
 const aoScene=new T.Scene(),aoQuad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  uniforms:{zMap:{value:zMap},pixel:{value:pixel}},
  vertexShader:'varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:contactShade,depthWrite:false,depthTest:false}));
 aoQuad.frustumCulled=false;aoScene.add(aoQuad);
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  uniforms:{picture:{value:layer.texture},zMap:{value:zMap},aoMap:{value:aoTarget.texture},aoSize:{value:aoSize},pixel:{value:pixel},dusk,night,other,cost,aoEnabled:controls.ao,bloomEnabled:controls.bloom,softaoEnabled:controls.softao},
  vertexShader:'varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:finish,depthWrite:false,depthTest:false}));
 quad.frustumCulled=false;screen.add(quad);
 return ()=>{
  const {width,height}=renderer.domElement;if(!width||!height)return;
  if(layer.width!==width||layer.height!==height){layer.setSize(width,height);pixel.set(1/width,1/height)}
  renderer.info.reset();
  renderer.setRenderTarget(layer);renderer.render(scene,cam);
  if(controls.ao.value&&controls.softao.value){
   const w=Math.ceil(width/2),h=Math.ceil(height/2);
   if(aoTarget.width!==w||aoTarget.height!==h){aoTarget.setSize(w,h);aoSize.set(w,h)}
   renderer.setRenderTarget(aoTarget);renderer.render(aoScene,camera);
  }
  renderer.setRenderTarget(null);renderer.render(screen,camera)
 }
}

