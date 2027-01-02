// 085 · Thick pale smoke, after the owner's references: round heaps with a hard edge between light and shade and a white rim.
// One mesh for one gesture: kind 'smoke', o.puffs = [[x,y,z,size,seed,worn 0..1], …] in the world. A puff never turns glassy; it wears away in holes.
import {Group,InstancedMesh,IcosahedronGeometry,MeshLambertMaterial,InstancedBufferAttribute,Matrix4,Color,DynamicDrawUsage,CustomBlending,OneFactor,ZeroFactor} from 'three';
import {REAL} from '../realism.js';
const MOST=96,ball=new IcosahedronGeometry(1,4);ball.userData.keep=true;
const noise=`
float sh(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float sn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(sh(i),sh(i+vec3(1,0,0)),f.x),mix(sh(i+vec3(0,1,0)),sh(i+vec3(1,1,0)),f.x),f.y),mix(mix(sh(i+vec3(0,0,1)),sh(i+vec3(1,0,1)),f.x),mix(sh(i+vec3(0,1,1)),sh(i+vec3(1,1,1)),f.x),f.y),f.z);}
float heap(vec3 p,float s,float t){vec3 q=p*1.5+s*7.3+vec3(0.,-t*.35,t*.12);float a=1.-abs(2.*sn(q)-1.),b=1.-abs(2.*sn(q*2.3+4.)-1.);return .30*a*a+.11*b;}
`;
export function smokeArt(o={}){
 const dark=o.dark,group=new Group(),clock={value:0},mat=new MeshLambertMaterial({color:'#ffffff',/* no ink line round it: the edge is white */blending:CustomBlending,blendSrc:OneFactor,blendDst:ZeroFactor,blendSrcAlpha:ZeroFactor,blendDstAlpha:ZeroFactor}),look=REAL?{light:'#e6ecf1',shade:'#a7b5c2',edge:.30,rim:.01,glow:.24,dim:.60,fray:1}:{light:'#dcecf5',shade:'#6fa6c4',edge:.03,rim:.9,glow:.30,dim:.60};
 if(dark){look.light=REAL?'#5b5a5c':'#5a5563';look.shade=REAL?'#1d1c1f':'#211d2b';look.rim*=.12;look.glow*=.5}
 mat.onBeforeCompile=q=>{Object.assign(q.uniforms,{uT:clock,uL:{value:new Color(look.light)},uS:{value:new Color(look.shade)}});
  q.vertexShader='attribute vec2 puff;uniform float uT;varying vec3 vN2,vP2;varying vec2 vPuff;varying vec3 vEye;'+noise+q.vertexShader
   .replace('#include <beginnormal_vertex>','vec3 up0=abs(normal.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.),ta=normalize(cross(up0,normal)),tb=cross(normal,ta);float h0=heap(normal,puff.x,uT),ha=heap(normalize(normal+ta*.08),puff.x,uT),hb=heap(normalize(normal+tb*.08),puff.x,uT);vec3 objectNormal=normalize(normal-(ta*(ha-h0)+tb*(hb-h0))/.08*'+(REAL?'.42':'.9')+');')
   .replace('#include <begin_vertex>','vec3 transformed=normal*(.78+h0);vN2=normalize(mat3(instanceMatrix)*objectNormal);vP2=normal;vPuff=puff;')
   .replace('#include <project_vertex>','#include <project_vertex>\n vEye=normalize(cameraPosition-(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz);');
  q.fragmentShader='uniform float uT;uniform vec3 uL,uS;varying vec3 vN2,vP2,vEye;varying vec2 vPuff;'+noise+q.fragmentShader
   .replace('#include <color_fragment>',`#include <color_fragment>
 float worn=sn(vP2*2.6+vPuff.x*3.1);if(worn<vPuff.y*1.06-.03)discard;
 vec3 nn=normalize(vN2);${REAL?'float thin=1.-abs(dot(nn,normalize(vEye))),fr=sn(vP2*6.+vPuff.x+vec3(0.,-uT*.6,0.))*.55+sn(vP2*17.+vPuff.x)*.3+sh(floor(gl_FragCoord.xyz))*.28;if(thin*1.18>.42+fr)discard;':''}float lit=dot(nn,normalize(vec3(-.35,.86,.38)))*.5+.5+.34*(sn(vP2*3.1+vPuff.x+vec3(0.,uT*.25,0.))-.5);
 float s1=smoothstep(.69-${look.edge},.69+${look.edge},lit),s2=smoothstep(.40-${look.edge},.40+${look.edge},lit),rim=smoothstep(.62,.74,1.-abs(dot(nn,normalize(vEye))));
 vec3 body=mix(uS*.80,mix(uS,uL,s1),s2);body=mix(body,vec3(1.),rim*${look.rim}*s2);diffuseColor.rgb=body*${look.dim};`)
   .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>\n totalEmissiveRadiance+=body*${look.glow};`)};
 mat.customProgramCacheKey=()=>'smoke'+REAL+!!dark;
 const geo=ball.clone(),puff=new InstancedBufferAttribute(new Float32Array(MOST*2),2);puff.setUsage(DynamicDrawUsage);geo.setAttribute('puff',puff);const m=new InstancedMesh(geo,mat,MOST);m.instanceMatrix.setUsage(DynamicDrawUsage);m.frustumCulled=false;m.castShadow=!REAL;m.receiveShadow=false;group.add(m);
 const M=new Matrix4();
 return {group,tick(o,t){clock.value=t;const l=o.puffs,n=Math.min(MOST,l.length);const X=l[0]?.[0]||0,Z=l[0]?.[2]||0;m.position.set(X,0,Z);/* round its first puff: far out at sea the chip rounds world numbers off */let c=0;for(let i=0;i<n;i++){const [x,y,z,s,seed=0,worn=0]=l[i];if(s<.03||worn>=1)continue;M.makeScale(s,s*.94,s).setPosition(x-X,y,z-Z);m.setMatrixAt(c,M);puff.setXY(c++,seed,worn)}m.count=c;m.visible=c>0;m.instanceMatrix.needsUpdate=puff.needsUpdate=true}}
}
