// One surface-lighting model for static and skinned Lambert meshes. Keep the
// direct shadow masks, warm reflected edges and a cool fill in deep shade.
// The display-referred frame also holds the hand-painted sky and sea.
import * as T from 'three';
import {thinDirect} from './light-math.js';
export function installPaint(){
 const lib=T.ShaderLib.lambert;
 if(lib.fragmentShader.includes('paintBand'))return;
 const bands=T.ShaderChunk.lights_lambert_pars_fragment.replace(
 'vec3 irradiance = dotNL * directLight.color;',`
 float paintBand=.22*dotNL+.47*smoothstep(.07,.19,dotNL)+.26*smoothstep(.57,.7,dotNL);
 float rim=1.-saturate(dot(geometryNormal,geometryViewDir));
 vec3 irradiance=directLight.color*paintBand;
 reflectedLight.directDiffuse+=directLight.color*vec3(.126,.098,.069)*smoothstep(.63,.94,rim)*smoothstep(.11,.46,dotNL);
 `);
 const trans=bands.replace('reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );','reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n'+thinDirect);
 lib.fragmentShader=lib.fragmentShader.replace('#include <common>','#include <common>\nfloat pirateThin=0.;').replace('#include <lights_lambert_pars_fragment>',trans)
 .replace('#include <opaque_fragment>',`
 vec3 fill=reflectedLight.indirectDiffuse;
 float back=1.-smoothstep(.04,.34,length(reflectedLight.directDiffuse)/(length(diffuseColor.rgb)+.001));
 outgoingLight+=fill*vec3(-.12,-.02,.21)*back+vec3(.006,.009,.023)*back;
 #include <opaque_fragment>
 `).replace('#include <colorspace_fragment>','')
 .replace('#include <fog_fragment>',`
 #include <fog_fragment>
 gl_FragColor=sRGBTransferOETF(gl_FragColor);
 `)
}
// Four depth taps distinguish object contours from the constant depth
// gradient of the ground. Broken indigo strokes taper in sea haze.
const finish=`
varying vec2 uvPaper;
uniform sampler2D picture,zMap;
uniform vec2 pixel;
uniform float dusk,night,other,aoEnabled,bloomEnabled;
float depthAt(vec2 p){return .34/(1.00005231-texture2D(zMap,p).r);}
float brightness(vec3 c){return dot(c,vec3(.26,.59,.15));}
void main(){
 vec2 p=uvPaper,u=vec2(pixel.x,0.),v=vec2(0.,pixel.y);
 float z=depthAt(p);
 vec4 side=vec4(depthAt(p-u),depthAt(p+u),depthAt(p-v),depthAt(p+v));
 vec4 diff=clamp((side-z)/max(z,6.),-.16,.16);
 vec2 across=diff.xz+diff.yw;
 float fade=1.-smoothstep(52.,410.,z);
 float width=.017+.028*smoothstep(32.,126.,z);
 float line=smoothstep(width,width+.049,max(across.x,across.y));
 float contact=smoothstep(.012,.09,-min(across.x,across.y));
 vec4 sampleInk=texture2D(picture,p);vec3 c=sampleInk.rgb; fade*=sampleInk.a;
 vec3 up=texture2D(picture,p+v).rgb,down=texture2D(picture,p-v).rgb;
 vec3 left=texture2D(picture,p-u).rgb,right=texture2D(picture,p+u).rgb;
 vec3 mid=(up+down+left+right)*.25;
 float edge=smoothstep(.11,.42,max(length(left-right),length(up-down)));
 c=mix(c,mid,.32*edge);
 // Keep bright haze and reflected sunlight in the distance, dark ink near the lens.
 float light=brightness(c);
 vec3 pigment=mix(vec3(.06,.08,.17),vec3(.24,.10,.21),dusk);
 c=mix(c,pigment+c*.22,fade*line*.62);
 c*=1.-fade*(contact*.15*aoEnabled+edge*.085);
 vec3 haze=vec3(0.);
 if(bloomEnabled>.5||other>0.)haze=.25*(texture2D(picture,p+3.5*(u+v)).rgb+texture2D(picture,p-3.5*(u+v)).rgb
               +texture2D(picture,p+3.5*(u-v)).rgb+texture2D(picture,p-3.5*(u-v)).rgb);
 c+=max(vec3(0.),haze-.68)*.31*bloomEnabled;
 float air=smoothstep(55.,670.,z)*(1.-smoothstep(1800.,3500.,z));
 c=mix(c,vec3(.49,.73,.94),air*.25*(1.-night));
 c=mix(vec3(brightness(c)),c,1.09);
 c+=vec3(.016,.014,.043)*(1.-light)+vec3(.035,.012,-.043)*light*light;
 c*=1.025-.16*dot(p-.5,p-.5);
 if(other>0.){
  // Preserve jewel-like highlights while easing distant contrasts.
  float farLayer=smoothstep(18.,90.,z);
  vec3 veil=mix(c,haze,.31*farLayer);
  veil=mix(veil,vec3(.046,.069,.15),farLayer*.17);
  veil+=max(haze-.49,vec3(0.))*.44;
  veil*=1.06-.54*dot(p-.5,p-.5);
  c=mix(c,veil,other);
 }
 gl_FragColor=vec4(c,1.);
}`;
export function paintFrame(renderer,scene,cam,dusk,night,other,controls){
 installPaint();
 renderer.info.autoReset=false;
 const zMap=new T.DepthTexture(1,1,T.UnsignedIntType);
 const layer=new T.WebGLRenderTarget(1,1,{depthTexture:zMap});
 const screen=new T.Scene(),camera=new T.Camera(),pixel=new T.Vector2();
 const mat=new T.ShaderMaterial({
  uniforms:{picture:{value:layer.texture},zMap:{value:zMap},pixel:{value:pixel},dusk,night,other,aoEnabled:controls.ao,bloomEnabled:controls.bloom},
  vertexShader:'varying vec2 uvPaper;void main(){uvPaper=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:finish,depthWrite:false,depthTest:false
 });
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),mat);
 quad.frustumCulled=false;screen.add(quad);
 return ()=>{
  const {width,height}=renderer.domElement;
  if(!width||!height)return;
  if(layer.width!==width||layer.height!==height){
   layer.setSize(width,height);pixel.set(1/width,1/height)
  }
  renderer.info.reset();
  renderer.setRenderTarget(layer);renderer.render(scene,cam);
  renderer.setRenderTarget(null);renderer.render(screen,camera)
 }
}
// Paint billowing cloud silhouettes once, in a repeating azimuth strip.
// Red stores the lit face and green the sun edge. The sky supplies local
// light and advection so neither rain nor moonrise inherits noon colors.
export function cloudStrip(random){
 const paper=document.createElement('canvas'),w=2048,h=256;
 paper.width=w;paper.height=h;
 const c=paper.getContext('2d');
 const banks=[];
 for(let j=0;j<12;j++){
  const x=(j+.36*random())*w/12;
  const H=j%3===0?72+random()*54:19+random()*27;
  const W=68+random()*98;
  for(let i=0;i<18;i++){
   const f=random()*2-1,y=(1-f*f)*H*(.5+.54*random());
   const r=14+random()*25+H*.12;
   banks.push([x+W*f,213-y,r*1.21,r]);
   for(let k=0;k<3;k++)banks.push([x+W*f+random()*r*1.6-r*.8,213-y-r*.74,r*.51,r*(.22+random()*.3)])
  }
 }
 function dab(x,y,a,b,color){
  c.fillStyle=color;
  for(const offset of [0,-w,w]){
   if(x+offset+a<0||x+offset-a>w)continue;
   c.beginPath();c.ellipse(x+offset,y,a,b,-.1,0,Math.PI*2);c.fill()
  }
 }
 for(const [x,y,a,b] of banks)dab(x+1,y-2,a+1,b+1,'#ffff00');
 for(const [x,y,a,b] of banks)dab(x,y,a,b,'#ff0000');
 for(const [x,y,a,b] of banks)dab(x-4,y+6,a*.96,b*.91,'#db0000');
 for(const [x,y,a,b] of banks)dab(x-8,y+15,a*.94,b*.86,'#9b0000');
 for(const [x,y,a,b] of banks)dab(x-9,y+21,a*.88,b*.83,'#400000');
 for(let i=0;i<170;i++)dab(random()*w,179+random()*60,8+random()*71,1+random()*4,random()>.55?'#810000':'#320000');
 const tex=new T.CanvasTexture(paper);
 tex.wrapS=T.RepeatWrapping;
 return {value:tex}
}

