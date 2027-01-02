// How AJ's kept people move: one pose flows into the next. Shared by all their fights. AI: Claude
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {T} from './kept-kit.mjs';
export const clamp=t=>Math.max(0,Math.min(1,t)),smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
// One pose flows into the next. A pose: bone angles, y (sinking of the whole body), aim (where the thing in the right hand points).
export function mover(A){const B=A.B,names=Object.keys(B),was=new Map(names.map(k=>[k,new T.Quaternion()])),aim=new T.Vector3(0,1,0),e=new T.Euler(),q=new T.Quaternion(),p=new T.Quaternion();let y=0,fresh=true;
 return (pose,dt,rate=11)=>{const k=fresh?1:1-Math.exp(-Math.min(.1,Math.max(0,dt))*rate);fresh=false;
  for(const n of names){const a=pose[n]||[0,0,0];was.get(n).slerp(q.setFromEuler(e.set(a[0],a[1]||0,a[2]||0)),k);B[n].quaternion.copy(was.get(n))}
  y+=((pose.y||0)-y)*k;A.root.position.y=y;if(pose.aim)aim.lerp(new T.Vector3(...pose.aim).normalize(),k).normalize();
  A.root.updateMatrixWorld(true);const R=A.root.getWorldQuaternion(new T.Quaternion()).invert();
  for(const [w] of A.grips){w.parent.getWorldQuaternion(p).premultiply(R).invert();w.quaternion.copy(p).multiply(q.setFromUnitVectors(new T.Vector3(0,1,0),aim))}}}
// Everything that moves together and shares a material becomes one piece, so a phone draws a tenth as many.
export function pack(root,keep=[]){const rigid=new Map(),inv=new T.Matrix4(),stop=new Set(keep);root.updateMatrixWorld(true);
 const walk=(o,home)=>{if(o.isBone||stop.has(o)||o===root||!o.visible)home=o;if(o.isMesh&&!o.isSkinnedMesh&&!Array.isArray(o.material)&&o!==home){const k=home.uuid+o.material.uuid;if(!rigid.has(k))rigid.set(k,{home,list:[]});rigid.get(k).list.push(o)}for(const c of [...o.children])walk(c,home)};walk(root,root);
 for(const {home,list} of rigid.values()){if(list.length<2)continue;inv.copy(home.matrixWorld).invert();const parts=list.map(o=>{const g=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld));for(const n of Object.keys(g.attributes))if(!['position','normal','uv','color'].includes(n)||(n==='color'&&!list.every(q=>q.geometry.attributes.color))||(n==='uv'&&!list.every(q=>q.geometry.attributes.uv)))g.deleteAttribute(n);return g});
  const g=mergeGeometries(parts,false);parts.forEach(q=>q.dispose());if(!g)continue;const m=new T.Mesh(g,list[0].material);m.castShadow=list[0].castShadow;m.receiveShadow=list[0].receiveShadow;m.renderOrder=list[0].renderOrder;home.add(m);for(const o of list){if(o.children.length){const keepChildren=new T.Group();keepChildren.position.copy(o.position);keepChildren.quaternion.copy(o.quaternion);keepChildren.scale.copy(o.scale);for(const c of [...o.children])keepChildren.add(c);o.parent.add(keepChildren)}o.removeFromParent();o.geometry.dispose()}}
 // The tailor's cloth is a thin shell whose points face inward: in the sun's shadow it would count as lying inside itself
 // and turn black. Cloth and things throw shadows, they don't catch them.
 root.traverse(o=>{if(o.isMesh&&!o.isSkinnedMesh)o.receiveShadow=false});
 return root}
export const free=root=>()=>{const M=new Set();root.traverse(o=>{if(o.isMesh||o.isSprite){o.geometry&&!o.isSprite&&o.geometry.dispose();for(const m of [].concat(o.material))M.add(m)}o.skeleton?.dispose()});for(const m of M){m.map?.dispose();m.dispose()}};
