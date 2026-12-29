// 094 · Puts a body made in Blender (tools/blender) on a creature that already stands there, bone for bone. Until it has arrived, or if it never does, the drawn-in-code body simply stays.
import {BufferGeometry,BufferAttribute,MeshLambertMaterial,DoubleSide,TextureLoader,SRGBColorSpace,NoColorSpace,Vector2} from 'three';
const ready=new Map();
export function unpack(buffer){
 const v=new DataView(buffer),l=v.getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,4,l))),n=h.points;let at=4+l;const take=(T,k)=>{const a=new T(buffer.slice(at,at+n*k*T.BYTES_PER_ELEMENT));at+=a.byteLength;return a};
 const p=take(Uint16Array,4),q=take(Int8Array,4),uv=take(Uint16Array,2),bi=take(Uint8Array,4),bw=take(Uint8Array,4),g=new BufferGeometry(),pos=new Float32Array(n*3);for(let i=0;i<n;i++)for(let j=0;j<3;j++)pos[i*3+j]=h.low[j]+p[i*4+j]/65535*h.span;
 g.setAttribute('position',new BufferAttribute(pos,3));g.setAttribute('normal',new BufferAttribute(q,4,true));g.setAttribute('uv',new BufferAttribute(uv,2,true));g.setAttribute('skinIndex',new BufferAttribute(bi,4));g.setAttribute('skinWeight',new BufferAttribute(bw,4,true));
 const ix=n<65536?new Uint16Array(buffer.slice(at,at+h.corners*2)):new Uint32Array(buffer.slice(at,at+h.corners*4));g.setIndex(new BufferAttribute(ix,1));g.computeBoundingSphere();g.userData.keep=true;return {geometry:g,bones:h.bones}
}
// A part of its own colour shines back, as on every other creature, so that it stays readable in the shade.
export function sculptedSkin(colour,form,painted){
 colour.colorSpace=SRGBColorSpace;form.colorSpace=NoColorSpace;for(const t of [colour,form]){t.flipY=false;t.anisotropy=2;t.needsUpdate=true}
 const m=new MeshLambertMaterial({map:colour,normalMap:form,normalScale:new Vector2(1.25,1.25),side:DoubleSide});m.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=diffuseColor.rgb*'+(painted?'.40':'.22')+';')};m.customProgramCacheKey=()=>'sculpted'+painted;return m
}
export function wear(s,body,skin,names){const order=names.map(n=>body.bones.indexOf(n));if(order.some(i=>i<0)||body.bones.length!==names.length||order.some((v,i)=>v!==i))return false;s.mesh.geometry=body.geometry;s.mesh.material=skin;s.sculpted=true;return true}
const load=(name,painted,base)=>{const id=name+painted;if(!ready.has(id)){const T=new TextureLoader(),v='?v='+SCULPT;ready.set(id,Promise.all([fetch(base+name+'.bin'+v).then(r=>{if(!r.ok)throw Error('no '+name);return r.arrayBuffer()}).then(unpack),T.loadAsync(base+name+'-colour.jpg'+v),T.loadAsync(base+name+'-form.jpg'+v)]).then(([b,c,f])=>({body:b,skin:sculptedSkin(c,f,painted)})).catch(()=>null))}return ready.get(id)};
export const SCULPT=1;
export const dress=(s,name,painted,base='sculpt/')=>load(name,painted,base).then(r=>!!r&&wear(s,r.body,r.skin,s.mesh.skeleton.bones.map(b=>b.name)));
