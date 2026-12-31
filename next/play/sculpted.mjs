// 094 · Puts a body made in Blender (tools/blender) on a creature that already stands there, bone for bone. Until it has arrived, or if it never does or is damaged, the drawn-in-code body simply stays.
// Eyes and flames stay the old ones, so that they are sharp and glow. The captain's clothes keep the captain's colours.
import {BufferGeometry,BufferAttribute,SkinnedMesh,Bone,Skeleton,MeshLambertMaterial,DoubleSide,TextureLoader,CanvasTexture,SRGBColorSpace,NoColorSpace,Vector2,Color,Matrix4} from 'three';
import {SculptBudget} from './sculpt-budget.mjs';
import {costFor} from './sculpt-costs.mjs';
export const SCULPT=3;
// How much of it a phone holds at once (095, GPT): whoever wears a body holds a lease; what nobody wears goes when room is needed.
export const store=new SculptBudget();
const fits=new Map(),bad=m=>{throw Error('sculpt: '+m)};
export function unpack(buffer){
 if(buffer.byteLength<8)bad('empty');const l=new DataView(buffer).getUint32(0,true);if(l<2||l>65536||4+l>buffer.byteLength||l%4)bad('header');const h=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,4,l))),n=h.points,k=h.corners,wide=n>=65536,whole=v=>Number.isInteger(v)&&v>0;
 if(!whole(n)||!whole(k)||k%3||!(h.span>0)||!Number.isFinite(h.span)||h.low?.length!==3||!h.low.every(Number.isFinite)||!Array.isArray(h.bones)||!h.bones.length)bad('numbers');if(buffer.byteLength!==4+l+n*24+k*(wide?4:2))bad('length');
 let at=4+l;const take=(T,c)=>{const a=new T(buffer.slice(at,at+c*T.BYTES_PER_ELEMENT));at+=a.byteLength;return a};
 const p=take(Uint16Array,n*4),q=take(Int8Array,n*4),uv=take(Uint16Array,n*2),bi=take(Uint8Array,n*4),bw=take(Uint8Array,n*4),ix=take(wide?Uint32Array:Uint16Array,k);
 for(const v of bi)if(v>=h.bones.length)bad('bone');for(const v of ix)if(v>=n)bad('corner');for(let i=0;i<n;i++)if(bw[i*4]+bw[i*4+1]+bw[i*4+2]+bw[i*4+3]!==255)bad('weight');
 const pos=new Float32Array(n*3);for(let i=0;i<n;i++)for(let j=0;j<3;j++)pos[i*3+j]=h.low[j]+p[i*4+j]/65535*h.span;
 const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(pos,3));g.setAttribute('normal',new BufferAttribute(q,4,true));g.setAttribute('uv',new BufferAttribute(uv,2,true));g.setAttribute('skinIndex',new BufferAttribute(bi,4));g.setAttribute('skinWeight',new BufferAttribute(bw,4,true));g.setIndex(new BufferAttribute(ix,1));g.computeBoundingSphere();if(!pos.every(v=>Math.abs(v)<1e4)||!Number.isFinite(g.boundingSphere.radius))bad('size');g.userData.keep=true;
 return {geometry:g,bones:h.bones,worn:!!h.worn}
}
// The same body on a skeleton whose bones stand in another order (the captain's own).
export function fit(body,names){const order=body.bones.map(n=>names.indexOf(n));if(order.some(i=>i<0||i>255))return null;if(order.every((v,i)=>v===i))return body.geometry;const id=body.geometry.uuid+order;if(!fits.has(id)){const g=new BufferGeometry(),a=body.geometry.attributes,s=a.skinIndex.array;for(const k in a)g.setAttribute(k,a[k]);g.setAttribute('skinIndex',new BufferAttribute(s.map(v=>order[v]),4));g.setIndex(body.geometry.index);g.boundingSphere=body.geometry.boundingSphere;g.userData.keep=true;fits.set(id,g)}return fits.get(id)}
// A part of its own colour shines back, as on every other creature, so that it stays readable in the shade.
export function sculptedSkin(colour,form,painted,back=painted?.40:.24){
 colour.colorSpace=SRGBColorSpace;form.colorSpace=NoColorSpace;for(const t of [colour,form]){t.flipY=false;t.anisotropy=2;t.needsUpdate=true}
 const m=new MeshLambertMaterial({map:colour,normalMap:form,normalScale:new Vector2(1.25,1.25),side:DoubleSide});m.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=diffuseColor.rgb*'+back.toFixed(2)+';')};m.customProgramCacheKey=()=>'sculpted'+back;m.userData.keep=true;return m
}
const SLOTS=['coat','trim','breeches','scarf'];
// The picture holds only folds and wear where clothes are; the colour comes from what the captain has on.
export function dye(picture,mask,cloth){
 const c=document.createElement('canvas'),w=c.width=picture.width,h=c.height=picture.height,x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingEnabled=false;x.drawImage(mask,0,0,w,h);const m=x.getImageData(0,0,w,h).data;x.drawImage(picture,0,0);const im=x.getImageData(0,0,w,h),a=im.data,lin=v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4,out=v=>v<=.0031308?v*12.92:1.055*v**(1/2.4)-.055;
 const table=SLOTS.map(k=>{const q=new Color(cloth[k]||'#ffffff');return [q.r,q.g,q.b].map(f=>Uint8ClampedArray.from({length:256},(_,v)=>255*out(Math.min(1,lin(v/255)*f/.78))))});
 for(let i=0;i<a.length;i+=4){const s=Math.round(m[i]/60);if(!s)continue;const t=table[s-1];a[i]=t[0][a[i]];a[i+1]=t[1][a[i+1]];a[i+2]=t[2][a[i+2]]}
 x.putImageData(im,0,0);return new CanvasTexture(c)
}
const fetchBody=async(name,base)=>{const T=new TextureLoader(),v='?v='+SCULPT,r=await fetch(base+name+'.bin'+v);if(!r.ok)bad(name+' '+r.status);const b=unpack(await r.arrayBuffer());
 const got=await Promise.allSettled(['-colour.jpg','-form.jpg',...b.worn?['-worn.png']:[]].map(k=>T.loadAsync(base+name+k+v)));if(got.some(q=>q.status!=='fulfilled')){for(const q of got)q.value?.dispose();b.geometry.dispose();bad(name+' is missing a picture')}
 const [c,f,w]=got.map(q=>q.value);return {b,c,f,w:w||null}};
const dropBody=({b,c,f,w})=>{const id=b.geometry.uuid;for(const [k,g] of fits)if(k.startsWith(id)){g.dispose();fits.delete(k)}for(const g of cuts.get(id)||[])g.dispose();cuts.delete(id);b.geometry.dispose();for(const t of [c,f,w])t?.dispose()};
// Fetches a body and its skin for s. When there is no room the old body stays, and it asks again while it is there.
const lend=(s,name,painted,cloth,base,back)=>{if(s.gone)return Promise.resolve(null);
 const cost=costFor(name),lease=store.acquire({bodyKey:base+name+SCULPT,skinKey:[painted,back,...SLOTS.map(k=>cloth?.[k])].join(),...cost,loadBody:()=>fetchBody(name,base).catch(e=>{console.warn(e.message);throw e}),disposeBody:dropBody,
  loadSkin:({b,c,f,w})=>{const own=w?dye(c.image,w.image,cloth||{}):null;return {body:b,own,skin:sculptedSkin(own||c,f,painted,back)}},disposeSkin:v=>{v.own?.dispose();for(const m of v.all||[v.skin])m.dispose()}});
 if(!lease)return new Promise(r=>setTimeout(r,1500)).then(()=>lend(s,name,painted,cloth,base,back));s.lease=lease;return lease.ready.then(r=>r?.skin||null)};
export const letBack=s=>{removeBear(s);s.lease?.release();s.lease=null};
// Only what glows (much brighter than paper: flames, not white feathers) and the eyes, cut out of the old body.
export function bright(g){
 const c=g.attributes.color,ix=g.index,[a,b]=g.userData.eyes||[0,0],keep=[];for(let t=0;t<ix.count;t+=3){const q=[ix.getX(t),ix.getX(t+1),ix.getX(t+2)];if(t>=a&&t<b||q.some(i=>Math.max(c.getX(i),c.getY(i),c.getZ(i))>1.8))keep.push(...q)}
 if(!keep.length)return null;const at=new Map(),list=[],I=keep.map(i=>{if(!at.has(i)){at.set(i,list.length);list.push(i)}return at.get(i)}),r=new BufferGeometry();
 for(const k of ['position','normal','color','skinIndex','skinWeight']){const s=g.attributes[k],z=s.itemSize,d=new s.array.constructor(list.length*z);list.forEach((v,i)=>{for(let j=0;j<z;j++)d[i*z+j]=s.array[v*z+j]});r.setAttribute(k,new BufferAttribute(d,z,s.normalized))}
 r.setIndex(I);return r
}
export function wear(s,b,skin){
 const names=s.names||s.mesh.skeleton.bones.map(q=>q.name),g=fit(b,names);if(!g||s.gone||s.sculpted)return false;const old=s.mesh.geometry,skinWas=s.mesh.material,r=bright(old);
 s.mesh.geometry=g;s.mesh.material=skin;if(r){const m=s.bright=new SkinnedMesh(r,skinWas);m.name='bright';m.frustumCulled=false;s.mesh.add(m);m.bindMode=s.mesh.bindMode;m.bind(s.mesh.skeleton,new Matrix4())}
 // Hats, wings and rags may share the old skin, so its owner lets it go, not we.
 old.dispose();s.sculpted=true;s.skinWas=skinWas;return true
}
export const dress=(s,name,painted,base='sculpt/')=>lend(s,name,painted,s.cloth,base).then(r=>{const ok=!!r&&wear(s,r.body,r.skin);if(!ok)letBack(s);return ok});
// When a creature leaves: its own skeleton, its own old body and skin. What all of its kind share stays for the next one.
export function leave(s,...more){if(s.gone)return;s.gone=true;letBack(s);s.mesh.skeleton.dispose();s.bright?.geometry.dispose();if(!s.sculpted){s.mesh.geometry.dispose();s.mesh.material.dispose()}else s.skinWas.dispose();for(const m of more)m?.dispose()}
// ---- Creatures in pieces (play/beasts.js). Each piece keeps its own place and movement; only its surface changes.
const TINTS=['coat','trim','breeches'],cuts=new Map();
function cut(b,rests){
 const id=b.geometry.uuid;if(cuts.has(id))return cuts.get(id);const a=b.geometry.attributes,ix=b.geometry.index.array,bone=a.skinIndex.array,out=rests.map((r,k)=>{
  const I=[],at=new Map(),list=[];for(let t=0;t<ix.length;t+=3)if(bone[ix[t]*4]===k)for(let j=0;j<3;j++){const v=ix[t+j];if(!at.has(v)){at.set(v,list.length);list.push(v)}I.push(at.get(v))}
  const g=new BufferGeometry(),pos=new Float32Array(list.length*3),nor=new Int8Array(list.length*4),uv=new Uint16Array(list.length*2);list.forEach((v,i)=>{for(let j=0;j<3;j++)pos[i*3+j]=a.position.array[v*3+j]-(r.length===3?r[j]:0);for(let j=0;j<4;j++)nor[i*4+j]=a.normal.array[v*4+j];uv[i*2]=a.uv.array[v*2];uv[i*2+1]=a.uv.array[v*2+1]});
  g.setAttribute('position',new BufferAttribute(pos,3));g.setAttribute('normal',new BufferAttribute(nor,4,true));g.setAttribute('uv',new BufferAttribute(uv,2,true));g.setIndex(I);if(r.length===16)g.applyMatrix4(new Matrix4().fromArray(r).invert());g.computeBoundingSphere();g.userData.keep=true;return g});cuts.set(id,out);return out
}
// joints: gives a piece its place on the skeleton of a four-legged animal.
// pieces: the meshes in the order in which they were taken for Blender, rests: where each stood then; colours: coat, back, eyes.
export function wearPieces(s,b,skins){
 if(s.gone||s.sculpted||b.bones.length!==s.pieces.length)return false;const list=cut(b,s.rests);if(s.keep)s.old=s.pieces.map(m=>[m.geometry,m.material]);s.pieces.forEach((m,i)=>{if(!list[i].index.count)return;if(!s.keep)m.geometry.dispose();s.joints?.(i,list[i]);m.geometry=list[i];m.material=skins[0]});s.sculpted=true;s.skins=skins;return true
}
// The new bear sculpture melts the chest/haunch and limbs into a continuous
// surface with soft joint weights. Let the existing 15 moving pieces drive
// skin matrices; the authored jaw and paw weights retain their articulation.
function wearBear(s,b,skin){
 if(s.gone||s.sculpted||s.pieces.length!==15||b.bones.length!==15||!s.root||s.rests.some(r=>r.length!==16))return false;
 const g=new BufferGeometry();for(const k of ['position','normal','uv'])g.setAttribute(k,b.geometry.attributes[k]);g.setIndex(b.geometry.index);
 g.setAttribute('skinIndex',b.geometry.attributes.skinIndex);g.setAttribute('skinWeight',b.geometry.attributes.skinWeight);
 // Each bone is a matrix-only child of its live moving piece. Its relative
 // matrix converts the original sculpt-space point into that piece's rest space.
 const bones=s.pieces.map((m,i)=>{const bone=new Bone();bone.matrixAutoUpdate=false;bone.matrix.fromArray(s.rests[i]).invert();m.add(bone);m.visible=false;return bone});
 const mesh=new SkinnedMesh(g,skin);mesh.frustumCulled=false;s.root.add(mesh);mesh.bind(new Skeleton(bones,bones.map(()=>new Matrix4())),new Matrix4());s.continuous={mesh,bones};s.sculpted=true;return true;
}
function removeBear(s){if(!s.continuous)return;const {mesh,bones}=s.continuous;mesh.removeFromParent();mesh.skeleton.dispose();mesh.geometry.dispose();bones.forEach((b,i)=>{b.removeFromParent();s.pieces[i].visible=true});s.continuous=null}
// The other way round, for one that kept its old body (s.keep).
export function undress(s){s.gone=true;removeBear(s);if(s.old)s.pieces.forEach((m,i)=>{[m.geometry,m.material]=s.old[i]});s.old=null;letBack(s)}
// A creature of its own making (the whole bear, the squid): its still pieces, and how each stands now, size times as large.
// Skins that bend point by point are not taken, nor are single blades.
export function piecesOf(root,size=1){
 root.updateMatrixWorld(true);const s={pieces:[],rests:[],root},big=new Matrix4().makeScale(size,size,size);root.traverse(m=>{const g=m.geometry;if(m.isMesh&&!m.isInstancedMesh&&m.material.vertexColors&&!m.material.transparent&&g.attributes.position.usage===35044&&(g.index||g.attributes.position).count>=90){s.pieces.push(m);s.rests.push(big.clone().multiply(m.matrixWorld).toArray())}});return s
}
const warnSkin=(m,hex,fill)=>{const w=m.clone();w.emissive=new Color(hex);w.emissiveIntensity=1;w.userData={keep:true};w.onBeforeCompile=q=>{m.onBeforeCompile(q);q.fragmentShader=q.fragmentShader.replace('totalEmissiveRadiance+=diffuseColor.rgb','totalEmissiveRadiance=totalEmissiveRadiance*'+fill+'+diffuseColor.rgb')};w.customProgramCacheKey=()=>m.customProgramCacheKey()+fill;return w};
export const dressPieces=async(s,kind,painted,colours,base='sculpt/')=>{
 const cloth=Object.fromEntries(TINTS.map((k,i)=>[k,colours[i]])),name='b-'+kind;
 let continuous=kind==='bigbear',r=await lend(s,continuous?name+'-joints':name,painted,cloth,base,painted?.16:.10);
 if(!r&&continuous&&!s.gone){letBack(s);continuous=false;r=await lend(s,name,painted,cloth,base,painted?.16:.10)}
 if(!r||s.gone){letBack(s);return false}
 r.all||=[r.skin,warnSkin(r.skin,'#bb2a06','.25'),warnSkin(r.skin,'#954008','1.')];
 const ok=continuous?wearBear(s,r.body,r.all[0]):wearPieces(s,r.body,r.all);if(!ok)letBack(s);return ok
};
